"""KapiTest – uruchamianie programów i testów jednostkowych Pythona (unittest / pytest).

Ten sam plik działa w przeglądarce (Pyodide, js/engine.js) i w tools/build.js (lokalny python3, tools/pyserver.py).
Każde wywołanie dostaje pliki projektu jako słownik {nazwa: kod}, zapisuje je w świeżym katalogu i zwraca
zwykły słownik (JSON):

  run_script(files, main, stdin)  -> {out, err, etype, file, line, tb}
  run_tests(files, framework)     -> {tests: [{id, cls, name, status, msg, file, line}], out, err...}

status testu: 'pass' | 'fail' (asercja nie przeszła) | 'error' (wyjątek w teście) | 'skip'.
"""
import io
import json
import os
import shutil
import sys
import tempfile
import time
import traceback
import types

BASE = os.environ.get('KAPI_ROOT') or os.path.join(tempfile.gettempdir(), 'kapitest')
_N = [0]
# moduły, które istniały przed pierwszym uruchomieniem – reszta to pliki ucznia (usuwane między uruchomieniami)
_KEEP = None


def _fresh_dir(files):
    global _KEEP
    if _KEEP is None:
        _KEEP = set(sys.modules)
    for name in list(sys.modules):
        if name not in _KEEP:
            m = sys.modules.get(name)
            f = getattr(m, '__file__', None) or ''
            if f.startswith(BASE):
                del sys.modules[name]
    _N[0] += 1
    d = os.path.join(BASE, 'projekt%d' % _N[0])
    if os.path.isdir(d):
        shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d, exist_ok=True)
    for name, src in (files or {}).items():
        p = os.path.join(d, name)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, 'w', encoding='utf-8') as fh:
            fh.write(src)
    # stare katalogi sprzątamy, żeby nie zapełnić pamięci przeglądarki
    old = os.path.join(BASE, 'projekt%d' % (_N[0] - 3))
    if os.path.isdir(old):
        shutil.rmtree(old, ignore_errors=True)
    return d


class _In(io.StringIO):
    """stdin, który dopisuje wpisane dane do wyjścia (jak terminal)."""
    def __init__(self, text, out):
        super().__init__(text)
        self._out = out

    def readline(self, *a):
        s = super().readline(*a)
        if not s:
            raise EOFError('EOF when reading a line')
        return s


def _input_factory(stdin, out):
    lines = io.StringIO(stdin)

    def _input(prompt=''):
        out.write(str(prompt))
        s = lines.readline()
        if not s:
            raise EOFError('EOF when reading a line')
        s = s.rstrip('\n').rstrip('\r')
        out.write(s + '\n')
        return s
    return _input


def _where(tb_or_exc, d):
    """(plik, linia) ostatniej ramki w plikach ucznia."""
    tb = tb_or_exc.__traceback__ if isinstance(tb_or_exc, BaseException) else tb_or_exc
    file = line = None
    for fr, ln in traceback.walk_tb(tb):
        fn = fr.f_code.co_filename
        if fn.startswith(d):
            file, line = os.path.relpath(fn, d).replace(os.sep, '/'), ln
    if isinstance(tb_or_exc, SyntaxError) and getattr(tb_or_exc, 'filename', None) and str(tb_or_exc.filename).startswith(d):
        file, line = os.path.relpath(tb_or_exc.filename, d).replace(os.sep, '/'), tb_or_exc.lineno
    return file, line


def _short_tb(e, d):
    lines = traceback.format_exception(type(e), e, e.__traceback__)
    out = []
    for l in lines:
        if 'kapitest.py' in l or '/lib/python' in l or 'importlib' in l:
            continue
        out.append(l.replace(d + os.sep, '').replace(d + '/', ''))
    return ''.join(out).rstrip()


def _err(e, d):
    file, line = _where(e, d)
    msg = '%s: %s' % (type(e).__name__, e) if str(e) else type(e).__name__
    if isinstance(e, SyntaxError):
        msg = '%s: %s' % (type(e).__name__, e.msg)
    return {'err': msg, 'etype': type(e).__name__, 'file': file, 'line': line, 'tb': _short_tb(e, d)}


def run_script(files, main='main.py', stdin=''):
    d = _fresh_dir(files)
    out = io.StringIO()
    old = sys.stdout, sys.stderr, sys.stdin, sys.path[:], os.getcwd()
    g = {'__name__': '__main__', '__file__': os.path.join(d, main), '__builtins__': __builtins__}
    import builtins
    old_input = builtins.input
    res = {}
    try:
        sys.stdout = sys.stderr = out
        sys.stdin = _In(stdin, out)
        builtins.input = _input_factory(stdin, out)
        sys.path.insert(0, d)
        os.chdir(d)
        src = files.get(main, '')
        code = compile(src, os.path.join(d, main), 'exec')
        exec(code, g)
    except SystemExit:
        pass
    except BaseException as e:  # noqa
        res = _err(e, d)
    finally:
        sys.stdout, sys.stderr, sys.stdin = old[0], old[1], old[2]
        sys.path[:] = old[3]
        os.chdir(old[4])
        builtins.input = old_input
    res['out'] = out.getvalue()
    return res


def _msg_of(err_tuple):
    et, ev, tb = err_tuple
    s = str(ev)
    first = s.split('\n')[0] if s else ''
    if et is AssertionError:
        return ('AssertionError: ' + s) if s else 'AssertionError'
    return '%s: %s' % (et.__name__, s) if s else et.__name__


def _test_files(files):
    return sorted(f for f in files if f.endswith('.py') and (os.path.basename(f).startswith('test') or os.path.basename(f).endswith('_test.py')))


def _run_unittest(files, d):
    import unittest
    out = io.StringIO()
    results = []
    loader = unittest.TestLoader()
    suite = unittest.TestSuite()
    errors = None
    for tf in _test_files(files):
        modname = tf[:-3].replace('/', '.')
        try:
            __import__(modname)
            mod = sys.modules[modname]
            suite.addTests(loader.loadTestsFromModule(mod))
        except BaseException as e:  # noqa – błąd importu / składni w pliku testów albo w testowanym module
            errors = _err(e, d)
            errors['phase'] = 'import'
            return results, errors

    class R(unittest.TestResult):
        def _add(self, test, status, err=None):
            tid = test.id().split('.')
            name = tid[-1]
            cls = tid[-2] if len(tid) > 1 else ''
            item = {'id': test.id(), 'cls': cls, 'name': name, 'status': status, 'ms': int((time.perf_counter() - self._t0) * 1000)}
            sub = getattr(test, '_subDescription', None)
            if err is not None:
                item['msg'] = _msg_of(err)
                f, l = _where(err[2], d)
                item['file'], item['line'] = f, l
                item['etype'] = err[0].__name__
            results.append(item)

        def startTest(self, test):
            self._t0 = time.perf_counter()
            super().startTest(test)

        def addSuccess(self, test):
            self._add(test, 'pass')

        def addFailure(self, test, err):
            self._add(test, 'fail', err)

        def addError(self, test, err):
            self._add(test, 'error', err)

        def addSkip(self, test, reason):
            self._add(test, 'skip')
            results[-1]['msg'] = reason

        def addExpectedFailure(self, test, err):
            self._add(test, 'pass')

        def addUnexpectedSuccess(self, test):
            self._add(test, 'fail')
            results[-1]['msg'] = 'unexpected success'

        def addSubTest(self, test, subtest, err):
            # subTest: każdy przypadek osobno (jak parametryzacja)
            if err is None:
                return
            tid = test.id().split('.')
            item = {'id': subtest.id(), 'cls': tid[-2] if len(tid) > 1 else '', 'name': tid[-1] + ' ' + subtest._subDescription(), 'status': 'fail' if issubclass(err[0], test.failureException) else 'error', 'msg': _msg_of(err), 'ms': 0}
            f, l = _where(err[2], d)
            item['file'], item['line'] = f, l
            item['etype'] = err[0].__name__
            results.append(item)
            self._sub_failed = getattr(self, '_sub_failed', set()) | {test.id()}

    r = R()
    old_out = sys.stdout, sys.stderr
    try:
        sys.stdout = sys.stderr = out
        suite.run(r)
    finally:
        sys.stdout, sys.stderr = old_out
    # test z nieudanym subTest: unittest zgłasza go wtedy jako sukces całości – usuwamy ten wpis
    failed = getattr(r, '_sub_failed', set())
    results = [x for x in results if not (x['id'] in failed and x['status'] == 'pass')]
    return results, {'out': out.getvalue()}


def _run_pytest(files, d):
    import pytest
    results = []
    state = {}

    class Collector:
        def pytest_collectreport(self, report):
            if report.failed and 'err' not in state:
                lr = report.longrepr
                txt = str(lr)
                state['err'] = txt

        def pytest_runtest_logreport(self, report):
            if report.when == 'call' or (report.when == 'setup' and (report.failed or report.skipped)):
                nodeid = report.nodeid
                parts = nodeid.split('::')
                name = parts[-1]
                cls = parts[-2] if len(parts) > 2 else ''
                status = 'pass' if report.passed else 'skip' if report.skipped else 'fail'
                item = {'id': nodeid, 'cls': cls, 'name': name, 'status': status, 'ms': int(report.duration * 1000)}
                ctx = getattr(report, 'context', None)  # pytest >= 9: subtests
                if ctx is not None:
                    kw = getattr(ctx, 'kwargs', None) or {}
                    item['name'] += ' (' + ', '.join('%s=%r' % kv for kv in kw.items()) + ')' if kw else ''
                    item['id'] = nodeid + str(kw)
                if report.failed:
                    rc = getattr(report.longrepr, 'reprcrash', None)
                    msg = rc.message if rc else str(report.longrepr).split('\n')[-1]
                    item['msg'] = msg.split('\n')[0]
                    # wiersz: ostatnia ramka w plikach ucznia
                    tb = getattr(report.longrepr, 'reprtraceback', None)
                    for ent in (getattr(tb, 'reprentries', None) or []):
                        loc = getattr(ent, 'reprfileloc', None)
                        if loc is None:
                            continue
                        p = str(loc.path)
                        rel = os.path.relpath(p, d) if os.path.isabs(p) else p
                        if not rel.startswith('..') and os.path.exists(os.path.join(d, rel)):
                            item['file'], item['line'] = rel.replace(os.sep, '/'), loc.lineno
                    et = (item['msg'].split(':')[0] if ':' in item['msg'] else item['msg']).strip()
                    if et == 'Failed':  # pytest.fail / „DID NOT RAISE” – nieudane sprawdzenie, nie błąd
                        et = 'AssertionError'
                    item['etype'] = 'AssertionError' if item['msg'].startswith('assert') or et == 'AssertionError' else et
                    if item['etype'] != 'AssertionError' and report.when == 'call':
                        item['status'] = 'error'
                    if report.when == 'setup':
                        item['status'] = 'error'
                results.append(item)

    out = io.StringIO()
    old = sys.stdout, sys.stderr
    tfs = [os.path.join(d, f) for f in _test_files(files)]
    try:
        sys.stdout = sys.stderr = out
        pytest.main(['-q', '-p', 'no:cacheprovider', '-p', 'no:randomly', '--rootdir', d, '--import-mode=importlib'] + tfs, plugins=[Collector()])
    finally:
        sys.stdout, sys.stderr = old
    res = {'out': ''}
    if 'err' in state:
        txt = state['err']
        # ostatnia linia „E   NameError: …” – krótki komunikat
        e_lines = [l[1:].strip() for l in txt.split('\n') if l.startswith('E ')]
        msg = e_lines[-1] if e_lines else txt.strip().split('\n')[-1]
        res = {'err': msg, 'etype': msg.split(':')[0], 'tb': txt, 'phase': 'import'}
        import re
        m = re.findall(r'^(\S+\.py):(\d+)', txt, re.M)
        for f, l in m:
            fp = f if os.path.isabs(f) else os.path.join(d, f)
            if os.path.exists(fp) or os.path.exists(os.path.join(d, os.path.basename(f))):
                res['file'] = os.path.relpath(fp, d).replace(os.sep, '/') if fp.startswith(d) else os.path.basename(f)
                res['line'] = int(l)
        if '"' in txt and 'line ' in txt:
            m2 = re.findall(r'File "([^"]+)", line (\d+)', txt)
            for f, l in m2:
                if f.startswith(d):
                    res['file'] = os.path.relpath(f, d).replace(os.sep, '/')
                    res['line'] = int(l)
    return results, res


def run_tests(files, framework='unittest'):
    """Uruchamia testy z plików test*.py. framework: 'unittest' albo 'pytest'."""
    d = _fresh_dir(files)
    old_path, old_cwd = sys.path[:], os.getcwd()
    import builtins
    old_input = builtins.input
    builtins.input = _input_factory('', io.StringIO())
    try:
        sys.path.insert(0, d)
        os.chdir(d)
        if framework == 'pytest':
            tests, extra = _run_pytest(files, d)
        else:
            tests, extra = _run_unittest(files, d)
    finally:
        sys.path[:] = old_path
        os.chdir(old_cwd)
        builtins.input = old_input
    res = {'tests': tests}
    res.update(extra)
    if 'out' not in res:
        res['out'] = ''
    return res


def J(fn, **kw):
    """Wywołanie z JSON-em (most JS ↔ Python)."""
    try:
        r = fn(**kw)
    except BaseException as e:  # noqa
        r = {'internal': True, 'err': '%s: %s' % (type(e).__name__, e), 'tb': traceback.format_exc()}
    return json.dumps(r)
