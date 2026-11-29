// Dział 2: Wzorzec AAA (Arrange – Act – Assert), @BeforeEach/@AfterEach, niezależne testy
const KOSZYK = PK('sklep', c`public class Koszyk {

    private final List<String> nazwy = new ArrayList<>();
    private final List<Integer> ceny = new ArrayList<>();

    public void dodaj(String nazwa, int cena) {
        nazwy.add(nazwa);
        ceny.add(cena);
    }

    public int liczba() {
        return ceny.size();
    }

    public int suma() {
        int s = 0;
        for (int c : ceny) {
            s += c;
        }
        return s;
    }
}`, { imports: ['java.util.Collections'] });
const KOSZYK2 = PK('sklep', c`public class Koszyk {

    private final List<String> nazwy = new ArrayList<>();
    private final List<Integer> ceny = new ArrayList<>();

    public void dodaj(String nazwa, int cena) {
        nazwy.add(nazwa);
        ceny.add(cena);
    }

    public void usun(String nazwa) {
        int i = nazwy.indexOf(nazwa);
        if (i >= 0) {
            nazwy.remove(i);
            ceny.remove(i);
        }
    }

    public void wyczysc() {
        nazwy.clear();
        ceny.clear();
    }

    public int liczba() {
        return ceny.size();
    }

    public int suma() {
        int s = 0;
        for (int c : ceny) {
            s += c;
        }
        return s;
    }
}`);
const AAA_TEST = JT('sklep', 'KoszykTest', [['suma_dwaProdukty_zwracaLacznaCene', '// Arrange – przygotowanie\nKoszyk koszyk = new Koszyk();\nkoszyk.dodaj("pomarańcze", 12);\nkoszyk.dodaj("arbuz", 8);\n// Act – działanie\nint wynik = koszyk.suma();\n// Assert – sprawdzenie\nassertEquals(20, wynik);']]);
const KS = (tests, o) => ({ 'Koszyk.java': KOSZYK, 'KoszykTest.java': JT('sklep', 'KoszykTest', tests, o) });
const INIT_TEST = JT('sklep', 'KoszykTest', [
  ['liczba_nowyKoszyk_zwraca0', 'assertEquals(0, koszyk.liczba());'],
  ['liczba_poDodaniuJednego_zwraca1', 'koszyk.dodaj("chleb", 4);\nassertEquals(1, koszyk.liczba());'],
  ['suma_poDodaniuDwoch_zwracaSume', 'koszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(7, koszyk.suma());'],
], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();' });
const SUMA_BODY = 'int s = 0;\n        for (int c : ceny) {\n            s += c;\n        }\n        return s;';
const KMUT = [[T('dodaj niczego nie zapisuje', 'dodaj stores nothing'), 'ceny.add(cena);', ';'], [T('liczba zawsze 0', 'liczba always 0'), 'return ceny.size();', 'return 0;'], [T('suma zwraca liczbę produktów', 'suma returns the number of products'), SUMA_BODY, 'return ceny.size();']];

CH({
  id: 'aaa',
  icon: { strazak: '🚨', fotograf: '🎞️', nauczyciel: '📝' },
  name: { neutral: T('Wzorzec AAA', 'The AAA pattern'), strazak: T('Akcja w trzech krokach', 'A call-out in three steps'), fotograf: T('Kadr: ustaw, pstryk, oceń', 'Frame: set up, click, judge'), nauczyciel: T('Sprawdzian w trzech krokach', 'A test in three steps') },
  topic: T('Arrange – Act – Assert, @BeforeEach/@AfterEach, niezależne testy', 'Arrange – Act – Assert, @BeforeEach/@AfterEach, independent tests'),
  outcomes: T('Strukturyzuje każdą metodę testową na trzy etapy: przygotowanie danych, wywołanie metody, weryfikacja rezultatu.', 'Structures every test method into three stages: preparing the data, calling the method, verifying the result.'),
  lessons: [
    {
      id: 'java-aaa', title: T('Arrange – Act – Assert', 'Arrange – Act – Assert'),
      theory: T(`<p>Dobry test czyta się jak przepis w trzech krokach – to <b>wzorzec AAA</b>:</p>
${TABLE(['krok', 'co robimy', 'przykład'], [
  ['<b>Arrange</b> (przygotuj)', 'tworzymy obiekty i dane wejściowe', '<code>Koszyk koszyk = new Koszyk();</code>, <code>koszyk.dodaj(…)</code>'],
  ['<b>Act</b> (działaj)', 'wywołujemy <b>jedną</b> testowaną metodę', '<code>int wynik = koszyk.suma();</code>'],
  ['<b>Assert</b> (sprawdź)', 'porównujemy wynik z oczekiwanym', '<code>assertEquals(20, wynik);</code>'],
])}
${PRE(AAA_TEST)}
<p>Komentarze <code>// Arrange</code>, <code>// Act</code>, <code>// Assert</code> nie są obowiązkowe, ale na egzaminie pokazują, że znasz wzorzec. Ceny trzymamy tu w pełnych złotych (<code>int</code>), żeby nie walczyć z zaokrągleniami <code>double</code>.</p>
${EXAM('w poleceniu często pada: „Test powinien być zgodny ze wzorcem AAA” albo „opatrz kroki komentarzami”. Trzymaj kolejność: najpierw przygotowanie, potem JEDNO wywołanie, na końcu asercje.')}`,
      `<p>A good test reads like a three-step recipe – the <b>AAA pattern</b>:</p>
${TABLE(['step', 'what we do', 'example'], [
  ['<b>Arrange</b>', 'create objects and input data', '<code>Koszyk koszyk = new Koszyk();</code>, <code>koszyk.dodaj(…)</code>'],
  ['<b>Act</b>', 'call <b>one</b> tested method', '<code>int wynik = koszyk.suma();</code>'],
  ['<b>Assert</b>', 'compare the result with the expected one', '<code>assertEquals(20, wynik);</code>'],
])}
${PRE(AAA_TEST)}
<p>The comments <code>// Arrange</code>, <code>// Act</code>, <code>// Assert</code> are optional, but at the exam they show you know the pattern. Prices are whole złoty here (<code>int</code>), so we do not fight <code>double</code> rounding.</p>
${EXAM('a task often says: “The test should follow the AAA pattern” or “mark the steps with comments”. Keep the order: preparation first, then ONE call, assertions at the end.')}`),
      ex: [
        EX({ 'Koszyk.java': KOSZYK, 'KoszykTest.java': AAA_TEST }, T('Arrange przygotowuje koszyk, Act liczy sumę, Assert ją sprawdza.', 'Arrange prepares the cart, Act computes the sum, Assert checks it.'), { scene: { s: 'aaa', steps: [['Arrange', 'koszyk.dodaj(…)', 'dane'], ['Act', 'koszyk.suma()', 'jedno wywołanie'], ['Assert', 'assertEquals(20, wynik)', 'werdykt']] } }),
      ],
      tasks: [
        QZ(1, T('Co oznacza litera <b>A</b> w środku skrótu AAA?', 'What does the middle <b>A</b> in AAA stand for?'), ['Act', 'Assert', 'Arrange', 'Analyze'], T('Arrange – Act – Assert: przygotuj, działaj, sprawdź.', 'Arrange – Act – Assert: prepare, act, check.')),
        QZ(1, T('W którym kroku AAA jest instrukcja <code>assertEquals(20, wynik);</code>?', 'In which AAA step is <code>assertEquals(20, wynik);</code>?'), ['Assert', 'Arrange', 'Act', T('W żadnym', 'None')], T('Asercja to weryfikacja wyniku – krok Assert.', 'An assertion verifies the result – the Assert step.')),
        QZ(1, T('W którym kroku tworzymy obiekt <code>new Koszyk()</code> i dodajemy do niego produkty?', 'In which step do we create <code>new Koszyk()</code> and add products?'), ['Arrange', 'Act', 'Assert', 'Annotate'], T('Przygotowanie obiektów i danych to Arrange.', 'Preparing objects and data is Arrange.')),
        FILL(1, T('Wpisz nazwy kroków wzorca w komentarzach.', 'Write the pattern step names in the comments.'), { 'Koszyk.java': KOSZYK, 'KoszykTest.java': AAA_TEST.replace('// Arrange – przygotowanie', '// ___').replace('// Act – działanie', '// ___').replace('// Assert – sprawdzenie', '// ___') }, ['Arrange', 'Act', 'Assert'], T('Kolejność jest zawsze ta sama: Arrange, Act, Assert.', 'The order is always the same: Arrange, Act, Assert.')),
        FILL(1, T('Uzupełnij krok Act – wywołaj testowaną metodę i zapamiętaj wynik.', 'Complete the Act step – call the tested method and keep the result.'), { 'Koszyk.java': KOSZYK, 'KoszykTest.java': AAA_TEST.replace('int wynik = koszyk.suma();', 'int wynik = koszyk.___();') }, ['suma'], T('Act to jedno wywołanie: <code>int wynik = koszyk.suma();</code>.', 'Act is one call: <code>int wynik = koszyk.suma();</code>.')),
        RES(2, KS([['suma_pustyKoszyk_zwraca0', 'Koszyk koszyk = new Koszyk();\nint wynik = koszyk.suma();\nassertEquals(0, wynik);'],
          ['liczba_trzyProdukty_zwraca3', 'Koszyk koszyk = new Koszyk();\nfor (String p : new String[] {"a", "b", "c"}) {\n    koszyk.dodaj(p, 1);\n}\nint wynik = koszyk.liczba();\nassertEquals(3, wynik);'],
          ['suma_dwaPoPiec_zwraca5', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("a", 5);\nkoszyk.dodaj("b", 5);\nint wynik = koszyk.suma();\nassertEquals(5, wynik);']]), [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('5 + 5 to 10, a ostatni test oczekuje 5 – jest czerwony.', '5 + 5 is 10, but the last test expects 5 – it is red.')),
        BUG(2, KS([['liczba_dwaProdukty_zwraca2', '// Arrange\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\n// Act\nint wynik = koszyk.liczba();\n// Assert\nassertEquals(2, wynik);']]), 'koszyk.dodaj("chleb", 4);', 'Koszyk koszyk = new Koszyk(); koszyk.dodaj("chleb", 4);', T('W kroku Arrange zabrakło utworzenia obiektu <code>Koszyk koszyk = new Koszyk();</code> – kompilator zgłasza <code>cannot find symbol … variable koszyk</code>.', 'The Arrange step does not create <code>Koszyk koszyk = new Koszyk();</code> – the compiler reports <code>cannot find symbol … variable koszyk</code>.')),
        QZ(2, T('Który test łamie zasadę AAA?', 'Which test breaks the AAA rule?'), [
          T('Wywołuje dodaj(), sprawdza liczba(), potem znowu dodaj() i sprawdza suma()', 'Calls dodaj(), checks liczba(), then dodaj() again and checks suma()'),
          T('Tworzy koszyk, dodaje 2 produkty, liczy sumę, sprawdza wynik', 'Creates a cart, adds 2 products, computes the sum, checks it'),
          T('Tworzy pusty koszyk, liczy sumę, sprawdza, że to 0', 'Creates an empty cart, computes the sum, checks it is 0'),
          T('Ma komentarze // Arrange, // Act, // Assert i jedną asercję', 'Has // Arrange, // Act, // Assert comments and one assertion')],
          T('Przeplatanie działań i asercji (Act–Assert–Act–Assert) to tak naprawdę dwa testy w jednym. Lepiej je rozdzielić.', 'Interleaving actions and assertions (Act–Assert–Act–Assert) is really two tests in one. Better split them.')),
        TESTS(2, T('Napisz test metody <code>liczba()</code> w stylu AAA: koszyk z 3 produktami ma zwrócić 3. Oznacz kroki komentarzami.', 'Write an AAA test of <code>liczba()</code>: a cart with 3 products returns 3. Mark the steps with comments.'),
          { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', JT('sklep', 'KoszykTest', [['liczba_trzyProdukty_zwraca3', '// Arrange\n\n// Act\n\n// Assert\n']]),
          JT('sklep', 'KoszykTest', [['liczba_trzyProdukty_zwraca3', '// Arrange\nKoszyk koszyk = new Koszyk();\nkoszyk.dodaj("a", 1);\nkoszyk.dodaj("b", 2);\nkoszyk.dodaj("c", 3);\n// Act\nint wynik = koszyk.liczba();\n// Assert\nassertEquals(3, wynik);']]),
          [[T('liczba zawsze zwraca 0', 'liczba always returns 0'), 'return ceny.size();', 'return 0;'], [T('dodaj niczego nie zapisuje', 'dodaj stores nothing'), 'ceny.add(cena);', ';']],
          T('Arrange: <code>Koszyk koszyk = new Koszyk();</code> i trzy razy <code>dodaj</code>. Act: <code>int wynik = koszyk.liczba();</code>. Assert: <code>assertEquals(3, wynik);</code>.', 'Arrange: <code>Koszyk koszyk = new Koszyk();</code> and three <code>dodaj</code> calls. Act: <code>int wynik = koszyk.liczba();</code>. Assert: <code>assertEquals(3, wynik);</code>.'),
          { need: [['//\\s*Arrange', 'Oznacz krok // Arrange.', 'Mark the // Arrange step.'], ['//\\s*Act', 'Oznacz krok // Act.', 'Mark the // Act step.'], ['//\\s*Assert', 'Oznacz krok // Assert.', 'Mark the // Assert step.']] }),
        FILL(2, T('Koszyk zawiera produkty za 4 zł i 13 zł. Wpisz oczekiwaną sumę.', 'The cart has products for 4 and 13 zł. Enter the expected sum.'), KS([['suma_dwaProdukty', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("ser", 13);\nint wynik = koszyk.suma();\nassertEquals(___, wynik);']]), ['17'], T('4 + 13 = 17.', '4 + 13 = 17.')),
        IMPL(3, T('Testy klasy <code>Koszyk</code> są gotowe. Uzupełnij metody <code>liczba()</code> i <code>suma()</code>.', 'The <code>Koszyk</code> tests are ready. Complete <code>liczba()</code> and <code>suma()</code>.'),
          { 'KoszykTest.java': INIT_TEST }, 'Koszyk.java',
          KOSZYK.replace('return ceny.size();', 'return 0;').replace(SUMA_BODY, 'return 0;'), KOSZYK,
          T('<code>liczba()</code> zwraca <code>ceny.size()</code>, a <code>suma()</code> sumuje elementy listy w pętli <code>for (int c : ceny)</code>.', '<code>liczba()</code> returns <code>ceny.size()</code> and <code>suma()</code> adds up the list elements in a <code>for (int c : ceny)</code> loop.')),
        TESTS(3, T('Napisz test AAA metody <code>suma()</code> dla dwóch produktów o <b>różnych</b> cenach. Oznacz kroki komentarzami.', 'Write an AAA test of <code>suma()</code> for two products with <b>different</b> prices. Mark the steps with comments.'),
          { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', JT('sklep', 'KoszykTest', [['suma_dwaProdukty_zwracaSume', '']]),
          JT('sklep', 'KoszykTest', [['suma_dwaProdukty_zwracaSume', '// Arrange\nKoszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 12);\nkoszyk.dodaj("jabłka", 5);\n// Act\nint wynik = koszyk.suma();\n// Assert\nassertEquals(17, wynik);']]),
          [[T('suma zwraca najwyższą cenę', 'suma returns the highest price'), SUMA_BODY, 'return Collections.max(ceny);'], [T('suma zwraca liczbę produktów', 'suma returns the number of products'), SUMA_BODY, 'return ceny.size();'], [T('suma zwraca pierwszą cenę', 'suma returns the first price'), SUMA_BODY, 'return ceny.get(0);']],
          T('Dwie różne ceny (np. 12 i 5) wykrywają <code>Collections.max</code> i <code>ceny.get(0)</code>. Oczekiwana suma: <code>assertEquals(17, wynik);</code>.', 'Two different prices (e.g. 12 and 5) catch <code>Collections.max</code> and <code>ceny.get(0)</code>. Expected sum: <code>assertEquals(17, wynik);</code>.'),
          { need: [['//\\s*Arrange', 'Oznacz krok // Arrange.', 'Mark the // Arrange step.'], ['//\\s*Act', 'Oznacz krok // Act.', 'Mark the // Act step.'], ['//\\s*Assert', 'Oznacz krok // Assert.', 'Mark the // Assert step.']] }),
        QZ(3, T('Ile wywołań <b>testowanej</b> metody powinno być w kroku Act?', 'How many calls of the <b>tested</b> method should the Act step have?'), [T('jedno', 'one'), T('co najmniej dwa', 'at least two'), T('tyle, ile asercji', 'as many as assertions'), T('zero – wywołania są w Assert', 'zero – the calls are in Assert')], T('Act = jedno wywołanie, którego zachowanie sprawdzamy. Przygotowanie (np. <code>dodaj</code>) należy do Arrange.', 'Act = one call whose behaviour we check. Preparation (e.g. <code>dodaj</code>) belongs to Arrange.')),
      ],
    },
    {
      id: 'java-init', title: T('@BeforeEach i @AfterEach', '@BeforeEach and @AfterEach'),
      theory: T(`<p>Gdy wiele testów zaczyna od tego samego przygotowania, przenieś je do metody z adnotacją <code>@BeforeEach</code>:</p>
${PRE(INIT_TEST)}
${TABLE(['adnotacja', 'kiedy działa'], [
  ['<code>@BeforeEach</code>', '<b>przed każdym</b> testem'],
  ['<code>@AfterEach</code>', '<b>po każdym</b> teście (także gdy test nie przeszedł)'],
  ['<code>@BeforeAll</code>', 'raz, przed pierwszym testem klasy – metoda musi być <code>static</code>'],
  ['<code>@AfterAll</code>', 'raz, po ostatnim teście klasy – też <code>static</code>'],
])}
<p>JUnit 5 dla <b>każdego testu tworzy nowy obiekt</b> klasy testów. Pole <code>koszyk</code> jest więc świeże w każdym teście – dodanie chleba w jednym teście nie zmienia koszyka w innym. Uwaga na pola <code>static</code>: są wspólne dla wszystkich testów. W JUnit 4 te adnotacje nazywały się <code>@Before</code> i <code>@After</code>.</p>
${TIP('w <code>setUp()</code> przypisz pole: <code>koszyk = new Koszyk();</code>. Nie pisz <code>Koszyk koszyk = new Koszyk();</code> – to nowa zmienna lokalna, a pole zostanie <code>null</code>.')}`,
      `<p>When many tests start with the same preparation, move it to a method with the <code>@BeforeEach</code> annotation:</p>
${PRE(INIT_TEST)}
${TABLE(['annotation', 'when it runs'], [
  ['<code>@BeforeEach</code>', '<b>before each</b> test'],
  ['<code>@AfterEach</code>', '<b>after each</b> test (also when the test failed)'],
  ['<code>@BeforeAll</code>', 'once, before the first test of the class – the method must be <code>static</code>'],
  ['<code>@AfterAll</code>', 'once, after the last test of the class – also <code>static</code>'],
])}
<p>JUnit 5 <b>creates a new object</b> of the test class <b>for every test</b>. So the <code>koszyk</code> field is fresh in each test – adding bread in one test does not change the cart in another. Watch out for <code>static</code> fields: they are shared by all tests. In JUnit 4 these annotations were called <code>@Before</code> and <code>@After</code>.</p>
${TIP('in <code>setUp()</code> assign the field: <code>koszyk = new Koszyk();</code>. Do not write <code>Koszyk koszyk = new Koszyk();</code> – that is a new local variable and the field stays <code>null</code>.')}`),
      ex: [
        EX({ 'Koszyk.java': KOSZYK, 'KoszykTest.java': INIT_TEST }, T('<code>setUp()</code> działa przed każdym z trzech testów – każdy dostaje pusty koszyk.', '<code>setUp()</code> runs before each of the three tests – each gets an empty cart.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy JUnit 5 wywołuje metodę z adnotacją <code>@BeforeEach</code>?', 'When does JUnit 5 call a method with <code>@BeforeEach</code>?'), [T('przed każdym testem', 'before each test'), T('raz, przed wszystkimi testami', 'once, before all tests'), T('po każdym teście', 'after each test'), T('tylko gdy test nie przeszedł', 'only when a test failed')], T('<code>@BeforeEach</code> = przed każdym testem. Raz na klasę działa <code>@BeforeAll</code>.', '<code>@BeforeEach</code> = before each test. Once per class is <code>@BeforeAll</code>.')),
        QZ(1, T('Kiedy działa metoda z <code>@AfterEach</code>?', 'When does an <code>@AfterEach</code> method run?'), [T('po każdym teście, także nieudanym', 'after each test, also a failed one'), T('tylko po udanych testach', 'only after passing tests'), T('przed każdym testem', 'before each test'), T('nigdy – trzeba ją wywołać ręcznie', 'never – you must call it yourself')], T('Sprzątanie działa zawsze po teście, niezależnie od wyniku.', 'Cleanup always runs after a test, whatever the result.')),
        QZ(1, T('Klasa ma 4 testy i metodę z <code>@BeforeEach</code>. Ile razy zostanie ona wywołana przy uruchomieniu wszystkich testów?', 'The class has 4 tests and a <code>@BeforeEach</code> method. How many times is it called when all tests run?'), ['4', '1', '0', '5'], T('Raz przed każdym z 4 testów.', 'Once before each of the 4 tests.')),
        FILL(1, T('Uzupełnij adnotację metody przygotowującej koszyk przed każdym testem.', 'Complete the annotation of the method that prepares the cart before each test.'), { 'Koszyk.java': KOSZYK, 'KoszykTest.java': INIT_TEST.replace('    @BeforeEach\n', '    @___\n') }, ['BeforeEach'], T('<code>@BeforeEach</code> nad <code>void setUp()</code>.', '<code>@BeforeEach</code> above <code>void setUp()</code>.')),
        FILL(1, T('Uzupełnij tworzenie nowego koszyka w <code>setUp()</code>.', 'Complete creating a new cart in <code>setUp()</code>.'), { 'Koszyk.java': KOSZYK, 'KoszykTest.java': INIT_TEST.replace('koszyk = new Koszyk();', 'koszyk = new ___();') }, ['Koszyk'], T('<code>koszyk = new Koszyk();</code> – przypisanie do pola klasy testów.', '<code>koszyk = new Koszyk();</code> – assignment to the test class field.')),
        RES(2, { 'Koszyk.java': KOSZYK, 'KoszykTest.java': INIT_TEST }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Każdy test dostaje nowy, pusty koszyk z <code>setUp()</code>, więc chleb z drugiego testu nie wpływa na pierwszy i trzeci.', 'Each test gets a new, empty cart from <code>setUp()</code>, so the bread from the second test does not affect the first and third.')),
        RES(2, KS([['liczba_poDodaniuChleba_zwraca1', 'koszyk.dodaj("chleb", 4);\nassertEquals(1, koszyk.liczba());'], ['liczba_poDodaniuMleka_zwraca1', 'koszyk.dodaj("mleko", 3);\nassertEquals(1, koszyk.liczba());']], { fields: 'private static Koszyk koszyk = new Koszyk();' }), [[1, 1], [2, 0], [0, 2], [1, 0]], T('Pole <code>static</code> jest wspólne: drugi uruchomiony test widzi już 2 produkty. Jeden test będzie czerwony – który, zależy od kolejności.', 'A <code>static</code> field is shared: the second test to run already sees 2 products. One test will be red – which one depends on the order.')),
        BUG(2, KS([['liczba_nowyKoszyk_zwraca0', 'assertEquals(0, koszyk.liczba());'], ['liczba_poDodaniu_zwraca1', 'koszyk.dodaj("chleb", 4);\nassertEquals(1, koszyk.liczba());']], { fields: 'private Koszyk koszyk;', extra: 'void setUp() {\n    koszyk = new Koszyk();\n}', imports: ['org.junit.jupiter.api.BeforeEach'] }), 'void setUp() {', '@BeforeEach void setUp() {', T('Bez adnotacji <code>@BeforeEach</code> metoda <code>setUp()</code> nigdy się nie wykona – pole jest <code>null</code> i testy kończą się <code>NullPointerException</code>.', 'Without <code>@BeforeEach</code>, <code>setUp()</code> never runs – the field is <code>null</code> and the tests end with <code>NullPointerException</code>.'), { cause: true }),
        BUG(2, KS([['liczba_nowyKoszyk_zwraca0', 'assertEquals(0, koszyk.liczba());'], ['suma_poDodaniu_zwracaCene', 'koszyk.dodaj("chleb", 4);\nassertEquals(4, koszyk.suma());']], { fields: 'private Koszyk koszyk;', init: 'Koszyk koszyk = new Koszyk();' }), 'Koszyk koszyk = new Koszyk();', 'koszyk = new Koszyk();', T('<code>Koszyk koszyk = …</code> tworzy <b>zmienną lokalną</b> w <code>setUp()</code>. Pole klasy zostaje <code>null</code> → <code>NullPointerException</code> w testach.', '<code>Koszyk koszyk = …</code> creates a <b>local variable</b> in <code>setUp()</code>. The class field stays <code>null</code> → <code>NullPointerException</code> in the tests.'), { cause: true }),
        TESTS(2, T('Pole <code>koszyk</code> tworzy <code>@BeforeEach</code>. Dopisz <b>dwa</b> testy, które z niego korzystają: <code>liczba()</code> i <code>suma()</code> po dodaniu produktów.', 'The <code>koszyk</code> field is created by <code>@BeforeEach</code>. Add <b>two</b> tests that use it: <code>liczba()</code> and <code>suma()</code> after adding products.'),
          { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', JT('sklep', 'KoszykTest', [], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();', imports: ['org.junit.jupiter.api.Test'] }),
          JT('sklep', 'KoszykTest', [['liczba_dwaProdukty_zwraca2', 'koszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(2, koszyk.liczba());'], ['suma_dwaProdukty_zwraca7', 'koszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(7, koszyk.suma());']], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();' }),
          KMUT, T('Dwie metody z <code>@Test</code>; w każdej <code>koszyk.dodaj(…)</code> i asercja – bez tworzenia koszyka (robi to <code>setUp()</code>).', 'Two methods with <code>@Test</code>; each does <code>koszyk.dodaj(…)</code> and an assertion – without creating the cart (<code>setUp()</code> does it).'), { min: 2 }),
        QZ(3, T('Klasa testów ma 3 metody <code>@Test</code>. Ile obiektów tej klasy utworzy JUnit 5 przy uruchomieniu wszystkich testów?', 'The test class has 3 <code>@Test</code> methods. How many objects of this class does JUnit 5 create when all tests run?'), ['3', '1', '0', '6'], T('Nowy obiekt dla każdego testu – dzięki temu pola nie przenoszą stanu między testami.', 'A new object for each test – so the fields do not carry state between tests.')),
        RES(3, KS([['a_pierwszyTest', 'assertEquals(1, licznik);'], ['b_drugiTest', 'assertEquals(1, licznik);'], ['c_trzeciTest', 'assertEquals(1, licznik);']], { fields: 'private int licznik = 0;', init: 'licznik++;' }), [[3, 0], [1, 2], [2, 1], [0, 3]], T('<code>licznik</code> to zwykłe pole – każdy test ma nowy obiekt, więc po <code>setUp()</code> zawsze jest 1.', '<code>licznik</code> is an ordinary field – each test has a new object, so after <code>setUp()</code> it is always 1.')),
        FILL(3, T('Metoda z <code>@BeforeAll</code> działa raz na klasę. Uzupełnij brakujące słowo kluczowe.', 'A <code>@BeforeAll</code> method runs once per class. Complete the missing keyword.'), KS([['liczba_nowyKoszyk_zwraca0', 'assertEquals(0, new Koszyk().liczba());']], { extra: '@BeforeAll\n___ void start() {\n    System.out.println("Start testów koszyka");\n}' }), ['static'], T('<code>@BeforeAll static void start()</code> – bez <code>static</code> JUnit zgłosi błąd konfiguracji (chyba że klasa ma <code>@TestInstance(PER_CLASS)</code>).', '<code>@BeforeAll static void start()</code> – without <code>static</code> JUnit reports a configuration error (unless the class has <code>@TestInstance(PER_CLASS)</code>).')),
        IMPL(3, T('Testy korzystają z <code>@BeforeEach</code>. Dopisz w klasie <code>Koszyk</code> metody <code>usun(String nazwa)</code> i <code>wyczysc()</code>.', 'The tests use <code>@BeforeEach</code>. Add <code>usun(String nazwa)</code> and <code>wyczysc()</code> to <code>Koszyk</code>.'),
          { 'KoszykTest.java': JT('sklep', 'KoszykTest', [['usun_jedenZDwoch_zostajeJeden', 'koszyk.usun("chleb");\nassertEquals(1, koszyk.liczba());\nassertEquals(3, koszyk.suma());'], ['usun_brakProduktu_nicNieZmienia', 'koszyk.usun("ser");\nassertEquals(2, koszyk.liczba());'], ['wyczysc_poDodaniu_zwraca0', 'koszyk.wyczysc();\nassertEquals(0, koszyk.liczba());\nassertEquals(0, koszyk.suma());']], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);' }) }, 'Koszyk.java',
          KOSZYK2.replace(KOSZYK2.slice(KOSZYK2.indexOf('    public void usun'), KOSZYK2.indexOf('    public int liczba')), '    public void usun(String nazwa) {\n    }\n\n    public void wyczysc() {\n    }\n\n'), KOSZYK2,
          T('<code>usun</code>: znajdź indeks (<code>nazwy.indexOf(nazwa)</code>) i usuń z obu list przez <code>remove(i)</code>. <code>wyczysc</code>: <code>clear()</code> na obu listach.', '<code>usun</code>: find the index (<code>nazwy.indexOf(nazwa)</code>) and remove from both lists with <code>remove(i)</code>. <code>wyczysc</code>: <code>clear()</code> on both lists.')),
      ],
    },
    {
      id: 'java-niezalezne', title: T('Jeden test – jedno zachowanie', 'One test – one behaviour'),
      theory: T(`<p>Każdy test sprawdza <b>jedno zachowanie</b> i ma nazwę, która je opisuje. Dzięki temu czerwony test od razu mówi, co się zepsuło.</p>
${TABLE(['zasada', 'dlaczego'], [
  ['pierwsza nieudana asercja <b>kończy test</b>', 'kolejne asercje w tym teście nie są już sprawdzane (wyjątek: <code>assertAll</code>)'],
  ['testy są <b>niezależne</b>', 'JUnit 5 nie gwarantuje kolejności testów – każdy musi działać sam'],
  ['test <b>musi</b> mieć asercję', 'test bez asercji jest zawsze zielony – niczego nie pilnuje'],
  ['nie łap błędów asercji', 'nieudana asercja rzuca <code>AssertionFailedError</code> – to <code>Error</code>, a nie <code>Exception</code>; <code>catch (Throwable t) { }</code> by ją połknął'],
])}
${PRE(JT('sklep', 'KoszykTest', [['liczba_dwaProdukty_zwraca2', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(2, koszyk.liczba());'], ['suma_dwaProdukty_zwraca7', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(7, koszyk.suma());']]))}
${EXAM('lepiej mieć 3 małe testy z czytelnymi nazwami niż 1 duży „testWszystkiego”. W raporcie widać wtedy dokładnie, który przypadek nie działa.')}`,
      `<p>Each test checks <b>one behaviour</b> and has a name that describes it. A red test then tells you at once what broke.</p>
${TABLE(['rule', 'why'], [
  ['the first failed assertion <b>ends the test</b>', 'further assertions in that test are not checked (exception: <code>assertAll</code>)'],
  ['tests are <b>independent</b>', 'JUnit 5 does not guarantee the test order – each must work on its own'],
  ['a test <b>must</b> have an assertion', 'a test without assertions is always green – it guards nothing'],
  ['do not catch assertion errors', 'a failed assertion throws <code>AssertionFailedError</code> – an <code>Error</code>, not an <code>Exception</code>; <code>catch (Throwable t) { }</code> would swallow it'],
])}
${PRE(JT('sklep', 'KoszykTest', [['liczba_dwaProdukty_zwraca2', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(2, koszyk.liczba());'], ['suma_dwaProdukty_zwraca7', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(7, koszyk.suma());']]))}
${EXAM('3 small tests with clear names beat 1 big “testEverything”. The report then shows exactly which case does not work.')}`),
      ex: [
        EX(KS([['liczba_dwaProdukty_zwraca2', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nassertEquals(2, koszyk.liczba());'], ['wszystko_naraz', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nassertEquals(5, koszyk.suma());\nassertEquals(1, koszyk.liczba());']]), T('W teście <code>wszystko_naraz</code> pierwsza asercja nie przechodzi, więc druga (o liczbie) w ogóle się nie wykona.', 'In <code>wszystko_naraz</code> the first assertion fails, so the second one (about the count) never runs.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co się dzieje po pierwszej <b>nieudanej</b> asercji w teście?', 'What happens after the first <b>failed</b> assertion in a test?'), [T('test się kończy – dalsze asercje nie są sprawdzane', 'the test ends – further assertions are not checked'), T('test działa dalej i zbiera wszystkie błędy', 'the test continues and collects all errors'), T('JUnit uruchamia test jeszcze raz', 'JUnit runs the test again'), T('pozostałe testy klasy są pomijane', 'the other tests of the class are skipped')], T('Nieudana asercja rzuca <code>AssertionFailedError</code>, który przerywa metodę testową. Inne testy działają normalnie.', 'A failed assertion throws <code>AssertionFailedError</code>, which stops the test method. Other tests run normally.')),
        QZ(1, T('Dlaczego testy powinny być niezależne od siebie?', 'Why should tests be independent of each other?'), [T('bo mogą być uruchamiane w dowolnej kolejności i pojedynczo', 'because they may run in any order and one at a time'), T('bo inaczej IntelliJ ich nie znajdzie', 'because otherwise IntelliJ will not find them'), T('bo tak działają szybciej', 'because they run faster that way'), T('bo każdy test musi mieć inną klasę', 'because each test needs its own class')], T('Test, który działa tylko po innym teście, jest kruchy – wynik zależy od kolejności.', 'A test that only works after another test is fragile – the result depends on the order.')),
        QZ(1, T('Która nazwa testu najlepiej opisuje jedno zachowanie?', 'Which test name best describes one behaviour?'), ['suma_dwaProdukty_zwracaLacznaCene', 'testWszystkiego', 'test1', 'koszykDziala'], T('Nazwa mówi: co testujemy (suma), w jakiej sytuacji (dwa produkty) i czego oczekujemy.', 'The name says: what we test (suma), in what situation (two products) and what we expect.')),
        FILL(1, T('Drugi test nie uruchamia się. Uzupełnij brakującą adnotację.', 'The second test does not run. Complete the missing annotation.'), KS([['liczba_jedenProdukt_zwraca1', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nassertEquals(1, koszyk.liczba());'], ['suma_jedenProdukt_zwracaCene', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nassertEquals(4, koszyk.suma());', '@___']]), ['Test'], T('Każda metoda testowa potrzebuje własnego <code>@Test</code>.', 'Every test method needs its own <code>@Test</code>.')),
        QZ(1, T('Pole oznaczone <code>static</code> w klasie testów jest…', 'A field marked <code>static</code> in a test class is…'), [T('wspólne dla wszystkich testów', 'shared by all tests'), T('tworzone od nowa dla każdego testu', 'created anew for each test'), T('niedostępne w testach', 'not accessible in tests'), T('kasowane przez @AfterEach', 'reset by @AfterEach')], T('Pole statyczne należy do klasy, a nie do obiektu – zmiany z jednego testu widać w następnym.', 'A static field belongs to the class, not to the object – changes from one test are visible in the next.')),
        RES(2, KS([['suma_jedenProdukt_zwracaCene', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nassertEquals(9, koszyk.suma());'], ['wszystko_naraz', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nassertEquals(1, koszyk.liczba());\nassertEquals(10, koszyk.suma());\nassertEquals(9, koszyk.suma());']]), [[1, 1], [2, 0], [0, 2], [1, 2]], T('Test z trzema asercjami to wciąż <b>jeden</b> test – czerwony, bo druga asercja (10 ≠ 9) się nie zgadza.', 'A test with three assertions is still <b>one</b> test – red, because the second assertion (10 ≠ 9) fails.')),
        WHICH(2, KS([['liczba_pustyKoszyk_zwraca0', 'assertEquals(0, new Koszyk().liczba());'], ['suma_pustyKoszyk_zwraca0', 'assertEquals(0, new Koszyk().suma());'], ['suma_trzyRazyDwa_zwraca6', 'Koszyk koszyk = new Koszyk();\nfor (int i = 0; i < 3; i++) {\n    koszyk.dodaj("bułka", 2);\n}\nassertEquals(6, koszyk.suma());'], ['liczba_trzyBulki_zwraca1', 'Koszyk koszyk = new Koszyk();\nfor (int i = 0; i < 3; i++) {\n    koszyk.dodaj("bułka", 2);\n}\nassertEquals(1, koszyk.liczba());']]), ['liczba_trzyBulki_zwraca1()', '—', 'suma_trzyRazyDwa_zwraca6()', 'liczba_pustyKoszyk_zwraca0(), liczba_trzyBulki_zwraca1()'], T('Trzy razy dodana bułka to 3 pozycje, nie 1. Pozostałe testy są zielone.', 'A bun added three times gives 3 items, not 1. The other tests are green.')),
        RES(2, KS([['suma_bezAsercji', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nint wynik = koszyk.suma();'], ['liczba_zAsercja', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nassertEquals(1, koszyk.liczba());']]), [[2, 0], [1, 1], [0, 2], [1, 0]], T('Test bez asercji kończy się bez wyjątku – jest zielony, choć niczego nie sprawdza.', 'A test without an assertion ends without an exception – it is green although it checks nothing.')),
        BUG(2, KS([['suma_dwaProdukty_zwraca7', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nint wynik = koszyk.suma();\nassertEquals(wynik, wynik);']]), 'assertEquals(wynik, wynik);', 'assertEquals(7, wynik);', T('Porównanie <code>wynik</code> z samym sobą zawsze przechodzi. Oczekiwana wartość musi być wpisana na sztywno: <code>7</code>.', 'Comparing <code>wynik</code> with itself always passes. The expected value must be hard-coded: <code>7</code>.'), { noerr: true, stillGreen: true, q: T('Test jest zielony, ale niczego nie sprawdza. Kliknij linię z błędem.', 'The test is green but checks nothing. Click the line with the bug.') }),
        TESTS(2, T('Napisz <b>dwa osobne</b> testy: jeden dla <code>liczba()</code>, drugi dla <code>suma()</code> – zamiast jednego testu z dwiema asercjami.', 'Write <b>two separate</b> tests: one for <code>liczba()</code>, one for <code>suma()</code> – instead of one test with two assertions.'),
          { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', JT('sklep', 'KoszykTest', [['koszyk_test', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\n']]),
          JT('sklep', 'KoszykTest', [['liczba_jedenProdukt_zwraca1', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nassertEquals(1, koszyk.liczba());'], ['suma_jedenProdukt_zwracaCene', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nassertEquals(9, koszyk.suma());']]),
          KMUT, T('Dwie metody z <code>@Test</code>, każda z własnym koszykiem i jedną asercją.', 'Two methods with <code>@Test</code>, each with its own cart and one assertion.'), { min: 2 }),
        QZ(3, T('Test woła <code>dodaj</code>, sprawdza <code>liczba()</code>, potem woła <code>wyczysc</code> i sprawdza <code>liczba()</code> jeszcze raz. Jak to poprawić?', 'A test calls <code>dodaj</code>, checks <code>liczba()</code>, then calls <code>wyczysc</code> and checks <code>liczba()</code> again. How to improve it?'), [T('rozdzielić na dwa testy, każdy z jednym Act', 'split into two tests, each with one Act'), T('dodać więcej asercji na końcu', 'add more assertions at the end'), T('przenieść wszystko do @BeforeEach', 'move everything to @BeforeEach'), T('nic – tak jest najlepiej', 'nothing – this is best')], T('Dwa zachowania (dodawanie i czyszczenie) to dwa testy. Każdy ma swoje Arrange, jedno Act i Assert.', 'Two behaviours (adding and clearing) are two tests. Each has its own Arrange, one Act and Assert.')),
        TESTS(3, T('Napisz <b>trzy</b> testy klasy <code>Koszyk</code>: pusty koszyk ma sumę 0, <code>liczba()</code> po dodaniu produktów, <code>suma()</code> po dodaniu produktów o różnych cenach.', 'Write <b>three</b> tests of <code>Koszyk</code>: an empty cart sums to 0, <code>liczba()</code> after adding products, <code>suma()</code> after adding products with different prices.'),
          { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', JT('sklep', 'KoszykTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('sklep', 'KoszykTest', [['suma_pustyKoszyk_zwraca0', 'Koszyk koszyk = new Koszyk();\nassertEquals(0, koszyk.suma());'], ['liczba_dwaProdukty_zwraca2', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nkoszyk.dodaj("chleb", 4);\nassertEquals(2, koszyk.liczba());'], ['suma_dwaProdukty_zwraca13', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nkoszyk.dodaj("chleb", 4);\nassertEquals(13, koszyk.suma());']]),
          KMUT.concat([[T('suma zwraca najwyższą cenę', 'suma returns the highest price'), SUMA_BODY, 'return ceny.isEmpty() ? 0 : Collections.max(ceny);']]), T('Trzy metody, każda z jedną asercją. Różne ceny (np. 9 i 4) wykrywają <code>Collections.max</code>.', 'Three methods, each with one assertion. Different prices (e.g. 9 and 4) catch <code>Collections.max</code>.'), { min: 3 }),
        RES(3, KS([['suma_zlapanyWyjatek', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\ntry {\n    assertEquals(100, koszyk.suma());\n} catch (Exception e) {\n    System.out.println("złapany");\n}'], ['liczba_jedenProdukt', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\nassertEquals(1, koszyk.liczba());']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('Nieudana asercja rzuca <code>AssertionFailedError</code> – to <code>Error</code>, a nie <code>Exception</code>. <code>catch (Exception e)</code> go nie złapie, więc test jest czerwony (9 ≠ 100).', 'A failed assertion throws <code>AssertionFailedError</code> – an <code>Error</code>, not an <code>Exception</code>. <code>catch (Exception e)</code> does not catch it, so the test is red (9 ≠ 100).')),
      ],
    },
  ],
});

// zadania praktyczne
const KJ2 = (tests, o) => JT('sklep', 'KoszykTest', tests, o);
const JFIX1 = { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);' };
const JFIX2 = { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);' };
MORE('aaa', 0, [
  TESTS(1, T('Napisz test w stylu AAA: koszyk z jednym produktem za 9 zł ma sumę 9.', 'Write an AAA-style test: a basket with one product for 9 zł has the sum 9.'), { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', KJ2([['suma_jedenProdukt_zwraca9', '// Arrange\n\n// Act\n\n// Assert']]),
    KJ2([['suma_jedenProdukt_zwraca9', '// Arrange\nKoszyk koszyk = new Koszyk();\nkoszyk.dodaj("ser", 9);\n// Act\nint wynik = koszyk.suma();\n// Assert\nassertEquals(9, wynik);']]),
    [KMUT[0], [T('suma zwraca 0', 'suma returns 0'), SUMA_BODY, 'return 0;'], [T('suma o 1 za duża', 'the sum 1 too big'), 'return s;', 'return s + 1;']],
    T('Arrange: koszyk i <code>dodaj("ser", 9)</code>; Act: <code>int wynik = koszyk.suma();</code>; Assert: porównaj z 9.', 'Arrange: a basket and <code>dodaj("ser", 9)</code>; Act: <code>int wynik = koszyk.suma();</code>; Assert: compare with 9.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>public int najdrozszy()</code> – najwyższa cena w koszyku (0 dla pustego).', 'The tests are ready. Add <code>public int najdrozszy()</code> to the <code>Koszyk</code> class – the highest price in the basket (0 for an empty one).'), { 'KoszykTest.java': KJ2([['najdrozszy_pusty_zwraca0', '// Arrange\nKoszyk koszyk = new Koszyk();\n// Act\nint wynik = koszyk.najdrozszy();\n// Assert\nassertEquals(0, wynik);'], ['najdrozszy_trzyProdukty_zwraca12', '// Arrange\nKoszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("ser", 12);\nkoszyk.dodaj("mleko", 3);\n// Act\nint wynik = koszyk.najdrozszy();\n// Assert\nassertEquals(12, wynik);']]) }, 'Koszyk.java', KOSZYK.replace('    public int suma() {', '    // TODO: public int najdrozszy()\n\n    public int suma() {'), KOSZYK.replace('    public int suma() {', '    public int najdrozszy() {\n        int m = 0;\n        for (int c : ceny) {\n            if (c > m) {\n                m = c;\n            }\n        }\n        return m;\n    }\n\n    public int suma() {'), T('Pętla po <code>ceny</code> z maksimum startującym od 0.', 'A loop over <code>ceny</code> with a maximum starting at 0.')),
]);
MORE('aaa', 1, [
  TESTS(1, T('<code>@BeforeEach</code> tworzy koszyk i dodaje chleb za 4 zł. Napisz test: po dodaniu masła za 6 zł suma wynosi 10.', '<code>@BeforeEach</code> creates a basket and adds bread for 4 zł. Write a test: after adding butter for 6 zł the sum is 10.'), { 'Koszyk.java': KOSZYK }, 'KoszykTest.java', KJ2([['suma_poDodaniuMasla_zwraca10', '']], JFIX1),
    KJ2([['suma_poDodaniuMasla_zwraca10', 'koszyk.dodaj("masło", 6);\nassertEquals(10, koszyk.suma());']], JFIX1),
    [KMUT[0], [T('suma to ostatnia cena', 'the sum is the last price'), 's += c;', 's = c;']],
    T('Pole <code>koszyk</code> jest już przygotowane – dodaj masło i sprawdź sumę 4 + 6.', 'The <code>koszyk</code> field is already prepared – add butter and check the sum 4 + 6.')),
  TESTS(3, T('<code>@BeforeEach</code> dodaje chleb (4) i mleko (3). Napisz test <code>usun</code>: gdy w koszyku są <b>dwa</b> chleby, <code>usun("chleb")</code> usuwa tylko pierwszy.', '<code>@BeforeEach</code> adds bread (4) and milk (3). Write a test of <code>usun</code>: when the basket has <b>two</b> loaves, <code>usun("chleb")</code> removes only the first one.'), { 'Koszyk.java': KOSZYK2 }, 'KoszykTest.java', KJ2([['usun_dwaChleby_usuwaPierwszy', '']], JFIX2),
    KJ2([['usun_dwaChleby_usuwaPierwszy', 'koszyk.dodaj("chleb", 5);\nkoszyk.usun("chleb");\nassertEquals(2, koszyk.liczba());\nassertEquals(8, koszyk.suma());']], JFIX2),
    [[T('usuwa ostatni pasujący', 'removes the last matching one'), 'int i = nazwy.indexOf(nazwa);', 'int i = nazwy.lastIndexOf(nazwa);'], [T('usuwa wszystkie pasujące', 'removes all matching ones'), 'int i = nazwy.indexOf(nazwa);\n        if (i >= 0) {', 'int i = nazwy.indexOf(nazwa);\n        while (i >= 0) {\n            nazwy.remove(i);\n            ceny.remove(i);\n            i = nazwy.indexOf(nazwa);\n        }\n        if (i >= 0) {'], [T('usuwa cenę po wartości', 'removes the price by value'), 'ceny.remove(i);', 'ceny.remove(Integer.valueOf(i));']],
    T('Dodaj drugi chleb (np. za 5), usuń „chleb” i sprawdź liczbę (2) oraz sumę (3 + 5 = 8) – po sumie poznasz, który chleb zniknął.', 'Add a second loaf (e.g. for 5), remove “chleb” and check the count (2) and the sum (3 + 5 = 8) – the sum tells which loaf disappeared.')),
]);
MORE('aaa', 2, [
  TESTS(2, T('Napisz test: <code>usun</code> produktu, którego nie ma w koszyku, niczego nie zmienia (test sam tworzy koszyk).', 'Write a test: <code>usun</code> of a product that is not in the basket changes nothing (the test creates the basket itself).'), { 'Koszyk.java': KOSZYK2 }, 'KoszykTest.java', KJ2([['usun_nieistniejacy_bezZmian', '']]),
    KJ2([['usun_nieistniejacy_bezZmian', 'Koszyk koszyk = new Koszyk();\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nkoszyk.usun("kawa");\nassertEquals(2, koszyk.liczba());\nassertEquals(7, koszyk.suma());']]),
    [[T('usuwa ostatni, gdy nie znajdzie', 'removes the last one when not found'), '        if (i >= 0) {\n            nazwy.remove(i);\n            ceny.remove(i);\n        }', '        if (i < 0) {\n            i = nazwy.size() - 1;\n        }\n        nazwy.remove(i);\n        ceny.remove(i);'], [T('czyści koszyk, gdy nie znajdzie', 'clears the basket when not found'), '        if (i >= 0) {\n            nazwy.remove(i);\n            ceny.remove(i);\n        }', '        if (i >= 0) {\n            nazwy.remove(i);\n            ceny.remove(i);\n        } else {\n            wyczysc();\n        }']],
    T('Koszyk z dwoma produktami, <code>usun("kawa")</code>, potem sprawdź liczbę i sumę – mają zostać bez zmian.', 'A basket with two products, <code>usun("kawa")</code>, then check the count and the sum – they must stay unchanged.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>public double srednia()</code> – średnia cena produktu (0.0 dla pustego koszyka). Uwaga na dzielenie całkowite!', 'The tests are ready. Add <code>public double srednia()</code> to the <code>Koszyk</code> class – the average product price (0.0 for an empty basket). Watch out for integer division!'), { 'KoszykTest.java': KJ2([['srednia_pusty_zwraca0', 'assertEquals(0.0, new Koszyk().srednia(), 1e-9);'], ['srednia_4i3_zwraca3i5', 'Koszyk k = new Koszyk();\nk.dodaj("chleb", 4);\nk.dodaj("mleko", 3);\nassertEquals(3.5, k.srednia(), 1e-9);'], ['srednia_poUsunieciu', 'Koszyk k = new Koszyk();\nk.dodaj("chleb", 4);\nk.dodaj("ser", 12);\nk.usun("chleb");\nassertEquals(12.0, k.srednia(), 1e-9);']]) }, 'Koszyk.java', KOSZYK2.replace('    public int suma() {', '    // TODO: public double srednia()\n\n    public int suma() {'), KOSZYK2.replace('    public int suma() {', '    public double srednia() {\n        if (ceny.isEmpty()) {\n            return 0.0;\n        }\n        return (double) suma() / ceny.size();\n    }\n\n    public int suma() {'), T('Pusty koszyk → 0.0 (bez dzielenia przez zero); inaczej <code>(double) suma() / ceny.size()</code> – rzutowanie przed dzieleniem.', 'An empty basket → 0.0 (no division by zero); otherwise <code>(double) suma() / ceny.size()</code> – the cast before dividing.')),
]);
