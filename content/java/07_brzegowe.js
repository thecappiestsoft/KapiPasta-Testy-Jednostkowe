// Dział 7: Wartości brzegowe i klasy równoważności
const WIEK = PK('kino', c`public class Klient {

    public static boolean czyPelnoletni(int wiek) {
        return wiek >= 18;
    }

    // poprawny wiek: od 0 do 120 lat włącznie
    public static boolean czyPoprawnyWiek(int wiek) {
        return wiek >= 0 && wiek <= 120;
    }
}`);
const OCENA = PK('szkola', c`public class Sprawdzian {

    // procent punktów -> ocena; poza zakresem 0–100 -> 0 (błąd danych)
    public static int ocena(int procent) {
        if (procent < 0 || procent > 100) return 0;
        if (procent < 30) return 1;
        if (procent < 50) return 2;
        if (procent < 70) return 3;
        if (procent < 85) return 4;
        if (procent < 100) return 5;
        return 6;
    }
}`);
const RABAT = PK('sklep', c`public class Kasa {

    // od 100,00 zł rabat 10%, od 500,00 zł rabat 15%
    public static double doZaplaty(double kwota) {
        if (kwota >= 500.00) {
            return Math.round(kwota * 0.85 * 100) / 100.0;
        }
        if (kwota >= 100.00) {
            return Math.round(kwota * 0.90 * 100) / 100.0;
        }
        return kwota;
    }
}`);
const KL = (tests, o, src) => ({ 'Klient.java': src || WIEK, 'KlientTest.java': JT('kino', 'KlientTest', tests, o) });
const SP = (tests, o, src) => ({ 'Sprawdzian.java': src || OCENA, 'SprawdzianTest.java': JT('szkola', 'SprawdzianTest', tests, o) });
const KA = (tests, o, src) => ({ 'Kasa.java': src || RABAT, 'KasaTest.java': JT('sklep', 'KasaTest', tests, o) });
const OC_T = (p, o) => [`ocena_${String(p).replace('-', 'minus')}_zwraca${o}`, `assertEquals(${o}, Sprawdzian.ocena(${p}));`];
const KA_T = (k, z) => [`doZaplaty_${k.replace('.', '_')}`, `assertEquals(${z}, Kasa.doZaplaty(${k}), 0.001);`];

CH({
  id: 'brzegowe',
  icon: { strazak: '📏', fotograf: '🎚️', nauczyciel: '📊' },
  name: { neutral: T('Wartości brzegowe', 'Boundary values'), strazak: T('Granice strefy zagrożenia', 'Danger zone boundaries'), fotograf: T('Krawędzie kadru', 'Edges of the frame'), nauczyciel: T('Progi ocen', 'Grade thresholds') },
  topic: T('klasy równoważności, wartości na krańcach przedziałów i tuż poza nimi, progi kwotowe (99.99 / 100.00 / 100.01)', 'equivalence classes, values at the ends of ranges and just outside them, amount thresholds (99.99 / 100.00 / 100.01)'),
  outcomes: T('Projektuje testy z wartościami brzegowymi i reprezentantami klas równoważności, wykrywając błędy „o jeden”.', 'Designs tests with boundary values and equivalence class representatives, catching off-by-one bugs.'),
  lessons: [
    {
      id: 'java-bva', title: T('Klasy równoważności i wartości brzegowe', 'Equivalence classes and boundary values'),
      theory: T(`<p><b>Klasa równoważności</b> to grupa danych, które program traktuje tak samo (np. wszystkie liczby od 0 do 17 → „niepełnoletni”). Z każdej klasy wystarczy jeden przedstawiciel. Ale błędy najczęściej siedzą na <b>granicach</b> klas – tam, gdzie <code>&gt;</code> pomylono z <code>&gt;=</code>.</p>
${PRE(WIEK)}
${TABLE(['metoda', 'klasy', 'wartości brzegowe do testu'], [
  ['<code>czyPelnoletni</code>', '&lt; 18 (false), ≥ 18 (true)', '<b>17</b> i <b>18</b>'],
  ['<code>czyPoprawnyWiek</code>', '&lt; 0, 0–120, &gt; 120', '<b>−1, 0</b> oraz <b>120, 121</b>'],
])}
<p>Reguła: dla każdej granicy testuj wartość <b>na granicy</b> i <b>tuż za nią</b>. Wartości „ze środka” (np. 50 lat) łapią tylko grube błędy.</p>
${EXAM('„przygotuj zestaw danych testowych z uwzględnieniem wartości brzegowych” – wypisz granice z treści zadania i dla każdej po dwie liczby.')}`,
      `<p>An <b>equivalence class</b> is a group of data the program treats the same way (e.g. all numbers from 0 to 17 → “minor”). One representative per class is enough. But bugs most often sit on the <b>boundaries</b> between classes – where <code>&gt;</code> was confused with <code>&gt;=</code>.</p>
${PRE(WIEK)}
${TABLE(['method', 'classes', 'boundary values to test'], [
  ['<code>czyPelnoletni</code>', '&lt; 18 (false), ≥ 18 (true)', '<b>17</b> and <b>18</b>'],
  ['<code>czyPoprawnyWiek</code>', '&lt; 0, 0–120, &gt; 120', '<b>−1, 0</b> and <b>120, 121</b>'],
])}
<p>Rule: for each boundary test the value <b>on the boundary</b> and <b>just past it</b>. Values “from the middle” (e.g. 50 years) catch only gross bugs.</p>
${EXAM('“prepare a set of test data including boundary values” – list the boundaries from the task and pick two numbers for each.')}`),
      ex: [
        EX(KL([['czyPelnoletni_17_false', 'assertFalse(Klient.czyPelnoletni(17));'], ['czyPelnoletni_18_true', 'assertTrue(Klient.czyPelnoletni(18));'], ['czyPoprawnyWiek_minus1_false', 'assertFalse(Klient.czyPoprawnyWiek(-1));'], ['czyPoprawnyWiek_0_true', 'assertTrue(Klient.czyPoprawnyWiek(0));'], ['czyPoprawnyWiek_120_true', 'assertTrue(Klient.czyPoprawnyWiek(120));'], ['czyPoprawnyWiek_121_false', 'assertFalse(Klient.czyPoprawnyWiek(121));']]), T('Na każdej granicy dwie wartości: na granicy i tuż za nią.', 'Two values on each boundary: on it and just past it.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Które dwie wartości najlepiej testują warunek <code>wiek &gt;= 18</code>?', 'Which two values best test the condition <code>wiek &gt;= 18</code>?'), ['17 i 18', '10 i 30', '0 i 100', '18 i 19'], T('Granica i wartość tuż przed nią – wykryją pomyłkę <code>&gt;</code> zamiast <code>&gt;=</code>.', 'The boundary and the value just before it – they catch <code>&gt;</code> instead of <code>&gt;=</code>.')),
        QZ(1, T('Co to jest klasa równoważności?', 'What is an equivalence class?'), [T('grupa danych, które program obsługuje tak samo', 'a group of data the program handles the same way'), T('klasa Javy z metodą equals', 'a Java class with an equals method'), T('dwie równe liczby', 'two equal numbers'), T('zbiór wszystkich testów', 'the set of all tests')], T('Np. wiek 0–17: każda wartość daje „niepełnoletni”, więc wystarczy jedna z nich (i granice).', 'E.g. age 0–17: every value gives “minor”, so one of them (plus the boundaries) is enough.')),
        QZ(1, T('Ile klas równoważności ma <code>czyPoprawnyWiek</code> (0–120 włącznie)?', 'How many equivalence classes does <code>czyPoprawnyWiek</code> (0–120 inclusive) have?'), ['3', '2', '1', '121'], T('Za mało (&lt; 0), poprawny (0–120) i za dużo (&gt; 120).', 'Too low (&lt; 0), valid (0–120) and too high (&gt; 120).')),
        FILL(1, T('Wpisz wiek tuż <b>poniżej</b> granicy pełnoletności.', 'Enter the age just <b>below</b> the adulthood boundary.'), KL([['czyPelnoletni_przedGranica', 'assertFalse(Klient.czyPelnoletni(___));']]), ['17'], T('17 – ostatni rok „niepełnoletni”.', '17 – the last “minor” year.')),
        FILL(1, T('Wpisz najmniejszą wartość <b>za dużą</b> dla <code>czyPoprawnyWiek</code>.', 'Enter the smallest value that is <b>too high</b> for <code>czyPoprawnyWiek</code>.'), KL([['czyPoprawnyWiek_zaDuzy', 'assertFalse(Klient.czyPoprawnyWiek(___));']]), ['121'], T('120 jest jeszcze poprawne, 121 już nie.', '120 is still valid, 121 is not.')),
        RES(2, KL([['wiek_0', 'assertTrue(Klient.czyPoprawnyWiek(0));'], ['wiek_120', 'assertTrue(Klient.czyPoprawnyWiek(120));'], ['wiek_121', 'assertTrue(Klient.czyPoprawnyWiek(121));'], ['wiek_minus1', 'assertFalse(Klient.czyPoprawnyWiek(-1));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('121 jest poza zakresem – metoda zwraca <code>false</code>, a test oczekuje <code>true</code>.', '121 is out of range – the method returns <code>false</code>, but the test expects <code>true</code>.')),
        WHICH(2, KL([['pelnoletni_18', 'assertTrue(Klient.czyPelnoletni(18));'], ['pelnoletni_50', 'assertTrue(Klient.czyPelnoletni(50));'], ['pelnoletni_17', 'assertFalse(Klient.czyPelnoletni(17));']], {}, WIEK.replace('return wiek >= 18;', 'return wiek > 18;')), ['pelnoletni_18()', 'pelnoletni_50()', '—', 'pelnoletni_17(), pelnoletni_18()'], T('W tej wersji jest <code>&gt; 18</code>. Tylko test na samej granicy (18) to wykrywa – 50 i 17 przechodzą.', 'This version has <code>&gt; 18</code>. Only the test on the boundary itself (18) catches it – 50 and 17 pass.')),
        BUG(2, { 'Klient.java': WIEK.replace('return wiek >= 0 && wiek <= 120;', 'return wiek >= 0 && wiek < 120;'), 'KlientTest.java': JT('kino', 'KlientTest', [['wiek_120_true', 'assertTrue(Klient.czyPoprawnyWiek(120));'], ['wiek_121_false', 'assertFalse(Klient.czyPoprawnyWiek(121));']]) }, 'return wiek >= 0 && wiek < 120;', 'return wiek >= 0 && wiek <= 120;', T('„Do 120 włącznie” to <code>&lt;= 120</code>.', '“Up to 120 inclusive” means <code>&lt;= 120</code>.'), { file: 'Klient.java', noerr: true }),
        QZ(2, T('Test sprawdza <code>czyPelnoletni</code> dla 5, 30 i 60 lat. Który błąd przeoczy?', 'A test checks <code>czyPelnoletni</code> for 5, 30 and 60 years. Which bug does it miss?'), [T('&gt; 18 zamiast &gt;= 18', '&gt; 18 instead of &gt;= 18'), T('zawsze true', 'always true'), T('zawsze false', 'always false'), T('&lt; 18 zamiast &gt;= 18', '&lt; 18 instead of &gt;= 18')], T('Żadna z tych wartości nie leży przy granicy, więc różnica między <code>&gt;</code> a <code>&gt;=</code> jest niewidoczna.', 'None of these values is near the boundary, so the difference between <code>&gt;</code> and <code>&gt;=</code> is invisible.')),
        TESTS(2, T('Napisz testy brzegowe <code>czyPelnoletni</code>: 17 (false) i 18 (true).', 'Write boundary tests of <code>czyPelnoletni</code>: 17 (false) and 18 (true).'),
          { 'Klient.java': WIEK }, 'KlientTest.java', JT('kino', 'KlientTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('kino', 'KlientTest', [['czyPelnoletni_17_false', 'assertFalse(Klient.czyPelnoletni(17));'], ['czyPelnoletni_18_true', 'assertTrue(Klient.czyPelnoletni(18));']]),
          [[T('> 18', '> 18'), 'return wiek >= 18;', 'return wiek > 18;'], [T('>= 17', '>= 17'), 'return wiek >= 18;', 'return wiek >= 17;']],
          T('Dokładnie dwie wartości przy granicy: <code>assertFalse(Klient.czyPelnoletni(17));</code> i <code>assertTrue(Klient.czyPelnoletni(18));</code>.', 'Exactly two values at the boundary: <code>assertFalse(Klient.czyPelnoletni(17));</code> and <code>assertTrue(Klient.czyPelnoletni(18));</code>.'), { min: 2 }),
        TESTS(3, T('Napisz komplet testów brzegowych <code>czyPoprawnyWiek</code>: −1, 0, 120 i 121.', 'Write a full set of boundary tests of <code>czyPoprawnyWiek</code>: −1, 0, 120 and 121.'),
          { 'Klient.java': WIEK }, 'KlientTest.java', JT('kino', 'KlientTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('kino', 'KlientTest', [['wiek_minus1_false', 'assertFalse(Klient.czyPoprawnyWiek(-1));'], ['wiek_0_true', 'assertTrue(Klient.czyPoprawnyWiek(0));'], ['wiek_120_true', 'assertTrue(Klient.czyPoprawnyWiek(120));'], ['wiek_121_false', 'assertFalse(Klient.czyPoprawnyWiek(121));']]),
          [[T('wiek > 0', 'wiek > 0'), 'wiek >= 0 &&', 'wiek > 0 &&'], [T('wiek >= -1', 'wiek >= -1'), 'wiek >= 0 &&', 'wiek >= -1 &&'], [T('wiek < 120', 'wiek < 120'), 'wiek <= 120;', 'wiek < 120;'], [T('wiek <= 121', 'wiek <= 121'), 'wiek <= 120;', 'wiek <= 121;']],
          T('Każda z czterech wartości „pilnuje” jednego z czterech możliwych przesunięć granicy.', 'Each of the four values “guards” one of the four possible boundary shifts.'), { min: 4 }),
        IMPL(3, T('Napisz <code>czyPoprawnyWiek</code> (0–120 włącznie) zgodnie z testami brzegowymi.', 'Write <code>czyPoprawnyWiek</code> (0–120 inclusive) according to the boundary tests.'),
          { 'KlientTest.java': JT('kino', 'KlientTest', [['wiek_minus1', 'assertFalse(Klient.czyPoprawnyWiek(-1));'], ['wiek_0', 'assertTrue(Klient.czyPoprawnyWiek(0));'], ['wiek_120', 'assertTrue(Klient.czyPoprawnyWiek(120));'], ['wiek_121', 'assertFalse(Klient.czyPoprawnyWiek(121));']]) }, 'Klient.java',
          PK('kino', 'public class Klient {\n\n    public static boolean czyPoprawnyWiek(int wiek) {\n        return true;\n    }\n}'), PK('kino', 'public class Klient {\n\n    public static boolean czyPoprawnyWiek(int wiek) {\n        return wiek >= 0 && wiek <= 120;\n    }\n}'),
          T('<code>return wiek &gt;= 0 &amp;&amp; wiek &lt;= 120;</code>', '<code>return wiek &gt;= 0 &amp;&amp; wiek &lt;= 120;</code>')),
        RES(3, KL([['wiek_30_true', 'assertTrue(Klient.czyPoprawnyWiek(30));'], ['wiek_200_false', 'assertFalse(Klient.czyPoprawnyWiek(200));'], ['wiek_minus50_false', 'assertFalse(Klient.czyPoprawnyWiek(-50));']], {}, WIEK.replace('return wiek >= 0 && wiek <= 120;', 'return wiek > 0 && wiek < 120;')), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Ta wersja ma błędy na obu granicach (0 i 120 są odrzucane), ale testy „ze środka” klas wszystkie przechodzą. Dopiero 0 i 120 by je wykryły.', 'This version is wrong at both boundaries (0 and 120 are rejected), but the tests “from the middle” of the classes all pass. Only 0 and 120 would catch them.')),
        QZ(3, T('Warunek: „bilet ulgowy dla dzieci od 4 do 12 lat”. Który zestaw wartości jest kompletny?', 'Rule: “reduced ticket for children aged 4 to 12”. Which set of values is complete?'), ['3, 4, 12, 13', '4, 8, 12', '0, 4, 12, 100', '5, 11'], T('Dwie granice, przy każdej wartość na granicy i tuż za nią.', 'Two boundaries, each with the value on it and just past it.')),
      ],
    },
    {
      id: 'java-przedzialy', title: T('Wiele przedziałów: progi ocen', 'Many ranges: grade thresholds'),
      theory: T(`<p>Gdy jest wiele progów, każdy próg to dwie wartości testowe. Metoda <code>ocena</code> zamienia procent punktów na ocenę szkolną:</p>
${PRE(OCENA)}
${TABLE(['ocena', 'procent', 'wartości brzegowe'], [
  ['błąd danych (0)', '&lt; 0 albo &gt; 100', '−1, 101'],
  ['1', '0–29', '0, 29'],
  ['2', '30–49', '30, 49'],
  ['3', '50–69', '50, 69'],
  ['4', '70–84', '70, 84'],
  ['5', '85–99', '85, 99'],
  ['6', '100', '100'],
])}
${TIP('kolejność <code>if</code>-ów ma znaczenie: każdy warunek „<code>procent &lt; X</code>” działa tylko dlatego, że wcześniejsze odrzuciły mniejsze wartości.')}`,
      `<p>With many thresholds, each threshold means two test values. The <code>ocena</code> method converts a percentage into a school grade:</p>
${PRE(OCENA)}
${TABLE(['grade', 'percent', 'boundary values'], [
  ['data error (0)', '&lt; 0 or &gt; 100', '−1, 101'],
  ['1', '0–29', '0, 29'],
  ['2', '30–49', '30, 49'],
  ['3', '50–69', '50, 69'],
  ['4', '70–84', '70, 84'],
  ['5', '85–99', '85, 99'],
  ['6', '100', '100'],
])}
${TIP('the order of the <code>if</code>s matters: each “<code>procent &lt; X</code>” condition works only because earlier ones rejected smaller values.')}`),
      ex: [
        EX(SP([OC_T(29, 1), OC_T(30, 2), OC_T(49, 2), OC_T(50, 3), OC_T(84, 4), OC_T(85, 5), OC_T(100, 6), OC_T(101, 0)]), T('Progi ocen – po obu stronach każdej granicy.', 'Grade thresholds – on both sides of each boundary.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaką ocenę dostaje 50%?', 'Which grade does 50% get?'), ['3', '2', '4', '0'], T('50 nie jest &lt; 50, więc przechodzi do <code>procent &lt; 70</code> → 3.', '50 is not &lt; 50, so it reaches <code>procent &lt; 70</code> → 3.')),
        QZ(1, T('Jaką ocenę zwraca <code>ocena(101)</code>?', 'Which grade does <code>ocena(101)</code> return?'), ['0', '6', '5', '1'], T('Powyżej 100% to błąd danych – pierwszy <code>if</code> zwraca 0.', 'Above 100% is a data error – the first <code>if</code> returns 0.')),
        QZ(1, T('Ile wartości brzegowych trzeba przetestować dla progu 85% (4 → 5)?', 'How many boundary values must you test for the 85% threshold (4 → 5)?'), ['2', '1', '3', '0'], T('84 (ostatnia czwórka) i 85 (pierwsza piątka).', '84 (the last 4) and 85 (the first 5).')),
        FILL(1, T('Wpisz ocenę dla 85%.', 'Enter the grade for 85%.'), SP([['ocena_85', 'assertEquals(___, Sprawdzian.ocena(85));']]), ['5'], T('85 nie jest &lt; 85, więc trafia do <code>procent &lt; 100</code> → 5.', '85 is not &lt; 85, so it lands in <code>procent &lt; 100</code> → 5.')),
        FILL(1, T('Wpisz najmniejszy procent, który daje ocenę 2.', 'Enter the smallest percentage that gives grade 2.'), SP([['ocena_najmniejszaDwojka', 'assertEquals(2, Sprawdzian.ocena(___));']]), ['30'], T('29 to jeszcze 1, od 30 jest 2.', '29 is still 1, from 30 it is 2.')),
        RES(2, SP([OC_T(0, 1), OC_T(29, 1), OC_T(69, 4), OC_T(70, 4)]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('69 to jeszcze 3 (69 &lt; 70), a test oczekuje 4.', '69 is still 3 (69 &lt; 70), but the test expects 4.')),
        WHICH(2, SP([OC_T(-1, 0), OC_T(99, 6), OC_T(100, 6)]), ['ocena_99_zwraca6()', 'ocena_100_zwraca6()', '—', 'ocena_minus1_zwraca0(), ocena_99_zwraca6()'], T('99 &lt; 100 → 5. Szóstka jest tylko za 100%.', '99 &lt; 100 → 5. A 6 is only for 100%.')),
        BUG(2, SP([OC_T(49, 2), OC_T(50, 3), OC_T(69, 3)], {}, OCENA.replace('if (procent < 50) return 2;', 'if (procent <= 50) return 2;')), 'if (procent <= 50) return 2;', 'if (procent < 50) return 2;', T('Próg 50% należy już do trójki. <code>&lt;= 50</code> daje dla 50 dwójkę.', 'The 50% threshold already belongs to grade 3. <code>&lt;= 50</code> gives 50 a 2.'), { file: 'Sprawdzian.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('szkola', 'int[] wyniki = {29, 30, 84, 85, 100};\nfor (int p : wyniki) {\n    System.out.print(Sprawdzian.ocena(p) + " ");\n}\nSystem.out.println();'), 'Sprawdzian.java': OCENA }, ['1 2 4 5 6', '1 2 4 4 6', '2 2 4 5 6', '1 2 5 5 6'], T('Pary wokół progów: 29/30 → 1/2, 84/85 → 4/5, a 100 → 6.', 'Pairs around thresholds: 29/30 → 1/2, 84/85 → 4/5, and 100 → 6.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz testy progu 70%: 69 → 3 i 70 → 4.', 'Write tests of the 70% threshold: 69 → 3 and 70 → 4.'),
          { 'Sprawdzian.java': OCENA }, 'SprawdzianTest.java', JT('szkola', 'SprawdzianTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('szkola', 'SprawdzianTest', [OC_T(69, 3), OC_T(70, 4)]),
          [[T('próg <= 70', 'threshold <= 70'), 'if (procent < 70) return 3;', 'if (procent <= 70) return 3;'], [T('próg < 69', 'threshold < 69'), 'if (procent < 70) return 3;', 'if (procent < 69) return 3;']],
          T('<code>assertEquals(3, Sprawdzian.ocena(69));</code> i <code>assertEquals(4, Sprawdzian.ocena(70));</code>', '<code>assertEquals(3, Sprawdzian.ocena(69));</code> and <code>assertEquals(4, Sprawdzian.ocena(70));</code>'), { min: 2 }),
        IMPL(3, T('Napisz <code>ocena(int procent)</code> według tabeli progów (0 dla danych spoza 0–100).', 'Write <code>ocena(int procent)</code> following the threshold table (0 for data outside 0–100).'),
          { 'SprawdzianTest.java': JT('szkola', 'SprawdzianTest', [OC_T(-1, 0), OC_T(0, 1), OC_T(29, 1), OC_T(30, 2), OC_T(49, 2), OC_T(50, 3), OC_T(69, 3), OC_T(70, 4), OC_T(84, 4), OC_T(85, 5), OC_T(99, 5), OC_T(100, 6), OC_T(101, 0)]) }, 'Sprawdzian.java',
          PK('szkola', 'public class Sprawdzian {\n\n    public static int ocena(int procent) {\n        return 0;\n    }\n}'), OCENA,
          T('Najpierw odrzuć dane spoza zakresu, potem kolejne progi rosnąco: <code>if (procent &lt; 30) return 1;</code> itd., na końcu <code>return 6;</code>.', 'First reject out-of-range data, then thresholds in ascending order: <code>if (procent &lt; 30) return 1;</code> etc., finally <code>return 6;</code>.')),
        TESTS(3, T('Napisz testy wszystkich granic oceny 6 i błędu danych: 99, 100 i 101.', 'Write tests of all boundaries of grade 6 and the data error: 99, 100 and 101.'),
          { 'Sprawdzian.java': OCENA }, 'SprawdzianTest.java', JT('szkola', 'SprawdzianTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('szkola', 'SprawdzianTest', [OC_T(99, 5), OC_T(100, 6), OC_T(101, 0)]),
          [[T('101 przyjmowane', '101 accepted'), 'procent > 100', 'procent > 101'], [T('100 odrzucane', '100 rejected'), 'procent > 100', 'procent >= 100'], [T('99 daje 6', '99 gives 6'), 'if (procent < 100) return 5;', 'if (procent < 99) return 5;']],
          T('99 → 5, 100 → 6, 101 → 0: trzy sąsiednie liczby pilnują dwóch granic.', '99 → 5, 100 → 6, 101 → 0: three neighbouring numbers guard two boundaries.'), { min: 3 }),
        QZ(3, T('Programista zamienił kolejność: najpierw <code>if (procent &lt; 50) return 2;</code>, potem <code>if (procent &lt; 30) return 1;</code>. Co zwróci <code>ocena(10)</code>?', 'A programmer swapped the order: first <code>if (procent &lt; 50) return 2;</code>, then <code>if (procent &lt; 30) return 1;</code>. What does <code>ocena(10)</code> return?'), ['2', '1', '0', '3'], T('10 &lt; 50 – pierwszy pasujący <code>if</code> kończy metodę. Warunek „&lt; 30” nigdy już nie zadziała.', '10 &lt; 50 – the first matching <code>if</code> ends the method. The “&lt; 30” condition never fires.')),
      ],
    },
    {
      id: 'java-kwoty', title: T('Progi kwotowe: 99.99, 100.00, 100.01', 'Amount thresholds: 99.99, 100.00, 100.01'),
      theory: T(`<p>Przy kwotach granica to <b>jeden grosz</b>. Metoda <code>doZaplaty</code> daje rabat 10% od 100,00 zł i 15% od 500,00 zł:</p>
${PRE(RABAT)}
${TABLE(['kwota', 'do zapłaty', 'dlaczego'], [
  ['99.99', '99.99', 'tuż przed progiem – bez rabatu'],
  ['100.00', '90.00', 'na progu – rabat 10%'],
  ['100.01', '90.01', 'tuż za progiem'],
  ['499.99', '449.99', 'ostatnia kwota z rabatem 10%'],
  ['500.00', '425.00', 'rabat 15%'],
])}
<p>Wyniki są typu <code>double</code>, więc porównujemy z deltą: <code>assertEquals(90.01, Kasa.doZaplaty(100.01), 0.001);</code>. Delta mniejsza od grosza nie zamaskuje błędu o grosz.</p>
${EXAM('zadania typu „rabat od kwoty X” mają zawsze trzy kwoty testowe na próg: X − 0,01, X i X + 0,01.')}`,
      `<p>With amounts the boundary step is <b>one grosz</b>. <code>doZaplaty</code> gives a 10% discount from 100.00 zł and 15% from 500.00 zł:</p>
${PRE(RABAT)}
${TABLE(['amount', 'to pay', 'why'], [
  ['99.99', '99.99', 'just before the threshold – no discount'],
  ['100.00', '90.00', 'on the threshold – 10% discount'],
  ['100.01', '90.01', 'just past the threshold'],
  ['499.99', '449.99', 'the last amount with 10%'],
  ['500.00', '425.00', '15% discount'],
])}
<p>The results are <code>double</code>, so compare with a delta: <code>assertEquals(90.01, Kasa.doZaplaty(100.01), 0.001);</code>. A delta smaller than a grosz will not hide a one-grosz bug.</p>
${EXAM('“discount from amount X” tasks always have three test amounts per threshold: X − 0.01, X and X + 0.01.')}`),
      ex: [
        EX(KA([KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), KA_T('100.01', '90.01'), KA_T('499.99', '449.99'), KA_T('500.00', '425.00')]), T('Trzy kwoty przy progu 100 zł i dwie przy 500 zł.', 'Three amounts at the 100 zł threshold and two at 500 zł.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Które trzy kwoty testują próg „rabat od 100,00 zł”?', 'Which three amounts test the “discount from 100.00 zł” threshold?'), ['99.99, 100.00, 100.01', '50, 100, 150', '0, 100, 1000', '100, 101, 102'], T('Krok przy kwotach to grosz: tuż przed, na i tuż za progiem.', 'The step for amounts is a grosz: just before, on and just past the threshold.')),
        QZ(1, T('Ile zapłacisz za zakupy za 200,00 zł?', 'How much do you pay for 200.00 zł of shopping?'), ['180.00', '170.00', '200.00', '190.00'], T('200 ≥ 100 i &lt; 500 → rabat 10%: 180,00.', '200 ≥ 100 and &lt; 500 → 10% discount: 180.00.')),
        QZ(1, T('Jaka delta jest rozsądna przy porównywaniu kwot w złotych?', 'What delta is sensible when comparing amounts in złoty?'), ['0.001', '1.0', '0.5', '10'], T('Mniej niż grosz – wtedy błąd o 1 grosz będzie widoczny.', 'Less than a grosz – then a one-grosz bug is visible.')),
        FILL(1, T('Wpisz kwotę do zapłaty za 100,00 zł.', 'Enter the amount to pay for 100.00 zł.'), KA([['doZaplaty_100', 'assertEquals(___, Kasa.doZaplaty(100.00), 0.001);']]), [['90.00', '90.0', '90']], T('100 · 0,9 = 90.', '100 · 0.9 = 90.')),
        FILL(1, T('Wpisz kwotę tuż <b>przed</b> progiem 500 zł.', 'Enter the amount just <b>before</b> the 500 zł threshold.'), KA([['doZaplaty_przed500', 'assertEquals(449.99, Kasa.doZaplaty(___), 0.001);']]), [['499.99']], T('Jeden grosz mniej: 499,99 → rabat 10% → 449,99.', 'One grosz less: 499.99 → 10% discount → 449.99.')),
        RES(2, KA([KA_T('99.99', '99.99'), KA_T('100.01', '90.01'), KA_T('500.00', '450.00')]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('500,00 to już rabat 15% → 425,00, nie 450,00.', '500.00 already gets 15% → 425.00, not 450.00.')),
        WHICH(2, KA([KA_T('100.00', '90.00'), KA_T('0.00', '0.00'), KA_T('1000.00', '900.00')]), ['doZaplaty_1000_00()', 'doZaplaty_0_00()', '—', 'doZaplaty_100_00(), doZaplaty_1000_00()'], T('1000 zł ≥ 500 → rabat 15%: 850, nie 900.', '1000 zł ≥ 500 → 15% discount: 850, not 900.')),
        BUG(2, KA([KA_T('99.99', '99.99'), KA_T('100.00', '90.00')], {}, RABAT.replace('if (kwota >= 100.00) {', 'if (kwota > 100.00) {')), 'if (kwota > 100.00) {', 'if (kwota >= 100.00) {', T('„Od 100,00 zł” obejmuje samo 100,00 – potrzebne <code>&gt;=</code>.', '“From 100.00 zł” includes 100.00 itself – you need <code>&gt;=</code>.'), { file: 'Kasa.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('sklep', 'System.out.println(Kasa.doZaplaty(99.99));\nSystem.out.println(Kasa.doZaplaty(100.01));\nSystem.out.println(Kasa.doZaplaty(500));'), 'Kasa.java': RABAT }, ['99.99\n90.01\n425.0', '99.99\n90.009\n425.0', '89.99\n90.01\n425.0', '99.99\n90.01\n450.0'], T('Zaokrąglenie do groszy daje 90.01, a 425 Java wypisuje jako <code>425.0</code> (typ <code>double</code>).', 'Rounding to grosze gives 90.01, and Java prints 425 as <code>425.0</code> (a <code>double</code>).'), { main: 'Main.java' }),
        TESTS(2, T('Napisz trzy testy progu 100 zł: 99.99, 100.00 i 100.01.', 'Write three tests of the 100 zł threshold: 99.99, 100.00 and 100.01.'),
          { 'Kasa.java': RABAT }, 'KasaTest.java', JT('sklep', 'KasaTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('sklep', 'KasaTest', [KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), KA_T('100.01', '90.01')]),
          [[T('próg > 100', 'threshold > 100'), 'if (kwota >= 100.00) {', 'if (kwota > 100.00) {'], [T('próg >= 99.99', 'threshold >= 99.99'), 'if (kwota >= 100.00) {', 'if (kwota >= 99.99) {'], [T('bez zaokrąglenia, ucięcie', 'truncation instead of rounding'), 'return Math.round(kwota * 0.90 * 100) / 100.0;', 'return Math.floor(kwota * 0.90 * 100) / 100.0;']],
          T('100.01 · 0.9 = 90.009 → zaokrąglenie 90.01 (obcięcie dałoby 90.00).', '100.01 · 0.9 = 90.009 → rounding 90.01 (truncation would give 90.00).'), { min: 3 }),
        IMPL(3, T('Napisz <code>doZaplaty</code>: od 100,00 zł rabat 10%, od 500,00 zł rabat 15%, wynik zaokrąglony do groszy.', 'Write <code>doZaplaty</code>: 10% off from 100.00 zł, 15% off from 500.00 zł, the result rounded to grosze.'),
          { 'KasaTest.java': JT('sklep', 'KasaTest', [KA_T('99.99', '99.99'), KA_T('100.00', '90.00'), KA_T('100.01', '90.01'), KA_T('499.99', '449.99'), KA_T('500.00', '425.00'), KA_T('500.01', '425.01')]) }, 'Kasa.java',
          PK('sklep', 'public class Kasa {\n\n    public static double doZaplaty(double kwota) {\n        return kwota;\n    }\n}'), RABAT,
          T('Najpierw wyższy próg (<code>&gt;= 500</code>), potem niższy (<code>&gt;= 100</code>). Zaokrąglenie: <code>Math.round(x * 100) / 100.0</code>.', 'The higher threshold first (<code>&gt;= 500</code>), then the lower one (<code>&gt;= 100</code>). Rounding: <code>Math.round(x * 100) / 100.0</code>.')),
        TESTS(3, T('Napisz testy progu 500 zł: 499.99, 500.00 i 500.01.', 'Write tests of the 500 zł threshold: 499.99, 500.00 and 500.01.'),
          { 'Kasa.java': RABAT }, 'KasaTest.java', JT('sklep', 'KasaTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('sklep', 'KasaTest', [KA_T('499.99', '449.99'), KA_T('500.00', '425.00'), KA_T('500.01', '425.01')]),
          [[T('próg > 500', 'threshold > 500'), 'if (kwota >= 500.00) {', 'if (kwota > 500.00) {'], [T('próg >= 499.99', 'threshold >= 499.99'), 'if (kwota >= 500.00) {', 'if (kwota >= 499.99) {'], [T('rabat 20%', '20% discount'), 'kwota * 0.85 * 100', 'kwota * 0.80 * 100']],
          T('499.99 → 449.99, 500.00 → 425.00, 500.01 → 425.01.', '499.99 → 449.99, 500.00 → 425.00, 500.01 → 425.01.'), { min: 3 }),
        QZ(3, T('Kolejność warunków w <code>doZaplaty</code> zamieniono: najpierw <code>&gt;= 100</code>, potem <code>&gt;= 500</code>. Ile zapłacisz za 600 zł?', 'The order of conditions in <code>doZaplaty</code> was swapped: first <code>&gt;= 100</code>, then <code>&gt;= 500</code>. How much do you pay for 600 zł?'), ['540.00', '510.00', '600.00', '450.00'], T('600 ≥ 100 – pierwszy warunek daje rabat 10% i kończy metodę. Próg 500 nigdy nie zadziała.', '600 ≥ 100 – the first condition gives 10% and ends the method. The 500 threshold never fires.')),
      ],
    },
  ],
});

// zadania praktyczne
const KLT = (tests, o) => JT('kino', 'KlientTest', tests, o);
const SPT = (tests, o) => JT('szkola', 'SprawdzianTest', tests, o);
const KAT = (tests, o) => JT('sklep', 'KasaTest', tests, o);
MORE('brzegowe', 0, [
  TESTS(1, T('Napisz test <code>czyPelnoletni</code> z wartościami „ze środka” klas: 30 lat → true, 5 lat → false.', 'Write a test of <code>czyPelnoletni</code> with values “from the middle” of the classes: 30 → true, 5 → false.'), { 'Klient.java': WIEK }, 'KlientTest.java', KLT([['czyPelnoletni_30i5', '']]),
    KLT([['czyPelnoletni_30i5', 'assertTrue(Klient.czyPelnoletni(30));\nassertFalse(Klient.czyPelnoletni(5));']]),
    [[T('zawsze true', 'always true'), 'return wiek >= 18;', 'return true;'], [T('odwrócony warunek', 'the inverted condition'), 'return wiek >= 18;', 'return wiek <= 18;']],
    T('Po jednej wartości z każdej klasy równoważności (dorosły, dziecko).', 'One value from each equivalence class (adult, child).')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Klient</code> metodę <code>public static String kategoria(int wiek)</code>: "dziecko" 0–12, "nastolatek" 13–17, "dorosły" 18–64, "senior" 65–120, a dla wieku spoza 0–120 – "błąd".', 'The tests are ready. Add <code>public static String kategoria(int wiek)</code> to the <code>Klient</code> class: "dziecko" 0–12, "nastolatek" 13–17, "dorosły" 18–64, "senior" 65–120, and for an age outside 0–120 – "błąd".'), { 'KlientTest.java': KLT([['kategoria_granice', 'assertEquals("błąd", Klient.kategoria(-1));\nassertEquals("dziecko", Klient.kategoria(0));\nassertEquals("dziecko", Klient.kategoria(12));\nassertEquals("nastolatek", Klient.kategoria(13));\nassertEquals("nastolatek", Klient.kategoria(17));\nassertEquals("dorosły", Klient.kategoria(18));\nassertEquals("dorosły", Klient.kategoria(64));\nassertEquals("senior", Klient.kategoria(65));\nassertEquals("senior", Klient.kategoria(120));\nassertEquals("błąd", Klient.kategoria(121));']]) }, 'Klient.java', WIEK.replace('\n}\n', '\n\n    // TODO: public static String kategoria(int wiek)\n}\n'), WIEK.replace('\n}\n', '\n\n    public static String kategoria(int wiek) {\n        if (!czyPoprawnyWiek(wiek)) return "błąd";\n        if (wiek <= 12) return "dziecko";\n        if (wiek <= 17) return "nastolatek";\n        if (wiek <= 64) return "dorosły";\n        return "senior";\n    }\n}\n'), T('Najpierw błędny wiek (<code>czyPoprawnyWiek</code>), potem progi rosnąco z <code>&lt;=</code>: 12, 17, 64.', 'First the invalid age (<code>czyPoprawnyWiek</code>), then the thresholds ascending with <code>&lt;=</code>: 12, 17, 64.')),
]);
MORE('brzegowe', 1, [
  TESTS(1, T('Napisz testy progu 30%: 29 → 1 i 30 → 2.', 'Write tests of the 30% threshold: 29 → 1 and 30 → 2.'), { 'Sprawdzian.java': OCENA }, 'SprawdzianTest.java', SPT([['ocena_29_zwraca1', ''], ['ocena_30_zwraca2', '']]),
    SPT([OC_T(29, 1), OC_T(30, 2)]),
    [[T('&lt;= 30', '&lt;= 30'), 'if (procent < 30) return 1;', 'if (procent <= 30) return 1;'], [T('&lt; 29', '&lt; 29'), 'if (procent < 30) return 1;', 'if (procent < 29) return 1;']],
    T('29 i 30 – tuż przed progiem i na progu.', '29 and 30 – just before the threshold and on it.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Sprawdzian</code> metodę <code>public static int brakujeDoWyzszej(int procent)</code> – ile procent brakuje do następnej oceny (0 dla oceny 6); dla wartości spoza 0–100 rzuca <code>IllegalArgumentException</code>.', 'The tests are ready. Add <code>public static int brakujeDoWyzszej(int procent)</code> to the <code>Sprawdzian</code> class – how many percent are missing to the next grade (0 for grade 6); for values outside 0–100 it throws <code>IllegalArgumentException</code>.'), { 'SprawdzianTest.java': SPT([['brakuje_0_zwraca30', 'assertEquals(30, Sprawdzian.brakujeDoWyzszej(0));'], ['brakuje_49_zwraca1', 'assertEquals(1, Sprawdzian.brakujeDoWyzszej(49));'], ['brakuje_50_zwraca20', 'assertEquals(20, Sprawdzian.brakujeDoWyzszej(50));'], ['brakuje_99_zwraca1', 'assertEquals(1, Sprawdzian.brakujeDoWyzszej(99));'], ['brakuje_100_zwraca0', 'assertEquals(0, Sprawdzian.brakujeDoWyzszej(100));'], ['brakuje_101_rzuca', 'assertThrows(IllegalArgumentException.class, () -> Sprawdzian.brakujeDoWyzszej(101));']]) }, 'Sprawdzian.java', OCENA.replace('\n}\n', '\n\n    // TODO: public static int brakujeDoWyzszej(int procent)\n}\n'), OCENA.replace('\n}\n', '\n\n    public static int brakujeDoWyzszej(int procent) {\n        if (procent < 0 || procent > 100) {\n            throw new IllegalArgumentException("Procent spoza 0-100");\n        }\n        int[] progi = {30, 50, 70, 85, 100};\n        for (int p : progi) {\n            if (procent < p) {\n                return p - procent;\n            }\n        }\n        return 0;\n    }\n}\n'), T('Najpierw wyjątek dla złych danych; potem tablica progów <code>{30, 50, 70, 85, 100}</code> – pierwszy próg większy od wyniku wyznacza brakujące punkty.', 'First the exception for bad data; then an array of thresholds <code>{30, 50, 70, 85, 100}</code> – the first threshold bigger than the score gives the missing points.')),
]);
MORE('brzegowe', 2, [
  TESTS(2, T('Napisz testy krańców kwot: 0.01 zł (bez rabatu, 0.01) i 1000.00 zł (rabat 15% → 850.00).', 'Write tests of the amount extremes: 0.01 zł (no discount, 0.01) and 1000.00 zł (15% off → 850.00).'), { 'Kasa.java': RABAT }, 'KasaTest.java', KAT([['doZaplaty_0_01', ''], ['doZaplaty_1000', '']]),
    KAT([KA_T('0.01', '0.01'), KA_T('1000.00', '850.00')]),
    [[T('zaokrągla małe kwoty do złotych', 'rounds small amounts to whole złoty'), '        return kwota;\n    }', '        return Math.round(kwota) * 1.0;\n    }'], [T('rabat 20% zamiast 15%', '20% off instead of 15%'), 'kwota * 0.85', 'kwota * 0.80']],
    T('Najmniejsza kwota i kwota daleko w klasie 15% – każda wykrywa inny błąd.', 'The smallest amount and an amount deep in the 15% class – each catches a different bug.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kasa</code> metodę <code>public static double brakujeDoRabatu(double kwota)</code> – ile brakuje do następnego progu rabatu (100 zł, potem 500 zł), zaokrąglone do groszy; 0 przy rabacie 15%.', 'The tests are ready. Add <code>public static double brakujeDoRabatu(double kwota)</code> to the <code>Kasa</code> class – how much is missing to the next discount threshold (100 zł, then 500 zł), rounded to grosze; 0 with the 15% discount.'), { 'KasaTest.java': KAT([['brakuje_99_99', 'assertEquals(0.01, Kasa.brakujeDoRabatu(99.99), 0.001);'], ['brakuje_100', 'assertEquals(400.00, Kasa.brakujeDoRabatu(100.00), 0.001);'], ['brakuje_499_99', 'assertEquals(0.01, Kasa.brakujeDoRabatu(499.99), 0.001);'], ['brakuje_500', 'assertEquals(0.0, Kasa.brakujeDoRabatu(500.00), 0.001);'], ['brakuje_0', 'assertEquals(100.00, Kasa.brakujeDoRabatu(0), 0.001);']]) }, 'Kasa.java', RABAT.replace('\n}\n', '\n\n    // TODO: public static double brakujeDoRabatu(double kwota)\n}\n'), RABAT.replace('\n}\n', '\n\n    public static double brakujeDoRabatu(double kwota) {\n        double prog;\n        if (kwota < 100.00) {\n            prog = 100.00;\n        } else if (kwota < 500.00) {\n            prog = 500.00;\n        } else {\n            return 0.0;\n        }\n        return Math.round((prog - kwota) * 100) / 100.0;\n    }\n}\n'), T('Wybierz próg (100 albo 500), a różnicę zaokrąglij do groszy: <code>Math.round((prog - kwota) * 100) / 100.0</code> – bez tego 100.00 − 99.99 da 0.010000000000005116.', 'Choose the threshold (100 or 500), and round the difference to grosze: <code>Math.round((prog - kwota) * 100) / 100.0</code> – without it 100.00 − 99.99 gives 0.010000000000005116.')),
]);
