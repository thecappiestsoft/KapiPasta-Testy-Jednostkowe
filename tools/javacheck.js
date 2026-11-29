// Porównanie KapiJava z prawdziwą Javą (javac + JVM, JUnit-podobny runner z tools/junit-shim).
// Użycie w buildzie:  node tools/build.js --only=java --javac   (wymaga JDK 17+ w PATH)
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const SHIM = path.join(__dirname, 'junit-shim');
function srcs(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => (d.isDirectory() ? srcs(path.join(dir, d.name)) : d.name.endsWith('.java') ? [path.join(dir, d.name)] : [])); }
function start() {
  const out = path.join(os.tmpdir(), 'kapi-junit-shim');
  fs.mkdirSync(out, { recursive: true });
  const r = cp.spawnSync('javac', ['-encoding', 'UTF-8', '-d', out].concat(srcs(SHIM)), { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('javac (shim) failed: ' + r.stderr);
  let srv, buf = '', lines = [], q = [];
  const spawn = () => {
    srv = cp.spawn('java', ['-Xss8m', '-cp', out, 'KapiServer'], { stdio: ['pipe', 'pipe', 'ignore'] });
    buf = ''; lines = [];
    srv.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); if (l === 'END') { const w = q.shift(); const c = lines.join('\n'); lines = []; if (w) w(parse(c)); } else lines.push(l); } });
  };
  spawn();
  const b64 = s => Buffer.from(s, 'utf8').toString('base64'), un = s => Buffer.from(s || '', 'base64').toString('utf8');
  function parse(chunk) {
    const r = {};
    for (const l of chunk.split('\n')) { const [k, v] = l.split(' '); if (!k) continue; r[k.toLowerCase()] = un(v); }
    if (r.test !== undefined) r.tests = r.test.split('\n').filter(Boolean).map(l => { const [status, name, msg] = l.split('\t'); return { status, name, msg: (msg || '').replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\\\/g, '\\') }; });
    return r;
  }
  return {
    run(files, mode, mainCls, stdin) {
      return new Promise(res0 => {
        // nieskończona pętla w prawdziwej JVM: po 8 s zabijamy proces i startujemy nowy
        const timer = setTimeout(() => { const i = q.indexOf(res); if (i >= 0) q.splice(i, 1); srv.kill('SIGKILL'); q.length = 0; spawn(); res0({ timeout: true, tests: [], out: '' }); }, 8000);
        const res = r => { clearTimeout(timer); res0(r); };
        q.push(res);
        let s = ''; for (const [n, c] of Object.entries(files)) if (n.endsWith('.java')) s += `FILE ${n} ${b64(c)}\n`;
        let mc = '-';
        if (mainCls) { const src = files[mainCls] || ''; const pk = /^\s*package\s+([\w.]+)\s*;/m.exec(src); mc = (pk ? pk[1] + '.' : '') + mainCls.replace(/^.*\//, '').replace(/\.java$/, ''); }
        s += `RUN ${mode} ${mc} ${b64(stdin || '')}\n`; srv.stdin.write(s);
      });
    },
    close() { srv.stdin.end(); },
  };
}
// kolejność Set.of/Map.of w prawdziwej JVM jest losowa (SALT) – elementy w <[…]> porównujemy po posortowaniu
const normMsg = s => String(s || '').replace(/@[0-9a-f]+/g, '@').replace(/<\[([^\]]*)\]>/g, (m, x) => '<[' + x.split(', ').sort().join(', ') + ']>').replace(/<\{([^}]*)\}>/g, (m, x) => '<{' + x.split(', ').sort().join(', ') + '}>');
// porównanie wyników; zwraca listę różnic (tekst)
function diffTests(kapi, real, files) {
  const unseeded = files && Object.values(files).some(c => /new Random\(\)|Math\.random\(|LocalDate\.now\(/.test(c));
  const d = [];
  if (real.timeout) { if (!kapi.timeout && !(kapi.tests || []).some(t => /Timeout/.test(t.etype || ''))) d.push('real JVM timed out (8 s) but KapiJava finished'); return d; }
  if (real.compile !== undefined) { if (!kapi.err) d.push('javac error but KapiJava compiled: ' + real.compile.split('\n')[0]); else if (!sameCompile(kapi, real)) d.push(`compile error differs: kapi "${kapi.err.split('\n')[0]}" vs javac "${real.compile.split('\n')[0]}"`); return d; }
  if (kapi.err) { d.push('KapiJava error but javac compiled: ' + kapi.err.split('\n')[0]); return d; }
  const key = t => t.id.split('.').slice(-2).join('.');
  const K = new Map((kapi.tests || []).map(t => [key(t), t]));
  for (const t of real.tests || []) {
    const k = K.get(t.name); if (!k) { d.push('test missing in KapiJava: ' + t.name); continue; }
    K.delete(t.name);
    if (k.status !== t.status) d.push(`${t.name}: status ${k.status} vs real ${t.status} (${t.msg})`);
    else if (!unseeded && t.status !== 'pass' && t.status !== 'skip' && normMsg(k.msg) !== normMsg(t.msg)) d.push(`${t.name}: msg "${k.msg}" vs real "${t.msg}"`);
  }
  for (const k of K.keys()) d.push('extra test in KapiJava: ' + k);
  return d;
}
function sameCompile(kapi, real) { const m = /^(.+?):(\d+): error/.exec(real.compile); return m && kapi.file === m[1].replace(/^.*\//, '') && String(kapi.line) === m[2]; }
function diffScript(kapi, real) {
  const d = [];
  if (real.timeout) { if (kapi.etype !== 'Timeout') d.push('real JVM timed out (8 s) but KapiJava finished'); return d; }
  if (real.compile !== undefined) { if (!kapi.err || kapi.phase !== 'compile') d.push('javac error but KapiJava compiled: ' + real.compile.split('\n')[0]); else if (!sameCompile(kapi, real)) d.push(`compile error differs: kapi "${kapi.err.split('\n')[0]}" vs javac "${real.compile.split('\n')[0]}"`); return d; }
  if (kapi.phase === 'compile') { d.push('KapiJava compile error but javac compiled: ' + kapi.err.split('\n')[0]); return d; }
  const nl = s => String(s || '').replace(/\r/g, '').replace(/\s+$/, '');
  // KapiJava pokazuje wpisane dane (echo), JVM nie – porównujemy bez echa
  if (nl(kapi.outNoEcho !== undefined ? kapi.outNoEcho : kapi.out) !== nl(real.out)) d.push(`output differs:\n   kapi: ${JSON.stringify(nl(kapi.outNoEcho !== undefined ? kapi.outNoEcho : kapi.out))}\n   real: ${JSON.stringify(nl(real.out))}`);
  const ke = kapi.err ? kapi.err.split('\n')[0].replace(/^Exception in thread "main" /, '') : '';
  if (ke !== (real.err || '')) d.push(`exception differs: kapi "${ke}" vs real "${real.err || ''}"`);
  return d;
}
module.exports = { start, diffTests, diffScript };
