#!/usr/bin/env node
/* Build & verify KapiPasta - Testy jednostkowe.
   Każdy kurs (język) ma treść w content/<język>/*.js (PL + EN w jednym pliku: T('polski', 'English') albo «polski|English»).
   Build URUCHAMIA każdy przykład, quiz, lukę, błąd i rozwiązanie prawdziwymi testami (Python: unittest / pytest
   przez python/kapitest.py – ten sam kod co w przeglądarce) i zapisuje js/data/course.js (zaplombowane odpowiedzi)
   oraz js/data/engines.js (pliki silników dla przeglądarki).
   Użycie:  node tools/build.js              # sprawdza i zapisuje
            node tools/build.js --check      # tylko sprawdza + czy js/data jest aktualne (CI)
            node tools/build.js --only=py:03  # tylko wybrany kurs / działy (bez zapisu)
            node tools/build.js --pl         # tylko wersja polska (szybciej przy pisaniu)            */
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const KCheck = require('../js/check.js');
const Seal = require('../js/seal.js');
const CHECK = process.argv.includes('--check');
const ONLY = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const PL_ONLY = process.argv.includes('--pl');
const problems = []; let lang = 'pl', curCourse = '';
const P = (w, m) => problems.push(`[${curCourse}/${lang}] ${w}: ${m}`);
const { norm } = KCheck;
const clone = o => JSON.parse(JSON.stringify(o));

/* ---------- silniki ---------- */
function pyEngine() {
  const srv = cp.spawn(process.env.PYTHON || 'python3', [path.join(__dirname, 'pyserver.py')], { stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '', seq = 0; const waiting = {};
  srv.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; const m = JSON.parse(line); const w = waiting[m.id]; if (w) { delete waiting[m.id]; w(m.r); } } });
  srv.on('exit', code => { if (Object.keys(waiting).length) { console.error('python engine exited with code ' + code); process.exit(2); } });
  const call = (fn, args) => new Promise(res => { const id = ++seq; waiting[id] = res; srv.stdin.write(JSON.stringify({ id, fn, args }) + '\n'); });
  const clean = r => { (r.tests || []).forEach(x => { x.ms = 0; }); return r; };
  return {
    runs: 0,
    tests(files, fw) { this.runs++; return call('run_tests', { files, framework: fw || 'unittest' }).then(clean); },
    script(files, main, stdin) { this.runs++; return call('run_script', { files, main: main || 'main.py', stdin: stdin || '' }); },
    close() { srv.stdin.end(); },
  };
}
function csEngine() {
  const CS = require('./cs.js');
  const clean = r => { (r.tests || []).forEach(x => { x.ms = 0; }); return r; };
  return {
    runs: 0,
    tests(files) { this.runs++; return Promise.resolve(clean(CS.mstest(files))); },
    script(files, main, stdin) { this.runs++; return Promise.resolve(CS.script(files, main, stdin || '')); },
    close() { },
  };
}
// --javac: każde uruchomienie porównywane z prawdziwym javac + JVM (tools/javacheck.js); różnice trafiają do raportu
const JAVAC = process.argv.includes('--javac');
function javaEngine() {
  const CS = require('./java.js');
  const clean = r => { (r.tests || []).forEach(x => { x.ms = 0; }); return r; };
  const JC = JAVAC ? require('./javacheck.js') : null; const real = JC ? JC.start() : null; const seen = new Set();
  const cmp = async (kind, files, main, stdin, kapi) => {
    const key = JSON.stringify([kind, files, main, stdin]); if (seen.has(key)) return; seen.add(key);
    const r = await real.run(files, kind, main, stdin);
    const d = kind === 'tests' ? JC.diffTests(kapi, r, files) : JC.diffScript(Object.assign({}, kapi, { outNoEcho: CS.jscript(files, main, stdin || '', { echo: false }).out }), r);
    if (d.length) P('javac', `${kind}${main ? ' ' + main : ''} [${Object.keys(files).join(', ')}]:\n    ` + d.join('\n    ') + (process.argv.includes('--javac-src') ? '\n' + Object.entries(files).map(([n, c]) => '--- ' + n + '\n' + c).join('\n') : ''));
  };
  return {
    runs: 0,
    async tests(files) { this.runs++; const r = clean(CS.junit(files)); if (real) await cmp('tests', files, null, '', r); return r; },
    async script(files, main, stdin) { this.runs++; const r = CS.jscript(files, main, stdin || ''); if (real) await cmp('main', files, main, stdin || '', r); return r; },
    close() { if (real) real.close(); },
  };
}
// --gpp: każde uruchomienie C++ porównywane z prawdziwym g++ (tools/cppcheck.js, nakładki CppUnitTest / GoogleTest)
const GPP = process.argv.includes('--gpp');
function cppEngine(fw) {
  const CS = require('./cpp.js');
  const clean = r => { (r.tests || []).forEach(x => { x.ms = 0; }); return r; };
  const GC = GPP ? require('./cppcheck.js') : null; const seen = new Set();
  const cmp = (kind, files, main, stdin, kapi) => {
    const key = JSON.stringify([kind, fw, files, main, stdin]); if (seen.has(key)) return; seen.add(key);
    const r = GC.run(files, kind, fw, stdin);
    const d = kind === 'tests' ? GC.diffTests(kapi, r, files) : GC.diffScript(Object.assign({}, kapi, { outNoEcho: CS.cppscript(files, main, stdin || '', { echo: false }).out }), r);
    if (d.length) P('g++', `${kind}${main ? ' ' + main : ''} [${fw}] [${Object.keys(files).join(', ')}]:\n    ` + d.join('\n    ') + (process.argv.includes('--gpp-src') ? '\n' + Object.entries(files).map(([n, c]) => '--- ' + n + '\n' + c).join('\n') : ''));
  };
  return {
    runs: 0,
    async tests(files) { this.runs++; const r = clean(CS.cpptest(files, fw)); if (GC) cmp('tests', files, null, '', r); return r; },
    async script(files, main, stdin) { this.runs++; const r = CS.cppscript(files, main, stdin || ''); if (GC) cmp('main', files, main, stdin || '', r); return r; },
    close() { },
  };
}
const ENGINES = { py: pyEngine, cs: csEngine, java: javaEngine, cpp: cppEngine };
// kursy z kilkoma frameworkami: ta sama treść budowana osobno dla każdego (content/<kurs>/*.js widzi zmienną FW)
const VARIANTS = { cpp: ['cppunit', 'gtest'] };
const COURSES = ['cpp', 'cs', 'py', 'java'];

/* ---------- treść ---------- */
const T = (pl, en) => ({ __t: 1, pl, en: en === undefined ? pl : en });
function load(cid, fw) {
  const CHS = [];
  const sandbox = { CH: ch => CHS.push(ch), MORE: (id, li, tasks) => { const ch = CHS.find(c => c.id === id); if (!ch || !ch.lessons[li]) throw new Error(`MORE: no lesson ${id}[${li}]`); ch.lessons[li].tasks.push(...tasks); }, T, FW: fw || null, c: (s, ...v) => String.raw(s, ...v).replace(/\\`/g, '`').replace(/\\\$\{/g, '${'), console };
  const files = [path.join(ROOT, 'content', '_common.js')].concat(fs.readdirSync(path.join(ROOT, 'content', cid)).filter(f => f.endsWith('.js')).sort().map(f => path.join(ROOT, 'content', cid, f)));
  const src = files.map(f => fs.readFileSync(f, 'utf8') + '\n').join('\n');
  vm.runInNewContext(src, sandbox, { filename: `content/${cid}/*.js` });
  return CHS;
}
function resolveLang(v, lg) {
  if (v && typeof v === 'object' && v.__t) return resolveLang(v[lg], lg);
  if (typeof v === 'string') return v.replace(/«([^|»]*)\|([^»]*)»/g, (m, a, b) => (lg === 'pl' ? a : b));
  if (Array.isArray(v)) return v.map(x => resolveLang(x, lg));
  if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = resolveLang(v[k], lg); return o; }
  return v;
}

/* ---------- sprawdzanie ---------- */
const errText = r => r.err ? `${r.err}${r.file ? ` (${r.file}${r.line ? ':' + r.line : ''})` : ''}` : '';
const brief = r => ({ tests: (r.tests || []).map(x => { const o = { name: x.name, cls: x.cls || '', status: x.status }; if (x.msg) o.msg = x.msg; return o; }), err: r.err || undefined, file: r.file || undefined, line: r.line || undefined });
const failingNames = r => (r.tests || []).filter(x => x.status === 'fail' || x.status === 'error').map(x => x.name).sort().join(', ') || '—';
let ntask = 0;
async function verify(C, E) {
  const ids = new Set();
  for (const ch of C) for (const L of ch.lessons) {
    if (ids.has(L.id)) P(L.id, 'duplicate lesson id'); ids.add(L.id);
    for (let i = 0; i < (L.ex || []).length; i++) {
      const w = `${L.id} ex${i}`;
      try { await verifyEx(L.ex[i], w, E); } catch (e) { P(w, 'example crashed: ' + (e.stack || e)); }
    }
    for (let j = 0; j < L.tasks.length; j++) {
      const t = L.tasks[j]; ntask++;
      const w = `${L.id} t${j} (${t.t})`;
      t.id = `${L.id}-${j}`;
      if (![1, 2, 3].includes(t.l)) P(w, 'bad level');
      if (!t.q) P(w, 'missing q');
      if (t.why === undefined && t.t !== 'code') P(w, 'missing why');
      try { await verifyTask(t, w, E); } catch (e) { P(w, 'verify crashed: ' + (e.stack || e)); }
    }
  }
}
async function verifyEx(ex, w, E) {
  if (ex.main) {
    const r = await E.script(ex.files, ex.main, ex.stdin || '');
    if (r.err && !ex.allowErr) P(w, 'example error ' + errText(r));
    ex.out = norm(r.out); if (r.err) ex.err = r.tb || r.err;
  } else if (ex.files && Object.keys(ex.files).some(f => /(^|\/)test|_test\.|Tests?\.\w+$/.test(f))) {
    const r = await E.tests(ex.files, ex.fw);
    if (r.err && !ex.allowErr) P(w, 'example tests error ' + errText(r));
    if (!r.err && !(r.tests || []).length) P(w, 'example has no tests');
    if (ex.green !== false && !ex.allowErr && !KCheck.allGreen(r)) P(w, 'example tests are not all green (set green:false if intended): ' + failingNames(r));
    ex.res = brief(r);
  }
}
async function verifyTask(t, w, E) {
  switch (t.t) {
    case 'quiz': {
      if (!(t.a >= 0 && t.a < t.opts.length)) P(w, 'bad answer index');
      if (new Set(t.opts.map(String)).size !== t.opts.length) P(w, 'duplicate opts');
      if (t.opts.some(o => !String(o).trim())) P(w, 'empty option');
      let got = null;
      if (t.kind === 'out') { const r = await E.script(t.files, t.main, t.stdin || ''); if (r.err) { P(w, 'quiz code error ' + errText(r)); break; } got = norm(r.out); }
      else if (t.kind === 'res') {
        const r = await E.tests(t.files, t.fw); if (r.err && t.mode !== 'err') { P(w, 'quiz tests error ' + errText(r)); break; }
        const s = KCheck.summary(r);
        got = t.mode === 'which' ? failingNames(r) : t.mode === 'n' ? String(s.n) : KCheck.sumText(s.pass, s.fail);
      }
      if (got !== null) {
        if (got !== norm(t.opts[t.a])) P(w, `answer mismatch: got ${JSON.stringify(got)} vs ${JSON.stringify(norm(t.opts[t.a]))}`);
        t.opts.forEach((op, k) => { if (k !== t.a && norm(op) === got) P(w, 'another option also correct'); });
      }
      break;
    }
    case 'fill': {
      const fn = t.file; const src = t.files[fn];
      if (src === undefined) { P(w, 'fill file missing: ' + fn); break; }
      const blanks = (src.match(/___/g) || []).length;
      if (blanks !== t.ans.length) P(w, `blank count mismatch (${blanks} vs ${t.ans.length})`);
      if (t.run === false) break;
      let k = 0; const filled = Object.assign({}, t.files, { [fn]: src.replace(/___/g, () => t.ans[k++][0]) });
      const r = await KCheck.fillTask(t, filled, E);
      if (!r.ok) P(w, 'filled code fails: ' + (errText(r.run) || failingNames(r.run) || JSON.stringify(norm(r.run.out))));
      // każda wpisana inna wersja też musi działać
      for (let i = 0; i < t.ans.length; i++) for (const alt of t.ans[i].slice(1)) {
        let q = 0; const f2 = Object.assign({}, t.files, { [fn]: src.replace(/___/g, () => (q++ === i ? alt : t.ans[q - 1][0])) });
        const r2 = await KCheck.fillTask(t, f2, E); if (!r2.ok) P(w, `alternative answer "${alt}" for blank ${i + 1} fails`);
      }
      break;
    }
    case 'bug': {
      const fn = t.file; const src = t.files[fn];
      if (src === undefined) { P(w, 'bug file missing: ' + fn); break; }
      const lines = src.split('\n'); if (t.line < 0 || t.line >= lines.length) { P(w, 'bad line'); break; }
      const run = f => (t.main ? E.script(f, t.main, t.stdin || '') : E.tests(f, t.fw));
      const r = await run(t.files);
      if (t.main) {
        if (t.noerr) { if (r.err) P(w, 'logic bug program errors: ' + errText(r)); t.got = norm(r.out); if (t.expect !== undefined && t.got === norm(t.expect)) P(w, 'buggy program already prints the expected output'); }
        else { if (!r.err) { P(w, 'bug program does not error'); break; } if ((r.file !== fn || r.line !== t.line + 1) && !t.cause) P(w, `error at ${r.file}:${r.line}, expected ${fn}:${t.line + 1}: ${errText(r)}`); t.err = r.err; }
      } else {
        t.res = brief(r);
        if (t.noerr) {
          if (r.err) P(w, 'logic bug: tests do not start: ' + errText(r));
          else if (KCheck.allGreen(r) && !t.stillGreen) P(w, 'logic bug: all tests already green');
          else if ((r.tests || []).some(x => x.status === 'error')) P(w, 'logic bug: a test errors (expected only failed assertions): ' + failingNames(r));
        } else {
          const at = [r.err ? r : null].concat((r.tests || []).filter(x => x.status === 'error')).filter(Boolean);
          if (!at.length) { P(w, 'bug: nothing errors' + (KCheck.summary(r).fail ? ' (only failed assertions – use noerr)' : '')); break; }
          if (!t.cause && !at.some(x => x.file === fn && x.line === t.line + 1)) P(w, `error at ${at.map(x => x.file + ':' + x.line).join(', ')}, expected ${fn}:${t.line + 1}: ${at[0].err || at[0].msg}`);
          t.err = at[0].err || at[0].msg;
        }
      }
      if (t.fixcheck === false) break;
      const fixed = lines.slice(); fixed[t.line] = /^\s/.test(t.fix) ? t.fix : lines[t.line].replace(/^(\s*).*$/, '$1') + t.fix.trim();
      const r2 = await run(Object.assign({}, t.files, { [fn]: fixed.join('\n') }));
      if (t.main) { if (r2.err) P(w, 'fix does not work: ' + errText(r2)); else if (t.expect !== undefined && norm(r2.out) !== norm(t.expect)) P(w, `fixed output ${JSON.stringify(norm(r2.out))} != ${JSON.stringify(t.expect)}`); }
      else if (!KCheck.allGreen(r2)) P(w, 'fixed code is not all green: ' + (errText(r2) || failingNames(r2)));
      break;
    }
    case 'code': {
      if (!t.edit) { P(w, 'missing edit'); break; }
      const good = await KCheck.codeTask(t, t.sol, E, lang);
      if (!good.ok) P(w, 'solution fails: ' + good.msgs.join(' | ') + (good.run && good.run.err ? ' ' + errText(good.run) : '') + (good.mut ? ' mutants alive: ' + good.mut.filter(m => !m.killed).map(m => (m.bad ? '[NOT APPLICABLE] ' : '') + m.d).join('; ') : ''));
      const st = await KCheck.codeTask(t, t.start, E, lang);
      if (st.ok) P(w, 'start code already passes');
      if (t.kind === 'tests' && !(t.mut || []).length) P(w, 'tests task without mutants');
      break;
    }
    default: P(w, 'unknown type ' + t.t);
  }
}

/* ---------- plomby ---------- */
function shuffleSeeded(arr, seed) { const a = arr.slice(); let x = 0; for (const ch of seed) x = (Math.imul(x ^ ch.charCodeAt(0), 16777619) + 0x9e3779b9) >>> 0; for (let i = a.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const SECRET = ['a', 'ans', 'line', 'sol', 'fix', 'why', 'expect'];
function sealCourse(C, lg, cid) {
  const o = clone(C);
  for (const ch of o) for (const L of ch.lessons) for (const [j, t] of L.tasks.entries()) {
    t.id = cid + ':' + L.id + '-' + j;
    const sec = {}; for (const k of SECRET) if (t[k] !== undefined) sec[k] = t[k];
    if (t.t === 'quiz') { t.ah = Seal.h(t.id, t.opts[t.a]); t.opts = shuffleSeeded(t.opts, t.id); }
    if (t.t === 'fill') { t.ansh = t.ans.map((v, i) => v.map(x => Seal.h(t.id + '#' + i, Seal.nrm(x)))); t.answ = t.ans.map(v => Math.max(...v.map(x => x.length))); }
    if (t.t === 'bug') t.lh = Seal.h(t.id, t.line);
    for (const k of SECRET) delete t[k];
    t.lg = lg; t.x = Seal.seal(t.id + '/' + lg, sec);
    const back = Seal.open(t); for (const k of SECRET) if (k !== 'a' && JSON.stringify(back[k]) !== JSON.stringify(sec[k])) problems.push(`${t.id}: seal round-trip failed for ${k}`);
  }
  return o;
}
const pooled = data => {
  const cnt = new Map();
  const walk = v => { if (typeof v === 'string') { if (v.length >= 120) cnt.set(v, (cnt.get(v) || 0) + 1); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(data);
  const pool = [...cnt].filter(([, n]) => n > 1).map(([v]) => v).sort();
  const idx = new Map(pool.map((v, i) => [v, i]));
  const body = JSON.stringify(data, (k, v) => (typeof v === 'string' && idx.has(v) ? '\u0000P' + idx.get(v) + '\u0000' : v)).replace(/"\\u0000P(\d+)\\u0000"/g, 'P[$1]');
  return { pool, body };
};

(async () => {
  const t0 = Date.now();
  const [onlyCourse, onlyCh] = ONLY ? ONLY.split(':') : [];
  const out = {}; const stats = [];
  for (const cid of COURSES) {
    if (!fs.existsSync(path.join(ROOT, 'content', cid))) continue;
    if (onlyCourse && onlyCourse !== cid) continue;
    out[cid] = {};
    const ONLY_FW = (process.argv.find(a => a.startsWith('--fw=')) || '').slice(5);
    for (const fw of (VARIANTS[cid] || [null]).filter(f => !ONLY_FW || !f || f === ONLY_FW)) {
    curCourse = cid + (fw ? '/' + fw : ''); lang = 'pl';
    let base = load(cid, fw);
    if (onlyCh) base = base.filter(c => onlyCh.split(',').includes(c.id) || onlyCh.split(',').includes(String(base.indexOf(c) + 1).padStart(2, '0')));
    const PER_LEVEL = [17, 17, 12];
    for (const ch of base) { const c = [0, 0, 0]; ch.lessons.forEach(L => { L.ex = L.ex || []; L.tasks.forEach(t => c[t.l - 1]++); }); if (c.join() !== PER_LEVEL.join()) problems.push(`[${curCourse}] ${ch.id}: tasks per level ${c.join('/')} (expected ${PER_LEVEL.join('/')})`); }
    const E = ENGINES[cid](fw); const res = {};
    for (const lg of ['pl', 'en']) {
      lang = lg; const C = resolveLang(clone(base), lg);
      if (lg === 'en' && PL_ONLY) { res.en = C; break; }
      await verify(C, E); res[lg] = C;
    }
    E.close();
    const sfx = fw && fw !== VARIANTS[cid][0] ? '_' + fw : '';
    out[cid]['pl' + sfx] = sealCourse(res.pl, 'pl', cid); out[cid]['en' + sfx] = sealCourse(res.en, 'en', cid);
    const nL = base.reduce((a, c) => a + c.lessons.length, 0), nT = base.reduce((a, c) => a + c.lessons.reduce((b, L) => b + L.tasks.length, 0), 0);
    stats.push(`${curCourse}: ${base.length} chapters, ${nL} lessons, ${nT} tasks (engine runs: ${E.runs})`);
    }
  }
  console.log(stats.join('\n') + `\nchecked ${ntask} tasks incl. EN in ${Math.round((Date.now() - t0) / 1000)} s`);
  if (problems.length) { console.log(`\n${problems.length} problem(s):`); problems.forEach(p => console.log(' - ' + p)); process.exit(1); }
  const pc = pooled(out);
  const js = '// GENERATED by tools/build.js – do not edit by hand. Edit content/<kurs>/*.js and run: node tools/build.js\n(function () {\nconst P = ' + JSON.stringify(pc.pool) + ';\nwindow.COURSES = ' + pc.body + ';\n})();\n';
  const eng = '// GENERATED by tools/build.js from python/kapitest.py – do not edit by hand\nwindow.KT_PY = ' + JSON.stringify(fs.readFileSync(path.join(ROOT, 'python', 'kapitest.py'), 'utf8')) + ';\n';
  const cur = p => { try { return fs.readFileSync(path.join(ROOT, 'js', 'data', p), 'utf8'); } catch (e) { return ''; } };
  if (CHECK) {
    if (!ONLY && (cur('course.js') !== js || cur('engines.js') !== eng)) { console.log('js/data/*.js is not up to date – run: node tools/build.js'); process.exit(1); }
    console.log('OK');
  } else if (!ONLY) {
    fs.mkdirSync(path.join(ROOT, 'js', 'data'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'js', 'data', 'course.js'), js);
    fs.writeFileSync(path.join(ROOT, 'js', 'data', 'engines.js'), eng);
    console.log('written js/data/course.js', Math.round(js.length / 1024) + ' KB, js/data/engines.js', Math.round(eng.length / 1024) + ' KB');
  } else console.log('OK (--only: nothing written)');
  process.exit(0);
})();
