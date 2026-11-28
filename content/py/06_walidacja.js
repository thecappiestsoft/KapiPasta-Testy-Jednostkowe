// Dział 6: Testowanie walidacji danych (PESEL, hasło, e-mail)
const PESEL = c`WAGI = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3]


def czy_pesel_poprawny(pesel):
    if len(pesel) != 11 or not pesel.isdigit():
        return False
    suma = 0
    for i in range(10):
        suma += int(pesel[i]) * WAGI[i]
    kontrolna = (10 - suma % 10) % 10
    return kontrolna == int(pesel[10])


def plec(pesel):
    return 'K' if int(pesel[9]) % 2 == 0 else 'M'
`;
const HASLO = c`ZNAKI_SPECJALNE = '!@#$%^&*?_-'


def czy_haslo_poprawne(haslo):
    if len(haslo) < 8:
        return False
    ma_wielka = any(z.isupper() for z in haslo)
    ma_mala = any(z.islower() for z in haslo)
    ma_cyfre = any(z.isdigit() for z in haslo)
    ma_specjalny = any(z in ZNAKI_SPECJALNE for z in haslo)
    return ma_wielka and ma_mala and ma_cyfre and ma_specjalny
`;
const EMAIL = c`def czy_email_poprawny(email):
    if ' ' in email or email.count('@') != 1:
        return False
    nazwa, domena = email.split('@')
    if not nazwa or '.' not in domena:
        return False
    if domena.startswith('.') or domena.endswith('.'):
        return False
    return True
`;
const VT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'walidacja',
  icon: { strazak: '🪪', fotograf: '🔐', nauczyciel: '🆔' },
  name: { neutral: T('Walidacja danych', 'Data validation'), strazak: T('Kontrola dokumentów w remizie', 'Checking documents at the station'), fotograf: T('Konta klientów studia', 'Studio client accounts'), nauczyciel: T('Rejestracja uczniów', 'Student registration') },
  topic: T('PESEL (suma kontrolna, płeć), siła hasła, format adresu e-mail', 'PESEL (checksum, sex), password strength, e-mail format'),
  outcomes: T('Pisze testy funkcji walidujących: sumy kontrolnej PESEL, długości i złożoności hasła oraz formatu adresu e-mail – dla danych poprawnych i każdego rodzaju niepoprawnych.', 'Writes tests of validating functions: the PESEL checksum, password length and complexity and e-mail format – for valid data and every kind of invalid data.'),
  lessons: [
    {
      id: 'py-pesel', title: T('PESEL – suma kontrolna', 'PESEL – the checksum'),
      theory: T(`<p>PESEL ma 11 cyfr. Ostatnia to <b>cyfra kontrolna</b>: mnożymy 10 pierwszych cyfr przez wagi <code>1 3 7 9 1 3 7 9 1 3</code>, sumujemy, a cyfra kontrolna to <code>(10 − suma % 10) % 10</code>. Dziesiąta cyfra mówi o płci: parzysta – kobieta, nieparzysta – mężczyzna.</p>
<p>Testując walidator, sprawdzamy <b>dane poprawne</b> (kilka prawdziwych numerów) i <b>każdy rodzaj błędu osobno</b>:</p>
${TABLE(['przypadek', 'przykład', 'oczekiwane'], [
  ['poprawny PESEL', '<code>44051401359</code>', '<code>True</code>'],
  ['zła cyfra kontrolna', '<code>44051401358</code>', '<code>False</code>'],
  ['za krótki / za długi', '<code>4405140135</code>, <code>440514013591</code>', '<code>False</code>'],
  ['litery', '<code>4405140135A</code>', '<code>False</code>'],
  ['cyfra kontrolna 0', '<code>02070803628</code>?', 'warto znaleźć numer, w którym <code>suma % 10 == 0</code>'],
])}
${PRE(PESEL)}
${EXAM('zadanie „Napisz testy jednostkowe metody sprawdzającej PESEL” to klasyk. Pokaż co najmniej jeden poprawny numer i kilka niepoprawnych – każdy z innego powodu.')}`,
      `<p>A PESEL has 11 digits. The last one is the <b>check digit</b>: multiply the first 10 digits by the weights <code>1 3 7 9 1 3 7 9 1 3</code>, add them up, and the check digit is <code>(10 − sum % 10) % 10</code>. The tenth digit tells the sex: even – female, odd – male.</p>
<p>When testing a validator we check <b>valid data</b> (a few real numbers) and <b>every kind of error separately</b>:</p>
${TABLE(['case', 'example', 'expected'], [
  ['valid PESEL', '<code>44051401359</code>', '<code>True</code>'],
  ['wrong check digit', '<code>44051401358</code>', '<code>False</code>'],
  ['too short / too long', '<code>4405140135</code>, <code>440514013591</code>', '<code>False</code>'],
  ['letters', '<code>4405140135A</code>', '<code>False</code>'],
  ['check digit 0', '<code>02070803628</code>?', 'worth finding a number where <code>sum % 10 == 0</code>'],
])}
${PRE(PESEL)}
${EXAM('“Write unit tests of a method validating a PESEL” is a classic. Show at least one valid number and several invalid ones – each for a different reason.')}`),
      ex: [
        EX({ 'pesel.py': PESEL, 'test_pesel.py': VT('from pesel import czy_pesel_poprawny, plec', 'TestPesel', [['test_poprawny_pesel', "self.assertTrue(czy_pesel_poprawny('44051401359'))"], ['test_zla_cyfra_kontrolna', "self.assertFalse(czy_pesel_poprawny('44051401358'))"], ['test_za_krotki', "self.assertFalse(czy_pesel_poprawny('4405140135'))"], ['test_litera', "self.assertFalse(czy_pesel_poprawny('4405140135A'))"], ['test_plec_kobieta', "self.assertEqual(plec('02070803628'), 'K')"]]) }, T('Dane poprawne i każdy rodzaj błędu w osobnym teście.', 'Valid data and every kind of error in a separate test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile cyfr ma poprawny PESEL?', 'How many digits does a valid PESEL have?'), ['11', '10', '9', '12'], T('11 cyfr – ostatnia to cyfra kontrolna.', '11 digits – the last one is the check digit.')),
        RES(1, { 'pesel.py': PESEL, 'test_pesel.py': VT('from pesel import czy_pesel_poprawny', 'TestPesel', [['test_a', "self.assertTrue(czy_pesel_poprawny('90010112349'))"], ['test_b', "self.assertTrue(czy_pesel_poprawny('90010112340'))"], ['test_c', "self.assertFalse(czy_pesel_poprawny('9001011234'))"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('90010112349 jest poprawny; po zmianie ostatniej cyfry na 0 suma kontrolna się nie zgadza (test_b czerwony); 10 cyfr – niepoprawny.', '90010112349 is valid; with the last digit changed to 0 the checksum fails (test_b red); 10 digits – invalid.')),
        FILL(1, T('Uzupełnij asercje: pierwszy numer jest poprawny, drugi ma literę.', 'Complete the assertions: the first number is valid, the second has a letter.'), { 'pesel.py': PESEL, 'test_pesel.py': VT('from pesel import czy_pesel_poprawny', 'TestPesel', [['test_poprawny', "self.___(czy_pesel_poprawny('85123109876'))"], ['test_z_litera', "self.___(czy_pesel_poprawny('8512310987X'))"]]) }, ['assertTrue', 'assertFalse'], T('Poprawny → <code>assertTrue</code>, z literą → <code>assertFalse</code>.', 'Valid → <code>assertTrue</code>, with a letter → <code>assertFalse</code>.')),
        QZ(1, T('Dziesiąta cyfra PESEL to 4. Jaka płeć?', 'The tenth PESEL digit is 4. What sex?'), [T('Kobieta (K)', 'Female (K)'), T('Mężczyzna (M)', 'Male (M)'), T('Nie da się określić', 'Cannot tell'), T('Zależy od cyfry kontrolnej', 'Depends on the check digit')], T('Parzysta dziesiąta cyfra → kobieta.', 'An even tenth digit → female.')),
        BUG(1, { 'pesel.py': PESEL, 'test_pesel.py': VT('from pesel import plec', 'TestPlec', [['test_mezczyzna', "self.assertEqual(plec('44051401359'), 'M')"], ['test_kobieta', "self.assertEqual(plec('77030554115'), 'K')"]]) }, "'77030554115'", "        self.assertEqual(plec('77030554115'), 'M')", T('Dziesiąta cyfra 77030554<b>1</b>15 to 1 – nieparzysta, więc to mężczyzna. Test ma złą wartość oczekiwaną.', 'The tenth digit of 77030554<b>1</b>15 is 1 – odd, so male. The test has a wrong expected value.'), { noerr: true }),
        WHICH(2, { 'pesel.py': PESEL.replace("if len(pesel) != 11 or not pesel.isdigit():", "if len(pesel) != 11:"), 'test_pesel.py': VT('from pesel import czy_pesel_poprawny', 'TestPesel', [['test_poprawny', "self.assertTrue(czy_pesel_poprawny('44051401359'))"], ['test_za_dlugi', "self.assertFalse(czy_pesel_poprawny('440514013591'))"], ['test_z_litera', "self.assertFalse(czy_pesel_poprawny('4405140135A'))"]]) }, ['test_z_litera', 'test_za_dlugi', '—', 'test_poprawny'],
          T('Bez <code>isdigit()</code> funkcja próbuje zamienić „A” na liczbę – <code>ValueError</code>, test z błędem.', 'Without <code>isdigit()</code> the function tries to convert “A” to a number – <code>ValueError</code>, a test with an error.')),
        QZ(2, T('Który zestaw testów walidatora PESEL jest najlepszy?', 'Which set of PESEL validator tests is best?'), [T('1 poprawny, zła cyfra kontrolna, za krótki, z literą', '1 valid, wrong check digit, too short, with a letter'), T('5 różnych poprawnych numerów', '5 different valid numbers'), T('Tylko numery za krótkie', 'Only numbers that are too short'), T('Jeden poprawny numer', 'One valid number')], T('Walidator ma dwie strony: musi przepuszczać dobre dane i odrzucać złe – każdy rodzaj błędu osobno.', 'A validator has two sides: it must accept good data and reject bad data – every kind of error separately.')),
        FILL(2, T('Uzupełnij numer, który ma poprawną długość i cyfry, ale złą cyfrę kontrolną (zmień tylko ostatnią cyfrę 44051401359).', 'Fill in a number with the right length and digits but a wrong check digit (change only the last digit of 44051401359).'), { 'pesel.py': PESEL, 'test_pesel.py': VT('from pesel import czy_pesel_poprawny', 'TestPesel', [['test_zla_kontrolna', "self.assertFalse(czy_pesel_poprawny('4405140135___'))"]]) }, [['0', '1', '2', '3', '4', '6', '7', '8']], T('Każda ostatnia cyfra poza 9 daje niepoprawną sumę kontrolną.', 'Any last digit other than 9 gives a wrong checksum.')),
        TESTS(2, T('Napisz testy walidatora PESEL – poprawny numer i każdy rodzaj błędu.', 'Write PESEL validator tests – a valid number and every kind of error.'),
          { 'pesel.py': PESEL }, 'test_pesel.py', 'import unittest\nfrom pesel import czy_pesel_poprawny\n',
          VT('from pesel import czy_pesel_poprawny', 'TestPesel', [['test_poprawny', "self.assertTrue(czy_pesel_poprawny('44051401359'))"], ['test_poprawny_drugi', "self.assertTrue(czy_pesel_poprawny('02070803628'))"], ['test_zla_kontrolna', "self.assertFalse(czy_pesel_poprawny('44051401358'))"], ['test_za_krotki', "self.assertFalse(czy_pesel_poprawny('4405140135'))"], ['test_za_dlugi', "self.assertFalse(czy_pesel_poprawny('440514013591'))"], ['test_z_litera', "self.assertFalse(czy_pesel_poprawny('4405140135A'))"]], { main: false }),
          [[T('nie sprawdza cyfry kontrolnej', 'does not check the check digit'), 'return kontrolna == int(pesel[10])', 'return True'], [T('nie sprawdza długości', 'does not check the length'), 'if len(pesel) != 11 or not pesel.isdigit():', 'if not pesel.isdigit() or len(pesel) < 11:'], [T('zawsze False', 'always False'), 'return kontrolna == int(pesel[10])', 'return False'], [T('złe wagi', 'wrong weights'), 'WAGI = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3]', 'WAGI = [1, 3, 7, 9, 1, 3, 7, 9, 1, 1]'], [T('akceptuje litery (bez isdigit)', 'accepts letters (no isdigit)'), 'if len(pesel) != 11 or not pesel.isdigit():', "if len(pesel) != 11 or not pesel[:10].isdigit():"]],
          T('Dwa różne poprawne numery (z teorii), zła cyfra kontrolna, za krótki, za długi oraz litera – szczególnie na OSTATNIEJ pozycji. Uwaga: jeden poprawny numer może nie wykryć złej wagi!', 'Two different valid numbers (from the theory), a wrong check digit, too short, too long and a letter – especially in the LAST position. Note: one valid number may not catch a wrong weight!'), { min: 5 }),
        TESTS(2, T('Napisz testy funkcji <code>plec(pesel)</code> – co najmniej jeden PESEL kobiety i jeden mężczyzny (poprawne numery: 44051401359, 02070803628, 90010112349, 85123109876, 77030554115).', 'Write tests of <code>plec(pesel)</code> – at least one female and one male PESEL (valid numbers: 44051401359, 02070803628, 90010112349, 85123109876, 77030554115).'),
          { 'pesel.py': PESEL }, 'test_pesel.py', 'import unittest\nfrom pesel import plec\n',
          VT('from pesel import plec', 'TestPlec', [['test_kobieta', "self.assertEqual(plec('90010112349'), 'K')"], ['test_mezczyzna', "self.assertEqual(plec('44051401359'), 'M')"]], { main: false }),
          [[T('czyta 11. cyfrę zamiast 10.', 'reads the 11th digit instead of the 10th'), 'int(pesel[9])', 'int(pesel[10])'], [T('odwrócone płcie', 'sexes swapped'), "'K' if", "'M' if"], [T('zawsze K', 'always K'), "return 'K' if int(pesel[9]) % 2 == 0 else 'M'", "return 'K'"]],
          T('Wybierz numery, w których 10. i 11. cyfra mają RÓŻNĄ parzystość, np. 90010112349 → K, 44051401359 → M.', 'Pick numbers whose 10th and 11th digits differ in parity, e.g. 90010112349 → K, 44051401359 → M.'), { min: 2 }),
        QZ(3, T('Numer <code>00000000000</code> przechodzi walidację sumy kontrolnej. Co z tym zrobić w testach?', 'The number <code>00000000000</code> passes the checksum validation. What should the tests do about it?'), [T('Zgłosić to jako brak w specyfikacji – suma kontrolna nie sprawdza daty urodzenia', 'Report it as a gap in the spec – the checksum does not check the birth date'), T('Nic – suma się zgadza, więc numer jest poprawny', 'Nothing – the checksum matches, so the number is valid'), T('Usunąć test sumy kontrolnej', 'Remove the checksum test'), T('Zmienić wagi', 'Change the weights')], T('Testy często odkrywają luki w wymaganiach. Pełna walidacja PESEL sprawdza też, czy cyfry 1–6 tworzą prawdziwą datę.', 'Tests often reveal gaps in the requirements. Full PESEL validation also checks that digits 1–6 form a real date.')),
        BUG(3, { 'pesel.py': PESEL, 'test_pesel.py': VT('from pesel import czy_pesel_poprawny', 'TestPesel', [['test_poprawne_numery', "for nr in ['44051401359', '02070803628', '90010112349']:\n    self.assertTrue(czy_pesel_poprawny(nr))"], ['test_bledne_numery', "for nr in ['44051401358', '0207080362', '05211546721']:\n    self.assertFalse(czy_pesel_poprawny(nr))"]]) }, "'0207080362', '05211546721'", "        for nr in ['44051401358', '0207080362', '05211546720']:", T('05211546721 to poprawny PESEL (urodzony w 2005 r. – miesiąc 21 oznacza XXI wiek), więc nie pasuje do listy błędnych.', '05211546721 is a valid PESEL (born in 2005 – month 21 means the 21st century), so it does not belong in the invalid list.'), { noerr: true }),
        IMPL(3, T('Testy opisują funkcję <code>rok_urodzenia(pesel)</code> – miesiące 01–12 to lata 1900–1999, a 21–32 – lata 2000–2099. Napisz ją.', 'The tests describe <code>rok_urodzenia(pesel)</code> – months 01–12 mean 1900–1999 and 21–32 mean 2000–2099. Write it.'),
          { 'test_pesel.py': VT('from pesel import rok_urodzenia', 'TestRokUrodzenia', [['test_xx_wiek', "self.assertEqual(rok_urodzenia('44051401359'), 1944)"], ['test_xxi_wiek', "self.assertEqual(rok_urodzenia('05211546721'), 2005)"], ['test_rok_2002', "self.assertEqual(rok_urodzenia('02270803628'), 2002)"]]) }, 'pesel.py', 'def rok_urodzenia(pesel):\n    return 1900 + int(pesel[0:2])\n', 'def rok_urodzenia(pesel):\n    rr = int(pesel[0:2])\n    mm = int(pesel[2:4])\n    if mm > 20:\n        return 2000 + rr\n    return 1900 + rr\n',
          T('Rok to cyfry [0:2], miesiąc [2:4]. Miesiąc &gt; 20 → XXI wiek.', 'The year is digits [0:2], the month [2:4]. Month &gt; 20 → 21st century.')),
      ],
    },
    {
      id: 'py-haslo', title: T('Siła hasła', 'Password strength'),
      theory: T(`<p>Typowe wymagania dla hasła: <b>co najmniej 8 znaków</b>, wielka litera, mała litera, cyfra i znak specjalny. Ile testów trzeba? Zasada: <b>jeden poprawny przypadek</b> + <b>po jednym niepoprawnym na każde wymaganie</b>, w którym brakuje <b>tylko tego jednego</b> warunku.</p>
${TABLE(['hasło', 'czego brakuje', 'oczekiwane'], [
  ['<code>Kapibara1!</code>', '—', '<code>True</code>'],
  ['<code>Kapi1!a</code> (7 znaków)', 'długości', '<code>False</code>'],
  ['<code>kapibara1!</code>', 'wielkiej litery', '<code>False</code>'],
  ['<code>KAPIBARA1!</code>', 'małej litery', '<code>False</code>'],
  ['<code>Kapibara!!</code>', 'cyfry', '<code>False</code>'],
  ['<code>Kapibara12</code>', 'znaku specjalnego', '<code>False</code>'],
  ['<code>Kapib1!a</code> (8 znaków)', '— (granica!)', '<code>True</code>'],
])}
${PRE(HASLO)}
${TIP('Gdyby hasło „kapibara” (brak 3 warunków naraz) było jedynym złym przykładem, nie wiedziałbyś, który warunek funkcja sprawdza naprawdę. Psuj zawsze <b>jeden</b> warunek naraz!')}`,
      `<p>Typical password requirements: <b>at least 8 characters</b>, an upper-case letter, a lower-case letter, a digit and a special character. How many tests? The rule: <b>one valid case</b> + <b>one invalid case per requirement</b>, where <b>only that one</b> condition is missing.</p>
${TABLE(['password', 'what is missing', 'expected'], [
  ['<code>Kapibara1!</code>', '—', '<code>True</code>'],
  ['<code>Kapi1!a</code> (7 chars)', 'length', '<code>False</code>'],
  ['<code>kapibara1!</code>', 'an upper-case letter', '<code>False</code>'],
  ['<code>KAPIBARA1!</code>', 'a lower-case letter', '<code>False</code>'],
  ['<code>Kapibara!!</code>', 'a digit', '<code>False</code>'],
  ['<code>Kapibara12</code>', 'a special character', '<code>False</code>'],
  ['<code>Kapib1!a</code> (8 chars)', '— (the limit!)', '<code>True</code>'],
])}
${PRE(HASLO)}
${TIP('If “kapibara” (missing 3 conditions at once) were the only bad example, you would not know which condition the function really checks. Always break <b>one</b> condition at a time!')}`),
      ex: [
        EX({ 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_poprawne', "self.assertTrue(czy_haslo_poprawne('Kapibara1!'))"], ['test_za_krotkie', "self.assertFalse(czy_haslo_poprawne('Kapi1!a'))"], ['test_bez_wielkiej', "self.assertFalse(czy_haslo_poprawne('kapibara1!'))"], ['test_bez_cyfry', "self.assertFalse(czy_haslo_poprawne('Kapibara!!'))"], ['test_bez_specjalnego', "self.assertFalse(czy_haslo_poprawne('Kapibara12'))"], ['test_dokladnie_8_znakow', "self.assertTrue(czy_haslo_poprawne('Kapib1!a'))"]]) }, T('Każdy niepoprawny przykład psuje dokładnie jeden warunek.', 'Every invalid example breaks exactly one condition.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Które hasło sprawdza TYLKO warunek „brak cyfry”?', 'Which password checks ONLY the “no digit” condition?'), ['Kapibara!!', 'kapibara', 'Kapi!', '12345678'], T('„Kapibara!!” spełnia wszystko poza cyfrą. Pozostałe łamią kilka warunków naraz.', '“Kapibara!!” meets everything except the digit. The others break several conditions at once.')),
        RES(1, { 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_a', "self.assertTrue(czy_haslo_poprawne('Zielony7#'))"], ['test_b', "self.assertTrue(czy_haslo_poprawne('zielony7#'))"], ['test_c', "self.assertFalse(czy_haslo_poprawne('Zielony#'))"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('„zielony7#” nie ma wielkiej litery – funkcja zwraca False, a test_b oczekuje True.', '“zielony7#” has no upper-case letter – the function returns False but test_b expects True.')),
        FILL(1, T('Uzupełnij hasło bez znaku specjalnego (ale z wszystkim innym, min. 8 znaków).', 'Fill in a password without a special character (but with everything else, min. 8 characters).'), { 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_bez_specjalnego', "self.assertFalse(czy_haslo_poprawne('___'))"]]) }, [['Kapibara12', 'Kapibara1', 'Haslo1234', 'Abcdefg1']], T('Np. „Kapibara12” – wielka, małe, cyfry, 10 znaków, brak znaku specjalnego.', 'E.g. “Kapibara12” – upper, lower, digits, 10 chars, no special character.'), { run: false }),
        QZ(1, T('Wymaganie: „co najmniej 8 znaków”. Które hasło to <b>wartość brzegowa</b> poprawna?', 'Requirement: “at least 8 characters”. Which password is the valid <b>boundary value</b>?'), [T('Dokładnie 8 znaków', 'Exactly 8 characters'), T('Dokładnie 7 znaków', 'Exactly 7 characters'), T('20 znaków', '20 characters'), T('Puste hasło', 'An empty password')], T('Granica to 8 – najmniejsza długość, która ma przejść. 7 to granica z drugiej strony (ma nie przejść).', 'The limit is 8 – the smallest length that must pass. 7 is the limit from the other side (must fail).')),
        BUG(1, { 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_poprawne', "self.assertTrue(czy_haslo_poprawne('Kapibara1!'))"], ['test_bez_malej', "self.assertFalse(czy_haslo_poprawne('KaPIBARA1!'))"]]) }, "'KaPIBARA1!'", "        self.assertFalse(czy_haslo_poprawne('KAPIBARA1!'))", T('„KaPIBARA1!” ma małą literę „a” – test miał sprawdzać hasło BEZ małych liter.', '“KaPIBARA1!” has a lower-case “a” – the test was meant to check a password WITHOUT lower-case letters.'), { noerr: true }),
        WHICH(2, { 'haslo.py': HASLO.replace('if len(haslo) < 8:', 'if len(haslo) <= 8:'), 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_dlugie', "self.assertTrue(czy_haslo_poprawne('Kapibara1!'))"], ['test_8_znakow', "self.assertTrue(czy_haslo_poprawne('Kapib1!a'))"], ['test_7_znakow', "self.assertFalse(czy_haslo_poprawne('Kapi1!a'))"]]) }, ['test_8_znakow', 'test_7_znakow', 'test_dlugie', '—'],
          T('Błąd „<= 8” odrzuca hasła z dokładnie 8 znakami – wykrywa go tylko test na granicy.', 'The “<= 8” bug rejects passwords of exactly 8 characters – only the boundary test catches it.')),
        QZ(2, T('Test: <code>assertFalse(czy_haslo_poprawne("abc"))</code>. Czego dowodzi zielony wynik?', 'Test: <code>assertFalse(czy_haslo_poprawne("abc"))</code>. What does a green result prove?'), [T('Prawie niczego – „abc” łamie 4 warunki naraz, więc nie wiadomo, który z nich działa', 'Almost nothing – “abc” breaks 4 conditions at once, so you do not know which one works'), T('Że każdy warunek działa', 'That every condition works'), T('Że funkcja sprawdza długość', 'That the function checks the length'), T('Że funkcja jest poprawna', 'That the function is correct')], T('Funkcja sprawdzająca tylko cyfrę też odrzuci „abc”. Psuj jeden warunek naraz.', 'A function checking only the digit also rejects “abc”. Break one condition at a time.')),
        FILL(2, T('Uzupełnij hasło, które ma dokładnie 8 znaków i spełnia wszystkie warunki.', 'Fill in a password with exactly 8 characters meeting all the conditions.'), { 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_granica_8', "haslo = '___'\nself.assertEqual(len(haslo), 8)\nself.assertTrue(czy_haslo_poprawne(haslo))"]]) }, [['Kapib1!a', 'Kapibar1!', 'Haslo12!', 'Abcdef1!', 'Kapi1!ab', 'Zaq1@wsx', 'Qwerty1!']], T('Np. „Abcdef1!” – 8 znaków: wielka, małe, cyfra, znak specjalny.', 'E.g. “Abcdef1!” – 8 characters: upper, lower, digit, special.'), { run: false }),
        TESTS(2, T('Napisz testy walidatora hasła: jeden poprawny przypadek i po jednym niepoprawnym na KAŻDY warunek.', 'Write password validator tests: one valid case and one invalid case per EACH condition.'),
          { 'haslo.py': HASLO }, 'test_haslo.py', 'import unittest\nfrom haslo import czy_haslo_poprawne\n',
          VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_poprawne', "self.assertTrue(czy_haslo_poprawne('Kapibara1!'))"], ['test_za_krotkie', "self.assertFalse(czy_haslo_poprawne('Kapi1!a'))"], ['test_bez_wielkiej', "self.assertFalse(czy_haslo_poprawne('kapibara1!'))"], ['test_bez_malej', "self.assertFalse(czy_haslo_poprawne('KAPIBARA1!'))"], ['test_bez_cyfry', "self.assertFalse(czy_haslo_poprawne('Kapibara!!'))"], ['test_bez_specjalnego', "self.assertFalse(czy_haslo_poprawne('Kapibara12'))"]], { main: false }),
          [[T('nie sprawdza długości', 'does not check the length'), 'if len(haslo) < 8:', 'if len(haslo) < 1:'], [T('nie wymaga wielkiej litery', 'does not need an upper-case letter'), 'return ma_wielka and ', 'return '], [T('nie wymaga małej litery', 'does not need a lower-case letter'), 'ma_mala and ma_cyfre', 'ma_cyfre'], [T('nie wymaga cyfry', 'does not need a digit'), 'ma_cyfre and ma_specjalny', 'ma_specjalny'], [T('nie wymaga znaku specjalnego', 'does not need a special character'), ' and ma_specjalny', '']],
          T('6 testów: 1 poprawne + 5 niepoprawnych, każde psuje jeden warunek (tabela w teorii).', '6 tests: 1 valid + 5 invalid, each breaking one condition (the table in the theory).'), { min: 6 }),
        BUG(2, { 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_bez_cyfry', "self.assertFalse(czy_haslo_poprawne('Kapibara!!'))"], ['test_ze_spacja_jest_poprawne', "self.assertTrue(czy_haslo_poprawne('Kapi bara1'))"]]) }, "'Kapi bara1'", "        self.assertTrue(czy_haslo_poprawne('Kapi bara1!'))", T('„Kapi bara1” nie ma znaku specjalnego (spacja nie jest na liście) – dlatego funkcja zwraca False.', '“Kapi bara1” has no special character (a space is not on the list) – that is why the function returns False.'), { noerr: true }),
        QZ(3, T('Funkcja zwraca listę komunikatów, np. <code>["za krótkie", "brak cyfry"]</code>, a dla dobrego hasła <code>[]</code>. Który test sprawdzi jedno niespełnione wymaganie najdokładniej?', 'The function returns a list of messages, e.g. <code>["za krótkie", "brak cyfry"]</code>, and <code>[]</code> for a good password. Which test checks one unmet requirement most precisely?'), ["self.assertEqual(bledy('Kapibara!!'), ['brak cyfry'])", "self.assertIn('brak cyfry', bledy('Kapibara!!'))", "self.assertTrue(bledy('Kapibara!!'))", "self.assertEqual(len(bledy('Kapibara!!')), 1)"], T('Porównanie całej listy sprawdza, że jest DOKŁADNIE ten jeden błąd – ani mniej, ani więcej.', 'Comparing the whole list checks that there is EXACTLY that one error – no fewer, no more.')),
        RES(3, { 'haslo.py': HASLO, 'test_haslo.py': VT('from haslo import czy_haslo_poprawne', 'TestHaslo', [['test_kropka_jako_specjalny', "self.assertTrue(czy_haslo_poprawne('Kapibara1.'))"], ['test_podkreslnik', "self.assertTrue(czy_haslo_poprawne('Kapibara_1'))"], ['test_polskie_litery', "self.assertTrue(czy_haslo_poprawne('Żółwik12!'))"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Kropki nie ma na liście znaków specjalnych, więc „Kapibara1.” jest odrzucane. Polskie litery działają: „Ż”.isupper() to True. Test odkrył pytanie do specyfikacji: czy kropka to znak specjalny?', 'The dot is not on the special character list, so “Kapibara1.” is rejected. Polish letters work: “Ż”.isupper() is True. The test raised a question for the spec: is a dot a special character?')),
        IMPL(3, T('Testy opisują funkcję <code>bledy_hasla(haslo)</code>, która zwraca listę komunikatów (w podanej kolejności). Napisz ją.', 'The tests describe <code>bledy_hasla(haslo)</code>, returning a list of messages (in the given order). Write it.'),
          { 'test_haslo.py': VT('from haslo import bledy_hasla', 'TestBledyHasla', [['test_dobre', "self.assertEqual(bledy_hasla('Kapibara1'), [])"], ['test_krotkie', "self.assertEqual(bledy_hasla('Kapi1'), ['za krótkie'])"], ['test_bez_cyfry', "self.assertEqual(bledy_hasla('Kapibara'), ['brak cyfry'])"], ['test_wszystko_zle', "self.assertEqual(bledy_hasla('abc'), ['za krótkie', 'brak wielkiej litery', 'brak cyfry'])"]]) }, 'haslo.py', 'def bledy_hasla(haslo):\n    return []\n', "def bledy_hasla(haslo):\n    bledy = []\n    if len(haslo) < 8:\n        bledy.append('za krótkie')\n    if not any(z.isupper() for z in haslo):\n        bledy.append('brak wielkiej litery')\n    if not any(z.isdigit() for z in haslo):\n        bledy.append('brak cyfry')\n    return bledy\n",
          T('Trzy niezależne <code>if</code>-y, każdy dopisuje komunikat do listy – w kolejności: długość, wielka litera, cyfra.', 'Three independent <code>if</code>s, each appending a message – in the order: length, upper-case letter, digit.')),
      ],
    },
    {
      id: 'py-email', title: T('Format adresu e-mail', 'E-mail address format'),
      theory: T(`<p>Prosty walidator adresu e-mail sprawdza: <b>dokładnie jeden</b> znak <code>@</code>, niepustą nazwę przed <code>@</code>, kropkę w domenie (nie na początku ani na końcu) i brak spacji. Testy dzielimy na dwie grupy:</p>
${TABLE(['poprawne (True)', 'niepoprawne (False) – powód'], [
  ['<code>kapi@szkola.pl</code>', '<code>kapiszkola.pl</code> – brak @'],
  ['<code>ola.nowak@poczta.onet.pl</code>', '<code>kapi@@szkola.pl</code> – dwa @'],
  ['<code>a@b.pl</code> (najkrótszy)', '<code>@szkola.pl</code> – pusta nazwa'],
  ['', '<code>kapi@szkola</code> – domena bez kropki'],
  ['', '<code>kapi@.pl</code>, <code>kapi@szkola.</code> – kropka na brzegu domeny'],
  ['', '<code>ka pi@szkola.pl</code> – spacja'],
])}
${PRE(EMAIL)}
${TIP('Testy walidacji to dobre miejsce na <code>subTest</code> – jedna metoda sprawdza całą listę złych adresów, a raport pokaże, który zawiódł (dział 14).')}`,
      `<p>A simple e-mail validator checks: <b>exactly one</b> <code>@</code>, a non-empty name before <code>@</code>, a dot in the domain (not at its start or end) and no spaces. We split the tests into two groups:</p>
${TABLE(['valid (True)', 'invalid (False) – reason'], [
  ['<code>kapi@szkola.pl</code>', '<code>kapiszkola.pl</code> – no @'],
  ['<code>ola.nowak@poczta.onet.pl</code>', '<code>kapi@@szkola.pl</code> – two @'],
  ['<code>a@b.pl</code> (the shortest)', '<code>@szkola.pl</code> – empty name'],
  ['', '<code>kapi@szkola</code> – domain without a dot'],
  ['', '<code>kapi@.pl</code>, <code>kapi@szkola.</code> – a dot at the edge of the domain'],
  ['', '<code>ka pi@szkola.pl</code> – a space'],
])}
${PRE(EMAIL)}
${TIP('Validation tests are a good place for <code>subTest</code> – one method checks the whole list of bad addresses and the report shows which one failed (chapter 14).')}`),
      ex: [
        EX({ 'email_walidacja.py': EMAIL, 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_poprawny', "self.assertTrue(czy_email_poprawny('kapi@szkola.pl'))"], ['test_bez_malpy', "self.assertFalse(czy_email_poprawny('kapiszkola.pl'))"], ['test_dwie_malpy', "self.assertFalse(czy_email_poprawny('kapi@@szkola.pl'))"], ['test_domena_bez_kropki', "self.assertFalse(czy_email_poprawny('kapi@szkola'))"], ['test_spacja', "self.assertFalse(czy_email_poprawny('ka pi@szkola.pl'))"]]) }, T('Plik nazywa się email_walidacja.py – nazwa email.py zasłoniłaby wbudowany pakiet Pythona.', 'The file is called email_walidacja.py – the name email.py would shadow a built-in Python package.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Który adres jest poprawny według walidatora z teorii?', 'Which address is valid according to the validator from the theory?'), ['ola.nowak@poczta.onet.pl', 'ola@@poczta.pl', 'ola@poczta', '@poczta.pl'], T('Jeden @, niepusta nazwa i domena z kropką w środku.', 'One @, a non-empty name and a domain with a dot inside.')),
        RES(1, { 'email_walidacja.py': EMAIL, 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_a', "self.assertTrue(czy_email_poprawny('a@b.pl'))"], ['test_b', "self.assertTrue(czy_email_poprawny('kapi@szkola'))"], ['test_c', "self.assertFalse(czy_email_poprawny('kapi@szkola.'))"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('„kapi@szkola” nie ma kropki w domenie – niepoprawny, więc test_b (oczekuje True) jest czerwony.', '“kapi@szkola” has no dot in the domain – invalid, so test_b (expects True) is red.')),
        FILL(1, T('Uzupełnij adres, któremu brakuje TYLKO znaku @.', 'Fill in an address missing ONLY the @ sign.'), { 'email_walidacja.py': EMAIL, 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_bez_malpy', "self.assertFalse(czy_email_poprawny('___'))"]]) }, [['kapiszkola.pl', 'kapi.szkola.pl', 'olapoczta.pl', 'kapi_szkola.pl']], T('Np. „kapiszkola.pl” – wszystko inne się zgadza, brak tylko @.', 'E.g. “kapiszkola.pl” – everything else is right, only @ is missing.'), { run: false }),
        QZ(1, T('Dlaczego pliku z walidatorem nie należy nazywać <code>email.py</code>?', 'Why should the validator file not be named <code>email.py</code>?'), [T('Bo koliduje z wbudowanym pakietem email biblioteki standardowej', 'Because it clashes with the built-in email package of the standard library'), T('Bo nazwy plików nie mogą mieć 5 liter', 'Because file names cannot have 5 letters'), T('Bo unittest nie testuje plików bez „test”', 'Because unittest does not test files without “test”'), T('To dobra nazwa', 'It is a good name')], T('Nazwy jak <code>email.py</code>, <code>random.py</code>, <code>unittest.py</code> zasłaniają moduły Pythona – dziwne błędy importu gwarantowane.', 'Names like <code>email.py</code>, <code>random.py</code>, <code>unittest.py</code> shadow Python modules – strange import errors guaranteed.')),
        BUG(1, { 'email_walidacja.py': EMAIL, 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_poprawny', "self.assertTrue(czy_email_poprawny('kapi@szkola.pl'))"], ['test_dwie_malpy', "self.assertFalse(czy_email_poprawny('kapi@szkola.pl'))"]]) }, "assertFalse(czy_email_poprawny('kapi@szkola.pl'))", "        self.assertFalse(czy_email_poprawny('kapi@@szkola.pl'))", T('Test „dwie małpy” używa adresu z jedną małpą – dane w Arrange nie pasują do nazwy testu.', 'The “two @” test uses an address with one @ – the Arrange data does not match the test name.'), { noerr: true }),
        WHICH(2, { 'email_walidacja.py': EMAIL.replace("if ' ' in email or email.count('@') != 1:", "if email.count('@') != 1:"), 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_poprawny', "self.assertTrue(czy_email_poprawny('kapi@szkola.pl'))"], ['test_spacja', "self.assertFalse(czy_email_poprawny('ka pi@szkola.pl'))"], ['test_dwie_malpy', "self.assertFalse(czy_email_poprawny('a@b@c.pl'))"]]) }, ['test_spacja', 'test_dwie_malpy', 'test_poprawny', '—'], T('Usunięto sprawdzenie spacji – tylko test ze spacją to zauważy.', 'The space check was removed – only the test with a space notices.')),
        QZ(2, T('Który adres sprawdza warunek „kropka nie może być na końcu domeny”?', 'Which address checks the condition “the dot cannot be at the end of the domain”?'), ['kapi@szkola.', 'kapi@szkola', 'kapi.@szkola.pl', '.kapi@szkola.pl'], T('„kapi@szkola.” ma kropkę w domenie – ale na końcu.', '“kapi@szkola.” has a dot in the domain – but at the end.')),
        FILL(2, T('Uzupełnij test w pętli – sprawdza kilka złych adresów naraz.', 'Complete the loop test – it checks several bad addresses at once.'), { 'email_walidacja.py': EMAIL, 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_niepoprawne', "for adres in ['@szkola.pl', 'kapi@szkola', 'kapi@.pl']:\n    with self.___(adres=adres):\n        self.assertFalse(czy_email_poprawny(adres))"]]) }, ['subTest'], T('<code>with self.subTest(adres=adres):</code> – w raporcie widać, który adres zawiódł, a pętla sprawdza dalej.', '<code>with self.subTest(adres=adres):</code> – the report shows which address failed and the loop keeps going.')),
        TESTS(2, T('Napisz testy walidatora e-mail: co najmniej jeden adres poprawny i po jednym niepoprawnym na każdy warunek.', 'Write e-mail validator tests: at least one valid address and one invalid per condition.'),
          { 'email_walidacja.py': EMAIL }, 'test_email.py', 'import unittest\nfrom email_walidacja import czy_email_poprawny\n',
          VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_poprawny', "self.assertTrue(czy_email_poprawny('kapi@szkola.pl'))"], ['test_bez_malpy', "self.assertFalse(czy_email_poprawny('kapiszkola.pl'))"], ['test_dwie_malpy', "self.assertFalse(czy_email_poprawny('kapi@@szkola.pl'))"], ['test_pusta_nazwa', "self.assertFalse(czy_email_poprawny('@szkola.pl'))"], ['test_domena_bez_kropki', "self.assertFalse(czy_email_poprawny('kapi@szkola'))"], ['test_kropka_na_koncu', "self.assertFalse(czy_email_poprawny('kapi@szkola.'))"], ['test_spacja', "self.assertFalse(czy_email_poprawny('ka pi@szkola.pl'))"]], { main: false }),
          [[T('nie sprawdza spacji', 'no space check'), "if ' ' in email or", 'if'], [T('akceptuje kilka @', 'accepts several @'), "email.count('@') != 1", "email.count('@') < 1"], [T('akceptuje pustą nazwę', 'accepts an empty name'), 'if not nazwa or ', 'if '], [T('nie wymaga kropki', 'does not need a dot'), " or '.' not in domena", ''], [T('akceptuje kropkę na końcu', 'accepts a dot at the end'), " or domena.endswith('.')", '']],
          T('7 testów: poprawny + po jednym dla: brak @, dwa @, pusta nazwa, brak kropki, kropka na końcu, spacja.', '7 tests: valid + one each for: no @, two @, empty name, no dot, dot at the end, a space.'), { min: 6 }),
        QZ(2, T('Specyfikacja nic nie mówi o wielkich literach. Test <code>assertTrue(czy_email_poprawny("Kapi@Szkola.PL"))</code> jest:', 'The spec says nothing about upper case. The test <code>assertTrue(czy_email_poprawny("Kapi@Szkola.PL"))</code> is:'), [T('Sensowny – opisuje rozsądne oczekiwanie; jeśli nie przejdzie, trzeba to wyjaśnić', 'Sensible – it describes a reasonable expectation; if it fails, it needs clarifying'), T('Zły – testujemy tylko to, co jest w specyfikacji', 'Bad – we only test what is in the spec'), T('Niemożliwy do napisania', 'Impossible to write'), T('Zawsze czerwony', 'Always red')], T('Testy pomagają doprecyzować wymagania. W naszym walidatorze ten test przejdzie.', 'Tests help clarify requirements. With our validator this test passes.')),
        QZ(3, T('Jaki będzie wynik <code>czy_email_poprawny("kapi@szkola..pl")</code> i co to mówi o testach?', 'What is <code>czy_email_poprawny("kapi@szkola..pl")</code> and what does it say about the tests?'), [T('True – walidator przepuszcza dwie kropki obok siebie; brakuje testu (i warunku)', 'True – the validator accepts two dots in a row; a test (and a condition) is missing'), T('False – kropka na końcu', 'False – a dot at the end'), T('False – dwie małpy', 'False – two @'), T('Błąd ValueError', 'A ValueError')], T('Domena „szkola..pl” ma kropkę w środku, nie na brzegu – walidator ją przepuści. Testy wykrywają tylko to, o co pytają.', 'The domain “szkola..pl” has a dot inside, not on the edge – the validator accepts it. Tests only catch what they ask about.')),
        TESTS(3, T('Walidator dostał nowy warunek: <b>w domenie nie może być dwóch kropek obok siebie</b>. Napisz testy, które pilnują wszystkich warunków, łącznie z nowym.', 'The validator got a new rule: <b>no two dots in a row in the domain</b>. Write tests guarding all conditions, including the new one.'),
          { 'email_walidacja.py': EMAIL.replace("    if domena.startswith('.') or domena.endswith('.'):", "    if domena.startswith('.') or domena.endswith('.') or '..' in domena:") }, 'test_email.py', 'import unittest\nfrom email_walidacja import czy_email_poprawny\n',
          VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_poprawne', "for a in ['kapi@szkola.pl', 'ola.nowak@poczta.onet.pl']:\n    with self.subTest(a=a):\n        self.assertTrue(czy_email_poprawny(a))"], ['test_niepoprawne', "for a in ['kapiszkola.pl', 'k@@s.pl', '@s.pl', 'kapi@szkola', 'kapi@.pl', 'kapi@szkola.', 'ka pi@s.pl', 'kapi@szkola..pl']:\n    with self.subTest(a=a):\n        self.assertFalse(czy_email_poprawny(a))"]], { main: false }),
          [[T('brak warunku podwójnej kropki', 'no double-dot rule'), " or '..' in domena", ''], [T('akceptuje kropkę na początku domeny', 'accepts a dot at the start'), "domena.startswith('.') or ", ''], [T('nie sprawdza spacji', 'no space check'), "if ' ' in email or", 'if'], [T('akceptuje kilka @', 'accepts several @'), "email.count('@') != 1", "email.count('@') == 0"], [T('odrzuca adres z kropką w nazwie', 'rejects a dot in the name'), 'if not nazwa or ', "if not nazwa or '.' in nazwa or "]],
          T('Dwie pętle z <code>subTest</code>: listy poprawnych (w tym z kropką w nazwie!) i niepoprawnych adresów.', 'Two loops with <code>subTest</code>: lists of valid (including a dot in the name!) and invalid addresses.')),
        WHICH(3, { 'email_walidacja.py': EMAIL, 'test_email.py': VT('from email_walidacja import czy_email_poprawny', 'TestEmail', [['test_spacja_na_koncu', "self.assertTrue(czy_email_poprawny('kapi@szkola.pl '))"], ['test_wielkie_litery', "self.assertTrue(czy_email_poprawny('KAPI@SZKOLA.PL'))"], ['test_polska_litera_w_domenie', "self.assertFalse(czy_email_poprawny('kapi@szkoła.pl'))"]]) }, ['test_polska_litera_w_domenie, test_spacja_na_koncu', 'test_spacja_na_koncu', 'test_polska_litera_w_domenie', '—'],
          T('Spacja (także na końcu, np. skopiowana z dokumentu) jest odrzucana, a polskich liter walidator nie zabrania. Takie testy pokazują, czy wymagania są kompletne – może adres trzeba najpierw „obciąć” <code>strip()</code>?', 'A space (also at the end, e.g. copied from a document) is rejected, and the validator does not forbid Polish letters. Such tests show whether the requirements are complete – maybe the address should be <code>strip()</code>ped first?')),
        IMPL(3, T('Testy opisują funkcję <code>czy_kod_pocztowy(kod)</code> – format <code>NN-NNN</code>. Napisz ją.', 'The tests describe <code>czy_kod_pocztowy(kod)</code> – the format <code>NN-NNN</code>. Write it.'),
          { 'test_kod.py': VT('from kod import czy_kod_pocztowy', 'TestKodPocztowy', [['test_poprawny', "self.assertTrue(czy_kod_pocztowy('00-950'))"], ['test_bez_myslnika', "self.assertFalse(czy_kod_pocztowy('00950'))"], ['test_litera', "self.assertFalse(czy_kod_pocztowy('0A-950'))"], ['test_za_dlugi', "self.assertFalse(czy_kod_pocztowy('00-9500'))"], ['test_mysnik_w_zlym_miejscu', "self.assertFalse(czy_kod_pocztowy('009-50'))"]]) }, 'kod.py', 'def czy_kod_pocztowy(kod):\n    pass\n', "def czy_kod_pocztowy(kod):\n    return len(kod) == 6 and kod[2] == '-' and (kod[:2] + kod[3:]).isdigit()\n",
          T('Długość 6, myślnik na pozycji 2, a reszta to cyfry.', 'Length 6, a dash at position 2 and the rest digits.')),
      ],
    },
  ],
});
