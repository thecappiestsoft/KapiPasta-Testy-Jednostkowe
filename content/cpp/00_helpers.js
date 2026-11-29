// Kurs C++: testy jednostkowe w Visual Studio 2022 (MSVC, C++14) – Microsoft CppUnitTest albo GoogleTest.
// Rozwiązanie = projekt aplikacji konsolowej (Kalkulator.h, Kalkulator.cpp, main.cpp) + projekt testów (KalkulatorTest.cpp).
// Ta sama treść jest budowana dwa razy: FW === 'cppunit' (TEST_CLASS / TEST_METHOD / Assert::…) i FW === 'gtest'
// (TEST / TEST_F / EXPECT_…). W kodzie testów piszemy asercje neutralnie – @EQ(5, wynik), @TRUE(…), @THROW(…, typ) …
// – a UT(…) zamienia je na składnię wybranego frameworka. Id zadań są takie same w obu wersjach.
/* eslint-disable no-unused-vars */
const GTEST = FW === 'gtest';
const F2 = (ms, gt) => (GTEST ? gt : ms);
const FWN = F2('Microsoft CppUnitTest', 'GoogleTest');
const ind = (s, n) => String(s).split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');
// nagłówki biblioteki standardowej potrzebne w kodzie (kolejność jak zwykle w VS)
const STDH = [['iostream', /\b(cout|cin|endl|cerr)\b/], ['string', /\bstring\b|\bto_string\b|\bgetline\b|\bstoi\b|\bstod\b/], ['vector', /\bvector\b/], ['map', /\bmap\b/], ['set', /\bset\b/], ['tuple', /\b(tuple|make_tuple)\b/],
  ['algorithm', /\b(sort|reverse|find|find_if|count|count_if|max_element|min_element|all_of|any_of|remove_if|transform|unique|swap|is_sorted|shuffle)\s*\(/], ['numeric', /\baccumulate\b/], ['cmath', /\b(sqrt|pow|fabs|round|floor|ceil)\s*\(/],
  ['stdexcept', /\b(invalid_argument|out_of_range|runtime_error|logic_error|domain_error|overflow_error|length_error)\b/], ['sstream', /\b(stringstream|ostringstream|istringstream)\b/], ['iomanip', /\b(setprecision|setw|setfill)\b/], ['random', /\bmt19937\b/], ['functional', /\bfunction</], ['cctype', /\b(toupper|tolower|isdigit|isalpha|isupper|islower|isspace)\s*\(/]];
const strip = s => String(s).replace(/"(?:\\.|[^"\\])*"/g, '""').replace(/\/\/[^\n]*/g, '');
const sysInc = (code, o = {}) => { const src = strip(code); const need = STDH.filter(([h, re]) => (o.inc || []).includes(h) || (re.test(src) && !(o.skip || []).includes(h))).map(([h]) => h); for (const h of o.inc || []) if (!need.includes(h)) need.push(h); return need.map(h => `#include <${h}>`).join('\n'); };
// plik nagłówkowy: #pragma once + #include + treść (w nagłówkach zawsze std::, bez using namespace)
const HDR = (body, o = {}) => { const inc = [(o.hdrs || []).map(h => `#include "${h}"`).join('\n'), sysInc(body, o)].filter(Boolean).join('\n'); return '#pragma once\n' + (inc ? inc + '\n' : '') + '\n' + body + '\n'; };
// plik .cpp z definicjami: #include "X.h" + nagłówki
const CPPF = (hdr, body, o = {}) => { const inc = [`#include "${hdr}"`, sysInc(body, o)].filter(Boolean).join('\n'); return inc + '\n' + (o.std ? '\nusing namespace std;\n' : '') + '\n' + body + '\n'; };
// main.cpp aplikacji konsolowej
const MAINC = (body, o = {}) => { const code = body + (o.extra || ''); const inc = [sysInc('cout ' + code, o), (o.hdrs || []).map(h => `#include "${h}"`).join('\n')].filter(Boolean).join('\n'); return inc + '\n\nusing namespace std;\n\n' + (o.extra ? o.extra + '\n\n' : '') + 'int main()\n{\n' + ind(body, 4) + '\n    return 0;\n}\n'; };

/* ---------- neutralne asercje -> CppUnitTest / GoogleTest ---------- */
// @EQ(oczekiwana, wynik) @NE(a, b) @NEAR(oczekiwana, wynik, tolerancja) @TRUE(warunek) @FALSE(warunek) @THROW(instrukcja, typ)
// @NOTHROW(instrukcja) @FAIL("komunikat"); @VEQ(oczekiwany_wektor, wynik) – kontenery; wersje z komunikatem: @EQM(a, b, "kom") @TRUEM(w, "kom") @FALSEM(w, "kom") @NEARM(a, b, t, "kom")
function splitTop(s) { const out = []; let d = 0, cur = '', q = null; for (let i = 0; i < s.length; i++) { const ch = s[i]; if (q) { cur += ch; if (ch === '\\') { cur += s[++i]; continue; } if (ch === q) q = null; continue; } if (ch === '"' || ch === '\'') { q = ch; cur += ch; continue; } if ('([{'.includes(ch)) d++; if (')]}'.includes(ch)) d--; if (!d && ch === ',') { out.push(cur.trim()); cur = ''; continue; } cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; }
const isStrLit = s => /^"(?:\\.|[^"\\])*"$/.test(s);
const wide = s => (isStrLit(s) ? 'L' + s : s);
function asr(code) {
  let out = '', i = 0;
  const re = /@(EQM|EQ|VEQ|NEARM|NEAR|NE|TRUEM|TRUE|FALSEM|FALSE|THROW|NOTHROW|FAIL)\(/g;
  let m;
  while ((m = re.exec(code))) {
    out += code.slice(i, m.index);
    let d = 1, j = m.index + m[0].length, q = null;
    for (; j < code.length && d; j++) { const ch = code[j]; if (q) { if (ch === '\\') { j++; continue; } if (ch === q) q = null; continue; } if (ch === '"' || ch === '\'') q = ch; else if (ch === '(') d++; else if (ch === ')') d--; }
    const a = splitTop(code.slice(m.index + m[0].length, j - 1));
    let semi = code[j] === ';'; const end = semi ? j + 1 : j;
    out += one(m[1], a);
    i = end; re.lastIndex = end;
  }
  return out + code.slice(i);
  function one(k, a) {
    const ex = s => (isStrLit(s) && !GTEST ? `string(${s})` : s);
    switch (k) {
      case 'EQ': return F2(`Assert::AreEqual(${ex(a[0])}, ${a[1]});`, `EXPECT_EQ(${a[0]}, ${a[1]});`);
      // kontenery (vector, map): CppUnitTest nie umie ich wypisać, więc porównujemy operatorem ==
      case 'VEQ': return F2(`Assert::IsTrue(${a[0]} == ${a[1]});`, `EXPECT_EQ(${a[0]}, ${a[1]});`);
      case 'EQM': return F2(`Assert::AreEqual(${ex(a[0])}, ${a[1]}, ${wide(a[2])});`, `EXPECT_EQ(${a[0]}, ${a[1]}) << ${a[2]};`);
      case 'NE': return F2(`Assert::AreNotEqual(${ex(a[0])}, ${a[1]});`, `EXPECT_NE(${a[0]}, ${a[1]});`);
      case 'NEAR': return F2(`Assert::AreEqual(${a[0]}, ${a[1]}, ${a[2]});`, `EXPECT_NEAR(${a[0]}, ${a[1]}, ${a[2]});`);
      case 'NEARM': return F2(`Assert::AreEqual(${a[0]}, ${a[1]}, ${a[2]}, ${wide(a[3])});`, `EXPECT_NEAR(${a[0]}, ${a[1]}, ${a[2]}) << ${a[3]};`);
      case 'TRUE': return F2(`Assert::IsTrue(${a[0]});`, `EXPECT_TRUE(${a[0]});`);
      case 'TRUEM': return F2(`Assert::IsTrue(${a[0]}, ${wide(a[1])});`, `EXPECT_TRUE(${a[0]}) << ${a[1]};`);
      case 'FALSE': return F2(`Assert::IsFalse(${a[0]});`, `EXPECT_FALSE(${a[0]});`);
      case 'FALSEM': return F2(`Assert::IsFalse(${a[0]}, ${wide(a[1])});`, `EXPECT_FALSE(${a[0]}) << ${a[1]};`);
      case 'THROW': return F2(`Assert::ExpectException<${a[1]}>([&] { ${a[0]}; });`, `EXPECT_THROW(${a[0]}, ${a[1]});`);
      case 'NOTHROW': return F2(`${a[0]};`, `EXPECT_NO_THROW(${a[0]});`);
      case 'FAIL': return F2(`Assert::Fail(${wide(a[0])});`, `FAIL() << ${a[0]};`);
    }
  }
}
// plik testów: UT('KalkulatorTest', [['Dodaj_2i3_Zwraca5', 'ciało z @EQ…'], …], { hdrs: ['Kalkulator.h'], fields, init, cleanup, inc, extra, noUsing, noStd })
// CppUnitTest: TEST_CLASS w namespace KapiTesty, TEST_METHOD_INITIALIZE(SetUp) / TEST_METHOD_CLEANUP(TearDown)
// GoogleTest: TEST(Suite, Test), a gdy są pola albo SetUp – klasa fixture : public ::testing::Test i TEST_F
function UT(cls, tests, o = {}) {
  const hdrs = o.hdrs || [];
  const bodyAll = tests.map(t => (typeof t === 'string' ? t : t[1])).join('\n') + (o.fields || '') + (o.init || '') + (o.extra || '');
  const useStd = !o.noStd && !!o.std || !o.noStd && /\b(string|vector|map|set|pair|invalid_argument|out_of_range|runtime_error|logic_error|exception|domain_error|overflow_error|ostringstream|istringstream|stringstream|to_string|sort|count|find|accumulate|max_element|min_element|mt19937|function)\b/.test(strip(asr(bodyAll)));
  const sys = sysInc(asr(bodyAll).replace(/@\w+\(/g, '('), Object.assign({}, o, { skip: ['iostream'].concat(o.skip || []) }));
  const top = ['#include "pch.h"', GTEST ? null : '#include "CppUnitTest.h"', ...hdrs.map(h => `#include "${h}"`), sys].filter(Boolean).join('\n');
  const usings = [GTEST || o.noUsing ? null : 'using namespace Microsoft::VisualStudio::CppUnitTestFramework;', useStd ? 'using namespace std;' : null].filter(Boolean).join('\n');
  const T = t => (typeof t === 'string' ? { raw: asr(t) } : { name: t[0], body: asr(t[1]), pre: t[2] });
  const ts = tests.map(T);
  if (!GTEST) {
    const parts = [];
    if (o.fields) parts.push(asr(o.fields));
    if (o.init) parts.push('TEST_METHOD_INITIALIZE(SetUp)\n{\n' + ind(asr(o.init), 4) + '\n}');
    if (o.cleanup) parts.push('TEST_METHOD_CLEANUP(TearDown)\n{\n' + ind(asr(o.cleanup), 4) + '\n}');
    for (const t of ts) parts.push(t.raw !== undefined ? t.raw : (t.pre ? t.pre + '\n' : '') + `TEST_METHOD(${t.name})\n{\n` + ind(t.body, 4) + '\n}');
    if (o.extra) parts.push(asr(o.extra));
    const body = `TEST_CLASS(${cls})\n{\npublic:\n` + ind(parts.join('\n\n'), 4) + '\n};';
    return top + '\n\n' + usings + '\n\n' + (o.before ? o.before + '\n\n' : '') + 'namespace KapiTesty\n{\n' + ind(body, 4) + '\n}\n';
  }
  const fixture = !!(o.fields || o.init || o.cleanup || o.extra);
  const parts = [];
  if (fixture) {
    const mem = [];
    if (o.fields) mem.push(asr(o.fields));
    if (o.init) mem.push('void SetUp() override\n{\n' + ind(asr(o.init), 4) + '\n}');
    if (o.cleanup) mem.push('void TearDown() override\n{\n' + ind(asr(o.cleanup), 4) + '\n}');
    if (o.extra) mem.push(asr(o.extra));
    parts.push(`class ${cls} : public ::testing::Test\n{\nprotected:\n` + ind(mem.join('\n\n'), 4) + '\n};');
  }
  for (const t of ts) parts.push(t.raw !== undefined ? t.raw : (t.pre ? t.pre.replace(/^\/\/.*$/m, x => x) + '\n' : '') + `${fixture ? 'TEST_F' : 'TEST'}(${cls}, ${t.name})\n{\n` + ind(t.body, 4) + '\n}');
  return top + '\n' + (usings ? '\n' + usings + '\n' : '') + '\n' + (o.before ? o.before + '\n\n' : '') + parts.join('\n\n') + '\n';
}
// fragment testu w teorii (bez nagłówków pliku)
const TM = (name, body, cls = 'KalkulatorTest') => GTEST ? `TEST(${cls}, ${name})\n{\n${ind(asr(body), 4)}\n}` : `TEST_METHOD(${name})\n{\n${ind(asr(body), 4)}\n}`;
// nazwa makra / asercji w tekście
const A = { EQ: F2('Assert::AreEqual', 'EXPECT_EQ'), NE: F2('Assert::AreNotEqual', 'EXPECT_NE'), TRUE: F2('Assert::IsTrue', 'EXPECT_TRUE'), FALSE: F2('Assert::IsFalse', 'EXPECT_FALSE'), NEAR: F2('Assert::AreEqual(a, b, tolerancja)', 'EXPECT_NEAR'), THROW: F2('Assert::ExpectException', 'EXPECT_THROW'), FAIL: F2('Assert::Fail', 'FAIL()'), TEST: F2('TEST_METHOD', 'TEST'), CLASS: F2('TEST_CLASS', 'TEST(Grupa, Nazwa)'), INIT: F2('TEST_METHOD_INITIALIZE', 'SetUp()'), CLEAN: F2('TEST_METHOD_CLEANUP', 'TearDown()') };

// kopia plików z zamianą tekstu w jednym pliku (domyślnie w pliku testów)
const rep = (files, a, b, f) => { const k = f || Object.keys(files).find(isTestFile); if (!files[k].includes(a)) throw new Error('rep: not found: ' + a); return Object.assign({}, files, { [k]: files[k].replace(a, b) }); };
