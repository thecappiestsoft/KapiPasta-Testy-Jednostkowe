// Dział 2: Wzorzec AAA (Arrange – Act – Assert)
const KOSZYK = c`class Koszyk:
    def __init__(self):
        self.produkty = []

    def dodaj(self, nazwa, cena):
        self.produkty.append((nazwa, cena))

    def liczba(self):
        return len(self.produkty)

    def suma(self):
        return sum(cena for nazwa, cena in self.produkty)
`;
const BRUTTO = c`def cena_brutto(netto, vat=23):
    return round(netto * (100 + vat) / 100, 2)
`;
const AAA_TEST = c`import unittest
from koszyk import Koszyk


class TestKoszyk(unittest.TestCase):
    def test_suma_dwoch_produktow_zwraca_ich_laczna_cene(self):
        # Arrange – przygotowanie
        koszyk = Koszyk()
        koszyk.dodaj('pomarańcze', 12)
        koszyk.dodaj('arbuz', 8)
        # Act – działanie
        wynik = koszyk.suma()
        # Assert – sprawdzenie
        self.assertEqual(wynik, 20)
`;

CH({
  id: 'aaa',
  icon: { strazak: '🚨', fotograf: '🎞️', nauczyciel: '📝' },
  name: { neutral: T('Wzorzec AAA', 'The AAA pattern'), strazak: T('Akcja w trzech krokach', 'A call-out in three steps'), fotograf: T('Kadr: ustaw, pstryk, oceń', 'Frame: set up, click, judge'), nauczyciel: T('Sprawdzian w trzech krokach', 'A test in three steps') },
  topic: T('Arrange – Act – Assert, setUp/tearDown, niezależne testy', 'Arrange – Act – Assert, setUp/tearDown, independent tests'),
  outcomes: T('Strukturyzuje każdą metodę testową na trzy etapy: przygotowanie danych, wywołanie metody, weryfikacja rezultatu.', 'Structures every test method into three stages: preparing the data, calling the method, verifying the result.'),
  lessons: [
    {
      id: 'py-aaa', title: T('Arrange – Act – Assert', 'Arrange – Act – Assert'),
      theory: T(`<p>Dobry test czyta się jak przepis w trzech krokach – to <b>wzorzec AAA</b>:</p>
${TABLE(['krok', 'co robimy', 'przykład'], [
  ['<b>Arrange</b> (przygotuj)', 'tworzymy obiekty i dane wejściowe', '<code>koszyk = Koszyk()</code>, <code>koszyk.dodaj(…)</code>'],
  ['<b>Act</b> (działaj)', 'wywołujemy <b>jedną</b> testowaną metodę', '<code>wynik = koszyk.suma()</code>'],
  ['<b>Assert</b> (sprawdź)', 'porównujemy wynik z oczekiwanym', '<code>self.assertEqual(wynik, 20)</code>'],
])}
${PRE(AAA_TEST)}
<p>Komentarze <code># Arrange</code>, <code># Act</code>, <code># Assert</code> nie są obowiązkowe, ale na egzaminie pokazują, że znasz wzorzec. Puste linie między krokami też pomagają.</p>
${EXAM('w poleceniu często pada: „Test powinien być zgodny ze wzorcem AAA” albo „opatrz kroki komentarzami”. Trzymaj kolejność: najpierw przygotowanie, potem JEDNO wywołanie, na końcu asercje.')}`,
      `<p>A good test reads like a three-step recipe – the <b>AAA pattern</b>:</p>
${TABLE(['step', 'what we do', 'example'], [
  ['<b>Arrange</b>', 'create objects and input data', '<code>koszyk = Koszyk()</code>, <code>koszyk.dodaj(…)</code>'],
  ['<b>Act</b>', 'call <b>one</b> tested method', '<code>wynik = koszyk.suma()</code>'],
  ['<b>Assert</b>', 'compare the result with the expected one', '<code>self.assertEqual(wynik, 20)</code>'],
])}
${PRE(AAA_TEST)}
<p>The comments <code># Arrange</code>, <code># Act</code>, <code># Assert</code> are optional, but at the exam they show you know the pattern. Blank lines between the steps help too.</p>
${EXAM('a task often says: “The test should follow the AAA pattern” or “mark the steps with comments”. Keep the order: preparation first, then ONE call, assertions at the end.')}`),
      ex: [
        EX({ 'koszyk.py': KOSZYK, 'test_koszyk.py': AAA_TEST }, T('Arrange przygotowuje koszyk, Act liczy sumę, Assert ją sprawdza.', 'Arrange prepares the cart, Act computes the sum, Assert checks it.'), { scene: { s: 'aaa', steps: [['Arrange', 'koszyk.dodaj(…)', 'dane'], ['Act', 'koszyk.suma()', 'jedno wywołanie'], ['Assert', 'assertEqual(wynik, 20)', 'werdykt']] } }),
      ],
      tasks: [
        QZ(1, T('Co oznacza litera <b>A</b> w środku skrótu AAA?', 'What does the middle <b>A</b> in AAA stand for?'), ['Act', 'Assert', 'Arrange', 'Analyze'], T('Arrange – Act – Assert: przygotuj, działaj, sprawdź.', 'Arrange – Act – Assert: prepare, act, check.')),
        QZ(1, T('W którym kroku AAA jest instrukcja <code>self.assertEqual(wynik, 20)</code>?', 'In which AAA step is <code>self.assertEqual(wynik, 20)</code>?'), ['Assert', 'Arrange', 'Act', T('W żadnym', 'None')], T('Asercja to weryfikacja wyniku – krok Assert.', 'An assertion verifies the result – the Assert step.')),
        QZ(1, T('W którym kroku tworzymy obiekt <code>Koszyk()</code> i dodajemy do niego produkty?', 'In which step do we create <code>Koszyk()</code> and add products?'), ['Arrange', 'Act', 'Assert', 'Annotate'], T('Przygotowanie obiektów i danych to Arrange.', 'Preparing objects and data is Arrange.')),
        FILL(1, T('Wpisz nazwy kroków wzorca w komentarzach.', 'Write the pattern step names in the comments.'), { 'koszyk.py': KOSZYK, 'test_koszyk.py': AAA_TEST.replace('# Arrange – przygotowanie', '# ___').replace('# Act – działanie', '# ___').replace('# Assert – sprawdzenie', '# ___') }, ['Arrange', 'Act', 'Assert'], T('Kolejność jest zawsze ta sama: Arrange, Act, Assert.', 'The order is always the same: Arrange, Act, Assert.')),
        FILL(1, T('Uzupełnij krok Act – wywołaj testowaną metodę i zapamiętaj wynik.', 'Complete the Act step – call the tested method and keep the result.'), { 'koszyk.py': KOSZYK, 'test_koszyk.py': AAA_TEST.replace('wynik = koszyk.suma()', 'wynik = koszyk.___()') }, ['suma'], T('Act to jedno wywołanie: <code>wynik = koszyk.suma()</code>.', 'Act is one call: <code>wynik = koszyk.suma()</code>.')),
        RES(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [
          ['test_pusty_koszyk_ma_sume_zero', 'koszyk = Koszyk()\nwynik = koszyk.suma()\nself.assertEqual(wynik, 0)'],
          ['test_liczba_po_dodaniu_trzech', "koszyk = Koszyk()\nfor p in ['a', 'b', 'c']:\n    koszyk.dodaj(p, 1)\nwynik = koszyk.liczba()\nself.assertEqual(wynik, 3)"],
          ['test_suma_po_dodaniu', "koszyk = Koszyk()\nkoszyk.dodaj('a', 5)\nkoszyk.dodaj('b', 5)\nwynik = koszyk.suma()\nself.assertEqual(wynik, 5)"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('Suma 5 + 5 to 10, a ostatni test oczekuje 5 – jest czerwony.', '5 + 5 is 10, but the last test expects 5 – it is red.')),
        BUG(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': c`import unittest
from koszyk import Koszyk


class TestKoszyk(unittest.TestCase):
    def test_liczba_produktow_po_dodaniu_dwoch(self):
        # Arrange
        koszyk.dodaj('chleb', 4)
        koszyk.dodaj('mleko', 3)
        # Act
        wynik = koszyk.liczba()
        # Assert
        self.assertEqual(wynik, 2)
` }, "koszyk.dodaj('chleb'", "        koszyk = Koszyk(); koszyk.dodaj('chleb', 4)", T('W kroku Arrange zabrakło utworzenia obiektu <code>koszyk = Koszyk()</code> – nazwa <code>koszyk</code> jest nieznana.', 'The Arrange step does not create <code>koszyk = Koszyk()</code> – the name <code>koszyk</code> is unknown.')),
        QZ(2, T('Który test łamie zasadę AAA?', 'Which test breaks the AAA rule?'), [
          T('Wywołuje dodaj(), sprawdza liczba(), potem znowu dodaj() i sprawdza suma()', 'Calls dodaj(), checks liczba(), then dodaj() again and checks suma()'),
          T('Tworzy koszyk, dodaje 2 produkty, liczy sumę, sprawdza wynik', 'Creates a cart, adds 2 products, computes the sum, checks it'),
          T('Tworzy pusty koszyk, liczy sumę, sprawdza, że to 0', 'Creates an empty cart, computes the sum, checks it is 0'),
          T('Ma komentarze # Arrange, # Act, # Assert i jedną asercję', 'Has # Arrange, # Act, # Assert comments and one assertion')],
          T('Przeplatanie działań i asercji (Act–Assert–Act–Assert) to tak naprawdę dwa testy w jednym. Lepiej je rozdzielić.', 'Interleaving actions and assertions (Act–Assert–Act–Assert) is really two tests in one. Better split them.')),
        TESTS(2, T('Napisz test metody <code>liczba()</code> w stylu AAA: koszyk z 3 produktami ma zwrócić 3. Oznacz kroki komentarzami.', 'Write an AAA test of <code>liczba()</code>: a cart with 3 products returns 3. Mark the steps with comments.'),
          { 'koszyk.py': KOSZYK }, 'test_koszyk.py', UT('from koszyk import Koszyk', 'TestKoszyk', [['test_liczba_trzech_produktow_zwraca_3', '# Arrange\n\n# Act\n\n# Assert\npass']], { main: false }),
          UT('from koszyk import Koszyk', 'TestKoszyk', [['test_liczba_trzech_produktow_zwraca_3', "# Arrange\nkoszyk = Koszyk()\nkoszyk.dodaj('a', 1)\nkoszyk.dodaj('b', 2)\nkoszyk.dodaj('c', 3)\n# Act\nwynik = koszyk.liczba()\n# Assert\nself.assertEqual(wynik, 3)"]], { main: false }),
          [[T('liczba() zawsze zwraca 0', 'liczba() always returns 0'), 'return len(self.produkty)', 'return 0'], [T('dodaj() nic nie zapisuje', 'dodaj() stores nothing'), 'self.produkty.append((nazwa, cena))', 'pass'], [T('liczba() liczy o jeden za mało', 'liczba() counts one too few'), 'return len(self.produkty)', 'return len(self.produkty) - 1']],
          T('Arrange: utwórz koszyk i dodaj 3 produkty. Act: <code>wynik = koszyk.liczba()</code>. Assert: <code>self.assertEqual(wynik, 3)</code>.', 'Arrange: create the cart and add 3 products. Act: <code>wynik = koszyk.liczba()</code>. Assert: <code>self.assertEqual(wynik, 3)</code>.'),
          { need: [['#\\s*Arrange', 'Oznacz krok # Arrange.', 'Mark the # Arrange step.'], ['#\\s*Act', 'Oznacz krok # Act.', 'Mark the # Act step.'], ['#\\s*Assert', 'Oznacz krok # Assert.', 'Mark the # Assert step.']] }),
        TESTS(2, T('Funkcja <code>cena_brutto(netto, vat=23)</code> dolicza VAT. Napisz w stylu AAA dwa testy: 100 zł netto daje 123.0, a 50 zł z VAT 8% daje 54.0.', '<code>cena_brutto(netto, vat=23)</code> adds VAT. Write two AAA tests: 100 net gives 123.0 and 50 with 8% VAT gives 54.0.'),
          { 'ceny.py': BRUTTO }, 'test_ceny.py', 'import unittest\nfrom ceny import cena_brutto\n\n\nclass TestCenaBrutto(unittest.TestCase):\n    pass\n',
          UT('from ceny import cena_brutto', 'TestCenaBrutto', [['test_domyslny_vat_23', '# Arrange\nnetto = 100\n# Act\nwynik = cena_brutto(netto)\n# Assert\nself.assertEqual(wynik, 123.0)'], ['test_vat_8_procent', '# Arrange\nnetto, vat = 50, 8\n# Act\nwynik = cena_brutto(netto, vat)\n# Assert\nself.assertEqual(wynik, 54.0)']], { main: false }),
          [[T('ignoruje parametr vat', 'ignores the vat parameter'), '(100 + vat)', '(100 + 23)'], [T('domyślny VAT 22', 'default VAT 22'), 'vat=23', 'vat=22'], [T('odejmuje VAT', 'subtracts VAT'), '(100 + vat)', '(100 - vat)']],
          T('Jeden test bez drugiego argumentu (domyślne 23%), drugi z <code>vat=8</code>.', 'One test without the second argument (default 23%), the other with <code>vat=8</code>.'), { min: 2 }),
        QZ(3, T('Dlaczego w kroku <b>Act</b> powinno być tylko jedno wywołanie testowanej metody?', 'Why should the <b>Act</b> step contain only one call of the tested method?'), [
          T('Bo gdy test zrobi się czerwony, od razu wiadomo, które zachowanie zawiodło', 'Because when the test turns red, you know straight away which behaviour failed'),
          T('Bo unittest nie pozwala wywołać dwóch metod w jednym teście', 'Because unittest does not allow two method calls in one test'),
          T('Bo testy z wieloma wywołaniami działają wolniej niż kilka osobnych testów', 'Because tests with many calls are slower than several separate tests'),
          T('Bo asercja może sprawdzić tylko ostatnie wywołanie', 'Because an assertion can only check the last call')],
          T('Python na to pozwala, ale test sprawdzający jedno zachowanie daje jasną diagnozę: nazwa czerwonego testu mówi, co się zepsuło.', 'Python allows it, but a test that checks one behaviour gives a clear diagnosis: the name of the red test says what broke.')),
        BUG(3, { 'ceny.py': BRUTTO, 'test_ceny.py': UT('from ceny import cena_brutto', 'TestCenaBrutto', [['test_cena_200_z_vat_23', '# Arrange\nnetto = 200\n# Act\nwynik = cena_brutto(netto)\n# Assert\nself.assertEqual(wynik, 223.0)']]) }, 'self.assertEqual(wynik, 223.0)', '        self.assertEqual(wynik, 246.0)', T('200 zł + 23% VAT = 246 zł. Błąd jest w kroku Assert (zła wartość oczekiwana), nie w programie.', '200 + 23% VAT = 246. The bug is in the Assert step (wrong expected value), not in the program.'), { noerr: true }),
        IMPL(3, T('Testy w stylu AAA opisują metodę <code>Koszyk.najdrozszy()</code>: zwraca nazwę najdroższego produktu, a dla pustego koszyka – <code>None</code>. Dopisz ją do klasy.', 'AAA tests describe <code>Koszyk.najdrozszy()</code>: it returns the name of the most expensive product and <code>None</code> for an empty cart. Add it to the class.'),
          { 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestNajdrozszy', [['test_najdrozszy_z_trzech', "# Arrange\nk = Koszyk()\nk.dodaj('jabłko', 2)\nk.dodaj('arbuz', 9)\nk.dodaj('banan', 3)\n# Act\nwynik = k.najdrozszy()\n# Assert\nself.assertEqual(wynik, 'arbuz')"], ['test_pusty_koszyk_zwraca_none', '# Arrange\nk = Koszyk()\n# Act\nwynik = k.najdrozszy()\n# Assert\nself.assertIsNone(wynik)']]) }, 'koszyk.py', KOSZYK + '\n    def najdrozszy(self):\n        pass\n',
          KOSZYK + '\n    def najdrozszy(self):\n        if not self.produkty:\n            return None\n        return max(self.produkty, key=lambda p: p[1])[0]\n',
          T('Pusta lista → <code>None</code>. Inaczej: <code>max(self.produkty, key=lambda p: p[1])[0]</code>.', 'Empty list → <code>None</code>. Otherwise: <code>max(self.produkty, key=lambda p: p[1])[0]</code>.')),
      ],
    },
    {
      id: 'py-setup', title: T('setUp i tearDown – wspólne przygotowanie', 'setUp and tearDown – shared preparation'),
      theory: T(`<p>Gdy kilka testów zaczyna się tak samo (ten sam obiekt, te same dane), krok <b>Arrange</b> można przenieść do metody <code>setUp</code>. <code>unittest</code> wywołuje ją <b>przed każdym</b> testem osobno – każdy test dostaje świeży obiekt.</p>
${PRE(`class TestKoszyk(unittest.TestCase):
    def setUp(self):                 # przed KAŻDYM testem
        self.koszyk = Koszyk()
        self.koszyk.dodaj('chleb', 4)

    def tearDown(self):              # po KAŻDYM teście (sprzątanie)
        self.koszyk = None

    def test_liczba(self):
        self.assertEqual(self.koszyk.liczba(), 1)

    def test_suma_po_dodaniu(self):
        self.koszyk.dodaj('mleko', 3)
        self.assertEqual(self.koszyk.suma(), 7)`)}
<p>Obiekt z <code>setUp</code> zapisujemy w <code>self.</code> – wtedy widzą go metody testowe. <code>tearDown</code> przydaje się do sprzątania: zamknięcia pliku, usunięcia plików tymczasowych.</p>
${TIP('Nazwy są ważne: <code>setUp</code> i <code>tearDown</code> – z wielką literą U i D. <code>setup</code> (małe u) to zwykła metoda, której nikt nie wywoła!')}`,
      `<p>When several tests start the same way (the same object, the same data), the <b>Arrange</b> step can move into <code>setUp</code>. <code>unittest</code> calls it <b>before every</b> test separately – each test gets a fresh object.</p>
${PRE(`class TestKoszyk(unittest.TestCase):
    def setUp(self):                 # before EVERY test
        self.koszyk = Koszyk()
        self.koszyk.dodaj('chleb', 4)

    def tearDown(self):              # after EVERY test (cleanup)
        self.koszyk = None

    def test_liczba(self):
        self.assertEqual(self.koszyk.liczba(), 1)

    def test_suma_po_dodaniu(self):
        self.koszyk.dodaj('mleko', 3)
        self.assertEqual(self.koszyk.suma(), 7)`)}
<p>The object from <code>setUp</code> is stored in <code>self.</code> – then the test methods can see it. <code>tearDown</code> is useful for cleanup: closing a file, removing temporary files.</p>
${TIP('Names matter: <code>setUp</code> and <code>tearDown</code> – with capital U and D. <code>setup</code> (lower-case u) is an ordinary method nobody calls!')}`),
      more: T(`<p>Są też <code>setUpClass</code> / <code>tearDownClass</code> (z dekoratorem <code>@classmethod</code>) – wykonywane <b>raz</b> dla całej klasy, np. do kosztownego przygotowania danych tylko do odczytu. W pytest odpowiednikiem <code>setUp</code> są <b>fixtures</b> (<code>@pytest.fixture</code>).</p>`, `<p>There are also <code>setUpClass</code> / <code>tearDownClass</code> (with <code>@classmethod</code>) – run <b>once</b> for the whole class, e.g. for expensive read-only data. In pytest the equivalent of <code>setUp</code> is a <b>fixture</b> (<code>@pytest.fixture</code>).</p>`),
      ex: [
        EX({ 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_liczba', 'self.assertEqual(self.koszyk.liczba(), 1)'], ['test_suma_po_dodaniu', "self.koszyk.dodaj('mleko', 3)\nself.assertEqual(self.koszyk.suma(), 7)"], ['test_liczba_nadal_jeden', 'self.assertEqual(self.koszyk.liczba(), 1)']], { setup: "self.koszyk = Koszyk()\nself.koszyk.dodaj('chleb', 4)" }) }, T('Trzeci test widzi 1 produkt – setUp daje każdemu testowi świeży koszyk.', 'The third test sees 1 product – setUp gives every test a fresh cart.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy <code>unittest</code> wywołuje metodę <code>setUp</code>?', 'When does <code>unittest</code> call <code>setUp</code>?'), [T('Przed każdym testem', 'Before every test'), T('Raz przed wszystkimi testami', 'Once before all tests'), T('Po każdym teście', 'After every test'), T('Tylko gdy test jest czerwony', 'Only when a test is red')], T('<code>setUp</code> działa przed każdą metodą testową – dzięki temu testy są od siebie niezależne.', '<code>setUp</code> runs before every test method – that keeps the tests independent.')),
        QZ(1, T('Do czego służy <code>tearDown</code>?', 'What is <code>tearDown</code> for?'), [T('Do sprzątania po każdym teście', 'Cleaning up after every test'), T('Do usuwania nieudanych testów', 'Deleting failed tests'), T('Do zatrzymania wszystkich testów', 'Stopping all tests'), T('Do przygotowania danych', 'Preparing data')], T('<code>tearDown</code> wykonuje się po każdym teście, np. zamyka pliki i usuwa dane tymczasowe.', '<code>tearDown</code> runs after every test, e.g. closing files and removing temporary data.')),
        FILL(1, T('Uzupełnij nazwę metody przygotowującej obiekt przed każdym testem.', 'Complete the name of the method preparing the object before every test.'), { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty', 'self.assertEqual(self.koszyk.liczba(), 0)']], { setup: 'self.koszyk = Koszyk()' }).replace('def setUp', 'def ___') }, ['setUp'], T('Dokładnie <code>setUp</code> – wielkość liter ma znaczenie.', 'Exactly <code>setUp</code> – letter case matters.')),
        FILL(1, T('Zapisz koszyk tak, żeby metody testowe go widziały.', 'Store the cart so the test methods can see it.'), { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty', 'self.assertEqual(self.koszyk.liczba(), 0)']], { setup: '___.koszyk = Koszyk()' }) }, ['self'], T('Atrybut <code>self.koszyk</code> jest dostępny we wszystkich metodach obiektu testowego.', 'The attribute <code>self.koszyk</code> is available in all methods of the test object.')),
        BUG(1, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty', 'self.assertEqual(self.koszyk.liczba(), 0)'], ['test_jeden', "self.koszyk.dodaj('a', 1)\nself.assertEqual(self.koszyk.liczba(), 1)"]], { setup: 'self.koszyk = Koszyk()' }).replace('def setUp', 'def setup') }, 'def setup', '    def setUp(self):', T('<code>setup</code> z małym „u” nie jest wywoływana przez unittest, więc <code>self.koszyk</code> nie istnieje (<code>AttributeError</code>). Wskaż linię z nazwą metody.', '<code>setup</code> with a lower-case “u” is not called by unittest, so <code>self.koszyk</code> does not exist (<code>AttributeError</code>). Point at the method name line.'), { cause: true }),
        RES(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_a_dodaj_dwa', "self.koszyk.dodaj('x', 1)\nself.koszyk.dodaj('y', 1)\nself.assertEqual(self.koszyk.liczba(), 2)"], ['test_b_dodaj_jeden', "self.koszyk.dodaj('z', 1)\nself.assertEqual(self.koszyk.liczba(), 3)"]], { setup: 'self.koszyk = Koszyk()' }) }, [[1, 1], [2, 0], [0, 2], [1, 0]],
          T('Drugi test dostaje NOWY koszyk z setUp – po dodaniu jednego produktu liczba to 1, nie 3. Testy nie dzielą stanu.', 'The second test gets a NEW cart from setUp – after one product the count is 1, not 3. Tests do not share state.')),
        NUM(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty', 'self.assertEqual(self.koszyk.liczba(), 0)'], ['pomocnik_dodaj', "self.koszyk.dodaj('a', 1)"], ['test_suma_pusta', 'self.assertEqual(self.koszyk.suma(), 0)']], { setup: 'self.koszyk = Koszyk()', teardown: 'self.koszyk = None' }) }, [2, 3, 4, 5],
          T('Testy to tylko metody zaczynające się od <code>test</code>: dwie. <code>setUp</code>, <code>tearDown</code> i <code>pomocnik_dodaj</code> nie są testami.', 'Only methods starting with <code>test</code> are tests: two. <code>setUp</code>, <code>tearDown</code> and <code>pomocnik_dodaj</code> are not tests.')),
        WHICH(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_liczba', 'self.assertEqual(self.koszyk.liczba(), 2)'], ['test_suma', 'self.assertEqual(self.koszyk.suma(), 10)'], ['test_suma_po_dodaniu', "self.koszyk.dodaj('c', 5)\nself.assertEqual(self.koszyk.suma(), 13)"]], { setup: "self.koszyk = Koszyk()\nself.koszyk.dodaj('a', 3)\nself.koszyk.dodaj('b', 5)" }) }, ['test_suma', 'test_suma_po_dodaniu', 'test_liczba', '—'],
          T('setUp dodaje 3 + 5 = 8, więc <code>test_suma</code> (oczekuje 10) jest czerwony. Po dodaniu 5: 8 + 5 = 13 – zielony.', 'setUp adds 3 + 5 = 8, so <code>test_suma</code> (expects 10) is red. After adding 5: 8 + 5 = 13 – green.')),
        QZ(2, T('Klasa ma <code>setUp</code> i 4 testy. Ile razy wykona się <code>setUp</code> podczas jednego uruchomienia?', 'A class has <code>setUp</code> and 4 tests. How many times does <code>setUp</code> run in one run?'), ['4', '1', '0', '5'], T('Raz przed każdym testem – 4 razy.', 'Once before every test – 4 times.')),
        BUG(3, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty_koszyk', 'self.assertEqual(self.koszyk.liczba(), 0)']], { setup: 'koszyk = Koszyk()' }) }, 'koszyk = Koszyk()', '        self.koszyk = Koszyk()', T('W <code>setUp</code> koszyk jest zmienną lokalną – znika po wyjściu z metody. Trzeba zapisać go jako <code>self.koszyk</code>.', 'In <code>setUp</code> the cart is a local variable – it disappears when the method ends. Store it as <code>self.koszyk</code>.'), { cause: true }),
        TESTS(2, T('Przenieś wspólne przygotowanie do <code>setUp</code>: koszyk z produktem „arbuz” za 10 zł. Napisz 2 testy: liczba = 1 i suma = 10.', 'Move the shared preparation to <code>setUp</code>: a cart with “arbuz” for 10. Write 2 tests: count = 1 and sum = 10.'),
          { 'koszyk.py': KOSZYK }, 'test_koszyk.py', 'import unittest\nfrom koszyk import Koszyk\n\n\nclass TestKoszyk(unittest.TestCase):\n    def setUp(self):\n        pass\n',
          UT('from koszyk import Koszyk', 'TestKoszyk', [['test_liczba_jeden', 'self.assertEqual(self.koszyk.liczba(), 1)'], ['test_suma_dziesiec', 'self.assertEqual(self.koszyk.suma(), 10)']], { setup: "self.koszyk = Koszyk()\nself.koszyk.dodaj('arbuz', 10)", main: false }),
          [[T('suma zawsze 0', 'sum always 0'), 'return sum(cena for nazwa, cena in self.produkty)', 'return 0'], [T('liczba podwojona', 'count doubled'), 'return len(self.produkty)', 'return 2 * len(self.produkty)']],
          T('W <code>setUp</code>: <code>self.koszyk = Koszyk()</code> i <code>self.koszyk.dodaj("arbuz", 10)</code>.', 'In <code>setUp</code>: <code>self.koszyk = Koszyk()</code> and <code>self.koszyk.dodaj("arbuz", 10)</code>.'), { min: 2, need: [['def setUp', 'Użyj metody setUp.', 'Use setUp.']] }),
        QZ(3, T('Co jest lepsze do przygotowania <b>dużego pliku z danymi tylko do odczytu</b>, wspólnego dla 50 testów?', 'What is better for preparing a <b>large read-only data file</b> shared by 50 tests?'), ['setUpClass', 'setUp', 'tearDown', T('kod poza klasą testów, wykonywany przy imporcie', 'code outside the test class, run on import')], T('<code>setUpClass</code> (z <code>@classmethod</code>) wykona się raz dla klasy. Przy danych tylko do odczytu nie ma ryzyka, że testy zepsują je sobie nawzajem.', '<code>setUpClass</code> (with <code>@classmethod</code>) runs once per class. With read-only data there is no risk that tests spoil it for each other.')),
        FILL(3, T('Dane tylko do odczytu przygotuj <b>raz</b> dla całej klasy. Uzupełnij dekorator.', 'Prepare read-only data <b>once</b> for the whole class. Complete the decorator.'), { 'test_dane.py': c`import unittest


class TestDane(unittest.TestCase):
    @___
    def setUpClass(cls):
        cls.oceny = [5, 4, 6, 3]

    def test_liczba_ocen(self):
        self.assertEqual(len(self.oceny), 4)

    def test_najlepsza_ocena(self):
        self.assertEqual(max(self.oceny), 6)
` }, ['classmethod'], T('<code>setUpClass</code> to metoda klasy – wymaga dekoratora <code>@classmethod</code> i parametru <code>cls</code>.', '<code>setUpClass</code> is a class method – it needs <code>@classmethod</code> and a <code>cls</code> parameter.')),
        OUT(3, { 'main.py': c`import unittest


class TestKolejnosc(unittest.TestCase):
    def setUp(self):
        print('setUp')

    def tearDown(self):
        print('tearDown')

    def test_b(self):
        print('test_b')

    def test_a(self):
        print('test_a')


suite = unittest.TestLoader().loadTestsFromTestCase(TestKolejnosc)
unittest.TextTestRunner(stream=open('log.txt', 'w')).run(suite)
` }, [ 'setUp\ntest_a\ntearDown\nsetUp\ntest_b\ntearDown', 'setUp\ntest_b\ntearDown\nsetUp\ntest_a\ntearDown', 'setUp\ntest_a\ntest_b\ntearDown', 'test_a\ntest_b'],
          T('unittest uruchamia testy w kolejności alfabetycznej nazw (test_a przed test_b), a setUp/tearDown otaczają KAŻDY test.', 'unittest runs tests in alphabetical order of names (test_a before test_b), and setUp/tearDown wrap EVERY test.')),
      ],
    },
    {
      id: 'py-niezalezne', title: T('Jeden test – jedno zachowanie', 'One test – one behaviour'),
      theory: T(`<p>Dobre testy jednostkowe są:</p>
<ul><li><b>Małe</b> – sprawdzają <b>jedno</b> zachowanie (jeden scenariusz). Nazwa mówi, jakie.</li>
<li><b>Niezależne</b> – nie korzystają z wyników innych testów i działają w dowolnej kolejności.</li>
<li><b>Powtarzalne</b> – za każdym razem dają ten sam wynik (bez losowości, bez „dzisiejszej daty”, bez internetu).</li>
<li><b>Szybkie</b> – setki testów w sekundę.</li></ul>
${PRE(`# ŹLE: jeden test sprawdza trzy różne rzeczy
def test_koszyk(self):
    k = Koszyk()
    self.assertEqual(k.suma(), 0)
    k.dodaj('a', 5)
    self.assertEqual(k.liczba(), 1)
    self.assertEqual(k.suma(), 5)

# DOBRZE: trzy małe testy, każdy z jasną nazwą
def test_pusty_koszyk_ma_sume_zero(self): ...
def test_dodanie_produktu_zwieksza_liczbe(self): ...
def test_suma_jednego_produktu_to_jego_cena(self): ...`)}
<p>Kilka asercji w jednym teście jest w porządku, gdy sprawdzają <b>ten sam wynik</b> (np. pola jednego obiektu po jednej operacji). Źle jest, gdy przeplatamy kolejne działania z asercjami.</p>
${TIP('Gdy pierwsza asercja w teście nie przejdzie, kolejne się <b>nie wykonają</b> – nie dowiesz się, czy reszta działa.')}`,
      `<p>Good unit tests are:</p>
<ul><li><b>Small</b> – they check <b>one</b> behaviour (one scenario). The name says which.</li>
<li><b>Independent</b> – they do not use results of other tests and work in any order.</li>
<li><b>Repeatable</b> – the same result every time (no randomness, no “today’s date”, no internet).</li>
<li><b>Fast</b> – hundreds of tests per second.</li></ul>
${PRE(`# BAD: one test checks three different things
def test_koszyk(self):
    k = Koszyk()
    self.assertEqual(k.suma(), 0)
    k.dodaj('a', 5)
    self.assertEqual(k.liczba(), 1)
    self.assertEqual(k.suma(), 5)

# GOOD: three small tests, each with a clear name
def test_pusty_koszyk_ma_sume_zero(self): ...
def test_dodanie_produktu_zwieksza_liczbe(self): ...
def test_suma_jednego_produktu_to_jego_cena(self): ...`)}
<p>Several assertions in one test are fine when they check <b>the same result</b> (e.g. fields of one object after one operation). It is bad to interleave further actions with assertions.</p>
${TIP('When the first assertion in a test fails, the next ones <b>do not run</b> – you will not learn whether the rest works.')}`),
      ex: [
        EX({ 'koszyk.py': KOSZYK.replace('return sum(cena for nazwa, cena in self.produkty)', 'return sum(cena for nazwa, cena in self.produkty[1:])'), 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty_koszyk_ma_sume_zero', 'self.assertEqual(Koszyk().suma(), 0)'], ['test_dodanie_produktu_zwieksza_liczbe', "k = Koszyk()\nk.dodaj('a', 5)\nself.assertEqual(k.liczba(), 1)"], ['test_suma_jednego_produktu_to_jego_cena', "k = Koszyk()\nk.dodaj('a', 5)\nself.assertEqual(k.suma(), 5)"]]) }, T('Błąd w suma() pomija pierwszy produkt – czerwony jest dokładnie jeden test, a jego nazwa mówi, co nie działa.', 'A bug in suma() skips the first product – exactly one test is red and its name says what does not work.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która cecha opisuje dobry test jednostkowy?', 'Which property describes a good unit test?'), [T('Sprawdza jedno zachowanie i nie zależy od innych testów', 'It checks one behaviour and does not depend on other tests'), T('Sprawdza cały program naraz', 'It checks the whole program at once'), T('Musi być uruchamiany po teście, który przygotował dane', 'It must run after the test that prepared the data'), T('Za każdym razem losuje inne dane', 'It draws different data every time')], T('Małe, niezależne, powtarzalne i szybkie – to cechy dobrego testu jednostkowego.', 'Small, independent, repeatable and fast – the properties of a good unit test.')),
        QZ(1, T('Test ma trzy asercje. Pierwsza nie przechodzi. Co z pozostałymi dwiema?', 'A test has three assertions. The first one fails. What about the other two?'), [T('Nie wykonają się – test kończy się na pierwszej nieudanej asercji', 'They will not run – the test stops at the first failed assertion'), T('Wykonają się normalnie', 'They run normally'), T('Wykonają się w następnym uruchomieniu', 'They run on the next run'), T('Zostaną oznaczone jako zielone', 'They will be marked green')], T('Nieudana asercja rzuca <code>AssertionError</code> i przerywa metodę testową.', 'A failed assertion raises <code>AssertionError</code> and stops the test method.')),
        QZ(1, T('Która nazwa testu najlepiej mówi, co jest sprawdzane?', 'Which test name best says what is checked?'), ['test_pusty_koszyk_ma_sume_zero', 'test1', 'test_koszyk', 'test_sprawdz'], T('Nazwa opisuje scenariusz i oczekiwany wynik – czerwony test od razu mówi, co się zepsuło.', 'The name describes the scenario and the expected result – a red test immediately says what broke.')),
        RES(1, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_wszystko', "k = Koszyk()\nself.assertEqual(k.liczba(), 1)\nk.dodaj('a', 2)\nself.assertEqual(k.suma(), 2)"]]) }, [[0, 1], [1, 0], [1, 1], [2, 0]],
          T('Pusty koszyk ma 0 produktów, więc pierwsza asercja (oczekuje 1) przerywa test – cały test jest czerwony, mimo że suma działa.', 'An empty cart has 0 products, so the first assertion (expects 1) stops the test – the whole test is red even though the sum works.')),
        FILL(1, T('Rozdziel testy: uzupełnij nazwę drugiego testu, żeby unittest go uruchomił.', 'Split the tests: complete the second test name so unittest runs it.'), { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty_koszyk_ma_sume_zero', 'self.assertEqual(Koszyk().suma(), 0)'], ['___dodanie_zwieksza_liczbe', "k = Koszyk()\nk.dodaj('a', 1)\nself.assertEqual(k.liczba(), 1)"]]) }, ['test_'], T('Metoda testowa musi zaczynać się od <code>test</code>.', 'A test method must start with <code>test</code>.')),
        QZ(2, T('Dlaczego test, który korzysta z obiektu zmienionego przez poprzedni test, jest zły?', 'Why is a test that uses an object changed by a previous test bad?'), [T('Wynik zależy od kolejności testów – uruchomiony sam może dać inny wynik', 'Its result depends on the order of the tests – run alone it may give a different result'), T('Bo unittest zabrania korzystania z obiektów', 'Because unittest forbids using objects'), T('Bo zawsze będzie czerwony', 'Because it will always be red'), T('Bo trwa dłużej', 'Because it takes longer')], T('Testy powinny działać w dowolnej kolejności i pojedynczo. Wspólny, zmieniany stan to źródło „losowo” czerwonych testów.', 'Tests should work in any order and one by one. Shared, changing state is a source of “randomly” red tests.')),
        WHICH(2, { 'licznik.py': c`odwiedziny = []


def odwiedz(kto):
    odwiedziny.append(kto)
    return len(odwiedziny)
`, 'test_licznik.py': UT('from licznik import odwiedz', 'TestOdwiedz', [['test_a_pierwsza_wizyta', "self.assertEqual(odwiedz('Ola'), 1)"], ['test_b_kolejna_pierwsza_wizyta', "self.assertEqual(odwiedz('Ala'), 1)"]]) }, ['test_b_kolejna_pierwsza_wizyta', 'test_a_pierwsza_wizyta', 'test_a_pierwsza_wizyta, test_b_kolejna_pierwsza_wizyta', '—'],
          T('Lista <code>odwiedziny</code> jest wspólna dla modułu – drugi test dostaje 2, nie 1. Testy zależą od siebie przez globalny stan.', 'The <code>odwiedziny</code> list is shared by the module – the second test gets 2, not 1. The tests depend on each other through global state.')),
        BUG(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': c`import unittest
from koszyk import Koszyk

wspolny = Koszyk()


class TestKoszyk(unittest.TestCase):
    def test_a_dodaj(self):
        wspolny.dodaj('a', 5)
        self.assertEqual(wspolny.liczba(), 1)

    def test_b_pusty_ma_sume_zero(self):
        self.assertEqual(wspolny.suma(), 0)
` }, 'wspolny.suma()', '        self.assertEqual(Koszyk().suma(), 0)', T('<code>test_b</code> korzysta z koszyka zmienionego przez <code>test_a</code>. Test pustego koszyka powinien tworzyć własny, nowy koszyk.', '<code>test_b</code> uses the cart changed by <code>test_a</code>. The empty-cart test should create its own new cart.'), { noerr: true }),
        RES(2, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_po_jednej_operacji', "k = Koszyk()\nk.dodaj('a', 4)\nself.assertEqual(k.liczba(), 1)\nself.assertEqual(k.suma(), 4)\nself.assertEqual(k.produkty, [('a', 4)])"]]) }, [[1, 0], [0, 1], [3, 0], [2, 1]],
          T('Trzy asercje sprawdzają ten sam stan po jednej operacji – to jeden zielony test.', 'Three assertions check the same state after one operation – one green test.')),
        TESTS(2, T('Napisz 3 OSOBNE testy klasy <code>Koszyk</code>: pusty koszyk ma sumę 0; po dodaniu produktu liczba to 1; suma dwóch produktów to suma ich cen.', 'Write 3 SEPARATE tests of <code>Koszyk</code>: an empty cart has sum 0; after adding a product the count is 1; the sum of two products is the sum of their prices.'),
          { 'koszyk.py': KOSZYK }, 'test_koszyk.py', 'import unittest\nfrom koszyk import Koszyk\n\n\nclass TestKoszyk(unittest.TestCase):\n    def test_wszystko(self):\n        k = Koszyk()\n        self.assertEqual(k.suma(), 0)\n',
          UT('from koszyk import Koszyk', 'TestKoszyk', [['test_pusty_koszyk_ma_sume_zero', 'self.assertEqual(Koszyk().suma(), 0)'], ['test_po_dodaniu_liczba_to_jeden', "k = Koszyk()\nk.dodaj('a', 2)\nself.assertEqual(k.liczba(), 1)"], ['test_suma_dwoch_produktow', "k = Koszyk()\nk.dodaj('a', 2)\nk.dodaj('b', 3)\nself.assertEqual(k.suma(), 5)"]], { main: false }),
          [[T('suma pomija pierwszy produkt', 'sum skips the first product'), 'for nazwa, cena in self.produkty)', 'for nazwa, cena in self.produkty[1:])'], [T('liczba zawsze 0', 'count always 0'), 'return len(self.produkty)', 'return 0'], [T('suma bierze tylko ostatni produkt', 'sum uses only the last product'), 'return sum(cena for nazwa, cena in self.produkty)', 'return self.produkty[-1][1] if self.produkty else 0']],
          T('Trzy metody <code>test_…</code>, każda tworzy własny <code>Koszyk()</code>.', 'Three <code>test_…</code> methods, each creating its own <code>Koszyk()</code>.'), { min: 3 }),
        QZ(3, T('Dlaczego testu nie powinno się opierać na <code>date.today()</code> albo <code>random.randint()</code> bez kontroli?', 'Why should a test not rely on <code>date.today()</code> or <code>random.randint()</code> without control?'), [T('Bo test przestaje być powtarzalny – jutro albo przy innym losowaniu może dać inny wynik', 'Because the test stops being repeatable – tomorrow or with another draw it may give a different result'), T('Bo te funkcje nie działają w testach', 'Because these functions do not work in tests'), T('Bo unittest je blokuje', 'Because unittest blocks them'), T('Bo są wolne', 'Because they are slow')], T('Powtarzalność: datę podajemy jako parametr, a losowość kontrolujemy ziarnem lub sprawdzaniem zakresu (działy 12 i 13).', 'Repeatability: we pass the date as a parameter and control randomness with a seed or range checks (chapters 12 and 13).')),
        WHICH(3, { 'koszyk.py': KOSZYK, 'test_koszyk.py': UT('from koszyk import Koszyk', 'TestKoszyk', [['test_a_dodaj_trzy', "for i in range(3):\n    self.k.dodaj(str(i), 1)\nself.assertEqual(self.k.liczba(), 3)"], ['test_b_suma', 'self.assertEqual(self.k.suma(), 3)']], { extra: '', setup: 'pass' }).replace('    def setUp(self):\n        pass\n', '    k = Koszyk()\n') }, ['—', 'test_b_suma', 'test_a_dodaj_trzy', 'test_a_dodaj_trzy, test_b_suma'],
          T('Uwaga: <code>k = Koszyk()</code> jest atrybutem KLASY – wspólnym dla obu testów. test_a dodaje 3 produkty, a test_b (uruchomiony później) widzi sumę 3. Oba zielone – ale tylko przypadkiem! Uruchom sam test_b, a będzie czerwony.', 'Watch out: <code>k = Koszyk()</code> is a CLASS attribute – shared by both tests. test_a adds 3 products and test_b (run later) sees sum 3. Both green – but only by accident! Run test_b alone and it is red.')),
        TESTS(3, T('Moduł <code>bilet.py</code> liczy cenę biletu: 20 zł, dzieci (do 12 lat) połowa ceny, seniorzy (od 65 lat) 30% zniżki. Napisz osobny test dla każdej grupy i dla obu granic (12 i 65).', '<code>bilet.py</code> computes a ticket price: 20, children (up to 12) half price, seniors (65+) 30% off. Write a separate test for every group and for both limits (12 and 65).'),
          { 'bilet.py': c`def cena_biletu(wiek):
    if wiek <= 12:
        return 10.0
    if wiek >= 65:
        return 14.0
    return 20.0
` }, 'test_bilet.py', 'import unittest\nfrom bilet import cena_biletu\n',
          UT('from bilet import cena_biletu', 'TestCenaBiletu', [['test_dziecko_8_lat_placi_10', 'self.assertEqual(cena_biletu(8), 10.0)'], ['test_dziecko_12_lat_placi_10', 'self.assertEqual(cena_biletu(12), 10.0)'], ['test_dorosly_30_lat_placi_20', 'self.assertEqual(cena_biletu(30), 20.0)'], ['test_senior_65_lat_placi_14', 'self.assertEqual(cena_biletu(65), 14.0)'], ['test_13_lat_placi_20', 'self.assertEqual(cena_biletu(13), 20.0)'], ['test_64_lata_placi_20', 'self.assertEqual(cena_biletu(64), 20.0)']], { main: false }),
          [[T('granica dziecka < zamiast <=', 'child limit < instead of <='), 'wiek <= 12', 'wiek < 12'], [T('granica seniora > zamiast >=', 'senior limit > instead of >='), 'wiek >= 65', 'wiek > 65'], [T('granica dziecka 13', 'child limit 13'), 'wiek <= 12', 'wiek <= 13'], [T('senior od 64', 'senior from 64'), 'wiek >= 65', 'wiek >= 64'], [T('zła cena seniora', 'wrong senior price'), 'return 14.0', 'return 15.0']],
          T('Sprawdź 12 i 13 oraz 64 i 65 – po obu stronach każdej granicy.', 'Check 12 and 13 and 64 and 65 – both sides of each limit.'), { min: 4 }),
      ],
    },
  ],
});

// zadania praktyczne
const KOSZ_SETUP = { setup: "self.koszyk = Koszyk()\nself.koszyk.dodaj('chleb', 5)\nself.koszyk.dodaj('mleko', 3)" };
const KZT_PY = (tests, o) => UT('from koszyk import Koszyk', 'TestKoszyk', tests, o);
MORE('aaa', 0, [
  TESTS(1, T('Napisz test w układzie AAA: do pustego koszyka dodaj 3 produkty i sprawdź, że <code>liczba()</code> zwraca 3.', 'Write an AAA test: add 3 products to an empty basket and check that <code>liczba()</code> returns 3.'), { 'koszyk.py': KOSZYK }, 'test_koszyk.py', KZT_PY([['test_liczba_trzech_produktow', 'pass']], { main: false }),
    KZT_PY([['test_liczba_trzech_produktow', "# Arrange\nkoszyk = Koszyk()\nkoszyk.dodaj('chleb', 5)\nkoszyk.dodaj('mleko', 3)\nkoszyk.dodaj('ser', 10)\n# Act\nwynik = koszyk.liczba()\n# Assert\nself.assertEqual(wynik, 3)"]], { main: false }),
    [[T('liczba zawsze 2', 'liczba always 2'), 'return len(self.produkty)', 'return 2'], [T('dodaj nic nie zapisuje', 'dodaj stores nothing'), 'self.produkty.append((nazwa, cena))', 'pass']],
    T('Arrange: koszyk i trzy <code>dodaj</code>; Act: <code>wynik = koszyk.liczba()</code>; Assert: <code>self.assertEqual(wynik, 3)</code>.', 'Arrange: a basket and three <code>dodaj</code> calls; Act: <code>wynik = koszyk.liczba()</code>; Assert: <code>self.assertEqual(wynik, 3)</code>.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>najdrozszy(self)</code> – nazwa najdroższego produktu, dla pustego koszyka <code>None</code>.', 'The tests are ready. Add <code>najdrozszy(self)</code> to the <code>Koszyk</code> class – the name of the most expensive product, <code>None</code> for an empty basket.'), { 'test_koszyk.py': KZT_PY([['test_najdrozszy_w_srodku', "k = Koszyk()\nk.dodaj('chleb', 5)\nk.dodaj('ser', 12)\nk.dodaj('mleko', 3)\nself.assertEqual(k.najdrozszy(), 'ser')"], ['test_najdrozszy_jeden', "k = Koszyk()\nk.dodaj('kawa', 20)\nself.assertEqual(k.najdrozszy(), 'kawa')"], ['test_najdrozszy_pusty', 'self.assertIsNone(Koszyk().najdrozszy())']]) }, 'koszyk.py', PYMETH(KOSZYK, '# TODO: def najdrozszy(self):'), PYMETH(KOSZYK, 'def najdrozszy(self):\n    if not self.produkty:\n        return None\n    nazwa, cena = max(self.produkty, key=lambda p: p[1])\n    return nazwa'), T('Pusty koszyk obsłuż na początku; potem <code>max(self.produkty, key=lambda p: p[1])</code> zwraca krotkę (nazwa, cena).', 'Handle the empty basket first; then <code>max(self.produkty, key=lambda p: p[1])</code> returns the (name, price) tuple.')),
]);
MORE('aaa', 1, [
  TESTS(1, T('<code>setUp</code> tworzy koszyk z chlebem (5) i mlekiem (3). Napisz testy: <code>suma()</code> to 8, a po dodaniu sera za 10 – 18.', '<code>setUp</code> creates a basket with bread (5) and milk (3). Write tests: <code>suma()</code> is 8, and after adding cheese for 10 – 18.'), { 'koszyk.py': KOSZYK }, 'test_koszyk.py', KZT_PY([['test_suma_na_starcie', 'pass'], ['test_suma_po_dodaniu', 'pass']], Object.assign({ main: false }, KOSZ_SETUP)),
    KZT_PY([['test_suma_na_starcie', 'self.assertEqual(self.koszyk.suma(), 8)'], ['test_suma_po_dodaniu', "self.koszyk.dodaj('ser', 10)\nself.assertEqual(self.koszyk.suma(), 18)"]], Object.assign({ main: false }, KOSZ_SETUP)),
    [[T('sumuje tylko 2 pierwsze produkty', 'sums only the first 2 products'), 'for nazwa, cena in self.produkty)', 'for nazwa, cena in self.produkty[:2])'], [T('zwraca liczbę produktów', 'returns the product count'), 'return sum(cena for nazwa, cena in self.produkty)', 'return len(self.produkty)']],
    T('Koszyk z <code>setUp</code> jest w <code>self.koszyk</code> – każdy test dostaje świeży.', 'The basket from <code>setUp</code> is in <code>self.koszyk</code> – each test gets a fresh one.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Koszyk</code> metodę <code>usun(self, nazwa)</code> – usuwa pierwszy produkt o tej nazwie i zwraca <code>True</code>; gdy go nie ma – <code>False</code>.', 'The tests are ready. Add <code>usun(self, nazwa)</code> to the <code>Koszyk</code> class – it removes the first product with this name and returns <code>True</code>; when there is none – <code>False</code>.'), { 'test_koszyk.py': KZT_PY([['test_usun_istniejacy', "self.assertTrue(self.koszyk.usun('chleb'))\nself.assertEqual(self.koszyk.liczba(), 1)\nself.assertEqual(self.koszyk.suma(), 3)"], ['test_usun_brak', "self.assertFalse(self.koszyk.usun('kawa'))\nself.assertEqual(self.koszyk.liczba(), 2)"], ['test_usun_tylko_pierwszy', "self.koszyk.dodaj('chleb', 7)\nself.koszyk.usun('chleb')\nself.assertEqual(self.koszyk.suma(), 10)"]], KOSZ_SETUP) }, 'koszyk.py', PYMETH(KOSZYK, '# TODO: def usun(self, nazwa):'), PYMETH(KOSZYK, 'def usun(self, nazwa):\n    for i, (n, cena) in enumerate(self.produkty):\n        if n == nazwa:\n            del self.produkty[i]\n            return True\n    return False'), T('Pętla z <code>enumerate</code>; przy pierwszym trafieniu <code>del self.produkty[i]</code> i od razu <code>return True</code>.', 'A loop with <code>enumerate</code>; on the first match <code>del self.produkty[i]</code> and <code>return True</code> straight away.')),
]);
MORE('aaa', 2, [
  TESTS(2, T('Napisz dwa osobne testy <code>cena_brutto</code>: domyślny VAT (100 → 123.0) i VAT 8% (100 → 108.0).', 'Write two separate <code>cena_brutto</code> tests: the default VAT (100 → 123.0) and 8% VAT (100 → 108.0).'), { 'ceny.py': BRUTTO }, 'test_ceny.py', 'import unittest\nfrom ceny import cena_brutto\n',
    UT('from ceny import cena_brutto', 'TestBrutto', [['test_domyslny_vat', 'self.assertEqual(cena_brutto(100), 123.0)'], ['test_vat_8', 'self.assertEqual(cena_brutto(100, 8), 108.0)']], { main: false }),
    [[T('zły domyślny VAT', 'a wrong default VAT'), 'vat=23', 'vat=8'], [T('ignoruje podany VAT', 'ignores the given VAT'), '(100 + vat)', '(100 + 23)']],
    T('Jeden test – jedno zachowanie: osobno wartość domyślna, osobno podany parametr.', 'One test – one behaviour: the default value separately, the given parameter separately.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>ceny.py</code> funkcję <code>cena_netto(brutto, vat=23)</code> – odwrotność <code>cena_brutto</code> zaokrąglona do groszy; dla ujemnej ceny <code>ValueError</code>.', 'The tests are ready. Add <code>cena_netto(brutto, vat=23)</code> to <code>ceny.py</code> – the inverse of <code>cena_brutto</code> rounded to grosz; <code>ValueError</code> for a negative price.'), { 'test_ceny.py': UT('from ceny import cena_netto', 'TestNetto', [['test_123_to_100', 'self.assertEqual(cena_netto(123), 100.0)'], ['test_vat_8', 'self.assertEqual(cena_netto(108, 8), 100.0)'], ['test_zaokraglenie', 'self.assertEqual(cena_netto(10), 8.13)'], ['test_ujemna', 'with self.assertRaises(ValueError):\n    cena_netto(-1)']]) }, 'ceny.py', PYADD(BRUTTO, '# TODO: def cena_netto(brutto, vat=23):'), PYADD(BRUTTO, 'def cena_netto(brutto, vat=23):\n    if brutto < 0:\n        raise ValueError("Cena nie może być ujemna")\n    return round(brutto * 100 / (100 + vat), 2)'), T('Odwróć wzór: <code>brutto * 100 / (100 + vat)</code> i zaokrąglij <code>round(…, 2)</code>.', 'Invert the formula: <code>brutto * 100 / (100 + vat)</code> and round with <code>round(…, 2)</code>.')),
]);
