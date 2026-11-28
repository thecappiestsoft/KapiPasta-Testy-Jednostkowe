/* ===== KapiCheck: sprawdzanie zadań – ten sam kod w przeglądarce (js/app.js) i w tools/build.js =====
   E = silnik języka: { tests(files, fw) -> {tests:[{name, cls, status, msg, file, line}], err?, file?, line?},
                        script(files, main, stdin) -> {out, err?, file?, line?} }
   Zadanie „napisz testy” (kind: 'tests') jest sprawdzane mutacyjnie: testy ucznia muszą przejść na poprawnym
   kodzie i wykryć KAŻDĄ błędną wersję (mutanta) – inaczej test niczego nie pilnuje. */
(function (G) {
  'use strict';
  const norm = s => String(s === undefined || s === null ? '' : s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  const T = (pl, en, lg) => (lg === 'en' ? en : pl);
  // podsumowanie przebiegu testów
  function summary(r) {
    const ts = (r && r.tests) || [];
    const p = ts.filter(x => x.status === 'pass').length, s = ts.filter(x => x.status === 'skip').length;
    return { n: ts.length, pass: p, fail: ts.length - p - s, skip: s, err: !!(r && r.err) };
  }
  const allGreen = r => { const s = summary(r); return !s.err && s.n > 0 && s.fail === 0; };
  const sumText = (p, f) => `✔ ${p} · ✘ ${f}`;
  // mutant: { f: plik, a: tekst, b: zamiana, d: opis } – zamienia PIERWSZE wystąpienie a na b
  function mutate(files, m) {
    const f = m.f || Object.keys(files).find(n => !/(^|\/)test|_test\.|Test\.|Tests?\./.test(n));
    const src = files[f];
    if (src === undefined || !src.includes(m.a)) return null;
    return Object.assign({}, files, { [f]: src.replace(m.a, m.b) });
  }
  async function codeTask(t, src, E, lg) {
    const files = Object.assign({}, t.files || {}, { [t.edit]: src });
    const out = { ok: false, msgs: [] };
    const r = await E.tests(files, t.fw);
    out.run = r;
    if (r.internal || r.timeout) { out.msgs.push(r.err || 'error'); return out; }
    if (r.err) { out.msgs.push(T('Testy się nie uruchomiły – popraw błąd w kodzie.', 'The tests did not start – fix the error in the code.', lg)); return out; }
    const s = summary(r);
    if (t.kind === 'impl') {
      if (!s.n) { out.msgs.push(T('Nie znaleziono żadnego testu.', 'No tests were found.', lg)); return out; }
      if (s.fail) { out.msgs.push(T(`Nie przechodzi testów: ${s.fail} z ${s.n}.`, `Failing tests: ${s.fail} of ${s.n}.`, lg)); return out; }
      out.ok = true; return out;
    }
    // kind: 'tests' – testy ucznia
    const min = t.min || 1;
    if (s.n < min) { out.msgs.push(T(`Za mało testów: ${s.n} (potrzeba co najmniej ${min}).`, `Too few tests: ${s.n} (at least ${min} needed).`, lg)); return out; }
    if (s.fail) { out.msgs.push(T('Twoje testy nie przechodzą na POPRAWNYM kodzie – sprawdź oczekiwane wartości.', 'Your tests fail on the CORRECT code – check the expected values.', lg)); return out; }
    for (const [re, pl, en] of t.need || []) if (!new RegExp(re).test(src)) out.msgs.push(lg === 'en' ? (en || pl) : pl);
    out.mut = [];
    for (const m of t.mut || []) {
      const fm = mutate(t.files || {}, m); if (!fm) { out.mut.push({ d: m.d, killed: false, bad: true }); continue; }
      fm[t.edit] = src;
      const rm = await E.tests(fm, t.fw);
      const killed = !!rm.err || summary(rm).fail > 0;
      out.mut.push({ d: m.d, killed });
    }
    const alive = out.mut.filter(x => !x.killed);
    if (alive.length) out.msgs.push(T(`Twoje testy nie wykryły ${alive.length} z ${out.mut.length} błędnych wersji kodu.`, `Your tests missed ${alive.length} of ${out.mut.length} buggy versions of the code.`, lg));
    out.ok = !out.msgs.length;
    return out;
  }
  async function fillTask(t, filled, E) {
    // filled = pliki po wpisaniu odpowiedzi
    if (t.main) { const r = await E.script(filled, t.main, t.stdin || ''); return { ok: !r.err && (t.expect === undefined || norm(r.out) === norm(t.expect)), run: r }; }
    const r = await E.tests(filled, t.fw);
    const s = summary(r);
    const ok = t.expect ? (!s.err && s.pass === t.expect[0] && s.fail === t.expect[1]) : allGreen(r);
    return { ok, run: r };
  }
  const api = { norm, summary, allGreen, sumText, mutate, codeTask, fillTask };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else G.KCheck = api;
})(typeof window !== 'undefined' ? window : globalThis);
