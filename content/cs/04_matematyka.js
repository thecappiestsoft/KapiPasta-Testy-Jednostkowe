// Dział 4: Algorytmy matematyczne
const NWD = NSC('Matematyka', c`public static class Algorytmy
{
    public static int Nwd(int a, int b)
    {
        while (b != 0)
        {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static int Nww(int a, int b)
    {
        return a / Nwd(a, b) * b;
    }
}`);
const PIERWSZE = NSC('Matematyka', c`public static class Algorytmy
{
    public static bool CzyPierwsza(int n)
    {
        if (n < 2)
        {
            return false;
        }
        for (int i = 2; i * i <= n; i++)
        {
            if (n % i == 0)
            {
                return false;
            }
        }
        return true;
    }

    public static bool CzyDoskonala(int n)
    {
        int suma = 0;
        for (int d = 1; d < n; d++)
        {
            if (n % d == 0)
            {
                suma += d;
            }
        }
        return n > 0 && suma == n;
    }

    public static List<int> Sito(int n)
    {
        bool[] skreslona = new bool[n + 1];
        var pierwsze = new List<int>();
        for (int i = 2; i <= n; i++)
        {
            if (!skreslona[i])
            {
                pierwsze.Add(i);
                for (int j = i * i; j <= n; j += i)
                {
                    skreslona[j] = true;
                }
            }
        }
        return pierwsze;
    }
}`);
const SILNIA = NSC('Matematyka', c`public static class Algorytmy
{
    public static long Silnia(int n)
    {
        long wynik = 1;
        for (int i = 2; i <= n; i++)
        {
            wynik *= i;
        }
        return wynik;
    }

    public static long Fibonacci(int n)
    {
        long a = 0, b = 1;
        for (int k = 0; k < n; k++)
        {
            long t = a + b;
            a = b;
            b = t;
        }
        return a;
    }
}`);
const AL = (src, tests, o) => ({ 'Algorytmy.cs': src, 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', tests, o) });

CH({
  id: 'matematyka',
  icon: { strazak: '🔢', fotograf: '📐', nauczyciel: '🧮' },
  name: { neutral: T('Algorytmy matematyczne', 'Mathematical algorithms'), strazak: T('Obliczenia w centrum dowodzenia', 'Calculations in the command centre'), fotograf: T('Matematyka kadru', 'The maths of the frame'), nauczyciel: T('Lekcja matematyki', 'A maths lesson') },
  topic: T('NWD i NWW (Euklides), liczby pierwsze i doskonałe, sito Eratostenesa, silnia, Fibonacci', 'GCD and LCM (Euclid), prime and perfect numbers, sieve of Eratosthenes, factorial, Fibonacci'),
  outcomes: T('Testuje algorytmy matematyczne na typowych, granicznych i dużych danych, wybierając przypadki, które wykrywają błędy.', 'Tests mathematical algorithms on typical, edge and large inputs, choosing cases that catch bugs.'),
  lessons: [
    {
      id: 'cs-nwd', title: T('NWD i NWW – algorytm Euklidesa', 'GCD and LCM – Euclid’s algorithm'),
      theory: T(`<p><b>NWD</b> (największy wspólny dzielnik) liczymy algorytmem Euklidesa: dopóki <code>b ≠ 0</code>, zamieniamy parę <code>(a, b)</code> na <code>(b, a % b)</code>. <b>NWW</b> (najmniejsza wspólna wielokrotność) = <code>a / NWD(a, b) · b</code>.</p>
${PRE(NWD)}
${TABLE(['przypadek', 'przykład', 'po co'], [
  ['typowy', '<code>Nwd(12, 18) == 6</code>', 'czy algorytm w ogóle działa'],
  ['liczby względnie pierwsze', '<code>Nwd(7, 5) == 1</code>', 'wykrywa pętlę zakończoną za wcześnie'],
  ['jedna liczba dzieli drugą', '<code>Nwd(5, 15) == 5</code>', 'reszta 0 w pierwszym kroku'],
  ['zero', '<code>Nwd(0, 5) == 5</code>', 'przypadek brzegowy'],
])}
${PRE(MST('Matematyka', 'AlgorytmyTests', [['Nwd_12i18_Zwraca6', 'Assert.AreEqual(6, Algorytmy.Nwd(12, 18));'], ['Nwd_LiczbyWzglednieP_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Nwd(7, 5));'], ['Nww_4i6_Zwraca12', 'Assert.AreEqual(12, Algorytmy.Nww(4, 6));']]))}
${EXAM('klasa z metodami <code>static</code> – w teście wołasz je przez nazwę klasy: <code>Algorytmy.Nwd(12, 18)</code>, bez <code>new</code>.')}`,
      `<p><b>GCD</b> (greatest common divisor) is computed with Euclid’s algorithm: while <code>b ≠ 0</code>, replace the pair <code>(a, b)</code> with <code>(b, a % b)</code>. <b>LCM</b> (least common multiple) = <code>a / GCD(a, b) · b</code>.</p>
${PRE(NWD)}
${TABLE(['case', 'example', 'why'], [
  ['typical', '<code>Nwd(12, 18) == 6</code>', 'does the algorithm work at all'],
  ['coprime numbers', '<code>Nwd(7, 5) == 1</code>', 'catches a loop that stops too early'],
  ['one divides the other', '<code>Nwd(5, 15) == 5</code>', 'remainder 0 in the first step'],
  ['zero', '<code>Nwd(0, 5) == 5</code>', 'an edge case'],
])}
${PRE(MST('Matematyka', 'AlgorytmyTests', [['Nwd_12i18_Zwraca6', 'Assert.AreEqual(6, Algorytmy.Nwd(12, 18));'], ['Nwd_LiczbyWzglednieP_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Nwd(7, 5));'], ['Nww_4i6_Zwraca12', 'Assert.AreEqual(12, Algorytmy.Nww(4, 6));']]))}
${EXAM('a class with <code>static</code> methods – in the test call them via the class name: <code>Algorytmy.Nwd(12, 18)</code>, no <code>new</code>.')}`),
      ex: [
        EX(AL(NWD, [['Nwd_12i18_Zwraca6', 'Assert.AreEqual(6, Algorytmy.Nwd(12, 18));'], ['Nwd_LiczbyWzglednieP_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Nwd(7, 5));'], ['Nww_4i6_Zwraca12', 'Assert.AreEqual(12, Algorytmy.Nww(4, 6));']]), T('Trzy różne przypadki – każdy pilnuje innej części algorytmu.', 'Three different cases – each guards a different part of the algorithm.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi <code>Nwd(12, 18)</code>?', 'What is <code>Nwd(12, 18)</code>?'), ['6', '3', '2', '36'], T('Wspólne dzielniki 12 i 18: 1, 2, 3, 6 – największy to 6.', 'Common divisors of 12 and 18: 1, 2, 3, 6 – the greatest is 6.')),
        QZ(1, T('Na czym polega jeden krok algorytmu Euklidesa (wersja z resztą)?', 'What is one step of Euclid’s algorithm (remainder version)?'), [T('(a, b) → (b, a % b)', '(a, b) → (b, a % b)'), T('(a, b) → (a − 1, b − 1)', '(a, b) → (a − 1, b − 1)'), T('(a, b) → (a · b, b)', '(a, b) → (a · b, b)'), T('(a, b) → (b, a / b)', '(a, b) → (b, a / b)')], T('Powtarzamy, dopóki b ≠ 0; wynik to a.', 'Repeat while b ≠ 0; the result is a.')),
        QZ(1, T('Ile wynosi <code>Nww(4, 6)</code>?', 'What is <code>Nww(4, 6)</code>?'), ['12', '24', '2', '10'], T('4 / NWD(4, 6) · 6 = 4 / 2 · 6 = 12.', '4 / GCD(4, 6) · 6 = 4 / 2 · 6 = 12.')),
        FILL(1, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), AL(NWD, [['Nwd_48i36', 'Assert.AreEqual(___, Algorytmy.Nwd(48, 36));']]), ['12'], T('NWD(48, 36) = 12.', 'GCD(48, 36) = 12.')),
        FILL(1, T('Uzupełnij warunek pętli algorytmu Euklidesa.', 'Complete the loop condition of Euclid’s algorithm.'), { 'Algorytmy.cs': NWD.replace('while (b != 0)', 'while (b ___ 0)'), 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['Nwd_12i18', 'Assert.AreEqual(6, Algorytmy.Nwd(12, 18));'], ['Nwd_7i5', 'Assert.AreEqual(1, Algorytmy.Nwd(7, 5));']]) }, [['!=', '>']], T('Pętla trwa, dopóki <code>b != 0</code>.', 'The loop runs while <code>b != 0</code>.')),
        RES(2, AL(NWD, [['Nwd_8i12', 'Assert.AreEqual(4, Algorytmy.Nwd(8, 12));'], ['Nwd_9i28', 'Assert.AreEqual(1, Algorytmy.Nwd(9, 28));'], ['Nwd_10i25', 'Assert.AreEqual(10, Algorytmy.Nwd(10, 25));'], ['Nwd_13i13', 'Assert.AreEqual(13, Algorytmy.Nwd(13, 13));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('NWD(10, 25) = 5, nie 10.', 'GCD(10, 25) = 5, not 10.')),
        WHICH(2, AL(NWD, [['Nww_3i5', 'Assert.AreEqual(15, Algorytmy.Nww(3, 5));'], ['Nww_6i8', 'Assert.AreEqual(48, Algorytmy.Nww(6, 8));'], ['Nww_5i10', 'Assert.AreEqual(10, Algorytmy.Nww(5, 10));']]), ['Nww_6i8', 'Nww_3i5', '—', 'Nww_5i10, Nww_6i8'], T('NWW(6, 8) = 24 – iloczyn 48 to tylko wspólna wielokrotność, nie najmniejsza.', 'LCM(6, 8) = 24 – the product 48 is just a common multiple, not the least.')),
        BUG(2, { 'Algorytmy.cs': NWD.replace('return a / Nwd(a, b) * b;', 'return a / Nwd(a, b) + b;'), 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['Nww_4i6_Zwraca12', 'Assert.AreEqual(12, Algorytmy.Nww(4, 6));'], ['Nww_3i5_Zwraca15', 'Assert.AreEqual(15, Algorytmy.Nww(3, 5));']]) }, 'return a / Nwd(a, b) + b;', 'return a / Nwd(a, b) * b;', T('NWW = a / NWD · b – mnożenie, nie dodawanie.', 'LCM = a / GCD · b – multiplication, not addition.'), { file: 'Algorytmy.cs', noerr: true }),
        TESTS(2, T('Napisz test metody <code>Nwd</code>. Uwaga: jedna z błędnych wersji kończy pętlę za wcześnie – wykryjesz ją liczbami względnie pierwszymi (NWD = 1).', 'Write a test of <code>Nwd</code>. Note: one buggy version stops the loop too early – coprime numbers (GCD = 1) catch it.'),
          { 'Algorytmy.cs': NWD }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', [['Nwd_Test', '']]),
          MST('Matematyka', 'AlgorytmyTests', [['Nwd_12i18_Zwraca6', 'Assert.AreEqual(6, Algorytmy.Nwd(12, 18));'], ['Nwd_7i5_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Nwd(7, 5));']]),
          [[T('zwraca b zamiast a', 'returns b instead of a'), 'return a;', 'return b;'], [T('dzielenie zamiast reszty', 'division instead of remainder'), 'int r = a % b;', 'int r = a / b;'], [T('pętla kończy się przy b == 1', 'the loop stops at b == 1'), 'while (b != 0)', 'while (b > 1)']],
          T('Dwie asercje albo dwa testy: <code>Nwd(12, 18) == 6</code> i <code>Nwd(7, 5) == 1</code>.', 'Two assertions or two tests: <code>Nwd(12, 18) == 6</code> and <code>Nwd(7, 5) == 1</code>.')),
        FILL(2, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), AL(NWD, [['Nww_6i8', 'Assert.AreEqual(___, Algorytmy.Nww(6, 8));']]), ['24'], T('NWW(6, 8) = 6 / 2 · 8 = 24.', 'LCM(6, 8) = 6 / 2 · 8 = 24.')),
        IMPL(3, T('Napisz <code>Nwd(int a, int b)</code> algorytmem Euklidesa.', 'Write <code>Nwd(int a, int b)</code> with Euclid’s algorithm.'),
          { 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['Nwd_12i18_Zwraca6', 'Assert.AreEqual(6, Algorytmy.Nwd(12, 18));'], ['Nwd_7i5_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Nwd(7, 5));'], ['Nwd_5i15_Zwraca5', 'Assert.AreEqual(5, Algorytmy.Nwd(5, 15));'], ['Nwd_0i9_Zwraca9', 'Assert.AreEqual(9, Algorytmy.Nwd(0, 9));']]) }, 'Algorytmy.cs',
          NSC('Matematyka', 'public static class Algorytmy\n{\n    public static int Nwd(int a, int b)\n    {\n        return 1;\n    }\n}'),
          NSC('Matematyka', 'public static class Algorytmy\n{\n    public static int Nwd(int a, int b)\n    {\n        while (b != 0)\n        {\n            int r = a % b;\n            a = b;\n            b = r;\n        }\n        return a;\n    }\n}'),
          T('<code>while (b != 0) { int r = a % b; a = b; b = r; } return a;</code>', '<code>while (b != 0) { int r = a % b; a = b; b = r; } return a;</code>')),
        TESTS(3, T('Napisz testy metody <code>Nww</code>, które wykryją każdą błędną wersję.', 'Write tests of <code>Nww</code> that catch every buggy version.'),
          { 'Algorytmy.cs': NWD }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', [['Nww_Test', '']]),
          MST('Matematyka', 'AlgorytmyTests', [['Nww_4i6_Zwraca12', 'Assert.AreEqual(12, Algorytmy.Nww(4, 6));']]),
          [[T('zwraca iloczyn a · b', 'returns the product a · b'), 'return a / Nwd(a, b) * b;', 'return a * b;'], [T('zwraca NWD', 'returns the GCD'), 'return a / Nwd(a, b) * b;', 'return Nwd(a, b);'], [T('zapomina pomnożyć przez b', 'forgets to multiply by b'), 'return a / Nwd(a, b) * b;', 'return a / Nwd(a, b);']],
          T('Weź liczby, które nie są względnie pierwsze, np. 4 i 6: iloczyn 24 ≠ NWW 12.', 'Take numbers that are not coprime, e.g. 4 and 6: the product 24 ≠ LCM 12.')),
        QZ(3, T('Dlaczego NWW liczy się jako <code>a / Nwd(a, b) * b</code>, a nie <code>a * b / Nwd(a, b)</code>?', 'Why is LCM computed as <code>a / Nwd(a, b) * b</code> rather than <code>a * b / Nwd(a, b)</code>?'), [T('żeby iloczyn a · b nie przekroczył zakresu int', 'so that the product a · b does not overflow int'), T('bo dzielenie jest szybsze', 'because division is faster'), T('bo inaczej wynik jest ujemny', 'because otherwise the result is negative'), T('to bez znaczenia', 'it makes no difference')], T('Dla dużych liczb <code>a * b</code> wychodzi poza <code>int</code> (ok. 2,1 mld) – najpierw dzielimy.', 'For large numbers <code>a * b</code> exceeds <code>int</code> (about 2.1 billion) – so divide first.')),
        RES(3, AL(NWD, [['Nwd_0i5', 'Assert.AreEqual(5, Algorytmy.Nwd(0, 5));'], ['Nwd_5i0', 'Assert.AreEqual(5, Algorytmy.Nwd(5, 0));'], ['Nwd_7i7', 'Assert.AreEqual(7, Algorytmy.Nwd(7, 7));'], ['Nwd_0i0', 'Assert.AreEqual(1, Algorytmy.Nwd(0, 0));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Dla (0, 0) pętla od razu się kończy i metoda zwraca 0, a test oczekuje 1.', 'For (0, 0) the loop ends at once and the method returns 0, but the test expects 1.')),
      ],
    },
    {
      id: 'cs-pierwsze', title: T('Liczby pierwsze, doskonałe i sito', 'Prime and perfect numbers, the sieve'),
      theory: T(`<p><b>Liczba pierwsza</b> ma dokładnie dwa dzielniki: 1 i samą siebie (2, 3, 5, 7, 11…). Wystarczy sprawdzać dzielniki do √n, czyli dopóki <code>i * i &lt;= n</code>. <b>Liczba doskonała</b> to suma swoich dzielników mniejszych od niej (6 = 1 + 2 + 3, 28). <b>Sito Eratostenesa</b> wypisuje wszystkie liczby pierwsze do n.</p>
${PRE(PIERWSZE)}
${TABLE(['grupa danych', 'przykłady', 'co wykrywa'], [
  ['mniejsze od 2', '0, 1', 'czy 1 nie jest uznana za pierwszą'],
  ['najmniejsza pierwsza', '2', 'pętla, która w ogóle się nie wykona'],
  ['kwadrat liczby pierwszej', '4, 9, 25', 'warunek <code>i * i &lt; n</code> zamiast <code>&lt;=</code>'],
  ['zwykłe złożone / pierwsze', '15, 97', 'typowe działanie'],
])}`,
      `<p>A <b>prime number</b> has exactly two divisors: 1 and itself (2, 3, 5, 7, 11…). It is enough to check divisors up to √n, i.e. while <code>i * i &lt;= n</code>. A <b>perfect number</b> equals the sum of its divisors smaller than itself (6 = 1 + 2 + 3, 28). The <b>sieve of Eratosthenes</b> lists all primes up to n.</p>
${PRE(PIERWSZE)}
${TABLE(['data group', 'examples', 'what it catches'], [
  ['smaller than 2', '0, 1', 'whether 1 is wrongly treated as prime'],
  ['the smallest prime', '2', 'a loop that never runs'],
  ['square of a prime', '4, 9, 25', 'the condition <code>i * i &lt; n</code> instead of <code>&lt;=</code>'],
  ['ordinary composite / prime', '15, 97', 'typical behaviour'],
])}`),
      ex: [
        EX(AL(PIERWSZE, [['CzyPierwsza_1_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(1));'], ['CzyPierwsza_2_True', 'Assert.IsTrue(Algorytmy.CzyPierwsza(2));'], ['CzyPierwsza_9_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(9));'], ['CzyDoskonala_28_True', 'Assert.IsTrue(Algorytmy.CzyDoskonala(28));'], ['Sito_Do10_Zwraca4Liczby', 'Assert.AreEqual(4, Algorytmy.Sito(10).Count);']]), T('Do 10 są cztery liczby pierwsze: 2, 3, 5, 7.', 'Up to 10 there are four primes: 2, 3, 5, 7.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która z liczb jest pierwsza?', 'Which number is prime?'), ['2', '1', '9', '15'], T('2 ma dzielniki tylko 1 i 2. Jedynka nie jest pierwsza.', '2 has only the divisors 1 and 2. One is not prime.')),
        QZ(1, T('Która liczba jest doskonała?', 'Which number is perfect?'), ['28', '12', '10', '20'], T('1 + 2 + 4 + 7 + 14 = 28.', '1 + 2 + 4 + 7 + 14 = 28.')),
        QZ(1, T('Dlaczego w <code>CzyPierwsza</code> wystarczy pętla dopóki <code>i * i &lt;= n</code>?', 'Why is a loop while <code>i * i &lt;= n</code> enough in <code>CzyPierwsza</code>?'), [T('jeśli n ma dzielnik większy od √n, to ma też mniejszy', 'if n has a divisor above √n, it also has one below'), T('bo liczby pierwsze są małe', 'because primes are small'), T('żeby pominąć liczby parzyste', 'to skip even numbers'), T('bo tak wymaga MSTest', 'because MSTest requires it')], T('Dzielniki występują w parach (d, n/d) – jeden z nich jest ≤ √n.', 'Divisors come in pairs (d, n/d) – one of them is ≤ √n.')),
        FILL(1, T('Uzupełnij asercję – 13 jest liczbą pierwszą.', 'Complete the assertion – 13 is prime.'), AL(PIERWSZE, [['CzyPierwsza_13', 'Assert.___(Algorytmy.CzyPierwsza(13));']]), ['IsTrue'], T('<code>Assert.IsTrue(Algorytmy.CzyPierwsza(13));</code>', '<code>Assert.IsTrue(Algorytmy.CzyPierwsza(13));</code>')),
        FILL(1, T('Ile liczb pierwszych zwróci <code>Sito(20)</code>?', 'How many primes does <code>Sito(20)</code> return?'), AL(PIERWSZE, [['Sito_Do20', 'Assert.AreEqual(___, Algorytmy.Sito(20).Count);']]), ['8'], T('2, 3, 5, 7, 11, 13, 17, 19 – osiem.', '2, 3, 5, 7, 11, 13, 17, 19 – eight.')),
        RES(2, AL(PIERWSZE, [['CzyPierwsza_1', 'Assert.IsFalse(Algorytmy.CzyPierwsza(1));'], ['CzyPierwsza_2', 'Assert.IsTrue(Algorytmy.CzyPierwsza(2));'], ['CzyPierwsza_9', 'Assert.IsTrue(Algorytmy.CzyPierwsza(9));'], ['CzyPierwsza_97', 'Assert.IsTrue(Algorytmy.CzyPierwsza(97));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('9 = 3 · 3 – nie jest pierwsza, więc <code>IsTrue</code> nie przejdzie.', '9 = 3 · 3 – not prime, so <code>IsTrue</code> fails.')),
        WHICH(2, AL(PIERWSZE, [['CzyDoskonala_6', 'Assert.IsTrue(Algorytmy.CzyDoskonala(6));'], ['CzyDoskonala_12', 'Assert.IsTrue(Algorytmy.CzyDoskonala(12));'], ['CzyDoskonala_1', 'Assert.IsFalse(Algorytmy.CzyDoskonala(1));']]), ['CzyDoskonala_12', 'CzyDoskonala_6', '—', 'CzyDoskonala_1, CzyDoskonala_12'], T('Dzielniki 12: 1 + 2 + 3 + 4 + 6 = 16 ≠ 12 – nie jest doskonała.', 'Divisors of 12: 1 + 2 + 3 + 4 + 6 = 16 ≠ 12 – not perfect.')),
        BUG(2, { 'Algorytmy.cs': PIERWSZE.replace('i * i <= n', 'i * i < n'), 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['CzyPierwsza_7_True', 'Assert.IsTrue(Algorytmy.CzyPierwsza(7));'], ['CzyPierwsza_9_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(9));'], ['CzyPierwsza_25_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(25));']]) }, 'for (int i = 2; i * i < n; i++)', 'for (int i = 2; i * i <= n; i++)', T('Przy <code>&lt;</code> dla n = 9 pętla kończy się przed i = 3, więc 9 i 25 wychodzą „pierwsze”.', 'With <code>&lt;</code>, for n = 9 the loop stops before i = 3, so 9 and 25 come out “prime”.'), { file: 'Algorytmy.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>CzyPierwsza</code> dla różnych grup danych (patrz tabela w teorii).', 'Write <code>CzyPierwsza</code> tests for different data groups (see the theory table).'),
          { 'Algorytmy.cs': PIERWSZE }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', []),
          MST('Matematyka', 'AlgorytmyTests', [['CzyPierwsza_1_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(1));'], ['CzyPierwsza_7_True', 'Assert.IsTrue(Algorytmy.CzyPierwsza(7));'], ['CzyPierwsza_9_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(9));'], ['CzyPierwsza_15_False', 'Assert.IsFalse(Algorytmy.CzyPierwsza(15));']]),
          [[T('1 uznana za pierwszą', '1 treated as prime'), 'if (n < 2)', 'if (n < 1)'], [T('warunek i * i &lt; n', 'condition i * i &lt; n'), 'i * i <= n', 'i * i < n'], [T('każda liczba ≥ 2 jest pierwsza', 'every number ≥ 2 is prime'), 'if (n % i == 0)', 'if (n % i == n)']],
          T('Przypadki: 1 (nie), 7 (tak), 9 (nie – kwadrat), 15 (nie). Każdy w osobnym teście albo osobnej asercji.', 'Cases: 1 (no), 7 (yes), 9 (no – a square), 15 (no). Each in its own test or assertion.'), { min: 2 }),
        TESTS(2, T('Napisz testy <code>CzyDoskonala</code>: jedna liczba doskonała i jedna, której suma dzielników jest <b>większa</b> od niej.', 'Write <code>CzyDoskonala</code> tests: one perfect number and one whose divisor sum is <b>greater</b> than itself.'),
          { 'Algorytmy.cs': PIERWSZE }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', []),
          MST('Matematyka', 'AlgorytmyTests', [['CzyDoskonala_6_True', 'Assert.IsTrue(Algorytmy.CzyDoskonala(6));'], ['CzyDoskonala_12_False', 'Assert.IsFalse(Algorytmy.CzyDoskonala(12));']]),
          [[T('dolicza samą liczbę do sumy', 'adds the number itself to the sum'), 'for (int d = 1; d < n; d++)', 'for (int d = 1; d <= n; d++)'], [T('warunek suma &gt;= n', 'condition suma &gt;= n'), 'suma == n', 'suma >= n'], [T('zawsze false', 'always false'), 'return n > 0 && suma == n;', 'return false;']],
          T('6 → <code>IsTrue</code>, 12 → <code>IsFalse</code> (1+2+3+4+6 = 16 &gt; 12).', '6 → <code>IsTrue</code>, 12 → <code>IsFalse</code> (1+2+3+4+6 = 16 &gt; 12).'), { min: 2 }),
        IMPL(3, T('Napisz <code>Sito(int n)</code>, które zwraca listę liczb pierwszych od 2 do n włącznie.', 'Write <code>Sito(int n)</code> returning the list of primes from 2 to n inclusive.'),
          { 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['Sito_Do10', 'CollectionAssert.AreEqual(new List<int> { 2, 3, 5, 7 }, Algorytmy.Sito(10));'], ['Sito_Do13_Zawiera13', 'CollectionAssert.AreEqual(new List<int> { 2, 3, 5, 7, 11, 13 }, Algorytmy.Sito(13));'], ['Sito_Do1_Pusta', 'Assert.AreEqual(0, Algorytmy.Sito(1).Count);']]) }, 'Algorytmy.cs',
          NSC('Matematyka', 'public static class Algorytmy\n{\n    public static List<int> Sito(int n)\n    {\n        var pierwsze = new List<int>();\n        return pierwsze;\n    }\n}'),
          NSC('Matematyka', 'public static class Algorytmy\n{\n    public static List<int> Sito(int n)\n    {\n        bool[] skreslona = new bool[n + 1];\n        var pierwsze = new List<int>();\n        for (int i = 2; i <= n; i++)\n        {\n            if (!skreslona[i])\n            {\n                pierwsze.Add(i);\n                for (int j = i * i; j <= n; j += i)\n                {\n                    skreslona[j] = true;\n                }\n            }\n        }\n        return pierwsze;\n    }\n}'),
          T('Tablica <code>bool[] skreslona = new bool[n + 1]</code>. Dla każdego nieskreślonego <code>i</code>: dodaj do listy i skreśl jego wielokrotności od <code>i * i</code> co <code>i</code>.', 'An array <code>bool[] skreslona = new bool[n + 1]</code>. For each unmarked <code>i</code>: add it to the list and mark its multiples from <code>i * i</code> in steps of <code>i</code>.')),
        TESTS(3, T('Napisz testy metody <code>Sito</code>, które wykryją każdą błędną wersję.', 'Write tests of <code>Sito</code> that catch every buggy version.'),
          { 'Algorytmy.cs': PIERWSZE }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', [['Sito_Test', '']]),
          MST('Matematyka', 'AlgorytmyTests', [['Sito_Do13_Zwraca6Liczb', 'CollectionAssert.AreEqual(new List<int> { 2, 3, 5, 7, 11, 13 }, Algorytmy.Sito(13));']]),
          [[T('pomija 2', 'skips 2'), 'for (int i = 2; i <= n; i++)', 'for (int i = 3; i <= n; i++)'], [T('nie bierze n, gdy n jest pierwsze', 'misses n when n is prime'), 'for (int i = 2; i <= n; i++)', 'for (int i = 2; i < n; i++)'], [T('skreśla co 2 zamiast co i', 'marks every 2nd instead of every i-th'), 'j += i', 'j += 2']],
          T('Sprawdź całą listę dla n, które samo jest pierwsze, np. <code>CollectionAssert.AreEqual(new List&lt;int&gt; { 2, 3, 5, 7, 11, 13 }, Algorytmy.Sito(13));</code>', 'Check the whole list for an n that is itself prime, e.g. <code>CollectionAssert.AreEqual(new List&lt;int&gt; { 2, 3, 5, 7, 11, 13 }, Algorytmy.Sito(13));</code>')),
        QZ(3, T('Który zestaw danych najlepiej testuje <code>CzyPierwsza</code>?', 'Which data set tests <code>CzyPierwsza</code> best?'), ['1, 2, 9, 97', '3, 5, 7, 11', '10, 20, 30, 40', '2, 2, 2, 2'], T('Różne grupy: poniżej 2, najmniejsza pierwsza, kwadrat liczby pierwszej i duża pierwsza. Same pierwsze lub same parzyste złożone nie wykryją wielu błędów.', 'Different groups: below 2, the smallest prime, a prime square and a large prime. Only primes or only even composites miss many bugs.')),
      ],
    },
    {
      id: 'cs-silnia', title: T('Silnia i ciąg Fibonacciego', 'Factorial and the Fibonacci sequence'),
      theory: T(`<p><b>Silnia</b>: n! = 1 · 2 · … · n, a 0! = 1. <b>Fibonacci</b>: F(0) = 0, F(1) = 1, F(n) = F(n − 1) + F(n − 2) → 0, 1, 1, 2, 3, 5, 8, 13…</p>
${PRE(SILNIA)}
<p>Wyniki szybko rosną: 13! nie mieści się w <code>int</code> (max ok. 2,1 mld), dlatego typ <code>long</code>. Testuj więc też <b>duże</b> wartości – wykryjesz przepełnienie. Wersja rekurencyjna Fibonacciego dla n = 50 liczy się bardzo długo, dlatego używamy pętli.</p>
${TABLE(['test', 'po co'], [
  ['<code>Silnia(0) == 1</code>', 'przypadek brzegowy (pusta pętla)'],
  ['<code>Silnia(5) == 120</code>', 'typowy'],
  ['<code>Silnia(20) == 2432902008176640000</code>', 'duża wartość – wykrywa <code>int</code> zamiast <code>long</code>'],
])}`,
      `<p><b>Factorial</b>: n! = 1 · 2 · … · n, and 0! = 1. <b>Fibonacci</b>: F(0) = 0, F(1) = 1, F(n) = F(n − 1) + F(n − 2) → 0, 1, 1, 2, 3, 5, 8, 13…</p>
${PRE(SILNIA)}
<p>The results grow fast: 13! does not fit in <code>int</code> (max about 2.1 billion), hence <code>long</code>. So also test <b>large</b> values – you will catch overflow. The recursive Fibonacci for n = 50 takes very long, so we use a loop.</p>
${TABLE(['test', 'why'], [
  ['<code>Silnia(0) == 1</code>', 'edge case (empty loop)'],
  ['<code>Silnia(5) == 120</code>', 'typical'],
  ['<code>Silnia(20) == 2432902008176640000</code>', 'a large value – catches <code>int</code> instead of <code>long</code>'],
])}`),
      ex: [
        EX(AL(SILNIA, [['Silnia_0_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Silnia(0));'], ['Silnia_5_Zwraca120', 'Assert.AreEqual(120, Algorytmy.Silnia(5));'], ['Silnia_20_DuzaLiczba', 'Assert.AreEqual(2432902008176640000, Algorytmy.Silnia(20));'], ['Fibonacci_10_Zwraca55', 'Assert.AreEqual(55, Algorytmy.Fibonacci(10));']]), T('20! to ponad 2 trylionów – mieści się tylko w <code>long</code>.', '20! is over 2 quintillion – it fits only in <code>long</code>.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi 0! (silnia z zera)?', 'What is 0! (zero factorial)?'), ['1', '0', T('nie istnieje', 'undefined'), '10'], T('Z definicji 0! = 1 – pętla mnożąca się nie wykonuje i zostaje wartość startowa 1.', 'By definition 0! = 1 – the multiplying loop does not run and the start value 1 remains.')),
        QZ(1, T('Ile wynosi <code>Fibonacci(6)</code>, jeśli F(0) = 0 i F(1) = 1?', 'What is <code>Fibonacci(6)</code> if F(0) = 0 and F(1) = 1?'), ['8', '5', '13', '6'], T('0, 1, 1, 2, 3, 5, 8 – szósty wyraz (od zera) to 8.', '0, 1, 1, 2, 3, 5, 8 – the sixth term (from zero) is 8.')),
        QZ(1, T('Dlaczego <code>Silnia</code> zwraca <code>long</code>, a nie <code>int</code>?', 'Why does <code>Silnia</code> return <code>long</code> rather than <code>int</code>?'), [T('bo już 13! nie mieści się w int', 'because already 13! does not fit in int'), T('bo long jest szybszy', 'because long is faster'), T('bo int nie mnoży', 'because int cannot multiply'), T('bo MSTest nie porównuje int', 'because MSTest cannot compare int')], T('int sięga ok. 2,1 mld, a 13! = 6 227 020 800.', 'int reaches about 2.1 billion, and 13! = 6,227,020,800.')),
        FILL(1, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), AL(SILNIA, [['Silnia_5', 'Assert.AreEqual(___, Algorytmy.Silnia(5));']]), ['120'], T('1 · 2 · 3 · 4 · 5 = 120.', '1 · 2 · 3 · 4 · 5 = 120.')),
        FILL(1, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), AL(SILNIA, [['Fibonacci_10', 'Assert.AreEqual(___, Algorytmy.Fibonacci(10));']]), ['55'], T('0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.', '0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.')),
        RES(2, AL(SILNIA, [['Silnia_0', 'Assert.AreEqual(1, Algorytmy.Silnia(0));'], ['Silnia_1', 'Assert.AreEqual(1, Algorytmy.Silnia(1));'], ['Silnia_3', 'Assert.AreEqual(9, Algorytmy.Silnia(3));'], ['Silnia_4', 'Assert.AreEqual(24, Algorytmy.Silnia(4));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('3! = 6, nie 9.', '3! = 6, not 9.')),
        WHICH(2, AL(SILNIA, [['Fibonacci_0', 'Assert.AreEqual(1, Algorytmy.Fibonacci(0));'], ['Fibonacci_2', 'Assert.AreEqual(1, Algorytmy.Fibonacci(2));'], ['Fibonacci_7', 'Assert.AreEqual(13, Algorytmy.Fibonacci(7));']]), ['Fibonacci_0', 'Fibonacci_2', '—', 'Fibonacci_0, Fibonacci_7'], T('F(0) = 0, a test oczekuje 1. F(2) = 1 i F(7) = 13 są dobre.', 'F(0) = 0, but the test expects 1. F(2) = 1 and F(7) = 13 are right.')),
        BUG(2, { 'Algorytmy.cs': SILNIA.replace('for (int i = 2; i <= n; i++)', 'for (int i = 2; i < n; i++)'), 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['Silnia_1_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Silnia(1));'], ['Silnia_5_Zwraca120', 'Assert.AreEqual(120, Algorytmy.Silnia(5));']]) }, 'for (int i = 2; i < n; i++)', 'for (int i = 2; i <= n; i++)', T('Pętla do <code>i &lt; n</code> pomija ostatni czynnik – 5! wychodzi 24.', 'A loop up to <code>i &lt; n</code> skips the last factor – 5! comes out as 24.'), { file: 'Algorytmy.cs', noerr: true }),
        TESTS(2, T('Napisz testy metody <code>Silnia</code>, które wykryją każdą błędną wersję.', 'Write tests of <code>Silnia</code> that catch every buggy version.'),
          { 'Algorytmy.cs': SILNIA }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', []),
          MST('Matematyka', 'AlgorytmyTests', [['Silnia_0_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Silnia(0));'], ['Silnia_5_Zwraca120', 'Assert.AreEqual(120, Algorytmy.Silnia(5));']]),
          [[T('start od 0', 'starts at 0'), 'long wynik = 1;', 'long wynik = 0;'], [T('pętla bez ostatniego czynnika', 'loop without the last factor'), 'i <= n', 'i < n'], [T('dodawanie zamiast mnożenia', 'adding instead of multiplying'), 'wynik *= i;', 'wynik += i;']],
          T('<code>Silnia(0) == 1</code> i <code>Silnia(5) == 120</code> wystarczą.', '<code>Silnia(0) == 1</code> and <code>Silnia(5) == 120</code> are enough.')),
        TESTS(2, T('Napisz testy metody <code>Fibonacci</code>.', 'Write tests of <code>Fibonacci</code>.'),
          { 'Algorytmy.cs': SILNIA }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', []),
          MST('Matematyka', 'AlgorytmyTests', [['Fibonacci_0_Zwraca0', 'Assert.AreEqual(0, Algorytmy.Fibonacci(0));'], ['Fibonacci_10_Zwraca55', 'Assert.AreEqual(55, Algorytmy.Fibonacci(10));']]),
          [[T('zwraca następny wyraz', 'returns the next term'), 'return a;', 'return b;'], [T('ciąg zaczyna się od 1, 1', 'the sequence starts 1, 1'), 'long a = 0, b = 1;', 'long a = 1, b = 1;'], [T('pętla o krok krótsza', 'the loop is one step short'), 'k < n', 'k < n - 1']],
          T('Np. <code>Fibonacci(0) == 0</code> i <code>Fibonacci(10) == 55</code>.', 'E.g. <code>Fibonacci(0) == 0</code> and <code>Fibonacci(10) == 55</code>.')),
        IMPL(3, T('Napisz <code>Fibonacci(int n)</code> zwracające <code>long</code>. Test dla n = 50 wymaga wersji z pętlą (rekurencja jest za wolna).', 'Write <code>Fibonacci(int n)</code> returning <code>long</code>. The n = 50 test needs a loop version (recursion is too slow).'),
          { 'AlgorytmyTests.cs': MST('Matematyka', 'AlgorytmyTests', [['Fibonacci_0', 'Assert.AreEqual(0, Algorytmy.Fibonacci(0));'], ['Fibonacci_1', 'Assert.AreEqual(1, Algorytmy.Fibonacci(1));'], ['Fibonacci_10', 'Assert.AreEqual(55, Algorytmy.Fibonacci(10));'], ['Fibonacci_50', 'Assert.AreEqual(12586269025, Algorytmy.Fibonacci(50));']]) }, 'Algorytmy.cs',
          NSC('Matematyka', 'public static class Algorytmy\n{\n    public static long Fibonacci(int n)\n    {\n        return 0;\n    }\n}'),
          NSC('Matematyka', 'public static class Algorytmy\n{\n    public static long Fibonacci(int n)\n    {\n        long a = 0, b = 1;\n        for (int k = 0; k < n; k++)\n        {\n            long t = a + b;\n            a = b;\n            b = t;\n        }\n        return a;\n    }\n}'),
          T('Dwie zmienne <code>long a = 0, b = 1;</code>; n razy: <code>t = a + b; a = b; b = t;</code>; zwróć <code>a</code>.', 'Two variables <code>long a = 0, b = 1;</code>; n times: <code>t = a + b; a = b; b = t;</code>; return <code>a</code>.')),
        TESTS(3, T('Napisz testy <code>Silnia</code>. Jedna z błędnych wersji liczy w <code>int</code> – wykryjesz ją tylko dużą liczbą.', 'Write <code>Silnia</code> tests. One buggy version computes in <code>int</code> – only a large number catches it.'),
          { 'Algorytmy.cs': SILNIA }, 'AlgorytmyTests.cs', MST('Matematyka', 'AlgorytmyTests', []),
          MST('Matematyka', 'AlgorytmyTests', [['Silnia_0_Zwraca1', 'Assert.AreEqual(1, Algorytmy.Silnia(0));'], ['Silnia_5_Zwraca120', 'Assert.AreEqual(120, Algorytmy.Silnia(5));'], ['Silnia_20_DuzaLiczba', 'Assert.AreEqual(2432902008176640000, Algorytmy.Silnia(20));']]),
          [[T('liczy w int (przepełnienie)', 'computes in int (overflow)'), 'long wynik = 1;', 'int wynik = 1;'], [T('start od 0', 'starts at 0'), 'long wynik = 1;', 'long wynik = 0;'], [T('pętla bez ostatniego czynnika', 'loop without the last factor'), 'i <= n', 'i < n']],
          T('Dodaj test dla n ≥ 13, np. <code>Assert.AreEqual(2432902008176640000, Algorytmy.Silnia(20));</code>', 'Add a test for n ≥ 13, e.g. <code>Assert.AreEqual(2432902008176640000, Algorytmy.Silnia(20));</code>'), { min: 2 }),
        QZ(3, T('Wersja <code>Silnia</code> liczona w <code>int</code> dla n = 13 zwraca 1932053504 zamiast 6227020800. Czego to uczy o testach?', 'A <code>Silnia</code> computed in <code>int</code> returns 1932053504 instead of 6227020800 for n = 13. What does it teach about tests?'), [T('trzeba testować także duże wartości – małe nie wykryją przepełnienia', 'large values must be tested too – small ones do not catch overflow'), T('silni nie da się testować', 'factorial cannot be tested'), T('wystarczy test dla 0', 'a test for 0 is enough'), T('int zawsze jest lepszy', 'int is always better')], T('Przepełnienie po cichu „zawija” liczbę – bez testu dużej wartości błąd przejdzie niezauważony.', 'Overflow silently “wraps” the number – without a large-value test the bug goes unnoticed.')),
      ],
    },
  ],
});

// zadania praktyczne
const ALM = (tests, o) => MST('Matematyka', 'AlgorytmyTests', tests, o);
MORE('matematyka', 0, [
  TESTS(1, T('Napisz test <code>Nwd</code>: NWD(12, 8) = 4.', 'Write a test of <code>Nwd</code>: GCD(12, 8) = 4.'), { 'Algorytmy.cs': NWD }, 'AlgorytmyTests.cs', ALM([['Nwd_12i8_Zwraca4', '']]),
    ALM([['Nwd_12i8_Zwraca4', 'Assert.AreEqual(4, Algorytmy.Nwd(12, 8));']]),
    [[T('zwraca b (zawsze 0)', 'returns b (always 0)'), 'return a;', 'return b;'], [T('wynik o 1 za duży', 'the result 1 too big'), 'return a;', 'return a + 1;']],
    T('<code>Assert.AreEqual(4, Algorytmy.Nwd(12, 8));</code>', '<code>Assert.AreEqual(4, Algorytmy.Nwd(12, 8));</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Algorytmy</code> metodę <code>public static bool WzgledniePierwsze(int a, int b)</code> – czy NWD(a, b) = 1.', 'The tests are ready. Add <code>public static bool WzgledniePierwsze(int a, int b)</code> to the <code>Algorytmy</code> class – whether GCD(a, b) = 1.'), { 'AlgorytmyTests.cs': ALM([['Wzglednie_8i15_True', 'Assert.IsTrue(Algorytmy.WzgledniePierwsze(8, 15));'], ['Wzglednie_12i18_False', 'Assert.IsFalse(Algorytmy.WzgledniePierwsze(12, 18));'], ['Wzglednie_1i1_True', 'Assert.IsTrue(Algorytmy.WzgledniePierwsze(1, 1));'], ['Wzglednie_7i7_False', 'Assert.IsFalse(Algorytmy.WzgledniePierwsze(7, 7));']]) }, 'Algorytmy.cs', CSADD(NWD, '// TODO: public static bool WzgledniePierwsze(int a, int b)'), CSADD(NWD, 'public static bool WzgledniePierwsze(int a, int b)\n{\n    return Nwd(a, b) == 1;\n}'), T('Skorzystaj z gotowej metody: <code>return Nwd(a, b) == 1;</code>', 'Use the existing method: <code>return Nwd(a, b) == 1;</code>')),
]);
MORE('matematyka', 1, [
  TESTS(1, T('Napisz test <code>Sito(7)</code>: wynik to lista {2, 3, 5, 7} (<code>CollectionAssert.AreEqual</code>).', 'Write a test of <code>Sito(7)</code>: the result is the list {2, 3, 5, 7} (<code>CollectionAssert.AreEqual</code>).'), { 'Algorytmy.cs': PIERWSZE }, 'AlgorytmyTests.cs', ALM([['Sito_7', '']]),
    ALM([['Sito_7', 'CollectionAssert.AreEqual(new List<int> { 2, 3, 5, 7 }, Algorytmy.Sito(7));']]),
    [[T('pomija n', 'skips n'), 'for (int i = 2; i <= n; i++)', 'for (int i = 2; i < n; i++)'], [T('pomija 2', 'skips 2'), 'for (int i = 2; i <= n; i++)', 'for (int i = 3; i <= n; i++)']],
    T('n = 7 jest liczbą pierwszą – sprawdzisz, że górna granica jest włączona.', 'n = 7 is prime – you check the upper limit is included.')),
  TESTS(3, T('Napisz testy <code>CzyPierwsza</code> dla kwadratów liczb pierwszych i liczby parzystej: 4, 25 i 49 nie są pierwsze, a 97 jest.', 'Write tests of <code>CzyPierwsza</code> for squares of primes and an even number: 4, 25 and 49 are not prime, and 97 is.'), { 'Algorytmy.cs': PIERWSZE }, 'AlgorytmyTests.cs', ALM([['CzyPierwsza_Kwadraty', ''], ['CzyPierwsza_97', '']]),
    ALM([['CzyPierwsza_Kwadraty', 'Assert.IsFalse(Algorytmy.CzyPierwsza(4));\nAssert.IsFalse(Algorytmy.CzyPierwsza(25));\nAssert.IsFalse(Algorytmy.CzyPierwsza(49));'], ['CzyPierwsza_97', 'Assert.IsTrue(Algorytmy.CzyPierwsza(97));']]),
    [[T('&lt; zamiast &lt;=', '&lt; instead of &lt;='), 'for (int i = 2; i * i <= n; i++)', 'for (int i = 2; i * i < n; i++)'], [T('pomija dzielnik 2', 'skips the divisor 2'), 'for (int i = 2; i * i <= n; i++)', 'for (int i = 3; i * i <= n; i++)'], [T('zbyt krótka pętla', 'too short a loop'), 'for (int i = 2; i * i <= n; i++)', 'for (int i = 2; i < 5; i++)']],
    T('Kwadraty liczb pierwszych (25 = 5 · 5) to wartość brzegowa warunku <code>i * i &lt;= n</code>; 97 sprawdza, że pętla nie odrzuca liczb pierwszych.', 'Squares of primes (25 = 5 · 5) are the boundary value of the <code>i * i &lt;= n</code> condition; 97 checks the loop does not reject primes.'), { min: 2 }),
]);
MORE('matematyka', 2, [
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Algorytmy</code> metodę <code>public static long Potega(int a, int n)</code> – a do potęgi n (n ≥ 0), bez <code>Math.Pow</code>.', 'The tests are ready. Add <code>public static long Potega(int a, int n)</code> to the <code>Algorytmy</code> class – a to the power of n (n ≥ 0), without <code>Math.Pow</code>.'), { 'AlgorytmyTests.cs': ALM([['Potega_2do10', 'Assert.AreEqual(1024L, Algorytmy.Potega(2, 10));'], ['Potega_Do0', 'Assert.AreEqual(1L, Algorytmy.Potega(7, 0));'], ['Potega_Ujemna', 'Assert.AreEqual(-27L, Algorytmy.Potega(-3, 3));'], ['Potega_Duza', 'Assert.AreEqual(10000000000L, Algorytmy.Potega(10, 10));']]) }, 'Algorytmy.cs', CSADD(SILNIA, '// TODO: public static long Potega(int a, int n)'), CSADD(SILNIA, 'public static long Potega(int a, int n)\n{\n    long wynik = 1;\n    for (int i = 0; i < n; i++)\n    {\n        wynik *= a;\n    }\n    return wynik;\n}'), T('Pętla mnożąca <code>long wynik = 1</code> n razy przez a – 10<sup>10</sup> nie zmieści się w <code>int</code>.', 'A loop multiplying <code>long wynik = 1</code> n times by a – 10<sup>10</sup> does not fit in an <code>int</code>.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Algorytmy</code> metodę <code>public static int ZeraSilni(int n)</code> – liczba zer na końcu n! (bez liczenia silni: n/5 + n/25 + n/125 + …).', 'The tests are ready. Add <code>public static int ZeraSilni(int n)</code> to the <code>Algorytmy</code> class – the number of trailing zeros of n! (without computing the factorial: n/5 + n/25 + n/125 + …).'), { 'AlgorytmyTests.cs': ALM([['ZeraSilni_4', 'Assert.AreEqual(0, Algorytmy.ZeraSilni(4));'], ['ZeraSilni_10', 'Assert.AreEqual(2, Algorytmy.ZeraSilni(10));'], ['ZeraSilni_25', 'Assert.AreEqual(6, Algorytmy.ZeraSilni(25));'], ['ZeraSilni_100', 'Assert.AreEqual(24, Algorytmy.ZeraSilni(100));'], ['ZeraSilni_ZgodneZSilnia', 'for (int n = 0; n <= 20; n++)\n{\n    long s = Algorytmy.Silnia(n);\n    int zera = 0;\n    while (s % 10 == 0)\n    {\n        zera++;\n        s /= 10;\n    }\n    Assert.AreEqual(zera, Algorytmy.ZeraSilni(n), $"n = {n}");\n}']]) }, 'Algorytmy.cs', CSADD(SILNIA, '// TODO: public static int ZeraSilni(int n)'), CSADD(SILNIA, 'public static int ZeraSilni(int n)\n{\n    int zera = 0;\n    for (int p = 5; p <= n; p *= 5)\n    {\n        zera += n / p;\n    }\n    return zera;\n}'), T('Każde zero na końcu to para 2 · 5, a piątek jest mniej: <code>for (int p = 5; p &lt;= n; p *= 5) zera += n / p;</code>', 'Each trailing zero is a pair 2 · 5, and fives are rarer: <code>for (int p = 5; p &lt;= n; p *= 5) zera += n / p;</code>')),
]);
