// Dział 13: Losowość – zakres i liczba wyników, ziarno mt19937, wstrzykiwanie generatora, zastępnik (stub)
const KOSC = HDR(c`class Kosc
{
    std::mt19937& gen;

public:
    // generator przychodzi z zewnątrz (wstrzykiwanie) – test może podać własny, z ustalonym ziarnem
    explicit Kosc(std::mt19937& gen) : gen(gen)
    {
    }

    // liczba od 1 do 6
    int rzut()
    {
        std::uniform_int_distribution<int> d(1, 6);
        return d(gen);
    }

    std::vector<int> rzuty(int ile)
    {
        std::vector<int> wynik;
        for (int i = 0; i < ile; i++)
        {
            wynik.push_back(rzut());
        }
        return wynik;
    }
};`, { inc: ['random', 'vector'] });
const LOTTO = HDR(c`class Lotto
{
public:
    // 6 różnych liczb z zakresu 1-49, posortowanych rosnąco
    static std::vector<int> losuj(std::mt19937& gen)
    {
        std::uniform_int_distribution<int> d(1, 49);
        std::set<int> liczby;
        while (liczby.size() < 6)
        {
            liczby.insert(d(gen));
        }
        return std::vector<int>(liczby.begin(), liczby.end());
    }
};`, { inc: ['random', 'set', 'vector'] });
const GENH = HDR(c`class Generator
{
public:
    virtual ~Generator() = default;

    // liczba od 0 do n - 1
    virtual int nastepna(int n) = 0;
};`);
const STUBH = HDR(c`// zastępnik (stub): zamiast losować, zwraca kolejne wartości z listy
class StalyGenerator : public Generator
{
    std::vector<int> wartosci;
    size_t i = 0;

public:
    explicit StalyGenerator(const std::vector<int>& wartosci) : wartosci(wartosci)
    {
    }

    int nastepna(int n) override
    {
        return wartosci.at(i++);
    }
};`, { hdrs: ['Generator.h'], inc: ['vector'] });
const GRA = HDR(c`class Gra
{
    Generator& generator;

public:
    explicit Gra(Generator& generator) : generator(generator)
    {
    }

    // rzut dwiema kośćmi; dublet (dwie takie same) daje podwójne punkty
    int punkty()
    {
        int a = generator.nastepna(6) + 1;
        int b = generator.nastepna(6) + 1;
        return a == b ? 2 * (a + b) : a + b;
    }
};`, { hdrs: ['Generator.h'] });
const KSC = (tests, o, src) => ({ 'Kosc.h': src || KOSC, 'KoscTest.cpp': UT('KoscTest', tests, Object.assign({ hdrs: ['Kosc.h'], std: true }, o)) });
const LT = (tests, o, src) => ({ 'Lotto.h': src || LOTTO, 'LottoTest.cpp': UT('LottoTest', tests, Object.assign({ hdrs: ['Lotto.h'], std: true }, o)) });
const GR = (tests, o, src) => ({ 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'Gra.h': src || GRA, 'GraTest.cpp': UT('GraTest', tests, Object.assign({ hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }, o)) });
// tysiąc rzutów w zakresie 1–6
const ZAKRES = 'mt19937 gen(42);\nKosc k(gen);\nfor (int r : k.rzuty(1000))\n{\n    @TRUE(r >= 1 && r <= 6);\n}';
const SCIANY = 'mt19937 gen(42);\nKosc k(gen);\nset<int> sciany;\nfor (int r : k.rzuty(1000))\n{\n    sciany.insert(r);\n}\n@EQ(6, (int)sciany.size());';

CH({
  id: 'losowosc',
  icon: { strazak: '🎲', fotograf: '🎰', nauczyciel: '🎯' },
  name: { neutral: T('Testowanie losowości', 'Testing randomness'), strazak: T('Losowanie zmian', 'Drawing shifts'), fotograf: T('Losowe kadry', 'Random shots'), nauczyciel: T('Losowanie do odpowiedzi', 'Picking who answers') },
  topic: T('zakres i liczba wylosowanych wartości (kość, lotto), unikalność, ziarno std::mt19937, wstrzykiwanie generatora przez referencję, klasa abstrakcyjna i ręczny zastępnik (stub)', 'range and number of drawn values (dice, lotto), uniqueness, the std::mt19937 seed, injecting the generator by reference, an abstract class and a hand-written stub'),
  outcomes: T('Testuje kod losowy przez właściwości wyniku (zakres, liczba, unikalność), powtarzalnie dzięki ziarnu, a dokładne wyniki – dzięki zastępnikowi generatora.', 'Tests random code through properties of the result (range, count, uniqueness), repeatably thanks to the seed, and exact results – thanks to a generator stub.'),
  lessons: [
    {
      id: 'cpp-zakres', title: T('Zakres i liczba wyników', 'Range and number of results'),
      theory: T(`<p>Nie wiemy, <b>jaka</b> liczba wypadnie, ale wiemy, <b>jaka może</b> wypaść. Testujemy więc <b>właściwości</b> wyniku: zakres, liczbę elementów, unikalność, kolejność.</p>
${PRE(KOSC)}
${PRE(LOTTO)}
${TABLE(['właściwość', 'test'], [['każdy rzut w 1–6', 'pętla po 1000 rzutach i asercja 1 ≤ r ≤ 6'], ['wypadają wszystkie ściany', 'set wyników ma 6 elementów'], ['rzuty(n) zwraca n liczb', 'size() == n'], ['lotto: 6 różnych liczb', 'set z wyniku ma 6 elementów'], ['lotto: rosnąco', 'is_sorted(…)']])}
${TIP('<code>std::uniform_int_distribution&lt;int&gt; d(1, 6)</code> losuje z przedziału <b>domkniętego</b> – 1 i 6 też mogą wypaść.')}`,
      `<p>We do not know <b>which</b> number will come up, but we know <b>which can</b>. So we test <b>properties</b> of the result: range, number of elements, uniqueness, order.</p>
${PRE(KOSC)}
${PRE(LOTTO)}
${TABLE(['property', 'test'], [['every roll in 1–6', 'a loop over 1000 rolls and the assertion 1 ≤ r ≤ 6'], ['all faces come up', 'the set of results has 6 elements'], ['rzuty(n) returns n numbers', 'size() == n'], ['lotto: 6 different numbers', 'a set made from the result has 6 elements'], ['lotto: ascending', 'is_sorted(…)']])}
${TIP('<code>std::uniform_int_distribution&lt;int&gt; d(1, 6)</code> draws from a <b>closed</b> range – 1 and 6 can come up too.')}`),
      ex: [EX(KSC([['Rzut_ZawszeOd1Do6', ZAKRES], ['Rzuty_WszystkieSciany', SCIANY], ['Rzuty_10_Zwraca10', 'mt19937 gen(1);\nKosc k(gen);\n@EQ(10, (int)k.rzuty(10).size());']]), T('Zakres, wszystkie ściany i liczba wyników.', 'The range, all faces and the number of results.'))],
      tasks: [
        QZ(1, T('Co sprawdza dobry test kości, skoro nie znamy wyniku rzutu?', 'What does a good dice test check, since we do not know the roll result?'), [T('Właściwości wyniku – np. że zawsze jest w zakresie 1–6', 'Properties of the result – e.g. that it is always in 1–6'), T('Że wypadła szóstka', 'That a six came up'), T('Nic – losowości nie da się testować', 'Nothing – randomness cannot be tested'), T('Czas rzutu', 'The roll time')], T('Testujemy to, co jest pewne: zakres, liczbę, unikalność.', 'We test what is certain: range, count, uniqueness.')),
        QZ(1, T('Jakie liczby może zwrócić <code>uniform_int_distribution&lt;int&gt; d(1, 6)</code>?', 'Which numbers can <code>uniform_int_distribution&lt;int&gt; d(1, 6)</code> return?'), ['1, 2, 3, 4, 5, 6', '0, 1, 2, 3, 4, 5', '1, 2, 3, 4, 5', '0 … 6'], T('Oba końce przedziału są włączone.', 'Both ends of the range are included.')),
        RES(1, KSC([['A', ZAKRES], ['B', 'mt19937 gen(3);\nKosc k(gen);\n@EQ(5, (int)k.rzuty(5).size());'], ['C', 'mt19937 gen(3);\nKosc k(gen);\n@EQ(0, (int)k.rzuty(0).size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie zielone – rzuty(0) zwraca pusty wektor.', 'All green – rzuty(0) returns an empty vector.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę różnych ścian.', 'Complete the expected number of different faces.'), KSC([['Rzuty_WszystkieSciany', SCIANY.replace('@EQ(6,', '@EQ(___,')]]), ['6'], T('Po 1000 rzutach wypadną wszystkie 6 ścian.', 'After 1000 rolls all 6 faces come up.')),
        OUT(1, { 'Lotto.h': LOTTO, 'main.cpp': MAINC('mt19937 gen(7);\nvector<int> l = Lotto::losuj(gen);\ncout << l.size() << " " << (l.front() >= 1) << (l.back() <= 49) << endl;', { hdrs: ['Lotto.h'] }) }, ['6 11', '6 10', '49 11', '7 11'], T('Zawsze 6 liczb; najmniejsza ≥ 1 i największa ≤ 49 – obie właściwości to 1.', 'Always 6 numbers; the smallest ≥ 1 and the largest ≤ 49 – both properties are 1.'), { main: 'main.cpp' }),
        BUG(2, KSC([['Rzut_ZawszeOd1Do6', ZAKRES]], {}, KOSC.replace('d(1, 6);', 'd(0, 6);')), 'd(0, 6);', '        std::uniform_int_distribution<int> d(1, 6);', T('Przedział zaczyna się od 0 – kość czasem pokazuje 0.', 'The range starts from 0 – the dice sometimes shows 0.'), { noerr: true, file: 'Kosc.h' }),
        TESTS(2, T('Napisz testy kości: każdy z 1000 rzutów w zakresie 1–6 oraz wypadają wszystkie ściany.', 'Write dice tests: each of 1000 rolls in the range 1–6 and all faces come up.'), { 'Kosc.h': KOSC }, 'KoscTest.cpp', UT('KoscTest', [['Rzut_Zakres', '\n'], ['Rzuty_WszystkieSciany', '\n']], { hdrs: ['Kosc.h'], std: true }),
          UT('KoscTest', [['Rzut_Zakres', ZAKRES], ['Rzuty_WszystkieSciany', SCIANY]], { hdrs: ['Kosc.h'], std: true }),
          [[T('zakres od 0', 'range from 0'), 'd(1, 6);', 'd(0, 6);'], [T('brak szóstki', 'no six'), 'd(1, 6);', 'd(1, 5);'], [T('zakres do 7', 'range up to 7'), 'd(1, 6);', 'd(1, 7);']],
          T('Zakres wyłapie 0 i 7, a zbiór ścian – brak szóstki.', 'The range catches 0 and 7, and the set of faces – the missing six.'), { min: 2 }),
        WHICH(2, LT([['A_Szesc', 'mt19937 gen(1);\n@EQ(6, (int)Lotto::losuj(gen).size());'], ['B_Rosnaco', 'mt19937 gen(1);\nvector<int> l = Lotto::losuj(gen);\n@TRUE(is_sorted(l.begin(), l.end()));'], ['C_Malejaco', 'mt19937 gen(1);\nvector<int> l = Lotto::losuj(gen);\n@TRUE(l.front() > l.back());']]), ['C_Malejaco', '—', 'B_Rosnaco', 'A_Szesc, C_Malejaco'], T('Liczby są rosnąco (set), więc pierwsza jest mniejsza od ostatniej – C jest czerwony.', 'The numbers are ascending (set), so the first is smaller than the last – C is red.')),
        FILL(2, T('Uzupełnij warunek, że lotto nie ma powtórzeń.', 'Complete the condition that the lotto has no repetitions.'), LT([['Losuj_BezPowtorzen', 'mt19937 gen(5);\nvector<int> l = Lotto::losuj(gen);\nset<int> s(l.begin(), l.end());\n@EQ(___, (int)s.size());']]), ['6'], T('Zbiór usuwa powtórzenia – gdy ma 6 elementów, liczby są różne.', 'A set removes repetitions – when it has 6 elements, the numbers are different.')),
        QZ(2, T('Test „wypadają wszystkie ściany” robi 1000 rzutów. Czemu nie 6?', 'The “all faces come up” test makes 1000 rolls. Why not 6?'), [T('W 6 rzutach prawie na pewno coś się powtórzy – test byłby czerwony bez błędu w kodzie', 'In 6 rolls something almost surely repeats – the test would be red with no bug in the code'), T('Bo 6 rzutów trwa za długo', 'Because 6 rolls take too long'), T('Bo kość ma 1000 ścian', 'Because the dice has 1000 faces'), T('Nie ma różnicy', 'There is no difference')], T('Przy 1000 rzutach szansa, że któraś ściana nie wypadnie, jest praktycznie zerowa.', 'With 1000 rolls the chance that some face never comes up is practically zero.')),
        TESTS(3, T('Napisz test, który wykryje <code>Lotto::losuj</code> zbierające liczby do <code>vector</code> zamiast <code>set</code> (mogą się powtarzać i nie są posortowane). Sprawdź uporządkowanie <b>ściśle rosnące</b>.', 'Write a test that catches <code>Lotto::losuj</code> collecting the numbers into a <code>vector</code> instead of a <code>set</code> (they can repeat and are not sorted). Check <b>strictly ascending</b> order.'), { 'Lotto.h': LOTTO }, 'LottoTest.cpp', UT('LottoTest', [['Losuj_SciscleRosnaco', '\n']], { hdrs: ['Lotto.h'], std: true }),
          UT('LottoTest', [['Losuj_SciscleRosnaco', 'for (int ziarno = 0; ziarno < 20; ziarno++)\n{\n    mt19937 gen(ziarno);\n    vector<int> l = Lotto::losuj(gen);\n    for (size_t i = 1; i < l.size(); i++)\n    {\n        @TRUE(l[i - 1] < l[i]);\n    }\n}']], { hdrs: ['Lotto.h'], std: true }),
          [[T('vector zamiast set', 'vector instead of set'), 'std::set<int> liczby;\n        while (liczby.size() < 6)\n        {\n            liczby.insert(d(gen));\n        }\n        return std::vector<int>(liczby.begin(), liczby.end());', 'std::vector<int> liczby;\n        while (liczby.size() < 6)\n        {\n            liczby.push_back(d(gen));\n        }\n        return liczby;']],
          T('Sprawdź kilka ziaren w pętli i każdą parę sąsiadów: <code>l[i - 1] &lt; l[i]</code>.', 'Check several seeds in a loop and every pair of neighbours: <code>l[i - 1] &lt; l[i]</code>.')),
        RES(3, KSC([['Rzuty_Pusta', 'mt19937 gen(9);\nKosc k(gen);\n@TRUE(k.rzuty(0).empty());'], ['Rzuty_Suma', 'mt19937 gen(9);\nKosc k(gen);\nint s = 0;\nfor (int r : k.rzuty(100))\n{\n    s += r;\n}\n@TRUE(s >= 100 && s <= 600);']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Suma 100 rzutów zawsze mieści się w 100–600 – to też właściwość, którą można testować.', 'The sum of 100 rolls always fits in 100–600 – that is also a property you can test.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kosc</code> metodę <code>int ileSzostek(int ile)</code> – rzuca <code>ile</code> razy i liczy szóstki.', 'The tests are ready. Add <code>int ileSzostek(int ile)</code> to the <code>Kosc</code> class – it rolls <code>ile</code> times and counts sixes.'), { 'KoscTest.cpp': UT('KoscTest', [['IleSzostek_Zakres', 'mt19937 gen(4);\nKosc k(gen);\nint n = k.ileSzostek(600);\n@TRUE(n >= 50 && n <= 150);'], ['IleSzostek_Zero', 'mt19937 gen(4);\nKosc k(gen);\n@EQ(0, k.ileSzostek(0));']], { hdrs: ['Kosc.h'], std: true }) }, 'Kosc.h', KOSC.replace('    std::vector<int> rzuty(int ile)', '    // TODO: int ileSzostek(int ile)\n\n    std::vector<int> rzuty(int ile)'), KOSC.replace('    std::vector<int> rzuty(int ile)', '    int ileSzostek(int ile)\n    {\n        int n = 0;\n        for (int i = 0; i < ile; i++)\n        {\n            if (rzut() == 6)\n            {\n                n++;\n            }\n        }\n        return n;\n    }\n\n    std::vector<int> rzuty(int ile)'), T('Pętla z <code>if (rzut() == 6) n++;</code>. W 600 rzutach szóstek jest około 100 – test sprawdza szeroki przedział, a nie dokładną liczbę.', 'A loop with <code>if (rzut() == 6) n++;</code>. In 600 rolls there are about 100 sixes – the test checks a wide range, not an exact number.')),
      ],
    },
    {
      id: 'cpp-seed', title: T('Ziarno i wstrzykiwanie generatora', 'The seed and injecting the generator'),
      theory: T(`<p><code>std::mt19937</code> to generator <b>pseudolosowy</b>: z tego samego <b>ziarna</b> (seed) daje zawsze ten sam ciąg liczb. W programie ziarno bierzemy np. z <code>std::random_device</code>, a w teście podajemy stałe – wtedy test jest <b>powtarzalny</b>.</p>
${PRE('// program – za każdym razem inne liczby\nstd::random_device rd;\nstd::mt19937 gen(rd());\nKosc k(gen);\n\n// test – zawsze te same liczby\nstd::mt19937 gen(42);\nKosc k(gen);')}
${PRE(UT('KoscTest', [['TenSamSeed_TeSameRzuty', 'mt19937 a(42);\nmt19937 b(42);\nKosc k1(a);\nKosc k2(b);\n@VEQ(k1.rzuty(20), k2.rzuty(20));']], { hdrs: ['Kosc.h'], std: true }))}
${TIP('Kosc dostaje generator przez <b>referencję</b> (<code>std::mt19937&amp;</code>) – to wstrzykiwanie zależności. Dwie kości z tym samym generatorem korzystają z jednego ciągu liczb.')}`,
      `<p><code>std::mt19937</code> is a <b>pseudo-random</b> generator: from the same <b>seed</b> it always gives the same sequence of numbers. In a program we take the seed e.g. from <code>std::random_device</code>, and in a test we give a constant – then the test is <b>repeatable</b>.</p>
${PRE('// program – different numbers each time\nstd::random_device rd;\nstd::mt19937 gen(rd());\nKosc k(gen);\n\n// test – always the same numbers\nstd::mt19937 gen(42);\nKosc k(gen);')}
${PRE(UT('KoscTest', [['TenSamSeed_TeSameRzuty', 'mt19937 a(42);\nmt19937 b(42);\nKosc k1(a);\nKosc k2(b);\n@VEQ(k1.rzuty(20), k2.rzuty(20));']], { hdrs: ['Kosc.h'], std: true }))}
${TIP('Kosc gets the generator by <b>reference</b> (<code>std::mt19937&amp;</code>) – that is dependency injection. Two dice with the same generator use one sequence of numbers.')}`),
      ex: [EX(KSC([['TenSamSeed_TeSameRzuty', 'mt19937 a(42);\nmt19937 b(42);\nKosc k1(a);\nKosc k2(b);\n@VEQ(k1.rzuty(20), k2.rzuty(20));'], ['InnySeed_InneRzuty', 'mt19937 a(1);\nmt19937 b(2);\nKosc k1(a);\nKosc k2(b);\n@FALSE(k1.rzuty(20) == k2.rzuty(20));']]), T('To samo ziarno – te same rzuty; inne ziarno – inny ciąg.', 'The same seed – the same rolls; a different seed – a different sequence.'))],
      tasks: [
        QZ(1, T('Co daje ustalone ziarno, np. <code>std::mt19937 gen(42);</code>?', 'What does a fixed seed, e.g. <code>std::mt19937 gen(42);</code>, give?'), [T('Za każdym uruchomieniem ten sam ciąg liczb', 'The same sequence of numbers on every run'), T('Liczby z zakresu 0–42', 'Numbers in the range 0–42'), T('Same liczby 42', 'Only 42s'), T('Bardziej losowe liczby', 'More random numbers')], T('Generator pseudolosowy jest deterministyczny – zależy tylko od ziarna.', 'A pseudo-random generator is deterministic – it depends only on the seed.')),
        QZ(1, T('Dlaczego <code>Kosc</code> przyjmuje generator w konstruktorze, zamiast tworzyć go w środku?', 'Why does <code>Kosc</code> take the generator in the constructor instead of creating it inside?'), [T('Żeby test mógł podać generator z ustalonym ziarnem (wstrzykiwanie)', 'So the test can pass a generator with a fixed seed (injection)'), T('Bo mt19937 nie da się utworzyć w klasie', 'Because mt19937 cannot be created in a class'), T('Dla szybkości', 'For speed'), T('Bez powodu', 'For no reason')], T('Kod, który sam tworzy losowość, trudno testować powtarzalnie.', 'Code that creates randomness itself is hard to test repeatably.')),
        RES(1, KSC([['A', 'mt19937 a(7);\nmt19937 b(7);\n@EQ(a(), b());'], ['B', 'mt19937 a(7);\nmt19937 b(7);\nKosc k1(a);\nKosc k2(b);\n@EQ(k1.rzut(), k2.rzut());'], ['C', 'mt19937 a(7);\nKosc k(a);\n@VEQ(k.rzuty(5), k.rzuty(5));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('W C obie serie pochodzą z <b>jednego</b> generatora – druga seria to dalsza część ciągu, więc jest inna.', 'In C both series come from <b>one</b> generator – the second series is the continuation of the sequence, so it is different.')),
        FILL(1, T('Uzupełnij ziarno drugiego generatora, żeby test był zielony.', 'Complete the seed of the second generator so the test is green.'), KSC([['TenSamSeed', 'mt19937 a(2024);\nmt19937 b(___);\nKosc k1(a);\nKosc k2(b);\n@VEQ(k1.rzuty(10), k2.rzuty(10));']]), ['2024'], T('To samo ziarno → ten sam ciąg.', 'The same seed → the same sequence.')),
        OUT(1, { 'Kosc.h': KOSC, 'main.cpp': MAINC('mt19937 a(5);\nmt19937 b(5);\nKosc k1(a);\nKosc k2(b);\ncout << (k1.rzuty(8) == k2.rzuty(8)) << (k1.rzuty(8) == k1.rzuty(8)) << endl;', { hdrs: ['Kosc.h'] }) }, ['10', '11', '01', '00'], T('Dwa generatory z tym samym ziarnem – równe (1); dwie kolejne serie z jednego generatora – różne (0).', 'Two generators with the same seed – equal (1); two consecutive series from one generator – different (0).'), { main: 'main.cpp' }),
        BUG(2, KSC([['TenSamSeed_TeSameRzuty', 'mt19937 a(42);\nmt19937 b(42);\nKosc k1(a);\nKosc k2(b);\n@VEQ(k1.rzuty(20), k2.rzuty(20));']], {}, KOSC.replace('        std::uniform_int_distribution<int> d(1, 6);\n        return d(gen);', '        std::uniform_int_distribution<int> d(1, 6);\n        static std::random_device rd;\n        static std::mt19937 wlasny(rd());\n        return d(wlasny);')), 'return d(wlasny);', '        return d(gen);', T('Metoda losuje z własnego generatora (<code>wlasny</code>) zamiast ze wstrzykniętego <code>gen</code> – ziarno z testu nic nie daje.', 'The method draws from its own generator (<code>wlasny</code>) instead of the injected <code>gen</code> – the seed from the test does nothing.'), { noerr: true, file: 'Kosc.h' }),
        TESTS(2, T('Napisz test powtarzalności: dwie kości z generatorami o tym samym ziarnie dają te same 20 rzutów.', 'Write a repeatability test: two dice with generators with the same seed give the same 20 rolls.'), { 'Kosc.h': KOSC }, 'KoscTest.cpp', UT('KoscTest', [['TenSamSeed_TeSameRzuty', '\n']], { hdrs: ['Kosc.h'], std: true }),
          UT('KoscTest', [['TenSamSeed_TeSameRzuty', 'mt19937 a(42);\nmt19937 b(42);\nKosc k1(a);\nKosc k2(b);\n@VEQ(k1.rzuty(20), k2.rzuty(20));']], { hdrs: ['Kosc.h'], std: true }),
          [[T('własny generator z random_device', 'its own generator from random_device'), 'return d(gen);', 'static std::random_device rd;\n        static std::mt19937 wlasny(rd());\n        return d(wlasny);']],
          T('Dwa generatory z tym samym ziarnem i porównanie dwóch wektorów rzutów.', 'Two generators with the same seed and a comparison of two vectors of rolls.')),
        WHICH(2, KSC([['A_WspolnyGenerator', 'mt19937 g(3);\nKosc k1(g);\nKosc k2(g);\n@VEQ(k1.rzuty(10), k2.rzuty(10));'], ['B_KopiaGeneratora', 'mt19937 g(3);\nmt19937 kopia = g;\nKosc k1(g);\nKosc k2(kopia);\n@VEQ(k1.rzuty(10), k2.rzuty(10));'], ['C_Rozmiar', 'mt19937 g(3);\nKosc k(g);\n@EQ(10, (int)k.rzuty(10).size());']]), ['A_WspolnyGenerator', '—', 'B_KopiaGeneratora', 'A_WspolnyGenerator, B_KopiaGeneratora'], T('Kości ze <b>wspólnym</b> generatorem dzielą jeden ciąg – druga dostaje dalsze liczby. Kopia generatora ma ten sam stan, więc daje ten sam ciąg.', 'Dice with a <b>shared</b> generator share one sequence – the second gets the next numbers. A copy of the generator has the same state, so it gives the same sequence.')),
        FILL(2, T('Uzupełnij typ parametru konstruktora tak, by kość korzystała z <b>tego samego</b> generatora co test.', 'Complete the constructor parameter type so the dice uses <b>the same</b> generator as the test.'), KSC([['TenSamGenerator', 'mt19937 g(8);\nmt19937 wzor(8);\nKosc k(g);\nk.rzut();\nwzor();\n@EQ(wzor(), g());']], {}, KOSC.replace('explicit Kosc(std::mt19937& gen)', 'explicit Kosc(___ gen)')), [['std::mt19937&', 'std::mt19937 &']], T('Referencja <code>std::mt19937&amp;</code> – bez &amp; kość dostałaby kopię, a generator testu by się nie przesunął.', 'A reference <code>std::mt19937&amp;</code> – without &amp; the dice would get a copy and the test generator would not advance.'), { file: 'Kosc.h' }),
        QZ(2, T('Test z ziarnem 42 był zielony w Visual Studio. Na innym kompilatorze (g++) oczekiwane <b>konkretne</b> wartości rzutów okazały się inne. Dlaczego?', 'A test with seed 42 was green in Visual Studio. With another compiler (g++) the expected <b>specific</b> roll values turned out different. Why?'), [T('mt19937 daje wszędzie ten sam ciąg, ale uniform_int_distribution może być zaimplementowany inaczej', 'mt19937 gives the same sequence everywhere, but uniform_int_distribution may be implemented differently'), T('Ziarno 42 działa tylko w Windows', 'The seed 42 works only on Windows'), T('g++ nie ma mt19937', 'g++ has no mt19937'), T('To niemożliwe', 'It is impossible')], T('Dlatego lepiej testować właściwości albo powtarzalność, a dokładne wartości – zastępnikiem (następna lekcja).', 'That is why it is better to test properties or repeatability, and exact values – with a stub (the next lesson).')),
        TESTS(3, T('Napisz test, który wykryje kość <b>kopiującą</b> generator w konstruktorze (pole <code>std::mt19937 gen;</code> zamiast referencji): po rzucie generator testu powinien się przesunąć.', 'Write a test that catches a dice <b>copying</b> the generator in the constructor (the field <code>std::mt19937 gen;</code> instead of a reference): after a roll the test generator should advance.'), { 'Kosc.h': KOSC }, 'KoscTest.cpp', UT('KoscTest', [['Rzut_PrzesuwaGeneratorTestu', '\n']], { hdrs: ['Kosc.h'], std: true }),
          UT('KoscTest', [['Rzut_PrzesuwaGeneratorTestu', 'mt19937 g(8);\nmt19937 swiezy(8);\nKosc k(g);\nk.rzut();\n@NE(swiezy(), g());']], { hdrs: ['Kosc.h'], std: true }),
          [[T('kopia generatora w polu', 'a copy of the generator in the field'), '    std::mt19937& gen;', '    std::mt19937 gen;']],
          T('Porównaj następną liczbę generatora testu z generatorem „świeżym” z tym samym ziarnem – po rzucie muszą się różnić.', 'Compare the next number of the test generator with a “fresh” generator with the same seed – after a roll they must differ.')),
        RES(3, KSC([['Powtorzenie', 'vector<int> pierwsze;\nfor (int i = 0; i < 2; i++)\n{\n    mt19937 g(11);\n    Kosc k(g);\n    if (i == 0)\n    {\n        pierwsze = k.rzuty(15);\n    }\n    else\n    {\n        @VEQ(pierwsze, k.rzuty(15));\n    }\n}'], ['Dalszy', 'mt19937 g(11);\nKosc k(g);\nvector<int> a = k.rzuty(15);\nmt19937 h(11);\nKosc k2(h);\nk2.rzuty(15);\n@VEQ(k.rzuty(15), k2.rzuty(15));']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Oba zielone: nowy generator z ziarnem 11 powtarza ciąg; po 15 rzutach oba generatory są w tym samym miejscu ciągu.', 'Both green: a new generator with seed 11 repeats the sequence; after 15 rolls both generators are at the same place in the sequence.')),
        QZ(3, T('<code>mt19937 g(42); mt19937 kopia = g; unsigned x = g();</code> – co zwróci teraz <code>kopia()</code>?', '<code>mt19937 g(42); mt19937 kopia = g; unsigned x = g();</code> – what does <code>kopia()</code> return now?'), [T('Tę samą liczbę co x – kopia ma stan sprzed wywołania g()', 'The same number as x – the copy has the state from before calling g()'), T('Następną liczbę po x', 'The number after x'), T('0', '0'), T('Liczbę 42', 'The number 42')], T('Kopiowanie generatora kopiuje cały jego stan – dlatego kość musi trzymać referencję, a nie kopię.', 'Copying a generator copies its whole state – that is why the dice must hold a reference, not a copy.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kosc</code> metodę <code>int rzut(int scianki)</code> – rzut kością o podanej liczbie ścian (1…scianki).', 'The tests are ready. Add <code>int rzut(int scianki)</code> to the <code>Kosc</code> class – a roll of a dice with the given number of faces (1…scianki).'), { 'KoscTest.cpp': UT('KoscTest', [['Rzut4_Zakres', 'mt19937 gen(3);\nKosc k(gen);\nset<int> s;\nfor (int i = 0; i < 500; i++)\n{\n    int r = k.rzut(4);\n    @TRUE(r >= 1 && r <= 4);\n    s.insert(r);\n}\n@EQ(4, (int)s.size());'], ['Rzut20_Zakres', 'mt19937 gen(3);\nKosc k(gen);\nfor (int i = 0; i < 500; i++)\n{\n    int r = k.rzut(20);\n    @TRUE(r >= 1 && r <= 20);\n}'], ['Rzut1_ZawszeJeden', 'mt19937 gen(3);\nKosc k(gen);\n@EQ(1, k.rzut(1));']], { hdrs: ['Kosc.h'], std: true }) }, 'Kosc.h', KOSC.replace('    std::vector<int> rzuty(int ile)', '    // TODO: int rzut(int scianki)\n\n    std::vector<int> rzuty(int ile)'), KOSC.replace('    std::vector<int> rzuty(int ile)', '    int rzut(int scianki)\n    {\n        std::uniform_int_distribution<int> d(1, scianki);\n        return d(gen);\n    }\n\n    std::vector<int> rzuty(int ile)'), T('Przeciążenie metody: <code>std::uniform_int_distribution&lt;int&gt; d(1, scianki); return d(gen);</code> – korzystaj z wstrzykniętego <code>gen</code>.', 'A method overload: <code>std::uniform_int_distribution&lt;int&gt; d(1, scianki); return d(gen);</code> – use the injected <code>gen</code>.')),
      ],
    },
    {
      id: 'cpp-zastepnik', title: T('Zastępnik (stub) zamiast losowania', 'A stub instead of drawing'),
      theory: T(`<p>Żeby sprawdzić <b>konkretną</b> sytuację (np. dublet), potrzebujemy wyniku, który <b>my</b> wybieramy. Gra korzysta z abstrakcyjnej klasy <code>Generator</code>, a w teście podstawiamy <b>zastępnik</b> (stub) – klasę pochodną, która zwraca przygotowane wartości.</p>
${PRE(GENH)}
${PRE(STUBH)}
${PRE(GRA)}
${TABLE(['stub', 'kości', 'punkty'], [['{ 2, 4 }', '3 i 5', '8'], ['{ 2, 2 }', '3 i 3 (dublet)', '12'], ['{ 5, 5 }', '6 i 6 (dublet)', '24'], ['{ 0, 5 }', '1 i 6', '7']])}
${TIP('Stub zwraca liczby 0…n−1 (jak generator), a Gra dodaje 1 – dlatego <code>{ 2, 2 }</code> to dwie trójki.')}`,
      `<p>To check a <b>specific</b> situation (e.g. a double), we need a result that <b>we</b> choose. The game uses the abstract class <code>Generator</code>, and in the test we substitute a <b>stub</b> – a derived class that returns prepared values.</p>
${PRE(GENH)}
${PRE(STUBH)}
${PRE(GRA)}
${TABLE(['stub', 'dice', 'points'], [['{ 2, 4 }', '3 and 5', '8'], ['{ 2, 2 }', '3 and 3 (double)', '12'], ['{ 5, 5 }', '6 and 6 (double)', '24'], ['{ 0, 5 }', '1 and 6', '7']])}
${TIP('The stub returns numbers 0…n−1 (like a generator), and Gra adds 1 – that is why <code>{ 2, 2 }</code> means two threes.')}`),
      ex: [EX(GR([['Punkty_Zwykly', 'StalyGenerator g({ 2, 4 });\nGra gra(g);\n@EQ(8, gra.punkty());'], ['Punkty_Dublet', 'StalyGenerator g({ 2, 2 });\nGra gra(g);\n@EQ(12, gra.punkty());']]), T('Zastępnik ustala wynik rzutu – testujemy dokładne punkty.', 'The stub fixes the roll result – we test the exact points.'))],
      tasks: [
        QZ(1, T('Czym jest zastępnik (stub) w teście?', 'What is a stub in a test?'), [T('Klasą, która udaje prawdziwą zależność i zwraca przygotowane dane', 'A class that pretends to be the real dependency and returns prepared data'), T('Testem bez asercji', 'A test without assertions'), T('Błędem w kodzie', 'A bug in the code'), T('Generatorem z ziarnem', 'A generator with a seed')], T('Stub zastępuje losowość (albo plik, sieć, zegar) przewidywalnymi wartościami.', 'A stub replaces randomness (or a file, network, clock) with predictable values.')),
        QZ(1, T('Ile punktów da gra ze stubem <code>{ 1, 3 }</code>?', 'How many points does the game give with the stub <code>{ 1, 3 }</code>?'), ['6', '4', '12', '8'], T('Kości 2 i 4 → 6, bez dubletu.', 'Dice 2 and 4 → 6, no double.')),
        RES(1, GR([['A', 'StalyGenerator g({ 0, 0 });\nGra gra(g);\n@EQ(4, gra.punkty());'], ['B', 'StalyGenerator g({ 5, 5 });\nGra gra(g);\n@EQ(12, gra.punkty());'], ['C', 'StalyGenerator g({ 0, 5 });\nGra gra(g);\n@EQ(7, gra.punkty());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('{ 5, 5 } to dwie szóstki: 2 · 12 = 24, a nie 12.', '{ 5, 5 } means two sixes: 2 · 12 = 24, not 12.')),
        FILL(1, T('Uzupełnij wartości stubu, żeby wypadł dublet piątek.', 'Complete the stub values so that a double of fives comes up.'), GR([['Punkty_DubletPiatek', 'StalyGenerator g({ ___, ___ });\nGra gra(g);\n@EQ(20, gra.punkty());']]), ['4', '4'], T('Stub zwraca 0…5, Gra dodaje 1: piątka to 4.', 'The stub returns 0…5, Gra adds 1: a five is 4.')),
        OUT(1, { 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'Gra.h': GRA, 'main.cpp': MAINC('StalyGenerator g({ 1, 1, 3, 4 });\nGra gra(g);\ncout << gra.punkty() << " " << gra.punkty() << endl;', { hdrs: ['Gra.h', 'StalyGenerator.h'] }) }, ['8 9', '4 7', '8 8', '4 9'], T('Pierwszy rzut 2 i 2 (dublet → 8), drugi 4 i 5 → 9.', 'The first roll 2 and 2 (double → 8), the second 4 and 5 → 9.'), { main: 'main.cpp' }),
        BUG(2, GR([['Punkty_Dublet', 'StalyGenerator g({ 2, 2 });\nGra gra(g);\n@EQ(12, gra.punkty());']], {}, GRA.replace('return a == b ? 2 * (a + b) : a + b;', 'return a == b ? a + b + 2 : a + b;')), 'a + b + 2', '        return a == b ? 2 * (a + b) : a + b;', T('Dublet dodaje 2 punkty zamiast podwajać wynik.', 'A double adds 2 points instead of doubling the result.'), { noerr: true, file: 'Gra.h' }),
        TESTS(2, T('Napisz testy <code>punkty</code> ze stubem: zwykły rzut (np. 3 i 5 → 8) i dublet (np. 3 i 3 → 12).', 'Write tests of <code>punkty</code> with a stub: an ordinary roll (e.g. 3 and 5 → 8) and a double (e.g. 3 and 3 → 12).'), { 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'Gra.h': GRA }, 'GraTest.cpp', UT('GraTest', [['Punkty_Zwykly', '\n'], ['Punkty_Dublet', '\n']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }),
          UT('GraTest', [['Punkty_Zwykly', 'StalyGenerator g({ 2, 4 });\nGra gra(g);\n@EQ(8, gra.punkty());'], ['Punkty_Dublet', 'StalyGenerator g({ 2, 2 });\nGra gra(g);\n@EQ(12, gra.punkty());']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }),
          [[T('dublet bez podwojenia', 'a double without doubling'), 'return a == b ? 2 * (a + b) : a + b;', 'return a + b;', 'Gra.h'], [T('zawsze podwaja', 'always doubles'), 'return a == b ? 2 * (a + b) : a + b;', 'return 2 * (a + b);', 'Gra.h'], [T('brak + 1', 'no + 1'), 'int b = generator.nastepna(6) + 1;', 'int b = generator.nastepna(6);', 'Gra.h']],
          T('Jeden test bez dubletu i jeden z dubletem – stub ustala obie kości.', 'One test without a double and one with a double – the stub fixes both dice.'), { min: 2 }),
        WHICH(2, GR([['A_Jedynki', 'StalyGenerator g({ 0, 0 });\nGra gra(g);\n@EQ(4, gra.punkty());'], ['B_ZaMaloWartosci', 'StalyGenerator g({ 3 });\nGra gra(g);\n@THROW(gra.punkty(), out_of_range);'], ['C_Szostki', 'StalyGenerator g({ 6, 6 });\nGra gra(g);\n@EQ(24, gra.punkty());']]), ['C_Szostki', '—', 'B_ZaMaloWartosci', 'A_Jedynki, C_Szostki'], T('{ 6, 6 } to siódemki (6 + 1) – 28 punktów, nie 24. Za mało wartości w stubie: <code>at()</code> rzuca out_of_range.', '{ 6, 6 } means sevens (6 + 1) – 28 points, not 24. Too few values in the stub: <code>at()</code> throws out_of_range.')),
        FILL(2, T('Uzupełnij słowo kluczowe w stubie, które oznacza nadpisanie metody wirtualnej.', 'Complete the keyword in the stub that marks overriding a virtual method.'), Object.assign(GR([['Punkty', 'StalyGenerator g({ 1, 2 });\nGra gra(g);\n@EQ(5, gra.punkty());']]), { 'StalyGenerator.h': STUBH.replace('int nastepna(int n) override', 'int nastepna(int n) ___') }), ['override'], T('<code>override</code> – kompilator sprawdzi, że metoda naprawdę nadpisuje <code>virtual int nastepna(int n)</code>.', '<code>override</code> – the compiler checks the method really overrides <code>virtual int nastepna(int n)</code>.')),
        QZ(2, T('Dlaczego <code>Gra</code> przechowuje <code>Generator&amp;</code>, a nie <code>Generator</code> (wartość)?', 'Why does <code>Gra</code> store a <code>Generator&amp;</code> rather than a <code>Generator</code> (value)?'), [T('Generator jest abstrakcyjny, a referencja pozwala podstawić dowolną klasę pochodną (stub albo prawdziwy generator)', 'Generator is abstract, and a reference lets you plug in any derived class (a stub or a real generator)'), T('Bo referencja jest szybsza', 'Because a reference is faster'), T('Bez powodu', 'For no reason'), T('Bo klasy nie mogą mieć pól', 'Because classes cannot have fields')], T('Obiektu klasy abstrakcyjnej nie da się utworzyć (C2259), a wartość „ucięłaby” klasę pochodną.', 'An object of an abstract class cannot be created (C2259), and a value would “slice” the derived class.')),
        TESTS(3, T('Napisz test, który wykryje <code>punkty</code> losujące <b>jedną</b> kość i podwajające ją (<code>int b = a;</code>).', 'Write a test that catches <code>punkty</code> drawing <b>one</b> die and doubling it (<code>int b = a;</code>).'), { 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'Gra.h': GRA }, 'GraTest.cpp', UT('GraTest', [['Punkty_DwieRozneKosci', '\n']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }),
          UT('GraTest', [['Punkty_DwieRozneKosci', 'StalyGenerator g({ 0, 5 });\nGra gra(g);\n@EQ(7, gra.punkty());']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }),
          [[T('jedna kość', 'one die'), 'int b = generator.nastepna(6) + 1;', 'int b = a;', 'Gra.h']],
          T('Stub z dwiema <b>różnymi</b> wartościami – z jedną kością zawsze wyjdzie dublet.', 'A stub with two <b>different</b> values – with one die it is always a double.')),
        RES(3, GR([['DwaRzuty', 'StalyGenerator g({ 0, 0, 0, 1 });\nGra gra(g);\nint suma = gra.punkty() + gra.punkty();\n@EQ(7, suma);'], ['Dublet6', 'StalyGenerator g({ 5, 5 });\nGra gra(g);\n@EQ(24, gra.punkty());']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('1+1 dublet = 4, potem 1 i 2 = 3 → 7; dwie szóstki → 24.', '1+1 double = 4, then 1 and 2 = 3 → 7; two sixes → 24.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Gra</code> metodę <code>bool czySzostka()</code> – rzuca jedną kością (jak w punkty) i zwraca true dla 6.', 'The tests are ready. Add <code>bool czySzostka()</code> to the <code>Gra</code> class – it rolls one die (like in punkty) and returns true for 6.'), { 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'GraTest.cpp': UT('GraTest', [['CzySzostka_Tak', 'StalyGenerator g({ 5 });\nGra gra(g);\n@TRUE(gra.czySzostka());'], ['CzySzostka_Nie', 'StalyGenerator g({ 4 });\nGra gra(g);\n@FALSE(gra.czySzostka());'], ['CzySzostka_Jedynka', 'StalyGenerator g({ 0 });\nGra gra(g);\n@FALSE(gra.czySzostka());']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }) }, 'Gra.h', GRA.replace('\n};', '\n\n    // TODO: bool czySzostka()\n};'), GRA.replace('\n};', '\n\n    bool czySzostka()\n    {\n        return generator.nastepna(6) + 1 == 6;\n    }\n};'), T('<code>return generator.nastepna(6) + 1 == 6;</code> – stub z wartością 5 to szóstka.', '<code>return generator.nastepna(6) + 1 == 6;</code> – a stub with the value 5 is a six.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('losowosc', 0, [
  TESTS(1, T('Napisz testy liczby wyników: <code>rzuty(7)</code> zwraca 7 liczb, a <code>rzuty(0)</code> – pusty wektor.', 'Write tests of the number of results: <code>rzuty(7)</code> returns 7 numbers, and <code>rzuty(0)</code> – an empty vector.'), { 'Kosc.h': KOSC }, 'KoscTest.cpp', UT('KoscTest', [['Rzuty_7', '\n'], ['Rzuty_0', '\n']], { hdrs: ['Kosc.h'], std: true }),
    UT('KoscTest', [['Rzuty_7', 'mt19937 gen(1);\nKosc k(gen);\n@EQ(7, (int)k.rzuty(7).size());'], ['Rzuty_0', 'mt19937 gen(1);\nKosc k(gen);\n@TRUE(k.rzuty(0).empty());']], { hdrs: ['Kosc.h'], std: true }),
    [[T('o jeden rzut za dużo', 'one roll too many'), 'for (int i = 0; i < ile; i++)', 'for (int i = 0; i <= ile; i++)'], [T('o jeden rzut za mało', 'one roll too few'), 'for (int i = 0; i < ile; i++)', 'for (int i = 1; i < ile; i++)']],
    T('Rozmiar wyniku nie zależy od losowania – można go sprawdzić dokładnie.', 'The size of the result does not depend on the draw – it can be checked exactly.'), { min: 2 }),
  TESTS(2, T('Napisz test lotto dla 100 różnych ziaren: zawsze 6 liczb i każda w zakresie 1–49.', 'Write a lotto test for 100 different seeds: always 6 numbers and each in the range 1–49.'), { 'Lotto.h': LOTTO }, 'LottoTest.cpp', UT('LottoTest', [['Losuj_ZakresIRozmiar', '\n']], { hdrs: ['Lotto.h'], std: true }),
    UT('LottoTest', [['Losuj_ZakresIRozmiar', 'for (int ziarno = 0; ziarno < 100; ziarno++)\n{\n    mt19937 gen(ziarno);\n    vector<int> l = Lotto::losuj(gen);\n    @EQ(6, (int)l.size());\n    for (int x : l)\n    {\n        @TRUE(x >= 1 && x <= 49);\n    }\n}']], { hdrs: ['Lotto.h'], std: true }),
    [[T('zakres od 0', 'range from 0'), 'd(1, 49);', 'd(0, 49);'], [T('zakres do 50', 'range up to 50'), 'd(1, 49);', 'd(1, 50);'], [T('5 liczb', '5 numbers'), 'while (liczby.size() < 6)', 'while (liczby.size() < 5)']],
    T('Pętla po ziarnach daje setki losowań – wtedy błąd zakresu o jedną liczbę na pewno się ujawni.', 'A loop over seeds gives hundreds of draws – then a range error by one number surely shows up.')),
]);
MORE('losowosc', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Kosc</code> metodę <code>int sumaRzutow(int ile)</code> – suma <code>ile</code> rzutów.', 'The tests are ready. Add <code>int sumaRzutow(int ile)</code> to the <code>Kosc</code> class – the sum of <code>ile</code> rolls.'), { 'KoscTest.cpp': UT('KoscTest', [['SumaRzutow_JakRzuty', 'mt19937 a(6);\nmt19937 b(6);\nKosc k1(a);\nKosc k2(b);\nint s = 0;\nfor (int r : k2.rzuty(10))\n{\n    s += r;\n}\n@EQ(s, k1.sumaRzutow(10));'], ['SumaRzutow_Zakres', 'mt19937 gen(6);\nKosc k(gen);\nint s = k.sumaRzutow(10);\n@TRUE(s >= 10 && s <= 60);'], ['SumaRzutow_0', 'mt19937 gen(6);\nKosc k(gen);\n@EQ(0, k.sumaRzutow(0));']], { hdrs: ['Kosc.h'], std: true }) }, 'Kosc.h', KOSC.replace('    std::vector<int> rzuty(int ile)', '    // TODO: int sumaRzutow(int ile)\n\n    std::vector<int> rzuty(int ile)'), KOSC.replace('    std::vector<int> rzuty(int ile)', '    int sumaRzutow(int ile)\n    {\n        int s = 0;\n        for (int i = 0; i < ile; i++)\n        {\n            s += rzut();\n        }\n        return s;\n    }\n\n    std::vector<int> rzuty(int ile)'), T('Pętla z <code>s += rzut();</code>. Pierwszy test porównuje z sumą <code>rzuty(10)</code> z drugiego generatora o tym samym ziarnie.', 'A loop with <code>s += rzut();</code>. The first test compares with the sum of <code>rzuty(10)</code> from a second generator with the same seed.')),
  TESTS(3, T('Napisz test, że <code>rzuty(5)</code> daje dokładnie te same liczby, co 5 kolejnych wywołań <code>rzut()</code> na kości z bliźniaczym generatorem (to samo ziarno).', 'Write a test that <code>rzuty(5)</code> gives exactly the same numbers as 5 consecutive calls of <code>rzut()</code> on a dice with a twin generator (the same seed).'), { 'Kosc.h': KOSC }, 'KoscTest.cpp', UT('KoscTest', [['Rzuty_JakKolejneRzuty', '\n']], { hdrs: ['Kosc.h'], std: true }),
    UT('KoscTest', [['Rzuty_JakKolejneRzuty', 'mt19937 a(13);\nmt19937 b(13);\nKosc k1(a);\nKosc k2(b);\nvector<int> v = k1.rzuty(5);\nfor (int i = 0; i < 5; i++)\n{\n    @EQ(k2.rzut(), v[i]);\n}']], { hdrs: ['Kosc.h'], std: true }),
    [[T('odwrotna kolejność', 'reversed order'), 'wynik.push_back(rzut());', 'wynik.insert(wynik.begin(), rzut());'], [T('pomija pierwszy rzut', 'skips the first roll'), '        std::vector<int> wynik;\n        for (int i = 0; i < ile; i++)', '        std::vector<int> wynik;\n        rzut();\n        for (int i = 0; i < ile; i++)']],
    T('Nie znasz konkretnych liczb, ale bliźniaczy generator pozwala porównać kolejność: i-ty element wektora z i-tym <code>rzut()</code>.', 'You do not know the specific numbers, but a twin generator lets you compare the order: the i-th vector element with the i-th <code>rzut()</code>.')),
]);
MORE('losowosc', 2, [
  TESTS(2, T('Napisz testy <code>punkty</code> ze stubem: dublet szóstek (stub {5, 5}) daje 24, a 1 i 2 (stub {0, 1}) – 3.', 'Write tests of <code>punkty</code> with a stub: a double six (stub {5, 5}) gives 24, and 1 and 2 (stub {0, 1}) – 3.'), { 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'Gra.h': GRA }, 'GraTest.cpp', UT('GraTest', [['Punkty_DubletSzostek', '\n'], ['Punkty_1i2', '\n']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }),
    UT('GraTest', [['Punkty_DubletSzostek', 'StalyGenerator g({ 5, 5 });\nGra gra(g);\n@EQ(24, gra.punkty());'], ['Punkty_1i2', 'StalyGenerator g({ 0, 1 });\nGra gra(g);\n@EQ(3, gra.punkty());']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }),
    [[T('potrojenie zamiast podwojenia', 'tripling instead of doubling'), 'return a == b ? 2 * (a + b) : a + b;', 'return a == b ? 3 * (a + b) : a + b;', 'Gra.h'], [T('odwrócony warunek dubletu', 'the inverted double condition'), 'return a == b ? 2 * (a + b) : a + b;', 'return a != b ? 2 * (a + b) : a + b;', 'Gra.h']],
    T('Stub ustala obie kości – testujesz dokładne wyniki.', 'The stub fixes both dice – you test exact results.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Gra</code> metodę <code>int najlepszyZ(int rundy)</code> – rozgrywa podaną liczbę rund (<code>punkty()</code>) i zwraca najlepszy wynik (0 dla 0 rund).', 'The tests are ready. Add <code>int najlepszyZ(int rundy)</code> to the <code>Gra</code> class – it plays the given number of rounds (<code>punkty()</code>) and returns the best result (0 for 0 rounds).'), { 'Generator.h': GENH, 'StalyGenerator.h': STUBH, 'GraTest.cpp': UT('GraTest', [['NajlepszyZ_Trzy', 'StalyGenerator g({ 0, 1, 2, 2, 5, 4 });\nGra gra(g);\n@EQ(12, gra.najlepszyZ(3));'], ['NajlepszyZ_Jedna', 'StalyGenerator g({ 3, 4 });\nGra gra(g);\n@EQ(9, gra.najlepszyZ(1));'], ['NajlepszyZ_Zero', 'StalyGenerator g({});\nGra gra(g);\n@EQ(0, gra.najlepszyZ(0));']], { hdrs: ['Gra.h', 'StalyGenerator.h'], std: true }) }, 'Gra.h', GRA.replace('\n};', '\n\n    // TODO: int najlepszyZ(int rundy)\n};'), GRA.replace('\n};', '\n\n    int najlepszyZ(int rundy)\n    {\n        int najlepszy = 0;\n        for (int i = 0; i < rundy; i++)\n        {\n            int p = punkty();\n            if (p > najlepszy)\n            {\n                najlepszy = p;\n            }\n        }\n        return najlepszy;\n    }\n};'), T('Pętla po rundach z maksimum. Dzięki stubowi wiesz, że rundy dają 3, 12 (dublet trójek) i 11 – najlepszy to 12.', 'A loop over rounds with a maximum. Thanks to the stub you know the rounds give 3, 12 (a double three) and 11 – the best is 12.')),
]);
