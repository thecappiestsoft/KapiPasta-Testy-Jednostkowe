// Dział 1: Konfiguracja projektu testowego (Visual Studio 2022 + Microsoft CppUnitTest / GoogleTest)
const KALK = HDR(c`class Kalkulator
{
public:
    int dodaj(int a, int b)
    {
        return a + b;
    }

    int odejmij(int a, int b)
    {
        return a - b;
    }

    int pomnoz(int a, int b)
    {
        return a * b;
    }
};`);
const KALK_MAIN = MAINC(c`Kalkulator kalkulator;
int a, b;
cout << "a = ";
cin >> a;
cout << "b = ";
cin >> b;
cout << "Suma: " << kalkulator.dodaj(a, b) << endl;`, { hdrs: ['Kalkulator.h'] });
const KT = (tests, o) => UT('KalkulatorTest', tests, Object.assign({ hdrs: ['Kalkulator.h'] }, o));
const T_KALK = KT([
  ['Dodaj_2i3_Zwraca5', '// Arrange\nKalkulator kalkulator;\n// Act\nint wynik = kalkulator.dodaj(2, 3);\n// Assert\n@EQ(5, wynik);'],
  ['Odejmij_10i4_Zwraca6', 'Kalkulator kalkulator;\nint wynik = kalkulator.odejmij(10, 4);\n@EQ(6, wynik);'],
]);
const KF = (tests, o) => ({ 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': KT(tests, o) });
const DZIEL = HDR(c`class Kalkulator
{
public:
    int podziel(int a, int b)
    {
        return a / b;
    }
};`);
const CENNIK_H = HDR(c`class Cennik
{
public:
    static double cenaBrutto(double netto)
    {
        return netto * 1.23;
    }
};`);
// wersja z deklaracją w .h i definicjami w .cpp
const KALK2_H = HDR(c`class Kalkulator
{
public:
    int dodaj(int a, int b);
    int pomnoz(int a, int b);
};`);
const KALK2_CPP = CPPF('Kalkulator.h', c`int Kalkulator::dodaj(int a, int b)
{
    return a + b;
}

int Kalkulator::pomnoz(int a, int b)
{
    return a * b;
}`);
const PROJ_MS = TABLE(['projekt', 'szablon w Visual Studio', 'pliki'], [
  ['<b>Kapi</b> – aplikacja', '<i>Aplikacja konsoli</i> (C++)', '<code>Kalkulator.h</code>, <code>Kalkulator.cpp</code>, <code>main.cpp</code>'],
  ['<b>KapiTesty</b> – testy', F2('<i>Projekt testów jednostkowych natywnych</i> (Native Unit Test Project)', '<i>Projekt Google Test</i> (Google Test)'), '<code>pch.h</code>, <code>KalkulatorTest.cpp</code>'],
]);
const PROJ_EN = TABLE(['project', 'Visual Studio template', 'files'], [
  ['<b>Kapi</b> – the application', '<i>Console App</i> (C++)', '<code>Kalkulator.h</code>, <code>Kalkulator.cpp</code>, <code>main.cpp</code>'],
  ['<b>KapiTesty</b> – the tests', F2('<i>Native Unit Test Project</i>', '<i>Google Test</i> project'), '<code>pch.h</code>, <code>KalkulatorTest.cpp</code>'],
]);

CH({
  id: 'konfig',
  icon: { strazak: '🧰', fotograf: '🎒', nauczyciel: '🗂️' },
  name: { neutral: T('Konfiguracja projektu testowego', 'Setting up a test project'), strazak: T('Remiza i sprzęt testowy', 'Fire station and test gear'), fotograf: T('Studio i statyw testowy', 'Studio and test tripod'), nauczyciel: T('Dziennik i pokój nauczycielski', 'Register and staff room') },
  topic: T(`${FWN} w Visual Studio 2022, projekt testów, #include, Eksplorator testów`, `${FWN} in Visual Studio 2022, the test project, #include, Test Explorer`),
  outcomes: T('Tworzy projekt testów jednostkowych w Visual Studio i łączy go z testowaną aplikacją konsolową C++ (#include, ścieżki, linkowanie).', 'Creates a unit test project in Visual Studio and links it with the tested C++ console application (#include, paths, linking).'),
  lessons: [
    {
      id: 'cpp-projekt', title: T('Rozwiązanie z projektem testów', 'A solution with a test project'),
      theory: T(`<p>W C++ testy piszesz w <b>osobnym projekcie</b> tego samego rozwiązania (<i>solution</i>) Visual Studio. W tym kursie używasz frameworka <b>${FWN}</b> (zmienisz go w ustawieniach kursu).</p>
${PROJ_MS}
<p>Projekt testów dodajesz tak: prawy klik na rozwiązaniu → <b>Dodaj → Nowy projekt…</b> → ${F2('<b>Projekt testów jednostkowych natywnych</b>', '<b>Google Test</b> (VS zainstaluje adapter Google Test)')}. Żeby testy widziały kod aplikacji:</p>
<ol><li><b>Właściwości projektu testów → C/C++ → Ogólne → Dodatkowe katalogi plików nagłówkowych</b>: <code>$(SolutionDir)Kapi</code> – wtedy działa <code>#include "Kalkulator.h"</code>,</li>
<li>gdy metody są zdefiniowane w <code>Kalkulator.cpp</code>: <b>Konsolidator → Dane wejściowe → Dodatkowe zależności</b>: <code>$(SolutionDir)Kapi\\x64\\Debug\\Kalkulator.obj</code> (albo dodaj plik <code>.cpp</code> do projektu testów). Bez tego budowanie kończy się błędem <b>LNK2019</b> „unresolved external symbol”.</li></ol>
<p>Plik <code>main.cpp</code> (z funkcją <code>main</code>) <b>nie</b> trafia do projektu testów – ${F2('projekt testów to biblioteka DLL, którą uruchamia Eksplorator testów', 'Google Test ma własną funkcję <code>main</code>')}.</p>
${PRE(T_KALK)}
${EXAM('w poleceniu często jest: „utwórz projekt testów jednostkowych w tym samym rozwiązaniu” i „przetestuj metodę klasy”. Pamiętaj o <code>#include</code> nagłówka testowanej klasy – bez niego kompilator zgłosi <code>C2065: \'Kalkulator\': undeclared identifier</code>.')}`,
      `<p>In C++ the tests live in a <b>separate project</b> of the same Visual Studio solution. In this course you use <b>${FWN}</b> (you can switch it in the course settings).</p>
${PROJ_EN}
<p>Add the test project: right-click the solution → <b>Add → New Project…</b> → ${F2('<b>Native Unit Test Project</b>', '<b>Google Test</b> (VS installs the Google Test adapter)')}. So that the tests see the application code:</p>
<ol><li><b>Test project Properties → C/C++ → General → Additional Include Directories</b>: <code>$(SolutionDir)Kapi</code> – then <code>#include "Kalkulator.h"</code> works,</li>
<li>when the methods are defined in <code>Kalkulator.cpp</code>: <b>Linker → Input → Additional Dependencies</b>: <code>$(SolutionDir)Kapi\\x64\\Debug\\Kalkulator.obj</code> (or add the <code>.cpp</code> file to the test project). Without it the build fails with <b>LNK2019</b> “unresolved external symbol”.</li></ol>
<p>The <code>main.cpp</code> file (with <code>main</code>) does <b>not</b> go into the test project – ${F2('the test project is a DLL run by Test Explorer', 'Google Test has its own <code>main</code>')}.</p>
${PRE(T_KALK)}
${EXAM('a task often says: “create a unit test project in the same solution” and “test a method of the class”. Remember to <code>#include</code> the header of the tested class – without it the compiler reports <code>C2065: \'Kalkulator\': undeclared identifier</code>.')}`),
      ex: [EX({ 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': T_KALK }, T('Dwa testy, dwa zielone wyniki w Eksploratorze testów.', 'Two tests, two green results in Test Explorer.'))],
      tasks: [
        QZ(1, T(`Jaki szablon projektu wybierasz w Visual Studio dla testów ${FWN}?`, `Which Visual Studio project template do you pick for ${FWN} tests?`), [F2(T('Projekt testów jednostkowych natywnych', 'Native Unit Test Project'), T('Projekt Google Test', 'Google Test project')), T('Aplikacja konsoli', 'Console App'), T('Projekt pusty', 'Empty Project'), T('Aplikacja Windows Forms', 'Windows Forms App')], T(`Testy ${FWN} mają własny szablon projektu, który od razu dołącza bibliotekę frameworka.`, `${FWN} tests have their own project template that already links the framework library.`)),
        QZ(1, T('Które dyrektywy włączają testowaną klasę i framework do pliku testów?', 'Which directives bring the tested class and the framework into the test file?'), [F2('#include "CppUnitTest.h" i #include "Kalkulator.h"', '#include "pch.h" (w nim gtest/gtest.h) i #include "Kalkulator.h"'), '#include <iostream> i using namespace std;', 'import Kalkulator;', '#pragma once'], F2(T('CppUnitTest.h daje TEST_CLASS, TEST_METHOD i Assert, a Kalkulator.h – deklarację klasy.', 'CppUnitTest.h gives TEST_CLASS, TEST_METHOD and Assert, and Kalkulator.h – the class declaration.'), T('pch.h projektu Google Test dołącza gtest/gtest.h (TEST, EXPECT_EQ), a Kalkulator.h – deklarację klasy.', 'The Google Test project\'s pch.h includes gtest/gtest.h (TEST, EXPECT_EQ), and Kalkulator.h – the class declaration.'))),
        FILL(1, T('Dołącz nagłówek testowanej klasy.', 'Include the header of the tested class.'), { 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': T_KALK.replace('#include "Kalkulator.h"', '#include "___"') }, ['Kalkulator.h'], T('Nazwa pliku w cudzysłowie: <code>#include "Kalkulator.h"</code> – cudzysłów oznacza własny plik projektu.', 'File name in quotes: <code>#include "Kalkulator.h"</code> – quotes mean your own project file.')),
        FILL(1, T('Uzupełnij makro, które definiuje test.', 'Complete the macro that defines a test.'), { 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': T_KALK.replace(F2('TEST_METHOD(Odejmij', 'TEST(KalkulatorTest, Odejmij'), F2('___(Odejmij', '___(KalkulatorTest, Odejmij')) }, [F2('TEST_METHOD', 'TEST')], F2(T('<code>TEST_METHOD(Nazwa)</code> wewnątrz <code>TEST_CLASS</code> to jeden test.', '<code>TEST_METHOD(Name)</code> inside <code>TEST_CLASS</code> is one test.'), T('<code>TEST(Grupa, Nazwa)</code> to jeden test – pierwsza nazwa grupuje testy w Eksploratorze.', '<code>TEST(Suite, Name)</code> is one test – the first name groups the tests in Test Explorer.'))),
        RES(1, KF([['Dodaj_2i2_Zwraca4', 'Kalkulator k;\n@EQ(4, k.dodaj(2, 2));'], ['Pomnoz_2i2_Zwraca5', 'Kalkulator k;\n@EQ(5, k.pomnoz(2, 2));']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('2 × 2 = 4, a drugi test oczekuje 5 – jeden czerwony.', '2 × 2 = 4, but the second test expects 5 – one red.')),
        BUG(1, { 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': T_KALK.replace('#include "Kalkulator.h"', '#include "Kalkultor.h"') }, '#include "Kalkultor.h"', '#include "Kalkulator.h"', T('Literówka w nazwie pliku: kompilator zgłasza <code>C1083: Cannot open include file</code>. Nazwa musi się zgadzać z plikiem <code>Kalkulator.h</code>.', 'A typo in the file name: the compiler reports <code>C1083: Cannot open include file</code>. The name must match the <code>Kalkulator.h</code> file.')),
        QZ(1, T('Co oznacza <code>#pragma once</code> na początku <code>Kalkulator.h</code>?', 'What does <code>#pragma once</code> at the top of <code>Kalkulator.h</code> mean?'), [T('Nagłówek zostanie dołączony tylko raz, nawet jeśli wiele plików go włącza', 'The header is included only once, even if many files include it'), T('Klasa ma tylko jedną metodę', 'The class has only one method'), T('Testy uruchomią się jeden raz', 'The tests run once'), T('Plik jest tylko do odczytu', 'The file is read-only')], T('<code>#pragma once</code> chroni przed podwójną definicją klasy (błąd C2011), gdy nagłówek trafia do pliku kilkoma drogami.', '<code>#pragma once</code> protects against a double class definition (error C2011) when the header reaches a file in several ways.')),
        OUT(2, { 'Kalkulator.h': KALK, 'main.cpp': KALK_MAIN }, ['a = 4\nb = 5\nSuma: 9', 'a = b = Suma: 9', 'Suma: 9', 'a = 4\nb = 5\nSuma: 45'], T('Program wypisuje pytania, a wpisane liczby 4 i 5 widać w konsoli; suma to 9.', 'The program prints the prompts, and the typed numbers 4 and 5 appear in the console; the sum is 9.'), { stdin: '4\n5\n', main: 'main.cpp' }),
        QZ(3, T('Testy korzystają z <code>Kalkulator.h</code>, a metody są zdefiniowane w <code>Kalkulator.cpp</code>. Budowanie projektu testów kończy się błędem <b>LNK2019 unresolved external symbol</b>. Co poprawić?', 'The tests use <code>Kalkulator.h</code>, and the methods are defined in <code>Kalkulator.cpp</code>. Building the test project fails with <b>LNK2019 unresolved external symbol</b>. What do you fix?'), [T('Dołączyć Kalkulator.obj (albo Kalkulator.cpp) do projektu testów', 'Link Kalkulator.obj (or add Kalkulator.cpp) to the test project'), T('Dopisać #pragma once w testach', 'Add #pragma once to the tests'), T('Zmienić TEST na TEST_F', 'Change TEST to TEST_F'), T('Usunąć using namespace std;', 'Remove using namespace std;')], T('LNK2019 to błąd konsolidatora: deklaracje z nagłówka są, ale brakuje skompilowanych definicji metod.', 'LNK2019 is a linker error: the declarations from the header are there, but the compiled method definitions are missing.')),
        RES(2, { 'Kalkulator.h': KALK2_H, 'Kalkulator.cpp': KALK2_CPP, 'KalkulatorTest.cpp': KT([['Dodaj_3i4_Zwraca7', 'Kalkulator k;\n@EQ(7, k.dodaj(3, 4));'], ['Pomnoz_3i4_Zwraca12', 'Kalkulator k;\n@EQ(12, k.pomnoz(3, 4));']]) }, [[2, 0], [0, 2], [1, 1], [0, 0]], T('Kalkulator.cpp jest w projekcie testów, więc definicje metod się linkują – oba testy zielone.', 'Kalkulator.cpp is in the test project, so the method definitions link – both tests green.')),
        FILL(2, T('Uzupełnij definicję metody poza klasą (w <code>Kalkulator.cpp</code>).', 'Complete the method definition outside the class (in <code>Kalkulator.cpp</code>).'), { 'Kalkulator.h': KALK2_H, 'Kalkulator.cpp': KALK2_CPP.replace('int Kalkulator::pomnoz', 'int Kalkulator___pomnoz'), 'KalkulatorTest.cpp': KT([['Pomnoz_2i5_Zwraca10', 'Kalkulator k;\n@EQ(10, k.pomnoz(2, 5));']]) }, ['::'], T('Definicja poza klasą: <code>typ Klasa::metoda(…)</code> – operator zakresu <code>::</code> wskazuje klasę.', 'A definition outside the class: <code>type Class::method(…)</code> – the scope operator <code>::</code> names the class.')),
        TESTS(2, T('Napisz test metody <code>pomnoz</code>: 4 × 5 ma dać 20.', 'Write a test of <code>pomnoz</code>: 4 × 5 must give 20.'), { 'Kalkulator.h': KALK }, 'KalkulatorTest.cpp', KT([['Pomnoz_4i5_Zwraca20', '// Arrange\n\n// Act\n\n// Assert\n']]), KT([['Pomnoz_4i5_Zwraca20', '// Arrange\nKalkulator k;\n// Act\nint wynik = k.pomnoz(4, 5);\n// Assert\n@EQ(20, wynik);']]),
          [[T('pomnoz dodaje', 'pomnoz adds'), 'return a * b;', 'return a + b;'], [T('pomnoz zwraca 0', 'pomnoz returns 0'), 'return a * b;', 'return 0;']],
          T(`Utwórz obiekt <code>Kalkulator k;</code>, wywołaj <code>k.pomnoz(4, 5)</code> i porównaj z 20: <code>${A.EQ}(20, wynik)</code>.`, `Create <code>Kalkulator k;</code>, call <code>k.pomnoz(4, 5)</code> and compare with 20: <code>${A.EQ}(20, wynik)</code>.`)),
      ],
    },
    {
      id: 'cpp-pierwszy', title: T('Budowa pierwszego testu', 'Anatomy of the first test'),
      theory: T(`<p>Plik testów ${FWN} wygląda zawsze podobnie:</p>
${TABLE(['element', 'znaczenie'], F2([
  ['<code>#include "pch.h"</code>', 'prekompilowany nagłówek projektu testów (pierwsza linia pliku)'],
  ['<code>#include "CppUnitTest.h"</code>', 'framework: <code>TEST_CLASS</code>, <code>TEST_METHOD</code>, <code>Assert</code>'],
  ['<code>using namespace Microsoft::VisualStudio::CppUnitTestFramework;</code>', 'bez tej linii trzeba pisać pełną nazwę <code>Microsoft::…::Assert::AreEqual</code> (inaczej błąd C2653)'],
  ['<code>TEST_CLASS(KalkulatorTest)</code>', 'klasa testów – grupa w Eksploratorze testów; po <code>{</code> musi być <code>public:</code>'],
  ['<code>TEST_METHOD(Dodaj_2i3_Zwraca5)</code>', 'jeden test – metoda bez parametrów'],
  ['<code>Assert::AreEqual(oczekiwana, wynik)</code>', 'asercja: najpierw wartość <b>oczekiwana</b>, potem rzeczywista'],
], [
  ['<code>#include "pch.h"</code>', 'prekompilowany nagłówek projektu (dołącza <code>gtest/gtest.h</code>)'],
  ['<code>TEST(KalkulatorTest, Dodaj_2i3_Zwraca5)</code>', 'jeden test: <b>grupa</b> (test suite) i <b>nazwa testu</b>'],
  ['<code>EXPECT_EQ(oczekiwana, wynik)</code>', 'asercja; przy błędzie test jest czerwony, ale wykonuje się dalej'],
  ['<code>ASSERT_EQ(oczekiwana, wynik)</code>', 'asercja „krytyczna” – przy błędzie przerywa test'],
  ['brak <code>main</code>', 'Google Test ma własną funkcję <code>main</code>, która znajduje i uruchamia wszystkie testy'],
]))}
<p>Nazwy testów piszemy według wzorca <b>Metoda_Scenariusz_OczekiwanyWynik</b>, np. <code>Dodaj_2i3_Zwraca5</code> – w Eksploratorze testów od razu widać, co się zepsuło.</p>
${PRE(TM('Dodaj_2i3_Zwraca5', 'Kalkulator kalkulator;\nint wynik = kalkulator.dodaj(2, 3);\n@EQ(5, wynik);'))}
${TIP(F2('W CppUnitTest obie wartości w <code>Assert::AreEqual</code> muszą mieć <b>ten sam typ</b>: <code>Assert::AreEqual(3, v.size())</code> się nie skompiluje (int i size_t) – napisz <code>(int)v.size()</code>.', 'Kolejność argumentów ma znaczenie tylko dla komunikatu – ale zawsze pisz najpierw wartość oczekiwaną.'))}`,
      `<p>A ${FWN} test file always looks similar:</p>
${TABLE(['element', 'meaning'], F2([
  ['<code>#include "pch.h"</code>', 'the test project\'s precompiled header (first line of the file)'],
  ['<code>#include "CppUnitTest.h"</code>', 'the framework: <code>TEST_CLASS</code>, <code>TEST_METHOD</code>, <code>Assert</code>'],
  ['<code>using namespace Microsoft::VisualStudio::CppUnitTestFramework;</code>', 'without it you must write the full name <code>Microsoft::…::Assert::AreEqual</code> (otherwise error C2653)'],
  ['<code>TEST_CLASS(KalkulatorTest)</code>', 'the test class – a group in Test Explorer; after <code>{</code> there must be <code>public:</code>'],
  ['<code>TEST_METHOD(Dodaj_2i3_Zwraca5)</code>', 'one test – a method without parameters'],
  ['<code>Assert::AreEqual(expected, result)</code>', 'an assertion: the <b>expected</b> value first, then the actual one'],
], [
  ['<code>#include "pch.h"</code>', 'the project\'s precompiled header (includes <code>gtest/gtest.h</code>)'],
  ['<code>TEST(KalkulatorTest, Dodaj_2i3_Zwraca5)</code>', 'one test: a <b>suite</b> and a <b>test name</b>'],
  ['<code>EXPECT_EQ(expected, result)</code>', 'an assertion; on failure the test is red but keeps running'],
  ['<code>ASSERT_EQ(expected, result)</code>', 'a “fatal” assertion – on failure it stops the test'],
  ['no <code>main</code>', 'Google Test has its own <code>main</code> that finds and runs all tests'],
]))}
<p>Name tests with the pattern <b>Method_Scenario_ExpectedResult</b>, e.g. <code>Dodaj_2i3_Zwraca5</code> – Test Explorer immediately shows what broke.</p>
${PRE(TM('Dodaj_2i3_Zwraca5', 'Kalkulator kalkulator;\nint wynik = kalkulator.dodaj(2, 3);\n@EQ(5, wynik);'))}
${TIP(F2('In CppUnitTest both values in <code>Assert::AreEqual</code> must have <b>the same type</b>: <code>Assert::AreEqual(3, v.size())</code> does not compile (int and size_t) – write <code>(int)v.size()</code>.', 'The argument order matters only for the message – but always write the expected value first.'))}`),
      ex: [EX(KF([['Pomnoz_3i3_Zwraca9', 'Kalkulator kalkulator;\nint wynik = kalkulator.pomnoz(3, 3);\n@EQ(9, wynik);'], ['Pomnoz_3i3_Zwraca10', 'Kalkulator kalkulator;\nint wynik = kalkulator.pomnoz(3, 3);\n@EQ(10, wynik);']]), T('Jeden test zielony, drugi czerwony – komunikat pokazuje wartość oczekiwaną i rzeczywistą.', 'One test green, the other red – the message shows the expected and the actual value.'), { green: false })],
      tasks: [
        QZ(1, T('Który argument asercji równości podajesz jako pierwszy?', 'Which argument of the equality assertion comes first?'), [T('Wartość oczekiwaną', 'The expected value'), T('Wynik metody', 'The method result'), T('Nazwę testu', 'The test name'), T('Komunikat', 'The message')], T(`<code>${A.EQ}(oczekiwana, rzeczywista)</code> – dzięki temu komunikat błędu poprawnie opisuje, co było oczekiwane.`, `<code>${A.EQ}(expected, actual)</code> – this way the failure message describes correctly what was expected.`)),
        QZ(1, F2(T('Co musi stać zaraz po klamrze otwierającej <code>TEST_CLASS(…) {</code>?', 'What must come right after the opening brace of <code>TEST_CLASS(…) {</code>?'), T('Co oznacza pierwszy argument makra <code>TEST(KalkulatorTest, Dodaj)</code>?', 'What does the first argument of <code>TEST(KalkulatorTest, Dodaj)</code> mean?')), F2(['public:', 'private:', 'int main()', 'return 0;'], [T('Nazwę grupy testów (test suite)', 'The test suite name'), T('Nazwę testowanej klasy, którą trzeba dołączyć', 'The tested class name that must be included'), T('Liczbę powtórzeń testu', 'The number of test repetitions'), T('Nazwę pliku z testami', 'The test file name')]), F2(T('Metody testowe muszą być publiczne – <code>TEST_CLASS</code> zaczyna się sekcją <code>public:</code>.', 'Test methods must be public – <code>TEST_CLASS</code> starts with a <code>public:</code> section.'), T('Pierwszy argument to grupa (test suite) – może się nazywać dowolnie, np. KalkulatorTest; drugi to nazwa testu.', 'The first argument is the test suite – any name, e.g. KalkulatorTest; the second is the test name.'))),
        FILL(1, T('Wpisz nazwę asercji równości.', 'Type the name of the equality assertion.'), rep(KF([['Dodaj_1i2_Zwraca3', 'Kalkulator k;\n@EQ(3, k.dodaj(1, 2));']]), F2('Assert::AreEqual', 'EXPECT_EQ'), F2('Assert::___', '___')), [F2('AreEqual', 'EXPECT_EQ')], F2(T('<code>Assert::AreEqual(oczekiwana, rzeczywista)</code>.', '<code>Assert::AreEqual(expected, actual)</code>.'), T('<code>EXPECT_EQ(oczekiwana, rzeczywista)</code>.', '<code>EXPECT_EQ(expected, actual)</code>.'))),
        WHICH(2, KF([['Dodaj_2i2_Zwraca4', 'Kalkulator k;\n@EQ(4, k.dodaj(2, 2));'], ['Odejmij_2i2_Zwraca4', 'Kalkulator k;\n@EQ(4, k.odejmij(2, 2));'], ['Pomnoz_2i2_Zwraca4', 'Kalkulator k;\n@EQ(4, k.pomnoz(2, 2));']]), ['Odejmij_2i2_Zwraca4', '—', 'Dodaj_2i2_Zwraca4', 'Odejmij_2i2_Zwraca4, Pomnoz_2i2_Zwraca4'], T('2 + 2 = 4 i 2 × 2 = 4, ale 2 − 2 = 0.', '2 + 2 = 4 and 2 × 2 = 4, but 2 − 2 = 0.')),
        BUG(2, KF([['Dodaj_2i3_Zwraca5', 'Kalkulator k;\nint wynik = k.dodaj(2, 3)\n@EQ(5, wynik);']]), 'int wynik = k.dodaj(2, 3)', 'int wynik = k.dodaj(2, 3);', T('Brakuje średnika. MSVC zgłasza <code>C2143: syntax error: missing \';\'</code> – często w <b>następnej</b> linii, bo dopiero tam widzi problem.', 'A missing semicolon. MSVC reports <code>C2143: syntax error: missing \';\'</code> – often on the <b>next</b> line, because only there it sees the problem.'), { cause: true }),
        BUG(2, KF([['Dodaj_2i3_Zwraca5', 'Kalkulator k;\nint wynik = k.dodja(2, 3);\n@EQ(5, wynik);']]), 'k.dodja(2, 3)', 'int wynik = k.dodaj(2, 3);', T('Literówka w nazwie metody: <code>C2039: \'dodja\': is not a member of \'Kalkulator\'</code>.', 'A typo in the method name: <code>C2039: \'dodja\': is not a member of \'Kalkulator\'</code>.')),
        RES(2, KF([['Dodaj_Ujemne_ZwracaSume', 'Kalkulator k;\n@EQ(-5, k.dodaj(-2, -3));'], ['Odejmij_Ujemne_ZwracaRoznice', 'Kalkulator k;\n@EQ(1, k.odejmij(-2, -3));'], ['Pomnoz_Ujemne_ZwracaDodatnie', 'Kalkulator k;\n@EQ(-6, k.pomnoz(-2, -3));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('−2 × −3 = 6, a nie −6; pozostałe dwa są poprawne.', '−2 × −3 = 6, not −6; the other two are correct.')),
        TESTS(3, T('Napisz <b>dwa</b> testy metody <code>odejmij</code>: 10 − 4 = 6 oraz 4 − 10 = −6.', 'Write <b>two</b> tests of <code>odejmij</code>: 10 − 4 = 6 and 4 − 10 = −6.'), { 'Kalkulator.h': KALK }, 'KalkulatorTest.cpp', KT([['Odejmij_10i4_Zwraca6', '\n'], ['Odejmij_4i10_ZwracaMinus6', '\n']]), KT([['Odejmij_10i4_Zwraca6', 'Kalkulator k;\n@EQ(6, k.odejmij(10, 4));'], ['Odejmij_4i10_ZwracaMinus6', 'Kalkulator k;\n@EQ(-6, k.odejmij(4, 10));']]),
          [[T('odejmij liczy b − a', 'odejmij computes b − a'), 'return a - b;', 'return b - a;'], [T('odejmij zwraca wartość bezwzględną', 'odejmij returns the absolute value'), 'return a - b;', 'return a > b ? a - b : b - a;']],
          T('Drugi test z ujemnym wynikiem wykrywa zamianę kolejności argumentów i wartość bezwzględną.', 'The second test with a negative result catches swapped arguments and the absolute value.'), { min: 2 }),
        IMPL(2, T('Testy są gotowe. Dopisz w klasie metodę <code>int kwadrat(int x)</code>.', 'The tests are ready. Add the method <code>int kwadrat(int x)</code> to the class.'), { 'KalkulatorTest.cpp': KT([['Kwadrat_3_Zwraca9', 'Kalkulator k;\n@EQ(9, k.kwadrat(3));'], ['Kwadrat_Minus4_Zwraca16', 'Kalkulator k;\n@EQ(16, k.kwadrat(-4));']]) }, 'Kalkulator.h', HDR('class Kalkulator\n{\npublic:\n};'), HDR('class Kalkulator\n{\npublic:\n    int kwadrat(int x)\n    {\n        return x * x;\n    }\n};'), T('W sekcji <code>public:</code>: <code>int kwadrat(int x) { return x * x; }</code>.', 'In the <code>public:</code> section: <code>int kwadrat(int x) { return x * x; }</code>.')),
        QZ(3, F2(T('Test zawiera <code>Assert::AreEqual(3, v.size());</code>, gdzie <code>v</code> to <code>vector&lt;int&gt;</code>. Co się stanie?', 'A test contains <code>Assert::AreEqual(3, v.size());</code>, where <code>v</code> is a <code>vector&lt;int&gt;</code>. What happens?'), T('W pierwszym teście jest <code>ASSERT_EQ(1, a);</code>, a w drugim <code>EXPECT_EQ(1, a);</code>. Obie asercje są fałszywe, po każdej jest jeszcze <code>EXPECT_EQ(2, b);</code> (też fałszywa). Ile błędów zgłosi każdy test?', 'The first test has <code>ASSERT_EQ(1, a);</code>, the second <code>EXPECT_EQ(1, a);</code>. Both assertions are false, and each is followed by <code>EXPECT_EQ(2, b);</code> (also false). How many failures does each test report?')),
          F2([T('Błąd kompilacji – argumenty mają różne typy (int i size_t)', 'A compile error – the arguments have different types (int and size_t)'), T('Test przejdzie, jeśli v ma 3 elementy', 'The test passes if v has 3 elements'), T('Test zawsze będzie czerwony', 'The test is always red'), T('Ostrzeżenie, ale test się wykona', 'A warning, but the test runs')], [T('Pierwszy: 1 (ASSERT przerywa test), drugi: 2', 'First: 1 (ASSERT stops the test), second: 2'), T('Oba po 2', 'Both 2'), T('Oba po 1', 'Both 1'), T('Pierwszy: 2, drugi: 1', 'First: 2, second: 1')]),
          F2(T('<code>Assert::AreEqual</code> to szablon <code>AreEqual&lt;T&gt;(const T&amp;, const T&amp;)</code> – 3 to int, a <code>v.size()</code> to size_t, więc kompilator nie wie, czym jest T. Pisz <code>(int)v.size()</code>.', '<code>Assert::AreEqual</code> is a template <code>AreEqual&lt;T&gt;(const T&amp;, const T&amp;)</code> – 3 is an int and <code>v.size()</code> is a size_t, so the compiler cannot decide what T is. Write <code>(int)v.size()</code>.'), T('ASSERT_* kończy test przy pierwszym błędzie, EXPECT_* tylko go zapisuje i test idzie dalej.', 'ASSERT_* ends the test at the first failure, EXPECT_* only records it and the test continues.'))),
        BUG(3, F2({ 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': KT([['Dodaj_2i3_Zwraca5', 'Kalkulator k;\n@EQ(5, k.dodaj(2, 3));']]).replace('using namespace Microsoft::VisualStudio::CppUnitTestFramework;\n', '') }, { 'Kalkulator.h': KALK, 'KalkulatorTest.cpp': KT([['Dodaj_2i3_Zwraca5', 'Kalkulator k;\n@EQ(5, k.dodaj(2, 3));']]).replace('TEST(KalkulatorTest, Dodaj_2i3_Zwraca5)', 'TEST(KalkulatorTest Dodaj_2i3_Zwraca5)') }),
          F2('Assert::AreEqual(5, k.dodaj(2, 3));', 'TEST(KalkulatorTest Dodaj_2i3_Zwraca5)'), F2('Microsoft::VisualStudio::CppUnitTestFramework::Assert::AreEqual(5, k.dodaj(2, 3));', 'TEST(KalkulatorTest, Dodaj_2i3_Zwraca5)'),
          F2(T('Brakuje <code>using namespace Microsoft::VisualStudio::CppUnitTestFramework;</code>, więc kompilator nie zna <code>Assert</code> (<code>C2653</code>). Pełna nazwa z przestrzenią nazw też naprawia błąd.', '<code>using namespace Microsoft::VisualStudio::CppUnitTestFramework;</code> is missing, so the compiler does not know <code>Assert</code> (<code>C2653</code>). The full name with the namespace also fixes it.'), T('Makro <code>TEST</code> potrzebuje dwóch argumentów oddzielonych przecinkiem: grupy i nazwy testu.', 'The <code>TEST</code> macro needs two comma-separated arguments: the suite and the test name.'))),
      ],
    },
    {
      id: 'cpp-uruchamianie', title: T('Eksplorator testów i komunikaty', 'Test Explorer and messages'),
      theory: T(`<p>Po <b>Uruchom wszystkie</b> (Ctrl+R, A) Visual Studio najpierw <b>buduje</b> oba projekty. Jeśli kompilacja się nie uda, testy w ogóle się nie uruchomią – błąd zobaczysz na liście błędów (np. <code>KalkulatorTest.cpp(12,5): error C2065: 'k': undeclared identifier</code>).</p>
${TABLE(['ikona', 'stan testu', 'co znaczy'], [
  ['✔ zielona', 'Zakończone powodzeniem', 'wszystkie asercje prawdziwe'],
  ['✘ czerwona', 'Zakończone niepowodzeniem', 'asercja fałszywa albo test rzucił nieobsłużony wyjątek'],
  ['⊘', 'Pominięte', F2('test oznaczony jako ignorowany', 'nazwa zaczyna się od <code>DISABLED_</code>')],
])}
<p>Komunikat asercji równości ${F2('w CppUnitTest wygląda tak: <code>Assert failed. Expected:&lt;5&gt; Actual:&lt;4&gt;</code>', 'w Google Test wygląda tak:<br><code>Expected equality of these values:<br>&nbsp;&nbsp;5<br>&nbsp;&nbsp;k.dodaj(2, 2)<br>&nbsp;&nbsp;&nbsp;&nbsp;Which is: 4</code>')} – najpierw wartość oczekiwana, potem rzeczywista.</p>
${PRE(TM('Pomnoz_2i3_Zwraca6', 'Kalkulator k;\n@EQM(6, k.pomnoz(2, 3), "mnozenie 2 x 3");'))}
<p>Ostatni argument${F2(' (napis <code>L"…"</code>)', ' po <code>&lt;&lt;</code>')} to <b>własny komunikat</b> – pojawi się w Eksploratorze testów, gdy test nie przejdzie.</p>`,
      `<p>After <b>Run All</b> (Ctrl+R, A) Visual Studio first <b>builds</b> both projects. If the build fails, no test runs at all – the error appears in the Error List (e.g. <code>KalkulatorTest.cpp(12,5): error C2065: 'k': undeclared identifier</code>).</p>
${TABLE(['icon', 'test state', 'meaning'], [
  ['✔ green', 'Passed', 'all assertions true'],
  ['✘ red', 'Failed', 'an assertion was false or the test threw an unhandled exception'],
  ['⊘', 'Skipped', F2('the test is marked as ignored', 'its name starts with <code>DISABLED_</code>')],
])}
<p>The message of the equality assertion ${F2('in CppUnitTest looks like this: <code>Assert failed. Expected:&lt;5&gt; Actual:&lt;4&gt;</code>', 'in Google Test looks like this:<br><code>Expected equality of these values:<br>&nbsp;&nbsp;5<br>&nbsp;&nbsp;k.dodaj(2, 2)<br>&nbsp;&nbsp;&nbsp;&nbsp;Which is: 4</code>')} – the expected value first, then the actual one.</p>
${PRE(TM('Pomnoz_2i3_Zwraca6', 'Kalkulator k;\n@EQM(6, k.pomnoz(2, 3), "mnozenie 2 x 3");'))}
<p>The last argument${F2(' (an <code>L"…"</code> string)', ' after <code>&lt;&lt;</code>')} is a <b>custom message</b> – it appears in Test Explorer when the test fails.</p>`),
      ex: [EX(KF([['Pomnoz_2i3_Zwraca7', 'Kalkulator k;\n@EQM(7, k.pomnoz(2, 3), "mnozenie 2 x 3");']]), T('Czerwony test z własnym komunikatem.', 'A red test with a custom message.'), { green: false })],
      tasks: [
        QZ(1, T('Kompilacja projektu testów kończy się błędem. Co pokaże Eksplorator testów?', 'Building the test project fails. What does Test Explorer show?'), [T('Żaden test się nie uruchomi – najpierw trzeba naprawić błąd kompilacji', 'No test runs – you must fix the build error first'), T('Uruchomią się tylko poprawne testy', 'Only the correct tests run'), T('Wszystkie testy będą zielone', 'All tests are green'), T('Wszystkie testy będą pominięte (⊘)', 'All tests are skipped (⊘)')], T('Testy to skompilowany program – bez udanej kompilacji nie ma czego uruchomić.', 'Tests are a compiled program – without a successful build there is nothing to run.')),
        QZ(1, F2(T('Co oznacza komunikat <code>Assert failed. Expected:&lt;10&gt; Actual:&lt;8&gt;</code>?', 'What does <code>Assert failed. Expected:&lt;10&gt; Actual:&lt;8&gt;</code> mean?'), T('Co oznacza komunikat <code>Expected equality of these values: 10 / k.dodaj(4, 4) Which is: 8</code>?', 'What does <code>Expected equality of these values: 10 / k.dodaj(4, 4) Which is: 8</code> mean?')), [T('Oczekiwano 10, a metoda zwróciła 8', 'Expected 10, but the method returned 8'), T('Oczekiwano 8, a metoda zwróciła 10', 'Expected 8, but the method returned 10'), T('Test przeszedł', 'The test passed'), T('Błąd kompilacji w linii 10', 'A compile error on line 10')], T('Najpierw wartość oczekiwana, potem rzeczywista – tu metoda dała 8 zamiast 10.', 'The expected value first, then the actual one – here the method gave 8 instead of 10.')),
        FILL(1, T('Dodaj własny komunikat do asercji.', 'Add a custom message to the assertion.'), rep(KF([['Dodaj_5i5_Zwraca10', 'Kalkulator k;\n@EQM(10, k.dodaj(5, 5), "suma 5 + 5");']]), F2('L"suma 5 + 5"', ') << "suma'), F2('___"suma 5 + 5"', ') ___ "suma')), [F2('L', '<<')], F2(T('Komunikat w CppUnitTest to napis szeroki: <code>L"…"</code>.', 'A CppUnitTest message is a wide string: <code>L"…"</code>.'), T('Komunikat dopisujesz operatorem <code>&lt;&lt;</code> po asercji.', 'You append a message with the <code>&lt;&lt;</code> operator after the assertion.'))),
        RES(2, { 'Kalkulator.h': DZIEL, 'KalkulatorTest.cpp': KT([['Podziel_10i2_Zwraca5', 'Kalkulator k;\n@EQ(5, k.podziel(10, 2));'], ['Podziel_7i2_Zwraca3', 'Kalkulator k;\n@EQ(3, k.podziel(7, 2));'], ['Podziel_7i2_Zwraca3i5', 'Kalkulator k;\n@NEAR(3.5, k.podziel(7, 2), 0.01);']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Dzielenie dwóch int obcina część ułamkową: 7 / 2 = 3, więc 3.5 się nie zgadza.', 'Dividing two ints drops the fraction: 7 / 2 = 3, so 3.5 does not match.')),
        WHICH(3, { 'Cennik.h': CENNIK_H, 'CennikTest.cpp': UT('CennikTest', [['CenaBrutto_100_Zwraca123', '@NEAR(123.0, Cennik::cenaBrutto(100), 0.001);'], ['CenaBrutto_0_Zwraca0', '@NEAR(0.0, Cennik::cenaBrutto(0), 0.001);'], ['CenaBrutto_10_Zwraca12', '@NEAR(12.0, Cennik::cenaBrutto(10), 0.001);']], { hdrs: ['Cennik.h'] }) }, ['CenaBrutto_10_Zwraca12', '—', 'CenaBrutto_0_Zwraca0', 'CenaBrutto_100_Zwraca123'], T('10 × 1.23 = 12.3 – różnica 0.3 jest większa niż tolerancja 0.001.', '10 × 1.23 = 12.3 – the difference 0.3 is bigger than the 0.001 tolerance.')),
        BUG(2, KF([['Dodaj_2i3_Zwraca5', '@EQ(5, kalkulator.dodaj(2, 3));']]), 'kalkulator.dodaj(2, 3)', F2('Kalkulator kalkulator; Assert::AreEqual(5, kalkulator.dodaj(2, 3));', 'Kalkulator kalkulator; EXPECT_EQ(5, kalkulator.dodaj(2, 3));'), T('Obiekt <code>kalkulator</code> nie został utworzony: <code>C2065: \'kalkulator\': undeclared identifier</code>.', 'The <code>kalkulator</code> object was never created: <code>C2065: \'kalkulator\': undeclared identifier</code>.')),
        TESTS(2, T('Napisz test sprawdzający, że <code>dodaj(0, 0)</code> zwraca 0, a <code>dodaj(-3, 3)</code> też 0 (dwie asercje w jednym teście).', 'Write a test checking that <code>dodaj(0, 0)</code> returns 0 and <code>dodaj(-3, 3)</code> also 0 (two assertions in one test).'), { 'Kalkulator.h': KALK }, 'KalkulatorTest.cpp', KT([['Dodaj_Zero_Zwraca0', '\n']]), KT([['Dodaj_Zero_Zwraca0', 'Kalkulator k;\n@EQ(0, k.dodaj(0, 0));\n@EQ(0, k.dodaj(-3, 3));']]),
          [[T('dodaj zwraca a', 'dodaj returns a'), 'return a + b;', 'return a;'], [T('dodaj zwraca a − b', 'dodaj returns a − b'), 'return a + b;', 'return a - b;']],
          T('dodaj(-3, 3) wykrywa wersję „zwraca a” (−3) i „a − b” (−6).', 'dodaj(-3, 3) catches the “returns a” version (−3) and “a − b” (−6).')),
        QZ(3, T('Test w Eksploratorze jest czerwony, a komunikat mówi o <b>nieobsłużonym wyjątku C++</b>. Co to znaczy?', 'A test in Test Explorer is red and the message talks about an <b>unhandled C++ exception</b>. What does it mean?'), [T('Testowana metoda rzuciła wyjątek, którego test nie oczekiwał', 'The tested method threw an exception the test did not expect'), T('Asercja dostała złą wartość oczekiwaną', 'The assertion got a wrong expected value'), T('Projekt się nie skompilował', 'The project did not compile'), T('Test został pominięty', 'The test was skipped')], T('Wyjątek, który „wypadnie” z testu, kończy go niepowodzeniem – framework pokazuje typ wyjątku i what().', 'An exception that escapes the test fails it – the framework shows the exception type and what().')),
        RES(3, { 'Kalkulator.h': DZIEL, 'KalkulatorTest.cpp': KT([['Podziel_9i3_Zwraca3', 'Kalkulator k;\n@EQ(3, k.podziel(9, 3));'], ['Podziel_1i2_Zwraca0', 'Kalkulator k;\n@EQ(0, k.podziel(1, 2));'], ['Podziel_Minus7i2_ZwracaMinus3', 'Kalkulator k;\n@EQ(-3, k.podziel(-7, 2));']]) }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Dzielenie całkowite w C++ obcina w stronę zera: 1 / 2 = 0, a −7 / 2 = −3.', 'Integer division in C++ truncates towards zero: 1 / 2 = 0 and −7 / 2 = −3.')),
      ],
    },
    {
      id: 'cpp-konsola', title: T('Aplikacja konsolowa a testy', 'Console application and tests'),
      theory: T(`<p>Funkcji <code>main</code> nie testujemy bezpośrednio – czyta z klawiatury (<code>cin</code>) i pisze na ekran (<code>cout</code>). Dlatego <b>logikę</b> przenosimy do klasy albo funkcji, a <code>main</code> tylko pyta, woła i wypisuje.</p>
${PRE(KALK_MAIN)}
<p>Test sprawdza <code>Kalkulator::dodaj</code>, a nie to, co wypisze <code>main</code>. Taki podział (logika osobno, wejście/wyjście osobno) to podstawa testowalnego programu.</p>
${TIP('Jeśli funkcja musi coś wypisać, przekaż jej strumień: <code>void raport(std::ostream&amp; out)</code> – w programie podajesz <code>cout</code>, a w teście <code>ostringstream</code> i sprawdzasz <code>.str()</code>.')}`,
      `<p>We do not test <code>main</code> directly – it reads the keyboard (<code>cin</code>) and writes to the screen (<code>cout</code>). So we move the <b>logic</b> to a class or a function, and <code>main</code> only asks, calls and prints.</p>
${PRE(KALK_MAIN)}
<p>The test checks <code>Kalkulator::dodaj</code>, not what <code>main</code> prints. This split (logic separately, input/output separately) is the basis of a testable program.</p>
${TIP('If a function must print something, pass it a stream: <code>void raport(std::ostream&amp; out)</code> – the program passes <code>cout</code>, and the test passes an <code>ostringstream</code> and checks <code>.str()</code>.')}`),
      ex: [EX({ 'Kalkulator.h': KALK, 'main.cpp': KALK_MAIN }, T('Program pyta o dwie liczby i wypisuje sumę.', 'The program asks for two numbers and prints the sum.'), { main: 'main.cpp', stdin: '2\n3\n' })],
      tasks: [
        QZ(1, T('Czy plik <code>main.cpp</code> dołączasz do projektu testów?', 'Do you add <code>main.cpp</code> to the test project?'), [T('Nie – projekt testów ma własny punkt startowy', 'No – the test project has its own entry point'), T('Tak, zawsze', 'Yes, always'), T('Tak, ale tylko w trybie Release', 'Yes, but only in Release'), T('Tylko gdy testy używają cin', 'Only when the tests use cin')], T('Dwie funkcje <code>main</code> w jednym programie to błąd konsolidatora (LNK2005), a testy i tak nie korzystają z main.', 'Two <code>main</code> functions in one program are a linker error (LNK2005), and the tests do not use main anyway.')),
        OUT(1, { 'Kalkulator.h': KALK, 'main.cpp': KALK_MAIN }, ['a = -2\nb = 7\nSuma: 5', 'a = -2\nb = 7\nSuma: -9', 'Suma: 5', 'a = -2\nb = 7\nSuma: 9'], T('−2 + 7 = 5.', '−2 + 7 = 5.'), { stdin: '-2\n7\n', main: 'main.cpp' }),
        FILL(2, T('Program ma wypisać iloczyn. Uzupełnij wywołanie.', 'The program must print the product. Complete the call.'), { 'Kalkulator.h': KALK, 'main.cpp': MAINC('Kalkulator k;\ncout << k.___(6, 7) << endl;', { hdrs: ['Kalkulator.h'] }) }, ['pomnoz'], T('6 × 7 = 42 – metoda <code>pomnoz</code>.', '6 × 7 = 42 – the <code>pomnoz</code> method.'), { main: 'main.cpp', expect: '42' }),
        OUT(2, { 'Kalkulator.h': DZIEL, 'main.cpp': MAINC('Kalkulator k;\ncout << k.podziel(7, 2) << " " << 7 / 2.0 << endl;', { hdrs: ['Kalkulator.h'] }) }, ['3 3.5', '3.5 3.5', '3 3', '3.5 3'], T('<code>podziel</code> dzieli dwa int (3), a <code>7 / 2.0</code> to dzielenie double (3.5).', '<code>podziel</code> divides two ints (3), while <code>7 / 2.0</code> is a double division (3.5).'), { main: 'main.cpp' }),
        BUG(3, { 'Kalkulator.h': KALK, 'main.cpp': MAINC('Kalkulator k;\ncout << k.dodaj(2, 3) << endl;', { hdrs: [] }) }, 'Kalkulator k;', '#include "Kalkulator.h"\nKalkulator k;', T('<code>main.cpp</code> nie dołącza <code>Kalkulator.h</code>, więc nie zna klasy: <code>C2065: \'Kalkulator\': undeclared identifier</code>. Dyrektywa <code>#include</code> musi stać przed użyciem klasy.', '<code>main.cpp</code> does not include <code>Kalkulator.h</code>, so it does not know the class: <code>C2065: \'Kalkulator\': undeclared identifier</code>. The <code>#include</code> must come before the class is used.'), { main: 'main.cpp', file: 'main.cpp', fixcheck: false }),
        IMPL(2, T('Testy są gotowe. Dopisz w klasie metodę <code>int srednia(int a, int b)</code> – średnia całkowita (dzielenie całkowite).', 'The tests are ready. Add <code>int srednia(int a, int b)</code> – the integer average (integer division).'), { 'KalkulatorTest.cpp': KT([['Srednia_4i6_Zwraca5', 'Kalkulator k;\n@EQ(5, k.srednia(4, 6));'], ['Srednia_3i4_Zwraca3', 'Kalkulator k;\n@EQ(3, k.srednia(3, 4));']]) }, 'Kalkulator.h', HDR('class Kalkulator\n{\npublic:\n};'), HDR('class Kalkulator\n{\npublic:\n    int srednia(int a, int b)\n    {\n        return (a + b) / 2;\n    }\n};'), T('<code>return (a + b) / 2;</code> – nawias, bo dzielenie wiąże mocniej niż dodawanie.', '<code>return (a + b) / 2;</code> – parentheses, because division binds tighter than addition.')),
        QZ(3, T('Funkcja <code>void raport(ostream&amp; out)</code> wypisuje wynik do strumienia. Jak sprawdzić w teście, co wypisała?', 'The function <code>void raport(ostream&amp; out)</code> writes the result to a stream. How does a test check what it printed?'), [T('Przekazać ostringstream i porównać jego .str() z oczekiwanym tekstem', 'Pass an ostringstream and compare its .str() with the expected text'), T('Przekazać cout i przeczytać ekran', 'Pass cout and read the screen'), T('Nie da się tego przetestować', 'It cannot be tested'), T('Wywołać main z testu', 'Call main from the test')], T('<code>ostringstream</code> zbiera tekst w pamięci – test sprawdza go jak zwykły napis.', '<code>ostringstream</code> collects the text in memory – the test checks it like an ordinary string.')),
        TESTS(3, T('Funkcja <code>raport</code> wypisuje do strumienia <code>Suma: X</code>. Napisz test z <code>ostringstream</code>, który sprawdzi tekst dla <code>raport(out, 2, 3)</code>.', 'The <code>raport</code> function writes <code>Suma: X</code> to a stream. Write a test with <code>ostringstream</code> that checks the text for <code>raport(out, 2, 3)</code>.'),
          { 'Raport.h': HDR('inline void raport(std::ostream& out, int a, int b)\n{\n    out << "Suma: " << a + b;\n}', { inc: ['ostream'] }) }, 'RaportTest.cpp', UT('RaportTest', [['Raport_2i3_WypisujeSume5', '\n']], { hdrs: ['Raport.h'], inc: ['sstream'] }), UT('RaportTest', [['Raport_2i3_WypisujeSume5', 'ostringstream out;\nraport(out, 2, 3);\n@EQ("Suma: 5", out.str());']], { hdrs: ['Raport.h'], inc: ['sstream'] }),
          [[T('raport bez spacji po dwukropku', 'raport without the space after the colon'), 'out << "Suma: "', 'out << "Suma:"'], [T('raport wypisuje a − b', 'raport prints a − b'), 'a + b;', 'a - b;']],
          T(`<code>ostringstream out; raport(out, 2, 3); ${A.EQ}(${F2('string("Suma: 5")', '"Suma: 5"')}, out.str());</code>`, `<code>ostringstream out; raport(out, 2, 3); ${A.EQ}(${F2('string("Suma: 5")', '"Suma: 5"')}, out.str());</code>`), { need: [['ostringstream', 'Użyj ostringstream.', 'Use ostringstream.']] }),
      ],
    },
  ],
});

// zadania praktyczne (dopisane na końcu lekcji – kolejność opublikowanych zadań bez zmian)
MORE('konfig', 0, [
  TESTS(1, T('Napisz test metody <code>dodaj</code>: 7 + 8 ma dać 15.', 'Write a test of <code>dodaj</code>: 7 + 8 must give 15.'), { 'Kalkulator.h': KALK }, 'KalkulatorTest.cpp', KT([['Dodaj_7i8_Zwraca15', '\n']]),
    KT([['Dodaj_7i8_Zwraca15', 'Kalkulator k;\n@EQ(15, k.dodaj(7, 8));']]),
    [[T('odejmowanie zamiast dodawania', 'subtraction instead of addition'), 'return a + b;', 'return a - b;'], [T('mnożenie zamiast dodawania', 'multiplication instead of addition'), 'return a + b;', 'return a * b;'], [T('wynik o 1 za duży', 'the result 1 too big'), 'return a + b;', 'return a + b + 1;']],
    T(`Utwórz obiekt <code>Kalkulator k;</code> i sprawdź <code>${A.EQ}(15, k.dodaj(7, 8));</code>`, `Create <code>Kalkulator k;</code> and check <code>${A.EQ}(15, k.dodaj(7, 8));</code>`)),
]);
MORE('konfig', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie metodę <code>int szescian(int x)</code> – x do potęgi 3.', 'The tests are ready. Add the method <code>int szescian(int x)</code> – x to the power of 3.'), { 'KalkulatorTest.cpp': KT([['Szescian_2_Zwraca8', 'Kalkulator k;\n@EQ(8, k.szescian(2));'], ['Szescian_Minus3_ZwracaMinus27', 'Kalkulator k;\n@EQ(-27, k.szescian(-3));'], ['Szescian_0_Zwraca0', 'Kalkulator k;\n@EQ(0, k.szescian(0));']]) }, 'Kalkulator.h', KALK.replace('\n};', '\n\n    // TODO: int szescian(int x)\n};'), KALK.replace('\n};', '\n\n    int szescian(int x)\n    {\n        return x * x * x;\n    }\n};'), T('<code>return x * x * x;</code> – dla liczby ujemnej wynik też jest ujemny.', '<code>return x * x * x;</code> – for a negative number the result is negative too.')),
  TESTS(2, T('Napisz dwa testy <code>pomnoz</code>: liczba ujemna (−3 × 4 = −12) i zero (0 × 9 = 0).', 'Write two tests of <code>pomnoz</code>: a negative number (−3 × 4 = −12) and zero (0 × 9 = 0).'), { 'Kalkulator.h': KALK }, 'KalkulatorTest.cpp', KT([['Pomnoz_Ujemna', '\n'], ['Pomnoz_Zero', '\n']]),
    KT([['Pomnoz_Ujemna', 'Kalkulator k;\n@EQ(-12, k.pomnoz(-3, 4));'], ['Pomnoz_Zero', 'Kalkulator k;\n@EQ(0, k.pomnoz(0, 9));']]),
    [[T('gubi znak minus', 'loses the minus sign'), 'return a * b;', 'return a * b < 0 ? -(a * b) : a * b;'], [T('zero zwraca drugi czynnik', 'zero returns the other factor'), 'return a * b;', 'return a == 0 ? b : a * b;']],
    T('Jeden test dla liczby ujemnej, drugi dla zera – każdy wykrywa inny błąd.', 'One test for a negative number, another for zero – each catches a different bug.'), { min: 2 }),
]);
MORE('konfig', 2, [
  TESTS(2, T('Napisz test <code>Cennik::cenaBrutto</code>: 200 zł netto to 246 zł brutto (porównanie z tolerancją 0.001).', 'Write a test of <code>Cennik::cenaBrutto</code>: 200 zł net is 246 zł gross (compare with a 0.001 tolerance).'), { 'Cennik.h': CENNIK_H }, 'CennikTest.cpp', UT('CennikTest', [['CenaBrutto_200_Zwraca246', '\n']], { hdrs: ['Cennik.h'] }),
    UT('CennikTest', [['CenaBrutto_200_Zwraca246', '@NEAR(246.0, Cennik::cenaBrutto(200), 0.001);']], { hdrs: ['Cennik.h'] }),
    [[T('VAT 22%', 'VAT 22%'), 'netto * 1.23', 'netto * 1.22'], [T('dodaje 23 zł zamiast 23%', 'adds 23 zł instead of 23%'), 'netto * 1.23', 'netto + 23'], [T('zwraca sam podatek', 'returns only the tax'), 'netto * 1.23', 'netto * 0.23']],
    T(`Wynik jest typu double – użyj ${A.NEAR}: <code>(246.0, Cennik::cenaBrutto(200), 0.001)</code>.`, `The result is a double – use ${A.NEAR}: <code>(246.0, Cennik::cenaBrutto(200), 0.001)</code>.`)),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie metodę <code>bool czyPodzielna(int a, int b)</code>: czy a dzieli się przez b bez reszty. Dla b = 0 ma zwrócić false (bez awarii programu).', 'The tests are ready. Add <code>bool czyPodzielna(int a, int b)</code>: whether a divides by b without a remainder. For b = 0 it must return false (without crashing).'), { 'KalkulatorTest.cpp': KT([['CzyPodzielna_10i5_True', 'Kalkulator k;\n@TRUE(k.czyPodzielna(10, 5));'], ['CzyPodzielna_10i3_False', 'Kalkulator k;\n@FALSE(k.czyPodzielna(10, 3));'], ['CzyPodzielna_0i4_True', 'Kalkulator k;\n@TRUE(k.czyPodzielna(0, 4));'], ['CzyPodzielna_7i0_False', 'Kalkulator k;\n@FALSE(k.czyPodzielna(7, 0));']]) }, 'Kalkulator.h', KALK.replace('\n};', '\n\n    // TODO: bool czyPodzielna(int a, int b)\n};'), KALK.replace('\n};', '\n\n    bool czyPodzielna(int a, int b)\n    {\n        if (b == 0)\n        {\n            return false;\n        }\n        return a % b == 0;\n    }\n};'), T('Najpierw sprawdź <code>b == 0</code> (reszta z dzielenia przez zero to awaria programu), potem <code>return a % b == 0;</code>', 'First check <code>b == 0</code> (the remainder of division by zero crashes the program), then <code>return a % b == 0;</code>')),
]);
MORE('konfig', 3, [
  IMPL(3, T('Program wypisuje wynik w <code>main</code>, więc trudno go testować. Dopisz w klasie metodę <code>std::string opis(int a, int b)</code>, która zwraca tekst w postaci <code>2 + 3 = 5</code> – <code>main</code> tylko go wypisze.', 'The program prints the result in <code>main</code>, so it is hard to test. Add <code>std::string opis(int a, int b)</code>, which returns text like <code>2 + 3 = 5</code> – <code>main</code> will only print it.'), { 'KalkulatorTest.cpp': KT([['Opis_2i3', 'Kalkulator k;\n@EQ("2 + 3 = 5", k.opis(2, 3));'], ['Opis_Minus1i1', 'Kalkulator k;\n@EQ("-1 + 1 = 0", k.opis(-1, 1));']], { std: true }) }, 'Kalkulator.h', HDR(KALK.slice(KALK.indexOf('class')).replace('\n};\n', '\n\n    // TODO: std::string opis(int a, int b)\n};'), { inc: ['string'] }), HDR(KALK.slice(KALK.indexOf('class')).replace('\n};\n', '\n\n    std::string opis(int a, int b)\n    {\n        return std::to_string(a) + " + " + std::to_string(b) + " = " + std::to_string(dodaj(a, b));\n    }\n};'), { inc: ['string'] }), T('Sklej tekst z <code>std::to_string(a)</code>, <code>" + "</code>, <code>std::to_string(b)</code>, <code>" = "</code> i wyniku <code>dodaj(a, b)</code>.', 'Join the text from <code>std::to_string(a)</code>, <code>" + "</code>, <code>std::to_string(b)</code>, <code>" = "</code> and the result of <code>dodaj(a, b)</code>.')),
]);
