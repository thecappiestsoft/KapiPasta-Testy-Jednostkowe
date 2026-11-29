// Dział 2: Wzorzec AAA (Arrange – Act – Assert), [TestInitialize]/[TestCleanup], niezależne testy
const KOSZYK = NSC('Sklep', c`public class Koszyk
{
    private readonly List<string> nazwy = new List<string>();
    private readonly List<decimal> ceny = new List<decimal>();

    public void Dodaj(string nazwa, decimal cena)
    {
        nazwy.Add(nazwa);
        ceny.Add(cena);
    }

    public int Liczba()
    {
        return ceny.Count;
    }

    public decimal Suma()
    {
        return ceny.Sum();
    }
}`);
const KOSZYK2 = NSC('Sklep', c`public class Koszyk
{
    private readonly List<string> nazwy = new List<string>();
    private readonly List<decimal> ceny = new List<decimal>();

    public void Dodaj(string nazwa, decimal cena)
    {
        nazwy.Add(nazwa);
        ceny.Add(cena);
    }

    public void Usun(string nazwa)
    {
        int i = nazwy.IndexOf(nazwa);
        if (i >= 0)
        {
            nazwy.RemoveAt(i);
            ceny.RemoveAt(i);
        }
    }

    public void Wyczysc()
    {
        nazwy.Clear();
        ceny.Clear();
    }

    public int Liczba()
    {
        return ceny.Count;
    }

    public decimal Suma()
    {
        return ceny.Sum();
    }
}`);
const AAA_TEST = MST('Sklep', 'KoszykTests', [['Suma_DwaProdukty_ZwracaLacznaCene', '// Arrange – przygotowanie\nvar koszyk = new Koszyk();\nkoszyk.Dodaj("pomarańcze", 12m);\nkoszyk.Dodaj("arbuz", 8m);\n// Act – działanie\ndecimal wynik = koszyk.Suma();\n// Assert – sprawdzenie\nAssert.AreEqual(20m, wynik);']]);
const KS = (tests, o) => ({ 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': MST('Sklep', 'KoszykTests', tests, o) });
const KS2 = (tests, o) => ({ 'Koszyk.cs': KOSZYK2, 'KoszykTests.cs': MST('Sklep', 'KoszykTests', tests, o) });
const INIT_TEST = MST('Sklep', 'KoszykTests', [
  ['Liczba_NowyKoszyk_Zwraca0', 'Assert.AreEqual(0, koszyk.Liczba());'],
  ['Liczba_PoDodaniuJednego_Zwraca1', 'koszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(1, koszyk.Liczba());'],
  ['Suma_PoDodaniuDwoch_ZwracaSume', 'koszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(7m, koszyk.Suma());'],
], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();' });
const KMUT = [[T('Dodaj niczego nie zapisuje', 'Dodaj stores nothing'), 'ceny.Add(cena);', ';'], [T('Liczba zawsze 0', 'Liczba always 0'), 'return ceny.Count;', 'return 0;'], [T('Suma zwraca liczbę produktów', 'Suma returns the number of products'), 'return ceny.Sum();', 'return ceny.Count;']];

CH({
  id: 'aaa',
  icon: { strazak: '🚨', fotograf: '🎞️', nauczyciel: '📝' },
  name: { neutral: T('Wzorzec AAA', 'The AAA pattern'), strazak: T('Akcja w trzech krokach', 'A call-out in three steps'), fotograf: T('Kadr: ustaw, pstryk, oceń', 'Frame: set up, click, judge'), nauczyciel: T('Sprawdzian w trzech krokach', 'A test in three steps') },
  topic: T('Arrange – Act – Assert, [TestInitialize]/[TestCleanup], niezależne testy', 'Arrange – Act – Assert, [TestInitialize]/[TestCleanup], independent tests'),
  outcomes: T('Strukturyzuje każdą metodę testową na trzy etapy: przygotowanie danych, wywołanie metody, weryfikacja rezultatu.', 'Structures every test method into three stages: preparing the data, calling the method, verifying the result.'),
  lessons: [
    {
      id: 'cs-aaa', title: T('Arrange – Act – Assert', 'Arrange – Act – Assert'),
      theory: T(`<p>Dobry test czyta się jak przepis w trzech krokach – to <b>wzorzec AAA</b>:</p>
${TABLE(['krok', 'co robimy', 'przykład'], [
  ['<b>Arrange</b> (przygotuj)', 'tworzymy obiekty i dane wejściowe', '<code>var koszyk = new Koszyk();</code>, <code>koszyk.Dodaj(…)</code>'],
  ['<b>Act</b> (działaj)', 'wywołujemy <b>jedną</b> testowaną metodę', '<code>decimal wynik = koszyk.Suma();</code>'],
  ['<b>Assert</b> (sprawdź)', 'porównujemy wynik z oczekiwanym', '<code>Assert.AreEqual(20m, wynik);</code>'],
])}
${PRE(AAA_TEST)}
<p>Komentarze <code>// Arrange</code>, <code>// Act</code>, <code>// Assert</code> nie są obowiązkowe, ale na egzaminie pokazują, że znasz wzorzec. Litera <code>m</code> przy liczbie (<code>20m</code>) oznacza typ <code>decimal</code> – typ do pieniędzy.</p>
${EXAM('w poleceniu często pada: „Test powinien być zgodny ze wzorcem AAA” albo „opatrz kroki komentarzami”. Trzymaj kolejność: najpierw przygotowanie, potem JEDNO wywołanie, na końcu asercje.')}`,
      `<p>A good test reads like a three-step recipe – the <b>AAA pattern</b>:</p>
${TABLE(['step', 'what we do', 'example'], [
  ['<b>Arrange</b>', 'create objects and input data', '<code>var koszyk = new Koszyk();</code>, <code>koszyk.Dodaj(…)</code>'],
  ['<b>Act</b>', 'call <b>one</b> tested method', '<code>decimal wynik = koszyk.Suma();</code>'],
  ['<b>Assert</b>', 'compare the result with the expected one', '<code>Assert.AreEqual(20m, wynik);</code>'],
])}
${PRE(AAA_TEST)}
<p>The comments <code>// Arrange</code>, <code>// Act</code>, <code>// Assert</code> are optional, but at the exam they show you know the pattern. The <code>m</code> suffix (<code>20m</code>) means the <code>decimal</code> type – the type for money.</p>
${EXAM('a task often says: “The test should follow the AAA pattern” or “mark the steps with comments”. Keep the order: preparation first, then ONE call, assertions at the end.')}`),
      ex: [
        EX({ 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': AAA_TEST }, T('Arrange przygotowuje koszyk, Act liczy sumę, Assert ją sprawdza.', 'Arrange prepares the cart, Act computes the sum, Assert checks it.'), { scene: { s: 'aaa', steps: [['Arrange', 'koszyk.Dodaj(…)', 'dane'], ['Act', 'koszyk.Suma()', 'jedno wywołanie'], ['Assert', 'AreEqual(20m, wynik)', 'werdykt']] } }),
      ],
      tasks: [
        QZ(1, T('Co oznacza litera <b>A</b> w środku skrótu AAA?', 'What does the middle <b>A</b> in AAA stand for?'), ['Act', 'Assert', 'Arrange', 'Analyze'], T('Arrange – Act – Assert: przygotuj, działaj, sprawdź.', 'Arrange – Act – Assert: prepare, act, check.')),
        QZ(1, T('W którym kroku AAA jest instrukcja <code>Assert.AreEqual(20m, wynik);</code>?', 'In which AAA step is <code>Assert.AreEqual(20m, wynik);</code>?'), ['Assert', 'Arrange', 'Act', T('W żadnym', 'None')], T('Asercja to weryfikacja wyniku – krok Assert.', 'An assertion verifies the result – the Assert step.')),
        QZ(1, T('W którym kroku tworzymy obiekt <code>new Koszyk()</code> i dodajemy do niego produkty?', 'In which step do we create <code>new Koszyk()</code> and add products?'), ['Arrange', 'Act', 'Assert', 'Annotate'], T('Przygotowanie obiektów i danych to Arrange.', 'Preparing objects and data is Arrange.')),
        FILL(1, T('Wpisz nazwy kroków wzorca w komentarzach.', 'Write the pattern step names in the comments.'), { 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': AAA_TEST.replace('// Arrange – przygotowanie', '// ___').replace('// Act – działanie', '// ___').replace('// Assert – sprawdzenie', '// ___') }, ['Arrange', 'Act', 'Assert'], T('Kolejność jest zawsze ta sama: Arrange, Act, Assert.', 'The order is always the same: Arrange, Act, Assert.')),
        FILL(1, T('Uzupełnij krok Act – wywołaj testowaną metodę i zapamiętaj wynik.', 'Complete the Act step – call the tested method and keep the result.'), { 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': AAA_TEST.replace('decimal wynik = koszyk.Suma();', 'decimal wynik = koszyk.___();') }, ['Suma'], T('Act to jedno wywołanie: <code>decimal wynik = koszyk.Suma();</code>.', 'Act is one call: <code>decimal wynik = koszyk.Suma();</code>.')),
        RES(2, KS([['Suma_PustyKoszyk_Zwraca0', 'var koszyk = new Koszyk();\ndecimal wynik = koszyk.Suma();\nAssert.AreEqual(0m, wynik);'],
          ['Liczba_TrzyProdukty_Zwraca3', 'var koszyk = new Koszyk();\nforeach (string p in new[] { "a", "b", "c" })\n{\n    koszyk.Dodaj(p, 1m);\n}\nint wynik = koszyk.Liczba();\nAssert.AreEqual(3, wynik);'],
          ['Suma_DwaPoPiec_Zwraca5', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("a", 5m);\nkoszyk.Dodaj("b", 5m);\ndecimal wynik = koszyk.Suma();\nAssert.AreEqual(5m, wynik);']]), [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('5 + 5 to 10, a ostatni test oczekuje 5 – jest czerwony.', '5 + 5 is 10, but the last test expects 5 – it is red.')),
        BUG(2, KS([['Liczba_DwaProdukty_Zwraca2', '// Arrange\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\n// Act\nint wynik = koszyk.Liczba();\n// Assert\nAssert.AreEqual(2, wynik);']]), 'koszyk.Dodaj("chleb", 4m);', 'var koszyk = new Koszyk(); koszyk.Dodaj("chleb", 4m);', T('W kroku Arrange zabrakło utworzenia obiektu <code>var koszyk = new Koszyk();</code> – nazwa <code>koszyk</code> nie istnieje (CS0103).', 'The Arrange step does not create <code>var koszyk = new Koszyk();</code> – the name <code>koszyk</code> does not exist (CS0103).')),
        QZ(2, T('Który test łamie zasadę AAA?', 'Which test breaks the AAA rule?'), [
          T('Wywołuje Dodaj(), sprawdza Liczba(), potem znowu Dodaj() i sprawdza Suma()', 'Calls Dodaj(), checks Liczba(), then Dodaj() again and checks Suma()'),
          T('Tworzy koszyk, dodaje 2 produkty, liczy sumę, sprawdza wynik', 'Creates a cart, adds 2 products, computes the sum, checks it'),
          T('Tworzy pusty koszyk, liczy sumę, sprawdza, że to 0', 'Creates an empty cart, computes the sum, checks it is 0'),
          T('Ma komentarze // Arrange, // Act, // Assert i jedną asercję', 'Has // Arrange, // Act, // Assert comments and one assertion')],
          T('Przeplatanie działań i asercji (Act–Assert–Act–Assert) to tak naprawdę dwa testy w jednym. Lepiej je rozdzielić.', 'Interleaving actions and assertions (Act–Assert–Act–Assert) is really two tests in one. Better split them.')),
        TESTS(2, T('Napisz test metody <code>Liczba()</code> w stylu AAA: koszyk z 3 produktami ma zwrócić 3. Oznacz kroki komentarzami.', 'Write an AAA test of <code>Liczba()</code>: a cart with 3 products returns 3. Mark the steps with comments.'),
          { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', MST('Sklep', 'KoszykTests', [['Liczba_TrzyProdukty_Zwraca3', '// Arrange\n\n// Act\n\n// Assert\n']]),
          MST('Sklep', 'KoszykTests', [['Liczba_TrzyProdukty_Zwraca3', '// Arrange\nvar koszyk = new Koszyk();\nkoszyk.Dodaj("a", 1m);\nkoszyk.Dodaj("b", 2m);\nkoszyk.Dodaj("c", 3m);\n// Act\nint wynik = koszyk.Liczba();\n// Assert\nAssert.AreEqual(3, wynik);']]),
          [[T('Liczba zawsze zwraca 0', 'Liczba always returns 0'), 'return ceny.Count;', 'return 0;'], [T('Dodaj niczego nie zapisuje', 'Dodaj stores nothing'), 'ceny.Add(cena);', ';']],
          T('Arrange: <code>var koszyk = new Koszyk();</code> i trzy razy <code>Dodaj</code>. Act: <code>int wynik = koszyk.Liczba();</code>. Assert: <code>Assert.AreEqual(3, wynik);</code>.', 'Arrange: <code>var koszyk = new Koszyk();</code> and three <code>Dodaj</code> calls. Act: <code>int wynik = koszyk.Liczba();</code>. Assert: <code>Assert.AreEqual(3, wynik);</code>.'),
          { need: [['//\\s*Arrange', 'Oznacz krok // Arrange.', 'Mark the // Arrange step.'], ['//\\s*Act', 'Oznacz krok // Act.', 'Mark the // Act step.'], ['//\\s*Assert', 'Oznacz krok // Assert.', 'Mark the // Assert step.']] }),
        FILL(2, T('Koszyk zawiera produkty za 4,00 zł i 3,50 zł. Wpisz oczekiwaną sumę jako liczbę <code>decimal</code>.', 'The cart has products for 4.00 and 3.50. Enter the expected sum as a <code>decimal</code> number.'), KS([['Suma_DwaProdukty', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3.5m);\ndecimal wynik = koszyk.Suma();\nAssert.AreEqual(___, wynik);']]), [['7.5m', '7.50m']], T('4 + 3,5 = 7,5 – w kodzie C# z kropką i literą <code>m</code>: <code>7.5m</code>.', '4 + 3.5 = 7.5 – in C# code with a dot and the <code>m</code> suffix: <code>7.5m</code>.')),
        IMPL(3, T('Testy klasy <code>Koszyk</code> są gotowe. Uzupełnij metody <code>Liczba()</code> i <code>Suma()</code>.', 'The <code>Koszyk</code> tests are ready. Complete <code>Liczba()</code> and <code>Suma()</code>.'),
          { 'KoszykTests.cs': INIT_TEST }, 'Koszyk.cs',
          KOSZYK.replace('return ceny.Count;', 'return 0;').replace('return ceny.Sum();', 'return 0m;'), KOSZYK,
          T('<code>Liczba()</code> zwraca <code>ceny.Count</code>, a <code>Suma()</code> – <code>ceny.Sum()</code> (albo pętla sumująca).', '<code>Liczba()</code> returns <code>ceny.Count</code> and <code>Suma()</code> – <code>ceny.Sum()</code> (or a summing loop).')),
        TESTS(3, T('Napisz test AAA metody <code>Suma()</code> dla dwóch produktów o <b>różnych</b> cenach. Oznacz kroki komentarzami.', 'Write an AAA test of <code>Suma()</code> for two products with <b>different</b> prices. Mark the steps with comments.'),
          { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', MST('Sklep', 'KoszykTests', [['Suma_DwaProdukty_ZwracaSume', '']]),
          MST('Sklep', 'KoszykTests', [['Suma_DwaProdukty_ZwracaSume', '// Arrange\nvar koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 12m);\nkoszyk.Dodaj("jabłka", 5m);\n// Act\ndecimal wynik = koszyk.Suma();\n// Assert\nAssert.AreEqual(17m, wynik);']]),
          [[T('Suma zwraca najwyższą cenę', 'Suma returns the highest price'), 'return ceny.Sum();', 'return ceny.Max();'], [T('Suma zwraca liczbę produktów', 'Suma returns the number of products'), 'return ceny.Sum();', 'return ceny.Count;'], [T('Suma zwraca pierwszą cenę', 'Suma returns the first price'), 'return ceny.Sum();', 'return ceny[0];']],
          T('Dwie różne ceny (np. 12 i 5) wykrywają <code>Max()</code> i <code>ceny[0]</code>. Oczekiwana suma: <code>Assert.AreEqual(17m, wynik);</code>.', 'Two different prices (e.g. 12 and 5) catch <code>Max()</code> and <code>ceny[0]</code>. Expected sum: <code>Assert.AreEqual(17m, wynik);</code>.'),
          { need: [['//\\s*Arrange', 'Oznacz krok // Arrange.', 'Mark the // Arrange step.'], ['//\\s*Act', 'Oznacz krok // Act.', 'Mark the // Act step.'], ['//\\s*Assert', 'Oznacz krok // Assert.', 'Mark the // Assert step.']] }),
        QZ(3, T('Ile wywołań <b>testowanej</b> metody powinno być w kroku Act?', 'How many calls of the <b>tested</b> method should the Act step have?'), [T('jedno', 'one'), T('co najmniej dwa', 'at least two'), T('tyle, ile asercji', 'as many as assertions'), T('zero – wywołania są w Assert', 'zero – the calls are in Assert')], T('Act = jedno wywołanie, którego zachowanie sprawdzamy. Przygotowanie (np. <code>Dodaj</code>) należy do Arrange.', 'Act = one call whose behaviour we check. Preparation (e.g. <code>Dodaj</code>) belongs to Arrange.')),
      ],
    },
    {
      id: 'cs-init', title: T('[TestInitialize] i [TestCleanup]', '[TestInitialize] and [TestCleanup]'),
      theory: T(`<p>Gdy wiele testów zaczyna od tego samego przygotowania, przenieś je do metody z atrybutem <code>[TestInitialize]</code>:</p>
${PRE(INIT_TEST)}
${TABLE(['atrybut', 'kiedy działa'], [
  ['<code>[TestInitialize]</code>', '<b>przed każdym</b> testem'],
  ['<code>[TestCleanup]</code>', '<b>po każdym</b> teście (także gdy test nie przeszedł)'],
  ['<code>[ClassInitialize]</code>', 'raz, przed pierwszym testem klasy (<code>public static void Start(TestContext context)</code>)'],
  ['<code>[ClassCleanup]</code>', 'raz, po ostatnim teście klasy'],
])}
<p>MSTest dla <b>każdego testu tworzy nowy obiekt</b> klasy testów. Pole <code>koszyk</code> jest więc świeże w każdym teście – dodanie chleba w jednym teście nie zmienia koszyka w innym. Uwaga na pola <code>static</code>: są wspólne dla wszystkich testów.</p>
${TIP('w <code>Init()</code> przypisz pole: <code>koszyk = new Koszyk();</code>. Nie pisz <code>Koszyk koszyk = new Koszyk();</code> – to nowa zmienna lokalna, a pole zostanie <code>null</code>.')}`,
      `<p>When many tests start with the same preparation, move it to a method with the <code>[TestInitialize]</code> attribute:</p>
${PRE(INIT_TEST)}
${TABLE(['attribute', 'when it runs'], [
  ['<code>[TestInitialize]</code>', '<b>before each</b> test'],
  ['<code>[TestCleanup]</code>', '<b>after each</b> test (also when the test failed)'],
  ['<code>[ClassInitialize]</code>', 'once, before the first test of the class (<code>public static void Start(TestContext context)</code>)'],
  ['<code>[ClassCleanup]</code>', 'once, after the last test of the class'],
])}
<p>MSTest <b>creates a new object</b> of the test class <b>for every test</b>. So the <code>koszyk</code> field is fresh in each test – adding bread in one test does not change the cart in another. Watch out for <code>static</code> fields: they are shared by all tests.</p>
${TIP('in <code>Init()</code> assign the field: <code>koszyk = new Koszyk();</code>. Do not write <code>Koszyk koszyk = new Koszyk();</code> – that is a new local variable and the field stays <code>null</code>.')}`),
      ex: [
        EX({ 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': INIT_TEST }, T('<code>Init()</code> działa przed każdym z trzech testów – każdy dostaje pusty koszyk.', '<code>Init()</code> runs before each of the three tests – each gets an empty cart.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy MSTest wywołuje metodę z atrybutem <code>[TestInitialize]</code>?', 'When does MSTest call a method with <code>[TestInitialize]</code>?'), [T('przed każdym testem', 'before each test'), T('raz, przed wszystkimi testami', 'once, before all tests'), T('po każdym teście', 'after each test'), T('tylko gdy test nie przeszedł', 'only when a test failed')], T('<code>[TestInitialize]</code> = przed każdym testem. Raz na klasę działa <code>[ClassInitialize]</code>.', '<code>[TestInitialize]</code> = before each test. Once per class is <code>[ClassInitialize]</code>.')),
        QZ(1, T('Kiedy działa metoda z <code>[TestCleanup]</code>?', 'When does a <code>[TestCleanup]</code> method run?'), [T('po każdym teście, także nieudanym', 'after each test, also a failed one'), T('tylko po udanych testach', 'only after passing tests'), T('przed każdym testem', 'before each test'), T('nigdy – trzeba ją wywołać ręcznie', 'never – you must call it yourself')], T('Sprzątanie działa zawsze po teście, niezależnie od wyniku.', 'Cleanup always runs after a test, whatever the result.')),
        QZ(1, T('Klasa ma 4 testy i metodę z <code>[TestInitialize]</code>. Ile razy zostanie ona wywołana przy „Uruchom wszystkie”?', 'The class has 4 tests and a <code>[TestInitialize]</code> method. How many times is it called on “Run All”?'), ['4', '1', '0', '5'], T('Raz przed każdym z 4 testów.', 'Once before each of the 4 tests.')),
        FILL(1, T('Uzupełnij atrybut metody przygotowującej koszyk przed każdym testem.', 'Complete the attribute of the method that prepares the cart before each test.'), { 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': INIT_TEST.replace('[TestInitialize]', '[___]') }, ['TestInitialize'], T('<code>[TestInitialize]</code> nad <code>public void Init()</code>.', '<code>[TestInitialize]</code> above <code>public void Init()</code>.')),
        FILL(1, T('Uzupełnij tworzenie nowego koszyka w <code>Init()</code>.', 'Complete creating a new cart in <code>Init()</code>.'), { 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': INIT_TEST.replace('koszyk = new Koszyk();', 'koszyk = new ___();') }, ['Koszyk'], T('<code>koszyk = new Koszyk();</code> – przypisanie do pola klasy testów.', '<code>koszyk = new Koszyk();</code> – assignment to the test class field.')),
        RES(2, { 'Koszyk.cs': KOSZYK, 'KoszykTests.cs': INIT_TEST }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Każdy test dostaje nowy, pusty koszyk z <code>Init()</code>, więc chleb z drugiego testu nie wpływa na pierwszy i trzeci.', 'Each test gets a new, empty cart from <code>Init()</code>, so the bread from the second test does not affect the first and third.')),
        RES(2, KS([['Liczba_PoDodaniuChleba_Zwraca1', 'koszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(1, koszyk.Liczba());'], ['Liczba_PoDodaniuMleka_Zwraca1', 'koszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(1, koszyk.Liczba());']], { fields: 'private static Koszyk koszyk = new Koszyk();' }), [[1, 1], [2, 0], [0, 2], [1, 0]], T('Pole <code>static</code> jest wspólne: drugi uruchomiony test widzi już 2 produkty. Jeden test będzie czerwony – który, zależy od kolejności.', 'A <code>static</code> field is shared: the second test to run already sees 2 products. One test will be red – which one depends on the order.')),
        BUG(2, KS([['Liczba_NowyKoszyk_Zwraca0', 'Assert.AreEqual(0, koszyk.Liczba());'], ['Liczba_PoDodaniu_Zwraca1', 'koszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(1, koszyk.Liczba());']], { fields: 'private Koszyk koszyk;', extra: 'public void Init()\n{\n    koszyk = new Koszyk();\n}' }), 'public void Init()', '[TestInitialize] public void Init()', T('Bez atrybutu <code>[TestInitialize]</code> metoda <code>Init()</code> nigdy się nie wykona – pole jest <code>null</code> i testy kończą się <code>NullReferenceException</code>.', 'Without <code>[TestInitialize]</code>, <code>Init()</code> never runs – the field is <code>null</code> and the tests end with <code>NullReferenceException</code>.'), { cause: true }),
        BUG(2, KS([['Liczba_NowyKoszyk_Zwraca0', 'Assert.AreEqual(0, koszyk.Liczba());'], ['Suma_PoDodaniu_ZwracaCene', 'koszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(4m, koszyk.Suma());']], { fields: 'private Koszyk koszyk;', init: 'Koszyk koszyk = new Koszyk();' }), 'Koszyk koszyk = new Koszyk();', 'koszyk = new Koszyk();', T('<code>Koszyk koszyk = …</code> tworzy <b>zmienną lokalną</b> w <code>Init()</code>. Pole klasy zostaje <code>null</code> → <code>NullReferenceException</code> w testach.', '<code>Koszyk koszyk = …</code> creates a <b>local variable</b> in <code>Init()</code>. The class field stays <code>null</code> → <code>NullReferenceException</code> in the tests.'), { cause: true }),
        TESTS(2, T('Pole <code>koszyk</code> tworzy <code>[TestInitialize]</code>. Dopisz <b>dwa</b> testy, które z niego korzystają: <code>Liczba()</code> i <code>Suma()</code> po dodaniu produktów.', 'The <code>koszyk</code> field is created by <code>[TestInitialize]</code>. Add <b>two</b> tests that use it: <code>Liczba()</code> and <code>Suma()</code> after adding products.'),
          { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', MST('Sklep', 'KoszykTests', [], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();' }),
          MST('Sklep', 'KoszykTests', [['Liczba_DwaProdukty_Zwraca2', 'koszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(2, koszyk.Liczba());'], ['Suma_DwaProdukty_Zwraca7', 'koszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(7m, koszyk.Suma());']], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();' }),
          KMUT, T('Dwie metody z <code>[TestMethod]</code>; w każdej <code>koszyk.Dodaj(…)</code> i asercja – bez tworzenia koszyka (robi to <code>Init()</code>).', 'Two methods with <code>[TestMethod]</code>; each does <code>koszyk.Dodaj(…)</code> and an assertion – without creating the cart (<code>Init()</code> does it).'), { min: 2 }),
        QZ(3, T('Klasa testów ma 3 metody <code>[TestMethod]</code>. Ile obiektów tej klasy utworzy MSTest przy „Uruchom wszystkie”?', 'The test class has 3 <code>[TestMethod]</code> methods. How many objects of this class does MSTest create on “Run All”?'), ['3', '1', '0', '6'], T('Nowy obiekt dla każdego testu – dzięki temu pola nie przenoszą stanu między testami.', 'A new object for each test – so the fields do not carry state between tests.')),
        RES(3, KS([['A_PierwszyTest', 'Assert.AreEqual(1, licznik);'], ['B_DrugiTest', 'Assert.AreEqual(1, licznik);'], ['C_TrzeciTest', 'Assert.AreEqual(1, licznik);']], { fields: 'private int licznik = 0;', init: 'licznik++;' }), [[3, 0], [1, 2], [2, 1], [0, 3]], T('<code>licznik</code> to zwykłe pole – każdy test ma nowy obiekt, więc po <code>Init()</code> zawsze jest 1.', '<code>licznik</code> is an ordinary field – each test has a new object, so after <code>Init()</code> it is always 1.')),
        FILL(3, T('Uzupełnij typ parametru metody <code>[ClassInitialize]</code> (działa raz na klasę).', 'Complete the parameter type of the <code>[ClassInitialize]</code> method (runs once per class).'), KS([['Liczba_NowyKoszyk_Zwraca0', 'Assert.AreEqual(0, new Koszyk().Liczba());']], { extra: '[ClassInitialize]\npublic static void Start(___ context)\n{\n}' }), ['TestContext'], T('<code>public static void Start(TestContext context)</code> – metoda musi być <code>static</code> i przyjmować <code>TestContext</code>.', '<code>public static void Start(TestContext context)</code> – the method must be <code>static</code> and take a <code>TestContext</code>.')),
        IMPL(3, T('Testy korzystają z <code>[TestInitialize]</code>. Dopisz w klasie <code>Koszyk</code> metody <code>Usun(string nazwa)</code> i <code>Wyczysc()</code>.', 'The tests use <code>[TestInitialize]</code>. Add <code>Usun(string nazwa)</code> and <code>Wyczysc()</code> to <code>Koszyk</code>.'),
          { 'KoszykTests.cs': MST('Sklep', 'KoszykTests', [['Usun_JedenZDwoch_ZostajeJeden', 'koszyk.Usun("chleb");\nAssert.AreEqual(1, koszyk.Liczba());\nAssert.AreEqual(3m, koszyk.Suma());'], ['Usun_BrakProduktu_NicNieZmienia', 'koszyk.Usun("ser");\nAssert.AreEqual(2, koszyk.Liczba());'], ['Wyczysc_PoDodaniu_Zwraca0', 'koszyk.Wyczysc();\nAssert.AreEqual(0, koszyk.Liczba());\nAssert.AreEqual(0m, koszyk.Suma());']], { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);' }) }, 'Koszyk.cs',
          KOSZYK2.replace(KOSZYK2.slice(KOSZYK2.indexOf('        public void Usun'), KOSZYK2.indexOf('        public int Liczba')), '        public void Usun(string nazwa)\n        {\n        }\n\n        public void Wyczysc()\n        {\n        }\n\n'), KOSZYK2,
          T('<code>Usun</code>: znajdź indeks (<code>nazwy.IndexOf(nazwa)</code>) i usuń z obu list przez <code>RemoveAt</code>. <code>Wyczysc</code>: <code>Clear()</code> na obu listach.', '<code>Usun</code>: find the index (<code>nazwy.IndexOf(nazwa)</code>) and remove from both lists with <code>RemoveAt</code>. <code>Wyczysc</code>: <code>Clear()</code> on both lists.')),
      ],
    },
    {
      id: 'cs-niezalezne', title: T('Jeden test – jedno zachowanie', 'One test – one behaviour'),
      theory: T(`<p>Każdy test sprawdza <b>jedno zachowanie</b> i ma nazwę, która je opisuje. Dzięki temu czerwony test od razu mówi, co się zepsuło.</p>
${TABLE(['zasada', 'dlaczego'], [
  ['pierwsza nieudana asercja <b>kończy test</b>', 'kolejne asercje w tym teście nie są już sprawdzane'],
  ['testy są <b>niezależne</b>', 'można je uruchomić w dowolnej kolejności, pojedynczo albo wszystkie'],
  ['test <b>musi</b> mieć asercję', 'test bez asercji jest zawsze zielony – niczego nie pilnuje'],
  ['nie łap wyjątków asercji', '<code>try { … } catch (Exception) { }</code> połknie porażkę i test będzie zielony'],
])}
${PRE(MST('Sklep', 'KoszykTests', [['Liczba_DwaProdukty_Zwraca2', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(2, koszyk.Liczba());'], ['Suma_DwaProdukty_Zwraca7', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(7m, koszyk.Suma());']]))}
${EXAM('lepiej mieć 3 małe testy z czytelnymi nazwami niż 1 duży „TestWszystkiego”. W raporcie widać wtedy dokładnie, który przypadek nie działa.')}`,
      `<p>Each test checks <b>one behaviour</b> and has a name that describes it. A red test then tells you at once what broke.</p>
${TABLE(['rule', 'why'], [
  ['the first failed assertion <b>ends the test</b>', 'further assertions in that test are not checked'],
  ['tests are <b>independent</b>', 'they can run in any order, one at a time or all together'],
  ['a test <b>must</b> have an assertion', 'a test without assertions is always green – it guards nothing'],
  ['do not catch assertion exceptions', '<code>try { … } catch (Exception) { }</code> swallows the failure and the test is green'],
])}
${PRE(MST('Sklep', 'KoszykTests', [['Liczba_DwaProdukty_Zwraca2', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(2, koszyk.Liczba());'], ['Suma_DwaProdukty_Zwraca7', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(7m, koszyk.Suma());']]))}
${EXAM('3 small tests with clear names beat 1 big “TestEverything”. The report then shows exactly which case does not work.')}`),
      ex: [
        EX(KS([['Liczba_DwaProdukty_Zwraca2', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nAssert.AreEqual(2, koszyk.Liczba());'], ['Wszystko_Naraz', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(5m, koszyk.Suma());\nAssert.AreEqual(1, koszyk.Liczba());']]), T('W teście <code>Wszystko_Naraz</code> pierwsza asercja nie przechodzi, więc druga (o liczbie) w ogóle się nie wykona.', 'In <code>Wszystko_Naraz</code> the first assertion fails, so the second one (about the count) never runs.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co się dzieje po pierwszej <b>nieudanej</b> asercji w teście?', 'What happens after the first <b>failed</b> assertion in a test?'), [T('test się kończy – dalsze asercje nie są sprawdzane', 'the test ends – further assertions are not checked'), T('test działa dalej i zbiera wszystkie błędy', 'the test continues and collects all errors'), T('MSTest uruchamia test jeszcze raz', 'MSTest runs the test again'), T('pozostałe testy klasy są pomijane', 'the other tests of the class are skipped')], T('Nieudana asercja rzuca wyjątek <code>AssertFailedException</code>, który przerywa metodę testową.', 'A failed assertion throws <code>AssertFailedException</code>, which stops the test method.')),
        QZ(1, T('Dlaczego testy powinny być niezależne od siebie?', 'Why should tests be independent of each other?'), [T('bo mogą być uruchamiane w dowolnej kolejności i pojedynczo', 'because they may run in any order and one at a time'), T('bo inaczej Visual Studio ich nie znajdzie', 'because otherwise Visual Studio will not find them'), T('bo tak działają szybciej', 'because they run faster that way'), T('bo każdy test musi mieć inną klasę', 'because each test needs its own class')], T('Test, który działa tylko po innym teście, jest kruchy – wynik zależy od kolejności.', 'A test that works only after another test is fragile – the result depends on the order.')),
        QZ(1, T('Która nazwa testu najlepiej opisuje jedno zachowanie?', 'Which test name best describes one behaviour?'), ['Suma_DwaProdukty_ZwracaLacznaCene', 'TestWszystkiego', 'Test1', 'KoszykDziala'], T('Nazwa mówi: co testujemy (Suma), w jakiej sytuacji (dwa produkty) i czego oczekujemy.', 'The name says: what we test (Suma), in what situation (two products) and what we expect.')),
        FILL(1, T('Drugi test nie uruchamia się. Uzupełnij brakujący atrybut.', 'The second test does not run. Complete the missing attribute.'), KS([['Liczba_JedenProdukt_Zwraca1', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(1, koszyk.Liczba());'], ['Suma_JedenProdukt_ZwracaCene', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(4m, koszyk.Suma());', '[___]']]), ['TestMethod'], T('Każda metoda testowa potrzebuje własnego <code>[TestMethod]</code>.', 'Every test method needs its own <code>[TestMethod]</code>.')),
        QZ(1, T('Pole oznaczone <code>static</code> w klasie testów jest…', 'A field marked <code>static</code> in a test class is…'), [T('wspólne dla wszystkich testów', 'shared by all tests'), T('tworzone od nowa dla każdego testu', 'created anew for each test'), T('niedostępne w testach', 'not accessible in tests'), T('kasowane przez [TestCleanup]', 'reset by [TestCleanup]')], T('Pole statyczne należy do klasy, a nie do obiektu – zmiany z jednego testu widać w następnym.', 'A static field belongs to the class, not to the object – changes from one test are visible in the next.')),
        RES(2, KS([['Suma_JedenProdukt_ZwracaCene', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nAssert.AreEqual(9m, koszyk.Suma());'], ['Wszystko_Naraz', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nAssert.AreEqual(1, koszyk.Liczba());\nAssert.AreEqual(10m, koszyk.Suma());\nAssert.AreEqual(9m, koszyk.Suma());']]), [[1, 1], [2, 0], [0, 2], [1, 2]], T('Test z trzema asercjami to wciąż <b>jeden</b> test – czerwony, bo druga asercja (10 ≠ 9) się nie zgadza.', 'A test with three assertions is still <b>one</b> test – red, because the second assertion (10 ≠ 9) fails.')),
        WHICH(2, KS([['Liczba_PustyKoszyk_Zwraca0', 'Assert.AreEqual(0, new Koszyk().Liczba());'], ['Suma_PustyKoszyk_Zwraca0', 'Assert.AreEqual(0m, new Koszyk().Suma());'], ['Suma_TrzyRazyDwa_Zwraca6', 'var koszyk = new Koszyk();\nfor (int i = 0; i < 3; i++)\n{\n    koszyk.Dodaj("bułka", 2m);\n}\nAssert.AreEqual(6m, koszyk.Suma());'], ['Liczba_TrzyBulki_Zwraca1', 'var koszyk = new Koszyk();\nfor (int i = 0; i < 3; i++)\n{\n    koszyk.Dodaj("bułka", 2m);\n}\nAssert.AreEqual(1, koszyk.Liczba());']]), ['Liczba_TrzyBulki_Zwraca1', '—', 'Suma_TrzyRazyDwa_Zwraca6', 'Liczba_PustyKoszyk_Zwraca0, Liczba_TrzyBulki_Zwraca1'], T('Trzy bułki to 3 pozycje w koszyku – <code>Liczba()</code> zwraca 3, a test oczekuje 1.', 'Three rolls are 3 items in the cart – <code>Liczba()</code> returns 3, but the test expects 1.')),
        RES(2, KS([['Suma_BezAsercji', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\ndecimal wynik = koszyk.Suma();'], ['Liczba_ZAsercja', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nAssert.AreEqual(1, koszyk.Liczba());']]), [[2, 0], [1, 1], [0, 2], [1, 0]], T('Test bez asercji kończy się bez wyjątku – jest zielony, choć niczego nie sprawdza.', 'A test without an assertion ends without an exception – it is green although it checks nothing.')),
        BUG(2, KS([['Suma_DwaProdukty_Zwraca7', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\ndecimal wynik = koszyk.Suma();\nAssert.AreEqual(wynik, wynik);']]), 'Assert.AreEqual(wynik, wynik);', 'Assert.AreEqual(7m, wynik);', T('Porównanie <code>wynik</code> z samym sobą zawsze przechodzi. Oczekiwana wartość musi być wpisana na sztywno: <code>7m</code>.', 'Comparing <code>wynik</code> with itself always passes. The expected value must be hard-coded: <code>7m</code>.'), { noerr: true, stillGreen: true, q: T('Test jest zielony, ale niczego nie sprawdza. Kliknij linię z błędem.', 'The test is green but checks nothing. Click the line with the bug.') }),
        TESTS(2, T('Napisz <b>dwa osobne</b> testy: jeden dla <code>Liczba()</code>, drugi dla <code>Suma()</code> – zamiast jednego testu z dwiema asercjami.', 'Write <b>two separate</b> tests: one for <code>Liczba()</code>, one for <code>Suma()</code> – instead of one test with two assertions.'),
          { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', MST('Sklep', 'KoszykTests', [['Koszyk_Test', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\n']]),
          MST('Sklep', 'KoszykTests', [['Liczba_JedenProdukt_Zwraca1', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nAssert.AreEqual(1, koszyk.Liczba());'], ['Suma_JedenProdukt_ZwracaCene', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nAssert.AreEqual(9m, koszyk.Suma());']]),
          KMUT, T('Dwie metody z <code>[TestMethod]</code>, każda z własnym koszykiem i jedną asercją.', 'Two methods with <code>[TestMethod]</code>, each with its own cart and one assertion.'), { min: 2 }),
        QZ(3, T('Test woła <code>Dodaj</code>, sprawdza <code>Liczba()</code>, potem woła <code>Wyczysc</code> i sprawdza <code>Liczba()</code> jeszcze raz. Jak to poprawić?', 'A test calls <code>Dodaj</code>, checks <code>Liczba()</code>, then calls <code>Wyczysc</code> and checks <code>Liczba()</code> again. How to improve it?'), [T('rozdzielić na dwa testy, każdy z jednym Act', 'split into two tests, each with one Act'), T('dodać więcej asercji na końcu', 'add more assertions at the end'), T('przenieść wszystko do [TestInitialize]', 'move everything to [TestInitialize]'), T('nic – tak jest najlepiej', 'nothing – that is best')], T('Dwa zachowania (dodawanie i czyszczenie) = dwa testy. Gdy jeden będzie czerwony, od razu wiadomo które.', 'Two behaviours (adding and clearing) = two tests. When one is red, you know at once which.')),
        TESTS(3, T('Napisz <b>trzy</b> testy klasy <code>Koszyk</code>: pusty koszyk ma sumę 0, <code>Liczba()</code> po dodaniu produktów, <code>Suma()</code> po dodaniu produktów o różnych cenach.', 'Write <b>three</b> tests of <code>Koszyk</code>: an empty cart sums to 0, <code>Liczba()</code> after adding products, <code>Suma()</code> after adding products with different prices.'),
          { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', MST('Sklep', 'KoszykTests', []),
          MST('Sklep', 'KoszykTests', [['Suma_PustyKoszyk_Zwraca0', 'var koszyk = new Koszyk();\nAssert.AreEqual(0m, koszyk.Suma());'], ['Liczba_DwaProdukty_Zwraca2', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nkoszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(2, koszyk.Liczba());'], ['Suma_DwaProdukty_Zwraca13', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nkoszyk.Dodaj("chleb", 4m);\nAssert.AreEqual(13m, koszyk.Suma());']]),
          KMUT.concat([[T('Suma zwraca najwyższą cenę', 'Suma returns the highest price'), 'return ceny.Sum();', 'return ceny.Max();']]), T('Trzy metody, każda z jedną asercją. Różne ceny (np. 9 i 4) wykrywają <code>Max()</code>.', 'Three methods, each with one assertion. Different prices (e.g. 9 and 4) catch <code>Max()</code>.'), { min: 3 }),
        RES(3, KS([['Suma_ZlapanyWyjatek', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\ntry\n{\n    Assert.AreEqual(100m, koszyk.Suma());\n}\ncatch (Exception)\n{\n}'], ['Liczba_JedenProdukt', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\nAssert.AreEqual(1, koszyk.Liczba());']]), [[2, 0], [1, 1], [0, 2], [1, 0]], T('Nieudana asercja rzuca wyjątek, a <code>catch (Exception)</code> go połyka – test kończy się „normalnie” i jest zielony, choć 9 ≠ 100.', 'A failed assertion throws an exception and <code>catch (Exception)</code> swallows it – the test ends “normally” and is green, although 9 ≠ 100.')),
      ],
    },
  ],
});

// zadania praktyczne
const KSM = (tests, o) => MST('Sklep', 'KoszykTests', tests, o);
const CFIX1 = { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);' };
const CFIX2 = { fields: 'private Koszyk koszyk;', init: 'koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);' };
MORE('aaa', 0, [
  TESTS(1, T('Napisz test w stylu AAA: koszyk z jednym produktem za 9 zł ma sumę 9.', 'Write an AAA-style test: a basket with one product for 9 zł has the sum 9.'), { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', KSM([['Suma_JedenProdukt_Zwraca9', '// Arrange\n\n// Act\n\n// Assert']]),
    KSM([['Suma_JedenProdukt_Zwraca9', '// Arrange\nvar koszyk = new Koszyk();\nkoszyk.Dodaj("ser", 9m);\n// Act\ndecimal wynik = koszyk.Suma();\n// Assert\nAssert.AreEqual(9m, wynik);']]),
    [KMUT[0], [T('Suma zwraca 0', 'Suma returns 0'), 'return ceny.Sum();', 'return 0;'], [T('Suma o 1 za duża', 'the sum 1 too big'), 'return ceny.Sum();', 'return ceny.Sum() + 1;']],
    T('Arrange: koszyk i <code>Dodaj("ser", 9m)</code>; Act: <code>decimal wynik = koszyk.Suma();</code>; Assert: porównaj z <code>9m</code>.', 'Arrange: a basket and <code>Dodaj("ser", 9m)</code>; Act: <code>decimal wynik = koszyk.Suma();</code>; Assert: compare with <code>9m</code>.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>public decimal Najdrozszy()</code> – najwyższa cena w koszyku (0 dla pustego).', 'The tests are ready. Add <code>public decimal Najdrozszy()</code> to the <code>Koszyk</code> class – the highest price in the basket (0 for an empty one).'), { 'KoszykTests.cs': KSM([['Najdrozszy_Pusty_Zwraca0', '// Arrange\nvar koszyk = new Koszyk();\n// Act\ndecimal wynik = koszyk.Najdrozszy();\n// Assert\nAssert.AreEqual(0m, wynik);'], ['Najdrozszy_TrzyProdukty_Zwraca12', '// Arrange\nvar koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("ser", 12m);\nkoszyk.Dodaj("mleko", 3m);\n// Act\ndecimal wynik = koszyk.Najdrozszy();\n// Assert\nAssert.AreEqual(12m, wynik);']]) }, 'Koszyk.cs', CSADD(KOSZYK, '// TODO: public decimal Najdrozszy()'), CSADD(KOSZYK, 'public decimal Najdrozszy()\n{\n    return ceny.Count == 0 ? 0 : ceny.Max();\n}'), T('Pusty koszyk sprawdź osobno (<code>Max()</code> na pustej liście rzuca wyjątek), inaczej <code>ceny.Max()</code>.', 'Check an empty basket separately (<code>Max()</code> on an empty list throws), otherwise <code>ceny.Max()</code>.')),
]);
MORE('aaa', 1, [
  TESTS(1, T('<code>[TestInitialize]</code> tworzy koszyk i dodaje chleb za 4 zł. Napisz test: po dodaniu masła za 6 zł suma wynosi 10.', '<code>[TestInitialize]</code> creates a basket and adds bread for 4 zł. Write a test: after adding butter for 6 zł the sum is 10.'), { 'Koszyk.cs': KOSZYK }, 'KoszykTests.cs', KSM([['Suma_PoDodaniuMasla_Zwraca10', '']], CFIX1),
    KSM([['Suma_PoDodaniuMasla_Zwraca10', 'koszyk.Dodaj("masło", 6m);\nAssert.AreEqual(10m, koszyk.Suma());']], CFIX1),
    [KMUT[0], [T('suma to ostatnia cena', 'the sum is the last price'), 'return ceny.Sum();', 'return ceny.Last();']],
    T('Pole <code>koszyk</code> jest już przygotowane – dodaj masło i sprawdź sumę 4 + 6.', 'The <code>koszyk</code> field is already prepared – add butter and check the sum 4 + 6.')),
  TESTS(3, T('<code>[TestInitialize]</code> dodaje chleb (4) i mleko (3). Napisz test <code>Usun</code>: gdy w koszyku są <b>dwa</b> chleby, <code>Usun("chleb")</code> usuwa tylko pierwszy.', '<code>[TestInitialize]</code> adds bread (4) and milk (3). Write a test of <code>Usun</code>: when the basket has <b>two</b> loaves, <code>Usun("chleb")</code> removes only the first one.'), { 'Koszyk.cs': KOSZYK2 }, 'KoszykTests.cs', KSM([['Usun_DwaChleby_UsuwaPierwszy', '']], CFIX2),
    KSM([['Usun_DwaChleby_UsuwaPierwszy', 'koszyk.Dodaj("chleb", 5m);\nkoszyk.Usun("chleb");\nAssert.AreEqual(2, koszyk.Liczba());\nAssert.AreEqual(8m, koszyk.Suma());']], CFIX2),
    [[T('usuwa ostatni pasujący', 'removes the last matching one'), 'int i = nazwy.IndexOf(nazwa);', 'int i = nazwy.LastIndexOf(nazwa);'], [T('usuwa wszystkie pasujące', 'removes all matching ones'), '                nazwy.RemoveAt(i);\n                ceny.RemoveAt(i);', '                nazwy.RemoveAt(i);\n                ceny.RemoveAt(i);\n                Usun(nazwa);'], [T('usuwa złą cenę', 'removes the wrong price'), 'ceny.RemoveAt(i);', 'ceny.RemoveAt(ceny.Count - 1);']],
    T('Dodaj drugi chleb (np. za 5), usuń „chleb” i sprawdź liczbę (2) oraz sumę (3 + 5 = 8) – po sumie poznasz, który chleb zniknął.', 'Add a second loaf (e.g. for 5), remove “chleb” and check the count (2) and the sum (3 + 5 = 8) – the sum tells which loaf disappeared.')),
]);
MORE('aaa', 2, [
  TESTS(2, T('Napisz test: <code>Usun</code> produktu, którego nie ma w koszyku, niczego nie zmienia (test sam tworzy koszyk).', 'Write a test: <code>Usun</code> of a product that is not in the basket changes nothing (the test creates the basket itself).'), { 'Koszyk.cs': KOSZYK2 }, 'KoszykTests.cs', KSM([['Usun_Nieistniejacy_BezZmian', '']]),
    KSM([['Usun_Nieistniejacy_BezZmian', 'var koszyk = new Koszyk();\nkoszyk.Dodaj("chleb", 4m);\nkoszyk.Dodaj("mleko", 3m);\nkoszyk.Usun("kawa");\nAssert.AreEqual(2, koszyk.Liczba());\nAssert.AreEqual(7m, koszyk.Suma());']]),
    [[T('usuwa ostatni, gdy nie znajdzie', 'removes the last one when not found'), '            int i = nazwy.IndexOf(nazwa);\n            if (i >= 0)', '            int i = nazwy.IndexOf(nazwa);\n            if (i < 0)\n            {\n                i = nazwy.Count - 1;\n            }\n            if (i >= 0)'], [T('czyści koszyk, gdy nie znajdzie', 'clears the basket when not found'), '            int i = nazwy.IndexOf(nazwa);\n            if (i >= 0)', '            int i = nazwy.IndexOf(nazwa);\n            if (i < 0)\n            {\n                Wyczysc();\n            }\n            if (i >= 0)']],
    T('Koszyk z dwoma produktami, <code>Usun("kawa")</code>, potem sprawdź liczbę i sumę – mają zostać bez zmian.', 'A basket with two products, <code>Usun("kawa")</code>, then check the count and the sum – they must stay unchanged.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>public decimal Srednia()</code> – średnia cena produktu (0 dla pustego koszyka).', 'The tests are ready. Add <code>public decimal Srednia()</code> to the <code>Koszyk</code> class – the average product price (0 for an empty basket).'), { 'KoszykTests.cs': KSM([['Srednia_Pusty_Zwraca0', 'Assert.AreEqual(0m, new Koszyk().Srednia());'], ['Srednia_4i3_Zwraca3i5', 'var k = new Koszyk();\nk.Dodaj("chleb", 4m);\nk.Dodaj("mleko", 3m);\nAssert.AreEqual(3.5m, k.Srednia());'], ['Srednia_PoUsunieciu', 'var k = new Koszyk();\nk.Dodaj("chleb", 4m);\nk.Dodaj("ser", 12m);\nk.Usun("chleb");\nAssert.AreEqual(12m, k.Srednia());']]) }, 'Koszyk.cs', CSADD(KOSZYK2, '// TODO: public decimal Srednia()'), CSADD(KOSZYK2, 'public decimal Srednia()\n{\n    if (ceny.Count == 0)\n    {\n        return 0;\n    }\n    return Suma() / ceny.Count;\n}'), T('Pusty koszyk → 0 (bez dzielenia przez zero); inaczej <code>Suma() / ceny.Count</code> – <code>decimal</code> dzieli się dokładnie, bez obcinania.', 'An empty basket → 0 (no division by zero); otherwise <code>Suma() / ceny.Count</code> – a <code>decimal</code> divides exactly, without truncation.')),
]);
