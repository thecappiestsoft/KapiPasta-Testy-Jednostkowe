// Dział 1: Konfiguracja projektu testowego (IntelliJ IDEA + JUnit 5)
const KALK = PK('kalkulator', c`public class Kalkulator {

    public int dodaj(int a, int b) {
        return a + b;
    }

    public int odejmij(int a, int b) {
        return a - b;
    }

    public int pomnoz(int a, int b) {
        return a * b;
    }
}`);
const KALK_MAIN = MAIN('kalkulator', c`Scanner sc = new Scanner(System.in);
Kalkulator kalkulator = new Kalkulator();
System.out.print("a = ");
int a = sc.nextInt();
System.out.print("b = ");
int b = sc.nextInt();
System.out.println("Suma: " + kalkulator.dodaj(a, b));`);
const T_KALK = JT('kalkulator', 'KalkulatorTest', [
  ['dodaj_2i3_zwraca5', '// Arrange\nKalkulator kalkulator = new Kalkulator();\n// Act\nint wynik = kalkulator.dodaj(2, 3);\n// Assert\nassertEquals(5, wynik);'],
  ['odejmij_10i4_zwraca6', 'Kalkulator kalkulator = new Kalkulator();\nint wynik = kalkulator.odejmij(10, 4);\nassertEquals(6, wynik);'],
]);
const KF = (tests, o) => ({ 'Kalkulator.java': KALK, 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', tests, o) });
const DZIEL = PK('kalkulator', c`public class Kalkulator {

    public int podziel(int a, int b) {
        return a / b;
    }
}`);
const CENNIK = PK('sklep', c`public class Cennik {

    public static double cenaBrutto(double netto) {
        return netto * 1.23;
    }
}`);

CH({
  id: 'konfig',
  icon: { strazak: '🧰', fotograf: '🎒', nauczyciel: '🗂️' },
  name: { neutral: T('Konfiguracja projektu testowego', 'Setting up a test project'), strazak: T('Remiza i sprzęt testowy', 'Fire station and test gear'), fotograf: T('Studio i statyw testowy', 'Studio and test tripod'), nauczyciel: T('Dziennik i pokój nauczycielski', 'Register and staff room') },
  topic: T('JUnit 5 w IntelliJ IDEA, src/test/java, pakiety, import, public, okno Run', 'JUnit 5 in IntelliJ IDEA, src/test/java, packages, import, public, the Run window'),
  outcomes: T('Tworzy klasę testów JUnit 5 w IDE i poprawnie łączy ją (pakiet, import, public) z testowaną aplikacją konsolową.', 'Creates a JUnit 5 test class in the IDE and correctly links it (package, import, public) with the tested console application.'),
  lessons: [
    {
      id: 'java-projekt', title: T('Projekt z JUnit 5', 'A project with JUnit 5'),
      theory: T(`<p>Na egzaminie testy w Javie piszesz w <b>JUnit 5</b> (Jupiter). Projekt w IntelliJ IDEA (Maven albo Gradle) ma dwa katalogi źródeł:</p>
${TABLE(['katalog', 'co zawiera', 'przykład'], [
  ['<b>src/main/java</b>', 'kod aplikacji konsolowej', '<code>Main.java</code>, <code>Kalkulator.java</code>'],
  ['<b>src/test/java</b> (zielony – Test Sources Root)', 'klasy z testami', '<code>KalkulatorTest.java</code>'],
])}
<p>Najszybciej: kursor na nazwie klasy <code>Kalkulator</code> → <kbd>Ctrl+Shift+T</kbd> → <b>Create New Test…</b> → Testing library: <b>JUnit5</b>. Jeśli biblioteki brakuje, IntelliJ pokaże przycisk <b>Fix</b> – doda zależność <code>org.junit.jupiter:junit-jupiter</code> (w Mavenie do <code>pom.xml</code> z <code>&lt;scope&gt;test&lt;/scope&gt;</code>).</p>
${PRE(T_KALK)}
${TABLE(['element', 'znaczenie'], [
  ['<code>import org.junit.jupiter.api.Test;</code>', 'adnotacja <code>@Test</code> z JUnit 5'],
  ['<code>import static org.junit.jupiter.api.Assertions.*;</code>', 'asercje (<code>assertEquals</code>, <code>assertTrue</code> …) bez pisania <code>Assertions.</code>'],
  ['<code>@Test</code>', 'ta metoda to jeden test: <code>void</code>, bez parametrów, nie <code>private</code>, nie <code>static</code>'],
  ['<code>assertEquals(oczekiwana, rzeczywista)</code>', 'test przechodzi, gdy wartości są równe – <b>najpierw oczekiwana</b>'],
])}
<p>W JUnit 5 klasa testów i metody <b>nie muszą</b> być <code>public</code> – wystarczy dostęp pakietowy (bez modyfikatora).</p>
${EXAM('arkusz zwykle mówi: „utwórz testy jednostkowe z użyciem JUnit”. Klasa testów z końcówką <code>Test</code> (<code>KalkulatorTest</code>) w tym samym pakiecie co testowana klasa to dobry zwyczaj.')}`,
      `<p>At the exam you write Java tests in <b>JUnit 5</b> (Jupiter). An IntelliJ IDEA project (Maven or Gradle) has two source folders:</p>
${TABLE(['folder', 'contents', 'example'], [
  ['<b>src/main/java</b>', 'the console app code', '<code>Main.java</code>, <code>Kalkulator.java</code>'],
  ['<b>src/test/java</b> (green – Test Sources Root)', 'test classes', '<code>KalkulatorTest.java</code>'],
])}
<p>The fastest way: cursor on the class name <code>Kalkulator</code> → <kbd>Ctrl+Shift+T</kbd> → <b>Create New Test…</b> → Testing library: <b>JUnit5</b>. If the library is missing, IntelliJ shows a <b>Fix</b> button – it adds the <code>org.junit.jupiter:junit-jupiter</code> dependency (in Maven to <code>pom.xml</code> with <code>&lt;scope&gt;test&lt;/scope&gt;</code>).</p>
${PRE(T_KALK)}
${TABLE(['element', 'meaning'], [
  ['<code>import org.junit.jupiter.api.Test;</code>', 'the <code>@Test</code> annotation from JUnit 5'],
  ['<code>import static org.junit.jupiter.api.Assertions.*;</code>', 'assertions (<code>assertEquals</code>, <code>assertTrue</code> …) without writing <code>Assertions.</code>'],
  ['<code>@Test</code>', 'this method is one test: <code>void</code>, no parameters, not <code>private</code>, not <code>static</code>'],
  ['<code>assertEquals(expected, actual)</code>', 'the test passes when the values are equal – <b>expected first</b>'],
])}
<p>In JUnit 5 the test class and methods <b>do not have to</b> be <code>public</code> – package access (no modifier) is enough.</p>
${EXAM('the sheet usually says: “create unit tests using JUnit”. A test class ending with <code>Test</code> (<code>KalkulatorTest</code>) in the same package as the tested class is a good habit.')}`),
      ex: [
        EX({ 'Kalkulator.java': KALK, 'KalkulatorTest.java': T_KALK }, T('Dwa testy, dwa zielone ✔. Kliknij ▶ i zobacz okno Run.', 'Two tests, two green ✔. Press ▶ and look at the Run window.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Którą bibliotekę testów jednostkowych wybierasz w IntelliJ w oknie <b>Create New Test…</b> dla JUnit 5?', 'Which testing library do you pick in IntelliJ in the <b>Create New Test…</b> window for JUnit 5?'), ['JUnit5', 'JUnit3', 'TestNG', 'Spock'], T('JUnit 5 (Jupiter) to obecny standard. JUnit3 jest przestarzały, TestNG i Spock to inne biblioteki.', 'JUnit 5 (Jupiter) is the current standard. JUnit3 is obsolete, TestNG and Spock are other libraries.')),
        QZ(1, T('Która adnotacja oznacza pojedynczy test w JUnit 5?', 'Which annotation marks a single test in JUnit 5?'), ['@Test', '@TestMethod', '@TestClass', '@Fact'], T('W JUnit każda metoda testowa ma nad sobą <code>@Test</code>. <code>[TestMethod]</code> to MSTest (C#), <code>[Fact]</code> – xUnit.', 'In JUnit every test method has <code>@Test</code> above it. <code>[TestMethod]</code> is MSTest (C#), <code>[Fact]</code> – xUnit.')),
        QZ(1, T('W którym katalogu projektu Maven umieszczasz klasy testów?', 'In which Maven project folder do you put test classes?'), ['src/test/java', 'src/main/java', 'src/main/resources', 'target/classes'], T('Testy: <code>src/test/java</code> (zielony folder). Kod aplikacji: <code>src/main/java</code>. <code>target</code> to wynik kompilacji.', 'Tests: <code>src/test/java</code> (green folder). App code: <code>src/main/java</code>. <code>target</code> is the build output.')),
        FILL(1, T('Uzupełnij adnotację metody testowej.', 'Complete the test method annotation.'), { 'Kalkulator.java': KALK, 'KalkulatorTest.java': T_KALK.replace('@Test\n    void dodaj', '@___\n    void dodaj') }, ['Test'], T('Metoda testowa: <code>@Test</code>.', 'Test method: <code>@Test</code>.')),
        FILL(1, T('Uzupełnij import statyczny asercji JUnit 5.', 'Complete the static import of the JUnit 5 assertions.'), { 'Kalkulator.java': KALK, 'KalkulatorTest.java': T_KALK.replace('import static org.junit.jupiter.api.Assertions.*;', 'import static org.junit.jupiter.api.___.*;') }, ['Assertions'], T('Pełna nazwa: <code>org.junit.jupiter.api.Assertions</code> – tam są <code>assertEquals</code>, <code>assertTrue</code> i inne.', 'Full name: <code>org.junit.jupiter.api.Assertions</code> – that is where <code>assertEquals</code>, <code>assertTrue</code> and others live.')),
        NUM(2, KF([['dodaj_2i2_zwraca4', 'assertEquals(4, new Kalkulator().dodaj(2, 2));'], ['odejmij_5i3_zwraca2', 'assertEquals(2, new Kalkulator().odejmij(5, 3));'], 'int pomocnicza() {\n    return 42;\n}']), [2, 3, 1, 0], T('Testem jest tylko metoda z <code>@Test</code>. <code>pomocnicza()</code> to zwykła metoda.', 'Only a method with <code>@Test</code> is a test. <code>pomocnicza()</code> is an ordinary method.')),
        NUM(2, KF([['dodaj_2i2_zwraca4', 'assertEquals(4, new Kalkulator().dodaj(2, 2));'], ['pomnoz_3i3_zwraca9', 'assertEquals(9, new Kalkulator().pomnoz(3, 3));', ''], ['odejmij_9i3_zwraca6', 'assertEquals(6, new Kalkulator().odejmij(9, 3));']]), [2, 3, 1, 0], T('Metoda <code>pomnoz_3i3_zwraca9</code> nie ma <code>@Test</code> – JUnit jej nie uruchomi, choć wygląda jak test.', 'The <code>pomnoz_3i3_zwraca9</code> method has no <code>@Test</code> – JUnit will not run it, even though it looks like a test.')),
        RES(2, KF([['dodaj_2i3_zwraca5', 'assertEquals(5, new Kalkulator().dodaj(2, 3));'], ['odejmij_2i3_zwracaMinus1', 'assertEquals(-1, new Kalkulator().odejmij(2, 3));'], ['pomnoz_2i3_zwraca5', 'assertEquals(5, new Kalkulator().pomnoz(2, 3));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('2 · 3 = 6, a test oczekuje 5 – jeden czerwony.', '2 · 3 = 6, but the test expects 5 – one red.')),
        BUG(2, KF([['dodaj_2i3_zwraca5', 'Kalkulator kalkulator = new Kalkulator();\nint wynik = kalkulator.dodaj(2, 3)\nassertEquals(5, wynik);']]), 'int wynik = kalkulator.dodaj(2, 3)', 'int wynik = kalkulator.dodaj(2, 3);', T('Brakuje średnika – kompilator zgłasza <code>\';\' expected</code>. Dopóki kod się nie kompiluje, żaden test się nie uruchomi.', 'A semicolon is missing – the compiler reports <code>\';\' expected</code>. Until the code compiles, no test runs.')),
        TESTS(2, T('Napisz test metody <code>pomnoz</code>. Wybierz liczby tak, żeby zły kod (np. dodawanie zamiast mnożenia) dał inny wynik.', 'Write a test of <code>pomnoz</code>. Pick numbers so that wrong code (e.g. adding instead of multiplying) gives a different result.'),
          { 'Kalkulator.java': KALK }, 'KalkulatorTest.java',
          JT('kalkulator', 'KalkulatorTest', [['pomnoz_3i4_zwraca12', '// Arrange\n\n// Act\n\n// Assert\n']]),
          JT('kalkulator', 'KalkulatorTest', [['pomnoz_3i4_zwraca12', '// Arrange\nKalkulator kalkulator = new Kalkulator();\n// Act\nint wynik = kalkulator.pomnoz(3, 4);\n// Assert\nassertEquals(12, wynik);']]),
          [[T('pomnoz dodaje', 'pomnoz adds'), 'return a * b;', 'return a + b;'], [T('pomnoz zwraca tylko a', 'pomnoz returns only a'), 'return a * b;', 'return a;']],
          T('<code>assertEquals(12, kalkulator.pomnoz(3, 4));</code> – 3 i 4 to dobre liczby, bo 3 + 4 = 7.', '<code>assertEquals(12, kalkulator.pomnoz(3, 4));</code> – 3 and 4 are good numbers, because 3 + 4 = 7.')),
        IMPL(3, T('Testy już są. Napisz klasę <code>Kalkulator</code> z metodami <code>odejmij</code> i <code>pomnoz</code>, żeby wszystkie przeszły.', 'The tests are ready. Write the <code>Kalkulator</code> class with <code>odejmij</code> and <code>pomnoz</code> so that all pass.'),
          { 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', [['odejmij_10i4_zwraca6', 'assertEquals(6, new Kalkulator().odejmij(10, 4));'], ['odejmij_4i10_zwracaMinus6', 'assertEquals(-6, new Kalkulator().odejmij(4, 10));'], ['pomnoz_6i7_zwraca42', 'assertEquals(42, new Kalkulator().pomnoz(6, 7));'], ['pomnoz_przezZero_zwraca0', 'assertEquals(0, new Kalkulator().pomnoz(9, 0));']]) }, 'Kalkulator.java',
          PK('kalkulator', 'public class Kalkulator {\n\n    // TODO: odejmij i pomnoz\n}'),
          PK('kalkulator', 'public class Kalkulator {\n\n    public int odejmij(int a, int b) {\n        return a - b;\n    }\n\n    public int pomnoz(int a, int b) {\n        return a * b;\n    }\n}'),
          T('<code>public int odejmij(int a, int b) { return a - b; }</code> i analogicznie <code>pomnoz</code>.', '<code>public int odejmij(int a, int b) { return a - b; }</code> and likewise <code>pomnoz</code>.')),
        TESTS(3, T('Napisz <b>dwa</b> testy: jeden dla <code>dodaj</code>, drugi dla <code>odejmij</code>. Każdy w osobnej metodzie z <code>@Test</code>.', 'Write <b>two</b> tests: one for <code>dodaj</code>, one for <code>odejmij</code>. Each in its own method with <code>@Test</code>.'),
          { 'Kalkulator.java': KALK }, 'KalkulatorTest.java',
          JT('kalkulator', 'KalkulatorTest', [['dodaj_test', '']]),
          JT('kalkulator', 'KalkulatorTest', [['dodaj_2i5_zwraca7', 'Kalkulator kalkulator = new Kalkulator();\nint wynik = kalkulator.dodaj(2, 5);\nassertEquals(7, wynik);'], ['odejmij_9i5_zwraca4', 'Kalkulator kalkulator = new Kalkulator();\nint wynik = kalkulator.odejmij(9, 5);\nassertEquals(4, wynik);']]),
          [[T('dodaj odejmuje', 'dodaj subtracts'), 'return a + b;', 'return a - b;'], [T('odejmij dodaje', 'odejmij adds'), 'return a - b;', 'return a + b;'], [T('odejmij odwrotnie (b - a)', 'odejmij reversed (b - a)'), 'return a - b;', 'return b - a;']],
          T('Dwie metody, np. <code>dodaj_2i5_zwraca7</code> i <code>odejmij_9i5_zwraca4</code>. Przy odejmowaniu weź różne liczby, żeby wykryć <code>b - a</code>.', 'Two methods, e.g. <code>dodaj_2i5_zwraca7</code> and <code>odejmij_9i5_zwraca4</code>. For subtraction use different numbers to catch <code>b - a</code>.'), { min: 2 }),
        QZ(3, T('Która metoda zostanie uruchomiona przez JUnit 5 jako test?', 'Which method will JUnit 5 run as a test?'), ['@Test void suma() { … }', '@Test private void suma() { … }', '@Test static void suma() { … }', 'void testSuma() { … }'], T('Metoda testowa: <code>@Test</code>, nie <code>private</code>, nie <code>static</code>. Sama nazwa zaczynająca się od „test” nic nie daje (to zwyczaj z JUnit 3).', 'A test method: <code>@Test</code>, not <code>private</code>, not <code>static</code>. A name starting with “test” alone does nothing (a JUnit 3 habit).')),
      ],
    },
    {
      id: 'java-pakiety', title: T('Pakiety, import i public', 'Packages, import and public'),
      theory: T(`<p>Klasa testów zwykle leży w <b>tym samym pakiecie</b> co testowana klasa (np. <code>package kalkulator;</code> w <code>src/main/java</code> i w <code>src/test/java</code>). Wtedy nie potrzebuje importu i widzi nawet metody bez modyfikatora. Gdy testy są w <b>innym pakiecie</b>, muszą być spełnione dwa warunki:</p>
${TABLE(['warunek', 'jak', 'błąd, gdy brak'], [
  ['<b>import</b> klasy z pakietu aplikacji', '<code>import sklep.Cennik;</code> (albo <code>import sklep.*;</code>)', '<code>cannot find symbol … class Cennik</code>'],
  ['klasa jest <b>public</b>', '<code>public class Cennik</code>', '<code>Cennik is not public in sklep; cannot be accessed from outside package</code>'],
  ['metoda jest <b>public</b>', '<code>public static double cenaBrutto(…)</code>', '<code>cenaBrutto(double) is not public in Cennik; …</code>'],
])}
${PRE(KALK_MAIN)}
<p>Metoda <code>main</code> z <code>Scanner</code> <b>nie wykonuje się</b> podczas testów – JUnit wywołuje tylko metody z <code>@Test</code>. Dlatego logikę trzymaj w klasie, a w <code>main</code> tylko wczytywanie i wypisywanie.</p>
${EXAM('najczęstszy problem na starcie: czerwona nazwa klasy w teście. Sprawdź po kolei: <code>package</code>, <code>import</code>, <code>public</code>. IntelliJ podpowie poprawkę po <kbd>Alt+Enter</kbd>.')}`,
      `<p>The test class usually lives in the <b>same package</b> as the tested class (e.g. <code>package kalkulator;</code> in <code>src/main/java</code> and in <code>src/test/java</code>). Then it needs no import and sees even methods without a modifier. When the tests are in <b>another package</b>, two conditions must hold:</p>
${TABLE(['condition', 'how', 'error when missing'], [
  ['an <b>import</b> of the app class', '<code>import sklep.Cennik;</code> (or <code>import sklep.*;</code>)', '<code>cannot find symbol … class Cennik</code>'],
  ['the class is <b>public</b>', '<code>public class Cennik</code>', '<code>Cennik is not public in sklep; cannot be accessed from outside package</code>'],
  ['the method is <b>public</b>', '<code>public static double cenaBrutto(…)</code>', '<code>cenaBrutto(double) is not public in Cennik; …</code>'],
])}
${PRE(KALK_MAIN)}
<p>The <code>main</code> method with <code>Scanner</code> <b>does not run</b> during tests – JUnit calls only methods with <code>@Test</code>. So keep the logic in a class and only reading and printing in <code>main</code>.</p>
${EXAM('the most common start-up problem: a red class name in the test. Check in order: <code>package</code>, <code>import</code>, <code>public</code>. IntelliJ suggests a fix after <kbd>Alt+Enter</kbd>.')}`),
      ex: [
        EX({ 'Kalkulator.java': KALK, 'Main.java': KALK_MAIN, 'KalkulatorTest.java': T_KALK }, T('Testy nie czekają na <code>sc.nextInt()</code> – metoda <code>main</code> nie jest uruchamiana.', 'The tests do not wait for <code>sc.nextInt()</code> – the <code>main</code> method is not run.'), { scene: { s: 'tests' } }),
        EX({ 'Kalkulator.java': KALK, 'Main.java': KALK_MAIN }, T('A tak działa sama aplikacja konsolowa (wejście: 20 i 22).', 'And this is how the console app itself works (input: 20 and 22).'), { main: 'Main.java', stdin: '20\n22\n' }),
      ],
      tasks: [
        QZ(1, T('Test jest w pakiecie <code>testy</code>, a klasa <code>Cennik</code> w pakiecie <code>sklep</code>. Którą linię trzeba dodać w pliku testów?', 'The test is in the <code>testy</code> package and <code>Cennik</code> in the <code>sklep</code> package. Which line must you add in the test file?'), ['import sklep.Cennik;', 'import Cennik;', 'package sklep.Cennik;', 'using sklep;'], T('Import podaje pakiet i nazwę klasy: <code>import sklep.Cennik;</code>. <code>using</code> to C#.', 'An import gives the package and the class name: <code>import sklep.Cennik;</code>. <code>using</code> is C#.')),
        QZ(1, T('Kiedy klasa testów <b>nie potrzebuje</b> importu testowanej klasy?', 'When does a test class <b>not need</b> an import of the tested class?'), [T('gdy jest w tym samym pakiecie', 'when it is in the same package'), T('gdy ma adnotację @Test', 'when it has the @Test annotation'), T('gdy jest public', 'when it is public'), T('nigdy – import jest zawsze wymagany', 'never – an import is always required')], T('Klasy z tego samego pakietu widzą się bez importu (także elementy bez modyfikatora).', 'Classes in the same package see each other without an import (also members without a modifier).')),
        QZ(1, T('Czy podczas uruchamiania testów wykonuje się metoda <code>main</code> (np. <code>sc.nextInt()</code>)?', 'When tests run, is the <code>main</code> method (e.g. <code>sc.nextInt()</code>) executed?'), [T('Nie – wywoływane są tylko metody z <code>@Test</code>', 'No – only methods with <code>@Test</code> are called'), T('Tak, przed testami', 'Yes, before the tests'), T('Tak, po testach', 'Yes, after the tests'), T('Tylko w trybie Debug', 'Only in Debug mode')], T('Test sam tworzy obiekty i wywołuje metody. Dlatego logika powinna być w klasie, a nie w <code>main</code>.', 'A test creates objects and calls methods itself. That is why logic should live in a class, not in <code>main</code>.')),
        FILL(1, T('Testy są w pakiecie <code>testy</code>. Uzupełnij import klasy <code>Kalkulator</code> z pakietu <code>kalkulator</code>.', 'The tests are in the <code>testy</code> package. Complete the import of <code>Kalkulator</code> from the <code>kalkulator</code> package.'), { 'Kalkulator.java': KALK, 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', [['dodaj_2i3_zwraca5', 'assertEquals(5, new Kalkulator().dodaj(2, 3));']], { pkg: 'testy', imports: ['___.Kalkulator'] }) }, ['kalkulator'], T('<code>import kalkulator.Kalkulator;</code> – nazwa pakietu z linii <code>package</code> w pliku aplikacji.', '<code>import kalkulator.Kalkulator;</code> – the package name from the <code>package</code> line in the app file.')),
        FILL(1, T('Testy są w innym pakiecie. Uzupełnij modyfikator dostępu klasy, żeby testy mogły jej użyć.', 'The tests are in another package. Complete the class access modifier so that the tests can use it.'), { 'Cennik.java': CENNIK.replace('public class Cennik', '___ class Cennik'), 'CennikTest.java': JT('sklep', 'CennikTest', [['cenaBrutto_100_zwraca123', 'assertEquals(123.0, Cennik.cenaBrutto(100.0), 0.001);']], { pkg: 'testy', imports: ['sklep.Cennik'] }) }, ['public'], T('<code>public class Cennik</code> – widoczna także w innych pakietach.', '<code>public class Cennik</code> – visible in other packages too.')),
        BUG(2, { 'Kalkulator.java': KALK, 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', [['dodaj_2i3_zwraca5', 'assertEquals(5, new Kalkulator().dodaj(2, 3));']], { pkg: 'testy', imports: ['kalkulator.Kalkulatorr'] }) }, 'import kalkulator.Kalkulatorr;', 'import kalkulator.Kalkulator;', T('Literówka w imporcie: klasa nazywa się <code>Kalkulator</code>. Kompilator zgłasza <code>cannot find symbol</code> w linii importu.', 'A typo in the import: the class is called <code>Kalkulator</code>. The compiler reports <code>cannot find symbol</code> on the import line.')),
        BUG(2, { 'Cennik.java': CENNIK.replace('public class Cennik', 'class Cennik'), 'CennikTest.java': JT('sklep', 'CennikTest', [['cenaBrutto_100_zwraca123', 'assertEquals(123.0, Cennik.cenaBrutto(100.0), 0.001);']], { pkg: 'testy', imports: ['sklep.Cennik'] }) }, 'class Cennik', 'public class Cennik {', T('Błąd pojawia się w teście, ale przyczyna jest w <code>Cennik.java</code>: klasa bez <code>public</code> jest widoczna tylko w swoim pakiecie.', 'The error shows up in the test, but the cause is in <code>Cennik.java</code>: a class without <code>public</code> is visible only in its own package.'), { file: 'Cennik.java', cause: true }),
        BUG(2, { 'Cennik.java': CENNIK.replace('public static double', 'static double'), 'CennikTest.java': JT('sklep', 'CennikTest', [['cenaBrutto_100_zwraca123', 'assertEquals(123.0, Cennik.cenaBrutto(100.0), 0.001);']], { pkg: 'testy', imports: ['sklep.Cennik'] }) }, 'static double cenaBrutto', 'public static double cenaBrutto(double netto) {', T('Metoda bez modyfikatora ma dostęp pakietowy – test z pakietu <code>testy</code> nie może jej wywołać.', 'A method without a modifier has package access – a test from the <code>testy</code> package cannot call it.'), { file: 'Cennik.java', cause: true }),
        RES(2, { 'Kalkulator.java': KALK, 'Main.java': KALK_MAIN, 'KalkulatorTest.java': T_KALK }, [[2, 0], [0, 2], [1, 1], [0, 0]], T('Oba testy przechodzą. <code>main</code> ze <code>Scanner</code> nie jest wykonywany podczas testów.', 'Both tests pass. <code>main</code> with <code>Scanner</code> is not executed during tests.')),
        NUM(2, { 'Kalkulator.java': KALK, 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', [['dodaj_2i3_zwraca5', 'assertEquals(5, new Kalkulator().dodaj(2, 3));'], '@Test\nprivate void odejmij_5i3_zwraca2() {\n    assertEquals(2, new Kalkulator().odejmij(5, 3));\n}', ['pomnoz_2i3_zwraca6', 'assertEquals(6, new Kalkulator().pomnoz(2, 3));']]) }, [2, 3, 1, 0], T('JUnit 5 nie uruchamia metod <code>private</code>, nawet z <code>@Test</code>. Zostają 2 testy.', 'JUnit 5 does not run <code>private</code> methods, even with <code>@Test</code>. 2 tests remain.')),
        IMPL(3, T('Testy (w pakiecie <code>testy</code>) się nie kompilują: klasa i metody nie są widoczne. Popraw plik <code>Cennik.java</code> (bez zmiany obliczeń).', 'The tests (in the <code>testy</code> package) do not compile: the class and methods are not visible. Fix <code>Cennik.java</code> (without changing the calculations).'),
          { 'CennikTest.java': JT('sklep', 'CennikTest', [['cenaBrutto_100_zwraca123', 'assertEquals(123.0, Cennik.cenaBrutto(100.0), 0.001);'], ['zRabatem_200_zwraca180', 'assertEquals(180.0, Cennik.zRabatem(200.0), 0.001);']], { pkg: 'testy', imports: ['sklep.Cennik'] }) }, 'Cennik.java',
          PK('sklep', 'class Cennik {\n\n    static double cenaBrutto(double netto) {\n        return netto * 1.23;\n    }\n\n    static double zRabatem(double cena) {\n        return cena * 0.9;\n    }\n}'),
          PK('sklep', 'public class Cennik {\n\n    public static double cenaBrutto(double netto) {\n        return netto * 1.23;\n    }\n\n    public static double zRabatem(double cena) {\n        return cena * 0.9;\n    }\n}'),
          T('Dopisz <code>public</code> przed <code>class</code> i przed obiema metodami.', 'Add <code>public</code> before <code>class</code> and before both methods.')),
        TESTS(3, T('Klasa <code>Cennik</code> jest w pakiecie <code>sklep</code>, a testy w <code>testy</code>. Dopisz brakujący import i test metody <code>cenaBrutto</code> (VAT 23%).', '<code>Cennik</code> is in the <code>sklep</code> package and the tests in <code>testy</code>. Add the missing import and a test of <code>cenaBrutto</code> (23% VAT).'),
          { 'Cennik.java': CENNIK }, 'CennikTest.java',
          JT('sklep', 'CennikTest', [['cenaBrutto_100_zwraca123', '']], { pkg: 'testy' }),
          JT('sklep', 'CennikTest', [['cenaBrutto_100_zwraca123', 'double wynik = Cennik.cenaBrutto(100.0);\nassertEquals(123.0, wynik, 0.001);']], { pkg: 'testy', imports: ['sklep.Cennik'] }),
          [[T('VAT 8% zamiast 23%', '8% VAT instead of 23%'), 'netto * 1.23', 'netto * 1.08'], [T('zwraca netto', 'returns net'), 'netto * 1.23', 'netto']],
          T('<code>import sklep.Cennik;</code> na górze, a w teście <code>assertEquals(123.0, Cennik.cenaBrutto(100.0), 0.001);</code> – trzeci argument to dopuszczalna różnica dla liczb <code>double</code>.', '<code>import sklep.Cennik;</code> at the top, and in the test <code>assertEquals(123.0, Cennik.cenaBrutto(100.0), 0.001);</code> – the third argument is the allowed difference for <code>double</code> values.')),
        QZ(3, T('Testy w pakiecie <code>testy</code> wywołują <code>kalkulator.odejmij(5, 3)</code>, a w klasie jest <code>int odejmij(int a, int b)</code> (bez modyfikatora). Co się stanie?', 'Tests in the <code>testy</code> package call <code>kalkulator.odejmij(5, 3)</code>, and the class has <code>int odejmij(int a, int b)</code> (no modifier). What happens?'), [T('błąd kompilacji: metoda nie jest public', 'compile error: the method is not public'), T('test przejdzie', 'the test passes'), T('test będzie czerwony', 'the test is red'), T('test zostanie pominięty', 'the test is skipped')], T('Brak modyfikatora = dostęp pakietowy. Z innego pakietu kompilator zgłosi <code>odejmij(int,int) is not public in Kalkulator</code>.', 'No modifier = package access. From another package the compiler reports <code>odejmij(int,int) is not public in Kalkulator</code>.')),
      ],
    },
    {
      id: 'java-run', title: T('Okno Run i czytanie wyników', 'The Run window and reading results'),
      theory: T(`<p>Testy uruchamiasz zielonym trójkątem ▶ obok klasy lub metody testowej, albo prawym przyciskiem na <code>src/test/java</code> → <b>Run 'All Tests'</b> (<kbd>Ctrl+Shift+F10</kbd> na otwartej klasie). Wyniki pokazuje okno <b>Run</b>:</p>
${TABLE(['ikona', 'znaczenie'], [
  ['<span class="okc">✔</span> zielona', 'test zaliczony (passed)'],
  ['<span class="badc">✘</span> czerwona / żółta', 'test niezaliczony – asercja się nie zgadza albo poleciał wyjątek'],
  ['⊘', 'test pominięty, np. z adnotacją <code>@Disabled</code>'],
])}
<p>Po kliknięciu czerwonego testu widać komunikat, np.:</p>
${PRE('org.opentest4j.AssertionFailedError: expected: <6> but was: <5>')}
<p><b>expected</b> = to, co wpisałeś jako pierwszy argument (oczekiwane), <b>but was</b> = to, co zwróciła metoda. Gdy w metodzie poleci wyjątek, zamiast <code>AssertionFailedError</code> widać jego nazwę, np. <code>java.lang.ArithmeticException: / by zero</code>.</p>
<p>Jeśli kod <b>nie kompiluje się</b>, IntelliJ pokazuje błędy w oknie <b>Build</b> (np. <code>java: ';' expected</code>) i <b>żaden test się nie uruchomi</b>.</p>
${EXAM('do dokumentacji robisz zrzut ekranu okna Run z wynikami testów. Upewnij się, że widać nazwy testów i napis „Tests passed”.')}`,
      `<p>You run tests with the green ▶ triangle next to the test class or method, or right-click <code>src/test/java</code> → <b>Run 'All Tests'</b> (<kbd>Ctrl+Shift+F10</kbd> on an open class). The <b>Run</b> window shows the results:</p>
${TABLE(['icon', 'meaning'], [
  ['<span class="okc">✔</span> green', 'test passed'],
  ['<span class="badc">✘</span> red / yellow', 'test failed – the assertion does not match or an exception was thrown'],
  ['⊘', 'test skipped, e.g. with the <code>@Disabled</code> annotation'],
])}
<p>Clicking a red test shows a message, e.g.:</p>
${PRE('org.opentest4j.AssertionFailedError: expected: <6> but was: <5>')}
<p><b>expected</b> = what you wrote as the first argument, <b>but was</b> = what the method returned. When the method throws, instead of <code>AssertionFailedError</code> you see the exception name, e.g. <code>java.lang.ArithmeticException: / by zero</code>.</p>
<p>If the code <b>does not compile</b>, IntelliJ shows the errors in the <b>Build</b> window (e.g. <code>java: ';' expected</code>) and <b>no test runs</b>.</p>
${EXAM('for the documentation you take a screenshot of the Run window with the test results. Make sure the test names and “Tests passed” are visible.')}`),
      ex: [
        EX(KF([['dodaj_2i2_zwraca4', 'assertEquals(4, new Kalkulator().dodaj(2, 2));'], ['odejmij_2i5_zwraca3', 'assertEquals(3, new Kalkulator().odejmij(2, 5));'], ['pomnoz_pominiety', 'assertEquals(1, new Kalkulator().pomnoz(1, 1));', '@Test\n@Disabled']]), T('Jeden zielony, jeden czerwony (2 − 5 = −3, nie 3) i jeden pominięty.', 'One green, one red (2 − 5 = −3, not 3) and one skipped.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Komunikat: <code>expected: &lt;10&gt; but was: &lt;8&gt;</code>. Co zwróciła testowana metoda?', 'Message: <code>expected: &lt;10&gt; but was: &lt;8&gt;</code>. What did the tested method return?'), ['8', '10', '2', '18'], T('<b>but was</b> = wartość rzeczywista, czyli wynik metody.', '<b>but was</b> = the actual value, i.e. the method result.')),
        QZ(1, T('Co podajesz jako <b>pierwszy</b> argument <code>assertEquals</code>?', 'What do you pass as the <b>first</b> argument of <code>assertEquals</code>?'), [T('wartość oczekiwaną', 'the expected value'), T('wynik metody', 'the method result'), T('komunikat błędu', 'the error message'), T('nazwę testu', 'the test name')], T('<code>assertEquals(expected, actual)</code> – zamiana kolejności nie zmienia wyniku, ale psuje komunikat.', '<code>assertEquals(expected, actual)</code> – swapping does not change the result, but spoils the message.')),
        QZ(1, T('Którą adnotacją pominiesz test w JUnit 5?', 'Which annotation skips a test in JUnit 5?'), ['@Disabled', '@Ignore', '@Skip', '@Off'], T('JUnit 5: <code>@Disabled</code>. <code>@Ignore</code> był w JUnit 4 (i jako <code>[Ignore]</code> jest w MSTest).', 'JUnit 5: <code>@Disabled</code>. <code>@Ignore</code> was in JUnit 4 (and as <code>[Ignore]</code> is in MSTest).')),
        QZ(1, T('Co oznacza zielona ikona ✔ przy teście w oknie Run?', 'What does the green ✔ icon next to a test in the Run window mean?'), [T('test zaliczony', 'test passed'), T('test pominięty', 'test skipped'), T('test jeszcze nie uruchomiony', 'test not run yet'), T('błąd kompilacji', 'compile error')], T('Zielony = passed, czerwony = failed, ⊘ = skipped.', 'Green = passed, red = failed, ⊘ = skipped.')),
        FILL(1, T('Uzupełnij nazwę metody asercji porównującej dwie wartości.', 'Complete the name of the assertion comparing two values.'), KF([['pomnoz_3i4_zwraca12', 'int wynik = new Kalkulator().pomnoz(3, 4);\n___(12, wynik);']]), ['assertEquals'], T('<code>assertEquals(12, wynik);</code>', '<code>assertEquals(12, wynik);</code>')),
        RES(2, KF([['dodaj_1i1_zwraca2', 'assertEquals(2, new Kalkulator().dodaj(1, 1));'], ['odejmij_1i1_zwraca0', 'assertEquals(0, new Kalkulator().odejmij(1, 1));'], ['pomnoz_2i2_zwraca4', 'assertEquals(4, new Kalkulator().pomnoz(2, 2));'], ['pomnoz_3i3_zwraca6', 'assertEquals(6, new Kalkulator().pomnoz(3, 3));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('3 · 3 = 9, nie 6. Pozostałe trzy są zielone.', '3 · 3 = 9, not 6. The other three are green.')),
        WHICH(2, KF([['dodaj_ujemne', 'assertEquals(-5, new Kalkulator().dodaj(-2, -3));'], ['odejmij_ujemne', 'assertEquals(1, new Kalkulator().odejmij(-2, -3));'], ['pomnoz_ujemne', 'assertEquals(-6, new Kalkulator().pomnoz(-2, -3));']]), ['pomnoz_ujemne()', 'odejmij_ujemne()', '—', 'dodaj_ujemne(), pomnoz_ujemne()'], T('(−2) · (−3) = 6, a test oczekuje −6. −2 − (−3) = 1 – zielony.', '(−2) · (−3) = 6, but the test expects −6. −2 − (−3) = 1 – green.')),
        RES(2, KF([['dodaj_2i2_zwraca4', 'assertEquals(4, new Kalkulator().dodaj(2, 2));'], ['pomnoz_doPoprawy', 'assertEquals(5, new Kalkulator().pomnoz(2, 2));', '@Test\n@Disabled("do poprawy")']]), [[1, 0], [1, 1], [2, 0], [0, 1]], T('Test z <code>@Disabled</code> jest pomijany (⊘) – nie liczy się ani jako zielony, ani jako czerwony.', 'A test with <code>@Disabled</code> is skipped (⊘) – it counts neither as green nor red.')),
        BUG(2, { 'Kalkulator.java': KALK.replace('return a - b;', 'return b - a;'), 'KalkulatorTest.java': T_KALK }, 'return b - a;', 'return a - b;', T('Test oczekuje 10 − 4 = 6, a metoda liczy 4 − 10 = −6. Błąd jest w aplikacji, nie w teście.', 'The test expects 10 − 4 = 6, but the method computes 4 − 10 = −6. The bug is in the app, not in the test.'), { file: 'Kalkulator.java', noerr: true }),
        FILL(2, T('Wpisz oczekiwaną wartość, żeby test był zielony.', 'Enter the expected value so the test is green.'), KF([['pomnoz_6i7', 'assertEquals(___, new Kalkulator().pomnoz(6, 7));']]), ['42'], T('6 · 7 = 42.', '6 · 7 = 42.')),
        QZ(3, T('Okno Build pokazuje <code>java: \';\' expected</code> w pliku testów, a okno Run – żadnych wyników. Dlaczego żaden test się nie uruchomił?', 'The Build window shows <code>java: \';\' expected</code> in the test file and the Run window shows no results. Why did no test run?'), [T('kod się nie skompilował – najpierw trzeba usunąć błąd', 'the code did not compile – the error must be fixed first'), T('wszystkie testy są czerwone', 'all tests are red'), T('testy mają adnotację @Disabled', 'the tests have @Disabled'), T('brakuje metody main', 'the main method is missing')], T('Testy uruchamiają się dopiero po udanej kompilacji całego projektu.', 'Tests run only after the whole project compiles successfully.')),
        WHICH(3, KF([['dodaj_duze', 'assertEquals(2000000, new Kalkulator().dodaj(1000000, 1000000));'], ['odejmij_odwrotnaKolejnosc', 'assertEquals(new Kalkulator().odejmij(9, 4), 5);'], ['pomnoz_ulamek', 'assertEquals(2.5, new Kalkulator().pomnoz(5, 2) / 4);']]), ['pomnoz_ulamek()', '—', 'odejmij_odwrotnaKolejnosc()', 'dodaj_duze(), pomnoz_ulamek()'], T('<code>10 / 4</code> na liczbach <code>int</code> daje 2 (dzielenie całkowite), nie 2.5. Zamienione argumenty w drugim teście nie psują wyniku (tylko komunikat).', '<code>10 / 4</code> on <code>int</code> values gives 2 (integer division), not 2.5. Swapped arguments in the second test do not break the result (only the message).')),
        TESTS(3, T('Metoda <code>podziel</code> wykonuje dzielenie całkowite. Napisz test, który wykryje każdą błędną wersję.', '<code>podziel</code> performs integer division. Write a test that catches every buggy version.'),
          { 'Kalkulator.java': DZIEL }, 'KalkulatorTest.java',
          JT('kalkulator', 'KalkulatorTest', [['podziel_test', '']]),
          JT('kalkulator', 'KalkulatorTest', [['podziel_10i2_zwraca5', 'int wynik = new Kalkulator().podziel(10, 2);\nassertEquals(5, wynik);']]),
          [[T('dzieli odwrotnie (b / a)', 'divides reversed (b / a)'), 'return a / b;', 'return b / a;'], [T('zwraca resztę (a % b)', 'returns the remainder (a % b)'), 'return a / b;', 'return a % b;'], [T('mnoży', 'multiplies'), 'return a / b;', 'return a * b;']],
          T('Np. <code>assertEquals(5, new Kalkulator().podziel(10, 2));</code> – 10 % 2 = 0, 2 / 10 = 0, 10 · 2 = 20.', 'E.g. <code>assertEquals(5, new Kalkulator().podziel(10, 2));</code> – 10 % 2 = 0, 2 / 10 = 0, 10 · 2 = 20.')),
        QZ(3, T('W metodzie testowanej poleciał wyjątek dzielenia przez zero. Jaki komunikat pokaże okno Run przy czerwonym teście?', 'The tested method threw a division-by-zero exception. Which message will the Run window show for the red test?'), ['java.lang.ArithmeticException: / by zero', 'expected: <0> but was: <null>', 'Test ignored.', "java: ';' expected"], T('Nieobsłużony wyjątek kończy test błędem z nazwą wyjątku – tu <code>ArithmeticException</code> z komunikatem <code>/ by zero</code>.', 'An unhandled exception ends the test with an error showing the exception name – here <code>ArithmeticException</code> with the message <code>/ by zero</code>.')),
      ],
    },
  ],
});

// zadania praktyczne (dopisane na końcu lekcji – kolejność opublikowanych zadań bez zmian)
const KJT = (tests, o) => JT('kalkulator', 'KalkulatorTest', tests, o);
MORE('konfig', 0, [
  TESTS(1, T('Napisz test metody <code>dodaj</code>: 7 + 8 ma dać 15.', 'Write a test of <code>dodaj</code>: 7 + 8 must give 15.'), { 'Kalkulator.java': KALK }, 'KalkulatorTest.java', KJT([['dodaj_7i8_zwraca15', '']]),
    KJT([['dodaj_7i8_zwraca15', 'Kalkulator k = new Kalkulator();\nassertEquals(15, k.dodaj(7, 8));']]),
    [[T('odejmowanie zamiast dodawania', 'subtraction instead of addition'), 'return a + b;', 'return a - b;'], [T('mnożenie zamiast dodawania', 'multiplication instead of addition'), 'return a + b;', 'return a * b;'], [T('wynik o 1 za duży', 'the result 1 too big'), 'return a + b;', 'return a + b + 1;']],
    T('Utwórz obiekt <code>new Kalkulator()</code> i sprawdź <code>assertEquals(15, k.dodaj(7, 8));</code>', 'Create <code>new Kalkulator()</code> and check <code>assertEquals(15, k.dodaj(7, 8));</code>')),
  TESTS(2, T('Napisz dwa testy <code>pomnoz</code>: liczba ujemna (−3 × 4 = −12) i zero (0 × 9 = 0).', 'Write two tests of <code>pomnoz</code>: a negative number (−3 × 4 = −12) and zero (0 × 9 = 0).'), { 'Kalkulator.java': KALK }, 'KalkulatorTest.java', KJT([['pomnoz_ujemna', ''], ['pomnoz_zero', '']]),
    KJT([['pomnoz_ujemna', 'assertEquals(-12, new Kalkulator().pomnoz(-3, 4));'], ['pomnoz_zero', 'assertEquals(0, new Kalkulator().pomnoz(0, 9));']]),
    [[T('gubi znak minus', 'loses the minus sign'), 'return a * b;', 'return Math.abs(a * b);'], [T('zero zwraca drugi czynnik', 'zero returns the other factor'), 'return a * b;', 'return a == 0 ? b : a * b;']],
    T('Jeden test dla liczby ujemnej, drugi dla zera – każdy wykrywa inny błąd.', 'One test for a negative number, another for zero – each catches a different bug.'), { min: 2 }),
]);
MORE('konfig', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>public int szescian(int x)</code> – x do potęgi 3.', 'The tests are ready. Add <code>public int szescian(int x)</code> to the <code>Kalkulator</code> class – x to the power of 3.'), { 'KalkulatorTest.java': KJT([['szescian_2_zwraca8', 'assertEquals(8, new Kalkulator().szescian(2));'], ['szescian_minus3_zwracaMinus27', 'assertEquals(-27, new Kalkulator().szescian(-3));'], ['szescian_0_zwraca0', 'assertEquals(0, new Kalkulator().szescian(0));']]) }, 'Kalkulator.java', KALK.replace('\n}\n', '\n\n    // TODO: public int szescian(int x)\n}\n'), KALK.replace('\n}\n', '\n\n    public int szescian(int x) {\n        return x * x * x;\n    }\n}\n'), T('<code>return x * x * x;</code> – dla liczby ujemnej wynik też jest ujemny.', '<code>return x * x * x;</code> – for a negative number the result is negative too.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>public boolean czyPodzielna(int a, int b)</code>: czy a dzieli się przez b bez reszty. Dla b = 0 ma zwrócić false (bez wyjątku).', 'The tests are ready. Add <code>public boolean czyPodzielna(int a, int b)</code> to the <code>Kalkulator</code> class: whether a divides by b without a remainder. For b = 0 it must return false (without an exception).'), { 'KalkulatorTest.java': KJT([['czyPodzielna_10i5_true', 'assertTrue(new Kalkulator().czyPodzielna(10, 5));'], ['czyPodzielna_10i3_false', 'assertFalse(new Kalkulator().czyPodzielna(10, 3));'], ['czyPodzielna_0i4_true', 'assertTrue(new Kalkulator().czyPodzielna(0, 4));'], ['czyPodzielna_7i0_false', 'assertFalse(new Kalkulator().czyPodzielna(7, 0));']]) }, 'Kalkulator.java', KALK.replace('\n}\n', '\n\n    // TODO: public boolean czyPodzielna(int a, int b)\n}\n'), KALK.replace('\n}\n', '\n\n    public boolean czyPodzielna(int a, int b) {\n        if (b == 0) {\n            return false;\n        }\n        return a % b == 0;\n    }\n}\n'), T('Najpierw sprawdź <code>b == 0</code> (reszta z dzielenia przez zero to <code>ArithmeticException</code>), potem <code>return a % b == 0;</code>', 'First check <code>b == 0</code> (the remainder of division by zero is an <code>ArithmeticException</code>), then <code>return a % b == 0;</code>')),
]);
MORE('konfig', 2, [
  TESTS(2, T('Napisz test <code>Cennik.cenaBrutto</code>: 200 zł netto to 246 zł brutto (porównanie z deltą 0.001).', 'Write a test of <code>Cennik.cenaBrutto</code>: 200 zł net is 246 zł gross (compare with a delta of 0.001).'), { 'Cennik.java': CENNIK }, 'CennikTest.java', JT('sklep', 'CennikTest', [['cenaBrutto_200_zwraca246', '']]),
    JT('sklep', 'CennikTest', [['cenaBrutto_200_zwraca246', 'assertEquals(246.0, Cennik.cenaBrutto(200), 0.001);']]),
    [[T('VAT 22%', 'VAT 22%'), 'netto * 1.23', 'netto * 1.22'], [T('dodaje 23 zł zamiast 23%', 'adds 23 zł instead of 23%'), 'netto * 1.23', 'netto + 23'], [T('zwraca sam podatek', 'returns only the tax'), 'netto * 1.23', 'netto * 0.23']],
    T('Wynik to double – trzeci argument <code>assertEquals</code> to delta: <code>assertEquals(246.0, Cennik.cenaBrutto(200), 0.001);</code>', 'The result is a double – the third argument of <code>assertEquals</code> is the delta: <code>assertEquals(246.0, Cennik.cenaBrutto(200), 0.001);</code>')),
  IMPL(3, T('Program wypisuje wynik w <code>main</code>, więc trudno go testować. Dopisz w klasie <code>Kalkulator</code> metodę <code>public String opis(int a, int b)</code>, która zwraca tekst w postaci <code>2 + 3 = 5</code> – <code>main</code> tylko go wypisze.', 'The program prints the result in <code>main</code>, so it is hard to test. Add <code>public String opis(int a, int b)</code> to the <code>Kalkulator</code> class, which returns text like <code>2 + 3 = 5</code> – <code>main</code> will only print it.'), { 'KalkulatorTest.java': KJT([['opis_2i3', 'assertEquals("2 + 3 = 5", new Kalkulator().opis(2, 3));'], ['opis_minus1i1', 'assertEquals("-1 + 1 = 0", new Kalkulator().opis(-1, 1));']]) }, 'Kalkulator.java', KALK.replace('\n}\n', '\n\n    // TODO: public String opis(int a, int b)\n}\n'), KALK.replace('\n}\n', '\n\n    public String opis(int a, int b) {\n        return a + " + " + b + " = " + dodaj(a, b);\n    }\n}\n'), T('Sklej tekst: <code>a + " + " + b + " = " + dodaj(a, b)</code>.', 'Join the text: <code>a + " + " + b + " = " + dodaj(a, b)</code>.')),
]);
