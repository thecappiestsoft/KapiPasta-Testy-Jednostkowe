// Dział 14: Testy parametryzowane – @ParameterizedTest, @ValueSource, @CsvSource, @MethodSource
const LICZBY = PK('liczby', c`public class Liczby {

    public static boolean czyParzysta(int n) {
        return n % 2 == 0;
    }

    public static int wartoscBezwzgledna(int n) {
        return n < 0 ? -n : n;
    }

    // FizzBuzz: podzielne przez 3 -> "Fizz", przez 5 -> "Buzz", przez oba -> "FizzBuzz"
    public static String fizzBuzz(int n) {
        if (n % 15 == 0) return "FizzBuzz";
        if (n % 3 == 0) return "Fizz";
        if (n % 5 == 0) return "Buzz";
        return String.valueOf(n);
    }
}`);
const BILET = PK('kino', c`public class Bilet {

    // dzieci do 12 lat: 15 zł, młodzież 13–17 i seniorzy 65+: 20 zł, pozostali: 28 zł
    public static int cena(int wiek) {
        if (wiek < 0) {
            throw new IllegalArgumentException("Wiek ujemny");
        }
        if (wiek <= 12) return 15;
        if (wiek <= 17) return 20;
        if (wiek >= 65) return 20;
        return 28;
    }
}`);
const LZ = (tests, o, src) => ({ 'Liczby.java': src || LICZBY, 'LiczbyTest.java': JT('liczby', 'LiczbyTest', tests, o) });
const BL = (tests, o, src) => ({ 'Bilet.java': src || BILET, 'BiletTest.java': JT('kino', 'BiletTest', tests, o) });
const PV = (vals, kind) => `@ParameterizedTest\n@ValueSource(${kind || 'ints'} = {${vals}})`;
const PC = (rows, name) => `@ParameterizedTest${name ? `(name = "${name}")` : ''}\n@CsvSource({\n${rows.map(r => `    "${r}"`).join(',\n')}\n})`;

CH({
  id: 'parametryzowane',
  icon: { strazak: '📋', fotograf: '🖼️', nauczyciel: '🧾' },
  name: { neutral: T('Testy parametryzowane', 'Parameterized tests'), strazak: T('Lista kontrolna sprzętu', 'Equipment checklist'), fotograf: T('Seria ujęć', 'A series of shots'), nauczyciel: T('Tabela odpowiedzi', 'The answer table') },
  topic: T('@ParameterizedTest z @ValueSource, @CsvSource i @MethodSource, nazwy przypadków, tabela przypadków (wejście → oczekiwane), odpowiedniki: [DataRow] (MSTest) i parametrize (pytest)', '@ParameterizedTest with @ValueSource, @CsvSource and @MethodSource, case names, a case table (input → expected), equivalents: [DataRow] (MSTest) and parametrize (pytest)'),
  outcomes: T('Zamienia wiele podobnych testów na jeden test parametryzowany z czytelną tabelą danych.', 'Turns many similar tests into one parameterized test with a readable data table.'),
  lessons: [
    {
      id: 'java-valuesource', title: T('@ParameterizedTest i @ValueSource', '@ParameterizedTest and @ValueSource'),
      theory: T(`<p>Gdy ten sam test chcesz uruchomić dla wielu wartości, zamiast kopiować metodę użyj <b>testu parametryzowanego</b>. Zamiast <code>@Test</code> piszesz <code>@ParameterizedTest</code> i podajesz źródło danych:</p>
${PRE(JT('liczby', 'LiczbyTest', [['czyParzysta_parzyste_true', 'assertTrue(Liczby.czyParzysta(n));', PV('0, 2, -4, 100'), 'int n']]))}
${TABLE(['element', 'znaczenie'], [
  ['<code>@ParameterizedTest</code>', 'ta metoda to test z parametrami (biblioteka <code>junit-jupiter-params</code>)'],
  ['<code>@ValueSource(ints = {…})</code>', 'po jednej wartości na uruchomienie; są też <code>strings</code>, <code>doubles</code>, <code>longs</code>, <code>chars</code>, <code>booleans</code>'],
  ['parametr metody <code>int n</code>', 'tu trafia kolejna wartość'],
])}
<p>Każda wartość to <b>osobny przypadek</b> w oknie Run: <code>[1] 0</code>, <code>[2] 2</code>, <code>[3] -4</code>… Gdy jeden jest czerwony, pozostałe i tak się wykonują.</p>
${EXAM('jeśli arkusz każe sprawdzić funkcję „dla wartości 0, 5, 10, 15”, test parametryzowany jest krótszy i czytelniejszy niż cztery kopie.')}`,
      `<p>When you want to run the same test for many values, instead of copying the method use a <b>parameterized test</b>. Instead of <code>@Test</code> you write <code>@ParameterizedTest</code> and give a data source:</p>
${PRE(JT('liczby', 'LiczbyTest', [['czyParzysta_parzyste_true', 'assertTrue(Liczby.czyParzysta(n));', PV('0, 2, -4, 100'), 'int n']]))}
${TABLE(['element', 'meaning'], [
  ['<code>@ParameterizedTest</code>', 'this method is a test with parameters (the <code>junit-jupiter-params</code> library)'],
  ['<code>@ValueSource(ints = {…})</code>', 'one value per run; there are also <code>strings</code>, <code>doubles</code>, <code>longs</code>, <code>chars</code>, <code>booleans</code>'],
  ['the method parameter <code>int n</code>', 'the next value goes here'],
])}
<p>Each value is a <b>separate case</b> in the Run window: <code>[1] 0</code>, <code>[2] 2</code>, <code>[3] -4</code>… When one is red, the others still run.</p>
${EXAM('if the sheet asks to check a function “for the values 0, 5, 10, 15”, a parameterized test is shorter and clearer than four copies.')}`),
      ex: [
        EX(LZ([['czyParzysta_parzyste', 'assertTrue(Liczby.czyParzysta(n));', PV('0, 2, -4, 100'), 'int n'], ['czyParzysta_nieparzyste', 'assertFalse(Liczby.czyParzysta(n));', PV('1, -3, 7, 99'), 'int n']]), T('Dwa testy parametryzowane – razem 8 przypadków.', 'Two parameterized tests – 8 cases in total.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Którą adnotacją zastępujesz <code>@Test</code> w teście z parametrami?', 'Which annotation replaces <code>@Test</code> in a test with parameters?'), ['@ParameterizedTest', '@TestCase', '@DataTestMethod', '@RepeatedTest'], T('<code>@ParameterizedTest</code>. <code>[DataTestMethod]</code> to MSTest, <code>@RepeatedTest</code> powtarza ten sam test bez danych.', '<code>@ParameterizedTest</code>. <code>[DataTestMethod]</code> is MSTest, <code>@RepeatedTest</code> repeats the same test without data.')),
        QZ(1, T('Ile przypadków uruchomi <code>@ValueSource(ints = {1, 2, 3})</code>?', 'How many cases does <code>@ValueSource(ints = {1, 2, 3})</code> run?'), ['3', '1', '6', '0'], T('Jedna wartość = jedno uruchomienie.', 'One value = one run.')),
        QZ(1, T('Jak podać napisy w <code>@ValueSource</code>?', 'How do you pass strings in <code>@ValueSource</code>?'), ['@ValueSource(strings = {"a", "b"})', '@ValueSource(texts = {"a", "b"})', '@ValueSource({"a", "b"})', '@ValueSource(ints = {"a", "b"})'], T('Atrybut zależy od typu: <code>strings</code>, <code>ints</code>, <code>doubles</code>…', 'The attribute depends on the type: <code>strings</code>, <code>ints</code>, <code>doubles</code>…')),
        FILL(1, T('Uzupełnij adnotację testu parametryzowanego.', 'Complete the parameterized test annotation.'), LZ([['bezwzgledna_dodatnie', 'assertEquals(n, Liczby.wartoscBezwzgledna(n));', '@___\n@ValueSource(ints = {0, 1, 50})', 'int n']], { imports: ['org.junit.jupiter.params.ParameterizedTest'] }), ['ParameterizedTest'], T('<code>@ParameterizedTest</code> nad <code>@ValueSource</code>.', '<code>@ParameterizedTest</code> above <code>@ValueSource</code>.')),
        FILL(1, T('Uzupełnij nazwę atrybutu dla liczb całkowitych.', 'Complete the attribute name for integers.'), LZ([['nieparzyste', 'assertFalse(Liczby.czyParzysta(n));', '@ParameterizedTest\n@ValueSource(___ = {1, 3, 5})', 'int n']]), ['ints'], T('<code>ints = {…}</code> dla <code>int</code>.', '<code>ints = {…}</code> for <code>int</code>.')),
        NUM(2, LZ([['parzyste', 'assertTrue(Liczby.czyParzysta(n));', PV('2, 4, 6, 8'), 'int n'], ['zero', 'assertTrue(Liczby.czyParzysta(0));']]), [5, 2, 4, 1], T('4 przypadki z <code>@ValueSource</code> + 1 zwykły test = 5.', '4 cases from <code>@ValueSource</code> + 1 ordinary test = 5.')),
        RES(2, LZ([['parzyste', 'assertTrue(Liczby.czyParzysta(n));', PV('0, 2, 3, 4'), 'int n']]), [[3, 1], [4, 0], [1, 3], [0, 4]], T('3 jest nieparzyste – jeden z czterech przypadków jest czerwony, reszta przechodzi.', '3 is odd – one of the four cases is red, the rest pass.')),
        RES(2, LZ([['bezwzgledna_ujemne', 'assertTrue(Liczby.wartoscBezwzgledna(n) > 0);', PV('-1, -50, 0'), 'int n']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('|0| = 0, a 0 nie jest &gt; 0 – ten przypadek jest czerwony.', '|0| = 0, and 0 is not &gt; 0 – this case is red.')),
        BUG(2, LZ([['parzyste', 'assertTrue(Liczby.czyParzysta(n));', '@Test\n@ValueSource(ints = {2, 4})', 'int n']], { imports: ['org.junit.jupiter.params.ParameterizedTest'] }), '@Test', '@ParameterizedTest', T('Metoda z parametrem musi mieć <code>@ParameterizedTest</code>. Z <code>@Test</code> JUnit nie wie, skąd wziąć <code>n</code>: <code>ParameterResolutionException</code>.', 'A method with a parameter needs <code>@ParameterizedTest</code>. With <code>@Test</code> JUnit does not know where to get <code>n</code>: <code>ParameterResolutionException</code>.'), { cause: true }),
        TESTS(2, T('Napisz test parametryzowany: dla 1, 3, -5 i 99 <code>czyParzysta</code> zwraca <code>false</code>.', 'Write a parameterized test: for 1, 3, -5 and 99 <code>czyParzysta</code> returns <code>false</code>.'),
          { 'Liczby.java': LICZBY }, 'LiczbyTest.java', JT('liczby', 'LiczbyTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.ValueSource'] }),
          JT('liczby', 'LiczbyTest', [['nieparzyste_false', 'assertFalse(Liczby.czyParzysta(n));', PV('1, 3, -5, 99'), 'int n']]),
          [[T('zawsze true', 'always true'), 'return n % 2 == 0;', 'return true;'], [T('ujemne zawsze parzyste', 'negatives always even'), 'return n % 2 == 0;', 'return n < 0 || n % 2 == 0;']],
          T('<code>@ParameterizedTest @ValueSource(ints = {1, 3, -5, 99}) void …(int n) { assertFalse(Liczby.czyParzysta(n)); }</code>', '<code>@ParameterizedTest @ValueSource(ints = {1, 3, -5, 99}) void …(int n) { assertFalse(Liczby.czyParzysta(n)); }</code>'),
          { need: [['@ParameterizedTest', 'Użyj @ParameterizedTest.', 'Use @ParameterizedTest.'], ['@ValueSource', 'Podaj dane w @ValueSource.', 'Give the data in @ValueSource.']] }),
        IMPL(3, T('Napisz <code>wartoscBezwzgledna</code> tak, żeby przeszły oba testy parametryzowane.', 'Write <code>wartoscBezwzgledna</code> so that both parameterized tests pass.'),
          { 'LiczbyTest.java': JT('liczby', 'LiczbyTest', [['nieujemne_bezZmian', 'assertEquals(n, Liczby.wartoscBezwzgledna(n));', PV('0, 1, 42'), 'int n'], ['ujemne_przeciwne', 'assertEquals(-n, Liczby.wartoscBezwzgledna(n));', PV('-1, -42, -1000'), 'int n']]) }, 'Liczby.java',
          PK('liczby', 'public class Liczby {\n\n    public static int wartoscBezwzgledna(int n) {\n        return n;\n    }\n}'), PK('liczby', 'public class Liczby {\n\n    public static int wartoscBezwzgledna(int n) {\n        return n < 0 ? -n : n;\n    }\n}'),
          T('<code>return n &lt; 0 ? -n : n;</code> (albo <code>Math.abs(n)</code>).', '<code>return n &lt; 0 ? -n : n;</code> (or <code>Math.abs(n)</code>).')),
        TESTS(3, T('Napisz test parametryzowany z napisami: <code>fizzBuzz</code> dla 3, 6, 9 i 12 zwraca „Fizz”. Użyj <code>@ValueSource(ints = …)</code>.', 'Write a parameterized test: <code>fizzBuzz</code> for 3, 6, 9 and 12 returns “Fizz”. Use <code>@ValueSource(ints = …)</code>.'),
          { 'Liczby.java': LICZBY }, 'LiczbyTest.java', JT('liczby', 'LiczbyTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.ValueSource'] }),
          JT('liczby', 'LiczbyTest', [['fizz', 'assertEquals("Fizz", Liczby.fizzBuzz(n));', PV('3, 6, 9, 12'), 'int n']]),
          [[T('Fizz dla 4 zamiast 3', 'Fizz for 4 instead of 3'), 'if (n % 3 == 0) return "Fizz";', 'if (n % 4 == 0) return "Fizz";'], [T('Fizz tylko dla nieparzystych', 'Fizz only for odd numbers'), 'if (n % 3 == 0) return "Fizz";', 'if (n % 3 == 0 && n % 2 == 1) return "Fizz";'], [T('literówka', 'a typo'), 'return "Fizz";', 'return "fizz";']],
          T('3 i 9 wykrywają „podzielne przez 4”, a 6 i 12 – „tylko nieparzyste”.', '3 and 9 catch “divisible by 4”, and 6 and 12 – “only odd”.'), { need: [['@ParameterizedTest', 'Użyj @ParameterizedTest.', 'Use @ParameterizedTest.']] }),
        QZ(3, T('W teście parametryzowanym z 5 wartościami czerwony jest przypadek nr 2. Co z przypadkami 3–5?', 'In a parameterized test with 5 values case 2 is red. What about cases 3–5?'), [T('wykonują się normalnie – każdy przypadek jest osobny', 'they run normally – each case is separate'), T('są pomijane', 'they are skipped'), T('też są czerwone', 'they are red too'), T('cały test kończy się po porażce', 'the whole test ends after a failure')], T('Każda wartość to osobne wywołanie metody, z osobnym wynikiem.', 'Each value is a separate method call with its own result.')),
      ],
    },
    {
      id: 'java-csvsource', title: T('@CsvSource – wejście i oczekiwany wynik', '@CsvSource – input and expected result'),
      theory: T(`<p>Gdy każdy przypadek ma <b>kilka wartości</b> (np. wejście i oczekiwany wynik), użyj <code>@CsvSource</code>. Każdy napis to jeden wiersz tabeli, wartości oddziela przecinek:</p>
${PRE(JT('liczby', 'LiczbyTest', [['fizzBuzz_tabela', 'assertEquals(oczekiwane, Liczby.fizzBuzz(n));', PC(['1, 1', '3, Fizz', '5, Buzz', '15, FizzBuzz', '30, FizzBuzz'], '{0} -> {1}'), 'int n, String oczekiwane']]))}
${TABLE(['element', 'znaczenie'], [
  ['<code>"3, Fizz"</code>', 'jeden przypadek: <code>n = 3</code>, <code>oczekiwane = "Fizz"</code>'],
  ['konwersja typów', 'JUnit sam zamienia tekst na <code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>, wyliczenie…'],
  ['<code>\'Ala, Ola\'</code>', 'apostrofy – wartość z przecinkiem w środku'],
  ['<code>"5, "</code>', 'pusta wartość = <code>null</code>'],
  ['<code>name = "{0} -&gt; {1}"</code>', 'własna nazwa przypadku w oknie Run (<code>{0}</code> – pierwszy argument)'],
])}
${TIP('ułóż wiersze tak, jak tabelę w dokumentacji testów: wejście → oczekiwany wynik. Nazwa z <code>name</code> mówi od razu, który przypadek jest czerwony.')}`,
      `<p>When each case has <b>several values</b> (e.g. the input and the expected result), use <code>@CsvSource</code>. Each string is one table row, values are separated by commas:</p>
${PRE(JT('liczby', 'LiczbyTest', [['fizzBuzz_tabela', 'assertEquals(oczekiwane, Liczby.fizzBuzz(n));', PC(['1, 1', '3, Fizz', '5, Buzz', '15, FizzBuzz', '30, FizzBuzz'], '{0} -> {1}'), 'int n, String oczekiwane']]))}
${TABLE(['element', 'meaning'], [
  ['<code>"3, Fizz"</code>', 'one case: <code>n = 3</code>, <code>oczekiwane = "Fizz"</code>'],
  ['type conversion', 'JUnit converts the text to <code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>, an enum… by itself'],
  ['<code>\'Ala, Ola\'</code>', 'single quotes – a value with a comma inside'],
  ['<code>"5, "</code>', 'an empty value = <code>null</code>'],
  ['<code>name = "{0} -&gt; {1}"</code>', 'a custom case name in the Run window (<code>{0}</code> – the first argument)'],
])}
${TIP('arrange the rows like the table in the test documentation: input → expected result. The <code>name</code> tells you at once which case is red.')}`),
      ex: [
        EX(LZ([['fizzBuzz_tabela', 'assertEquals(oczekiwane, Liczby.fizzBuzz(n));', PC(['1, 1', '3, Fizz', '5, Buzz', '15, FizzBuzz', '30, FizzBuzz'], '{0} -> {1}'), 'int n, String oczekiwane']]), T('Pięć wierszy tabeli – pięć przypadków z czytelnymi nazwami.', 'Five table rows – five cases with readable names.'), { scene: { s: 'tests' } }),
        EX(BL([['cena_tabela', 'assertEquals(cena, Bilet.cena(wiek));', PC(['0, 15', '12, 15', '13, 20', '17, 20', '18, 28', '64, 28', '65, 20'], 'wiek {0}: {1} zł'), 'int wiek, int cena']]), T('Ceny biletów – wszystkie progi w jednej tabeli.', 'Ticket prices – all thresholds in one table.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile parametrów ma metoda z wierszem <code>"15, FizzBuzz"</code>?', 'How many parameters does a method with the row <code>"15, FizzBuzz"</code> have?'), ['2', '1', '3', '15'], T('Dwie wartości oddzielone przecinkiem = dwa parametry (<code>int n, String oczekiwane</code>).', 'Two comma-separated values = two parameters (<code>int n, String oczekiwane</code>).')),
        QZ(1, T('Co oznacza <code>{0}</code> w <code>name = "{0} -&gt; {1}"</code>?', 'What does <code>{0}</code> in <code>name = "{0} -&gt; {1}"</code> mean?'), [T('pierwszy argument przypadku', 'the first argument of the case'), T('numer przypadku', 'the case number'), T('nazwę metody', 'the method name'), T('zero', 'zero')], T('<code>{0}</code>, <code>{1}</code>… to argumenty; numer przypadku to <code>{index}</code>.', '<code>{0}</code>, <code>{1}</code>… are the arguments; the case number is <code>{index}</code>.')),
        QZ(1, T('Jak w <code>@CsvSource</code> zapisać napis zawierający przecinek?', 'How do you write a string containing a comma in <code>@CsvSource</code>?'), [T('w apostrofach: \'Ala, Ola\'', 'in single quotes: \'Ala, Ola\''), T('w cudzysłowach: "Ala, Ola"', 'in double quotes: "Ala, Ola"'), T('nie da się', 'you cannot'), T('z ukośnikiem: Ala\\, Ola', 'with a backslash: Ala\\, Ola')], T('Apostrofy grupują tekst w jedną wartość.', 'Single quotes group text into one value.')),
        FILL(1, T('Uzupełnij oczekiwany wynik w wierszu dla 10.', 'Complete the expected result in the row for 10.'), LZ([['tabela', 'assertEquals(oczekiwane, Liczby.fizzBuzz(n));', PC(['9, Fizz', '10, ___']), 'int n, String oczekiwane']]), ['Buzz'], T('10 dzieli się przez 5 (nie przez 3) – „Buzz”.', '10 divides by 5 (not by 3) – “Buzz”.')),
        FILL(1, T('Uzupełnij adnotację źródła danych z wierszami CSV.', 'Complete the data source annotation with CSV rows.'), BL([['tabela', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@___({"5, 15", "30, 28"})', 'int wiek, int cena']], { imports: ['org.junit.jupiter.params.provider.CsvSource'] }), ['CsvSource'], T('<code>@CsvSource({"5, 15", "30, 28"})</code>.', '<code>@CsvSource({"5, 15", "30, 28"})</code>.')),
        RES(2, BL([['tabela', 'assertEquals(cena, Bilet.cena(wiek));', PC(['12, 15', '13, 15', '17, 20', '65, 20']), 'int wiek, int cena']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('13 lat to już młodzież – 20 zł, nie 15.', '13 years is already a teenager – 20 zł, not 15.')),
        NUM(2, BL([['tabela', 'assertEquals(cena, Bilet.cena(wiek));', PC(['0, 15', '18, 28', '70, 20']), 'int wiek, int cena'], ['ujemny', 'assertThrows(IllegalArgumentException.class, () -> Bilet.cena(-1));']]), [4, 2, 3, 1], T('3 wiersze CSV + 1 zwykły test = 4 przypadki.', '3 CSV rows + 1 ordinary test = 4 cases.')),
        BUG(2, BL([['tabela', 'assertEquals(cena, Bilet.cena(wiek));', PC(['64, 28', '65, 20', '70, 20']), 'int wiek, int cena']], {}, BILET.replace('if (wiek >= 65) return 20;', 'if (wiek > 65) return 20;')), 'if (wiek > 65) return 20;', 'if (wiek >= 65) return 20;', T('„Seniorzy 65+” obejmuje 65 – potrzebne <code>&gt;=</code>. Wiersz „65, 20” jest czerwony.', '“Seniors 65+” includes 65 – you need <code>&gt;=</code>. The “65, 20” row is red.'), { file: 'Bilet.java', noerr: true }),
        RES(2, LZ([['tabela', 'assertEquals(oczekiwane, Liczby.fizzBuzz(n));', PC(['0, FizzBuzz', '-3, Fizz', '7, 7']), 'int n, String oczekiwane']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('0 % 15 == 0 → „FizzBuzz”, −3 % 3 == 0 → „Fizz”, a 7 → „7”.', '0 % 15 == 0 → “FizzBuzz”, −3 % 3 == 0 → “Fizz”, and 7 → “7”.')),
        TESTS(2, T('Napisz test parametryzowany <code>@CsvSource</code> dla <code>fizzBuzz</code>: 1 → „1”, 3 → „Fizz”, 5 → „Buzz”, 15 → „FizzBuzz”.', 'Write a <code>@CsvSource</code> parameterized test for <code>fizzBuzz</code>: 1 → “1”, 3 → “Fizz”, 5 → “Buzz”, 15 → “FizzBuzz”.'),
          { 'Liczby.java': LICZBY }, 'LiczbyTest.java', JT('liczby', 'LiczbyTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.CsvSource'] }),
          JT('liczby', 'LiczbyTest', [['fizzBuzz_tabela', 'assertEquals(oczekiwane, Liczby.fizzBuzz(n));', PC(['1, 1', '3, Fizz', '5, Buzz', '15, FizzBuzz']), 'int n, String oczekiwane']]),
          [[T('kolejność warunków (15 na końcu)', 'condition order (15 last)'), '        if (n % 15 == 0) return "FizzBuzz";\n        if (n % 3 == 0) return "Fizz";', '        if (n % 3 == 0) return "Fizz";\n        if (n % 15 == 0) return "FizzBuzz";'], [T('Fizz zamiast Buzz', 'Fizz instead of Buzz'), 'if (n % 5 == 0) return "Buzz";', 'if (n % 5 == 0) return "Fizz";'], [T('liczba jako pusty napis', 'the number as an empty string'), 'return String.valueOf(n);', 'return "";']],
          T('Cztery wiersze – po jednym na każdą gałąź. 15 wykrywa złą kolejność warunków.', 'Four rows – one per branch. 15 catches the wrong order of conditions.'), { need: [['@CsvSource', 'Użyj @CsvSource.', 'Use @CsvSource.']] }),
        IMPL(3, T('Napisz <code>Bilet.cena(wiek)</code> według tabeli z testu (ujemny wiek → wyjątek).', 'Write <code>Bilet.cena(wiek)</code> following the test table (a negative age → an exception).'),
          { 'BiletTest.java': JT('kino', 'BiletTest', [['tabela', 'assertEquals(cena, Bilet.cena(wiek));', PC(['0, 15', '12, 15', '13, 20', '17, 20', '18, 28', '64, 28', '65, 20', '90, 20'], 'wiek {0}: {1} zł'), 'int wiek, int cena'], ['ujemny', 'assertThrows(IllegalArgumentException.class, () -> Bilet.cena(-1));']]) }, 'Bilet.java',
          PK('kino', 'public class Bilet {\n\n    public static int cena(int wiek) {\n        return 28;\n    }\n}'), BILET,
          T('Najpierw wyjątek dla <code>wiek &lt; 0</code>, potem progi: <code>&lt;= 12</code> → 15, <code>&lt;= 17</code> → 20, <code>&gt;= 65</code> → 20, reszta 28.', 'First the exception for <code>wiek &lt; 0</code>, then the thresholds: <code>&lt;= 12</code> → 15, <code>&lt;= 17</code> → 20, <code>&gt;= 65</code> → 20, the rest 28.')),
        TESTS(3, T('Napisz test <code>@CsvSource</code> z wszystkimi wartościami brzegowymi cen biletów: 12, 13, 17, 18, 64, 65.', 'Write a <code>@CsvSource</code> test with all ticket price boundary values: 12, 13, 17, 18, 64, 65.'),
          { 'Bilet.java': BILET }, 'BiletTest.java', JT('kino', 'BiletTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.CsvSource'] }),
          JT('kino', 'BiletTest', [['progi', 'assertEquals(cena, Bilet.cena(wiek));', PC(['12, 15', '13, 20', '17, 20', '18, 28', '64, 28', '65, 20'], 'wiek {0}: {1} zł'), 'int wiek, int cena']]),
          [[T('dzieci do 11', 'children up to 11'), 'if (wiek <= 12) return 15;', 'if (wiek < 12) return 15;'], [T('młodzież do 18', 'teenagers up to 18'), 'if (wiek <= 17) return 20;', 'if (wiek <= 18) return 20;'], [T('seniorzy od 66', 'seniors from 66'), 'if (wiek >= 65) return 20;', 'if (wiek > 65) return 20;'], [T('seniorzy od 64', 'seniors from 64'), 'if (wiek >= 65) return 20;', 'if (wiek >= 64) return 20;']],
          T('Trzy progi, po dwie wartości brzegowe – sześć wierszy tabeli.', 'Three thresholds, two boundary values each – six table rows.'), { need: [['@CsvSource', 'Użyj @CsvSource.', 'Use @CsvSource.']] }),
        QZ(3, T('Wiersz <code>"20, 2O"</code> (litera O zamiast zera) w teście z parametrami <code>int wiek, int cena</code>. Co się stanie?', 'The row <code>"20, 2O"</code> (letter O instead of zero) in a test with parameters <code>int wiek, int cena</code>. What happens?'), [T('błąd przypadku – nie da się zamienić „2O” na int', 'the case errors – “2O” cannot be converted to int'), T('cena = 20', 'cena = 20'), T('cena = 0', 'cena = 0'), T('wiersz zostanie pominięty', 'the row is skipped')], T('JUnit zgłosi <code>ParameterResolutionException</code> (Failed to convert String "2O" to type int) – ten przypadek będzie czerwony.', 'JUnit reports <code>ParameterResolutionException</code> (Failed to convert String "2O" to type int) – this case will be red.')),
      ],
    },
    {
      id: 'java-tabela', title: T('@MethodSource i projekt tabeli przypadków', '@MethodSource and designing a case table'),
      theory: T(`<p>Gdy dane są bardziej złożone (obiekty, listy, wyliczenia), zwraca je <b>statyczna metoda</b> wskazana w <code>@MethodSource</code>. Każdy element to <code>Arguments.of(…)</code>:</p>
${PRE(JT('kino', 'BiletTest', [['cena_zMetody', 'assertEquals(cena, Bilet.cena(wiek), opis);', '@ParameterizedTest(name = "{2}")\n@MethodSource("dane")', 'int wiek, int cena, String opis'], 'static Stream<Arguments> dane() {\n    return Stream.of(\n        Arguments.of(5, 15, "dziecko"),\n        Arguments.of(15, 20, "młodzież"),\n        Arguments.of(40, 28, "dorosły"),\n        Arguments.of(70, 20, "senior")\n    );\n}']))}
<p>Projektując tabelę przypadków, przejdź po <b>klasach równoważności</b> i <b>granicach</b>, a każdą kolumnę nazwij jak parametr:</p>
${TABLE(['wiek', 'cena', 'opis'], [
  ['0', '15', 'najmłodszy (granica dolna)'],
  ['12 / 13', '15 / 20', 'granica dziecko–młodzież'],
  ['17 / 18', '20 / 28', 'granica młodzież–dorosły'],
  ['64 / 65', '28 / 20', 'granica dorosły–senior'],
  ['−1', 'wyjątek', 'poza zakresem – osobny test z <code>assertThrows</code>'],
])}
${EXAM('w dokumentacji testów taka tabela (dane wejściowe, oczekiwany wynik, opis) to dokładnie to, czego oczekuje arkusz. Test parametryzowany jest jej kodem.')}`,
      `<p>When the data is more complex (objects, lists, enums), a <b>static method</b> named in <code>@MethodSource</code> returns it. Each element is an <code>Arguments.of(…)</code>:</p>
${PRE(JT('kino', 'BiletTest', [['cena_zMetody', 'assertEquals(cena, Bilet.cena(wiek), opis);', '@ParameterizedTest(name = "{2}")\n@MethodSource("dane")', 'int wiek, int cena, String opis'], 'static Stream<Arguments> dane() {\n    return Stream.of(\n        Arguments.of(5, 15, "dziecko"),\n        Arguments.of(15, 20, "młodzież"),\n        Arguments.of(40, 28, "dorosły"),\n        Arguments.of(70, 20, "senior")\n    );\n}']))}
<p>When designing a case table, walk through the <b>equivalence classes</b> and <b>boundaries</b>, and name each column like a parameter:</p>
${TABLE(['wiek', 'cena', 'description'], [
  ['0', '15', 'the youngest (lower boundary)'],
  ['12 / 13', '15 / 20', 'the child–teen boundary'],
  ['17 / 18', '20 / 28', 'the teen–adult boundary'],
  ['64 / 65', '28 / 20', 'the adult–senior boundary'],
  ['−1', 'exception', 'out of range – a separate test with <code>assertThrows</code>'],
])}
${EXAM('in test documentation such a table (input, expected result, description) is exactly what the sheet expects. The parameterized test is its code.')}`),
      ex: [
        EX(BL([['cena_zMetody', 'assertEquals(cena, Bilet.cena(wiek), opis);', '@ParameterizedTest(name = "{2}")\n@MethodSource("dane")', 'int wiek, int cena, String opis'], 'static Stream<Arguments> dane() {\n    return Stream.of(\n        Arguments.of(5, 15, "dziecko"),\n        Arguments.of(15, 20, "młodzież"),\n        Arguments.of(40, 28, "dorosły"),\n        Arguments.of(70, 20, "senior")\n    );\n}']), T('Dane z metody <code>dane()</code> – przypadki nazwane opisem.', 'Data from the <code>dane()</code> method – cases named by the description.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaka musi być metoda wskazana w <code>@MethodSource</code>?', 'What must the method named in <code>@MethodSource</code> be like?'), [T('statyczna, bez parametrów, zwraca Stream / listę danych', 'static, no parameters, returning a Stream / list of data'), T('publiczna i void', 'public and void'), T('z adnotacją @Test', 'annotated with @Test'), T('w osobnej klasie', 'in a separate class')], T('JUnit wywołuje ją przed testem, żeby pobrać przypadki – musi być <code>static</code>.', 'JUnit calls it before the test to get the cases – it must be <code>static</code>.')),
        QZ(1, T('Czym tworzy się jeden zestaw argumentów w <code>@MethodSource</code>?', 'What creates one set of arguments for <code>@MethodSource</code>?'), ['Arguments.of(…)', 'new Object(…)', 'List.of(…)', '@Arguments(…)'], T('<code>Arguments.of(5, 15, "dziecko")</code> – trzy argumenty jednego przypadku.', '<code>Arguments.of(5, 15, "dziecko")</code> – three arguments of one case.')),
        QZ(1, T('Kiedy <code>@MethodSource</code> jest lepsze od <code>@CsvSource</code>?', 'When is <code>@MethodSource</code> better than <code>@CsvSource</code>?'), [T('gdy dane to obiekty, listy albo trzeba je wyliczyć', 'when the data are objects, lists or must be computed'), T('zawsze', 'always'), T('gdy jest jeden parametr', 'when there is one parameter'), T('nigdy', 'never')], T('CSV to tekst – obiektu typu <code>Produkt</code> czy listy w nim nie zapiszesz.', 'CSV is text – you cannot write a <code>Produkt</code> object or a list in it.')),
        FILL(1, T('Uzupełnij nazwę metody z danymi w adnotacji.', 'Complete the data method name in the annotation.'), BL([['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("___")', 'int wiek, int cena'], 'static Stream<Arguments> przypadki() {\n    return Stream.of(Arguments.of(3, 15), Arguments.of(30, 28));\n}']), ['przypadki'], T('<code>@MethodSource("przypadki")</code> – nazwa metody w cudzysłowie.', '<code>@MethodSource("przypadki")</code> – the method name in quotes.')),
        FILL(1, T('Uzupełnij słowo kluczowe metody z danymi.', 'Complete the keyword of the data method.'), BL([['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("dane")', 'int wiek, int cena'], '___ Stream<Arguments> dane() {\n    return Stream.of(Arguments.of(3, 15), Arguments.of(30, 28));\n}']), ['static'], T('Metoda źródła danych musi być <code>static</code>.', 'The data source method must be <code>static</code>.')),
        NUM(2, BL([['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("dane")', 'int wiek, int cena'], 'static Stream<Arguments> dane() {\n    return Stream.of(Arguments.of(1, 15), Arguments.of(14, 20), Arguments.of(30, 28));\n}', ['ujemny', 'assertThrows(IllegalArgumentException.class, () -> Bilet.cena(-5));']]), [4, 2, 3, 5], T('3 zestawy z <code>dane()</code> + 1 zwykły test = 4. Metoda <code>dane()</code> sama nie jest testem.', '3 sets from <code>dane()</code> + 1 ordinary test = 4. The <code>dane()</code> method itself is not a test.')),
        RES(2, BL([['cena', 'assertEquals(cena, Bilet.cena(wiek), opis);', '@ParameterizedTest(name = "{2}")\n@MethodSource("dane")', 'int wiek, int cena, String opis'], 'static Stream<Arguments> dane() {\n    return Stream.of(\n        Arguments.of(12, 15, "dziecko 12"),\n        Arguments.of(18, 20, "dorosły 18"),\n        Arguments.of(65, 20, "senior 65")\n    );\n}']), [[2, 1], [3, 0], [1, 2], [0, 3]], T('18-latek płaci 28 zł, a tabela podaje 20 – przypadek „dorosły 18” jest czerwony.', 'An 18-year-old pays 28 zł, but the table says 20 – the “dorosły 18” case is red.')),
        BUG(2, BL([['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("dane")', 'int wiek, int cena'], 'Stream<Arguments> dane() {\n    return Stream.of(Arguments.of(3, 15), Arguments.of(30, 28));\n}']), 'Stream<Arguments> dane() {', 'static Stream<Arguments> dane() {', T('Metoda z danymi musi być <code>static</code> – inaczej JUnit zgłasza błąd konfiguracji i test się nie uruchomi.', 'The data method must be <code>static</code> – otherwise JUnit reports a configuration error and the test does not run.'), { cause: true }),
        RES(2, LZ([['parzystosc', 'assertEquals(oczekiwane, Liczby.czyParzysta(n));', PC(['2, true', '3, false', '0, true', '-1, true']), 'int n, boolean oczekiwane']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('−1 jest nieparzyste – w tabeli zły oczekiwany wynik (powinno być false). JUnit sam zamienia „true”/„false” na <code>boolean</code>.', '−1 is odd – the table has a wrong expected result (it should be false). JUnit converts “true”/“false” to <code>boolean</code> itself.')),
        TESTS(2, T('Napisz test z <code>@MethodSource</code>: cena dla 6 lat (15), 16 lat (20) i 30 lat (28).', 'Write a test with <code>@MethodSource</code>: the price for 6 (15), 16 (20) and 30 years (28).'),
          { 'Bilet.java': BILET }, 'BiletTest.java', JT('kino', 'BiletTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.MethodSource', 'org.junit.jupiter.params.provider.Arguments', 'java.util.stream.Stream'] }),
          JT('kino', 'BiletTest', [['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("dane")', 'int wiek, int cena'], 'static Stream<Arguments> dane() {\n    return Stream.of(\n        Arguments.of(6, 15),\n        Arguments.of(16, 20),\n        Arguments.of(30, 28)\n    );\n}']),
          [[T('młodzież jak dorośli', 'teens like adults'), 'if (wiek <= 17) return 20;', 'if (wiek <= 12) return 20;'], [T('dzieci jak młodzież', 'children like teens'), 'if (wiek <= 12) return 15;', 'if (wiek <= 12) return 20;'], [T('dorośli 25 zł', 'adults 25 zł'), '        return 28;\n    }\n}', '        return 25;\n    }\n}']],
          T('Po jednym przypadku z każdej klasy: dziecko, młodzież, dorosły.', 'One case from each class: child, teen, adult.'), { need: [['@MethodSource', 'Użyj @MethodSource.', 'Use @MethodSource.'], ['Arguments\\.of', 'Zestawy twórz przez Arguments.of.', 'Create sets with Arguments.of.']] }),
        IMPL(3, T('Napisz metodę <code>dane()</code> zwracającą przypadki z tabeli: (0, 15), (13, 20), (18, 28), (65, 20).', 'Write the <code>dane()</code> method returning the table cases: (0, 15), (13, 20), (18, 28), (65, 20).'),
          { 'Bilet.java': BILET }, 'BiletTest.java',
          JT('kino', 'BiletTest', [['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("dane")', 'int wiek, int cena'], 'static Stream<Arguments> dane() {\n    return Stream.of();\n}', ['liczbaPrzypadkow', 'assertEquals(4, dane().count());']]),
          JT('kino', 'BiletTest', [['cena', 'assertEquals(cena, Bilet.cena(wiek));', '@ParameterizedTest\n@MethodSource("dane")', 'int wiek, int cena'], 'static Stream<Arguments> dane() {\n    return Stream.of(\n        Arguments.of(0, 15),\n        Arguments.of(13, 20),\n        Arguments.of(18, 28),\n        Arguments.of(65, 20)\n    );\n}', ['liczbaPrzypadkow', 'assertEquals(4, dane().count());']]),
          T('<code>return Stream.of(Arguments.of(0, 15), Arguments.of(13, 20), Arguments.of(18, 28), Arguments.of(65, 20));</code>', '<code>return Stream.of(Arguments.of(0, 15), Arguments.of(13, 20), Arguments.of(18, 28), Arguments.of(65, 20));</code>')),
        TESTS(3, T('Napisz test <code>@MethodSource</code> z opisem jako nazwą przypadku (<code>name = "{2}"</code>) dla granic: 12/13 i 64/65.', 'Write a <code>@MethodSource</code> test with the description as the case name (<code>name = "{2}"</code>) for the boundaries 12/13 and 64/65.'),
          { 'Bilet.java': BILET }, 'BiletTest.java', JT('kino', 'BiletTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.MethodSource', 'org.junit.jupiter.params.provider.Arguments', 'java.util.stream.Stream'] }),
          JT('kino', 'BiletTest', [['granice', 'assertEquals(cena, Bilet.cena(wiek), opis);', '@ParameterizedTest(name = "{2}")\n@MethodSource("granice")', 'int wiek, int cena, String opis'], 'static Stream<Arguments> granice() {\n    return Stream.of(\n        Arguments.of(12, 15, "ostatni rok dziecka"),\n        Arguments.of(13, 20, "pierwszy rok młodzieży"),\n        Arguments.of(64, 28, "ostatni rok dorosłego"),\n        Arguments.of(65, 20, "pierwszy rok seniora")\n    );\n}']),
          [[T('dzieci do 13', 'children up to 13'), 'if (wiek <= 12) return 15;', 'if (wiek <= 13) return 15;'], [T('dzieci do 11', 'children up to 11'), 'if (wiek <= 12) return 15;', 'if (wiek <= 11) return 15;'], [T('seniorzy od 66', 'seniors from 66'), 'if (wiek >= 65) return 20;', 'if (wiek >= 66) return 20;'], [T('seniorzy od 64', 'seniors from 64'), 'if (wiek >= 65) return 20;', 'if (wiek >= 64) return 20;']],
          T('Dwie granice, po dwie wartości, z opisami – czerwony przypadek od razu mówi, która granica się przesunęła.', 'Two boundaries, two values each, with descriptions – a red case tells you at once which boundary moved.'), { need: [['name\\s*=\\s*"\\{2\\}"', 'Ustaw name = "{2}".', 'Set name = "{2}".'], ['@MethodSource', 'Użyj @MethodSource.', 'Use @MethodSource.']] }),
        RES(3, LZ([['pustaWartosc_null', 'assertNull(wartosc, klucz);', PC(["a, ", "b, ''"], '{0}'), 'String klucz, String wartosc']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T("W <code>@CsvSource</code> puste pole (<code>\"a, \"</code>) to <code>null</code>, a <code>''</code> – pusty napis „”. Drugi przypadek jest czerwony.", "In <code>@CsvSource</code> an empty field (<code>\"a, \"</code>) is <code>null</code>, while <code>''</code> is an empty string “”. The second case is red.")),
        QZ(3, T('Która adnotacja w MSTest (C#) odpowiada <code>@CsvSource</code> w JUnit?', 'Which MSTest (C#) attribute corresponds to <code>@CsvSource</code> in JUnit?'), ['[DataRow(…)]', '[TestMethod]', '[TestInitialize]', '[Ignore]'], T('W MSTest każdy wiersz danych to <code>[DataRow(3, "Fizz")]</code> nad <code>[DataTestMethod]</code>; w pytest – <code>@pytest.mark.parametrize</code>.', 'In MSTest each data row is <code>[DataRow(3, "Fizz")]</code> above <code>[DataTestMethod]</code>; in pytest – <code>@pytest.mark.parametrize</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
const LZT = (tests, o) => JT('liczby', 'LiczbyTest', tests, o);
const BLT = (tests, o) => JT('kino', 'BiletTest', tests, o);
const PARAM_IMP = { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.CsvSource'] };
MORE('parametryzowane', 0, [
  TESTS(1, T('Napisz test parametryzowany (<code>@ValueSource</code>): dla 0, 2, −4 i 100 <code>czyParzysta</code> zwraca <code>true</code>.', 'Write a parameterized test (<code>@ValueSource</code>): for 0, 2, −4 and 100 <code>czyParzysta</code> returns <code>true</code>.'), { 'Liczby.java': LICZBY }, 'LiczbyTest.java', JT('liczby', 'LiczbyTest', [], { imports: ['org.junit.jupiter.params.ParameterizedTest', 'org.junit.jupiter.params.provider.ValueSource'] }),
    LZT([['parzyste_true', 'assertTrue(Liczby.czyParzysta(n));', PV('0, 2, -4, 100'), 'int n']]),
    [[T('tylko dodatnie', 'only positives'), 'return n % 2 == 0;', 'return n > 0 && n % 2 == 0;'], [T('zawsze false', 'always false'), 'return n % 2 == 0;', 'return false;']],
    T('<code>@ParameterizedTest @ValueSource(ints = {0, 2, -4, 100}) void parzyste_true(int n) { assertTrue(Liczby.czyParzysta(n)); }</code>', '<code>@ParameterizedTest @ValueSource(ints = {0, 2, -4, 100}) void parzyste_true(int n) { assertTrue(Liczby.czyParzysta(n)); }</code>'),
    { need: [['@ParameterizedTest', 'Użyj @ParameterizedTest.', 'Use @ParameterizedTest.'], ['@ValueSource', 'Podaj dane w @ValueSource.', 'Give the data in @ValueSource.']] }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Liczby</code> metodę <code>public static int sumaCyfr(int n)</code> – suma cyfr (dla ujemnych cyfry bez minusa).', 'The tests are ready. Add <code>public static int sumaCyfr(int n)</code> to the <code>Liczby</code> class – the sum of the digits (for negatives the digits without the minus).'), { 'LiczbyTest.java': LZT([['sumaCyfr', 'assertEquals(oczekiwana, Liczby.sumaCyfr(n));', PC(['0, 0', '7, 7', '123, 6', '909, 18', '-45, 9'], '{0} -> {1}'), 'int n, int oczekiwana']]) }, 'Liczby.java', LICZBY.replace('    // FizzBuzz', '    // TODO: public static int sumaCyfr(int n)\n\n    // FizzBuzz'), LICZBY.replace('    // FizzBuzz', '    public static int sumaCyfr(int n) {\n        n = wartoscBezwzgledna(n);\n        int s = 0;\n        while (n > 0) {\n            s += n % 10;\n            n /= 10;\n        }\n        return s;\n    }\n\n    // FizzBuzz'), T('Najpierw <code>n = wartoscBezwzgledna(n);</code>, potem pętla: <code>s += n % 10; n /= 10;</code> dopóki n &gt; 0.', 'First <code>n = wartoscBezwzgledna(n);</code>, then a loop: <code>s += n % 10; n /= 10;</code> while n &gt; 0.')),
]);
MORE('parametryzowane', 1, [
  TESTS(1, T('Napisz test <code>@CsvSource</code> dla <code>wartoscBezwzgledna</code>: „0, 0”, „5, 5” i „-5, 5”.', 'Write a <code>@CsvSource</code> test for <code>wartoscBezwzgledna</code>: “0, 0”, “5, 5” and “-5, 5”.'), { 'Liczby.java': LICZBY }, 'LiczbyTest.java', JT('liczby', 'LiczbyTest', [], PARAM_IMP),
    LZT([['bezwzgledna', 'assertEquals(oczekiwana, Liczby.wartoscBezwzgledna(n));', PC(['0, 0', '5, 5', '-5, 5']), 'int n, int oczekiwana']]),
    [[T('zwraca n', 'returns n'), 'return n < 0 ? -n : n;', 'return n;'], [T('zawsze zmienia znak', 'always changes the sign'), 'return n < 0 ? -n : n;', 'return -n;']],
    T('Każdy wiersz CSV to „wejście, oczekiwane”; parametry metody: <code>(int n, int oczekiwana)</code>.', 'Each CSV row is “input, expected”; the method parameters: <code>(int n, int oczekiwana)</code>.'),
    { need: [['@CsvSource', 'Podaj dane w @CsvSource.', 'Give the data in @CsvSource.']] }),
  TESTS(3, T('Napisz test <code>@CsvSource</code> dla <code>fizzBuzz</code> z liczbami ujemnymi i zerem: −15 → „FizzBuzz”, −7 → „-7”, 0 → „FizzBuzz”.', 'Write a <code>@CsvSource</code> test for <code>fizzBuzz</code> with negative numbers and zero: −15 → “FizzBuzz”, −7 → “-7”, 0 → “FizzBuzz”.'), { 'Liczby.java': LICZBY }, 'LiczbyTest.java', JT('liczby', 'LiczbyTest', [], PARAM_IMP),
    LZT([['fizzBuzz_ujemneIZero', 'assertEquals(oczekiwany, Liczby.fizzBuzz(n));', PC(['-15, FizzBuzz', '-7, -7', '0, FizzBuzz']), 'int n, String oczekiwany']]),
    [[T('FizzBuzz tylko dla dodatnich', 'FizzBuzz only for positives'), 'if (n % 15 == 0)', 'if (n % 15 == 0 && n > 0)'], [T('gubi minus', 'loses the minus'), 'return String.valueOf(n);', 'return String.valueOf(Math.abs(n));']],
    T('W Javie −15 % 15 to 0, więc −15 też jest FizzBuzz; −7 ma zostać zapisane z minusem.', 'In Java −15 % 15 is 0, so −15 is FizzBuzz too; −7 must be written with the minus.'),
    { need: [['@CsvSource', 'Podaj dane w @CsvSource.', 'Give the data in @CsvSource.']] }),
]);
MORE('parametryzowane', 2, [
  TESTS(2, T('Napisz test <code>@CsvSource</code> dla seniorów i granicy 64|65: (64, 28), (65, 20), (90, 20).', 'Write a <code>@CsvSource</code> test for seniors and the 64|65 boundary: (64, 28), (65, 20), (90, 20).'), { 'Bilet.java': BILET }, 'BiletTest.java', JT('kino', 'BiletTest', [], PARAM_IMP),
    BLT([['cena_seniorzy', 'assertEquals(cena, Bilet.cena(wiek));', PC(['64, 28', '65, 20', '90, 20']), 'int wiek, int cena']]),
    [[T('senior od 66', 'senior from 66'), 'if (wiek >= 65) return 20;', 'if (wiek > 65) return 20;'], [T('senior płaci 15', 'a senior pays 15'), 'if (wiek >= 65) return 20;', 'if (wiek >= 65) return 15;']],
    T('Wiersze po obu stronach granicy i jeden „w środku” klasy seniorów.', 'Rows on both sides of the boundary and one “in the middle” of the senior class.'),
    { need: [['@CsvSource', 'Podaj dane w @CsvSource.', 'Give the data in @CsvSource.']] }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Bilet</code> metodę <code>public static int cenaRodziny(int... wieki)</code> – suma cen; gdy w grupie jest co najmniej 2 dorosłych (18–64) i co najmniej 1 dziecko (do 12 lat), rabat 10% (zaokrąglenie w dół).', 'The tests are ready. Add <code>public static int cenaRodziny(int... wieki)</code> to the <code>Bilet</code> class – the sum of prices; when the group has at least 2 adults (18–64) and at least 1 child (up to 12), 10% off (rounded down).'), { 'BiletTest.java': BLT([['cenaRodziny_rodzina', 'assertEquals(63, Bilet.cenaRodziny(40, 38, 8));'], ['cenaRodziny_jedenDorosly', 'assertEquals(43, Bilet.cenaRodziny(40, 8));'], ['cenaRodziny_bezDzieci', 'assertEquals(76, Bilet.cenaRodziny(40, 38, 15));'], ['cenaRodziny_pusta', 'assertEquals(0, Bilet.cenaRodziny());']]) }, 'Bilet.java', BILET.replace('\n}\n', '\n\n    // TODO: public static int cenaRodziny(int... wieki)\n}\n'), BILET.replace('\n}\n', '\n\n    public static int cenaRodziny(int... wieki) {\n        int suma = 0, dorosli = 0, dzieci = 0;\n        for (int w : wieki) {\n            suma += cena(w);\n            if (w >= 18 && w <= 64) dorosli++;\n            if (w <= 12) dzieci++;\n        }\n        if (dorosli >= 2 && dzieci >= 1) {\n            suma = suma * 90 / 100;\n        }\n        return suma;\n    }\n}\n'), T('Jedna pętla: sumuj <code>cena(w)</code> i licz dorosłych oraz dzieci; jeśli warunek rodziny jest spełniony – <code>suma * 90 / 100</code> (28 + 28 + 15 = 71 → 63).', 'One loop: add up <code>cena(w)</code> and count adults and children; if the family condition holds – <code>suma * 90 / 100</code> (28 + 28 + 15 = 71 → 63).')),
]);
