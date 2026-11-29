/* ===== Silnik Javy: KapiJava (KapiSharp w trybie Javy) + KapiJUnit (js/engines/java/*.js) – działa w przeglądarce, bez serwera =====
   Ten sam kod uruchamia tools/build.js (tools/java.js), więc wyniki w aplikacji są takie same jak przy weryfikacji treści. */
(function () {
  let state = 'ready'; const listeners = new Set();
  const setState = s => { state = s; listeners.forEach(f => { try { f(s); } catch (e) { } }); };
  const later = fn => new Promise(res => { setState('busy'); setTimeout(() => { let r; try { r = fn(); } catch (e) { r = { internal: true, err: String(e && e.message || e) }; } setState('ready'); res(r); }, 30); });
  window.ENG = window.ENG || {};
  window.ENG.java = {
    get state() { return state; }, onState(f) { listeners.add(f); return () => listeners.delete(f); },
    boot: () => Promise.resolve(), restart() { setState('ready'); },
    label: 'Java 21 · JUnit 5 (Jupiter)',
    tests: (files) => later(() => window.CS.junit(files)),
    script: (files, main, stdin) => later(() => window.CS.jscript(files, main, stdin || '')),
  };
})();
