/* ================= Silniki języków w przeglądarce =================
   ENG[kurs] = { state, onState(f), tests(files, fw), script(files, main, stdin) } – wyniki jak w python/kapitest.py:
     tests  -> { tests: [{ id, cls, name, status: 'pass'|'fail'|'error'|'skip', msg, file, line, ms }], out, err?, file?, line? }
     script -> { out, err?, etype?, file?, line?, tb? }
   Python: Pyodide (CPython w WebAssembly) w Web Workerze + python/kapitest.py (js/data/engines.js), prawdziwe unittest i pytest.
   Pozostałe kursy dopisują się do ENG we własnych plikach (js/engines/*.js).                                         */
(function () {
  const PYO = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const TIMEOUT = 25000;
  function pyEngine() {
    let worker = null, ready = null, seq = 0, state = 'idle';
    const waiting = {}, listeners = new Set();
    const setState = s => { state = s; listeners.forEach(f => { try { f(s); } catch (e) { } }); };
    const src = () => `self.KT=${JSON.stringify(window.KT_PY || '')};
importScripts("${PYO}pyodide.js");
let py, hasPytest=false;
const R=(async()=>{
  py=await loadPyodide({indexURL:"${PYO}"});
  py.FS.mkdirTree("/home/pyodide/kt"); py.FS.writeFile("/home/pyodide/kt/kapitest.py", self.KT);
  py.runPython("import sys, json\\nsys.path.insert(0, '/home/pyodide/kt')\\nimport kapitest");
  postMessage({t:'ready'});
})().catch(e=>postMessage({t:'fail',m:String(e)}));
onmessage=async e=>{
  await R; const d=e.data;
  try{
    if(d.args && d.args.framework==='pytest' && !hasPytest){ await py.loadPackage("pytest"); hasPytest=true; }
    py.globals.set('KT_ARGS', JSON.stringify(d.args||{}));
    const r=py.runPython("kapitest.J(getattr(kapitest, '"+d.fn+"'), **json.loads(KT_ARGS))");
    postMessage({t:'res',id:d.id,r:JSON.parse(r)});
  }catch(err){ postMessage({t:'res',id:d.id,r:{internal:true,err:String(err)}}); }
};`;
    function boot() {
      if (ready) return ready;
      setState('loading');
      ready = new Promise((res, rej) => {
        try { worker = new Worker(URL.createObjectURL(new Blob([src()], { type: 'text/javascript' }))); } catch (e) { setState('fail'); rej(e); return; }
        worker.onmessage = ev => {
          const m = ev.data;
          if (m.t === 'ready') { setState('ready'); res(); }
          else if (m.t === 'fail') { setState('fail'); rej(new Error(m.m)); }
          else if (m.t === 'res') { const w = waiting[m.id]; if (w) { clearTimeout(w.timer); delete waiting[m.id]; w.res(m.r); } }
        };
        worker.onerror = e => { setState('fail'); rej(e); };
      });
      return ready;
    }
    function restart() {
      try { worker && worker.terminate(); } catch (e) { }
      worker = null; ready = null;
      for (const id in waiting) { clearTimeout(waiting[id].timer); waiting[id].res({ timeout: true, err: 'TimeoutError: ' + (window.tr ? tr('timeout') : 'timeout') }); delete waiting[id]; }
      setState('idle');
    }
    // ?kt=local – testy uruchamia tools/devserver.py (lokalny python3), do pracy bez internetu
    const LOCAL = /[?&]kt=local\b/.test(location.search);
    async function call(fn, args) {
      if (LOCAL) { setState('busy'); const r = await fetch('/kt/' + fn, { method: 'POST', body: JSON.stringify(args) }).then(x => x.json()).catch(e => ({ internal: true, err: String(e) })); setState('ready'); return r; }
      try { await boot(); } catch (e) { return { internal: true, err: String(e && e.message || e) }; }
      return new Promise(res => {
        const id = ++seq;
        waiting[id] = { res, timer: setTimeout(restart, TIMEOUT) };
        setState('busy');
        worker.postMessage({ id, fn, args });
      }).then(r => { if (state === 'busy') setState('ready'); return r; });
    }
    return {
      get state() { return state; }, onState(f) { listeners.add(f); return () => listeners.delete(f); }, boot, restart,
      label: 'Python 3.12 · unittest · pytest',
      tests: (files, fw) => call('run_tests', { files, framework: fw || 'unittest' }),
      script: (files, main, stdin) => call('run_script', { files, main: main || 'main.py', stdin: stdin || '' }),
    };
  }
  window.ENG = window.ENG || {};
  window.ENG.py = pyEngine();
})();
