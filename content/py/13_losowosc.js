// Dział 13: Testowanie funkcji z elementem losowości
const KOSC = c`import random


def rzut_koscia():
    return random.randint(1, 6)


def rzuc_kilka(n):
    return [rzut_koscia() for _ in range(n)]


def losuj_lotto():
    return sorted(random.sample(range(1, 50), 6))
`;
const GRA = c`import random


def rzut(generator=random):
    return generator.randint(1, 6)


def losuj_druzyne(uczniowie, ile, generator=random):
    if ile > len(uczniowie):
        raise ValueError('za mało uczniów')
    return generator.sample(uczniowie, ile)
`;
const ZAD = c`import random


def wylosuj_zadanie():
    numer = random.randint(1, 10)
    return f'Zadanie {numer}'


def czy_wygrana():
    return random.random() < 0.1
`;
const LT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'losowosc',
  icon: { strazak: '🎲', fotograf: '🎰', nauczyciel: '🎲' },
  name: { neutral: T('Losowość w testach', 'Randomness in tests'), strazak: T('Losowanie dyżurów', 'Drawing the duties'), fotograf: T('Losowy kadr', 'A random frame'), nauczyciel: T('Losowanie do odpowiedzi', 'Drawing who answers') },
  topic: T('zakres i liczba wylosowanych wartości (kość, lotto), unikalność, ziarno random.seed, wstrzykiwanie generatora, unittest.mock.patch', 'the range and number of drawn values (dice, lotto), uniqueness, random.seed, injecting the generator, unittest.mock.patch'),
  outcomes: T('Weryfikuje metody z losowością przez sprawdzanie przedziału i liczby wyników oraz przez kontrolę generatora (ziarno, mock).', 'Verifies methods with randomness by checking the range and number of results and by controlling the generator (seed, mock).'),
  lessons: [
    {
      id: 'py-zakres', title: T('Zakres i liczba wyników', 'The range and number of results'),
      theory: T(`<p>Wyniku losowania nie znamy z góry – nie napiszemy <code>assertEqual(rzut_koscia(), 4)</code>. Sprawdzamy więc <b>właściwości</b>, które każdy wynik musi spełnić:</p>
${TABLE(['funkcja', 'co sprawdzamy'], [
  ['rzut kością', 'wynik w przedziale 1–6 (najlepiej dla <b>wielu</b> rzutów, np. 1000), liczba całkowita'],
  ['<code>rzuc_kilka(n)</code>', 'długość listy = n, każdy element 1–6'],
  ['lotto 6 z 49', 'dokładnie 6 liczb, wszystkie różne, każda 1–49, posortowane'],
  ['rozkład (opcjonalnie)', 'w 6000 rzutach wypada każda ściana (1…6) – inaczej coś jest nie tak'],
])}
${PRE(KOSC)}
${PRE(LT('from kosci import rzut_koscia, losuj_lotto', 'TestKosci', [['test_rzut_w_zakresie', 'for _ in range(1000):\n    wynik = rzut_koscia()\n    self.assertTrue(1 <= wynik <= 6)'], ['test_lotto', 'liczby = losuj_lotto()\nself.assertEqual(len(liczby), 6)\nself.assertEqual(len(set(liczby)), 6)       # bez powtórzeń\nself.assertTrue(all(1 <= x <= 49 for x in liczby))\nself.assertEqual(liczby, sorted(liczby))'], ], { main: false }))}
${EXAM('zadania z kośćmi i lotto to częsty motyw. Test „wynik w przedziale + właściwa liczba wyników” to minimum, którego oczekuje egzaminator.')}`,
      `<p>We do not know a random result in advance – we cannot write <code>assertEqual(rzut_koscia(), 4)</code>. So we check <b>properties</b> every result must have:</p>
${TABLE(['function', 'what we check'], [
  ['a dice roll', 'the result is in 1–6 (best for <b>many</b> rolls, e.g. 1000), an integer'],
  ['<code>rzuc_kilka(n)</code>', 'the list length = n, every element 1–6'],
  ['lotto 6 of 49', 'exactly 6 numbers, all different, each 1–49, sorted'],
  ['distribution (optional)', 'in 6000 rolls every face (1…6) shows up – otherwise something is wrong'],
])}
${PRE(KOSC)}
${PRE(LT('from kosci import rzut_koscia, losuj_lotto', 'TestKosci', [['test_rzut_w_zakresie', 'for _ in range(1000):\n    wynik = rzut_koscia()\n    self.assertTrue(1 <= wynik <= 6)'], ['test_lotto', 'liczby = losuj_lotto()\nself.assertEqual(len(liczby), 6)\nself.assertEqual(len(set(liczby)), 6)       # no duplicates\nself.assertTrue(all(1 <= x <= 49 for x in liczby))\nself.assertEqual(liczby, sorted(liczby))'], ], { main: false }))}
${EXAM('tasks with dice and lotto are a common theme. A “result in range + the right number of results” test is the minimum the examiner expects.')}`),
      ex: [
        EX({ 'kosci.py': KOSC, 'test_kosci.py': LT('from kosci import rzut_koscia, rzuc_kilka, losuj_lotto', 'TestKosci', [['test_rzut_w_zakresie', 'for _ in range(1000):\n    self.assertIn(rzut_koscia(), range(1, 7))'], ['test_rzuc_kilka_dlugosc', 'self.assertEqual(len(rzuc_kilka(5)), 5)'], ['test_lotto_szesc_roznych', 'liczby = losuj_lotto()\nself.assertEqual(len(set(liczby)), 6)\nself.assertTrue(all(1 <= x <= 49 for x in liczby))'], ['test_wypada_kazda_sciana', 'wyniki = {rzut_koscia() for _ in range(6000)}\nself.assertEqual(wyniki, {1, 2, 3, 4, 5, 6})']]) }, T('Te testy przechodzą zawsze – niezależnie od tego, co wylosuje komputer.', 'These tests always pass – whatever the computer draws.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Dlaczego nie piszemy <code>assertEqual(rzut_koscia(), 4)</code>?', 'Why do we not write <code>assertEqual(rzut_koscia(), 4)</code>?'), [T('Bo wynik jest losowy – test raz przejdzie, raz nie', 'Because the result is random – the test sometimes passes, sometimes not'), T('Bo 4 to zła liczba', 'Because 4 is a wrong number'), T('Bo randint nie działa w testach', 'Because randint does not work in tests'), T('Bo assertEqual nie porównuje liczb', 'Because assertEqual does not compare numbers')], T('Test musi być powtarzalny – przy losowości sprawdzamy właściwości wyniku.', 'A test must be repeatable – with randomness we check properties of the result.')),
        FILL(1, T('Uzupełnij sprawdzenie zakresu rzutu kością.', 'Complete the dice-roll range check.'), { 'kosci.py': KOSC, 'test_kosci.py': LT('from kosci import rzut_koscia', 'TestKosc', [['test_zakres', 'for _ in range(1000):\n    wynik = rzut_koscia()\n    self.assertTrue(___ <= wynik <= ___)']]) }, ['1', '6'], T('Kość ma ścianki 1–6.', 'A die has faces 1–6.')),
        RES(1, { 'kosci.py': KOSC, 'test_kosci.py': LT('from kosci import rzuc_kilka, losuj_lotto', 'TestLosowanie', [['test_dlugosc', 'self.assertEqual(len(rzuc_kilka(10)), 10)'], ['test_lotto_7', 'self.assertEqual(len(losuj_lotto()), 7)'], ['test_lotto_zakres', 'self.assertTrue(all(1 <= x <= 49 for x in losuj_lotto()))']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Lotto losuje 6 liczb, nie 7 – ten test jest czerwony ZAWSZE, niezależnie od losowania.', 'Lotto draws 6 numbers, not 7 – this test is red ALWAYS, whatever is drawn.')),
        QZ(1, T('Jak sprawdzić, że w liście z lotto nie ma powtórzeń?', 'How do you check there are no duplicates in the lotto list?'), ['self.assertEqual(len(set(liczby)), len(liczby))', 'self.assertEqual(len(liczby), 6)', 'self.assertTrue(liczby)', 'self.assertIn(1, liczby)'], T('Zbiór usuwa powtórzenia – jeśli ma tyle samo elementów co lista, powtórzeń nie było.', 'A set removes duplicates – if it has as many elements as the list, there were none.')),
        BUG(1, { 'kosci.py': KOSC, 'test_kosci.py': LT('from kosci import rzut_koscia', 'TestKosc', [['test_zakres', 'for _ in range(1000):\n    self.assertIn(rzut_koscia(), range(1, 6))']]) }, 'range(1, 6)', '            self.assertIn(rzut_koscia(), range(1, 7))', T('<code>range(1, 6)</code> to 1–5 (bez 6!). Szóstka „wypada poza” – test czerwony prawie na pewno.', '<code>range(1, 6)</code> is 1–5 (no 6!). A six “falls outside” – the test is red almost surely.'), { noerr: true }),
        WHICH(2, { 'kosci.py': KOSC.replace('random.randint(1, 6)', 'random.randint(0, 5)'), 'test_kosci.py': LT('from kosci import rzut_koscia, rzuc_kilka', 'TestKosc', [['test_jeden_rzut', 'self.assertLessEqual(rzut_koscia(), 6)'], ['test_tysiac_rzutow', 'wyniki = {rzut_koscia() for _ in range(1000)}\nself.assertTrue(wyniki <= {1, 2, 3, 4, 5, 6})'], ['test_dlugosc', 'self.assertEqual(len(rzuc_kilka(3)), 3)']]) }, ['test_tysiac_rzutow', 'test_jeden_rzut', 'test_dlugosc', '—'], T('Błąd losuje 0–5. Sprawdzenie „≤ 6” go nie widzi, a 1000 rzutów prawie na pewno trafi 0 spoza zbioru 1–6.', 'The bug draws 0–5. The “≤ 6” check does not see it, while 1000 rolls almost surely hit a 0 outside 1–6.')),
        QZ(2, T('Dlaczego test zakresu robi 1000 rzutów zamiast jednego?', 'Why does the range test make 1000 rolls instead of one?'), [T('Żeby z dużym prawdopodobieństwem trafić wartości brzegowe (i błędne)', 'To hit the boundary (and wrong) values with high probability'), T('Żeby test trwał dłużej', 'To make the test longer'), T('Bo jeden rzut jest zabroniony', 'Because one roll is forbidden'), T('Bez powodu', 'For no reason')], T('Błąd typu randint(1, 7) ujawni się tylko, gdy wypadnie 7 – przy 1000 rzutach to prawie pewne.', 'A bug like randint(1, 7) shows only when a 7 comes up – with 1000 rolls that is almost certain.')),
        FILL(2, T('Uzupełnij test: w 6000 rzutów musi wypaść każda ściana.', 'Complete the test: in 6000 rolls every face must come up.'), { 'kosci.py': KOSC, 'test_kosci.py': LT('from kosci import rzut_koscia', 'TestKosc', [['test_kazda_sciana', 'wyniki = {rzut_koscia() for _ in range(6000)}\nself.assertEqual(wyniki, ___)']]) }, [['{1, 2, 3, 4, 5, 6}', 'set(range(1, 7))', '{1,2,3,4,5,6}']], T('Zbiór wszystkich ścianek: <code>{1, 2, 3, 4, 5, 6}</code>.', 'The set of all faces: <code>{1, 2, 3, 4, 5, 6}</code>.')),
        TESTS(2, T('Napisz testy <code>rzut_koscia</code> i <code>rzuc_kilka</code>: zakres (wiele rzutów), liczba wyników i to, że wypada każda ściana.', 'Write tests of <code>rzut_koscia</code> and <code>rzuc_kilka</code>: the range (many rolls), the number of results and that every face comes up.'),
          { 'kosci.py': KOSC }, 'test_kosci.py', 'import unittest\nfrom kosci import rzut_koscia, rzuc_kilka\n',
          LT('from kosci import rzut_koscia, rzuc_kilka', 'TestKosci', [['test_zakres', 'for _ in range(1000):\n    self.assertIn(rzut_koscia(), range(1, 7))'], ['test_kazda_sciana', 'self.assertEqual({rzut_koscia() for _ in range(6000)}, {1, 2, 3, 4, 5, 6})'], ['test_liczba_wynikow', 'self.assertEqual(len(rzuc_kilka(7)), 7)']], { main: false }),
          [[T('kość 0–5', 'dice 0–5'), 'random.randint(1, 6)', 'random.randint(0, 5)'], [T('kość 1–7', 'dice 1–7'), 'random.randint(1, 6)', 'random.randint(1, 7)'], [T('kość 1–5 (brak szóstki)', 'dice 1–5 (no six)'), 'random.randint(1, 6)', 'random.randint(1, 5)'], [T('o jeden rzut za mało', 'one roll too few'), 'for _ in range(n)]', 'for _ in range(n - 1)]']],
          T('Zakres wykryje 0 i 7, a „każda ściana” – brak szóstki.', 'The range catches 0 and 7, and “every face” – a missing six.'), { min: 3 }),
        TESTS(2, T('Napisz test funkcji <code>losuj_lotto</code>: 6 liczb, bez powtórzeń, zakres 1–49, posortowane. Powtórz sprawdzenie dla 200 losowań.', 'Write a test of <code>losuj_lotto</code>: 6 numbers, no repeats, range 1–49, sorted. Repeat the check for 200 draws.'),
          { 'kosci.py': KOSC }, 'test_kosci.py', 'import unittest\nfrom kosci import losuj_lotto\n',
          LT('from kosci import losuj_lotto', 'TestLotto', [['test_wlasciwosci', 'for _ in range(200):\n    liczby = losuj_lotto()\n    self.assertEqual(len(liczby), 6)\n    self.assertEqual(len(set(liczby)), 6)\n    self.assertTrue(all(1 <= x <= 49 for x in liczby))\n    self.assertEqual(liczby, sorted(liczby))']], { main: false }),
          [[T('powtórzenia (losowanie ze zwracaniem)', 'repeats (drawing with replacement)'), 'sorted(random.sample(range(1, 50), 6))', 'sorted(random.choices(range(1, 4), k=6))'], [T('zakres 1–50', 'range 1–50'), 'range(1, 50)', 'range(1, 51)'], [T('nieposortowane', 'not sorted'), 'return sorted(random.sample(range(1, 50), 6))', 'return random.sample(range(1, 50), 6)'], [T('5 liczb', '5 numbers'), 'range(1, 50), 6)', 'range(1, 50), 5)'], [T('zakres 0–48', 'range 0–48'), 'range(1, 50)', 'range(0, 49)']],
          T('Wszystkie cztery właściwości w pętli 200 losowań.', 'All four properties in a loop of 200 draws.')),
        QZ(3, T('Test „w 6000 rzutów wypada każda ściana” teoretycznie może się nie udać nawet dla dobrej kości. Co z tym zrobić?', 'The “every face in 6000 rolls” test could in theory fail even for a good die. What to do about it?'), [T('Zaakceptować – prawdopodobieństwo jest znikome; albo ustalić ziarno, by test był deterministyczny', 'Accept it – the probability is negligible; or fix the seed to make the test deterministic'), T('Usunąć test', 'Delete the test'), T('Uruchamiać go 10 razy', 'Run it 10 times'), T('Zmniejszyć do 6 rzutów', 'Reduce to 6 rolls')], T('Szansa, że któraś ściana nie wypadnie w 6000 rzutów, to ok. 6·(5/6)^6000 – praktycznie zero. Pełną pewność daje ziarno (następna lekcja).', 'The chance that some face never comes up in 6000 rolls is about 6·(5/6)^6000 – practically zero. Full certainty comes with a seed (next lesson).')),
        RES(3, { 'kosci.py': KOSC, 'test_kosci.py': LT('from kosci import rzuc_kilka', 'TestKosci', [['test_suma_dwoch', 'for _ in range(500):\n    s = sum(rzuc_kilka(2))\n    self.assertTrue(2 <= s <= 12)'], ['test_srednia', 'wyniki = rzuc_kilka(60000)\nself.assertAlmostEqual(sum(wyniki) / len(wyniki), 3.5, delta=0.1)'], ['test_zero_rzutow', 'self.assertEqual(rzuc_kilka(0), [])']]) }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Suma dwóch kości 2–12, średnia z 60 000 rzutów ≈ 3.5 (tolerancja 0.1 – bardzo bezpieczna), 0 rzutów → pusta lista.', 'The sum of two dice is 2–12, the mean of 60,000 rolls ≈ 3.5 (tolerance 0.1 – very safe), 0 rolls → an empty list.')),
        IMPL(3, T('Testy opisują funkcję <code>losuj_haslo(dlugosc)</code>: zwraca hasło z małych liter i cyfr o podanej długości, zawsze z co najmniej jedną cyfrą. Napisz ją.', 'The tests describe <code>losuj_haslo(dlugosc)</code>: it returns a password of lower-case letters and digits of the given length, always with at least one digit. Write it.'),
          { 'test_haslo.py': LT('import string\nfrom haslo import losuj_haslo', 'TestLosujHaslo', [['test_dlugosc', 'for n in (4, 8, 20):\n    self.assertEqual(len(losuj_haslo(n)), n)'], ['test_dozwolone_znaki', 'dozwolone = set(string.ascii_lowercase + string.digits)\nfor _ in range(300):\n    self.assertTrue(set(losuj_haslo(10)) <= dozwolone)'], ['test_zawsze_cyfra', 'for _ in range(300):\n    self.assertTrue(any(z.isdigit() for z in losuj_haslo(6)))']]) }, 'haslo.py', 'import random\nimport string\n\n\ndef losuj_haslo(dlugosc):\n    return "".join(random.choice(string.ascii_lowercase) for _ in range(dlugosc))\n', 'import random\nimport string\n\n\ndef losuj_haslo(dlugosc):\n    znaki = [random.choice(string.ascii_lowercase + string.digits) for _ in range(dlugosc - 1)]\n    znaki.insert(random.randint(0, len(znaki)), random.choice(string.digits))\n    return "".join(znaki)\n',
          T('Wylosuj dlugosc − 1 znaków z liter i cyfr, a potem wstaw w losowe miejsce jedną cyfrę.', 'Draw dlugosc − 1 characters from letters and digits, then insert one digit at a random position.')),
      ],
    },
    {
      id: 'py-seed', title: T('Ziarno i wstrzykiwanie generatora', 'The seed and injecting the generator'),
      theory: T(`<p>Generator liczb losowych w komputerze jest <b>pseudolosowy</b>: z tego samego <b>ziarna</b> (seed) zawsze powstaje ten sam ciąg liczb. Dzięki temu test może być w pełni <b>powtarzalny</b>:</p>
${PRE(`import random
random.seed(42)
a = [random.randint(1, 6) for _ in range(5)]
random.seed(42)
b = [random.randint(1, 6) for _ in range(5)]
print(a == b)          # True – te same liczby!`)}
<p>Jeszcze lepiej, gdy funkcja <b>przyjmuje generator jako parametr</b> – w programie używa globalnego <code>random</code>, a w teście dostaje własny <code>random.Random(ziarno)</code> i nie wpływa na inne testy:</p>
${PRE(GRA)}
${PRE(LT('import random\nfrom gra import rzut, losuj_druzyne', 'TestGra', [['test_ten_sam_seed_daje_te_same_wyniki', 'a = [rzut(random.Random(7)) for _ in range(3)]\nb = [rzut(random.Random(7)) for _ in range(3)]\nself.assertEqual(a, b)'], ['test_druzyna_z_ziarnem', "uczniowie = ['Ola', 'Ala', 'Ewa', 'Iza']\nd1 = losuj_druzyne(uczniowie, 2, random.Random(1))\nd2 = losuj_druzyne(uczniowie, 2, random.Random(1))\nself.assertEqual(d1, d2)"]], { main: false }))}
${TIP('Nie warto zapisywać w teście konkretnych liczb „wylosowanych przy seed 42” bez potrzeby – wystarczy porównać dwa przebiegi z tym samym ziarnem albo sprawdzić właściwości.')}`,
      `<p>A computer’s random generator is <b>pseudo-random</b>: the same <b>seed</b> always produces the same sequence of numbers. That lets a test be fully <b>repeatable</b>:</p>
${PRE(`import random
random.seed(42)
a = [random.randint(1, 6) for _ in range(5)]
random.seed(42)
b = [random.randint(1, 6) for _ in range(5)]
print(a == b)          # True – the same numbers!`)}
<p>Even better when the function <b>takes the generator as a parameter</b> – in the program it uses the global <code>random</code>, and in the test it gets its own <code>random.Random(seed)</code> without affecting other tests:</p>
${PRE(GRA)}
${PRE(LT('import random\nfrom gra import rzut, losuj_druzyne', 'TestGra', [['test_ten_sam_seed_daje_te_same_wyniki', 'a = [rzut(random.Random(7)) for _ in range(3)]\nb = [rzut(random.Random(7)) for _ in range(3)]\nself.assertEqual(a, b)'], ['test_druzyna_z_ziarnem', "uczniowie = ['Ola', 'Ala', 'Ewa', 'Iza']\nd1 = losuj_druzyne(uczniowie, 2, random.Random(1))\nd2 = losuj_druzyne(uczniowie, 2, random.Random(1))\nself.assertEqual(d1, d2)"]], { main: false }))}
${TIP('There is little point in hard-coding “the numbers drawn with seed 42” in a test – it is enough to compare two runs with the same seed or check properties.')}`),
      ex: [
        EX({ 'main.py': c`import random

random.seed(42)
a = [random.randint(1, 6) for _ in range(5)]
random.seed(42)
b = [random.randint(1, 6) for _ in range(5)]
print(a)
print(b)
print(a == b)
` }, T('To samo ziarno – ten sam ciąg „losowych” liczb.', 'The same seed – the same sequence of “random” numbers.'), { main: 'main.py' }),
        EX({ 'gra.py': GRA, 'test_gra.py': LT('import random\nfrom gra import rzut, losuj_druzyne', 'TestGra', [['test_powtarzalny_rzut', 'self.assertEqual(rzut(random.Random(7)), rzut(random.Random(7)))'], ['test_druzyna_powtarzalna', "u = ['Ola', 'Ala', 'Ewa', 'Iza']\nself.assertEqual(losuj_druzyne(u, 2, random.Random(1)), losuj_druzyne(u, 2, random.Random(1)))"], ['test_za_malo_uczniow', "with self.assertRaises(ValueError):\n    losuj_druzyne(['Ola'], 2, random.Random(1))"]]) }, T('Własny generator z ziarnem w każdym teście.', 'Its own seeded generator in every test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co da <code>random.seed(5)</code> przed losowaniem?', 'What does <code>random.seed(5)</code> before drawing do?'), [T('Za każdym razem ten sam ciąg liczb', 'The same sequence of numbers every time'), T('Zawsze wylosuje 5', 'Always draws 5'), T('Wyłączy losowanie', 'Switches drawing off'), T('Losuje 5 liczb', 'Draws 5 numbers')], T('Ziarno ustala punkt startowy generatora – ciąg jest powtarzalny.', 'The seed sets the generator’s starting point – the sequence is repeatable.')),
        OUT(1, { 'main.py': c`import random

random.seed(1)
x = random.randint(1, 100)
random.seed(1)
y = random.randint(1, 100)
print(x == y)
` }, ['True', 'False', T('Zależy od komputera', 'Depends on the computer'), 'None'], T('To samo ziarno → ta sama pierwsza liczba.', 'The same seed → the same first number.')),
        FILL(1, T('Uzupełnij – każdy test tworzy własny generator z ziarnem 3.', 'Complete – every test creates its own generator with seed 3.'), { 'gra.py': GRA, 'test_gra.py': LT('import random\nfrom gra import rzut', 'TestGra', [['test_powtarzalny', 'g1 = random.___(3)\ng2 = random.___(3)\nself.assertEqual(rzut(g1), rzut(g2))']]) }, ['Random', 'Random'], T('<code>random.Random(ziarno)</code> tworzy niezależny generator.', '<code>random.Random(seed)</code> creates an independent generator.')),
        QZ(1, T('Dlaczego lepiej przekazać do funkcji <code>random.Random(7)</code>, niż ustawić globalne <code>random.seed(7)</code>?', 'Why is passing <code>random.Random(7)</code> to the function better than setting a global <code>random.seed(7)</code>?'), [T('Własny generator nie wpływa na inne testy i części programu', 'Its own generator does not affect other tests and parts of the program'), T('Bo seed nie działa', 'Because seed does not work'), T('Bo Random jest szybszy', 'Because Random is faster'), T('Nie ma różnicy', 'There is no difference')], T('Globalny stan (wspólny generator) może sprawić, że wynik testu zależy od kolejności testów.', 'Global state (a shared generator) can make a test’s result depend on the order of tests.')),
        RES(1, { 'gra.py': GRA, 'test_gra.py': LT('import random\nfrom gra import rzut', 'TestGra', [['test_ten_sam_seed', 'self.assertEqual(rzut(random.Random(10)), rzut(random.Random(10)))'], ['test_zakres', 'self.assertIn(rzut(random.Random(10)), range(1, 7))'], ['test_typ', 'self.assertIsInstance(rzut(random.Random(10)), int)']]) }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie trzy właściwości są zawsze prawdziwe.', 'All three properties are always true.')),
        BUG(2, { 'gra.py': GRA, 'test_gra.py': LT('import random\nfrom gra import losuj_druzyne', 'TestGra', [['test_powtarzalna_druzyna', "u = ['Ola', 'Ala', 'Ewa', 'Iza', 'Ula']\nd1 = losuj_druzyne(u, 3, random.Random(1))\nd2 = losuj_druzyne(u, 3, random.Random(2))\nself.assertEqual(d1, d2)"]]) }, 'random.Random(2)', '        d2 = losuj_druzyne(u, 3, random.Random(1))', T('Powtarzalność sprawdzamy dla TEGO SAMEGO ziarna. Różne ziarna dają różne drużyny.', 'Repeatability is checked for THE SAME seed. Different seeds give different teams.'), { noerr: true }),
        WHICH(2, { 'gra.py': GRA.replace('    return generator.randint(1, 6)', '    return random.randint(1, 6)'), 'test_gra.py': LT('import random\nfrom gra import rzut', 'TestGra', [['test_zakres', 'self.assertIn(rzut(random.Random(1)), range(1, 7))'], ['test_powtarzalnosc_20_razy', 'for z in range(20):\n    wyniki = {rzut(random.Random(z)) for _ in range(30)}\n    self.assertEqual(len(wyniki), 1)']]) }, ['test_powtarzalnosc_20_razy', 'test_zakres', '—', 'test_powtarzalnosc_20_razy, test_zakres'], T('Funkcja ignoruje przekazany generator i używa globalnego – dla tego samego ziarna daje różne wyniki. Wykrywa to test powtarzalności.', 'The function ignores the passed generator and uses the global one – it gives different results for the same seed. The repeatability test catches it.')),
        QZ(2, T('Test: <code>random.seed(1); self.assertEqual(rzut(), 2)</code> przechodzi. Czy to dobry test?', 'Test: <code>random.seed(1); self.assertEqual(rzut(), 2)</code> passes. Is it a good test?'), [T('Słaby – zależy od szczegółów generatora i globalnego stanu; lepiej sprawdzać właściwości lub porównywać przebiegi', 'Weak – it depends on generator details and global state; better check properties or compare runs'), T('Bardzo dobry', 'Very good'), T('Zły – seed nie działa', 'Bad – seed does not work'), T('Zawsze będzie czerwony', 'It will always be red')], T('Taki test „zamraża” konkretny ciąg liczb – zmiana sposobu losowania (np. inna funkcja z random) zepsuje go, choć program nadal działa.', 'Such a test “freezes” a concrete sequence – changing how numbers are drawn (e.g. another random function) breaks it although the program still works.')),
        FILL(2, T('Uzupełnij test: przy za małej liczbie uczniów funkcja rzuca wyjątek.', 'Complete the test: with too few students the function raises.'), { 'gra.py': GRA, 'test_gra.py': LT('import random\nfrom gra import losuj_druzyne', 'TestGra', [['test_za_malo', "with self.assertRaises(___):\n    losuj_druzyne(['Ola', 'Ala'], ___, random.Random(1))"]]) }, ['ValueError', ['3', '4', '5', '10']], T('Więcej osób w drużynie niż uczniów → ValueError.', 'More people in the team than students → ValueError.'), { run: false }),
        TESTS(2, T('Napisz testy <code>losuj_druzyne</code>: wynik ma właściwą liczbę osób, wszyscy są z listy i bez powtórzeń; to samo ziarno → ta sama drużyna; za mało uczniów → ValueError.', 'Write tests of <code>losuj_druzyne</code>: the result has the right size, everyone is from the list with no repeats; the same seed → the same team; too few students → ValueError.'),
          { 'gra.py': GRA }, 'test_gra.py', 'import random\nimport unittest\nfrom gra import losuj_druzyne\n',
          LT('import random\nfrom gra import losuj_druzyne', 'TestDruzyna', [['test_wlasciwosci', "u = ['Ola', 'Ala', 'Ewa', 'Iza', 'Ula']\nd = losuj_druzyne(u, 3, random.Random(5))\nself.assertEqual(len(d), 3)\nself.assertEqual(len(set(d)), 3)\nself.assertTrue(set(d) <= set(u))"], ['test_ten_sam_seed', "u = ['Ola', 'Ala', 'Ewa', 'Iza', 'Ula']\nself.assertEqual(losuj_druzyne(u, 3, random.Random(5)), losuj_druzyne(u, 3, random.Random(5)))"], ['test_za_malo', "with self.assertRaises(ValueError):\n    losuj_druzyne(['Ola'], 2, random.Random(1))"]], { main: false }),
          [[T('losuje z powtórzeniami', 'draws with repeats'), 'return generator.sample(uczniowie, ile)', 'return generator.choices(uczniowie[:1], k=ile)'], [T('ignoruje generator', 'ignores the generator'), 'return generator.sample(uczniowie, ile)', 'return random.sample(uczniowie, ile)'], [T('brak sprawdzenia liczby uczniów', 'no student-count check'), "        raise ValueError('za mało uczniów')", '        return uczniowie'], [T('o jedną osobę za mało', 'one person too few'), 'generator.sample(uczniowie, ile)', 'generator.sample(uczniowie, ile - 1)']],
          T('Trzy testy: właściwości, powtarzalność z tym samym ziarnem i wyjątek.', 'Three tests: properties, repeatability with the same seed and the exception.'), { min: 3 }),
        QZ(3, T('Funkcja tasuje listę <code>generator.shuffle(lista)</code>. Jaką właściwość wyniku sprawdzisz niezależnie od ziarna?', 'A function shuffles a list with <code>generator.shuffle(lista)</code>. Which property do you check regardless of the seed?'), [T('Ten sam zestaw elementów (assertCountEqual z oryginałem)', 'The same set of elements (assertCountEqual with the original)'), T('Konkretną kolejność', 'A specific order'), T('Że pierwszy element się zmienił', 'That the first element changed'), T('Że lista jest posortowana', 'That the list is sorted')], T('Tasowanie zmienia tylko kolejność. Uwaga: tasowanie może przypadkiem zostawić kolejność bez zmian – nie testuj „czy się zmieniło”!', 'Shuffling changes only the order. Note: a shuffle may by chance keep the order – do not test “did it change”!')),
        RES(3, { 'main.py': '', 'test_seed.py': LT('import random', 'TestSeed', [['test_rozne_generatory_niezalezne', 'a = random.Random(1)\nb = random.Random(1)\na.random()\nself.assertNotEqual(a.random(), b.random())'], ['test_globalny_seed', 'random.seed(9)\nx = random.random()\nrandom.seed(9)\nself.assertEqual(x, random.random())'], ['test_kopia_stanu', 'g = random.Random(3)\nstan = g.getstate()\nx = g.random()\ng.setstate(stan)\nself.assertEqual(g.random(), x)']]) }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Generator a jest „o krok dalej” niż b, więc kolejne liczby się różnią. Globalny seed i zapis/odtworzenie stanu dają te same liczby.', 'Generator a is “one step ahead” of b, so the next numbers differ. The global seed and saving/restoring the state give the same numbers.')),
        IMPL(3, T('Testy opisują funkcję <code>wybierz_do_odpowiedzi(uczniowie, generator)</code>: losuje jedną osobę, ale nigdy tej, która odpowiadała ostatnio (pole <code>ostatni</code> w module). Napisz ją.', 'The tests describe <code>wybierz_do_odpowiedzi(uczniowie, generator)</code>: it draws one person, but never the one who answered last (a module field <code>ostatni</code>). Write it.'),
          { 'test_odpowiedz.py': LT('import random\nimport odpowiedz', 'TestOdpowiedz', [['test_z_listy', "u = ['Ola', 'Ala', 'Ewa']\nself.assertIn(odpowiedz.wybierz_do_odpowiedzi(u, random.Random(1)), u)"], ['test_nigdy_dwa_razy_z_rzedu', "u = ['Ola', 'Ala']\ng = random.Random(4)\npoprzedni = None\nfor _ in range(100):\n    teraz = odpowiedz.wybierz_do_odpowiedzi(u, g)\n    self.assertNotEqual(teraz, poprzedni)\n    poprzedni = teraz"], ['test_jedna_osoba', "odpowiedz.ostatni = None\nself.assertEqual(odpowiedz.wybierz_do_odpowiedzi(['Iza'], random.Random(1)), 'Iza')"]], { setup: 'odpowiedz.ostatni = None' }) }, 'odpowiedz.py', 'ostatni = None\n\n\ndef wybierz_do_odpowiedzi(uczniowie, generator):\n    return generator.choice(uczniowie)\n', 'ostatni = None\n\n\ndef wybierz_do_odpowiedzi(uczniowie, generator):\n    global ostatni\n    kandydaci = [u for u in uczniowie if u != ostatni] or uczniowie\n    ostatni = generator.choice(kandydaci)\n    return ostatni\n',
          T('Losuj spośród osób różnych od <code>ostatni</code> (a gdy jest tylko jedna osoba – z całej listy), potem zapamiętaj wynik w <code>global ostatni</code>.', 'Draw among people other than <code>ostatni</code> (and if there is only one person – from the whole list), then remember the result in <code>global ostatni</code>.')),
      ],
    },
    {
      id: 'py-mock', title: T('Podmiana losowania: unittest.mock.patch', 'Replacing randomness: unittest.mock.patch'),
      theory: T(`<p>Gdy funkcja na sztywno woła <code>random.randint</code> (i nie da się podać generatora), możemy w teście <b>podmienić</b> tę funkcję na atrapę (ang. <i>mock</i>), która zwraca to, co chcemy. Służy do tego <code>unittest.mock.patch</code>:</p>
${PRE(ZAD)}
${PRE(`from unittest.mock import patch
import zadania

class TestZadania(unittest.TestCase):
    def test_wylosowane_zadanie_7(self):
        with patch('zadania.random.randint', return_value=7):
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 7')

    def test_wygrana_gdy_los_maly(self):
        with patch('zadania.random.random', return_value=0.05):
            self.assertTrue(zadania.czy_wygrana())

    def test_przegrana_na_granicy(self):
        with patch('zadania.random.random', return_value=0.1):
            self.assertFalse(zadania.czy_wygrana())`)}
${TABLE(['narzędzie', 'działanie'], [
  ['<code>patch("moduł.nazwa", return_value=x)</code>', 'na czas bloku <code>with</code> funkcja zawsze zwraca <code>x</code>'],
  ['<code>patch(…, side_effect=[1, 6, 3])</code>', 'kolejne wywołania zwracają kolejne wartości'],
  ['<code>mock.assert_called_with(1, 10)</code>', 'sprawdza, z jakimi argumentami wywołano atrapę'],
])}
${TIP('Mock pozwala przetestować <b>wartości brzegowe losowania</b> (np. dokładnie 0.1), których w zwykłym losowaniu praktycznie nie da się trafić.')}`,
      `<p>When a function calls <code>random.randint</code> directly (and you cannot pass a generator), the test can <b>replace</b> that function with a fake (a <i>mock</i>) returning what we want. That is what <code>unittest.mock.patch</code> does:</p>
${PRE(ZAD)}
${PRE(`from unittest.mock import patch
import zadania

class TestZadania(unittest.TestCase):
    def test_wylosowane_zadanie_7(self):
        with patch('zadania.random.randint', return_value=7):
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 7')

    def test_wygrana_gdy_los_maly(self):
        with patch('zadania.random.random', return_value=0.05):
            self.assertTrue(zadania.czy_wygrana())

    def test_przegrana_na_granicy(self):
        with patch('zadania.random.random', return_value=0.1):
            self.assertFalse(zadania.czy_wygrana())`)}
${TABLE(['tool', 'effect'], [
  ['<code>patch("module.name", return_value=x)</code>', 'for the <code>with</code> block the function always returns <code>x</code>'],
  ['<code>patch(…, side_effect=[1, 6, 3])</code>', 'consecutive calls return consecutive values'],
  ['<code>mock.assert_called_with(1, 10)</code>', 'checks which arguments the fake was called with'],
])}
${TIP('A mock lets you test <b>boundary values of the draw</b> (e.g. exactly 0.1), which a normal draw practically never hits.')}`),
      ex: [
        EX({ 'zadania.py': ZAD, 'test_zadania.py': c`import unittest
from unittest.mock import patch
import zadania


class TestZadania(unittest.TestCase):
    def test_wylosowane_zadanie_7(self):
        with patch('zadania.random.randint', return_value=7):
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 7')

    def test_losuje_z_zakresu_1_10(self):
        with patch('zadania.random.randint', return_value=1) as atrapa:
            zadania.wylosuj_zadanie()
        atrapa.assert_called_with(1, 10)

    def test_wygrana_gdy_los_maly(self):
        with patch('zadania.random.random', return_value=0.05):
            self.assertTrue(zadania.czy_wygrana())

    def test_przegrana_na_granicy(self):
        with patch('zadania.random.random', return_value=0.1):
            self.assertFalse(zadania.czy_wygrana())
` }, T('Atrapa zwraca to, co wybierzemy – także dokładnie wartość brzegową 0.1.', 'The fake returns what we choose – also exactly the boundary value 0.1.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Do czego służy <code>unittest.mock.patch</code> w testach losowości?', 'What is <code>unittest.mock.patch</code> for in randomness tests?'), [T('Do podmiany funkcji losującej na atrapę zwracającą znaną wartość', 'To replace the random function with a fake returning a known value'), T('Do przyspieszenia losowania', 'To speed up drawing'), T('Do naprawy błędów w random', 'To fix bugs in random'), T('Do wyłączenia testów', 'To switch tests off')], T('Atrapa (mock) sprawia, że „losowy” wynik jest znany w teście.', 'A fake (mock) makes the “random” result known in the test.')),
        FILL(1, T('Uzupełnij – atrapa randint ma zwracać 3.', 'Complete – the randint fake should return 3.'), { 'zadania.py': ZAD, 'test_zadania.py': c`import unittest
from unittest.mock import patch
import zadania


class TestZadania(unittest.TestCase):
    def test_zadanie_3(self):
        with patch('zadania.random.randint', ___=3):
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie ___')
` }, ['return_value', '3'], T('<code>return_value=3</code> → wylosowane „Zadanie 3”.', '<code>return_value=3</code> → “Zadanie 3” drawn.')),
        RES(1, { 'zadania.py': ZAD, 'test_zadania.py': c`import unittest
from unittest.mock import patch
import zadania


class TestZadania(unittest.TestCase):
    def test_a(self):
        with patch('zadania.random.random', return_value=0.0):
            self.assertTrue(zadania.czy_wygrana())

    def test_b(self):
        with patch('zadania.random.random', return_value=0.5):
            self.assertTrue(zadania.czy_wygrana())

    def test_c(self):
        with patch('zadania.random.randint', return_value=10):
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 10')
` }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('0.5 nie jest &lt; 0.1 – brak wygranej, test_b czerwony.', '0.5 is not &lt; 0.1 – no win, test_b red.')),
        QZ(1, T('Jaką wartość zwróci atrapę <code>patch(…, side_effect=[6, 6, 1])</code> przy TRZECIM wywołaniu?', 'What does the fake <code>patch(…, side_effect=[6, 6, 1])</code> return on the THIRD call?'), ['1', '6', T('błąd', 'an error'), 'None'], T('side_effect z listą zwraca kolejne elementy.', 'side_effect with a list returns consecutive elements.')),
        WHICH(2, { 'zadania.py': ZAD.replace('random.random() < 0.1', 'random.random() <= 0.1'), 'test_zadania.py': c`import unittest
from unittest.mock import patch
import zadania


class TestWygrana(unittest.TestCase):
    def test_wygrana_005(self):
        with patch('zadania.random.random', return_value=0.05):
            self.assertTrue(zadania.czy_wygrana())

    def test_granica_01(self):
        with patch('zadania.random.random', return_value=0.1):
            self.assertFalse(zadania.czy_wygrana())

    def test_przegrana_09(self):
        with patch('zadania.random.random', return_value=0.9):
            self.assertFalse(zadania.czy_wygrana())
` }, ['test_granica_01', 'test_wygrana_005', 'test_przegrana_09', '—'], T('Błąd „&lt;=” zmienia wynik tylko dla dokładnie 0.1 – a tę wartość da się podać wyłącznie atrapą.', 'The “&lt;=” bug changes the result only for exactly 0.1 – and that value can only be supplied with a fake.')),
        BUG(1, { 'zadania.py': ZAD, 'test_zadania.py': c`import unittest
from unittest.mock import patch
import zadania


class TestZadania(unittest.TestCase):
    def test_atrapa_zwraca_zero(self):
        with patch('zadania.random.randint', return_value=0):
            pass
        self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 0')
` }, "self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 0')", "            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 0')", T('Atrapa działa tylko WEWNĄTRZ bloku <code>with</code>. Wywołanie po bloku używa prawdziwego losowania (1–10), więc nigdy nie da „Zadanie 0”. Asercja musi być w bloku.', 'The fake works only INSIDE the <code>with</code> block. A call after the block uses real randomness (1–10), so it never gives “Zadanie 0”. The assertion must be inside the block.'), { noerr: true }),
        QZ(2, T('Jak sprawdzić, że funkcja losuje numer zadania z zakresu 1–10 (a nie np. 0–9)?', 'How do you check that the function draws a task number from 1–10 (and not e.g. 0–9)?'), [T('patch(…) as atrapa, a potem atrapa.assert_called_with(1, 10)', 'patch(…) as atrapa, then atrapa.assert_called_with(1, 10)'), T('Wywołać funkcję 10 razy', 'Call the function 10 times'), T('assertIn(wynik, range(10))', 'assertIn(wynik, range(10))'), T('Nie da się', 'It is impossible')], T('Atrapa zapamiętuje argumenty wywołań – można je sprawdzić.', 'The fake remembers call arguments – they can be checked.')),
        FILL(2, T('Uzupełnij – trzy kolejne rzuty mają dać 1, 2 i 3.', 'Complete – three consecutive rolls should give 1, 2 and 3.'), { 'kosci.py': KOSC, 'test_kosci.py': c`import unittest
from unittest.mock import patch
import kosci


class TestKosci(unittest.TestCase):
    def test_trzy_rzuty(self):
        with patch('kosci.random.randint', ___=[1, 2, 3]):
            self.assertEqual(kosci.rzuc_kilka(3), [1, 2, 3])
` }, ['side_effect'], T('<code>side_effect</code> z listą – każde wywołanie dostaje kolejną wartość.', '<code>side_effect</code> with a list – each call gets the next value.')),
        TESTS(2, T('Napisz testy <code>czy_wygrana</code> z atrapą <code>random.random</code>: wygrana dla 0.05, przegrana dla 0.1 (granica) i dla 0.5.', 'Write tests of <code>czy_wygrana</code> with a fake <code>random.random</code>: a win for 0.05, a loss for 0.1 (the limit) and for 0.5.'),
          { 'zadania.py': ZAD }, 'test_zadania.py', 'import unittest\nfrom unittest.mock import patch\nimport zadania\n',
          c`import unittest
from unittest.mock import patch
import zadania


class TestWygrana(unittest.TestCase):
    def test_wygrana(self):
        with patch('zadania.random.random', return_value=0.05):
            self.assertTrue(zadania.czy_wygrana())

    def test_granica(self):
        with patch('zadania.random.random', return_value=0.1):
            self.assertFalse(zadania.czy_wygrana())

    def test_przegrana(self):
        with patch('zadania.random.random', return_value=0.5):
            self.assertFalse(zadania.czy_wygrana())
`,
          [[T('<= zamiast <', '<= instead of <'), 'random.random() < 0.1', 'random.random() <= 0.1'], [T('próg 0.2', 'limit 0.2'), '< 0.1', '< 0.2'], [T('odwrócony warunek', 'reversed condition'), 'random.random() < 0.1', 'random.random() > 0.1'], [T('zawsze False', 'always False'), 'return random.random() < 0.1', 'return False']],
          T('Trzy bloki <code>with patch(\'zadania.random.random\', return_value=…)</code>.', 'Three <code>with patch(\'zadania.random.random\', return_value=…)</code> blocks.'), { min: 3, need: [['patch', 'Użyj unittest.mock.patch.', 'Use unittest.mock.patch.']] }),
        TESTS(2, T('Napisz testy <code>wylosuj_zadanie</code>: z atrapą zwracającą 1 i 10 sprawdź napis wyniku oraz to, że <code>randint</code> wywołano z argumentami (1, 10).', 'Write tests of <code>wylosuj_zadanie</code>: with a fake returning 1 and 10 check the result string and that <code>randint</code> was called with (1, 10).'),
          { 'zadania.py': ZAD }, 'test_zadania.py', 'import unittest\nfrom unittest.mock import patch\nimport zadania\n',
          c`import unittest
from unittest.mock import patch
import zadania


class TestZadanie(unittest.TestCase):
    def test_zadanie_1(self):
        with patch('zadania.random.randint', return_value=1):
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 1')

    def test_zadanie_10(self):
        with patch('zadania.random.randint', return_value=10) as atrapa:
            self.assertEqual(zadania.wylosuj_zadanie(), 'Zadanie 10')
        atrapa.assert_called_with(1, 10)
`,
          [[T('zakres 0–9', 'range 0–9'), 'random.randint(1, 10)', 'random.randint(0, 9)'], [T('zakres 1–9', 'range 1–9'), 'random.randint(1, 10)', 'random.randint(1, 9)'], [T('zły napis', 'wrong text'), "f'Zadanie {numer}'", "f'Zadanie nr {numer}'"], [T('numer + 1', 'number + 1'), "f'Zadanie {numer}'", "f'Zadanie {numer + 1}'"]],
          T('Napis sprawdzisz <code>assertEqual</code>, a zakres – <code>atrapa.assert_called_with(1, 10)</code>.', 'Check the string with <code>assertEqual</code> and the range with <code>atrapa.assert_called_with(1, 10)</code>.'), { min: 2, need: [['assert_called_with|assert_called_once_with|call_args', 'Sprawdź argumenty wywołania randint.', 'Check the randint call arguments.']] }),
        QZ(3, T('W <code>zadania.py</code> jest <code>import random</code>. Dlaczego w teście piszemy <code>patch("zadania.random.randint")</code>?', '<code>zadania.py</code> has <code>import random</code>. Why does the test write <code>patch("zadania.random.randint")</code>?'), [T('Podmieniamy funkcję tam, gdzie testowany moduł jej używa', 'We replace the function where the tested module uses it'), T('Bo random nie jest modułem', 'Because random is not a module'), T('To jedyny działający zapis', 'It is the only working form'), T('Bez powodu', 'For no reason')], T('Zasada mock: podmieniaj nazwę w miejscu użycia. Gdyby było <code>from random import randint</code>, trzeba by napisać <code>patch("zadania.randint")</code>.', 'The mock rule: patch the name where it is used. With <code>from random import randint</code> you would write <code>patch("zadania.randint")</code>.')),
        RES(3, { 'kostka.py': 'from random import randint\n\n\ndef rzut():\n    return randint(1, 6)\n', 'test_kostka.py': c`import unittest
from unittest.mock import patch
import kostka


class TestKostka(unittest.TestCase):
    def test_patch_w_random(self):
        with patch('random.randint', return_value=0):
            self.assertEqual(kostka.rzut(), 0)

    def test_patch_w_module(self):
        with patch('kostka.randint', return_value=0):
            self.assertEqual(kostka.rzut(), 0)
` }, [[1, 1], [2, 0], [0, 2], [1, 0]], T('<code>from random import randint</code> kopiuje nazwę do modułu kostka. Podmiana <code>random.randint</code> jej nie zmienia (prawdziwa kość nigdy nie da 0) – działa tylko <code>patch("kostka.randint")</code>.', '<code>from random import randint</code> copies the name into kostka. Patching <code>random.randint</code> does not change it (a real die never gives 0) – only <code>patch("kostka.randint")</code> works.')),
        QZ(3, T('Wszystkie testy <code>wylosuj_zadanie</code> używają atrapy. Czego te testy NIE sprawdzą?', 'All tests of <code>wylosuj_zadanie</code> use a fake. What will these tests NOT check?'), [T('Prawdziwego losowania – np. czy w ogóle wypadają różne numery', 'The real draw – e.g. whether different numbers come up at all'), T('Napisu wyniku', 'The result string'), T('Argumentów wywołania randint', 'The randint call arguments'), T('Niczego – atrapa sprawdza wszystko', 'Nothing – the fake checks everything')], T('Atrapa odcina prawdziwą zależność. Dobrze uzupełnić ją jednym testem „właściwości” na prawdziwym losowaniu (zakres, liczba wyników).', 'A fake cuts off the real dependency. It is good to add one “property” test on the real draw (range, number of results).')),
        IMPL(3, T('Testy (z atrapą) opisują funkcję <code>gra_w_kosci()</code>: rzuca dwa razy; dublet (dwa takie same) → „dublet”, suma 7 → „siódemka”, w innym razie – suma jako liczba. Użyj <code>random.randint</code>.', 'The tests (with a fake) describe <code>gra_w_kosci()</code>: it rolls twice; a double → “dublet”, sum 7 → “siódemka”, otherwise the sum as a number. Use <code>random.randint</code>.'),
          { 'test_gra.py': c`import unittest
from unittest.mock import patch
import gra_kosci


class TestGraWKosci(unittest.TestCase):
    def test_dublet(self):
        with patch('gra_kosci.random.randint', side_effect=[3, 3]):
            self.assertEqual(gra_kosci.gra_w_kosci(), 'dublet')

    def test_siodemka(self):
        with patch('gra_kosci.random.randint', side_effect=[2, 5]):
            self.assertEqual(gra_kosci.gra_w_kosci(), 'siódemka')

    def test_suma(self):
        with patch('gra_kosci.random.randint', side_effect=[1, 4]):
            self.assertEqual(gra_kosci.gra_w_kosci(), 5)

    def test_zakres_kosci(self):
        with patch('gra_kosci.random.randint', side_effect=[1, 2]) as atrapa:
            gra_kosci.gra_w_kosci()
        atrapa.assert_called_with(1, 6)
` }, 'gra_kosci.py', 'import random\n\n\ndef gra_w_kosci():\n    pass\n', "import random\n\n\ndef gra_w_kosci():\n    a = random.randint(1, 6)\n    b = random.randint(1, 6)\n    if a == b:\n        return 'dublet'\n    if a + b == 7:\n        return 'siódemka'\n    return a + b\n",
          T('Dwa wywołania <code>random.randint(1, 6)</code>, najpierw sprawdź dublet, potem sumę 7.', 'Two <code>random.randint(1, 6)</code> calls; check the double first, then the sum of 7.')),
      ],
    },
  ],
});

// zadania praktyczne
const STALY_PY = 'class Staly:\n    def __init__(self, *wyniki):\n        self.wyniki = list(wyniki)\n\n    def randint(self, a, b):\n        return self.wyniki.pop(0)';
MORE('losowosc', 0, [
  TESTS(1, T('Napisz test: w 100 losowaniach <code>losuj_lotto()</code> zwraca zawsze 6 różnych liczb z zakresu 1–49.', 'Write a test: in 100 draws <code>losuj_lotto()</code> always returns 6 different numbers in the range 1–49.'), { 'kosci.py': KOSC }, 'test_kosci.py', LT('from kosci import losuj_lotto', 'TestLotto', [['test_lotto', 'pass']], { main: false }),
    LT('from kosci import losuj_lotto', 'TestLotto', [['test_lotto', 'for _ in range(100):\n    liczby = losuj_lotto()\n    self.assertEqual(len(set(liczby)), 6)\n    for x in liczby:\n        self.assertTrue(1 <= x <= 49)']], { main: false }),
    [[T('losuje 7 liczb', 'draws 7 numbers'), 'range(1, 50), 6)', 'range(1, 50), 7)'], [T('zakres do 59', 'a range up to 59'), 'range(1, 50), 6)', 'range(1, 60), 6)']],
    T('<code>len(set(liczby)) == 6</code> sprawdza naraz liczbę i brak powtórzeń.', '<code>len(set(liczby)) == 6</code> checks the count and the lack of repeats at once.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>kosci.py</code> funkcję <code>suma_rzutow(n)</code> – suma <code>n</code> rzutów (użyj <code>rzuc_kilka</code>); dla ujemnego <code>n</code> <code>ValueError</code>.', 'The tests are ready. Add <code>suma_rzutow(n)</code> to <code>kosci.py</code> – the sum of <code>n</code> throws (use <code>rzuc_kilka</code>); <code>ValueError</code> for a negative <code>n</code>.'), { 'test_kosci.py': LT('import random\nfrom kosci import rzuc_kilka, suma_rzutow', 'TestSuma', [['test_ta_sama_co_rzuc_kilka', 'random.seed(5)\noczekiwana = sum(rzuc_kilka(10))\nrandom.seed(5)\nself.assertEqual(suma_rzutow(10), oczekiwana)'], ['test_zakres', 'for _ in range(100):\n    self.assertTrue(10 <= suma_rzutow(10) <= 60)'], ['test_zero', 'self.assertEqual(suma_rzutow(0), 0)'], ['test_ujemne', 'with self.assertRaises(ValueError):\n    suma_rzutow(-1)']]) }, 'kosci.py', PYADD(KOSC, '# TODO: def suma_rzutow(n):'), PYADD(KOSC, "def suma_rzutow(n):\n    if n < 0:\n        raise ValueError('n nie może być ujemne')\n    return sum(rzuc_kilka(n))"), T('<code>sum(rzuc_kilka(n))</code> – to samo ziarno da wtedy tę samą sumę co w teście.', '<code>sum(rzuc_kilka(n))</code> – then the same seed gives the same sum as in the test.')),
]);
MORE('losowosc', 1, [
  TESTS(1, T('Napisz testy: dwa generatory <code>random.Random(42)</code> dają te same 20 rzutów <code>rzut(g)</code> i ten sam wynik <code>losuj_druzyne</code>.', 'Write tests: two <code>random.Random(42)</code> generators give the same 20 throws <code>rzut(g)</code> and the same <code>losuj_druzyne</code> result.'), { 'gra.py': GRA }, 'test_gra.py', LT('import random\nfrom gra import rzut, losuj_druzyne', 'TestZiarno', [['test_rzuty', 'pass'], ['test_druzyna', 'pass']], { main: false }),
    LT('import random\nfrom gra import rzut, losuj_druzyne', 'TestZiarno', [['test_rzuty', 'g1 = random.Random(42)\ng2 = random.Random(42)\nself.assertEqual([rzut(g1) for _ in range(20)], [rzut(g2) for _ in range(20)])'], ['test_druzyna', "uczniowie = ['Ala', 'Bartek', 'Celina', 'Darek', 'Ewa', 'Franek']\nself.assertEqual(losuj_druzyne(uczniowie, 3, random.Random(7)), losuj_druzyne(uczniowie, 3, random.Random(7)))"]], { main: false }),
    [[T('rzut ignoruje generator', 'rzut ignores the generator'), 'return generator.randint(1, 6)', 'return random.randint(1, 6)'], [T('drużyna ignoruje generator', 'the team ignores the generator'), 'return generator.sample(uczniowie, ile)', 'return random.sample(uczniowie, ile)']],
    T('To samo ziarno = ta sama sekwencja. Jeśli funkcja nie używa podanego generatora, wyniki się rozjadą.', 'The same seed = the same sequence. If the function does not use the given generator, the results diverge.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe (klasa <code>Staly</code> w teście zwraca przygotowane liczby). Dopisz w <code>gra.py</code> funkcję <code>najlepszy_z(n, generator=random)</code> – największy z <code>n</code> rzutów; dla <code>n &lt; 1</code> <code>ValueError</code>.', 'The tests are ready (the <code>Staly</code> class in the test returns prepared numbers). Add <code>najlepszy_z(n, generator=random)</code> to <code>gra.py</code> – the biggest of <code>n</code> throws; <code>ValueError</code> for <code>n &lt; 1</code>.'), { 'test_gra.py': LT('from gra import najlepszy_z', 'TestNajlepszy', [['test_trzy_rzuty', 'self.assertEqual(najlepszy_z(3, Staly(2, 5, 3)), 5)'], ['test_jeden_rzut', 'self.assertEqual(najlepszy_z(1, Staly(4)), 4)'], ['test_prawdziwy_generator', 'for _ in range(50):\n    self.assertTrue(1 <= najlepszy_z(4) <= 6)'], ['test_zero', 'with self.assertRaises(ValueError):\n    najlepszy_z(0)']], { extra: STALY_PY }) }, 'gra.py', PYADD(GRA, '# TODO: def najlepszy_z(n, generator=random):'), PYADD(GRA, "def najlepszy_z(n, generator=random):\n    if n < 1:\n        raise ValueError('n musi być co najmniej 1')\n    return max(rzut(generator) for _ in range(n))"), T('Użyj <code>rzut(generator)</code> – przekaż generator dalej, żeby zastępnik z testu zadziałał.', 'Use <code>rzut(generator)</code> – pass the generator on so the stub from the test works.')),
]);
MORE('losowosc', 2, [
  TESTS(2, T('Napisz testy z <code>patch</code>: gdy <code>randint</code> zwróci 7, <code>wylosuj_zadanie()</code> to „Zadanie 7”; gdy <code>random()</code> zwróci 0.1, <code>czy_wygrana()</code> to <code>False</code>.', 'Write tests with <code>patch</code>: when <code>randint</code> returns 7, <code>wylosuj_zadanie()</code> is “Zadanie 7”; when <code>random()</code> returns 0.1, <code>czy_wygrana()</code> is <code>False</code>.'), { 'zadania.py': ZAD }, 'test_zadania.py', 'import unittest\nfrom unittest.mock import patch\nfrom zadania import wylosuj_zadanie, czy_wygrana\n',
    LT('from unittest.mock import patch\nfrom zadania import wylosuj_zadanie, czy_wygrana', 'TestZadania', [['test_zadanie_7', "with patch('zadania.random.randint', return_value=7):\n    self.assertEqual(wylosuj_zadanie(), 'Zadanie 7')"], ['test_granica_wygranej', "with patch('zadania.random.random', return_value=0.1):\n    self.assertFalse(czy_wygrana())"]], { main: false }),
    [[T('zły format napisu', 'a wrong string format'), "f'Zadanie {numer}'", "f'Zadanie nr {numer}'"], [T('&lt;= zamiast &lt;', '&lt;= instead of &lt;'), 'random.random() < 0.1', 'random.random() <= 0.1']],
    T('Wartość 0.1 to granica wygranej – podmień <code>zadania.random.random</code> właśnie na nią.', 'The value 0.1 is the winning boundary – replace <code>zadania.random.random</code> with exactly that.'), { min: 2, need: [['patch', 'Użyj patch.', 'Use patch.']] }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>zadania.py</code> funkcję <code>wylosuj_zestaw(ile)</code> – lista <code>ile</code> różnych napisów „Zadanie N” (N z 1–10, w kolejności losowania; powtórzone numery losuje się ponownie); dla <code>ile</code> spoza 0–10 <code>ValueError</code>.', 'The tests are ready. Add <code>wylosuj_zestaw(ile)</code> to <code>zadania.py</code> – a list of <code>ile</code> different “Zadanie N” strings (N from 1–10, in drawing order; repeated numbers are drawn again); <code>ValueError</code> for <code>ile</code> outside 0–10.'), { 'test_zadania.py': LT('from unittest.mock import patch\nfrom zadania import wylosuj_zestaw', 'TestZestaw', [['test_bez_powtorzen', "with patch('zadania.random.randint', side_effect=[3, 3, 8, 1]):\n    self.assertEqual(wylosuj_zestaw(3), ['Zadanie 3', 'Zadanie 8', 'Zadanie 1'])"], ['test_dziesiec_roznych', 'self.assertEqual(len(set(wylosuj_zestaw(10))), 10)'], ['test_zero', 'self.assertEqual(wylosuj_zestaw(0), [])'], ['test_za_duzo', 'with self.assertRaises(ValueError):\n    wylosuj_zestaw(11)']]) }, 'zadania.py', PYADD(ZAD, '# TODO: def wylosuj_zestaw(ile):'), PYADD(ZAD, "def wylosuj_zestaw(ile):\n    if ile < 0 or ile > 10:\n        raise ValueError('można wylosować od 0 do 10 zadań')\n    zestaw = []\n    while len(zestaw) < ile:\n        z = wylosuj_zadanie()\n        if z not in zestaw:\n            zestaw.append(z)\n    return zestaw"), T('Pętla <code>while len(zestaw) &lt; ile</code> z <code>wylosuj_zadanie()</code>; dopisuj tylko nowe napisy.', 'A <code>while len(zestaw) &lt; ile</code> loop with <code>wylosuj_zadanie()</code>; append only new strings.')),
]);
