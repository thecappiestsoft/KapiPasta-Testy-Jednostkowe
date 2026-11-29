// Dział 7: Wartości brzegowe i klasy równoważności
const WIEK = NSC('Kino', c`public static class Klient
{
    public static bool CzyPelnoletni(int wiek)
    {
        return wiek >= 18;
    }

    // poprawny wiek: od 0 do 120 lat włącznie
    public static bool CzyPoprawnyWiek(int wiek)
    {
        return wiek >= 0 && wiek <= 120;
    }
}`);
const OCENA = NSC('Szkola', c`public static class Sprawdzian
{
    // procent punktów -> ocena; poza zakresem 0–100 -> 0 (błąd danych)
    public static int Ocena(int procent)
    {
        if (procent < 0 || procent > 100) return 0;
        if (procent < 30) return 1;
        if (procent < 50) return 2;
        if (procent < 70) return 3;
        if (procent < 85) return 4;
        if (procent < 100) return 5;
        return 6;
    }
}`);
const RABAT = NSC('Sklep', c`public static class Kasa
{
    // od 100,00 zł rabat 10%, od 500,00 zł rabat 15%
    public static decimal DoZaplaty(decimal kwota)
    {
        if (kwota >= 500.00m)
        {
            return Math.Round(kwota * 0.85m, 2);
        }
        if (kwota >= 100.00m)
        {
            return Math.Round(kwota * 0.90m, 2);
        }
        return kwota;
    }
}`);
const KL = (tests, o, src) => ({ 'Klient.cs': src || WIEK, 'KlientTests.cs': MST('Kino', 'KlientTests', tests, o) });
const SP = (tests, o, src) => ({ 'Sprawdzian.cs': src || OCENA, 'SprawdzianTests.cs': MST('Szkola', 'SprawdzianTests', tests, o) });
const KA = (tests, o, src) => ({ 'Kasa.cs': src || RABAT, 'KasaTests.cs': MST('Sklep', 'KasaTests', tests, o) });
const OC_T = (p, o) => [`Ocena_${p}_Zwraca${o}`, `Assert.AreEqual(${o}, Sprawdzian.Ocena(${p}));`];
const KA_T = (k, z) => [`DoZaplaty_${k.replace('.', '_')}`, `Assert.AreEqual(${z}m, Kasa.DoZaplaty(${k}m));`];

CH({
  id: 'brzegowe',
  icon: { strazak: '📏', fotograf: '🎚️', nauczyciel: '📊' },
  name: { neutral: T('Wartości brzegowe', 'Boundary values'), strazak: T('Granice strefy zagrożenia', 'Danger zone boundaries'), fotograf: T('Krawędzie kadru', 'Edges of the frame'), nauczyciel: T('Progi ocen', 'Grade thresholds') },
  topic: T('klasy równoważności, wartości na krańcach przedziałów i tuż poza nimi, progi kwotowe (99.99 / 100.00 / 100.01)', 'equivalence classes, values at the ends of ranges and just outside them, amount thresholds (99.99 / 100.00 / 100.01)'),
  outcomes: T('Projektuje testy z wartościami brzegowymi i reprezentantami klas równoważności, wykrywając błędy „o jeden”.', 'Designs tests with boundary values and equivalence class representatives, catching off-by-one bugs.'),
  lessons: [
    {
      id: 'cs-bva', title: T('Klasy równoważności i wartości brzegowe', 'Equivalence classes and boundary values'),
      theory: T(`<p><b>Klasa równoważności</b> to grupa danych, które program traktuje tak samo (np. wszystkie liczby od 0 do 17 → „niepełnoletni”). Z każdej klasy wystarczy jeden przedstawiciel. Ale błędy najczęściej siedzą na <b>granicach</b> klas – tam, gdzie <code>&gt;</code> pomylono z <code>&gt;=</code>.</p>
${PRE(WIEK)}
${TABLE(['przedział', 'wartości brzegowe do przetestowania'], [
  ['pełnoletni: <code>wiek &gt;= 18</code>', '<b>17</b> (false) i <b>18</b> (true)'],
  ['poprawny wiek: 0–120', '<b>-1</b>, <b>0</b>, <b>120</b>, <b>121</b>'],
])}
${PRE(MST('Kino', 'KlientTests', [['CzyPelnoletni_17_False', 'Assert.IsFalse(Klient.CzyPelnoletni(17));'], ['CzyPelnoletni_18_True', 'Assert.IsTrue(Klient.CzyPelnoletni(18));'], ['CzyPoprawnyWiek_Minus1_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(-1));'], ['CzyPoprawnyWiek_121_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(121));']]))}
${EXAM('w arkuszu często pada „przetestuj wartości graniczne”. Dla każdego progu weź liczbę na granicy i tuż obok – po obu stronach.')}`,
      `<p>An <b>equivalence class</b> is a group of inputs the program treats the same way (e.g. all numbers from 0 to 17 → “minor”). One representative per class is enough. But bugs usually sit on the <b>boundaries</b> of classes – where <code>&gt;</code> was confused with <code>&gt;=</code>.</p>
${PRE(WIEK)}
${TABLE(['range', 'boundary values to test'], [
  ['adult: <code>wiek &gt;= 18</code>', '<b>17</b> (false) and <b>18</b> (true)'],
  ['valid age: 0–120', '<b>-1</b>, <b>0</b>, <b>120</b>, <b>121</b>'],
])}
${PRE(MST('Kino', 'KlientTests', [['CzyPelnoletni_17_False', 'Assert.IsFalse(Klient.CzyPelnoletni(17));'], ['CzyPelnoletni_18_True', 'Assert.IsTrue(Klient.CzyPelnoletni(18));'], ['CzyPoprawnyWiek_Minus1_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(-1));'], ['CzyPoprawnyWiek_121_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(121));']]))}
${EXAM('the sheet often says “test the boundary values”. For each threshold take the number on the boundary and right next to it – on both sides.')}`),
      ex: [
        EX(KL([['CzyPoprawnyWiek_Minus1_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(-1));'], ['CzyPoprawnyWiek_0_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(0));'], ['CzyPoprawnyWiek_120_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(120));'], ['CzyPoprawnyWiek_121_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(121));']]), T('Cztery punkty: tuż przed, na początku, na końcu i tuż za przedziałem 0–120.', 'Four points: just before, at the start, at the end and just after the 0–120 range.'), { scene: { s: 'bva', lo: 0, hi: 120, pts: [-1, 0, 120, 121], pad: 10, lbl: T('wiek 0–120', 'age 0–120') } }),
      ],
      tasks: [
        QZ(1, T('Metoda zwraca <code>wiek &gt;= 18</code>. Które wartości są brzegowe?', 'The method returns <code>wiek &gt;= 18</code>. Which values are boundary values?'), ['17 i 18', '0 i 100', '10 i 30', '18 i 65'], T('Granica jest między 17 a 18 – tam łatwo o pomyłkę <code>&gt;</code> / <code>&gt;=</code>.', 'The boundary is between 17 and 18 – that is where <code>&gt;</code> / <code>&gt;=</code> mistakes happen.')),
        QZ(1, T('Czym jest klasa równoważności?', 'What is an equivalence class?'), [T('grupą danych, które program traktuje tak samo', 'a group of inputs the program treats the same way'), T('klasą z atrybutem [TestClass]', 'a class with [TestClass]'), T('dwiema równymi liczbami', 'two equal numbers'), T('klasą dziedziczącą po innej', 'a class inheriting from another')], T('Np. wiek 20, 35 i 50 to jedna klasa „dorosły” – wystarczy jeden przedstawiciel.', 'E.g. ages 20, 35 and 50 are one class “adult” – one representative is enough.')),
        QZ(1, T('Poprawny wiek to 0–120 włącznie. Które wartości najlepiej testują granice?', 'Valid age is 0–120 inclusive. Which values test the boundaries best?'), ['-1, 0, 120, 121', '1, 50, 100', '0, 60, 120', '-100, 500'], T('Na każdej granicy: wartość na niej i tuż poza nią.', 'At each boundary: the value on it and just outside.')),
        FILL(1, T('Wpisz wiek <b>tuż poniżej</b> granicy pełnoletności.', 'Enter the age <b>just below</b> the adulthood boundary.'), KL([['CzyPelnoletni_TuzPrzedGranica', 'Assert.IsFalse(Klient.CzyPelnoletni(___));']]), ['17'], T('Granica to 18, więc tuż poniżej – 17.', 'The boundary is 18, so just below – 17.')),
        FILL(1, T('Wpisz <b>górną granicę</b> poprawnego wieku.', 'Enter the <b>upper boundary</b> of a valid age.'), KL([['CzyPoprawnyWiek_GornaGranica', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(___));']]), ['120'], T('Przedział 0–120 włącznie – 120 jest jeszcze poprawne.', 'The range 0–120 is inclusive – 120 is still valid.')),
        RES(2, KL([['Wiek_Minus1', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(-1));'], ['Wiek_0', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(0));'], ['Wiek_120', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(120));'], ['Wiek_121', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(121));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('0 jest poprawnym wiekiem (noworodek) – test oczekujący <code>false</code> jest czerwony.', '0 is a valid age (a newborn) – the test expecting <code>false</code> is red.')),
        WHICH(2, KL([['Pelnoletni_17', 'Assert.IsFalse(Klient.CzyPelnoletni(17));'], ['Pelnoletni_18', 'Assert.IsFalse(Klient.CzyPelnoletni(18));'], ['Pelnoletni_19', 'Assert.IsTrue(Klient.CzyPelnoletni(19));']]), ['Pelnoletni_18', 'Pelnoletni_17', '—', 'Pelnoletni_18, Pelnoletni_19'], T('18 lat to już pełnoletność – <code>CzyPelnoletni(18)</code> zwraca <code>true</code>.', '18 is already adulthood – <code>CzyPelnoletni(18)</code> returns <code>true</code>.')),
        BUG(2, KL([['CzyPelnoletni_17_False', 'Assert.IsFalse(Klient.CzyPelnoletni(17));'], ['CzyPelnoletni_18_True', 'Assert.IsTrue(Klient.CzyPelnoletni(18));']], {}, WIEK.replace('return wiek >= 18;', 'return wiek > 18;')), 'return wiek > 18;', 'return wiek >= 18;', T('Osoba, która ma 18 lat, jest pełnoletnia – potrzebny <code>&gt;=</code>.', 'A person aged 18 is an adult – <code>&gt;=</code> is needed.'), { file: 'Klient.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>CzyPelnoletni</code> na granicy, które wykryją każdą błędną wersję.', 'Write boundary tests of <code>CzyPelnoletni</code> that catch every buggy version.'),
          { 'Klient.cs': WIEK }, 'KlientTests.cs', MST('Kino', 'KlientTests', []),
          MST('Kino', 'KlientTests', [['CzyPelnoletni_17_False', 'Assert.IsFalse(Klient.CzyPelnoletni(17));'], ['CzyPelnoletni_18_True', 'Assert.IsTrue(Klient.CzyPelnoletni(18));']]),
          [[T('&gt; zamiast &gt;=', '&gt; instead of &gt;='), 'wiek >= 18', 'wiek > 18'], [T('próg 17', 'threshold 17'), 'wiek >= 18', 'wiek >= 17'], [T('odwrócony warunek', 'reversed condition'), 'wiek >= 18', 'wiek <= 18']],
          T('Dwie wartości: 17 → <code>IsFalse</code>, 18 → <code>IsTrue</code>.', 'Two values: 17 → <code>IsFalse</code>, 18 → <code>IsTrue</code>.'), { min: 2 }),
        QZ(2, T('Ile testów potrzeba, by sprawdzić obie granice przedziału 0–120 (wartość na granicy i tuż poza nią)?', 'How many tests are needed to check both boundaries of 0–120 (the value on the boundary and just outside)?'), ['4', '2', '1', '121'], T('-1, 0, 120, 121 – po dwie wartości na każdej granicy.', '-1, 0, 120, 121 – two values at each boundary.')),
        IMPL(3, T('Napisz <code>CzyPoprawnyWiek(int wiek)</code>: poprawny jest wiek od 0 do 120 włącznie.', 'Write <code>CzyPoprawnyWiek(int wiek)</code>: a valid age is from 0 to 120 inclusive.'),
          { 'KlientTests.cs': MST('Kino', 'KlientTests', [['Wiek_Minus1_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(-1));'], ['Wiek_0_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(0));'], ['Wiek_120_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(120));'], ['Wiek_121_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(121));'], ['Wiek_40_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(40));']]) }, 'Klient.cs',
          NSC('Kino', 'public static class Klient\n{\n    public static bool CzyPoprawnyWiek(int wiek)\n    {\n        return true;\n    }\n}'),
          NSC('Kino', 'public static class Klient\n{\n    public static bool CzyPoprawnyWiek(int wiek)\n    {\n        return wiek >= 0 && wiek <= 120;\n    }\n}'),
          T('<code>return wiek &gt;= 0 &amp;&amp; wiek &lt;= 120;</code>', '<code>return wiek &gt;= 0 &amp;&amp; wiek &lt;= 120;</code>')),
        TESTS(3, T('Napisz testy obu granic <code>CzyPoprawnyWiek</code>, które wykryją każdą błędną wersję.', 'Write tests of both boundaries of <code>CzyPoprawnyWiek</code> that catch every buggy version.'),
          { 'Klient.cs': WIEK }, 'KlientTests.cs', MST('Kino', 'KlientTests', []),
          MST('Kino', 'KlientTests', [['Wiek_Minus1_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(-1));'], ['Wiek_0_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(0));'], ['Wiek_120_True', 'Assert.IsTrue(Klient.CzyPoprawnyWiek(120));'], ['Wiek_121_False', 'Assert.IsFalse(Klient.CzyPoprawnyWiek(121));']]),
          [[T('0 niepoprawne', '0 invalid'), 'wiek >= 0', 'wiek > 0'], [T('-1 poprawne', '-1 valid'), 'wiek >= 0', 'wiek >= -1'], [T('120 niepoprawne', '120 invalid'), 'wiek <= 120', 'wiek < 120'], [T('121 poprawne', '121 valid'), 'wiek <= 120', 'wiek <= 121']],
          T('Cztery testy: -1, 0, 120, 121.', 'Four tests: -1, 0, 120, 121.'), { min: 4 }),
        QZ(3, T('Dlaczego lepiej testować wiek 17 i 18 niż 10 i 30?', 'Why is it better to test ages 17 and 18 than 10 and 30?'), [T('bo błąd „o jeden” (&gt; zamiast &gt;=) widać tylko przy granicy', 'because an off-by-one bug (&gt; instead of &gt;=) shows only at the boundary'), T('bo 17 i 18 to mniejsze liczby', 'because 17 and 18 are smaller numbers'), T('bo 10 i 30 są niepoprawne', 'because 10 and 30 are invalid'), T('to bez znaczenia', 'it makes no difference')], T('Dla 10 i 30 zarówno <code>&gt;</code>, jak i <code>&gt;=</code> dają ten sam wynik.', 'For 10 and 30 both <code>&gt;</code> and <code>&gt;=</code> give the same result.')),
        RES(3, KL([['Pelnoletni_10_False', 'Assert.IsFalse(Klient.CzyPelnoletni(10));'], ['Pelnoletni_30_True', 'Assert.IsTrue(Klient.CzyPelnoletni(30));'], ['Pelnoletni_50_True', 'Assert.IsTrue(Klient.CzyPelnoletni(50));']], {}, WIEK.replace('return wiek >= 18;', 'return wiek > 18;')), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Kod ma błąd (<code>wiek &gt; 18</code>), ale wszystkie testy są zielone – żaden nie sprawdza granicy 18.', 'The code has a bug (<code>wiek &gt; 18</code>), but all tests are green – none checks the boundary 18.')),
      ],
    },
    {
      id: 'cs-przedzialy', title: T('Wiele przedziałów: progi ocen', 'Many ranges: grade thresholds'),
      theory: T(`<p>Gdy metoda dzieli liczby na wiele przedziałów, każdy <b>próg</b> testujemy z obu stron. Przykład – ocena z procentu punktów:</p>
${PRE(OCENA)}
${TABLE(['przedział', 'ocena', 'wartości brzegowe'], [
  ['&lt; 0 lub &gt; 100', '0 (błąd)', '-1, 101'],
  ['0–29', '1', '0, 29'],
  ['30–49', '2', '30, 49'],
  ['50–69', '3', '50, 69'],
  ['70–84', '4', '70, 84'],
  ['85–99', '5', '85, 99'],
  ['100', '6', '100'],
])}
${TIP('przy progu „30” testujesz 29 i 30. Wtedy wykryjesz zarówno <code>&lt; 31</code>, jak i <code>&lt;= 30</code>.')}`,
      `<p>When a method splits numbers into many ranges, test every <b>threshold</b> from both sides. Example – a grade from a percentage of points:</p>
${PRE(OCENA)}
${TABLE(['range', 'grade', 'boundary values'], [
  ['&lt; 0 or &gt; 100', '0 (error)', '-1, 101'],
  ['0–29', '1', '0, 29'],
  ['30–49', '2', '30, 49'],
  ['50–69', '3', '50, 69'],
  ['70–84', '4', '70, 84'],
  ['85–99', '5', '85, 99'],
  ['100', '6', '100'],
])}
${TIP('at the “30” threshold test 29 and 30. Then you catch both <code>&lt; 31</code> and <code>&lt;= 30</code>.')}`),
      ex: [
        EX(SP([OC_T(29, 1), OC_T(30, 2), OC_T(84, 4), OC_T(85, 5), OC_T(100, 6), ['Ocena_101_Zwraca0', 'Assert.AreEqual(0, Sprawdzian.Ocena(101));']]), T('Po dwie liczby przy każdym sprawdzanym progu.', 'Two numbers at each checked threshold.'), { scene: { s: 'bva', lo: 0, hi: 100, pts: [-1, 29, 30, 84, 85, 100, 101], pad: 8, lbl: T('procent 0–100', 'percent 0–100') } }),
      ],
      tasks: [
        QZ(1, T('Jaką ocenę zwróci <code>Ocena(29)</code>?', 'What grade does <code>Ocena(29)</code> return?'), ['1', '2', '0', '3'], T('29 &lt; 30 → 1.', '29 &lt; 30 → 1.')),
        QZ(1, T('Jaką ocenę zwróci <code>Ocena(30)</code>?', 'What grade does <code>Ocena(30)</code> return?'), ['2', '1', '3', '0'], T('30 nie jest &lt; 30, ale jest &lt; 50 → 2.', '30 is not &lt; 30, but it is &lt; 50 → 2.')),
        QZ(1, T('Którą parę wartości testujesz przy progu oceny bardzo dobrej (85%)?', 'Which pair do you test at the very good threshold (85%)?'), ['84 i 85', '80 i 90', '85 i 100', '50 i 85'], T('Tuż przed progiem i na progu.', 'Just before the threshold and on it.')),
        FILL(1, T('Uzupełnij oczekiwaną ocenę.', 'Complete the expected grade.'), SP([['Ocena_85', 'Assert.AreEqual(___, Sprawdzian.Ocena(85));']]), ['5'], T('85–99% → 5.', '85–99% → 5.')),
        FILL(1, T('Uzupełnij oczekiwany wynik dla procentu spoza zakresu.', 'Complete the expected result for a percentage out of range.'), SP([['Ocena_101', 'Assert.AreEqual(___, Sprawdzian.Ocena(101));']]), ['0'], T('Ponad 100% to błąd danych → 0.', 'Over 100% is a data error → 0.')),
        RES(2, SP([OC_T(0, 1), OC_T(49, 2), ['Ocena_50_Zwraca2', 'Assert.AreEqual(2, Sprawdzian.Ocena(50));'], OC_T(99, 5)]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('50% to już ocena 3.', '50% is already grade 3.')),
        WHICH(2, SP([OC_T(69, 3), OC_T(70, 4), ['Ocena_84_Zwraca5', 'Assert.AreEqual(5, Sprawdzian.Ocena(84));']]), ['Ocena_84_Zwraca5', 'Ocena_70_Zwraca4', '—', 'Ocena_69_Zwraca3, Ocena_84_Zwraca5'], T('84 &lt; 85 → ocena 4, nie 5.', '84 &lt; 85 → grade 4, not 5.')),
        BUG(2, SP([OC_T(69, 3), OC_T(70, 4)], {}, OCENA.replace('if (procent < 70) return 3;', 'if (procent <= 70) return 3;')), 'if (procent <= 70) return 3;', 'if (procent < 70) return 3;', T('Przy <code>&lt;= 70</code> wynik 70% daje jeszcze 3, a powinien już 4.', 'With <code>&lt;= 70</code> a 70% score still gives 3, but it should be 4.'), { file: 'Sprawdzian.cs', noerr: true }),
        TESTS(2, T('Napisz testy progów 50% i 85% oraz oceny celującej (100%). Wykryj każdą błędną wersję.', 'Write tests of the 50% and 85% thresholds and the top grade (100%). Catch every buggy version.'),
          { 'Sprawdzian.cs': OCENA }, 'SprawdzianTests.cs', MST('Szkola', 'SprawdzianTests', []),
          MST('Szkola', 'SprawdzianTests', [OC_T(49, 2), OC_T(50, 3), OC_T(84, 4), OC_T(85, 5), OC_T(100, 6)]),
          [[T('próg 50 z &lt;=', 'threshold 50 with &lt;='), 'procent < 50', 'procent <= 50'], [T('próg 84 zamiast 85', 'threshold 84 instead of 85'), 'procent < 85', 'procent < 84'], [T('100% daje 5', '100% gives 5'), 'procent < 100', 'procent <= 100']],
          T('Pary 49/50 i 84/85 oraz 100 → 6.', 'Pairs 49/50 and 84/85 plus 100 → 6.'), { min: 3 }),
        FILL(2, T('Uzupełnij próg oceny dopuszczającej (2) w kodzie.', 'Complete the threshold of grade 2 in the code.'), { 'Sprawdzian.cs': OCENA.replace('if (procent < 30) return 1;', 'if (procent < ___) return 1;'), 'SprawdzianTests.cs': MST('Szkola', 'SprawdzianTests', [OC_T(29, 1), OC_T(30, 2)]) }, ['30'], T('Poniżej 30% – ocena 1; od 30% – 2.', 'Below 30% – grade 1; from 30% – 2.')),
        IMPL(3, T('Napisz <code>Ocena(int procent)</code> według tabeli z teorii (poza 0–100 zwróć 0).', 'Write <code>Ocena(int procent)</code> following the theory table (outside 0–100 return 0).'),
          { 'SprawdzianTests.cs': MST('Szkola', 'SprawdzianTests', [['Ocena_Minus1_Zwraca0', 'Assert.AreEqual(0, Sprawdzian.Ocena(-1));'], OC_T(0, 1), OC_T(29, 1), OC_T(30, 2), OC_T(49, 2), OC_T(50, 3), OC_T(69, 3), OC_T(70, 4), OC_T(84, 4), OC_T(85, 5), OC_T(99, 5), OC_T(100, 6), ['Ocena_101_Zwraca0', 'Assert.AreEqual(0, Sprawdzian.Ocena(101));']]) }, 'Sprawdzian.cs',
          NSC('Szkola', 'public static class Sprawdzian\n{\n    public static int Ocena(int procent)\n    {\n        return 1;\n    }\n}'), OCENA,
          T('Najpierw odrzuć dane spoza 0–100, potem kolejne <code>if (procent &lt; próg) return ocena;</code> od najniższego progu.', 'First reject data outside 0–100, then consecutive <code>if (procent &lt; threshold) return grade;</code> from the lowest threshold.')),
        TESTS(3, T('Napisz testy granic poprawnego zakresu (0 i 100) oraz progu 30%. Wykryj każdą błędną wersję.', 'Write tests of the valid range boundaries (0 and 100) and the 30% threshold. Catch every buggy version.'),
          { 'Sprawdzian.cs': OCENA }, 'SprawdzianTests.cs', MST('Szkola', 'SprawdzianTests', []),
          MST('Szkola', 'SprawdzianTests', [['Ocena_Minus1_Zwraca0', 'Assert.AreEqual(0, Sprawdzian.Ocena(-1));'], OC_T(0, 1), OC_T(29, 1), OC_T(30, 2), OC_T(100, 6), ['Ocena_101_Zwraca0', 'Assert.AreEqual(0, Sprawdzian.Ocena(101));']]),
          [[T('100% uznane za błąd', '100% treated as an error'), 'procent > 100', 'procent >= 100'], [T('-1% przyjęte', '-1% accepted'), 'procent < 0 ||', 'procent < -1 ||'], [T('101% przyjęte', '101% accepted'), 'procent > 100', 'procent > 101'], [T('próg 31 zamiast 30', 'threshold 31 instead of 30'), 'procent < 30', 'procent < 31']],
          T('Wartości: -1, 0, 29, 30, 100, 101.', 'Values: -1, 0, 29, 30, 100, 101.'), { min: 4 }),
        QZ(3, T('Ile klas równoważności ma metoda <code>Ocena</code> (licząc dwie klasy błędnych danych)?', 'How many equivalence classes does <code>Ocena</code> have (counting two classes of invalid data)?'), ['8', '6', '7', '101'], T('6 ocen + „poniżej 0” + „powyżej 100”.', '6 grades + “below 0” + “above 100”.')),
      ],
    },
    {
      id: 'cs-kwoty', title: T('Progi kwotowe: 99.99, 100.00, 100.01', 'Amount thresholds: 99.99, 100.00, 100.01'),
      theory: T(`<p>Przy kwotach najmniejszy krok to <b>1 grosz</b>. Próg „od 100 zł” testujesz więc kwotami <b>99.99</b>, <b>100.00</b> i <b>100.01</b>. Kwoty zapisujesz jako <code>decimal</code> (<code>99.99m</code>), żeby nie było błędów zaokrągleń <code>double</code>.</p>
${PRE(RABAT)}
${TABLE(['kwota', 'do zapłaty', 'dlaczego'], [
  ['<code>99.99m</code>', '<code>99.99m</code>', 'jeszcze bez rabatu'],
  ['<code>100.00m</code>', '<code>90.00m</code>', 'dokładnie na progu – rabat 10%'],
  ['<code>100.01m</code>', '<code>90.01m</code>', 'tuż nad progiem'],
  ['<code>499.99m</code>', '<code>449.99m</code>', 'jeszcze 10%'],
  ['<code>500.00m</code>', '<code>425.00m</code>', 'od 500 – rabat 15%'],
])}
${EXAM('zadania typu „rabat od kwoty”, „darmowa dostawa od 200 zł”, „mandat powyżej limitu” – zawsze trzy wartości wokół progu.')}`,
      `<p>With money the smallest step is <b>1 grosz</b> (a cent). So you test the “from 100” threshold with <b>99.99</b>, <b>100.00</b> and <b>100.01</b>. Write the amounts as <code>decimal</code> (<code>99.99m</code>) to avoid <code>double</code> rounding errors.</p>
${PRE(RABAT)}
${TABLE(['amount', 'to pay', 'why'], [
  ['<code>99.99m</code>', '<code>99.99m</code>', 'no discount yet'],
  ['<code>100.00m</code>', '<code>90.00m</code>', 'exactly on the threshold – 10% off'],
  ['<code>100.01m</code>', '<code>90.01m</code>', 'just above the threshold'],
  ['<code>499.99m</code>', '<code>449.99m</code>', 'still 10%'],
  ['<code>500.00m</code>', '<code>425.00m</code>', 'from 500 – 15% off'],
])}
${EXAM('tasks like “discount from an amount”, “free delivery from 200”, “fine above the limit” – always three values around the threshold.')}`),
      ex: [
        EX(KA([KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), KA_T('100.01', '90.01')]), T('Trzy kwoty co grosz wokół progu 100 zł.', 'Three amounts one grosz apart around the 100 threshold.'), { scene: { s: 'bva', lo: 100, hi: 101, pts: [99.99, 100, 100.01], pad: 0.05, lbl: T('rabat od 100,00 zł', 'discount from 100.00') } }),
      ],
      tasks: [
        QZ(1, T('Które trzy kwoty najlepiej testują próg „rabat od 100 zł”?', 'Which three amounts best test the “discount from 100” threshold?'), ['99.99, 100.00, 100.01', '50, 100, 150', '99, 100, 101', '0, 100, 1000'], T('Najmniejszy krok przy pieniądzach to 1 grosz.', 'The smallest step with money is 1 grosz.')),
        QZ(1, T('Dlaczego kwoty w C# zapisujemy jako <code>decimal</code>?', 'Why do we store amounts in C# as <code>decimal</code>?'), [T('liczy dokładnie w systemie dziesiętnym – bez błędów jak 0.1 + 0.2', 'it computes exactly in base ten – without errors like 0.1 + 0.2'), T('bo jest szybszy od double', 'because it is faster than double'), T('bo zajmuje mniej pamięci', 'because it uses less memory'), T('bo MSTest nie zna double', 'because MSTest does not know double')], T('W <code>decimal</code> 0.1m + 0.2m to dokładnie 0.3m.', 'In <code>decimal</code> 0.1m + 0.2m is exactly 0.3m.')),
        QZ(1, T('Ile wynosi <code>DoZaplaty(100.00m)</code>?', 'What is <code>DoZaplaty(100.00m)</code>?'), ['90.00', '100.00', '85.00', '99.99'], T('Od 100,00 zł włącznie – rabat 10%.', 'From 100.00 inclusive – 10% off.')),
        FILL(1, T('Uzupełnij oczekiwaną kwotę (tuż pod progiem).', 'Complete the expected amount (just below the threshold).'), KA([['DoZaplaty_99_99', 'Assert.AreEqual(___, Kasa.DoZaplaty(99.99m));']]), [['99.99m', '99.99M']], T('Poniżej 100 zł nie ma rabatu: <code>99.99m</code>.', 'Below 100 there is no discount: <code>99.99m</code>.')),
        FILL(1, T('Uzupełnij oczekiwaną kwotę dla 500 zł (rabat 15%).', 'Complete the expected amount for 500 (15% off).'), KA([['DoZaplaty_500', 'Assert.AreEqual(___, Kasa.DoZaplaty(500.00m));']]), [['425.00m', '425m', '425.0m', '425.00M', '425M']], T('500 · 0,85 = 425.', '500 · 0.85 = 425.')),
        RES(2, KA([KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), ['DoZaplaty_100_01', 'Assert.AreEqual(100.01m, Kasa.DoZaplaty(100.01m));'], KA_T('0.00', '0.00')]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('100,01 zł jest już ponad progiem – płacimy 90,01 zł.', '100.01 is already above the threshold – we pay 90.01.')),
        WHICH(2, KA([KA_T('499.99', '449.99'), ['DoZaplaty_500_00', 'Assert.AreEqual(450.00m, Kasa.DoZaplaty(500.00m));'], KA_T('500.01', '425.01')]), ['DoZaplaty_500_00', 'DoZaplaty_499_99', '—', 'DoZaplaty_500_00, DoZaplaty_500_01'], T('Od 500 zł rabat to 15%: 500 · 0,85 = 425, nie 450.', 'From 500 the discount is 15%: 500 · 0.85 = 425, not 450.')),
        BUG(2, KA([KA_T('99.99', '99.99'), KA_T('100.00', '90.00')], {}, RABAT.replace('if (kwota >= 100.00m)', 'if (kwota > 100.00m)')), 'if (kwota > 100.00m)', 'if (kwota >= 100.00m)', T('Rabat jest <b>od</b> 100 zł, czyli także dla dokładnie 100,00 – potrzebny <code>&gt;=</code>.', 'The discount applies <b>from</b> 100, i.e. also for exactly 100.00 – <code>&gt;=</code> is needed.'), { file: 'Kasa.cs', noerr: true }),
        TESTS(2, T('Napisz testy progu 100 zł (trzy kwoty co grosz), które wykryją każdą błędną wersję.', 'Write tests of the 100 threshold (three amounts one grosz apart) that catch every buggy version.'),
          { 'Kasa.cs': RABAT }, 'KasaTests.cs', MST('Sklep', 'KasaTests', []),
          MST('Sklep', 'KasaTests', [KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), KA_T('100.01', '90.01')]),
          [[T('&gt; zamiast &gt;=', '&gt; instead of &gt;='), 'kwota >= 100.00m', 'kwota > 100.00m'], [T('próg 99.99', 'threshold 99.99'), 'kwota >= 100.00m', 'kwota >= 99.99m'], [T('rabat 20% zamiast 10%', '20% instead of 10%'), 'kwota * 0.90m', 'kwota * 0.80m']],
          T('Kwoty 99.99, 100.00 i 100.01 z oczekiwanymi 99.99, 90.00 i 90.01 (wszystkie z literą <code>m</code>).', 'Amounts 99.99, 100.00 and 100.01 with expected 99.99, 90.00 and 90.01 (all with the <code>m</code> suffix).'), { min: 3 }),
        FILL(2, T('Uzupełnij próg drugiego rabatu w kodzie.', 'Complete the second discount threshold in the code.'), { 'Kasa.cs': RABAT.replace('if (kwota >= 500.00m)', 'if (kwota >= ___)'), 'KasaTests.cs': MST('Sklep', 'KasaTests', [KA_T('499.99', '449.99'), KA_T('500.00', '425.00')]) }, [['500.00m', '500m', '500.0m', '500.00M', '500M']], T('Od 500 zł: <code>kwota &gt;= 500.00m</code>.', 'From 500: <code>kwota &gt;= 500.00m</code>.')),
        IMPL(3, T('Napisz <code>DoZaplaty(decimal kwota)</code>: od 100,00 zł rabat 10%, od 500,00 zł rabat 15%; wynik zaokrąglony do groszy.', 'Write <code>DoZaplaty(decimal kwota)</code>: from 100.00 – 10% off, from 500.00 – 15% off; result rounded to cents.'),
          { 'KasaTests.cs': MST('Sklep', 'KasaTests', [KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), KA_T('100.01', '90.01'), KA_T('499.99', '449.99'), KA_T('500.00', '425.00'), KA_T('500.01', '425.01')]) }, 'Kasa.cs',
          NSC('Sklep', 'public static class Kasa\n{\n    public static decimal DoZaplaty(decimal kwota)\n    {\n        return kwota;\n    }\n}'), RABAT,
          T('Najpierw sprawdź wyższy próg (500), potem niższy (100). <code>Math.Round(kwota * 0.85m, 2)</code> zaokrągla do groszy.', 'Check the higher threshold (500) first, then the lower one (100). <code>Math.Round(kwota * 0.85m, 2)</code> rounds to cents.')),
        TESTS(3, T('Napisz testy progu 500 zł, które wykryją każdą błędną wersję.', 'Write tests of the 500 threshold that catch every buggy version.'),
          { 'Kasa.cs': RABAT }, 'KasaTests.cs', MST('Sklep', 'KasaTests', []),
          MST('Sklep', 'KasaTests', [KA_T('499.99', '449.99'), KA_T('500.00', '425.00'), KA_T('500.01', '425.01')]),
          [[T('&gt; zamiast &gt;=', '&gt; instead of &gt;='), 'kwota >= 500.00m', 'kwota > 500.00m'], [T('próg 499.99', 'threshold 499.99'), 'kwota >= 500.00m', 'kwota >= 499.99m'], [T('rabat 10% zamiast 15%', '10% instead of 15%'), 'kwota * 0.85m', 'kwota * 0.90m']],
          T('Kwoty 499.99, 500.00, 500.01 → 449.99, 425.00, 425.01.', 'Amounts 499.99, 500.00, 500.01 → 449.99, 425.00, 425.01.'), { min: 3 }),
        QZ(3, T('Dlaczego przy progu 100 zł nie wystarczą kwoty 99 i 101?', 'Why are 99 and 101 not enough at the 100 threshold?'), [T('nie wykryją błędu dokładnie na progu (100,00) ani progu przesuniętego o grosze', 'they miss a bug exactly on the threshold (100.00) or a threshold shifted by cents'), T('bo to liczby całkowite', 'because they are whole numbers'), T('bo 101 to za dużo', 'because 101 is too much'), T('wystarczą', 'they are enough')], T('Np. <code>kwota &gt; 100.00m</code> albo <code>kwota &gt;= 100.50m</code> przejdą testy 99 i 101.', 'E.g. <code>kwota &gt; 100.00m</code> or <code>kwota &gt;= 100.50m</code> pass the 99 and 101 tests.')),
      ],
    },
  ],
});

// zadania praktyczne
const KLM = (tests, o) => MST('Kino', 'KlientTests', tests, o);
const SPM = (tests, o) => MST('Szkola', 'SprawdzianTests', tests, o);
const KAM = (tests, o) => MST('Sklep', 'KasaTests', tests, o);
MORE('brzegowe', 0, [
  TESTS(1, T('Napisz test <code>CzyPelnoletni</code> z wartościami „ze środka” klas: 30 lat → true, 5 lat → false.', 'Write a test of <code>CzyPelnoletni</code> with values “from the middle” of the classes: 30 → true, 5 → false.'), { 'Klient.cs': WIEK }, 'KlientTests.cs', KLM([['CzyPelnoletni_30i5', '']]),
    KLM([['CzyPelnoletni_30i5', 'Assert.IsTrue(Klient.CzyPelnoletni(30));\nAssert.IsFalse(Klient.CzyPelnoletni(5));']]),
    [[T('zawsze true', 'always true'), 'return wiek >= 18;', 'return true;'], [T('odwrócony warunek', 'the inverted condition'), 'return wiek >= 18;', 'return wiek <= 18;']],
    T('Po jednej wartości z każdej klasy równoważności (dorosły, dziecko).', 'One value from each equivalence class (adult, child).')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Klient</code> metodę <code>public static string Kategoria(int wiek)</code>: "dziecko" 0–12, "nastolatek" 13–17, "dorosły" 18–64, "senior" 65–120, a dla wieku spoza 0–120 – "błąd".', 'The tests are ready. Add <code>public static string Kategoria(int wiek)</code> to the <code>Klient</code> class: "dziecko" 0–12, "nastolatek" 13–17, "dorosły" 18–64, "senior" 65–120, and for an age outside 0–120 – "błąd".'), { 'KlientTests.cs': KLM([['Kategoria_Granice', 'Assert.AreEqual("błąd", Klient.Kategoria(-1));\nAssert.AreEqual("dziecko", Klient.Kategoria(0));\nAssert.AreEqual("dziecko", Klient.Kategoria(12));\nAssert.AreEqual("nastolatek", Klient.Kategoria(13));\nAssert.AreEqual("nastolatek", Klient.Kategoria(17));\nAssert.AreEqual("dorosły", Klient.Kategoria(18));\nAssert.AreEqual("dorosły", Klient.Kategoria(64));\nAssert.AreEqual("senior", Klient.Kategoria(65));\nAssert.AreEqual("senior", Klient.Kategoria(120));\nAssert.AreEqual("błąd", Klient.Kategoria(121));']]) }, 'Klient.cs', CSADD(WIEK, '// TODO: public static string Kategoria(int wiek)'), CSADD(WIEK, 'public static string Kategoria(int wiek)\n{\n    if (!CzyPoprawnyWiek(wiek)) return "błąd";\n    if (wiek <= 12) return "dziecko";\n    if (wiek <= 17) return "nastolatek";\n    if (wiek <= 64) return "dorosły";\n    return "senior";\n}'), T('Najpierw błędny wiek (<code>CzyPoprawnyWiek</code>), potem progi rosnąco z <code>&lt;=</code>: 12, 17, 64.', 'First the invalid age (<code>CzyPoprawnyWiek</code>), then the thresholds ascending with <code>&lt;=</code>: 12, 17, 64.')),
]);
MORE('brzegowe', 1, [
  TESTS(1, T('Napisz testy progu 70%: 69 → 3 i 70 → 4.', 'Write tests of the 70% threshold: 69 → 3 and 70 → 4.'), { 'Sprawdzian.cs': OCENA }, 'SprawdzianTests.cs', SPM([['Ocena_69_Zwraca3', ''], ['Ocena_70_Zwraca4', '']]),
    SPM([OC_T(69, 3), OC_T(70, 4)]),
    [[T('&lt;= 70', '&lt;= 70'), 'if (procent < 70) return 3;', 'if (procent <= 70) return 3;'], [T('&lt; 69', '&lt; 69'), 'if (procent < 70) return 3;', 'if (procent < 69) return 3;']],
    T('69 i 70 – tuż przed progiem i na progu.', '69 and 70 – just before the threshold and on it.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Sprawdzian</code> metodę <code>public static int BrakujeDoWyzszej(int procent)</code> – ile procent brakuje do następnej oceny (0 dla oceny 6); dla wartości spoza 0–100 rzuca <code>ArgumentOutOfRangeException</code>.', 'The tests are ready. Add <code>public static int BrakujeDoWyzszej(int procent)</code> to the <code>Sprawdzian</code> class – how many percent are missing to the next grade (0 for grade 6); for values outside 0–100 it throws <code>ArgumentOutOfRangeException</code>.'), { 'SprawdzianTests.cs': SPM([['Brakuje_0_Zwraca30', 'Assert.AreEqual(30, Sprawdzian.BrakujeDoWyzszej(0));'], ['Brakuje_49_Zwraca1', 'Assert.AreEqual(1, Sprawdzian.BrakujeDoWyzszej(49));'], ['Brakuje_50_Zwraca20', 'Assert.AreEqual(20, Sprawdzian.BrakujeDoWyzszej(50));'], ['Brakuje_99_Zwraca1', 'Assert.AreEqual(1, Sprawdzian.BrakujeDoWyzszej(99));'], ['Brakuje_100_Zwraca0', 'Assert.AreEqual(0, Sprawdzian.BrakujeDoWyzszej(100));'], ['Brakuje_101_Rzuca', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => Sprawdzian.BrakujeDoWyzszej(101));']]) }, 'Sprawdzian.cs', CSADD(OCENA, '// TODO: public static int BrakujeDoWyzszej(int procent)'), CSADD(OCENA, 'public static int BrakujeDoWyzszej(int procent)\n{\n    if (procent < 0 || procent > 100)\n    {\n        throw new ArgumentOutOfRangeException(nameof(procent));\n    }\n    int[] progi = { 30, 50, 70, 85, 100 };\n    foreach (int p in progi)\n    {\n        if (procent < p)\n        {\n            return p - procent;\n        }\n    }\n    return 0;\n}'), T('Najpierw wyjątek dla złych danych; potem tablica progów <code>{ 30, 50, 70, 85, 100 }</code> – pierwszy próg większy od wyniku wyznacza brakujące punkty.', 'First the exception for bad data; then an array of thresholds <code>{ 30, 50, 70, 85, 100 }</code> – the first threshold bigger than the score gives the missing points.')),
]);
MORE('brzegowe', 2, [
  TESTS(2, T('Napisz testy krańców kwot: 0.01 zł (bez rabatu, 0.01) i 1000.00 zł (rabat 15% → 850.00).', 'Write tests of the amount extremes: 0.01 zł (no discount, 0.01) and 1000.00 zł (15% off → 850.00).'), { 'Kasa.cs': RABAT }, 'KasaTests.cs', KAM([['DoZaplaty_0_01', ''], ['DoZaplaty_1000', '']]),
    KAM([KA_T('0.01', '0.01'), KA_T('1000.00', '850.00')]),
    [[T('zaokrągla małe kwoty do złotych', 'rounds small amounts to whole złoty'), '            return kwota;\n        }', '            return Math.Round(kwota);\n        }'], [T('rabat 20% zamiast 15%', '20% off instead of 15%'), 'kwota * 0.85m', 'kwota * 0.80m']],
    T('Najmniejsza kwota i kwota daleko w klasie 15% – każda wykrywa inny błąd.', 'The smallest amount and an amount deep in the 15% class – each catches a different bug.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kasa</code> metodę <code>public static decimal BrakujeDoRabatu(decimal kwota)</code> – ile brakuje do następnego progu rabatu (100 zł, potem 500 zł); 0 przy rabacie 15%.', 'The tests are ready. Add <code>public static decimal BrakujeDoRabatu(decimal kwota)</code> to the <code>Kasa</code> class – how much is missing to the next discount threshold (100 zł, then 500 zł); 0 with the 15% discount.'), { 'KasaTests.cs': KAM([['Brakuje_99_99', 'Assert.AreEqual(0.01m, Kasa.BrakujeDoRabatu(99.99m));'], ['Brakuje_100', 'Assert.AreEqual(400.00m, Kasa.BrakujeDoRabatu(100.00m));'], ['Brakuje_499_99', 'Assert.AreEqual(0.01m, Kasa.BrakujeDoRabatu(499.99m));'], ['Brakuje_500', 'Assert.AreEqual(0m, Kasa.BrakujeDoRabatu(500.00m));'], ['Brakuje_0', 'Assert.AreEqual(100m, Kasa.BrakujeDoRabatu(0m));']]) }, 'Kasa.cs', CSADD(RABAT, '// TODO: public static decimal BrakujeDoRabatu(decimal kwota)'), CSADD(RABAT, 'public static decimal BrakujeDoRabatu(decimal kwota)\n{\n    if (kwota < 100.00m)\n    {\n        return 100.00m - kwota;\n    }\n    if (kwota < 500.00m)\n    {\n        return 500.00m - kwota;\n    }\n    return 0m;\n}'), T('Dwa progi z <code>&lt;</code> (na samym progu rabat już jest). <code>decimal</code> liczy kwoty dokładnie – 100.00m − 99.99m to dokładnie 0.01m.', 'Two thresholds with <code>&lt;</code> (on the threshold the discount already applies). <code>decimal</code> computes amounts exactly – 100.00m − 99.99m is exactly 0.01m.')),
]);
