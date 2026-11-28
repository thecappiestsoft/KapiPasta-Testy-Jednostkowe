// Wspólne pomocnicze funkcje treści (wszystkie kursy). Ładowane przed content/<kurs>/*.js.
// Teksty: T('polski', 'English') albo krótko w jednym napisie «polski|English».
// Kod: c`...` (String.raw) – \n zostaje jako \n w kodzie; `\`` daje `, a `\${` daje ${.
/* eslint-disable no-unused-vars */
const arr2 = a => a.map(x => (Array.isArray(x) ? x : [x]));
const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// blok kodu w teorii (HTML jest escapowany)
const PRE = s => '<pre>' + escH(s) + '</pre>';
const CODEI = s => '<code>' + escH(s) + '</code>';
// tabelka w teorii: TABLE([nagłówki], [[wiersz], …]) – komórki to HTML
const TABLE = (head, rows) => `<table class="tt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
// ramka „Na egzaminie” w teorii
const EXAM = html => `<div class="exam">🎓 <b>«Na egzaminie INF.04|At the INF.04 exam»:</b> ${html}</div>`;
const TIP = html => `<div class="tip">💡 ${html}</div>`;

const Q_OUT = T('Co wypisze program?', 'What will the program print?');
const Q_RES = T('Uruchamiasz wszystkie testy. Co pokaże okno wyników testów?', 'You run all the tests. What will the test results window show?');
const Q_WHICH = T('Które testy zakończą się na czerwono (nie przejdą)?', 'Which tests will end up red (fail)?');
const Q_NUM = T('Ile testów znajdzie i uruchomi framework?', 'How many tests will the framework find and run?');
const Q_BUG = T('Testy nie mogą się wykonać – program zgłasza błąd. Kliknij linię z błędem.', 'The tests cannot run – the program reports an error. Click the line with the bug.');
const Q_LOGIC = T('Część testów jest czerwona. Kliknij linię z błędem.', 'Some tests are red. Click the line with the bug.');
const Q_BUGP = T('Program zgłasza błąd. Kliknij linię z błędem.', 'The program reports an error. Click the line with the bug.');
const Q_LOGICP = T('Program działa, ale daje zły wynik. Kliknij linię z błędem.', 'The program runs but gives a wrong result. Click the line with the bug.');

/* ---------- zadania (wspólne dla języków) ----------
   l = poziom 1 (podstawowe) / 2 (średnie) / 3 (zaawansowane); pierwsza opcja quizu jest poprawna (build to sprawdza,
   w aplikacji opcje są mieszane). files = { 'nazwa_pliku': kod, … } */
const fileWith = (files, mark) => Object.keys(files).find(f => files[f].includes(mark));
const isTestFile = f => /(^|\/)test[^/]*$|_test\.\w+$|Tests?\.\w+$|_tests?\.\w+$/.test(f);
const firstTest = files => Object.keys(files).find(isTestFile) || Object.keys(files)[0];
// zwykły quiz (o.files – kod do pokazania, nie jest uruchamiany)
const QZ = (l, q, opts, why, o = {}) => Object.assign({ t: 'quiz', l, q, opts, a: 0, why }, o);
// „co wypisze program” – o.main: plik startowy (domyślnie pierwszy)
const OUT = (l, files, opts, why, o = {}) => Object.assign({ t: 'quiz', l, q: Q_OUT, files, main: o.main || Object.keys(files)[0], opts, a: 0, kind: 'out', why }, o);
// „wynik testów”: opts = [[zaliczone, niezaliczone], …] (pierwsza para poprawna) – build uruchamia testy
const RES = (l, files, opts, why, o = {}) => Object.assign({ t: 'quiz', l, q: Q_RES, files, opts: opts.map(x => (Array.isArray(x) ? `✔ ${x[0]} · ✘ ${x[1]}` : x)), a: 0, kind: 'res', mode: 'sum', why }, o);
// „które testy są czerwone”: opts = nazwy testów połączone ', ' (alfabetycznie) albo '—'
const WHICH = (l, files, opts, why, o = {}) => Object.assign({ t: 'quiz', l, q: Q_WHICH, files, opts, a: 0, kind: 'res', mode: 'which', why }, o);
// „ile testów”
const NUM = (l, files, opts, why, o = {}) => Object.assign({ t: 'quiz', l, q: Q_NUM, files, opts: opts.map(String), a: 0, kind: 'res', mode: 'n', why }, o);
// uzupełnianie luk ___ w jednym z plików; ans: ['x', ['y', 'y2']]; po wpisaniu wszystkie testy mają być zielone
// (o.expect = [zaliczone, niezaliczone] – inny oczekiwany wynik; o.main – program zamiast testów, o.expect = wyjście)
const FILL = (l, q, files, ans, why, o = {}) => Object.assign({ t: 'fill', l, q, files, file: o.file || fileWith(files, '___'), ans: arr2(ans), why }, o);
// znajdź błąd: line = numer linii od 0 w pliku o.file (domyślnie plik testów); o.noerr – błąd logiczny (czerwone testy)
// line może być też tekstem – wtedy to pierwsza linia pliku, która go zawiera
const lineOf = (src, s) => { const i = String(src).split('\n').findIndex(x => x.includes(s)); if (i < 0) throw new Error('lineOf: not found: ' + s); return i; };
const BUG = (l, files, line, fix, why, o = {}) => { const file = o.file || (Object.keys(files).length === 1 ? Object.keys(files)[0] : firstTest(files)); return Object.assign({ t: 'bug', l, q: o.main ? (o.noerr ? Q_LOGICP : Q_BUGP) : (o.noerr ? Q_LOGIC : Q_BUG), files, file, line: typeof line === 'string' ? lineOf(resolvePl(files[file]), line) : line, fix, why }, o); };
// tekst PL z wartości dwujęzycznej (do liczenia linii)
const resolvePl = v => (v && v.__t ? v.pl : String(v)).replace(/«([^|»]*)\|([^»]*)»/g, '$1');
// napisz testy: edit = plik testów ucznia, start/sol – jego treść; mut = [[opis, 'tekst', 'zamiana'(, plik)], …]
// testy ucznia muszą przejść na kodzie z files i wykryć każdego mutanta; o.min – min. liczba testów; o.need = [[regex, 'pl', 'en']]
const TESTS = (l, q, files, edit, start, sol, mut, hint, o = {}) => Object.assign({ t: 'code', kind: 'tests', l, q, files, edit, start, sol, mut: mut.map(m => ({ d: m[0], a: m[1], b: m[2], f: m[3] })), hint }, o);
// napisz kod, który przejdzie gotowe testy: edit = plik z kodem ucznia
const IMPL = (l, q, files, edit, start, sol, hint, o = {}) => Object.assign({ t: 'code', kind: 'impl', l, q, files, edit, start, sol, hint }, o);
// przykład w teorii: pliki + scena z Kapi; o.main – uruchom program zamiast testów; o.green: false – testy mają być czerwone
const EX = (files, cap, o = {}) => Object.assign({ files, scene: Object.assign({ s: 'say', cap }, o.scene || {}) }, o);
