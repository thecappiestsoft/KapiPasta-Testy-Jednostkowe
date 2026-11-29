// Dział 4: Testowanie funkcji matematycznych – NWD/NWW, liczby pierwsze, silnia i Fibonacci (przepełnienie int)
const MAT = HDR(c`class Matematyka
{
public:
    static int nwd(int a, int b)
    {
        while (b != 0)
        {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static int nww(int a, int b)
    {
        return a / nwd(a, b) * b;
    }
};`);
const MT = (tests, o) => ({ 'Matematyka.h': MAT, 'MatematykaTest.cpp': UT('MatematykaTest', tests, Object.assign({ hdrs: ['Matematyka.h'] }, o)) });
const PIERW = HDR(c`class Liczby
{
public:
    static bool czyPierwsza(int n)
    {
        if (n < 2)
        {
            return false;
        }
        for (int d = 2; d * d <= n; d++)
        {
            if (n % d == 0)
            {
                return false;
            }
        }
        return true;
    }

    static bool czyDoskonala(int n)
    {
        int suma = 0;
        for (int d = 1; d < n; d++)
        {
            if (n % d == 0)
            {
                suma += d;
            }
        }
        return n > 1 && suma == n;
    }

    // sito Eratostenesa: liczby pierwsze od 2 do n
    static std::vector<int> sito(int n)
    {
        std::vector<bool> zlozona(n + 1, false);
        std::vector<int> wynik;
        for (int i = 2; i <= n; i++)
        {
            if (!zlozona[i])
            {
                wynik.push_back(i);
                for (int j = i * i; j <= n; j += i)
                {
                    zlozona[j] = true;
                }
            }
        }
        return wynik;
    }
};`);
const PT = (tests, o) => ({ 'Liczby.h': PIERW, 'LiczbyTest.cpp': UT('LiczbyTest', tests, Object.assign({ hdrs: ['Liczby.h'] }, o)) });
const SILNIA = HDR(c`class Ciagi
{
public:
    static long long silnia(int n)
    {
        long long wynik = 1;
        for (int i = 2; i <= n; i++)
        {
            wynik *= i;
        }
        return wynik;
    }

    static int silniaInt(int n)
    {
        int wynik = 1;
        for (int i = 2; i <= n; i++)
        {
            wynik *= i;
        }
        return wynik;
    }

    static long long fib(int n)
    {
        if (n <= 1)
        {
            return n;
        }
        long long a = 0, b = 1;
        for (int i = 2; i <= n; i++)
        {
            long long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
};`);
const ST = (tests, o) => ({ 'Ciagi.h': SILNIA, 'CiagiTest.cpp': UT('CiagiTest', tests, Object.assign({ hdrs: ['Ciagi.h'] }, o)) });

CH({
  id: 'matematyka',
  icon: { strazak: '🧮', fotograf: '📐', nauczyciel: '➗' },
  name: { neutral: T('Funkcje matematyczne', 'Math functions'), strazak: T('Obliczenia na akcji', 'Calculations on duty'), fotograf: T('Matematyka kadru', 'The maths of framing'), nauczyciel: T('Zadania z matematyki', 'Maths exercises') },
  topic: T('NWD i NWW (Euklides), liczby pierwsze i doskonałe, sito Eratostenesa, silnia i Fibonacci, przepełnienie int', 'GCD and LCM (Euclid), prime and perfect numbers, the sieve of Eratosthenes, factorial and Fibonacci, int overflow'),
  outcomes: T('Testuje algorytmy matematyczne dla typowych danych, przypadków szczególnych (0, 1, liczby ujemne) i granic typu int.', 'Tests maths algorithms for typical data, special cases (0, 1, negative numbers) and the limits of int.'),
  lessons: [
    {
      id: 'cpp-nwd', title: T('NWD i NWW – algorytm Euklidesa', 'GCD and LCM – Euclid\'s algorithm'),
      theory: T(`<p>Algorytm Euklidesa: dopóki <code>b != 0</code>, zamieniamy parę <code>(a, b)</code> na <code>(b, a % b)</code>. Wynik to ostatnie niezerowe <code>a</code>. NWW liczymy z NWD: <code>a / nwd(a, b) * b</code> (najpierw dzielenie – mniejsze ryzyko przepełnienia).</p>
${PRE(MAT)}
${TABLE(['przypadek', 'przykład', 'oczekiwane'], [
  ['typowy', '<code>nwd(12, 18)</code>', '6'],
  ['liczby względnie pierwsze', '<code>nwd(7, 9)</code>', '1'],
  ['jedna liczba dzieli drugą', '<code>nwd(5, 20)</code>', '5'],
  ['zero', '<code>nwd(8, 0)</code>', '8'],
  ['kolejność argumentów', '<code>nwd(18, 12)</code> = <code>nwd(12, 18)</code>', '6'],
])}`,
      `<p>Euclid's algorithm: while <code>b != 0</code>, replace the pair <code>(a, b)</code> with <code>(b, a % b)</code>. The result is the last non-zero <code>a</code>. The LCM comes from the GCD: <code>a / nwd(a, b) * b</code> (division first – less risk of overflow).</p>
${PRE(MAT)}
${TABLE(['case', 'example', 'expected'], [
  ['typical', '<code>nwd(12, 18)</code>', '6'],
  ['coprime numbers', '<code>nwd(7, 9)</code>', '1'],
  ['one number divides the other', '<code>nwd(5, 20)</code>', '5'],
  ['zero', '<code>nwd(8, 0)</code>', '8'],
  ['argument order', '<code>nwd(18, 12)</code> = <code>nwd(12, 18)</code>', '6'],
])}`),
      ex: [EX(MT([['Nwd_12i18_Zwraca6', '@EQ(6, Matematyka::nwd(12, 18));'], ['Nww_4i6_Zwraca12', '@EQ(12, Matematyka::nww(4, 6));']]), T('NWD i NWW dla typowych danych.', 'GCD and LCM for typical data.'))],
      tasks: [
        QZ(1, T('Ile wynosi <code>nwd(12, 18)</code>?', 'What is <code>nwd(12, 18)</code>?'), ['6', '3', '36', '2'], T('Największy wspólny dzielnik 12 i 18 to 6.', 'The greatest common divisor of 12 and 18 is 6.')),
        QZ(1, T('Ile wynosi <code>nww(4, 6)</code>?', 'What is <code>nww(4, 6)</code>?'), ['12', '24', '2', '10'], T('Najmniejsza wspólna wielokrotność 4 i 6 to 12.', 'The least common multiple of 4 and 6 is 12.')),
        FILL(1, T('Uzupełnij oczekiwany wynik dla liczb względnie pierwszych.', 'Complete the expected result for coprime numbers.'), MT([['Nwd_7i9_Zwraca1', '@EQ(___, Matematyka::nwd(7, 9));']]), ['1'], T('7 i 9 nie mają wspólnych dzielników poza 1.', '7 and 9 have no common divisors except 1.')),
        RES(1, MT([['Nwd_5i20', '@EQ(5, Matematyka::nwd(5, 20));'], ['Nwd_8i0', '@EQ(8, Matematyka::nwd(8, 0));'], ['Nwd_18i12', '@EQ(6, Matematyka::nwd(18, 12));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie przypadki są poprawne: 5 dzieli 20, nwd(8, 0) = 8, kolejność nie ma znaczenia.', 'All cases are correct: 5 divides 20, nwd(8, 0) = 8, the order does not matter.')),
        OUT(1, { 'Matematyka.h': MAT, 'main.cpp': MAINC('cout << Matematyka::nwd(24, 36) << " " << Matematyka::nww(3, 5) << endl;', { hdrs: ['Matematyka.h'] }) }, ['12 15', '12 8', '6 15', '24 15'], T('nwd(24, 36) = 12, nww(3, 5) = 15.', 'nwd(24, 36) = 12, nww(3, 5) = 15.'), { main: 'main.cpp' }),
        WHICH(2, MT([['Nww_3i5', '@EQ(15, Matematyka::nww(3, 5));'], ['Nww_6i8', '@EQ(48, Matematyka::nww(6, 8));'], ['Nww_7i7', '@EQ(7, Matematyka::nww(7, 7));']]), ['Nww_6i8', '—', 'Nww_7i7', 'Nww_3i5, Nww_6i8'], T('NWW(6, 8) = 24, a nie 48 (48 to iloczyn).', 'LCM(6, 8) = 24, not 48 (48 is the product).')),
        BUG(2, { 'Matematyka.h': MAT.replace('return a / nwd(a, b) * b;', 'return a * b;'), 'MatematykaTest.cpp': UT('MatematykaTest', [['Nww_4i6_Zwraca12', '@EQ(12, Matematyka::nww(4, 6));'], ['Nww_3i5_Zwraca15', '@EQ(15, Matematyka::nww(3, 5));']], { hdrs: ['Matematyka.h'] }) }, 'return a * b;', 'return a / nwd(a, b) * b;', T('Iloczyn to NWW tylko dla liczb względnie pierwszych (3 i 5). Dla 4 i 6 trzeba podzielić przez NWD.', 'The product is the LCM only for coprime numbers (3 and 5). For 4 and 6 you must divide by the GCD.'), { noerr: true, file: 'Matematyka.h' }),
        TESTS(2, T('Napisz testy <code>nwd</code>: typowy (12, 18), względnie pierwsze (7, 9) i z zerem (8, 0).', 'Write tests of <code>nwd</code>: typical (12, 18), coprime (7, 9) and with zero (8, 0).'), { 'Matematyka.h': MAT }, 'MatematykaTest.cpp', UT('MatematykaTest', [['Nwd_12i18_Zwraca6', '\n'], ['Nwd_7i9_Zwraca1', '\n'], ['Nwd_8i0_Zwraca8', '\n']], { hdrs: ['Matematyka.h'] }),
          UT('MatematykaTest', [['Nwd_12i18_Zwraca6', '@EQ(6, Matematyka::nwd(12, 18));'], ['Nwd_7i9_Zwraca1', '@EQ(1, Matematyka::nwd(7, 9));'], ['Nwd_8i0_Zwraca8', '@EQ(8, Matematyka::nwd(8, 0));']], { hdrs: ['Matematyka.h'] }),
          [[T('zwraca b zamiast a', 'returns b instead of a'), 'return a;\n    }\n\n    static int nww', 'return b;\n    }\n\n    static int nww'], [T('zwraca zawsze 1', 'always returns 1'), 'return a;\n    }\n\n    static int nww', 'return 1;\n    }\n\n    static int nww'], [T('pętla nie zamienia b', 'the loop does not update b'), '            b = r;\n', '            b = 0;\n']],
          T('Trzy przypadki z tabeli w teorii wykrywają wszystkie trzy błędne wersje.', 'The three cases from the theory table catch all three buggy versions.'), { min: 3 }),
        RES(2, MT([['Nwd_Ujemna', '@EQ(4, Matematyka::nwd(-8, 12));'], ['Nwd_0i0', '@EQ(1, Matematyka::nwd(0, 0));'], ['Nwd_1i99', '@EQ(1, Matematyka::nwd(1, 99));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('nwd(0, 0): pętla się nie wykona i funkcja zwróci 0, a nie 1. nwd(−8, 12) = 4 – kolejne reszty (−8, 4, 0) prowadzą do dodatniego wyniku.', 'nwd(0, 0): the loop does not run and the function returns 0, not 1. nwd(−8, 12) = 4 – the remainders (−8, 4, 0) lead to a positive result.')),
        FILL(2, T('Uzupełnij krok algorytmu Euklidesa.', 'Complete the step of Euclid\'s algorithm.'), { 'Matematyka.h': MAT.replace('int r = a % b;', 'int r = a ___ b;'), 'MatematykaTest.cpp': UT('MatematykaTest', [['Nwd_12i18_Zwraca6', '@EQ(6, Matematyka::nwd(12, 18));'], ['Nwd_7i9_Zwraca1', '@EQ(1, Matematyka::nwd(7, 9));']], { hdrs: ['Matematyka.h'] }) }, ['%'], T('Reszta z dzielenia: <code>a % b</code>.', 'The remainder: <code>a % b</code>.')),
        QZ(3, T('Dlaczego NWW liczy się jako <code>a / nwd(a, b) * b</code>, a nie <code>a * b / nwd(a, b)</code>?', 'Why is the LCM computed as <code>a / nwd(a, b) * b</code>, not <code>a * b / nwd(a, b)</code>?'), [T('Iloczyn a * b może przekroczyć zakres int, zanim podzielimy', 'The product a * b may exceed the int range before we divide'), T('Bo dzielenie jest szybsze', 'Because division is faster'), T('Bo kolejność działań w C++ jest odwrotna', 'Because the operation order in C++ is reversed'), T('Wynik byłby inny dla małych liczb', 'The result would differ for small numbers')], T('Dla dużych a i b iloczyn przepełnia int (np. 50000 × 60000) – wynik jest wtedy błędny.', 'For large a and b the product overflows int (e.g. 50000 × 60000) – the result is then wrong.')),
        TESTS(3, T('Napisz test, który wykryje wersję NWW liczoną jako <code>a * b / nwd(a, b)</code> – użyj dużych liczb (np. 50000 i 60000, NWW = 300000).', 'Write a test that catches the LCM version computed as <code>a * b / nwd(a, b)</code> – use large numbers (e.g. 50000 and 60000, LCM = 300000).'), { 'Matematyka.h': MAT }, 'MatematykaTest.cpp', UT('MatematykaTest', [['Nww_DuzeLiczby_BezPrzepelnienia', '\n']], { hdrs: ['Matematyka.h'] }),
          UT('MatematykaTest', [['Nww_DuzeLiczby_BezPrzepelnienia', '@EQ(300000, Matematyka::nww(50000, 60000));']], { hdrs: ['Matematyka.h'] }),
          [[T('najpierw mnożenie (przepełnienie)', 'multiplication first (overflow)'), 'return a / nwd(a, b) * b;', 'return a * b / nwd(a, b);']],
          T('50000 × 60000 = 3 000 000 000 &gt; 2 147 483 647 – w int to się przekręci.', '50000 × 60000 = 3 000 000 000 &gt; 2 147 483 647 – it wraps around in int.')),
        OUT(3, { 'main.cpp': MAINC('int a = 50000, b = 60000;\ncout << a * b << endl;') }, ['-1294967296', '3000000000', '0', '2147483647'], T('Przepełnienie int: 3 000 000 000 − 2³² = −1 294 967 296. Kompilator nie zgłasza błędu!', 'int overflow: 3 000 000 000 − 2³² = −1 294 967 296. The compiler reports no error!'), { main: 'main.cpp' }),
      ],
    },
    {
      id: 'cpp-pierwsze', title: T('Liczby pierwsze, doskonałe i sito', 'Prime and perfect numbers, the sieve'),
      theory: T(`<p>Funkcje logiczne testujemy dla obu odpowiedzi i dla <b>przypadków szczególnych</b>: 0, 1 (nie są pierwsze), 2 (najmniejsza pierwsza, jedyna parzysta), kwadraty liczb pierwszych (9, 25 – łapią błąd <code>d * d &lt; n</code>).</p>
${TABLE(['n', 'czyPierwsza', 'czyDoskonala'], [['0, 1', 'false', 'false'], ['2', 'true', 'false'], ['6', 'false', 'true (1 + 2 + 3)'], ['9', 'false (3 · 3)', 'false'], ['28', 'false', 'true']])}
<p>Wynik będący wektorem porównujemy w całości: ${F2('<code>Assert::IsTrue(oczekiwane == wynik)</code> (CppUnitTest nie umie wypisać vector)', '<code>EXPECT_EQ(oczekiwane, wynik)</code> – w komunikacie zobaczysz obie zawartości <code>{ 2, 3, 5 }</code>')}.</p>
${PRE(UT('LiczbyTest', [['Sito_10_ZwracaCztery', 'vector<int> oczekiwane = { 2, 3, 5, 7 };\nvector<int> wynik = Liczby::sito(10);\n@VEQ(oczekiwane, wynik);']], { hdrs: ['Liczby.h'] }))}`,
      `<p>Logical functions are tested for both answers and for <b>special cases</b>: 0, 1 (not prime), 2 (the smallest prime, the only even one), squares of primes (9, 25 – they catch the <code>d * d &lt; n</code> bug).</p>
${TABLE(['n', 'czyPierwsza', 'czyDoskonala'], [['0, 1', 'false', 'false'], ['2', 'true', 'false'], ['6', 'false', 'true (1 + 2 + 3)'], ['9', 'false (3 · 3)', 'false'], ['28', 'false', 'true']])}
<p>A vector result is compared as a whole: ${F2('<code>Assert::IsTrue(expected == result)</code> (CppUnitTest cannot print a vector)', '<code>EXPECT_EQ(expected, result)</code> – the message shows both contents <code>{ 2, 3, 5 }</code>')}.</p>
${PRE(UT('LiczbyTest', [['Sito_10_ZwracaCztery', 'vector<int> oczekiwane = { 2, 3, 5, 7 };\nvector<int> wynik = Liczby::sito(10);\n@VEQ(oczekiwane, wynik);']], { hdrs: ['Liczby.h'] }))}`),
      ex: [EX(PT([['CzyPierwsza_2', '@TRUE(Liczby::czyPierwsza(2));'], ['CzyPierwsza_9', '@FALSE(Liczby::czyPierwsza(9));'], ['CzyDoskonala_28', '@TRUE(Liczby::czyDoskonala(28));']]), T('Przypadki szczególne: 2, 9 (kwadrat) i liczba doskonała 28.', 'Special cases: 2, 9 (a square) and the perfect number 28.'))],
      tasks: [
        QZ(1, T('Która liczba <b>nie</b> jest pierwsza?', 'Which number is <b>not</b> prime?'), ['1', '2', '13', '17'], T('Liczba pierwsza ma dokładnie dwa dzielniki – 1 ma tylko jeden.', 'A prime has exactly two divisors – 1 has only one.')),
        QZ(1, T('Która liczba jest doskonała (równa sumie swoich dzielników mniejszych od niej)?', 'Which number is perfect (equal to the sum of its divisors smaller than itself)?'), ['6', '8', '12', '10'], T('1 + 2 + 3 = 6.', '1 + 2 + 3 = 6.')),
        RES(1, PT([['CzyPierwsza_13', '@TRUE(Liczby::czyPierwsza(13));'], ['CzyPierwsza_15', '@FALSE(Liczby::czyPierwsza(15));'], ['CzyPierwsza_1', '@TRUE(Liczby::czyPierwsza(1));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('1 nie jest pierwsza – trzeci test oczekuje błędnie true.', '1 is not prime – the third test wrongly expects true.')),
        FILL(1, T('Uzupełnij asercję: 28 jest liczbą doskonałą.', 'Complete the assertion: 28 is a perfect number.'), PT([['CzyDoskonala_28', F2('Assert::___(Liczby::czyDoskonala(28));', '___(Liczby::czyDoskonala(28));')]]), [F2('IsTrue', 'EXPECT_TRUE')], T('1 + 2 + 4 + 7 + 14 = 28 – oczekujemy true.', '1 + 2 + 4 + 7 + 14 = 28 – we expect true.')),
        OUT(1, { 'Liczby.h': PIERW, 'main.cpp': MAINC('for (int x : Liczby::sito(20))\n{\n    cout << x << " ";\n}\ncout << endl;', { hdrs: ['Liczby.h'] }) }, ['2 3 5 7 11 13 17 19', '1 2 3 5 7 11 13 17 19', '2 3 5 7 9 11 13 15 17 19', '3 5 7 11 13 17 19'], T('Liczby pierwsze do 20.', 'The primes up to 20.'), { main: 'main.cpp' }),
        BUG(2, { 'Liczby.h': PIERW.replace('for (int d = 2; d * d <= n; d++)', 'for (int d = 2; d * d < n; d++)'), 'LiczbyTest.cpp': UT('LiczbyTest', [['CzyPierwsza_7', '@TRUE(Liczby::czyPierwsza(7));'], ['CzyPierwsza_9', '@FALSE(Liczby::czyPierwsza(9));'], ['CzyPierwsza_25', '@FALSE(Liczby::czyPierwsza(25));']], { hdrs: ['Liczby.h'] }) }, 'for (int d = 2; d * d < n; d++)', 'for (int d = 2; d * d <= n; d++)', T('Dla 9 pętla kończy się na d = 2 (3 · 3 = 9 nie jest &lt; 9) i dzielnik 3 nie zostaje sprawdzony. Warunek musi być <code>&lt;=</code>.', 'For 9 the loop stops at d = 2 (3 · 3 = 9 is not &lt; 9) and the divisor 3 is never checked. The condition must be <code>&lt;=</code>.'), { noerr: true, file: 'Liczby.h' }),
        TESTS(2, T('Napisz testy <code>czyPierwsza</code> dla 2 (true), 1 (false) i 9 (false).', 'Write tests of <code>czyPierwsza</code> for 2 (true), 1 (false) and 9 (false).'), { 'Liczby.h': PIERW }, 'LiczbyTest.cpp', UT('LiczbyTest', [['CzyPierwsza_2', '\n'], ['CzyPierwsza_1', '\n'], ['CzyPierwsza_9', '\n']], { hdrs: ['Liczby.h'] }),
          UT('LiczbyTest', [['CzyPierwsza_2', '@TRUE(Liczby::czyPierwsza(2));'], ['CzyPierwsza_1', '@FALSE(Liczby::czyPierwsza(1));'], ['CzyPierwsza_9', '@FALSE(Liczby::czyPierwsza(9));']], { hdrs: ['Liczby.h'] }),
          [[T('d * d &lt; n (pomija kwadraty)', 'd * d &lt; n (misses squares)'), 'for (int d = 2; d * d <= n; d++)', 'for (int d = 2; d * d < n; d++)'], [T('1 uznane za pierwszą', '1 treated as prime'), 'if (n < 2)', 'if (n < 1)'], [T('pętla od 1', 'loop from 1'), 'for (int d = 2; d * d <= n; d++)', 'for (int d = 1; d * d <= n; d++)']],
          T('Każdy przypadek łapie inny błąd: 9 – warunek pętli, 1 – granica, 2 – start pętli od 1.', 'Each case catches a different bug: 9 – the loop condition, 1 – the boundary, 2 – the loop starting at 1.'), { min: 3 }),
        WHICH(2, PT([['Doskonala_6', '@TRUE(Liczby::czyDoskonala(6));'], ['Doskonala_1', '@TRUE(Liczby::czyDoskonala(1));'], ['Doskonala_12', '@FALSE(Liczby::czyDoskonala(12));']]), ['Doskonala_1', '—', 'Doskonala_12', 'Doskonala_1, Doskonala_6'], T('1 nie jest doskonała (warunek n &gt; 1). 12: 1 + 2 + 3 + 4 + 6 = 16 ≠ 12.', '1 is not perfect (the n &gt; 1 condition). 12: 1 + 2 + 3 + 4 + 6 = 16 ≠ 12.')),
        TESTS(2, T('Napisz test <code>sito(10)</code>: wynik to dokładnie {2, 3, 5, 7}.', 'Write a test of <code>sito(10)</code>: the result is exactly {2, 3, 5, 7}.'), { 'Liczby.h': PIERW }, 'LiczbyTest.cpp', UT('LiczbyTest', [['Sito_10', '\n']], { hdrs: ['Liczby.h'], inc: ['vector'], std: true }),
          UT('LiczbyTest', [['Sito_10', 'vector<int> oczekiwane = { 2, 3, 5, 7 };\n@VEQ(oczekiwane, Liczby::sito(10));']], { hdrs: ['Liczby.h'] }),
          [[T('sito pomija 2', 'the sieve skips 2'), 'for (int i = 2; i <= n; i++)', 'for (int i = 3; i <= n; i++)'], [T('sito bez ostatniej liczby (i &lt; n)', 'the sieve without the last number (i &lt; n)'), 'for (int i = 2; i <= n; i++)', 'for (int i = 2; i < n - 3; i++)'], [T('nie wykreśla wielokrotności', 'does not cross out multiples'), 'zlozona[j] = true;', 'zlozona[j] = false;']],
          T(`<code>vector&lt;int&gt; oczekiwane = { 2, 3, 5, 7 };</code> i <code>${F2('Assert::IsTrue(oczekiwane == Liczby::sito(10))', 'EXPECT_EQ(oczekiwane, Liczby::sito(10))')}</code>.`, `<code>vector&lt;int&gt; oczekiwane = { 2, 3, 5, 7 };</code> and <code>${F2('Assert::IsTrue(oczekiwane == Liczby::sito(10))', 'EXPECT_EQ(oczekiwane, Liczby::sito(10))')}</code>.`)),
        IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Liczby</code> funkcję <code>static int ileDzielnikow(int n)</code> – liczba dzielników n (n ≥ 1).', 'The tests are ready. Add <code>static int ileDzielnikow(int n)</code> to the <code>Liczby</code> class – the number of divisors of n (n ≥ 1).'), { 'LiczbyTest.cpp': UT('LiczbyTest', [['IleDzielnikow_1', '@EQ(1, Liczby::ileDzielnikow(1));'], ['IleDzielnikow_12', '@EQ(6, Liczby::ileDzielnikow(12));'], ['IleDzielnikow_13', '@EQ(2, Liczby::ileDzielnikow(13));']], { hdrs: ['Liczby.h'] }) }, 'Liczby.h', HDR('class Liczby\n{\npublic:\n};'), HDR('class Liczby\n{\npublic:\n    static int ileDzielnikow(int n)\n    {\n        int ile = 0;\n        for (int d = 1; d <= n; d++)\n        {\n            if (n % d == 0)\n            {\n                ile++;\n            }\n        }\n        return ile;\n    }\n};'), T('Pętla od 1 do n włącznie i licznik dzielników: <code>if (n % d == 0) ile++;</code>.', 'A loop from 1 to n inclusive and a divisor counter: <code>if (n % d == 0) ile++;</code>.')),
        QZ(3, T('Dlaczego test <code>czyPierwsza(9)</code> jest cenniejszy niż <code>czyPierwsza(8)</code>?', 'Why is the test <code>czyPierwsza(9)</code> more valuable than <code>czyPierwsza(8)</code>?'), [T('9 to kwadrat liczby pierwszej – wykrywa błąd w warunku d * d &lt;= n', '9 is the square of a prime – it catches a bug in the d * d &lt;= n condition'), T('9 jest większe', '9 is bigger'), T('8 jest parzyste, więc test jest zbędny', '8 is even, so the test is redundant'), T('Nie ma różnicy', 'There is no difference')], T('8 dzieli się przez 2 już w pierwszym kroku – nie sprawdza końca pętli. 9 wymaga dzielnika 3 = √9.', '8 is divisible by 2 in the first step – it does not exercise the end of the loop. 9 needs the divisor 3 = √9.')),
        RES(3, PT([['Sito_2', 'vector<int> o = { 2 };\n@VEQ(o, Liczby::sito(2));'], ['Sito_1_Puste', '@TRUE(Liczby::sito(1).empty());'], ['Sito_30_Ile', '@EQ(10, (int)Liczby::sito(30).size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Do 30 jest 10 liczb pierwszych (2, 3, 5, 7, 11, 13, 17, 19, 23, 29); sito(1) jest puste.', 'There are 10 primes up to 30 (2, 3, 5, 7, 11, 13, 17, 19, 23, 29); sito(1) is empty.')),
        QZ(3, F2(T('Dlaczego <code>Assert::AreEqual(oczekiwane, Liczby::sito(10))</code> nie skompiluje się dla wektorów?', 'Why does <code>Assert::AreEqual(oczekiwane, Liczby::sito(10))</code> not compile for vectors?'), T('Jak Google Test pokaże różnicę, gdy <code>EXPECT_EQ(oczekiwane, Liczby::sito(10))</code> nie przejdzie?', 'How will Google Test show the difference when <code>EXPECT_EQ(oczekiwane, Liczby::sito(10))</code> fails?')),
          F2([T('CppUnitTest nie ma ToString dla vector – trzeba użyć IsTrue(a == b)', 'CppUnitTest has no ToString for vector – use IsTrue(a == b)'), T('Wektorów nie da się porównać operatorem ==', 'Vectors cannot be compared with =='), T('sito zwraca int', 'sito returns int'), T('Brakuje #include &lt;vector&gt; w Liczby.h', '#include &lt;vector&gt; is missing in Liczby.h')], [T('Wypisze obie zawartości, np. { 2, 3, 5, 7 } i { 3, 5, 7 }', 'It prints both contents, e.g. { 2, 3, 5, 7 } and { 3, 5, 7 }'), T('Tylko „false”', 'Only “false”'), T('Tylko rozmiary wektorów', 'Only the vector sizes'), T('Nic – test się nie skompiluje', 'Nothing – the test does not compile')]),
          F2(T('Komunikat AreEqual potrzebuje ToString(T); dla vector jej nie ma, więc kompilator zgłasza błąd (static_assert / C2338).', 'The AreEqual message needs ToString(T); there is none for vector, so the compiler reports an error (static_assert / C2338).'), T('Google Test umie wypisywać kontenery standardowe – komunikat pokazuje obie listy.', 'Google Test can print standard containers – the message shows both lists.'))),
      ],
    },
    {
      id: 'cpp-silnia', title: T('Silnia, Fibonacci i granice int', 'Factorial, Fibonacci and the limits of int'),
      theory: T(`<p>Silnia rośnie bardzo szybko: <code>13!</code> = 6 227 020 800 nie mieści się w <code>int</code> (max 2 147 483 647). W C++ przepełnienie typu ze znakiem nie jest zgłaszane – wynik jest po prostu błędny. Dlatego silnię liczymy w <code>long long</code> (do <code>20!</code>).</p>
${PRE(SILNIA)}
${TABLE(['test', 'po co'], [['silnia(0) = 1, silnia(1) = 1', 'przypadki brzegowe definicji'], ['silnia(5) = 120', 'typowy wynik'], ['silnia(13) = 6227020800', 'granica int – wykrywa obliczenia na zbyt małym typie'], ['fib(0) = 0, fib(1) = 1, fib(10) = 55', 'warunek początkowy i typowa wartość']])}`,
      `<p>The factorial grows very fast: <code>13!</code> = 6 227 020 800 does not fit in an <code>int</code> (max 2 147 483 647). In C++ signed overflow is not reported – the result is simply wrong. That is why the factorial is computed in <code>long long</code> (up to <code>20!</code>).</p>
${PRE(SILNIA)}
${TABLE(['test', 'why'], [['silnia(0) = 1, silnia(1) = 1', 'boundary cases of the definition'], ['silnia(5) = 120', 'a typical result'], ['silnia(13) = 6227020800', 'the int limit – catches computing in too small a type'], ['fib(0) = 0, fib(1) = 1, fib(10) = 55', 'the initial condition and a typical value']])}`),
      ex: [EX(ST([['Silnia_5_Zwraca120', '@EQ(120LL, Ciagi::silnia(5));'], ['Silnia_13_PonadInt', '@EQ(6227020800LL, Ciagi::silnia(13));'], ['SilniaInt_13_Przepelnienie', '@EQ(1932053504, Ciagi::silniaInt(13));']]), T('silniaInt(13) daje 1932053504 – to wynik przepełnienia, a nie 13!.', 'silniaInt(13) gives 1932053504 – an overflow result, not 13!.'))],
      tasks: [
        QZ(1, T('Ile wynosi <code>0!</code>?', 'What is <code>0!</code>?'), ['1', '0', T('nie istnieje', 'undefined'), '-1'], T('Z definicji 0! = 1 (iloczyn pusty).', 'By definition 0! = 1 (the empty product).')),
        QZ(1, T('Ile wynosi <code>fib(10)</code>, jeśli fib(0) = 0 i fib(1) = 1?', 'What is <code>fib(10)</code> if fib(0) = 0 and fib(1) = 1?'), ['55', '89', '34', '10'], T('0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.', '0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.')),
        FILL(1, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), ST([['Silnia_5_Zwraca120', '@EQ(___, Ciagi::silnia(5));']]), [['120LL', '(long long)120']], F2(T('5! = 120. Typ musi się zgadzać z <code>long long</code> – stąd przyrostek <code>LL</code>.', '5! = 120. The type must match <code>long long</code> – hence the <code>LL</code> suffix.'), T('5! = 120. Przyrostek <code>LL</code> oznacza stałą typu long long.', '5! = 120. The <code>LL</code> suffix makes a long long constant.'))),
        RES(1, ST([['Fib_0', '@EQ(0LL, Ciagi::fib(0));'], ['Fib_1', '@EQ(1LL, Ciagi::fib(1));'], ['Fib_6', '@EQ(13LL, Ciagi::fib(6));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('fib(6) = 8 (0, 1, 1, 2, 3, 5, 8), a nie 13.', 'fib(6) = 8 (0, 1, 1, 2, 3, 5, 8), not 13.')),
        OUT(1, { 'Ciagi.h': SILNIA, 'main.cpp': MAINC('for (int i = 0; i <= 5; i++)\n{\n    cout << Ciagi::silnia(i) << " ";\n}\ncout << endl;', { hdrs: ['Ciagi.h'] }) }, ['1 1 2 6 24 120', '0 1 2 6 24 120', '1 2 6 24 120', '1 1 2 3 4 5'], T('0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120.', '0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120.'), { main: 'main.cpp' }),
        QZ(2, T('Co się stanie, gdy obliczysz <code>13!</code> w zmiennej <code>int</code>?', 'What happens when you compute <code>13!</code> in an <code>int</code> variable?'), [T('Przepełnienie – wynik będzie błędny, bez żadnego komunikatu', 'Overflow – the result is wrong, without any message'), T('Program zgłosi wyjątek overflow_error', 'The program throws overflow_error'), T('Błąd kompilacji', 'A compile error'), T('Wynik zostanie automatycznie zamieniony na long long', 'The result is automatically converted to long long')], T('Przepełnienie int jest w C++ niezdefiniowane – w praktyce liczba „przekręca się”. Tylko test z dużą wartością to wykryje.', 'int overflow is undefined in C++ – in practice the number wraps around. Only a test with a big value catches it.')),
        BUG(2, { 'Ciagi.h': SILNIA.replace('if (n <= 1)\n        {\n            return n;', 'if (n <= 1)\n        {\n            return 1;'), 'CiagiTest.cpp': UT('CiagiTest', [['Fib_0_Zwraca0', '@EQ(0LL, Ciagi::fib(0));'], ['Fib_5_Zwraca5', '@EQ(5LL, Ciagi::fib(5));']], { hdrs: ['Ciagi.h'] }) }, '            return 1;', '            return n;', T('fib(0) ma zwrócić 0, a fib(1) – 1: warunek początkowy to <code>return n;</code>.', 'fib(0) must return 0 and fib(1) – 1: the initial condition is <code>return n;</code>.'), { noerr: true, file: 'Ciagi.h' }),
        TESTS(2, T('Napisz testy silni: 0! = 1, 1! = 1 i 6! = 720.', 'Write factorial tests: 0! = 1, 1! = 1 and 6! = 720.'), { 'Ciagi.h': SILNIA }, 'CiagiTest.cpp', UT('CiagiTest', [['Silnia_0', '\n'], ['Silnia_1', '\n'], ['Silnia_6', '\n']], { hdrs: ['Ciagi.h'] }),
          UT('CiagiTest', [['Silnia_0', '@EQ(1LL, Ciagi::silnia(0));'], ['Silnia_1', '@EQ(1LL, Ciagi::silnia(1));'], ['Silnia_6', '@EQ(720LL, Ciagi::silnia(6));']], { hdrs: ['Ciagi.h'] }),
          [[T('start od 0', 'starts at 0'), 'long long wynik = 1;', 'long long wynik = 0;'], [T('pętla do n − 1', 'loop to n − 1'), 'for (int i = 2; i <= n; i++)\n        {\n            wynik *= i;\n        }\n        return wynik;\n    }\n\n    static int silniaInt', 'for (int i = 2; i < n; i++)\n        {\n            wynik *= i;\n        }\n        return wynik;\n    }\n\n    static int silniaInt'], [T('dodawanie zamiast mnożenia', 'addition instead of multiplication'), '            wynik *= i;\n        }\n        return wynik;\n    }\n\n    static int silniaInt', '            wynik += i;\n        }\n        return wynik;\n    }\n\n    static int silniaInt']],
          F2(T('Oczekiwane wartości zapisz jako long long: <code>Assert::AreEqual(720LL, Ciagi::silnia(6));</code>.', 'Write the expected values as long long: <code>Assert::AreEqual(720LL, Ciagi::silnia(6));</code>.'), T('<code>EXPECT_EQ(720, Ciagi::silnia(6));</code> – i podobnie dla 0 i 1.', '<code>EXPECT_EQ(720, Ciagi::silnia(6));</code> – and similarly for 0 and 1.')), { min: 3 }),
        WHICH(2, ST([['Fib_2', '@EQ(1LL, Ciagi::fib(2));'], ['Fib_7', '@EQ(13LL, Ciagi::fib(7));'], ['Fib_8', '@EQ(34LL, Ciagi::fib(8));']]), ['Fib_8', '—', 'Fib_7', 'Fib_2, Fib_8'], T('fib(8) = 21; fib(7) = 13 i fib(2) = 1 są poprawne.', 'fib(8) = 21; fib(7) = 13 and fib(2) = 1 are correct.')),
        FILL(2, T('Uzupełnij typ wyniku, żeby 15! się zmieściło.', 'Complete the result type so that 15! fits.'), { 'Ciagi.h': SILNIA.replace('static long long silnia(int n)\n    {\n        long long wynik = 1;', 'static long long silnia(int n)\n    {\n        ___ wynik = 1;'), 'CiagiTest.cpp': UT('CiagiTest', [['Silnia_15', '@EQ(1307674368000LL, Ciagi::silnia(15));']], { hdrs: ['Ciagi.h'] }) }, [['long long', 'long long int', 'unsigned long long', 'int64_t']], T('15! = 1 307 674 368 000 – potrzebny 64-bitowy <code>long long</code>.', '15! = 1 307 674 368 000 – a 64-bit <code>long long</code> is needed.')),
        TESTS(3, T('Funkcja <code>silnia</code> ma działać dla n = 13. Napisz test, który wykryje liczenie w <code>int</code> zamiast <code>long long</code>.', 'The <code>silnia</code> function must work for n = 13. Write a test that catches computing in <code>int</code> instead of <code>long long</code>.'), { 'Ciagi.h': SILNIA }, 'CiagiTest.cpp', UT('CiagiTest', [['Silnia_13_PonadZakresInt', '\n']], { hdrs: ['Ciagi.h'] }),
          UT('CiagiTest', [['Silnia_13_PonadZakresInt', '@EQ(6227020800LL, Ciagi::silnia(13));']], { hdrs: ['Ciagi.h'] }),
          [[T('wynik liczony w int', 'result computed in int'), 'long long wynik = 1;\n        for (int i = 2; i <= n; i++)\n        {\n            wynik *= i;\n        }\n        return wynik;\n    }\n\n    static int silniaInt', 'int wynik = 1;\n        for (int i = 2; i <= n; i++)\n        {\n            wynik *= i;\n        }\n        return wynik;\n    }\n\n    static int silniaInt']],
          T('13! = 6 227 020 800 – w int wyjdzie 1 932 053 504.', '13! = 6 227 020 800 – in int it comes out as 1 932 053 504.')),
        QZ(3, F2(T('Czy <code>Assert::AreEqual(120, Ciagi::silnia(5));</code> się skompiluje?', 'Does <code>Assert::AreEqual(120, Ciagi::silnia(5));</code> compile?'), T('Czy <code>EXPECT_EQ(120, Ciagi::silnia(5));</code> się skompiluje?', 'Does <code>EXPECT_EQ(120, Ciagi::silnia(5));</code> compile?')),
          F2([T('Nie – 120 to int, a silnia zwraca long long; trzeba napisać 120LL', 'No – 120 is an int and silnia returns long long; write 120LL'), T('Tak, zawsze', 'Yes, always'), T('Tak, ale test będzie czerwony', 'Yes, but the test is red'), T('Nie – silnia jest statyczna', 'No – silnia is static')], [T('Tak – EXPECT_EQ porównuje int z long long operatorem ==', 'Yes – EXPECT_EQ compares int with long long using =='), T('Nie – typy muszą być identyczne', 'No – the types must be identical'), T('Nie – brakuje komunikatu', 'No – a message is missing'), T('Tak, ale wynik zawsze będzie false', 'Yes, but the result is always false')]),
          F2(T('Szablon AreEqual&lt;T&gt; nie przyjmie int i long long naraz (C2672) – stała 120LL ma typ long long.', 'The AreEqual&lt;T&gt; template does not accept int and long long together (C2672) – the constant 120LL is a long long.'), T('EXPECT_EQ to makro porównujące dwie wartości dowolnych (porównywalnych) typów.', 'EXPECT_EQ is a macro comparing two values of any (comparable) types.'))),
        OUT(3, { 'Ciagi.h': SILNIA, 'main.cpp': MAINC('cout << Ciagi::silniaInt(12) << " " << Ciagi::silniaInt(13) << endl;', { hdrs: ['Ciagi.h'] }) }, ['479001600 1932053504', '479001600 6227020800', '479001600 -1', '39916800 479001600'], T('12! = 479 001 600 jeszcze się mieści, 13! w int przekręca się do 1 932 053 504.', '12! = 479 001 600 still fits, 13! in int wraps to 1 932 053 504.'), { main: 'main.cpp' }),
        IMPL(3, T('Testy są gotowe. Dopisz funkcję <code>static long long potega(int a, int n)</code> (a do potęgi n, n ≥ 0) w klasie <code>Ciagi</code>.', 'The tests are ready. Add <code>static long long potega(int a, int n)</code> (a to the power n, n ≥ 0) to the <code>Ciagi</code> class.'), { 'CiagiTest.cpp': UT('CiagiTest', [['Potega_2do10', '@EQ(1024LL, Ciagi::potega(2, 10));'], ['Potega_5do0', '@EQ(1LL, Ciagi::potega(5, 0));'], ['Potega_10do12', '@EQ(1000000000000LL, Ciagi::potega(10, 12));']], { hdrs: ['Ciagi.h'] }) }, 'Ciagi.h', HDR('class Ciagi\n{\npublic:\n};'), HDR('class Ciagi\n{\npublic:\n    static long long potega(int a, int n)\n    {\n        long long wynik = 1;\n        for (int i = 0; i < n; i++)\n        {\n            wynik *= a;\n        }\n        return wynik;\n    }\n};'), T('Pętla n razy mnoży <code>long long wynik = 1</code> przez a – 10¹² nie zmieści się w int.', 'A loop multiplies <code>long long wynik = 1</code> by a n times – 10¹² does not fit in an int.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('matematyka', 0, [
  TESTS(1, T('Napisz test <code>nwd</code>: NWD(12, 8) = 4.', 'Write a test of <code>nwd</code>: GCD(12, 8) = 4.'), { 'Matematyka.h': MAT }, 'MatematykaTest.cpp', UT('MatematykaTest', [['Nwd_12i8_Zwraca4', '\n']], { hdrs: ['Matematyka.h'] }),
    UT('MatematykaTest', [['Nwd_12i8_Zwraca4', '@EQ(4, Matematyka::nwd(12, 8));']], { hdrs: ['Matematyka.h'] }),
    [[T('zwraca b (zawsze 0)', 'returns b (always 0)'), '        return a;\n    }\n\n    static int nww', '        return b;\n    }\n\n    static int nww'], [T('wynik o 1 za duży', 'the result 1 too big'), '        return a;\n    }\n\n    static int nww', '        return a + 1;\n    }\n\n    static int nww'], [T('iloczyn zamiast NWD', 'the product instead of GCD'), 'while (b != 0)', 'return a * b;\n        while (b != 0)']],
    T(`${A.EQ}(4, Matematyka::nwd(12, 8));`, `${A.EQ}(4, Matematyka::nwd(12, 8));`)),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Matematyka</code> funkcję <code>static bool wzgledniePierwsze(int a, int b)</code> – czy NWD(a, b) = 1.', 'The tests are ready. Add <code>static bool wzgledniePierwsze(int a, int b)</code> to the <code>Matematyka</code> class – whether GCD(a, b) = 1.'), { 'MatematykaTest.cpp': UT('MatematykaTest', [['Wzglednie_8i15_True', '@TRUE(Matematyka::wzgledniePierwsze(8, 15));'], ['Wzglednie_12i18_False', '@FALSE(Matematyka::wzgledniePierwsze(12, 18));'], ['Wzglednie_1i1_True', '@TRUE(Matematyka::wzgledniePierwsze(1, 1));'], ['Wzglednie_7i7_False', '@FALSE(Matematyka::wzgledniePierwsze(7, 7));']], { hdrs: ['Matematyka.h'] }) }, 'Matematyka.h', MAT.replace('\n};', '\n\n    // TODO: static bool wzgledniePierwsze(int a, int b)\n};'), MAT.replace('\n};', '\n\n    static bool wzgledniePierwsze(int a, int b)\n    {\n        return nwd(a, b) == 1;\n    }\n};'), T('Skorzystaj z gotowej funkcji: <code>return nwd(a, b) == 1;</code>', 'Use the existing function: <code>return nwd(a, b) == 1;</code>')),
]);
MORE('matematyka', 1, [
  TESTS(1, T('Napisz test <code>czyDoskonala</code>: 6 jest doskonała (1 + 2 + 3 = 6), 8 nie jest.', 'Write a test of <code>czyDoskonala</code>: 6 is perfect (1 + 2 + 3 = 6), 8 is not.'), { 'Liczby.h': PIERW }, 'LiczbyTest.cpp', UT('LiczbyTest', [['CzyDoskonala_6i8', '\n']], { hdrs: ['Liczby.h'] }),
    UT('LiczbyTest', [['CzyDoskonala_6i8', '@TRUE(Liczby::czyDoskonala(6));\n@FALSE(Liczby::czyDoskonala(8));']], { hdrs: ['Liczby.h'] }),
    [[T('liczy też samą liczbę', 'also counts the number itself'), 'for (int d = 1; d < n; d++)', 'for (int d = 1; d <= n; d++)'], [T('liczy dzielniki zamiast sumować', 'counts divisors instead of summing'), 'suma += d;', 'suma += 1;'], [T('zawsze true', 'always true'), 'return n > 1 && suma == n;', 'return true;']],
    T(`${A.TRUE} dla 6 i ${A.FALSE} dla 8.`, `${A.TRUE} for 6 and ${A.FALSE} for 8.`)),
  TESTS(3, T('Napisz testy przypadków brzegowych <code>sito</code>: n = 1 (brak liczb), n = 2 (tylko {2}) i n = 13 (13 musi być w wyniku).', 'Write edge-case tests of <code>sito</code>: n = 1 (no numbers), n = 2 (only {2}) and n = 13 (13 must be in the result).'), { 'Liczby.h': PIERW }, 'LiczbyTest.cpp', UT('LiczbyTest', [['Sito_1_Puste', '\n'], ['Sito_2', '\n'], ['Sito_13_ZawieraN', '\n']], { hdrs: ['Liczby.h'], std: true }),
    UT('LiczbyTest', [['Sito_1_Puste', '@TRUE(Liczby::sito(1).empty());'], ['Sito_2', 'vector<int> oczekiwane = { 2 };\n@VEQ(oczekiwane, Liczby::sito(2));'], ['Sito_13_ZawieraN', 'vector<int> w = Liczby::sito(13);\n@EQ(13, w.back());']], { hdrs: ['Liczby.h'], std: true }),
    [[T('pomija n', 'skips n'), 'for (int i = 2; i <= n; i++)', 'for (int i = 2; i < n; i++)'], [T('zaczyna od 1', 'starts from 1'), 'for (int i = 2; i <= n; i++)', 'for (int i = 1; i <= n; i++)'], [T('dodaje 2 zawsze', 'always adds 2'), 'std::vector<int> wynik;', 'std::vector<int> wynik;\n        if (n < 2)\n        {\n            wynik.push_back(2);\n            return wynik;\n        }']],
    T('Trzy testy na krańcach: pusty wynik dla 1, wektor {2} dla 2 i ostatni element 13 dla n = 13.', 'Three tests at the edges: an empty result for 1, the vector {2} for 2 and the last element 13 for n = 13.'), { min: 3 }),
]);
MORE('matematyka', 2, [
  TESTS(2, T('Napisz testy <code>fib</code>: fib(0) = 0, fib(1) = 1 i fib(10) = 55.', 'Write tests of <code>fib</code>: fib(0) = 0, fib(1) = 1 and fib(10) = 55.'), { 'Ciagi.h': SILNIA }, 'CiagiTest.cpp', UT('CiagiTest', [['Fib_0', '\n'], ['Fib_1', '\n'], ['Fib_10', '\n']], { hdrs: ['Ciagi.h'] }),
    UT('CiagiTest', [['Fib_0', '@EQ(0LL, Ciagi::fib(0));'], ['Fib_1', '@EQ(1LL, Ciagi::fib(1));'], ['Fib_10', '@EQ(55LL, Ciagi::fib(10));']], { hdrs: ['Ciagi.h'] }),
    [[T('fib(0) = 1', 'fib(0) = 1'), '        if (n <= 1)\n        {\n            return n;\n        }\n        long long a', '        if (n <= 1)\n        {\n            return 1;\n        }\n        long long a'], [T('pętla o jeden krok za krótka', 'the loop one step too short'), 'for (int i = 2; i <= n; i++)\n        {\n            long long c', 'for (int i = 2; i < n; i++)\n        {\n            long long c'], [T('zwraca a zamiast b', 'returns a instead of b'), '        return b;\n    }\n};', '        return a;\n    }\n};']],
    T(F2('Wynik jest typu long long – w AreEqual oba argumenty muszą mieć ten sam typ: <code>55LL</code>.', 'EXPECT_EQ(55, Ciagi::fib(10)) – gtest porówna int z long long.'), F2('The result is a long long – in AreEqual both arguments must have the same type: <code>55LL</code>.', 'EXPECT_EQ(55, Ciagi::fib(10)) – gtest compares int with long long.')), { min: 3 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Ciagi</code> funkcję <code>static int zeraSilni(int n)</code> – liczba zer na końcu n! (bez liczenia silni: dodawaj n/5 + n/25 + n/125 + …).', 'The tests are ready. Add <code>static int zeraSilni(int n)</code> to the <code>Ciagi</code> class – the number of trailing zeros of n! (without computing the factorial: add n/5 + n/25 + n/125 + …).'), { 'CiagiTest.cpp': UT('CiagiTest', [['ZeraSilni_4_Zwraca0', '@EQ(0, Ciagi::zeraSilni(4));'], ['ZeraSilni_10_Zwraca2', '@EQ(2, Ciagi::zeraSilni(10));'], ['ZeraSilni_25_Zwraca6', '@EQ(6, Ciagi::zeraSilni(25));'], ['ZeraSilni_100_Zwraca24', '@EQ(24, Ciagi::zeraSilni(100));'], ['ZeraSilni_ZgodneZSilnia', 'for (int n = 0; n <= 20; n++)\n{\n    long long s = Ciagi::silnia(n);\n    int zera = 0;\n    while (s % 10 == 0)\n    {\n        zera++;\n        s /= 10;\n    }\n    @EQ(zera, Ciagi::zeraSilni(n));\n}']], { hdrs: ['Ciagi.h'] }) }, 'Ciagi.h', SILNIA.replace('\n};', '\n\n    // TODO: static int zeraSilni(int n)\n};'), SILNIA.replace('\n};', '\n\n    static int zeraSilni(int n)\n    {\n        int zera = 0;\n        for (int p = 5; p <= n; p *= 5)\n        {\n            zera += n / p;\n        }\n        return zera;\n    }\n};'), T('Każde zero na końcu to para 2 · 5, a piątek jest mniej: <code>for (int p = 5; p &lt;= n; p *= 5) zera += n / p;</code> – 25 daje dwie piątki.', 'Each trailing zero is a pair 2 · 5, and fives are rarer: <code>for (int p = 5; p &lt;= n; p *= 5) zera += n / p;</code> – 25 gives two fives.')),
]);
