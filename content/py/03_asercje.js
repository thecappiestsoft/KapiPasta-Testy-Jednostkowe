// Dział 3: Asercje równości i wartości logicznych
const NARZ = c`def powitanie(imie):
    return 'Cześć, ' + imie + '!'


def czy_parzysta(n):
    return n % 2 == 0


def czy_pelnoletni(wiek):
    return wiek >= 18


def znajdz_ucznia(lista, imie):
    for u in lista:
        if u == imie:
            return u
    return None
`;
const STAT = c`def srednia(oceny):
    return sum(oceny) / len(oceny)


def bmi(waga, wzrost):
    return waga / wzrost ** 2


def vat(kwota):
    return kwota * 0.23
`;
const ut = (imp, tests, o) => UT(imp, 'TestNarzedzia', tests, o);

CH({
  id: 'asercje',
  icon: { strazak: '🧯', fotograf: '🔍', nauczyciel: '✅' },
  name: { neutral: T('Asercje równości i logiczne', 'Equality and boolean assertions'), strazak: T('Czujniki i alarmy', 'Sensors and alarms'), fotograf: T('Ostrość i ekspozycja', 'Focus and exposure'), nauczyciel: T('Klucz odpowiedzi', 'The answer key') },
  topic: T('assertEqual, assertNotEqual, assertTrue, assertFalse, assertIsNone, assertIn, assertAlmostEqual, assert w pytest', 'assertEqual, assertNotEqual, assertTrue, assertFalse, assertIsNone, assertIn, assertAlmostEqual, assert in pytest'),
  outcomes: T('Używa podstawowych metod asercji do sprawdzania liczb, napisów i wartości logicznych.', 'Uses the basic assertion methods to check numbers, strings and boolean values.'),
  lessons: [
    {
      id: 'py-equal', title: T('assertEqual i assertNotEqual', 'assertEqual and assertNotEqual'),
      theory: T(`<p>Najważniejsza asercja to <code>assertEqual(wynik, oczekiwane)</code> – test przechodzi, gdy obie wartości są równe (<code>==</code>). Działa dla liczb, napisów, list, krotek i słowników.</p>
${TABLE(['asercja', 'przechodzi, gdy'], [
  ['<code>assertEqual(a, b)</code>', '<code>a == b</code>'],
  ['<code>assertNotEqual(a, b)</code>', '<code>a != b</code>'],
  ['<code>assertEqual(a, b, msg="…")</code>', 'jak wyżej, a przy błędzie dopisuje Twój komunikat'],
])}
${PRE(`self.assertEqual(dodaj(2, 3), 5)                 # liczby
self.assertEqual(powitanie('Ola'), 'Cześć, Ola!')  # napisy – co do znaku!
self.assertNotEqual(szyfruj('abc'), 'abc')       # szyfr coś zmienia`)}
<p>Napisy porównywane są <b>dokładnie</b>: wielkość liter, spacje, kropki i polskie znaki mają znaczenie. <code>'Ola' != 'ola'</code>.</p>
${TIP('Przyjęta kolejność to <code>assertEqual(wynik, oczekiwane)</code> – wtedy komunikat <code>5 != 6</code> czyta się „dostałem 5, a miało być 6”. Dla wyniku testu kolejność nie ma znaczenia.')}`,
      `<p>The most important assertion is <code>assertEqual(result, expected)</code> – the test passes when both values are equal (<code>==</code>). It works for numbers, strings, lists, tuples and dictionaries.</p>
${TABLE(['assertion', 'passes when'], [
  ['<code>assertEqual(a, b)</code>', '<code>a == b</code>'],
  ['<code>assertNotEqual(a, b)</code>', '<code>a != b</code>'],
  ['<code>assertEqual(a, b, msg="…")</code>', 'as above, and adds your message on failure'],
])}
${PRE(`self.assertEqual(dodaj(2, 3), 5)                 # numbers
self.assertEqual(powitanie('Ola'), 'Cześć, Ola!')  # strings – character by character!
self.assertNotEqual(szyfruj('abc'), 'abc')       # a cipher changes something`)}
<p>Strings are compared <b>exactly</b>: letter case, spaces, dots and Polish letters matter. <code>'Ola' != 'ola'</code>.</p>
${TIP('The usual order is <code>assertEqual(result, expected)</code> – then <code>5 != 6</code> reads “I got 5 but it should be 6”. For the test outcome the order does not matter.')}`),
      ex: [
        EX({ 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import powitanie', [['test_powitanie_ola', "self.assertEqual(powitanie('Ola'), 'Cześć, Ola!')"], ['test_powitanie_bez_wykrzyknika', "self.assertEqual(powitanie('Ola'), 'Cześć, Ola')"], ['test_powitanie_nie_jest_puste', "self.assertNotEqual(powitanie(''), '')"]]) }, T('Drugi test oczekuje napisu bez „!” – napisy muszą być identyczne co do znaku.', 'The second test expects the string without “!” – strings must match character by character.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy przechodzi <code>self.assertEqual(a, b)</code>?', 'When does <code>self.assertEqual(a, b)</code> pass?'), [T('Gdy a == b', 'When a == b'), T('Gdy a != b', 'When a != b'), T('Gdy a jest prawdą', 'When a is true'), T('Gdy a i b są tego samego typu', 'When a and b have the same type')], T('assertEqual porównuje wartości operatorem <code>==</code>.', 'assertEqual compares values with <code>==</code>.')),
        RES(1, { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import powitanie', [['test_ola', "self.assertEqual(powitanie('Ola'), 'Cześć, Ola!')"], ['test_mala_litera', "self.assertEqual(powitanie('ola'), 'Cześć, Ola!')"], ['test_kapi', "self.assertEqual(powitanie('Kapi'), 'Cześć, Kapi!')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('<code>"ola"</code> ≠ <code>"Ola"</code> – wielkość liter ma znaczenie, więc test_mala_litera jest czerwony.', '<code>"ola"</code> ≠ <code>"Ola"</code> – letter case matters, so test_mala_litera is red.')),
        FILL(1, T('Uzupełnij asercję sprawdzającą równość.', 'Complete the equality assertion.'), { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import powitanie', [['test_powitanie', "self.___(powitanie('Ala'), 'Cześć, Ala!')"]]) }, ['assertEqual'], T('<code>self.assertEqual(wynik, oczekiwane)</code>.', '<code>self.assertEqual(result, expected)</code>.')),
        BUG(1, { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import powitanie', [['test_powitanie', "self.assertEquals(powitanie('Ala'), 'Cześć, Ala!')"]]) }, 'assertEquals', "        self.assertEqual(powitanie('Ala'), 'Cześć, Ala!')", T('<code>assertEquals</code> (z „s”) to stara nazwa usunięta z Pythona 3.12 – teraz to <code>AttributeError</code>. Poprawnie: <code>assertEqual</code>.', '<code>assertEquals</code> (with “s”) is an old name removed in Python 3.12 – now it is an <code>AttributeError</code>. Correct: <code>assertEqual</code>.')),
        QZ(1, T('Test: <code>self.assertEqual(odejmij(5, 2), 4)</code>, a <code>odejmij(5, 2)</code> zwraca 3. Jaki będzie komunikat?', 'Test: <code>self.assertEqual(odejmij(5, 2), 4)</code> and <code>odejmij(5, 2)</code> returns 3. What will the message be?'), ['AssertionError: 3 != 4', 'AssertionError: 4 != 3', 'AssertionError: 3 == 4', 'ValueError: 3'], T('Najpierw pierwszy argument (wynik 3), potem drugi (oczekiwane 4).', 'First the first argument (result 3), then the second (expected 4).')),
        FILL(2, T('Szyfr musi zmienić tekst. Uzupełnij asercję, która przejdzie, gdy wynik jest INNY niż wejście.', 'A cipher must change the text. Complete the assertion that passes when the result is DIFFERENT from the input.'), { 'szyfr.py': "def szyfruj(tekst):\n    return tekst[::-1].upper()\n", 'test_szyfr.py': UT('from szyfr import szyfruj', 'TestSzyfr', [['test_szyfr_zmienia_tekst', "self.___(szyfruj('kapi'), 'kapi')"]]) }, ['assertNotEqual'], T('<code>assertNotEqual(a, b)</code> przechodzi, gdy <code>a != b</code>.', '<code>assertNotEqual(a, b)</code> passes when <code>a != b</code>.')),
        WHICH(2, { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import powitanie', [['test_a', "self.assertEqual(powitanie('Ewa'), 'Cześć, Ewa!')"], ['test_b', "self.assertEqual(powitanie('Ewa'), 'Cześć,Ewa!')"], ['test_c', "self.assertEqual(powitanie('Ewa'), 'Czesc, Ewa!')"], ['test_d', "self.assertNotEqual(powitanie('Ewa'), 'Cześć, Ewa!')"]]) }, ['test_b, test_c, test_d', 'test_b, test_c', 'test_d', 'test_b'],
          T('test_b: brak spacji; test_c: brak „ś”; test_d: wynik JEST równy, więc assertNotEqual nie przechodzi.', 'test_b: missing space; test_c: missing “ś”; test_d: the result IS equal, so assertNotEqual fails.')),
        QZ(2, T('Co da parametr <code>msg</code> w <code>self.assertEqual(wynik, 6, msg="Ocena za 100 pkt")</code>?', 'What does <code>msg</code> do in <code>self.assertEqual(wynik, 6, msg="Ocena za 100 pkt")</code>?'), [T('Dopisze ten tekst do komunikatu, gdy test nie przejdzie', 'Adds this text to the message when the test fails'), T('Wypisze tekst zawsze, także gdy test przejdzie', 'Prints the text always, even when the test passes'), T('Zmieni nazwę testu', 'Renames the test'), T('Porówna wynik z tekstem zamiast z 6', 'Compares the result with the text instead of 6')], T('Komunikat pomaga zrozumieć, który przypadek zawiódł – widać go tylko przy błędzie.', 'The message helps understand which case failed – it appears only on failure.')),
        BUG(2, { 'oceny.py': c`def ocena(punkty):
    if punkty >= 90:
        return 6
    if punkty >= 75:
        return 5
    if punkty >= 60:
        return 4
    return 1
`, 'test_oceny.py': UT('from oceny import ocena', 'TestOcena', [['test_90_punktow_to_szostka', 'self.assertEqual(ocena(90), 6)'], ['test_80_punktow_to_piatka', 'self.assertEqual(ocena(80), 5)'], ['test_60_punktow_to_czworka', "self.assertEqual(ocena(60), '4')"]]) }, "ocena(60), '4'", '        self.assertEqual(ocena(60), 4)', T("Funkcja zwraca liczbę <code>4</code>, a test oczekuje napisu <code>'4'</code>. <code>4 != '4'</code> – typy też muszą się zgadzać.", "The function returns the number <code>4</code> but the test expects the string <code>'4'</code>. <code>4 != '4'</code> – types must match too."), { noerr: true }),
        TESTS(2, T('Napisz testy funkcji <code>powitanie</code>: dla dwóch różnych imion sprawdź cały napis (co do znaku).', 'Write tests of <code>powitanie</code>: for two different names check the whole string (character by character).'),
          { 'narzedzia.py': NARZ }, 'test_narzedzia.py', 'import unittest\nfrom narzedzia import powitanie\n',
          UT('from narzedzia import powitanie', 'TestPowitanie', [['test_powitanie_ola', "self.assertEqual(powitanie('Ola'), 'Cześć, Ola!')"], ['test_powitanie_kapi', "self.assertEqual(powitanie('Kapi'), 'Cześć, Kapi!')"]], { main: false }),
          [[T('brak wykrzyknika', 'no exclamation mark'), "+ '!'", "+ ''"], [T('brak spacji po przecinku', 'no space after the comma'), "'Cześć, '", "'Cześć,'"], [T('zawsze to samo imię', 'always the same name'), "+ imie +", "+ 'Ola' +"], [T('imię wielkimi literami', 'name in upper case'), '+ imie +', '+ imie.upper() +']],
          T('Dwa imiona, np. „Ola” i „Kapi” – jedno imię nie wykryje funkcji, która zawsze wstawia „Ola”.', 'Two names, e.g. “Ola” and “Kapi” – one name will not catch a function that always inserts “Ola”.'), { min: 2 }),
        QZ(3, T('Która asercja przejdzie?', 'Which assertion passes?'), ['self.assertEqual([1, 2], [1, 2])', 'self.assertEqual([1, 2], [2, 1])', "self.assertEqual('5', 5)", 'self.assertEqual((1, 2), [1, 2])'], T('Listy są równe, gdy mają te same elementy w tej samej kolejności. Krotka ≠ lista, napis ≠ liczba.', 'Lists are equal when they have the same elements in the same order. A tuple ≠ a list, a string ≠ a number.')),
        TESTS(3, T('Moduł <code>oceny.py</code> zamienia punkty (0–100) na oceny 1–6 według progów 30/50/70/85/95. Napisz testy, które sprawdzą każdą ocenę.', '<code>oceny.py</code> turns points (0–100) into grades 1–6 using the limits 30/50/70/85/95. Write tests that check every grade.'),
          { 'oceny.py': c`def ocena(pkt):
    if pkt >= 95:
        return 6
    if pkt >= 85:
        return 5
    if pkt >= 70:
        return 4
    if pkt >= 50:
        return 3
    if pkt >= 30:
        return 2
    return 1
` }, 'test_oceny.py', 'import unittest\nfrom oceny import ocena\n\n\nclass TestOcena(unittest.TestCase):\n    def test_szostka(self):\n        self.assertEqual(ocena(100), 6)\n',
          UT('from oceny import ocena', 'TestOcena', [['test_szostka', 'self.assertEqual(ocena(100), 6)'], ['test_piatka', 'self.assertEqual(ocena(90), 5)'], ['test_czworka', 'self.assertEqual(ocena(75), 4)'], ['test_trojka', 'self.assertEqual(ocena(60), 3)'], ['test_dwojka', 'self.assertEqual(ocena(40), 2)'], ['test_jedynka', 'self.assertEqual(ocena(10), 1)']], { main: false }),
          [[T('piątka zwraca 6', 'a five returns 6'), 'return 5', 'return 6'], [T('czwórka zwraca 3', 'a four returns 3'), 'return 4', 'return 3'], [T('trójka zwraca 2', 'a three returns 2'), 'return 3', 'return 2'], [T('dwójka zwraca 1', 'a two returns 1'), 'return 2\n', 'return 1\n'], [T('jedynka zwraca 0', 'a one returns 0'), 'return 1\n', 'return 0\n']],
          T('Jeden test na każdą ocenę: np. 100, 90, 75, 60, 40, 10 punktów.', 'One test per grade: e.g. 100, 90, 75, 60, 40, 10 points.'), { min: 6 }),
        IMPL(3, T('Testy opisują funkcję <code>inicjaly(imie, nazwisko)</code>. Napisz ją tak, by testy były zielone.', 'The tests describe <code>inicjaly(imie, nazwisko)</code>. Write it so the tests are green.'),
          { 'test_napisy.py': UT('from napisy import inicjaly', 'TestInicjaly', [['test_jan_kowalski', "self.assertEqual(inicjaly('Jan', 'Kowalski'), 'J.K.')"], ['test_male_litery', "self.assertEqual(inicjaly('ola', 'nowak'), 'O.N.')"], ['test_polskie_znaki', "self.assertEqual(inicjaly('łucja', 'żak'), 'Ł.Ż.')"]]) }, 'napisy.py', 'def inicjaly(imie, nazwisko):\n    return imie[0] + nazwisko[0]\n', "def inicjaly(imie, nazwisko):\n    return imie[0].upper() + '.' + nazwisko[0].upper() + '.'\n",
          T('Pierwsza litera <code>[0]</code>, wielka (<code>.upper()</code>) i kropka po każdej.', 'The first letter <code>[0]</code>, upper case (<code>.upper()</code>) and a dot after each.')),
      ],
    },
    {
      id: 'py-bool', title: T('assertTrue, assertFalse, assertIsNone, assertIn', 'assertTrue, assertFalse, assertIsNone, assertIn'),
      theory: T(`<p>Gdy funkcja odpowiada „tak/nie” (zwraca <code>True</code>/<code>False</code>), wygodniej użyć asercji logicznych:</p>
${TABLE(['asercja', 'przechodzi, gdy'], [
  ['<code>assertTrue(x)</code>', '<code>x</code> jest prawdą (<code>bool(x)</code> to <code>True</code>)'],
  ['<code>assertFalse(x)</code>', '<code>x</code> jest fałszem (<code>False</code>, <code>0</code>, <code>""</code>, <code>[]</code>, <code>None</code>)'],
  ['<code>assertIsNone(x)</code> / <code>assertIsNotNone(x)</code>', '<code>x is None</code> / <code>x is not None</code>'],
  ['<code>assertIn(a, b)</code> / <code>assertNotIn(a, b)</code>', '<code>a in b</code> – element w liście, fragment w napisie'],
  ['<code>assertIs(a, b)</code>', '<code>a is b</code> – ten sam obiekt'],
  ['<code>assertGreater(a, b)</code>, <code>assertLess</code>, <code>…Equal</code>', '<code>a &gt; b</code>, <code>a &lt; b</code>, <code>&gt;=</code>, <code>&lt;=</code>'],
])}
${PRE(`self.assertTrue(czy_parzysta(4))
self.assertFalse(czy_pelnoletni(17))
self.assertIsNone(znajdz_ucznia(['Ola'], 'Ala'))
self.assertIn('Kapi', powitanie('Kapi'))`)}
${TIP('<code>assertTrue(x)</code> przepuści też <code>1</code>, <code>"tak"</code> czy niepustą listę. Gdy funkcja MA zwracać dokładnie <code>True</code>, pewniej jest napisać <code>assertIs(x, True)</code> albo <code>assertEqual(x, True)</code>.')}`,
      `<p>When a function answers “yes/no” (returns <code>True</code>/<code>False</code>), boolean assertions are handier:</p>
${TABLE(['assertion', 'passes when'], [
  ['<code>assertTrue(x)</code>', '<code>x</code> is truthy (<code>bool(x)</code> is <code>True</code>)'],
  ['<code>assertFalse(x)</code>', '<code>x</code> is falsy (<code>False</code>, <code>0</code>, <code>""</code>, <code>[]</code>, <code>None</code>)'],
  ['<code>assertIsNone(x)</code> / <code>assertIsNotNone(x)</code>', '<code>x is None</code> / <code>x is not None</code>'],
  ['<code>assertIn(a, b)</code> / <code>assertNotIn(a, b)</code>', '<code>a in b</code> – an element in a list, a fragment in a string'],
  ['<code>assertIs(a, b)</code>', '<code>a is b</code> – the same object'],
  ['<code>assertGreater(a, b)</code>, <code>assertLess</code>, <code>…Equal</code>', '<code>a &gt; b</code>, <code>a &lt; b</code>, <code>&gt;=</code>, <code>&lt;=</code>'],
])}
${PRE(`self.assertTrue(czy_parzysta(4))
self.assertFalse(czy_pelnoletni(17))
self.assertIsNone(znajdz_ucznia(['Ola'], 'Ala'))
self.assertIn('Kapi', powitanie('Kapi'))`)}
${TIP('<code>assertTrue(x)</code> also accepts <code>1</code>, <code>"yes"</code> or a non-empty list. When a function MUST return exactly <code>True</code>, it is safer to write <code>assertIs(x, True)</code> or <code>assertEqual(x, True)</code>.')}`),
      ex: [
        EX({ 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import czy_parzysta, czy_pelnoletni, znajdz_ucznia', [['test_4_jest_parzyste', 'self.assertTrue(czy_parzysta(4))'], ['test_7_nie_jest_parzyste', 'self.assertFalse(czy_parzysta(7))'], ['test_17_lat_to_nie_pelnoletni', 'self.assertFalse(czy_pelnoletni(17))'], ['test_brak_ucznia_zwraca_none', "self.assertIsNone(znajdz_ucznia(['Ola', 'Ela'], 'Ala'))"]]) }, T('Cztery asercje logiczne – wszystkie zielone.', 'Four boolean assertions – all green.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Funkcja <code>czy_parzysta(n)</code> zwraca <code>True</code> albo <code>False</code>. Która asercja sprawdzi, że 10 jest parzyste?', '<code>czy_parzysta(n)</code> returns <code>True</code> or <code>False</code>. Which assertion checks that 10 is even?'), ['self.assertTrue(czy_parzysta(10))', 'self.assertFalse(czy_parzysta(10))', 'self.assertIsNone(czy_parzysta(10))', 'self.assertEqual(czy_parzysta(10), 10)'], T('Dla wyniku logicznego najprościej <code>assertTrue</code> / <code>assertFalse</code>.', 'For a boolean result the simplest is <code>assertTrue</code> / <code>assertFalse</code>.')),
        FILL(1, T('Uzupełnij asercje: 18 lat to pełnoletność, 17 – nie.', 'Complete the assertions: 18 is adult, 17 is not.'), { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import czy_pelnoletni', [['test_18_lat', 'self.___(czy_pelnoletni(18))'], ['test_17_lat', 'self.___(czy_pelnoletni(17))']]) }, ['assertTrue', 'assertFalse'], T('18 ≥ 18 → <code>True</code>, 17 ≥ 18 → <code>False</code>.', '18 ≥ 18 → <code>True</code>, 17 ≥ 18 → <code>False</code>.')),
        RES(1, { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import czy_parzysta', [['test_zero', 'self.assertTrue(czy_parzysta(0))'], ['test_ujemna', 'self.assertTrue(czy_parzysta(-3))'], ['test_duza', 'self.assertFalse(czy_parzysta(1001))']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('0 jest parzyste (✔), −3 nieparzyste, więc assertTrue nie przejdzie (✘), 1001 nieparzyste (✔).', '0 is even (✔), −3 is odd so assertTrue fails (✘), 1001 is odd (✔).')),
        FILL(1, T('Funkcja zwraca <code>None</code>, gdy nie znajdzie ucznia. Uzupełnij asercję.', 'The function returns <code>None</code> when it finds no student. Complete the assertion.'), { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import znajdz_ucznia', [['test_brak_ucznia', "self.___(znajdz_ucznia(['Ola'], 'Ewa'))"]]) }, ['assertIsNone'], T('<code>assertIsNone(x)</code> sprawdza <code>x is None</code>.', '<code>assertIsNone(x)</code> checks <code>x is None</code>.')),
        QZ(1, T('Która asercja sprawdzi, że w napisie <code>wynik</code> występuje słowo „Kapi”?', 'Which assertion checks that the string <code>wynik</code> contains “Kapi”?'), ["self.assertIn('Kapi', wynik)", "self.assertIn(wynik, 'Kapi')", "self.assertEqual('Kapi', wynik)", "self.assertTrue('Kapi')"], T('<code>assertIn(fragment, całość)</code> – najpierw szukane, potem gdzie szukamy.', '<code>assertIn(part, whole)</code> – first what we look for, then where.')),
        WHICH(2, { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import znajdz_ucznia, powitanie', [['test_a', "self.assertIsNotNone(znajdz_ucznia(['Ola', 'Ala'], 'Ala'))"], ['test_b', "self.assertIn('ola', powitanie('Ola'))"], ['test_c', "self.assertNotIn('?', powitanie('Ola'))"], ['test_d', "self.assertIsNone(znajdz_ucznia([], 'Ola'))"]]) }, ['test_b', 'test_a', 'test_b, test_c', '—'],
          T('<code>"ola"</code> (małe o) nie występuje w <code>"Cześć, Ola!"</code> – test_b jest czerwony.', '<code>"ola"</code> (lower-case o) does not occur in <code>"Cześć, Ola!"</code> – test_b is red.')),
        BUG(2, { 'narzedzia.py': NARZ, 'test_narzedzia.py': ut('from narzedzia import czy_pelnoletni', [['test_dorosly_ma_20_lat', 'self.assertTrue(czy_pelnoletni(20))'], ['test_dziecko_ma_10_lat', 'self.assertTrue(czy_pelnoletni(10))']]) }, 'czy_pelnoletni(10)', '        self.assertFalse(czy_pelnoletni(10))', T('10-latek nie jest pełnoletni – test powinien używać <code>assertFalse</code>.', 'A 10-year-old is not an adult – the test should use <code>assertFalse</code>.'), { noerr: true }),
        QZ(2, T('Funkcja błędnie zwraca napis <code>"False"</code> zamiast wartości <code>False</code>. Czy <code>self.assertTrue(f())</code> to wykryje?', 'A function wrongly returns the string <code>"False"</code> instead of <code>False</code>. Will <code>self.assertTrue(f())</code> catch it?'), [T('Nie – niepusty napis jest „prawdziwy”, więc test przejdzie', 'No – a non-empty string is truthy, so the test passes'), T('Tak – test będzie czerwony', 'Yes – the test will be red'), T('Tak – będzie błąd TypeError', 'Yes – there will be a TypeError'), T('Nie – unittest nie przyjmuje napisów', 'No – unittest does not accept strings')], T('<code>bool("False")</code> to <code>True</code>! Do sprawdzenia dokładnie <code>True</code> użyj <code>assertIs(f(), True)</code>.', '<code>bool("False")</code> is <code>True</code>! To check exactly <code>True</code> use <code>assertIs(f(), True)</code>.')),
        RES(2, { 'flagi.py': "def czy_aktywny(konto):\n    return 'tak' if konto else ''\n", 'test_flagi.py': UT('from flagi import czy_aktywny', 'TestFlagi', [['test_aktywny_true', "self.assertTrue(czy_aktywny('ola'))"], ['test_aktywny_dokladnie_true', "self.assertIs(czy_aktywny('ola'), True)"], ['test_nieaktywny', "self.assertFalse(czy_aktywny(''))"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('Funkcja zwraca napisy zamiast bool. <code>assertTrue("tak")</code> przechodzi, ale <code>assertIs("tak", True)</code> – już nie.', 'The function returns strings instead of bools. <code>assertTrue("tak")</code> passes, but <code>assertIs("tak", True)</code> does not.')),
        TESTS(2, T('Napisz testy funkcji <code>czy_pelnoletni</code>: co najmniej jeden przypadek <code>True</code> i jeden <code>False</code>, w tym granica 18.', 'Write tests of <code>czy_pelnoletni</code>: at least one <code>True</code> case and one <code>False</code>, including the limit 18.'),
          { 'narzedzia.py': NARZ }, 'test_narzedzia.py', 'import unittest\nfrom narzedzia import czy_pelnoletni\n',
          UT('from narzedzia import czy_pelnoletni', 'TestPelnoletni', [['test_18_lat_jest_pelnoletni', 'self.assertTrue(czy_pelnoletni(18))'], ['test_17_lat_nie_jest_pelnoletni', 'self.assertFalse(czy_pelnoletni(17))']], { main: false }),
          [[T('próg > zamiast >=', 'limit > instead of >='), 'wiek >= 18', 'wiek > 18'], [T('próg 17', 'limit 17'), 'wiek >= 18', 'wiek >= 17'], [T('zawsze True', 'always True'), 'return wiek >= 18', 'return True'], [T('zawsze False', 'always False'), 'return wiek >= 18', 'return False']],
          T('Sprawdź 18 (<code>assertTrue</code>) i 17 (<code>assertFalse</code>).', 'Check 18 (<code>assertTrue</code>) and 17 (<code>assertFalse</code>).'), { min: 2, need: [['assertTrue', 'Użyj assertTrue.', 'Use assertTrue.'], ['assertFalse', 'Użyj assertFalse.', 'Use assertFalse.']] }),
        TESTS(3, T('Napisz testy funkcji <code>znajdz_ucznia(lista, imie)</code>: gdy uczeń jest – zwraca jego imię; gdy go nie ma – <code>None</code>; dla pustej listy – <code>None</code>.', 'Write tests of <code>znajdz_ucznia(lista, imie)</code>: when the student is there it returns the name; when not – <code>None</code>; for an empty list – <code>None</code>.'),
          { 'narzedzia.py': NARZ }, 'test_narzedzia.py', 'import unittest\nfrom narzedzia import znajdz_ucznia\n',
          UT('from narzedzia import znajdz_ucznia', 'TestZnajdzUcznia', [['test_znajduje_ucznia', "self.assertEqual(znajdz_ucznia(['Ola', 'Ala'], 'Ala'), 'Ala')"], ['test_brak_ucznia_zwraca_none', "self.assertIsNone(znajdz_ucznia(['Ola'], 'Ewa'))"], ['test_pusta_lista_zwraca_none', "self.assertIsNone(znajdz_ucznia([], 'Ola'))"]], { main: false }),
          [[T('zwraca pierwszego ucznia z listy', 'returns the first student of the list'), 'return u\n', 'return lista[0]\n'], [T('zamiast None zwraca pusty napis', 'returns an empty string instead of None'), 'return None', "return ''"], [T('sprawdza tylko pierwszy element', 'checks only the first element'), '            return u\n    return None', '            return u\n        return None\n    return None']],
          T('Szukaj ucznia, który NIE jest pierwszy na liście, a brak sprawdzaj przez <code>assertIsNone</code> (pusty napis to nie <code>None</code>!).', 'Look for a student who is NOT first in the list, and check “not found” with <code>assertIsNone</code> (an empty string is not <code>None</code>!).'), { min: 2 }),
        QZ(3, T('Który zapis najlepiej sprawdza, że wynik jest większy od 0 i daje czytelny komunikat przy błędzie?', 'Which line best checks that the result is greater than 0 and gives a readable message on failure?'), ['self.assertGreater(wynik, 0)', 'self.assertTrue(wynik > 0)', 'self.assertEqual(wynik > 0, True)', 'assert wynik'], T('<code>assertGreater</code> przy błędzie pokaże np. <code>-3 not greater than 0</code>. <code>assertTrue(wynik > 0)</code> powie tylko <code>False is not true</code>.', '<code>assertGreater</code> shows e.g. <code>-3 not greater than 0</code> on failure. <code>assertTrue(wynik > 0)</code> only says <code>False is not true</code>.')),
        IMPL(3, T('Testy opisują funkcję <code>czy_haslo_silne(haslo)</code>. Napisz ją.', 'The tests describe <code>czy_haslo_silne(haslo)</code>. Write it.'),
          { 'test_haslo.py': UT('from haslo import czy_haslo_silne', 'TestHaslo', [['test_dlugie_z_cyfra', "self.assertIs(czy_haslo_silne('kapibara7'), True)"], ['test_za_krotkie', "self.assertIs(czy_haslo_silne('kapi7'), False)"], ['test_bez_cyfry', "self.assertIs(czy_haslo_silne('kapibaraa'), False)"], ['test_dokladnie_8_znakow', "self.assertIs(czy_haslo_silne('kapibar1'), True)"]]) }, 'haslo.py', 'def czy_haslo_silne(haslo):\n    pass\n', 'def czy_haslo_silne(haslo):\n    return len(haslo) >= 8 and any(z.isdigit() for z in haslo)\n',
          T('Min. 8 znaków i co najmniej jedna cyfra. Zwracaj prawdziwe <code>True</code>/<code>False</code> – testy używają <code>assertIs</code>.', 'At least 8 characters and at least one digit. Return real <code>True</code>/<code>False</code> – the tests use <code>assertIs</code>.')),
      ],
    },
    {
      id: 'py-float', title: T('Ułamki: assertAlmostEqual i pytest', 'Fractions: assertAlmostEqual and pytest'),
      theory: T(`<p>Liczby zmiennoprzecinkowe (<code>float</code>) są w komputerze <b>przybliżone</b>: <code>0.1 + 0.2</code> to <code>0.30000000000000004</code>. Dlatego <code>assertEqual(0.1 + 0.2, 0.3)</code> nie przejdzie! Do ułamków używamy:</p>
${TABLE(['asercja', 'przechodzi, gdy'], [
  ['<code>assertAlmostEqual(a, b)</code>', '<code>round(a - b, 7) == 0</code> (7 miejsc po przecinku)'],
  ['<code>assertAlmostEqual(a, b, places=2)</code>', 'równe po zaokrągleniu różnicy do 2 miejsc'],
  ['<code>assertAlmostEqual(a, b, delta=0.01)</code>', '<code>|a − b| &lt;= 0.01</code>'],
])}
${PRE(`self.assertAlmostEqual(srednia([4, 5, 5]), 4.6667, places=3)
self.assertAlmostEqual(bmi(70, 1.75), 22.86, delta=0.01)`)}
<p><b>pytest</b> to drugi popularny framework. Zamiast metod <code>self.assert…</code> pisze się zwykłe <code>assert</code>, a test to funkcja zaczynająca się od <code>test_</code> (bez klasy):</p>
${PRE(`import pytest
from statystyka import srednia

def test_srednia_trzech_ocen():
    assert srednia([4, 5, 5]) == pytest.approx(4.6667, abs=0.001)

def test_srednia_rownych():
    assert srednia([3, 3]) == 3`)}
${TIP('Na egzaminie wybierz jeden framework i trzymaj się go. W Pythonie najczęściej <code>unittest</code> (jest wbudowany), ale pytest też jest dozwolony.')}`,
      `<p>Floating-point numbers (<code>float</code>) are <b>approximate</b> in a computer: <code>0.1 + 0.2</code> is <code>0.30000000000000004</code>. That is why <code>assertEqual(0.1 + 0.2, 0.3)</code> fails! For fractions we use:</p>
${TABLE(['assertion', 'passes when'], [
  ['<code>assertAlmostEqual(a, b)</code>', '<code>round(a - b, 7) == 0</code> (7 decimal places)'],
  ['<code>assertAlmostEqual(a, b, places=2)</code>', 'equal after rounding the difference to 2 places'],
  ['<code>assertAlmostEqual(a, b, delta=0.01)</code>', '<code>|a − b| &lt;= 0.01</code>'],
])}
${PRE(`self.assertAlmostEqual(srednia([4, 5, 5]), 4.6667, places=3)
self.assertAlmostEqual(bmi(70, 1.75), 22.86, delta=0.01)`)}
<p><b>pytest</b> is the other popular framework. Instead of <code>self.assert…</code> methods you write plain <code>assert</code>, and a test is a function starting with <code>test_</code> (no class):</p>
${PRE(`import pytest
from statystyka import srednia

def test_srednia_trzech_ocen():
    assert srednia([4, 5, 5]) == pytest.approx(4.6667, abs=0.001)

def test_srednia_rownych():
    assert srednia([3, 3]) == 3`)}
${TIP('At the exam pick one framework and stick to it. In Python it is usually <code>unittest</code> (built in), but pytest is allowed too.')}`),
      ex: [
        EX({ 'statystyka.py': STAT, 'test_statystyka.py': UT('from statystyka import srednia, bmi', 'TestStatystyka', [['test_srednia_assertEqual', 'self.assertEqual(srednia([4, 5, 5]), 4.67)'], ['test_srednia_almost', 'self.assertAlmostEqual(srednia([4, 5, 5]), 4.67, places=2)'], ['test_bmi_delta', 'self.assertAlmostEqual(bmi(70, 1.75), 22.86, delta=0.01)']]) }, T('4.666… ≠ 4.67, ale po zaokrągleniu do 2 miejsc – równe.', '4.666… ≠ 4.67, but after rounding to 2 places – equal.'), { green: false, scene: { s: 'tests' } }),
        EX({ 'statystyka.py': STAT, 'test_statystyka.py': PT('import pytest\nfrom statystyka import srednia, vat', [['test_srednia_trzech_ocen', 'assert srednia([4, 5, 5]) == pytest.approx(4.6667, abs=0.001)'], ['test_vat_od_100', 'assert vat(100) == pytest.approx(23)']]) }, T('Te same sprawdzenia w pytest: zwykłe assert i pytest.approx.', 'The same checks in pytest: plain assert and pytest.approx.'), Object.assign({ scene: { s: 'tests' } }, PYT)),
      ],
      tasks: [
        QZ(1, T('Ile wynosi w Pythonie <code>0.1 + 0.2 == 0.3</code>?', 'What is <code>0.1 + 0.2 == 0.3</code> in Python?'), ['False', 'True', 'Error', 'None'], T('Ułamki dziesiętne są przybliżane w zapisie dwójkowym: suma to 0.30000000000000004.', 'Decimal fractions are approximated in binary: the sum is 0.30000000000000004.')),
        QZ(1, T('Którą asercją porównasz wynik <code>float</code> z oczekiwaną wartością?', 'Which assertion compares a <code>float</code> result with the expected value?'), ['assertAlmostEqual', 'assertEqual', 'assertIs', 'assertIn'], T('<code>assertAlmostEqual</code> porównuje z tolerancją (domyślnie 7 miejsc po przecinku).', '<code>assertAlmostEqual</code> compares with tolerance (7 decimal places by default).')),
        RES(1, { 'statystyka.py': STAT, 'test_statystyka.py': UT('from statystyka import vat', 'TestVat', [['test_vat_equal', 'self.assertEqual(vat(0.1), 0.023)'], ['test_vat_almost', 'self.assertAlmostEqual(vat(0.1), 0.023)'], ['test_vat_100', 'self.assertAlmostEqual(vat(100), 23)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('<code>0.1 * 0.23</code> to w komputerze <code>0.023000000000000003</code> – assertEqual zawodzi, assertAlmostEqual przechodzi.', 'In a computer <code>0.1 * 0.23</code> is <code>0.023000000000000003</code> – assertEqual fails, assertAlmostEqual passes.')),
        FILL(1, T('Porównaj średnią z dokładnością do 2 miejsc po przecinku.', 'Compare the mean to 2 decimal places.'), { 'statystyka.py': STAT, 'test_statystyka.py': UT('from statystyka import srednia', 'TestSrednia', [['test_srednia', 'self.assertAlmostEqual(srednia([2, 3, 3]), 2.67, ___=2)']]) }, ['places'], T('Parametr <code>places</code> to liczba miejsc po przecinku.', 'The <code>places</code> parameter is the number of decimal places.')),
        QZ(1, T('Jak wygląda test w pytest?', 'What does a pytest test look like?'), [T('Funkcja test_… ze zwykłym assert', 'A test_… function with a plain assert'), T('Klasa dziedzicząca po pytest.TestCase', 'A class inheriting from pytest.TestCase'), T('Funkcja main() z print', 'A main() function with print'), T('Plik .txt z oczekiwanym wynikiem', 'A .txt file with the expected output')], T('pytest znajduje funkcje <code>test_…</code> w plikach <code>test_*.py</code> i sprawdza instrukcje <code>assert</code>.', 'pytest finds <code>test_…</code> functions in <code>test_*.py</code> files and checks <code>assert</code> statements.')),
        FILL(2, T('Uzupełnij asercję z tolerancją 0.1.', 'Complete the assertion with a tolerance of 0.1.'), { 'statystyka.py': STAT, 'test_statystyka.py': UT('from statystyka import bmi', 'TestBmi', [['test_bmi', 'self.assertAlmostEqual(bmi(80, 1.8), 24.7, ___=0.1)']]) }, ['delta'], T('<code>delta=0.1</code> – różnica może wynosić najwyżej 0.1 (24.69… mieści się).', '<code>delta=0.1</code> – the difference can be at most 0.1 (24.69… fits).')),
        WHICH(2, { 'statystyka.py': STAT, 'test_statystyka.py': UT('from statystyka import srednia', 'TestSrednia', [['test_a', 'self.assertAlmostEqual(srednia([1, 2]), 1.5)'], ['test_b', 'self.assertAlmostEqual(srednia([1, 1, 2]), 1.33, places=2)'], ['test_c', 'self.assertAlmostEqual(srednia([1, 1, 2]), 1.33)'], ['test_d', 'self.assertAlmostEqual(srednia([5, 6]), 5.4, delta=0.1)']]) }, ['test_c', 'test_c, test_d', 'test_d', 'test_b, test_c'],
          T('test_c: 1.3333… i 1.33 różnią się już na 3. miejscu, a domyślnie porównuje się 7 miejsc. test_d: różnica 5.5 − 5.4 mieści się w <code>delta=0.1</code> (w float to 0.0999…).', 'test_c: 1.3333… and 1.33 differ already at the 3rd place, and 7 places are compared by default. test_d: the difference 5.5 − 5.4 fits in <code>delta=0.1</code> (in floats it is 0.0999…).')),
        BUG(2, { 'statystyka.py': STAT, 'test_statystyka.py': UT('from statystyka import srednia', 'TestSrednia', [['test_srednia_ocen', 'self.assertEqual(srednia([5, 4, 4]), 4.333)']]) }, 'assertEqual', '        self.assertAlmostEqual(srednia([5, 4, 4]), 4.333, places=3)', T('Średnia 13/3 = 4.3333… nie jest równa 4.333 – ułamki porównujemy przez <code>assertAlmostEqual(…, places=3)</code>.', 'The mean 13/3 = 4.3333… is not equal to 4.333 – compare fractions with <code>assertAlmostEqual(…, places=3)</code>.'), { noerr: true }),
        RES(3, { 'statystyka.py': STAT, 'test_statystyka.py': PT('import pytest\nfrom statystyka import srednia', [['test_a', 'assert srednia([2, 4]) == 3'], ['test_b', 'assert srednia([1, 2]) == 1'], ['test_c', 'assert srednia([1, 2, 2]) == pytest.approx(1.667, abs=0.001)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Średnia [1, 2] to 1.5, nie 1 – test_b jest czerwony.', 'The mean of [1, 2] is 1.5, not 1 – test_b is red.'), PYT),
        FILL(2, T('Uzupełnij test w pytest – porównanie ułamka z tolerancją.', 'Complete the pytest test – compare a fraction with tolerance.'), { 'statystyka.py': STAT, 'test_statystyka.py': 'import pytest\nfrom statystyka import vat\n\n\ndef test_vat_od_10_groszy():\n    ___ vat(0.1) == pytest.___(0.023)\n' }, ['assert', 'approx'], T('W pytest: <code>assert wynik == pytest.approx(oczekiwane)</code>.', 'In pytest: <code>assert result == pytest.approx(expected)</code>.'), PYT),
        TESTS(2, T('Napisz testy funkcji <code>srednia</code>: dla [4, 5] wynik 4.5, a dla [5, 5, 6] wynik ≈ 5.333. Użyj <code>assertAlmostEqual</code>.', 'Write tests of <code>srednia</code>: [4, 5] gives 4.5 and [5, 5, 6] gives ≈ 5.333. Use <code>assertAlmostEqual</code>.'),
          { 'statystyka.py': STAT }, 'test_statystyka.py', 'import unittest\nfrom statystyka import srednia\n',
          UT('from statystyka import srednia', 'TestSrednia', [['test_srednia_dwoch', 'self.assertAlmostEqual(srednia([4, 5]), 4.5)'], ['test_srednia_trzech', 'self.assertAlmostEqual(srednia([5, 5, 6]), 5.333, places=3)']], { main: false }),
          [[T('dzieli całkowicie (//)', 'integer division (//)'), 'sum(oceny) / len(oceny)', 'sum(oceny) // len(oceny)'], [T('dzieli przez liczbę ocen + 1', 'divides by count + 1'), '/ len(oceny)', '/ (len(oceny) + 1)'], [T('zaokrągla do całości', 'rounds to a whole number'), 'return sum(oceny) / len(oceny)', 'return round(sum(oceny) / len(oceny))']],
          T('<code>self.assertAlmostEqual(srednia([5, 5, 6]), 5.333, places=3)</code>.', '<code>self.assertAlmostEqual(srednia([5, 5, 6]), 5.333, places=3)</code>.'), { min: 2, need: [['assertAlmostEqual', 'Użyj assertAlmostEqual.', 'Use assertAlmostEqual.']] }),
        QZ(3, T('Dlaczego <code>self.assertAlmostEqual(5.5, 5.4, delta=0.1)</code> może nie przejść?', 'Why can <code>self.assertAlmostEqual(5.5, 5.4, delta=0.1)</code> fail?'), [T('Bo w float różnica 5.5 − 5.4 to 0.09999… albo 0.10000…1 – zależy od zaokrągleń', 'Because in floats 5.5 − 5.4 is 0.09999… or 0.10000…1 – depending on rounding'), T('Bo delta musi być liczbą całkowitą', 'Because delta must be an integer'), T('Bo delta działa tylko w pytest', 'Because delta only works in pytest'), T('Zawsze przejdzie', 'It always passes')], T('Tolerancję dobieraj z zapasem – np. <code>delta=0.11</code> albo <code>places=…</code>, a nie dokładnie na granicy.', 'Choose the tolerance with a margin – e.g. <code>delta=0.11</code> or <code>places=…</code>, not exactly on the edge.')),
        TESTS(3, T('Napisz testy w <b>pytest</b> dla funkcji <code>bmi(waga, wzrost)</code>: 70 kg i 1.75 m daje ≈ 22.86, 50 kg i 1.60 m ≈ 19.53.', 'Write <b>pytest</b> tests of <code>bmi(waga, wzrost)</code>: 70 kg and 1.75 m gives ≈ 22.86, 50 kg and 1.60 m ≈ 19.53.'),
          { 'statystyka.py': STAT }, 'test_statystyka.py', 'import pytest\nfrom statystyka import bmi\n',
          PT('import pytest\nfrom statystyka import bmi', [['test_bmi_70kg_175cm', 'assert bmi(70, 1.75) == pytest.approx(22.86, abs=0.01)'], ['test_bmi_50kg_160cm', 'assert bmi(50, 1.60) == pytest.approx(19.53, abs=0.01)']]),
          [[T('wzrost bez kwadratu', 'height not squared'), 'wzrost ** 2', 'wzrost'], [T('odwrócony iloraz', 'inverted ratio'), 'return waga / wzrost ** 2', 'return wzrost ** 2 / waga'], [T('wzrost do sześcianu', 'height cubed'), 'wzrost ** 2', 'wzrost ** 3']],
          T('<code>assert bmi(70, 1.75) == pytest.approx(22.86, abs=0.01)</code>', '<code>assert bmi(70, 1.75) == pytest.approx(22.86, abs=0.01)</code>'), Object.assign({ min: 2, need: [['approx', 'Użyj pytest.approx.', 'Use pytest.approx.']] }, PYT)),
        IMPL(3, T('Testy opisują funkcję <code>przelicz_na_euro(zl, kurs)</code> zaokrąglającą do groszy (2 miejsca). Napisz ją.', 'The tests describe <code>przelicz_na_euro(zl, kurs)</code> rounding to cents (2 places). Write it.'),
          { 'test_waluty.py': UT('from waluty import przelicz_na_euro', 'TestWaluty', [['test_100_zl', 'self.assertEqual(przelicz_na_euro(100, 4.30), 23.26)'], ['test_43_zl', 'self.assertEqual(przelicz_na_euro(43, 4.30), 10.0)'], ['test_zero', 'self.assertEqual(przelicz_na_euro(0, 4.30), 0)']]) }, 'waluty.py', 'def przelicz_na_euro(zl, kurs):\n    return zl / kurs\n', 'def przelicz_na_euro(zl, kurs):\n    return round(zl / kurs, 2)\n',
          T('Gdy wynik jest zaokrąglony przez <code>round(…, 2)</code>, testy mogą użyć zwykłego <code>assertEqual</code>.', 'When the result is rounded with <code>round(…, 2)</code>, the tests can use a plain <code>assertEqual</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('asercje', 0, [
  TESTS(1, T('Napisz test: <code>powitanie(\'Ola\')</code> zwraca dokładnie <code>\'Cześć, Ola!\'</code>.', 'Write a test: <code>powitanie(\'Ola\')</code> returns exactly <code>\'Cześć, Ola!\'</code>.'), { 'narzedzia.py': NARZ }, 'test_narzedzia.py', ut('from narzedzia import powitanie', [['test_powitanie_ola', 'pass']], { main: false }),
    ut('from narzedzia import powitanie', [['test_powitanie_ola', "self.assertEqual(powitanie('Ola'), 'Cześć, Ola!')"]], { main: false }),
    [[T('kropka zamiast wykrzyknika', 'a full stop instead of an exclamation mark'), "imie + '!'", "imie + '.'"], [T('brak przecinka', 'no comma'), "'Cześć, '", "'Cześć '"]],
    T('<code>assertEqual</code> porównuje cały napis – każdy znak się liczy.', '<code>assertEqual</code> compares the whole string – every character counts.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>narzedzia.py</code> funkcję <code>inicjaly(imie, nazwisko)</code> – np. dla „jan”, „kowalski” zwraca <code>\'J.K.\'</code>.', 'The tests are ready. Add <code>inicjaly(imie, nazwisko)</code> to <code>narzedzia.py</code> – e.g. for “jan”, “kowalski” it returns <code>\'J.K.\'</code>.'), { 'test_narzedzia.py': ut('from narzedzia import inicjaly', [['test_male_litery', "self.assertEqual(inicjaly('jan', 'kowalski'), 'J.K.')"], ['test_wielkie_litery', "self.assertEqual(inicjaly('Ola', 'Nowak'), 'O.N.')"], ['test_nie_imie_i_nazwisko', "self.assertNotEqual(inicjaly('Ola', 'Nowak'), 'Ola Nowak')"]]) }, 'narzedzia.py', PYADD(NARZ, '# TODO: def inicjaly(imie, nazwisko):'), PYADD(NARZ, "def inicjaly(imie, nazwisko):\n    return imie[0].upper() + '.' + nazwisko[0].upper() + '.'"), T('Pierwsza litera to <code>imie[0]</code>; zamień ją na wielką przez <code>.upper()</code> i dopisz kropki.', 'The first letter is <code>imie[0]</code>; make it uppercase with <code>.upper()</code> and add the dots.')),
]);
MORE('asercje', 1, [
  TESTS(1, T('Napisz testy <code>znajdz_ucznia</code> dla listy <code>[\'Ala\', \'Ola\']</code>: „Ola” zostaje znaleziona, a dla „Ewa” wynik to <code>None</code> (użyj <code>assertIsNone</code>).', 'Write <code>znajdz_ucznia</code> tests for the list <code>[\'Ala\', \'Ola\']</code>: “Ola” is found, and for “Ewa” the result is <code>None</code> (use <code>assertIsNone</code>).'), { 'narzedzia.py': NARZ }, 'test_narzedzia.py', ut('from narzedzia import znajdz_ucznia', [['test_znajduje', 'pass'], ['test_brak', 'pass']], { main: false }),
    ut('from narzedzia import znajdz_ucznia', [['test_znajduje', "self.assertEqual(znajdz_ucznia(['Ala', 'Ola'], 'Ola'), 'Ola')"], ['test_brak', "self.assertIsNone(znajdz_ucznia(['Ala', 'Ola'], 'Ewa'))"]], { main: false }),
    [[T('pusty napis zamiast None', 'an empty string instead of None'), '    return None', "    return ''"], [T('odwrócony warunek', 'the inverted condition'), 'if u == imie:', 'if u != imie:']],
    T('<code>assertIsNone</code> odróżni <code>None</code> od pustego napisu – <code>assertFalse</code> by tego nie zrobił.', '<code>assertIsNone</code> tells <code>None</code> from an empty string – <code>assertFalse</code> would not.'), { min: 2, need: [['assertIsNone', 'Użyj assertIsNone.', 'Use assertIsNone.']] }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>narzedzia.py</code> funkcję <code>czy_poprawny_pin(pin)</code>: napis z dokładnie 4 cyfr, które nie są wszystkie takie same.', 'The tests are ready. Add <code>czy_poprawny_pin(pin)</code> to <code>narzedzia.py</code>: a string of exactly 4 digits that are not all the same.'), { 'test_narzedzia.py': ut('from narzedzia import czy_poprawny_pin', [['test_poprawny', "self.assertTrue(czy_poprawny_pin('1234'))"], ['test_za_krotki', "self.assertFalse(czy_poprawny_pin('123'))"], ['test_za_dlugi', "self.assertFalse(czy_poprawny_pin('12345'))"], ['test_litera', "self.assertFalse(czy_poprawny_pin('12a4'))"], ['test_te_same_cyfry', "self.assertFalse(czy_poprawny_pin('1111'))"], ['test_zero_na_poczatku', "self.assertTrue(czy_poprawny_pin('0012'))"]]) }, 'narzedzia.py', PYADD(NARZ, '# TODO: def czy_poprawny_pin(pin):'), PYADD(NARZ, 'def czy_poprawny_pin(pin):\n    if len(pin) != 4 or not pin.isdigit():\n        return False\n    return len(set(pin)) > 1'), T('<code>len(pin) == 4</code> i <code>pin.isdigit()</code>; „wszystkie takie same” sprawdzisz przez <code>len(set(pin))</code>.', '<code>len(pin) == 4</code> and <code>pin.isdigit()</code>; “all the same” can be checked with <code>len(set(pin))</code>.')),
]);
MORE('asercje', 2, [
  TESTS(2, T('Napisz w pytest testy z <code>pytest.approx</code>: <code>vat(19.99)</code> ≈ 4.5977 (abs=0.001) i <code>srednia([5, 4])</code> ≈ 4.5.', 'Write pytest tests with <code>pytest.approx</code>: <code>vat(19.99)</code> ≈ 4.5977 (abs=0.001) and <code>srednia([5, 4])</code> ≈ 4.5.'), { 'statystyka.py': STAT }, 'test_statystyka.py', 'import pytest\nfrom statystyka import srednia, vat\n',
    PT('import pytest\nfrom statystyka import srednia, vat', [['test_vat_19_99', 'assert vat(19.99) == pytest.approx(4.5977, abs=0.001)'], ['test_srednia_5_i_4', 'assert srednia([5, 4]) == pytest.approx(4.5)']]),
    [[T('VAT 22%', '22% VAT'), 'kwota * 0.23', 'kwota * 0.22'], [T('dzielenie całkowite', 'integer division'), 'sum(oceny) / len(oceny)', 'sum(oceny) // len(oceny)']],
    T('Średnia 4.5 wykryje dzielenie całkowite <code>//</code>.', 'A mean of 4.5 catches integer division <code>//</code>.'), Object.assign({ min: 2, need: [['approx', 'Użyj pytest.approx.', 'Use pytest.approx.']] }, PYT)),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>statystyka.py</code> funkcję <code>odchylenie(oceny)</code> – odchylenie standardowe (pierwiastek ze średniej kwadratów odchyleń od średniej).', 'The tests are ready. Add <code>odchylenie(oceny)</code> to <code>statystyka.py</code> – the standard deviation (the square root of the mean of the squared deviations from the mean).'), { 'test_statystyka.py': UT('from statystyka import odchylenie', 'TestOdchylenie', [['test_przyklad_z_ksiazki', 'self.assertAlmostEqual(odchylenie([2, 4, 4, 4, 5, 5, 7, 9]), 2.0)'], ['test_jednakowe', 'self.assertAlmostEqual(odchylenie([5, 5, 5]), 0.0)'], ['test_dwie_liczby', 'self.assertAlmostEqual(odchylenie([1, 2]), 0.5)']]) }, 'statystyka.py', PYADD(STAT, '# TODO: def odchylenie(oceny):'), PYADD(STAT, 'def odchylenie(oceny):\n    s = srednia(oceny)\n    return (sum((x - s) ** 2 for x in oceny) / len(oceny)) ** 0.5'), T('Policz średnią funkcją <code>srednia</code>, potem średnią z <code>(x - s) ** 2</code> i pierwiastek <code>** 0.5</code>.', 'Compute the mean with <code>srednia</code>, then the mean of <code>(x - s) ** 2</code> and the square root <code>** 0.5</code>.')),
]);
