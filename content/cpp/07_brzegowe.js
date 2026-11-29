// Dział 7: Klasy równoważności i wartości brzegowe – wiek, progi ocen, progi kwotowe
const WIEK = HDR(c`class Bilet
{
public:
    // 0–6 lat: 0 zł, 7–17: 10 zł, 18–64: 20 zł, 65+: 12 zł; wiek ujemny – wyjątek
    static int cena(int wiek)
    {
        if (wiek < 0)
        {
            throw std::invalid_argument("wiek nie moze byc ujemny");
        }
        if (wiek <= 6)
        {
            return 0;
        }
        if (wiek <= 17)
        {
            return 10;
        }
        if (wiek <= 64)
        {
            return 20;
        }
        return 12;
    }
};`);
const BT = (tests, o) => ({ 'Bilet.h': WIEK, 'BiletTest.cpp': UT('BiletTest', tests, Object.assign({ hdrs: ['Bilet.h'] }, o)) });
const PROGI = HDR(c`class Sprawdzian
{
public:
    // punkty 0–100 -> ocena: 0–39: 1, 40–54: 2, 55–69: 3, 70–84: 4, 85–94: 5, 95–100: 6
    static int ocena(int punkty)
    {
        if (punkty < 0 || punkty > 100)
        {
            throw std::out_of_range("punkty spoza zakresu 0-100");
        }
        if (punkty >= 95) return 6;
        if (punkty >= 85) return 5;
        if (punkty >= 70) return 4;
        if (punkty >= 55) return 3;
        if (punkty >= 40) return 2;
        return 1;
    }
};`);
const PR = (tests, o) => ({ 'Sprawdzian.h': PROGI, 'SprawdzianTest.cpp': UT('SprawdzianTest', tests, Object.assign({ hdrs: ['Sprawdzian.h'] }, o)) });
const RABAT = HDR(c`class Sklep
{
public:
    // kwota w groszach; od 100,00 zł (10000 gr) rabat 10%, od 500,00 zł – 20%
    static int doZaplaty(int grosze)
    {
        if (grosze >= 50000)
        {
            return grosze * 80 / 100;
        }
        if (grosze >= 10000)
        {
            return grosze * 90 / 100;
        }
        return grosze;
    }
};`);
const RB = (tests, o) => ({ 'Sklep.h': RABAT, 'SklepTest.cpp': UT('SklepTest', tests, Object.assign({ hdrs: ['Sklep.h'] }, o)) });

CH({
  id: 'brzegowe',
  icon: { strazak: '🚧', fotograf: '📏', nauczyciel: '🎯' },
  name: { neutral: T('Wartości brzegowe', 'Boundary values'), strazak: T('Granice strefy', 'Zone limits'), fotograf: T('Krawędź kadru', 'The edge of the frame'), nauczyciel: T('Progi ocen', 'Grade thresholds') },
  topic: T('Klasy równoważności, wartości brzegowe (granica, tuż przed, tuż po), wiele przedziałów, progi kwotowe w groszach', 'Equivalence classes, boundary values (on, just before, just after), many intervals, money thresholds in grosze'),
  outcomes: T('Dobiera dane testowe metodą klas równoważności i wartości brzegowych, tak żeby wykryć błędy typu &lt; zamiast &lt;=.', 'Chooses test data with equivalence classes and boundary values so as to catch bugs like &lt; instead of &lt;=.'),
  lessons: [
    {
      id: 'cpp-bva', title: T('Klasy równoważności i wartości brzegowe', 'Equivalence classes and boundary values'),
      theory: T(`<p><b>Klasa równoważności</b> to zbiór danych, dla których program zachowuje się tak samo (np. wiek 18–64 → bilet 20 zł). Wystarczy po jednym przedstawicielu z każdej klasy. Błędy najczęściej siedzą jednak <b>na granicach</b> – dlatego testujemy też <b>wartości brzegowe</b>: ostatnią wartość jednej klasy i pierwszą następnej.</p>
${PRE(WIEK)}
${TABLE(['klasa', 'przedstawiciel', 'wartości brzegowe'], [['błędny wiek', '−5', '−1'], ['0–6 (0 zł)', '3', '0, 6'], ['7–17 (10 zł)', '12', '7, 17'], ['18–64 (20 zł)', '40', '18, 64'], ['65+ (12 zł)', '80', '65']])}
${EXAM('zadanie „przetestuj funkcję dla wartości granicznych” oznacza: dla każdego progu sprawdź wartość tuż przed i dokładnie na progu (np. 17 i 18).')}`,
      `<p>An <b>equivalence class</b> is a set of inputs for which the program behaves the same way (e.g. age 18–64 → a 20 zł ticket). One representative per class is enough. Bugs, however, usually sit <b>on the boundaries</b> – so we also test <b>boundary values</b>: the last value of one class and the first of the next.</p>
${PRE(WIEK)}
${TABLE(['class', 'representative', 'boundary values'], [['invalid age', '−5', '−1'], ['0–6 (0 zł)', '3', '0, 6'], ['7–17 (10 zł)', '12', '7, 17'], ['18–64 (20 zł)', '40', '18, 64'], ['65+ (12 zł)', '80', '65']])}
${EXAM('a task “test the function for boundary values” means: for every threshold check the value just before and exactly on the threshold (e.g. 17 and 18).')}`),
      ex: [EX(BT([['Cena_6_Zwraca0', '@EQ(0, Bilet::cena(6));'], ['Cena_7_Zwraca10', '@EQ(10, Bilet::cena(7));'], ['Cena_Ujemny_Rzuca', '@THROW(Bilet::cena(-1), invalid_argument);']]), T('Granica 6/7 i wiek ujemny.', 'The 6/7 boundary and a negative age.'))],
      tasks: [
        QZ(1, T('Które wartości są brzegowe dla progu „od 18 lat”?', 'Which values are boundary values for the “from 18” threshold?'), ['17 i 18', '10 i 30', '0 i 100', '18 i 65'], T('Ostatnia wartość poprzedniej klasy (17) i pierwsza nowej (18).', 'The last value of the previous class (17) and the first of the new one (18).')),
        QZ(1, T('Ile klas równoważności (razem z błędnym wiekiem) ma funkcja <code>Bilet::cena</code>?', 'How many equivalence classes (including the invalid age) does <code>Bilet::cena</code> have?'), ['5', '4', '2', '65'], T('Ujemny, 0–6, 7–17, 18–64, 65+.', 'Negative, 0–6, 7–17, 18–64, 65+.')),
        RES(1, BT([['Cena_0', '@EQ(0, Bilet::cena(0));'], ['Cena_17', '@EQ(10, Bilet::cena(17));'], ['Cena_65', '@EQ(20, Bilet::cena(65));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('65 lat to już bilet seniora – 12 zł, a nie 20.', '65 is already a senior ticket – 12 zł, not 20.')),
        FILL(1, T('Uzupełnij wartość brzegową tak, żeby test sprawdzał pierwszy dzień biletu 20 zł.', 'Complete the boundary value so the test checks the first age of the 20 zł ticket.'), BT([['Cena_Pierwszy20', '@EQ(20, Bilet::cena(___));']]), ['18'], T('18 to pierwsza wartość klasy 18–64.', '18 is the first value of the 18–64 class.')),
        OUT(1, { 'Bilet.h': WIEK, 'main.cpp': MAINC('for (int w : { 6, 7, 17, 18, 64, 65 })\n{\n    cout << Bilet::cena(w) << " ";\n}\ncout << endl;', { hdrs: ['Bilet.h'] }) }, ['0 10 10 20 20 12', '0 0 10 10 20 20', '0 10 20 20 12 12', '10 10 20 20 12 12'], T('Każda para to dwie strony jednej granicy.', 'Each pair is the two sides of one boundary.'), { main: 'main.cpp' }),
        BUG(2, { 'Bilet.h': WIEK.replace('if (wiek <= 17)', 'if (wiek < 17)'), 'BiletTest.cpp': UT('BiletTest', [['Cena_17_Zwraca10', '@EQ(10, Bilet::cena(17));'], ['Cena_12_Zwraca10', '@EQ(10, Bilet::cena(12));']], { hdrs: ['Bilet.h'] }) }, 'if (wiek < 17)', 'if (wiek <= 17)', T('17 lat to jeszcze bilet ulgowy – warunek musi obejmować 17. Test z przedstawicielem (12) tego nie wykrył, test brzegowy – tak.', '17 is still the reduced ticket – the condition must include 17. The representative test (12) did not catch it, the boundary test did.'), { noerr: true, file: 'Bilet.h' }),
        TESTS(2, T('Napisz testy granicy 64/65: 64 → 20 zł, 65 → 12 zł.', 'Write tests of the 64/65 boundary: 64 → 20 zł, 65 → 12 zł.'), { 'Bilet.h': WIEK }, 'BiletTest.cpp', UT('BiletTest', [['Cena_64_Zwraca20', '\n'], ['Cena_65_Zwraca12', '\n']], { hdrs: ['Bilet.h'] }),
          UT('BiletTest', [['Cena_64_Zwraca20', '@EQ(20, Bilet::cena(64));'], ['Cena_65_Zwraca12', '@EQ(12, Bilet::cena(65));']], { hdrs: ['Bilet.h'] }),
          [[T('próg 63', 'threshold 63'), 'if (wiek <= 64)', 'if (wiek <= 63)'], [T('próg 65', 'threshold 65'), 'if (wiek <= 64)', 'if (wiek <= 65)']],
          T('Para 64 i 65 wykrywa przesunięcie progu w obie strony.', 'The pair 64 and 65 catches moving the threshold either way.'), { min: 2 }),
        WHICH(2, BT([['A_Cena_7', '@EQ(10, Bilet::cena(7));'], ['B_Cena_18', '@EQ(10, Bilet::cena(18));'], ['C_Cena_0', '@EQ(0, Bilet::cena(0));']]), ['B_Cena_18', '—', 'A_Cena_7', 'A_Cena_7, B_Cena_18'], T('18 lat to już 20 zł.', '18 already costs 20 zł.')),
        FILL(2, T('Uzupełnij test błędnego wieku – najmniejsza wartość niepoprawna.', 'Complete the invalid age test – the closest invalid value.'), BT([['Cena_TuzPonizej0_Rzuca', '@THROW(Bilet::cena(___), invalid_argument);']]), ['-1'], T('−1 to wartość brzegowa klasy „wiek ujemny”.', '−1 is the boundary value of the “negative age” class.')),
        QZ(2, T('Test sprawdza tylko wiek 40 (20 zł). Który błąd przeoczy?', 'A test checks only age 40 (20 zł). Which bug will it miss?'), [T('<code>wiek &lt; 18</code> zamiast <code>wiek &lt;= 17</code> nic nie zmienia, ale <code>wiek &lt; 64</code> zamiast <code>&lt;= 64</code> – tak', '<code>wiek &lt; 18</code> instead of <code>wiek &lt;= 17</code> changes nothing, but <code>wiek &lt; 64</code> instead of <code>&lt;= 64</code> – yes'), T('Żadnego', 'None'), T('Zmianę ceny 20 na 21', 'Changing the price 20 to 21'), T('Usunięcie całej funkcji', 'Removing the whole function')], T('Przedstawiciel z środka przedziału nie widzi przesunięć granic.', 'A representative from the middle of a range does not see shifted boundaries.')),
        TESTS(3, T('Napisz komplet testów brzegowych <code>Bilet::cena</code>: −1 (wyjątek), 0, 6, 7, 17, 18, 64, 65.', 'Write the full set of boundary tests of <code>Bilet::cena</code>: −1 (exception), 0, 6, 7, 17, 18, 64, 65.'), { 'Bilet.h': WIEK }, 'BiletTest.cpp', UT('BiletTest', [['Cena_Granice', '\n']], { hdrs: ['Bilet.h'] }),
          UT('BiletTest', [['Cena_Granice', '@THROW(Bilet::cena(-1), invalid_argument);\n@EQ(0, Bilet::cena(0));\n@EQ(0, Bilet::cena(6));\n@EQ(10, Bilet::cena(7));\n@EQ(10, Bilet::cena(17));\n@EQ(20, Bilet::cena(18));\n@EQ(20, Bilet::cena(64));\n@EQ(12, Bilet::cena(65));']], { hdrs: ['Bilet.h'] }),
          [[T('wiek &lt;= 0 rzuca', 'age &lt;= 0 throws'), 'if (wiek < 0)', 'if (wiek <= 0)'], [T('próg 5', 'threshold 5'), 'if (wiek <= 6)', 'if (wiek <= 5)'], [T('próg 7', 'threshold 7'), 'if (wiek <= 6)', 'if (wiek <= 7)'], [T('próg 16', 'threshold 16'), 'if (wiek <= 17)', 'if (wiek <= 16)'], [T('próg 18', 'threshold 18'), 'if (wiek <= 17)', 'if (wiek <= 18)'], [T('próg 65', 'threshold 65'), 'if (wiek <= 64)', 'if (wiek <= 65)']],
          T('Dla każdego progu dwie wartości: ostatnia przed i pierwsza po. Wyjątek sprawdź asercją wyjątku.', 'For each threshold two values: the last before and the first after. Check the exception with an exception assertion.')),
        QZ(3, T('Dla przedziału 7–17 ile wartości brzegowych ma sens testować?', 'For the range 7–17 how many boundary values make sense to test?'), [T('4: 6, 7, 17, 18', '4: 6, 7, 17, 18'), T('11 – każdą wartość', '11 – every value'), T('1: środek', '1: the middle'), T('2: 7 i 17', '2: 7 and 17')], T('Po obu stronach obu granic: 6|7 i 17|18.', 'Both sides of both boundaries: 6|7 and 17|18.')),
        RES(3, BT([['Duzo', 'for (int w = 18; w <= 64; w++)\n{\n    @EQ(20, Bilet::cena(w));\n}'], ['Senior', 'for (int w = 65; w <= 120; w++)\n{\n    @EQ(12, Bilet::cena(w));\n}']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Pętla sprawdza całą klasę – wszystkie wartości dają oczekiwaną cenę.', 'The loop checks the whole class – all values give the expected price.')),
      ],
    },
    {
      id: 'cpp-przedzialy', title: T('Wiele przedziałów: progi ocen', 'Many intervals: grade thresholds'),
      theory: T(`<p>Funkcja z wieloma progami ma wiele granic. Każdy próg testujemy parą wartości (tuż przed / na progu), a dodatkowo <b>krańce dziedziny</b> (0 i 100) i wartości spoza niej (−1, 101).</p>
${PRE(PROGI)}
${TABLE(['granica', 'testy'], [['dół dziedziny', '−1 (wyjątek), 0 (1)'], ['1 | 2', '39 → 1, 40 → 2'], ['2 | 3', '54 → 2, 55 → 3'], ['3 | 4', '69 → 3, 70 → 4'], ['4 | 5', '84 → 4, 85 → 5'], ['5 | 6', '94 → 5, 95 → 6'], ['góra dziedziny', '100 (6), 101 (wyjątek)']])}`,
      `<p>A function with many thresholds has many boundaries. Each threshold is tested with a pair of values (just before / on it), plus the <b>ends of the domain</b> (0 and 100) and values outside it (−1, 101).</p>
${PRE(PROGI)}
${TABLE(['boundary', 'tests'], [['domain bottom', '−1 (exception), 0 (1)'], ['1 | 2', '39 → 1, 40 → 2'], ['2 | 3', '54 → 2, 55 → 3'], ['3 | 4', '69 → 3, 70 → 4'], ['4 | 5', '84 → 4, 85 → 5'], ['5 | 6', '94 → 5, 95 → 6'], ['domain top', '100 (6), 101 (exception)']])}`),
      ex: [EX(PR([['Ocena_39_i_40', '@EQ(1, Sprawdzian::ocena(39));\n@EQ(2, Sprawdzian::ocena(40));'], ['Ocena_101_Rzuca', '@THROW(Sprawdzian::ocena(101), out_of_range);']]), T('Granica 1/2 i wartość spoza dziedziny.', 'The 1/2 boundary and a value outside the domain.'))],
      tasks: [
        QZ(1, T('Jaką ocenę daje 70 punktów?', 'Which grade do 70 points give?'), ['4', '3', '5', '2'], T('70–84 to ocena 4.', '70–84 is grade 4.')),
        QZ(1, T('Co się stanie dla 101 punktów?', 'What happens for 101 points?'), [T('Wyjątek out_of_range', 'An out_of_range exception'), T('Ocena 6', 'Grade 6'), T('Ocena 1', 'Grade 1'), T('Zwróci 0', 'It returns 0')], T('Punkty spoza 0–100 są odrzucane wyjątkiem.', 'Points outside 0–100 are rejected with an exception.')),
        RES(1, PR([['P54', '@EQ(2, Sprawdzian::ocena(54));'], ['P55', '@EQ(3, Sprawdzian::ocena(55));'], ['P95', '@EQ(5, Sprawdzian::ocena(95));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('95 punktów to już 6.', '95 points is already a 6.')),
        FILL(1, T('Uzupełnij punkty: ostatnia wartość dla oceny 5.', 'Complete the points: the last value for grade 5.'), PR([['Ocena_Ostatnia5', '@EQ(5, Sprawdzian::ocena(___));']]), ['94'], T('85–94 to ocena 5; 95 to już 6.', '85–94 is grade 5; 95 is already 6.')),
        OUT(1, { 'Sprawdzian.h': PROGI, 'main.cpp': MAINC('for (int p : { 0, 39, 40, 100 })\n{\n    cout << Sprawdzian::ocena(p);\n}\ncout << endl;', { hdrs: ['Sprawdzian.h'] }) }, ['1126', '1226', '1116', '0126'], T('0 i 39 → 1, 40 → 2, 100 → 6.', '0 and 39 → 1, 40 → 2, 100 → 6.'), { main: 'main.cpp' }),
        BUG(2, { 'Sprawdzian.h': PROGI.replace('if (punkty >= 85) return 5;', 'if (punkty > 85) return 5;'), 'SprawdzianTest.cpp': UT('SprawdzianTest', [['Ocena_85_Zwraca5', '@EQ(5, Sprawdzian::ocena(85));'], ['Ocena_90_Zwraca5', '@EQ(5, Sprawdzian::ocena(90));']], { hdrs: ['Sprawdzian.h'] }) }, 'if (punkty > 85) return 5;', 'if (punkty >= 85) return 5;', T('85 punktów to już piątka – próg z <code>&gt;=</code>.', '85 points is already a 5 – the threshold with <code>&gt;=</code>.'), { noerr: true, file: 'Sprawdzian.h' }),
        TESTS(2, T('Napisz testy granic 2|3 i 3|4: 54, 55, 69, 70.', 'Write tests of the 2|3 and 3|4 boundaries: 54, 55, 69, 70.'), { 'Sprawdzian.h': PROGI }, 'SprawdzianTest.cpp', UT('SprawdzianTest', [['Ocena_Granica2i3', '\n'], ['Ocena_Granica3i4', '\n']], { hdrs: ['Sprawdzian.h'] }),
          UT('SprawdzianTest', [['Ocena_Granica2i3', '@EQ(2, Sprawdzian::ocena(54));\n@EQ(3, Sprawdzian::ocena(55));'], ['Ocena_Granica3i4', '@EQ(3, Sprawdzian::ocena(69));\n@EQ(4, Sprawdzian::ocena(70));']], { hdrs: ['Sprawdzian.h'] }),
          [[T('próg 56', 'threshold 56'), 'if (punkty >= 55) return 3;', 'if (punkty >= 56) return 3;'], [T('próg 54', 'threshold 54'), 'if (punkty >= 55) return 3;', 'if (punkty >= 54) return 3;'], [T('próg 71', 'threshold 71'), 'if (punkty >= 70) return 4;', 'if (punkty >= 71) return 4;'], [T('próg 69', 'threshold 69'), 'if (punkty >= 70) return 4;', 'if (punkty >= 69) return 4;']],
          T('Każda granica parą wartości – po jednej z każdej strony.', 'Each boundary with a pair of values – one on each side.'), { min: 2 }),
        WHICH(2, PR([['A_Zero', '@EQ(1, Sprawdzian::ocena(0));'], ['B_Sto', '@EQ(6, Sprawdzian::ocena(100));'], ['C_Minus', '@THROW(Sprawdzian::ocena(-1), out_of_range);'], ['D_Sto1', '@EQ(6, Sprawdzian::ocena(101));']]), ['D_Sto1', '—', 'C_Minus', 'B_Sto, D_Sto1'], T('101 rzuca wyjątek, więc D_Sto1 kończy się błędem – nie dostaje 6.', '101 throws an exception, so D_Sto1 ends with an error – it does not get a 6.')),
        FILL(2, T('Uzupełnij warunek dziedziny.', 'Complete the domain condition.'), { 'Sprawdzian.h': PROGI.replace('if (punkty < 0 || punkty > 100)', 'if (punkty < 0 ___ punkty > 100)'), 'SprawdzianTest.cpp': UT('SprawdzianTest', [['Minus', '@THROW(Sprawdzian::ocena(-1), out_of_range);'], ['Ponad', '@THROW(Sprawdzian::ocena(101), out_of_range);'], ['Sto', '@EQ(6, Sprawdzian::ocena(100));']], { hdrs: ['Sprawdzian.h'] }) }, ['||'], T('Błąd, gdy za mało <b>lub</b> za dużo – operator <code>||</code>.', 'An error when too few <b>or</b> too many – the <code>||</code> operator.')),
        QZ(2, T('Ile wartości brzegowych (razem z −1 i 101) wymaga funkcja <code>ocena</code>?', 'How many boundary values (including −1 and 101) does <code>ocena</code> need?'), ['14', '6', '101', '7'], T('Krańce: −1, 0, 100, 101 i po 2 na 5 progów = 4 + 10 = 14.', 'Ends: −1, 0, 100, 101 and 2 for each of the 5 thresholds = 4 + 10 = 14.')),
        TESTS(3, T('Napisz testy krańców dziedziny: −1 i 101 (wyjątek out_of_range), 0 (ocena 1) i 100 (ocena 6).', 'Write tests of the domain ends: −1 and 101 (out_of_range), 0 (grade 1) and 100 (grade 6).'), { 'Sprawdzian.h': PROGI }, 'SprawdzianTest.cpp', UT('SprawdzianTest', [['Ocena_KranceDziedziny', '\n']], { hdrs: ['Sprawdzian.h'] }),
          UT('SprawdzianTest', [['Ocena_KranceDziedziny', '@THROW(Sprawdzian::ocena(-1), out_of_range);\n@THROW(Sprawdzian::ocena(101), out_of_range);\n@EQ(1, Sprawdzian::ocena(0));\n@EQ(6, Sprawdzian::ocena(100));']], { hdrs: ['Sprawdzian.h'] }),
          [[T('0 odrzucane', '0 rejected'), 'if (punkty < 0 || punkty > 100)', 'if (punkty <= 0 || punkty > 100)'], [T('100 odrzucane', '100 rejected'), 'if (punkty < 0 || punkty > 100)', 'if (punkty < 0 || punkty >= 100)'], [T('101 akceptowane', '101 accepted'), 'if (punkty < 0 || punkty > 100)', 'if (punkty < 0 || punkty > 101)']],
          T('Cztery wartości na krańcach – dwie poprawne, dwie błędne.', 'Four values at the ends – two valid, two invalid.')),
        RES(3, PR([['Monotonicznosc', 'for (int p = 1; p <= 100; p++)\n{\n    @TRUE(Sprawdzian::ocena(p) >= Sprawdzian::ocena(p - 1));\n}'], ['Zakres', 'for (int p = 0; p <= 100; p++)\n{\n    int o = Sprawdzian::ocena(p);\n    @TRUE(o >= 1 && o <= 6);\n}']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Testy własności: ocena nigdy nie maleje i zawsze jest w skali 1–6.', 'Property tests: the grade never decreases and is always in the 1–6 scale.')),
        IMPL(3, T('Testy są gotowe. Dopisz <code>static bool zaliczony(int punkty)</code> w klasie <code>Sprawdzian</code> – zaliczenie od 40 punktów (punkty 0–100).', 'The tests are ready. Add <code>static bool zaliczony(int punkty)</code> to the <code>Sprawdzian</code> class – a pass from 40 points (points 0–100).'), { 'SprawdzianTest.cpp': UT('SprawdzianTest', [['Zaliczony_39', '@FALSE(Sprawdzian::zaliczony(39));'], ['Zaliczony_40', '@TRUE(Sprawdzian::zaliczony(40));'], ['Zaliczony_100', '@TRUE(Sprawdzian::zaliczony(100));']], { hdrs: ['Sprawdzian.h'] }) }, 'Sprawdzian.h', HDR('class Sprawdzian\n{\npublic:\n};'), HDR('class Sprawdzian\n{\npublic:\n    static bool zaliczony(int punkty)\n    {\n        return punkty >= 40;\n    }\n};'), T('<code>return punkty &gt;= 40;</code>', '<code>return punkty &gt;= 40;</code>')),
      ],
    },
    {
      id: 'cpp-kwoty', title: T('Progi kwotowe: 99,99 / 100,00 / 100,01', 'Money thresholds: 99.99 / 100.00 / 100.01'),
      theory: T(`<p>Pieniądze najbezpieczniej liczyć w <b>groszach</b> (<code>int</code>) – bez błędów zaokrągleń <code>double</code>. Wartości brzegowe progu 100 zł to wtedy 9999, 10000 i 10001 groszy.</p>
${PRE(RABAT)}
${TABLE(['kwota', 'grosze', 'do zapłaty'], [['99,99 zł', '9999', '9999'], ['100,00 zł', '10000', '9000 (−10%)'], ['100,01 zł', '10001', '9000 (dzielenie całkowite obcina)'], ['499,99 zł', '49999', '44999'], ['500,00 zł', '50000', '40000 (−20%)']])}
${TIP('Uwaga na kolejność działań: <code>grosze * 90 / 100</code> najpierw mnoży, potem dzieli (obcina grosze ułamkowe). <code>grosze / 100 * 90</code> zgubiłoby całe grosze!')}`,
      `<p>Money is safest in <b>grosze</b> (<code>int</code>) – no <code>double</code> rounding errors. The boundary values of the 100 zł threshold are then 9999, 10000 and 10001 grosze.</p>
${PRE(RABAT)}
${TABLE(['amount', 'grosze', 'to pay'], [['99.99 zł', '9999', '9999'], ['100.00 zł', '10000', '9000 (−10%)'], ['100.01 zł', '10001', '9000 (integer division truncates)'], ['499.99 zł', '49999', '44999'], ['500.00 zł', '50000', '40000 (−20%)']])}
${TIP('Watch the operation order: <code>grosze * 90 / 100</code> multiplies first, then divides (dropping fractional grosze). <code>grosze / 100 * 90</code> would lose whole grosze!')}`),
      ex: [EX(RB([['DoZaplaty_9999_BezRabatu', '@EQ(9999, Sklep::doZaplaty(9999));'], ['DoZaplaty_10000_Rabat10', '@EQ(9000, Sklep::doZaplaty(10000));'], ['DoZaplaty_50000_Rabat20', '@EQ(40000, Sklep::doZaplaty(50000));']]), T('Wartości brzegowe progów w groszach.', 'Threshold boundary values in grosze.'))],
      tasks: [
        QZ(1, T('Dlaczego kwoty liczymy w groszach typu <code>int</code>?', 'Why do we compute amounts in grosze as <code>int</code>?'), [T('Żeby uniknąć błędów zaokrągleń double', 'To avoid double rounding errors'), T('Bo int jest dłuższy', 'Because int is longer'), T('Bo nie da się dzielić double', 'Because doubles cannot be divided'), T('Tak każe kompilator', 'The compiler demands it')], T('Liczby całkowite są dokładne – 0,10 zł + 0,20 zł to dokładnie 30 groszy.', 'Integers are exact – 0.10 zł + 0.20 zł is exactly 30 grosze.')),
        QZ(1, T('Ile groszy to 100,01 zł?', 'How many grosze is 100.01 zł?'), ['10001', '1001', '100010', '10010'], T('100 zł = 10000 gr, plus 1 gr.', '100 zł = 10000 gr, plus 1 gr.')),
        RES(1, RB([['A', '@EQ(9999, Sklep::doZaplaty(9999));'], ['B', '@EQ(9000, Sklep::doZaplaty(10000));'], ['C', '@EQ(9001, Sklep::doZaplaty(10001));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('10001 × 90 / 100 = 9000 (dzielenie całkowite obcina 0,9 grosza).', '10001 × 90 / 100 = 9000 (integer division drops 0.9 grosz).')),
        FILL(1, T('Uzupełnij kwotę tuż poniżej progu 500 zł.', 'Complete the amount just below the 500 zł threshold.'), RB([['TuzPonizej500', '@EQ(44999, Sklep::doZaplaty(___));']]), ['49999'], T('499,99 zł = 49999 gr; rabat 10% → 44999.', '499.99 zł = 49999 gr; 10% off → 44999.')),
        OUT(1, { 'Sklep.h': RABAT, 'main.cpp': MAINC('int g = Sklep::doZaplaty(12345);\ncout << g / 100 << "," << g % 100 << " zl" << endl;', { hdrs: ['Sklep.h'] }) }, ['111,10 zl', '123,45 zl', '111,1 zl', '12345,0 zl'], T('12345 × 90 / 100 = 11110 gr = 111 zł i 10 gr.', '12345 × 90 / 100 = 11110 gr = 111 zł and 10 gr.'), { main: 'main.cpp' }),
        BUG(2, { 'Sklep.h': RABAT.replace('if (grosze >= 10000)', 'if (grosze > 10000)'), 'SklepTest.cpp': UT('SklepTest', [['DoZaplaty_10000', '@EQ(9000, Sklep::doZaplaty(10000));'], ['DoZaplaty_20000', '@EQ(18000, Sklep::doZaplaty(20000));']], { hdrs: ['Sklep.h'] }) }, 'if (grosze > 10000)', 'if (grosze >= 10000)', T('Rabat „od 100 zł” obejmuje dokładnie 100,00 zł – warunek <code>&gt;=</code>.', 'A discount “from 100 zł” includes exactly 100.00 zł – the <code>&gt;=</code> condition.'), { noerr: true, file: 'Sklep.h' }),
        TESTS(2, T('Napisz testy progu 100 zł: 9999 gr (bez rabatu), 10000 gr (9000).', 'Write tests of the 100 zł threshold: 9999 gr (no discount), 10000 gr (9000).'), { 'Sklep.h': RABAT }, 'SklepTest.cpp', UT('SklepTest', [['DoZaplaty_9999', '\n'], ['DoZaplaty_10000', '\n']], { hdrs: ['Sklep.h'] }),
          UT('SklepTest', [['DoZaplaty_9999', '@EQ(9999, Sklep::doZaplaty(9999));'], ['DoZaplaty_10000', '@EQ(9000, Sklep::doZaplaty(10000));']], { hdrs: ['Sklep.h'] }),
          [[T('próg &gt; 10000', 'threshold &gt; 10000'), 'if (grosze >= 10000)', 'if (grosze > 10000)'], [T('próg &gt;= 9999', 'threshold &gt;= 9999'), 'if (grosze >= 10000)', 'if (grosze >= 9999)']],
          T('9999 i 10000 to dwie strony progu.', '9999 and 10000 are the two sides of the threshold.'), { min: 2 }),
        WHICH(2, RB([['A_Zero', '@EQ(0, Sklep::doZaplaty(0));'], ['B_500', '@EQ(45000, Sklep::doZaplaty(50000));'], ['C_1', '@EQ(1, Sklep::doZaplaty(1));']]), ['B_500', '—', 'A_Zero', 'A_Zero, B_500'], T('Od 500 zł rabat to 20% → 40000, a nie 45000.', 'From 500 zł the discount is 20% → 40000, not 45000.')),
        FILL(2, T('Uzupełnij wyliczenie rabatu 10% tak, żeby nie gubić groszy.', 'Complete the 10% discount without losing grosze.'), { 'Sklep.h': RABAT.replace('return grosze * 90 / 100;', 'return ___;'), 'SklepTest.cpp': UT('SklepTest', [['DoZaplaty_12345', '@EQ(11110, Sklep::doZaplaty(12345));'], ['DoZaplaty_10000', '@EQ(9000, Sklep::doZaplaty(10000));']], { hdrs: ['Sklep.h'] }) }, [['grosze * 90 / 100', 'grosze*90/100', '90 * grosze / 100']], T('Najpierw mnożenie, potem dzielenie – <code>grosze / 100 * 90</code> zgubiłoby 45 gr.', 'Multiplication first, then division – <code>grosze / 100 * 90</code> would lose 45 gr.')),
        QZ(2, T('Ile wynosi <code>12345 / 100 * 90</code> w C++ (typ int)?', 'What is <code>12345 / 100 * 90</code> in C++ (int)?'), ['11070', '11110', '11110.5', '111'], T('12345 / 100 = 123 (obcięte), × 90 = 11070 – zgubione 40 groszy.', '12345 / 100 = 123 (truncated), × 90 = 11070 – 40 grosze lost.')),
        TESTS(3, T('Napisz test, który wykryje wersję <code>grosze / 100 * 90</code> (użyj kwoty z groszami, np. 12345).', 'Write a test that catches the <code>grosze / 100 * 90</code> version (use an amount with grosze, e.g. 12345).'), { 'Sklep.h': RABAT }, 'SklepTest.cpp', UT('SklepTest', [['DoZaplaty_ZGroszami', '\n']], { hdrs: ['Sklep.h'] }),
          UT('SklepTest', [['DoZaplaty_ZGroszami', '@EQ(11110, Sklep::doZaplaty(12345));']], { hdrs: ['Sklep.h'] }),
          [[T('najpierw dzielenie', 'division first'), 'return grosze * 90 / 100;', 'return grosze / 100 * 90;']],
          T('Pełne złote (np. 10000) tego nie wykryją – potrzebna kwota z groszami.', 'Whole złoty (e.g. 10000) will not catch it – you need an amount with grosze.')),
        RES(3, RB([['Granica500', '@EQ(44999, Sklep::doZaplaty(49999));\n@EQ(40000, Sklep::doZaplaty(50000));'], ['Granica500_01', '@EQ(40000, Sklep::doZaplaty(50001));']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('50001 × 80 / 100 = 40000 (obcięte 0,8 gr) – obie asercje się zgadzają.', '50001 × 80 / 100 = 40000 (0.8 gr truncated) – both assertions match.')),
        QZ(3, T('Sklep zmienia regułę: rabat 10% „powyżej 100 zł”. Które testy z poprzedniej wersji zmienią wynik?', 'The shop changes the rule: 10% off “above 100 zł”. Which tests of the previous version change their result?'), [T('Tylko test dokładnie 10000 groszy', 'Only the test of exactly 10000 grosze'), T('Wszystkie', 'All of them'), T('Test 9999 groszy', 'The 9999-grosze test'), T('Żaden', 'None')], T('„Powyżej” wyklucza samą granicę – zmienia się wyłącznie przypadek 100,00 zł. Dlatego granicę trzeba testować dokładnie na progu.', '“Above” excludes the boundary itself – only the 100.00 zł case changes. That is why the boundary must be tested exactly on the threshold.')),
        IMPL(3, T('Testy są gotowe. Dopisz <code>static std::string zlote(int grosze)</code> w klasie <code>Sklep</code> – zapis "123,45" (zawsze dwie cyfry groszy).', 'The tests are ready. Add <code>static std::string zlote(int grosze)</code> to the <code>Sklep</code> class – the format "123,45" (always two digits of grosze).'), { 'SklepTest.cpp': UT('SklepTest', [['Zlote_12345', '@EQ("123,45", Sklep::zlote(12345));'], ['Zlote_1005', '@EQ("10,05", Sklep::zlote(1005));'], ['Zlote_7', '@EQ("0,07", Sklep::zlote(7));']], { hdrs: ['Sklep.h'] }) }, 'Sklep.h', HDR('class Sklep\n{\npublic:\n};', { inc: ['string'] }), HDR('class Sklep\n{\npublic:\n    static std::string zlote(int grosze)\n    {\n        int gr = grosze % 100;\n        return std::to_string(grosze / 100) + "," + (gr < 10 ? "0" : "") + std::to_string(gr);\n    }\n};'), T('Złote to <code>grosze / 100</code>, grosze – <code>grosze % 100</code>; gdy grosze &lt; 10, dopisz zero z przodu.', 'Złoty are <code>grosze / 100</code>, grosze – <code>grosze % 100</code>; when grosze &lt; 10, add a leading zero.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('brzegowe', 0, [
  TESTS(1, T('Napisz testy granicy 6|7 lat: 6 → 0 zł, 7 → 10 zł.', 'Write tests of the 6|7 boundary: 6 → 0 zł, 7 → 10 zł.'), { 'Bilet.h': WIEK }, 'BiletTest.cpp', UT('BiletTest', [['Cena_6_Zwraca0', '\n'], ['Cena_7_Zwraca10', '\n']], { hdrs: ['Bilet.h'] }),
    UT('BiletTest', [['Cena_6_Zwraca0', '@EQ(0, Bilet::cena(6));'], ['Cena_7_Zwraca10', '@EQ(10, Bilet::cena(7));']], { hdrs: ['Bilet.h'] }),
    [[T('&lt; zamiast &lt;=', '&lt; instead of &lt;='), 'if (wiek <= 6)', 'if (wiek < 6)'], [T('granica przesunięta na 7', 'the boundary moved to 7'), 'if (wiek <= 6)', 'if (wiek <= 7)']],
    T('Dwie wartości po obu stronach granicy: ostatnia „darmowa” i pierwsza płatna.', 'Two values on both sides of the boundary: the last “free” one and the first paid one.'), { min: 2 }),
  TESTS(2, T('Napisz testy granicy pełnoletności 17|18: 17 → 10 zł, 18 → 20 zł.', 'Write tests of the 17|18 adulthood boundary: 17 → 10 zł, 18 → 20 zł.'), { 'Bilet.h': WIEK }, 'BiletTest.cpp', UT('BiletTest', [['Cena_17', '\n'], ['Cena_18', '\n']], { hdrs: ['Bilet.h'] }),
    UT('BiletTest', [['Cena_17', '@EQ(10, Bilet::cena(17));'], ['Cena_18', '@EQ(20, Bilet::cena(18));']], { hdrs: ['Bilet.h'] }),
    [[T('&lt; 17', '&lt; 17'), 'if (wiek <= 17)', 'if (wiek < 17)'], [T('&lt;= 18', '&lt;= 18'), 'if (wiek <= 17)', 'if (wiek <= 18)'], [T('młodzież płaci 12', 'youth pays 12'), 'return 10;', 'return 12;']],
    T('17 i 18 – para wartości brzegowych.', '17 and 18 – the boundary pair.'), { min: 2 }),
]);
MORE('brzegowe', 1, [
  TESTS(1, T('Napisz testy granicy ocen 5|6: 94 punkty → 5, 95 punktów → 6.', 'Write tests of the 5|6 grade boundary: 94 points → 5, 95 points → 6.'), { 'Sprawdzian.h': PROGI }, 'SprawdzianTest.cpp', UT('SprawdzianTest', [['Ocena_94_Zwraca5', '\n'], ['Ocena_95_Zwraca6', '\n']], { hdrs: ['Sprawdzian.h'] }),
    UT('SprawdzianTest', [['Ocena_94_Zwraca5', '@EQ(5, Sprawdzian::ocena(94));'], ['Ocena_95_Zwraca6', '@EQ(6, Sprawdzian::ocena(95));']], { hdrs: ['Sprawdzian.h'] }),
    [[T('&gt; 95', '&gt; 95'), 'if (punkty >= 95) return 6;', 'if (punkty > 95) return 6;'], [T('&gt;= 94', '&gt;= 94'), 'if (punkty >= 95) return 6;', 'if (punkty >= 94) return 6;']],
    T('94 i 95 – tuż przed progiem i na progu.', '94 and 95 – just before the threshold and on it.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Sprawdzian</code> funkcję <code>static int brakujeDoWyzszej(int punkty)</code> – ile punktów brakuje do następnej oceny (0 dla oceny 6).', 'The tests are ready. Add <code>static int brakujeDoWyzszej(int punkty)</code> to the <code>Sprawdzian</code> class – how many points are missing to the next grade (0 for grade 6).'), { 'SprawdzianTest.cpp': UT('SprawdzianTest', [['Brakuje_0_Zwraca40', '@EQ(40, Sprawdzian::brakujeDoWyzszej(0));'], ['Brakuje_54_Zwraca1', '@EQ(1, Sprawdzian::brakujeDoWyzszej(54));'], ['Brakuje_55_Zwraca15', '@EQ(15, Sprawdzian::brakujeDoWyzszej(55));'], ['Brakuje_94_Zwraca1', '@EQ(1, Sprawdzian::brakujeDoWyzszej(94));'], ['Brakuje_95_Zwraca0', '@EQ(0, Sprawdzian::brakujeDoWyzszej(95));'], ['Brakuje_100_Zwraca0', '@EQ(0, Sprawdzian::brakujeDoWyzszej(100));']], { hdrs: ['Sprawdzian.h'] }) }, 'Sprawdzian.h', PROGI.replace('\n};', '\n\n    // TODO: static int brakujeDoWyzszej(int punkty)\n};'), PROGI.replace('\n};', '\n\n    static int brakujeDoWyzszej(int punkty)\n    {\n        const int progi[5] = { 40, 55, 70, 85, 95 };\n        for (int i = 0; i < 5; i++)\n        {\n            if (punkty < progi[i])\n            {\n                return progi[i] - punkty;\n            }\n        }\n        return 0;\n    }\n};'), T('Tablica progów <code>{ 40, 55, 70, 85, 95 }</code>: znajdź pierwszy próg większy od punktów i zwróć różnicę; gdy żadnego nie ma – 0.', 'An array of thresholds <code>{ 40, 55, 70, 85, 95 }</code>: find the first threshold bigger than the points and return the difference; when there is none – 0.')),
]);
MORE('brzegowe', 2, [
  TESTS(2, T('Napisz testy progu 500 zł: 49999 gr (rabat 10% → 44999) i 50000 gr (rabat 20% → 40000).', 'Write tests of the 500 zł threshold: 49999 gr (10% off → 44999) and 50000 gr (20% off → 40000).'), { 'Sklep.h': RABAT }, 'SklepTest.cpp', UT('SklepTest', [['DoZaplaty_49999', '\n'], ['DoZaplaty_50000', '\n']], { hdrs: ['Sklep.h'] }),
    UT('SklepTest', [['DoZaplaty_49999', '@EQ(44999, Sklep::doZaplaty(49999));'], ['DoZaplaty_50000', '@EQ(40000, Sklep::doZaplaty(50000));']], { hdrs: ['Sklep.h'] }),
    [[T('&gt; 50000', '&gt; 50000'), 'if (grosze >= 50000)', 'if (grosze > 50000)'], [T('&gt;= 49999', '&gt;= 49999'), 'if (grosze >= 50000)', 'if (grosze >= 49999)'], [T('rabat 25%', '25% off'), 'return grosze * 80 / 100;', 'return grosze * 75 / 100;']],
    T('49999 · 90 / 100 = 44999 (dzielenie całkowite obcina ułamek), 50000 · 80 / 100 = 40000.', '49999 · 90 / 100 = 44999 (integer division cuts the fraction), 50000 · 80 / 100 = 40000.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Sklep</code> funkcję <code>static int brakujeDoRabatu(int grosze)</code> – ile groszy brakuje do następnego progu rabatu (0, gdy kwota ma już rabat 20%).', 'The tests are ready. Add <code>static int brakujeDoRabatu(int grosze)</code> to the <code>Sklep</code> class – how many grosze are missing to the next discount threshold (0 when the amount already has 20% off).'), { 'SklepTest.cpp': UT('SklepTest', [['Brakuje_0', '@EQ(10000, Sklep::brakujeDoRabatu(0));'], ['Brakuje_9999', '@EQ(1, Sklep::brakujeDoRabatu(9999));'], ['Brakuje_10000', '@EQ(40000, Sklep::brakujeDoRabatu(10000));'], ['Brakuje_49999', '@EQ(1, Sklep::brakujeDoRabatu(49999));'], ['Brakuje_50000', '@EQ(0, Sklep::brakujeDoRabatu(50000));']], { hdrs: ['Sklep.h'] }) }, 'Sklep.h', RABAT.replace('\n};', '\n\n    // TODO: static int brakujeDoRabatu(int grosze)\n};'), RABAT.replace('\n};', '\n\n    static int brakujeDoRabatu(int grosze)\n    {\n        if (grosze < 10000)\n        {\n            return 10000 - grosze;\n        }\n        if (grosze < 50000)\n        {\n            return 50000 - grosze;\n        }\n        return 0;\n    }\n};'), T('Dwa progi: poniżej 10000 → do 10000, poniżej 50000 → do 50000, inaczej 0. Uważaj na <code>&lt;</code> – na samym progu rabat już jest.', 'Two thresholds: below 10000 → up to 10000, below 50000 → up to 50000, otherwise 0. Watch the <code>&lt;</code> – on the threshold the discount already applies.')),
]);
