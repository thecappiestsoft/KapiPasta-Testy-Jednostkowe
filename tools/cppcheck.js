// --gpp: porównanie KapiC++ z prawdziwym g++ (C++14) – programy i testy (nakładki CppUnitTest / GoogleTest w tools/cppcheck).
// Różnice zgłaszane do raportu build: inne wyjście programu, inny status testu, inny komunikat asercji.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const SHIM = path.join(__dirname, 'cppcheck');
const isTest = f => /(^|\/)test[^/]*$|_test\.\w+$|Tests?\.\w+$|_tests?\.\w+$/i.test(f);
const hasMain = s => /\bint\s+main\s*\(/.test(String(s).replace(/\/\/[^\n]*/g, '').replace(/"(?:\\.|[^"\\])*"/g, '""'));
const cache = new Map();
function build(files, kind, fw) {
  const key = JSON.stringify([files, kind, fw]); if (cache.has(key)) return cache.get(key);
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'kcpp'));
  for (const [n, s] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(d, n)), { recursive: true }); fs.writeFileSync(path.join(d, n), s); }
  let srcs = Object.keys(files).filter(f => /\.cpp$/.test(f));
  const inc = [];
  if (kind === 'tests') { srcs = srcs.filter(f => isTest(f) || !hasMain(files[f])); srcs.push(path.join(SHIM, fw === 'gtest' ? 'gt' : 'ms', 'kapi_main.cpp')); inc.push('-I', path.join(SHIM, fw === 'gtest' ? 'gt' : 'ms')); }
  else srcs = srcs.filter(f => !isTest(f));
  const r = cp.spawnSync('g++', ['-std=c++14', '-D_GLIBCXX_ASSERTIONS', '-w', '-o', path.join(d, 'a.out'), ...inc, ...srcs.map(f => (path.isAbsolute(f) ? f : path.join(d, f)))], { encoding: 'utf8' });
  const res = r.status === 0 ? { exe: path.join(d, 'a.out'), dir: d } : { cerr: (r.stderr || '').split('\n').filter(l => / error: /.test(l)).slice(0, 3).join('\n') || r.stderr };
  cache.set(key, res); return res;
}
function run(files, kind, fw, stdin) {
  const b = build(files, kind, fw);
  if (b.cerr) return { compileError: b.cerr };
  const r = cp.spawnSync(b.exe, [], { input: stdin || '', encoding: 'utf8', timeout: 8000 });
  if (kind === 'main') return { out: r.stdout, code: r.status, signal: r.signal };
  if (r.status !== 0 || r.signal) return { crash: true, out: r.stdout, code: r.status, signal: r.signal };
  const tests = r.stdout.split('\n').filter(l => /^(pass|fail|error|skip)\t/.test(l)).map(l => { const [status, cls, name, msg] = l.split('\t'); const un = s => s.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\\\/g, '\\'); return { status, cls: un(cls), name: un(name), msg: un(msg || '') }; });
  return { tests };
}
// porównanie wyników testów (KapiC++ kontra g++)
// files: przy uniform_int_distribution (algorytm zależny od biblioteki: MSVC kontra libstdc++) porównujemy tylko statusy
function diffTests(k, real, files) {
  const d = [];
  const implRand = !!files && Object.values(files).some(f => /uniform_int_distribution/.test(f));
  if (real.compileError) { if (!k.err || k.phase !== 'compile') d.push('g++ compile error but KapiC++ ran: ' + real.compileError.split('\n')[0]); return d; }
  if (k.err && k.phase === 'compile') { d.push('KapiC++ compile error but g++ compiled: ' + k.err); return d; }
  if (real.crash) { if (!(k.tests || []).some(t => t.status === 'error' && /crashed/.test(t.msg))) d.push(`g++ test run crashed (code ${real.code} ${real.signal || ''})`); return d; }
  const key = t => t.cls + '.' + t.name;
  const R = new Map(real.tests.map(t => [key(t), t]));
  for (const t of k.tests || []) {
    const r = R.get(key(t)); if (!r) { d.push(`test ${key(t)} missing in g++`); continue; } R.delete(key(t));
    if (r.status !== t.status) { d.push(`${key(t)}: status ${t.status} vs g++ ${r.status} (${(r.msg || '').split('\n')[0]})`); continue; }
    const norm = s => String(s || '').replace(/std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> >/g, 'std::string').replace(/std::__cxx11::/g, 'std::').trim();
    if (implRand) continue;
    if ((t.status === 'fail' || t.status === 'error') && norm(t.msg) !== norm(r.msg) && !/what\(\)|with description/.test(r.msg + t.msg) ) d.push(`${key(t)}: message\n      kapi: ${JSON.stringify(t.msg)}\n      g++ : ${JSON.stringify(r.msg)}`);
    else if ((t.status === 'error' || t.status === 'fail') && /what\(\)|with description/.test(r.msg) && stdlibMsg(r.msg) === false && norm(t.msg) !== norm(r.msg)) d.push(`${key(t)}: message\n      kapi: ${JSON.stringify(t.msg)}\n      g++ : ${JSON.stringify(r.msg)}`);
  }
  for (const [k2] of R) d.push(`test ${k2} missing in KapiC++`);
  return d;
}
// komunikaty what() biblioteki standardowej różnią się między MSVC a libstdc++ – nie porównujemy ich
const STDLIB_WHAT = /vector::_M_range_check|invalid vector subscript|map::at|invalid map<K, T> key|stoi|stod|stol|basic_string|invalid string position|vector too long|cannot create std::vector/;
function stdlibMsg(m) { return STDLIB_WHAT.test(m); }
function diffScript(k, real) {
  const d = [];
  if (real.compileError) { if (!k.err || k.phase !== 'compile') d.push('g++ compile error but KapiC++ ran: ' + real.compileError.split('\n')[0]); return d; }
  if (k.err && k.phase === 'compile') { d.push('KapiC++ compile error but g++ compiled: ' + k.err); return d; }
  const kc = k.exitCode || 0, rc = real.signal ? 'crash' : real.code;
  if (k.err && !real.signal && real.code === 0) d.push(`KapiC++ runtime error but g++ exited 0: ${k.err.split('\n')[0]}`);
  if (!k.err && (real.signal || real.code !== kc)) d.push(`exit code ${kc} vs g++ ${rc}`);
  if ((k.outNoEcho !== undefined ? k.outNoEcho : k.out) !== real.out) d.push(`output\n      kapi: ${JSON.stringify(k.outNoEcho !== undefined ? k.outNoEcho : k.out)}\n      g++ : ${JSON.stringify(real.out)}`);
  return d;
}
module.exports = { run, diffTests, diffScript };
