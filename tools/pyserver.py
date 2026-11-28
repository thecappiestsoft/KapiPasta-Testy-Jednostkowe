"""Serwer dla tools/build.js: czyta żądania JSON (linia po linii) i uruchamia python/kapitest.py.
To ten sam kod, który działa w przeglądarce w Pyodide."""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'python'))
os.environ.setdefault('KAPI_ROOT', os.path.join(tempfile.gettempdir(), 'kapitest-build-%d' % os.getpid()))
OUT = sys.__stdout__
import kapitest  # noqa: E402

for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    req = json.loads(line)
    fn = getattr(kapitest, req['fn'])
    res = kapitest.J(fn, **req.get('args', {}))
    OUT.write(json.dumps({'id': req['id'], 'r': json.loads(res)}) + '\n')
    OUT.flush()
