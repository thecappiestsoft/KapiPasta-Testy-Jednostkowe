// Dział 2: Wzorzec AAA (Arrange – Act – Assert), przygotowanie testu (TEST_METHOD_INITIALIZE / SetUp), niezależne testy
const KOSZYK = HDR(c`class Koszyk
{
    std::vector<std::string> nazwy;
    std::vector<int> ceny;

public:
    void dodaj(const std::string& nazwa, int cena)
    {
        nazwy.push_back(nazwa);
        ceny.push_back(cena);
    }

    int liczba() const
    {
        return (int)ceny.size();
    }

    int suma() const
    {
        int s = 0;
        for (int c : ceny)
        {
            s += c;
        }
        return s;
    }
};`);
const KOSZYK2 = HDR(c`class Koszyk
{
    std::vector<std::string> nazwy;
    std::vector<int> ceny;

public:
    void dodaj(const std::string& nazwa, int cena)
    {
        nazwy.push_back(nazwa);
        ceny.push_back(cena);
    }

    void usun(const std::string& nazwa)
    {
        for (int i = 0; i < (int)nazwy.size(); i++)
        {
            if (nazwy[i] == nazwa)
            {
                nazwy.erase(nazwy.begin() + i);
                ceny.erase(ceny.begin() + i);
                return;
            }
        }
    }

    void wyczysc()
    {
        nazwy.clear();
        ceny.clear();
    }

    int liczba() const
    {
        return (int)ceny.size();
    }

    int suma() const
    {
        int s = 0;
        for (int c : ceny)
        {
            s += c;
        }
        return s;
    }
};`);
const KT2 = (tests, o) => UT('KoszykTest', tests, Object.assign({ hdrs: ['Koszyk.h'] }, o));
const AAA_TEST = KT2([['Suma_DwaProdukty_ZwracaLacznaCene', '// Arrange – przygotowanie\nKoszyk koszyk;\nkoszyk.dodaj("pomarancze", 12);\nkoszyk.dodaj("arbuz", 8);\n// Act – działanie\nint wynik = koszyk.suma();\n// Assert – sprawdzenie\n@EQ(20, wynik);']]);
const KS = (tests, o) => ({ 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': KT2(tests, o) });
const KS2 = (tests, o) => ({ 'Koszyk.h': KOSZYK2, 'KoszykTest.cpp': KT2(tests, o) });
const FIX = { fields: 'Koszyk koszyk;', init: 'koszyk.dodaj("chleb", 4);' };
const INIT_TEST = KT2([
  ['Liczba_PoPrzygotowaniu_Zwraca1', '@EQ(1, koszyk.liczba());'],
  ['Suma_PoDodaniuMleka_Zwraca7', 'koszyk.dodaj("mleko", 3);\n@EQ(7, koszyk.suma());'],
  ['Liczba_PoDodaniuMleka_Zwraca2', 'koszyk.dodaj("mleko", 3);\n@EQ(2, koszyk.liczba());'],
], FIX);
const SUMA_BODY = 'int s = 0;\n        for (int c : ceny)\n        {\n            s += c;\n        }\n        return s;';
const KMUT = [[T('dodaj niczego nie zapisuje', 'dodaj stores nothing'), 'ceny.push_back(cena);', ';'], [T('liczba zawsze 0', 'liczba always 0'), 'return (int)ceny.size();', 'return 0;'], [T('suma zwraca liczbę produktów', 'suma returns the number of products'), SUMA_BODY, 'return (int)ceny.size();']];
// numerator z polem statycznym – wspólny stan dla wszystkich obiektów (i wszystkich testów!)
const NUM_H = HDR(c`class Numerator
{
    static int nastepny;

public:
    int wydaj()
    {
        return nastepny++;
    }

    static void reset()
    {
        nastepny = 1;
    }
};`);
const NUM_CPP = CPPF('Numerator.h', 'int Numerator::nastepny = 1;');
const NUMF = (tests, o) => ({ 'Numerator.h': NUM_H, 'Numerator.cpp': NUM_CPP, 'NumeratorTest.cpp': UT('NumeratorTest', tests, Object.assign({ hdrs: ['Numerator.h'] }, o)) });

CH({
  id: 'aaa',
  icon: { strazak: '🚨', fotograf: '🎞️', nauczyciel: '📝' },
  name: { neutral: T('Wzorzec AAA', 'The AAA pattern'), strazak: T('Akcja w trzech krokach', 'A call-out in three steps'), fotograf: T('Kadr: ustaw, pstryk, oceń', 'Frame: set up, click, judge'), nauczyciel: T('Sprawdzian w trzech krokach', 'A test in three steps') },
  topic: T(`Arrange – Act – Assert, ${A.INIT}, ${A.CLEAN}, niezależne testy`, `Arrange – Act – Assert, ${A.INIT}, ${A.CLEAN}, independent tests`),
  outcomes: T('Strukturyzuje każdą metodę testową na trzy etapy: przygotowanie danych, wywołanie metody, weryfikacja rezultatu.', 'Structures every test method into three stages: preparing the data, calling the method, verifying the result.'),
  lessons: [
    {
      id: 'cpp-aaa', title: T('Arrange – Act – Assert', 'Arrange – Act – Assert'),
      theory: T(`<p>Dobry test czyta się jak przepis w trzech krokach – to <b>wzorzec AAA</b>:</p>
${TABLE(['krok', 'co robimy', 'przykład'], [
  ['<b>Arrange</b> (przygotuj)', 'tworzymy obiekty i dane wejściowe', '<code>Koszyk koszyk;</code>, <code>koszyk.dodaj(…)</code>'],
  ['<b>Act</b> (działaj)', 'wywołujemy <b>jedną</b> testowaną metodę', '<code>int wynik = koszyk.suma();</code>'],
  ['<b>Assert</b> (sprawdź)', 'porównujemy wynik z oczekiwanym', `<code>${A.EQ}(20, wynik);</code>`],
])}
${PRE(AAA_TEST)}
<p>Obiekt tworzysz w C++ zwykłą deklaracją <code>Koszyk koszyk;</code> – bez <code>new</code>. Ceny są tu w pełnych złotych (<code>int</code>), żeby nie walczyć z zaokrągleniami <code>double</code>.</p>
${EXAM('w poleceniu często pada: „Test powinien być zgodny ze wzorcem AAA” albo „opatrz kroki komentarzami”. Trzymaj kolejność: najpierw przygotowanie, potem JEDNO wywołanie, na końcu asercje.')}`,
      `<p>A good test reads like a three-step recipe – the <b>AAA pattern</b>:</p>
${TABLE(['step', 'what we do', 'example'], [
  ['<b>Arrange</b>', 'create objects and input data', '<code>Koszyk koszyk;</code>, <code>koszyk.dodaj(…)</code>'],
  ['<b>Act</b>', 'call <b>one</b> tested method', '<code>int wynik = koszyk.suma();</code>'],
  ['<b>Assert</b>', 'compare the result with the expected one', `<code>${A.EQ}(20, wynik);</code>`],
])}
${PRE(AAA_TEST)}
<p>In C++ you create an object with a plain declaration <code>Koszyk koszyk;</code> – no <code>new</code>. Prices are whole złoty here (<code>int</code>), so we do not fight <code>double</code> rounding.</p>
${EXAM('a task often says: “The test should follow the AAA pattern” or “mark the steps with comments”. Keep the order: preparation first, then ONE call, assertions at the end.')}`),
      ex: [EX({ 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': AAA_TEST }, T('Arrange przygotowuje koszyk, Act liczy sumę, Assert ją sprawdza.', 'Arrange prepares the cart, Act computes the sum, Assert checks it.'), { scene: { s: 'aaa', steps: [['Arrange', 'koszyk.dodaj(…)', 'dane'], ['Act', 'koszyk.suma()', 'jedno wywołanie'], ['Assert', `${A.EQ}(20, wynik)`, 'werdykt']] } })],
      tasks: [
        QZ(1, T('Co oznacza litera <b>A</b> w środku skrótu AAA?', 'What does the middle <b>A</b> in AAA stand for?'), ['Act', 'Assert', 'Arrange', 'Analyze'], T('Arrange – Act – Assert: przygotuj, działaj, sprawdź.', 'Arrange – Act – Assert: prepare, act, check.')),
        QZ(1, T(`W którym kroku AAA jest instrukcja <code>${A.EQ}(20, wynik);</code>?`, `In which AAA step is <code>${A.EQ}(20, wynik);</code>?`), ['Assert', 'Arrange', 'Act', T('W żadnym', 'None')], T('Asercja to weryfikacja wyniku – krok Assert.', 'An assertion verifies the result – the Assert step.')),
        QZ(1, T('W którym kroku tworzymy obiekt <code>Koszyk koszyk;</code> i dodajemy do niego produkty?', 'In which step do we create <code>Koszyk koszyk;</code> and add products?'), ['Arrange', 'Act', 'Assert', 'Annotate'], T('Przygotowanie obiektów i danych to Arrange.', 'Preparing objects and data is Arrange.')),
        FILL(1, T('Wpisz nazwy kroków wzorca w komentarzach.', 'Write the pattern step names in the comments.'), { 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': AAA_TEST.replace('// Arrange – przygotowanie', '// ___').replace('// Act – działanie', '// ___').replace('// Assert – sprawdzenie', '// ___') }, ['Arrange', 'Act', 'Assert'], T('Kolejność jest zawsze ta sama: Arrange, Act, Assert.', 'The order is always the same: Arrange, Act, Assert.')),
        FILL(1, T('Uzupełnij krok Act – wywołaj testowaną metodę i zapamiętaj wynik.', 'Complete the Act step – call the tested method and keep the result.'), { 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': AAA_TEST.replace('int wynik = koszyk.suma();', 'int wynik = koszyk.___();') }, ['suma'], T('Act to jedno wywołanie: <code>int wynik = koszyk.suma();</code>.', 'Act is one call: <code>int wynik = koszyk.suma();</code>.')),
        QZ(1, T('Jak w C++ tworzysz obiekt klasy <code>Koszyk</code> w teście?', 'How do you create a <code>Koszyk</code> object in a C++ test?'), ['Koszyk koszyk;', 'Koszyk koszyk = new Koszyk();', 'var koszyk = Koszyk;', 'Koszyk koszyk();'], T('Zwykła deklaracja tworzy obiekt i wywołuje konstruktor. <code>Koszyk koszyk();</code> to pułapka – deklaruje funkcję!', 'A plain declaration creates the object and calls the constructor. <code>Koszyk koszyk();</code> is a trap – it declares a function!')),
        RES(2, KS([['Suma_PustyKoszyk_Zwraca0', 'Koszyk koszyk;\nint wynik = koszyk.suma();\n@EQ(0, wynik);'],
          ['Liczba_TrzyProdukty_Zwraca3', 'Koszyk koszyk;\nkoszyk.dodaj("a", 1);\nkoszyk.dodaj("b", 1);\nkoszyk.dodaj("c", 1);\nint wynik = koszyk.liczba();\n@EQ(3, wynik);'],
          ['Suma_DwaPoPiec_Zwraca5', 'Koszyk koszyk;\nkoszyk.dodaj("a", 5);\nkoszyk.dodaj("b", 5);\nint wynik = koszyk.suma();\n@EQ(5, wynik);']]), [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('5 + 5 to 10, a ostatni test oczekuje 5 – jest czerwony.', '5 + 5 is 10, but the last test expects 5 – it is red.')),
        BUG(2, KS([['Liczba_DwaProdukty_Zwraca2', '// Arrange\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\n// Act\nint wynik = koszyk.liczba();\n// Assert\n@EQ(2, wynik);']]), 'koszyk.dodaj("chleb", 4);', 'Koszyk koszyk; koszyk.dodaj("chleb", 4);', T('W kroku Arrange zabrakło utworzenia obiektu <code>Koszyk koszyk;</code> – kompilator zgłasza <code>C2065: \'koszyk\': undeclared identifier</code>.', 'The Arrange step does not create <code>Koszyk koszyk;</code> – the compiler reports <code>C2065: \'koszyk\': undeclared identifier</code>.')),
        QZ(2, T('Który test łamie zasadę AAA?', 'Which test breaks the AAA rule?'), [
          T('Wywołuje dodaj(), sprawdza liczba(), potem znowu dodaj() i sprawdza suma()', 'Calls dodaj(), checks liczba(), then dodaj() again and checks suma()'),
          T('Tworzy koszyk, dodaje 2 produkty, liczy sumę, sprawdza wynik', 'Creates a cart, adds 2 products, computes the sum, checks it'),
          T('Tworzy pusty koszyk, liczy sumę, sprawdza, że to 0', 'Creates an empty cart, computes the sum, checks it is 0'),
          T('Ma komentarze // Arrange, // Act, // Assert i jedną asercję', 'Has // Arrange, // Act, // Assert comments and one assertion')],
          T('Przeplatanie działań i asercji (Act–Assert–Act–Assert) to tak naprawdę dwa testy w jednym. Lepiej je rozdzielić.', 'Interleaving actions and assertions (Act–Assert–Act–Assert) is really two tests in one. Better split them.')),
        TESTS(2, T('Napisz test metody <code>liczba()</code> w stylu AAA: koszyk z 3 produktami ma zwrócić 3. Oznacz kroki komentarzami.', 'Write an AAA test of <code>liczba()</code>: a cart with 3 products returns 3. Mark the steps with comments.'),
          { 'Koszyk.h': KOSZYK }, 'KoszykTest.cpp', KT2([['Liczba_TrzyProdukty_Zwraca3', '// Arrange\n\n// Act\n\n// Assert\n']]),
          KT2([['Liczba_TrzyProdukty_Zwraca3', '// Arrange\nKoszyk koszyk;\nkoszyk.dodaj("a", 1);\nkoszyk.dodaj("b", 2);\nkoszyk.dodaj("c", 3);\n// Act\nint wynik = koszyk.liczba();\n// Assert\n@EQ(3, wynik);']]),
          [[T('liczba zawsze zwraca 0', 'liczba always returns 0'), 'return (int)ceny.size();', 'return 0;'], [T('dodaj niczego nie zapisuje', 'dodaj stores nothing'), 'ceny.push_back(cena);', ';']],
          T('Arrange: <code>Koszyk koszyk;</code> i trzy razy <code>dodaj</code>. Act: <code>int wynik = koszyk.liczba();</code>. Assert: porównaj z 3.', 'Arrange: <code>Koszyk koszyk;</code> and three <code>dodaj</code> calls. Act: <code>int wynik = koszyk.liczba();</code>. Assert: compare with 3.'),
          { need: [['//\\s*Arrange', 'Zostaw komentarz // Arrange.', 'Keep the // Arrange comment.'], ['//\\s*Act', 'Zostaw komentarz // Act.', 'Keep the // Act comment.'], ['//\\s*Assert', 'Zostaw komentarz // Assert.', 'Keep the // Assert comment.']] }),
        OUT(2, { 'Koszyk.h': KOSZYK, 'main.cpp': MAINC('Koszyk k;\nk.dodaj("chleb", 4);\nk.dodaj("ser", 11);\ncout << k.liczba() << " " << k.suma() << endl;', { hdrs: ['Koszyk.h'] }) }, ['2 15', '15 2', '2 4', '1 15'], T('Dwa produkty, 4 + 11 = 15.', 'Two products, 4 + 11 = 15.'), { main: 'main.cpp' }),
        TESTS(3, T('Napisz <b>dwa</b> testy: pusty koszyk ma sumę 0, a koszyk z produktami 7 i 8 – sumę 15. Każdy w stylu AAA.', 'Write <b>two</b> tests: an empty cart sums to 0, and a cart with products 7 and 8 sums to 15. Each in AAA style.'),
          { 'Koszyk.h': KOSZYK }, 'KoszykTest.cpp', KT2([['Suma_PustyKoszyk_Zwraca0', '\n'], ['Suma_7i8_Zwraca15', '\n']]),
          KT2([['Suma_PustyKoszyk_Zwraca0', '// Arrange\nKoszyk koszyk;\n// Act\nint wynik = koszyk.suma();\n// Assert\n@EQ(0, wynik);'], ['Suma_7i8_Zwraca15', '// Arrange\nKoszyk koszyk;\nkoszyk.dodaj("a", 7);\nkoszyk.dodaj("b", 8);\n// Act\nint wynik = koszyk.suma();\n// Assert\n@EQ(15, wynik);']]),
          [KMUT[0], KMUT[2], [T('suma startuje od 1', 'suma starts at 1'), 'int s = 0;', 'int s = 1;']], T('Pusty koszyk wykrywa sumę startującą od 1, a 7 + 8 – brak zapisu i liczenie liczby produktów.', 'The empty cart catches a sum starting at 1, and 7 + 8 – nothing stored and counting products.'), { min: 2 }),
        QZ(3, T('Test ma 3 asercje sprawdzające różne pola jednego wyniku. Czy to łamie AAA?', 'A test has 3 assertions checking different fields of one result. Does it break AAA?'), [T('Nie – kilka asercji dotyczących jednego działania to wciąż jeden krok Assert', 'No – several assertions about one action are still one Assert step'), T('Tak – asercja może być tylko jedna', 'Yes – there can be only one assertion'), T('Tak – asercje muszą być przed Act', 'Yes – assertions must come before Act'), T('Nie, ale tylko w GoogleTest', 'No, but only in GoogleTest')], T('AAA pilnuje kolejności i jednego działania; kilka asercji o tym samym wyniku jest w porządku.', 'AAA guards the order and one action; several assertions about the same result are fine.')),
        BUG(3, KS([['Suma_DwaProdukty_Zwraca15', 'Koszyk koszyk;\nkoszyk.dodaj("a", 7);\nkoszyk.dodaj("b", 8);\nint wynik = koszyk.suma();\n@EQ(15, koszyk.liczba());']]), '@EQ(15, koszyk.liczba());'.replace('@EQ', F2('Assert::AreEqual', 'EXPECT_EQ')), F2('Assert::AreEqual(15, wynik);', 'EXPECT_EQ(15, wynik);'), T('Act zapisał wynik w <code>wynik</code>, a asercja sprawdza <code>liczba()</code> (2). Assert ma porównywać wynik kroku Act.', 'Act stored the result in <code>wynik</code>, but the assertion checks <code>liczba()</code> (2). Assert must compare the result of the Act step.'), { noerr: true }),
      ],
    },
    {
      id: 'cpp-init', title: F2(T('TEST_METHOD_INITIALIZE i TEST_METHOD_CLEANUP', 'TEST_METHOD_INITIALIZE and TEST_METHOD_CLEANUP'), T('Klasa fixture: SetUp i TearDown', 'A fixture class: SetUp and TearDown')),
      theory: T(`<p>Gdy każdy test zaczyna od tego samego przygotowania, przenosimy je do jednego miejsca:</p>
${TABLE(['element', 'kiedy działa'], F2([
  ['<code>TEST_METHOD_INITIALIZE(SetUp)</code>', 'przed <b>każdym</b> testem w klasie'],
  ['<code>TEST_METHOD_CLEANUP(TearDown)</code>', 'po <b>każdym</b> teście (także czerwonym)'],
  ['pole klasy testów, np. <code>Koszyk koszyk;</code>', 'dla każdego testu powstaje <b>nowy</b> obiekt klasy testów, więc pole jest świeże'],
  ['<code>TEST_CLASS_INITIALIZE</code> / <code>TEST_CLASS_CLEANUP</code>', 'raz na całą klasę (rzadko potrzebne)'],
], [
  ['<code>class KoszykTest : public ::testing::Test</code>', 'klasa „fixture” – wspólne pola i przygotowanie'],
  ['<code>void SetUp() override</code>', 'przed <b>każdym</b> testem <code>TEST_F</code>'],
  ['<code>void TearDown() override</code>', 'po <b>każdym</b> teście (także czerwonym)'],
  ['<code>TEST_F(KoszykTest, Nazwa)</code>', 'test korzystający z fixture – dla każdego testu nowy obiekt, więc pola są świeże'],
]))}
${PRE(INIT_TEST)}
${TIP(F2('Testy w klasie mogą się wykonać w dowolnej kolejności – dlatego przygotowanie ma być w TEST_METHOD_INITIALIZE, a nie w „pierwszym” teście.', 'W TEST_F pola fixture są dostępne bezpośrednio – dlatego w klasie fixture są w sekcji <code>protected:</code>.'))}`,
      `<p>When every test starts with the same preparation, we move it to one place:</p>
${TABLE(['element', 'when it runs'], F2([
  ['<code>TEST_METHOD_INITIALIZE(SetUp)</code>', 'before <b>each</b> test in the class'],
  ['<code>TEST_METHOD_CLEANUP(TearDown)</code>', 'after <b>each</b> test (also a red one)'],
  ['a test class field, e.g. <code>Koszyk koszyk;</code>', 'a <b>new</b> test class object is created for each test, so the field is fresh'],
  ['<code>TEST_CLASS_INITIALIZE</code> / <code>TEST_CLASS_CLEANUP</code>', 'once for the whole class (rarely needed)'],
], [
  ['<code>class KoszykTest : public ::testing::Test</code>', 'a “fixture” class – shared fields and preparation'],
  ['<code>void SetUp() override</code>', 'before <b>each</b> <code>TEST_F</code> test'],
  ['<code>void TearDown() override</code>', 'after <b>each</b> test (also a red one)'],
  ['<code>TEST_F(KoszykTest, Name)</code>', 'a test using the fixture – a new object per test, so the fields are fresh'],
]))}
${PRE(INIT_TEST)}
${TIP(F2('Tests in a class may run in any order – that is why the preparation belongs in TEST_METHOD_INITIALIZE, not in the “first” test.', 'In TEST_F the fixture fields are directly available – that is why they are in the <code>protected:</code> section of the fixture class.'))}`),
      ex: [EX({ 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': INIT_TEST }, T('Przygotowanie dodaje chleb przed każdym testem – każdy test zaczyna od koszyka z jednym produktem.', 'The setup adds bread before each test – each test starts with a one-product cart.'))],
      tasks: [
        QZ(1, T(`Kiedy wykonuje się ${A.INIT}?`, `When does ${A.INIT} run?`), [T('Przed każdym testem', 'Before each test'), T('Raz przed wszystkimi testami', 'Once before all tests'), T('Po każdym teście', 'After each test'), T('Tylko przed pierwszym testem', 'Only before the first test')], T('Przygotowanie uruchamia się przed każdym testem, więc każdy dostaje świeże dane.', 'The setup runs before each test, so each one gets fresh data.')),
        QZ(1, T(`Kiedy wykonuje się ${A.CLEAN}?`, `When does ${A.CLEAN} run?`), [T('Po każdym teście, także nieudanym', 'After each test, also a failed one'), T('Tylko po udanym teście', 'Only after a passing test'), T('Przed każdym testem', 'Before each test'), T('Nigdy, jeśli test jest czerwony', 'Never if the test is red')], T('Sprzątanie działa zawsze po teście – nawet gdy asercja się nie powiodła.', 'Cleanup always runs after the test – even when an assertion failed.')),
        FILL(1, F2(T('Uzupełnij makro przygotowania wywoływanego przed każdym testem.', 'Complete the macro of the setup called before each test.'), T('Uzupełnij nazwę metody fixture wywoływanej przed każdym testem.', 'Complete the name of the fixture method called before each test.')), { 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': INIT_TEST.replace(F2('TEST_METHOD_INITIALIZE(SetUp)', 'void SetUp() override'), F2('___(SetUp)', 'void ___() override')) }, [F2('TEST_METHOD_INITIALIZE', 'SetUp')], F2(T('<code>TEST_METHOD_INITIALIZE(SetUp)</code> – nazwa w nawiasie może być dowolna.', '<code>TEST_METHOD_INITIALIZE(SetUp)</code> – the name in parentheses can be anything.'), T('Google Test woła wirtualną metodę <code>SetUp()</code> fixture przed każdym TEST_F.', 'Google Test calls the fixture\'s virtual <code>SetUp()</code> before each TEST_F.'))),
        RES(1, { 'Koszyk.h': KOSZYK, 'KoszykTest.cpp': INIT_TEST }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Każdy test zaczyna od koszyka z chlebem (4 zł): liczba 1, suma 4 + 3 = 7, liczba 2.', 'Each test starts with a cart with bread (4 zł): count 1, sum 4 + 3 = 7, count 2.')),
        QZ(1, T('Test dodał do koszyka 5 produktów. Ile produktów zobaczy następny test, który korzysta z tego samego pola <code>koszyk</code>?', 'A test added 5 products to the cart. How many products will the next test using the same <code>koszyk</code> field see?'), [T('Tyle, ile doda przygotowanie – dla każdego testu powstaje nowy obiekt', 'As many as the setup adds – a new object is created for each test'), '5', '6', T('Zależy od kolejności testów', 'It depends on the test order')], T('Framework tworzy nowy obiekt klasy testów dla każdego testu, więc pola nie przechodzą między testami.', 'The framework creates a new test class object for each test, so fields do not carry over between tests.')),
        WHICH(2, KS2([['Liczba_PoPrzygotowaniu_Zwraca1', '@EQ(1, koszyk.liczba());'], ['Usun_Chleb_Zwraca0', 'koszyk.usun("chleb");\n@EQ(0, koszyk.liczba());'], ['Suma_PoDodaniuSera_Zwraca10', 'koszyk.dodaj("ser", 10);\n@EQ(10, koszyk.suma());']], FIX), ['Suma_PoDodaniuSera_Zwraca10', '—', 'Liczba_PoPrzygotowaniu_Zwraca1', 'Usun_Chleb_Zwraca0, Suma_PoDodaniuSera_Zwraca10'], T('W koszyku jest już chleb za 4 zł z przygotowania, więc suma to 14, a nie 10.', 'The cart already holds bread for 4 zł from the setup, so the sum is 14, not 10.')),
        FILL(2, T('Uzupełnij przygotowanie tak, żeby wszystkie testy były zielone.', 'Complete the setup so that all tests are green.'), KS([['Suma_PoPrzygotowaniu_Zwraca9', '@EQ(9, koszyk.suma());'], ['Liczba_PoPrzygotowaniu_Zwraca1', '@EQ(1, koszyk.liczba());']], { fields: 'Koszyk koszyk;', init: 'koszyk.dodaj("ser", ___);' }), ['9'], T('Jeden produkt o cenie 9 daje sumę 9 i liczbę 1.', 'One product priced 9 gives the sum 9 and the count 1.')),
        BUG(2, KS([['Suma_PoPrzygotowaniu_Zwraca4', '@EQ(4, koszyk.suma());']], { fields: 'Koszyk koszyk;', init: 'Koszyk koszyk;\nkoszyk.dodaj("chleb", 4);' }), 'Koszyk koszyk;\nkoszyk.dodaj'.split('\n')[0] && F2('            Koszyk koszyk;', '        Koszyk koszyk;'), F2('            koszyk = Koszyk();', '        koszyk = Koszyk();'), T('W przygotowaniu <code>Koszyk koszyk;</code> tworzy <b>nową zmienną lokalną</b>, która zasłania pole klasy. Chleb trafia do zmiennej lokalnej, a test widzi pusty koszyk-pole.', 'In the setup <code>Koszyk koszyk;</code> creates a <b>new local variable</b> that hides the class field. The bread goes into the local variable, and the test sees the empty field.'), { noerr: true }),
        TESTS(2, T('Uzupełnij przygotowanie (dodaj produkty 2 i 3) i napisz test: suma po przygotowaniu to 5.', 'Complete the setup (add products 2 and 3) and write a test: the sum after the setup is 5.'),
          { 'Koszyk.h': KOSZYK }, 'KoszykTest.cpp', KT2([['Suma_PoPrzygotowaniu_Zwraca5', '\n']], { fields: 'Koszyk koszyk;', init: '// dodaj dwa produkty\n' }),
          KT2([['Suma_PoPrzygotowaniu_Zwraca5', '@EQ(5, koszyk.suma());']], { fields: 'Koszyk koszyk;', init: 'koszyk.dodaj("a", 2);\nkoszyk.dodaj("b", 3);' }),
          [KMUT[0], KMUT[2]], T('W przygotowaniu dwa razy <code>koszyk.dodaj(…)</code>, w teście porównaj <code>koszyk.suma()</code> z 5.', 'In the setup call <code>koszyk.dodaj(…)</code> twice, in the test compare <code>koszyk.suma()</code> with 5.')),
        RES(2, KS2([['Wyczysc_Zwraca0', 'koszyk.wyczysc();\n@EQ(0, koszyk.suma());'], ['Liczba_Zwraca1', '@EQ(1, koszyk.liczba());'], ['Usun_Mleko_NicNieZmienia', 'koszyk.usun("mleko");\n@EQ(1, koszyk.liczba());']], FIX), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Każdy test dostaje świeży koszyk z chlebem; usunięcie mleka, którego nie ma, niczego nie zmienia.', 'Each test gets a fresh cart with bread; removing milk that is not there changes nothing.')),
        QZ(3, T('Do czego najlepiej użyć sprzątania po teście (cleanup / TearDown) w testach jednostkowych?', 'What is cleanup after a test (cleanup / TearDown) best used for in unit tests?'), [T('Do przywrócenia wspólnego stanu, np. wyzerowania licznika statycznego', 'To restore shared state, e.g. resetting a static counter'), T('Do sprawdzania wyniku testu', 'To check the test result'), T('Do tworzenia obiektu testowanego', 'To create the tested object'), T('Do uruchamiania kolejnego testu', 'To run the next test')], T('Pola są i tak świeże dla każdego testu; sprzątanie przydaje się do stanu, który żyje dłużej niż obiekt testu (pola static, pliki).', 'Fields are fresh for each test anyway; cleanup helps with state that lives longer than the test object (static fields, files).')),
        TESTS(3, T('Klasa <code>Numerator</code> ma pole <b>statyczne</b>. Napisz przygotowanie, które woła <code>Numerator::reset()</code>, i dwa testy: pierwszy numer to 1, a po dwóch wywołaniach <code>wydaj()</code> drugi numer to 2.', 'The <code>Numerator</code> class has a <b>static</b> field. Write a setup that calls <code>Numerator::reset()</code>, and two tests: the first number is 1, and after two <code>wydaj()</code> calls the second number is 2.'),
          { 'Numerator.h': NUM_H, 'Numerator.cpp': NUM_CPP }, 'NumeratorTest.cpp', UT('NumeratorTest', [['Wydaj_Pierwszy_Zwraca1', '\n'], ['Wydaj_Drugi_Zwraca2', '\n']], { hdrs: ['Numerator.h'], init: '// przywróć stan początkowy\n' }),
          UT('NumeratorTest', [['Wydaj_Pierwszy_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());'], ['Wydaj_Drugi_Zwraca2', 'Numerator n;\nn.wydaj();\n@EQ(2, n.wydaj());']], { hdrs: ['Numerator.h'], init: 'Numerator::reset();' }),
          [[T('reset ustawia 0', 'reset sets 0'), 'nastepny = 1;\n    }', 'nastepny = 0;\n    }', 'Numerator.h'], [T('wydaj zwiększa przed zwróceniem', 'wydaj increments before returning'), 'return nastepny++;', 'return ++nastepny;', 'Numerator.h']],
          T('Bez <code>reset()</code> drugi test zobaczyłby numery zostawione przez pierwszy – pole statyczne żyje między testami.', 'Without <code>reset()</code> the second test would see the numbers left by the first one – a static field lives between tests.'), { min: 2, need: [['reset\\s*\\(', 'Wywołaj Numerator::reset() w przygotowaniu.', 'Call Numerator::reset() in the setup.']] }),
        QZ(3, F2(T('Klasa testów ma pole <code>int licznik = 0;</code>, a jeden test robi <code>licznik++</code>. Ile wynosi <code>licznik</code> na początku następnego testu?', 'The test class has a field <code>int licznik = 0;</code>, and one test does <code>licznik++</code>. What is <code>licznik</code> at the start of the next test?'), T('Fixture ma pole <code>int licznik = 0;</code>, a jeden test TEST_F robi <code>licznik++</code>. Ile wynosi <code>licznik</code> na początku następnego testu?', 'The fixture has a field <code>int licznik = 0;</code>, and one TEST_F test does <code>licznik++</code>. What is <code>licznik</code> at the start of the next test?')), ['0', '1', T('Zależy od kolejności', 'It depends on the order'), T('Nieokreślone', 'Undefined')], T('Każdy test dostaje nowy obiekt, więc inicjalizacja pola wykonuje się od nowa.', 'Each test gets a new object, so the field initialisation runs again.')),
      ],
    },
    {
      id: 'cpp-niezalezne', title: T('Jeden test – jedno zachowanie', 'One test – one behaviour'),
      theory: T(`<p>Testy muszą być <b>niezależne</b>: dać ten sam wynik w każdej kolejności i uruchomione pojedynczo. Najczęstszy wróg to <b>wspólny stan</b> – zmienna globalna albo pole <code>static</code>, które jeden test zmienia, a drugi czyta.</p>
${PRE(NUM_H)}
<p>Pole <code>static int nastepny</code> jest jedno dla wszystkich obiektów, więc żyje między testami. Rozwiązanie: wołać <code>Numerator::reset()</code> w przygotowaniu albo (lepiej) projektować klasy bez wspólnego stanu.</p>
${TABLE(['zasada', 'dlaczego'], [
  ['jeden test sprawdza jedno zachowanie', 'czerwony test od razu mówi, co się zepsuło'],
  ['test nie zależy od innego testu', 'kolejność uruchamiania nie jest gwarantowana'],
  ['każdy test sam przygotowuje dane', 'można go uruchomić osobno (prawy klik → Uruchom)'],
])}`,
      `<p>Tests must be <b>independent</b>: give the same result in any order and when run alone. The usual enemy is <b>shared state</b> – a global variable or a <code>static</code> field that one test changes and another reads.</p>
${PRE(NUM_H)}
<p>The <code>static int nastepny</code> field is shared by all objects, so it lives between tests. The fix: call <code>Numerator::reset()</code> in the setup or (better) design classes without shared state.</p>
${TABLE(['rule', 'why'], [
  ['one test checks one behaviour', 'a red test immediately says what broke'],
  ['a test does not depend on another test', 'the run order is not guaranteed'],
  ['each test prepares its own data', 'it can be run alone (right-click → Run)'],
])}`),
      ex: [EX(NUMF([['Wydaj_Pierwszy_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());'], ['Wydaj_Drugi_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());']]), T('Bez resetu drugi test dostaje numer 2 – stan został po pierwszym.', 'Without a reset the second test gets number 2 – the state is left by the first one.'), { green: false })],
      tasks: [
        QZ(1, T('Co znaczy, że testy są <b>niezależne</b>?', 'What does it mean that tests are <b>independent</b>?'), [T('Dają ten sam wynik w dowolnej kolejności i uruchomione osobno', 'They give the same result in any order and when run alone'), T('Każdy jest w osobnym pliku', 'Each one is in a separate file'), T('Nie używają asercji', 'They use no assertions'), T('Testują różne klasy', 'They test different classes')], T('Wynik testu nie może zależeć od tego, co zrobiły inne testy.', 'A test result must not depend on what other tests did.')),
        QZ(1, T('Co najczęściej psuje niezależność testów w C++?', 'What most often breaks test independence in C++?'), [T('Wspólny stan: zmienne globalne i pola static', 'Shared state: global variables and static fields'), T('Komentarze // Arrange', '// Arrange comments'), T('Długie nazwy testów', 'Long test names'), T('Zbyt wiele asercji', 'Too many assertions')], T('Pole static jest jedno na cały program – zmiana w jednym teście jest widoczna w następnym.', 'A static field is one for the whole program – a change in one test is visible in the next.')),
        RES(1, NUMF([['Wydaj_Pierwszy_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());'], ['Wydaj_Drugi_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('Oba testy oczekują 1, ale licznik jest wspólny: ten, który wykona się drugi, dostanie 2.', 'Both tests expect 1, but the counter is shared: whichever runs second gets 2.')),
        FILL(1, T('Uzupełnij przygotowanie, żeby testy były niezależne.', 'Complete the setup so that the tests are independent.'), NUMF([['Wydaj_Pierwszy_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());'], ['Wydaj_Znow_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());']], { init: 'Numerator::___();' }), ['reset'], T('<code>Numerator::reset()</code> przywraca pole statyczne przed każdym testem.', '<code>Numerator::reset()</code> restores the static field before each test.')),
        WHICH(2, NUMF([['Wydaj_Raz_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());'], ['Wydaj_DwaObiekty_Zwraca2', 'Numerator a;\nNumerator b;\na.wydaj();\n@EQ(2, b.wydaj());'], ['Wydaj_Trzy_Zwraca3', 'Numerator n;\nn.wydaj();\nn.wydaj();\n@EQ(4, n.wydaj());']], { init: 'Numerator::reset();' }), ['Wydaj_Trzy_Zwraca3', '—', 'Wydaj_DwaObiekty_Zwraca2', 'Wydaj_DwaObiekty_Zwraca2, Wydaj_Trzy_Zwraca3'], T('Z resetem trzecie wywołanie daje 3, a nie 4. Dwa obiekty dzielą licznik statyczny, więc b dostaje 2.', 'With a reset the third call gives 3, not 4. Two objects share the static counter, so b gets 2.')),
        QZ(2, T('Test <code>Usun_Chleb</code> zakłada, że chleb dodał wcześniej test <code>Dodaj_Chleb</code>. Co jest nie tak?', 'The test <code>Usun_Chleb</code> assumes the bread was added earlier by <code>Dodaj_Chleb</code>. What is wrong?'), [T('Test zależy od innego testu i od kolejności', 'The test depends on another test and on the order'), T('Nic – tak się pisze testy', 'Nothing – that is how tests are written'), T('Brakuje komentarza // Act', 'The // Act comment is missing'), T('Test ma za długą nazwę', 'The test name is too long')], T('Każdy test sam przygotowuje dane (albo robi to przygotowanie wspólne) – nie korzysta z efektów innych testów.', 'Each test prepares its own data (or the shared setup does) – it does not use the effects of other tests.')),
        BUG(2, KS2([['Usun_Chleb_Zwraca0', 'koszyk.usun("chleb");\n@EQ(0, koszyk.liczba());']], { fields: 'Koszyk koszyk;' }), 'koszyk.usun("chleb");', 'koszyk.dodaj("chleb", 4); koszyk.usun("chleb");', T('Test „usuwa chleb”, ale nigdzie go nie dodał – sprawdza pusty koszyk i przechodzi przypadkiem. Arrange musi dodać chleb, inaczej test nic nie pilnuje.', 'The test “removes bread” but never added it – it checks an empty cart and passes by accident. Arrange must add the bread, otherwise the test guards nothing.'), { noerr: true, stillGreen: true, fixcheck: true }),
        TESTS(2, T('Napisz test <code>usun</code>: w koszyku chleb (4) i mleko (3); po usunięciu chleba zostaje 1 produkt o sumie 3. Test ma sam przygotować dane.', 'Write a test of <code>usun</code>: the cart holds bread (4) and milk (3); after removing the bread 1 product worth 3 remains. The test must prepare its own data.'),
          { 'Koszyk.h': KOSZYK2 }, 'KoszykTest.cpp', KT2([['Usun_Chleb_ZostajeMleko', '\n']]), KT2([['Usun_Chleb_ZostajeMleko', 'Koszyk koszyk;\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nkoszyk.usun("chleb");\n@EQ(1, koszyk.liczba());\n@EQ(3, koszyk.suma());']]),
          [[T('usun niczego nie usuwa', 'usun removes nothing'), 'nazwy.erase(nazwy.begin() + i);\n                ceny.erase(ceny.begin() + i);', ';'], [T('usun usuwa tylko nazwę', 'usun removes only the name'), 'ceny.erase(ceny.begin() + i);', ';'], [T('usun usuwa ostatni produkt', 'usun removes the last product'), 'nazwy.erase(nazwy.begin() + i);\n                ceny.erase(ceny.begin() + i);', 'nazwy.pop_back();\n                ceny.pop_back();']],
          T('Suma 3 (a nie 4) potwierdza, że zniknął właściwy produkt – sama liczba 1 nie wykryje usunięcia ostatniego produktu.', 'The sum 3 (not 4) confirms the right product disappeared – the count 1 alone does not catch removing the last product.')),
        RES(2, KS2([['Wyczysc_PustyKoszyk', 'Koszyk k;\nk.dodaj("a", 1);\nk.wyczysc();\n@EQ(0, k.liczba());'], ['Suma_PoWyczyszczeniu_Zwraca0', 'Koszyk k;\nk.dodaj("a", 5);\nk.wyczysc();\n@EQ(0, k.suma());'], ['Liczba_NowyKoszyk_Zwraca0', 'Koszyk k;\n@EQ(0, k.liczba());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Każdy test ma własny obiekt k – nic się nie miesza.', 'Each test has its own object k – nothing gets mixed.')),
        QZ(3, T('Dlaczego test, który sprawdza <code>dodaj</code>, <code>usun</code> i <code>wyczysc</code> naraz, jest gorszy niż trzy osobne testy?', 'Why is one test that checks <code>dodaj</code>, <code>usun</code> and <code>wyczysc</code> at once worse than three separate tests?'), [T('Pierwsza nieudana asercja ukrywa resztę i nie wiadomo od razu, która metoda się zepsuła', 'The first failing assertion hides the rest and it is not clear which method broke'), T('Bo framework pozwala na jedną asercję', 'Because the framework allows one assertion'), T('Bo jest wolniejszy', 'Because it is slower'), T('Nie jest gorszy', 'It is not worse')], T('Mały test = jasna diagnoza. Czerwony test o nazwie <code>Usun_…</code> wskazuje winowajcę.', 'A small test = a clear diagnosis. A red test named <code>Usun_…</code> points to the culprit.')),
        BUG(3, NUMF([['Wydaj_Pierwszy_Zwraca1', 'Numerator n;\n@EQ(1, n.wydaj());'], ['Wydaj_Drugi_Zwraca2', 'Numerator n;\nn.wydaj();\n@EQ(2, n.wydaj());']], { init: 'Numerator n;\nn.wydaj();' }), F2('            n.wydaj();\n        }', '        n.wydaj();\n    }').split('\n')[0], F2('            Numerator::reset();', '        Numerator::reset();'), T('Przygotowanie zamiast resetu <b>wydaje</b> numer – zmienia wspólny licznik. Ma przywracać stan: <code>Numerator::reset();</code>.', 'Instead of resetting, the setup <b>takes</b> a number – it changes the shared counter. It must restore the state: <code>Numerator::reset();</code>.'), { noerr: true, file: 'NumeratorTest.cpp' }),
        TESTS(3, T('Napisz test, który sprawdzi, że <b>dwa różne</b> obiekty <code>Numerator</code> dzielą licznik: po <code>a.wydaj()</code> wywołanie <code>b.wydaj()</code> daje 2. Zadbaj o reset.', 'Write a test checking that <b>two different</b> <code>Numerator</code> objects share the counter: after <code>a.wydaj()</code> the call <code>b.wydaj()</code> gives 2. Take care of the reset.'),
          { 'Numerator.h': NUM_H, 'Numerator.cpp': NUM_CPP }, 'NumeratorTest.cpp', UT('NumeratorTest', [['Wydaj_DwaObiekty_DzielaLicznik', '\n']], { hdrs: ['Numerator.h'] }),
          UT('NumeratorTest', [['Wydaj_DwaObiekty_DzielaLicznik', 'Numerator::reset();\nNumerator a;\nNumerator b;\na.wydaj();\n@EQ(2, b.wydaj());']], { hdrs: ['Numerator.h'] }),
          [[T('pole nie jest wspólne (każdy obiekt liczy od 1)', 'the field is not shared (each object counts from 1)'), 'static int nastepny;\n', 'int nastepny = 1;\n', 'Numerator.h'], [T('wydaj nie zwiększa licznika', 'wydaj does not increment the counter'), 'return nastepny++;', 'return nastepny;', 'Numerator.h']],
          T('<code>Numerator::reset(); Numerator a; Numerator b; a.wydaj(); </code>i porównaj <code>b.wydaj()</code> z 2.', '<code>Numerator::reset(); Numerator a; Numerator b; a.wydaj(); </code>and compare <code>b.wydaj()</code> with 2.'), { need: [['reset\\s*\\(', 'Wywołaj Numerator::reset().', 'Call Numerator::reset().']] }),
        QZ(3, T('Jak najlepiej uniknąć problemów ze wspólnym stanem w testowanym kodzie?', 'What is the best way to avoid shared-state problems in the tested code?'), [T('Projektować klasy bez zmiennych globalnych i pól static – stan trzymać w obiektach', 'Design classes without global variables and static fields – keep state in objects'), T('Uruchamiać testy zawsze w tej samej kolejności', 'Always run the tests in the same order'), T('Pisać jeden duży test', 'Write one big test'), T('Wyłączyć testy, które przeszkadzają', 'Disable the tests that get in the way')], T('Stan w obiekcie jest świeży dla każdego testu – reset w przygotowaniu to tylko łatka na stan globalny.', 'State in an object is fresh for each test – a reset in the setup is only a patch for global state.')),
      ],
    },
  ],
});

// zadania praktyczne
const FIX2 = { fields: 'Koszyk koszyk;', init: 'koszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);' };
MORE('aaa', 0, [
  TESTS(1, T('Napisz test w stylu AAA: koszyk z jednym produktem za 9 zł ma sumę 9.', 'Write an AAA-style test: a basket with one product for 9 zł has the sum 9.'), { 'Koszyk.h': KOSZYK }, 'KoszykTest.cpp', KT2([['Suma_JedenProdukt_Zwraca9', '// Arrange\n\n// Act\n\n// Assert\n']]),
    KT2([['Suma_JedenProdukt_Zwraca9', '// Arrange\nKoszyk koszyk;\nkoszyk.dodaj("ser", 9);\n// Act\nint wynik = koszyk.suma();\n// Assert\n@EQ(9, wynik);']]),
    [KMUT[0], [T('suma zwraca 0', 'suma returns 0'), SUMA_BODY, 'return 0;'], [T('suma o 1 za duża', 'the sum 1 too big'), 'return s;', 'return s + 1;']],
    T('Arrange: koszyk i <code>dodaj("ser", 9)</code>; Act: <code>int wynik = koszyk.suma();</code>; Assert: porównaj z 9.', 'Arrange: a basket and <code>dodaj("ser", 9)</code>; Act: <code>int wynik = koszyk.suma();</code>; Assert: compare with 9.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>int najdrozszy() const</code> – najwyższa cena w koszyku (0 dla pustego).', 'The tests are ready. Add <code>int najdrozszy() const</code> to the <code>Koszyk</code> class – the highest price in the basket (0 for an empty one).'), { 'KoszykTest.cpp': KT2([['Najdrozszy_Pusty_Zwraca0', '// Arrange\nKoszyk koszyk;\n// Act\nint wynik = koszyk.najdrozszy();\n// Assert\n@EQ(0, wynik);'], ['Najdrozszy_TrzyProdukty_Zwraca12', '// Arrange\nKoszyk koszyk;\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("ser", 12);\nkoszyk.dodaj("mleko", 3);\n// Act\nint wynik = koszyk.najdrozszy();\n// Assert\n@EQ(12, wynik);']]) }, 'Koszyk.h', KOSZYK.replace('    int suma() const', '    // TODO: int najdrozszy() const\n\n    int suma() const'), KOSZYK.replace('    int suma() const', '    int najdrozszy() const\n    {\n        int m = 0;\n        for (int c : ceny)\n        {\n            if (c > m)\n            {\n                m = c;\n            }\n        }\n        return m;\n    }\n\n    int suma() const'), T('Pętla po <code>ceny</code> z maksimum startującym od 0.', 'A loop over <code>ceny</code> with a maximum starting at 0.')),
]);
MORE('aaa', 1, [
  TESTS(1, T(`Przygotowanie (${A.INIT}) dodaje chleb za 4 zł. Napisz test: po dodaniu masła za 6 zł suma wynosi 10.`, `The set-up (${A.INIT}) adds bread for 4 zł. Write a test: after adding butter for 6 zł the sum is 10.`), { 'Koszyk.h': KOSZYK }, 'KoszykTest.cpp', KT2([['Suma_PoDodaniuMasla_Zwraca10', '\n']], FIX),
    KT2([['Suma_PoDodaniuMasla_Zwraca10', 'koszyk.dodaj("maslo", 6);\n@EQ(10, koszyk.suma());']], FIX),
    [KMUT[0], [T('suma to ostatnia cena', 'the sum is the last price'), 's += c;', 's = c;']],
    T('Obiekt <code>koszyk</code> jest już przygotowany – dodaj masło i sprawdź sumę 4 + 6.', 'The <code>koszyk</code> object is already prepared – add butter and check the sum 4 + 6.')),
  TESTS(3, T('Przygotowanie dodaje chleb (4) i mleko (3). Napisz test <code>usun</code>: gdy w koszyku są <b>dwa</b> chleby, <code>usun("chleb")</code> usuwa tylko pierwszy.', 'The set-up adds bread (4) and milk (3). Write a test of <code>usun</code>: when the basket has <b>two</b> loaves, <code>usun("chleb")</code> removes only the first one.'), { 'Koszyk.h': KOSZYK2 }, 'KoszykTest.cpp', KT2([['Usun_DwaChleby_UsuwaPierwszy', '\n']], FIX2),
    KT2([['Usun_DwaChleby_UsuwaPierwszy', 'koszyk.dodaj("chleb", 5);\nkoszyk.usun("chleb");\n@EQ(2, koszyk.liczba());\n@EQ(8, koszyk.suma());']], FIX2),
    [[T('usuwa wszystkie pasujące', 'removes all matching ones'), '                ceny.erase(ceny.begin() + i);\n                return;', '                ceny.erase(ceny.begin() + i);'], [T('usuwa niepasujący', 'removes a non-matching one'), 'if (nazwy[i] == nazwa)', 'if (nazwy[i] != nazwa)'], [T('usuwa ostatni', 'removes the last one'), 'nazwy.erase(nazwy.begin() + i);\n                ceny.erase(ceny.begin() + i);', 'nazwy.pop_back();\n                ceny.pop_back();']],
    T('Dodaj drugi chleb (np. za 5), usuń „chleb” i sprawdź liczbę (2) oraz sumę (3 + 5 = 8) – po sumie poznasz, który chleb zniknął.', 'Add a second loaf (e.g. for 5), remove “chleb” and check the count (2) and the sum (3 + 5 = 8) – the sum tells which loaf disappeared.')),
]);
MORE('aaa', 2, [
  TESTS(2, T('Napisz test: <code>usun</code> produktu, którego nie ma w koszyku, niczego nie zmienia (koszyk tworzy sam test).', 'Write a test: <code>usun</code> of a product that is not in the basket changes nothing (the test creates the basket itself).'), { 'Koszyk.h': KOSZYK2 }, 'KoszykTest.cpp', KT2([['Usun_Nieistniejacy_BezZmian', '\n']]),
    KT2([['Usun_Nieistniejacy_BezZmian', 'Koszyk koszyk;\nkoszyk.dodaj("chleb", 4);\nkoszyk.dodaj("mleko", 3);\nkoszyk.usun("kawa");\n@EQ(2, koszyk.liczba());\n@EQ(7, koszyk.suma());']]),
    [[T('usuwa ostatni, gdy nie znajdzie', 'removes the last one when not found'), '                return;\n            }\n        }\n    }', '                return;\n            }\n        }\n        nazwy.pop_back();\n        ceny.pop_back();\n    }'], [T('czyści koszyk, gdy nie znajdzie', 'clears the basket when not found'), '                return;\n            }\n        }\n    }', '                return;\n            }\n        }\n        wyczysc();\n    }']],
    T('Koszyk z dwoma produktami, <code>usun("kawa")</code>, potem sprawdź liczbę i sumę – mają zostać bez zmian.', 'A basket with two products, <code>usun("kawa")</code>, then check the count and the sum – they must stay unchanged.')),
  IMPL(3, T(`Testy są gotowe (${A.INIT} woła <code>Numerator::reset()</code>). Dopisz w klasie <code>Numerator</code> metodę <code>static int podejrzyj()</code> – zwraca numer, który zostanie wydany jako następny, ale go nie zużywa.`, `The tests are ready (${A.INIT} calls <code>Numerator::reset()</code>). Add <code>static int podejrzyj()</code> to the <code>Numerator</code> class – it returns the number that will be issued next, but does not use it up.`), { 'Numerator.cpp': NUM_CPP, 'NumeratorTest.cpp': UT('NumeratorTest', [['Podejrzyj_NaStarcie_Zwraca1', '@EQ(1, Numerator::podejrzyj());'], ['Podejrzyj_NieZuzywaNumeru', 'Numerator n;\nNumerator::podejrzyj();\n@EQ(1, n.wydaj());'], ['Podejrzyj_PoWydaniu_Zwraca2', 'Numerator n;\nn.wydaj();\n@EQ(2, Numerator::podejrzyj());']], { hdrs: ['Numerator.h'], init: 'Numerator::reset();' }) }, 'Numerator.h', NUM_H.replace('    static void reset()', '    // TODO: static int podejrzyj()\n\n    static void reset()'), NUM_H.replace('    static void reset()', '    static int podejrzyj()\n    {\n        return nastepny;\n    }\n\n    static void reset()'), T('<code>return nastepny;</code> – bez <code>++</code>, żeby nie zmienić stanu wspólnego dla wszystkich obiektów.', '<code>return nastepny;</code> – without <code>++</code>, so the state shared by all objects does not change.')),
]);
