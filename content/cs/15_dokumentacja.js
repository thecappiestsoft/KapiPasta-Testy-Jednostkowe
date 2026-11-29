// Dział 15: Nazewnictwo i dokumentacja testów, zadanie egzaminacyjne od A do Z
const TROJ = NSC('Geometria', c`public class Trojkat
{
    public double A { get; }
    public double B { get; }
    public double C { get; }

    public Trojkat(double a, double b, double c)
    {
        if (a <= 0 || b <= 0 || c <= 0)
        {
            throw new ArgumentException("Boki muszą być dodatnie.");
        }
        A = a;
        B = b;
        C = c;
    }

    public bool CzyIstnieje()
    {
        return A + B > C && A + C > B && B + C > A;
    }

    public double Obwod()
    {
        return A + B + C;
    }

    // wzór Herona; dla trójkąta, który nie istnieje – 0
    public double Pole()
    {
        if (!CzyIstnieje())
        {
            return 0;
        }
        double p = Obwod() / 2;
        return Math.Sqrt(p * (p - A) * (p - B) * (p - C));
    }
}`);
const TR_PROG = c`using Geometria;

Console.Write("Bok a: ");
double a = double.Parse(Console.ReadLine());
Console.Write("Bok b: ");
double b = double.Parse(Console.ReadLine());
Console.Write("Bok c: ");
double c = double.Parse(Console.ReadLine());
var t = new Trojkat(a, b, c);
if (t.CzyIstnieje())
{
    Console.WriteLine($"Obwód: {t.Obwod()}");
    Console.WriteLine($"Pole: {t.Pole():F2}");
}
else
{
    Console.WriteLine("Z tych boków nie zbudujesz trójkąta.");
}
`;
const TRF = (tests, o, src) => ({ 'Trojkat.cs': src || TROJ, 'TrojkatTests.cs': MST('Geometria', 'TrojkatTests', tests, o) });
const T_DOK = MST('Geometria', 'TrojkatTests', [
  ['CzyIstnieje_Boki345_ZwracaTrue', '// Arrange\nvar t = new Trojkat(3, 4, 5);\n// Act\nbool wynik = t.CzyIstnieje();\n// Assert\nAssert.IsTrue(wynik);'],
  ['CzyIstnieje_Boki129_ZwracaFalse', 'var t = new Trojkat(1, 2, 9);\nAssert.IsFalse(t.CzyIstnieje());'],
  ['Obwod_Boki345_Zwraca12', 'var t = new Trojkat(3, 4, 5);\nAssert.AreEqual(12.0, t.Obwod(), 0.001);'],
  ['Pole_Boki345_Zwraca6', 'var t = new Trojkat(3, 4, 5);\nAssert.AreEqual(6.0, t.Pole(), 0.001);'],
  ['Konstruktor_BokZerowy_RzucaArgumentException', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(0, 4, 5));'],
]);
const NAME_RE = ['public void [A-Z][A-Za-z0-9]*_[A-Za-z0-9]+_[A-Za-z0-9]+\\(', 'Nazwij testy według wzoru Metoda_Scenariusz_Wynik.', 'Name the tests using the Method_Scenario_Result pattern.'];

CH({
  id: 'dokumentacja',
  icon: { strazak: '📸', fotograf: '🖼️', nauczyciel: '📝' },
  name: { neutral: T('Nazewnictwo i dokumentacja testów', 'Naming and documenting tests'), strazak: T('Raport z akcji', 'The call-out report'), fotograf: T('Portfolio testów', 'The test portfolio'), nauczyciel: T('Arkusz egzaminacyjny', 'The exam paper') },
  topic: T('konwencja Metoda_Scenariusz_OczekiwanyWynik, czytelne raporty, zielone i czerwone przebiegi, zrzuty ekranu Eksploratora testów do dokumentacji, zadanie od A do Z', 'the Method_Scenario_ExpectedResult convention, readable reports, green and red runs, Test Explorer screenshots for the documentation, a task from A to Z'),
  outcomes: T('Nazywa testy tak, by raport był zrozumiały bez czytania kodu, i dokumentuje wyniki testów zrzutami ekranu zgodnie z wymaganiami egzaminu.', 'Names tests so that the report is clear without reading the code, and documents test results with screenshots as the exam requires.'),
  lessons: [
    {
      id: 'cs-nazwy', title: T('Nazwa testu: Metoda_Scenariusz_Wynik', 'Test name: Method_Scenario_Result'),
      theory: T(`<p>W raporcie Eksploratora testów widać tylko <b>nazwy</b> testów. Dobra nazwa mówi trzy rzeczy:</p>
${TABLE(['część', 'przykład', 'pytanie'], [
  ['<b>Metoda</b>', '<code>CzyIstnieje</code>', 'co testujemy?'],
  ['<b>Scenariusz</b>', '<code>Boki129</code>', 'w jakiej sytuacji?'],
  ['<b>Oczekiwany wynik</b>', '<code>ZwracaFalse</code>', 'co ma się stać?'],
])}
${PRE(T_DOK)}
${TABLE(['zła nazwa', 'dlaczego'], [
  ['<code>TestMethod1</code>, <code>Test2</code>', 'nic nie mówi – trzeba otworzyć kod'],
  ['<code>Trojkat</code>', 'brak scenariusza i oczekiwania'],
  ['<code>CzyIstnieje_Dziala</code>', '„działa” – czyli co? dla jakich danych?'],
])}
${EXAM('arkusz często wymaga „nazw testów zgodnych z konwencją” i opisu w komentarzu. Wzór <code>Metoda_Scenariusz_Wynik</code> plus komentarze AAA spełniają oba wymagania.')}`,
      `<p>The Test Explorer report shows only the test <b>names</b>. A good name says three things:</p>
${TABLE(['part', 'example', 'question'], [
  ['<b>Method</b>', '<code>CzyIstnieje</code>', 'what do we test?'],
  ['<b>Scenario</b>', '<code>Boki129</code>', 'in what situation?'],
  ['<b>Expected result</b>', '<code>ZwracaFalse</code>', 'what should happen?'],
])}
${PRE(T_DOK)}
${TABLE(['bad name', 'why'], [
  ['<code>TestMethod1</code>, <code>Test2</code>', 'says nothing – you must open the code'],
  ['<code>Trojkat</code>', 'no scenario and no expectation'],
  ['<code>CzyIstnieje_Dziala</code>', '“works” – meaning what? for which data?'],
])}
${EXAM('the sheet often requires “test names following a convention” and a description in a comment. The <code>Method_Scenario_Result</code> pattern plus AAA comments meet both requirements.')}`),
      ex: [
        EX({ 'Trojkat.cs': TROJ, 'TrojkatTests.cs': T_DOK }, T('Pięć testów – z nazw od razu wiadomo, co sprawdzają.', 'Five tests – the names tell at once what they check.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która nazwa testu jest zgodna z konwencją Metoda_Scenariusz_Wynik?', 'Which test name follows the Method_Scenario_Result convention?'), ['CzyIstnieje_Boki345_ZwracaTrue', 'TestMethod1', 'TrojkatTest', 'SprawdzTrojkat'], T('Metoda: CzyIstnieje, scenariusz: Boki345, wynik: ZwracaTrue.', 'Method: CzyIstnieje, scenario: Boki345, result: ZwracaTrue.')),
        QZ(1, T('Co oznacza środkowa część nazwy <code>Pole_Boki345_Zwraca6</code>?', 'What does the middle part of <code>Pole_Boki345_Zwraca6</code> mean?'), [T('scenariusz – dane wejściowe/sytuację', 'the scenario – the input/situation'), T('nazwę metody', 'the method name'), T('oczekiwany wynik', 'the expected result'), T('numer testu', 'the test number')], T('Boki 3, 4, 5 – to scenariusz.', 'Sides 3, 4, 5 – that is the scenario.')),
        QZ(1, T('Dlaczego nazwa <code>TestMethod1</code> jest zła?', 'Why is <code>TestMethod1</code> a bad name?'), [T('nic nie mówi o tym, co test sprawdza', 'it says nothing about what the test checks'), T('jest za krótka dla kompilatora', 'it is too short for the compiler'), T('MSTest jej nie uruchomi', 'MSTest will not run it'), T('jest dobra', 'it is fine')], T('To domyślna nazwa z szablonu – trzeba ją zmienić.', 'It is the default template name – it must be changed.')),
        FILL(1, T('Dokończ nazwę testu – oczekiwany obwód trójkąta 3-4-5.', 'Finish the test name – the expected perimeter of a 3-4-5 triangle.'), TRF([['Obwod_Boki345_Zwraca___', 'Assert.AreEqual(12.0, new Trojkat(3, 4, 5).Obwod(), 0.001);']]), ['12'], T('3 + 4 + 5 = 12 → <code>Obwod_Boki345_Zwraca12</code>.', '3 + 4 + 5 = 12 → <code>Obwod_Boki345_Zwraca12</code>.')),
        FILL(1, T('Dokończ nazwę testu – trójkąt o bokach 1, 2, 9 nie istnieje.', 'Finish the test name – a triangle with sides 1, 2, 9 does not exist.'), TRF([['CzyIstnieje_Boki129____', 'Assert.IsFalse(new Trojkat(1, 2, 9).CzyIstnieje());']]), ['ZwracaFalse'], T('<code>CzyIstnieje_Boki129_ZwracaFalse</code>.', '<code>CzyIstnieje_Boki129_ZwracaFalse</code>.')),
        WHICH(2, TRF([['CzyIstnieje_Boki345_ZwracaTrue', 'Assert.IsTrue(new Trojkat(3, 4, 5).CzyIstnieje());'], ['CzyIstnieje_Boki112_ZwracaTrue', 'Assert.IsTrue(new Trojkat(1, 1, 2).CzyIstnieje());'], ['Obwod_Boki111_Zwraca3', 'Assert.AreEqual(3.0, new Trojkat(1, 1, 1).Obwod(), 0.001);']]), ['CzyIstnieje_Boki112_ZwracaTrue', 'CzyIstnieje_Boki345_ZwracaTrue', '—', 'CzyIstnieje_Boki112_ZwracaTrue, Obwod_Boki111_Zwraca3'], T('1 + 1 = 2 to nie „więcej niż” 2 – trójkąt zdegenerowany nie istnieje. Nazwa testu od razu mówi, który przypadek zawiódł.', '1 + 1 = 2 is not “more than” 2 – a degenerate triangle does not exist. The test name tells at once which case failed.')),
        RES(2, TRF([['Pole_Boki345_Zwraca6', 'Assert.AreEqual(6.0, new Trojkat(3, 4, 5).Pole(), 0.001);'], ['Pole_NieIstnieje_Zwraca0', 'Assert.AreEqual(0.0, new Trojkat(1, 2, 9).Pole(), 0.001);'], ['Pole_Rownoboczny2_Zwraca2', 'Assert.AreEqual(2.0, new Trojkat(2, 2, 2).Pole(), 0.001);'], ['Konstruktor_Ujemny_Rzuca', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(-1, 2, 2));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Pole trójkąta równobocznego o boku 2 to √3 ≈ 1,732, nie 2.', 'The area of an equilateral triangle with side 2 is √3 ≈ 1.732, not 2.')),
        BUG(2, TRF([['CzyIstnieje_Boki129_ZwracaFalse', 'Assert.IsTrue(new Trojkat(1, 2, 9).CzyIstnieje());']]), 'Assert.IsTrue(new Trojkat(1, 2, 9).CzyIstnieje());', 'Assert.IsFalse(new Trojkat(1, 2, 9).CzyIstnieje());', T('Nazwa obiecuje „ZwracaFalse”, a asercja sprawdza <code>true</code>. Nazwa i treść testu muszą mówić to samo.', 'The name promises “ZwracaFalse”, but the assertion checks <code>true</code>. The name and the body must say the same.'), { noerr: true }),
        TESTS(2, T('Napisz dwa testy <code>CzyIstnieje</code> (trójkąt istnieje i nie istnieje) z nazwami według wzoru Metoda_Scenariusz_Wynik.', 'Write two <code>CzyIstnieje</code> tests (the triangle exists and does not) named Method_Scenario_Result.'),
          { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MST('Geometria', 'TrojkatTests', [['TestMethod1', '']]),
          MST('Geometria', 'TrojkatTests', [['CzyIstnieje_Boki345_ZwracaTrue', 'Assert.IsTrue(new Trojkat(3, 4, 5).CzyIstnieje());'], ['CzyIstnieje_Boki112_ZwracaFalse', 'Assert.IsFalse(new Trojkat(1, 1, 2).CzyIstnieje());']]),
          [[T('zawsze true', 'always true'), 'return A + B > C && A + C > B && B + C > A;', 'return true;'], [T('dopuszcza trójkąt zdegenerowany (&gt;=)', 'allows a degenerate triangle (&gt;=)'), 'A + B > C', 'A + B >= C']],
          T('Np. <code>CzyIstnieje_Boki345_ZwracaTrue</code> i <code>CzyIstnieje_Boki112_ZwracaFalse</code> (1 + 1 = 2 – granica).', 'E.g. <code>CzyIstnieje_Boki345_ZwracaTrue</code> and <code>CzyIstnieje_Boki112_ZwracaFalse</code> (1 + 1 = 2 – the boundary).'),
          { min: 2, need: [NAME_RE] }),
        QZ(2, T('Która nazwa <b>nie</b> pasuje do testu <code>Assert.ThrowsException&lt;ArgumentException&gt;(() =&gt; new Trojkat(0, 4, 5));</code>?', 'Which name does <b>not</b> fit the test <code>Assert.ThrowsException&lt;ArgumentException&gt;(() =&gt; new Trojkat(0, 4, 5));</code>?'), ['Konstruktor_BokZerowy_TworzyTrojkat', 'Konstruktor_BokZerowy_RzucaArgumentException', 'Konstruktor_ZeroweBoki_RzucaWyjatek', 'Konstruktor_BokRownyZero_ZglaszaBlad'], T('Test oczekuje wyjątku – nazwa „TworzyTrojkat” wprowadza w błąd.', 'The test expects an exception – the name “TworzyTrojkat” is misleading.')),
        IMPL(3, T('Napisz metodę <code>CzyIstnieje()</code> – nierówność trójkąta dla wszystkich trzech par boków.', 'Write <code>CzyIstnieje()</code> – the triangle inequality for all three pairs of sides.'),
          { 'TrojkatTests.cs': MST('Geometria', 'TrojkatTests', [['CzyIstnieje_Boki345_ZwracaTrue', 'Assert.IsTrue(new Trojkat(3, 4, 5).CzyIstnieje());'], ['CzyIstnieje_DlugiA_ZwracaFalse', 'Assert.IsFalse(new Trojkat(9, 2, 3).CzyIstnieje());'], ['CzyIstnieje_DlugiB_ZwracaFalse', 'Assert.IsFalse(new Trojkat(2, 9, 3).CzyIstnieje());'], ['CzyIstnieje_DlugiC_ZwracaFalse', 'Assert.IsFalse(new Trojkat(2, 3, 9).CzyIstnieje());'], ['CzyIstnieje_Zdegenerowany_ZwracaFalse', 'Assert.IsFalse(new Trojkat(1, 1, 2).CzyIstnieje());']]) }, 'Trojkat.cs',
          TROJ.replace('return A + B > C && A + C > B && B + C > A;', 'return true;'), TROJ,
          T('<code>return A + B &gt; C &amp;&amp; A + C &gt; B &amp;&amp; B + C &gt; A;</code> – suma dwóch boków musi być <b>większa</b> od trzeciego, dla każdej pary.', '<code>return A + B &gt; C &amp;&amp; A + C &gt; B &amp;&amp; B + C &gt; A;</code> – the sum of two sides must be <b>greater</b> than the third, for every pair.')),
        TESTS(3, T('Napisz testy <code>CzyIstnieje</code>, które wykryją każdą błędną wersję (każdy bok jako najdłuższy). Nazwy według konwencji.', 'Write <code>CzyIstnieje</code> tests that catch every buggy version (each side as the longest). Names following the convention.'),
          { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MST('Geometria', 'TrojkatTests', []),
          MST('Geometria', 'TrojkatTests', [['CzyIstnieje_DlugiA_ZwracaFalse', 'Assert.IsFalse(new Trojkat(9, 2, 3).CzyIstnieje());'], ['CzyIstnieje_DlugiB_ZwracaFalse', 'Assert.IsFalse(new Trojkat(2, 9, 3).CzyIstnieje());'], ['CzyIstnieje_DlugiC_ZwracaFalse', 'Assert.IsFalse(new Trojkat(2, 3, 9).CzyIstnieje());'], ['CzyIstnieje_Boki345_ZwracaTrue', 'Assert.IsTrue(new Trojkat(3, 4, 5).CzyIstnieje());']]),
          [[T('pomija warunek dla C', 'skips the condition for C'), 'A + B > C && ', ''], [T('pomija warunek dla B', 'skips the condition for B'), ' && A + C > B', ''], [T('pomija warunek dla A', 'skips the condition for A'), ' && B + C > A', '']],
          T('Trzy trójkąty „niemożliwe”, w których najdłuższy jest kolejno A, B i C, oraz jeden poprawny.', 'Three “impossible” triangles where the longest side is A, B and C in turn, plus one valid triangle.'), { min: 3, need: [NAME_RE] }),
        QZ(3, T('Test ma nazwę <code>Pole_Boki345_Zwraca6</code>, ale w środku sprawdza obwód. Co się stanie w praktyce?', 'A test is named <code>Pole_Boki345_Zwraca6</code> but checks the perimeter. What happens in practice?'), [T('raport wprowadzi w błąd – czerwony test będzie wskazywał zły fragment kodu', 'the report misleads – a red test points to the wrong part of the code'), T('MSTest zgłosi błąd kompilacji', 'MSTest reports a compile error'), T('test zostanie pominięty', 'the test is skipped'), T('nic – nazwa nie ma znaczenia', 'nothing – the name does not matter')], T('Nazwa to dokumentacja – musi zgadzać się z treścią.', 'The name is documentation – it must match the body.')),
      ],
    },
    {
      id: 'cs-zrzuty', title: T('Zielone i czerwone przebiegi – zrzuty ekranu', 'Green and red runs – screenshots'),
      theory: T(`<p>Na egzaminie wyniki testów dokumentujesz <b>zrzutami ekranu</b> Eksploratora testów. Zwykle potrzebne są dwa:</p>
${TABLE(['zrzut', 'jak go uzyskać', 'co ma być widać'], [
  ['<b>przebieg pozytywny</b>', 'Uruchom wszystkie testy (<kbd>Ctrl+R</kbd>, <kbd>A</kbd>)', 'wszystkie testy zielone, ich nazwy i liczba'],
  ['<b>przebieg negatywny</b>', 'celowo psujesz <b>kod aplikacji</b> (np. <code>&gt;</code> zamiast <code>&gt;=</code>) i uruchamiasz ponownie', 'czerwony test i komunikat <code>Expected/Actual</code>'],
])}
<p>Po zrzucie negatywnym <b>przywracasz poprawny kod</b> i jeszcze raz uruchamiasz testy. Zrzuty wklejasz do pliku z dokumentacją (np. <code>testy.docx</code> / PDF) z krótkim opisem, czego dotyczą.</p>
${PRE(T_DOK)}
${TIP('nie psuj testu, żeby był czerwony (np. zmieniając oczekiwaną wartość) – przebieg negatywny ma pokazać, że test <b>wykrywa błąd w kodzie</b>.')}
${EXAM('typowe polecenie: „wykonaj zrzut ekranu z przebiegu testów zakończonego sukcesem oraz z przebiegu, w którym co najmniej jeden test nie przechodzi”.')}`,
      `<p>At the exam you document test results with <b>screenshots</b> of Test Explorer. Usually two are needed:</p>
${TABLE(['screenshot', 'how to get it', 'what must be visible'], [
  ['<b>a passing run</b>', 'Run All Tests (<kbd>Ctrl+R</kbd>, <kbd>A</kbd>)', 'all tests green, their names and count'],
  ['<b>a failing run</b>', 'deliberately break <b>the app code</b> (e.g. <code>&gt;</code> instead of <code>&gt;=</code>) and run again', 'a red test and the <code>Expected/Actual</code> message'],
])}
<p>After the failing screenshot you <b>restore the correct code</b> and run the tests once more. Paste the screenshots into the documentation file (e.g. <code>testy.docx</code> / PDF) with a short description.</p>
${PRE(T_DOK)}
${TIP('do not break the test to make it red (e.g. by changing the expected value) – the failing run must show that the test <b>catches a bug in the code</b>.')}
${EXAM('a typical instruction: “take a screenshot of a successful test run and of a run where at least one test fails”.')}`),
      ex: [
        EX({ 'Trojkat.cs': TROJ, 'TrojkatTests.cs': T_DOK }, T('Przebieg pozytywny: 5 z 5 zielonych – to zrzut nr 1.', 'A passing run: 5 of 5 green – screenshot no. 1.'), { scene: { s: 'tests' } }),
        EX({ 'Trojkat.cs': TROJ.replace('return A + B + C;', 'return A + B;'), 'TrojkatTests.cs': T_DOK }, T('Przebieg negatywny: w kodzie celowo zgubiono bok C w obwodzie – testy obwodu i pola są czerwone. To zrzut nr 2 (potem przywróć kod!).', 'A failing run: side C was deliberately dropped from the perimeter – the perimeter and area tests are red. Screenshot no. 2 (then restore the code!).'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile zrzutów wyników testów zwykle wymaga arkusz INF.04?', 'How many test result screenshots does the INF.04 sheet usually require?'), [T('dwa: przebieg pozytywny i negatywny', 'two: a passing and a failing run'), T('jeden z kodem testów', 'one with the test code'), T('żadnego', 'none'), T('po jednym na każdy test', 'one per test')], T('Sukces i porażka – żeby pokazać, że testy działają i wykrywają błędy.', 'Success and failure – to show that the tests work and catch bugs.')),
        QZ(1, T('Jak poprawnie uzyskać przebieg negatywny?', 'How do you correctly get a failing run?'), [T('celowo wprowadzić błąd w kodzie aplikacji i uruchomić testy', 'deliberately introduce a bug in the app code and run the tests'), T('zmienić oczekiwaną wartość w teście', 'change the expected value in the test'), T('usunąć [TestClass]', 'remove [TestClass]'), T('dodać [Ignore]', 'add [Ignore]')], T('Test ma pokazać, że wykrywa błąd w kodzie – nie że można go zepsuć.', 'The test must show that it catches a bug in the code – not that it can be broken.')),
        QZ(1, T('Co trzeba zrobić po wykonaniu zrzutu przebiegu negatywnego?', 'What must you do after the failing-run screenshot?'), [T('przywrócić poprawny kod i ponownie uruchomić testy', 'restore the correct code and run the tests again'), T('usunąć testy', 'delete the tests'), T('zostawić błąd', 'leave the bug'), T('nic', 'nothing')], T('Oddana aplikacja ma być poprawna, a testy zielone.', 'The submitted app must be correct and the tests green.')),
        QZ(1, T('Co powinno być widać na zrzucie przebiegu pozytywnego?', 'What should be visible on the passing-run screenshot?'), [T('nazwy testów, zielone ikony i liczbę zaliczonych', 'test names, green icons and the number passed'), T('tylko kod aplikacji', 'only the app code'), T('pulpit komputera', 'the desktop'), T('okno konsoli z wynikiem programu', 'the console window with the program output')], T('Eksplorator testów z rozwiniętym drzewem testów.', 'Test Explorer with the test tree expanded.')),
        FILL(1, T('Uzupełnij skrót „Uruchom wszystkie testy” w Visual Studio: Ctrl+R, ___.', 'Complete the “Run All Tests” shortcut in Visual Studio: Ctrl+R, ___.'), TRF([['Obwod_Boki345_Zwraca12', 'Assert.AreEqual(12.0, new Trojkat(3, 4, 5).Obwod(), 0.001); // Ctrl+R, ___']]), [['A', 'a']], T('<kbd>Ctrl+R</kbd>, <kbd>A</kbd> – Run All.', '<kbd>Ctrl+R</kbd>, <kbd>A</kbd> – Run All.'), { run: false }),
        RES(2, { 'Trojkat.cs': TROJ.replace('return A + B + C;', 'return A + B;'), 'TrojkatTests.cs': T_DOK }, [[3, 2], [5, 0], [4, 1], [2, 3]], T('Zły obwód psuje też pole (Heron korzysta z <code>Obwod()</code>) – czerwone są dwa testy.', 'A wrong perimeter also breaks the area (Heron uses <code>Obwod()</code>) – two tests are red.')),
        WHICH(2, { 'Trojkat.cs': TROJ.replace('A + B > C && ', ''), 'TrojkatTests.cs': T_DOK }, ['CzyIstnieje_Boki129_ZwracaFalse', '—', 'CzyIstnieje_Boki345_ZwracaTrue', 'Pole_Boki345_Zwraca6'], T('Bez warunku <code>A + B &gt; C</code> trójkąt 1-2-9 (najdłuższy bok C) „istnieje” – test <code>CzyIstnieje_Boki129_ZwracaFalse</code> to wykrywa. Tak wygląda dobry przebieg negatywny: jeden konkretny test łapie jeden konkretny błąd.', 'Without the <code>A + B &gt; C</code> condition the 1-2-9 triangle (longest side C) “exists” – the <code>CzyIstnieje_Boki129_ZwracaFalse</code> test catches it. That is what a good failing run looks like: one specific test catches one specific bug.')),
        BUG(2, { 'Trojkat.cs': TROJ.replace('return A + B + C;', 'return A + B;'), 'TrojkatTests.cs': T_DOK }, 'return A + B;', 'return A + B + C;', T('Kod został „zepsuty” do zrzutu negatywnego i nie przywrócono go – obwód gubi bok C.', 'The code was “broken” for the failing screenshot and never restored – the perimeter drops side C.'), { file: 'Trojkat.cs', noerr: true }),
        TESTS(2, T('Obecne testy nie wykryją błędu „zapomniany warunek dla boku A” (gdy A jest najdłuższy). Dopisz test, który go wykryje.', 'The current tests do not catch the “forgotten condition for side A” bug (when A is the longest). Add a test that catches it.'),
          { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', T_DOK,
          T_DOK.replace("        [TestMethod]\n        public void Obwod_", "        [TestMethod]\n        public void CzyIstnieje_DlugiA_ZwracaFalse()\n        {\n            Assert.IsFalse(new Trojkat(9, 2, 3).CzyIstnieje());\n        }\n\n        [TestMethod]\n        public void Obwod_"),
          [[T('brak warunku dla boku A', 'no condition for side A'), ' && B + C > A', '']],
          T('Trójkąt „niemożliwy”, w którym najdłuższy jest bok A, np. 9-2-3: <code>Assert.IsFalse(new Trojkat(9, 2, 3).CzyIstnieje());</code>', 'An “impossible” triangle with A as the longest side, e.g. 9-2-3: <code>Assert.IsFalse(new Trojkat(9, 2, 3).CzyIstnieje());</code>'), { min: 6 }),
        FILL(2, T('Uzupełnij komunikat, który zobaczysz na zrzucie negatywnym, gdy obwód 3-4-5 wyjdzie 7.', 'Complete the message you will see on the failing screenshot when the 3-4-5 perimeter comes out as 7.'), TRF([['Komunikat', 'string komunikat = "Assert.AreEqual failed. Expected a difference no greater than <0.001> between expected value <12> and actual value <___>.";\nStringAssert.Contains(komunikat, "actual value <7>");']]), ['7'], T('Actual = to, co zwróciła metoda: 7.', 'Actual = what the method returned: 7.')),
        IMPL(3, T('W kodzie zostało „zepsucie” po zrzucie negatywnym. Przywróć poprawne obliczenia, żeby wszystkie testy były zielone.', 'The code still has the “break” from the failing screenshot. Restore the correct calculations so all tests are green.'),
          { 'TrojkatTests.cs': T_DOK }, 'Trojkat.cs', TROJ.replace('return A + B + C;', 'return A + B;').replace('double p = Obwod() / 2;', 'double p = Obwod() / 3;'), TROJ,
          T('Obwód to <code>A + B + C</code>, a we wzorze Herona <code>p</code> to <b>połowa</b> obwodu: <code>Obwod() / 2</code>.', 'The perimeter is <code>A + B + C</code>, and in Heron’s formula <code>p</code> is <b>half</b> the perimeter: <code>Obwod() / 2</code>.')),
        RES(3, { 'Trojkat.cs': TROJ.replace('if (a <= 0 || b <= 0 || c <= 0)', 'if (a < 0 || b < 0 || c < 0)'), 'TrojkatTests.cs': T_DOK }, [[4, 1], [5, 0], [3, 2], [0, 5]], T('Do zrzutu negatywnego „zepsuto” walidację: bok 0 jest przyjmowany – test konstruktora jest czerwony. Pozostałe cztery przechodzą.', 'For the failing screenshot the validation was “broken”: side 0 is accepted – the constructor test is red. The other four pass.')),
        TESTS(3, T('Dopisz testy <code>Pole</code> tak, żeby przebieg negatywny wykrył błąd w <code>p</code> (połowa obwodu) i w samym wzorze Herona.', 'Add <code>Pole</code> tests so that a failing run catches a bug in <code>p</code> (half the perimeter) and in Heron’s formula itself.'),
          { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MST('Geometria', 'TrojkatTests', []),
          MST('Geometria', 'TrojkatTests', [['Pole_Boki345_Zwraca6', 'Assert.AreEqual(6.0, new Trojkat(3, 4, 5).Pole(), 0.001);'], ['Pole_NieIstnieje_Zwraca0', 'Assert.AreEqual(0.0, new Trojkat(1, 2, 9).Pole(), 0.001);']]),
          [[T('p = obwód / 3', 'p = perimeter / 3'), 'double p = Obwod() / 2;', 'double p = Obwod() / 3;'], [T('brak pierwiastka', 'no square root'), 'return Math.Sqrt(p * (p - A) * (p - B) * (p - C));', 'return p * (p - A) * (p - B) * (p - C);'], [T('nieistniejący trójkąt nie zwraca 0', 'a non-existent triangle does not return 0'), 'if (!CzyIstnieje())\n            {\n                return 0;\n            }', '']],
          T('Pole 3-4-5 = 6 (z deltą) i pole trójkąta, który nie istnieje = 0.', 'The 3-4-5 area = 6 (with a delta) and the area of a non-existent triangle = 0.'), { min: 2, need: [NAME_RE] }),
        QZ(3, T('Na zrzucie negatywnym wszystkie testy są czerwone (np. błąd kompilacji). Czy to dobry zrzut?', 'On the failing screenshot all tests are red (e.g. a compile error). Is it a good screenshot?'), [T('nie – ma być widać, że konkretny test wykrył konkretny błąd w logice', 'no – it must show that a specific test caught a specific logic bug'), T('tak – im więcej czerwieni, tym lepiej', 'yes – the more red, the better'), T('tak, jeśli są nazwy testów', 'yes, if the test names are visible'), T('nie ma znaczenia', 'it does not matter')], T('Błąd kompilacji to „0 testów”, a nie przebieg negatywny. Wprowadź mały błąd logiczny.', 'A compile error means “0 tests”, not a failing run. Introduce a small logic bug.')),
      ],
    },
    {
      id: 'cs-egzamin', title: T('Zadanie egzaminacyjne od A do Z', 'An exam task from A to Z'),
      theory: T(`<p>Typowe zadanie INF.04 z testami w C#:</p>
<ol>
<li>Aplikacja konsolowa: klasa (np. <code>Trojkat</code>) i <code>Program.cs</code> wczytujący dane.</li>
<li>Projekt MSTest w tym samym rozwiązaniu, odwołanie do projektu aplikacji, <code>using</code>, klasa <code>public</code>.</li>
<li>Testy: wzorzec AAA (komentarze), nazwy <code>Metoda_Scenariusz_Wynik</code>, przypadki typowe, brzegowe i błędne (wyjątki), <code>double</code> z deltą.</li>
<li>Uruchomienie testów, zrzut pozytywny, celowy błąd w kodzie, zrzut negatywny, przywrócenie kodu.</li>
</ol>
${PRE(TROJ)}
${PRE(TR_PROG)}
${PRE(T_DOK)}
${EXAM('punktowane są zwykle: poprawna konfiguracja projektu testów, liczba i jakość testów (różne przypadki), zgodność z AAA i konwencją nazw, zrzuty ekranu. Zaplanuj 5–7 testów: typowe, granice, wyjątek.')}`,
      `<p>A typical INF.04 task with tests in C#:</p>
<ol>
<li>A console app: a class (e.g. <code>Trojkat</code>) and <code>Program.cs</code> reading the input.</li>
<li>An MSTest project in the same solution, a reference to the app project, <code>using</code>, a <code>public</code> class.</li>
<li>Tests: the AAA pattern (comments), names <code>Method_Scenario_Result</code>, typical, boundary and invalid cases (exceptions), <code>double</code> with a delta.</li>
<li>Run the tests, a passing screenshot, a deliberate bug in the code, a failing screenshot, restore the code.</li>
</ol>
${PRE(TROJ)}
${PRE(TR_PROG)}
${PRE(T_DOK)}
${EXAM('points usually go for: the correct test project setup, the number and quality of tests (different cases), AAA and naming conventions, the screenshots. Plan 5–7 tests: typical, boundaries, an exception.')}`),
      ex: [
        EX({ 'Trojkat.cs': TROJ, 'Program.cs': TR_PROG }, T('Aplikacja konsolowa – wejście: 3, 4, 5.', 'The console app – input: 3, 4, 5.'), { main: 'Program.cs', stdin: '3\n4\n5\n' }),
      ],
      tasks: [
        QZ(1, T('Od czego zaczynasz zadanie z testami w Visual Studio?', 'What do you start an exam task with tests with in Visual Studio?'), [T('od aplikacji konsolowej z klasą, potem projekt MSTest z odwołaniem', 'the console app with the class, then an MSTest project with a reference'), T('od zrzutów ekranu', 'the screenshots'), T('od projektu WPF', 'a WPF project'), T('od pisania dokumentacji', 'writing the documentation')], T('Najpierw kod do testowania, potem projekt testów.', 'First the code to test, then the test project.')),
        QZ(1, T('Który zestaw testów najlepiej pasuje do klasy <code>Trojkat</code> na egzaminie?', 'Which test set fits the <code>Trojkat</code> class best at the exam?'), [T('istnieje / nie istnieje / granica 1-1-2 / obwód / pole z deltą / wyjątek dla boku 0', 'exists / does not exist / boundary 1-1-2 / perimeter / area with a delta / exception for side 0'), T('pięć razy ten sam trójkąt 3-4-5', 'the same 3-4-5 triangle five times'), T('jeden test sprawdzający wszystko', 'one test checking everything'), T('tylko test konstruktora', 'only a constructor test')], T('Różne przypadki – typowe, brzegowe, błędne.', 'Different cases – typical, boundary, invalid.')),
        QZ(1, T('Dlaczego pole trójkąta porównujesz z deltą?', 'Why do you compare the triangle area with a delta?'), [T('bo Pole() liczy pierwiastek – wynik double może mieć błąd zaokrąglenia', 'because Pole() takes a square root – the double result may have a rounding error'), T('bo pole jest zawsze całkowite', 'because the area is always whole'), T('bo tak każe MSTest', 'because MSTest says so'), T('nie trzeba', 'it is not needed')], T('<code>Assert.AreEqual(6.0, t.Pole(), 0.001)</code>.', '<code>Assert.AreEqual(6.0, t.Pole(), 0.001)</code>.')),
        FILL(1, T('Uzupełnij using przestrzeni nazw aplikacji w pliku testów.', 'Complete the using of the app namespace in the test file.'), { 'Trojkat.cs': TROJ, 'TrojkatTests.cs': MST(null, 'TrojkatTests', [['Obwod_Boki345_Zwraca12', 'Assert.AreEqual(12.0, new Trojkat(3, 4, 5).Obwod(), 0.001);']], { usings: ['using ___;'] }) }, ['Geometria'], T('<code>namespace Geometria</code> → <code>using Geometria;</code>.', '<code>namespace Geometria</code> → <code>using Geometria;</code>.')),
        FILL(1, T('Uzupełnij oczekiwane pole trójkąta 3-4-5.', 'Complete the expected area of a 3-4-5 triangle.'), TRF([['Pole_Boki345', 'Assert.AreEqual(___, new Trojkat(3, 4, 5).Pole(), 0.001);']]), [['6.0', '6', '6.00']], T('Trójkąt prostokątny: 3 · 4 / 2 = 6.', 'A right triangle: 3 · 4 / 2 = 6.')),
        RES(2, TRF([['Obwod_Boki223_Zwraca7', 'Assert.AreEqual(7.0, new Trojkat(2, 2, 3).Obwod(), 0.001);'], ['Pole_Boki6810_Zwraca24', 'Assert.AreEqual(24.0, new Trojkat(6, 8, 10).Pole(), 0.001);'], ['Konstruktor_Ujemny_Rzuca', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(3, -4, 5));'], ['Pole_Boki345_BezDelty', 'Assert.AreEqual(6.0, new Trojkat(3, 4, 5).Pole());']]), [[4, 0], [3, 1], [2, 2], [1, 3]], T('Wszystkie przechodzą – dla 3-4-5 Heron daje dokładnie 6 (√36), więc i bez delty jest zielono. Ale nie licz na to przy innych danych!', 'All pass – for 3-4-5 Heron gives exactly 6 (√36), so it is green even without a delta. But do not count on that for other data!')),
        WHICH(2, TRF([['Pole_Rownoboczny1', 'Assert.AreEqual(0.433, new Trojkat(1, 1, 1).Pole(), 0.001);'], ['Pole_Rownoboczny1_BezDelty', 'Assert.AreEqual(0.433, new Trojkat(1, 1, 1).Pole());'], ['Obwod_Rownoboczny1', 'Assert.AreEqual(3.0, new Trojkat(1, 1, 1).Obwod());']]), ['Pole_Rownoboczny1_BezDelty', 'Pole_Rownoboczny1', '—', 'Obwod_Rownoboczny1, Pole_Rownoboczny1_BezDelty'], T('√3/4 = 0,4330127… – bez delty nie równa się 0,433.', '√3/4 = 0.4330127… – without a delta it does not equal 0.433.')),
        BUG(2, { 'Trojkat.cs': TROJ, 'TrojkatTests.cs': MST('Geometria', 'TrojkatTests', [['Obwod_Boki345_Zwraca12', 'Assert.AreEqual(12.0, new Trojkat(3, 4, 5).Obwod(), 0.001);']], { ns: 'Testy' }).replace('using Geometria;', 'using Geometria.Testy;') }, 'using Geometria.Testy;', 'using Geometria;', T('Using ma wskazywać przestrzeń nazw <b>aplikacji</b> (<code>Geometria</code>). <code>Geometria.Testy</code> nie istnieje – błąd CS0234.', 'The using must point to the <b>app</b> namespace (<code>Geometria</code>). <code>Geometria.Testy</code> does not exist – error CS0234.')),
        TESTS(2, T('Napisz komplet testów klasy <code>Trojkat</code> (co najmniej 4): istnienie, obwód, pole z deltą i wyjątek. Użyj konwencji nazw.', 'Write a set of <code>Trojkat</code> tests (at least 4): existence, perimeter, area with a delta and the exception. Use the naming convention.'),
          { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MST('Geometria', 'TrojkatTests', [['TestMethod1', '']]),
          T_DOK,
          [[T('obwód bez boku C', 'the perimeter without side C'), 'return A + B + C;', 'return A + B;'], [T('p = obwód', 'p = the perimeter'), 'double p = Obwod() / 2;', 'double p = Obwod();'], [T('bok 0 dozwolony', 'side 0 allowed'), 'a <= 0 || b <= 0 || c <= 0', 'a < 0 || b < 0 || c < 0'], [T('zawsze istnieje', 'always exists'), 'return A + B > C && A + C > B && B + C > A;', 'return true;']],
          T('Np. testy z teorii: <code>CzyIstnieje_Boki345_ZwracaTrue</code>, <code>CzyIstnieje_Boki129_ZwracaFalse</code>, <code>Obwod_Boki345_Zwraca12</code>, <code>Pole_Boki345_Zwraca6</code>, <code>Konstruktor_BokZerowy_RzucaArgumentException</code>.', 'E.g. the theory tests: <code>CzyIstnieje_Boki345_ZwracaTrue</code>, <code>CzyIstnieje_Boki129_ZwracaFalse</code>, <code>Obwod_Boki345_Zwraca12</code>, <code>Pole_Boki345_Zwraca6</code>, <code>Konstruktor_BokZerowy_RzucaArgumentException</code>.'),
          { min: 4, need: [NAME_RE] }),
        FILL(2, T('Uzupełnij typ wyjątku dla boku zerowego.', 'Complete the exception type for a zero side.'), TRF([['Konstruktor_BokZerowy', 'Assert.ThrowsException<___>(() => new Trojkat(3, 0, 5));']]), ['ArgumentException'], T('Konstruktor rzuca <code>ArgumentException</code>.', 'The constructor throws <code>ArgumentException</code>.')),
        IMPL(3, T('Napisz klasę <code>Trojkat</code> zgodnie z testami (konstruktor z walidacją, <code>CzyIstnieje</code>, <code>Obwod</code>, <code>Pole</code> ze wzoru Herona).', 'Write the <code>Trojkat</code> class according to the tests (a validating constructor, <code>CzyIstnieje</code>, <code>Obwod</code>, <code>Pole</code> from Heron’s formula).'),
          { 'TrojkatTests.cs': T_DOK.replace("        [TestMethod]\n        public void Konstruktor_", "        [TestMethod]\n        public void Pole_NieIstnieje_Zwraca0()\n        {\n            Assert.AreEqual(0.0, new Trojkat(1, 2, 9).Pole(), 0.001);\n        }\n\n        [TestMethod]\n        public void Konstruktor_") }, 'Trojkat.cs',
          NSC('Geometria', 'public class Trojkat\n{\n    public double A { get; }\n    public double B { get; }\n    public double C { get; }\n\n    public Trojkat(double a, double b, double c)\n    {\n    }\n\n    public bool CzyIstnieje()\n    {\n        return false;\n    }\n\n    public double Obwod()\n    {\n        return 0;\n    }\n\n    public double Pole()\n    {\n        return 0;\n    }\n}'), TROJ,
          T('Konstruktor: wyjątek dla boku ≤ 0, potem przypisania. <code>Pole</code>: 0, gdy trójkąt nie istnieje; inaczej <code>p = Obwod() / 2</code> i <code>Math.Sqrt(p * (p - A) * (p - B) * (p - C))</code>.', 'Constructor: an exception for a side ≤ 0, then the assignments. <code>Pole</code>: 0 when the triangle does not exist; otherwise <code>p = Obwod() / 2</code> and <code>Math.Sqrt(p * (p - A) * (p - B) * (p - C))</code>.')),
        TESTS(3, T('Napisz testy przypadków brzegowych klasy <code>Trojkat</code>: trójkąt zdegenerowany (1-1-2), bok 0 w każdej pozycji. Nazwy według konwencji.', 'Write edge-case tests of <code>Trojkat</code>: a degenerate triangle (1-1-2), side 0 in each position. Names following the convention.'),
          { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MST('Geometria', 'TrojkatTests', []),
          MST('Geometria', 'TrojkatTests', [['CzyIstnieje_Zdegenerowany_ZwracaFalse', 'Assert.IsFalse(new Trojkat(1, 1, 2).CzyIstnieje());'], ['Konstruktor_ZeroA_RzucaWyjatek', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(0, 1, 1));'], ['Konstruktor_ZeroB_RzucaWyjatek', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(1, 0, 1));'], ['Konstruktor_ZeroC_RzucaWyjatek', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(1, 1, 0));']]),
          [[T('dopuszcza zdegenerowany', 'allows a degenerate triangle'), 'A + B > C', 'A + B >= C'], [T('nie sprawdza boku a', 'does not check side a'), 'a <= 0 || ', ''], [T('nie sprawdza boku b', 'does not check side b'), ' || b <= 0', ''], [T('nie sprawdza boku c', 'does not check side c'), ' || c <= 0', '']],
          T('Cztery testy: 1-1-2 → false oraz wyjątek dla zera kolejno na pozycji a, b i c.', 'Four tests: 1-1-2 → false and the exception for zero in position a, b and c in turn.'), { min: 4, need: [NAME_RE] }),
        QZ(3, T('Masz 40 minut na część z testami. Co jest najważniejsze, żeby zdobyć punkty?', 'You have 40 minutes for the testing part. What matters most to score points?'), [T('działający projekt testów, kilka różnych sensownych przypadków, AAA, nazwy, dwa zrzuty', 'a working test project, a few different meaningful cases, AAA, names, two screenshots'), T('jak najwięcej testów tego samego przypadku', 'as many tests of the same case as possible'), T('piękne kolory w Visual Studio', 'nice colours in Visual Studio'), T('tylko zrzuty ekranu', 'only the screenshots')], T('Jakość i różnorodność przypadków + dokumentacja.', 'Quality and variety of cases + documentation.')),
      ],
    },
  ],
});

// zadania praktyczne
const MTR = (tests) => MST('Geometria', 'TrojkatTests', tests);
MORE('dokumentacja', 0, [
  TESTS(1, T('Napisz test <code>Obwod</code> dla boków 2, 3, 4 (wynik 9) i nazwij go według wzoru Metoda_Scenariusz_Wynik.', 'Write an <code>Obwod</code> test for sides 2, 3, 4 (result 9) and name it using the Method_Scenario_Result pattern.'), { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MTR([['Test1', '']]),
    MTR([['Obwod_Boki234_Zwraca9', 'var t = new Trojkat(2, 3, 4);\nAssert.AreEqual(9.0, t.Obwod(), 0.001);']]),
    [[T('pomija bok C', 'skips side C'), 'return A + B + C;', 'return A + B;'], [T('dwa razy bok B', 'side B twice'), 'return A + B + C;', 'return A + B + B;']],
    T('Np. <code>Obwod_Boki234_Zwraca9</code>; różne długości boków wykryją pomyłkę w sumie.', 'E.g. <code>Obwod_Boki234_Zwraca9</code>; different side lengths catch a mistake in the sum.'), { need: [NAME_RE] }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Trojkat</code> metodę <code>public bool CzyRownoboczny()</code>.', 'The tests are ready. Add <code>public bool CzyRownoboczny()</code> to the <code>Trojkat</code> class.'), { 'TrojkatTests.cs': MTR([['CzyRownoboczny_Boki333_ZwracaTrue', 'Assert.IsTrue(new Trojkat(3, 3, 3).CzyRownoboczny());'], ['CzyRownoboczny_Boki334_ZwracaFalse', 'Assert.IsFalse(new Trojkat(3, 3, 4).CzyRownoboczny());'], ['CzyRownoboczny_Boki433_ZwracaFalse', 'Assert.IsFalse(new Trojkat(4, 3, 3).CzyRownoboczny());']]) }, 'Trojkat.cs', CSADD(TROJ, '// TODO: public bool CzyRownoboczny()'), CSADD(TROJ, 'public bool CzyRownoboczny()\n{\n    return A == B && B == C;\n}'), T('Wystarczą dwa porównania: <code>A == B &amp;&amp; B == C</code>.', 'Two comparisons are enough: <code>A == B &amp;&amp; B == C</code>.')),
]);
MORE('dokumentacja', 1, [
  TESTS(1, T('Napisz test: <code>new Trojkat(3, -4, 5)</code> rzuca <code>ArgumentException</code>. Nazwij go według wzoru Metoda_Scenariusz_Wynik.', 'Write a test: <code>new Trojkat(3, -4, 5)</code> throws <code>ArgumentException</code>. Name it using the Method_Scenario_Result pattern.'), { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MTR([['Test1', '']]),
    MTR([['Konstruktor_UjemnyBokB_RzucaArgumentException', 'Assert.ThrowsException<ArgumentException>(() => new Trojkat(3, -4, 5));']]),
    [[T('nie sprawdza boku b', 'does not check side b'), 'a <= 0 || b <= 0 || c <= 0', 'a <= 0 || c <= 0'], [T('zły typ wyjątku', 'the wrong exception type'), 'throw new ArgumentException("Boki muszą być dodatnie.");', 'throw new InvalidOperationException("Boki muszą być dodatnie.");']],
    T('Np. <code>Konstruktor_UjemnyBokB_RzucaArgumentException</code> z <code>Assert.ThrowsException&lt;ArgumentException&gt;</code>.', 'E.g. <code>Konstruktor_UjemnyBokB_RzucaArgumentException</code> with <code>Assert.ThrowsException&lt;ArgumentException&gt;</code>.'), { need: [NAME_RE] }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Trojkat</code> metodę <code>public string Rodzaj()</code>: "nie istnieje", "równoboczny", "równoramienny" albo "różnoboczny".', 'The tests are ready. Add <code>public string Rodzaj()</code> to the <code>Trojkat</code> class: "nie istnieje", "równoboczny", "równoramienny" or "różnoboczny".'), { 'TrojkatTests.cs': MTR([['Rodzaj_Boki333_Rownoboczny', 'Assert.AreEqual("równoboczny", new Trojkat(3, 3, 3).Rodzaj());'], ['Rodzaj_Boki558_Rownoramienny', 'Assert.AreEqual("równoramienny", new Trojkat(5, 5, 8).Rodzaj());'], ['Rodzaj_Boki585_Rownoramienny', 'Assert.AreEqual("równoramienny", new Trojkat(5, 8, 5).Rodzaj());'], ['Rodzaj_Boki855_Rownoramienny', 'Assert.AreEqual("równoramienny", new Trojkat(8, 5, 5).Rodzaj());'], ['Rodzaj_Boki345_Roznoboczny', 'Assert.AreEqual("różnoboczny", new Trojkat(3, 4, 5).Rodzaj());'], ['Rodzaj_Boki229_NieIstnieje', 'Assert.AreEqual("nie istnieje", new Trojkat(2, 2, 9).Rodzaj());']]) }, 'Trojkat.cs', CSADD(TROJ, '// TODO: public string Rodzaj()'), CSADD(TROJ, 'public string Rodzaj()\n{\n    if (!CzyIstnieje())\n    {\n        return "nie istnieje";\n    }\n    if (A == B && B == C)\n    {\n        return "równoboczny";\n    }\n    if (A == B || B == C || A == C)\n    {\n        return "równoramienny";\n    }\n    return "różnoboczny";\n}'), T('Kolejność ma znaczenie: najpierw „nie istnieje” (2, 2, 9 ma dwa równe boki!), potem równoboczny, potem dowolna para równych boków.', 'The order matters: first “nie istnieje” (2, 2, 9 has two equal sides!), then equilateral, then any pair of equal sides.')),
]);
MORE('dokumentacja', 2, [
  TESTS(2, T('Napisz testy <code>Pole</code>: dla boków 1, 2, 9 (trójkąt nie istnieje) wynik 0, a dla 3, 4, 5 – 6. Nazwij je według wzoru Metoda_Scenariusz_Wynik.', 'Write <code>Pole</code> tests: for sides 1, 2, 9 (no triangle) the result is 0, and for 3, 4, 5 – 6. Name them using the Method_Scenario_Result pattern.'), { 'Trojkat.cs': TROJ }, 'TrojkatTests.cs', MTR([['Test1', ''], ['Test2', '']]),
    MTR([['Pole_Boki129_Zwraca0', 'Assert.AreEqual(0.0, new Trojkat(1, 2, 9).Pole(), 0.001);'], ['Pole_Boki345_Zwraca6', 'Assert.AreEqual(6.0, new Trojkat(3, 4, 5).Pole(), 0.001);']]),
    [[T('liczy pole nieistniejącego trójkąta', 'computes the area of a non-existent triangle'), 'if (!CzyIstnieje())', 'if (false)'], [T('cały obwód zamiast połowy', 'the whole perimeter instead of half'), 'double p = Obwod() / 2;', 'double p = Obwod();']],
    T('Liczby zmiennoprzecinkowe porównuj z dokładnością: <code>Assert.AreEqual(6.0, t.Pole(), 0.001)</code>.', 'Compare floating-point numbers with a tolerance: <code>Assert.AreEqual(6.0, t.Pole(), 0.001)</code>.'), { min: 2, need: [NAME_RE] }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Trojkat</code> metodę <code>public bool CzyProstokatny()</code> – twierdzenie Pitagorasa dla dowolnej kolejności boków, z tolerancją 1e-9; nieistniejący trójkąt – false.', 'The tests are ready. Add <code>public bool CzyProstokatny()</code> to the <code>Trojkat</code> class – the Pythagorean theorem for any order of sides, with a tolerance of 1e-9; a non-existent triangle – false.'), { 'TrojkatTests.cs': MTR([['CzyProstokatny_Boki345_ZwracaTrue', 'Assert.IsTrue(new Trojkat(3, 4, 5).CzyProstokatny());'], ['CzyProstokatny_Boki534_ZwracaTrue', 'Assert.IsTrue(new Trojkat(5, 3, 4).CzyProstokatny());'], ['CzyProstokatny_PierwiastekZ2_ZwracaTrue', 'Assert.IsTrue(new Trojkat(1, 1, Math.Sqrt(2)).CzyProstokatny());'], ['CzyProstokatny_Boki234_ZwracaFalse', 'Assert.IsFalse(new Trojkat(2, 3, 4).CzyProstokatny());']]) }, 'Trojkat.cs', CSADD(TROJ, '// TODO: public bool CzyProstokatny()'), CSADD(TROJ, 'public bool CzyProstokatny()\n{\n    if (!CzyIstnieje())\n    {\n        return false;\n    }\n    return Prawie(A * A + B * B, C * C) || Prawie(A * A + C * C, B * B) || Prawie(B * B + C * C, A * A);\n}\n\nprivate static bool Prawie(double x, double y)\n{\n    return Math.Abs(x - y) < 1e-9;\n}'), T('Sprawdź trzy możliwości (każdy bok jako przeciwprostokątna) i porównuj z tolerancją <code>Math.Abs(x - y) &lt; 1e-9</code> – √2 · √2 nie daje dokładnie 2.', 'Check three possibilities (each side as the hypotenuse) and compare with a tolerance <code>Math.Abs(x - y) &lt; 1e-9</code> – √2 · √2 is not exactly 2.')),
]);
