/* ===== Silnik C++: KapiC++ (KapiSharp w trybie C++) + KapiCppTest (js/engines/cpp/*.js) – działa w przeglądarce, bez serwera =====
   Microsoft CppUnitTest albo GoogleTest (wybór w ustawieniach kursu). Ten sam kod uruchamia tools/build.js (tools/cpp.js),
   więc wyniki w aplikacji są takie same jak przy weryfikacji treści. */
(function () {
  let state = 'ready'; const listeners = new Set();
  const setState = s => { state = s; listeners.forEach(f => { try { f(s); } catch (e) { } }); };
  const later = fn => new Promise(res => { setState('busy'); setTimeout(() => { let r; try { r = fn(); } catch (e) { r = { internal: true, err: String(e && e.message || e) }; } setState('ready'); res(r); }, 30); });
  window.ENG = window.ENG || {};
  window.ENG.cpp = {
    get state() { return state; }, onState(f) { listeners.add(f); return () => listeners.delete(f); },
    boot: () => Promise.resolve(), restart() { setState('ready'); },
    label: 'C++14 · MSVC (Visual Studio 2022)',
    tests: (files, fw) => later(() => window.CS.cpptest(files, fw)),
    script: (files, main, stdin) => later(() => window.CS.cppscript(files, main, stdin || '')),
  };
})();
