// Dział 13: Losowość – zakres i liczba wyników, ziarno, wstrzykiwanie generatora, zastępnik (stub)
const KOSC = PK('gra', c`public class Kosc {

    private final Random random;

    public Kosc(Random random) {
        this.random = random;
    }

    // liczba od 1 do 6
    public int rzut() {
        return random.nextInt(6) + 1;
    }

    public int[] rzuty(int ile) {
        int[] wynik = new int[ile];
        for (int i = 0; i < ile; i++) {
            wynik[i] = rzut();
        }
        return wynik;
    }
}`);
const LOTTO = PK('gra', c`public class Lotto {

    // 6 różnych liczb z zakresu 1–49, posortowanych rosnąco
    public static List<Integer> losuj(Random random) {
        Set<Integer> liczby = new TreeSet<>();
        while (liczby.size() < 6) {
            liczby.add(random.nextInt(49) + 1);
        }
        return new ArrayList<>(liczby);
    }
}`);
const GEN_I = PK('gra', c`public interface Generator {

    // liczba od 0 do n - 1
    int nastepna(int n);
}`);
const GRA = PK('gra', c`public class Gra {

    private final Generator generator;

    public Gra(Generator generator) {
        this.generator = generator;
    }

    // rzut dwiema kośćmi; dublet (dwie takie same) daje podwójne punkty
    public int punkty() {
        int a = generator.nastepna(6) + 1;
        int b = generator.nastepna(6) + 1;
        return a == b ? 2 * (a + b) : a + b;
    }
}`);
const STUB = PK('gra', c`// zastępnik (stub): zamiast losować, zwraca kolejne wartości z listy
public class StalyGenerator implements Generator {

    private final int[] wartosci;
    private int i;

    public StalyGenerator(int... wartosci) {
        this.wartosci = wartosci;
    }

    @Override
    public int nastepna(int n) {
        return wartosci[i++];
    }
}`);
const KS3 = (tests, o, src) => ({ 'Kosc.java': src || KOSC, 'KoscTest.java': JT('gra', 'KoscTest', tests, Object.assign({ imports: ['java.util.Random'] }, o)) });
const LO = (tests, o, src) => ({ 'Lotto.java': src || LOTTO, 'LottoTest.java': JT('gra', 'LottoTest', tests, Object.assign({ imports: ['java.util.Random'] }, o)) });
const GR = (tests, o, src) => ({ 'Generator.java': GEN_I, 'StalyGenerator.java': STUB, 'Gra.java': src || GRA, 'GraTest.java': JT('gra', 'GraTest', tests, o) });

CH({
  id: 'losowosc',
  icon: { strazak: '🎲', fotograf: '🎰', nauczyciel: '🎯' },
  name: { neutral: T('Testowanie losowości', 'Testing randomness'), strazak: T('Losowanie dyżurów', 'Drawing duty shifts'), fotograf: T('Losowe kadry', 'Random frames'), nauczyciel: T('Losowanie do odpowiedzi', 'Picking who answers') },
  topic: T('zakres i liczba wylosowanych wartości (kość, lotto), unikalność, ziarno new Random(seed), wstrzykiwanie generatora, interfejs i ręczny zastępnik (stub)', 'range and number of drawn values (dice, lotto), uniqueness, the seed new Random(seed), injecting the generator, an interface and a hand-written stub'),
  outcomes: T('Testuje kod losowy: sprawdza własności wyników (zakres, liczba, unikalność), a dokładne wyniki – dzięki ziarnu albo zastępnikowi generatora.', 'Tests random code: checks properties of the results (range, count, uniqueness), and exact results – thanks to a seed or a generator stub.'),
  lessons: [
    {
      id: 'java-zakres', title: T('Zakres i liczba wyników', 'Range and number of results'),
      theory: T(`<p>Wyniku losowania nie da się przewidzieć, ale można sprawdzić jego <b>własności</b>: każdy rzut kością jest w zakresie 1–6, lotto daje dokładnie 6 różnych liczb z 1–49. Takie testy powtarzamy wiele razy w pętli:</p>
${PRE(KOSC)}
${PRE(JT('gra', 'KoscTest', [['rzut_zawszeOd1Do6', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 1000; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= 6, "rzut: " + r);\n}']], { imports: ['java.util.Random'] }))}
${TABLE(['własność', 'asercja'], [
  ['zakres', '<code>assertTrue(r &gt;= 1 &amp;&amp; r &lt;= 6)</code> w pętli'],
  ['liczba wyników', '<code>assertEquals(10, k.rzuty(10).length)</code>'],
  ['unikalność', '<code>assertEquals(6, new HashSet&lt;&gt;(wynik).size())</code>'],
  ['porządek', 'każdy element mniejszy od następnego'],
])}
${TIP('<code>random.nextInt(6)</code> daje 0–5 (górna granica <b>wyłączona</b>). Częsty błąd: <code>nextInt(6)</code> bez <code>+ 1</code> albo <code>nextInt(7)</code>.')}`,
      `<p>A random result cannot be predicted, but its <b>properties</b> can be checked: every die roll is within 1–6, lotto gives exactly 6 different numbers from 1–49. Such tests are repeated many times in a loop:</p>
${PRE(KOSC)}
${PRE(JT('gra', 'KoscTest', [['rzut_zawszeOd1Do6', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 1000; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= 6, "rzut: " + r);\n}']], { imports: ['java.util.Random'] }))}
${TABLE(['property', 'assertion'], [
  ['range', '<code>assertTrue(r &gt;= 1 &amp;&amp; r &lt;= 6)</code> in a loop'],
  ['number of results', '<code>assertEquals(10, k.rzuty(10).length)</code>'],
  ['uniqueness', '<code>assertEquals(6, new HashSet&lt;&gt;(result).size())</code>'],
  ['order', 'each element smaller than the next'],
])}
${TIP('<code>random.nextInt(6)</code> gives 0–5 (the upper bound is <b>excluded</b>). A common bug: <code>nextInt(6)</code> without <code>+ 1</code> or <code>nextInt(7)</code>.')}`),
      ex: [
        EX(KS3([['rzut_zakres', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 1000; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= 6, "rzut: " + r);\n}'], ['rzuty_liczba', 'assertEquals(10, new Kosc(new Random()).rzuty(10).length);']]), T('Własności: zakres w 1000 próbach i liczba wyników.', 'Properties: the range in 1000 tries and the number of results.'), { scene: { s: 'tests' } }),
        EX(LO([['losuj_szescRoznych', 'List<Integer> l = Lotto.losuj(new Random());\nassertEquals(6, l.size());\nassertEquals(6, new HashSet<>(l).size());'], ['losuj_zakres', 'for (int x : Lotto.losuj(new Random())) {\n    assertTrue(x >= 1 && x <= 49);\n}']]), T('Lotto: 6 liczb, wszystkie różne i z zakresu.', 'Lotto: 6 numbers, all different and within range.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jakie wartości zwraca <code>random.nextInt(6)</code>?', 'Which values does <code>random.nextInt(6)</code> return?'), ['0–5', '1–6', '0–6', '1–5'], T('Górna granica jest wyłączona: 0, 1, 2, 3, 4, 5.', 'The upper bound is excluded: 0, 1, 2, 3, 4, 5.')),
        QZ(1, T('Dlaczego test zakresu kości wykonuje rzut 1000 razy w pętli?', 'Why does the dice range test roll 1000 times in a loop?'), [T('żeby z dużym prawdopodobieństwem trafić w błędną wartość, jeśli kod ją losuje', 'to very likely hit a wrong value if the code draws it'), T('żeby test trwał dłużej', 'to make the test take longer'), T('bo JUnit tego wymaga', 'because JUnit requires it'), T('żeby wynik był zawsze ten sam', 'so the result is always the same')], T('Jeden rzut mógłby przypadkiem trafić w dobrą wartość mimo błędu.', 'A single roll could hit a good value by chance despite the bug.')),
        QZ(1, T('Jak sprawdzić, że lista z lotto nie ma powtórzeń?', 'How do you check that the lotto list has no repetitions?'), [T('porównać rozmiar listy i rozmiar zbioru z jej elementów', 'compare the list size with the size of a set of its elements'), T('assertNotNull(lista)', 'assertNotNull(list)'), T('assertEquals(6, lista.size())', 'assertEquals(6, list.size())'), T('nie da się', 'it cannot be done')], T('Zbiór usuwa powtórzenia – jeśli ma 6 elementów, lista też miała 6 różnych.', 'A set removes repetitions – if it has 6 elements, the list had 6 different ones too.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę rzutów.', 'Complete the expected number of rolls.'), KS3([['rzuty_15', 'assertEquals(___, new Kosc(new Random()).rzuty(15).length);']]), ['15'], T('<code>rzuty(15)</code> zwraca tablicę 15 wyników.', '<code>rzuty(15)</code> returns an array of 15 results.')),
        FILL(1, T('Uzupełnij górną granicę zakresu w asercji.', 'Complete the upper bound of the range in the assertion.'), KS3([['zakres', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 500; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= ___);\n}']]), ['6'], T('Kość ma ścianki 1–6.', 'A die has faces 1–6.')),
        RES(2, LO([['rozmiar', 'assertEquals(6, Lotto.losuj(new Random()).size());'], ['posortowane', 'List<Integer> l = Lotto.losuj(new Random());\nfor (int i = 0; i < 5; i++) {\n    assertTrue(l.get(i) < l.get(i + 1));\n}'], ['rozne', 'List<Integer> l = Lotto.losuj(new Random());\nassertEquals(6, new HashSet<>(l).size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('<code>TreeSet</code> daje różne i posortowane liczby, a pętla działa, aż będzie ich 6.', '<code>TreeSet</code> gives different, sorted numbers, and the loop runs until there are 6.')),
        WHICH(2, KS3([['zakres', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 1000; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= 6);\n}'], ['szostka', 'Kosc k = new Kosc(new Random());\nboolean byla = false;\nfor (int i = 0; i < 1000; i++) {\n    if (k.rzut() == 6) byla = true;\n}\nassertTrue(byla);']], {}, KOSC.replace('return random.nextInt(6) + 1;', 'return random.nextInt(5) + 1;')), ['szostka()', 'zakres()', '—', 'szostka(), zakres()'], T('Ta wersja losuje 1–5. Zakres się nie przekracza, ale szóstka nigdy nie wypada – wykrywa to tylko drugi test.', 'This version draws 1–5. The range is never exceeded, but a six never comes – only the second test catches it.')),
        BUG(2, KS3([['zakres', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 1000; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= 6, "rzut: " + r);\n}']], {}, KOSC.replace('return random.nextInt(6) + 1;', 'return random.nextInt(6);')), 'return random.nextInt(6);', 'return random.nextInt(6) + 1;', T('<code>nextInt(6)</code> daje 0–5 – zero jest poza zakresem kości. Brakuje <code>+ 1</code>.', '<code>nextInt(6)</code> gives 0–5 – zero is outside the dice range. The <code>+ 1</code> is missing.'), { file: 'Kosc.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('gra', 'Random r = new Random();\nint min = 100, max = -1;\nfor (int i = 0; i < 10000; i++) {\n    int x = r.nextInt(3);\n    min = Math.min(min, x);\n    max = Math.max(max, x);\n}\nSystem.out.println(min + " " + max);') }, ['0 2', '1 3', '0 3', '1 2'], T('<code>nextInt(3)</code> to 0, 1 albo 2. W 10 000 próbach praktycznie na pewno pojawią się obie skrajne wartości.', '<code>nextInt(3)</code> is 0, 1 or 2. In 10,000 tries both extreme values practically certainly appear.')),
        TESTS(2, T('Napisz test: 1000 rzutów kością – każdy w zakresie 1–6.', 'Write a test: 1000 dice rolls – each within 1–6.'),
          { 'Kosc.java': KOSC }, 'KoscTest.java', JT('gra', 'KoscTest', [['rzut_zakres', 'Kosc k = new Kosc(new Random());\n']], { imports: ['java.util.Random'] }),
          JT('gra', 'KoscTest', [['rzut_zakres', 'Kosc k = new Kosc(new Random());\nfor (int i = 0; i < 1000; i++) {\n    int r = k.rzut();\n    assertTrue(r >= 1 && r <= 6, "rzut: " + r);\n}']], { imports: ['java.util.Random'] }),
          [[T('bez + 1', 'no + 1'), 'return random.nextInt(6) + 1;', 'return random.nextInt(6);'], [T('nextInt(7)', 'nextInt(7)'), 'return random.nextInt(6) + 1;', 'return random.nextInt(7) + 1;'], [T('+ 2', '+ 2'), 'return random.nextInt(6) + 1;', 'return random.nextInt(6) + 2;']],
          T('Pętla 1000 razy i <code>assertTrue(r &gt;= 1 &amp;&amp; r &lt;= 6)</code> – oba krańce w jednym warunku.', 'A 1000-iteration loop and <code>assertTrue(r &gt;= 1 &amp;&amp; r &lt;= 6)</code> – both edges in one condition.')),
        IMPL(3, T('Napisz <code>Lotto.losuj(Random)</code>: 6 różnych liczb 1–49 posortowanych rosnąco.', 'Write <code>Lotto.losuj(Random)</code>: 6 different numbers 1–49 sorted ascending.'),
          { 'LottoTest.java': JT('gra', 'LottoTest', [['rozmiar', 'for (int p = 0; p < 50; p++) {\n    assertEquals(6, Lotto.losuj(new Random()).size());\n}'], ['rozne', 'for (int p = 0; p < 50; p++) {\n    assertEquals(6, new HashSet<>(Lotto.losuj(new Random())).size());\n}'], ['zakresIPorzadek', 'for (int p = 0; p < 50; p++) {\n    List<Integer> l = Lotto.losuj(new Random());\n    assertTrue(l.get(0) >= 1 && l.get(5) <= 49);\n    for (int i = 0; i < 5; i++) {\n        assertTrue(l.get(i) < l.get(i + 1));\n    }\n}']], { imports: ['java.util.Random'] }) }, 'Lotto.java',
          PK('gra', 'public class Lotto {\n\n    public static List<Integer> losuj(Random random) {\n        return new ArrayList<>();\n    }\n}', { imports: ['java.util.TreeSet', 'java.util.Set'] }), LOTTO,
          T('<code>TreeSet</code> sam usuwa powtórzenia i sortuje: losuj, dopóki <code>size() &lt; 6</code>, potem <code>new ArrayList&lt;&gt;(liczby)</code>.', '<code>TreeSet</code> removes repetitions and sorts by itself: draw while <code>size() &lt; 6</code>, then <code>new ArrayList&lt;&gt;(liczby)</code>.')),
        TESTS(3, T('Napisz test własności lotto powtórzony 100 razy: 6 liczb, wszystkie różne i w zakresie 1–49.', 'Write a lotto property test repeated 100 times: 6 numbers, all different and within 1–49.'),
          { 'Lotto.java': LOTTO }, 'LottoTest.java', JT('gra', 'LottoTest', [['losuj_wlasnosci', '']], { imports: ['java.util.Random', 'java.util.List', 'java.util.HashSet'] }),
          JT('gra', 'LottoTest', [['losuj_wlasnosci', 'for (int p = 0; p < 100; p++) {\n    List<Integer> l = Lotto.losuj(new Random());\n    assertEquals(6, new HashSet<>(l).size());\n    for (int x : l) {\n        assertTrue(x >= 1 && x <= 49, "liczba " + x);\n    }\n}']], { imports: ['java.util.Random'] }),
          [[T('zakres 0–48', 'range 0–48'), 'random.nextInt(49) + 1', 'random.nextInt(49)'], [T('lista z powtórzeniami', 'a list with repetitions'), '        Set<Integer> liczby = new TreeSet<>();\n        while (liczby.size() < 6) {\n            liczby.add(random.nextInt(49) + 1);\n        }\n        return new ArrayList<>(liczby);', '        List<Integer> liczby = new ArrayList<>();\n        while (liczby.size() < 6) {\n            liczby.add(random.nextInt(3) + 1);\n        }\n        return liczby;'], [T('5 liczb', '5 numbers'), 'while (liczby.size() < 6) {', 'while (liczby.size() < 5) {']],
          T('Rozmiar zbioru (6) wykrywa i powtórzenia, i za mało liczb; pętla po elementach – zły zakres.', 'The set size (6) catches both repetitions and too few numbers; the loop over elements – a wrong range.')),
        QZ(3, T('Które wywołanie losuje liczbę z zakresu 1–6 (włącznie)?', 'Which call draws a number from 1–6 (inclusive)?'), ['random.nextInt(1, 7)', 'random.nextInt(1, 6)', 'random.nextInt(6)', 'random.nextInt(7)'], T('W wersji z dwoma argumentami (Java 17+) dolna granica jest włączona, a górna – wyłączona: 1–6.', 'In the two-argument version (Java 17+) the lower bound is included and the upper one excluded: 1–6.')),
        QZ(3, T('Test z <code>new Random()</code> przeszedł 10 razy z rzędu. Czy to dowód, że kod jest poprawny?', 'A test with <code>new Random()</code> passed 10 times in a row. Is that proof the code is correct?'), [T('nie – rzadki błąd mógł się po prostu nie wylosować', 'no – a rare bug may simply not have been drawn'), T('tak', 'yes'), T('tak, jeśli było 1000 powtórzeń', 'yes, if there were 1000 repetitions'), T('nie – testów losowości nie da się pisać', 'no – randomness cannot be tested')], T('Testy własności zwiększają pewność, ale nie dają gwarancji. Dokładne wyniki daje dopiero ziarno albo zastępnik.', 'Property tests increase confidence but give no guarantee. Exact results come only with a seed or a stub.')),
      ],
    },
    {
      id: 'java-seed', title: T('Ziarno i wstrzykiwanie generatora', 'The seed and injecting the generator'),
      theory: T(`<p><code>new Random(42)</code> z tym samym <b>ziarnem</b> (seed) zawsze daje <b>ten sam ciąg</b> liczb – na każdym komputerze i w każdej wersji Javy. Dlatego klasa <code>Kosc</code> dostaje generator w konstruktorze (<b>wstrzykiwanie zależności</b>), a test podaje generator z ustalonym ziarnem:</p>
${PRE(JT('gra', 'KoscTest', [['rzuty_ziarno7_zawszeTeSame', 'Kosc k = new Kosc(new Random(7));\nassertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, k.rzuty(6));'], ['dwieKosci_toSamoZiarno_teSameRzuty', 'int[] a = new Kosc(new Random(123)).rzuty(20);\nint[] b = new Kosc(new Random(123)).rzuty(20);\nassertArrayEquals(a, b);']], { imports: ['java.util.Random'] }))}
${TABLE(['sposób', 'zaleta', 'wada'], [
  ['<code>new Random()</code> w środku klasy', 'prosto', 'testy tylko własności – wyniki za każdym razem inne'],
  ['<code>Random</code> w konstruktorze + ziarno w teście', 'dokładne wyniki w teście', 'trzeba znać ciąg dla danego ziarna'],
  ['interfejs + zastępnik (następna lekcja)', 'pełna kontrola nad „losowaniem”', 'więcej kodu'],
])}
${TIP('pierwszy raz uruchom kod z ziarnem i wypisz wyniki – potem wpisz je do asercji. Test pilnuje, że zachowanie się nie zmieni.')}`,
      `<p><code>new Random(42)</code> with the same <b>seed</b> always gives <b>the same sequence</b> of numbers – on every computer and in every Java version. That is why <code>Kosc</code> receives the generator in its constructor (<b>dependency injection</b>), and the test passes a generator with a fixed seed:</p>
${PRE(JT('gra', 'KoscTest', [['rzuty_ziarno7_zawszeTeSame', 'Kosc k = new Kosc(new Random(7));\nassertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, k.rzuty(6));'], ['dwieKosci_toSamoZiarno_teSameRzuty', 'int[] a = new Kosc(new Random(123)).rzuty(20);\nint[] b = new Kosc(new Random(123)).rzuty(20);\nassertArrayEquals(a, b);']], { imports: ['java.util.Random'] }))}
${TABLE(['approach', 'advantage', 'disadvantage'], [
  ['<code>new Random()</code> inside the class', 'simple', 'only property tests – the results differ every time'],
  ['<code>Random</code> in the constructor + a seed in the test', 'exact results in the test', 'you need to know the sequence for the seed'],
  ['an interface + a stub (next lesson)', 'full control over the “drawing”', 'more code'],
])}
${TIP('run the code with the seed once and print the results – then put them into the assertion. The test guards that the behaviour does not change.')}`),
      ex: [
        EX(KS3([['ziarno7', 'assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(7)).rzuty(6));'], ['toSamoZiarno', 'assertArrayEquals(new Kosc(new Random(123)).rzuty(20), new Kosc(new Random(123)).rzuty(20));']]), T('Ziarno 7 daje zawsze 5, 3, 4, 5, 5, 5.', 'Seed 7 always gives 5, 3, 4, 5, 5, 5.'), { scene: { s: 'tests' } }),
        EX({ 'Kosc.java': KOSC, 'Main.java': MAIN('gra', 'Kosc k = new Kosc(new Random(7));\nSystem.out.println(Arrays.toString(k.rzuty(6)));\nKosc l = new Kosc(new Random(2026));\nSystem.out.println(Arrays.toString(l.rzuty(6)));') }, T('Tak „podglądasz” ciąg dla danego ziarna.', 'This is how you “peek” at the sequence for a seed.'), { main: 'Main.java' }),
      ],
      tasks: [
        QZ(1, T('Co da dwukrotne utworzenie <code>new Random(5)</code> i wylosowanie po 3 liczby?', 'What happens when you create <code>new Random(5)</code> twice and draw 3 numbers from each?'), [T('dwa identyczne ciągi', 'two identical sequences'), T('dwa różne ciągi', 'two different sequences'), T('wyjątek', 'an exception'), T('same zera', 'all zeros')], T('To samo ziarno = ten sam ciąg.', 'The same seed = the same sequence.')),
        QZ(1, T('Dlaczego <code>Kosc</code> dostaje <code>Random</code> w konstruktorze, a nie tworzy go sama?', 'Why does <code>Kosc</code> get a <code>Random</code> in its constructor rather than creating one itself?'), [T('żeby test mógł podać generator z ustalonym ziarnem', 'so the test can pass a generator with a fixed seed'), T('bo Random nie działa w polach', 'because Random does not work in fields'), T('żeby było szybciej', 'to make it faster'), T('bez powodu', 'for no reason')], T('Wstrzyknięcie zależności daje testowi kontrolę nad losowością.', 'Dependency injection gives the test control over randomness.')),
        QZ(1, T('Jak nazywa się przekazywanie obiektu, od którego klasa zależy, z zewnątrz (np. w konstruktorze)?', 'What is passing an object a class depends on from outside (e.g. in the constructor) called?'), [T('wstrzykiwanie zależności', 'dependency injection'), T('dziedziczenie', 'inheritance'), T('hermetyzacja', 'encapsulation'), T('przeciążanie', 'overloading')], T('Dependency injection – klasa nie tworzy sama swoich zależności.', 'Dependency injection – the class does not create its own dependencies.')),
        FILL(1, T('Uzupełnij ziarno tak, żeby test był taki sam jak w przykładzie (5, 3, 4, 5, 5, 5).', 'Complete the seed so the test matches the example (5, 3, 4, 5, 5, 5).'), KS3([['ziarno', 'assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(___)).rzuty(6));']]), ['7'], T('Ziarno 7 – tak jak w przykładzie.', 'Seed 7 – just like in the example.')),
        FILL(1, T('Uzupełnij asercję porównującą dwie tablice rzutów.', 'Complete the assertion comparing two arrays of rolls.'), KS3([['toSamo', 'int[] a = new Kosc(new Random(9)).rzuty(10);\nint[] b = new Kosc(new Random(9)).rzuty(10);\n___(a, b);']]), ['assertArrayEquals'], T('Tablice porównuje <code>assertArrayEquals</code>.', 'Arrays are compared with <code>assertArrayEquals</code>.')),
        RES(2, KS3([['ziarno7_6rzutow', 'assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(7)).rzuty(6));'], ['ziarno7_pierwszy', 'assertEquals(5, new Kosc(new Random(7)).rzut());'], ['ziarno8', 'assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(8)).rzuty(6));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Ziarno 8 daje inny ciąg niż 7.', 'Seed 8 gives a different sequence than 7.')),
        OUT(2, { 'Main.java': MAIN('gra', 'Random r = new Random(7);\nSystem.out.println(r.nextInt(6) + 1);\nSystem.out.println(r.nextInt(6) + 1);\nRandom s = new Random(7);\nSystem.out.println(s.nextInt(6) + 1);') }, ['5\n3\n5', '5\n3\n3', '5\n5\n5', '3\n5\n3'], T('Drugi generator z tym samym ziarnem zaczyna ciąg od nowa – znów 5.', 'The second generator with the same seed starts the sequence again – 5 again.')),
        WHICH(2, KS3([['ziarno_pierwszyRzut', 'assertEquals(5, new Kosc(new Random(7)).rzut());'], ['bezZiarna_pierwszyRzut', 'Kosc k = new Kosc(new Random(7));\nk.rzut();\nassertEquals(5, k.rzut());']]), ['bezZiarna_pierwszyRzut()', 'ziarno_pierwszyRzut()', '—', 'bezZiarna_pierwszyRzut(), ziarno_pierwszyRzut()'], T('Drugi rzut z ziarnem 7 to 3, a test oczekuje 5.', 'The second roll with seed 7 is 3, but the test expects 5.')),
        BUG(2, KS3([['ziarno', 'assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(7)).rzuty(6));']], {}, KOSC.replace('this.random = random;', 'this.random = new Random(42);')), 'this.random = new Random(42);', 'this.random = random;', T('Konstruktor ignoruje przekazany generator i tworzy własny (z innym ziarnem) – test nie ma kontroli nad losowaniem.', 'The constructor ignores the generator passed in and creates its own (with another seed) – the test has no control over the drawing.'), { file: 'Kosc.java', noerr: true }),
        TESTS(2, T('Napisz test: dwie kości z ziarnem 2026 dają te same 30 rzutów.', 'Write a test: two dice with seed 2026 give the same 30 rolls.'),
          { 'Kosc.java': KOSC }, 'KoscTest.java', JT('gra', 'KoscTest', [['toSamoZiarno', '']], { imports: ['java.util.Random'] }),
          JT('gra', 'KoscTest', [['toSamoZiarno', 'int[] a = new Kosc(new Random(2026)).rzuty(30);\nint[] b = new Kosc(new Random(2026)).rzuty(30);\nassertArrayEquals(a, b);']], { imports: ['java.util.Random'] }),
          [[T('ignoruje wstrzyknięty generator', 'ignores the injected generator'), 'return random.nextInt(6) + 1;', 'return new Random().nextInt(6) + 1;']],
          T('Dwie kości z tym samym ziarnem i <code>assertArrayEquals(a, b)</code>. 30 rzutów to praktycznie pewność, że generator bez ziarna da różnicę.', 'Two dice with the same seed and <code>assertArrayEquals(a, b)</code>. 30 rolls make it practically certain an unseeded generator differs.')),
        IMPL(3, T('Przerób <code>Kosc</code> tak, żeby generator był wstrzykiwany w konstruktorze (testy podają ziarno).', 'Rework <code>Kosc</code> so that the generator is injected in the constructor (the tests pass a seed).'),
          { 'KoscTest.java': JT('gra', 'KoscTest', [['ziarno7', 'assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(7)).rzuty(6));'], ['ziarno123', 'assertArrayEquals(new Kosc(new Random(123)).rzuty(10), new Kosc(new Random(123)).rzuty(10));']], { imports: ['java.util.Random'] }) }, 'Kosc.java',
          PK('gra', 'public class Kosc {\n\n    public int rzut() {\n        return new Random().nextInt(6) + 1;\n    }\n\n    public int[] rzuty(int ile) {\n        int[] wynik = new int[ile];\n        for (int i = 0; i < ile; i++) {\n            wynik[i] = rzut();\n        }\n        return wynik;\n    }\n}'), KOSC,
          T('Pole <code>private final Random random;</code>, konstruktor <code>public Kosc(Random random)</code> i w <code>rzut()</code> – <code>random.nextInt(6) + 1</code>.', 'A field <code>private final Random random;</code>, the constructor <code>public Kosc(Random random)</code> and in <code>rzut()</code> – <code>random.nextInt(6) + 1</code>.')),
        TESTS(3, T('Napisz test lotto z ziarnem 2026: wynik zawsze ten sam (porównaj dwa losowania) i ma 6 elementów.', 'Write a lotto test with seed 2026: the result is always the same (compare two draws) and has 6 elements.'),
          { 'Lotto.java': LOTTO }, 'LottoTest.java', JT('gra', 'LottoTest', [['ziarno2026', '']], { imports: ['java.util.Random'] }),
          JT('gra', 'LottoTest', [['ziarno2026', 'assertEquals(Lotto.losuj(new Random(2026)), Lotto.losuj(new Random(2026)));\nassertEquals(6, Lotto.losuj(new Random(2026)).size());']], { imports: ['java.util.Random'] }),
          [[T('nowy generator w środku', 'a new generator inside'), 'liczby.add(random.nextInt(49) + 1);', 'liczby.add(new Random().nextInt(49) + 1);'], [T('5 liczb', '5 numbers'), 'while (liczby.size() < 6) {', 'while (liczby.size() < 5) {']],
          T('Równość dwóch losowań z tym samym ziarnem pilnuje użycia wstrzykniętego generatora.', 'Equality of two draws with the same seed guards the use of the injected generator.')),
        QZ(3, T('Czy test <code>assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(7)).rzuty(6))</code> zadziała na innym komputerze?', 'Will <code>assertArrayEquals(new int[] {5, 3, 4, 5, 5, 5}, new Kosc(new Random(7)).rzuty(6))</code> work on another computer?'), [T('tak – algorytm java.util.Random jest ustalony w specyfikacji', 'yes – the java.util.Random algorithm is fixed by the specification'), T('nie – zależy od procesora', 'no – it depends on the processor'), T('tylko w tej samej strefie czasowej', 'only in the same time zone'), T('tylko w IntelliJ', 'only in IntelliJ')], T('<code>java.util.Random</code> to generator liniowy kongruencyjny opisany w dokumentacji – ten sam ciąg wszędzie.', '<code>java.util.Random</code> is a linear congruential generator described in the documentation – the same sequence everywhere.')),
      ],
    },
    {
      id: 'java-zastepnik', title: T('Zastępnik (stub) zamiast losowania', 'A stub instead of drawing'),
      theory: T(`<p>Ziarno daje powtarzalność, ale nie <b>wybór</b> wyników. Żeby przetestować konkretny przypadek (np. dublet), klasa zależy od <b>interfejsu</b>, a test podaje <b>zastępnik</b> (stub) – klasę, która „losuje” to, co jej każemy:</p>
${PRE(GEN_I)}
${PRE(GRA)}
${PRE(STUB)}
${PRE(JT('gra', 'GraTest', [['punkty_dublet3_podwojne', 'Gra gra = new Gra(new StalyGenerator(2, 2));\nassertEquals(12, gra.punkty());'], ['punkty_zwykle_suma', 'Gra gra = new Gra(new StalyGenerator(0, 4));\nassertEquals(6, gra.punkty());']]))}
<p>Generator zwraca 0–5, a gra dodaje 1 – dlatego <code>StalyGenerator(2, 2)</code> to dwie trójki (dublet: 2 · 6 = 12). W programie „na serio” użyjemy implementacji z <code>Random</code>.</p>
${EXAM('zastępniki (stub, mock) to temat „testy jednostkowe w izolacji” – testowana klasa nie zależy od losowości, bazy danych ani zegara.')}`,
      `<p>A seed gives repeatability, but not a <b>choice</b> of results. To test a specific case (e.g. a double), the class depends on an <b>interface</b> and the test passes a <b>stub</b> – a class that “draws” whatever we tell it:</p>
${PRE(GEN_I)}
${PRE(GRA)}
${PRE(STUB)}
${PRE(JT('gra', 'GraTest', [['punkty_dublet3_podwojne', 'Gra gra = new Gra(new StalyGenerator(2, 2));\nassertEquals(12, gra.punkty());'], ['punkty_zwykle_suma', 'Gra gra = new Gra(new StalyGenerator(0, 4));\nassertEquals(6, gra.punkty());']]))}
<p>The generator returns 0–5 and the game adds 1 – so <code>StalyGenerator(2, 2)</code> means two threes (a double: 2 · 6 = 12). In the “real” program we use an implementation with <code>Random</code>.</p>
${EXAM('stubs and mocks belong to “unit tests in isolation” – the tested class does not depend on randomness, a database or the clock.')}`),
      ex: [
        EX(GR([['punkty_dublet', 'assertEquals(12, new Gra(new StalyGenerator(2, 2)).punkty());'], ['punkty_zwykle', 'assertEquals(6, new Gra(new StalyGenerator(0, 4)).punkty());'], ['punkty_dwieSzostki', 'assertEquals(24, new Gra(new StalyGenerator(5, 5)).punkty());']]), T('Zastępnik wybiera wyniki – testujemy dublet i zwykły rzut.', 'The stub chooses the results – we test a double and an ordinary roll.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co robi zastępnik (stub) w teście?', 'What does a stub do in a test?'), [T('zastępuje prawdziwą zależność przewidywalną wersją', 'replaces a real dependency with a predictable version'), T('przyspiesza JUnit', 'speeds up JUnit'), T('losuje lepiej niż Random', 'draws better than Random'), T('usuwa wyjątki', 'removes exceptions')], T('Stub zwraca ustalone wartości – test ma pełną kontrolę.', 'A stub returns fixed values – the test has full control.')),
        QZ(1, T('Ile punktów daje <code>new Gra(new StalyGenerator(0, 0)).punkty()</code>?', 'How many points does <code>new Gra(new StalyGenerator(0, 0)).punkty()</code> give?'), ['4', '2', '0', '1'], T('Dwie jedynki (0 + 1) to dublet: 2 · (1 + 1) = 4.', 'Two ones (0 + 1) are a double: 2 · (1 + 1) = 4.')),
        QZ(1, T('Dlaczego <code>Gra</code> zależy od interfejsu <code>Generator</code>, a nie od klasy <code>Random</code>?', 'Why does <code>Gra</code> depend on the <code>Generator</code> interface rather than on the <code>Random</code> class?'), [T('żeby można było podstawić dowolną implementację, np. zastępnik', 'so any implementation can be plugged in, e.g. a stub'), T('bo interfejsy są szybsze', 'because interfaces are faster'), T('bo Random jest przestarzały', 'because Random is obsolete'), T('bez powodu', 'for no reason')], T('Interfejs to „gniazdko” – w teście wpinamy stub, w programie – prawdziwy generator.', 'The interface is a “socket” – in the test we plug in a stub, in the program – a real generator.')),
        FILL(1, T('Uzupełnij wartości zastępnika tak, żeby wypadły dwie szóstki.', 'Complete the stub values so that two sixes come up.'), GR([['dwieSzostki', 'assertEquals(24, new Gra(new StalyGenerator(___)).punkty());']]), [['5, 5', '5,5']], T('Generator daje 0–5, więc szóstka to 5: <code>new StalyGenerator(5, 5)</code>.', 'The generator gives 0–5, so a six is 5: <code>new StalyGenerator(5, 5)</code>.')),
        FILL(1, T('Uzupełnij słowo kluczowe: klasa zastępnika realizuje interfejs.', 'Complete the keyword: the stub class implements the interface.'), { 'Generator.java': GEN_I, 'Jedynki.java': PK('gra', 'public class Jedynki ___ Generator {\n\n    @Override\n    public int nastepna(int n) {\n        return 0;\n    }\n}'), 'Gra.java': GRA, 'GraTest.java': JT('gra', 'GraTest', [['jedynki', 'assertEquals(4, new Gra(new Jedynki()).punkty());']]) }, ['implements'], T('<code>class Jedynki implements Generator</code>.', '<code>class Jedynki implements Generator</code>.')),
        RES(2, GR([['a', 'assertEquals(7, new Gra(new StalyGenerator(2, 3)).punkty());'], ['b', 'assertEquals(10, new Gra(new StalyGenerator(4, 4)).punkty());'], ['c', 'assertEquals(11, new Gra(new StalyGenerator(5, 4)).punkty());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('(4, 4) to dwie piątki – dublet: 2 · 10 = 20, nie 10.', '(4, 4) are two fives – a double: 2 · 10 = 20, not 10.')),
        WHICH(2, GR([['jedenPrzedDwoma', 'assertEquals(5, new Gra(new StalyGenerator(1, 2)).punkty());'], ['dublet1', 'assertEquals(4, new Gra(new StalyGenerator(0, 0)).punkty());'], ['dublet6', 'assertEquals(12, new Gra(new StalyGenerator(5, 5)).punkty());']]), ['dublet6()', 'dublet1()', '—', 'jedenPrzedDwoma(), dublet6()'], T('Dwie szóstki: 2 · 12 = 24, nie 12.', 'Two sixes: 2 · 12 = 24, not 12.')),
        BUG(2, GR([['dublet', 'assertEquals(12, new Gra(new StalyGenerator(2, 2)).punkty());'], ['zwykle', 'assertEquals(6, new Gra(new StalyGenerator(0, 4)).punkty());']], {}, GRA.replace('return a == b ? 2 * (a + b) : a + b;', 'return a == b ? a + b : 2 * (a + b);')), 'return a == b ? a + b : 2 * (a + b);', 'return a == b ? 2 * (a + b) : a + b;', T('Gałęzie operatora <code>?:</code> są zamienione – podwojenie ma być dla dubletu.', 'The branches of <code>?:</code> are swapped – the doubling is for a double.'), { file: 'Gra.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('gra', 'Generator g = new StalyGenerator(3, 1, 4);\nSystem.out.println(g.nastepna(6));\nSystem.out.println(g.nastepna(6));\nSystem.out.println(g.nastepna(100));'), 'Generator.java': GEN_I, 'StalyGenerator.java': STUB }, ['3\n1\n4', '4\n2\n5', '3\n3\n3', '3\n1\n100'], T('Stub ignoruje <code>n</code> i zwraca kolejne wartości z tablicy.', 'The stub ignores <code>n</code> and returns the next values from the array.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz dwa testy <code>punkty</code> z zastępnikiem: dublet trójek (12) i zwykły rzut 1 + 5 (6).', 'Write two tests of <code>punkty</code> with a stub: a double of threes (12) and an ordinary roll 1 + 5 (6).'),
          { 'Generator.java': GEN_I, 'StalyGenerator.java': STUB, 'Gra.java': GRA }, 'GraTest.java', JT('gra', 'GraTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('gra', 'GraTest', [['dublet3_12', 'assertEquals(12, new Gra(new StalyGenerator(2, 2)).punkty());'], ['jedenIPiec_6', 'assertEquals(6, new Gra(new StalyGenerator(0, 4)).punkty());']]),
          [[T('bez podwajania', 'no doubling'), 'return a == b ? 2 * (a + b) : a + b;', 'return a + b;', 'Gra.java'], [T('podwaja zawsze', 'always doubles'), 'return a == b ? 2 * (a + b) : a + b;', 'return 2 * (a + b);', 'Gra.java'], [T('bez + 1', 'no + 1'), 'int a = generator.nastepna(6) + 1;\n        int b = generator.nastepna(6) + 1;', 'int a = generator.nastepna(6);\n        int b = generator.nastepna(6);', 'Gra.java']],
          T('Dublet wykrywa brak podwajania, zwykły rzut – podwajanie zawsze, a konkretne liczby – brak <code>+ 1</code>.', 'The double catches missing doubling, the ordinary roll – always doubling, and the concrete numbers – a missing <code>+ 1</code>.'), { min: 2 }),
        IMPL(3, T('Napisz <code>StalyGenerator</code> – zastępnik zwracający po kolei wartości z konstruktora.', 'Write <code>StalyGenerator</code> – a stub returning the constructor values in order.'),
          { 'Generator.java': GEN_I, 'Gra.java': GRA, 'GraTest.java': JT('gra', 'GraTest', [['dublet', 'assertEquals(12, new Gra(new StalyGenerator(2, 2)).punkty());'], ['zwykle', 'assertEquals(6, new Gra(new StalyGenerator(0, 4)).punkty());'], ['kolejnosc', 'Generator g = new StalyGenerator(3, 1);\nassertEquals(3, g.nastepna(6));\nassertEquals(1, g.nastepna(6));']]) }, 'StalyGenerator.java',
          PK('gra', 'public class StalyGenerator implements Generator {\n\n    public StalyGenerator(int... wartosci) {\n    }\n\n    @Override\n    public int nastepna(int n) {\n        return 0;\n    }\n}'), STUB,
          T('Zapamiętaj tablicę w polu i indeks <code>i</code>; <code>nastepna</code> zwraca <code>wartosci[i++]</code>.', 'Store the array in a field and an index <code>i</code>; <code>nastepna</code> returns <code>wartosci[i++]</code>.')),
        TESTS(3, T('Napisz test granicy dubletu: (5, 5) – dwie szóstki = 24 i (4, 5) – piątka i szóstka = 11.', 'Write double boundary tests: (5, 5) – two sixes = 24 and (4, 5) – a five and a six = 11.'),
          { 'Generator.java': GEN_I, 'StalyGenerator.java': STUB, 'Gra.java': GRA }, 'GraTest.java', JT('gra', 'GraTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('gra', 'GraTest', [['dwieSzostki_24', 'assertEquals(24, new Gra(new StalyGenerator(5, 5)).punkty());'], ['piecISzesc_11', 'assertEquals(11, new Gra(new StalyGenerator(4, 5)).punkty());']]),
          [[T('dublet także dla różnicy 1', 'a double also for a difference of 1'), 'return a == b ?', 'return Math.abs(a - b) <= 1 ?', 'Gra.java'], [T('zamiast podwójnych – potrójne', 'triple instead of double'), '2 * (a + b)', '3 * (a + b)', 'Gra.java'], [T('nextInt(5)', 'nextInt(5)'), 'int a = generator.nastepna(6) + 1;', 'int a = Math.min(generator.nastepna(6), 4) + 1;', 'Gra.java']],
          T('(4, 5) to „prawie dublet” – wykrywa zbyt szeroki warunek. Szóstki pilnują pełnego zakresu kości.', '(4, 5) is an “almost double” – it catches a too-broad condition. The sixes guard the full dice range.'), { min: 2 }),
        QZ(3, T('Co jest lepsze do przetestowania rzadkiego przypadku (np. trzy szóstki z rzędu)?', 'What is better for testing a rare case (e.g. three sixes in a row)?'), [T('zastępnik generatora', 'a generator stub'), T('pętla 1 000 000 losowań', 'a loop of 1,000,000 draws'), T('ziarno wybrane na chybił trafił', 'a randomly chosen seed'), T('ręczne uruchamianie, aż wypadnie', 'running by hand until it happens')], T('Stub od razu daje potrzebny przypadek – szybko i zawsze tak samo.', 'A stub gives the needed case at once – fast and always the same.')),
      ],
    },
  ],
});

// zadania praktyczne
const KST = (tests, o) => JT('gra', 'KoscTest', tests, Object.assign({ imports: ['java.util.Random'] }, o));
const GRT = (tests, o) => JT('gra', 'GraTest', tests, o);
MORE('losowosc', 0, [
  TESTS(1, T('Napisz testy liczby wyników: <code>rzuty(7)</code> zwraca 7 liczb, a <code>rzuty(0)</code> – pustą tablicę.', 'Write tests of the number of results: <code>rzuty(7)</code> returns 7 numbers, and <code>rzuty(0)</code> – an empty array.'), { 'Kosc.java': KOSC }, 'KoscTest.java', KST([['rzuty_7', ''], ['rzuty_0', '']]),
    KST([['rzuty_7', 'Kosc k = new Kosc(new Random(1));\nassertEquals(7, k.rzuty(7).length);'], ['rzuty_0', 'Kosc k = new Kosc(new Random(1));\nassertEquals(0, k.rzuty(0).length);']]),
    [[T('tablica o 1 za duża', 'the array 1 too big'), 'int[] wynik = new int[ile];', 'int[] wynik = new int[ile + 1];'], [T('zawsze 6 rzutów', 'always 6 rolls'), 'int[] wynik = new int[ile];', 'int[] wynik = new int[6];']],
    T('Rozmiar wyniku nie zależy od losowania – sprawdzasz go dokładnie przez <code>length</code>.', 'The result size does not depend on the draw – you check it exactly with <code>length</code>.'), { min: 2 }),
  TESTS(2, T('Napisz test: w 1000 rzutach wypadają <b>dokładnie</b> wartości 1–6 (zbiór wyników równy {1, 2, 3, 4, 5, 6}).', 'Write a test: in 1000 rolls <b>exactly</b> the values 1–6 come up (the set of results equals {1, 2, 3, 4, 5, 6}).'), { 'Kosc.java': KOSC }, 'KoscTest.java', KST([['rzuty_wszystkieSciany', '']]),
    KST([['rzuty_wszystkieSciany', 'Kosc k = new Kosc(new Random(42));\nSet<Integer> sciany = new HashSet<>();\nfor (int r : k.rzuty(1000)) {\n    sciany.add(r);\n}\nassertEquals(Set.of(1, 2, 3, 4, 5, 6), sciany);']]),
    [[T('brak szóstki', 'no six'), 'random.nextInt(6) + 1', 'random.nextInt(5) + 1'], [T('od 0 do 5', 'from 0 to 5'), 'random.nextInt(6) + 1', 'random.nextInt(6)'], [T('od 1 do 7', 'from 1 to 7'), 'random.nextInt(6) + 1', 'random.nextInt(7) + 1']],
    T('Zbierz wyniki do <code>HashSet</code> i porównaj z <code>Set.of(1, 2, 3, 4, 5, 6)</code> – to sprawdza jednocześnie zakres i to, że wypadają wszystkie ściany.', 'Collect the results into a <code>HashSet</code> and compare with <code>Set.of(1, 2, 3, 4, 5, 6)</code> – it checks the range and that all faces come up at once.')),
]);
MORE('losowosc', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Kosc</code> metodę <code>public int sumaRzutow(int ile)</code> – suma <code>ile</code> rzutów.', 'The tests are ready. Add <code>public int sumaRzutow(int ile)</code> to the <code>Kosc</code> class – the sum of <code>ile</code> rolls.'), { 'KoscTest.java': KST([['sumaRzutow_jakRzuty', 'Kosc k1 = new Kosc(new Random(6));\nKosc k2 = new Kosc(new Random(6));\nint s = 0;\nfor (int r : k2.rzuty(10)) {\n    s += r;\n}\nassertEquals(s, k1.sumaRzutow(10));'], ['sumaRzutow_zakres', 'int s = new Kosc(new Random(6)).sumaRzutow(10);\nassertTrue(s >= 10 && s <= 60);'], ['sumaRzutow_0', 'assertEquals(0, new Kosc(new Random(6)).sumaRzutow(0));']]) }, 'Kosc.java', KOSC.replace('    public int[] rzuty(int ile)', '    // TODO: public int sumaRzutow(int ile)\n\n    public int[] rzuty(int ile)'), KOSC.replace('    public int[] rzuty(int ile)', '    public int sumaRzutow(int ile) {\n        int s = 0;\n        for (int i = 0; i < ile; i++) {\n            s += rzut();\n        }\n        return s;\n    }\n\n    public int[] rzuty(int ile)'), T('Pętla z <code>s += rzut();</code>. Pierwszy test porównuje z sumą <code>rzuty(10)</code> z generatora o tym samym ziarnie.', 'A loop with <code>s += rzut();</code>. The first test compares with the sum of <code>rzuty(10)</code> from a generator with the same seed.')),
  TESTS(3, T('Napisz test, że <code>rzuty(5)</code> daje dokładnie te same liczby i w tej samej kolejności, co 5 kolejnych wywołań <code>rzut()</code> na kości z generatorem o tym samym ziarnie.', 'Write a test that <code>rzuty(5)</code> gives exactly the same numbers in the same order as 5 consecutive calls of <code>rzut()</code> on a dice with a generator with the same seed.'), { 'Kosc.java': KOSC }, 'KoscTest.java', KST([['rzuty_jakKolejneRzuty', '']]),
    KST([['rzuty_jakKolejneRzuty', 'Kosc k1 = new Kosc(new Random(13));\nKosc k2 = new Kosc(new Random(13));\nint[] t = k1.rzuty(5);\nfor (int i = 0; i < 5; i++) {\n    assertEquals(k2.rzut(), t[i], "rzut " + i);\n}']]),
    [[T('odwrotna kolejność', 'reversed order'), 'wynik[i] = rzut();', 'wynik[ile - 1 - i] = rzut();'], [T('pomija pierwszy rzut', 'skips the first roll'), 'int[] wynik = new int[ile];', 'int[] wynik = new int[ile];\n        rzut();']],
    T('Nie musisz znać konkretnych liczb: bliźniaczy generator (to samo ziarno) pozwala porównać i-ty element z i-tym <code>rzut()</code>.', 'You do not need to know the specific numbers: a twin generator (the same seed) lets you compare the i-th element with the i-th <code>rzut()</code>.')),
]);
MORE('losowosc', 2, [
  TESTS(2, T('Napisz testy <code>punkty</code> z zastępnikiem: dublet jedynek (stub 0, 0) daje 4, a 6 i 1 (stub 5, 0) – 7.', 'Write tests of <code>punkty</code> with a stub: a double one (stub 0, 0) gives 4, and 6 and 1 (stub 5, 0) – 7.'), { 'Generator.java': GEN_I, 'StalyGenerator.java': STUB, 'Gra.java': GRA }, 'GraTest.java', GRT([['punkty_dubletJedynek', ''], ['punkty_6i1', '']]),
    GRT([['punkty_dubletJedynek', 'assertEquals(4, new Gra(new StalyGenerator(0, 0)).punkty());'], ['punkty_6i1', 'assertEquals(7, new Gra(new StalyGenerator(5, 0)).punkty());']]),
    [[T('potrojenie zamiast podwojenia', 'tripling instead of doubling'), 'return a == b ? 2 * (a + b) : a + b;', 'return a == b ? 3 * (a + b) : a + b;', 'Gra.java'], [T('odwrócony warunek dubletu', 'the inverted double condition'), 'return a == b ? 2 * (a + b) : a + b;', 'return a != b ? 2 * (a + b) : a + b;', 'Gra.java']],
    T('Zastępnik ustala obie kości – testujesz dokładne wyniki.', 'The stub fixes both dice – you test exact results.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Gra</code> metodę <code>public int najlepszyZ(int rundy)</code> – rozgrywa podaną liczbę rund (<code>punkty()</code>) i zwraca najlepszy wynik (0 dla 0 rund).', 'The tests are ready. Add <code>public int najlepszyZ(int rundy)</code> to the <code>Gra</code> class – it plays the given number of rounds (<code>punkty()</code>) and returns the best result (0 for 0 rounds).'), { 'Generator.java': GEN_I, 'StalyGenerator.java': STUB, 'GraTest.java': GRT([['najlepszyZ_trzy', 'assertEquals(12, new Gra(new StalyGenerator(0, 1, 2, 2, 5, 4)).najlepszyZ(3));'], ['najlepszyZ_jedna', 'assertEquals(9, new Gra(new StalyGenerator(3, 4)).najlepszyZ(1));'], ['najlepszyZ_zero', 'assertEquals(0, new Gra(new StalyGenerator()).najlepszyZ(0));']]) }, 'Gra.java', GRA.replace('\n}\n', '\n\n    // TODO: public int najlepszyZ(int rundy)\n}\n'), GRA.replace('\n}\n', '\n\n    public int najlepszyZ(int rundy) {\n        int najlepszy = 0;\n        for (int i = 0; i < rundy; i++) {\n            najlepszy = Math.max(najlepszy, punkty());\n        }\n        return najlepszy;\n    }\n}\n'), T('Pętla po rundach z <code>Math.max(najlepszy, punkty())</code>. Zastępnik daje rundy 3, 12 (dublet trójek) i 11.', 'A loop over rounds with <code>Math.max(najlepszy, punkty())</code>. The stub gives the rounds 3, 12 (a double three) and 11.')),
]);
