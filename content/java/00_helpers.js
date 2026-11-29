// Kurs Java: JUnit 5 (Jupiter) w IntelliJ IDEA, Java 21.
// Projekt = aplikacja konsolowa (src/main/java, np. Kalkulator.java, Main.java) + testy (src/test/java, np. KalkulatorTest.java).
// Test jest w tym samym pakiecie co testowana klasa (konwencja Maven/Gradle), więc widzi też elementy bez modyfikatora (pakietowe).
/* eslint-disable no-unused-vars */
const ind = (s, n) => String(s).split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');
// klasy Javy, które wymagają importu (w kolejności IntelliJ: najpierw org.*, potem java.*, na końcu import static)
const JIMP = { List: 'java.util', ArrayList: 'java.util', LinkedList: 'java.util', Map: 'java.util', HashMap: 'java.util', TreeMap: 'java.util', LinkedHashMap: 'java.util', Set: 'java.util', HashSet: 'java.util', TreeSet: 'java.util', LinkedHashSet: 'java.util',
  Arrays: 'java.util', Collections: 'java.util', Random: 'java.util', Scanner: 'java.util', Objects: 'java.util', Queue: 'java.util', ArrayDeque: 'java.util', Deque: 'java.util', NoSuchElementException: 'java.util', InputMismatchException: 'java.util',
  LocalDate: 'java.time', Period: 'java.time', DayOfWeek: 'java.time', DateTimeException: 'java.time', ChronoUnit: 'java.time.temporal',
  Supplier: 'java.util.function', Function: 'java.util.function', Predicate: 'java.util.function', Consumer: 'java.util.function', BiFunction: 'java.util.function', Stream: 'java.util.stream' };
const JUNIT = { Test: 'org.junit.jupiter.api', BeforeEach: 'org.junit.jupiter.api', AfterEach: 'org.junit.jupiter.api', BeforeAll: 'org.junit.jupiter.api', AfterAll: 'org.junit.jupiter.api', DisplayName: 'org.junit.jupiter.api', Disabled: 'org.junit.jupiter.api',
  ParameterizedTest: 'org.junit.jupiter.params', ValueSource: 'org.junit.jupiter.params.provider', CsvSource: 'org.junit.jupiter.params.provider', MethodSource: 'org.junit.jupiter.params.provider', Arguments: 'org.junit.jupiter.params.provider' };
const stripJ = s => String(s).replace(/"(?:\\.|[^"\\])*"/g, '""').replace(/\/\/[^\n]*/g, '');
// importy potrzebne w kodzie (adnotacje JUnit + klasy java.util / java.time)
function autoImports(code, o = {}) {
  const src = stripJ(code); const need = new Set(o.imports || []);
  for (const [n, p] of Object.entries(JUNIT)) if (new RegExp((/^[A-Z]/.test(n) && n !== 'Arguments' ? '@' : '\\b') + n + '\\b').test(src)) need.add(p + '.' + n);
  for (const [n, p] of Object.entries(JIMP)) if (new RegExp('\\b' + n + '\\b').test(src) && !(o.skip || []).includes(n)) need.add(p + '.' + n);
  const all = [...need].filter(x => !x.startsWith('static '));
  const org = all.filter(x => !/^java\./.test(x)).sort(), jav = all.filter(x => /^java\./.test(x)).sort();
  const st = [...need].filter(x => x.startsWith('static ')).sort();
  const groups = [org, jav, st].filter(g => g.length).map(g => g.map(x => `import ${x};`).join('\n'));
  return groups.join('\n\n');
}
// plik aplikacji: package + importy + klasa(y)
const PK = (pkg, body, o = {}) => { const imp = o.noAuto ? (o.imports || []).map(x => `import ${x};`).join('\n') : autoImports(body, o); return (pkg ? `package ${pkg};\n\n` : '') + (imp ? imp + '\n\n' : '') + body + '\n'; };
// metoda testowa: [nazwa, ciało, adnotacje (domyślnie @Test), parametry]
const tm = ([name, body, annos, params]) => (annos === undefined ? '@Test\n' : annos ? annos + '\n' : '') + `void ${name}(${params || ''}) {\n` + ind(body, 4) + '\n}';
// plik testów JUnit 5: JT('kalkulator', 'KalkulatorTest', [['dodaj_2i3_zwraca5', 'ciało'], …], { init, cleanup, fields, extra, imports, noStatic, access, pkg })
function JT(pkg, cls, tests, o = {}) {
  const parts = [];
  if (o.fields) parts.push(o.fields);
  if (o.init) parts.push('@BeforeEach\nvoid setUp() {\n' + ind(o.init, 4) + '\n}');
  if (o.cleanup) parts.push('@AfterEach\nvoid tearDown() {\n' + ind(o.cleanup, 4) + '\n}');
  for (const t of tests) parts.push(typeof t === 'string' ? t : tm(t));
  if (o.extra) parts.push(o.extra);
  const body = (o.clsAnno ? o.clsAnno + '\n' : '') + `${o.access || ''}class ${cls} {\n\n` + ind(parts.join('\n\n'), 4) + '\n}';
  const imps = (o.imports || []).slice(); if (!o.noStatic) imps.push('static org.junit.jupiter.api.Assertions.*');
  const p = o.pkg === undefined ? pkg : o.pkg;
  return (p ? `package ${p};\n\n` : '') + autoImports(body, Object.assign({}, o, { imports: imps })) + '\n\n' + body + '\n';
}
// klasa Main z metodą main (aplikacja konsolowa)
const MAIN = (pkg, body, o = {}) => PK(pkg, 'public class Main {\n\n    public static void main(String[] args) {\n' + ind(body, 8) + '\n    }\n}', o);
