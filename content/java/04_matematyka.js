// Dział 4: Algorytmy matematyczne
const NWD = PK('matematyka', c`public class Algorytmy {

    public static int nwd(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static int nww(int a, int b) {
        return a / nwd(a, b) * b;
    }
}`);
const PIERWSZE = PK('matematyka', c`public class Algorytmy {

    public static boolean czyPierwsza(int n) {
        if (n < 2) {
            return false;
        }
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }

    public static boolean czyDoskonala(int n) {
        int suma = 0;
        for (int d = 1; d < n; d++) {
            if (n % d == 0) {
                suma += d;
            }
        }
        return n > 0 && suma == n;
    }

    public static List<Integer> sito(int n) {
        boolean[] skreslona = new boolean[n + 1];
        List<Integer> pierwsze = new ArrayList<>();
        for (int i = 2; i <= n; i++) {
            if (!skreslona[i]) {
                pierwsze.add(i);
                for (int j = i * i; j <= n; j += i) {
                    skreslona[j] = true;
                }
            }
        }
        return pierwsze;
    }
}`);
const SILNIA = PK('matematyka', c`public class Algorytmy {

    public static long silnia(int n) {
        long wynik = 1;
        for (int i = 2; i <= n; i++) {
            wynik *= i;
        }
        return wynik;
    }

    public static long fibonacci(int n) {
        long a = 0, b = 1;
        for (int i = 0; i < n; i++) {
            long t = a + b;
            a = b;
            b = t;
        }
        return a;
    }
}`);
const AT = (app, tests, o) => ({ 'Algorytmy.java': app, 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', tests, o) });
const MAIN_NWD = MAIN('matematyka', 'Scanner sc = new Scanner(System.in);\nSystem.out.print("a = ");\nint a = sc.nextInt();\nSystem.out.print("b = ");\nint b = sc.nextInt();\nSystem.out.println("NWD = " + Algorytmy.nwd(a, b));\nSystem.out.println("NWW = " + Algorytmy.nww(a, b));');

CH({
  id: 'matematyka',
  icon: { strazak: '🧮', fotograf: '📐', nauczyciel: '➗' },
  name: { neutral: T('Algorytmy matematyczne', 'Mathematical algorithms'), strazak: T('Obliczenia w centrum dowodzenia', 'Command-centre calculations'), fotograf: T('Geometria kadru', 'Frame geometry'), nauczyciel: T('Matematyka na tablicy', 'Maths on the board') },
  topic: T('NWD i NWW (Euklides), liczby pierwsze i doskonałe, sito Eratostenesa, silnia, Fibonacci', 'GCD and LCM (Euclid), prime and perfect numbers, the sieve of Eratosthenes, factorial, Fibonacci'),
  outcomes: T('Testuje typowe algorytmy z arkuszy INF.04: dobiera przypadki zwykłe, szczególne (0, 1, liczby pierwsze) i duże wartości.', 'Tests typical INF.04 algorithms: picks ordinary cases, special ones (0, 1, primes) and large values.'),
  lessons: [
    {
      id: 'java-nwd', title: T('NWD i NWW – algorytm Euklidesa', 'GCD and LCM – Euclid\'s algorithm'),
      theory: T(`<p>Algorytm Euklidesa liczy <b>największy wspólny dzielnik</b>: dopóki <code>b ≠ 0</code>, zamieniamy parę <code>(a, b)</code> na <code>(b, a % b)</code>. <b>NWW</b> liczymy ze wzoru <code>a / nwd(a, b) * b</code> (najpierw dzielenie – mniejsze ryzyko przepełnienia <code>int</code>).</p>
${PRE(NWD)}
${TABLE(['przypadek', 'przykład', 'dlaczego warto'], [
  ['zwykły', '<code>nwd(12, 18) = 6</code>', 'podstawowe działanie'],
  ['odwrotna kolejność', '<code>nwd(18, 12) = 6</code>', 'algorytm nie może zależeć od kolejności'],
  ['liczby względnie pierwsze', '<code>nwd(7, 9) = 1</code>', 'wynik 1'],
  ['jedna dzieli drugą', '<code>nwd(5, 15) = 5</code>', 'reszta od razu 0'],
  ['zero', '<code>nwd(7, 0) = 7</code>', 'przypadek brzegowy pętli'],
])}
${EXAM('arkusze często każą „przetestować funkcję dla co najmniej trzech par liczb”. Wybierz pary, które sprawdzają różne gałęzie: zwykłą, odwrotną kolejność i jedną z zerem albo jedynką.')}`,
      `<p>Euclid's algorithm computes the <b>greatest common divisor</b>: while <code>b ≠ 0</code>, replace the pair <code>(a, b)</code> with <code>(b, a % b)</code>. The <b>LCM</b> comes from <code>a / nwd(a, b) * b</code> (dividing first – less risk of <code>int</code> overflow).</p>
${PRE(NWD)}
${TABLE(['case', 'example', 'why it is worth it'], [
  ['ordinary', '<code>nwd(12, 18) = 6</code>', 'basic behaviour'],
  ['reversed order', '<code>nwd(18, 12) = 6</code>', 'the algorithm must not depend on the order'],
  ['coprime numbers', '<code>nwd(7, 9) = 1</code>', 'result 1'],
  ['one divides the other', '<code>nwd(5, 15) = 5</code>', 'the remainder is 0 at once'],
  ['zero', '<code>nwd(7, 0) = 7</code>', 'a loop edge case'],
])}
${EXAM('sheets often say “test the function for at least three pairs of numbers”. Choose pairs that exercise different branches: ordinary, reversed order and one with zero or one.')}`),
      ex: [
        EX(AT(NWD, [['nwd_12i18_zwraca6', 'assertEquals(6, Algorytmy.nwd(12, 18));'], ['nwd_odwrotnie_zwraca6', 'assertEquals(6, Algorytmy.nwd(18, 12));'], ['nwd_wzgledniePierwsze_zwraca1', 'assertEquals(1, Algorytmy.nwd(7, 9));'], ['nww_4i6_zwraca12', 'assertEquals(12, Algorytmy.nww(4, 6));']]), T('Cztery przypadki NWD i NWW – wszystkie zielone.', 'Four GCD and LCM cases – all green.'), { scene: { s: 'tests' } }),
        EX({ 'Algorytmy.java': NWD, 'Main.java': MAIN_NWD }, T('Aplikacja konsolowa dla 24 i 36.', 'The console app for 24 and 36.'), { main: 'Main.java', stdin: '24\n36\n' }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi <code>nwd(12, 18)</code>?', 'What is <code>nwd(12, 18)</code>?'), ['6', '3', '36', '2'], T('Dzielniki wspólne 12 i 18: 1, 2, 3, 6 – największy to 6.', 'Common divisors of 12 and 18: 1, 2, 3, 6 – the greatest is 6.')),
        QZ(1, T('Ile wynosi <code>nww(4, 6)</code>?', 'What is <code>nww(4, 6)</code>?'), ['12', '24', '2', '10'], T('4 / nwd(4, 6) · 6 = 4 / 2 · 6 = 12.', '4 / nwd(4, 6) · 6 = 4 / 2 · 6 = 12.')),
        QZ(1, T('Który przypadek testowy sprawdza liczby <b>względnie pierwsze</b>?', 'Which test case checks <b>coprime</b> numbers?'), ['nwd(8, 9) = 1', 'nwd(8, 4) = 4', 'nwd(8, 8) = 8', 'nwd(8, 0) = 8'], T('Względnie pierwsze = jedynym wspólnym dzielnikiem jest 1.', 'Coprime = the only common divisor is 1.')),
        FILL(1, T('Wpisz oczekiwany wynik <code>nwd(5, 15)</code>.', 'Enter the expected result of <code>nwd(5, 15)</code>.'), AT(NWD, [['nwd_5i15', 'assertEquals(___, Algorytmy.nwd(5, 15));']]), ['5'], T('5 dzieli 15, więc NWD to 5.', '5 divides 15, so the GCD is 5.')),
        FILL(1, T('Uzupełnij nazwę testowanej metody NWW.', 'Complete the name of the tested LCM method.'), AT(NWD, [['nww_3i5_zwraca15', 'assertEquals(15, Algorytmy.___(3, 5));']]), ['nww'], T('<code>Algorytmy.nww(3, 5)</code> = 15.', '<code>Algorytmy.nww(3, 5)</code> = 15.')),
        RES(2, AT(NWD, [['nwd_7i0', 'assertEquals(7, Algorytmy.nwd(7, 0));'], ['nwd_0i7', 'assertEquals(7, Algorytmy.nwd(0, 7));'], ['nww_6i8', 'assertEquals(48, Algorytmy.nww(6, 8));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('NWW(6, 8) = 24, nie 48 (48 to iloczyn). Oba przypadki z zerem dają 7.', 'LCM(6, 8) = 24, not 48 (48 is the product). Both zero cases give 7.')),
        OUT(2, { 'Algorytmy.java': NWD, 'Main.java': MAIN_NWD }, ['a = 8\nb = 12\nNWD = 4\nNWW = 24', 'a = 8\nb = 12\nNWD = 4\nNWW = 96', 'a = 8\nb = 12\nNWD = 2\nNWW = 24', 'a = 8\nb = 12\nNWD = 8\nNWW = 12'], T('NWD(8, 12) = 4, NWW = 8 / 4 · 12 = 24.', 'GCD(8, 12) = 4, LCM = 8 / 4 · 12 = 24.'), { stdin: '8\n12\n', main: 'Main.java' }),
        BUG(2, { 'Algorytmy.java': NWD.replace('            a = b;\n            b = r;', '            b = a;\n            a = r;'), 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', [['nwd_12i18_zwraca6', 'assertEquals(6, Algorytmy.nwd(12, 18));'], ['nwd_18i12_zwraca6', 'assertEquals(6, Algorytmy.nwd(18, 12));']]) }, '            b = a;', '            int t = a; a = b; b = r;', T('W kroku Euklidesa nowa para to <code>(b, a % b)</code>: najpierw <code>a = b</code>, potem <code>b = r</code>. Zamiana kolejności psuje algorytm.', 'In Euclid\'s step the new pair is <code>(b, a % b)</code>: first <code>a = b</code>, then <code>b = r</code>. Swapping the order breaks the algorithm.'), { file: 'Algorytmy.java', noerr: true, fixcheck: false }),
        WHICH(2, AT(NWD, [['nwd_jedynka', 'assertEquals(1, Algorytmy.nwd(1, 99));'], ['nwd_takieSame', 'assertEquals(9, Algorytmy.nwd(9, 9));'], ['nww_takieSame', 'assertEquals(81, Algorytmy.nww(9, 9));']]), ['nww_takieSame()', 'nwd_takieSame()', '—', 'nwd_jedynka(), nww_takieSame()'], T('NWW(9, 9) = 9 – liczba jest wielokrotnością samej siebie.', 'LCM(9, 9) = 9 – a number is a multiple of itself.')),
        TESTS(2, T('Napisz trzy testy <code>nwd</code>: zwykła para, ta sama para w odwrotnej kolejności i liczby względnie pierwsze.', 'Write three tests of <code>nwd</code>: an ordinary pair, the same pair reversed and coprime numbers.'),
          { 'Algorytmy.java': NWD }, 'AlgorytmyTest.java', JT('matematyka', 'AlgorytmyTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('matematyka', 'AlgorytmyTest', [['nwd_12i18_zwraca6', 'assertEquals(6, Algorytmy.nwd(12, 18));'], ['nwd_18i12_zwraca6', 'assertEquals(6, Algorytmy.nwd(18, 12));'], ['nwd_7i9_zwraca1', 'assertEquals(1, Algorytmy.nwd(7, 9));']]),
          [[T('zwraca mniejszą liczbę', 'returns the smaller number'), 'while (b != 0) {', 'if (a > b) { a = b; }\n        while (b != 0 && a < 0) {'], [T('zwraca a % b', 'returns a % b'), '        return a;\n    }\n\n    public static int nww', '        return a % (b == 0 ? 1 : b) + 0;\n    }\n\n    public static int nww'], [T('zwraca zawsze 1', 'always returns 1'), '        return a;\n    }\n\n    public static int nww', '        return 1;\n    }\n\n    public static int nww']],
          T('Np. 12 i 18 → 6, 18 i 12 → 6, 7 i 9 → 1. Para względnie pierwsza wykrywa „zwraca mniejszą”, a para zwykła – „zawsze 1”.', 'E.g. 12 and 18 → 6, 18 and 12 → 6, 7 and 9 → 1. The coprime pair catches “returns the smaller”, the ordinary pair – “always 1”.'), { min: 3 }),
        IMPL(3, T('Napisz metody <code>nwd</code> (algorytm Euklidesa z resztą) i <code>nww</code>.', 'Write <code>nwd</code> (Euclid\'s algorithm with remainders) and <code>nww</code>.'),
          { 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', [['nwd_12i18', 'assertEquals(6, Algorytmy.nwd(12, 18));'], ['nwd_18i12', 'assertEquals(6, Algorytmy.nwd(18, 12));'], ['nwd_7i0', 'assertEquals(7, Algorytmy.nwd(7, 0));'], ['nww_4i6', 'assertEquals(12, Algorytmy.nww(4, 6));'], ['nww_duze', 'assertEquals(1000000, Algorytmy.nww(1000000, 500000));']]) }, 'Algorytmy.java',
          PK('matematyka', 'public class Algorytmy {\n\n    public static int nwd(int a, int b) {\n        return 0;\n    }\n\n    public static int nww(int a, int b) {\n        return 0;\n    }\n}'), NWD,
          T('<code>while (b != 0) { int r = a % b; a = b; b = r; } return a;</code>, a NWW: <code>a / nwd(a, b) * b</code> – przy <code>a * b / nwd</code> iloczyn 10<sup>6</sup> · 5·10<sup>5</sup> przepełni <code>int</code>.', '<code>while (b != 0) { int r = a % b; a = b; b = r; } return a;</code>, and LCM: <code>a / nwd(a, b) * b</code> – with <code>a * b / nwd</code> the product 10<sup>6</sup> · 5·10<sup>5</sup> overflows <code>int</code>.')),
        QZ(3, T('Dlaczego w <code>nww</code> piszemy <code>a / nwd(a, b) * b</code>, a nie <code>a * b / nwd(a, b)</code>?', 'Why do we write <code>a / nwd(a, b) * b</code> in <code>nww</code> rather than <code>a * b / nwd(a, b)</code>?'), [T('żeby uniknąć przepełnienia int przy dużych liczbach', 'to avoid int overflow for large numbers'), T('bo mnożenie jest wolniejsze', 'because multiplication is slower'), T('bo dzielenie przez NWD może dać ułamek', 'because dividing by the GCD can give a fraction'), T('to bez znaczenia – wynik jest zawsze ten sam', 'it does not matter – the result is always the same')], T('<code>int</code> mieści do ~2,1 mld. Iloczyn <code>a * b</code> może tę granicę przekroczyć, a w Javie <code>int</code> „przekręca się” bez wyjątku na wartość ujemną.', '<code>int</code> holds up to ~2.1 billion. The product <code>a * b</code> can exceed it, and in Java an <code>int</code> silently wraps to a negative value.')),
        OUT(3, { 'Main.java': MAIN('matematyka', 'int a = 1000000;\nint b = 500000;\nSystem.out.println(a * b);\nSystem.out.println((long) a * b);') }, ['1783793664\n500000000000', '500000000000\n500000000000', '-1783793664\n500000000000', 'ArithmeticException'], T('500 000 000 000 nie mieści się w <code>int</code> – wynik „zawija się” modulo 2<sup>32</sup>. Rzutowanie na <code>long</code> przed mnożeniem daje poprawny wynik.', '500,000,000,000 does not fit in an <code>int</code> – the result wraps modulo 2<sup>32</sup>. Casting to <code>long</code> before multiplying gives the right result.')),
      ],
    },
    {
      id: 'java-pierwsze', title: T('Liczby pierwsze, doskonałe i sito', 'Prime and perfect numbers and the sieve'),
      theory: T(`<p>Liczba pierwsza ma dokładnie dwa dzielniki: 1 i siebie. Liczba doskonała jest równa sumie swoich dzielników mniejszych od niej (6 = 1 + 2 + 3). Sito Eratostenesa zwraca listę liczb pierwszych do <code>n</code>.</p>
${PRE(PIERWSZE)}
${TABLE(['metoda', 'przypadki warte testu'], [
  ['<code>czyPierwsza</code>', '0, 1 (nie są pierwsze!), 2 (jedyna parzysta), 9 i 25 (kwadraty liczb pierwszych), 97'],
  ['<code>czyDoskonala</code>', '6, 28 (tak), 12 (nie – suma 16), 1 (nie)'],
  ['<code>sito</code>', '<code>sito(10)</code> = [2, 3, 5, 7], <code>sito(1)</code> = [] (pusta lista)'],
])}
<p>Listy porównuje się jednym <code>assertEquals</code> – dwie listy są równe, gdy mają te same elementy w tej samej kolejności:</p>
${PRE('assertEquals(List.of(2, 3, 5, 7), Algorytmy.sito(10));')}
${TIP('9 i 25 to pułapki: zły warunek pętli <code>i * i &lt; n</code> (zamiast <code>&lt;=</code>) uzna je za pierwsze.')}`,
      `<p>A prime has exactly two divisors: 1 and itself. A perfect number equals the sum of its divisors smaller than itself (6 = 1 + 2 + 3). The sieve of Eratosthenes returns the list of primes up to <code>n</code>.</p>
${PRE(PIERWSZE)}
${TABLE(['method', 'cases worth testing'], [
  ['<code>czyPierwsza</code>', '0, 1 (not prime!), 2 (the only even one), 9 and 25 (squares of primes), 97'],
  ['<code>czyDoskonala</code>', '6, 28 (yes), 12 (no – sum 16), 1 (no)'],
  ['<code>sito</code>', '<code>sito(10)</code> = [2, 3, 5, 7], <code>sito(1)</code> = [] (empty list)'],
])}
<p>Lists are compared with one <code>assertEquals</code> – two lists are equal when they have the same elements in the same order:</p>
${PRE('assertEquals(List.of(2, 3, 5, 7), Algorytmy.sito(10));')}
${TIP('9 and 25 are traps: a wrong loop condition <code>i * i &lt; n</code> (instead of <code>&lt;=</code>) treats them as primes.')}`),
      ex: [
        EX(AT(PIERWSZE, [['czyPierwsza_2_true', 'assertTrue(Algorytmy.czyPierwsza(2));'], ['czyPierwsza_1_false', 'assertFalse(Algorytmy.czyPierwsza(1));'], ['czyPierwsza_9_false', 'assertFalse(Algorytmy.czyPierwsza(9));'], ['czyDoskonala_28_true', 'assertTrue(Algorytmy.czyDoskonala(28));'], ['sito_10', 'assertEquals(List.of(2, 3, 5, 7), Algorytmy.sito(10));']]), T('Przypadki szczególne liczb pierwszych i sito – zielone.', 'Special prime cases and the sieve – green.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Czy 1 jest liczbą pierwszą?', 'Is 1 a prime number?'), [T('nie – ma tylko jeden dzielnik', 'no – it has only one divisor'), T('tak', 'yes'), T('tylko w Javie', 'only in Java'), T('zależy od algorytmu', 'it depends on the algorithm')], T('Liczba pierwsza ma dokładnie dwa dzielniki. 1 ma jeden, więc nie jest pierwsza.', 'A prime has exactly two divisors. 1 has one, so it is not prime.')),
        QZ(1, T('Która liczba jest doskonała?', 'Which number is perfect?'), ['6', '12', '8', '10'], T('6 = 1 + 2 + 3. Dla 12: 1+2+3+4+6 = 16.', '6 = 1 + 2 + 3. For 12: 1+2+3+4+6 = 16.')),
        QZ(1, T('Co zwróci <code>Algorytmy.sito(10)</code>?', 'What does <code>Algorytmy.sito(10)</code> return?'), ['[2, 3, 5, 7]', '[1, 2, 3, 5, 7]', '[2, 3, 5, 7, 9]', '[3, 5, 7]'], T('Liczby pierwsze do 10: 2, 3, 5, 7.', 'Primes up to 10: 2, 3, 5, 7.')),
        FILL(1, T('Uzupełnij asercję: 97 jest liczbą pierwszą.', 'Complete the assertion: 97 is a prime.'), AT(PIERWSZE, [['czyPierwsza_97', '___(Algorytmy.czyPierwsza(97));']]), ['assertTrue'], T('<code>assertTrue(Algorytmy.czyPierwsza(97));</code>', '<code>assertTrue(Algorytmy.czyPierwsza(97));</code>')),
        FILL(1, T('Uzupełnij oczekiwaną listę liczb pierwszych do 7.', 'Complete the expected list of primes up to 7.'), AT(PIERWSZE, [['sito_7', 'assertEquals(List.of(___), Algorytmy.sito(7));']]), [['2, 3, 5, 7', '2,3,5,7']], T('<code>List.of(2, 3, 5, 7)</code> – 7 też jest pierwsza i mieści się w zakresie.', '<code>List.of(2, 3, 5, 7)</code> – 7 is prime too and is within the range.')),
        RES(2, AT(PIERWSZE, [['pierwsza_0', 'assertFalse(Algorytmy.czyPierwsza(0));'], ['pierwsza_2', 'assertTrue(Algorytmy.czyPierwsza(2));'], ['pierwsza_25', 'assertTrue(Algorytmy.czyPierwsza(25));'], ['pierwsza_29', 'assertTrue(Algorytmy.czyPierwsza(29));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('25 = 5 · 5 nie jest pierwsza – ten test jest czerwony.', '25 = 5 · 5 is not prime – this test is red.')),
        WHICH(2, AT(PIERWSZE, [['doskonala_6', 'assertTrue(Algorytmy.czyDoskonala(6));'], ['doskonala_1', 'assertTrue(Algorytmy.czyDoskonala(1));'], ['doskonala_496', 'assertTrue(Algorytmy.czyDoskonala(496));']]), ['doskonala_1()', 'doskonala_496()', '—', 'doskonala_6(), doskonala_1()'], T('Dla 1 suma dzielników mniejszych od 1 to 0 ≠ 1 – nie jest doskonała. 496 jest (trzecia liczba doskonała).', 'For 1 the sum of divisors below 1 is 0 ≠ 1 – not perfect. 496 is (the third perfect number).')),
        BUG(2, { 'Algorytmy.java': PIERWSZE.replace('for (int i = 2; i * i <= n; i++) {', 'for (int i = 2; i * i < n; i++) {'), 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', [['czyPierwsza_7_true', 'assertTrue(Algorytmy.czyPierwsza(7));'], ['czyPierwsza_9_false', 'assertFalse(Algorytmy.czyPierwsza(9));'], ['czyPierwsza_25_false', 'assertFalse(Algorytmy.czyPierwsza(25));']]) }, 'for (int i = 2; i * i < n; i++) {', 'for (int i = 2; i * i <= n; i++) {', T('Dla 9 pętla z <code>i * i &lt; n</code> sprawdza tylko i = 2 (3 · 3 = 9 nie jest &lt; 9) i nie znajduje dzielnika 3. Musi być <code>&lt;=</code>.', 'For 9 the loop with <code>i * i &lt; n</code> checks only i = 2 (3 · 3 = 9 is not &lt; 9) and misses divisor 3. It must be <code>&lt;=</code>.'), { file: 'Algorytmy.java', noerr: true }),
        RES(2, AT(PIERWSZE, [['sito_1_pusta', 'assertEquals(List.of(), Algorytmy.sito(1));'], ['sito_2', 'assertEquals(List.of(2), Algorytmy.sito(2));'], ['sito_20_rozmiar', 'assertEquals(8, Algorytmy.sito(20).size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Do 20 jest 8 liczb pierwszych: 2, 3, 5, 7, 11, 13, 17, 19. Pusta lista dla 1 jest równa <code>List.of()</code>.', 'There are 8 primes up to 20: 2, 3, 5, 7, 11, 13, 17, 19. The empty list for 1 equals <code>List.of()</code>.')),
        TESTS(2, T('Napisz testy <code>czyPierwsza</code>: 1 nie jest pierwsza, 2 jest, 9 nie jest.', 'Write tests of <code>czyPierwsza</code>: 1 is not prime, 2 is, 9 is not.'),
          { 'Algorytmy.java': PIERWSZE }, 'AlgorytmyTest.java', JT('matematyka', 'AlgorytmyTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('matematyka', 'AlgorytmyTest', [['czyPierwsza_1_false', 'assertFalse(Algorytmy.czyPierwsza(1));'], ['czyPierwsza_2_true', 'assertTrue(Algorytmy.czyPierwsza(2));'], ['czyPierwsza_9_false', 'assertFalse(Algorytmy.czyPierwsza(9));']]),
          [[T('1 uznana za pierwszą', '1 treated as prime'), 'if (n < 2) {', 'if (n < 1) {'], [T('warunek i * i < n', 'condition i * i < n'), 'i * i <= n', 'i * i < n'], [T('2 odrzucona', '2 rejected'), 'if (n < 2) {', 'if (n < 3) {']],
          T('Trzy krańce: 1 (granica „&lt; 2”), 2 (najmniejsza pierwsza) i 9 (kwadrat liczby pierwszej).', 'Three edges: 1 (the “&lt; 2” boundary), 2 (the smallest prime) and 9 (a square of a prime).'), { min: 3 }),
        IMPL(3, T('Napisz metodę <code>czyDoskonala</code>.', 'Write <code>czyDoskonala</code>.'),
          { 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', [['doskonala_6', 'assertTrue(Algorytmy.czyDoskonala(6));'], ['doskonala_28', 'assertTrue(Algorytmy.czyDoskonala(28));'], ['doskonala_12', 'assertFalse(Algorytmy.czyDoskonala(12));'], ['doskonala_1', 'assertFalse(Algorytmy.czyDoskonala(1));'], ['doskonala_0', 'assertFalse(Algorytmy.czyDoskonala(0));']]) }, 'Algorytmy.java',
          PK('matematyka', 'public class Algorytmy {\n\n    public static boolean czyDoskonala(int n) {\n        return false;\n    }\n}'),
          PK('matematyka', 'public class Algorytmy {\n\n    public static boolean czyDoskonala(int n) {\n        int suma = 0;\n        for (int d = 1; d < n; d++) {\n            if (n % d == 0) {\n                suma += d;\n            }\n        }\n        return n > 0 && suma == n;\n    }\n}'),
          T('Sumuj dzielniki <code>d</code> od 1 do <code>n - 1</code> (<code>n % d == 0</code>) i porównaj z <code>n</code>. Dla 0 suma też wynosi 0 – stąd warunek <code>n &gt; 0</code>.', 'Sum the divisors <code>d</code> from 1 to <code>n - 1</code> (<code>n % d == 0</code>) and compare with <code>n</code>. For 0 the sum is 0 too – hence the <code>n &gt; 0</code> condition.')),
        TESTS(3, T('Napisz testy sita: <code>sito(10)</code> i <code>sito(7)</code> to [2, 3, 5, 7], a <code>sito(1)</code> to pusta lista.', 'Write sieve tests: <code>sito(10)</code> and <code>sito(7)</code> are [2, 3, 5, 7] and <code>sito(1)</code> is an empty list.'),
          { 'Algorytmy.java': PIERWSZE }, 'AlgorytmyTest.java', JT('matematyka', 'AlgorytmyTest', [], { imports: ['org.junit.jupiter.api.Test', 'java.util.List'] }),
          JT('matematyka', 'AlgorytmyTest', [['sito_10', 'assertEquals(List.of(2, 3, 5, 7), Algorytmy.sito(10));'], ['sito_7_zawiera7', 'assertEquals(List.of(2, 3, 5, 7), Algorytmy.sito(7));'], ['sito_1_pusta', 'assertTrue(Algorytmy.sito(1).isEmpty());']]),
          [[T('pomija n', 'skips n'), 'for (int i = 2; i <= n; i++) {', 'for (int i = 2; i < n; i++) {'], [T('dodaje 1', 'adds 1'), 'for (int i = 2; i <= n; i++) {', 'for (int i = 1; i <= n; i++) {'], [T('nie skreśla wielokrotności', 'does not cross out multiples'), 'skreslona[j] = true;', ';']],
          T('<code>sito(7)</code> wykrywa pominięcie samego <code>n</code> (7 jest pierwsza), a <code>sito(1)</code> – dodanie 1.', '<code>sito(7)</code> catches skipping <code>n</code> itself (7 is prime), and <code>sito(1)</code> – adding 1.'), { min: 3 }),
        QZ(3, T('Która para przypadków najlepiej wykryje błąd warunku <code>i * i &lt; n</code> w <code>czyPierwsza</code>?', 'Which pair of cases best catches the wrong condition <code>i * i &lt; n</code> in <code>czyPierwsza</code>?'), ['9 i 25', '2 i 3', '10 i 12', '97 i 101'], T('Tylko kwadraty liczb pierwszych mają dzielnik równy dokładnie √n – właśnie ten, którego zły warunek nie sprawdza.', 'Only squares of primes have a divisor exactly equal to √n – exactly the one the wrong condition skips.')),
      ],
    },
    {
      id: 'java-silnia', title: T('Silnia i ciąg Fibonacciego', 'Factorial and the Fibonacci sequence'),
      theory: T(`<p>Silnia rośnie bardzo szybko: 13! nie mieści się już w <code>int</code>, a 21! – w <code>long</code>. Dlatego metody zwracają <code>long</code>.</p>
${PRE(SILNIA)}
${TABLE(['metoda', 'przypadki warte testu'], [
  ['<code>silnia</code>', '0! = 1 i 1! = 1 (krańce pętli), 5! = 120, 20! = 2432902008176640000 (największa w <code>long</code>)'],
  ['<code>fibonacci</code>', 'F(0) = 0, F(1) = 1, F(2) = 1, F(10) = 55, F(50) = 12586269025'],
])}
<p>Przy dużych wynikach typu <code>long</code> liczbę oczekiwaną zapisz z literą <code>L</code>: <code>assertEquals(2432902008176640000L, Algorytmy.silnia(20));</code> – bez <code>L</code> kompilator uzna literał za <code>int</code> i zgłosi błąd <code>integer number too large</code>.</p>
${EXAM('częste zadanie: „napisz funkcję liczącą silnię (iteracyjnie albo rekurencyjnie) i przetestuj ją”. Zawsze dodaj test dla 0 – to najczęściej pomijany przypadek.')}`,
      `<p>The factorial grows very fast: 13! no longer fits in an <code>int</code>, and 21! – in a <code>long</code>. That is why the methods return <code>long</code>.</p>
${PRE(SILNIA)}
${TABLE(['method', 'cases worth testing'], [
  ['<code>silnia</code>', '0! = 1 and 1! = 1 (loop edges), 5! = 120, 20! = 2432902008176640000 (the largest in a <code>long</code>)'],
  ['<code>fibonacci</code>', 'F(0) = 0, F(1) = 1, F(2) = 1, F(10) = 55, F(50) = 12586269025'],
])}
<p>For large <code>long</code> results write the expected number with an <code>L</code>: <code>assertEquals(2432902008176640000L, Algorytmy.silnia(20));</code> – without <code>L</code> the compiler treats the literal as an <code>int</code> and reports <code>integer number too large</code>.</p>
${EXAM('a common task: “write a function computing the factorial (iteratively or recursively) and test it”. Always add a test for 0 – the most often forgotten case.')}`),
      ex: [
        EX(AT(SILNIA, [['silnia_0_zwraca1', 'assertEquals(1, Algorytmy.silnia(0));'], ['silnia_5_zwraca120', 'assertEquals(120, Algorytmy.silnia(5));'], ['silnia_20', 'assertEquals(2432902008176640000L, Algorytmy.silnia(20));'], ['fibonacci_10_zwraca55', 'assertEquals(55, Algorytmy.fibonacci(10));']]), T('Silnia i Fibonacci – przypadki brzegowe i duże wartości.', 'Factorial and Fibonacci – edge cases and large values.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi 0! (silnia z zera)?', 'What is 0! (zero factorial)?'), ['1', '0', T('nie istnieje', 'undefined'), '-1'], T('Z definicji 0! = 1. Pętla <code>for (i = 2; i &lt;= 0 …)</code> nie wykona się i zostanie 1.', 'By definition 0! = 1. The loop <code>for (i = 2; i &lt;= 0 …)</code> does not run and 1 remains.')),
        QZ(1, T('Ile wynosi F(10) w ciągu 0, 1, 1, 2, 3, 5, 8, …?', 'What is F(10) in the sequence 0, 1, 1, 2, 3, 5, 8, …?'), ['55', '34', '89', '10'], T('F(0)…F(10): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.', 'F(0)…F(10): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.')),
        QZ(1, T('Dlaczego <code>silnia</code> zwraca <code>long</code>, a nie <code>int</code>?', 'Why does <code>silnia</code> return a <code>long</code> rather than an <code>int</code>?'), [T('bo już 13! nie mieści się w int', 'because 13! already does not fit in an int'), T('bo long jest szybszy', 'because long is faster'), T('bo silnia bywa ułamkiem', 'because factorials can be fractions'), T('bez powodu', 'for no reason')], T('<code>int</code> sięga ~2,1 mld, a 13! = 6 227 020 800.', '<code>int</code> reaches ~2.1 billion, and 13! = 6,227,020,800.')),
        FILL(1, T('Wpisz oczekiwaną wartość 5!.', 'Enter the expected value of 5!.'), AT(SILNIA, [['silnia_5', 'assertEquals(___, Algorytmy.silnia(5));']]), [['120', '120L']], T('5! = 1 · 2 · 3 · 4 · 5 = 120.', '5! = 1 · 2 · 3 · 4 · 5 = 120.')),
        FILL(1, T('Uzupełnij literę typu przy dużym literale <code>long</code>.', 'Complete the type letter of the large <code>long</code> literal.'), AT(SILNIA, [['silnia_20', 'assertEquals(2432902008176640000___, Algorytmy.silnia(20));']]), [['L', 'l']], T('<code>2432902008176640000L</code> – bez <code>L</code> literał jest za duży dla <code>int</code>.', '<code>2432902008176640000L</code> – without <code>L</code> the literal is too large for an <code>int</code>.')),
        RES(2, AT(SILNIA, [['fib_0', 'assertEquals(0, Algorytmy.fibonacci(0));'], ['fib_1', 'assertEquals(1, Algorytmy.fibonacci(1));'], ['fib_2', 'assertEquals(2, Algorytmy.fibonacci(2));'], ['fib_7', 'assertEquals(13, Algorytmy.fibonacci(7));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('F(2) = 1 (0, 1, <b>1</b>), nie 2. F(7) = 13.', 'F(2) = 1 (0, 1, <b>1</b>), not 2. F(7) = 13.')),
        OUT(2, { 'Algorytmy.java': SILNIA, 'Main.java': MAIN('matematyka', 'for (int n = 0; n <= 4; n++) {\n    System.out.print(Algorytmy.silnia(n) + " ");\n}\nSystem.out.println();') }, ['1 1 2 6 24', '0 1 2 6 24', '1 2 6 24 120', '1 1 2 3 4'], T('0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24.', '0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24.'), { main: 'Main.java' }),
        BUG(2, { 'Algorytmy.java': SILNIA.replace('long wynik = 1;', 'long wynik = 0;'), 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', [['silnia_0', 'assertEquals(1, Algorytmy.silnia(0));'], ['silnia_4', 'assertEquals(24, Algorytmy.silnia(4));']]) }, 'long wynik = 0;', 'long wynik = 1;', T('Iloczyn zaczynamy od 1 (element neutralny mnożenia). Od 0 każdy wynik będzie 0.', 'A product starts from 1 (the multiplicative identity). Starting from 0 every result is 0.'), { file: 'Algorytmy.java', noerr: true }),
        WHICH(2, AT(SILNIA, [['silnia_12', 'assertEquals(479001600, Algorytmy.silnia(12));'], ['silnia_13', 'assertEquals(6227020800L, Algorytmy.silnia(13));'], ['fib_50', 'assertEquals(12586269025L, Algorytmy.fibonacci(50));']]), ['—', 'silnia_13()', 'fib_50()', 'silnia_12(), silnia_13()'], T('Dzięki <code>long</code> wszystkie trzy wartości są poprawne.', 'Thanks to <code>long</code> all three values are correct.')),
        TESTS(2, T('Napisz testy silni: 0! = 1, 1! = 1 i 5! = 120.', 'Write factorial tests: 0! = 1, 1! = 1 and 5! = 120.'),
          { 'Algorytmy.java': SILNIA }, 'AlgorytmyTest.java', JT('matematyka', 'AlgorytmyTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('matematyka', 'AlgorytmyTest', [['silnia_0_zwraca1', 'assertEquals(1, Algorytmy.silnia(0));'], ['silnia_1_zwraca1', 'assertEquals(1, Algorytmy.silnia(1));'], ['silnia_5_zwraca120', 'assertEquals(120, Algorytmy.silnia(5));']]),
          [[T('start od 0', 'starts from 0'), 'long wynik = 1;', 'long wynik = 0;'], [T('pętla do n - 1', 'loop to n - 1'), 'i <= n; i++) {\n            wynik *= i;', 'i < n; i++) {\n            wynik *= i;'], [T('dodaje zamiast mnożyć', 'adds instead of multiplying'), 'wynik *= i;', 'wynik += i;']],
          T('5! = 120 wykrywa pętlę do <code>n - 1</code> (24) i dodawanie (1 + 2 + 3 + 4 + 5 = 15).', '5! = 120 catches the loop to <code>n - 1</code> (24) and adding (1 + 2 + 3 + 4 + 5 = 15).'), { min: 3 }),
        IMPL(3, T('Napisz metodę <code>fibonacci(n)</code> zwracającą n-ty wyraz ciągu (F(0) = 0, F(1) = 1) jako <code>long</code>.', 'Write <code>fibonacci(n)</code> returning the n-th term (F(0) = 0, F(1) = 1) as a <code>long</code>.'),
          { 'AlgorytmyTest.java': JT('matematyka', 'AlgorytmyTest', [['fib_0', 'assertEquals(0, Algorytmy.fibonacci(0));'], ['fib_1', 'assertEquals(1, Algorytmy.fibonacci(1));'], ['fib_2', 'assertEquals(1, Algorytmy.fibonacci(2));'], ['fib_10', 'assertEquals(55, Algorytmy.fibonacci(10));'], ['fib_60', 'assertEquals(1548008755920L, Algorytmy.fibonacci(60));']]) }, 'Algorytmy.java',
          PK('matematyka', 'public class Algorytmy {\n\n    public static long fibonacci(int n) {\n        return 0;\n    }\n}'), PK('matematyka', 'public class Algorytmy {\n\n    public static long fibonacci(int n) {\n        long a = 0, b = 1;\n        for (int i = 0; i < n; i++) {\n            long t = a + b;\n            a = b;\n            b = t;\n        }\n        return a;\n    }\n}'),
          T('Iteracyjnie: dwie zmienne <code>long a = 0, b = 1</code> i <code>n</code> razy przesunięcie <code>(a, b) → (b, a + b)</code>. Rekurencja bez zapamiętywania byłaby dla 60 za wolna.', 'Iteratively: two variables <code>long a = 0, b = 1</code> and <code>n</code> shifts <code>(a, b) → (b, a + b)</code>. Naive recursion would be far too slow for 60.')),
        TESTS(3, T('Napisz testy <code>fibonacci</code>: F(0) = 0, F(2) = 1 i F(50) = 12586269025 (pamiętaj o <code>L</code>).', 'Write <code>fibonacci</code> tests: F(0) = 0, F(2) = 1 and F(50) = 12586269025 (remember the <code>L</code>).'),
          { 'Algorytmy.java': SILNIA }, 'AlgorytmyTest.java', JT('matematyka', 'AlgorytmyTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('matematyka', 'AlgorytmyTest', [['fib_0', 'assertEquals(0, Algorytmy.fibonacci(0));'], ['fib_2', 'assertEquals(1, Algorytmy.fibonacci(2));'], ['fib_50', 'assertEquals(12586269025L, Algorytmy.fibonacci(50));']]),
          [[T('zwraca b zamiast a', 'returns b instead of a'), '        return a;\n    }\n}', '        return b;\n    }\n}'], [T('liczy na int (przepełnienie)', 'computes on int (overflow)'), 'long t = a + b;', 'long t = (int) (a + b);'], [T('o jeden wyraz za daleko', 'one term too far'), 'for (int i = 0; i < n; i++) {\n            long t', 'for (int i = 0; i <= n; i++) {\n            long t']],
          T('F(50) przekracza <code>int</code> – wykrywa liczenie na <code>int</code>. F(0) i F(2) wykrywają przesunięcia o jeden wyraz.', 'F(50) exceeds <code>int</code> – catches computing on <code>int</code>. F(0) and F(2) catch off-by-one shifts.'), { min: 3 }),
        RES(3, AT(SILNIA, [['silnia_20_dodatnia', 'assertTrue(Algorytmy.silnia(20) > 0);'], ['silnia_21_dodatnia', 'assertTrue(Algorytmy.silnia(21) > 0);']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('21! nie mieści się w <code>long</code> – mnożenie „zawija się” na liczbę ujemną (−4249290049419214848) i drugi test jest czerwony. Java nie zgłasza przepełnienia sama z siebie.', '21! does not fit in a <code>long</code> – the multiplication wraps to a negative number (−4249290049419214848) and the second test is red. Java does not report overflow by itself.')),
        QZ(3, T('Wywołanie rekurencyjnej silni <code>silnia(n) = n * silnia(n - 1)</code> bez warunku stopu kończy się…', 'Calling a recursive factorial <code>silnia(n) = n * silnia(n - 1)</code> without a stop condition ends with…'), ['java.lang.StackOverflowError', 'java.lang.ArithmeticException', T('wynikiem 0', 'the result 0'), T('nieskończonym wypisywaniem', 'endless printing')], T('Każde wywołanie zajmuje miejsce na stosie. Bez warunku <code>if (n &lt;= 1) return 1;</code> stos się przepełnia.', 'Each call takes stack space. Without <code>if (n &lt;= 1) return 1;</code> the stack overflows.')),
      ],
    },
  ],
});

// zadania praktyczne
const ALT = (tests, o) => JT('matematyka', 'AlgorytmyTest', tests, o);
MORE('matematyka', 0, [
  TESTS(1, T('Napisz test <code>nwd</code>: NWD(12, 8) = 4.', 'Write a test of <code>nwd</code>: GCD(12, 8) = 4.'), { 'Algorytmy.java': NWD }, 'AlgorytmyTest.java', ALT([['nwd_12i8_zwraca4', '']]),
    ALT([['nwd_12i8_zwraca4', 'assertEquals(4, Algorytmy.nwd(12, 8));']]),
    [[T('zwraca b (zawsze 0)', 'returns b (always 0)'), '        return a;\n    }\n\n    public static int nww', '        return b;\n    }\n\n    public static int nww'], [T('wynik o 1 za duży', 'the result 1 too big'), '        return a;\n    }\n\n    public static int nww', '        return a + 1;\n    }\n\n    public static int nww']],
    T('<code>assertEquals(4, Algorytmy.nwd(12, 8));</code>', '<code>assertEquals(4, Algorytmy.nwd(12, 8));</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Algorytmy</code> metodę <code>public static boolean wzgledniePierwsze(int a, int b)</code> – czy NWD(a, b) = 1.', 'The tests are ready. Add <code>public static boolean wzgledniePierwsze(int a, int b)</code> to the <code>Algorytmy</code> class – whether GCD(a, b) = 1.'), { 'AlgorytmyTest.java': ALT([['wzglednie_8i15_true', 'assertTrue(Algorytmy.wzgledniePierwsze(8, 15));'], ['wzglednie_12i18_false', 'assertFalse(Algorytmy.wzgledniePierwsze(12, 18));'], ['wzglednie_1i1_true', 'assertTrue(Algorytmy.wzgledniePierwsze(1, 1));'], ['wzglednie_7i7_false', 'assertFalse(Algorytmy.wzgledniePierwsze(7, 7));']]) }, 'Algorytmy.java', NWD.replace('\n}\n', '\n\n    // TODO: public static boolean wzgledniePierwsze(int a, int b)\n}\n'), NWD.replace('\n}\n', '\n\n    public static boolean wzgledniePierwsze(int a, int b) {\n        return nwd(a, b) == 1;\n    }\n}\n'), T('Skorzystaj z gotowej metody: <code>return nwd(a, b) == 1;</code>', 'Use the existing method: <code>return nwd(a, b) == 1;</code>')),
]);
MORE('matematyka', 1, [
  TESTS(1, T('Napisz test <code>czyDoskonala</code>: 6 jest doskonała (1 + 2 + 3 = 6), 8 nie jest.', 'Write a test of <code>czyDoskonala</code>: 6 is perfect (1 + 2 + 3 = 6), 8 is not.'), { 'Algorytmy.java': PIERWSZE }, 'AlgorytmyTest.java', ALT([['czyDoskonala_6i8', '']]),
    ALT([['czyDoskonala_6i8', 'assertTrue(Algorytmy.czyDoskonala(6));\nassertFalse(Algorytmy.czyDoskonala(8));']]),
    [[T('liczy też samą liczbę', 'also counts the number itself'), 'for (int d = 1; d < n; d++)', 'for (int d = 1; d <= n; d++)'], [T('liczy dzielniki zamiast sumować', 'counts divisors instead of summing'), 'suma += d;', 'suma += 1;'], [T('zawsze true', 'always true'), 'return n > 0 && suma == n;', 'return true;']],
    T('<code>assertTrue</code> dla 6 i <code>assertFalse</code> dla 8.', '<code>assertTrue</code> for 6 and <code>assertFalse</code> for 8.')),
  TESTS(3, T('Napisz testy <code>czyPierwsza</code> dla kwadratów liczb pierwszych i liczby parzystej: 4, 25 i 49 nie są pierwsze, a 97 jest.', 'Write tests of <code>czyPierwsza</code> for squares of primes and an even number: 4, 25 and 49 are not prime, and 97 is.'), { 'Algorytmy.java': PIERWSZE }, 'AlgorytmyTest.java', ALT([['czyPierwsza_kwadraty', ''], ['czyPierwsza_97', '']]),
    ALT([['czyPierwsza_kwadraty', 'assertFalse(Algorytmy.czyPierwsza(4));\nassertFalse(Algorytmy.czyPierwsza(25));\nassertFalse(Algorytmy.czyPierwsza(49));'], ['czyPierwsza_97', 'assertTrue(Algorytmy.czyPierwsza(97));']]),
    [[T('&lt; zamiast &lt;= (kwadraty uznane za pierwsze)', '&lt; instead of &lt;= (squares counted as prime)'), 'for (int i = 2; i * i <= n; i++)', 'for (int i = 2; i * i < n; i++)'], [T('pomija dzielnik 2', 'skips the divisor 2'), 'for (int i = 2; i * i <= n; i++)', 'for (int i = 3; i * i <= n; i++)'], [T('zbyt krótka pętla', 'too short a loop'), 'for (int i = 2; i * i <= n; i++)', 'for (int i = 2; i < 5; i++)']],
    T('Kwadraty liczb pierwszych (25 = 5 · 5) to wartość brzegowa warunku <code>i * i &lt;= n</code>; 97 sprawdza, że pętla nie odrzuca liczb pierwszych.', 'Squares of primes (25 = 5 · 5) are the boundary value of the <code>i * i &lt;= n</code> condition; 97 checks the loop does not reject primes.'), { min: 2 }),
]);
MORE('matematyka', 2, [
  TESTS(2, T('Napisz testy silni dla dużych n: 10! = 3628800 i 20! = 2432902008176640000 (literał z <code>L</code>).', 'Write factorial tests for big n: 10! = 3628800 and 20! = 2432902008176640000 (a literal with <code>L</code>).'), { 'Algorytmy.java': SILNIA }, 'AlgorytmyTest.java', ALT([['silnia_10', ''], ['silnia_20', '']]),
    ALT([['silnia_10', 'assertEquals(3628800L, Algorytmy.silnia(10));'], ['silnia_20', 'assertEquals(2432902008176640000L, Algorytmy.silnia(20));']]),
    [[T('liczy w int (przepełnienie)', 'computes in int (overflow)'), 'long wynik = 1;', 'int wynik = 1;'], [T('pętla o jeden krok za krótka', 'the loop one step too short'), 'for (int i = 2; i <= n; i++) {\n            wynik *= i;', 'for (int i = 2; i < n; i++) {\n            wynik *= i;']],
    T('20! mieści się w long, ale nie w int – przepełnienie da zupełnie inny wynik.', '20! fits in a long but not in an int – an overflow gives a completely different result.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Algorytmy</code> metodę <code>public static int zeraSilni(int n)</code> – liczba zer na końcu n! (bez liczenia silni: n/5 + n/25 + n/125 + …).', 'The tests are ready. Add <code>public static int zeraSilni(int n)</code> to the <code>Algorytmy</code> class – the number of trailing zeros of n! (without computing the factorial: n/5 + n/25 + n/125 + …).'), { 'AlgorytmyTest.java': ALT([['zeraSilni_4', 'assertEquals(0, Algorytmy.zeraSilni(4));'], ['zeraSilni_10', 'assertEquals(2, Algorytmy.zeraSilni(10));'], ['zeraSilni_25', 'assertEquals(6, Algorytmy.zeraSilni(25));'], ['zeraSilni_100', 'assertEquals(24, Algorytmy.zeraSilni(100));'], ['zeraSilni_zgodneZSilnia', 'for (int n = 0; n <= 20; n++) {\n    long s = Algorytmy.silnia(n);\n    int zera = 0;\n    while (s % 10 == 0) {\n        zera++;\n        s /= 10;\n    }\n    assertEquals(zera, Algorytmy.zeraSilni(n), "n = " + n);\n}']]) }, 'Algorytmy.java', SILNIA.replace('\n}\n', '\n\n    // TODO: public static int zeraSilni(int n)\n}\n'), SILNIA.replace('\n}\n', '\n\n    public static int zeraSilni(int n) {\n        int zera = 0;\n        for (int p = 5; p <= n; p *= 5) {\n            zera += n / p;\n        }\n        return zera;\n    }\n}\n'), T('Każde zero na końcu to para 2 · 5, a piątek jest mniej: <code>for (int p = 5; p &lt;= n; p *= 5) zera += n / p;</code>', 'Each trailing zero is a pair 2 · 5, and fives are rarer: <code>for (int p = 5; p &lt;= n; p *= 5) zera += n / p;</code>')),
]);
