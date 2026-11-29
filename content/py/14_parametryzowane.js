// Dział 14: Testy parametryzowane (Data-Driven Tests)
const OCENYP = c`def ocena(punkty):
    if punkty < 0 or punkty > 100:
        raise ValueError('punkty spoza zakresu 0-100')
    if punkty >= 90:
        return 6
    if punkty >= 75:
        return 5
    if punkty >= 60:
        return 4
    if punkty >= 45:
        return 3
    if punkty >= 30:
        return 2
    return 1
`;
const KONWERT = c`def na_rzymskie(n):
    wartosci = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
                (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    wynik = ''
    for w, z in wartosci:
        while n >= w:
            wynik += z
            n -= w
    return wynik


def fizzbuzz(n):
    if n % 15 == 0:
        return 'FizzBuzz'
    if n % 3 == 0:
        return 'Fizz'
    if n % 5 == 0:
        return 'Buzz'
    return str(n)
`;
const PP = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'parametryzowane',
  icon: { strazak: '📋', fotograf: '🧮', nauczyciel: '📑' },
  name: { neutral: T('Testy parametryzowane', 'Parameterised tests'), strazak: T('Lista kontrolna sprzętu', 'The equipment checklist'), fotograf: T('Seria zdjęć', 'A photo series'), nauczyciel: T('Arkusz z odpowiedziami', 'The answer sheet') },
  topic: T('subTest w unittest, @pytest.mark.parametrize, tabela przypadków (wejście → oczekiwane), ids, odpowiedniki [DataTestMethod]/[DataRow] (MSTest) i @ParameterizedTest (JUnit)', 'subTest in unittest, @pytest.mark.parametrize, a case table (input → expected), ids, equivalents of [DataTestMethod]/[DataRow] (MSTest) and @ParameterizedTest (JUnit)'),
  outcomes: T('Uruchamia jeden test dla wielu zestawów danych wejściowych i oczekiwanych wyników.', 'Runs one test for many sets of input data and expected results.'),
  lessons: [
    {
      id: 'py-subtest', title: T('subTest – wiele przypadków w unittest', 'subTest – many cases in unittest'),
      theory: T(`<p>Gdy wiele testów różni się <b>tylko danymi</b>, kopiowanie metod jest męczące. Zamiast tego zapisujemy <b>tabelę przypadków</b> i sprawdzamy ją w pętli. W <code>unittest</code> każdy przypadek owijamy w <code>with self.subTest(…)</code>:</p>
${PRE(PP('from oceny import ocena', 'TestOcena', [['test_progi_ocen', 'przypadki = [\n    (0, 1), (29, 1), (30, 2), (44, 2), (45, 3),\n    (59, 3), (60, 4), (75, 5), (89, 5), (90, 6), (100, 6),\n]\nfor punkty, oczekiwana in przypadki:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), oczekiwana)']], { main: false }))}
<p>Dlaczego <code>subTest</code>? Bez niego pierwsza nieudana asercja <b>przerywa</b> pętlę, a raport nie mówi, który przypadek zawiódł. Z <code>subTest</code> pętla idzie dalej, a w raporcie każdy nieudany przypadek jest osobno, z parametrami, np. <code>test_progi_ocen (punkty=75)</code>.</p>
${EXAM('w C# (MSTest) to samo robią atrybuty <code>[DataTestMethod]</code> + kilka <code>[DataRow(30, 2)]</code>, a w Javie <code>@ParameterizedTest</code> + <code>@CsvSource</code>. W Pythonie – <code>subTest</code> albo <code>@pytest.mark.parametrize</code> (następna lekcja).')}`,
      `<p>When many tests differ <b>only in data</b>, copying methods is tiresome. Instead we write a <b>case table</b> and check it in a loop. In <code>unittest</code> we wrap each case in <code>with self.subTest(…)</code>:</p>
${PRE(PP('from oceny import ocena', 'TestOcena', [['test_progi_ocen', 'przypadki = [\n    (0, 1), (29, 1), (30, 2), (44, 2), (45, 3),\n    (59, 3), (60, 4), (75, 5), (89, 5), (90, 6), (100, 6),\n]\nfor punkty, oczekiwana in przypadki:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), oczekiwana)']], { main: false }))}
<p>Why <code>subTest</code>? Without it the first failed assertion <b>stops</b> the loop, and the report does not say which case failed. With <code>subTest</code> the loop goes on and the report lists each failed case separately with its parameters, e.g. <code>test_progi_ocen (punkty=75)</code>.</p>
${EXAM('in C# (MSTest) the same is done by <code>[DataTestMethod]</code> + several <code>[DataRow(30, 2)]</code> attributes, and in Java by <code>@ParameterizedTest</code> + <code>@CsvSource</code>. In Python – <code>subTest</code> or <code>@pytest.mark.parametrize</code> (next lesson).')}`),
      ex: [
        EX({ 'oceny.py': OCENYP.replace('if punkty >= 75:', 'if punkty > 75:'), 'test_oceny.py': PP('from oceny import ocena', 'TestOcena', [['test_progi_ocen', 'przypadki = [(29, 1), (30, 2), (45, 3), (60, 4), (75, 5), (90, 6)]\nfor punkty, oczekiwana in przypadki:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), oczekiwana)']]) }, T('Raport pokazuje dokładnie przypadek punkty=75 – reszta tabeli i tak została sprawdzona.', 'The report shows exactly the case punkty=75 – the rest of the table was checked anyway.'), { green: false, scene: { s: 'bva', lo: 75, hi: 89, pts: [74, 75, 89, 90], lbl: T('piątka: 75–89 pkt', 'grade 5: 75–89 pts') } }),
      ],
      tasks: [
        QZ(1, T('Kiedy warto użyć testu parametryzowanego?', 'When is a parameterised test worth using?'), [T('Gdy wiele przypadków różni się tylko danymi wejściowymi i wynikiem', 'When many cases differ only in input data and the result'), T('Gdy test ma jeden przypadek', 'When a test has one case'), T('Gdy testujemy wyjątki', 'When testing exceptions'), T('Nigdy', 'Never')], T('Jedna metoda + tabela danych zamiast wielu kopii tej samej metody.', 'One method + a data table instead of many copies of the same method.')),
        FILL(1, T('Uzupełnij pętlę z subTest.', 'Complete the loop with subTest.'), { 'oceny.py': OCENYP, 'test_oceny.py': PP('from oceny import ocena', 'TestOcena', [['test_progi', 'for punkty, oczekiwana in [(30, 2), (60, 4), (90, 6)]:\n    with self.___(punkty=punkty):\n        self.assertEqual(ocena(___), oczekiwana)']]) }, ['subTest', 'punkty'], T('<code>with self.subTest(punkty=punkty):</code> i wywołanie <code>ocena(punkty)</code>.', '<code>with self.subTest(punkty=punkty):</code> and the call <code>ocena(punkty)</code>.')),
        WHICH(1, { 'oceny.py': OCENYP, 'test_oceny.py': PP('from oceny import ocena', 'TestOcena', [['test_progi', 'for punkty, oczekiwana in [(30, 2), (59, 4), (60, 4), (100, 5)]:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), oczekiwana)']]) }, ['test_progi (punkty=100), test_progi (punkty=59)', 'test_progi (punkty=59)', 'test_progi (punkty=100)', 'test_progi'], T('59 pkt to trójka (nie czwórka), 100 pkt – szóstka (nie piątka). Raport subTest pokazuje oba przypadki osobno.', '59 points is a 3 (not a 4), 100 points a 6 (not a 5). The subTest report shows both cases separately.')),
        QZ(1, T('Co się stanie w pętli BEZ <code>subTest</code>, gdy drugi z pięciu przypadków nie przejdzie?', 'What happens in a loop WITHOUT <code>subTest</code> when the second of five cases fails?'), [T('Pętla się przerwie – przypadki 3–5 nie zostaną sprawdzone', 'The loop stops – cases 3–5 are not checked'), T('Sprawdzi wszystkie 5', 'It checks all 5'), T('Test będzie zielony', 'The test will be green'), T('Błąd składni', 'A syntax error')], T('Nieudana asercja kończy metodę. subTest „łapie” porażkę i pozwala pętli iść dalej.', 'A failed assertion ends the method. subTest “catches” the failure and lets the loop continue.')),
        BUG(1, { 'oceny.py': OCENYP, 'test_oceny.py': PP('from oceny import ocena', 'TestOcena', [['test_progi', 'przypadki = [(45, 3), (75, 5), (74, 5), (90, 6)]\nfor punkty, oczekiwana in przypadki:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), oczekiwana)']]) }, 'przypadki = [', '        przypadki = [(45, 3), (75, 5), (74, 4), (90, 6)]', T('W tabeli jest błąd: 74 punkty to czwórka (próg piątki to 75).', 'The table has a mistake: 74 points is a 4 (the 5 limit is 75).'), { noerr: true }),
        RES(2, { 'konwert.py': KONWERT, 'test_konwert.py': PP('from konwert import fizzbuzz', 'TestFizzBuzz', [['test_tabela', "for n, ocz in [(3, 'Fizz'), (5, 'Buzz'), (15, 'FizzBuzz'), (7, '7')]:\n    with self.subTest(n=n):\n        self.assertEqual(fizzbuzz(n), ocz)"], ['test_30', "self.assertEqual(fizzbuzz(30), 'Fizz')"]]) }, [[1, 1], [2, 0], [0, 2], [1, 0]], T('30 dzieli się przez 15 → „FizzBuzz”. Tabela w pierwszym teście jest poprawna.', '30 divides by 15 → “FizzBuzz”. The table in the first test is correct.')),
        QZ(2, T('Który parametr subTest da najbardziej czytelny raport?', 'Which subTest parameter gives the most readable report?'), ['self.subTest(punkty=punkty, oczekiwana=oczekiwana)', 'self.subTest()', "self.subTest('x')", 'self.subTest(1)'], T('Nazwane parametry trafiają do raportu: <code>(punkty=75, oczekiwana=5)</code>.', 'Named parameters go into the report: <code>(punkty=75, oczekiwana=5)</code>.')),
        FILL(2, T('Uzupełnij tabelę przypadków dla liczb rzymskich.', 'Complete the case table for Roman numerals.'), { 'konwert.py': KONWERT, 'test_konwert.py': PP('from konwert import na_rzymskie', 'TestRzymskie', [['test_tabela', "for n, ocz in [(4, '___'), (9, 'IX'), (14, '___'), (2026, 'MMXXVI')]:\n    with self.subTest(n=n):\n        self.assertEqual(na_rzymskie(n), ocz)"]]) }, ['IV', 'XIV'], T('4 = IV, 14 = XIV.', '4 = IV, 14 = XIV.')),
        TESTS(2, T('Napisz JEDNĄ metodę testową z subTest, która sprawdzi wszystkie progi funkcji <code>ocena</code> (po obu stronach każdego progu).', 'Write ONE test method with subTest checking every limit of <code>ocena</code> (both sides of each limit).'),
          { 'oceny.py': OCENYP }, 'test_oceny.py', 'import unittest\nfrom oceny import ocena\n',
          PP('from oceny import ocena', 'TestOcena', [['test_progi', 'przypadki = [(0, 1), (29, 1), (30, 2), (44, 2), (45, 3), (59, 3), (60, 4),\n             (74, 4), (75, 5), (89, 5), (90, 6), (100, 6)]\nfor punkty, oczekiwana in przypadki:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), oczekiwana)']], { main: false }),
          [[T('próg 2 przesunięty na 31', 'limit 2 moved to 31'), 'punkty >= 30', 'punkty >= 31'], [T('próg 3 > zamiast >=', 'limit 3 > instead of >='), 'punkty >= 45', 'punkty > 45'], [T('próg 4 na 59', 'limit 4 at 59'), 'punkty >= 60', 'punkty >= 59'], [T('próg 5 > zamiast >=', 'limit 5 > instead of >='), 'punkty >= 75', 'punkty > 75'], [T('próg 6 na 91', 'limit 6 at 91'), 'punkty >= 90', 'punkty >= 91']],
          T('Pary wokół progów: 29/30, 44/45, 59/60, 74/75, 89/90.', 'Pairs around the limits: 29/30, 44/45, 59/60, 74/75, 89/90.'), { need: [['subTest', 'Użyj subTest.', 'Use subTest.']] }),
        TESTS(2, T('Napisz test z subTest dla <code>na_rzymskie</code>: co najmniej 1, 4, 9, 40, 90, 400, 900 i jedna duża liczba.', 'Write a subTest test for <code>na_rzymskie</code>: at least 1, 4, 9, 40, 90, 400, 900 and one big number.'),
          { 'konwert.py': KONWERT }, 'test_konwert.py', 'import unittest\nfrom konwert import na_rzymskie\n',
          PP('from konwert import na_rzymskie', 'TestRzymskie', [['test_tabela', "przypadki = [(1, 'I'), (4, 'IV'), (9, 'IX'), (40, 'XL'), (90, 'XC'), (400, 'CD'), (900, 'CM'), (1994, 'MCMXCIV')]\nfor n, ocz in przypadki:\n    with self.subTest(n=n):\n        self.assertEqual(na_rzymskie(n), ocz)"]], { main: false }),
          [[T('brak IV', 'no IV'), "(4, 'IV'), ", ''], [T('brak IX', 'no IX'), "(9, 'IX'), ", ''], [T('brak XL', 'no XL'), "(40, 'XL'), ", ''], [T('brak CM', 'no CM'), "(900, 'CM'), ", ''], [T('brak CD', 'no CD'), "(400, 'CD'), ", ''], [T('brak XC', 'no XC'), "(90, 'XC'),", '']],
          T('Każda „odejmująca” para (IV, IX, XL, XC, CD, CM) to osobny przypadek.', 'Every “subtractive” pair (IV, IX, XL, XC, CD, CM) is a separate case.'), { need: [['subTest', 'Użyj subTest.', 'Use subTest.']] }),
        QZ(3, T('Tabela ma 12 przypadków w jednej metodzie z subTest. Ile „testów” pokaże podsumowanie unittest (Ran … tests)?', 'A table has 12 cases in one method with subTest. How many “tests” does the unittest summary show (Ran … tests)?'), ['1', '12', '13', '0'], T('Metoda to jeden test; subTesty pojawiają się w raporcie tylko przy niepowodzeniu. (W pytest parametrize każdy przypadek to osobny test.)', 'The method is one test; subtests show in the report only on failure. (In pytest parametrize every case is a separate test.)')),
        RES(3, { 'konwert.py': KONWERT, 'test_konwert.py': PP('from konwert import fizzbuzz', 'TestFizzBuzz', [['test_bez_subtest', "for n, ocz in [(1, '1'), (3, 'Buzz'), (5, 'Buzz'), (6, 'Buzz')]:\n    self.assertEqual(fizzbuzz(n), ocz)"], ['test_z_subtest', "for n, ocz in [(1, '1'), (3, 'Buzz'), (5, 'Buzz'), (6, 'Buzz')]:\n    with self.subTest(n=n):\n        self.assertEqual(fizzbuzz(n), ocz)"]]) }, [[0, 3], [0, 2], [0, 1], [2, 0]], T('Bez subTest – jeden czerwony wpis (pętla stanęła na n=3). Z subTest – dwa osobne czerwone przypadki (n=3 i n=6). Razem 3 wpisy, 0 zielonych.', 'Without subTest – one red entry (the loop stopped at n=3). With subTest – two separate red cases (n=3 and n=6). 3 entries in total, 0 green.')),
        IMPL(3, T('Tabela testów (subTest) opisuje funkcję <code>na_arabskie(rzymska)</code> – odwrotność <code>na_rzymskie</code>. Napisz ją.', 'A subTest table describes <code>na_arabskie(rzymska)</code> – the inverse of <code>na_rzymskie</code>. Write it.'),
          { 'test_rzymskie.py': PP('from rzymskie import na_arabskie', 'TestNaArabskie', [['test_tabela', "for r, n in [('I', 1), ('IV', 4), ('IX', 9), ('XIV', 14), ('XL', 40), ('XC', 90), ('CD', 400), ('CM', 900), ('MCMXCIV', 1994), ('MMXXVI', 2026)]:\n    with self.subTest(r=r):\n        self.assertEqual(na_arabskie(r), n)"]]) }, 'rzymskie.py', 'def na_arabskie(rzymska):\n    pass\n', "def na_arabskie(rzymska):\n    w = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}\n    suma = 0\n    for i, z in enumerate(rzymska):\n        if i + 1 < len(rzymska) and w[z] < w[rzymska[i + 1]]:\n            suma -= w[z]\n        else:\n            suma += w[z]\n    return suma\n",
          T('Gdy znak jest mniejszy od następnego (IV, IX…) – odejmij go, w przeciwnym razie dodaj.', 'When a symbol is smaller than the next one (IV, IX…) – subtract it, otherwise add it.')),
      ],
    },
    {
      id: 'py-parametrize', title: T('@pytest.mark.parametrize', '@pytest.mark.parametrize'),
      theory: T(`<p>W <b>pytest</b> parametryzacja jest wbudowana: dekorator <code>@pytest.mark.parametrize</code> uruchamia tę samą funkcję testową dla każdego zestawu danych – i <b>każdy zestaw to osobny test</b> w raporcie.</p>
${PRE(`import pytest
from oceny import ocena

@pytest.mark.parametrize('punkty, oczekiwana', [
    (29, 1),
    (30, 2),
    (75, 5),
    (90, 6),
])
def test_ocena(punkty, oczekiwana):
    assert ocena(punkty) == oczekiwana`)}
<p>Raport: <code>test_ocena[29-1] PASSED</code>, <code>test_ocena[30-2] PASSED</code>… W nawiasach pytest wstawia parametry (to tzw. <b>id</b>). Własne, czytelne nazwy nadasz przez <code>ids=[…]</code> albo <code>pytest.param(…, id="…")</code>.</p>
${TABLE(['MSTest (C#)', 'JUnit 5 (Java)', 'pytest (Python)'], [
  ['<code>[DataTestMethod]</code>', '<code>@ParameterizedTest</code>', '<code>@pytest.mark.parametrize(…)</code>'],
  ['<code>[DataRow(30, 2)]</code>', '<code>@CsvSource({"30, 2"})</code>', '<code>(30, 2)</code> na liście'],
])}`,
      `<p>In <b>pytest</b> parametrisation is built in: the <code>@pytest.mark.parametrize</code> decorator runs the same test function for each data set – and <b>each set is a separate test</b> in the report.</p>
${PRE(`import pytest
from oceny import ocena

@pytest.mark.parametrize('punkty, oczekiwana', [
    (29, 1),
    (30, 2),
    (75, 5),
    (90, 6),
])
def test_ocena(punkty, oczekiwana):
    assert ocena(punkty) == oczekiwana`)}
<p>The report: <code>test_ocena[29-1] PASSED</code>, <code>test_ocena[30-2] PASSED</code>… In brackets pytest puts the parameters (the <b>id</b>). You give your own readable names with <code>ids=[…]</code> or <code>pytest.param(…, id="…")</code>.</p>
${TABLE(['MSTest (C#)', 'JUnit 5 (Java)', 'pytest (Python)'], [
  ['<code>[DataTestMethod]</code>', '<code>@ParameterizedTest</code>', '<code>@pytest.mark.parametrize(…)</code>'],
  ['<code>[DataRow(30, 2)]</code>', '<code>@CsvSource({"30, 2"})</code>', '<code>(30, 2)</code> in the list'],
])}`),
      ex: [
        EX({ 'oceny.py': OCENYP, 'test_oceny.py': "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.parametrize('punkty, oczekiwana', [\n    (29, 1),\n    (30, 2),\n    (75, 5),\n    (90, 6),\n])\ndef test_ocena(punkty, oczekiwana):\n    assert ocena(punkty) == oczekiwana\n\n\n@pytest.mark.parametrize('punkty', [-1, 101])\ndef test_poza_zakresem(punkty):\n    with pytest.raises(ValueError):\n        ocena(punkty)\n" }, T('Każdy zestaw danych to osobny test w raporcie – razem 6.', 'Each data set is a separate test in the report – 6 in total.'), Object.assign({ scene: { s: 'tests' } }, PYT)),
      ],
      tasks: [
        QZ(1, T('Ile testów uruchomi pytest dla <code>@pytest.mark.parametrize("n", [1, 2, 3, 4])</code> nad jedną funkcją?', 'How many tests does pytest run for <code>@pytest.mark.parametrize("n", [1, 2, 3, 4])</code> above one function?'), ['4', '1', '5', '0'], T('Każda wartość to osobny test.', 'Each value is a separate test.')),
        FILL(1, T('Uzupełnij dekorator.', 'Complete the decorator.'), { 'oceny.py': OCENYP, 'test_oceny.py': "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.___('punkty, oczekiwana', [(30, 2), (90, 6)])\ndef test_ocena(punkty, ___):\n    assert ocena(punkty) == oczekiwana\n" }, ['parametrize', 'oczekiwana'], T('Nazwy parametrów z dekoratora muszą być parametrami funkcji.', 'The parameter names from the decorator must be parameters of the function.'), PYT),
        NUM(1, { 'oceny.py': OCENYP, 'test_oceny.py': "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.parametrize('punkty, oczekiwana', [(0, 1), (45, 3), (100, 6)])\ndef test_ocena(punkty, oczekiwana):\n    assert ocena(punkty) == oczekiwana\n\n\ndef test_zero():\n    assert ocena(0) == 1\n" }, [4, 2, 3, 1], T('3 zestawy parametrów + 1 zwykły test = 4.', '3 parameter sets + 1 plain test = 4.'), PYT),
        QZ(1, T('Jaki jest odpowiednik <code>[DataRow(30, 2)]</code> z MSTest w pytest?', 'What is the pytest equivalent of MSTest’s <code>[DataRow(30, 2)]</code>?'), [T('Krotka (30, 2) na liście w parametrize', 'The tuple (30, 2) in the parametrize list'), T('@pytest.fixture', '@pytest.fixture'), 'pytest.raises(30, 2)', 'assert 30 == 2'], T('Każdy wiersz danych to jedna krotka.', 'Each data row is one tuple.')),
        WHICH(1, { 'oceny.py': OCENYP, 'test_oceny.py': "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.parametrize('punkty, oczekiwana', [(30, 2), (60, 3), (90, 6)])\ndef test_ocena(punkty, oczekiwana):\n    assert ocena(punkty) == oczekiwana\n" }, ['test_ocena[60-3]', 'test_ocena[30-2]', 'test_ocena[90-6]', '—'], T('60 punktów to czwórka – przypadek [60-3] jest czerwony. pytest pokazuje parametry w nazwie testu.', '60 points is a 4 – the case [60-3] is red. pytest shows the parameters in the test name.'), PYT),
        BUG(2, { 'oceny.py': OCENYP, 'test_oceny.py': "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.parametrize('punkty, oczekiwana', [(30, 2), (90, 6)])\ndef test_ocena(punkty):\n    assert ocena(punkty) == oczekiwana\n" }, 'def test_ocena(punkty):', 'def test_ocena(punkty, oczekiwana):', T('Funkcja nie ma parametru <code>oczekiwana</code>, a dekorator go podaje – pytest zgłasza błąd (<code>function uses no argument \'oczekiwana\'</code>).', 'The function has no <code>oczekiwana</code> parameter but the decorator passes it – pytest reports an error.'), Object.assign({ cause: true }, PYT)),
        FILL(2, T('Nadaj przypadkom czytelne nazwy.', 'Give the cases readable names.'), { 'oceny.py': OCENYP, 'test_oceny.py': "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.parametrize('punkty, oczekiwana', [(29, 1), (30, 2)], ___=['tuz_przed_progiem', 'na_progu'])\ndef test_prog_dwojki(punkty, oczekiwana):\n    assert ocena(punkty) == oczekiwana\n" }, ['ids'], T('<code>ids=[…]</code> – raport pokaże <code>test_prog_dwojki[na_progu]</code>.', '<code>ids=[…]</code> – the report shows <code>test_prog_dwojki[na_progu]</code>.'), PYT),
        RES(2, { 'konwert.py': KONWERT, 'test_konwert.py': "import pytest\nfrom konwert import fizzbuzz\n\n\n@pytest.mark.parametrize('n, wynik', [(9, 'Fizz'), (10, 'Buzz'), (45, 'FizzBuzz'), (11, 11)])\ndef test_fizzbuzz(n, wynik):\n    assert fizzbuzz(n) == wynik\n" }, [[3, 1], [4, 0], [2, 2], [1, 3]], T('fizzbuzz(11) zwraca NAPIS „11”, a test oczekuje liczby 11.', 'fizzbuzz(11) returns the STRING “11” but the test expects the number 11.'), PYT),
        QZ(3, T('Różnica w raporcie: subTest (unittest) vs parametrize (pytest)?', 'A report difference: subTest (unittest) vs parametrize (pytest)?'), [T('W pytest każdy przypadek to osobny test (liczony i widoczny zawsze); subTest to jeden test z podprzypadkami', 'In pytest every case is a separate test (counted and always visible); subTest is one test with sub-cases'), T('Nie ma różnicy', 'No difference'), T('subTest pokazuje więcej', 'subTest shows more'), T('parametrize nie pokazuje nazw', 'parametrize shows no names')], T('Dlatego w eksploratorze testów PyCharm/VS przypadki z parametrize są osobnymi zielonymi/czerwonymi wierszami.', 'That is why in the PyCharm/VS test explorer parametrize cases are separate green/red rows.')),
        TESTS(2, T('Napisz test w pytest z <code>@pytest.mark.parametrize</code> dla <code>fizzbuzz</code>: przypadki Fizz, Buzz, FizzBuzz i zwykła liczba.', 'Write a pytest test with <code>@pytest.mark.parametrize</code> for <code>fizzbuzz</code>: Fizz, Buzz, FizzBuzz and a plain number.'),
          { 'konwert.py': KONWERT }, 'test_konwert.py', 'import pytest\nfrom konwert import fizzbuzz\n',
          "import pytest\nfrom konwert import fizzbuzz\n\n\n@pytest.mark.parametrize('n, wynik', [(3, 'Fizz'), (5, 'Buzz'), (15, 'FizzBuzz'), (30, 'FizzBuzz'), (7, '7')])\ndef test_fizzbuzz(n, wynik):\n    assert fizzbuzz(n) == wynik\n",
          [[T('15 zamiast 3·5 sprawdzane po 3', '15 checked after 3'), "    if n % 15 == 0:\n        return 'FizzBuzz'\n    if n % 3 == 0:\n        return 'Fizz'\n", "    if n % 3 == 0:\n        return 'Fizz'\n    if n % 15 == 0:\n        return 'FizzBuzz'\n"], [T('liczba jako int', 'the number as an int'), 'return str(n)', 'return n'], [T('Buzz dla 3', 'Buzz for 3'), "    if n % 3 == 0:\n        return 'Fizz'", "    if n % 3 == 0:\n        return 'Buzz'"], [T('Buzz co 10', 'Buzz every 10'), 'n % 5 == 0', 'n % 10 == 0']],
          T('Krotki (n, wynik): 3 → Fizz, 5 → Buzz, 15 → FizzBuzz, 7 → "7" (napis!).', 'Tuples (n, wynik): 3 → Fizz, 5 → Buzz, 15 → FizzBuzz, 7 → "7" (a string!).'), Object.assign({ min: 4, need: [['parametrize', 'Użyj @pytest.mark.parametrize.', 'Use @pytest.mark.parametrize.']] }, PYT)),
        TESTS(2, T('Napisz parametryzowany test (pytest) progów funkcji <code>ocena</code> oraz osobny parametryzowany test wyjątku dla −1 i 101.', 'Write a parameterised (pytest) test of the <code>ocena</code> limits and a separate parameterised exception test for −1 and 101.'),
          { 'oceny.py': OCENYP }, 'test_oceny.py', 'import pytest\nfrom oceny import ocena\n',
          "import pytest\nfrom oceny import ocena\n\n\n@pytest.mark.parametrize('punkty, oczekiwana', [\n    (0, 1), (29, 1), (30, 2), (44, 2), (45, 3), (59, 3),\n    (60, 4), (74, 4), (75, 5), (89, 5), (90, 6), (100, 6),\n])\ndef test_ocena(punkty, oczekiwana):\n    assert ocena(punkty) == oczekiwana\n\n\n@pytest.mark.parametrize('punkty', [-1, 101])\ndef test_poza_zakresem(punkty):\n    with pytest.raises(ValueError):\n        ocena(punkty)\n",
          [[T('100 poza zakresem', '100 out of range'), 'punkty > 100', 'punkty >= 100'], [T('-1 w zakresie', '-1 in range'), 'punkty < 0', 'punkty < -1'], [T('101 w zakresie', '101 in range'), 'punkty > 100', 'punkty > 101'], [T('próg 5 na 76', 'limit 5 at 76'), 'punkty >= 75', 'punkty >= 76'], [T('próg 2 > zamiast >=', 'limit 2 > instead of >='), 'punkty >= 30', 'punkty > 30']],
          T('Dwie funkcje z parametrize: tabela (punkty, ocena) i lista złych punktów z <code>pytest.raises</code>.', 'Two functions with parametrize: a (points, grade) table and a list of bad points with <code>pytest.raises</code>.'), Object.assign({ need: [['parametrize', 'Użyj @pytest.mark.parametrize.', 'Use @pytest.mark.parametrize.'], ['raises', 'Sprawdź wyjątek pytest.raises.', 'Check the exception with pytest.raises.']] }, PYT)),
        QZ(3, T('Dwa dekoratory parametrize jeden nad drugim: <code>@…parametrize("a", [1, 2])</code> i <code>@…parametrize("b", [10, 20, 30])</code>. Ile testów?', 'Two parametrize decorators stacked: <code>@…parametrize("a", [1, 2])</code> and <code>@…parametrize("b", [10, 20, 30])</code>. How many tests?'), ['6', '5', '2', '3'], T('Iloczyn kartezjański: 2 × 3 = 6 kombinacji.', 'The Cartesian product: 2 × 3 = 6 combinations.')),
        NUM(3, { 'konwert.py': KONWERT, 'test_konwert.py': "import pytest\nfrom konwert import fizzbuzz\n\n\n@pytest.mark.parametrize('n', [3, 6, 9])\n@pytest.mark.parametrize('mnoznik', [1, 10])\ndef test_wielokrotnosci_3_bez_5(n, mnoznik):\n    assert fizzbuzz(n * mnoznik) in ('Fizz', 'FizzBuzz')\n" }, [6, 5, 3, 2], T('3 × 2 = 6 kombinacji.', '3 × 2 = 6 combinations.'), PYT),
        IMPL(3, T('Testy (pytest parametrize) opisują funkcję <code>stopien_trudnosci(punkty_zadania)</code>: 1–3 → „łatwe”, 4–7 → „średnie”, 8–10 → „trudne”; inne → ValueError. Napisz ją.', 'pytest parametrize tests describe <code>stopien_trudnosci(punkty_zadania)</code>: 1–3 → “łatwe”, 4–7 → “średnie”, 8–10 → “trudne”; others → ValueError. Write it.'),
          { 'test_trudnosc.py': "import pytest\nfrom trudnosc import stopien_trudnosci\n\n\n@pytest.mark.parametrize('p, s', [(1, 'łatwe'), (3, 'łatwe'), (4, 'średnie'), (7, 'średnie'), (8, 'trudne'), (10, 'trudne')])\ndef test_stopien(p, s):\n    assert stopien_trudnosci(p) == s\n\n\n@pytest.mark.parametrize('p', [0, 11, -5])\ndef test_poza_zakresem(p):\n    with pytest.raises(ValueError):\n        stopien_trudnosci(p)\n" }, 'trudnosc.py', 'def stopien_trudnosci(punkty_zadania):\n    pass\n', "def stopien_trudnosci(punkty_zadania):\n    if punkty_zadania < 1 or punkty_zadania > 10:\n        raise ValueError('poza zakresem 1-10')\n    if punkty_zadania <= 3:\n        return 'łatwe'\n    if punkty_zadania <= 7:\n        return 'średnie'\n    return 'trudne'\n",
          T('Najpierw zakres 1–10 (ValueError), potem progi 3 i 7.', 'First the range 1–10 (ValueError), then the limits 3 and 7.'), PYT),
      ],
    },
    {
      id: 'py-tabela', title: T('Projekt tabeli przypadków', 'Designing a case table'),
      theory: T(`<p>Parametryzacja to tylko narzędzie – najważniejsze jest, <b>co</b> trafi do tabeli. Dobra tabela łączy techniki z poprzednich działów:</p>
<ol><li><b>Klasy równoważności</b> – po jednym przedstawicielu z każdej (typowe przypadki).</li>
<li><b>Wartości brzegowe</b> – po obu stronach każdej granicy.</li>
<li><b>Przypadki szczególne</b> – 0, pusty napis/lista, wartości maksymalne.</li>
<li><b>Dane niepoprawne</b> – osobna tabela dla wyjątków.</li></ol>
${PRE(`#  wejście   oczekiwane     dlaczego
PRZYPADKI = [
    (0,        1),            # dolny kraniec zakresu
    (29,       1),            # tuż pod progiem 2
    (30,       2),            # próg 2
    (50,       3),            # typowa wartość klasy 3
    (100,      6),            # górny kraniec zakresu
]
BLEDNE = [-1, 101]            # tuż poza zakresem → ValueError`)}
<p>Tabelę danych można trzymać jako stałą modułu testów – wtedy łatwo dopisać nowy przypadek po zgłoszeniu błędu (tzw. <b>test regresyjny</b>: najpierw dopisz przypadek, który wywołuje błąd, potem popraw kod).</p>
${TIP('Unikaj tabel, w których oczekiwany wynik jest liczony tą samą formułą co w kodzie (np. <code>(x, x * 0.9)</code> przy rabacie 10%). Taki test powtórzy błąd zamiast go wykryć – wpisuj wyniki „z ręki”.')}`,
      `<p>Parametrisation is only a tool – what matters is <b>what</b> goes into the table. A good table combines the techniques from earlier chapters:</p>
<ol><li><b>Equivalence classes</b> – one representative of each (typical cases).</li>
<li><b>Boundary values</b> – on both sides of every limit.</li>
<li><b>Special cases</b> – 0, an empty string/list, maximum values.</li>
<li><b>Invalid data</b> – a separate table for exceptions.</li></ol>
${PRE(`#  input     expected       why
PRZYPADKI = [
    (0,        1),            # lower end of the range
    (29,       1),            # just below limit 2
    (30,       2),            # limit 2
    (50,       3),            # a typical value of class 3
    (100,      6),            # upper end of the range
]
BLEDNE = [-1, 101]            # just outside the range → ValueError`)}
<p>A data table can be a constant of the test module – then it is easy to add a new case after a bug report (a <b>regression test</b>: first add the case that triggers the bug, then fix the code).</p>
${TIP('Avoid tables where the expected result is computed with the same formula as in the code (e.g. <code>(x, x * 0.9)</code> for a 10% discount). Such a test repeats the bug instead of catching it – write the results “by hand”.')}`),
      ex: [
        EX({ 'oceny.py': OCENYP, 'test_oceny.py': "import unittest\nfrom oceny import ocena\n\nPRZYPADKI = [\n    (0, 1),      # dolny kraniec\n    (29, 1),     # tuż pod progiem 2\n    (30, 2),     # próg 2\n    (50, 3),     # typowa trójka\n    (100, 6),    # górny kraniec\n]\nBLEDNE = [-1, 101]\n\n\nclass TestOcena(unittest.TestCase):\n    def test_tabela(self):\n        for punkty, oczekiwana in PRZYPADKI:\n            with self.subTest(punkty=punkty):\n                self.assertEqual(ocena(punkty), oczekiwana)\n\n    def test_bledne(self):\n        for punkty in BLEDNE:\n            with self.subTest(punkty=punkty):\n                with self.assertRaises(ValueError):\n                    ocena(punkty)\n\n\nif __name__ == '__main__':\n    unittest.main()\n" }, T('Tabela danych jako stała modułu + osobna tabela błędnych danych.', 'A data table as a module constant + a separate table of invalid data.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co powinno trafić do tabeli przypadków funkcji z progami?', 'What should go into a case table of a function with limits?'), [T('Typowe wartości, wartości po obu stronach progów i przypadki szczególne', 'Typical values, values on both sides of the limits and special cases'), T('Tylko wartości typowe', 'Only typical values'), T('Jak najwięcej losowych liczb', 'As many random numbers as possible'), T('Tylko wartości błędne', 'Only invalid values')], T('Tabela to połączenie klas równoważności, wartości brzegowych i przypadków szczególnych.', 'A table combines equivalence classes, boundary values and special cases.')),
        QZ(1, T('Co to jest test regresyjny?', 'What is a regression test?'), [T('Test dopisany po wykryciu błędu, żeby ten błąd już nie wrócił', 'A test added after a bug was found so the bug never comes back'), T('Test, który zawsze jest czerwony', 'A test that is always red'), T('Test wydajności', 'A performance test'), T('Test usuwający stare testy', 'A test that deletes old tests')], T('Najpierw dopisujesz przypadek odtwarzający błąd (czerwony), potem poprawiasz kod (zielony).', 'First you add a case reproducing the bug (red), then fix the code (green).')),
        FILL(1, T('Uzupełnij tabelę: wartości tuż poza zakresem 0–100.', 'Complete the table: values just outside the range 0–100.'), { 'oceny.py': OCENYP, 'test_oceny.py': "import unittest\nfrom oceny import ocena\n\nBLEDNE = [___, ___]\n\n\nclass TestOcena(unittest.TestCase):\n    def test_bledne(self):\n        for p in BLEDNE:\n            with self.subTest(p=p):\n                with self.assertRaises(ValueError):\n                    ocena(p)\n" }, ['-1', '101'], T('Tuż poza [0, 100]: −1 i 101.', 'Just outside [0, 100]: −1 and 101.')),
        RES(1, { 'oceny.py': OCENYP, 'test_oceny.py': "import unittest\nfrom oceny import ocena\n\nPRZYPADKI = [(0, 1), (30, 2), (100, 6)]\nBLEDNE = [-1, 100]\n\n\nclass TestOcena(unittest.TestCase):\n    def test_tabela(self):\n        for p, o in PRZYPADKI:\n            with self.subTest(p=p):\n                self.assertEqual(ocena(p), o)\n\n    def test_bledne(self):\n        for p in BLEDNE:\n            with self.subTest(p=p):\n                with self.assertRaises(ValueError):\n                    ocena(p)\n" }, [[1, 1], [2, 0], [0, 2], [1, 0]], T('100 jest w zakresie – nie rzuca ValueError, więc test_bledne ma czerwony przypadek (p=100).', '100 is in range – no ValueError, so test_bledne has a red case (p=100).')),
        BUG(1, { 'oceny.py': OCENYP, 'test_oceny.py': "import unittest\nfrom oceny import ocena\n\nPRZYPADKI = [\n    (29, 1),\n    (30, 2),\n    (59, 4),\n    (60, 4),\n]\n\n\nclass TestOcena(unittest.TestCase):\n    def test_tabela(self):\n        for p, o in PRZYPADKI:\n            with self.subTest(p=p):\n                self.assertEqual(ocena(p), o)\n" }, '(59, 4)', '    (59, 3),', T('59 punktów to jeszcze trójka – próg czwórki to 60.', '59 points is still a 3 – the 4 limit is 60.'), { noerr: true }),
        QZ(2, T('Tabela rabatu 10%: <code>[(x, x * 0.9) for x in [100, 200, 300]]</code>. Co jest z nią nie tak?', 'A 10% discount table: <code>[(x, x * 0.9) for x in [100, 200, 300]]</code>. What is wrong with it?'), [T('Oczekiwane wyniki liczone tą samą formułą co w kodzie – błąd we wzorze nie zostanie wykryty', 'The expected results use the same formula as the code – a formula bug will not be caught'), T('Za mało przypadków', 'Too few cases'), T('Nic', 'Nothing'), T('Złe liczby', 'Wrong numbers')], T('Wpisuj oczekiwane wyniki ręcznie: (100, 90.0), (200, 180.0)… i dodaj progi (99.99!).', 'Write the expected results by hand: (100, 90.0), (200, 180.0)… and add the limits (99.99!).')),
        WHICH(2, { 'rabat.py': 'def cena_po_rabacie(cena):\n    if cena >= 100:\n        return round(cena * 0.8, 2)\n    return cena\n', 'test_rabat.py': "import unittest\nfrom rabat import cena_po_rabacie\n\n\nclass TestRabat(unittest.TestCase):\n    def test_formula(self):\n        for cena in [100, 200, 300]:\n            with self.subTest(cena=cena):\n                self.assertEqual(cena_po_rabacie(cena), round(cena * 0.8, 2))\n\n    def test_reczne_wyniki(self):\n        for cena, ocz in [(100, 90.0), (200, 180.0)]:\n            with self.subTest(cena=cena):\n                self.assertEqual(cena_po_rabacie(cena), ocz)\n" }, ['test_reczne_wyniki (cena=100), test_reczne_wyniki (cena=200)', 'test_formula (cena=100)', '—', 'test_formula (cena=100), test_reczne_wyniki (cena=100)'], T('Kod liczy 20% rabatu zamiast 10%. Test z tą samą (błędną) formułą jest zielony – tylko ręcznie wpisane wyniki wykrywają błąd.', 'The code gives 20% off instead of 10%. The test with the same (wrong) formula is green – only hand-written results catch the bug.')),
        FILL(2, T('Uzupełnij tabelę testu regresyjnego: zgłoszono, że 75 pkt daje czwórkę (powinna być piątka).', 'Complete the regression test table: a report says 75 points gives a 4 (it should be a 5).'), { 'oceny.py': OCENYP, 'test_oceny.py': "import unittest\nfrom oceny import ocena\n\nPRZYPADKI = [(60, 4), (74, 4), (___, ___), (90, 6)]\n\n\nclass TestOcena(unittest.TestCase):\n    def test_tabela(self):\n        for p, o in PRZYPADKI:\n            with self.subTest(p=p):\n                self.assertEqual(ocena(p), o)\n" }, ['75', '5'], T('Przypadek z zgłoszenia: (75, 5).', 'The case from the report: (75, 5).')),
        TESTS(2, T('Zaprojektuj tabelę przypadków (subTest) dla funkcji <code>taryfa(km)</code> taksówki: do 5 km – 15 zł, 5–20 km – 3 zł/km, powyżej 20 km – 2.5 zł/km. Wpisz wyniki ręcznie i uwzględnij progi.', 'Design a case table (subTest) for a taxi <code>taryfa(km)</code>: up to 5 km – 15 zł, 5–20 km – 3 zł/km, above 20 km – 2.5 zł/km. Write the results by hand and include the limits.'),
          { 'taxi.py': 'def taryfa(km):\n    if km <= 5:\n        return 15\n    if km <= 20:\n        return km * 3\n    return km * 2.5\n' }, 'test_taxi.py', 'import unittest\nfrom taxi import taryfa\n',
          PP('from taxi import taryfa', 'TestTaryfa', [['test_tabela', 'for km, cena in [(1, 15), (5, 15), (6, 18), (20, 60), (21, 52.5)]:\n    with self.subTest(km=km):\n        self.assertEqual(taryfa(km), cena)']], { main: false }),
          [[T('próg 5 przesunięty na 6', 'limit 5 moved to 6'), 'if km <= 5:', 'if km <= 6:'], [T('próg 20 wyłączony', 'limit 20 excluded'), 'if km <= 20:', 'if km < 20:'], [T('stawka 2 zł zamiast 2.5', '2 zł instead of 2.5'), 'km * 2.5', 'km * 2'], [T('opłata minimalna 10', 'minimum fee 10'), 'return 15', 'return 10'], [T('stawka 3.5', 'rate 3.5'), 'km * 3\n', 'km * 3.5\n']],
          T('Przypadki: 1, 5, 6, 20, 21 km.', 'Cases: 1, 5, 6, 20, 21 km.'), { need: [['subTest', 'Użyj subTest.', 'Use subTest.']] }),
        QZ(2, T('Tabela ma 40 wierszy, ale wszystkie to wartości 10–20 z jednej klasy. Jak ją ocenić?', 'A table has 40 rows, but all are values 10–20 from one class. How do you rate it?'), [T('Słabo – liczy się różnorodność przypadków, nie ich liczba', 'Poorly – variety of cases matters, not their number'), T('Bardzo dobrze – dużo przypadków', 'Very well – many cases'), T('Dobrze', 'Well'), T('Nie da się ocenić', 'Cannot be rated')], T('40 przypadków z jednej klasy równoważności wnosi tyle co jeden.', '40 cases from one equivalence class add as much as one.')),
        QZ(3, T('Funkcja ma 3 parametry, każdy z 4 klasami. Testowanie wszystkich kombinacji to 64 przypadki. Co zrobić?', 'A function has 3 parameters, each with 4 classes. All combinations are 64 cases. What do you do?'), [T('Dobrać mniejszy zestaw, w którym każda klasa każdego parametru wystąpi (i ważne pary)', 'Pick a smaller set where every class of every parameter appears (and important pairs)'), T('Zawsze testować wszystkie 64', 'Always test all 64'), T('Testować jedną kombinację', 'Test one combination'), T('Zrezygnować z testów', 'Give up testing')], T('To idea testowania parami (pairwise). Stack parametrize daje iloczyn – używaj go z umiarem.', 'That is the idea of pairwise testing. Stacked parametrize gives a product – use it wisely.')),
        TESTS(3, T('Funkcja <code>przelicz_temperature(t, z, na)</code> zamienia °C/°F/K. Zaprojektuj parametryzowaną tabelę (pytest) obejmującą każdą parę jednostek oraz punkty szczególne (0 °C, 100 °C, −40).', '<code>przelicz_temperature(t, z, na)</code> converts °C/°F/K. Design a parameterised table (pytest) covering every pair of units and special points (0 °C, 100 °C, −40).'),
          { 'temperatura.py': c`def przelicz_temperature(t, z, na):
    if z == na:
        return t
    if z == 'F':
        t = (t - 32) * 5 / 9
    elif z == 'K':
        t = t - 273.15
    if na == 'F':
        return t * 9 / 5 + 32
    if na == 'K':
        return t + 273.15
    return t
` }, 'test_temperatura.py', 'import pytest\nfrom temperatura import przelicz_temperature\n',
          "import pytest\nfrom temperatura import przelicz_temperature\n\n\n@pytest.mark.parametrize('t, z, na, wynik', [\n    (0, 'C', 'F', 32),\n    (100, 'C', 'F', 212),\n    (-40, 'C', 'F', -40),\n    (32, 'F', 'C', 0),\n    (0, 'C', 'K', 273.15),\n    (273.15, 'K', 'C', 0),\n    (212, 'F', 'K', 373.15),\n    (373.15, 'K', 'F', 212),\n    (25, 'C', 'C', 25),\n])\ndef test_przeliczenia(t, z, na, wynik):\n    assert przelicz_temperature(t, z, na) == pytest.approx(wynik)\n",
          [[T('K bez 0.15', 'K without 0.15'), 't + 273.15', 't + 273'], [T('zła formuła F→C', 'wrong F→C formula'), '(t - 32) * 5 / 9', '(t - 32) * 9 / 5'], [T('C→F bez +32', 'C→F without +32'), 'return t * 9 / 5 + 32', 'return t * 9 / 5'], [T('K→C dodaje', 'K→C adds'), 't = t - 273.15', 't = t + 273.15'], [T('ta sama jednostka zwraca 0', 'the same unit returns 0'), '    if z == na:\n        return t', '    if z == na:\n        return 0']],
          T('Każdy kierunek (C↔F, C↔K, F↔K) + przypadek „ta sama jednostka”; porównuj <code>pytest.approx</code>.', 'Every direction (C↔F, C↔K, F↔K) + the “same unit” case; compare with <code>pytest.approx</code>.'), Object.assign({ min: 6, need: [['parametrize', 'Użyj @pytest.mark.parametrize.', 'Use @pytest.mark.parametrize.']] }, PYT)),
        IMPL(3, T('Tabela (subTest) opisuje funkcję <code>czy_trojkat(a, b, c)</code> – czy z odcinków da się zbudować trójkąt (nierówność trójkąta, boki dodatnie). Napisz ją.', 'A subTest table describes <code>czy_trojkat(a, b, c)</code> – can the segments form a triangle (the triangle inequality, positive sides). Write it.'),
          { 'test_trojkat.py': PP('from trojkat import czy_trojkat', 'TestTrojkat', [['test_tabela', 'PRZYPADKI = [\n    ((3, 4, 5), True),\n    ((1, 1, 1), True),\n    ((1, 2, 3), False),   # zdegenerowany\n    ((1, 2, 4), False),\n    ((5, 1, 1), False),   # najdłuższy bok pierwszy\n    ((0, 4, 5), False),\n    ((-3, 4, 5), False),\n]\nfor boki, ocz in PRZYPADKI:\n    with self.subTest(boki=boki):\n        self.assertEqual(czy_trojkat(*boki), ocz)']]) }, 'trojkat.py', 'def czy_trojkat(a, b, c):\n    return a + b > c\n', 'def czy_trojkat(a, b, c):\n    if a <= 0 or b <= 0 or c <= 0:\n        return False\n    return a + b > c and a + c > b and b + c > a\n',
          T('Boki dodatnie i każda suma dwóch boków większa od trzeciego.', 'Positive sides and every sum of two sides greater than the third.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('parametryzowane', 0, [
  TESTS(1, T('Napisz jedną metodę z <code>subTest</code> dla <code>fizzbuzz</code>: 3 → „Fizz”, 5 → „Buzz”, 15 → „FizzBuzz”.', 'Write one method with <code>subTest</code> for <code>fizzbuzz</code>: 3 → “Fizz”, 5 → “Buzz”, 15 → “FizzBuzz”.'), { 'konwert.py': KONWERT }, 'test_konwert.py', PP('from konwert import fizzbuzz', 'TestFizzBuzz', [['test_tabela', 'pass']], { main: false }),
    PP('from konwert import fizzbuzz', 'TestFizzBuzz', [['test_tabela', "for n, ocz in [(3, 'Fizz'), (5, 'Buzz'), (15, 'FizzBuzz')]:\n    with self.subTest(n=n):\n        self.assertEqual(fizzbuzz(n), ocz)"]], { main: false }),
    [[T('literówka w „Fizz”', 'a typo in “Fizz”'), "return 'Fizz'\n", "return 'Fiz'\n"], [T('Buzz co 10', 'Buzz every 10'), 'n % 5 == 0', 'n % 10 == 0']],
    T('Lista par <code>(n, oczekiwane)</code>, pętla i <code>with self.subTest(n=n):</code>.', 'A list of <code>(n, expected)</code> pairs, a loop and <code>with self.subTest(n=n):</code>.'), { need: [['subTest', 'Użyj self.subTest.', 'Use self.subTest.']] }),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>konwert.py</code> funkcję <code>czy_do_zapisania(n)</code> – czy liczbę da się zapisać cyframi rzymskimi (1–3999).', 'The tests are ready. Add <code>czy_do_zapisania(n)</code> to <code>konwert.py</code> – whether the number can be written in Roman numerals (1–3999).'), { 'test_konwert.py': PP('from konwert import czy_do_zapisania', 'TestZakres', [['test_granice', 'for n, ocz in [(-5, False), (0, False), (1, True), (3999, True), (4000, False)]:\n    with self.subTest(n=n):\n        self.assertEqual(czy_do_zapisania(n), ocz)']]) }, 'konwert.py', PYADD(KONWERT, '# TODO: def czy_do_zapisania(n):'), PYADD(KONWERT, 'def czy_do_zapisania(n):\n    return 1 <= n <= 3999'), T('Porównanie łańcuchowe: <code>1 &lt;= n &lt;= 3999</code>.', 'A chained comparison: <code>1 &lt;= n &lt;= 3999</code>.')),
]);
MORE('parametryzowane', 1, [
  TESTS(1, T('Napisz test pytest z <code>@pytest.mark.parametrize</code> dla <code>na_rzymskie</code>: 1 → „I”, 5 → „V”, 10 → „X”.', 'Write a pytest test with <code>@pytest.mark.parametrize</code> for <code>na_rzymskie</code>: 1 → “I”, 5 → “V”, 10 → “X”.'), { 'konwert.py': KONWERT }, 'test_konwert.py', 'import pytest\nfrom konwert import na_rzymskie\n',
    "import pytest\nfrom konwert import na_rzymskie\n\n\n@pytest.mark.parametrize('n, zapis', [(1, 'I'), (5, 'V'), (10, 'X')])\ndef test_na_rzymskie(n, zapis):\n    assert na_rzymskie(n) == zapis\n",
    [[T('zły symbol dla 5', 'a wrong symbol for 5'), "(5, 'V')", "(5, 'W')"], [T('zły symbol dla 10', 'a wrong symbol for 10'), "(10, 'X')", "(10, 'Z')"]],
    T('<code>@pytest.mark.parametrize(\'n, zapis\', [(1, \'I\'), …])</code> nad funkcją z parametrami <code>n, zapis</code>.', '<code>@pytest.mark.parametrize(\'n, zapis\', [(1, \'I\'), …])</code> above a function with parameters <code>n, zapis</code>.'), Object.assign({ need: [['parametrize', 'Użyj @pytest.mark.parametrize.', 'Use @pytest.mark.parametrize.']] }, PYT)),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>konwert.py</code> funkcję <code>z_rzymskich(zapis)</code> – zamiana zapisu rzymskiego na liczbę.', 'The tests are ready. Add <code>z_rzymskich(zapis)</code> to <code>konwert.py</code> – converting a Roman numeral to a number.'), { 'test_konwert.py': PP('from konwert import z_rzymskich, na_rzymskie', 'TestZRzymskich', [['test_tabela', "for zapis, n in [('I', 1), ('IV', 4), ('IX', 9), ('XIV', 14), ('XL', 40), ('MCMXCIV', 1994), ('MMXXVI', 2026)]:\n    with self.subTest(zapis=zapis):\n        self.assertEqual(z_rzymskich(zapis), n)"], ['test_w_obie_strony', 'for n in range(1, 200):\n    with self.subTest(n=n):\n        self.assertEqual(z_rzymskich(na_rzymskie(n)), n)']]) }, 'konwert.py', PYADD(KONWERT, '# TODO: def z_rzymskich(zapis):'), PYADD(KONWERT, "def z_rzymskich(zapis):\n    cyfry = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}\n    wynik = 0\n    for i, z in enumerate(zapis):\n        w = cyfry[z]\n        if i + 1 < len(zapis) and cyfry[zapis[i + 1]] > w:\n            wynik -= w\n        else:\n            wynik += w\n    return wynik"), T('Słownik wartości cyfr; cyfrę mniejszą od następnej odejmij (IV = −1 + 5), pozostałe dodaj.', 'A dictionary of digit values; subtract a digit smaller than the next one (IV = −1 + 5), add the others.')),
]);
MORE('parametryzowane', 2, [
  TESTS(2, T('Zaprojektuj tabelę (subTest) krańców zakresu funkcji <code>ocena</code>: 0 → 1, 100 → 6, a −1 i 101 rzucają <code>ValueError</code>.', 'Design a table (subTest) of the range ends of <code>ocena</code>: 0 → 1, 100 → 6, and −1 and 101 raise <code>ValueError</code>.'), { 'oceny.py': OCENYP }, 'test_oceny.py', 'import unittest\nfrom oceny import ocena\n',
    PP('from oceny import ocena', 'TestKrance', [['test_w_zakresie', 'for punkty, ocz in [(0, 1), (100, 6)]:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena(punkty), ocz)'], ['test_poza_zakresem', 'for punkty in [-1, 101]:\n    with self.subTest(punkty=punkty):\n        with self.assertRaises(ValueError):\n            ocena(punkty)']], { main: false }),
    [[T('-1 w zakresie', '-1 in range'), 'punkty < 0', 'punkty < -1'], [T('100 poza zakresem', '100 out of range'), 'punkty > 100', 'punkty >= 100']],
    T('Dwie tabele: wartości poprawne z wynikiem i niepoprawne z <code>assertRaises</code> wewnątrz <code>subTest</code>.', 'Two tables: valid values with the result and invalid ones with <code>assertRaises</code> inside <code>subTest</code>.'), { min: 2, need: [['subTest', 'Użyj self.subTest.', 'Use self.subTest.']] }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>oceny.py</code> funkcję <code>ocena_z_plusem(punkty)</code> – ocena jako napis, z „+”, gdy do następnego progu (30, 45, 60, 75, 90) brakuje najwyżej 2 punktów; szóstka bez plusa.', 'The tests are ready. Add <code>ocena_z_plusem(punkty)</code> to <code>oceny.py</code> – the grade as a string, with “+” when at most 2 points are missing to the next threshold (30, 45, 60, 75, 90); a 6 has no plus.'), { 'test_oceny.py': PP('from oceny import ocena_z_plusem', 'TestPlus', [['test_tabela', "przypadki = [(0, '1'), (27, '1'), (28, '1+'), (29, '1+'), (30, '2'), (73, '4+'), (74, '4+'),\n             (75, '5'), (88, '5+'), (90, '6'), (100, '6')]\nfor punkty, ocz in przypadki:\n    with self.subTest(punkty=punkty):\n        self.assertEqual(ocena_z_plusem(punkty), ocz)"], ['test_zly_zakres', 'with self.assertRaises(ValueError):\n    ocena_z_plusem(101)']]) }, 'oceny.py', PYADD(OCENYP, '# TODO: def ocena_z_plusem(punkty):'), PYADD(OCENYP, "def ocena_z_plusem(punkty):\n    o = ocena(punkty)\n    progi = [30, 45, 60, 75, 90]\n    if o < 6 and progi[o - 1] - punkty <= 2:\n        return f'{o}+'\n    return str(o)"), T('Najpierw <code>ocena(punkty)</code> (sprawdzi zakres); próg kolejnej oceny to <code>progi[o - 1]</code>.', 'First <code>ocena(punkty)</code> (it checks the range); the next grade threshold is <code>progi[o - 1]</code>.')),
]);
