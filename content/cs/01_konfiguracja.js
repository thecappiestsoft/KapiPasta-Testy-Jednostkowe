// Dział 1: Konfiguracja projektu testowego (Visual Studio + MSTest)
const KALK = NSC('KalkulatorApp', c`public class Kalkulator
{
    public int Dodaj(int a, int b)
    {
        return a + b;
    }

    public int Odejmij(int a, int b)
    {
        return a - b;
    }

    public int Pomnoz(int a, int b)
    {
        return a * b;
    }
}`);
const KALK_PROG = c`using KalkulatorApp;

var kalkulator = new Kalkulator();
Console.Write("a = ");
int a = int.Parse(Console.ReadLine());
Console.Write("b = ");
int b = int.Parse(Console.ReadLine());
Console.WriteLine($"Suma: {kalkulator.Dodaj(a, b)}");
`;
const T_KALK = MST('KalkulatorApp', 'KalkulatorTests', [
  ['Dodaj_2i3_Zwraca5', '// Arrange\nvar kalkulator = new Kalkulator();\n// Act\nint wynik = kalkulator.Dodaj(2, 3);\n// Assert\nAssert.AreEqual(5, wynik);'],
  ['Odejmij_10i4_Zwraca6', 'var kalkulator = new Kalkulator();\nint wynik = kalkulator.Odejmij(10, 4);\nAssert.AreEqual(6, wynik);'],
]);
const KF = (tests, o) => ({ 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': MST('KalkulatorApp', 'KalkulatorTests', tests, o) });
const DZIEL = NSC('KalkulatorApp', c`public class Kalkulator
{
    public int Podziel(int a, int b)
    {
        return a / b;
    }
}`);

CH({
  id: 'konfig',
  icon: { strazak: '🧰', fotograf: '🎒', nauczyciel: '🗂️' },
  name: { neutral: T('Konfiguracja projektu testowego', 'Setting up a test project'), strazak: T('Remiza i sprzęt testowy', 'Fire station and test gear'), fotograf: T('Studio i statyw testowy', 'Studio and test tripod'), nauczyciel: T('Dziennik i pokój nauczycielski', 'Register and staff room') },
  topic: T('projekt MSTest w Visual Studio, referencja do aplikacji konsolowej, using, public, Eksplorator testów', 'MSTest project in Visual Studio, reference to the console app, using, public, Test Explorer'),
  outcomes: T('Tworzy projekt testowy w IDE i poprawnie podpina (referencja + using) testowaną aplikację konsolową.', 'Creates a test project in the IDE and correctly links (reference + using) the tested console application.'),
  lessons: [
    {
      id: 'cs-projekt', title: T('Projekt testów MSTest', 'An MSTest test project'),
      theory: T(`<p>Na egzaminie testy w C# piszesz w <b>osobnym projekcie</b> tego samego rozwiązania (solution). Rozwiązanie ma wtedy dwa projekty:</p>
${TABLE(['projekt', 'szablon w Visual Studio', 'co zawiera'], [
  ['<b>KalkulatorApp</b>', 'Aplikacja konsolowa (Console App)', '<code>Program.cs</code> i klasy, np. <code>Kalkulator.cs</code>'],
  ['<b>KalkulatorApp.Tests</b>', '<b>Projekt testowy MSTest</b> (MSTest Test Project)', 'klasy z testami, np. <code>KalkulatorTests.cs</code>'],
])}
<p>Krok po kroku: <b>Plik → Nowy → Projekt → Aplikacja konsolowa</b>; potem prawym na rozwiązanie <b>Dodaj → Nowy projekt → MSTest Test Project</b>; w projekcie testów <b>Zależności → Dodaj odwołanie do projektu…</b> i zaznacz aplikację.</p>
${PRE(T_KALK)}
${TABLE(['element', 'znaczenie'], [
  ['<code>using Microsoft.VisualStudio.TestTools.UnitTesting;</code>', 'biblioteka MSTest – atrybuty i klasa <code>Assert</code>'],
  ['<code>[TestClass]</code>', 'ta <b>publiczna</b> klasa zawiera testy'],
  ['<code>[TestMethod]</code>', 'ta metoda to jeden test: <code>public void</code>, bez parametrów'],
  ['<code>Assert.AreEqual(oczekiwana, rzeczywista)</code>', 'test przechodzi, gdy wartości są równe – <b>najpierw oczekiwana</b>'],
])}
${EXAM('arkusz zwykle mówi: „utwórz projekt testów jednostkowych MSTest w tym samym rozwiązaniu”. Nazwa projektu z końcówką <code>.Tests</code> i klasa <code>…Tests</code> to dobry zwyczaj.')}`,
      `<p>At the exam you write C# tests in a <b>separate project</b> of the same solution. The solution then has two projects:</p>
${TABLE(['project', 'Visual Studio template', 'contents'], [
  ['<b>KalkulatorApp</b>', 'Console App', '<code>Program.cs</code> and classes, e.g. <code>Kalkulator.cs</code>'],
  ['<b>KalkulatorApp.Tests</b>', '<b>MSTest Test Project</b>', 'test classes, e.g. <code>KalkulatorTests.cs</code>'],
])}
<p>Step by step: <b>File → New → Project → Console App</b>; then right-click the solution <b>Add → New Project → MSTest Test Project</b>; in the test project <b>Dependencies → Add Project Reference…</b> and tick the app.</p>
${PRE(T_KALK)}
${TABLE(['element', 'meaning'], [
  ['<code>using Microsoft.VisualStudio.TestTools.UnitTesting;</code>', 'the MSTest library – attributes and the <code>Assert</code> class'],
  ['<code>[TestClass]</code>', 'this <b>public</b> class contains tests'],
  ['<code>[TestMethod]</code>', 'this method is one test: <code>public void</code>, no parameters'],
  ['<code>Assert.AreEqual(expected, actual)</code>', 'the test passes when the values are equal – <b>expected first</b>'],
])}
${EXAM('the sheet usually says: “create an MSTest unit test project in the same solution”. A project name ending with <code>.Tests</code> and a class <code>…Tests</code> are good habits.')}`),
      ex: [
        EX({ 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': T_KALK }, T('Dwa testy, dwa zielone ✔. Kliknij ▶ i zobacz Eksplorator testów.', 'Two tests, two green ✔. Press ▶ and look at Test Explorer.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaki szablon wybierasz w Visual Studio dla projektu z testami jednostkowymi C#?', 'Which Visual Studio template do you pick for a C# unit test project?'), ['MSTest Test Project', T('Aplikacja konsolowa', 'Console App'), 'Windows Forms App', 'ASP.NET Core Web App'], T('Projekt testowy MSTest ma już bibliotekę MSTest i pierwszą klasę testów.', 'The MSTest Test Project already has the MSTest library and a first test class.')),
        QZ(1, T('Który atrybut oznacza klasę z testami w MSTest?', 'Which attribute marks a test class in MSTest?'), ['[TestClass]', '[TestMethod]', '[Test]', '[Fact]'], T('<code>[TestClass]</code> to MSTest. <code>[Test]</code> pochodzi z NUnit, a <code>[Fact]</code> z xUnit.', '<code>[TestClass]</code> is MSTest. <code>[Test]</code> comes from NUnit, <code>[Fact]</code> from xUnit.')),
        QZ(1, T('Który atrybut oznacza pojedynczy test (metodę testową)?', 'Which attribute marks a single test (test method)?'), ['[TestMethod]', '[TestClass]', '[TestCase]', '[Run]'], T('Każda metoda testowa ma nad sobą <code>[TestMethod]</code>.', 'Every test method has <code>[TestMethod]</code> above it.')),
        FILL(1, T('Uzupełnij atrybuty klasy testów i metody testowej.', 'Complete the attributes of the test class and the test method.'), { 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': T_KALK.replace('[TestClass]', '[___]').replace('[TestMethod]\n        public void Dodaj', '[___]\n        public void Dodaj') }, ['TestClass', 'TestMethod'], T('Klasa: <code>[TestClass]</code>, metoda: <code>[TestMethod]</code>.', 'Class: <code>[TestClass]</code>, method: <code>[TestMethod]</code>.')),
        FILL(1, T('Uzupełnij dyrektywę using biblioteki MSTest.', 'Complete the using directive of the MSTest library.'), { 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': T_KALK.replace('using Microsoft.VisualStudio.TestTools.UnitTesting;', 'using Microsoft.VisualStudio.TestTools.___;') }, ['UnitTesting'], T('Pełna nazwa: <code>Microsoft.VisualStudio.TestTools.UnitTesting</code> – tam są <code>[TestClass]</code> i <code>Assert</code>.', 'Full name: <code>Microsoft.VisualStudio.TestTools.UnitTesting</code> – that is where <code>[TestClass]</code> and <code>Assert</code> live.')),
        NUM(2, KF([['Dodaj_2i2_Zwraca4', 'Assert.AreEqual(4, new Kalkulator().Dodaj(2, 2));'], ['Odejmij_5i3_Zwraca2', 'Assert.AreEqual(2, new Kalkulator().Odejmij(5, 3));'], 'public int Pomocnicza()\n{\n    return 42;\n}']), [2, 3, 1, 0], T('Testem jest tylko metoda z <code>[TestMethod]</code>. <code>Pomocnicza()</code> to zwykła metoda.', 'Only a method with <code>[TestMethod]</code> is a test. <code>Pomocnicza()</code> is an ordinary method.')),
        NUM(2, KF([['Dodaj_2i2_Zwraca4', 'Assert.AreEqual(4, new Kalkulator().Dodaj(2, 2));'], ['Pomnoz_3i3_Zwraca9', 'Assert.AreEqual(9, new Kalkulator().Pomnoz(3, 3));']], { noAttr: true }), [0, 2, 1, 4], T('Bez <code>[TestClass]</code> nad klasą Eksplorator testów nie znajdzie żadnego testu, choć metody mają <code>[TestMethod]</code>.', 'Without <code>[TestClass]</code> above the class, Test Explorer finds no tests, even though the methods have <code>[TestMethod]</code>.')),
        RES(2, KF([['Dodaj_2i3_Zwraca5', 'Assert.AreEqual(5, new Kalkulator().Dodaj(2, 3));'], ['Odejmij_2i3_ZwracaMinus1', 'Assert.AreEqual(-1, new Kalkulator().Odejmij(2, 3));'], ['Pomnoz_2i3_Zwraca5', 'Assert.AreEqual(5, new Kalkulator().Pomnoz(2, 3));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('2 · 3 = 6, a test oczekuje 5 – jeden czerwony.', '2 · 3 = 6, but the test expects 5 – one red.')),
        BUG(2, KF([['Dodaj_2i3_Zwraca5', 'var kalkulator = new Kalkulator();\nint wynik = kalkulator.Dodaj(2, 3)\nAssert.AreEqual(5, wynik);']]), 'int wynik = kalkulator.Dodaj(2, 3)', 'int wynik = kalkulator.Dodaj(2, 3);', T('Brakuje średnika – błąd kompilacji CS1002. Dopóki projekt się nie kompiluje, żaden test się nie uruchomi.', 'A semicolon is missing – compile error CS1002. Until the project compiles, no test runs.')),
        TESTS(2, T('Napisz test metody <code>Pomnoz</code>. Wybierz liczby tak, żeby zły kod (np. dodawanie zamiast mnożenia) dał inny wynik.', 'Write a test of <code>Pomnoz</code>. Pick numbers so that wrong code (e.g. adding instead of multiplying) gives a different result.'),
          { 'Kalkulator.cs': KALK }, 'KalkulatorTests.cs',
          MST('KalkulatorApp', 'KalkulatorTests', [['Pomnoz_3i4_Zwraca12', '// Arrange\n\n// Act\n\n// Assert\n']]),
          MST('KalkulatorApp', 'KalkulatorTests', [['Pomnoz_3i4_Zwraca12', '// Arrange\nvar kalkulator = new Kalkulator();\n// Act\nint wynik = kalkulator.Pomnoz(3, 4);\n// Assert\nAssert.AreEqual(12, wynik);']]),
          [[T('Pomnoz dodaje', 'Pomnoz adds'), 'return a * b;', 'return a + b;'], [T('Pomnoz zwraca tylko a', 'Pomnoz returns only a'), 'return a * b;', 'return a;']],
          T('<code>Assert.AreEqual(12, kalkulator.Pomnoz(3, 4));</code> – 3 i 4 to dobre liczby, bo 3 + 4 = 7.', '<code>Assert.AreEqual(12, kalkulator.Pomnoz(3, 4));</code> – 3 and 4 are good numbers, because 3 + 4 = 7.')),
        IMPL(3, T('Testy już są. Napisz klasę <code>Kalkulator</code> z metodami <code>Odejmij</code> i <code>Pomnoz</code>, żeby wszystkie przeszły. Pamiętaj o <code>public</code>.', 'The tests are ready. Write the <code>Kalkulator</code> class with <code>Odejmij</code> and <code>Pomnoz</code> so that all pass. Remember <code>public</code>.'),
          { 'KalkulatorTests.cs': MST('KalkulatorApp', 'KalkulatorTests', [['Odejmij_10i4_Zwraca6', 'Assert.AreEqual(6, new Kalkulator().Odejmij(10, 4));'], ['Odejmij_4i10_ZwracaMinus6', 'Assert.AreEqual(-6, new Kalkulator().Odejmij(4, 10));'], ['Pomnoz_6i7_Zwraca42', 'Assert.AreEqual(42, new Kalkulator().Pomnoz(6, 7));'], ['Pomnoz_PrzezZero_Zwraca0', 'Assert.AreEqual(0, new Kalkulator().Pomnoz(9, 0));']]) }, 'Kalkulator.cs',
          NSC('KalkulatorApp', 'public class Kalkulator\n{\n    // TODO: Odejmij i Pomnoz\n}'),
          NSC('KalkulatorApp', 'public class Kalkulator\n{\n    public int Odejmij(int a, int b)\n    {\n        return a - b;\n    }\n\n    public int Pomnoz(int a, int b)\n    {\n        return a * b;\n    }\n}'),
          T('<code>public int Odejmij(int a, int b) { return a - b; }</code> i analogicznie <code>Pomnoz</code>.', '<code>public int Odejmij(int a, int b) { return a - b; }</code> and likewise <code>Pomnoz</code>.')),
        TESTS(3, T('Napisz <b>dwa</b> testy: jeden dla <code>Dodaj</code>, drugi dla <code>Odejmij</code>. Każdy w osobnej metodzie z <code>[TestMethod]</code>.', 'Write <b>two</b> tests: one for <code>Dodaj</code>, one for <code>Odejmij</code>. Each in its own method with <code>[TestMethod]</code>.'),
          { 'Kalkulator.cs': KALK }, 'KalkulatorTests.cs',
          MST('KalkulatorApp', 'KalkulatorTests', [['Dodaj_Test', '']]),
          MST('KalkulatorApp', 'KalkulatorTests', [['Dodaj_2i5_Zwraca7', 'var kalkulator = new Kalkulator();\nint wynik = kalkulator.Dodaj(2, 5);\nAssert.AreEqual(7, wynik);'], ['Odejmij_9i5_Zwraca4', 'var kalkulator = new Kalkulator();\nint wynik = kalkulator.Odejmij(9, 5);\nAssert.AreEqual(4, wynik);']]),
          [[T('Dodaj odejmuje', 'Dodaj subtracts'), 'return a + b;', 'return a - b;'], [T('Odejmij dodaje', 'Odejmij adds'), 'return a - b;', 'return a + b;'], [T('Odejmij odwrotnie (b - a)', 'Odejmij reversed (b - a)'), 'return a - b;', 'return b - a;']],
          T('Dwie metody, np. <code>Dodaj_2i5_Zwraca7</code> i <code>Odejmij_9i5_Zwraca4</code>. Przy odejmowaniu weź różne liczby, żeby wykryć <code>b - a</code>.', 'Two methods, e.g. <code>Dodaj_2i5_Zwraca7</code> and <code>Odejmij_9i5_Zwraca4</code>. For subtraction use different numbers to catch <code>b - a</code>.'), { min: 2 }),
      ],
    },
    {
      id: 'cs-referencja', title: T('Referencja, using i public', 'Reference, using and public'),
      theory: T(`<p>Projekt testów to <b>inny projekt</b> niż aplikacja. Żeby test zobaczył klasę <code>Kalkulator</code>, muszą być spełnione trzy warunki:</p>
${TABLE(['warunek', 'jak', 'błąd, gdy brak'], [
  ['<b>odwołanie (referencja)</b> do projektu aplikacji', 'Zależności → Dodaj odwołanie do projektu…', '<code>CS0246</code> – nie znaleziono typu'],
  ['<b>using</b> przestrzeni nazw aplikacji', '<code>using KalkulatorApp;</code> na górze pliku testów', '<code>CS0246</code> – nie znaleziono typu'],
  ['klasa i metody są <b>public</b>', '<code>public class Kalkulator</code>, <code>public int Dodaj(…)</code>', '<code>CS0122</code> – niedostępny z powodu poziomu ochrony'],
])}
<p>Uwaga: Visual Studio tworzy nową klasę jako <code>internal class Kalkulator</code>. <code>internal</code> znaczy „widoczna tylko w swoim projekcie” – projekt testów jej nie zobaczy. Zmień na <code>public</code>.</p>
${PRE(KALK_PROG)}
<p><code>Program.cs</code> (instrukcje najwyższego poziomu z <code>Console.ReadLine()</code>) <b>nie wykonuje się</b> podczas testów – Eksplorator testów wywołuje tylko metody z <code>[TestMethod]</code>. Dlatego logikę trzymaj w klasie, a w <code>Program.cs</code> tylko wczytywanie i wypisywanie.</p>
${EXAM('najczęstszy problem na starcie: czerwone podkreślenie pod <code>Kalkulator</code> w testach. Sprawdź po kolei: odwołanie do projektu, <code>using</code>, <code>public</code>.')}`,
      `<p>The test project is a <b>different project</b> than the app. For a test to see the <code>Kalkulator</code> class, three conditions must hold:</p>
${TABLE(['condition', 'how', 'error when missing'], [
  ['a <b>project reference</b> to the app', 'Dependencies → Add Project Reference…', '<code>CS0246</code> – type not found'],
  ['<b>using</b> the app namespace', '<code>using KalkulatorApp;</code> at the top of the test file', '<code>CS0246</code> – type not found'],
  ['the class and methods are <b>public</b>', '<code>public class Kalkulator</code>, <code>public int Dodaj(…)</code>', '<code>CS0122</code> – inaccessible due to its protection level'],
])}
<p>Note: Visual Studio creates a new class as <code>internal class Kalkulator</code>. <code>internal</code> means “visible only in its own project” – the test project will not see it. Change it to <code>public</code>.</p>
${PRE(KALK_PROG)}
<p><code>Program.cs</code> (top-level statements with <code>Console.ReadLine()</code>) <b>does not run</b> during tests – Test Explorer calls only methods with <code>[TestMethod]</code>. So keep the logic in a class and only reading and printing in <code>Program.cs</code>.</p>
${EXAM('the most common start-up problem: a red squiggle under <code>Kalkulator</code> in the tests. Check in order: project reference, <code>using</code>, <code>public</code>.')}`),
      ex: [
        EX({ 'Kalkulator.cs': KALK, 'Program.cs': KALK_PROG, 'KalkulatorTests.cs': T_KALK }, T('Testy nie czekają na <code>Console.ReadLine()</code> – <code>Program.cs</code> nie jest uruchamiany.', 'The tests do not wait for <code>Console.ReadLine()</code> – <code>Program.cs</code> is not run.'), { scene: { s: 'tests' } }),
        EX({ 'Kalkulator.cs': KALK, 'Program.cs': KALK_PROG }, T('A tak działa sama aplikacja konsolowa (wejście: 20 i 22).', 'And this is how the console app itself works (input: 20 and 22).'), { main: 'Program.cs', stdin: '20\n22\n' }),
      ],
      tasks: [
        QZ(1, T('Visual Studio dodało klasę <code>internal class Kalkulator</code>. Co trzeba zmienić, żeby projekt testów mógł jej użyć?', 'Visual Studio added <code>internal class Kalkulator</code>. What must change so that the test project can use it?'), [T('<code>internal</code> na <code>public</code>', '<code>internal</code> to <code>public</code>'), T('dopisać <code>static</code>', 'add <code>static</code>'), T('zmienić nazwę klasy', 'rename the class'), T('nic – <code>internal</code> wystarczy', 'nothing – <code>internal</code> is enough')], T('<code>internal</code> = widoczna tylko w swoim projekcie. Testy są w innym projekcie.', '<code>internal</code> = visible only in its own project. The tests are in another project.')),
        QZ(1, T('W pliku testów nazwa <code>Kalkulator</code> jest podkreślona na czerwono, a kompilator pisze, że nie może znaleźć takiego typu. Co jest najczęstszą przyczyną?', 'In the test file the name <code>Kalkulator</code> is underlined in red and the compiler says it cannot find such a type. What is the most common cause?'), [T('brak <code>using</code> przestrzeni nazw aplikacji albo brak odwołania do projektu', 'a missing <code>using</code> of the app namespace or a missing project reference'), T('test nie przeszedł', 'the test failed'), T('za mało asercji', 'too few assertions'), T('brak metody <code>Main</code>', 'a missing <code>Main</code> method')], T('Kompilator w ogóle nie widzi typu – trzeba go „podpiąć”: odwołanie do projektu i <code>using</code>.', 'The compiler does not see the type at all – it must be “linked”: a project reference and <code>using</code>.')),
        QZ(1, T('Jak w Visual Studio podpiąć aplikację do projektu testów?', 'How do you link the app to the test project in Visual Studio?'), [T('Zależności → Dodaj odwołanie do projektu… → zaznacz projekt aplikacji', 'Dependencies → Add Project Reference… → tick the app project'), T('Skopiować plik <code>Program.cs</code> do testów', 'Copy <code>Program.cs</code> into the tests'), T('Zainstalować pakiet NuGet o nazwie aplikacji', 'Install a NuGet package named after the app'), T('Nacisnąć Ctrl+F5', 'Press Ctrl+F5')], T('Odwołanie do projektu (project reference) sprawia, że testy widzą skompilowaną aplikację.', 'A project reference lets the tests see the compiled app.')),
        FILL(1, T('Klasa <code>Kalkulator</code> jest w przestrzeni nazw <code>KalkulatorApp</code>, a testy w <code>Testy</code>. Uzupełnij using.', '<code>Kalkulator</code> is in the <code>KalkulatorApp</code> namespace and the tests in <code>Testy</code>. Complete the using.'), { 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': MST(null, 'KalkulatorTests', [['Dodaj_2i3_Zwraca5', 'Assert.AreEqual(5, new Kalkulator().Dodaj(2, 3));']], { usings: ['using ___;'] }) }, ['KalkulatorApp'], T('<code>using KalkulatorApp;</code> – nazwa z linii <code>namespace</code> w pliku aplikacji.', '<code>using KalkulatorApp;</code> – the name from the <code>namespace</code> line in the app file.')),
        FILL(1, T('Uzupełnij modyfikator dostępu klasy, żeby testy mogły jej użyć.', 'Complete the class access modifier so that the tests can use it.'), { 'Kalkulator.cs': KALK.replace('public class Kalkulator', '___ class Kalkulator'), 'KalkulatorTests.cs': T_KALK }, ['public'], T('<code>public class Kalkulator</code> – widoczna także w innych projektach.', '<code>public class Kalkulator</code> – visible in other projects too.')),
        BUG(2, { 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': T_KALK.replace('using KalkulatorApp;', 'using Kalkulator;') }, 'using Kalkulator;', 'using KalkulatorApp;', T('Przestrzeń nazw aplikacji to <code>KalkulatorApp</code>, a nie <code>Kalkulator</code> (to nazwa klasy). Kompilator zgłasza CS0246 w linii using.', 'The app namespace is <code>KalkulatorApp</code>, not <code>Kalkulator</code> (that is the class name). The compiler reports CS0246 on the using line.')),
        BUG(2, { 'Kalkulator.cs': KALK.replace('public class Kalkulator', 'internal class Kalkulator'), 'KalkulatorTests.cs': T_KALK }, 'internal class Kalkulator', 'public class Kalkulator', T('Błąd CS0122 pojawia się w testach, ale przyczyna jest w <code>Kalkulator.cs</code>: klasa <code>internal</code> nie jest widoczna w projekcie testów.', 'Error CS0122 shows up in the tests, but the cause is in <code>Kalkulator.cs</code>: an <code>internal</code> class is not visible in the test project.'), { file: 'Kalkulator.cs', cause: true }),
        BUG(2, { 'Kalkulator.cs': KALK.replace('public int Odejmij', 'int Odejmij'), 'KalkulatorTests.cs': T_KALK }, 'int Odejmij(int a, int b)', 'public int Odejmij(int a, int b)', T('Metoda bez modyfikatora jest <code>private</code> – test nie może jej wywołać (CS0122).', 'A method without a modifier is <code>private</code> – the test cannot call it (CS0122).'), { file: 'Kalkulator.cs', cause: true }),
        RES(2, { 'Kalkulator.cs': KALK, 'Program.cs': KALK_PROG, 'KalkulatorTests.cs': T_KALK }, [[2, 0], [0, 2], [1, 1], [0, 0]], T('Oba testy przechodzą. <code>Program.cs</code> z <code>Console.ReadLine()</code> nie jest wykonywany podczas testów.', 'Both tests pass. <code>Program.cs</code> with <code>Console.ReadLine()</code> is not executed during tests.')),
        QZ(2, T('Czy podczas uruchamiania testów wykonuje się kod z <code>Program.cs</code> (np. <code>Console.ReadLine()</code>)?', 'When tests run, is the code in <code>Program.cs</code> (e.g. <code>Console.ReadLine()</code>) executed?'), [T('Nie – wywoływane są tylko metody z <code>[TestMethod]</code>', 'No – only methods with <code>[TestMethod]</code> are called'), T('Tak, przed testami', 'Yes, before the tests'), T('Tak, po testach', 'Yes, after the tests'), T('Tylko w trybie Debug', 'Only in Debug mode')], T('Test sam tworzy obiekty i wywołuje metody. Dlatego logika powinna być w klasie, a nie w <code>Program.cs</code>.', 'A test creates objects and calls methods itself. That is why logic should live in a class, not in <code>Program.cs</code>.')),
        IMPL(3, T('Testy się nie kompilują: klasa i metody nie są widoczne. Popraw plik <code>Cennik.cs</code> (bez zmiany obliczeń).', 'The tests do not compile: the class and methods are not visible. Fix <code>Cennik.cs</code> (without changing the calculations).'),
          { 'CennikTests.cs': MST('Sklep', 'CennikTests', [['CenaBrutto_100_Zwraca123', 'Assert.AreEqual(123m, Cennik.CenaBrutto(100m));'], ['Rabat_200_Zwraca180', 'Assert.AreEqual(180m, Cennik.ZRabatem(200m));']]) }, 'Cennik.cs',
          NSC('Sklep', 'class Cennik\n{\n    static decimal CenaBrutto(decimal netto)\n    {\n        return netto * 1.23m;\n    }\n\n    static decimal ZRabatem(decimal cena)\n    {\n        return cena * 0.9m;\n    }\n}'),
          NSC('Sklep', 'public class Cennik\n{\n    public static decimal CenaBrutto(decimal netto)\n    {\n        return netto * 1.23m;\n    }\n\n    public static decimal ZRabatem(decimal cena)\n    {\n        return cena * 0.9m;\n    }\n}'),
          T('Dopisz <code>public</code> przed <code>class</code> i przed obiema metodami.', 'Add <code>public</code> before <code>class</code> and before both methods.')),
        TESTS(3, T('Klasa <code>Cennik</code> jest w przestrzeni nazw <code>Sklep</code>, a testy w <code>Testy</code>. Dopisz brakujący using i test metody <code>CenaBrutto</code> (VAT 23%).', '<code>Cennik</code> is in the <code>Sklep</code> namespace and the tests in <code>Testy</code>. Add the missing using and a test of <code>CenaBrutto</code> (23% VAT).'),
          { 'Cennik.cs': NSC('Sklep', 'public class Cennik\n{\n    public static decimal CenaBrutto(decimal netto)\n    {\n        return netto * 1.23m;\n    }\n}') }, 'CennikTests.cs',
          MST(null, 'CennikTests', [['CenaBrutto_100_Zwraca123', '']]),
          MST('Sklep', 'CennikTests', [['CenaBrutto_100_Zwraca123', 'decimal wynik = Cennik.CenaBrutto(100m);\nAssert.AreEqual(123m, wynik);']], { ns: 'Testy' }),
          [[T('VAT 8% zamiast 23%', '8% VAT instead of 23%'), 'netto * 1.23m', 'netto * 1.08m'], [T('zwraca netto', 'returns net'), 'netto * 1.23m', 'netto']],
          T('<code>using Sklep;</code> na górze, a w teście <code>Assert.AreEqual(123m, Cennik.CenaBrutto(100m));</code> – litera <code>m</code> to typ <code>decimal</code>.', '<code>using Sklep;</code> at the top, and in the test <code>Assert.AreEqual(123m, Cennik.CenaBrutto(100m));</code> – the <code>m</code> suffix means <code>decimal</code>.')),
        QZ(3, T('Testy są w przestrzeni nazw <code>Testy</code>. Którą linię trzeba dodać, żeby pisać <code>new Kalkulator()</code> (klasa z <code>namespace KalkulatorApp</code>)?', 'The tests are in the <code>Testy</code> namespace. Which line must you add to write <code>new Kalkulator()</code> (class from <code>namespace KalkulatorApp</code>)?'), ['using KalkulatorApp;', 'using Kalkulator;', 'using System;', 'using Microsoft.VisualStudio.TestTools.UnitTesting;'], T('Using podaje <b>przestrzeń nazw</b>, nie nazwę klasy ani pliku.', 'Using names the <b>namespace</b>, not the class or file name.')),
      ],
    },
    {
      id: 'cs-eksplorator', title: T('Eksplorator testów i czytanie wyników', 'Test Explorer and reading results'),
      theory: T(`<p>Testy uruchamiasz w menu <b>Test → Uruchom wszystkie testy</b> (<kbd>Ctrl+R</kbd>, <kbd>A</kbd>). Wyniki pokazuje okno <b>Eksplorator testów</b> (Test Explorer):</p>
${TABLE(['ikona', 'znaczenie'], [
  ['<span class="okc">✔</span> zielona', 'test zaliczony (Passed)'],
  ['<span class="badc">✘</span> czerwona', 'test niezaliczony (Failed) – asercja się nie zgadza albo poleciał wyjątek'],
  ['⊘', 'test pominięty, np. z atrybutem <code>[Ignore]</code>'],
])}
<p>Po kliknięciu czerwonego testu widać komunikat, np.:</p>
${PRE('Assert.AreEqual failed. Expected:<6>. Actual:<5>.')}
<p><b>Expected</b> = to, co wpisałeś jako pierwszy argument (oczekiwane), <b>Actual</b> = to, co zwróciła metoda. Gdy w metodzie poleci wyjątek, komunikat zaczyna się od <code>Test method … threw exception</code>.</p>
<p>Jeśli projekt <b>nie kompiluje się</b>, Visual Studio pokazuje błędy w oknie <b>Lista błędów</b> i <b>żaden test się nie uruchomi</b>.</p>
${EXAM('do dokumentacji robisz zrzut ekranu Eksploratora testów z wynikami. Upewnij się, że widać nazwy testów i liczbę zaliczonych.')}`,
      `<p>You run tests from <b>Test → Run All Tests</b> (<kbd>Ctrl+R</kbd>, <kbd>A</kbd>). The <b>Test Explorer</b> window shows the results:</p>
${TABLE(['icon', 'meaning'], [
  ['<span class="okc">✔</span> green', 'test passed'],
  ['<span class="badc">✘</span> red', 'test failed – the assertion does not match or an exception was thrown'],
  ['⊘', 'test skipped, e.g. with the <code>[Ignore]</code> attribute'],
])}
<p>Clicking a red test shows a message, e.g.:</p>
${PRE('Assert.AreEqual failed. Expected:<6>. Actual:<5>.')}
<p><b>Expected</b> = what you wrote as the first argument, <b>Actual</b> = what the method returned. When the method throws, the message starts with <code>Test method … threw exception</code>.</p>
<p>If the project <b>does not compile</b>, Visual Studio shows the errors in the <b>Error List</b> and <b>no test runs</b>.</p>
${EXAM('for the documentation you take a screenshot of Test Explorer with the results. Make sure the test names and the number passed are visible.')}`),
      ex: [
        EX({ 'Kalkulator.cs': KALK, 'KalkulatorTests.cs': MST('KalkulatorApp', 'KalkulatorTests', [['Dodaj_2i2_Zwraca4', 'Assert.AreEqual(4, new Kalkulator().Dodaj(2, 2));'], ['Odejmij_2i5_Zwraca3', 'Assert.AreEqual(3, new Kalkulator().Odejmij(2, 5));'], ['Pomnoz_Pominiety', 'Assert.AreEqual(1, new Kalkulator().Pomnoz(1, 1));', '[TestMethod]\n[Ignore]']]) }, T('Jeden zielony, jeden czerwony (2 − 5 = −3, nie 3) i jeden pominięty.', 'One green, one red (2 − 5 = −3, not 3) and one skipped.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaki skrót w Visual Studio uruchamia wszystkie testy?', 'Which Visual Studio shortcut runs all tests?'), ['Ctrl+R, A', 'F5', 'Ctrl+Shift+B', 'Alt+F4'], T('<kbd>Ctrl+R</kbd>, <kbd>A</kbd> = Run All. <kbd>Ctrl+Shift+B</kbd> tylko kompiluje, <kbd>F5</kbd> uruchamia aplikację.', '<kbd>Ctrl+R</kbd>, <kbd>A</kbd> = Run All. <kbd>Ctrl+Shift+B</kbd> only builds, <kbd>F5</kbd> runs the app.')),
        QZ(1, T('Komunikat: <code>Assert.AreEqual failed. Expected:&lt;10&gt;. Actual:&lt;8&gt;.</code> Co zwróciła testowana metoda?', 'Message: <code>Assert.AreEqual failed. Expected:&lt;10&gt;. Actual:&lt;8&gt;.</code> What did the tested method return?'), ['8', '10', '2', '18'], T('Actual = wartość rzeczywista, czyli wynik metody.', 'Actual = the real value, i.e. the method result.')),
        QZ(1, T('Co podajesz jako <b>pierwszy</b> argument <code>Assert.AreEqual</code>?', 'What do you pass as the <b>first</b> argument of <code>Assert.AreEqual</code>?'), [T('wartość oczekiwaną', 'the expected value'), T('wynik metody', 'the method result'), T('komunikat błędu', 'the error message'), T('nazwę testu', 'the test name')], T('<code>Assert.AreEqual(expected, actual)</code> – zamiana kolejności nie zmienia wyniku, ale psuje komunikat.', '<code>Assert.AreEqual(expected, actual)</code> – swapping does not change the result, but spoils the message.')),
        QZ(1, T('Co oznacza zielona ikona ✔ przy teście w Eksploratorze testów?', 'What does the green ✔ icon next to a test in Test Explorer mean?'), [T('test zaliczony', 'test passed'), T('test pominięty', 'test skipped'), T('test jeszcze nie uruchomiony', 'test not run yet'), T('błąd kompilacji', 'compile error')], T('Zielony = Passed, czerwony = Failed, ⊘ = Skipped.', 'Green = Passed, red = Failed, ⊘ = Skipped.')),
        FILL(1, T('Uzupełnij nazwę metody asercji porównującej dwie wartości.', 'Complete the name of the assertion comparing two values.'), KF([['Pomnoz_3i4_Zwraca12', 'int wynik = new Kalkulator().Pomnoz(3, 4);\nAssert.___(12, wynik);']]), ['AreEqual'], T('<code>Assert.AreEqual(12, wynik);</code>', '<code>Assert.AreEqual(12, wynik);</code>')),
        RES(2, KF([['Dodaj_1i1_Zwraca2', 'Assert.AreEqual(2, new Kalkulator().Dodaj(1, 1));'], ['Odejmij_1i1_Zwraca0', 'Assert.AreEqual(0, new Kalkulator().Odejmij(1, 1));'], ['Pomnoz_2i2_Zwraca4', 'Assert.AreEqual(4, new Kalkulator().Pomnoz(2, 2));'], ['Pomnoz_3i3_Zwraca6', 'Assert.AreEqual(6, new Kalkulator().Pomnoz(3, 3));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('3 · 3 = 9, nie 6. Pozostałe trzy są zielone.', '3 · 3 = 9, not 6. The other three are green.')),
        WHICH(2, KF([['Dodaj_Ujemne', 'Assert.AreEqual(-5, new Kalkulator().Dodaj(-2, -3));'], ['Odejmij_Ujemne', 'Assert.AreEqual(1, new Kalkulator().Odejmij(-2, -3));'], ['Pomnoz_Ujemne', 'Assert.AreEqual(-6, new Kalkulator().Pomnoz(-2, -3));']]), ['Pomnoz_Ujemne', 'Odejmij_Ujemne', '—', 'Dodaj_Ujemne, Pomnoz_Ujemne'], T('(−2) · (−3) = 6, a test oczekuje −6. −2 − (−3) = 1 – zielony.', '(−2) · (−3) = 6, but the test expects −6. −2 − (−3) = 1 – green.')),
        RES(2, KF([['Dodaj_2i2_Zwraca4', 'Assert.AreEqual(4, new Kalkulator().Dodaj(2, 2));'], ['Pomnoz_DoPoprawy', 'Assert.AreEqual(5, new Kalkulator().Pomnoz(2, 2));', '[TestMethod]\n[Ignore]']]), [[1, 0], [1, 1], [2, 0], [0, 1]], T('Test z <code>[Ignore]</code> jest pomijany (⊘) – nie liczy się ani jako zielony, ani jako czerwony.', 'A test with <code>[Ignore]</code> is skipped (⊘) – it counts neither as green nor red.')),
        BUG(2, { 'Kalkulator.cs': KALK.replace('return a - b;', 'return b - a;'), 'KalkulatorTests.cs': T_KALK }, 'return b - a;', 'return a - b;', T('Test oczekuje 10 − 4 = 6, a metoda liczy 4 − 10 = −6. Błąd jest w aplikacji, nie w teście.', 'The test expects 10 − 4 = 6, but the method computes 4 − 10 = −6. The bug is in the app, not in the test.'), { file: 'Kalkulator.cs', noerr: true }),
        FILL(2, T('Wpisz oczekiwaną wartość, żeby test był zielony.', 'Enter the expected value so the test is green.'), KF([['Pomnoz_6i7', 'Assert.AreEqual(___, new Kalkulator().Pomnoz(6, 7));']]), ['42'], T('6 · 7 = 42.', '6 · 7 = 42.')),
        QZ(3, T('Eksplorator testów pokazuje 0 testów, a Lista błędów – brakujący średnik w pliku testów. Dlaczego żaden test się nie uruchomił?', 'Test Explorer shows 0 tests and the Error List shows a missing semicolon in the test file. Why did no test run?'), [T('projekt się nie skompilował – najpierw trzeba usunąć błąd', 'the project did not build – the error must be fixed first'), T('wszystkie testy są czerwone', 'all tests are red'), T('testy mają atrybut [Ignore]', 'the tests have [Ignore]'), T('brakuje pliku Program.cs', 'Program.cs is missing')], T('Testy uruchamiają się dopiero po udanej kompilacji całego rozwiązania.', 'Tests run only after the whole solution builds successfully.')),
        WHICH(3, KF([['Dodaj_Duze', 'Assert.AreEqual(2000000, new Kalkulator().Dodaj(1000000, 1000000));'], ['Odejmij_OdwrotnaKolejnosc', 'Assert.AreEqual(new Kalkulator().Odejmij(9, 4), 5);'], ['Pomnoz_Ulamek', 'Assert.AreEqual(2.5, new Kalkulator().Pomnoz(5, 2) / 4);']]), ['Pomnoz_Ulamek', '—', 'Odejmij_OdwrotnaKolejnosc', 'Dodaj_Duze, Pomnoz_Ulamek'], T('<code>10 / 4</code> na liczbach <code>int</code> daje 2 (dzielenie całkowite), nie 2.5. Zamienione argumenty w drugim teście nie psują wyniku (tylko komunikat).', '<code>10 / 4</code> on <code>int</code> values gives 2 (integer division), not 2.5. Swapped arguments in the second test do not break the result (only the message).')),
        TESTS(3, T('Metoda <code>Podziel</code> wykonuje dzielenie całkowite. Napisz test, który wykryje każdą błędną wersję.', '<code>Podziel</code> performs integer division. Write a test that catches every buggy version.'),
          { 'Kalkulator.cs': DZIEL }, 'KalkulatorTests.cs',
          MST('KalkulatorApp', 'KalkulatorTests', [['Podziel_Test', '']]),
          MST('KalkulatorApp', 'KalkulatorTests', [['Podziel_10i2_Zwraca5', 'int wynik = new Kalkulator().Podziel(10, 2);\nAssert.AreEqual(5, wynik);']]),
          [[T('dzieli odwrotnie (b / a)', 'divides reversed (b / a)'), 'return a / b;', 'return b / a;'], [T('zwraca resztę (a % b)', 'returns the remainder (a % b)'), 'return a / b;', 'return a % b;'], [T('mnoży', 'multiplies'), 'return a / b;', 'return a * b;']],
          T('Np. <code>Assert.AreEqual(5, new Kalkulator().Podziel(10, 2));</code> – 10 % 2 = 0, 2 / 10 = 0, 10 · 2 = 20.', 'E.g. <code>Assert.AreEqual(5, new Kalkulator().Podziel(10, 2));</code> – 10 % 2 = 0, 2 / 10 = 0, 10 · 2 = 20.')),
        IMPL(3, T('Napisz metodę <code>public int Maksimum(int a, int b, int c)</code> w klasie <code>Kalkulator</code>, żeby testy przeszły.', 'Write <code>public int Maksimum(int a, int b, int c)</code> in <code>Kalkulator</code> so the tests pass.'),
          { 'KalkulatorTests.cs': MST('KalkulatorApp', 'KalkulatorTests', [['Maksimum_PierwszaNajwieksza', 'Assert.AreEqual(9, new Kalkulator().Maksimum(9, 2, 5));'], ['Maksimum_DrugaNajwieksza', 'Assert.AreEqual(8, new Kalkulator().Maksimum(1, 8, 3));'], ['Maksimum_TrzeciaNajwieksza', 'Assert.AreEqual(7, new Kalkulator().Maksimum(4, 6, 7));'], ['Maksimum_Ujemne', 'Assert.AreEqual(-1, new Kalkulator().Maksimum(-5, -1, -3));']]) }, 'Kalkulator.cs',
          NSC('KalkulatorApp', 'public class Kalkulator\n{\n    public int Maksimum(int a, int b, int c)\n    {\n        return 0;\n    }\n}'),
          NSC('KalkulatorApp', 'public class Kalkulator\n{\n    public int Maksimum(int a, int b, int c)\n    {\n        int max = a;\n        if (b > max) max = b;\n        if (c > max) max = c;\n        return max;\n    }\n}'),
          T('Zacznij od <code>int max = a;</code>, potem porównaj z <code>b</code> i <code>c</code>. Albo <code>Math.Max(a, Math.Max(b, c))</code>.', 'Start with <code>int max = a;</code>, then compare with <code>b</code> and <code>c</code>. Or <code>Math.Max(a, Math.Max(b, c))</code>.')),
        RES(3, KF([['Liczby_IntILong', 'long duza = 5;\nAssert.AreEqual(5, duza);'], ['Liczby_IntIDouble', 'Assert.AreEqual(5, 5.0);'], ['Tekst_WielkoscLiter', 'Assert.AreEqual("Ala", "ala");'], ['Tekst_ILiczba', 'Assert.AreEqual("5", new Kalkulator().Dodaj(2, 3));']]), [[2, 2], [4, 0], [3, 1], [1, 3]], T('Liczby różnych typów (int/long/double) porównują się po wartości. "Ala" ≠ "ala" (wielkość liter), a napis "5" to nie liczba 5 – komunikat pokaże typy: <code>5 (System.String)</code> i <code>5 (System.Int32)</code>.', 'Numbers of different types (int/long/double) compare by value. "Ala" ≠ "ala" (letter case), and the string "5" is not the number 5 – the message shows the types: <code>5 (System.String)</code> and <code>5 (System.Int32)</code>.')),
      ],
    },
  ],
});

// zadania praktyczne (dopisane na końcu lekcji – kolejność opublikowanych zadań bez zmian)
const KMS = (tests, o) => MST('KalkulatorApp', 'KalkulatorTests', tests, o);
const CENNIK_CS = NSC('Sklep', c`public static class Cennik
{
    public static decimal CenaBrutto(decimal netto)
    {
        return netto * 1.23m;
    }
}`);
MORE('konfig', 0, [
  TESTS(1, T('Napisz test metody <code>Dodaj</code>: 7 + 8 ma dać 15.', 'Write a test of <code>Dodaj</code>: 7 + 8 must give 15.'), { 'Kalkulator.cs': KALK }, 'KalkulatorTests.cs', KMS([['Dodaj_7i8_Zwraca15', '']]),
    KMS([['Dodaj_7i8_Zwraca15', 'var k = new Kalkulator();\nAssert.AreEqual(15, k.Dodaj(7, 8));']]),
    [[T('odejmowanie zamiast dodawania', 'subtraction instead of addition'), 'return a + b;', 'return a - b;'], [T('mnożenie zamiast dodawania', 'multiplication instead of addition'), 'return a + b;', 'return a * b;'], [T('wynik o 1 za duży', 'the result 1 too big'), 'return a + b;', 'return a + b + 1;']],
    T('Utwórz obiekt <code>new Kalkulator()</code> i sprawdź <code>Assert.AreEqual(15, k.Dodaj(7, 8));</code>', 'Create <code>new Kalkulator()</code> and check <code>Assert.AreEqual(15, k.Dodaj(7, 8));</code>')),
  TESTS(2, T('Napisz dwa testy <code>Pomnoz</code>: liczba ujemna (−3 × 4 = −12) i zero (0 × 9 = 0).', 'Write two tests of <code>Pomnoz</code>: a negative number (−3 × 4 = −12) and zero (0 × 9 = 0).'), { 'Kalkulator.cs': KALK }, 'KalkulatorTests.cs', KMS([['Pomnoz_Ujemna', ''], ['Pomnoz_Zero', '']]),
    KMS([['Pomnoz_Ujemna', 'Assert.AreEqual(-12, new Kalkulator().Pomnoz(-3, 4));'], ['Pomnoz_Zero', 'Assert.AreEqual(0, new Kalkulator().Pomnoz(0, 9));']]),
    [[T('gubi znak minus', 'loses the minus sign'), 'return a * b;', 'return Math.Abs(a * b);'], [T('zero zwraca drugi czynnik', 'zero returns the other factor'), 'return a * b;', 'return a == 0 ? b : a * b;']],
    T('Jeden test dla liczby ujemnej, drugi dla zera – każdy wykrywa inny błąd.', 'One test for a negative number, another for zero – each catches a different bug.'), { min: 2 }),
]);
MORE('konfig', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>public int Szescian(int x)</code> – x do potęgi 3.', 'The tests are ready. Add <code>public int Szescian(int x)</code> to the <code>Kalkulator</code> class – x to the power of 3.'), { 'KalkulatorTests.cs': KMS([['Szescian_2_Zwraca8', 'Assert.AreEqual(8, new Kalkulator().Szescian(2));'], ['Szescian_Minus3_ZwracaMinus27', 'Assert.AreEqual(-27, new Kalkulator().Szescian(-3));'], ['Szescian_0_Zwraca0', 'Assert.AreEqual(0, new Kalkulator().Szescian(0));']]) }, 'Kalkulator.cs', CSADD(KALK, '// TODO: public int Szescian(int x)'), CSADD(KALK, 'public int Szescian(int x)\n{\n    return x * x * x;\n}'), T('<code>return x * x * x;</code> – dla liczby ujemnej wynik też jest ujemny.', '<code>return x * x * x;</code> – for a negative number the result is negative too.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>public bool CzyPodzielna(int a, int b)</code>: czy a dzieli się przez b bez reszty. Dla b = 0 ma zwrócić false (bez wyjątku).', 'The tests are ready. Add <code>public bool CzyPodzielna(int a, int b)</code> to the <code>Kalkulator</code> class: whether a divides by b without a remainder. For b = 0 it must return false (without an exception).'), { 'KalkulatorTests.cs': KMS([['CzyPodzielna_10i5_True', 'Assert.IsTrue(new Kalkulator().CzyPodzielna(10, 5));'], ['CzyPodzielna_10i3_False', 'Assert.IsFalse(new Kalkulator().CzyPodzielna(10, 3));'], ['CzyPodzielna_0i4_True', 'Assert.IsTrue(new Kalkulator().CzyPodzielna(0, 4));'], ['CzyPodzielna_7i0_False', 'Assert.IsFalse(new Kalkulator().CzyPodzielna(7, 0));']]) }, 'Kalkulator.cs', CSADD(KALK, '// TODO: public bool CzyPodzielna(int a, int b)'), CSADD(KALK, 'public bool CzyPodzielna(int a, int b)\n{\n    if (b == 0)\n    {\n        return false;\n    }\n    return a % b == 0;\n}'), T('Najpierw sprawdź <code>b == 0</code> (reszta z dzielenia przez zero to <code>DivideByZeroException</code>), potem <code>return a % b == 0;</code>', 'First check <code>b == 0</code> (the remainder of division by zero is a <code>DivideByZeroException</code>), then <code>return a % b == 0;</code>')),
]);
MORE('konfig', 2, [
  TESTS(2, T('Napisz test <code>Cennik.CenaBrutto</code>: 200 zł netto to 246 zł brutto (typ <code>decimal</code>: <code>200m</code>, <code>246m</code>).', 'Write a test of <code>Cennik.CenaBrutto</code>: 200 zł net is 246 zł gross (the <code>decimal</code> type: <code>200m</code>, <code>246m</code>).'), { 'Cennik.cs': CENNIK_CS }, 'CennikTests.cs', MST('Sklep', 'CennikTests', [['CenaBrutto_200_Zwraca246', '']]),
    MST('Sklep', 'CennikTests', [['CenaBrutto_200_Zwraca246', 'Assert.AreEqual(246m, Cennik.CenaBrutto(200m));']]),
    [[T('VAT 22%', 'VAT 22%'), 'netto * 1.23m', 'netto * 1.22m'], [T('dodaje 23 zł zamiast 23%', 'adds 23 zł instead of 23%'), 'netto * 1.23m', 'netto + 23m'], [T('zwraca sam podatek', 'returns only the tax'), 'netto * 1.23m', 'netto * 0.23m']],
    T('Kwoty w <code>decimal</code> są dokładne – wystarczy <code>Assert.AreEqual(246m, Cennik.CenaBrutto(200m));</code> bez delty.', 'Amounts in <code>decimal</code> are exact – <code>Assert.AreEqual(246m, Cennik.CenaBrutto(200m));</code> is enough, without a delta.')),
  IMPL(3, T('Program wypisuje wynik w <code>Program.cs</code>, więc trudno go testować. Dopisz w klasie <code>Kalkulator</code> metodę <code>public string Opis(int a, int b)</code>, która zwraca tekst w postaci <code>2 + 3 = 5</code> – program tylko go wypisze.', 'The program prints the result in <code>Program.cs</code>, so it is hard to test. Add <code>public string Opis(int a, int b)</code> to the <code>Kalkulator</code> class, which returns text like <code>2 + 3 = 5</code> – the program will only print it.'), { 'KalkulatorTests.cs': KMS([['Opis_2i3', 'Assert.AreEqual("2 + 3 = 5", new Kalkulator().Opis(2, 3));'], ['Opis_Minus1i1', 'Assert.AreEqual("-1 + 1 = 0", new Kalkulator().Opis(-1, 1));']]) }, 'Kalkulator.cs', CSADD(KALK, '// TODO: public string Opis(int a, int b)'), CSADD(KALK, 'public string Opis(int a, int b)\n{\n    return $"{a} + {b} = {Dodaj(a, b)}";\n}'), T('Interpolacja napisu: <code>$"{a} + {b} = {Dodaj(a, b)}"</code>.', 'String interpolation: <code>$"{a} + {b} = {Dodaj(a, b)}"</code>.')),
]);
