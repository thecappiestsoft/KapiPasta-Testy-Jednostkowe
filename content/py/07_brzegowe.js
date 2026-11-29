// Dział 7: Analiza wartości brzegowych (Boundary Value Analysis)
const OCENA = c`def czy_poprawna_ocena(ocena):
    return 1 <= ocena <= 6
`;
const WIEK = c`def kategoria(wiek):
    if wiek < 0:
        raise ValueError('wiek nie może być ujemny')
    if wiek <= 12:
        return 'dziecko'
    if wiek <= 17:
        return 'nastolatek'
    if wiek <= 64:
        return 'dorosły'
    return 'senior'
`;
const RABAT = c`def do_zaplaty(kwota):
    if kwota >= 100:
        return round(kwota * 0.9, 2)
    return kwota
`;
const PUNKTY = c`def ocena_z_punktow(pkt):
    if pkt < 0 or pkt > 100:
        return None
    if pkt >= 90:
        return 6
    if pkt >= 75:
        return 5
    if pkt >= 60:
        return 4
    if pkt >= 45:
        return 3
    if pkt >= 30:
        return 2
    return 1
`;
const BT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'brzegowe',
  icon: { strazak: '🌡️', fotograf: '📏', nauczyciel: '📏' },
  name: { neutral: T('Wartości brzegowe', 'Boundary values'), strazak: T('Progi alarmowe', 'Alarm thresholds'), fotograf: T('Krawędzie kadru', 'The edges of the frame'), nauczyciel: T('Progi ocen', 'Grade thresholds') },
  topic: T('klasy równoważności, wartości na krańcach przedziałów i tuż poza nimi, progi kwotowe (99.99 / 100.00 / 100.01)', 'equivalence classes, values at the ends of ranges and just outside them, amount thresholds (99.99 / 100.00 / 100.01)'),
  outcomes: T('Projektuje przypadki testowe metodą analizy wartości brzegowych: krańce przedziałów i wartości tuż poza nimi.', 'Designs test cases with boundary value analysis: the ends of ranges and the values just outside them.'),
  lessons: [
    {
      id: 'py-bva', title: T('Klasy równoważności i wartości brzegowe', 'Equivalence classes and boundary values'),
      theory: T(`<p>Nie da się przetestować wszystkich liczb. Dzielimy więc dane na <b>klasy równoważności</b> – grupy, dla których program zachowuje się tak samo – i z każdej bierzemy przedstawiciela. Błędy najczęściej siedzą jednak <b>na granicach</b> klas (pomyłka <code>&lt;</code> / <code>&lt;=</code>, „o jeden”). Dlatego testujemy <b>wartości brzegowe</b>: krańce przedziału i liczby <b>tuż poza</b> nim.</p>
${TABLE(['wymaganie', 'klasy', 'wartości brzegowe do testów'], [
  ['ocena szkolna 1–6', 'za mała · poprawna · za duża', '<code>0, 1, 6, 7</code>'],
  ['wiek 0–130', 'ujemny · poprawny · za duży', '<code>-1, 0, 130, 131</code>'],
  ['rabat od 100 zł', 'bez rabatu · z rabatem', '<code>99.99, 100.00, 100.01</code>'],
])}
${PRE(OCENA)}
${PRE(BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_0_za_mala', 'self.assertFalse(czy_poprawna_ocena(0))'], ['test_1_dolna_granica', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_6_gorna_granica', 'self.assertTrue(czy_poprawna_ocena(6))'], ['test_7_za_duza', 'self.assertFalse(czy_poprawna_ocena(7))']], { main: false }))}
${EXAM('w poleceniach pojawia się wprost: „przetestuj wartości brzegowe”. Dla przedziału [a, b] wypisz <code>a−1, a, b, b+1</code> (dla kwot – o jeden grosz). Czasem dodaje się też wartość ze środka.')}`,
      `<p>You cannot test every number. So we split the data into <b>equivalence classes</b> – groups for which the program behaves the same – and take a representative of each. But bugs most often sit <b>on the borders</b> of classes (mixing up <code>&lt;</code> / <code>&lt;=</code>, “off by one”). That is why we test <b>boundary values</b>: the ends of a range and the numbers <b>just outside</b> it.</p>
${TABLE(['requirement', 'classes', 'boundary values to test'], [
  ['school grade 1–6', 'too small · valid · too big', '<code>0, 1, 6, 7</code>'],
  ['age 0–130', 'negative · valid · too big', '<code>-1, 0, 130, 131</code>'],
  ['discount from 100 zł', 'no discount · discount', '<code>99.99, 100.00, 100.01</code>'],
])}
${PRE(OCENA)}
${PRE(BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_0_za_mala', 'self.assertFalse(czy_poprawna_ocena(0))'], ['test_1_dolna_granica', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_6_gorna_granica', 'self.assertTrue(czy_poprawna_ocena(6))'], ['test_7_za_duza', 'self.assertFalse(czy_poprawna_ocena(7))']], { main: false }))}
${EXAM('tasks say it directly: “test the boundary values”. For a range [a, b] list <code>a−1, a, b, b+1</code> (for amounts – one grosz). Sometimes a value from the middle is added too.')}`),
      ex: [
        EX({ 'oceny.py': OCENA, 'test_oceny.py': BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_0_za_mala', 'self.assertFalse(czy_poprawna_ocena(0))'], ['test_1_dolna_granica', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_6_gorna_granica', 'self.assertTrue(czy_poprawna_ocena(6))'], ['test_7_za_duza', 'self.assertFalse(czy_poprawna_ocena(7))']]) }, T('Cztery punkty: tuż przed, na granicach i tuż za przedziałem 1–6.', 'Four points: just before, on the limits and just after the range 1–6.'), { scene: { s: 'bva', lo: 1, hi: 6, pts: [0, 1, 6, 7], lbl: T('ocena 1–6', 'grade 1–6') } }),
      ],
      tasks: [
        QZ(1, T('Funkcja przyjmuje oceny 1–6. Które wartości to klasyczne wartości brzegowe do testów?', 'A function accepts grades 1–6. Which values are the classic boundary values to test?'), ['0, 1, 6, 7', '1, 2, 3, 4, 5, 6', '1, 6', '-100, 100'], T('Krańce przedziału (1, 6) i tuż poza nim (0, 7).', 'The ends of the range (1, 6) and just outside it (0, 7).')),
        QZ(1, T('Gdzie najczęściej ukrywają się błędy w warunkach typu <code>if x &gt;= 18</code>?', 'Where do bugs most often hide in conditions like <code>if x &gt;= 18</code>?'), [T('Na granicy – dla 17 i 18', 'On the limit – at 17 and 18'), T('Dla bardzo dużych liczb', 'For very big numbers'), T('Dla liczb ujemnych', 'For negative numbers'), T('Dla 0', 'At 0')], T('Pomyłka <code>&gt;</code> zamiast <code>&gt;=</code> ujawnia się tylko na samej granicy.', 'Mixing up <code>&gt;</code> and <code>&gt;=</code> shows only at the limit itself.')),
        FILL(1, T('Uzupełnij wartości brzegowe dla przedziału ocen 1–6.', 'Complete the boundary values for the grade range 1–6.'), { 'oceny.py': OCENA, 'test_oceny.py': BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_tuz_ponizej', 'self.assertFalse(czy_poprawna_ocena(___))'], ['test_tuz_powyzej', 'self.assertFalse(czy_poprawna_ocena(___))']]) }, ['0', '7'], T('Tuż poniżej 1 to 0, tuż powyżej 6 to 7.', 'Just below 1 is 0, just above 6 is 7.')),
        RES(1, { 'oceny.py': OCENA, 'test_oceny.py': BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_1', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_6', 'self.assertFalse(czy_poprawna_ocena(6))'], ['test_7', 'self.assertFalse(czy_poprawna_ocena(7))'], ['test_0', 'self.assertFalse(czy_poprawna_ocena(0))']]) }, [[3, 1], [4, 0], [2, 2], [1, 3]], T('6 jest poprawną oceną – test oczekujący False jest czerwony.', '6 is a valid grade – the test expecting False is red.')),
        QZ(1, T('Wiek może wynosić 0–130. Która czwórka wartości jest poprawnym zestawem brzegowym?', 'Age can be 0–130. Which four values are a correct boundary set?'), ['-1, 0, 130, 131', '0, 1, 129, 130', '-1, 1, 129, 131', '0, 65, 130, 200'], T('Krańce 0 i 130 oraz tuż poza: −1 i 131.', 'The ends 0 and 130 and just outside: −1 and 131.')),
        WHICH(2, { 'oceny.py': OCENA.replace('1 <= ocena <= 6', '1 < ocena <= 6'), 'test_oceny.py': BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_srodek_3', 'self.assertTrue(czy_poprawna_ocena(3))'], ['test_dolna_1', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_gorna_6', 'self.assertTrue(czy_poprawna_ocena(6))'], ['test_za_duza_7', 'self.assertFalse(czy_poprawna_ocena(7))']]) }, ['test_dolna_1', 'test_srodek_3', 'test_gorna_6', '—'], T('Błąd „1 &lt; ocena” wykrywa wyłącznie test na dolnej granicy. Wartość ze środka (3) nic nie widzi.', 'The “1 &lt; ocena” bug is caught only by the lower-limit test. The middle value (3) sees nothing.')),
        QZ(2, T('Programista napisał <code>1 &lt;= ocena &lt; 6</code>. Który zestaw testów <b>nie</b> wykryje błędu?', 'A programmer wrote <code>1 &lt;= ocena &lt; 6</code>. Which test set will <b>not</b> catch the bug?'), ['0, 1, 3, 7', '1, 6', '5, 6, 7', '6'], T('Bez wartości 6 błąd górnej granicy przejdzie niezauważony.', 'Without the value 6 the upper-limit bug goes unnoticed.')),
        BUG(2, { 'oceny.py': OCENA, 'test_oceny.py': BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_0_za_mala', 'self.assertFalse(czy_poprawna_ocena(0))'], ['test_1_dolna', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_6_gorna', 'self.assertTrue(czy_poprawna_ocena(6))'], ['test_7_za_duza', 'self.assertTrue(czy_poprawna_ocena(7))']]) }, 'czy_poprawna_ocena(7)', '        self.assertFalse(czy_poprawna_ocena(7))', T('7 jest poza przedziałem 1–6 – test musi użyć <code>assertFalse</code>.', '7 is outside the range 1–6 – the test must use <code>assertFalse</code>.'), { noerr: true }),
        TESTS(2, T('Napisz 4 testy wartości brzegowych dla <code>czy_poprawna_ocena</code>.', 'Write 4 boundary value tests for <code>czy_poprawna_ocena</code>.'),
          { 'oceny.py': OCENA }, 'test_oceny.py', 'import unittest\nfrom oceny import czy_poprawna_ocena\n',
          BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_0_za_mala', 'self.assertFalse(czy_poprawna_ocena(0))'], ['test_1_dolna_granica', 'self.assertTrue(czy_poprawna_ocena(1))'], ['test_6_gorna_granica', 'self.assertTrue(czy_poprawna_ocena(6))'], ['test_7_za_duza', 'self.assertFalse(czy_poprawna_ocena(7))']], { main: false }),
          [[T('dolna granica wyłączona', 'lower limit excluded'), '1 <= ocena', '1 < ocena'], [T('górna granica wyłączona', 'upper limit excluded'), 'ocena <= 6', 'ocena < 6'], [T('dolna granica 0', 'lower limit 0'), '1 <= ocena', '0 <= ocena'], [T('górna granica 7', 'upper limit 7'), 'ocena <= 6', 'ocena <= 7']],
          T('0 (False), 1 (True), 6 (True), 7 (False).', '0 (False), 1 (True), 6 (True), 7 (False).'), { min: 4 }),
        QZ(2, T('Specyfikacja: „temperatura alarmowa: <b>powyżej</b> 60 °C”. Jakie wartości brzegowe testujesz (liczby całkowite)?', 'Spec: “alarm temperature: <b>above</b> 60 °C”. Which boundary values do you test (integers)?'), ['60 (brak alarmu) i 61 (alarm)', '59 i 60 (alarm)', '0 i 100', '60 i 70'], T('„Powyżej 60” znaczy &gt; 60: 60 – jeszcze nie, 61 – już tak.', '“Above 60” means &gt; 60: 60 – not yet, 61 – yes.')),
        QZ(3, T('Dlaczego przy wartościach brzegowych testujemy też wartości <b>tuż poza</b> przedziałem, a nie tylko krańce?', 'Why do we also test values <b>just outside</b> the range, not only the ends?'), [T('Bo błąd może poszerzać przedział (np. <= 7 zamiast <= 6) – krańce tego nie wykażą', 'Because a bug can widen the range (e.g. <= 7 instead of <= 6) – the ends will not show it'), T('Bo tak jest szybciej', 'Because it is faster'), T('Bo krańców nie da się przetestować', 'Because the ends cannot be tested'), T('Nie trzeba ich testować', 'They need not be tested')], T('Krańce łapią zawężenie przedziału, wartości tuż poza – jego poszerzenie.', 'The ends catch a narrowed range, the values just outside – a widened one.')),
        RES(3, { 'temp.py': 'def alarm(t):\n    return t >= 60\n', 'test_temp.py': BT('from temp import alarm', 'TestAlarm', [['test_59_bez_alarmu', 'self.assertFalse(alarm(59))'], ['test_60_bez_alarmu', 'self.assertFalse(alarm(60))'], ['test_61_alarm', 'self.assertTrue(alarm(61))']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Specyfikacja mówi „powyżej 60”, a kod ma <code>&gt;= 60</code> – test dla 60 to wykrył.', 'The spec says “above 60” but the code has <code>&gt;= 60</code> – the test for 60 caught it.')),
        TESTS(3, T('Funkcja <code>czy_poprawny_wiek(w)</code> akceptuje wiek 0–130. Napisz komplet testów brzegowych.', '<code>czy_poprawny_wiek(w)</code> accepts ages 0–130. Write a full set of boundary tests.'),
          { 'wiek.py': 'def czy_poprawny_wiek(w):\n    return 0 <= w <= 130\n' }, 'test_wiek.py', 'import unittest\nfrom wiek import czy_poprawny_wiek\n',
          BT('from wiek import czy_poprawny_wiek', 'TestWiek', [['test_minus_1', 'self.assertFalse(czy_poprawny_wiek(-1))'], ['test_0', 'self.assertTrue(czy_poprawny_wiek(0))'], ['test_130', 'self.assertTrue(czy_poprawny_wiek(130))'], ['test_131', 'self.assertFalse(czy_poprawny_wiek(131))']], { main: false }),
          [[T('0 wykluczone', '0 excluded'), '0 <= w', '0 < w'], [T('130 wykluczone', '130 excluded'), 'w <= 130', 'w < 130'], [T('akceptuje -1', 'accepts -1'), '0 <= w', '-1 <= w'], [T('akceptuje 131', 'accepts 131'), 'w <= 130', 'w <= 131']],
          T('−1, 0, 130, 131.', '−1, 0, 130, 131.'), { min: 4 }),
        IMPL(3, T('Testy brzegowe opisują funkcję <code>czy_dzien_miesiaca(d)</code> (1–31). Napisz ją.', 'Boundary tests describe <code>czy_dzien_miesiaca(d)</code> (1–31). Write it.'),
          { 'test_dzien.py': BT('from dzien import czy_dzien_miesiaca', 'TestDzien', [['test_0', 'self.assertFalse(czy_dzien_miesiaca(0))'], ['test_1', 'self.assertTrue(czy_dzien_miesiaca(1))'], ['test_31', 'self.assertTrue(czy_dzien_miesiaca(31))'], ['test_32', 'self.assertFalse(czy_dzien_miesiaca(32))']]) }, 'dzien.py', 'def czy_dzien_miesiaca(d):\n    return 0 < d < 31\n', 'def czy_dzien_miesiaca(d):\n    return 1 <= d <= 31\n',
          T('Oba krańce włącznie: <code>1 &lt;= d &lt;= 31</code>.', 'Both ends inclusive: <code>1 &lt;= d &lt;= 31</code>.')),
      ],
    },
    {
      id: 'py-przedzialy', title: T('Wiele przedziałów: kategorie i progi ocen', 'Many ranges: categories and grade thresholds'),
      theory: T(`<p>Gdy funkcja dzieli dane na <b>kilka</b> przedziałów (np. kategorie wiekowe, oceny z punktów), każda granica między przedziałami to para wartości do przetestowania – <b>ostatnia</b> wartość jednej klasy i <b>pierwsza</b> następnej.</p>
${PRE(WIEK)}
${TABLE(['granica', 'testuj'], [
  ['dziecko | nastolatek', '<code>12</code> → dziecko, <code>13</code> → nastolatek'],
  ['nastolatek | dorosły', '<code>17</code> → nastolatek, <code>18</code> → dorosły'],
  ['dorosły | senior', '<code>64</code> → dorosły, <code>65</code> → senior'],
  ['poprawny | błąd', '<code>0</code> → dziecko, <code>-1</code> → <code>ValueError</code>'],
])}
<p>Przy wielu przypadkach dobrze sprawdza się pętla po tabeli danych z <code>subTest</code> – każda para (wejście, oczekiwane) to osobny przypadek w raporcie.</p>
${PRE(`def test_granice(self):
    przypadki = [(12, 'dziecko'), (13, 'nastolatek'), (17, 'nastolatek'),
                 (18, 'dorosły'), (64, 'dorosły'), (65, 'senior')]
    for wiek, oczekiwana in przypadki:
        with self.subTest(wiek=wiek):
            self.assertEqual(kategoria(wiek), oczekiwana)`)}`,
      `<p>When a function splits data into <b>several</b> ranges (e.g. age categories, grades from points), every border between ranges is a pair of values to test – the <b>last</b> value of one class and the <b>first</b> of the next.</p>
${PRE(WIEK)}
${TABLE(['border', 'test'], [
  ['child | teenager', '<code>12</code> → dziecko, <code>13</code> → nastolatek'],
  ['teenager | adult', '<code>17</code> → nastolatek, <code>18</code> → dorosły'],
  ['adult | senior', '<code>64</code> → dorosły, <code>65</code> → senior'],
  ['valid | error', '<code>0</code> → dziecko, <code>-1</code> → <code>ValueError</code>'],
])}
<p>With many cases a loop over a data table with <code>subTest</code> works well – each (input, expected) pair is a separate case in the report.</p>
${PRE(`def test_granice(self):
    przypadki = [(12, 'dziecko'), (13, 'nastolatek'), (17, 'nastolatek'),
                 (18, 'dorosły'), (64, 'dorosły'), (65, 'senior')]
    for wiek, oczekiwana in przypadki:
        with self.subTest(wiek=wiek):
            self.assertEqual(kategoria(wiek), oczekiwana)`)}`),
      ex: [
        EX({ 'wiek.py': WIEK.replace('if wiek <= 17:', 'if wiek < 17:'), 'test_wiek.py': BT('from wiek import kategoria', 'TestKategoria', [['test_granice', "przypadki = [(12, 'dziecko'), (13, 'nastolatek'), (17, 'nastolatek'),\n             (18, 'dorosły'), (64, 'dorosły'), (65, 'senior')]\nfor wiek, oczekiwana in przypadki:\n    with self.subTest(wiek=wiek):\n        self.assertEqual(kategoria(wiek), oczekiwana)"]]) }, T('Błąd „&lt; 17” wychodzi tylko dla 17 – raport subTest pokazuje dokładnie ten przypadek.', 'The “&lt; 17” bug shows only for 17 – the subTest report shows exactly that case.'), { green: false, scene: { s: 'bva', lo: 13, hi: 17, pts: [12, 13, 17, 18], lbl: T('nastolatek 13–17', 'teenager 13–17') } }),
      ],
      tasks: [
        QZ(1, T('Kategoria „nastolatek” to 13–17 lat. Które dwie wartości sprawdzają granicę nastolatek | dorosły?', 'The “teenager” category is 13–17. Which two values check the teenager | adult border?'), ['17 i 18', '13 i 17', '18 i 64', '16 i 17'], T('Ostatnia wartość jednej klasy (17) i pierwsza następnej (18).', 'The last value of one class (17) and the first of the next (18).')),
        FILL(1, T('Uzupełnij oczekiwane kategorie na granicy dorosły | senior.', 'Complete the expected categories on the adult | senior border.'), { 'wiek.py': WIEK, 'test_wiek.py': BT('from wiek import kategoria', 'TestKategoria', [['test_64', "self.assertEqual(kategoria(64), '___')"], ['test_65', "self.assertEqual(kategoria(65), '___')"]]) }, [['dorosły'], ['senior']], T('64 to jeszcze dorosły, 65 – już senior.', '64 is still an adult, 65 already a senior.')),
        RES(1, { 'wiek.py': WIEK, 'test_wiek.py': BT('from wiek import kategoria', 'TestKategoria', [['test_0', "self.assertEqual(kategoria(0), 'dziecko')"], ['test_12', "self.assertEqual(kategoria(12), 'nastolatek')"], ['test_18', "self.assertEqual(kategoria(18), 'dorosły')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('12 lat to jeszcze dziecko (<code>wiek &lt;= 12</code>).', '12 is still a child (<code>wiek &lt;= 12</code>).')),
        QZ(1, T('Ile granic między klasami ma funkcja <code>kategoria</code> (licząc granicę z błędem dla ujemnych)?', 'How many borders between classes does <code>kategoria</code> have (counting the border with the error for negatives)?'), ['4', '3', '2', '5'], T('błąd|dziecko, dziecko|nastolatek, nastolatek|dorosły, dorosły|senior.', 'error|child, child|teenager, teenager|adult, adult|senior.')),
        FILL(1, T('Uzupełnij parę wartości dla granicy dziecko | nastolatek.', 'Complete the pair of values for the child | teenager border.'), { 'wiek.py': WIEK, 'test_wiek.py': BT('from wiek import kategoria', 'TestKategoria', [['test_ostatnie_dziecko', "self.assertEqual(kategoria(___), 'dziecko')"], ['test_pierwszy_nastolatek', "self.assertEqual(kategoria(___), 'nastolatek')"]]) }, ['12', '13'], T('12 – ostatni wiek dziecka, 13 – pierwszy nastolatka.', '12 – the last child age, 13 – the first teenager age.')),
        WHICH(2, { 'punkty.py': PUNKTY.replace('if pkt >= 75:', 'if pkt > 75:'), 'test_punkty.py': BT('from punkty import ocena_z_punktow', 'TestOcena', [['test_74', 'self.assertEqual(ocena_z_punktow(74), 4)'], ['test_75', 'self.assertEqual(ocena_z_punktow(75), 5)'], ['test_80', 'self.assertEqual(ocena_z_punktow(80), 5)'], ['test_90', 'self.assertEqual(ocena_z_punktow(90), 6)']]) }, ['test_75', 'test_74', 'test_80', '—'], T('„&gt; 75” sprawia, że 75 punktów daje czwórkę – wykrywa to tylko test 75.', '“&gt; 75” makes 75 points give a 4 – only the test for 75 catches it.')),
        QZ(2, T('Progi ocen: 30/45/60/75/90 punktów, zakres 0–100. Ile minimalnie wartości obejmuje pełna analiza brzegowa (pary przy każdej granicy + krańce zakresu i tuż poza nim)?', 'Grade limits: 30/45/60/75/90 points, range 0–100. How many values does a full boundary analysis need at minimum (pairs at each limit + range ends and just outside)?'), ['14', '6', '10', '100'], T('5 progów × 2 = 10, plus 0, 100 i tuż poza: −1, 101 → 14.', '5 limits × 2 = 10, plus 0, 100 and just outside: −1, 101 → 14.')),
        BUG(2, { 'wiek.py': WIEK, 'test_wiek.py': BT('from wiek import kategoria', 'TestKategoria', [['test_granice', "przypadki = [(12, 'dziecko'), (13, 'nastolatek'), (18, 'nastolatek'), (65, 'senior')]\nfor wiek, oczekiwana in przypadki:\n    with self.subTest(wiek=wiek):\n        self.assertEqual(kategoria(wiek), oczekiwana)"]]) }, "(18, 'nastolatek')", "        przypadki = [(12, 'dziecko'), (13, 'nastolatek'), (18, 'dorosły'), (65, 'senior')]", T('18 lat to już dorosły. W tabeli przypadków jest zła wartość oczekiwana.', '18 is already an adult. The case table has a wrong expected value.'), { noerr: true }),
        TESTS(2, T('Napisz testy brzegowe funkcji <code>kategoria</code> – wszystkie granice między kategoriami.', 'Write boundary tests of <code>kategoria</code> – every border between categories.'),
          { 'wiek.py': WIEK }, 'test_wiek.py', 'import unittest\nfrom wiek import kategoria\n',
          BT('from wiek import kategoria', 'TestKategoria', [['test_granice', "przypadki = [(0, 'dziecko'), (12, 'dziecko'), (13, 'nastolatek'), (17, 'nastolatek'),\n             (18, 'dorosły'), (64, 'dorosły'), (65, 'senior')]\nfor wiek, oczekiwana in przypadki:\n    with self.subTest(wiek=wiek):\n        self.assertEqual(kategoria(wiek), oczekiwana)"]], { main: false }),
          [[T('dziecko do 11', 'child up to 11'), 'if wiek <= 12:', 'if wiek < 12:'], [T('dziecko do 13', 'child up to 13'), 'if wiek <= 12:', 'if wiek <= 13:'], [T('nastolatek do 16', 'teenager up to 16'), 'if wiek <= 17:', 'if wiek < 17:'], [T('nastolatek do 18', 'teenager up to 18'), 'if wiek <= 17:', 'if wiek <= 18:'], [T('senior od 64', 'senior from 64'), 'if wiek <= 64:', 'if wiek < 64:'], [T('senior od 66', 'senior from 66'), 'if wiek <= 64:', 'if wiek <= 65:']],
          T('Pary: 12/13, 17/18, 64/65 (najlepiej w pętli z subTest).', 'Pairs: 12/13, 17/18, 64/65 (best in a loop with subTest).')),
        TESTS(2, T('Napisz testy brzegowe funkcji <code>ocena_z_punktow</code> dla progów piątki i szóstki (75 i 90) oraz zakresu 0–100 (poza zakresem → <code>None</code>).', 'Write boundary tests of <code>ocena_z_punktow</code> for the 5 and 6 limits (75 and 90) and the range 0–100 (outside → <code>None</code>).'),
          { 'punkty.py': PUNKTY }, 'test_punkty.py', 'import unittest\nfrom punkty import ocena_z_punktow\n',
          BT('from punkty import ocena_z_punktow', 'TestOcena', [['test_74_to_4', 'self.assertEqual(ocena_z_punktow(74), 4)'], ['test_75_to_5', 'self.assertEqual(ocena_z_punktow(75), 5)'], ['test_89_to_5', 'self.assertEqual(ocena_z_punktow(89), 5)'], ['test_90_to_6', 'self.assertEqual(ocena_z_punktow(90), 6)'], ['test_100_to_6', 'self.assertEqual(ocena_z_punktow(100), 6)'], ['test_101_poza', 'self.assertIsNone(ocena_z_punktow(101))'], ['test_0_to_1', 'self.assertEqual(ocena_z_punktow(0), 1)'], ['test_minus_1_poza', 'self.assertIsNone(ocena_z_punktow(-1))']], { main: false }),
          [[T('próg piątki > 75', '5 limit > 75'), 'if pkt >= 75:', 'if pkt > 75:'], [T('próg szóstki 91', '6 limit 91'), 'if pkt >= 90:', 'if pkt >= 91:'], [T('górny zakres 101', 'upper range 101'), 'pkt > 100', 'pkt > 101'], [T('górny zakres 99', 'upper range 99'), 'pkt > 100', 'pkt > 99'], [T('dolny zakres 1', 'lower range 1'), 'pkt < 0', 'pkt < 1'], [T('dolny zakres -1', 'lower range -1'), 'pkt < 0', 'pkt < -1']],
          T('74/75, 89/90, 100/101 i 0/−1.', '74/75, 89/90, 100/101 and 0/−1.'), { min: 6 }),
        QZ(3, T('Funkcja przyjmuje wiek jako <code>float</code> (np. 12.5). Jaka jest „wartość tuż powyżej” 12?', 'The function takes age as a <code>float</code> (e.g. 12.5). What is the value “just above” 12?'), [T('Zależy od wymaganej dokładności – trzeba ją ustalić (np. 12.01 albo 12.5)', 'It depends on the required precision – it must be agreed (e.g. 12.01 or 12.5)'), '13', '12', T('Nie istnieje', 'It does not exist')], T('Dla liczb całkowitych „tuż obok” to ±1. Dla ułamków – ± najmniejszy sensowny krok (np. grosz przy kwotach).', 'For integers “just next to” is ±1. For fractions – ± the smallest meaningful step (e.g. one grosz for amounts).')),
        RES(3, { 'wiek.py': WIEK, 'test_wiek.py': BT('from wiek import kategoria', 'TestKategoria', [['test_12_i_pol', "self.assertEqual(kategoria(12.5), 'nastolatek')"], ['test_17_i_pol', "self.assertEqual(kategoria(17.5), 'dorosły')"], ['test_64_9', "self.assertEqual(kategoria(64.9), 'dorosły')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Dla ułamków warunki <code>&lt;= 12</code>, <code>&lt;= 17</code>, <code>&lt;= 64</code> wyznaczają granice: 12.5 → nastolatek, 17.5 → dorosły, a 64.9 &gt; 64 → senior. Ostatni test jest czerwony.', 'For fractions the conditions <code>&lt;= 12</code>, <code>&lt;= 17</code>, <code>&lt;= 64</code> set the limits: 12.5 → teenager, 17.5 → adult, and 64.9 &gt; 64 → senior. The last test is red.')),
        IMPL(3, T('Testy opisują funkcję <code>taryfa(kg)</code> dla paczek: do 1 kg – „S”, do 5 kg – „M”, do 20 kg – „L”, powyżej – „XL”, a dla wagi ≤ 0 – <code>None</code>. Napisz ją.', 'The tests describe <code>taryfa(kg)</code> for parcels: up to 1 kg – “S”, up to 5 – “M”, up to 20 – “L”, above – “XL”, and <code>None</code> for weight ≤ 0. Write it.'),
          { 'test_paczka.py': BT('from paczka import taryfa', 'TestTaryfa', [['test_granice', "for kg, t in [(0.01, 'S'), (1, 'S'), (1.01, 'M'), (5, 'M'), (5.01, 'L'), (20, 'L'), (20.01, 'XL')]:\n    with self.subTest(kg=kg):\n        self.assertEqual(taryfa(kg), t)"], ['test_zero_i_ujemna', 'self.assertIsNone(taryfa(0))\nself.assertIsNone(taryfa(-2))']]) }, 'paczka.py', 'def taryfa(kg):\n    pass\n', "def taryfa(kg):\n    if kg <= 0:\n        return None\n    if kg <= 1:\n        return 'S'\n    if kg <= 5:\n        return 'M'\n    if kg <= 20:\n        return 'L'\n    return 'XL'\n",
          T('Kolejne <code>if kg &lt;= …</code> od najmniejszego progu; na początku obsłuż <code>kg &lt;= 0</code>.', 'Successive <code>if kg &lt;= …</code> from the smallest limit; handle <code>kg &lt;= 0</code> first.')),
      ],
    },
    {
      id: 'py-kwoty', title: T('Progi kwotowe: 99.99, 100.00, 100.01', 'Amount thresholds: 99.99, 100.00, 100.01'),
      theory: T(`<p>Sklep daje <b>10% rabatu od 100 zł</b>. Najmniejszy krok kwoty to <b>1 grosz</b>, więc wartości brzegowe to <code>99.99</code> (bez rabatu), <code>100.00</code> (z rabatem – „od” znaczy „włącznie”) i <code>100.01</code>.</p>
${PRE(RABAT)}
${PRE(BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99_bez_rabatu', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100_z_rabatem', 'self.assertEqual(do_zaplaty(100.00), 90.0)'], ['test_100_01_z_rabatem', 'self.assertEqual(do_zaplaty(100.01), 90.01)']], { main: false }))}
<p>Uwaga na słowa w wymaganiach:</p>
${TABLE(['wymaganie', 'warunek', 'granica należy do…'], [
  ['„od 100 zł”, „co najmniej 100 zł”', '<code>kwota &gt;= 100</code>', 'rabatu'],
  ['„powyżej 100 zł”', '<code>kwota &gt; 100</code>', 'braku rabatu'],
  ['„do 100 zł” (np. darmowa dostawa)', '<code>kwota &lt;= 100</code>', 'tej klasy'],
])}
${TIP('Wynik w złotówkach zaokrąglamy do groszy (<code>round(…, 2)</code>) – wtedy test może użyć <code>assertEqual</code>. Bez zaokrąglenia porównuj <code>assertAlmostEqual(…, places=2)</code>.')}`,
      `<p>A shop gives a <b>10% discount from 100 zł</b>. The smallest amount step is <b>1 grosz</b>, so the boundary values are <code>99.99</code> (no discount), <code>100.00</code> (discount – “from” means “inclusive”) and <code>100.01</code>.</p>
${PRE(RABAT)}
${PRE(BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99_bez_rabatu', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100_z_rabatem', 'self.assertEqual(do_zaplaty(100.00), 90.0)'], ['test_100_01_z_rabatem', 'self.assertEqual(do_zaplaty(100.01), 90.01)']], { main: false }))}
<p>Watch the words in the requirements:</p>
${TABLE(['requirement', 'condition', 'the limit belongs to…'], [
  ['“from 100 zł”, “at least 100 zł”', '<code>kwota &gt;= 100</code>', 'the discount'],
  ['“above 100 zł”', '<code>kwota &gt; 100</code>', 'no discount'],
  ['“up to 100 zł” (e.g. free delivery)', '<code>kwota &lt;= 100</code>', 'this class'],
])}
${TIP('Round money results to grosze (<code>round(…, 2)</code>) – then the test can use <code>assertEqual</code>. Without rounding compare with <code>assertAlmostEqual(…, places=2)</code>.')}`),
      ex: [
        EX({ 'sklep.py': RABAT, 'test_sklep.py': BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99_bez_rabatu', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100_z_rabatem', 'self.assertEqual(do_zaplaty(100.00), 90.0)'], ['test_100_01_z_rabatem', 'self.assertEqual(do_zaplaty(100.01), 90.01)']]) }, T('Trzy kwoty co grosz wokół progu 100 zł.', 'Three amounts one grosz apart around the 100 zł threshold.'), { scene: { s: 'bva', lo: 100, hi: 100.03, pts: [99.99, 100, 100.01], pad: 0.02, lbl: T('rabat od 100.00 zł', 'discount from 100.00 zł') } }),
      ],
      tasks: [
        QZ(1, T('Rabat „od 100 zł”. Która kwota to ostatnia BEZ rabatu (ceny w groszach)?', 'Discount “from 100 zł”. Which amount is the last one WITHOUT the discount (prices in grosze)?'), ['99.99', '99.00', '100.00', '100.01'], T('Krok to 1 grosz – tuż przed 100.00 jest 99.99.', 'The step is 1 grosz – just before 100.00 is 99.99.')),
        QZ(1, T('Wymaganie: rabat „powyżej 100 zł”. Czy 100.00 zł dostaje rabat?', 'Requirement: discount “above 100 zł”. Does 100.00 zł get the discount?'), [T('Nie – „powyżej” to > 100', 'No – “above” is > 100'), T('Tak – „powyżej” to >= 100', 'Yes – “above” is >= 100'), T('Zależy od dnia tygodnia', 'Depends on the day'), T('Tylko przy płatności kartą', 'Only when paying by card')], T('„Powyżej” nie obejmuje samej granicy.', '“Above” does not include the limit itself.')),
        FILL(1, T('Uzupełnij kwoty brzegowe wokół progu 100 zł.', 'Complete the boundary amounts around 100 zł.'), { 'sklep.py': RABAT, 'test_sklep.py': BT('from sklep import do_zaplaty', 'TestRabat', [['test_tuz_przed_progiem', 'self.assertEqual(do_zaplaty(___), 99.99)'], ['test_tuz_po_progu', 'self.assertEqual(do_zaplaty(___), 90.01)']]) }, ['99.99', '100.01'], T('99.99 – bez rabatu; 100.01 · 0.9 = 90.009 ≈ 90.01.', '99.99 – no discount; 100.01 · 0.9 = 90.009 ≈ 90.01.')),
        RES(1, { 'sklep.py': RABAT, 'test_sklep.py': BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100', 'self.assertEqual(do_zaplaty(100), 100)'], ['test_200', 'self.assertEqual(do_zaplaty(200), 180)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Od 100 zł jest rabat: do_zaplaty(100) to 90.0, nie 100.', 'From 100 zł there is a discount: do_zaplaty(100) is 90.0, not 100.')),
        FILL(1, T('Uzupełnij warunek rabatu „od 100 zł”.', 'Complete the discount condition “from 100 zł”.'), { 'sklep.py': RABAT.replace('if kwota >= 100:', 'if kwota ___ 100:'), 'test_sklep.py': BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100', 'self.assertEqual(do_zaplaty(100), 90.0)']]) }, ['>='], T('„Od” = włącznie: <code>&gt;=</code>.', '“From” = inclusive: <code>&gt;=</code>.')),
        WHICH(2, { 'sklep.py': RABAT.replace('if kwota >= 100:', 'if kwota > 100:'), 'test_sklep.py': BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100', 'self.assertEqual(do_zaplaty(100.00), 90.0)'], ['test_100_01', 'self.assertEqual(do_zaplaty(100.01), 90.01)'], ['test_150', 'self.assertEqual(do_zaplaty(150), 135.0)']]) }, ['test_100', 'test_100_01', 'test_99_99', '—'], T('Błąd „&gt;” zamiast „&gt;=” widać tylko dla dokładnie 100.00.', 'The “&gt;” instead of “&gt;=” bug shows only for exactly 100.00.')),
        QZ(2, T('Który zestaw testów rabatu „od 100 zł” jest najlepszy?', 'Which test set for a “from 100 zł” discount is best?'), ['99.99, 100.00, 100.01', '50, 150', '100, 200, 300', '0, 1000'], T('Trzy kwoty wokół progu co 1 grosz – wykryją i „&gt;”, i przesunięty próg.', 'Three amounts around the limit 1 grosz apart – they catch both “&gt;” and a shifted limit.')),
        BUG(2, { 'sklep.py': RABAT, 'test_sklep.py': BT('from sklep import do_zaplaty', 'TestRabat', [['test_100_01', 'self.assertEqual(do_zaplaty(100.01), 90.009)']]) }, '90.009', '        self.assertEqual(do_zaplaty(100.01), 90.01)', T('Funkcja zaokrągla do groszy: 90.009 → 90.01. Oczekiwana wartość w teście nie jest kwotą w groszach.', 'The function rounds to grosze: 90.009 → 90.01. The expected value in the test is not an amount in grosze.'), { noerr: true }),
        TESTS(2, T('Napisz testy brzegowe rabatu: 99.99, 100.00 i 100.01 zł.', 'Write boundary tests of the discount: 99.99, 100.00 and 100.01 zł.'),
          { 'sklep.py': RABAT }, 'test_sklep.py', 'import unittest\nfrom sklep import do_zaplaty\n',
          BT('from sklep import do_zaplaty', 'TestRabat', [['test_99_99_bez_rabatu', 'self.assertEqual(do_zaplaty(99.99), 99.99)'], ['test_100_z_rabatem', 'self.assertEqual(do_zaplaty(100.00), 90.0)'], ['test_100_01_z_rabatem', 'self.assertEqual(do_zaplaty(100.01), 90.01)']], { main: false }),
          [[T('próg > zamiast >=', '> instead of >='), 'kwota >= 100', 'kwota > 100'], [T('próg 99.99', 'limit 99.99'), 'kwota >= 100', 'kwota >= 99.99'], [T('rabat 1% zamiast 10%', '1% instead of 10%'), 'kwota * 0.9', 'kwota * 0.99'], [T('próg 100.01', 'limit 100.01'), 'kwota >= 100', 'kwota >= 100.01']],
          T('99.99 → 99.99; 100.00 → 90.0; 100.01 → 90.01.', '99.99 → 99.99; 100.00 → 90.0; 100.01 → 90.01.'), { min: 3 }),
        TESTS(2, T('Dostawa jest darmowa „do 50 zł”? Nie – <b>od 200 zł</b>; poniżej kosztuje 15 zł. Napisz testy brzegowe funkcji <code>koszt_dostawy(kwota)</code>.', 'Delivery is free <b>from 200 zł</b>; below it costs 15 zł. Write boundary tests of <code>koszt_dostawy(kwota)</code>.'),
          { 'dostawa.py': 'def koszt_dostawy(kwota):\n    if kwota >= 200:\n        return 0\n    return 15\n' }, 'test_dostawa.py', 'import unittest\nfrom dostawa import koszt_dostawy\n',
          BT('from dostawa import koszt_dostawy', 'TestDostawa', [['test_199_99_platna', 'self.assertEqual(koszt_dostawy(199.99), 15)'], ['test_200_darmowa', 'self.assertEqual(koszt_dostawy(200), 0)'], ['test_200_01_darmowa', 'self.assertEqual(koszt_dostawy(200.01), 0)']], { main: false }),
          [[T('próg > zamiast >=', '> instead of >='), 'kwota >= 200', 'kwota > 200'], [T('próg 199', 'limit 199'), 'kwota >= 200', 'kwota >= 199'], [T('próg 201', 'limit 201'), 'kwota >= 200', 'kwota >= 201']],
          T('199.99, 200.00 i 200.01.', '199.99, 200.00 and 200.01.'), { min: 3 }),
        QZ(3, T('Dlaczego dla kwot pieniężnych w prawdziwych systemach często używa się typu <code>Decimal</code> zamiast <code>float</code>?', 'Why do real money systems often use <code>Decimal</code> instead of <code>float</code>?'), [T('Bo float nie przechowuje dokładnie wartości typu 0.1 – a Decimal tak', 'Because float cannot store values like 0.1 exactly – Decimal can'), T('Bo Decimal jest szybszy', 'Because Decimal is faster'), T('Bo float nie ma ułamków', 'Because float has no fractions'), T('Bo testy nie działają z float', 'Because tests do not work with floats')], T('Przy progach co do grosza błędy zaokrągleń float mogą przesunąć granicę. <code>Decimal("99.99")</code> jest dokładny.', 'With limits to the grosz, float rounding errors can shift the limit. <code>Decimal("99.99")</code> is exact.')),
        WHICH(3, { 'sklep.py': 'def czy_rabat(kwota):\n    return kwota * 100 >= 10000\n', 'test_sklep.py': BT('from sklep import czy_rabat', 'TestRabat', [['test_99_99', 'self.assertFalse(czy_rabat(99.99))'], ['test_100', 'self.assertTrue(czy_rabat(100.00))'], ['test_suma_koszyka', 'self.assertTrue(czy_rabat(33.33 + 33.33 + 33.34))']]) }, ['—', 'test_suma_koszyka', 'test_99_99', 'test_100'], T('Tu akurat 33.33 + 33.33 + 33.34 daje dokładnie 100.0 – wszystkie zielone. Ale np. 0.1 + 0.2 · … potrafi dać 99.99999999. Przy kwotach liczonych z wielu pozycji warto testować takie sumy!', 'Here 33.33 + 33.33 + 33.34 gives exactly 100.0 – all green. But other sums can give 99.99999999. With amounts computed from many items such sums are worth testing!')),
        IMPL(3, T('Testy opisują funkcję <code>prog_rabatowy(kwota)</code>: 0% poniżej 100 zł, 5% od 100 zł, 10% od 500 zł (zwraca procent). Napisz ją.', 'The tests describe <code>prog_rabatowy(kwota)</code>: 0% below 100 zł, 5% from 100 zł, 10% from 500 zł (returns the percent). Write it.'),
          { 'test_sklep.py': BT('from sklep import prog_rabatowy', 'TestProg', [['test_granice', 'for kwota, proc in [(99.99, 0), (100, 5), (100.01, 5), (499.99, 5), (500, 10), (500.01, 10)]:\n    with self.subTest(kwota=kwota):\n        self.assertEqual(prog_rabatowy(kwota), proc)']]) }, 'sklep.py', 'def prog_rabatowy(kwota):\n    if kwota > 500:\n        return 10\n    if kwota > 100:\n        return 5\n    return 0\n', 'def prog_rabatowy(kwota):\n    if kwota >= 500:\n        return 10\n    if kwota >= 100:\n        return 5\n    return 0\n',
          T('„Od” = <code>&gt;=</code>. Sprawdzaj najpierw wyższy próg.', '“From” = <code>&gt;=</code>. Check the higher limit first.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('brzegowe', 0, [
  TESTS(1, T('Napisz testy <code>czy_poprawna_ocena</code> z wartościami „ze środka” klas: 3 – <code>True</code>, −5 i 10 – <code>False</code>.', 'Write <code>czy_poprawna_ocena</code> tests with values “from the middle” of the classes: 3 – <code>True</code>, −5 and 10 – <code>False</code>.'), { 'oceny.py': OCENA }, 'test_oceny.py', BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_srodek', 'pass']], { main: false }),
    BT('from oceny import czy_poprawna_ocena', 'TestOcena', [['test_srodek', 'self.assertTrue(czy_poprawna_ocena(3))'], ['test_ujemna', 'self.assertFalse(czy_poprawna_ocena(-5))'], ['test_za_duza', 'self.assertFalse(czy_poprawna_ocena(10))']], { main: false }),
    [[T('brak dolnej granicy', 'no lower bound'), 'return 1 <= ocena <= 6', 'return ocena <= 6'], [T('brak górnej granicy', 'no upper bound'), 'return 1 <= ocena <= 6', 'return 1 <= ocena']],
    T('Trzy klasy: za mało, w sam raz, za dużo – po jednej wartości z każdej.', 'Three classes: too small, just right, too big – one value from each.'), { min: 3 }),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>oceny.py</code> funkcję <code>opis_oceny(ocena)</code> – słowny opis 1–6 („niedostateczny” … „celujący”); dla złej oceny <code>ValueError</code>.', 'The tests are ready. Add <code>opis_oceny(ocena)</code> to <code>oceny.py</code> – the word for 1–6 (“niedostateczny” … “celujący”); <code>ValueError</code> for a bad grade.'), { 'test_oceny.py': BT('from oceny import opis_oceny', 'TestOpis', [['test_1', "self.assertEqual(opis_oceny(1), 'niedostateczny')"], ['test_3', "self.assertEqual(opis_oceny(3), 'dostateczny')"], ['test_6', "self.assertEqual(opis_oceny(6), 'celujący')"], ['test_0', 'with self.assertRaises(ValueError):\n    opis_oceny(0)'], ['test_7', 'with self.assertRaises(ValueError):\n    opis_oceny(7)']]) }, 'oceny.py', PYADD(OCENA, '# TODO: def opis_oceny(ocena):'), PYADD(OCENA, "OPISY = ['niedostateczny', 'dopuszczający', 'dostateczny', 'dobry', 'bardzo dobry', 'celujący']\n\n\ndef opis_oceny(ocena):\n    if not czy_poprawna_ocena(ocena):\n        raise ValueError('ocena spoza 1–6')\n    return OPISY[ocena - 1]"), T('Lista sześciu opisów i indeks <code>ocena - 1</code>; zakres sprawdź przez <code>czy_poprawna_ocena</code>.', 'A list of six words and the index <code>ocena - 1</code>; check the range with <code>czy_poprawna_ocena</code>.')),
]);
MORE('brzegowe', 1, [
  TESTS(1, T('Napisz testy progu na piątkę: 74 pkt → 4 i 75 pkt → 5.', 'Write tests of the grade-5 threshold: 74 points → 4 and 75 points → 5.'), { 'punkty.py': PUNKTY }, 'test_punkty.py', BT('from punkty import ocena_z_punktow', 'TestPunkty', [['test_74', 'pass'], ['test_75', 'pass']], { main: false }),
    BT('from punkty import ocena_z_punktow', 'TestPunkty', [['test_74', 'self.assertEqual(ocena_z_punktow(74), 4)'], ['test_75', 'self.assertEqual(ocena_z_punktow(75), 5)']], { main: false }),
    [[T('&gt; zamiast &gt;=', '&gt; instead of &gt;='), 'if pkt >= 75:', 'if pkt > 75:'], [T('próg przesunięty na 74', 'the threshold moved to 74'), 'if pkt >= 75:', 'if pkt >= 74:']],
    T('Tuż przed progiem i na progu.', 'Just before the threshold and on it.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>punkty.py</code> funkcję <code>brakuje_do_wyzszej(pkt)</code> – ile punktów brakuje do następnej oceny (progi 30, 45, 60, 75, 90; dla 90+ wynik 0); poza 0–100 <code>ValueError</code>.', 'The tests are ready. Add <code>brakuje_do_wyzszej(pkt)</code> to <code>punkty.py</code> – how many points are missing to the next grade (thresholds 30, 45, 60, 75, 90; 0 for 90+); <code>ValueError</code> outside 0–100.'), { 'test_punkty.py': BT('from punkty import brakuje_do_wyzszej', 'TestBrakuje', [['test_0', 'self.assertEqual(brakuje_do_wyzszej(0), 30)'], ['test_44', 'self.assertEqual(brakuje_do_wyzszej(44), 1)'], ['test_45', 'self.assertEqual(brakuje_do_wyzszej(45), 15)'], ['test_89', 'self.assertEqual(brakuje_do_wyzszej(89), 1)'], ['test_100', 'self.assertEqual(brakuje_do_wyzszej(100), 0)'], ['test_101', 'with self.assertRaises(ValueError):\n    brakuje_do_wyzszej(101)']]) }, 'punkty.py', PYADD(PUNKTY, '# TODO: def brakuje_do_wyzszej(pkt):'), PYADD(PUNKTY, "def brakuje_do_wyzszej(pkt):\n    if pkt < 0 or pkt > 100:\n        raise ValueError('punkty spoza 0–100')\n    for prog in [30, 45, 60, 75, 90]:\n        if pkt < prog:\n            return prog - pkt\n    return 0"), T('Pętla po progach rosnąco – pierwszy próg większy od wyniku wyznacza brakujące punkty.', 'A loop over the thresholds in ascending order – the first one bigger than the score gives the missing points.')),
]);
MORE('brzegowe', 2, [
  TESTS(2, T('Napisz testy krańców kwot: 0.01 zł (bez rabatu) i 1000 zł (rabat 10% → 900.0).', 'Write tests of the amount extremes: 0.01 zł (no discount) and 1000 zł (10% off → 900.0).'), { 'sklep.py': RABAT }, 'test_sklep.py', BT('from sklep import do_zaplaty', 'TestSklep', [['test_grosz', 'pass'], ['test_1000', 'pass']], { main: false }),
    BT('from sklep import do_zaplaty', 'TestSklep', [['test_grosz', 'self.assertEqual(do_zaplaty(0.01), 0.01)'], ['test_1000', 'self.assertEqual(do_zaplaty(1000), 900.0)']], { main: false }),
    [[T('zaokrągla małe kwoty do złotych', 'rounds small amounts to whole złoty'), '    return kwota\n', '    return round(kwota)\n'], [T('rabat 20%', '20% off'), 'kwota * 0.9', 'kwota * 0.8']],
    T('Najmniejsza kwota i kwota daleko w klasie z rabatem – każda wykrywa inny błąd.', 'The smallest amount and an amount deep in the discount class – each catches a different bug.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>sklep.py</code> funkcję <code>brakuje_do_rabatu(kwota)</code> – ile brakuje do 100 zł (zaokrąglone do groszy), 0 od 100 zł; dla ujemnej kwoty <code>ValueError</code>.', 'The tests are ready. Add <code>brakuje_do_rabatu(kwota)</code> to <code>sklep.py</code> – how much is missing to 100 zł (rounded to grosz), 0 from 100 zł; <code>ValueError</code> for a negative amount.'), { 'test_sklep.py': BT('from sklep import brakuje_do_rabatu', 'TestBrakuje', [['test_99_99', 'self.assertEqual(brakuje_do_rabatu(99.99), 0.01)'], ['test_0', 'self.assertEqual(brakuje_do_rabatu(0), 100)'], ['test_100', 'self.assertEqual(brakuje_do_rabatu(100), 0)'], ['test_150', 'self.assertEqual(brakuje_do_rabatu(150), 0)'], ['test_ujemna', 'with self.assertRaises(ValueError):\n    brakuje_do_rabatu(-1)']]) }, 'sklep.py', PYADD(RABAT, '# TODO: def brakuje_do_rabatu(kwota):'), PYADD(RABAT, "def brakuje_do_rabatu(kwota):\n    if kwota < 0:\n        raise ValueError('kwota nie może być ujemna')\n    if kwota >= 100:\n        return 0\n    return round(100 - kwota, 2)"), T('Pamiętaj o <code>round(…, 2)</code> – <code>100 - 99.99</code> to w komputerze 0.010000000000005116.', 'Remember <code>round(…, 2)</code> – in a computer <code>100 - 99.99</code> is 0.010000000000005116.')),
]);
