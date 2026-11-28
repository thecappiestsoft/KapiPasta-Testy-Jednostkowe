/* ===== Silnik C#: interpreter KapiSharp + KapiMSTest (js/engines/cs/*.js) – działa w przeglądarce, bez serwera =====
   Ten sam kod uruchamia tools/build.js (tools/cs.js), więc wyniki w aplikacji są takie same jak przy weryfikacji treści. */
(function () {
  let state = 'ready'; const listeners = new Set();
  const setState = s => { state = s; listeners.forEach(f => { try { f(s); } catch (e) { } }); };
  // krótka pauza, żeby przeglądarka zdążyła pokazać „uruchamianie…” przed pracą interpretera
  const later = fn => new Promise(res => { setState('busy'); setTimeout(() => { let r; try { r = fn(); } catch (e) { r = { internal: true, err: String(e && e.message || e) }; } setState('ready'); res(r); }, 30); });
  window.ENG = window.ENG || {};
  window.ENG.cs = {
    get state() { return state; }, onState(f) { listeners.add(f); return () => listeners.delete(f); },
    boot: () => Promise.resolve(), restart() { setState('ready'); },
    label: 'C# 12 · .NET 8 · MSTest',
    tests: (files, fw) => later(() => window.CS.mstest(files)),
    script: (files, main, stdin) => later(() => window.CS.script(files, main, stdin || '')),
  };
})();
