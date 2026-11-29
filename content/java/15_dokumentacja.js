// Dział 15: Dokumentacja testów – nazwy, @DisplayName, zielone i czerwone przebiegi, zadanie od A do Z
const TEMP = PK('pogoda', c`public class Termometr {

    public static double naFahrenheita(double celsjusz) {
        return celsjusz * 9 / 5 + 32;
    }

    // "mróz" poniżej 0, "chłodno" 0–14, "ciepło" 15–24, "upał" od 25
    public static String opis(double celsjusz) {
        if (celsjusz < 0) return "mróz";
        if (celsjusz < 15) return "chłodno";
        if (celsjusz < 25) return "ciepło";
        return "upał";
    }
}`);
const ZAD = PK('sklep', c`public class Zamowienie {

    private final List<Integer> ceny = new ArrayList<>();

    public void dodaj(int cena) {
        if (cena <= 0) {
            throw new IllegalArgumentException("Cena musi być dodatnia");
        }
        ceny.add(cena);
    }

    public int liczbaPozycji() {
        return ceny.size();
    }

    // od 200 zł darmowa dostawa, inaczej 15 zł
    public int doZaplaty() {
        int suma = 0;
        for (int c : ceny) {
            suma += c;
        }
        if (suma == 0) {
            return 0;
        }
        return suma >= 200 ? suma : suma + 15;
    }
}`);
const TM = (tests, o, src) => ({ 'Termometr.java': src || TEMP, 'TermometrTest.java': JT('pogoda', 'TermometrTest', tests, o) });
const ZM = (tests, o, src) => ({ 'Zamowienie.java': src || ZAD, 'ZamowienieTest.java': JT('sklep', 'ZamowienieTest', tests, o) });
const Z_INIT = { fields: 'private Zamowienie z;', init: 'z = new Zamowienie();' };

CH({
  id: 'dokumentacja',
  icon: { strazak: '📝', fotograf: '🖨️', nauczyciel: '📑' },
  name: { neutral: T('Dokumentacja testów', 'Test documentation'), strazak: T('Raport z akcji', 'The call-out report'), fotograf: T('Portfolio sesji', 'The session portfolio'), nauczyciel: T('Protokół sprawdzianu', 'The test report') },
  topic: T('konwencja metoda_scenariusz_oczekiwanyWynik, @DisplayName, czytelne raporty, zielone i czerwone przebiegi, zrzuty ekranu okna Run do dokumentacji, zadanie od A do Z', 'the method_scenario_expectedResult convention, @DisplayName, readable reports, green and red runs, screenshots of the Run window for the documentation, a task from A to Z'),
  outcomes: T('Nazywa testy tak, że raport sam opisuje wymagania, i dokumentuje przebiegi testów zgodnie z wymaganiami arkusza.', 'Names tests so that the report describes the requirements by itself, and documents test runs as the exam sheet requires.'),
  lessons: [
    {
      id: 'java-nazwy', title: T('Nazwa testu i @DisplayName', 'Test names and @DisplayName'),
      theory: T(`<p>Nazwa testu to pierwsza linijka dokumentacji. Popularna konwencja: <b>metoda_scenariusz_oczekiwanyWynik</b>. W JUnit 5 możesz też dodać czytelny opis adnotacją <code>@DisplayName</code> – okno Run pokaże go zamiast nazwy metody:</p>
${PRE(JT('pogoda', 'TermometrTest', [['naFahrenheita_zero_zwraca32', 'assertEquals(32.0, Termometr.naFahrenheita(0), 0.001);'], ['opis_minusJeden_mroz', 'assertEquals("mróz", Termometr.opis(-1));', '@Test\n@DisplayName("Temperatura -1°C to mróz")']]))}
${TABLE(['nazwa', 'ocena'], [
  ['<code>naFahrenheita_zero_zwraca32</code>', '✔ wiadomo: co, w jakiej sytuacji, czego oczekujemy'],
  ['<code>@DisplayName("Temperatura -1°C to mróz")</code>', '✔ zdanie dla człowieka – można użyć spacji i polskich znaków'],
  ['<code>test1</code>, <code>testOpis</code>', '✘ nic nie mówi – przy czerwonym wyniku trzeba czytać kod'],
])}
${TIP('<code>@DisplayName</code> można dać też nad klasą testów: <code>@DisplayName("Termometr – przeliczenia")</code>.')}`,
      `<p>The test name is the first line of documentation. A popular convention: <b>method_scenario_expectedResult</b>. In JUnit 5 you can also add a readable description with <code>@DisplayName</code> – the Run window shows it instead of the method name:</p>
${PRE(JT('pogoda', 'TermometrTest', [['naFahrenheita_zero_zwraca32', 'assertEquals(32.0, Termometr.naFahrenheita(0), 0.001);'], ['opis_minusJeden_mroz', 'assertEquals("mróz", Termometr.opis(-1));', '@Test\n@DisplayName("Temperatura -1°C to mróz")']]))}
${TABLE(['name', 'verdict'], [
  ['<code>naFahrenheita_zero_zwraca32</code>', '✔ clear: what, in which situation, what we expect'],
  ['<code>@DisplayName("Temperatura -1°C to mróz")</code>', '✔ a sentence for humans – spaces and Polish letters are fine'],
  ['<code>test1</code>, <code>testOpis</code>', '✘ says nothing – on a red result you must read the code'],
])}
${TIP('<code>@DisplayName</code> can also go above the test class: <code>@DisplayName("Termometr – przeliczenia")</code>.')}`),
      ex: [
        EX(TM([['naFahrenheita_zero_zwraca32', 'assertEquals(32.0, Termometr.naFahrenheita(0), 0.001);'], ['naFahrenheita_sto_zwraca212', 'assertEquals(212.0, Termometr.naFahrenheita(100), 0.001);'], ['opis_minusJeden', 'assertEquals("mróz", Termometr.opis(-1));', '@Test\n@DisplayName("Temperatura -1°C to mróz")'], ['opis_25', 'assertEquals("upał", Termometr.opis(25));', '@Test\n@DisplayName("Od 25°C jest upał")']]), T('Nazwy metod według konwencji i dwa opisy z @DisplayName.', 'Method names following the convention and two descriptions with @DisplayName.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która nazwa testu jest zgodna z konwencją metoda_scenariusz_wynik?', 'Which test name follows the method_scenario_result convention?'), ['opis_minusPiec_zwracaMroz', 'testOpisu', 'sprawdzenie', 'test_5'], T('Metoda (opis), scenariusz (−5), oczekiwany wynik (mróz).', 'Method (opis), scenario (−5), expected result (mróz).')),
        QZ(1, T('Co robi <code>@DisplayName("…")</code>?', 'What does <code>@DisplayName("…")</code> do?'), [T('ustawia nazwę testu widoczną w oknie Run', 'sets the test name shown in the Run window'), T('wypisuje tekst na konsoli', 'prints text to the console'), T('pomija test', 'skips the test'), T('dodaje komunikat do asercji', 'adds a message to the assertion')], T('Opis zastępuje nazwę metody w raporcie.', 'The description replaces the method name in the report.')),
        QZ(1, T('Czy w <code>@DisplayName</code> można używać spacji i polskich liter?', 'Can <code>@DisplayName</code> contain spaces and Polish letters?'), [T('tak', 'yes'), T('nie', 'no'), T('tylko spacji', 'only spaces'), T('tylko w JUnit 4', 'only in JUnit 4')], T('To zwykły <code>String</code> – dowolny tekst.', 'It is an ordinary <code>String</code> – any text.')),
        FILL(1, T('Uzupełnij adnotację z opisem testu.', 'Complete the annotation with the test description.'), TM([['opis_10', 'assertEquals("chłodno", Termometr.opis(10));', '@Test\n@___("10°C to chłodno")']], { imports: ['org.junit.jupiter.api.DisplayName'] }), ['DisplayName'], T('<code>@DisplayName("10°C to chłodno")</code>.', '<code>@DisplayName("10°C to chłodno")</code>.')),
        FILL(1, T('Uzupełnij oczekiwany wynik w nazwie i asercji: 15°C.', 'Complete the expected result in the name and assertion: 15°C.'), TM([['opis_15_zwracaCieplo', 'assertEquals(___, Termometr.opis(15));']]), [['"ciepło"']], T('15 należy do przedziału 15–24 – „ciepło”.', '15 belongs to the 15–24 range – “ciepło”.')),
        RES(2, TM([['opis_0', 'assertEquals("chłodno", Termometr.opis(0));', '@Test\n@DisplayName("0°C to chłodno")'], ['opis_14_9', 'assertEquals("chłodno", Termometr.opis(14.9));', '@Test\n@DisplayName("14,9°C to chłodno")'], ['opis_24_9', 'assertEquals("upał", Termometr.opis(24.9));', '@Test\n@DisplayName("24,9°C to upał")']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('24,9 &lt; 25 – to jeszcze „ciepło”. Opis testu zawiera błąd w wymaganiu.', '24.9 &lt; 25 – still “ciepło”. The test description contains a wrong requirement.')),
        WHICH(2, TM([['naF_minus40', 'assertEquals(-40.0, Termometr.naFahrenheita(-40), 0.001);'], ['naF_37', 'assertEquals(98.6, Termometr.naFahrenheita(37), 0.001);'], ['naF_10', 'assertEquals(52.0, Termometr.naFahrenheita(10), 0.001);']]), ['naF_10()', 'naF_37()', '—', 'naF_minus40(), naF_10()'], T('10 · 9 / 5 + 32 = 50, nie 52. (−40°C = −40°F to ciekawostka – skale się przecinają.)', '10 · 9 / 5 + 32 = 50, not 52. (−40°C = −40°F is a curiosity – the scales cross.)')),
        BUG(2, TM([['naF_37', 'assertEquals(98.6, Termometr.naFahrenheita(37), 0.001);']], {}, TEMP.replace('return celsjusz * 9 / 5 + 32;', 'return celsjusz * (9 / 5) + 32;')), 'return celsjusz * (9 / 5) + 32;', 'return celsjusz * 9 / 5 + 32;', T('<code>9 / 5</code> w nawiasie to dzielenie całkowite = 1. Wynik: 37 + 32 = 69 zamiast 98,6.', '<code>9 / 5</code> in parentheses is integer division = 1. Result: 37 + 32 = 69 instead of 98.6.'), { file: 'Termometr.java', noerr: true }),
        QZ(2, T('W raporcie widać czerwony test <code>test3</code>. Co trzeba zrobić, żeby zrozumieć, co nie działa?', 'The report shows a red test <code>test3</code>. What must you do to understand what fails?'), [T('otworzyć i przeczytać kod testu', 'open and read the test code'), T('nic – nazwa wystarczy', 'nothing – the name is enough'), T('uruchomić aplikację', 'run the app'), T('usunąć test', 'delete the test')], T('Dlatego nazwy w stylu <code>opis_minusJeden_mroz</code> są lepsze – mówią wszystko w raporcie.', 'That is why names like <code>opis_minusJeden_mroz</code> are better – they say everything in the report.')),
        TESTS(2, T('Napisz dwa testy <code>opis</code> z nazwami według konwencji: −0,5°C → „mróz” i 0°C → „chłodno”.', 'Write two tests of <code>opis</code> with convention names: −0.5°C → “mróz” and 0°C → “chłodno”.'),
          { 'Termometr.java': TEMP }, 'TermometrTest.java', JT('pogoda', 'TermometrTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('pogoda', 'TermometrTest', [['opis_minusPolStopnia_mroz', 'assertEquals("mróz", Termometr.opis(-0.5));'], ['opis_zero_chlodno', 'assertEquals("chłodno", Termometr.opis(0));']]),
          [[T('mróz od 0', 'frost from 0'), 'if (celsjusz < 0) return "mróz";', 'if (celsjusz <= 0) return "mróz";'], [T('mróz od -1', 'frost from -1'), 'if (celsjusz < 0) return "mróz";', 'if (celsjusz < -1) return "mróz";']],
          T('Np. <code>opis_minusPolStopnia_mroz</code> i <code>opis_zero_chlodno</code> – wartości po obu stronach granicy 0.', 'E.g. <code>opis_minusPolStopnia_mroz</code> and <code>opis_zero_chlodno</code> – values on both sides of the 0 boundary.'),
          { min: 2, need: [['void\\s+opis_\\w+_\\w+\\s*\\(', 'Nazwij testy według wzoru opis_scenariusz_wynik.', 'Name the tests using the opis_scenario_result pattern.']] }),
        IMPL(3, T('Napisz <code>opis(celsjusz)</code> zgodnie z nazwami i opisami testów.', 'Write <code>opis(celsjusz)</code> following the test names and descriptions.'),
          { 'TermometrTest.java': JT('pogoda', 'TermometrTest', [['opis_minus1_mroz', 'assertEquals("mróz", Termometr.opis(-1));'], ['opis_0_chlodno', 'assertEquals("chłodno", Termometr.opis(0));'], ['opis_14_chlodno', 'assertEquals("chłodno", Termometr.opis(14));'], ['opis_15_cieplo', 'assertEquals("ciepło", Termometr.opis(15));'], ['opis_24_cieplo', 'assertEquals("ciepło", Termometr.opis(24));'], ['opis_25_upal', 'assertEquals("upał", Termometr.opis(25));']]) }, 'Termometr.java',
          PK('pogoda', 'public class Termometr {\n\n    public static String opis(double celsjusz) {\n        return "";\n    }\n}'), PK('pogoda', 'public class Termometr {\n\n    public static String opis(double celsjusz) {\n        if (celsjusz < 0) return "mróz";\n        if (celsjusz < 15) return "chłodno";\n        if (celsjusz < 25) return "ciepło";\n        return "upał";\n    }\n}'),
          T('Nazwy testów są specyfikacją: progi 0, 15 i 25 z warunkami <code>&lt;</code>.', 'The test names are the specification: thresholds 0, 15 and 25 with <code>&lt;</code> conditions.')),
        TESTS(3, T('Napisz testy <code>naFahrenheita</code> z <code>@DisplayName</code>: 0°C = 32°F i 100°C = 212°F.', 'Write tests of <code>naFahrenheita</code> with <code>@DisplayName</code>: 0°C = 32°F and 100°C = 212°F.'),
          { 'Termometr.java': TEMP }, 'TermometrTest.java', JT('pogoda', 'TermometrTest', [], { imports: ['org.junit.jupiter.api.Test', 'org.junit.jupiter.api.DisplayName'] }),
          JT('pogoda', 'TermometrTest', [['zero', 'assertEquals(32.0, Termometr.naFahrenheita(0), 0.001);', '@Test\n@DisplayName("0°C to 32°F")'], ['sto', 'assertEquals(212.0, Termometr.naFahrenheita(100), 0.001);', '@Test\n@DisplayName("100°C to 212°F")']]),
          [[T('bez + 32', 'no + 32'), 'return celsjusz * 9 / 5 + 32;', 'return celsjusz * 9 / 5;'], [T('dzielenie całkowite 9/5', 'integer division 9/5'), 'return celsjusz * 9 / 5 + 32;', 'return celsjusz * (9 / 5) + 32;'], [T('odwrotny wzór', 'the reverse formula'), 'return celsjusz * 9 / 5 + 32;', 'return (celsjusz - 32) * 5 / 9;']],
          T('Dwa punkty wzorcowe skali: zamarzanie i wrzenie wody.', 'Two reference points of the scale: water freezing and boiling.'),
          { min: 2, need: [['@DisplayName\\(', 'Dodaj @DisplayName.', 'Add @DisplayName.']] }),
        QZ(3, T('Jak nazwiesz test „suma zamówienia za 250 zł – dostawa gratis”?', 'How would you name the test “order total of 250 zł – free delivery”?'), ['doZaplaty_250zl_bezDostawy', 'test250', 'zamowienieTest', 'sprawdzDostawe'], T('Metoda (doZaplaty), scenariusz (250 zł), wynik (bez dostawy).', 'Method (doZaplaty), scenario (250 zł), result (no delivery).')),
      ],
    },
    {
      id: 'java-zrzuty', title: T('Zielone i czerwone przebiegi – zrzuty ekranu', 'Green and red runs – screenshots'),
      theory: T(`<p>Arkusz INF.04 zwykle wymaga dokumentacji testów: <b>zrzutu ekranu</b> okna Run z wynikami. Dobra praktyka to pokazać dwa przebiegi:</p>
${TABLE(['przebieg', 'co pokazuje', 'po co'], [
  ['<span class="badc">czerwony</span>', 'test wykrywa błąd (np. celowo zepsuty warunek albo przed implementacją)', 'dowód, że test naprawdę coś sprawdza'],
  ['<span class="okc">zielony</span>', 'wszystkie testy przechodzą po poprawce', 'dowód, że kod spełnia wymagania'],
])}
<p>Na zrzucie powinny być widoczne: <b>nazwy testów</b> (albo opisy z <code>@DisplayName</code>), liczba wyników (<code>Tests passed: 5 of 5 tests</code>) i – przy czerwonym – komunikat <code>expected: … but was: …</code>.</p>
${TABLE(['adnotacja', 'w raporcie'], [
  ['<code>@Disabled("powód")</code>', 'test pominięty ⊘ z powodem – lepsze niż zakomentowanie'],
  ['<code>@DisplayName</code> na klasie', 'czytelny nagłówek grupy testów'],
])}
${EXAM('w dokumentacji opisz krótko: nazwa testu, dane wejściowe, oczekiwany wynik, wynik (zaliczony / niezaliczony). Zrzut z IntelliJ to dowód.')}`,
      `<p>The INF.04 sheet usually requires test documentation: a <b>screenshot</b> of the Run window with the results. A good practice is to show two runs:</p>
${TABLE(['run', 'what it shows', 'why'], [
  ['<span class="badc">red</span>', 'the test catches a bug (e.g. a deliberately broken condition or before implementing)', 'proof that the test really checks something'],
  ['<span class="okc">green</span>', 'all tests pass after the fix', 'proof that the code meets the requirements'],
])}
<p>The screenshot should show: <b>test names</b> (or <code>@DisplayName</code> descriptions), the result count (<code>Tests passed: 5 of 5 tests</code>) and – for a red one – the <code>expected: … but was: …</code> message.</p>
${TABLE(['annotation', 'in the report'], [
  ['<code>@Disabled("reason")</code>', 'a skipped test ⊘ with a reason – better than commenting it out'],
  ['<code>@DisplayName</code> on the class', 'a readable header of the test group'],
])}
${EXAM('in the documentation briefly describe: test name, input data, expected result, outcome (passed / failed). The IntelliJ screenshot is the proof.')}`),
      ex: [
        EX(ZM([['dodaj_jednaPozycja', 'z.dodaj(50);\nassertEquals(1, z.liczbaPozycji());', '@Test\n@DisplayName("Dodanie produktu zwiększa liczbę pozycji")'], ['doZaplaty_ponizej200_zDostawa', 'z.dodaj(150);\nassertEquals(165, z.doZaplaty());', '@Test\n@DisplayName("Poniżej 200 zł doliczana jest dostawa 15 zł")'], ['doZaplaty_200_bezDostawy', 'z.dodaj(200);\nassertEquals(215, z.doZaplaty());', '@Test\n@DisplayName("Od 200 zł dostawa gratis")']], Z_INIT), T('Czerwony przebieg: test „Od 200 zł dostawa gratis” ma złą oczekiwaną wartość – komunikat od razu to pokazuje.', 'A red run: the “From 200 zł free delivery” test has a wrong expected value – the message shows it at once.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Po co w dokumentacji pokazuje się także <b>czerwony</b> przebieg testów?', 'Why does the documentation also show a <b>red</b> test run?'), [T('żeby udowodnić, że testy wykrywają błędy', 'to prove the tests catch bugs'), T('bo zawsze któryś test jest czerwony', 'because some test is always red'), T('żeby obniżyć ocenę', 'to lower the grade'), T('nie pokazuje się', 'it is not shown')], T('Test, który nigdy nie był czerwony, mógł niczego nie sprawdzać.', 'A test that has never been red may check nothing.')),
        QZ(1, T('Co oznacza w oknie Run <code>Tests passed: 4 of 5 tests</code>?', 'What does <code>Tests passed: 4 of 5 tests</code> in the Run window mean?'), [T('4 zaliczone, 1 niezaliczony lub pominięty', '4 passed, 1 failed or skipped'), T('5 zaliczonych', '5 passed'), T('4 pominięte', '4 skipped'), T('błąd kompilacji', 'a compile error')], T('Z 5 testów 4 przeszły.', 'Of 5 tests, 4 passed.')),
        QZ(1, T('Jak tymczasowo wyłączyć test, zostawiając ślad w raporcie?', 'How do you temporarily disable a test while leaving a trace in the report?'), ['@Disabled("powód")', T('zakomentować go', 'comment it out'), T('usunąć @Test', 'remove @Test'), T('zmienić nazwę', 'rename it')], T('<code>@Disabled</code> pokazuje test jako pominięty ⊘ razem z powodem.', '<code>@Disabled</code> shows the test as skipped ⊘ together with the reason.')),
        FILL(1, T('Uzupełnij adnotację pomijającą test z powodem.', 'Complete the annotation that skips a test with a reason.'), ZM([['rabat', 'assertEquals(180, z.doZaplaty());', '@Test\n@___("rabaty w następnej wersji")']], Object.assign({ imports: ['org.junit.jupiter.api.Disabled'] }, Z_INIT)), ['Disabled'], T('<code>@Disabled("…")</code>.', '<code>@Disabled("…")</code>.')),
        FILL(1, T('Uzupełnij oczekiwaną kwotę: zamówienie za 120 zł (z dostawą).', 'Complete the expected amount: an order of 120 zł (with delivery).'), ZM([['dostawa', 'z.dodaj(120);\nassertEquals(___, z.doZaplaty());']], Z_INIT), ['135'], T('120 &lt; 200, więc + 15 zł = 135.', '120 &lt; 200, so + 15 zł = 135.')),
        RES(2, ZM([['a', 'z.dodaj(100);\nz.dodaj(100);\nassertEquals(200, z.doZaplaty());'], ['b', 'z.dodaj(199);\nassertEquals(214, z.doZaplaty());'], ['c', 'assertEquals(0, z.doZaplaty());'], ['d', 'z.dodaj(10);\nassertEquals(10, z.doZaplaty());', '@Test\n@Disabled("do ustalenia")']], Z_INIT), [[3, 0], [2, 1], [3, 1], [4, 0]], T('Trzy testy zielone, czwarty pominięty – pominięty nie liczy się do czerwonych.', 'Three tests green, the fourth skipped – a skipped one does not count as red.')),
        WHICH(2, ZM([['zero', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));'], ['ujemna', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(-5));'], ['pusta', 'assertEquals(15, z.doZaplaty());']], Z_INIT), ['pusta()', 'zero()', '—', 'ujemna(), pusta()'], T('Puste zamówienie kosztuje 0 – bez dostawy. Test oczekuje 15.', 'An empty order costs 0 – no delivery. The test expects 15.')),
        BUG(2, ZM([['dokladnie200_bezDostawy', 'z.dodaj(200);\nassertEquals(200, z.doZaplaty());']], Z_INIT, ZAD.replace('return suma >= 200 ? suma : suma + 15;', 'return suma > 200 ? suma : suma + 15;')), 'return suma > 200 ? suma : suma + 15;', 'return suma >= 200 ? suma : suma + 15;', T('„Od 200 zł” obejmuje 200 – potrzebne <code>&gt;=</code>.', '“From 200 zł” includes 200 – you need <code>&gt;=</code>.'), { file: 'Zamowienie.java', noerr: true }),
        RES(2, ZM([['wyjatek_komunikat', 'var e = assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));\nassertEquals("Cena musi być dodatnia", e.getMessage());'], ['stanPoWyjatku', 'try {\n    z.dodaj(-1);\n} catch (IllegalArgumentException e) {\n    System.out.println("odrzucono");\n}\nassertEquals(0, z.liczbaPozycji());']], Z_INIT), [[2, 0], [1, 1], [0, 2], [1, 0]], T('Komunikat się zgadza, a odrzucona cena nie trafia do listy.', 'The message matches, and the rejected price does not get into the list.')),
        TESTS(2, T('Napisz test z <code>@DisplayName</code>: zamówienie za 199 zł kosztuje 214 zł (z dostawą).', 'Write a test with <code>@DisplayName</code>: an order of 199 zł costs 214 zł (with delivery).'),
          { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test', 'org.junit.jupiter.api.DisplayName'] }, Z_INIT)),
          JT('sklep', 'ZamowienieTest', [['doZaplaty_199_zDostawa', 'z.dodaj(199);\nassertEquals(214, z.doZaplaty());', '@Test\n@DisplayName("199 zł to jeszcze płatna dostawa")']], Z_INIT),
          [[T('próg 199', 'threshold 199'), 'return suma >= 200 ? suma : suma + 15;', 'return suma >= 199 ? suma : suma + 15;'], [T('dostawa 10 zł', '10 zł delivery'), 'suma + 15;', 'suma + 10;']],
          T('199 to wartość tuż przed progiem – pilnuje granicy darmowej dostawy.', '199 is the value just before the threshold – it guards the free delivery boundary.'),
          { need: [['@DisplayName\\(', 'Dodaj @DisplayName.', 'Add @DisplayName.']] }),
        IMPL(3, T('Napisz <code>doZaplaty()</code>: suma cen, + 15 zł dostawy poniżej 200 zł, puste zamówienie = 0.', 'Write <code>doZaplaty()</code>: the sum of prices, + 15 zł delivery below 200 zł, an empty order = 0.'),
          { 'ZamowienieTest.java': JT('sklep', 'ZamowienieTest', [['pusta', 'assertEquals(0, z.doZaplaty());', '@Test\n@DisplayName("Puste zamówienie kosztuje 0")'], ['ponizej', 'z.dodaj(50);\nz.dodaj(49);\nassertEquals(114, z.doZaplaty());', '@Test\n@DisplayName("99 zł + dostawa")'], ['prog', 'z.dodaj(200);\nassertEquals(200, z.doZaplaty());', '@Test\n@DisplayName("200 zł – dostawa gratis")'], ['powyzej', 'z.dodaj(150);\nz.dodaj(150);\nassertEquals(300, z.doZaplaty());', '@Test\n@DisplayName("300 zł – dostawa gratis")']], Z_INIT) }, 'Zamowienie.java',
          ZAD.replace(ZAD.slice(ZAD.indexOf('        int suma = 0;'), ZAD.lastIndexOf('    }\n}')), '        return 0;\n'), ZAD,
          T('Zsumuj ceny; dla sumy 0 zwróć 0; potem <code>suma &gt;= 200 ? suma : suma + 15</code>.', 'Sum the prices; for a sum of 0 return 0; then <code>suma &gt;= 200 ? suma : suma + 15</code>.')),
        TESTS(3, T('Napisz testy granicy darmowej dostawy: 199 zł → 214 zł i 200 zł → 200 zł (nazwy według konwencji).', 'Write free-delivery boundary tests: 199 zł → 214 zł and 200 zł → 200 zł (convention names).'),
          { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, Z_INIT)),
          JT('sklep', 'ZamowienieTest', [['doZaplaty_199_zDostawa', 'z.dodaj(199);\nassertEquals(214, z.doZaplaty());'], ['doZaplaty_200_bezDostawy', 'z.dodaj(200);\nassertEquals(200, z.doZaplaty());']], Z_INIT),
          [[T('próg > 200', 'threshold > 200'), 'suma >= 200 ?', 'suma > 200 ?'], [T('próg >= 199', 'threshold >= 199'), 'suma >= 200 ?', 'suma >= 199 ?'], [T('dostawa zawsze', 'delivery always'), 'return suma >= 200 ? suma : suma + 15;', 'return suma + 15;']],
          T('199 i 200 – para wartości brzegowych progu dostawy.', '199 and 200 – the boundary pair of the delivery threshold.'), { min: 2, need: [['void\\s+doZaplaty_\\w+_\\w+\\s*\\(', 'Nazwij testy według wzoru doZaplaty_scenariusz_wynik.', 'Name the tests using the doZaplaty_scenario_result pattern.']] }),
        QZ(3, T('Masz test, który jeszcze nie może przejść (funkcja nie jest gotowa). Co jest najlepsze na czas oddania dokumentacji?', 'You have a test that cannot pass yet (the feature is not ready). What is best for the documentation deadline?'), [T('@Disabled z powodem – w raporcie widać pominięty test i dlaczego', '@Disabled with a reason – the report shows the skipped test and why'), T('usunąć test', 'delete the test'), T('zmienić asercję tak, żeby przechodziła', 'change the assertion so it passes'), T('zakomentować cały plik', 'comment out the whole file')], T('Zmiana asercji „pod wynik” fałszuje dokumentację. <code>@Disabled("…")</code> jest uczciwe i widoczne.', 'Changing the assertion “to match the result” falsifies the documentation. <code>@Disabled("…")</code> is honest and visible.')),
        QZ(3, T('Co powinno być widoczne na zrzucie ekranu okna Run w dokumentacji?', 'What should be visible on the Run window screenshot in the documentation?'), [T('nazwy testów, ich wyniki i podsumowanie liczby testów', 'test names, their results and the test count summary'), T('tylko kod testów', 'only the test code'), T('tylko kod aplikacji', 'only the app code'), T('pulpit komputera', 'the computer desktop')], T('Zrzut ma udowodnić wynik: które testy, ile zaliczonych, ewentualne komunikaty błędów.', 'The screenshot must prove the result: which tests, how many passed, any error messages.')),
      ],
    },
    {
      id: 'java-egzamin', title: T('Zadanie egzaminacyjne od A do Z', 'An exam task from A to Z'),
      theory: T(`<p>Typowe zadanie z części praktycznej INF.04: „Napisz aplikację konsolową … oraz testy jednostkowe dla metody …”. Kolejność pracy:</p>
${TABLE(['krok', 'co robisz w IntelliJ'], [
  ['1. Projekt', 'New Project → Java (Maven), JDK 21; klasa z logiką i <code>Main</code> z <code>Scanner</code>'],
  ['2. Logika w klasie', 'metody liczące (bez <code>Scanner</code> i <code>System.out</code>) – tylko je testujemy'],
  ['3. Klasa testów', '<kbd>Ctrl+Shift+T</kbd> → Create New Test → JUnit5 (biblioteka dodawana przez Fix)'],
  ['4. Przypadki', 'zwykłe, brzegowe, błędne dane (wyjątki) – po jednym zachowaniu na test'],
  ['5. Uruchomienie', '▶ obok klasy testów; czerwony przebieg → poprawka → zielony'],
  ['6. Dokumentacja', 'zrzut okna Run + tabela przypadków'],
])}
${PRE(ZAD)}
${PRE(MAIN('sklep', 'Scanner sc = new Scanner(System.in);\nZamowienie z = new Zamowienie();\nSystem.out.print("Ile produktów? ");\nint n = sc.nextInt();\nfor (int i = 0; i < n; i++) {\n    System.out.print("Cena: ");\n    z.dodaj(sc.nextInt());\n}\nSystem.out.println("Do zapłaty: " + z.doZaplaty() + " zł");'))}
${EXAM('nie testuj metody <code>main</code> – testuj klasę z logiką. Jeśli logika jest w <code>main</code>, najpierw wydziel ją do osobnej metody.')}`,
      `<p>A typical INF.04 practical task: “Write a console application … and unit tests for the method …”. The order of work:</p>
${TABLE(['step', 'what you do in IntelliJ'], [
  ['1. Project', 'New Project → Java (Maven), JDK 21; a logic class and <code>Main</code> with <code>Scanner</code>'],
  ['2. Logic in a class', 'computing methods (no <code>Scanner</code> or <code>System.out</code>) – only these are tested'],
  ['3. Test class', '<kbd>Ctrl+Shift+T</kbd> → Create New Test → JUnit5 (the library is added with Fix)'],
  ['4. Cases', 'ordinary, boundary, invalid data (exceptions) – one behaviour per test'],
  ['5. Running', '▶ next to the test class; a red run → fix → green'],
  ['6. Documentation', 'a Run window screenshot + a case table'],
])}
${PRE(ZAD)}
${PRE(MAIN('sklep', 'Scanner sc = new Scanner(System.in);\nZamowienie z = new Zamowienie();\nSystem.out.print("Ile produktów? ");\nint n = sc.nextInt();\nfor (int i = 0; i < n; i++) {\n    System.out.print("Cena: ");\n    z.dodaj(sc.nextInt());\n}\nSystem.out.println("Do zapłaty: " + z.doZaplaty() + " zł");'))}
${EXAM('do not test the <code>main</code> method – test the logic class. If the logic is in <code>main</code>, first extract it into a separate method.')}`),
      ex: [
        EX({ 'Zamowienie.java': ZAD, 'Main.java': MAIN('sklep', 'Scanner sc = new Scanner(System.in);\nZamowienie z = new Zamowienie();\nSystem.out.print("Ile produktów? ");\nint n = sc.nextInt();\nfor (int i = 0; i < n; i++) {\n    System.out.print("Cena: ");\n    z.dodaj(sc.nextInt());\n}\nSystem.out.println("Do zapłaty: " + z.doZaplaty() + " zł");') }, T('Aplikacja konsolowa (wejście: 2 produkty za 80 i 70 zł).', 'The console app (input: 2 products for 80 and 70 zł).'), { main: 'Main.java', stdin: '2\n80\n70\n' }),
        EX(ZM([['dodaj_dwaProdukty_liczba2', 'z.dodaj(80);\nz.dodaj(70);\nassertEquals(2, z.liczbaPozycji());'], ['doZaplaty_150_zDostawa165', 'z.dodaj(80);\nz.dodaj(70);\nassertEquals(165, z.doZaplaty());'], ['doZaplaty_200_bezDostawy', 'z.dodaj(200);\nassertEquals(200, z.doZaplaty());'], ['dodaj_zero_wyjatek', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));'], ['doZaplaty_pusta_0', 'assertEquals(0, z.doZaplaty());']], Z_INIT), T('Komplet testów: zwykłe, brzegowe, błędne dane.', 'A full test set: ordinary, boundary and invalid data.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Którą metodę testujesz w aplikacji konsolowej?', 'Which method do you test in a console app?'), [T('metody klasy z logiką (np. doZaplaty)', 'the methods of the logic class (e.g. doZaplaty)'), 'main', T('Scanner.nextInt', 'Scanner.nextInt'), 'System.out.println'], T('Logika w osobnej klasie – test wywołuje ją bezpośrednio, bez wpisywania danych.', 'Logic in a separate class – the test calls it directly, without typing input.')),
        QZ(1, T('Jaki skrót w IntelliJ tworzy klasę testów dla klasy pod kursorem?', 'Which IntelliJ shortcut creates a test class for the class under the cursor?'), ['Ctrl+Shift+T', 'Ctrl+R, A', 'Shift+F10', 'Alt+F4'], T('<kbd>Ctrl+Shift+T</kbd> → Create New Test…', '<kbd>Ctrl+Shift+T</kbd> → Create New Test…')),
        QZ(1, T('Które trzy rodzaje przypadków powinien zawierać komplet testów?', 'Which three kinds of cases should a full test set contain?'), [T('zwykłe, brzegowe i błędne dane', 'ordinary, boundary and invalid data'), T('tylko zwykłe', 'only ordinary'), T('tylko błędne', 'only invalid'), T('losowe', 'random ones')], T('Zwykłe – podstawowe działanie, brzegowe – progi, błędne – wyjątki i odrzucenie.', 'Ordinary – basic behaviour, boundary – thresholds, invalid – exceptions and rejection.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę pozycji po dodaniu trzech produktów.', 'Complete the expected number of items after adding three products.'), ZM([['trzy', 'z.dodaj(10);\nz.dodaj(20);\nz.dodaj(30);\nassertEquals(___, z.liczbaPozycji());']], Z_INIT), ['3'], T('Trzy wywołania <code>dodaj</code> = 3 pozycje.', 'Three <code>dodaj</code> calls = 3 items.')),
        FILL(1, T('Uzupełnij typ wyjątku dla ceny 0.', 'Complete the exception type for a price of 0.'), ZM([['zero', 'assertThrows(___.class, () -> z.dodaj(0));']], Z_INIT), ['IllegalArgumentException'], T('<code>dodaj</code> rzuca <code>IllegalArgumentException</code> dla ceny ≤ 0.', '<code>dodaj</code> throws <code>IllegalArgumentException</code> for a price ≤ 0.')),
        OUT(2, { 'Zamowienie.java': ZAD, 'Main.java': MAIN('sklep', 'Zamowienie z = new Zamowienie();\nfor (int cena : new int[] {70, 70, 70}) {\n    z.dodaj(cena);\n}\nSystem.out.println(z.liczbaPozycji() + " " + z.doZaplaty());') }, ['3 210', '3 225', '2 210', '3 195'], T('70 + 70 + 70 = 210 ≥ 200 – dostawa gratis, 3 pozycje.', '70 + 70 + 70 = 210 ≥ 200 – free delivery, 3 items.'), { main: 'Main.java' }),
        RES(2, ZM([['dodaj_liczba', 'z.dodaj(5);\nassertEquals(1, z.liczbaPozycji());'], ['doZaplaty_5', 'z.dodaj(5);\nassertEquals(20, z.doZaplaty());'], ['dodaj_ujemna', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(-10));'], ['doZaplaty_dwa100', 'z.dodaj(100);\nz.dodaj(100);\nassertEquals(215, z.doZaplaty());']], Z_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Dwa razy 100 zł = 200 zł – dostawa gratis, więc 200, nie 215.', 'Twice 100 zł = 200 zł – free delivery, so 200, not 215.')),
        WHICH(2, ZM([['pusta_0', 'assertEquals(0, z.doZaplaty());'], ['jednaZlotowka', 'z.dodaj(1);\nassertEquals(16, z.doZaplaty());'], ['poWyjatku', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));\nassertEquals(15, z.doZaplaty());']], Z_INIT), ['poWyjatku()', 'jednaZlotowka()', '—', 'pusta_0(), poWyjatku()'], T('Odrzucona cena nie trafia do zamówienia – dalej jest puste i kosztuje 0, nie 15.', 'The rejected price does not get into the order – it is still empty and costs 0, not 15.')),
        BUG(2, ZM([['pusta_0', 'assertEquals(0, z.doZaplaty());'], ['zDostawa', 'z.dodaj(50);\nassertEquals(65, z.doZaplaty());']], Z_INIT, ZAD.replace('        if (suma == 0) {\n            return 0;\n        }\n', '')), '        return suma >= 200 ? suma : suma + 15;', '        if (suma == 0) { return 0; } return suma >= 200 ? suma : suma + 15;', T('Bez warunku dla pustego zamówienia klient zapłaciłby 15 zł za dostawę… niczego.', 'Without the empty-order condition the customer would pay 15 zł for delivering… nothing.'), { file: 'Zamowienie.java', noerr: true, fixcheck: false }),
        TESTS(2, T('Napisz testy <code>dodaj</code>: poprawna cena zwiększa liczbę pozycji, a cena ujemna rzuca wyjątek i nie zmienia liczby pozycji.', 'Write tests of <code>dodaj</code>: a valid price increases the item count, and a negative price throws and does not change the count.'),
          { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, Z_INIT)),
          JT('sklep', 'ZamowienieTest', [['dodaj_poprawna_liczba1', 'z.dodaj(30);\nassertEquals(1, z.liczbaPozycji());'], ['dodaj_ujemna_wyjatekIBezZmian', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(-3));\nassertEquals(0, z.liczbaPozycji());']], Z_INIT),
          [[T('dodaje przed sprawdzeniem', 'adds before checking'), '        if (cena <= 0) {\n            throw new IllegalArgumentException("Cena musi być dodatnia");\n        }\n        ceny.add(cena);', '        ceny.add(cena);\n        if (cena <= 0) {\n            throw new IllegalArgumentException("Cena musi być dodatnia");\n        }'], [T('nie rzuca dla ujemnych', 'does not throw for negatives'), 'if (cena <= 0) {', 'if (cena == 0) {'], [T('nie dodaje', 'does not add'), '        ceny.add(cena);', '        ;']],
          T('Sprawdź wyjątek <b>i</b> stan po nim (liczba pozycji 0) – to wykrywa dodawanie przed walidacją.', 'Check the exception <b>and</b> the state after it (0 items) – this catches adding before validating.'), { min: 2 }),
        IMPL(3, T('Napisz klasę <code>Zamowienie</code> (dodaj z walidacją, liczbaPozycji, doZaplaty) według testów.', 'Write the <code>Zamowienie</code> class (dodaj with validation, liczbaPozycji, doZaplaty) according to the tests.'),
          { 'ZamowienieTest.java': JT('sklep', 'ZamowienieTest', [['pusta', 'assertEquals(0, z.doZaplaty());'], ['dodaj', 'z.dodaj(80);\nz.dodaj(70);\nassertEquals(2, z.liczbaPozycji());'], ['dostawa', 'z.dodaj(80);\nz.dodaj(70);\nassertEquals(165, z.doZaplaty());'], ['gratis', 'z.dodaj(200);\nassertEquals(200, z.doZaplaty());'], ['zero', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));\nassertEquals(0, z.liczbaPozycji());']], Z_INIT) }, 'Zamowienie.java',
          PK('sklep', 'public class Zamowienie {\n\n    // TODO: dodaj, liczbaPozycji, doZaplaty\n}', { imports: ['java.util.ArrayList', 'java.util.List'] }), ZAD,
          T('Lista cen; <code>dodaj</code> z wyjątkiem dla ceny ≤ 0; <code>liczbaPozycji</code> = <code>size()</code>; <code>doZaplaty</code> – suma, 0 dla pustego, dostawa poniżej 200.', 'A list of prices; <code>dodaj</code> with an exception for price ≤ 0; <code>liczbaPozycji</code> = <code>size()</code>; <code>doZaplaty</code> – the sum, 0 when empty, delivery below 200.')),
        TESTS(3, T('Napisz komplet testów <code>Zamowienie</code>: zwykły przypadek z dostawą, próg 200 zł, puste zamówienie i błędna cena.', 'Write a full set of <code>Zamowienie</code> tests: an ordinary case with delivery, the 200 zł threshold, an empty order and an invalid price.'),
          { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, Z_INIT)),
          JT('sklep', 'ZamowienieTest', [['doZaplaty_150_zDostawa', 'z.dodaj(150);\nassertEquals(165, z.doZaplaty());'], ['doZaplaty_200_bezDostawy', 'z.dodaj(200);\nassertEquals(200, z.doZaplaty());'], ['doZaplaty_pusta_0', 'assertEquals(0, z.doZaplaty());'], ['dodaj_zero_wyjatek', 'assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));']], Z_INIT),
          [[T('próg > 200', 'threshold > 200'), 'suma >= 200 ?', 'suma > 200 ?'], [T('pusta płaci dostawę', 'empty pays delivery'), '        if (suma == 0) {\n            return 0;\n        }\n', ''], [T('cena 0 przyjmowana', 'price 0 accepted'), 'if (cena <= 0) {', 'if (cena < 0) {'], [T('dostawa 20 zł', '20 zł delivery'), 'suma + 15;', 'suma + 20;']],
          T('Cztery testy – po jednym na każdą regułę zadania. Każdy mutant łamie dokładnie jedną z nich.', 'Four tests – one per rule of the task. Each mutant breaks exactly one of them.'), { min: 4 }),
        QZ(3, T('Logika obliczeń jest w <code>main</code> razem ze <code>Scanner</code>. Co zrobić przed pisaniem testów?', 'The calculation logic is in <code>main</code> together with <code>Scanner</code>. What should you do before writing tests?'), [T('wydzielić obliczenia do metody z parametrami i wynikiem', 'extract the calculations into a method with parameters and a result'), T('testować main, wpisując dane ręcznie', 'test main by typing data by hand'), T('usunąć Scanner', 'remove Scanner'), T('nic – main da się testować tak samo', 'nothing – main can be tested the same way')], T('Metoda, która przyjmuje dane w parametrach i zwraca wynik, jest łatwa do testowania. <code>main</code> tylko wczytuje, wywołuje i wypisuje.', 'A method that takes data as parameters and returns a result is easy to test. <code>main</code> only reads, calls and prints.')),
      ],
    },
  ],
});

// zadania praktyczne
const TMT = (tests, o) => JT('pogoda', 'TermometrTest', tests, o);
const ZMT = (tests, o) => JT('sklep', 'ZamowienieTest', tests, o);
MORE('dokumentacja', 0, [
  TESTS(1, T('Napisz test <code>opis</code> dla 30 stopni („upał”) z nazwą według konwencji metoda_scenariusz_wynik.', 'Write a test of <code>opis</code> for 30 degrees (“upał”) with a name following the method_scenario_result convention.'), { 'Termometr.java': TEMP }, 'TermometrTest.java', JT('pogoda', 'TermometrTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
    TMT([['opis_30_upal', 'assertEquals("upał", Termometr.opis(30));']]),
    [[T('upał dopiero od 35', 'heat only from 35'), 'if (celsjusz < 25) return "ciepło";', 'if (celsjusz < 35) return "ciepło";'], [T('literówka w wyniku', 'a typo in the result'), 'return "upał";', 'return "upal";']],
    T('Dopisz metodę z <code>@Test</code>, np. <code>void opis_30_upal()</code>.', 'Add a method with <code>@Test</code>, e.g. <code>void opis_30_upal()</code>.'), { need: [['void\\s+opis_\\w+_\\w+\\s*\\(', 'Nazwij test według wzoru opis_scenariusz_wynik.', 'Name the test using the opis_scenario_result pattern.']] }),
  IMPL(2, T('Testy są gotowe – ich opisy (<code>@DisplayName</code>) to wymagania. Dopisz w klasie <code>Termometr</code> metodę <code>public static double naCelsjusza(double fahrenheit)</code>.', 'The tests are ready – their descriptions (<code>@DisplayName</code>) are the requirements. Add <code>public static double naCelsjusza(double fahrenheit)</code> to the <code>Termometr</code> class.'), { 'TermometrTest.java': TMT([['zamarzanie', 'assertEquals(0.0, Termometr.naCelsjusza(32), 0.001);', '@Test\n@DisplayName("32°F to 0°C – woda zamarza")'], ['wrzenie', 'assertEquals(100.0, Termometr.naCelsjusza(212), 0.001);', '@Test\n@DisplayName("212°F to 100°C – woda wrze")'], ['wObieStrony', 'assertEquals(37.0, Termometr.naCelsjusza(Termometr.naFahrenheita(37)), 0.001);', '@Test\n@DisplayName("Przeliczenie w obie strony daje tę samą temperaturę")']]) }, 'Termometr.java', TEMP.replace('    // "mróz"', '    // TODO: public static double naCelsjusza(double fahrenheit)\n\n    // "mróz"'), TEMP.replace('    // "mróz"', '    public static double naCelsjusza(double fahrenheit) {\n        return (fahrenheit - 32) * 5 / 9;\n    }\n\n    // "mróz"'), T('Odwrotny wzór: <code>(fahrenheit - 32) * 5 / 9</code> – nawias jest konieczny.', 'The reverse formula: <code>(fahrenheit - 32) * 5 / 9</code> – the parentheses are necessary.')),
]);
MORE('dokumentacja', 1, [
  TESTS(1, T('Napisz test z <code>@DisplayName</code>: po dodaniu dwóch produktów <code>liczbaPozycji()</code> to 2.', 'Write a test with <code>@DisplayName</code>: after adding two products <code>liczbaPozycji()</code> is 2.'), { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test', 'org.junit.jupiter.api.DisplayName'] }, Z_INIT)),
    ZMT([['dodaj_dwaProdukty_liczba2', 'z.dodaj(10);\nz.dodaj(20);\nassertEquals(2, z.liczbaPozycji());', '@Test\n@DisplayName("Dwa dodane produkty to dwie pozycje")']], Z_INIT),
    [[T('dodaj nic nie zapisuje', 'dodaj stores nothing'), 'ceny.add(cena);', ';'], [T('liczba o 1 za duża', 'the count 1 too big'), 'return ceny.size();', 'return ceny.size() + 1;']],
    T('Nad metodą <code>@Test</code> i <code>@DisplayName("…")</code> z opisem po polsku.', 'Above the method <code>@Test</code> and <code>@DisplayName("…")</code> with a description.'), { need: [['@DisplayName\\(', 'Dodaj @DisplayName.', 'Add @DisplayName.']] }),
  TESTS(3, T('Napisz testy błędnej ceny: <code>dodaj(0)</code> rzuca <code>IllegalArgumentException</code> z komunikatem „Cena musi być dodatnia”, a liczba pozycji zostaje 0; <code>dodaj(1)</code> jest poprawne.', 'Write tests of an invalid price: <code>dodaj(0)</code> throws <code>IllegalArgumentException</code> with the message “Cena musi być dodatnia”, and the item count stays 0; <code>dodaj(1)</code> is valid.'), { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, Z_INIT)),
    ZMT([['dodaj_zero_komunikatIStan', 'IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () -> z.dodaj(0));\nassertEquals("Cena musi być dodatnia", e.getMessage());\nassertEquals(0, z.liczbaPozycji());'], ['dodaj_1_poprawne', 'z.dodaj(1);\nassertEquals(1, z.liczbaPozycji());']], Z_INIT),
    [[T('inny komunikat', 'a different message'), '"Cena musi być dodatnia"', '"Błędna cena"'], [T('odrzuca cenę 1', 'rejects price 1'), 'if (cena <= 0) {', 'if (cena <= 1) {'], [T('dodaje przed sprawdzeniem', 'adds before checking'), '        if (cena <= 0) {\n            throw new IllegalArgumentException("Cena musi być dodatnia");\n        }\n        ceny.add(cena);', '        ceny.add(cena);\n        if (cena <= 0) {\n            throw new IllegalArgumentException("Cena musi być dodatnia");\n        }']],
    T('Komunikat sprawdzisz przez wyjątek zwrócony z <code>assertThrows</code>, stan – liczbą pozycji, a granicę – ceną 1.', 'Check the message through the exception returned by <code>assertThrows</code>, the state – with the item count, and the boundary – with price 1.'), { min: 2 }),
]);
MORE('dokumentacja', 2, [
  TESTS(2, T('Napisz testy zamówień z kilku produktów: 150 + 50 = 200 zł (bez dostawy) i 120 + 79 = 199 zł (z dostawą → 214).', 'Write tests of orders with several products: 150 + 50 = 200 zł (no delivery) and 120 + 79 = 199 zł (with delivery → 214).'), { 'Zamowienie.java': ZAD }, 'ZamowienieTest.java', JT('sklep', 'ZamowienieTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, Z_INIT)),
    ZMT([['doZaplaty_dwaProdukty200_bezDostawy', 'z.dodaj(150);\nz.dodaj(50);\nassertEquals(200, z.doZaplaty());'], ['doZaplaty_dwaProdukty199_zDostawa', 'z.dodaj(120);\nz.dodaj(79);\nassertEquals(214, z.doZaplaty());']], Z_INIT),
    [[T('liczy tylko ostatni produkt', 'counts only the last product'), 'suma += c;', 'suma = c;'], [T('próg &gt; 200', 'threshold &gt; 200'), 'suma >= 200 ?', 'suma > 200 ?']],
    T('Dwa produkty w każdym teście – jeden produkt nie wykryje liczenia tylko ostatniej ceny.', 'Two products in each test – one product does not catch counting only the last price.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Zamowienie</code> metodę <code>public int doZaplatyZKodem(String kod)</code>: kod „KAPI10” daje 10% rabatu na produkty (zaokrąglenie w dół), dostawę liczysz od sumy po rabacie; pusty kod – bez rabatu; inny kod – <code>IllegalArgumentException</code>.', 'The tests are ready. Add <code>public int doZaplatyZKodem(String kod)</code> to the <code>Zamowienie</code> class: the code “KAPI10” gives 10% off the products (rounded down), the delivery is computed from the sum after the discount; an empty code – no discount; another code – <code>IllegalArgumentException</code>.'), { 'ZamowienieTest.java': ZMT([['zKodem_200_rabatIDostawa', 'z.dodaj(200);\nassertEquals(195, z.doZaplatyZKodem("KAPI10"));'], ['zKodem_300_bezDostawy', 'z.dodaj(300);\nassertEquals(270, z.doZaplatyZKodem("KAPI10"));'], ['zKodem_pusty_bezRabatu', 'z.dodaj(200);\nassertEquals(200, z.doZaplatyZKodem(""));'], ['zKodem_nieznany_rzuca', 'z.dodaj(200);\nassertThrows(IllegalArgumentException.class, () -> z.doZaplatyZKodem("XYZ"));'], ['zKodem_puste_0', 'assertEquals(0, z.doZaplatyZKodem("KAPI10"));']], Z_INIT) }, 'Zamowienie.java', ZAD.replace('    // od 200 zł', '    // TODO: public int doZaplatyZKodem(String kod)\n\n    // od 200 zł'), ZAD.replace('    // od 200 zł', '    public int doZaplatyZKodem(String kod) {\n        if (!kod.isEmpty() && !kod.equals("KAPI10")) {\n            throw new IllegalArgumentException("Nieznany kod: " + kod);\n        }\n        int suma = 0;\n        for (int c : ceny) {\n            suma += c;\n        }\n        if (suma == 0) {\n            return 0;\n        }\n        if (kod.equals("KAPI10")) {\n            suma = suma * 90 / 100;\n        }\n        return suma >= 200 ? suma : suma + 15;\n    }\n\n    // od 200 zł'), T('Kolejność: sprawdź kod (wyjątek), zsumuj ceny, puste → 0, rabat <code>suma * 90 / 100</code>, na końcu dostawa od sumy po rabacie (200 → 180 → 195).', 'The order: check the code (exception), add up the prices, empty → 0, the discount <code>suma * 90 / 100</code>, finally the delivery from the sum after the discount (200 → 180 → 195).')),
]);
