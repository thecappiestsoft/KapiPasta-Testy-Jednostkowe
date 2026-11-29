// Dział 6: Walidacja danych – PESEL, siła hasła, e-mail
const PESEL = PK('walidacja', c`public class Pesel {

    private static final int[] WAGI = {1, 3, 7, 9, 1, 3, 7, 9, 1, 3};

    public static boolean czyPoprawny(String pesel) {
        if (pesel == null || pesel.length() != 11) {
            return false;
        }
        for (char c : pesel.toCharArray()) {
            if (!Character.isDigit(c)) {
                return false;
            }
        }
        int suma = 0;
        for (int i = 0; i < 10; i++) {
            suma += (pesel.charAt(i) - '0') * WAGI[i];
        }
        int kontrolna = (10 - suma % 10) % 10;
        return kontrolna == pesel.charAt(10) - '0';
    }

    // 'K' – kobieta (parzysta 10. cyfra), 'M' – mężczyzna
    public static char plec(String pesel) {
        return (pesel.charAt(9) - '0') % 2 == 0 ? 'K' : 'M';
    }
}`);
const HASLO = PK('walidacja', c`public class Haslo {

    // 1 punkt za: długość >= 8, wielką literę, małą literę, cyfrę, znak specjalny
    public static int sila(String haslo) {
        boolean duza = false, mala = false, cyfra = false, znak = false;
        for (char c : haslo.toCharArray()) {
            if (Character.isUpperCase(c)) {
                duza = true;
            } else if (Character.isLowerCase(c)) {
                mala = true;
            } else if (Character.isDigit(c)) {
                cyfra = true;
            } else {
                znak = true;
            }
        }
        int pkt = 0;
        if (haslo.length() >= 8) pkt++;
        if (duza) pkt++;
        if (mala) pkt++;
        if (cyfra) pkt++;
        if (znak) pkt++;
        return pkt;
    }

    public static boolean czySilne(String haslo) {
        return sila(haslo) == 5;
    }
}`);
const EMAIL = PK('walidacja', c`public class Email {

    public static boolean czyPoprawny(String email) {
        if (email == null || email.isEmpty() || email.contains(" ")) {
            return false;
        }
        int malpa = email.indexOf('@');
        if (malpa <= 0 || malpa != email.lastIndexOf('@')) {
            return false;
        }
        String domena = email.substring(malpa + 1);
        int kropka = domena.lastIndexOf('.');
        return kropka > 0 && kropka < domena.length() - 2;
    }
}`);
const PS = (tests, o) => ({ 'Pesel.java': PESEL, 'PeselTest.java': JT('walidacja', 'PeselTest', tests, o) });
const HS = (tests, o) => ({ 'Haslo.java': HASLO, 'HasloTest.java': JT('walidacja', 'HasloTest', tests, o) });
const EM = (tests, o) => ({ 'Email.java': EMAIL, 'EmailTest.java': JT('walidacja', 'EmailTest', tests, o) });

CH({
  id: 'walidacja',
  icon: { strazak: '🪪', fotograf: '🔐', nauczyciel: '📋' },
  name: { neutral: T('Walidacja danych', 'Data validation'), strazak: T('Sprawdzanie zgłoszeń', 'Checking the reports'), fotograf: T('Weryfikacja klientów studia', 'Verifying studio clients'), nauczyciel: T('Sprawdzanie danych uczniów', 'Checking student data') },
  topic: T('PESEL (suma kontrolna, płeć), siła hasła, format adresu e-mail', 'PESEL (checksum, sex), password strength, e-mail format'),
  outcomes: T('Testuje funkcje walidujące na danych poprawnych i na każdym rodzaju błędnych danych z osobna.', 'Tests validation functions on valid data and on each kind of invalid data separately.'),
  lessons: [
    {
      id: 'java-pesel', title: T('PESEL – suma kontrolna', 'PESEL – the checksum'),
      theory: T(`<p>PESEL ma 11 cyfr. Ostatnia to <b>cyfra kontrolna</b>: mnożymy 10 pierwszych cyfr przez wagi <code>1 3 7 9 1 3 7 9 1 3</code>, sumujemy, a kontrolna to <code>(10 − suma % 10) % 10</code>. Dziesiąta cyfra mówi o płci: parzysta – kobieta, nieparzysta – mężczyzna.</p>
${PRE(PESEL)}
<p>Funkcja walidująca ma wiele „dróg do <code>false</code>” – każdą testuj <b>osobno</b>, inaczej nie wiesz, który warunek działa:</p>
${TABLE(['przypadek', 'przykład', 'oczekiwany'], [
  ['poprawny', '<code>44051401359</code>', 'true'],
  ['zła cyfra kontrolna', '<code>44051401358</code>', 'false'],
  ['za krótki / za długi', '<code>4405140135</code>', 'false'],
  ['litera w środku', '<code>4405140135A</code>', 'false'],
  ['<code>null</code>, pusty napis', '<code>null</code>, <code>""</code>', 'false'],
  ['kontrolna równa 0', '<code>99123100980</code>', 'true'],
])}
<p>Cyfrę ze znaku zamieniasz na liczbę przez <code>c - '0'</code> (kod znaku minus kod zera). <code>plec</code> zwraca <code>char</code>, więc porównujesz <code>assertEquals('K', Pesel.plec(…))</code> – w apostrofach.</p>
${EXAM('na egzaminie często jest funkcja „sprawdź PESEL” albo „ustal płeć z PESEL”. Testy z danymi poprawnymi i z każdym typem błędu to minimum.')}`,
      `<p>A PESEL has 11 digits. The last one is the <b>check digit</b>: multiply the first 10 digits by the weights <code>1 3 7 9 1 3 7 9 1 3</code>, sum them, and the check digit is <code>(10 − sum % 10) % 10</code>. The tenth digit gives the sex: even – female, odd – male.</p>
${PRE(PESEL)}
<p>A validation function has many “roads to <code>false</code>” – test each one <b>separately</b>, otherwise you do not know which condition works:</p>
${TABLE(['case', 'example', 'expected'], [
  ['valid', '<code>44051401359</code>', 'true'],
  ['wrong check digit', '<code>44051401358</code>', 'false'],
  ['too short / too long', '<code>4405140135</code>', 'false'],
  ['a letter inside', '<code>4405140135A</code>', 'false'],
  ['<code>null</code>, empty string', '<code>null</code>, <code>""</code>', 'false'],
  ['check digit 0', '<code>99123100980</code>', 'true'],
])}
<p>You turn a digit character into a number with <code>c - '0'</code> (the character code minus the code of zero). <code>plec</code> returns a <code>char</code>, so compare <code>assertEquals('K', Pesel.plec(…))</code> – in single quotes.</p>
${EXAM('the exam often has a function “check a PESEL” or “find the sex from a PESEL”. Tests with valid data and with each type of error are the minimum.')}`),
      ex: [
        EX(PS([['czyPoprawny_poprawny_true', 'assertTrue(Pesel.czyPoprawny("44051401359"));'], ['czyPoprawny_zlaKontrolna_false', 'assertFalse(Pesel.czyPoprawny("44051401358"));'], ['czyPoprawny_zaKrotki_false', 'assertFalse(Pesel.czyPoprawny("4405140135"));'], ['czyPoprawny_null_false', 'assertFalse(Pesel.czyPoprawny(null));'], ['plec_kobieta', "assertEquals('K', Pesel.plec(\"02070803628\"));"]]), T('Jeden poprawny PESEL, trzy rodzaje błędów i płeć.', 'One valid PESEL, three kinds of errors and the sex.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która cyfra PESEL decyduje o płci?', 'Which PESEL digit determines the sex?'), [T('dziesiąta', 'the tenth'), T('pierwsza', 'the first'), T('ostatnia (kontrolna)', 'the last (check digit)'), T('piąta', 'the fifth')], T('10. cyfra: parzysta – kobieta, nieparzysta – mężczyzna. Ostatnia (11.) to kontrolna.', 'The 10th digit: even – female, odd – male. The last (11th) is the check digit.')),
        QZ(1, T('Ile wynosi <code>\'7\' - \'0\'</code> w Javie?', 'What is <code>\'7\' - \'0\'</code> in Java?'), ['7', '55', '"7"', T('błąd kompilacji', 'a compile error')], T('Znaki to liczby (kody): kod 7 to 55, kod 0 to 48, różnica 7.', 'Characters are numbers (codes): the code of 7 is 55, of 0 is 48, the difference is 7.')),
        QZ(1, T('Dlaczego każdy rodzaj błędnego PESEL testujemy w osobnym teście?', 'Why do we test each kind of invalid PESEL in a separate test?'), [T('żeby wiedzieć, który warunek walidacji działa', 'to know which validation condition works'), T('bo JUnit pozwala na jedną asercję w teście', 'because JUnit allows one assertion per test'), T('bo testy działają wtedy szybciej', 'because the tests run faster'), T('nie trzeba – wystarczy jeden test', 'no need – one test is enough')], T('Gdy jeden test sprawdza kilka błędów, zielony wynik może pochodzić z dowolnego warunku – inne mogą być zepsute.', 'When one test checks several errors, a green result can come from any condition – the others may be broken.')),
        FILL(1, T('Uzupełnij asercję: zła cyfra kontrolna daje <code>false</code>.', 'Complete the assertion: a wrong check digit gives <code>false</code>.'), PS([['czyPoprawny_zlaKontrolna', '___(Pesel.czyPoprawny("44051401358"));']]), ['assertFalse'], T('<code>assertFalse(Pesel.czyPoprawny("44051401358"));</code>', '<code>assertFalse(Pesel.czyPoprawny("44051401358"));</code>')),
        FILL(1, T('Uzupełnij oczekiwaną płeć dla PESEL 44051401359 (10. cyfra to 5).', 'Complete the expected sex for PESEL 44051401359 (the 10th digit is 5).'), PS([['plec_mezczyzna', 'assertEquals(___, Pesel.plec("44051401359"));']]), [["'M'"]], T("5 jest nieparzyste – mężczyzna: <code>'M'</code> (w apostrofach, bo to <code>char</code>).", "5 is odd – male: <code>'M'</code> (single quotes, because it is a <code>char</code>).")),
        RES(2, PS([['poprawny', 'assertTrue(Pesel.czyPoprawny("44051401359"));'], ['kontrolnaZero', 'assertTrue(Pesel.czyPoprawny("99123100980"));'], ['zaDlugi', 'assertFalse(Pesel.czyPoprawny("440514013591"));'], ['pusty', 'assertTrue(Pesel.czyPoprawny(""));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Pusty napis ma długość 0 ≠ 11 – metoda zwraca <code>false</code>, a test oczekuje <code>true</code>.', 'The empty string has length 0 ≠ 11 – the method returns <code>false</code>, but the test expects <code>true</code>.')),
        WHICH(2, PS([['plec_02070803628', "assertEquals('K', Pesel.plec(\"02070803628\"));"], ['plec_85123101243', "assertEquals('M', Pesel.plec(\"85123101243\"));"], ['plec_44051401359', "assertEquals('M', Pesel.plec(\"44051401359\"));"]]), ['plec_85123101243()', 'plec_02070803628()', '—', 'plec_44051401359(), plec_85123101243()'], T('W 85123101243 dziesiąta cyfra to 4 (parzysta) – to kobieta.', 'In 85123101243 the tenth digit is 4 (even) – female.')),
        BUG(2, { 'Pesel.java': PESEL.replace('int kontrolna = (10 - suma % 10) % 10;', 'int kontrolna = 10 - suma % 10;'), 'PeselTest.java': JT('walidacja', 'PeselTest', [['poprawny_true', 'assertTrue(Pesel.czyPoprawny("44051401359"));'], ['kontrolnaZero_true', 'assertTrue(Pesel.czyPoprawny("99123100980"));']]) }, 'int kontrolna = 10 - suma % 10;', 'int kontrolna = (10 - suma % 10) % 10;', T('Gdy <code>suma % 10 == 0</code>, wyrażenie <code>10 - 0</code> daje 10, a cyfra kontrolna musi być 0. Brakuje końcowego <code>% 10</code>.', 'When <code>suma % 10 == 0</code>, <code>10 - 0</code> gives 10, but the check digit must be 0. The final <code>% 10</code> is missing.'), { file: 'Pesel.java', noerr: true }),
        BUG(2, { 'Pesel.java': PESEL.replace('if (pesel == null || pesel.length() != 11) {', 'if (pesel.length() != 11) {'), 'PeselTest.java': JT('walidacja', 'PeselTest', [['poprawny_true', 'assertTrue(Pesel.czyPoprawny("44051401359"));'], ['null_false', 'assertFalse(Pesel.czyPoprawny(null));']]) }, 'if (pesel.length() != 11) {', 'if (pesel == null || pesel.length() != 11) {', T('Dla <code>null</code> wywołanie <code>pesel.length()</code> rzuca <code>NullPointerException</code>. Sprawdzenie <code>pesel == null</code> musi być pierwsze (operator <code>||</code> nie sprawdzi już drugiej części).', 'For <code>null</code>, <code>pesel.length()</code> throws <code>NullPointerException</code>. The <code>pesel == null</code> check must come first (<code>||</code> then skips the second part).'), { file: 'Pesel.java' }),
        TESTS(2, T('Napisz testy <code>czyPoprawny</code>: poprawny PESEL, zła cyfra kontrolna i litera w środku (44051401Q59) – każdy osobno.', 'Write tests of <code>czyPoprawny</code>: a valid PESEL, a wrong check digit and a letter inside (44051401Q59) – each separately.'),
          { 'Pesel.java': PESEL }, 'PeselTest.java', JT('walidacja', 'PeselTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('walidacja', 'PeselTest', [['poprawny_true', 'assertTrue(Pesel.czyPoprawny("44051401359"));'], ['zlaKontrolna_false', 'assertFalse(Pesel.czyPoprawny("44051401358"));'], ['litera_false', 'assertFalse(Pesel.czyPoprawny("44051401Q59"));']]),
          [[T('nie sprawdza cyfry kontrolnej', 'does not check the check digit'), "return kontrolna == pesel.charAt(10) - '0';", 'return true;'], [T('nie sprawdza liter', 'does not check letters'), 'if (!Character.isDigit(c)) {', 'if (c == \' \') {'], [T('zawsze false', 'always false'), "return kontrolna == pesel.charAt(10) - '0';", 'return false;']],
          T('Trzy osobne testy, po jednym na każdą drogę: <code>true</code> dla 44051401359, <code>false</code> dla 44051401358 i dla 44051401Q59. Uwaga: litera na końcu (4405140135A) odpadłaby już na cyfrze kontrolnej – „Q” na 9. pozycji akurat nie psuje sumy, więc tylko sprawdzenie liter ją wykryje.', 'Three separate tests, one per road: <code>true</code> for 44051401359, <code>false</code> for 44051401358 and for 44051401Q59. Note: a letter at the end (4405140135A) would already fail on the check digit – a “Q” at position 9 happens not to break the sum, so only the letter check catches it.'), { min: 3 }),
        IMPL(3, T('Napisz metodę <code>plec(String pesel)</code> zwracającą <code>\'K\'</code> albo <code>\'M\'</code>.', 'Write <code>plec(String pesel)</code> returning <code>\'K\'</code> or <code>\'M\'</code>.'),
          { 'PeselTest.java': JT('walidacja', 'PeselTest', [['plec_K', "assertEquals('K', Pesel.plec(\"02070803628\"));"], ['plec_K2', "assertEquals('K', Pesel.plec(\"85123101243\"));"], ['plec_M', "assertEquals('M', Pesel.plec(\"44051401359\"));"]]) }, 'Pesel.java',
          PK('walidacja', "public class Pesel {\n\n    public static char plec(String pesel) {\n        return '?';\n    }\n}"), PK('walidacja', "public class Pesel {\n\n    public static char plec(String pesel) {\n        return (pesel.charAt(9) - '0') % 2 == 0 ? 'K' : 'M';\n    }\n}"),
          T("Dziesiąta cyfra ma indeks 9: <code>(pesel.charAt(9) - '0') % 2 == 0 ? 'K' : 'M'</code>.", "The tenth digit has index 9: <code>(pesel.charAt(9) - '0') % 2 == 0 ? 'K' : 'M'</code>.")),
        TESTS(3, T('Napisz testy <code>czyPoprawny</code> dla krańców: <code>null</code>, pusty napis i PESEL z cyfrą kontrolną 0 (99123100980).', 'Write tests of <code>czyPoprawny</code> for the edges: <code>null</code>, an empty string and a PESEL with check digit 0 (99123100980).'),
          { 'Pesel.java': PESEL }, 'PeselTest.java', JT('walidacja', 'PeselTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('walidacja', 'PeselTest', [['null_false', 'assertFalse(Pesel.czyPoprawny(null));'], ['pusty_false', 'assertFalse(Pesel.czyPoprawny(""));'], ['kontrolnaZero_true', 'assertTrue(Pesel.czyPoprawny("99123100980"));']]),
          [[T('brak % 10 przy kontrolnej', 'no % 10 in the check digit'), 'int kontrolna = (10 - suma % 10) % 10;', 'int kontrolna = 10 - suma % 10;'], [T('null przepuszczany dalej', 'null passed through'), 'if (pesel == null || pesel.length() != 11) {', 'if (pesel != null && pesel.length() != 11) {'], [T('pusty uznany za poprawny', 'empty treated as valid'), 'if (pesel == null || pesel.length() != 11) {', 'if (pesel == null || (pesel.length() != 11 && !pesel.isEmpty())) {']],
          T('<code>assertFalse(Pesel.czyPoprawny(null))</code>, <code>assertFalse(Pesel.czyPoprawny(""))</code>, <code>assertTrue(Pesel.czyPoprawny("99123100980"))</code>.', '<code>assertFalse(Pesel.czyPoprawny(null))</code>, <code>assertFalse(Pesel.czyPoprawny(""))</code>, <code>assertTrue(Pesel.czyPoprawny("99123100980"))</code>.'), { min: 3 }),
        QZ(3, T('Test <code>assertFalse(Pesel.czyPoprawny("abc"))</code> jest zielony. Który warunek na pewno został sprawdzony?', 'The test <code>assertFalse(Pesel.czyPoprawny("abc"))</code> is green. Which condition was certainly checked?'), [T('długość różna od 11', 'length other than 11'), T('litery w napisie', 'letters in the string'), T('cyfra kontrolna', 'the check digit'), T('wszystkie naraz', 'all of them at once')], T('„abc” odpada już na długości – sprawdzenie liter i sumy w ogóle się nie wykona. Do testu liter potrzebny napis 11-znakowy z literą.', '“abc” fails on the length already – the letter and checksum checks never run. To test letters you need an 11-character string with a letter.')),
      ],
    },
    {
      id: 'java-haslo', title: T('Siła hasła', 'Password strength'),
      theory: T(`<p>Funkcja <code>sila</code> przyznaje po punkcie za: długość ≥ 8, wielką literę, małą literę, cyfrę i znak specjalny. Hasło jest silne przy 5 punktach.</p>
${PRE(HASLO)}
<p>Najlepsze testy zmieniają <b>jedną cechę naraz</b> – startujesz z hasła silnego i usuwasz po jednym elemencie:</p>
${TABLE(['hasło', 'czego brak', 'sila'], [
  ['<code>Kapi2026!</code>', '—', '5'],
  ['<code>kapi2026!</code>', 'wielkiej litery', '4'],
  ['<code>KAPI2026!</code>', 'małej litery', '4'],
  ['<code>Kapibara!</code>', 'cyfry', '4'],
  ['<code>Kapi2026a</code>', 'znaku specjalnego', '4'],
  ['<code>Ka2!</code>', 'długości (4 &lt; 8)', '4'],
])}
${TIP('hasło „1234567” jest testem wielu cech naraz – jeśli wynik się nie zgadza, nie wiesz, która część kodu zawiodła.')}`,
      `<p>The <code>sila</code> function gives a point each for: length ≥ 8, an upper-case letter, a lower-case letter, a digit and a special character. A password is strong with 5 points.</p>
${PRE(HASLO)}
<p>The best tests change <b>one feature at a time</b> – start from a strong password and remove one element at a time:</p>
${TABLE(['password', 'what is missing', 'sila'], [
  ['<code>Kapi2026!</code>', '—', '5'],
  ['<code>kapi2026!</code>', 'an upper-case letter', '4'],
  ['<code>KAPI2026!</code>', 'a lower-case letter', '4'],
  ['<code>Kapibara!</code>', 'a digit', '4'],
  ['<code>Kapi2026a</code>', 'a special character', '4'],
  ['<code>Ka2!</code>', 'length (4 &lt; 8)', '4'],
])}
${TIP('the password “1234567” tests many features at once – if the result is wrong, you do not know which part of the code failed.')}`),
      ex: [
        EX(HS([['sila_wszystko_5', 'assertEquals(5, Haslo.sila("Kapi2026!"));'], ['sila_bezWielkiej_4', 'assertEquals(4, Haslo.sila("kapi2026!"));'], ['sila_bezCyfry_4', 'assertEquals(4, Haslo.sila("Kapibara!"));'], ['czySilne_krotkie_false', 'assertFalse(Haslo.czySilne("Ka2!"));']]), T('Hasło silne i trzy wersje z jedną brakującą cechą.', 'A strong password and three versions with one missing feature.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile punktów dostanie hasło <code>Kapi2026!</code>?', 'How many points does <code>Kapi2026!</code> get?'), ['5', '4', '3', '9'], T('9 znaków, wielka K, małe litery, cyfry i „!” – komplet.', '9 characters, a capital K, lower-case letters, digits and “!” – full marks.')),
        QZ(1, T('Która metoda sprawdza, czy znak jest wielką literą?', 'Which method checks whether a character is an upper-case letter?'), ['Character.isUpperCase(c)', 'c.isUpper()', 'String.isUpper(c)', 'Character.toUpperCase(c)'], T('<code>Character.isUpperCase</code> zwraca <code>boolean</code>. <code>toUpperCase</code> zamienia znak.', '<code>Character.isUpperCase</code> returns a <code>boolean</code>. <code>toUpperCase</code> converts the character.')),
        QZ(1, T('Które hasło najlepiej sprawdza <b>tylko</b> punkt za cyfrę?', 'Which password best checks <b>only</b> the digit point?'), ['Kapibara!', '1234', 'kapibara', 'K!'], T('„Kapibara!” ma wszystko poza cyfrą – zmienia się jedna cecha.', '“Kapibara!” has everything but a digit – one feature changes.')),
        FILL(1, T('Wpisz oczekiwaną siłę hasła bez znaku specjalnego.', 'Enter the expected strength of a password without a special character.'), HS([['sila_bezZnaku', 'assertEquals(___, Haslo.sila("Kapi2026a"));']]), ['4'], T('Brakuje tylko znaku specjalnego: 5 − 1 = 4.', 'Only the special character is missing: 5 − 1 = 4.')),
        FILL(1, T('Uzupełnij asercję: krótkie hasło nie jest silne.', 'Complete the assertion: a short password is not strong.'), HS([['czySilne_krotkie', '___(Haslo.czySilne("Ka2!"));']]), ['assertFalse'], T('<code>assertFalse(Haslo.czySilne("Ka2!"));</code>', '<code>assertFalse(Haslo.czySilne("Ka2!"));</code>')),
        RES(2, HS([['sila_samaCyfra', 'assertEquals(1, Haslo.sila("7"));'], ['sila_spacja', 'assertEquals(2, Haslo.sila("a b"));'], ['sila_osiemMalych', 'assertEquals(1, Haslo.sila("kapibara"));'], ['sila_pusta', 'assertEquals(0, Haslo.sila(""));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„kapibara” ma 8 znaków i małe litery – 2 punkty, nie 1. Spacja liczy się jako znak specjalny.', '“kapibara” has 8 characters and lower-case letters – 2 points, not 1. A space counts as a special character.')),
        WHICH(2, HS([['sila_KAPI', 'assertEquals(4, Haslo.sila("KAPI2026!"));'], ['sila_polskaLitera', 'assertEquals(5, Haslo.sila("Żółw2026!"));'], ['sila_tylkoZnaki', 'assertEquals(2, Haslo.sila("!!!!!!!!"));']]), ['—', 'sila_polskaLitera()', 'sila_tylkoZnaki()', 'sila_KAPI(), sila_tylkoZnaki()'], T('<code>Character.isUpperCase</code> uznaje „Ż” za wielką literę, a 8 wykrzykników to długość + znak = 2.', '<code>Character.isUpperCase</code> treats “Ż” as upper case, and 8 exclamation marks give length + special = 2.')),
        BUG(2, { 'Haslo.java': HASLO.replace('if (haslo.length() >= 8) pkt++;', 'if (haslo.length() > 8) pkt++;'), 'HasloTest.java': JT('walidacja', 'HasloTest', [['sila_osiemZnakow_5', 'assertEquals(5, Haslo.sila("Kapi202!"));']]) }, 'if (haslo.length() > 8) pkt++;', 'if (haslo.length() >= 8) pkt++;', T('Warunek mówi „co najmniej 8”, czyli <code>&gt;= 8</code>. „Kapi202!” ma dokładnie 8 znaków.', 'The rule says “at least 8”, i.e. <code>&gt;= 8</code>. “Kapi202!” has exactly 8 characters.'), { file: 'Haslo.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('walidacja', 'for (String h : new String[] {"abc", "Abc12345", "Abc12345?"}) {\n    System.out.println(h + " -> " + Haslo.sila(h) + " " + Haslo.czySilne(h));\n}'), 'Haslo.java': HASLO }, ['abc -> 1 false\nAbc12345 -> 4 false\nAbc12345? -> 5 true', 'abc -> 0 false\nAbc12345 -> 4 false\nAbc12345? -> 5 true', 'abc -> 1 false\nAbc12345 -> 5 true\nAbc12345? -> 5 true', 'abc -> 1 false\nAbc12345 -> 3 false\nAbc12345? -> 4 false'], T('„abc” – tylko małe litery (1). „Abc12345” – bez znaku specjalnego (4). „Abc12345?” – komplet.', '“abc” – only lower case (1). “Abc12345” – no special character (4). “Abc12345?” – full.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz testy <code>sila</code>: hasło z kompletem (5) oraz wersje bez wielkiej litery i bez cyfry (po 4).', 'Write tests of <code>sila</code>: a full password (5) and versions without an upper-case letter and without a digit (4 each).'),
          { 'Haslo.java': HASLO }, 'HasloTest.java', JT('walidacja', 'HasloTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('walidacja', 'HasloTest', [['sila_komplet_5', 'assertEquals(5, Haslo.sila("Kapi2026!"));'], ['sila_bezWielkiej_4', 'assertEquals(4, Haslo.sila("kapi2026!"));'], ['sila_bezCyfry_4', 'assertEquals(4, Haslo.sila("Kapibara!"));']]),
          [[T('nie liczy wielkich liter', 'does not count upper case'), 'if (duza) pkt++;', ';'], [T('cyfra liczona jako znak', 'a digit counted as special'), '            } else if (Character.isDigit(c)) {\n                cyfra = true;\n', ''], [T('wielka litera liczona podwójnie', 'upper case counted twice'), 'if (duza) pkt++;', 'if (duza) pkt += 2;']],
          T('Komplet (5) wykrywa pominięcie albo podwójne liczenie, a wersje „bez jednej cechy” – mylenie kategorii.', 'The full one (5) catches skipping or double counting, the “one missing” versions – mixed-up categories.'), { min: 3 }),
        IMPL(3, T('Napisz <code>czySilne</code>: hasło silne ma wszystkie 5 punktów i <b>nie zawiera spacji</b>.', 'Write <code>czySilne</code>: a strong password has all 5 points and <b>contains no spaces</b>.'),
          { 'HasloTest.java': JT('walidacja', 'HasloTest', [['silne_tak', 'assertTrue(Haslo.czySilne("Kapi2026!"));'], ['silne_zSpacja', 'assertFalse(Haslo.czySilne("Kapi 2026"));'], ['silne_bezCyfry', 'assertFalse(Haslo.czySilne("Kapibara!"));'], ['silne_krotkie', 'assertFalse(Haslo.czySilne("Ka2!"));']]) }, 'Haslo.java',
          HASLO.replace('return sila(haslo) == 5;', 'return false;'), HASLO.replace('return sila(haslo) == 5;', 'return sila(haslo) == 5 && !haslo.contains(" ");'),
          T('<code>return sila(haslo) == 5 &amp;&amp; !haslo.contains(" ");</code> – spacja daje punkt „znak specjalny”, więc trzeba ją wykluczyć osobno.', '<code>return sila(haslo) == 5 &amp;&amp; !haslo.contains(" ");</code> – a space earns the “special character” point, so it must be excluded separately.')),
        QZ(3, T('Test <code>assertEquals(2, Haslo.sila("1234567"))</code> jest czerwony (wynik 1). Ile cech hasła ten test sprawdza naraz?', 'The test <code>assertEquals(2, Haslo.sila("1234567"))</code> is red (result 1). How many password features does this test check at once?'), [T('wszystkie pięć', 'all five'), T('tylko cyfrę', 'only the digit'), T('tylko długość', 'only the length'), T('żadnej', 'none')], T('Wynik zależy od każdej z pięciu cech. Autor testu pomylił się co do długości (7 &lt; 8) – takie testy trudno czytać.', 'The result depends on each of the five features. The test author was wrong about the length (7 &lt; 8) – such tests are hard to read.')),
        TESTS(3, T('Napisz testy granicy długości: 7 znaków (bez punktu) i 8 znaków (z punktem) – oba z kompletem pozostałych cech.', 'Write length boundary tests: 7 characters (no point) and 8 characters (with the point) – both with all other features.'),
          { 'Haslo.java': HASLO }, 'HasloTest.java', JT('walidacja', 'HasloTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('walidacja', 'HasloTest', [['sila_7znakow_4', 'assertEquals(4, Haslo.sila("Kapi20!"));'], ['sila_8znakow_5', 'assertEquals(5, Haslo.sila("Kapi202!"));']]),
          [[T('próg > 8', 'threshold > 8'), 'if (haslo.length() >= 8) pkt++;', 'if (haslo.length() > 8) pkt++;'], [T('próg >= 7', 'threshold >= 7'), 'if (haslo.length() >= 8) pkt++;', 'if (haslo.length() >= 7) pkt++;']],
          T('Dwa hasła różniące się jednym znakiem: „Kapi20!” (7) → 4, „Kapi202!” (8) → 5.', 'Two passwords differing by one character: “Kapi20!” (7) → 4, “Kapi202!” (8) → 5.'), { min: 2 }),
      ],
    },
    {
      id: 'java-email', title: T('Format adresu e-mail', 'E-mail address format'),
      theory: T(`<p>Prosta walidacja e-maila: bez spacji, dokładnie jedna <code>@</code> (nie na początku), a w domenie kropka, po której są co najmniej 2 znaki.</p>
${PRE(EMAIL)}
${TABLE(['adres', 'wynik', 'dlaczego'], [
  ['<code>kapi@zoo.pl</code>', 'true', 'poprawny'],
  ['<code>kapizoo.pl</code>', 'false', 'brak @'],
  ['<code>@zoo.pl</code>', 'false', '@ na początku'],
  ['<code>ka@pi@zoo.pl</code>', 'false', 'dwie @'],
  ['<code>kapi@zoo</code>', 'false', 'brak kropki w domenie'],
  ['<code>kapi@zoo.p</code>', 'false', 'za krótka końcówka'],
  ['<code>ka pi@zoo.pl</code>', 'false', 'spacja'],
])}
${TIP('w prawdziwych projektach adresy sprawdza się wyrażeniem regularnym (<code>email.matches("…")</code>) albo biblioteką – ale testy wyglądają tak samo: po jednym przypadku na każdy rodzaj błędu.')}`,
      `<p>Simple e-mail validation: no spaces, exactly one <code>@</code> (not at the start), and in the domain a dot followed by at least 2 characters.</p>
${PRE(EMAIL)}
${TABLE(['address', 'result', 'why'], [
  ['<code>kapi@zoo.pl</code>', 'true', 'valid'],
  ['<code>kapizoo.pl</code>', 'false', 'no @'],
  ['<code>@zoo.pl</code>', 'false', '@ at the start'],
  ['<code>ka@pi@zoo.pl</code>', 'false', 'two @'],
  ['<code>kapi@zoo</code>', 'false', 'no dot in the domain'],
  ['<code>kapi@zoo.p</code>', 'false', 'ending too short'],
  ['<code>ka pi@zoo.pl</code>', 'false', 'a space'],
])}
${TIP('real projects check addresses with a regular expression (<code>email.matches("…")</code>) or a library – but the tests look the same: one case per kind of error.')}`),
      ex: [
        EX(EM([['poprawny', 'assertTrue(Email.czyPoprawny("kapi@zoo.pl"));'], ['brakMalpy', 'assertFalse(Email.czyPoprawny("kapizoo.pl"));'], ['dwieMalpy', 'assertFalse(Email.czyPoprawny("ka@pi@zoo.pl"));'], ['brakKropki', 'assertFalse(Email.czyPoprawny("kapi@zoo"));']]), T('Poprawny adres i trzy rodzaje błędów.', 'A valid address and three kinds of errors.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Który adres jest poprawny według metody <code>czyPoprawny</code>?', 'Which address is valid according to <code>czyPoprawny</code>?'), ['ola@szkola.edu.pl', 'ola@szkola', '@szkola.pl', 'ola szkola@pl.pl'], T('Jedna @, kropka w domenie i końcówka „pl” (2 znaki).', 'One @, a dot in the domain and the “pl” ending (2 characters).')),
        QZ(1, T('Co zwraca <code>"kapi@zoo.pl".indexOf(\'@\')</code>?', 'What does <code>"kapi@zoo.pl".indexOf(\'@\')</code> return?'), ['4', '5', '-1', '0'], T('Indeksy od 0: k=0, a=1, p=2, i=3, @=4.', 'Indices from 0: k=0, a=1, p=2, i=3, @=4.')),
        QZ(1, T('Dlaczego metoda porównuje <code>indexOf(\'@\')</code> z <code>lastIndexOf(\'@\')</code>?', 'Why does the method compare <code>indexOf(\'@\')</code> with <code>lastIndexOf(\'@\')</code>?'), [T('żeby wykryć więcej niż jedną małpę', 'to detect more than one @'), T('żeby znaleźć kropkę', 'to find the dot'), T('żeby sprawdzić długość', 'to check the length'), T('żeby odrzucić spacje', 'to reject spaces')], T('Gdy pierwsze i ostatnie wystąpienie się różnią, @ jest co najmniej dwa razy.', 'When the first and last occurrences differ, @ appears at least twice.')),
        FILL(1, T('Uzupełnij asercję dla adresu ze spacją.', 'Complete the assertion for an address with a space.'), EM([['spacja_false', '___(Email.czyPoprawny("ka pi@zoo.pl"));']]), ['assertFalse'], T('Spacja = adres niepoprawny: <code>assertFalse</code>.', 'A space = invalid address: <code>assertFalse</code>.')),
        FILL(1, T('Wpisz adres testujący brak kropki w domenie (bez spacji, z jedną @).', 'Enter an address testing a missing dot in the domain (no spaces, one @).'), EM([['brakKropki', 'assertFalse(Email.czyPoprawny("___"));']]), [['kapi@zoo', 'a@b', 'ola@szkola', 'jan@kowalski', 'test@test']], T('Np. <code>kapi@zoo</code> – domena „zoo” nie ma kropki.', 'E.g. <code>kapi@zoo</code> – the “zoo” domain has no dot.'), { run: false }),
        RES(2, EM([['koncowka2', 'assertTrue(Email.czyPoprawny("a@b.pl"));'], ['koncowka1', 'assertFalse(Email.czyPoprawny("a@b.p"));'], ['kropkaPrzedMalpa', 'assertFalse(Email.czyPoprawny("a.b@pl"));'], ['malpaNaKoncu', 'assertTrue(Email.czyPoprawny("kapi@"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„kapi@” ma pustą domenę – brak kropki, wynik <code>false</code>, a test oczekuje <code>true</code>.', '“kapi@” has an empty domain – no dot, result <code>false</code>, but the test expects <code>true</code>.')),
        WHICH(2, EM([['pusty', 'assertFalse(Email.czyPoprawny(""));'], ['nullAdres', 'assertFalse(Email.czyPoprawny(null));'], ['wielkieLitery', 'assertFalse(Email.czyPoprawny("KAPI@ZOO.PL"));']]), ['wielkieLitery()', 'nullAdres()', '—', 'pusty(), wielkieLitery()'], T('Metoda nie sprawdza wielkości liter – „KAPI@ZOO.PL” jest dla niej poprawny.', 'The method does not check letter case – “KAPI@ZOO.PL” is valid for it.')),
        BUG(2, { 'Email.java': EMAIL.replace('if (malpa <= 0 || malpa != email.lastIndexOf(\'@\')) {', 'if (malpa < 0 || malpa != email.lastIndexOf(\'@\')) {'), 'EmailTest.java': JT('walidacja', 'EmailTest', [['poprawny', 'assertTrue(Email.czyPoprawny("kapi@zoo.pl"));'], ['malpaNaPoczatku', 'assertFalse(Email.czyPoprawny("@zoo.pl"));']]) }, "if (malpa < 0 || malpa != email.lastIndexOf('@')) {", "if (malpa <= 0 || malpa != email.lastIndexOf('@')) {", T('@ na indeksie 0 oznacza pustą nazwę użytkownika. Warunek <code>&lt; 0</code> wyklucza tylko brak @, potrzebne <code>&lt;= 0</code>.', '@ at index 0 means an empty user name. The <code>&lt; 0</code> condition excludes only a missing @; you need <code>&lt;= 0</code>.'), { file: 'Email.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('walidacja', 'String e = "ola@szkola.pl";\nint m = e.indexOf(\'@\');\nSystem.out.println(e.substring(0, m));\nSystem.out.println(e.substring(m + 1));') }, ['ola\nszkola.pl', 'ola@\nszkola.pl', 'ola\n@szkola.pl', 'o\nszkola.pl'], T('<code>substring(0, m)</code> – do @ bez niej, <code>substring(m + 1)</code> – za @.', '<code>substring(0, m)</code> – up to @ without it, <code>substring(m + 1)</code> – after @.')),
        TESTS(2, T('Napisz testy: poprawny adres, adres z dwiema @ i adres z @ na początku.', 'Write tests: a valid address, one with two @ and one with @ at the start.'),
          { 'Email.java': EMAIL }, 'EmailTest.java', JT('walidacja', 'EmailTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('walidacja', 'EmailTest', [['poprawny_true', 'assertTrue(Email.czyPoprawny("kapi@zoo.pl"));'], ['dwieMalpy_false', 'assertFalse(Email.czyPoprawny("ka@pi@zoo.pl"));'], ['malpaNaPoczatku_false', 'assertFalse(Email.czyPoprawny("@zoo.pl"));']]),
          [[T('nie wykrywa dwóch @', 'does not detect two @'), "if (malpa <= 0 || malpa != email.lastIndexOf('@')) {", 'if (malpa <= 0) {'], [T('przepuszcza @ na początku', 'allows @ at the start'), "if (malpa <= 0 || malpa != email.lastIndexOf('@')) {", "if (malpa < 0 || malpa != email.lastIndexOf('@')) {"], [T('zawsze false', 'always false'), 'return kropka > 0 && kropka < domena.length() - 2;', 'return false;']],
          T('Jeden test na każdą regułę: poprawny (true), dwie @ (false), @ na początku (false).', 'One test per rule: valid (true), two @ (false), @ at the start (false).'), { min: 3 }),
        IMPL(3, T('Napisz <code>czyPoprawny</code> według reguł z teorii (bez spacji, jedna @ nie na początku, kropka w domenie z końcówką ≥ 2 znaki).', 'Write <code>czyPoprawny</code> following the rules from the theory (no spaces, one @ not at the start, a dot in the domain with an ending ≥ 2 characters).'),
          { 'EmailTest.java': JT('walidacja', 'EmailTest', [['poprawny', 'assertTrue(Email.czyPoprawny("kapi@zoo.pl"));'], ['poddomena', 'assertTrue(Email.czyPoprawny("ola@szkola.edu.pl"));'], ['nullAdres', 'assertFalse(Email.czyPoprawny(null));'], ['spacja', 'assertFalse(Email.czyPoprawny("ka pi@zoo.pl"));'], ['dwieMalpy', 'assertFalse(Email.czyPoprawny("a@b@zoo.pl"));'], ['naPoczatku', 'assertFalse(Email.czyPoprawny("@zoo.pl"));'], ['brakKropki', 'assertFalse(Email.czyPoprawny("kapi@zoo"));'], ['krotkaKoncowka', 'assertFalse(Email.czyPoprawny("kapi@zoo.p"));']]) }, 'Email.java',
          PK('walidacja', 'public class Email {\n\n    public static boolean czyPoprawny(String email) {\n        return false;\n    }\n}'), EMAIL,
          T('Po kolei: <code>null</code>/pusty/spacja → false; <code>indexOf(\'@\')</code> &gt; 0 i równy <code>lastIndexOf</code>; w <code>substring(malpa + 1)</code> ostatnia kropka &gt; 0 i co najmniej 2 znaki za nią.', 'In order: <code>null</code>/empty/space → false; <code>indexOf(\'@\')</code> &gt; 0 and equal to <code>lastIndexOf</code>; in <code>substring(malpa + 1)</code> the last dot &gt; 0 with at least 2 characters after it.')),
        TESTS(3, T('Napisz testy końcówki domeny: „kapi@zoo.pl” (true), „kapi@zoo.p” (false) i „kapi@.pl” (false – kropka na początku domeny).', 'Write domain-ending tests: “kapi@zoo.pl” (true), “kapi@zoo.p” (false) and “kapi@.pl” (false – a dot at the start of the domain).'),
          { 'Email.java': EMAIL }, 'EmailTest.java', JT('walidacja', 'EmailTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('walidacja', 'EmailTest', [['koncowka2_true', 'assertTrue(Email.czyPoprawny("kapi@zoo.pl"));'], ['koncowka1_false', 'assertFalse(Email.czyPoprawny("kapi@zoo.p"));'], ['kropkaNaPoczatkuDomeny_false', 'assertFalse(Email.czyPoprawny("kapi@.pl"));']]),
          [[T('końcówka ≥ 1 znak', 'ending ≥ 1 character'), 'kropka < domena.length() - 2', 'kropka < domena.length() - 1'], [T('kropka może być pierwsza', 'the dot may be first'), 'return kropka > 0 &&', 'return kropka >= 0 &&'], [T('końcówka ≥ 3 znaki', 'ending ≥ 3 characters'), 'kropka < domena.length() - 2', 'kropka < domena.length() - 3']],
          T('Każdy z trzech adresów leży tuż przy jednej granicy warunku <code>kropka &gt; 0 &amp;&amp; kropka &lt; domena.length() - 2</code>.', 'Each of the three addresses sits right at one boundary of <code>kropka &gt; 0 &amp;&amp; kropka &lt; domena.length() - 2</code>.'), { min: 3 }),
        RES(3, EM([['dwieKropki', 'assertTrue(Email.czyPoprawny("kapi@zoo..pl"));'], ['kropkaPrzedMalpa', 'assertTrue(Email.czyPoprawny("kapi.@zoo.pl"));'], ['kropkaNaKoncu', 'assertFalse(Email.czyPoprawny("kapi@zoo.pl."));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie zielone – ale dwa pierwsze testy pokazują, że metoda przepuszcza dziwne adresy („zoo..pl”, „kapi.@”). Zielony test nie znaczy, że walidacja jest dobra: testy opisują, jak kod <b>działa</b>.', 'All green – but the first two tests show that the method lets odd addresses through (“zoo..pl”, “kapi.@”). A green test does not mean the validation is good: tests describe how the code <b>behaves</b>.')),
        QZ(3, T('Do <code>czyPoprawny</code> trafia <code>null</code>. Co by się stało, gdyby pierwszy warunek miał postać <code>email.isEmpty() || email == null</code>?', '<code>czyPoprawny</code> receives <code>null</code>. What would happen if the first condition were <code>email.isEmpty() || email == null</code>?'), ['NullPointerException', T('zwróci false', 'returns false'), T('zwróci true', 'returns true'), T('błąd kompilacji', 'a compile error')], T('<code>||</code> sprawdza od lewej: <code>null.isEmpty()</code> rzuca NPE, zanim dojdzie do <code>email == null</code>. Kolejność ma znaczenie.', '<code>||</code> evaluates from the left: <code>null.isEmpty()</code> throws NPE before reaching <code>email == null</code>. The order matters.')),
      ],
    },
  ],
});

// zadania praktyczne
const PST = (tests, o) => JT('walidacja', 'PeselTest', tests, o);
const HST = (tests, o) => JT('walidacja', 'HasloTest', tests, o);
const EMT = (tests, o) => JT('walidacja', 'EmailTest', tests, o);
MORE('walidacja', 0, [
  TESTS(1, T('Napisz testy długości PESEL-u: 10 cyfr ("4405140135") i 12 cyfr ("440514013590") – oba niepoprawne.', 'Write tests of the PESEL length: 10 digits ("4405140135") and 12 digits ("440514013590") – both invalid.'), { 'Pesel.java': PESEL }, 'PeselTest.java', PST([['czyPoprawny_10cyfr_false', ''], ['czyPoprawny_12cyfr_false', '']]),
    PST([['czyPoprawny_10cyfr_false', 'assertFalse(Pesel.czyPoprawny("4405140135"));'], ['czyPoprawny_12cyfr_false', 'assertFalse(Pesel.czyPoprawny("440514013590"));']]),
    [[T('przyjmuje dłuższe', 'accepts longer ones'), 'pesel.length() != 11', 'pesel.length() < 11'], [T('przyjmuje krótsze', 'accepts shorter ones'), 'pesel.length() != 11', 'pesel.length() > 11']],
    T('Długość tuż poniżej i tuż powyżej 11 znaków.', 'A length just below and just above 11 characters.'), { min: 2 }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Pesel</code> metodę <code>public static int rok(String pesel)</code> – rok urodzenia: cyfry 1–2 to końcówka roku, a miesiąc 01–12 oznacza lata 1900–1999, miesiąc 21–32 – lata 2000–2099.', 'The tests are ready. Add <code>public static int rok(String pesel)</code> to the <code>Pesel</code> class – the birth year: digits 1–2 are the end of the year, and month 01–12 means 1900–1999, month 21–32 – 2000–2099.'), { 'PeselTest.java': PST([['rok_1944', 'assertEquals(1944, Pesel.rok("44051401359"));'], ['rok_2002', 'assertEquals(2002, Pesel.rok("02270803628"));'], ['rok_1999', 'assertEquals(1999, Pesel.rok("99121512345"));'], ['rok_2000', 'assertEquals(2000, Pesel.rok("00210112345"));']]) }, 'Pesel.java', PESEL.replace('\n}\n', '\n\n    // TODO: public static int rok(String pesel)\n}\n'), PESEL.replace('\n}\n', '\n\n    public static int rok(String pesel) {\n        int rr = Integer.parseInt(pesel.substring(0, 2));\n        int mm = Integer.parseInt(pesel.substring(2, 4));\n        return (mm > 20 ? 2000 : 1900) + rr;\n    }\n}\n'), T('<code>Integer.parseInt(pesel.substring(0, 2))</code> to końcówka roku, <code>substring(2, 4)</code> – miesiąc. Miesiąc &gt; 20 → 2000 + rr, inaczej 1900 + rr.', '<code>Integer.parseInt(pesel.substring(0, 2))</code> is the end of the year, <code>substring(2, 4)</code> – the month. Month &gt; 20 → 2000 + rr, otherwise 1900 + rr.')),
]);
MORE('walidacja', 1, [
  TESTS(1, T('Napisz testy <code>sila</code>: "abc" ma 1 punkt (tylko małe litery), a pusty napis – 0.', 'Write tests of <code>sila</code>: "abc" has 1 point (only lowercase letters), and an empty string – 0.'), { 'Haslo.java': HASLO }, 'HasloTest.java', HST([['sila_abc_zwraca1', ''], ['sila_pusty_zwraca0', '']]),
    HST([['sila_abc_zwraca1', 'assertEquals(1, Haslo.sila("abc"));'], ['sila_pusty_zwraca0', 'assertEquals(0, Haslo.sila(""));']]),
    [[T('punkty od 1', 'points from 1'), 'int pkt = 0;', 'int pkt = 1;'], [T('punkt za długość zawsze', 'the length point always'), 'if (haslo.length() >= 8) pkt++;', 'if (haslo.length() >= 0) pkt++;'], [T('pusty to znak specjalny', 'empty is a special character'), 'boolean duza = false, mala = false, cyfra = false, znak = false;', 'boolean duza = false, mala = false, cyfra = false, znak = true;']],
    T('Dwa testy: krótkie hasło z jednej klasy znaków i pusty napis.', 'Two tests: a short password from one class of characters and an empty string.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Haslo</code> metodę <code>public static String opis(String haslo)</code>: "słabe" dla 0–2 punktów, "średnie" dla 3–4, "silne" dla 5.', 'The tests are ready. Add <code>public static String opis(String haslo)</code> to the <code>Haslo</code> class: "słabe" for 0–2 points, "średnie" for 3–4, "silne" for 5.'), { 'HasloTest.java': HST([['opis_2_slabe', 'assertEquals("słabe", Haslo.opis("abcdefgh"));'], ['opis_3_srednie', 'assertEquals("średnie", Haslo.opis("Abcdefgh"));'], ['opis_4_srednie', 'assertEquals("średnie", Haslo.opis("Abcdefg1"));'], ['opis_5_silne', 'assertEquals("silne", Haslo.opis("Abcdef1!"));'], ['opis_0_slabe', 'assertEquals("słabe", Haslo.opis(""));']]) }, 'Haslo.java', HASLO.replace('\n}\n', '\n\n    // TODO: public static String opis(String haslo)\n}\n'), HASLO.replace('\n}\n', '\n\n    public static String opis(String haslo) {\n        int p = sila(haslo);\n        if (p == 5) {\n            return "silne";\n        }\n        if (p >= 3) {\n            return "średnie";\n        }\n        return "słabe";\n    }\n}\n'), T('Policz raz <code>int p = sila(haslo);</code> i sprawdzaj progi od najwyższego.', 'Compute <code>int p = sila(haslo);</code> once and check the thresholds from the highest.')),
]);
MORE('walidacja', 2, [
  TESTS(2, T('Napisz testy: adres ze spacją ("ka pi@zoo.pl") i <code>null</code> – oba niepoprawne (bez wyjątku).', 'Write tests: an address with a space ("ka pi@zoo.pl") and <code>null</code> – both invalid (without an exception).'), { 'Email.java': EMAIL }, 'EmailTest.java', EMT([['czyPoprawny_zeSpacja_false', ''], ['czyPoprawny_null_false', '']]),
    EMT([['czyPoprawny_zeSpacja_false', 'assertFalse(Email.czyPoprawny("ka pi@zoo.pl"));'], ['czyPoprawny_null_false', 'assertFalse(Email.czyPoprawny(null));']]),
    [[T('nie sprawdza spacji', 'does not check spaces'), ' || email.contains(" ")', ''], [T('nie sprawdza null', 'does not check null'), 'email == null || ', '']],
    T('<code>assertFalse(Email.czyPoprawny(null));</code> – gdyby metoda nie sprawdzała null, test skończyłby się NullPointerException.', '<code>assertFalse(Email.czyPoprawny(null));</code> – if the method did not check null, the test would end with a NullPointerException.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Email</code> metodę <code>public static String domena(String email)</code> – tekst po @ małymi literami; dla niepoprawnego adresu rzuca <code>IllegalArgumentException</code>.', 'The tests are ready. Add <code>public static String domena(String email)</code> to the <code>Email</code> class – the text after @ in lowercase; for an invalid address it throws <code>IllegalArgumentException</code>.'), { 'EmailTest.java': EMT([['domena_zwykla', 'assertEquals("zoo.pl", Email.domena("kapi@zoo.pl"));'], ['domena_wielkieLitery', 'assertEquals("zoo.pl", Email.domena("Kapi@ZOO.pl"));'], ['domena_niepoprawny_rzuca', 'assertThrows(IllegalArgumentException.class, () -> Email.domena("kapi.zoo.pl"));']]) }, 'Email.java', EMAIL.replace('\n}\n', '\n\n    // TODO: public static String domena(String email)\n}\n'), EMAIL.replace('\n}\n', '\n\n    public static String domena(String email) {\n        if (!czyPoprawny(email)) {\n            throw new IllegalArgumentException("Niepoprawny adres: " + email);\n        }\n        return email.substring(email.indexOf(\'@\') + 1).toLowerCase();\n    }\n}\n'), T('Najpierw <code>if (!czyPoprawny(email)) throw new IllegalArgumentException(…);</code>, potem <code>email.substring(email.indexOf(\'@\') + 1).toLowerCase()</code>.', 'First <code>if (!czyPoprawny(email)) throw new IllegalArgumentException(…);</code>, then <code>email.substring(email.indexOf(\'@\') + 1).toLowerCase()</code>.')),
]);
