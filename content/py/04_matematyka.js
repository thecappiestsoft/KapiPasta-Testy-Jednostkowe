// Dział 4: Testowanie algorytmów matematycznych i liczbowych
const NWD = c`def nwd(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def nww(a, b):
    return a * b // nwd(a, b)
`;
const PIERWSZE = c`def czy_pierwsza(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


def czy_doskonala(n):
    suma = 0
    for d in range(1, n):
        if n % d == 0:
            suma += d
    return n > 1 and suma == n


def sito(n):
    pierwsza = [True] * (n + 1)
    pierwsza[0] = pierwsza[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if pierwsza[i]:
            for j in range(i * i, n + 1, i):
                pierwsza[j] = False
    return [i for i in range(n + 1) if pierwsza[i]]
`;
const CIAGI = c`def silnia(n):
    wynik = 1
    for i in range(2, n + 1):
        wynik *= i
    return wynik


def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
`;
const MT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'matematyka',
  icon: { strazak: '🔢', fotograf: '📐', nauczyciel: '➗' },
  name: { neutral: T('Algorytmy matematyczne', 'Mathematical algorithms'), strazak: T('Obliczenia w centrum dowodzenia', 'Calculations at the command centre'), fotograf: T('Matematyka kadru', 'The maths of the frame'), nauczyciel: T('Klasówka z matematyki', 'The maths test') },
  topic: T('NWD i NWW (Euklides), liczby pierwsze i doskonałe, sito Eratostenesa, silnia, Fibonacci', 'GCD and LCM (Euclid), prime and perfect numbers, the sieve of Eratosthenes, factorial, Fibonacci'),
  outcomes: T('Weryfikuje testami klasyczne algorytmy liczbowe z egzaminu: przypadki typowe, szczególne (0, 1) i dobrane tak, by wykryć typowe błędy.', 'Verifies classic exam number algorithms with tests: typical cases, special cases (0, 1) and cases chosen to catch typical mistakes.'),
  lessons: [
    {
      id: 'py-nwd', title: T('NWD i NWW – algorytm Euklidesa', 'GCD and LCM – Euclid’s algorithm'),
      theory: T(`<p>Algorytm Euklidesa to stały gość egzaminu INF.04. Jak go dobrze przetestować? Nie wystarczy jeden przykład – dobieramy przypadki, które wykryją <b>różne</b> błędy:</p>
${TABLE(['przypadek', 'przykład', 'po co?'], [
  ['typowy', '<code>nwd(12, 18) == 6</code>', 'czy w ogóle liczy'],
  ['odwrócona kolejność', '<code>nwd(18, 12) == 6</code>', 'czy nie zależy od kolejności'],
  ['liczby względnie pierwsze', '<code>nwd(7, 9) == 1</code>', 'wynik 1'],
  ['jedna dzieli drugą', '<code>nwd(5, 15) == 5</code>', 'wynik = mniejsza liczba'],
  ['zero', '<code>nwd(8, 0) == 8</code>', 'warunek końca pętli'],
  ['równe liczby', '<code>nwd(4, 4) == 4</code>', 'przypadek szczególny'],
])}
${PRE(NWD)}
${PRE(MT('from matematyka import nwd, nww', 'TestNwd', [['test_nwd_12_i_18_zwraca_6', 'self.assertEqual(nwd(12, 18), 6)'], ['test_nwd_liczb_wzglednie_pierwszych_to_1', 'self.assertEqual(nwd(7, 9), 1)'], ['test_nww_4_i_6_zwraca_12', 'self.assertEqual(nww(4, 6), 12)']], { main: false }))}
${TIP('Dobry zestaw testów to taki, który „łapie” błędy. Pomyśl: jaki błąd mógłby zrobić programista? Np. zwrócić <code>b</code> zamiast <code>a</code>, pomylić <code>%</code> z <code>//</code>… Każdy przypadek testowy powinien łapać inny błąd.')}`,
      `<p>Euclid’s algorithm is a regular at the INF.04 exam. How do you test it well? One example is not enough – we pick cases that catch <b>different</b> bugs:</p>
${TABLE(['case', 'example', 'why?'], [
  ['typical', '<code>nwd(12, 18) == 6</code>', 'does it compute at all'],
  ['reversed order', '<code>nwd(18, 12) == 6</code>', 'does not depend on the order'],
  ['coprime numbers', '<code>nwd(7, 9) == 1</code>', 'result 1'],
  ['one divides the other', '<code>nwd(5, 15) == 5</code>', 'result = the smaller number'],
  ['zero', '<code>nwd(8, 0) == 8</code>', 'the loop end condition'],
  ['equal numbers', '<code>nwd(4, 4) == 4</code>', 'a special case'],
])}
${PRE(NWD)}
${PRE(MT('from matematyka import nwd, nww', 'TestNwd', [['test_nwd_12_i_18_zwraca_6', 'self.assertEqual(nwd(12, 18), 6)'], ['test_nwd_liczb_wzglednie_pierwszych_to_1', 'self.assertEqual(nwd(7, 9), 1)'], ['test_nww_4_i_6_zwraca_12', 'self.assertEqual(nww(4, 6), 12)']], { main: false }))}
${TIP('A good test set is one that “catches” bugs. Think: what mistake could a programmer make? E.g. return <code>b</code> instead of <code>a</code>, mix up <code>%</code> and <code>//</code>… Every test case should catch a different bug.')}`),
      ex: [
        EX({ 'matematyka.py': NWD, 'test_matematyka.py': MT('from matematyka import nwd, nww', 'TestNwd', [['test_nwd_12_i_18_zwraca_6', 'self.assertEqual(nwd(12, 18), 6)'], ['test_nwd_odwrocona_kolejnosc', 'self.assertEqual(nwd(18, 12), 6)'], ['test_nwd_wzglednie_pierwsze', 'self.assertEqual(nwd(7, 9), 1)'], ['test_nwd_z_zerem', 'self.assertEqual(nwd(8, 0), 8)'], ['test_nww_4_i_6_zwraca_12', 'self.assertEqual(nww(4, 6), 12)']]) }, T('Pięć przypadków, pięć zielonych testów.', 'Five cases, five green tests.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi <code>nwd(12, 18)</code>?', 'What is <code>nwd(12, 18)</code>?'), ['6', '3', '36', '2'], T('Największy wspólny dzielnik 12 i 18 to 6.', 'The greatest common divisor of 12 and 18 is 6.')),
        FILL(1, T('Uzupełnij oczekiwane wartości.', 'Complete the expected values.'), { 'matematyka.py': NWD, 'test_matematyka.py': MT('from matematyka import nwd', 'TestNwd', [['test_nwd_20_i_8', 'self.assertEqual(nwd(20, 8), ___)'], ['test_nwd_wzglednie_pierwsze', 'self.assertEqual(nwd(9, 4), ___)']]) }, ['4', '1'], T('nwd(20, 8) = 4; 9 i 4 nie mają wspólnego dzielnika poza 1.', 'gcd(20, 8) = 4; 9 and 4 share no divisor other than 1.')),
        RES(1, { 'matematyka.py': NWD, 'test_matematyka.py': MT('from matematyka import nwd, nww', 'TestNwd', [['test_nwd', 'self.assertEqual(nwd(15, 25), 5)'], ['test_nww', 'self.assertEqual(nww(3, 5), 8)'], ['test_nwd_rowne', 'self.assertEqual(nwd(7, 7), 7)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('NWW(3, 5) = 15, nie 8 (to suma). Ten test jest czerwony.', 'LCM(3, 5) = 15, not 8 (that is the sum). That test is red.')),
        QZ(1, T('Który przypadek testowy sprawdzi, czy pętla poprawnie kończy się przy zerze?', 'Which test case checks that the loop ends correctly at zero?'), ['nwd(8, 0) == 8', 'nwd(12, 18) == 6', 'nwd(7, 9) == 1', 'nwd(4, 4) == 4'], T('Gdy <code>b == 0</code>, pętla się nie wykona i wynikiem ma być <code>a</code>.', 'When <code>b == 0</code> the loop does not run and the result must be <code>a</code>.')),
        BUG(1, { 'matematyka.py': NWD, 'test_matematyka.py': MT('from matematyka import nwd', 'TestNwd', [['test_nwd_14_i_21', 'self.assertEqual(nwd(14, 21), 14)']]) }, 'nwd(14, 21), 14', '        self.assertEqual(nwd(14, 21), 7)', T('NWD(14, 21) = 7. Funkcja działa, test ma złe oczekiwanie.', 'GCD(14, 21) = 7. The function works, the test has a wrong expectation.'), { noerr: true }),
        WHICH(2, { 'matematyka.py': NWD.replace('    return a\n', '    return b\n'), 'test_matematyka.py': MT('from matematyka import nwd', 'TestNwd', [['test_nwd_12_18', 'self.assertEqual(nwd(12, 18), 6)'], ['test_nwd_z_zerem', 'self.assertEqual(nwd(8, 0), 8)'], ['test_nwd_rowne', 'self.assertEqual(nwd(5, 5), 5)']]) }, ['test_nwd_12_18, test_nwd_rowne, test_nwd_z_zerem', 'test_nwd_z_zerem', 'test_nwd_12_18, test_nwd_rowne', '—'],
          T('Funkcja zwraca <code>b</code>, które po pętli zawsze wynosi 0 – każdy test oczekujący liczby różnej od 0 jest czerwony.', 'The function returns <code>b</code>, which is always 0 after the loop – every test expecting a non-zero number is red.')),
        QZ(2, T('Funkcja <code>nwd</code> ma błąd: zawsze zwraca mniejszą z liczb. Który test go wykryje?', '<code>nwd</code> has a bug: it always returns the smaller number. Which test catches it?'), ['nwd(12, 18) == 6', 'nwd(5, 15) == 5', 'nwd(4, 4) == 4', 'nwd(3, 9) == 3'], T('Gdy mniejsza liczba dzieli większą, NWD i tak jest mniejszą liczbą – takie testy przejdą. Tylko 12 i 18 (wynik 6) obnaży błąd.', 'When the smaller number divides the bigger one, the GCD is the smaller number anyway – such tests pass. Only 12 and 18 (result 6) exposes the bug.')),
        FILL(2, T('Uzupełnij test NWW – najmniejszej wspólnej wielokrotności.', 'Complete the LCM test – the least common multiple.'), { 'matematyka.py': NWD, 'test_matematyka.py': MT('from matematyka import nww', 'TestNww', [['test_nww_4_i_6', 'self.assertEqual(nww(4, 6), ___)'], ['test_nww_liczb_wzglednie_pierwszych', 'self.assertEqual(nww(5, 7), ___)']]) }, ['12', '35'], T('NWW(4, 6) = 12; dla względnie pierwszych NWW to iloczyn: 5 · 7 = 35.', 'LCM(4, 6) = 12; for coprime numbers the LCM is the product: 5 · 7 = 35.')),
        TESTS(2, T('Napisz testy funkcji <code>nwd</code>, które wykryją każdą z błędnych wersji (zobacz tabelkę w teorii).', 'Write tests of <code>nwd</code> that catch every buggy version (see the table in the theory).'),
          { 'matematyka.py': NWD }, 'test_matematyka.py', 'import unittest\nfrom matematyka import nwd\n',
          MT('from matematyka import nwd', 'TestNwd', [['test_nwd_12_i_18', 'self.assertEqual(nwd(12, 18), 6)'], ['test_nwd_wzglednie_pierwsze', 'self.assertEqual(nwd(7, 9), 1)'], ['test_nwd_z_zerem', 'self.assertEqual(nwd(8, 0), 8)']], { main: false }),
          [[T('zwraca b zamiast a', 'returns b instead of a'), '    return a\n\n\ndef nww', '    return b\n\n\ndef nww'], [T('dzielenie całkowite zamiast reszty', 'integer division instead of remainder'), 'a % b', 'a // b'], [T('zwraca mniejszą liczbę', 'returns the smaller number'), '    while b != 0:', '    return min(a, b)\n    while b != 0:'], [T('zwraca 1, gdy liczby są różne', 'returns 1 when the numbers differ'), '    while b != 0:', '    if a != b and b != 0:\n        return 1\n    while b != 0:']],
          T('Potrzebujesz przypadku typowego (12, 18), względnie pierwszych (7, 9) i z zerem.', 'You need a typical case (12, 18), coprime numbers (7, 9) and one with zero.'), { min: 3 }),
        TESTS(2, T('Napisz testy funkcji <code>nww</code>.', 'Write tests of <code>nww</code>.'),
          { 'matematyka.py': NWD }, 'test_matematyka.py', 'import unittest\nfrom matematyka import nww\n',
          MT('from matematyka import nww', 'TestNww', [['test_nww_4_i_6', 'self.assertEqual(nww(4, 6), 12)'], ['test_nww_wzglednie_pierwsze', 'self.assertEqual(nww(3, 5), 15)']], { main: false }),
          [[T('zwraca iloczyn', 'returns the product'), 'return a * b // nwd(a, b)', 'return a * b'], [T('zwraca NWD', 'returns the GCD'), 'return a * b // nwd(a, b)', 'return nwd(a, b)'], [T('dzieli przez 2', 'divides by 2'), 'return a * b // nwd(a, b)', 'return a * b // 2']],
          T('nww(4, 6) = 12 odróżni wersję „iloczyn” (24) i „dziel przez 2” (12?!) – sprawdź też drugi przypadek, np. nww(3, 5) = 15.', 'lcm(4, 6) = 12 tells apart the “product” version (24); check a second case too, e.g. lcm(3, 5) = 15.'), { min: 2 }),
        QZ(3, T('Funkcja <code>nwd</code> dla ujemnych argumentów zwraca różne znaki wyniku (np. <code>nwd(-12, 18)</code> daje 6, a <code>nwd(12, -18)</code> daje −6). Co powinien zrobić tester?', '<code>nwd</code> returns results with different signs for negative arguments (e.g. <code>nwd(-12, 18)</code> gives 6 and <code>nwd(12, -18)</code> gives −6). What should the tester do?'), [T('Ustalić ze specyfikacją, jaki wynik jest poprawny, i dopisać test – teraz zachowanie jest niespójne', 'Agree with the specification which result is correct and add a test – now the behaviour is inconsistent'), T('Nic – ujemnych liczb się nie testuje', 'Nothing – negative numbers are never tested'), T('Usunąć funkcję', 'Delete the function'), T('Dopisać test, który przejdzie dla obecnego wyniku', 'Add a test that passes with the current result')], T('Test opisuje <b>oczekiwane</b> zachowanie. Gdy nie wiadomo, jakie ono jest, trzeba je ustalić – a niespójność to sygnał błędu.', 'A test describes the <b>expected</b> behaviour. When it is unclear, it has to be agreed – and an inconsistency signals a bug.')),
        QZ(3, T('Twoje testy funkcji <code>nwd</code> przechodzą także dla „funkcji” <code>def nwd(a, b): return 6</code>. Co to oznacza?', 'Your tests of <code>nwd</code> also pass for the “function” <code>def nwd(a, b): return 6</code>. What does it mean?'), [T('Testy są za słabe – sprawdzają za mało różnych przypadków', 'The tests are too weak – they check too few different cases'), T('Funkcja nwd jest poprawna', 'The nwd function is correct'), T('Testy są dobre, bo są zielone', 'The tests are good because they are green'), T('Trzeba usunąć testy', 'The tests must be deleted')], T('Dobre testy odróżniają poprawny kod od błędnego. Tak działa sprawdzanie zadań „Napisz testy” w Kapi: podstawiamy błędne wersje (mutanty) i patrzymy, czy testy je złapią.', 'Good tests tell correct code from buggy code. That is how Kapi checks “Write tests” tasks: we plant buggy versions (mutants) and see whether the tests catch them.')),
        IMPL(3, T('Testy opisują rekurencyjną wersję NWD: <code>nwd_rek(a, b)</code>. Napisz ją.', 'The tests describe a recursive GCD: <code>nwd_rek(a, b)</code>. Write it.'),
          { 'test_matematyka.py': MT('from matematyka import nwd_rek', 'TestNwdRek', [['test_typowy', 'self.assertEqual(nwd_rek(48, 36), 12)'], ['test_odwrocony', 'self.assertEqual(nwd_rek(36, 48), 12)'], ['test_z_zerem', 'self.assertEqual(nwd_rek(9, 0), 9)'], ['test_wzglednie_pierwsze', 'self.assertEqual(nwd_rek(13, 8), 1)']]) }, 'matematyka.py', 'def nwd_rek(a, b):\n    pass\n', 'def nwd_rek(a, b):\n    if b == 0:\n        return a\n    return nwd_rek(b, a % b)\n',
          T('Warunek końca: <code>b == 0</code> → <code>a</code>. W przeciwnym razie <code>nwd_rek(b, a % b)</code>.', 'Base case: <code>b == 0</code> → <code>a</code>. Otherwise <code>nwd_rek(b, a % b)</code>.')),
        BUG(3, { 'matematyka.py': NWD, 'test_matematyka.py': MT('from matematyka import nwd', 'TestNwd', [['test_nwd_dla_kilku_par', 'for a, b, oczekiwane in [(12, 18, 6), (7, 9, 1), (10, 5, 5)]:\n    self.assertEqual(nwd(a, b), a)']]) }, 'self.assertEqual(nwd(a, b), a)', '            self.assertEqual(nwd(a, b), oczekiwane)', T('W pętli test porównuje wynik z <code>a</code> zamiast z <code>oczekiwane</code>.', 'In the loop the test compares the result with <code>a</code> instead of <code>oczekiwane</code>.'), { noerr: true }),
      ],
    },
    {
      id: 'py-pierwsze', title: T('Liczby pierwsze, doskonałe i sito', 'Prime and perfect numbers and the sieve'),
      theory: T(`<p>Funkcja „czy liczba jest pierwsza” zwraca <code>True</code>/<code>False</code> – testujemy ją <code>assertTrue</code> i <code>assertFalse</code>. Najwięcej błędów kryje się w przypadkach szczególnych:</p>
${TABLE(['n', 'oczekiwane', 'typowy błąd, który wykryje'], [
  ['0, 1', '<code>False</code>', 'brak warunku <code>n &lt; 2</code>'],
  ['2', '<code>True</code>', 'pętla od 2 „zjada” dwójkę'],
  ['9, 25, 49', '<code>False</code>', '<code>d * d &lt; n</code> zamiast <code>&lt;=</code> (kwadraty liczb pierwszych!)'],
  ['97', '<code>True</code>', 'większa liczba pierwsza'],
])}
<p><b>Sito Eratostenesa</b> zwraca listę – porównujemy całą listę: <code>assertEqual(sito(20), [2, 3, 5, 7, 11, 13, 17, 19])</code>. <b>Liczba doskonała</b> to taka, która jest sumą swoich dzielników mniejszych od niej: 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14.</p>
${PRE(PIERWSZE.split('\n\n\n')[0])}`,
      `<p>An “is the number prime” function returns <code>True</code>/<code>False</code> – we test it with <code>assertTrue</code> and <code>assertFalse</code>. Most bugs hide in special cases:</p>
${TABLE(['n', 'expected', 'typical bug it catches'], [
  ['0, 1', '<code>False</code>', 'a missing <code>n &lt; 2</code> check'],
  ['2', '<code>True</code>', 'a loop starting at 2 “eats” the two'],
  ['9, 25, 49', '<code>False</code>', '<code>d * d &lt; n</code> instead of <code>&lt;=</code> (squares of primes!)'],
  ['97', '<code>True</code>', 'a bigger prime'],
])}
<p>The <b>sieve of Eratosthenes</b> returns a list – we compare the whole list: <code>assertEqual(sito(20), [2, 3, 5, 7, 11, 13, 17, 19])</code>. A <b>perfect number</b> equals the sum of its divisors smaller than itself: 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14.</p>
${PRE(PIERWSZE.split('\n\n\n')[0])}`),
      ex: [
        EX({ 'pierwsze.py': PIERWSZE.replace('while d * d <= n:', 'while d * d < n:'), 'test_pierwsze.py': MT('from pierwsze import czy_pierwsza', 'TestPierwsza', [['test_jeden_nie_jest_pierwsza', 'self.assertFalse(czy_pierwsza(1))'], ['test_dwa_jest_pierwsza', 'self.assertTrue(czy_pierwsza(2))'], ['test_dziewiec_nie_jest_pierwsza', 'self.assertFalse(czy_pierwsza(9))'], ['test_97_jest_pierwsza', 'self.assertTrue(czy_pierwsza(97))']]) }, T('Błąd < zamiast <= wychodzi dopiero na kwadracie liczby pierwszej – 9.', 'The < instead of <= bug shows up only on the square of a prime – 9.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która liczba NIE jest pierwsza?', 'Which number is NOT prime?'), ['1', '2', '13', '97'], T('Liczba pierwsza ma dokładnie dwa dzielniki: 1 i siebie. 1 ma tylko jeden.', 'A prime has exactly two divisors: 1 and itself. 1 has only one.')),
        FILL(1, T('Uzupełnij asercje dla 7 (pierwsza) i 8 (złożona).', 'Complete the assertions for 7 (prime) and 8 (composite).'), { 'pierwsze.py': PIERWSZE, 'test_pierwsze.py': MT('from pierwsze import czy_pierwsza', 'TestPierwsza', [['test_7', 'self.___(czy_pierwsza(7))'], ['test_8', 'self.___(czy_pierwsza(8))']]) }, ['assertTrue', 'assertFalse'], T('7 – pierwsza (<code>True</code>), 8 = 2 · 4 – złożona (<code>False</code>).', '7 – prime (<code>True</code>), 8 = 2 · 4 – composite (<code>False</code>).')),
        RES(1, { 'pierwsze.py': PIERWSZE, 'test_pierwsze.py': MT('from pierwsze import sito', 'TestSito', [['test_sito_10', 'self.assertEqual(sito(10), [2, 3, 5, 7])'], ['test_sito_2', 'self.assertEqual(sito(2), [2])'], ['test_sito_15', 'self.assertEqual(sito(15), [2, 3, 5, 7, 9, 11, 13])']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('9 nie jest pierwsza – lista w trzecim teście jest błędna.', '9 is not prime – the list in the third test is wrong.')),
        QZ(1, T('Która liczba jest doskonała?', 'Which number is perfect?'), ['6', '8', '12', '10'], T('6 = 1 + 2 + 3 (suma dzielników mniejszych od 6).', '6 = 1 + 2 + 3 (the sum of divisors smaller than 6).')),
        FILL(1, T('Uzupełnij oczekiwaną listę liczb pierwszych do 12.', 'Complete the expected list of primes up to 12.'), { 'pierwsze.py': PIERWSZE, 'test_pierwsze.py': MT('from pierwsze import sito', 'TestSito', [['test_sito_12', 'self.assertEqual(sito(12), [2, 3, 5, 7, ___])']]) }, ['11'], T('Pierwsze do 12: 2, 3, 5, 7, 11.', 'Primes up to 12: 2, 3, 5, 7, 11.')),
        QZ(2, T('Programista napisał w pętli <code>while d * d &lt; n</code> zamiast <code>&lt;=</code>. Który test to wykryje?', 'A programmer wrote <code>while d * d &lt; n</code> instead of <code>&lt;=</code>. Which test catches it?'), ['assertFalse(czy_pierwsza(25))', 'assertTrue(czy_pierwsza(7))', 'assertFalse(czy_pierwsza(10))', 'assertTrue(czy_pierwsza(2))'], T('Dla 25 pętla musi sprawdzić d = 5 (5 · 5 = 25). Z warunkiem < nie sprawdzi i uzna 25 za pierwszą.', 'For 25 the loop must check d = 5 (5 · 5 = 25). With < it does not and treats 25 as prime.')),
        WHICH(2, { 'pierwsze.py': PIERWSZE.replace('    if n < 2:\n        return False\n', ''), 'test_pierwsze.py': MT('from pierwsze import czy_pierwsza', 'TestPierwsza', [['test_zero', 'self.assertFalse(czy_pierwsza(0))'], ['test_jeden', 'self.assertFalse(czy_pierwsza(1))'], ['test_dwa', 'self.assertTrue(czy_pierwsza(2))'], ['test_cztery', 'self.assertFalse(czy_pierwsza(4))']]) }, ['test_jeden, test_zero', 'test_jeden', 'test_zero', 'test_cztery'],
          T('Bez warunku <code>n &lt; 2</code> pętla dla 0 i 1 się nie wykona i funkcja zwróci <code>True</code>.', 'Without the <code>n &lt; 2</code> check the loop does not run for 0 and 1 and the function returns <code>True</code>.')),
        BUG(2, { 'pierwsze.py': PIERWSZE, 'test_pierwsze.py': MT('from pierwsze import czy_doskonala', 'TestDoskonala', [['test_6_jest_doskonala', 'self.assertTrue(czy_doskonala(6))'], ['test_28_jest_doskonala', 'self.assertTrue(czy_doskonala(28))'], ['test_12_nie_jest_doskonala', 'self.assertTrue(czy_doskonala(12))']]) }, 'czy_doskonala(12)', '        self.assertFalse(czy_doskonala(12))', T('1 + 2 + 3 + 4 + 6 = 16 ≠ 12, więc 12 nie jest doskonała – test powinien użyć <code>assertFalse</code>.', '1 + 2 + 3 + 4 + 6 = 16 ≠ 12, so 12 is not perfect – the test should use <code>assertFalse</code>.'), { noerr: true }),
        TESTS(2, T('Napisz testy funkcji <code>czy_pierwsza</code>, które wykryją wszystkie typowe błędy (zobacz tabelę w teorii).', 'Write tests of <code>czy_pierwsza</code> that catch all typical bugs (see the table in the theory).'),
          { 'pierwsze.py': PIERWSZE }, 'test_pierwsze.py', 'import unittest\nfrom pierwsze import czy_pierwsza\n',
          MT('from pierwsze import czy_pierwsza', 'TestPierwsza', [['test_jeden_nie_jest_pierwsza', 'self.assertFalse(czy_pierwsza(1))'], ['test_dwa_jest_pierwsza', 'self.assertTrue(czy_pierwsza(2))'], ['test_25_nie_jest_pierwsza', 'self.assertFalse(czy_pierwsza(25))'], ['test_97_jest_pierwsza', 'self.assertTrue(czy_pierwsza(97))']], { main: false }),
          [[T('brak warunku n < 2', 'no n < 2 check'), '    if n < 2:\n        return False\n', ''], [T('< zamiast <= w pętli', '< instead of <= in the loop'), 'd * d <= n', 'd * d < n'], [T('dzielniki od 1 (wszystko złożone)', 'divisors from 1 (everything composite)'), '    d = 2\n', '    d = 1\n'], [T('2 uznane za złożoną', '2 treated as composite'), '    if n < 2:', '    if n <= 2:']],
          T('Przypadki: 1 (False), 2 (True), 25 (False – kwadrat liczby pierwszej), jakaś większa pierwsza (True).', 'Cases: 1 (False), 2 (True), 25 (False – a square of a prime), some bigger prime (True).'), { min: 4 }),
        TESTS(2, T('Napisz testy funkcji <code>sito(n)</code> – porównuj całe listy.', 'Write tests of <code>sito(n)</code> – compare whole lists.'),
          { 'pierwsze.py': PIERWSZE }, 'test_pierwsze.py', 'import unittest\nfrom pierwsze import sito\n',
          MT('from pierwsze import sito', 'TestSito', [['test_sito_do_20', 'self.assertEqual(sito(20), [2, 3, 5, 7, 11, 13, 17, 19])'], ['test_sito_do_2', 'self.assertEqual(sito(2), [2])'], ['test_sito_do_25', 'self.assertEqual(sito(25), [2, 3, 5, 7, 11, 13, 17, 19, 23])']], { main: false }),
          [[T('pomija n (range do n)', 'skips n (range to n)'), 'for i in range(n + 1) if pierwsza[i]', 'for i in range(n) if pierwsza[i]'], [T('za krótka pętla zewnętrzna (bez +1)', 'outer loop too short (no +1)'), 'int(n ** 0.5) + 1', 'int(n ** 0.5)'], [T('wykreślanie od i zamiast od i*i', 'crossing out from i instead of i*i'), 'range(i * i, n + 1, i)', 'range(i, n + 1, i)']],
          T('Sprawdź sito(2) (czy n jest w wyniku) i sito(25) (czy 25 zostanie wykreślone).', 'Check sito(2) (is n in the result) and sito(25) (is 25 crossed out).'), { min: 2 }),
        QZ(3, T('Masz 4 testy: <code>czy_pierwsza(2)</code>, <code>(3)</code>, <code>(5)</code>, <code>(7)</code> – wszystkie oczekują <code>True</code>. Co jest z nimi nie tak?', 'You have 4 tests: <code>czy_pierwsza(2)</code>, <code>(3)</code>, <code>(5)</code>, <code>(7)</code> – all expect <code>True</code>. What is wrong with them?'), [T('Funkcja zawsze zwracająca True przejdzie je wszystkie', 'A function that always returns True passes them all'), T('Nic, to dobry zestaw', 'Nothing, it is a good set'), T('Za dużo testów', 'Too many tests'), T('Liczby są za małe', 'The numbers are too small')], T('Potrzebne są też przypadki <code>False</code> (np. 1, 4, 9) – inaczej testy nie odróżnią dobrej funkcji od „zawsze True”.', '<code>False</code> cases are needed too (e.g. 1, 4, 9) – otherwise the tests cannot tell a good function from “always True”.')),
        TESTS(3, T('Napisz testy funkcji <code>czy_doskonala</code>: dwie liczby doskonałe, liczba niedoskonała oraz przypadek szczególny 1.', 'Write tests of <code>czy_doskonala</code>: two perfect numbers, an imperfect one and the special case 1.'),
          { 'pierwsze.py': PIERWSZE }, 'test_pierwsze.py', 'import unittest\nfrom pierwsze import czy_doskonala\n',
          MT('from pierwsze import czy_doskonala', 'TestDoskonala', [['test_6_doskonala', 'self.assertTrue(czy_doskonala(6))'], ['test_28_doskonala', 'self.assertTrue(czy_doskonala(28))'], ['test_12_niedoskonala', 'self.assertFalse(czy_doskonala(12))'], ['test_1_niedoskonala', 'self.assertFalse(czy_doskonala(1))']], { main: false }),
          [[T('sumuje też samą liczbę', 'also adds the number itself'), 'range(1, n)', 'range(1, n + 1)'], [T('pomija dzielnik 1', 'skips the divisor 1'), 'range(1, n)', 'range(2, n)'], [T('1 uznane za doskonałą', '1 treated as perfect'), 'return n > 1 and suma == n', 'return suma == n or n == 1'], [T('porównanie >= zamiast ==', '>= instead of =='), 'suma == n', 'suma >= n']],
          T('Liczby doskonałe: 6 i 28. Niedoskonała z dużą sumą dzielników: 12 (suma 16) – wykryje „>=”.', 'Perfect numbers: 6 and 28. An imperfect one with a big divisor sum: 12 (sum 16) – catches “>=”.'), { min: 4 }),
        IMPL(3, T('Testy opisują funkcję <code>dzielniki(n)</code> zwracającą posortowaną listę wszystkich dzielników. Napisz ją.', 'The tests describe <code>dzielniki(n)</code> returning a sorted list of all divisors. Write it.'),
          { 'test_pierwsze.py': MT('from pierwsze import dzielniki', 'TestDzielniki', [['test_dzielniki_12', 'self.assertEqual(dzielniki(12), [1, 2, 3, 4, 6, 12])'], ['test_dzielniki_1', 'self.assertEqual(dzielniki(1), [1])'], ['test_dzielniki_pierwszej', 'self.assertEqual(dzielniki(13), [1, 13])']]) }, 'pierwsze.py', 'def dzielniki(n):\n    pass\n', 'def dzielniki(n):\n    return [d for d in range(1, n + 1) if n % d == 0]\n',
          T('Dzielnik d spełnia <code>n % d == 0</code>; sprawdzaj d od 1 do n włącznie.', 'A divisor d satisfies <code>n % d == 0</code>; check d from 1 to n inclusive.')),
      ],
    },
    {
      id: 'py-silnia', title: T('Silnia i ciąg Fibonacciego', 'Factorial and the Fibonacci sequence'),
      theory: T(`<p>Silnia i Fibonacci często występują w dwóch wersjach: <b>iteracyjnej</b> (pętla) i <b>rekurencyjnej</b>. Testy są takie same – sprawdzają <b>wynik</b>, a nie sposób liczenia. To ważna zaleta testów: możesz przepisać funkcję, a testy powiedzą, czy dalej działa.</p>
${TABLE(['funkcja', 'przypadki brzegowe', 'typowe'], [
  ['<code>silnia(n)</code>', '<code>silnia(0) == 1</code>, <code>silnia(1) == 1</code>', '<code>silnia(5) == 120</code>, <code>silnia(10) == 3628800</code>'],
  ['<code>fib(n)</code> (F0 = 0, F1 = 1)', '<code>fib(0) == 0</code>, <code>fib(1) == 1</code>, <code>fib(2) == 1</code>', '<code>fib(10) == 55</code>'],
])}
${PRE(CIAGI)}
${TIP('Uwaga na <b>definicję</b>: czasem ciąg Fibonacciego zaczyna się od F1 = 1, F2 = 1. Test musi być zgodny ze specyfikacją z zadania – zawsze ją przeczytaj!')}`,
      `<p>Factorial and Fibonacci often come in two versions: <b>iterative</b> (a loop) and <b>recursive</b>. The tests are the same – they check the <b>result</b>, not how it is computed. That is a big advantage of tests: you can rewrite a function and the tests tell you whether it still works.</p>
${TABLE(['function', 'edge cases', 'typical'], [
  ['<code>silnia(n)</code>', '<code>silnia(0) == 1</code>, <code>silnia(1) == 1</code>', '<code>silnia(5) == 120</code>, <code>silnia(10) == 3628800</code>'],
  ['<code>fib(n)</code> (F0 = 0, F1 = 1)', '<code>fib(0) == 0</code>, <code>fib(1) == 1</code>, <code>fib(2) == 1</code>', '<code>fib(10) == 55</code>'],
])}
${PRE(CIAGI)}
${TIP('Watch the <b>definition</b>: sometimes the Fibonacci sequence starts with F1 = 1, F2 = 1. The test must match the task’s specification – always read it!')}`),
      ex: [
        EX({ 'ciagi.py': CIAGI, 'test_ciagi.py': MT('from ciagi import silnia, fib', 'TestCiagi', [['test_silnia_zera_to_1', 'self.assertEqual(silnia(0), 1)'], ['test_silnia_5_to_120', 'self.assertEqual(silnia(5), 120)'], ['test_fib_0_to_0', 'self.assertEqual(fib(0), 0)'], ['test_fib_10_to_55', 'self.assertEqual(fib(10), 55)']]) }, T('Przypadki brzegowe (0) i typowe – wszystko zielone.', 'Edge cases (0) and typical ones – all green.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi <code>silnia(0)</code>?', 'What is <code>silnia(0)</code>?'), ['1', '0', T('błąd', 'an error'), 'None'], T('Z definicji 0! = 1. To ważny przypadek brzegowy.', 'By definition 0! = 1. An important edge case.')),
        FILL(1, T('Uzupełnij oczekiwane wartości.', 'Complete the expected values.'), { 'ciagi.py': CIAGI, 'test_ciagi.py': MT('from ciagi import silnia', 'TestSilnia', [['test_silnia_4', 'self.assertEqual(silnia(4), ___)'], ['test_silnia_1', 'self.assertEqual(silnia(1), ___)']]) }, ['24', '1'], T('4! = 1 · 2 · 3 · 4 = 24; 1! = 1.', '4! = 1 · 2 · 3 · 4 = 24; 1! = 1.')),
        RES(1, { 'ciagi.py': CIAGI, 'test_ciagi.py': MT('from ciagi import fib', 'TestFib', [['test_fib_1', 'self.assertEqual(fib(1), 1)'], ['test_fib_6', 'self.assertEqual(fib(6), 8)'], ['test_fib_7', 'self.assertEqual(fib(7), 21)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Ciąg: 0, 1, 1, 2, 3, 5, 8, 13, 21… fib(6) = 8, fib(7) = 13 (nie 21).', 'The sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21… fib(6) = 8, fib(7) = 13 (not 21).')),
        QZ(1, T('Funkcję <code>silnia</code> przepisano z pętli na rekurencję. Co z testami?', '<code>silnia</code> was rewritten from a loop to recursion. What about the tests?'), [T('Zostają bez zmian – sprawdzają wynik, nie sposób liczenia', 'They stay the same – they check the result, not the method'), T('Trzeba je napisać od nowa', 'They must be rewritten'), T('Trzeba je usunąć', 'They must be deleted'), T('Rekurencji nie da się testować', 'Recursion cannot be tested')], T('Testy jednostkowe chronią przy przerabianiu kodu (refaktoryzacji) – jeśli zostaną zielone, zachowanie się nie zmieniło.', 'Unit tests protect you when reworking code (refactoring) – if they stay green, the behaviour has not changed.')),
        BUG(1, { 'ciagi.py': CIAGI, 'test_ciagi.py': MT('from ciagi import silnia', 'TestSilnia', [['test_silnia_3', 'self.assertEqual(silnia(3), 6)'], ['test_silnia_zera', 'self.assertEqual(silnia(0), 0)']]) }, 'silnia(0), 0', '        self.assertEqual(silnia(0), 1)', T('0! = 1, więc test oczekujący 0 jest błędny.', '0! = 1, so the test expecting 0 is wrong.'), { noerr: true }),
        WHICH(2, { 'ciagi.py': CIAGI.replace('for i in range(2, n + 1):', 'for i in range(2, n):'), 'test_ciagi.py': MT('from ciagi import silnia', 'TestSilnia', [['test_silnia_0', 'self.assertEqual(silnia(0), 1)'], ['test_silnia_1', 'self.assertEqual(silnia(1), 1)'], ['test_silnia_2', 'self.assertEqual(silnia(2), 2)'], ['test_silnia_5', 'self.assertEqual(silnia(5), 120)']]) }, ['test_silnia_2, test_silnia_5', 'test_silnia_5', 'test_silnia_0, test_silnia_1', '—'],
          T('Błąd „range(2, n)” pomija mnożenie przez n. Dla 0 i 1 i tak wychodzi 1, ale 2! i 5! są złe.', 'The “range(2, n)” bug skips multiplying by n. For 0 and 1 the result is 1 anyway, but 2! and 5! are wrong.')),
        QZ(2, T('Który zestaw testów <b>nie</b> wykryje błędu <code>range(2, n)</code> w silni?', 'Which test set will <b>not</b> catch the <code>range(2, n)</code> bug in factorial?'), ['silnia(0) == 1, silnia(1) == 1', 'silnia(3) == 6', 'silnia(5) == 120', 'silnia(2) == 2'], T('Dla 0 i 1 pętla i tak się nie wykonuje – dlatego same przypadki brzegowe nie wystarczą.', 'For 0 and 1 the loop does not run anyway – that is why edge cases alone are not enough.')),
        FILL(2, T('Uzupełnij test pierwszych wyrazów ciągu (porównanie list).', 'Complete the test of the first terms (list comparison).'), { 'ciagi.py': CIAGI, 'test_ciagi.py': MT('from ciagi import fib', 'TestFib', [['test_pierwsze_8_wyrazow', 'wyrazy = [fib(i) for i in range(8)]\nself.assertEqual(wyrazy, [0, 1, 1, 2, 3, ___, ___, 13])']]) }, ['5', '8'], T('0, 1, 1, 2, 3, 5, 8, 13.', '0, 1, 1, 2, 3, 5, 8, 13.')),
        TESTS(2, T('Napisz testy funkcji <code>silnia</code> – przypadki brzegowe i typowe.', 'Write tests of <code>silnia</code> – edge and typical cases.'),
          { 'ciagi.py': CIAGI }, 'test_ciagi.py', 'import unittest\nfrom ciagi import silnia\n',
          MT('from ciagi import silnia', 'TestSilnia', [['test_silnia_0', 'self.assertEqual(silnia(0), 1)'], ['test_silnia_1', 'self.assertEqual(silnia(1), 1)'], ['test_silnia_5', 'self.assertEqual(silnia(5), 120)']], { main: false }),
          [[T('pętla bez n', 'loop without n'), 'range(2, n + 1)', 'range(2, n)'], [T('start od 0 (wynik zawsze 0)', 'start at 0 (always 0)'), 'wynik = 1', 'wynik = 0'], [T('dodawanie zamiast mnożenia', 'adding instead of multiplying'), 'wynik *= i', 'wynik += i'], [T('silnia(0) zwraca 0', 'silnia(0) returns 0'), '    wynik = 1\n', '    if n == 0:\n        return 0\n    wynik = 1\n']],
          T('silnia(0) = 1, a typowo np. silnia(5) = 120 (dodawanie dałoby 1 + 2 + 3 + 4 + 5 = 15).', 'silnia(0) = 1, and typically e.g. silnia(5) = 120 (adding would give 15).'), { min: 2 }),
        TESTS(2, T('Napisz testy funkcji <code>fib(n)</code> (F0 = 0, F1 = 1).', 'Write tests of <code>fib(n)</code> (F0 = 0, F1 = 1).'),
          { 'ciagi.py': CIAGI }, 'test_ciagi.py', 'import unittest\nfrom ciagi import fib\n',
          MT('from ciagi import fib', 'TestFib', [['test_fib_0', 'self.assertEqual(fib(0), 0)'], ['test_fib_1', 'self.assertEqual(fib(1), 1)'], ['test_fib_10', 'self.assertEqual(fib(10), 55)']], { main: false }),
          [[T('zwraca b zamiast a (przesunięcie o 1)', 'returns b instead of a (off by one)'), '    return a\n', '    return b\n'], [T('start 1, 1', 'start 1, 1'), 'a, b = 0, 1', 'a, b = 1, 1'], [T('pętla o jeden obrót za krótka', 'loop one turn too short'), 'range(n)', 'range(n - 1)']],
          T('fib(0) = 0, fib(1) = 1 i jeden większy, np. fib(10) = 55.', 'fib(0) = 0, fib(1) = 1 and a bigger one, e.g. fib(10) = 55.'), { min: 3 }),
        QZ(3, T('Rekurencyjna <code>fib(35)</code> liczy się kilka sekund. Co to oznacza dla testów jednostkowych?', 'Recursive <code>fib(35)</code> takes seconds. What does it mean for unit tests?'), [T('Testy jednostkowe powinny być szybkie – do testów wybieraj małe n, a wydajność sprawdzaj osobno', 'Unit tests should be fast – use small n in tests and check performance separately'), T('Trzeba testować tylko fib(35)', 'Only fib(35) must be tested'), T('Rekurencji nie wolno testować', 'Recursion must not be tested'), T('Należy wyłączyć testy', 'The tests should be switched off')], T('Szybkie testy uruchamia się często. Wolne – rzadko, więc gorzej chronią kod.', 'Fast tests are run often. Slow ones are run rarely, so they protect the code less.')),
        TESTS(3, T('Napisz testy rekurencyjnej silni <code>silnia_rek</code>. Dodatkowo: dla liczby ujemnej funkcja zwraca <code>None</code>.', 'Write tests of the recursive <code>silnia_rek</code>. Also: for a negative number the function returns <code>None</code>.'),
          { 'ciagi.py': c`def silnia_rek(n):
    if n < 0:
        return None
    if n <= 1:
        return 1
    return n * silnia_rek(n - 1)
` }, 'test_ciagi.py', 'import unittest\nfrom ciagi import silnia_rek\n',
          MT('from ciagi import silnia_rek', 'TestSilniaRek', [['test_silnia_0', 'self.assertEqual(silnia_rek(0), 1)'], ['test_silnia_6', 'self.assertEqual(silnia_rek(6), 720)'], ['test_ujemna_zwraca_none', 'self.assertIsNone(silnia_rek(-3))']], { main: false }),
          [[T('ujemne zwracają 1', 'negatives return 1'), '    if n < 0:\n        return None\n', ''], [T('warunek końca n == 1 (0 zwraca 0)', 'base case n == 1 (0 returns 0)'), 'if n <= 1:', 'if n == 1:\n        return 1\n    if n == 0:\n        return 0\n    if n <= 1:'], [T('rekurencja n - 2', 'recursion n - 2'), 'silnia_rek(n - 1)', 'silnia_rek(n - 2)']],
          T('Przypadki: 0, większe n (np. 6! = 720) i liczba ujemna → <code>assertIsNone</code>.', 'Cases: 0, a bigger n (e.g. 6! = 720) and a negative number → <code>assertIsNone</code>.'), { min: 3 }),
        IMPL(3, T('Testy opisują funkcję <code>suma_cyfr(n)</code>. Napisz ją.', 'The tests describe <code>suma_cyfr(n)</code>. Write it.'),
          { 'test_ciagi.py': MT('from ciagi import suma_cyfr', 'TestSumaCyfr', [['test_123', 'self.assertEqual(suma_cyfr(123), 6)'], ['test_zero', 'self.assertEqual(suma_cyfr(0), 0)'], ['test_9999', 'self.assertEqual(suma_cyfr(9999), 36)'], ['test_ujemna', 'self.assertEqual(suma_cyfr(-45), 9)']]) }, 'ciagi.py', 'def suma_cyfr(n):\n    pass\n', 'def suma_cyfr(n):\n    return sum(int(c) for c in str(abs(n)))\n',
          T('Najprościej: <code>sum(int(c) for c in str(abs(n)))</code> – <code>abs</code> usuwa minus.', 'The simplest: <code>sum(int(c) for c in str(abs(n)))</code> – <code>abs</code> removes the minus.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('matematyka', 0, [
  TESTS(1, T('Napisz test: <code>nwd(12, 18)</code> zwraca 6.', 'Write a test: <code>nwd(12, 18)</code> returns 6.'), { 'nwd.py': NWD }, 'test_nwd.py', MT('from nwd import nwd', 'TestNwd', [['test_nwd_12_18', 'pass']], { main: false }),
    MT('from nwd import nwd', 'TestNwd', [['test_nwd_12_18', 'self.assertEqual(nwd(12, 18), 6)']], { main: false }),
    [[T('iloraz zamiast reszty', 'the quotient instead of the remainder'), 'a, b = b, a % b', 'a, b = b, a // b'], [T('zawsze 1', 'always 1'), '    return a\n', '    return 1\n']],
    T('<code>self.assertEqual(nwd(12, 18), 6)</code>', '<code>self.assertEqual(nwd(12, 18), 6)</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>nwd.py</code> funkcję <code>czy_wzglednie_pierwsze(a, b)</code> – czy jedynym wspólnym dzielnikiem jest 1.', 'The tests are ready. Add <code>czy_wzglednie_pierwsze(a, b)</code> to <code>nwd.py</code> – whether the only common divisor is 1.'), { 'test_nwd.py': MT('from nwd import czy_wzglednie_pierwsze', 'TestWzglednie', [['test_8_i_15', 'self.assertTrue(czy_wzglednie_pierwsze(8, 15))'], ['test_12_i_18', 'self.assertFalse(czy_wzglednie_pierwsze(12, 18))'], ['test_1_i_1', 'self.assertTrue(czy_wzglednie_pierwsze(1, 1))'], ['test_7_i_14', 'self.assertFalse(czy_wzglednie_pierwsze(7, 14))']]) }, 'nwd.py', PYADD(NWD, '# TODO: def czy_wzglednie_pierwsze(a, b):'), PYADD(NWD, 'def czy_wzglednie_pierwsze(a, b):\n    return nwd(a, b) == 1'), T('Skorzystaj z <code>nwd</code>: liczby są względnie pierwsze, gdy <code>nwd(a, b) == 1</code>.', 'Use <code>nwd</code>: numbers are coprime when <code>nwd(a, b) == 1</code>.')),
]);
MORE('matematyka', 1, [
  TESTS(1, T('Napisz testy <code>czy_pierwsza</code>: 2 – <code>True</code>, 9 – <code>False</code>.', 'Write <code>czy_pierwsza</code> tests: 2 – <code>True</code>, 9 – <code>False</code>.'), { 'pierwsze.py': PIERWSZE }, 'test_pierwsze.py', MT('from pierwsze import czy_pierwsza', 'TestPierwsze', [['test_2', 'pass'], ['test_9', 'pass']], { main: false }),
    MT('from pierwsze import czy_pierwsza', 'TestPierwsze', [['test_2', 'self.assertTrue(czy_pierwsza(2))'], ['test_9', 'self.assertFalse(czy_pierwsza(9))']], { main: false }),
    [[T('2 nie jest pierwsza', '2 is not prime'), 'if n < 2:', 'if n < 3:'], [T('pomija dzielnik równy pierwiastkowi', 'skips the divisor equal to the square root'), 'while d * d <= n:', 'while d * d < n:']],
    T('2 to najmniejsza pierwsza, a 9 = 3 · 3 – kwadrat liczby pierwszej.', '2 is the smallest prime, and 9 = 3 · 3 – the square of a prime.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>pierwsze.py</code> funkcję <code>blizniacze(n)</code> – lista par <code>(p, p + 2)</code> liczb pierwszych, w których <code>p + 2 &lt;= n</code>. Skorzystaj z <code>sito</code>.', 'The tests are ready. Add <code>blizniacze(n)</code> to <code>pierwsze.py</code> – a list of prime pairs <code>(p, p + 2)</code> with <code>p + 2 &lt;= n</code>. Use <code>sito</code>.'), { 'test_pierwsze.py': MT('from pierwsze import blizniacze', 'TestBlizniacze', [['test_do_15', 'self.assertEqual(blizniacze(15), [(3, 5), (5, 7), (11, 13)])'], ['test_do_5', 'self.assertEqual(blizniacze(5), [(3, 5)])'], ['test_do_4', 'self.assertEqual(blizniacze(4), [])']]) }, 'pierwsze.py', PYADD(PIERWSZE, '# TODO: def blizniacze(n):'), PYADD(PIERWSZE, 'def blizniacze(n):\n    p = sito(n)\n    return [(a, a + 2) for a in p if a + 2 in p]'), T('<code>sito(n)</code> daje wszystkie pierwsze do n; zostaw te <code>a</code>, dla których <code>a + 2</code> też jest na liście.', '<code>sito(n)</code> gives all primes up to n; keep those <code>a</code> for which <code>a + 2</code> is also on the list.')),
]);
MORE('matematyka', 2, [
  TESTS(2, T('Napisz testy <code>silnia</code>: 0! = 1 i 5! = 120.', 'Write <code>silnia</code> tests: 0! = 1 and 5! = 120.'), { 'ciagi.py': CIAGI }, 'test_ciagi.py', 'import unittest\nfrom ciagi import silnia\n',
    MT('from ciagi import silnia', 'TestSilnia', [['test_silnia_0', 'self.assertEqual(silnia(0), 1)'], ['test_silnia_5', 'self.assertEqual(silnia(5), 120)']], { main: false }),
    [[T('pomija ostatni czynnik', 'skips the last factor'), 'range(2, n + 1)', 'range(2, n)'], [T('start od n', 'starts from n'), 'wynik = 1', 'wynik = n']],
    T('0 to przypadek szczególny (0! = 1), a 5 sprawdzi całą pętlę.', '0 is a special case (0! = 1), and 5 checks the whole loop.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>ciagi.py</code> funkcję <code>fib_lista(n)</code> – lista <code>n</code> pierwszych wyrazów ciągu Fibonacciego (od 0); dla ujemnego <code>n</code> <code>ValueError</code>.', 'The tests are ready. Add <code>fib_lista(n)</code> to <code>ciagi.py</code> – a list of the first <code>n</code> Fibonacci numbers (from 0); <code>ValueError</code> for a negative <code>n</code>.'), { 'test_ciagi.py': MT('from ciagi import fib_lista', 'TestFibLista', [['test_siedem', 'self.assertEqual(fib_lista(7), [0, 1, 1, 2, 3, 5, 8])'], ['test_jeden', 'self.assertEqual(fib_lista(1), [0])'], ['test_zero', 'self.assertEqual(fib_lista(0), [])'], ['test_ujemne', 'with self.assertRaises(ValueError):\n    fib_lista(-1)']]) }, 'ciagi.py', PYADD(CIAGI, '# TODO: def fib_lista(n):'), PYADD(CIAGI, 'def fib_lista(n):\n    if n < 0:\n        raise ValueError("n nie może być ujemne")\n    return [fib(i) for i in range(n)]'), T('Najpierw <code>raise ValueError</code>; potem np. <code>[fib(i) for i in range(n)]</code>.', 'First <code>raise ValueError</code>; then e.g. <code>[fib(i) for i in range(n)]</code>.')),
]);
