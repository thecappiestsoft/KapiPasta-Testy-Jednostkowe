// Dział 6: Walidacja danych – PESEL, siła hasła, e-mail
const PESEL = NSC('Walidacja', c`public static class Pesel
{
    private static readonly int[] Wagi = { 1, 3, 7, 9, 1, 3, 7, 9, 1, 3 };

    public static bool CzyPoprawny(string pesel)
    {
        if (pesel == null || pesel.Length != 11)
        {
            return false;
        }
        foreach (char c in pesel)
        {
            if (!char.IsDigit(c))
            {
                return false;
            }
        }
        int suma = 0;
        for (int i = 0; i < 10; i++)
        {
            suma += (pesel[i] - '0') * Wagi[i];
        }
        int kontrolna = (10 - suma % 10) % 10;
        return kontrolna == pesel[10] - '0';
    }

    // 'K' – kobieta (parzysta 10. cyfra), 'M' – mężczyzna
    public static char Plec(string pesel)
    {
        return (pesel[9] - '0') % 2 == 0 ? 'K' : 'M';
    }
}`);
const HASLO = NSC('Walidacja', c`public static class Haslo
{
    // 1 punkt za: długość >= 8, wielką literę, małą literę, cyfrę, znak specjalny
    public static int Sila(string haslo)
    {
        bool duza = false, mala = false, cyfra = false, znak = false;
        foreach (char c in haslo)
        {
            if (char.IsUpper(c)) duza = true;
            else if (char.IsLower(c)) mala = true;
            else if (char.IsDigit(c)) cyfra = true;
            else znak = true;
        }
        int pkt = 0;
        if (haslo.Length >= 8) pkt++;
        if (duza) pkt++;
        if (mala) pkt++;
        if (cyfra) pkt++;
        if (znak) pkt++;
        return pkt;
    }

    public static bool CzySilne(string haslo)
    {
        return Sila(haslo) == 5;
    }
}`);
const EMAIL = NSC('Walidacja', c`public static class Email
{
    public static bool CzyPoprawny(string email)
    {
        if (string.IsNullOrEmpty(email) || email.Contains(' '))
        {
            return false;
        }
        int malpa = email.IndexOf('@');
        if (malpa <= 0 || malpa != email.LastIndexOf('@'))
        {
            return false;
        }
        string domena = email.Substring(malpa + 1);
        int kropka = domena.LastIndexOf('.');
        return kropka > 0 && kropka < domena.Length - 2;
    }
}`);
const PS = (tests, o) => ({ 'Pesel.cs': PESEL, 'PeselTests.cs': MST('Walidacja', 'PeselTests', tests, o) });
const HS = (tests, o) => ({ 'Haslo.cs': HASLO, 'HasloTests.cs': MST('Walidacja', 'HasloTests', tests, o) });
const EM = (tests, o) => ({ 'Email.cs': EMAIL, 'EmailTests.cs': MST('Walidacja', 'EmailTests', tests, o) });

CH({
  id: 'walidacja',
  icon: { strazak: '🪪', fotograf: '🔐', nauczyciel: '📋' },
  name: { neutral: T('Walidacja danych', 'Data validation'), strazak: T('Sprawdzanie zgłoszeń', 'Checking the reports'), fotograf: T('Weryfikacja klientów studia', 'Verifying studio clients'), nauczyciel: T('Sprawdzanie danych ucznia', 'Checking student data') },
  topic: T('PESEL (suma kontrolna, płeć), siła hasła, format adresu e-mail', 'PESEL (checksum, sex), password strength, e-mail format'),
  outcomes: T('Testuje funkcje walidujące na danych poprawnych i na każdym rodzaju błędnych danych z osobna.', 'Tests validation functions on valid data and on each kind of invalid data separately.'),
  lessons: [
    {
      id: 'cs-pesel', title: T('PESEL – suma kontrolna', 'PESEL – the checksum'),
      theory: T(`<p>PESEL ma 11 cyfr. Ostatnia to <b>cyfra kontrolna</b>: mnożymy 10 pierwszych cyfr przez wagi <code>1 3 7 9 1 3 7 9 1 3</code>, sumujemy, a kontrolna = <code>(10 − suma % 10) % 10</code>. Dziesiąta cyfra mówi o płci: parzysta – kobieta, nieparzysta – mężczyzna.</p>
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
${EXAM('na egzaminie często jest funkcja „sprawdź PESEL” albo „ustal płeć z PESEL”. Testy z danymi poprawnymi i z każdym typem błędu to minimum.')}`,
      `<p>A PESEL has 11 digits. The last one is the <b>check digit</b>: multiply the first 10 digits by the weights <code>1 3 7 9 1 3 7 9 1 3</code>, sum them, and check = <code>(10 − sum % 10) % 10</code>. The tenth digit tells the sex: even – female, odd – male.</p>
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
${EXAM('the exam often has a “validate PESEL” or “get the sex from PESEL” function. Tests with valid data and with each type of error are the minimum.')}`),
      ex: [
        EX(PS([['CzyPoprawny_Poprawny_True', 'Assert.IsTrue(Pesel.CzyPoprawny("44051401359"));'], ['CzyPoprawny_ZlaKontrolna_False', 'Assert.IsFalse(Pesel.CzyPoprawny("44051401358"));'], ['CzyPoprawny_ZaKrotki_False', 'Assert.IsFalse(Pesel.CzyPoprawny("4405140135"));'], ['CzyPoprawny_Null_False', 'Assert.IsFalse(Pesel.CzyPoprawny(null));'], ['Plec_NieparzystaCyfra_M', "Assert.AreEqual('M', Pesel.Plec(\"44051401359\"));"]]), T('Każdy test sprawdza inną drogę w funkcji.', 'Each test checks a different road through the function.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile cyfr ma poprawny PESEL?', 'How many digits does a valid PESEL have?'), ['11', '10', '9', '12'], T('10 cyfr danych + 1 cyfra kontrolna.', '10 data digits + 1 check digit.')),
        QZ(1, T('Która cyfra PESEL mówi o płci?', 'Which PESEL digit tells the sex?'), [T('dziesiąta', 'the tenth'), T('pierwsza', 'the first'), T('ostatnia', 'the last'), T('piąta', 'the fifth')], T('10. cyfra: parzysta – kobieta, nieparzysta – mężczyzna.', 'The 10th digit: even – female, odd – male.')),
        QZ(1, T('Dlaczego każdy rodzaj błędnych danych testujemy w osobnym teście?', 'Why do we test each kind of invalid data in a separate test?'), [T('żeby wiedzieć, który warunek walidacji działa, a który nie', 'to know which validation condition works and which does not'), T('bo MSTest pozwala na jedną asercję', 'because MSTest allows one assertion'), T('żeby było więcej testów', 'to have more tests'), T('bo tak jest szybciej', 'because it is faster')], T('Gdy wszystkie złe dane są w jednym teście, pierwszy <code>false</code> „zasłania” resztę.', 'When all bad data is in one test, the first <code>false</code> hides the rest.')),
        FILL(1, T('Uzupełnij asercję – PESEL z błędną cyfrą kontrolną.', 'Complete the assertion – a PESEL with a wrong check digit.'), PS([['CzyPoprawny_ZlaKontrolna', 'Assert.___(Pesel.CzyPoprawny("44051401358"));']]), ['IsFalse'], T('Błędny PESEL → <code>false</code> → <code>IsFalse</code>.', 'Invalid PESEL → <code>false</code> → <code>IsFalse</code>.')),
        FILL(1, T('Uzupełnij oczekiwaną płeć (10. cyfra to 2).', 'Complete the expected sex (the 10th digit is 2).'), PS([['Plec_Kobieta', 'Assert.AreEqual(___, Pesel.Plec("02070803628"));']]), [["'K'"]], T('Parzysta → kobieta: <code>\'K\'</code> (znak w apostrofach).', 'Even → female: <code>\'K\'</code> (a char in single quotes).')),
        RES(2, PS([['Poprawny', 'Assert.IsTrue(Pesel.CzyPoprawny("02070803628"));'], ['Litera', 'Assert.IsFalse(Pesel.CzyPoprawny("0207080362X"));'], ['Pusty', 'Assert.IsFalse(Pesel.CzyPoprawny(""));'], ['ZaDlugi', 'Assert.IsTrue(Pesel.CzyPoprawny("020708036280"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('12 cyfr to za dużo – metoda zwraca <code>false</code>, a test oczekuje <code>true</code>.', '12 digits is too many – the method returns <code>false</code>, but the test expects <code>true</code>.')),
        WHICH(2, PS([['Plec_44051401359', "Assert.AreEqual('M', Pesel.Plec(\"44051401359\"));"], ['Plec_85122407104', "Assert.AreEqual('M', Pesel.Plec(\"85122407104\"));"], ['Plec_99123100980', "Assert.AreEqual('K', Pesel.Plec(\"99123100980\"));"]]), ['Plec_85122407104', 'Plec_44051401359', '—', 'Plec_85122407104, Plec_99123100980'], T('W 85122407104 dziesiąta cyfra to 0 – parzysta, więc kobieta.', 'In 85122407104 the tenth digit is 0 – even, so female.')),
        BUG(2, { 'Pesel.cs': PESEL.replace('int kontrolna = (10 - suma % 10) % 10;', 'int kontrolna = 10 - suma % 10;'), 'PeselTests.cs': MST('Walidacja', 'PeselTests', [['Poprawny_44051401359', 'Assert.IsTrue(Pesel.CzyPoprawny("44051401359"));'], ['Poprawny_KontrolnaZero', 'Assert.IsTrue(Pesel.CzyPoprawny("99123100980"));']]) }, 'int kontrolna = 10 - suma % 10;', 'int kontrolna = (10 - suma % 10) % 10;', T('Gdy suma kończy się zerem, wychodzi 10 zamiast 0. Brakuje końcowego <code>% 10</code>.', 'When the sum ends with zero, the result is 10 instead of 0. The final <code>% 10</code> is missing.'), { file: 'Pesel.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>CzyPoprawny</code>: poprawny PESEL i błędny z różnych powodów. Każdy powód w osobnym teście.', 'Write <code>CzyPoprawny</code> tests: a valid PESEL and invalid ones for different reasons. Each reason in its own test.'),
          { 'Pesel.cs': PESEL }, 'PeselTests.cs', MST('Walidacja', 'PeselTests', []),
          MST('Walidacja', 'PeselTests', [['CzyPoprawny_Poprawny_True', 'Assert.IsTrue(Pesel.CzyPoprawny("44051401359"));'], ['CzyPoprawny_ZlaKontrolna_False', 'Assert.IsFalse(Pesel.CzyPoprawny("44051401358"));'], ['CzyPoprawny_ZaKrotki_False', 'Assert.IsFalse(Pesel.CzyPoprawny("4405140135"));'], ['CzyPoprawny_Litera_False', 'Assert.IsFalse(Pesel.CzyPoprawny("4405140135A"));']]),
          [[T('nie sprawdza cyfry kontrolnej', 'does not check the check digit'), 'return kontrolna == pesel[10] - \'0\';', 'return true;'], [T('nie sprawdza długości', 'does not check the length'), 'pesel.Length != 11', 'pesel.Length < 10'], [T('zła waga pierwszej cyfry', 'wrong weight of the first digit'), '{ 1, 3, 7, 9, 1, 3, 7, 9, 1, 3 }', '{ 3, 3, 7, 9, 1, 3, 7, 9, 1, 3 }']],
          T('Cztery przypadki: poprawny, zła kontrolna, za krótki, z literą.', 'Four cases: valid, wrong check digit, too short, with a letter.'), { min: 3 }),
        FILL(2, T('Uzupełnij wzór na cyfrę kontrolną.', 'Complete the check digit formula.'), { 'Pesel.cs': PESEL.replace('int kontrolna = (10 - suma % 10) % 10;', 'int kontrolna = (10 - suma % 10) % ___;'), 'PeselTests.cs': MST('Walidacja', 'PeselTests', [['Poprawny', 'Assert.IsTrue(Pesel.CzyPoprawny("44051401359"));'], ['KontrolnaZero', 'Assert.IsTrue(Pesel.CzyPoprawny("99123100980"));'], ['Zly', 'Assert.IsFalse(Pesel.CzyPoprawny("44051401358"));']]) }, ['10'], T('<code>(10 - suma % 10) % 10</code> – końcowe <code>% 10</code> zamienia 10 na 0.', '<code>(10 - suma % 10) % 10</code> – the final <code>% 10</code> turns 10 into 0.')),
        IMPL(3, T('Napisz metodę <code>Plec(string pesel)</code>: zwraca <code>\'K\'</code> dla parzystej 10. cyfry i <code>\'M\'</code> dla nieparzystej.', 'Write <code>Plec(string pesel)</code>: returns <code>\'K\'</code> for an even 10th digit and <code>\'M\'</code> for an odd one.'),
          { 'PeselTests.cs': MST('Walidacja', 'PeselTests', [['Plec_44051401359_M', "Assert.AreEqual('M', Pesel.Plec(\"44051401359\"));"], ['Plec_02070803628_K', "Assert.AreEqual('K', Pesel.Plec(\"02070803628\"));"], ['Plec_85122407104_K', "Assert.AreEqual('K', Pesel.Plec(\"85122407104\"));"], ['Plec_76091903511_M', "Assert.AreEqual('M', Pesel.Plec(\"76091903511\"));"]]) }, 'Pesel.cs',
          NSC('Walidacja', "public static class Pesel\n{\n    public static char Plec(string pesel)\n    {\n        return '?';\n    }\n}"),
          NSC('Walidacja', "public static class Pesel\n{\n    public static char Plec(string pesel)\n    {\n        int cyfra = pesel[9] - '0';\n        return cyfra % 2 == 0 ? 'K' : 'M';\n    }\n}"),
          T('10. cyfra ma indeks 9: <code>int cyfra = pesel[9] - \'0\';</code>, potem <code>cyfra % 2 == 0 ? \'K\' : \'M\'</code>.', 'The 10th digit has index 9: <code>int cyfra = pesel[9] - \'0\';</code>, then <code>cyfra % 2 == 0 ? \'K\' : \'M\'</code>.')),
        TESTS(3, T('Napisz testy, które wykryją każdą błędną wersję <code>CzyPoprawny</code> – także tę, która myli się tylko przy cyfrze kontrolnej 0.', 'Write tests that catch every buggy version of <code>CzyPoprawny</code> – including the one that is wrong only for check digit 0.'),
          { 'Pesel.cs': PESEL }, 'PeselTests.cs', MST('Walidacja', 'PeselTests', []),
          MST('Walidacja', 'PeselTests', [['CzyPoprawny_Poprawny_True', 'Assert.IsTrue(Pesel.CzyPoprawny("44051401359"));'], ['CzyPoprawny_KontrolnaZero_True', 'Assert.IsTrue(Pesel.CzyPoprawny("99123100980"));'], ['CzyPoprawny_ZlaKontrolna_False', 'Assert.IsFalse(Pesel.CzyPoprawny("44051401358"));'], ['CzyPoprawny_Null_False', 'Assert.IsFalse(Pesel.CzyPoprawny(null));']]),
          [[T('bez końcowego % 10', 'without the final % 10'), 'int kontrolna = (10 - suma % 10) % 10;', 'int kontrolna = 10 - suma % 10;'], [T('null powoduje wyjątek', 'null causes an exception'), 'if (pesel == null || pesel.Length != 11)', 'if (pesel.Length != 11)'], [T('zła waga pierwszej cyfry', 'wrong weight of the first digit'), '{ 1, 3, 7, 9, 1, 3, 7, 9, 1, 3 }', '{ 3, 3, 7, 9, 1, 3, 7, 9, 1, 3 }']],
          T('Potrzebne m.in.: PESEL z kontrolną 0 (np. 99123100980) i <code>null</code>.', 'Needed among others: a PESEL with check digit 0 (e.g. 99123100980) and <code>null</code>.'), { min: 3 }),
        QZ(3, T('Test <code>Assert.IsFalse(Pesel.CzyPoprawny("abc"))</code> przechodzi. Czy to dowodzi, że sprawdzanie cyfr działa?', 'The test <code>Assert.IsFalse(Pesel.CzyPoprawny("abc"))</code> passes. Does it prove that the digit check works?'), [T('nie – "abc" odpada już na długości', 'no – "abc" is rejected already by the length'), T('tak', 'yes'), T('tak, bo to litery', 'yes, because they are letters'), T('nie, bo test jest zły', 'no, because the test is wrong')], T('Żeby sprawdzić warunek cyfr, dane muszą przejść wcześniejsze warunki: 11 znaków z literą, np. "4405140135A".', 'To check the digit condition the data must pass the earlier conditions: 11 characters with a letter, e.g. "4405140135A".')),
      ],
    },
    {
      id: 'cs-haslo', title: T('Siła hasła', 'Password strength'),
      theory: T(`<p>Hasło dostaje punkt za każdą spełnioną regułę: długość ≥ 8, wielka litera, mała litera, cyfra, znak specjalny. Silne = 5 punktów.</p>
${PRE(HASLO)}
<p>Dobre testy zmieniają <b>jedną rzecz naraz</b>: biorą silne hasło i usuwają jeden rodzaj znaków. Wtedy wiesz, że punkt odpadł właśnie za tę regułę.</p>
${TABLE(['hasło', 'czego brakuje', 'Sila'], [
  ['<code>Kapi#2026</code>', '—', '5'],
  ['<code>kapi#2026</code>', 'wielkiej litery', '4'],
  ['<code>Kapi2026</code>', 'znaku specjalnego', '4'],
  ['<code>Ka#2026</code>', 'długości (7 znaków)', '4'],
  ['<code>Kapi#Kapi</code>', 'cyfry', '4'],
])}
${TIP('granica długości: 7 znaków to jeszcze za mało, 8 – już wystarczy. Testuj oba.')}`,
      `<p>A password gets a point for each rule met: length ≥ 8, an upper-case letter, a lower-case letter, a digit, a special character. Strong = 5 points.</p>
${PRE(HASLO)}
<p>Good tests change <b>one thing at a time</b>: take a strong password and remove one kind of character. Then you know the point was lost exactly for that rule.</p>
${TABLE(['password', 'missing', 'Sila'], [
  ['<code>Kapi#2026</code>', '—', '5'],
  ['<code>kapi#2026</code>', 'an upper-case letter', '4'],
  ['<code>Kapi2026</code>', 'a special character', '4'],
  ['<code>Ka#2026</code>', 'length (7 characters)', '4'],
  ['<code>Kapi#Kapi</code>', 'a digit', '4'],
])}
${TIP('the length boundary: 7 characters is still too few, 8 is enough. Test both.')}`),
      ex: [
        EX(HS([['Sila_WszystkieReguly_Zwraca5', 'Assert.AreEqual(5, Haslo.Sila("Kapi#2026"));'], ['Sila_BezWielkiej_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("kapi#2026"));'], ['Sila_Siedem_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("Ka#2026"));'], ['CzySilne_Kapi2026_False', 'Assert.IsFalse(Haslo.CzySilne("Kapi2026"));']]), T('Każdy test usuwa jedną regułę z silnego hasła.', 'Each test removes one rule from a strong password.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile punktów dostanie hasło <code>Kapi#2026</code>?', 'How many points does <code>Kapi#2026</code> get?'), ['5', '4', '3', '9'], T('9 znaków, wielka K, małe litery, cyfry i #: wszystkie reguły.', '9 characters, capital K, lower-case letters, digits and #: all rules.')),
        QZ(1, T('Ile punktów dostanie <code>kapi2026</code>?', 'How many points does <code>kapi2026</code> get?'), ['3', '4', '2', '5'], T('Długość 8, małe litery, cyfry – brak wielkiej litery i znaku specjalnego.', 'Length 8, lower-case letters, digits – no capital and no special character.')),
        QZ(1, T('Jak najlepiej przetestować regułę „co najmniej jedna cyfra”?', 'How best to test the rule “at least one digit”?'), [T('wziąć silne hasło i usunąć z niego tylko cyfry', 'take a strong password and remove only the digits'), T('sprawdzić puste hasło', 'check an empty password'), T('sprawdzić hasło z samych cyfr', 'check a password of digits only'), T('sprawdzić bardzo długie hasło', 'check a very long password')], T('Zmiana jednej rzeczy pokazuje, że punkt odpadł właśnie za cyfrę.', 'Changing one thing shows that the point was lost exactly for the digit.')),
        FILL(1, T('Uzupełnij oczekiwaną siłę hasła bez znaku specjalnego.', 'Complete the expected strength of a password without a special character.'), HS([['Sila_BezZnaku', 'Assert.AreEqual(___, Haslo.Sila("Kapi2026"));']]), ['4'], T('Długość, wielka, mała, cyfra – 4 punkty.', 'Length, capital, lower-case, digit – 4 points.')),
        FILL(1, T('Uzupełnij asercję – <code>Kapi#2026</code> to silne hasło.', 'Complete the assertion – <code>Kapi#2026</code> is a strong password.'), HS([['CzySilne_Kapi', 'Assert.___(Haslo.CzySilne("Kapi#2026"));']]), ['IsTrue'], T('<code>Assert.IsTrue(Haslo.CzySilne("Kapi#2026"));</code>', '<code>Assert.IsTrue(Haslo.CzySilne("Kapi#2026"));</code>')),
        RES(2, HS([['Sila_Pusty', 'Assert.AreEqual(0, Haslo.Sila(""));'], ['Sila_Osiem', 'Assert.AreEqual(1, Haslo.Sila("abcdefgh"));'], ['Sila_Spacja', 'Assert.AreEqual(5, Haslo.Sila("Kapi 2026"));'], ['Sila_Siedem', 'Assert.AreEqual(4, Haslo.Sila("Kapi#26"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('"abcdefgh" ma długość 8 i małe litery – 2 punkty, nie 1. Spacja liczy się jako znak specjalny, więc "Kapi 2026" ma 5, a 7-znakowe "Kapi#26" – 4.', '"abcdefgh" has length 8 and lower-case letters – 2 points, not 1. A space counts as a special character, so "Kapi 2026" has 5, and the 7-character "Kapi#26" – 4.')),
        WHICH(2, HS([['CzySilne_Krotkie', 'Assert.IsFalse(Haslo.CzySilne("K#2a"));'], ['CzySilne_PolskieLitery', 'Assert.IsTrue(Haslo.CzySilne("Żółw#2026"));'], ['CzySilne_BezMalej', 'Assert.IsTrue(Haslo.CzySilne("KAPI#2026"));']]), ['CzySilne_BezMalej', 'CzySilne_PolskieLitery', '—', 'CzySilne_BezMalej, CzySilne_Krotkie'], T('"KAPI#2026" nie ma małej litery – 4 punkty, więc nie jest silne. Polskie litery są literami (Ż – wielka, ółw – małe).', '"KAPI#2026" has no lower-case letter – 4 points, so not strong. Polish letters are letters (Ż – upper, ółw – lower).')),
        BUG(2, { 'Haslo.cs': HASLO.replace('if (haslo.Length >= 8) pkt++;', 'if (haslo.Length > 8) pkt++;'), 'HasloTests.cs': MST('Walidacja', 'HasloTests', [['Sila_Osiem_Silne', 'Assert.AreEqual(5, Haslo.Sila("Kapi#202"));'], ['Sila_Dziewiec_Silne', 'Assert.AreEqual(5, Haslo.Sila("Kapi#2026"));']]) }, 'if (haslo.Length > 8) pkt++;', 'if (haslo.Length >= 8) pkt++;', T('Reguła to „co najmniej 8” – 8 znaków też się liczy, więc <code>&gt;=</code>.', 'The rule is “at least 8” – 8 characters count too, so <code>&gt;=</code>.'), { file: 'Haslo.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Sila</code>: jedno silne hasło (5) i hasła, z których usunięto po jednej regule.', 'Write <code>Sila</code> tests: one strong password (5) and passwords with one rule removed each.'),
          { 'Haslo.cs': HASLO }, 'HasloTests.cs', MST('Walidacja', 'HasloTests', []),
          MST('Walidacja', 'HasloTests', [['Sila_Silne_Zwraca5', 'Assert.AreEqual(5, Haslo.Sila("Kapi#2026"));'], ['Sila_BezWielkiej_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("kapi#2026"));'], ['Sila_BezCyfry_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("Kapi#Kapi"));'], ['Sila_BezZnaku_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("Kapi2026"));']]),
          [[T('wielka litera nie daje punktu', 'a capital gives no point'), 'if (duza) pkt++;', ';'], [T('cyfra nie daje punktu', 'a digit gives no point'), 'if (cyfra) pkt++;', ';'], [T('znak specjalny nie daje punktu', 'a special character gives no point'), 'if (znak) pkt++;', ';']],
          T('Silne hasło = 5, a potem bez wielkiej, bez cyfry, bez znaku – każde po 4.', 'A strong password = 5, then without a capital, without a digit, without a special char – 4 each.'), { min: 3 }),
        FILL(2, T('Uzupełnij hasło o długości dokładnie 8 znaków, które spełnia wszystkie reguły.', 'Complete a password of exactly 8 characters that meets all rules.'), HS([['Sila_Granica8', 'Assert.AreEqual(5, Haslo.Sila("Kapi#20___"));']]), [['2', '6', '1', '0', '3', '4', '5', '7', '8', '9']], T('"Kapi#20" ma 7 znaków – dopisz jedną dowolną cyfrę (np. 2).', '"Kapi#20" has 7 characters – add any one digit (e.g. 2).')),
        IMPL(3, T('Napisz <code>CzySilne(string haslo)</code> – hasło jest silne, gdy ma co najmniej 8 znaków oraz wielką literę, małą literę i cyfrę (znak specjalny nie jest wymagany).', 'Write <code>CzySilne(string haslo)</code> – a password is strong if it has at least 8 characters and a capital, a lower-case letter and a digit (a special character is not required).'),
          { 'HasloTests.cs': MST('Walidacja', 'HasloTests', [['Silne_Kapi2026', 'Assert.IsTrue(Haslo.CzySilne("Kapi2026"));'], ['Slabe_Krotkie', 'Assert.IsFalse(Haslo.CzySilne("Kapi202"));'], ['Slabe_BezWielkiej', 'Assert.IsFalse(Haslo.CzySilne("kapi2026"));'], ['Slabe_BezMalej', 'Assert.IsFalse(Haslo.CzySilne("KAPI2026"));'], ['Slabe_BezCyfry', 'Assert.IsFalse(Haslo.CzySilne("KapiKapi"));']]) }, 'Haslo.cs',
          NSC('Walidacja', 'public static class Haslo\n{\n    public static bool CzySilne(string haslo)\n    {\n        return false;\n    }\n}'),
          NSC('Walidacja', 'public static class Haslo\n{\n    public static bool CzySilne(string haslo)\n    {\n        bool duza = false, mala = false, cyfra = false;\n        foreach (char c in haslo)\n        {\n            if (char.IsUpper(c)) duza = true;\n            if (char.IsLower(c)) mala = true;\n            if (char.IsDigit(c)) cyfra = true;\n        }\n        return haslo.Length >= 8 && duza && mala && cyfra;\n    }\n}'),
          T('Pętla <code>foreach</code> ustawia flagi <code>char.IsUpper</code>, <code>char.IsLower</code>, <code>char.IsDigit</code>; wynik: <code>haslo.Length &gt;= 8 &amp;&amp; duza &amp;&amp; mala &amp;&amp; cyfra</code>.', 'A <code>foreach</code> loop sets flags with <code>char.IsUpper</code>, <code>char.IsLower</code>, <code>char.IsDigit</code>; result: <code>haslo.Length &gt;= 8 &amp;&amp; duza &amp;&amp; mala &amp;&amp; cyfra</code>.')),
        TESTS(3, T('Napisz testy <code>Sila</code>, które wykryją każdą błędną wersję – także zły próg długości.', 'Write <code>Sila</code> tests that catch every buggy version – including a wrong length threshold.'),
          { 'Haslo.cs': HASLO }, 'HasloTests.cs', MST('Walidacja', 'HasloTests', []),
          MST('Walidacja', 'HasloTests', [['Sila_Osiem_Zwraca5', 'Assert.AreEqual(5, Haslo.Sila("Kapi#202"));'], ['Sila_Siedem_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("Kapi#20"));'], ['Sila_BezMalej_Zwraca4', 'Assert.AreEqual(4, Haslo.Sila("KAPI#2026"));']]),
          [[T('próg długości &gt; 8', 'length threshold &gt; 8'), 'haslo.Length >= 8', 'haslo.Length > 8'], [T('próg długości &gt;= 7', 'length threshold &gt;= 7'), 'haslo.Length >= 8', 'haslo.Length >= 7'], [T('mała litera nie daje punktu', 'a lower-case letter gives no point'), 'if (mala) pkt++;', ';']],
          T('Granica długości: hasło z 8 znakami (5 pkt) i z 7 znakami (4 pkt). Plus hasło bez małej litery.', 'Length boundary: a password with 8 characters (5 pts) and with 7 (4 pts). Plus one without a lower-case letter.'), { min: 2 }),
        QZ(3, T('Test <code>Assert.AreEqual(0, Haslo.Sila(""))</code> przechodzi. Co jeszcze warto sprawdzić dla napisu pustego lub <code>null</code>?', 'The test <code>Assert.AreEqual(0, Haslo.Sila(""))</code> passes. What else is worth checking for an empty string or <code>null</code>?'), [T('co się dzieje dla null – teraz poleci NullReferenceException', 'what happens for null – a NullReferenceException is thrown now'), T('nic – pusty napis wystarczy', 'nothing – the empty string is enough'), T('czy hasło ma 0 znaków', 'whether the password has 0 characters'), T('czy test jest zielony', 'whether the test is green')], T('Napis <code>null</code> to inny przypadek niż <code>""</code>. Trzeba ustalić, jak metoda ma się zachować, i to przetestować.', 'A <code>null</code> string is a different case than <code>""</code>. You must decide how the method should behave and test it.')),
      ],
    },
    {
      id: 'cs-email', title: T('Format adresu e-mail', 'E-mail address format'),
      theory: T(`<p>Prosta walidacja adresu e-mail: dokładnie jedna <code>@</code> (nie na początku), bez spacji, w domenie kropka (nie na początku) i co najmniej 2 znaki po ostatniej kropce.</p>
${PRE(EMAIL)}
${TABLE(['adres', 'wynik', 'dlaczego'], [
  ['<code>jan@kapi.pl</code>', 'true', 'poprawny'],
  ['<code>@kapi.pl</code>', 'false', 'nic przed @'],
  ['<code>jan.kapi.pl</code>', 'false', 'brak @'],
  ['<code>jan@@kapi.pl</code>', 'false', 'dwie @'],
  ['<code>jan@kapi</code>', 'false', 'brak kropki w domenie'],
  ['<code>jan@kapi.p</code>', 'false', 'za krótka końcówka'],
  ['<code>jan kowal@kapi.pl</code>', 'false', 'spacja'],
])}
${TIP('w C# znak to <code>\'@\'</code> (apostrofy), a napis – <code>"@"</code> (cudzysłów).')}`,
      `<p>A simple e-mail validation: exactly one <code>@</code> (not at the start), no spaces, a dot in the domain (not at its start) and at least 2 characters after the last dot.</p>
${PRE(EMAIL)}
${TABLE(['address', 'result', 'why'], [
  ['<code>jan@kapi.pl</code>', 'true', 'valid'],
  ['<code>@kapi.pl</code>', 'false', 'nothing before @'],
  ['<code>jan.kapi.pl</code>', 'false', 'no @'],
  ['<code>jan@@kapi.pl</code>', 'false', 'two @'],
  ['<code>jan@kapi</code>', 'false', 'no dot in the domain'],
  ['<code>jan@kapi.p</code>', 'false', 'too short an ending'],
  ['<code>jan kowal@kapi.pl</code>', 'false', 'a space'],
])}
${TIP('in C# a char is <code>\'@\'</code> (single quotes), a string – <code>"@"</code> (double quotes).')}`),
      ex: [
        EX(EM([['CzyPoprawny_JanKapiPl_True', 'Assert.IsTrue(Email.CzyPoprawny("jan@kapi.pl"));'], ['CzyPoprawny_BezMalpy_False', 'Assert.IsFalse(Email.CzyPoprawny("jan.kapi.pl"));'], ['CzyPoprawny_DwieMalpy_False', 'Assert.IsFalse(Email.CzyPoprawny("jan@@kapi.pl"));'], ['CzyPoprawny_KrotkaKoncowka_False', 'Assert.IsFalse(Email.CzyPoprawny("jan@kapi.p"));']]), T('Jeden poprawny adres i trzy różne rodzaje błędów.', 'One valid address and three different kinds of errors.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Który adres jest poprawny według reguł z lekcji?', 'Which address is valid according to the lesson rules?'), ['ola@szkola.edu.pl', '@szkola.pl', 'ola@szkola', 'ola@@szkola.pl'], T('Jedna @, coś przed nią, domena z kropką i końcówką „pl”.', 'One @, something before it, a domain with a dot and the “pl” ending.')),
        QZ(1, T('Dlaczego <code>jan@kapi.p</code> jest niepoprawny?', 'Why is <code>jan@kapi.p</code> invalid?'), [T('po ostatniej kropce jest tylko 1 znak', 'there is only 1 character after the last dot'), T('brak @', 'no @'), T('za krótka nazwa użytkownika', 'the user name is too short'), T('zawiera kropkę', 'it contains a dot')], T('Końcówka domeny musi mieć co najmniej 2 znaki.', 'The domain ending must have at least 2 characters.')),
        QZ(1, T('Co zwraca <code>"jan@kapi.pl".IndexOf(\'@\')</code>?', 'What does <code>"jan@kapi.pl".IndexOf(\'@\')</code> return?'), ['3', '4', '0', '-1'], T('j=0, a=1, n=2, @=3 – indeksy od zera.', 'j=0, a=1, n=2, @=3 – indexes start at zero.')),
        FILL(1, T('Uzupełnij asercję – adres bez @ jest niepoprawny.', 'Complete the assertion – an address without @ is invalid.'), EM([['BezMalpy', 'Assert.___(Email.CzyPoprawny("jan.kapi.pl"));']]), ['IsFalse'], T('<code>Assert.IsFalse(Email.CzyPoprawny("jan.kapi.pl"));</code>', '<code>Assert.IsFalse(Email.CzyPoprawny("jan.kapi.pl"));</code>')),
        FILL(1, T('Uzupełnij znak szukany przez <code>IndexOf</code>.', 'Complete the char searched by <code>IndexOf</code>.'), { 'Email.cs': EMAIL.replace("int malpa = email.IndexOf('@');", "int malpa = email.IndexOf('___');"), 'EmailTests.cs': MST('Walidacja', 'EmailTests', [['Poprawny', 'Assert.IsTrue(Email.CzyPoprawny("jan@kapi.pl"));'], ['BezMalpy', 'Assert.IsFalse(Email.CzyPoprawny("jan.kapi.pl"));'], ['DwieMalpy', 'Assert.IsFalse(Email.CzyPoprawny("jan@@kapi.pl"));']]) }, ['@'], T('Szukamy małpy: <code>email.IndexOf(\'@\')</code>.', 'We look for the at sign: <code>email.IndexOf(\'@\')</code>.')),
        RES(2, EM([['Poprawny', 'Assert.IsTrue(Email.CzyPoprawny("a@b.pl"));'], ['Spacja', 'Assert.IsFalse(Email.CzyPoprawny("jan kowal@kapi.pl"));'], ['KropkaNaPoczatkuDomeny', 'Assert.IsTrue(Email.CzyPoprawny("jan@.pl"));'], ['Null', 'Assert.IsFalse(Email.CzyPoprawny(null));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('"jan@.pl" ma kropkę na początku domeny – metoda zwraca <code>false</code>, a test oczekuje <code>true</code>.', '"jan@.pl" has a dot at the start of the domain – the method returns <code>false</code>, but the test expects <code>true</code>.')),
        WHICH(2, EM([['DwieKropki', 'Assert.IsTrue(Email.CzyPoprawny("ola@szkola.edu.pl"));'], ['DuzeLitery', 'Assert.IsTrue(Email.CzyPoprawny("OLA@KAPI.PL"));'], ['MalpaNaKoncu', 'Assert.IsTrue(Email.CzyPoprawny("ola@"));']]), ['MalpaNaKoncu', 'DwieKropki', '—', 'DuzeLitery, MalpaNaKoncu'], T('"ola@" nie ma domeny – metoda zwraca <code>false</code>.', '"ola@" has no domain – the method returns <code>false</code>.')),
        BUG(2, { 'Email.cs': EMAIL.replace('if (malpa <= 0 || malpa != email.LastIndexOf(\'@\'))', 'if (malpa < 0 || malpa != email.LastIndexOf(\'@\'))'), 'EmailTests.cs': MST('Walidacja', 'EmailTests', [['Poprawny', 'Assert.IsTrue(Email.CzyPoprawny("jan@kapi.pl"));'], ['NicPrzedMalpa', 'Assert.IsFalse(Email.CzyPoprawny("@kapi.pl"));']]) }, "if (malpa < 0 || malpa != email.LastIndexOf('@'))", "if (malpa <= 0 || malpa != email.LastIndexOf('@'))", T('@ na pozycji 0 znaczy „nic przed @”. Warunek musi odrzucać także 0: <code>malpa &lt;= 0</code>.', '@ at position 0 means “nothing before @”. The condition must reject 0 too: <code>malpa &lt;= 0</code>.'), { file: 'Email.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>CzyPoprawny</code>: jeden poprawny adres i trzy niepoprawne (każdy z innego powodu).', 'Write <code>CzyPoprawny</code> tests: one valid address and three invalid ones (each for a different reason).'),
          { 'Email.cs': EMAIL }, 'EmailTests.cs', MST('Walidacja', 'EmailTests', []),
          MST('Walidacja', 'EmailTests', [['Poprawny_True', 'Assert.IsTrue(Email.CzyPoprawny("jan@kapi.pl"));'], ['DwieMalpy_False', 'Assert.IsFalse(Email.CzyPoprawny("jan@@kapi.pl"));'], ['Spacja_False', 'Assert.IsFalse(Email.CzyPoprawny("jan kowal@kapi.pl"));'], ['BezKropki_False', 'Assert.IsFalse(Email.CzyPoprawny("jan@kapi"));']]),
          [[T('dopuszcza dwie @', 'allows two @'), "malpa != email.LastIndexOf('@')", 'false'], [T('dopuszcza spacje', 'allows spaces'), "|| email.Contains(' ')", ''], [T('nie wymaga kropki', 'does not require a dot'), 'return kropka > 0 && kropka < domena.Length - 2;', 'return kropka < domena.Length - 2;']],
          T('Np. poprawny "jan@kapi.pl" oraz "jan@@kapi.pl", "jan kowal@kapi.pl", "jan@kapi".', 'E.g. valid "jan@kapi.pl" and "jan@@kapi.pl", "jan kowal@kapi.pl", "jan@kapi".'), { min: 3 }),
        FILL(2, T('Wpisz adres, który odpada <b>tylko</b> przez za krótką końcówkę domeny.', 'Enter an address that fails <b>only</b> because of a too short domain ending.'), EM([['KrotkaKoncowka', 'Assert.IsFalse(Email.CzyPoprawny("jan@kapi.___"));']]), [['p', 'x', 'c', 'e', 'o', 'a']], T('Jedna litera po kropce, np. <code>jan@kapi.p</code>.', 'One letter after the dot, e.g. <code>jan@kapi.p</code>.'), { run: false }),
        IMPL(3, T('Dokończ <code>CzyPoprawny</code>: po sprawdzeniu @ wytnij domenę i sprawdź kropkę (nie na początku domeny, co najmniej 2 znaki po ostatniej kropce).', 'Finish <code>CzyPoprawny</code>: after checking @ cut out the domain and check the dot (not at the start of the domain, at least 2 characters after the last dot).'),
          { 'EmailTests.cs': MST('Walidacja', 'EmailTests', [['Poprawny', 'Assert.IsTrue(Email.CzyPoprawny("jan@kapi.pl"));'], ['DwieKropki', 'Assert.IsTrue(Email.CzyPoprawny("ola@szkola.edu.pl"));'], ['BezKropki', 'Assert.IsFalse(Email.CzyPoprawny("jan@kapi"));'], ['KropkaNaPoczatku', 'Assert.IsFalse(Email.CzyPoprawny("jan@.pl"));'], ['KrotkaKoncowka', 'Assert.IsFalse(Email.CzyPoprawny("jan@kapi.p"));']]) }, 'Email.cs',
          EMAIL.replace(EMAIL.slice(EMAIL.indexOf('string domena'), EMAIL.indexOf('domena.Length - 2;') + 18), 'return true;'), EMAIL,
          T('<code>string domena = email.Substring(malpa + 1);</code>, <code>int kropka = domena.LastIndexOf(\'.\');</code>, wynik <code>kropka &gt; 0 &amp;&amp; kropka &lt; domena.Length - 2</code>.', '<code>string domena = email.Substring(malpa + 1);</code>, <code>int kropka = domena.LastIndexOf(\'.\');</code>, result <code>kropka &gt; 0 &amp;&amp; kropka &lt; domena.Length - 2</code>.')),
        TESTS(3, T('Napisz testy, które wykryją każdą błędną wersję – zwróć uwagę na granicę długości końcówki (1 znak źle, 2 znaki dobrze).', 'Write tests that catch every buggy version – mind the ending length boundary (1 character wrong, 2 characters fine).'),
          { 'Email.cs': EMAIL }, 'EmailTests.cs', MST('Walidacja', 'EmailTests', []),
          MST('Walidacja', 'EmailTests', [['KoncowkaDwaZnaki_True', 'Assert.IsTrue(Email.CzyPoprawny("jan@kapi.pl"));'], ['KoncowkaJedenZnak_False', 'Assert.IsFalse(Email.CzyPoprawny("jan@kapi.p"));'], ['NicPrzedMalpa_False', 'Assert.IsFalse(Email.CzyPoprawny("@kapi.pl"));'], ['KropkaNaPoczatkuDomeny_False', 'Assert.IsFalse(Email.CzyPoprawny("jan@.pl"));']]),
          [[T('końcówka: wystarczy 1 znak', 'ending: 1 character is enough'), 'kropka < domena.Length - 2', 'kropka < domena.Length - 1'], [T('końcówka: wymaga 3 znaków', 'ending: requires 3 characters'), 'kropka < domena.Length - 2', 'kropka < domena.Length - 3'], [T('dopuszcza @ na początku', 'allows @ at the start'), 'malpa <= 0', 'malpa < 0'], [T('dopuszcza kropkę na początku domeny', 'allows a dot at the domain start'), 'return kropka > 0', 'return kropka >= 0']],
          T('Granica: "jan@kapi.pl" (2 znaki, true) i "jan@kapi.p" (1 znak, false). Do tego "@kapi.pl" i "jan@.pl".', 'Boundary: "jan@kapi.pl" (2 chars, true) and "jan@kapi.p" (1 char, false). Plus "@kapi.pl" and "jan@.pl".'), { min: 3 }),
        QZ(3, T('Dlaczego warto mieć test z adresem <code>null</code>?', 'Why is a test with a <code>null</code> address worth having?'), [T('bez sprawdzenia null metoda rzuciłaby NullReferenceException zamiast zwrócić false', 'without a null check the method would throw NullReferenceException instead of returning false'), T('bo null to poprawny adres', 'because null is a valid address'), T('bo MSTest nie przyjmuje pustych napisów', 'because MSTest does not accept empty strings'), T('nie warto', 'it is not worth it')], T('Dane z formularza mogą nie istnieć. Test z <code>null</code> pilnuje, by walidacja się nie wysypała.', 'Form data may be missing. A <code>null</code> test makes sure validation does not crash.')),
        RES(3, EM([['Poprawny_Krotki', 'Assert.IsTrue(Email.CzyPoprawny("a@b.co"));'], ['Polskie', 'Assert.IsTrue(Email.CzyPoprawny("żółw@kapi.pl"));'], ['KropkaPrzedMalpa', 'Assert.IsTrue(Email.CzyPoprawny("jan.kowal@kapi.pl"));'], ['Pusty', 'Assert.IsTrue(Email.CzyPoprawny(""));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Pusty napis zwraca <code>false</code> (<code>string.IsNullOrEmpty</code>). Pozostałe adresy spełniają proste reguły tej metody.', 'An empty string returns <code>false</code> (<code>string.IsNullOrEmpty</code>). The other addresses meet the simple rules of this method.')),
      ],
    },
  ],
});

// zadania praktyczne
const PSM = (tests, o) => MST('Walidacja', 'PeselTests', tests, o);
const HSM = (tests, o) => MST('Walidacja', 'HasloTests', tests, o);
const EMM = (tests, o) => MST('Walidacja', 'EmailTests', tests, o);
MORE('walidacja', 0, [
  TESTS(1, T('Napisz testy długości PESEL-u: 10 cyfr ("4405140135") i 12 cyfr ("440514013590") – oba niepoprawne.', 'Write tests of the PESEL length: 10 digits ("4405140135") and 12 digits ("440514013590") – both invalid.'), { 'Pesel.cs': PESEL }, 'PeselTests.cs', PSM([['CzyPoprawny_10Cyfr_False', ''], ['CzyPoprawny_12Cyfr_False', '']]),
    PSM([['CzyPoprawny_10Cyfr_False', 'Assert.IsFalse(Pesel.CzyPoprawny("4405140135"));'], ['CzyPoprawny_12Cyfr_False', 'Assert.IsFalse(Pesel.CzyPoprawny("440514013590"));']]),
    [[T('przyjmuje dłuższe', 'accepts longer ones'), 'pesel.Length != 11', 'pesel.Length < 11'], [T('przyjmuje krótsze', 'accepts shorter ones'), 'pesel.Length != 11', 'pesel.Length > 11']],
    T('Długość tuż poniżej i tuż powyżej 11 znaków.', 'A length just below and just above 11 characters.'), { min: 2 }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Pesel</code> metodę <code>public static int Rok(string pesel)</code> – rok urodzenia: cyfry 1–2 to końcówka roku, a miesiąc 01–12 oznacza lata 1900–1999, miesiąc 21–32 – lata 2000–2099.', 'The tests are ready. Add <code>public static int Rok(string pesel)</code> to the <code>Pesel</code> class – the birth year: digits 1–2 are the end of the year, and month 01–12 means 1900–1999, month 21–32 – 2000–2099.'), { 'PeselTests.cs': PSM([['Rok_1944', 'Assert.AreEqual(1944, Pesel.Rok("44051401359"));'], ['Rok_2002', 'Assert.AreEqual(2002, Pesel.Rok("02270803628"));'], ['Rok_1999', 'Assert.AreEqual(1999, Pesel.Rok("99121512345"));'], ['Rok_2000', 'Assert.AreEqual(2000, Pesel.Rok("00210112345"));']]) }, 'Pesel.cs', CSADD(PESEL, '// TODO: public static int Rok(string pesel)'), CSADD(PESEL, 'public static int Rok(string pesel)\n{\n    int rr = int.Parse(pesel.Substring(0, 2));\n    int mm = int.Parse(pesel.Substring(2, 2));\n    return (mm > 20 ? 2000 : 1900) + rr;\n}'), T('<code>int.Parse(pesel.Substring(0, 2))</code> to końcówka roku, <code>Substring(2, 2)</code> – miesiąc (w C# drugi argument to długość!). Miesiąc &gt; 20 → 2000 + rr.', '<code>int.Parse(pesel.Substring(0, 2))</code> is the end of the year, <code>Substring(2, 2)</code> – the month (in C# the second argument is the length!). Month &gt; 20 → 2000 + rr.')),
]);
MORE('walidacja', 1, [
  TESTS(1, T('Napisz testy <code>Sila</code>: "abc" ma 1 punkt (tylko małe litery), a pusty napis – 0.', 'Write tests of <code>Sila</code>: "abc" has 1 point (only lowercase letters), and an empty string – 0.'), { 'Haslo.cs': HASLO }, 'HasloTests.cs', HSM([['Sila_abc_Zwraca1', ''], ['Sila_Pusty_Zwraca0', '']]),
    HSM([['Sila_abc_Zwraca1', 'Assert.AreEqual(1, Haslo.Sila("abc"));'], ['Sila_Pusty_Zwraca0', 'Assert.AreEqual(0, Haslo.Sila(""));']]),
    [[T('punkty od 1', 'points from 1'), 'int pkt = 0;', 'int pkt = 1;'], [T('punkt za długość zawsze', 'the length point always'), 'if (haslo.Length >= 8) pkt++;', 'if (haslo.Length >= 0) pkt++;'], [T('pusty to znak specjalny', 'empty is a special character'), 'bool duza = false, mala = false, cyfra = false, znak = false;', 'bool duza = false, mala = false, cyfra = false, znak = true;']],
    T('Dwa testy: krótkie hasło z jednej klasy znaków i pusty napis.', 'Two tests: a short password from one class of characters and an empty string.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Haslo</code> metodę <code>public static string Opis(string haslo)</code>: "słabe" dla 0–2 punktów, "średnie" dla 3–4, "silne" dla 5.', 'The tests are ready. Add <code>public static string Opis(string haslo)</code> to the <code>Haslo</code> class: "słabe" for 0–2 points, "średnie" for 3–4, "silne" for 5.'), { 'HasloTests.cs': HSM([['Opis_2_Slabe', 'Assert.AreEqual("słabe", Haslo.Opis("abcdefgh"));'], ['Opis_3_Srednie', 'Assert.AreEqual("średnie", Haslo.Opis("Abcdefgh"));'], ['Opis_4_Srednie', 'Assert.AreEqual("średnie", Haslo.Opis("Abcdefg1"));'], ['Opis_5_Silne', 'Assert.AreEqual("silne", Haslo.Opis("Abcdef1!"));'], ['Opis_0_Slabe', 'Assert.AreEqual("słabe", Haslo.Opis(""));']]) }, 'Haslo.cs', CSADD(HASLO, '// TODO: public static string Opis(string haslo)'), CSADD(HASLO, 'public static string Opis(string haslo)\n{\n    int p = Sila(haslo);\n    if (p == 5)\n    {\n        return "silne";\n    }\n    if (p >= 3)\n    {\n        return "średnie";\n    }\n    return "słabe";\n}'), T('Policz raz <code>int p = Sila(haslo);</code> i sprawdzaj progi od najwyższego.', 'Compute <code>int p = Sila(haslo);</code> once and check the thresholds from the highest.')),
]);
MORE('walidacja', 2, [
  TESTS(2, T('Napisz testy: adres ze spacją ("ka pi@zoo.pl") i <code>null</code> – oba niepoprawne (bez wyjątku).', 'Write tests: an address with a space ("ka pi@zoo.pl") and <code>null</code> – both invalid (without an exception).'), { 'Email.cs': EMAIL }, 'EmailTests.cs', EMM([['CzyPoprawny_ZeSpacja_False', ''], ['CzyPoprawny_Null_False', '']]),
    EMM([['CzyPoprawny_ZeSpacja_False', 'Assert.IsFalse(Email.CzyPoprawny("ka pi@zoo.pl"));'], ['CzyPoprawny_Null_False', 'Assert.IsFalse(Email.CzyPoprawny(null));']]),
    [[T('nie sprawdza spacji', 'does not check spaces'), " || email.Contains(' ')", ''], [T('nie sprawdza null', 'does not check null'), 'string.IsNullOrEmpty(email)', 'email.Length == 0']],
    T('<code>Assert.IsFalse(Email.CzyPoprawny(null));</code> – gdyby metoda nie sprawdzała null, test skończyłby się NullReferenceException.', '<code>Assert.IsFalse(Email.CzyPoprawny(null));</code> – if the method did not check null, the test would end with a NullReferenceException.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Email</code> metodę <code>public static string Domena(string email)</code> – tekst po @ małymi literami; dla niepoprawnego adresu rzuca <code>ArgumentException</code>.', 'The tests are ready. Add <code>public static string Domena(string email)</code> to the <code>Email</code> class – the text after @ in lowercase; for an invalid address it throws <code>ArgumentException</code>.'), { 'EmailTests.cs': EMM([['Domena_Zwykla', 'Assert.AreEqual("zoo.pl", Email.Domena("kapi@zoo.pl"));'], ['Domena_WielkieLitery', 'Assert.AreEqual("zoo.pl", Email.Domena("Kapi@ZOO.pl"));'], ['Domena_Niepoprawny_Rzuca', 'Assert.ThrowsException<ArgumentException>(() => Email.Domena("kapi.zoo.pl"));']]) }, 'Email.cs', CSADD(EMAIL, '// TODO: public static string Domena(string email)'), CSADD(EMAIL, 'public static string Domena(string email)\n{\n    if (!CzyPoprawny(email))\n    {\n        throw new ArgumentException($"Niepoprawny adres: {email}");\n    }\n    return email.Substring(email.IndexOf(\'@\') + 1).ToLower();\n}'), T('Najpierw <code>if (!CzyPoprawny(email)) throw new ArgumentException(…);</code>, potem <code>email.Substring(email.IndexOf(\'@\') + 1).ToLower()</code>.', 'First <code>if (!CzyPoprawny(email)) throw new ArgumentException(…);</code>, then <code>email.Substring(email.IndexOf(\'@\') + 1).ToLower()</code>.')),
]);
