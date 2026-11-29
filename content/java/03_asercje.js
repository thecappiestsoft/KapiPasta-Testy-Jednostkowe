// Dział 3: Asercje równości i logiczne (JUnit 5 Assertions)
const DZIENNIK = PK('szkola', c`public class Dziennik {

    private final List<String> uczniowie = new ArrayList<>();

    public void dopisz(String nazwisko) {
        uczniowie.add(nazwisko);
    }

    public int liczba() {
        return uczniowie.size();
    }

    public String znajdz(String poczatek) {
        for (String u : uczniowie) {
            if (u.startsWith(poczatek)) {
                return u;
            }
        }
        return null;
    }

    public static boolean czyZdal(int punkty) {
        return punkty >= 50;
    }

    public static String inicjaly(String imie, String nazwisko) {
        return imie.charAt(0) + "." + nazwisko.charAt(0) + ".";
    }
}`);
const OCENY = PK('szkola', c`public class Oceny {

    public static double srednia(int[] oceny) {
        int suma = 0;
        for (int o : oceny) {
            suma += o;
        }
        return (double) suma / oceny.length;
    }

    public static double cenaBrutto(double netto) {
        return Math.round(netto * 1.23 * 100) / 100.0;
    }
}`);
const DZ = (tests, o) => ({ 'Dziennik.java': DZIENNIK, 'DziennikTest.java': JT('szkola', 'DziennikTest', tests, o) });
const OC = (tests, o) => ({ 'Oceny.java': OCENY, 'OcenyTest.java': JT('szkola', 'OcenyTest', tests, o) });
const DZ_INIT = { fields: 'private Dziennik dziennik;', init: 'dziennik = new Dziennik();\ndziennik.dopisz("Kowalski");\ndziennik.dopisz("Nowak");\ndziennik.dopisz("Nowicka");' };

CH({
  id: 'asercje',
  icon: { strazak: '🧯', fotograf: '🔍', nauczyciel: '✅' },
  name: { neutral: T('Asercje równości i logiczne', 'Equality and logical assertions'), strazak: T('Kontrola sprzętu: zgodne czy nie', 'Gear check: matching or not'), fotograf: T('Ostrość: zgadza się czy nie', 'Focus: sharp or not'), nauczyciel: T('Klucz odpowiedzi', 'The answer key') },
  topic: T('assertEquals, assertNotEquals, assertTrue, assertFalse, assertNull, assertNotNull, assertInstanceOf, delta dla double, komunikaty', 'assertEquals, assertNotEquals, assertTrue, assertFalse, assertNull, assertNotNull, assertInstanceOf, delta for double, messages'),
  outcomes: T('Dobiera właściwą asercję do sprawdzanej wartości i poprawnie porównuje liczby zmiennoprzecinkowe.', 'Picks the right assertion for the checked value and compares floating-point numbers correctly.'),
  lessons: [
    {
      id: 'java-equal', title: T('assertEquals i assertNotEquals', 'assertEquals and assertNotEquals'),
      theory: T(`<p>Klasa <code>Assertions</code> ma wiele metod. Najczęściej używasz porównania wartości:</p>
${TABLE(['asercja', 'przechodzi, gdy', 'komunikat przy porażce'], [
  ['<code>assertEquals(oczekiwana, rzeczywista)</code>', 'wartości są równe (dla obiektów: <code>equals</code>)', '<code>expected: &lt;5&gt; but was: &lt;4&gt;</code>'],
  ['<code>assertNotEquals(niechciana, rzeczywista)</code>', 'wartości są różne', '<code>expected: not equal but was: &lt;5&gt;</code>'],
  ['<code>assertSame(a, b)</code>', 'to <b>ten sam obiekt</b> (porównanie <code>==</code>)', '<code>expected: &lt;…&gt; but was: &lt;…&gt;</code>'],
])}
<p>Każda asercja ma też wersję z <b>komunikatem</b> – ostatni argument typu <code>String</code> pojawi się w raporcie przed strzałką <code>==&gt;</code>:</p>
${PRE('assertEquals(3, dziennik.liczba(), "Liczba uczniów po dopisaniu trzech");\n// porażka: Liczba uczniów po dopisaniu trzech ==> expected: <3> but was: <2>')}
<p>Napisy porównuje <code>assertEquals</code> przez <code>equals</code> – liczy się każda litera, także wielkość. W kodzie aplikacji nie porównuj napisów przez <code>==</code> (to porównanie referencji).</p>
${EXAM('w JUnit (inaczej niż w części innych bibliotek) komunikat jest <b>ostatnim</b> argumentem: <code>assertEquals(oczekiwana, rzeczywista, "komunikat")</code>.')}`,
      `<p>The <code>Assertions</code> class has many methods. Most often you compare values:</p>
${TABLE(['assertion', 'passes when', 'failure message'], [
  ['<code>assertEquals(expected, actual)</code>', 'the values are equal (for objects: <code>equals</code>)', '<code>expected: &lt;5&gt; but was: &lt;4&gt;</code>'],
  ['<code>assertNotEquals(unwanted, actual)</code>', 'the values differ', '<code>expected: not equal but was: &lt;5&gt;</code>'],
  ['<code>assertSame(a, b)</code>', 'it is <b>the same object</b> (<code>==</code> comparison)', '<code>expected: &lt;…&gt; but was: &lt;…&gt;</code>'],
])}
<p>Every assertion also has a version with a <b>message</b> – the last <code>String</code> argument shows up in the report before the <code>==&gt;</code> arrow:</p>
${PRE('assertEquals(3, dziennik.liczba(), "Liczba uczniów po dopisaniu trzech");\n// failure: Liczba uczniów po dopisaniu trzech ==> expected: <3> but was: <2>')}
<p><code>assertEquals</code> compares strings with <code>equals</code> – every letter counts, case too. In app code do not compare strings with <code>==</code> (that compares references).</p>
${EXAM('in JUnit (unlike some other libraries) the message is the <b>last</b> argument: <code>assertEquals(expected, actual, "message")</code>.')}`),
      ex: [
        EX(DZ([['liczba_trzechUczniow_zwraca3', 'assertEquals(3, dziennik.liczba(), "Liczba uczniów po dopisaniu trzech");'], ['inicjaly_JanKowalski', 'assertEquals("J.K.", Dziennik.inicjaly("Jan", "Kowalski"));'], ['inicjaly_maleLitery', 'assertEquals("J.K.", Dziennik.inicjaly("jan", "kowalski"));']], DZ_INIT), T('Ostatni test jest czerwony: <code>expected: &lt;J.K.&gt; but was: &lt;j.k.&gt;</code> – wielkość liter ma znaczenie.', 'The last test is red: <code>expected: &lt;J.K.&gt; but was: &lt;j.k.&gt;</code> – letter case matters.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która asercja sprawdzi, że <code>liczba()</code> zwraca dokładnie 3?', 'Which assertion checks that <code>liczba()</code> returns exactly 3?'), ['assertEquals(3, dziennik.liczba());', 'assertTrue(dziennik.liczba());', 'assertNotEquals(3, dziennik.liczba());', 'assertNull(dziennik.liczba());'], T('Porównanie z konkretną wartością: <code>assertEquals(oczekiwana, rzeczywista)</code>.', 'Comparison with a specific value: <code>assertEquals(expected, actual)</code>.')),
        QZ(1, T('Gdzie w <code>assertEquals</code> wpisujesz własny komunikat błędu?', 'Where in <code>assertEquals</code> do you put your own error message?'), [T('jako ostatni argument', 'as the last argument'), T('jako pierwszy argument', 'as the first argument'), T('w adnotacji @Test', 'in the @Test annotation'), T('nie da się dodać komunikatu', 'you cannot add a message')], T('<code>assertEquals(3, wynik, "opis")</code> – komunikat na końcu.', '<code>assertEquals(3, wynik, "description")</code> – the message at the end.')),
        QZ(1, T('Komunikat: <code>suma ==&gt; expected: &lt;7&gt; but was: &lt;6&gt;</code>. Skąd wziął się napis „suma”?', 'Message: <code>suma ==&gt; expected: &lt;7&gt; but was: &lt;6&gt;</code>. Where does “suma” come from?'), [T('to komunikat podany w asercji', 'it is the message passed to the assertion'), T('to nazwa testu', 'it is the test name'), T('to nazwa klasy', 'it is the class name'), T('JUnit zawsze go dopisuje', 'JUnit always adds it')], T('Tekst przed <code>==&gt;</code> to ostatni argument asercji – Twój opis.', 'The text before <code>==&gt;</code> is the last assertion argument – your description.')),
        FILL(1, T('Uzupełnij asercję, która sprawdza, że <code>znajdz("No")</code> <b>nie</b> zwraca „Kowalski”.', 'Complete the assertion checking that <code>znajdz("No")</code> does <b>not</b> return “Kowalski”.'), DZ([['znajdz_No_nieKowalski', '___("Kowalski", dziennik.znajdz("No"));']], DZ_INIT), ['assertNotEquals'], T('<code>assertNotEquals(niechciana, rzeczywista)</code>.', '<code>assertNotEquals(unwanted, actual)</code>.')),
        FILL(1, T('Wpisz oczekiwane inicjały Anny Nowak.', 'Enter the expected initials of Anna Nowak.'), DZ([['inicjaly_AnnaNowak', 'assertEquals(___, Dziennik.inicjaly("Anna", "Nowak"));']]), [['"A.N."']], T('Inicjały to pierwsze litery z kropkami: <code>"A.N."</code>.', 'Initials are the first letters with dots: <code>"A.N."</code>.')),
        RES(2, DZ([['znajdz_Kow_zwracaKowalski', 'assertEquals("Kowalski", dziennik.znajdz("Kow"));'], ['znajdz_No_zwracaNowak', 'assertEquals("Nowak", dziennik.znajdz("No"));'], ['znajdz_Nowi_zwracaNowicka', 'assertEquals("Nowicka", dziennik.znajdz("Nowi"));'], ['znajdz_no_maleLitery', 'assertEquals("Nowak", dziennik.znajdz("no"));']], DZ_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('<code>startsWith</code> rozróżnia wielkość liter: „no” nie pasuje do „Nowak”, więc <code>znajdz</code> zwraca <code>null</code>.', '<code>startsWith</code> is case-sensitive: “no” does not match “Nowak”, so <code>znajdz</code> returns <code>null</code>.')),
        WHICH(2, DZ([['liczba_pusty', 'assertEquals(0, new Dziennik().liczba());'], ['liczba_poJednym', 'Dziennik d = new Dziennik();\nd.dopisz("Lis");\nassertNotEquals(0, d.liczba());'], ['inicjaly_Ewa', 'assertNotEquals("E.L.", Dziennik.inicjaly("Ewa", "Lis"));']]), ['inicjaly_Ewa()', 'liczba_poJednym()', '—', 'liczba_pusty(), inicjaly_Ewa()'], T('Inicjały Ewy Lis to właśnie „E.L.”, a test żąda, żeby były różne – czerwony.', 'Ewa Lis\'s initials are exactly “E.L.”, but the test demands they differ – red.')),
        BUG(2, DZ([['inicjaly_JanNowak', 'String wynik = Dziennik.inicjaly("Jan", "Nowak");\nassertEquals("J.N", wynik);']]), 'assertEquals("J.N", wynik);', 'assertEquals("J.N.", wynik);', T('Metoda zwraca „J.N.” z kropką na końcu – oczekiwana wartość w teście jest zła.', 'The method returns “J.N.” with a trailing dot – the expected value in the test is wrong.'), { noerr: true }),
        OUT(2, { 'Main.java': MAIN('szkola', 'String a = "Ala";\nSystem.out.println(a.equals("ala"));\nSystem.out.println(a.equalsIgnoreCase("ala"));') }, ['false\ntrue', 'true\ntrue', 'false\nfalse', 'true\nfalse'], T('<code>equals</code> rozróżnia wielkość liter, <code>equalsIgnoreCase</code> – nie. <code>assertEquals</code> na napisach działa jak <code>equals</code>.', '<code>equals</code> is case-sensitive, <code>equalsIgnoreCase</code> is not. <code>assertEquals</code> on strings works like <code>equals</code>.')),
        TESTS(2, T('Napisz test metody <code>inicjaly</code> z komunikatem: Ewa Lis → „E.L.”. Komunikat to ostatni argument asercji.', 'Write a test of <code>inicjaly</code> with a message: Ewa Lis → “E.L.”. The message is the last assertion argument.'),
          { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', JT('szkola', 'DziennikTest', [['inicjaly_EwaLis_zwracaEL', '']]),
          JT('szkola', 'DziennikTest', [['inicjaly_EwaLis_zwracaEL', 'assertEquals("E.L.", Dziennik.inicjaly("Ewa", "Lis"), "Inicjały Ewy Lis");']]),
          [[T('bez kropek', 'without dots'), 'imie.charAt(0) + "." + nazwisko.charAt(0) + "."', '"" + imie.charAt(0) + nazwisko.charAt(0)'], [T('zamieniona kolejność', 'swapped order'), 'imie.charAt(0) + "." + nazwisko.charAt(0) + "."', 'nazwisko.charAt(0) + "." + imie.charAt(0) + "."']],
          T('<code>assertEquals("E.L.", Dziennik.inicjaly("Ewa", "Lis"), "Inicjały Ewy Lis");</code>', '<code>assertEquals("E.L.", Dziennik.inicjaly("Ewa", "Lis"), "Inicjały Ewy Lis");</code>'),
          { need: [['assertEquals\\([^;]*,[^;]*,\\s*"', 'Dodaj komunikat jako trzeci argument assertEquals.', 'Add a message as the third assertEquals argument.']] }),
        IMPL(3, T('Napisz metodę <code>inicjaly</code> tak, żeby testy przeszły (wielka litera, kropki).', 'Write <code>inicjaly</code> so that the tests pass (capital letters, dots).'),
          { 'DziennikTest.java': JT('szkola', 'DziennikTest', [['inicjaly_JanKowalski', 'assertEquals("J.K.", Dziennik.inicjaly("Jan", "Kowalski"));'], ['inicjaly_maleLitery_zwracaWielkie', 'assertEquals("A.N.", Dziennik.inicjaly("anna", "nowak"));']]) }, 'Dziennik.java',
          PK('szkola', 'public class Dziennik {\n\n    public static String inicjaly(String imie, String nazwisko) {\n        return "";\n    }\n}'),
          PK('szkola', 'public class Dziennik {\n\n    public static String inicjaly(String imie, String nazwisko) {\n        return Character.toUpperCase(imie.charAt(0)) + "." + Character.toUpperCase(nazwisko.charAt(0)) + ".";\n    }\n}'),
          T('<code>Character.toUpperCase(imie.charAt(0)) + "." + …</code> – pierwszy znak w wersji wielkiej, potem kropka.', '<code>Character.toUpperCase(imie.charAt(0)) + "." + …</code> – the first character in upper case, then a dot.')),
        QZ(3, T('Test <code>assertEquals(new Uczen("Ala"), new Uczen("Ala"))</code> jest czerwony, choć oba obiekty mają to samo imię. Dlaczego?', 'The test <code>assertEquals(new Uczen("Ala"), new Uczen("Ala"))</code> is red although both objects have the same name. Why?'), [T('klasa Uczen nie nadpisuje equals – porównywane są referencje', 'Uczen does not override equals – references are compared'), T('assertEquals nie działa dla obiektów', 'assertEquals does not work for objects'), T('brakuje komunikatu', 'the message is missing'), T('obiekty trzeba porównywać przez assertTrue', 'objects must be compared with assertTrue')], T('<code>assertEquals</code> wywołuje <code>equals</code>. Domyślny <code>equals</code> z <code>Object</code> sprawdza, czy to ten sam obiekt.', '<code>assertEquals</code> calls <code>equals</code>. The default <code>equals</code> from <code>Object</code> checks whether it is the same object.')),
        TESTS(3, T('Napisz dwa testy metody <code>znajdz</code>: nazwisko na „Kow” to „Kowalski”, a na „Nowi” to „Nowicka” (dziennik z <code>@BeforeEach</code>).', 'Write two tests of <code>znajdz</code>: the surname starting with “Kow” is “Kowalski”, and with “Nowi” – “Nowicka” (diary from <code>@BeforeEach</code>).'),
          { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', JT('szkola', 'DziennikTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, DZ_INIT)),
          JT('szkola', 'DziennikTest', [['znajdz_Kow_zwracaKowalski', 'assertEquals("Kowalski", dziennik.znajdz("Kow"));'], ['znajdz_Nowi_zwracaNowicka', 'assertEquals("Nowicka", dziennik.znajdz("Nowi"));']], DZ_INIT),
          [[T('sprawdza endsWith', 'checks endsWith'), 'u.startsWith(poczatek)', 'u.endsWith(poczatek)'], [T('zwraca pierwszego ucznia', 'returns the first student'), 'if (u.startsWith(poczatek)) {', 'if (true) {'], [T('zwraca ostatniego pasującego', 'returns the last match'), 'return u;\n            }\n        }\n        return null;', 'wynik = u;\n            }\n        }\n        return wynik;']],
          T('„Nowi” pasuje tylko do „Nowicka”, a „Nowak” jest wcześniej – to wykrywa zwracanie złego ucznia.', '“Nowi” matches only “Nowicka”, and “Nowak” comes earlier – this catches returning the wrong student.'), { min: 2 }),
      ],
    },
    {
      id: 'java-bool', title: T('assertTrue, assertFalse, assertNull', 'assertTrue, assertFalse, assertNull'),
      theory: T(`<p>Gdy metoda zwraca <code>boolean</code> albo może zwrócić <code>null</code>, użyj asercji, która od razu mówi, co sprawdzasz:</p>
${TABLE(['asercja', 'przechodzi, gdy', 'komunikat przy porażce'], [
  ['<code>assertTrue(warunek)</code>', 'warunek jest <code>true</code>', '<code>expected: &lt;true&gt; but was: &lt;false&gt;</code>'],
  ['<code>assertFalse(warunek)</code>', 'warunek jest <code>false</code>', '<code>expected: &lt;false&gt; but was: &lt;true&gt;</code>'],
  ['<code>assertNull(x)</code>', '<code>x == null</code>', '<code>expected: &lt;null&gt; but was: &lt;Nowak&gt;</code>'],
  ['<code>assertNotNull(x)</code>', '<code>x != null</code>', '<code>expected: not &lt;null&gt;</code>'],
  ['<code>assertInstanceOf(Typ.class, x)</code>', '<code>x</code> jest typu <code>Typ</code> (lub pochodnego)', '<code>Unexpected type, expected: &lt;…&gt; but was: &lt;…&gt;</code>'],
])}
${PRE(JT('szkola', 'DziennikTest', [['czyZdal_50punktow_true', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_49punktow_false', 'assertFalse(Dziennik.czyZdal(49));'], ['znajdz_brakUcznia_null', 'assertNull(new Dziennik().znajdz("X"));']]))}
${TIP('<code>assertTrue(wynik == 3)</code> działa, ale przy porażce powie tylko „expected: &lt;true&gt; but was: &lt;false&gt;”. <code>assertEquals(3, wynik)</code> pokaże, ile naprawdę wyszło.')}`,
      `<p>When a method returns a <code>boolean</code> or may return <code>null</code>, use an assertion that says at once what you check:</p>
${TABLE(['assertion', 'passes when', 'failure message'], [
  ['<code>assertTrue(condition)</code>', 'the condition is <code>true</code>', '<code>expected: &lt;true&gt; but was: &lt;false&gt;</code>'],
  ['<code>assertFalse(condition)</code>', 'the condition is <code>false</code>', '<code>expected: &lt;false&gt; but was: &lt;true&gt;</code>'],
  ['<code>assertNull(x)</code>', '<code>x == null</code>', '<code>expected: &lt;null&gt; but was: &lt;Nowak&gt;</code>'],
  ['<code>assertNotNull(x)</code>', '<code>x != null</code>', '<code>expected: not &lt;null&gt;</code>'],
  ['<code>assertInstanceOf(Type.class, x)</code>', '<code>x</code> is of type <code>Type</code> (or derived)', '<code>Unexpected type, expected: &lt;…&gt; but was: &lt;…&gt;</code>'],
])}
${PRE(JT('szkola', 'DziennikTest', [['czyZdal_50punktow_true', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_49punktow_false', 'assertFalse(Dziennik.czyZdal(49));'], ['znajdz_brakUcznia_null', 'assertNull(new Dziennik().znajdz("X"));']]))}
${TIP('<code>assertTrue(wynik == 3)</code> works, but on failure it only says “expected: &lt;true&gt; but was: &lt;false&gt;”. <code>assertEquals(3, wynik)</code> shows what really came out.')}`),
      ex: [
        EX(DZ([['czyZdal_50punktow_true', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_49punktow_false', 'assertFalse(Dziennik.czyZdal(49));'], ['znajdz_brakUcznia_null', 'assertNull(new Dziennik().znajdz("X"));'], ['znajdz_Nowak_nieNull', 'Dziennik d = new Dziennik();\nd.dopisz("Nowak");\nassertNotNull(d.znajdz("Now"));']]), T('Cztery asercje logiczne – wszystkie zielone.', 'Four logical assertions – all green.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Którą asercją sprawdzisz, że <code>czyZdal(80)</code> zwraca <code>true</code>?', 'Which assertion checks that <code>czyZdal(80)</code> returns <code>true</code>?'), ['assertTrue(Dziennik.czyZdal(80));', 'assertNull(Dziennik.czyZdal(80));', 'assertFalse(Dziennik.czyZdal(80));', 'assertNotNull(80);'], T('Wynik logiczny <code>true</code> – <code>assertTrue</code>.', 'A boolean <code>true</code> result – <code>assertTrue</code>.')),
        QZ(1, T('Metoda <code>znajdz</code> nie znalazła ucznia. Którą asercją to sprawdzisz?', '<code>znajdz</code> found no student. Which assertion checks that?'), ['assertNull(wynik);', 'assertFalse(wynik);', 'assertEquals(0, wynik);', 'assertTrue(wynik);'], T('Brak wyniku to <code>null</code> – <code>assertNull</code>. <code>assertFalse</code> przyjmuje tylko <code>boolean</code>.', 'No result is <code>null</code> – <code>assertNull</code>. <code>assertFalse</code> takes only a <code>boolean</code>.')),
        QZ(1, T('Jaki komunikat da nieudane <code>assertTrue(Dziennik.czyZdal(10))</code>?', 'Which message does a failed <code>assertTrue(Dziennik.czyZdal(10))</code> give?'), ['expected: <true> but was: <false>', 'expected: <false> but was: <true>', 'expected: not <null>', 'expected: <10> but was: <50>'], T('JUnit pokazuje, że oczekiwał <code>true</code>, a dostał <code>false</code>.', 'JUnit shows it expected <code>true</code> but got <code>false</code>.')),
        FILL(1, T('Uzupełnij asercję: 49 punktów to <b>nie</b> zaliczenie.', 'Complete the assertion: 49 points is <b>not</b> a pass.'), DZ([['czyZdal_49_false', '___(Dziennik.czyZdal(49));']]), ['assertFalse'], T('<code>assertFalse(Dziennik.czyZdal(49));</code>', '<code>assertFalse(Dziennik.czyZdal(49));</code>')),
        FILL(1, T('Uzupełnij asercję, że uczeń na „Now” <b>istnieje</b> (wynik nie jest <code>null</code>).', 'Complete the assertion that a student starting with “Now” <b>exists</b> (the result is not <code>null</code>).'), DZ([['znajdz_Now_istnieje', '___(dziennik.znajdz("Now"));']], DZ_INIT), ['assertNotNull'], T('<code>assertNotNull(dziennik.znajdz("Now"));</code>', '<code>assertNotNull(dziennik.znajdz("Now"));</code>')),
        RES(2, DZ([['czyZdal_50', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_51', 'assertTrue(Dziennik.czyZdal(51));'], ['czyZdal_49', 'assertTrue(Dziennik.czyZdal(49));'], ['czyZdal_0', 'assertFalse(Dziennik.czyZdal(0));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Próg to <code>&gt;= 50</code>: 49 punktów nie wystarcza, a test wymaga <code>true</code>.', 'The threshold is <code>&gt;= 50</code>: 49 points is not enough, but the test requires <code>true</code>.')),
        WHICH(2, DZ([['znajdz_Kow', 'assertNotNull(dziennik.znajdz("Kow"));'], ['znajdz_X', 'assertNull(dziennik.znajdz("X"));'], ['znajdz_pusty', 'assertNull(dziennik.znajdz(""));']], DZ_INIT), ['znajdz_pusty()', 'znajdz_X()', '—', 'znajdz_Kow(), znajdz_pusty()'], T('Każdy napis zaczyna się od pustego napisu – <code>startsWith("")</code> to <code>true</code>, więc <code>znajdz("")</code> zwraca „Kowalski”.', 'Every string starts with the empty string – <code>startsWith("")</code> is <code>true</code>, so <code>znajdz("")</code> returns “Kowalski”.')),
        BUG(2, { 'Dziennik.java': DZIENNIK.replace('return punkty >= 50;', 'return punkty > 50;'), 'DziennikTest.java': JT('szkola', 'DziennikTest', [['czyZdal_50punktow_true', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_49punktow_false', 'assertFalse(Dziennik.czyZdal(49));']]) }, 'return punkty > 50;', 'return punkty >= 50;', T('50 punktów ma zaliczać, a <code>&gt; 50</code> wyklucza dokładnie 50. Potrzebne <code>&gt;=</code>.', '50 points should pass, but <code>&gt; 50</code> excludes exactly 50. You need <code>&gt;=</code>.'), { file: 'Dziennik.java', noerr: true }),
        RES(2, { 'Zwierze.java': PK('zoo', 'public class Zwierze {\n}\n\nclass Kot extends Zwierze {\n}\n\nclass Pies extends Zwierze {\n}'), 'ZwierzeTest.java': JT('zoo', 'ZwierzeTest', [['kot_jestZwierzeciem', 'Zwierze z = new Kot();\nassertInstanceOf(Zwierze.class, z);'], ['kot_jestKotem', 'Zwierze z = new Kot();\nassertInstanceOf(Kot.class, z);'], ['kot_jestPsem', 'Zwierze z = new Kot();\nassertInstanceOf(Pies.class, z);']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Kot jest Kotem i Zwierzęciem (typ pochodny też przechodzi), ale nie Psem.', 'A Kot is a Kot and a Zwierze (a derived type also passes), but not a Pies.')),
        TESTS(2, T('Napisz dwa testy <code>czyZdal</code>: 50 punktów zalicza (<code>assertTrue</code>), 49 nie zalicza (<code>assertFalse</code>).', 'Write two tests of <code>czyZdal</code>: 50 points passes (<code>assertTrue</code>), 49 does not (<code>assertFalse</code>).'),
          { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', JT('szkola', 'DziennikTest', [['czyZdal_50punktow_true', ''], ['czyZdal_49punktow_false', '']]),
          JT('szkola', 'DziennikTest', [['czyZdal_50punktow_true', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_49punktow_false', 'assertFalse(Dziennik.czyZdal(49));']]),
          [[T('próg > 50', 'threshold > 50'), 'return punkty >= 50;', 'return punkty > 50;'], [T('próg >= 49', 'threshold >= 49'), 'return punkty >= 50;', 'return punkty >= 49;'], [T('zawsze true', 'always true'), 'return punkty >= 50;', 'return true;']],
          T('Sprawdź oba krańce progu: <code>assertTrue(Dziennik.czyZdal(50));</code> i <code>assertFalse(Dziennik.czyZdal(49));</code>.', 'Check both sides of the threshold: <code>assertTrue(Dziennik.czyZdal(50));</code> and <code>assertFalse(Dziennik.czyZdal(49));</code>.'), { min: 2 }),
        QZ(3, T('Która asercja da <b>najbardziej pomocny</b> komunikat, gdy <code>liczba()</code> zwróci 2 zamiast 3?', 'Which assertion gives the <b>most helpful</b> message when <code>liczba()</code> returns 2 instead of 3?'), ['assertEquals(3, dziennik.liczba());', 'assertTrue(dziennik.liczba() == 3);', 'assertFalse(dziennik.liczba() != 3);', 'assertNotNull(dziennik.liczba());'], T('Tylko <code>assertEquals</code> pokaże obie liczby: <code>expected: &lt;3&gt; but was: &lt;2&gt;</code>.', 'Only <code>assertEquals</code> shows both numbers: <code>expected: &lt;3&gt; but was: &lt;2&gt;</code>.')),
        TESTS(3, T('Napisz testy <code>znajdz</code>: uczeń „Kow” istnieje (<code>assertNotNull</code>), a „Zie” nie istnieje (<code>assertNull</code>).', 'Write tests of <code>znajdz</code>: student “Kow” exists (<code>assertNotNull</code>) and “Zie” does not (<code>assertNull</code>).'),
          { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', JT('szkola', 'DziennikTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, DZ_INIT)),
          JT('szkola', 'DziennikTest', [['znajdz_Kow_nieNull', 'assertNotNull(dziennik.znajdz("Kow"));'], ['znajdz_Zie_null', 'assertNull(dziennik.znajdz("Zie"));']], DZ_INIT),
          [[T('zawsze null', 'always null'), 'return u;', 'return null;'], [T('zwraca pierwszego zamiast null', 'returns the first one instead of null'), '        return null;\n    }\n\n    public static boolean', '        return uczniowie.get(0);\n    }\n\n    public static boolean']],
          T('<code>assertNotNull(dziennik.znajdz("Kow"));</code> i <code>assertNull(dziennik.znajdz("Zie"));</code>.', '<code>assertNotNull(dziennik.znajdz("Kow"));</code> and <code>assertNull(dziennik.znajdz("Zie"));</code>.'), { min: 2 }),
        IMPL(3, T('Napisz metodę <code>czyZdal</code>: zalicza od 50 punktów, ale punkty spoza zakresu 0–100 nigdy nie zaliczają.', 'Write <code>czyZdal</code>: passes from 50 points, but points outside 0–100 never pass.'),
          { 'DziennikTest.java': JT('szkola', 'DziennikTest', [['czyZdal_50_true', 'assertTrue(Dziennik.czyZdal(50));'], ['czyZdal_100_true', 'assertTrue(Dziennik.czyZdal(100));'], ['czyZdal_49_false', 'assertFalse(Dziennik.czyZdal(49));'], ['czyZdal_101_false', 'assertFalse(Dziennik.czyZdal(101));'], ['czyZdal_minus5_false', 'assertFalse(Dziennik.czyZdal(-5));']]) }, 'Dziennik.java',
          PK('szkola', 'public class Dziennik {\n\n    public static boolean czyZdal(int punkty) {\n        return false;\n    }\n}'),
          PK('szkola', 'public class Dziennik {\n\n    public static boolean czyZdal(int punkty) {\n        return punkty >= 50 && punkty <= 100;\n    }\n}'),
          T('<code>return punkty &gt;= 50 &amp;&amp; punkty &lt;= 100;</code>', '<code>return punkty &gt;= 50 &amp;&amp; punkty &lt;= 100;</code>')),
      ],
    },
    {
      id: 'java-float', title: T('Ułamki: delta dla double', 'Fractions: delta for double'),
      theory: T(`<p>Liczby <code>double</code> są zapisywane w systemie dwójkowym, więc niektóre ułamki są tylko przybliżone:</p>
${PRE('System.out.println(0.1 + 0.2);   // 0.30000000000000004')}
<p>Dlatego <code>assertEquals(0.3, 0.1 + 0.2)</code> jest <b>czerwone</b>: <code>expected: &lt;0.3&gt; but was: &lt;0.30000000000000004&gt;</code>. Dla <code>double</code> podaj trzeci argument – <b>deltę</b>, czyli dopuszczalną różnicę:</p>
${TABLE(['asercja', 'znaczenie'], [
  ['<code>assertEquals(0.3, wynik, 0.0001)</code>', 'przechodzi, gdy |0.3 − wynik| ≤ 0.0001'],
  ['<code>assertEquals(4.33, Oceny.srednia(t), 0.01)</code>', 'średnia z dokładnością do setnych'],
  ['<code>assertEquals(12.3, Oceny.cenaBrutto(10), 0.001)</code>', 'kwota zaokrąglona do groszy'],
])}
${PRE(JT('szkola', 'OcenyTest', [['srednia_trzyOceny_zwraca433', 'double wynik = Oceny.srednia(new int[] {4, 4, 5});\nassertEquals(4.33, wynik, 0.01);']]))}
${EXAM('w zadaniach z pieniędzmi lub średnimi używaj delty, np. <code>0.001</code> albo <code>0.01</code>. W prawdziwych systemach finansowych pieniądze trzyma się w <code>BigDecimal</code> albo w groszach (<code>int</code>/<code>long</code>).')}`,
      `<p><code>double</code> numbers are stored in binary, so some fractions are only approximate:</p>
${PRE('System.out.println(0.1 + 0.2);   // 0.30000000000000004')}
<p>That is why <code>assertEquals(0.3, 0.1 + 0.2)</code> is <b>red</b>: <code>expected: &lt;0.3&gt; but was: &lt;0.30000000000000004&gt;</code>. For <code>double</code> pass a third argument – the <b>delta</b>, i.e. the allowed difference:</p>
${TABLE(['assertion', 'meaning'], [
  ['<code>assertEquals(0.3, result, 0.0001)</code>', 'passes when |0.3 − result| ≤ 0.0001'],
  ['<code>assertEquals(4.33, Oceny.srednia(t), 0.01)</code>', 'the average to two decimal places'],
  ['<code>assertEquals(12.3, Oceny.cenaBrutto(10), 0.001)</code>', 'an amount rounded to grosze'],
])}
${PRE(JT('szkola', 'OcenyTest', [['srednia_trzyOceny_zwraca433', 'double wynik = Oceny.srednia(new int[] {4, 4, 5});\nassertEquals(4.33, wynik, 0.01);']]))}
${EXAM('in tasks with money or averages use a delta, e.g. <code>0.001</code> or <code>0.01</code>. Real financial systems keep money in <code>BigDecimal</code> or in grosze (<code>int</code>/<code>long</code>).')}`),
      ex: [
        EX(OC([['suma_bezDelty', 'assertEquals(0.3, 0.1 + 0.2);'], ['suma_zDelta', 'assertEquals(0.3, 0.1 + 0.2, 0.0001);'], ['srednia_445', 'assertEquals(4.33, Oceny.srednia(new int[] {4, 4, 5}), 0.01);']]), T('Bez delty porównanie ułamków jest czerwone, z deltą – zielone.', 'Without a delta the fraction comparison is red, with a delta – green.'), { green: false, scene: { s: 'tests' } }),
        EX({ 'Main.java': MAIN('szkola', 'System.out.println(0.1 + 0.2);\nSystem.out.println(Oceny.srednia(new int[] {4, 4, 5}));\nSystem.out.println(Oceny.cenaBrutto(10));'), 'Oceny.java': OCENY }, T('Jak naprawdę wyglądają te liczby.', 'What these numbers really look like.'), { main: 'Main.java' }),
      ],
      tasks: [
        QZ(1, T('Co wypisze <code>System.out.println(0.1 + 0.2);</code>?', 'What does <code>System.out.println(0.1 + 0.2);</code> print?'), ['0.30000000000000004', '0.3', '0.30', '3.0E-1'], T('Ułamki dwójkowe nie przedstawiają dokładnie 0.1 ani 0.2 – wynik jest minimalnie większy od 0.3.', 'Binary fractions cannot represent 0.1 or 0.2 exactly – the result is slightly above 0.3.')),
        QZ(1, T('Co oznacza trzeci argument w <code>assertEquals(4.33, wynik, 0.01)</code>?', 'What does the third argument in <code>assertEquals(4.33, wynik, 0.01)</code> mean?'), [T('dopuszczalną różnicę (deltę)', 'the allowed difference (delta)'), T('liczbę miejsc po przecinku', 'the number of decimal places'), T('komunikat błędu', 'the error message'), T('liczbę powtórzeń testu', 'the number of test repetitions')], T('Delta: test przechodzi, gdy |oczekiwana − rzeczywista| ≤ 0.01.', 'Delta: the test passes when |expected − actual| ≤ 0.01.')),
        QZ(1, T('Który zapis poprawnie porównuje średnią 4.33 z dokładnością do setnych?', 'Which line correctly compares the average 4.33 to two decimal places?'), ['assertEquals(4.33, wynik, 0.01);', 'assertEquals(4.33, wynik);', 'assertTrue(wynik == 4.33);', 'assertEquals(433, wynik);'], T('Średnia (13/3) to 4.333…, więc bez delty test byłby czerwony.', 'The average (13/3) is 4.333…, so without a delta the test would be red.')),
        FILL(1, T('Uzupełnij deltę 0.01 w asercji średniej.', 'Complete the 0.01 delta in the average assertion.'), OC([['srednia_445', 'assertEquals(4.33, Oceny.srednia(new int[] {4, 4, 5}), ___);']]), [['0.01', '0.005']], T('Delta 0.01 (albo mniejsza, np. 0.005) wystarczy, bo 4.333… − 4.33 ≈ 0.0033.', 'A 0.01 delta (or smaller, e.g. 0.005) is enough, because 4.333… − 4.33 ≈ 0.0033.')),
        FILL(1, T('Średnia z ocen 3 i 4. Wpisz oczekiwaną wartość jako liczbę <code>double</code>.', 'The average of grades 3 and 4. Enter the expected value as a <code>double</code>.'), OC([['srednia_3i4', 'assertEquals(___, Oceny.srednia(new int[] {3, 4}), 0.001);']]), [['3.5']], T('(3 + 4) / 2 = 3.5 – w Javie z kropką.', '(3 + 4) / 2 = 3.5 – in Java with a dot.')),
        RES(2, OC([['srednia_5i5', 'assertEquals(5.0, Oceny.srednia(new int[] {5, 5}));'], ['srednia_1i2', 'assertEquals(1.5, Oceny.srednia(new int[] {1, 2}));'], ['srednia_1i1i2', 'assertEquals(1.33, Oceny.srednia(new int[] {1, 1, 2}));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('5.0 i 1.5 są dokładne w dwójkowym zapisie, ale 4/3 = 1.333… ≠ 1.33 – bez delty czerwone.', '5.0 and 1.5 are exact in binary, but 4/3 = 1.333… ≠ 1.33 – red without a delta.')),
        OUT(2, { 'Main.java': MAIN('szkola', 'System.out.println(Oceny.srednia(new int[] {4, 5}));\nSystem.out.println(7 / 2);\nSystem.out.println(7 / 2.0);'), 'Oceny.java': OCENY }, ['4.5\n3\n3.5', '4.5\n3.5\n3.5', '4\n3\n3.5', '4.5\n3.0\n3.5'], T('Średnia rzutuje sumę na <code>double</code>: 4.5. <code>7 / 2</code> na <code>int</code> to 3, a <code>7 / 2.0</code> to 3.5.', 'The average casts the sum to <code>double</code>: 4.5. <code>7 / 2</code> on <code>int</code> is 3, and <code>7 / 2.0</code> is 3.5.')),
        BUG(2, { 'Oceny.java': OCENY.replace('return (double) suma / oceny.length;', 'return suma / oceny.length;'), 'OcenyTest.java': JT('szkola', 'OcenyTest', [['srednia_4i5_zwraca45', 'assertEquals(4.5, Oceny.srednia(new int[] {4, 5}), 0.001);']]) }, 'return suma / oceny.length;', 'return (double) suma / oceny.length;', T('<code>int / int</code> to dzielenie całkowite: 9 / 2 = 4. Trzeba rzutować na <code>double</code> przed dzieleniem.', '<code>int / int</code> is integer division: 9 / 2 = 4. Cast to <code>double</code> before dividing.'), { file: 'Oceny.java', noerr: true }),
        WHICH(2, OC([['cena_10', 'assertEquals(12.3, Oceny.cenaBrutto(10), 0.001);'], ['cena_9_99', 'assertEquals(12.29, Oceny.cenaBrutto(9.99), 0.001);'], ['cena_1', 'assertEquals(1.2, Oceny.cenaBrutto(1), 0.001);']]), ['cena_1()', 'cena_9_99()', '—', 'cena_10(), cena_1()'], T('1 · 1.23 = 1.23 (po zaokrągleniu do groszy), a nie 1.2. 9.99 · 1.23 = 12.2877 → 12.29.', '1 · 1.23 = 1.23 (after rounding to grosze), not 1.2. 9.99 · 1.23 = 12.2877 → 12.29.')),
        TESTS(2, T('Napisz test metody <code>srednia</code> dla ocen 4, 4 i 5 (wynik 4.333…) z deltą 0.01.', 'Write a test of <code>srednia</code> for grades 4, 4 and 5 (result 4.333…) with a 0.01 delta.'),
          { 'Oceny.java': OCENY }, 'OcenyTest.java', JT('szkola', 'OcenyTest', [['srednia_445_zwraca433', '']]),
          JT('szkola', 'OcenyTest', [['srednia_445_zwraca433', 'double wynik = Oceny.srednia(new int[] {4, 4, 5});\nassertEquals(4.33, wynik, 0.01);']]),
          [[T('dzielenie całkowite', 'integer division'), 'return (double) suma / oceny.length;', 'return suma / oceny.length;'], [T('dzieli przez 2', 'divides by 2'), 'return (double) suma / oceny.length;', 'return (double) suma / 2;'], [T('zwraca sumę', 'returns the sum'), 'return (double) suma / oceny.length;', 'return suma;']],
          T('<code>assertEquals(4.33, Oceny.srednia(new int[] {4, 4, 5}), 0.01);</code> – dzielenie całkowite dałoby 4.0.', '<code>assertEquals(4.33, Oceny.srednia(new int[] {4, 4, 5}), 0.01);</code> – integer division would give 4.0.')),
        QZ(3, T('Test <code>assertEquals(12.3, Oceny.cenaBrutto(10))</code> (bez delty) jest zielony. Czy można polegać na takim porównaniu <code>double</code>?', 'The test <code>assertEquals(12.3, Oceny.cenaBrutto(10))</code> (no delta) is green. Can you rely on such a <code>double</code> comparison?'), [T('nie – tu akurat wyszło, ale ułamki bywają przybliżone; bezpieczniej z deltą', 'no – it happened to work here, but fractions can be approximate; a delta is safer'), T('tak, zawsze', 'yes, always'), T('nie, assertEquals nie działa z double', 'no, assertEquals does not work with double'), T('tak, bo metoda zaokrągla do groszy', 'yes, because the method rounds to grosze')], T('Po zaokrągleniu wynik często trafia dokładnie, ale nie zawsze (por. 0.1 + 0.2). Delta chroni przed przypadkowymi czerwonymi testami.', 'After rounding the result often hits exactly, but not always (cf. 0.1 + 0.2). A delta protects against accidental red tests.')),
        TESTS(3, T('Napisz dwa testy <code>cenaBrutto</code>: 10 zł → 12.30 zł, 9.99 zł → 12.29 zł (zaokrąglenie do groszy). Użyj delty 0.001.', 'Write two tests of <code>cenaBrutto</code>: 10 → 12.30, 9.99 → 12.29 (rounding to grosze). Use a 0.001 delta.'),
          { 'Oceny.java': OCENY }, 'OcenyTest.java', JT('szkola', 'OcenyTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('szkola', 'OcenyTest', [['cenaBrutto_10_zwraca1230', 'assertEquals(12.30, Oceny.cenaBrutto(10), 0.001);'], ['cenaBrutto_999_zwraca1229', 'assertEquals(12.29, Oceny.cenaBrutto(9.99), 0.001);']]),
          [[T('bez zaokrąglenia', 'no rounding'), 'return Math.round(netto * 1.23 * 100) / 100.0;', 'return netto * 1.23;'], [T('ucina zamiast zaokrąglać', 'truncates instead of rounding'), 'return Math.round(netto * 1.23 * 100) / 100.0;', 'return Math.floor(netto * 1.23 * 100) / 100.0;'], [T('VAT 22%', '22% VAT'), 'netto * 1.23 * 100', 'netto * 1.22 * 100']],
          T('9.99 · 1.23 = 12.2877: bez zaokrąglenia różnica 0.0023 &gt; 0.001, a obcięcie da 12.28.', '9.99 · 1.23 = 12.2877: without rounding the difference 0.0023 &gt; 0.001, and truncating gives 12.28.'), { min: 2 }),
        OUT(3, { 'Main.java': MAIN('szkola', 'double x = 0.1 + 0.2;\nSystem.out.println(x == 0.3);\nSystem.out.println(Math.abs(x - 0.3) <= 0.0001);') }, ['false\ntrue', 'true\ntrue', 'false\nfalse', 'true\nfalse'], T('<code>==</code> na <code>double</code> zawodzi (0.30000000000000004 ≠ 0.3), a porównanie z deltą – tak jak <code>assertEquals(0.3, x, 0.0001)</code> – działa.', '<code>==</code> on <code>double</code> fails (0.30000000000000004 ≠ 0.3), while a delta comparison – just like <code>assertEquals(0.3, x, 0.0001)</code> – works.')),
        IMPL(3, T('Napisz metodę <code>srednia</code>, która dla pustej tablicy zwraca 0, a w pozostałych przypadkach średnią arytmetyczną.', 'Write <code>srednia</code> that returns 0 for an empty array and the arithmetic mean otherwise.'),
          { 'OcenyTest.java': JT('szkola', 'OcenyTest', [['srednia_pusta_zwraca0', 'assertEquals(0.0, Oceny.srednia(new int[0]), 0.001);'], ['srednia_45_zwraca45', 'assertEquals(4.5, Oceny.srednia(new int[] {4, 5}), 0.001);'], ['srednia_445_zwraca433', 'assertEquals(4.33, Oceny.srednia(new int[] {4, 4, 5}), 0.01);']]) }, 'Oceny.java',
          PK('szkola', 'public class Oceny {\n\n    public static double srednia(int[] oceny) {\n        return 0;\n    }\n}'),
          PK('szkola', 'public class Oceny {\n\n    public static double srednia(int[] oceny) {\n        if (oceny.length == 0) {\n            return 0;\n        }\n        int suma = 0;\n        for (int o : oceny) {\n            suma += o;\n        }\n        return (double) suma / oceny.length;\n    }\n}'),
          T('Najpierw <code>if (oceny.length == 0) return 0;</code>, potem suma w pętli i <code>(double) suma / oceny.length</code>. Bez warunku 0.0 / 0 dałoby <code>NaN</code>.', 'First <code>if (oceny.length == 0) return 0;</code>, then a sum loop and <code>(double) suma / oceny.length</code>. Without the condition 0.0 / 0 would give <code>NaN</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
const DZT = (tests, o) => JT('szkola', 'DziennikTest', tests, o);
const OCT = (tests, o) => JT('szkola', 'OcenyTest', tests, o);
MORE('asercje', 0, [
  TESTS(1, T('Dziennik z <code>@BeforeEach</code> ma 3 uczniów. Napisz testy: na starcie <code>liczba()</code> to 3, a po dopisaniu „Zieliński” – 4.', 'The diary from <code>@BeforeEach</code> has 3 students. Write tests: at the start <code>liczba()</code> is 3, and after adding “Zieliński” – 4.'), { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', DZT([['liczba_naStarcie_3', ''], ['liczba_poDopisaniu_4', '']], DZ_INIT),
    DZT([['liczba_naStarcie_3', 'assertEquals(3, dziennik.liczba());'], ['liczba_poDopisaniu_4', 'dziennik.dopisz("Zieliński");\nassertEquals(4, dziennik.liczba());']], DZ_INIT),
    [[T('dopisz nic nie zapisuje', 'dopisz stores nothing'), 'uczniowie.add(nazwisko);', ';'], [T('liczba zawsze 3', 'liczba always 3'), 'return uczniowie.size();', 'return 3;']],
    T('Najpierw oczekiwana wartość, potem wynik: <code>assertEquals(3, dziennik.liczba());</code>', 'The expected value first, then the result: <code>assertEquals(3, dziennik.liczba());</code>'), { min: 2 }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Dziennik</code> metodę <code>public int ileNa(String poczatek)</code> – ilu uczniów ma nazwisko zaczynające się od podanego tekstu.', 'The tests are ready. Add <code>public int ileNa(String poczatek)</code> to the <code>Dziennik</code> class – how many students have a surname starting with the given text.'), { 'DziennikTest.java': DZT([['ileNa_Now_2', 'assertEquals(2, dziennik.ileNa("Now"));'], ['ileNa_Kow_1', 'assertEquals(1, dziennik.ileNa("Kow"));'], ['ileNa_Zie_0', 'assertEquals(0, dziennik.ileNa("Zie"));'], ['ileNa_pusty_wszyscy', 'assertEquals(3, dziennik.ileNa(""));']], DZ_INIT) }, 'Dziennik.java', DZIENNIK.replace('    public String znajdz', '    // TODO: public int ileNa(String poczatek)\n\n    public String znajdz'), DZIENNIK.replace('    public String znajdz', '    public int ileNa(String poczatek) {\n        int n = 0;\n        for (String u : uczniowie) {\n            if (u.startsWith(poczatek)) {\n                n++;\n            }\n        }\n        return n;\n    }\n\n    public String znajdz'), T('Pętla jak w <code>znajdz</code>, ale zamiast zwracać – licz: <code>if (u.startsWith(poczatek)) n++;</code>', 'A loop like in <code>znajdz</code>, but instead of returning – count: <code>if (u.startsWith(poczatek)) n++;</code>')),
]);
MORE('asercje', 1, [
  TESTS(1, T('Napisz test <code>czyZdal</code> z dwiema asercjami: 100 punktów zalicza, 0 punktów nie zalicza.', 'Write a test of <code>czyZdal</code> with two assertions: 100 points pass, 0 points fail.'), { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', DZT([['czyZdal_100i0', '']]),
    DZT([['czyZdal_100i0', 'assertTrue(Dziennik.czyZdal(100));\nassertFalse(Dziennik.czyZdal(0));']]),
    [[T('zawsze true', 'always true'), 'return punkty >= 50;', 'return true;'], [T('zawsze false', 'always false'), 'return punkty >= 50;', 'return false;'], [T('odwrócony warunek', 'the inverted condition'), 'return punkty >= 50;', 'return punkty <= 50;']],
    T('<code>assertTrue(Dziennik.czyZdal(100));</code> i <code>assertFalse(Dziennik.czyZdal(0));</code>', '<code>assertTrue(Dziennik.czyZdal(100));</code> and <code>assertFalse(Dziennik.czyZdal(0));</code>')),
  TESTS(3, T('Napisz test <code>znajdz</code> (dziennik z <code>@BeforeEach</code>): dla „Now” zwraca <b>pierwszego</b> pasującego (Nowak), a dla „wak” – <code>null</code> (nazwisko ma się <b>zaczynać</b> od tekstu).', 'Write a test of <code>znajdz</code> (the diary from <code>@BeforeEach</code>): for “Now” it returns the <b>first</b> match (Nowak), and for “wak” – <code>null</code> (the surname must <b>start</b> with the text).'), { 'Dziennik.java': DZIENNIK }, 'DziennikTest.java', DZT([['znajdz_pierwszyIPoczatek', '']], DZ_INIT),
    DZT([['znajdz_pierwszyIPoczatek', 'assertEquals("Nowak", dziennik.znajdz("Now"));\nassertNull(dziennik.znajdz("wak"));']], DZ_INIT),
    [[T('zwraca ostatni pasujący', 'returns the last match'), '        for (String u : uczniowie) {\n            if (u.startsWith(poczatek)) {\n                return u;\n            }\n        }\n        return null;', '        String w = null;\n        for (String u : uczniowie) {\n            if (u.startsWith(poczatek)) {\n                w = u;\n            }\n        }\n        return w;'], [T('contains zamiast startsWith', 'contains instead of startsWith'), 'if (u.startsWith(poczatek)) {\n                return u;', 'if (u.contains(poczatek)) {\n                return u;']],
    T('„Now” pasuje do dwóch nazwisk – sprawdzisz, że wynik to pierwsze; „wak” jest w środku nazwiska – wykryje <code>contains</code>.', '“Now” matches two surnames – you check the result is the first; “wak” is inside a surname – it catches <code>contains</code>.')),
]);
MORE('asercje', 2, [
  TESTS(2, T('Napisz testy <code>srednia</code>: oceny {2, 3} → 2.5 i jedna ocena {6} → 6.0 (delta 0.001).', 'Write tests of <code>srednia</code>: grades {2, 3} → 2.5 and one grade {6} → 6.0 (delta 0.001).'), { 'Oceny.java': OCENY }, 'OcenyTest.java', OCT([['srednia_2i3', ''], ['srednia_jednaOcena', '']]),
    OCT([['srednia_2i3', 'assertEquals(2.5, Oceny.srednia(new int[] {2, 3}), 0.001);'], ['srednia_jednaOcena', 'assertEquals(6.0, Oceny.srednia(new int[] {6}), 0.001);']]),
    [[T('dzielenie całkowite', 'integer division'), 'return (double) suma / oceny.length;', 'return suma / oceny.length;'], [T('dzieli przez 2', 'divides by 2'), 'return (double) suma / oceny.length;', 'return (double) suma / 2;']],
    T('Średnia 2.5 wykryje dzielenie całkowite (wyszłoby 2.0), a jedna ocena – dzielenie przez stałą.', 'An average of 2.5 catches integer division (it would be 2.0), and one grade – dividing by a constant.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Oceny</code> metodę <code>public static int ocenaKoncowa(double srednia)</code> – zaokrąglenie średniej do całości (od .5 w górę), ale wynik zawsze w zakresie 1–6.', 'The tests are ready. Add <code>public static int ocenaKoncowa(double srednia)</code> to the <code>Oceny</code> class – the average rounded to a whole number (from .5 up), but the result always in the range 1–6.'), { 'OcenyTest.java': OCT([['ocenaKoncowa_4i5_5', 'assertEquals(5, Oceny.ocenaKoncowa(4.5));'], ['ocenaKoncowa_4i49_4', 'assertEquals(4, Oceny.ocenaKoncowa(4.49));'], ['ocenaKoncowa_6i8_6', 'assertEquals(6, Oceny.ocenaKoncowa(6.8));'], ['ocenaKoncowa_0i2_1', 'assertEquals(1, Oceny.ocenaKoncowa(0.2));']]) }, 'Oceny.java', OCENY.replace('\n}\n', '\n\n    // TODO: public static int ocenaKoncowa(double srednia)\n}\n'), OCENY.replace('\n}\n', '\n\n    public static int ocenaKoncowa(double srednia) {\n        int o = (int) Math.round(srednia);\n        return Math.max(1, Math.min(6, o));\n    }\n}\n'), T('<code>(int) Math.round(srednia)</code>, a potem ogranicz do 1–6: <code>Math.max(1, Math.min(6, o))</code>.', '<code>(int) Math.round(srednia)</code>, then clamp to 1–6: <code>Math.max(1, Math.min(6, o))</code>.')),
]);
