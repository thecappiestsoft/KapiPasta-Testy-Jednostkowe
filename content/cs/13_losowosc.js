// Dział 13: Losowość w testach
const KOSTKA = NSC('Gry', c`public class Kostka
{
    private readonly Random los;

    // generator podajemy z zewnątrz – w teście możemy dać new Random(ziarno)
    public Kostka(Random los)
    {
        this.los = los;
    }

    public int Rzuc()
    {
        return los.Next(1, 7);
    }
}

public static class Lotto
{
    public static List<int> Losuj(Random los)
    {
        var liczby = new List<int>();
        while (liczby.Count < 6)
        {
            int x = los.Next(1, 50);
            if (!liczby.Contains(x))
            {
                liczby.Add(x);
            }
        }
        liczby.Sort();
        return liczby;
    }
}`);
const GRA = NSC('Gry', c`public interface IGenerator
{
    int Losuj(int min, int max);
}

public class GeneratorLosowy : IGenerator
{
    private readonly Random los = new Random();

    public int Losuj(int min, int max)
    {
        return los.Next(min, max + 1);
    }
}

public class Gra
{
    private readonly IGenerator generator;
    public int Pozycja { get; private set; }

    public Gra(IGenerator generator)
    {
        this.generator = generator;
    }

    public int RzucDwiema()
    {
        return generator.Losuj(1, 6) + generator.Losuj(1, 6);
    }

    // ruch o sumę oczek; meta to pole 30 – rzut, który by ją przekroczył, przepada
    public void Ruch()
    {
        int a = generator.Losuj(1, 6);
        int b = generator.Losuj(1, 6);
        int nowa = Pozycja + a + b;
        if (nowa <= 30)
        {
            Pozycja = nowa;
        }
    }
}`);
const STUB = c`public class StalyGenerator : IGenerator
{
    private readonly Queue<int> wyniki;

    // zastępnik (stub): zwraca po kolei przygotowane liczby zamiast losowych
    public StalyGenerator(params int[] wyniki)
    {
        this.wyniki = new Queue<int>(wyniki);
    }

    public int Losuj(int min, int max)
    {
        return wyniki.Dequeue();
    }
}`;
const KO = (tests, o, src) => ({ 'Kostka.cs': src || KOSTKA, 'KostkaTests.cs': MST('Gry', 'KostkaTests', tests, o) });
const GR = (tests, o, src) => ({ 'Gra.cs': src || GRA, 'GraTests.cs': MST('Gry', 'GraTests', tests, Object.assign({ extra: STUB }, o || {})) });
const PETLA = (body) => `var kostka = new Kostka(new Random());\nfor (int i = 0; i < 1000; i++)\n{\n${ind(body, 4)}\n}`;
const SZOSTKA = 'var kostka = new Kostka(new Random());\nbool bylaSzostka = false;\nfor (int i = 0; i < 1000; i++)\n{\n    if (kostka.Rzuc() == 6)\n    {\n        bylaSzostka = true;\n    }\n}\nAssert.IsTrue(bylaSzostka);';
const LOTTO_T = (body) => `for (int proba = 0; proba < 100; proba++)\n{\n    var liczby = Lotto.Losuj(new Random());\n${ind(body, 4)}\n}`;
const SEQ = (s1, s2, extra) => `var a = new Kostka(new Random(${s1}));\nvar b = new Kostka(new Random(${s2}));\n${extra || ''}var rzutyA = new List<int>();\nvar rzutyB = new List<int>();\nfor (int i = 0; i < 20; i++)\n{\n    rzutyA.Add(a.Rzuc());\n    rzutyB.Add(b.Rzuc());\n}\n`;

CH({
  id: 'losowosc',
  icon: { strazak: '🎲', fotograf: '🎰', nauczyciel: '🎲' },
  name: { neutral: T('Losowość w testach', 'Randomness in tests'), strazak: T('Losowanie dyżurów', 'Drawing the duties'), fotograf: T('Losowy kadr', 'A random frame'), nauczyciel: T('Losowanie do odpowiedzi', 'Drawing who answers') },
  topic: T('zakres i liczba wylosowanych wartości (kość, lotto), unikalność, ziarno new Random(seed), wstrzykiwanie generatora, interfejs i ręczny zastępnik (stub)', 'range and count of drawn values (dice, lotto), uniqueness, the seed new Random(seed), injecting the generator, an interface and a hand-made stub'),
  outcomes: T('Pisze powtarzalne testy kodu z losowością: sprawdza własności wyników, używa ziarna i podmienia generator na zastępnik.', 'Writes repeatable tests of code with randomness: checks properties of the results, uses a seed and replaces the generator with a stub.'),
  lessons: [
    {
      id: 'cs-zakres', title: T('Zakres i liczba wyników', 'Range and number of results'),
      theory: T(`<p>Wyniku losowania nie da się przewidzieć, więc nie piszemy <code>Assert.AreEqual(4, kostka.Rzuc())</code>. Sprawdzamy <b>własności</b>, które muszą być prawdziwe zawsze – i to <b>wiele razy</b> (pętla).</p>
${PRE(KOSTKA)}
${TABLE(['własność', 'test'], [
  ['kość: wynik 1–6', 'pętla 1000 rzutów, <code>Assert.IsTrue(x &gt;= 1 &amp;&amp; x &lt;= 6)</code>'],
  ['kość: szóstka w ogóle wypada', 'w 1000 rzutów choć raz 6 (wykrywa <code>Next(1, 6)</code>)'],
  ['lotto: 6 liczb', '<code>Assert.AreEqual(6, liczby.Count)</code>'],
  ['lotto: bez powtórzeń', '<code>CollectionAssert.AllItemsAreUnique(liczby)</code>'],
  ['lotto: zakres i kolejność', 'min ≥ 1, max ≤ 49, posortowane'],
])}
${TIP('<code>los.Next(1, 7)</code> losuje od 1 do 6 – górna granica <b>nie</b> jest wliczana. To częsty błąd.')}`,
      `<p>A random result cannot be predicted, so we do not write <code>Assert.AreEqual(4, kostka.Rzuc())</code>. We check <b>properties</b> that must always hold – and <b>many times</b> (a loop).</p>
${PRE(KOSTKA)}
${TABLE(['property', 'test'], [
  ['dice: result 1–6', 'a loop of 1000 throws, <code>Assert.IsTrue(x &gt;= 1 &amp;&amp; x &lt;= 6)</code>'],
  ['dice: a six appears at all', 'at least one 6 in 1000 throws (catches <code>Next(1, 6)</code>)'],
  ['lotto: 6 numbers', '<code>Assert.AreEqual(6, liczby.Count)</code>'],
  ['lotto: no repeats', '<code>CollectionAssert.AllItemsAreUnique(liczby)</code>'],
  ['lotto: range and order', 'min ≥ 1, max ≤ 49, sorted'],
])}
${TIP('<code>los.Next(1, 7)</code> draws from 1 to 6 – the upper bound is <b>not</b> included. A common mistake.')}`),
      ex: [
        EX(KO([['Rzuc_TysiacRzutow_Zakres1Do6', PETLA('int x = kostka.Rzuc();\nAssert.IsTrue(x >= 1 && x <= 6);')], ['Rzuc_TysiacRzutow_WypadaSzostka', SZOSTKA], ['Losuj_Lotto_SzescUnikalnych', LOTTO_T('Assert.AreEqual(6, liczby.Count);\nCollectionAssert.AllItemsAreUnique(liczby);')]]), T('Pętle sprawdzają własności wiele razy – zielone przy każdym uruchomieniu.', 'The loops check properties many times – green on every run.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jakie liczby zwraca <code>los.Next(1, 7)</code>?', 'What numbers does <code>los.Next(1, 7)</code> return?'), ['1–6', '1–7', '0–7', '0–6'], T('Górna granica nie jest wliczana.', 'The upper bound is not included.')),
        QZ(1, T('Jak przetestować metodę <code>Rzuc()</code> zwracającą losową liczbę oczek?', 'How do you test <code>Rzuc()</code>, which returns a random number of pips?'), [T('w pętli wiele razy sprawdzić, że wynik jest w zakresie 1–6', 'check in a loop many times that the result is in 1–6'), T('sprawdzić, że wynik to 4', 'check that the result is 4'), T('nie da się tego testować', 'it cannot be tested'), T('jeden rzut i IsNotNull', 'one throw and IsNotNull')], T('Własność „zawsze 1–6” sprawdzamy na wielu próbach.', 'We check the property “always 1–6” on many tries.')),
        QZ(1, T('Które własności wyniku lotto warto przetestować?', 'Which properties of a lotto result are worth testing?'), [T('6 liczb, bez powtórzeń, z zakresu 1–49, posortowane', '6 numbers, no repeats, in 1–49, sorted'), T('że pierwsza liczba to 7', 'that the first number is 7'), T('że suma to 150', 'that the sum is 150'), T('tylko że lista nie jest null', 'only that the list is not null')], T('To cechy prawdziwe dla każdego losowania.', 'These hold for every draw.')),
        FILL(1, T('Uzupełnij górną granicę zakresu w asercji.', 'Complete the upper bound in the assertion.'), KO([['Rzuc_Zakres', PETLA('int x = kostka.Rzuc();\nAssert.IsTrue(x >= 1 && x <= ___);')]]), ['6'], T('Kość ma ścianki 1–6.', 'A die has faces 1–6.')),
        FILL(1, T('Uzupełnij asercję – w wyniku lotto nie może być powtórzeń.', 'Complete the assertion – the lotto result must have no repeats.'), KO([['Lotto_BezPowtorzen', LOTTO_T('CollectionAssert.___(liczby);')]]), ['AllItemsAreUnique'], T('<code>CollectionAssert.AllItemsAreUnique(liczby)</code>.', '<code>CollectionAssert.AllItemsAreUnique(liczby)</code>.')),
        RES(2, KO([['Kostka_Zakres', PETLA('int x = kostka.Rzuc();\nAssert.IsTrue(x >= 1 && x <= 6);')], ['Lotto_Szesc', LOTTO_T('Assert.AreEqual(6, liczby.Count);')], ['Lotto_Posortowane', LOTTO_T('CollectionAssert.AreEqual(liczby.OrderBy(x => x).ToList(), liczby);')], ['Kostka_DoPieciu', PETLA('Assert.IsTrue(kostka.Rzuc() <= 5);')]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('W 1000 rzutów szóstka praktycznie na pewno wypadnie – test „najwyżej 5” jest czerwony.', 'In 1000 throws a six practically always appears – the “at most 5” test is red.')),
        WHICH(2, KO([['Kostka_NigdyZero', PETLA('Assert.AreNotEqual(0, kostka.Rzuc());')], ['Kostka_NigdySiedem', PETLA('Assert.AreNotEqual(7, kostka.Rzuc());')], ['Kostka_NigdySzesc', PETLA('Assert.AreNotEqual(6, kostka.Rzuc());')]]), ['Kostka_NigdySzesc', 'Kostka_NigdySiedem', '—', 'Kostka_NigdySiedem, Kostka_NigdyZero'], T('0 i 7 nigdy nie wypadną, ale 6 – tak.', '0 and 7 never come up, but 6 does.')),
        BUG(2, KO([['Rzuc_WypadaSzostka', SZOSTKA], ['Rzuc_Zakres', PETLA('int x = kostka.Rzuc();\nAssert.IsTrue(x >= 1 && x <= 6);')]], {}, KOSTKA.replace('return los.Next(1, 7);', 'return los.Next(1, 6);')), 'return los.Next(1, 6);', 'return los.Next(1, 7);', T('<code>Next(1, 6)</code> losuje tylko 1–5 – górna granica nie jest wliczana.', '<code>Next(1, 6)</code> draws only 1–5 – the upper bound is not included.'), { file: 'Kostka.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Rzuc()</code>: zakres w 1000 rzutach i to, że szóstka w ogóle wypada.', 'Write <code>Rzuc()</code> tests: the range over 1000 throws and that a six appears at all.'),
          { 'Kostka.cs': KOSTKA }, 'KostkaTests.cs', MST('Gry', 'KostkaTests', []),
          MST('Gry', 'KostkaTests', [['Rzuc_Zakres1Do6', PETLA('int x = kostka.Rzuc();\nAssert.IsTrue(x >= 1 && x <= 6);')], ['Rzuc_WypadaSzostka', SZOSTKA]]),
          [[T('może wypaść 0', '0 may come up'), 'los.Next(1, 7)', 'los.Next(0, 7)'], [T('nigdy nie wypada 6', '6 never comes up'), 'los.Next(1, 7)', 'los.Next(1, 6)'], [T('może wypaść 7', '7 may come up'), 'los.Next(1, 7)', 'los.Next(1, 8)']],
          T('Pętla z <code>Assert.IsTrue(x &gt;= 1 &amp;&amp; x &lt;= 6)</code> oraz drugi test z flagą „była szóstka”.', 'A loop with <code>Assert.IsTrue(x &gt;= 1 &amp;&amp; x &lt;= 6)</code> and a second test with a “six seen” flag.'), { min: 2 }),
        FILL(2, T('Uzupełnij tworzenie generatora liczb losowych przekazywanego do kostki.', 'Complete creating the random generator passed to the die.'), KO([['Rzuc_Zakres', 'var kostka = new Kostka(new ___());\nint x = kostka.Rzuc();\nAssert.IsTrue(x >= 1 && x <= 6);']]), ['Random'], T('<code>new Kostka(new Random())</code>.', '<code>new Kostka(new Random())</code>.')),
        IMPL(3, T('Napisz <code>Lotto.Losuj(Random los)</code>: 6 różnych liczb z 1–49, posortowanych rosnąco.', 'Write <code>Lotto.Losuj(Random los)</code>: 6 different numbers from 1–49, sorted ascending.'),
          { 'KostkaTests.cs': MST('Gry', 'KostkaTests', [['Lotto_Szesc', LOTTO_T('Assert.AreEqual(6, liczby.Count);')], ['Lotto_Unikalne', LOTTO_T('CollectionAssert.AllItemsAreUnique(liczby);')], ['Lotto_Zakres', LOTTO_T('Assert.IsTrue(liczby.Min() >= 1 && liczby.Max() <= 49);')], ['Lotto_Posortowane', LOTTO_T('CollectionAssert.AreEqual(liczby.OrderBy(x => x).ToList(), liczby);')]]) }, 'Kostka.cs',
          NSC('Gry', 'public static class Lotto\n{\n    public static List<int> Losuj(Random los)\n    {\n        return new List<int>();\n    }\n}'),
          NSC('Gry', 'public static class Lotto\n{\n    public static List<int> Losuj(Random los)\n    {\n        var liczby = new List<int>();\n        while (liczby.Count < 6)\n        {\n            int x = los.Next(1, 50);\n            if (!liczby.Contains(x))\n            {\n                liczby.Add(x);\n            }\n        }\n        liczby.Sort();\n        return liczby;\n    }\n}'),
          T('Pętla <code>while (liczby.Count &lt; 6)</code>, losuj <code>los.Next(1, 50)</code>, dodaj tylko gdy <code>!liczby.Contains(x)</code>, na końcu <code>Sort()</code>.', 'A loop <code>while (liczby.Count &lt; 6)</code>, draw <code>los.Next(1, 50)</code>, add only if <code>!liczby.Contains(x)</code>, finally <code>Sort()</code>.')),
        TESTS(3, T('Napisz testy własności <code>Lotto.Losuj</code> (100 losowań), które wykryją każdą błędną wersję.', 'Write property tests of <code>Lotto.Losuj</code> (100 draws) that catch every buggy version.'),
          { 'Kostka.cs': KOSTKA }, 'KostkaTests.cs', MST('Gry', 'KostkaTests', []),
          MST('Gry', 'KostkaTests', [['Lotto_Unikalne', LOTTO_T('CollectionAssert.AllItemsAreUnique(liczby);')], ['Lotto_Zakres', LOTTO_T('Assert.IsTrue(liczby.Min() >= 1 && liczby.Max() <= 49);')], ['Lotto_Posortowane', LOTTO_T('CollectionAssert.AreEqual(liczby.OrderBy(x => x).ToList(), liczby);')]]),
          [[T('powtórzenia możliwe', 'repeats possible'), 'if (!liczby.Contains(x))', 'if (true)'], [T('brak sortowania', 'no sorting'), 'liczby.Sort();', ';'], [T('może wypaść 0', '0 may come up'), 'los.Next(1, 50)', 'los.Next(0, 50)']],
          T('Trzy testy w pętli 100 losowań: <code>AllItemsAreUnique</code>, zakres (<code>Min()</code>, <code>Max()</code>) i porównanie z <code>OrderBy</code>.', 'Three tests in a loop of 100 draws: <code>AllItemsAreUnique</code>, the range (<code>Min()</code>, <code>Max()</code>) and a comparison with <code>OrderBy</code>.'), { min: 3 }),
        QZ(3, T('Dlaczego test zakresu kości wykonuje 1000 rzutów, a nie jeden?', 'Why does the dice range test make 1000 throws rather than one?'), [T('jeden rzut może „przypadkiem” trafić w zakres mimo błędu w kodzie', 'one throw may land in range “by chance” despite a bug'), T('bo MSTest wymaga pętli', 'because MSTest requires a loop'), T('żeby test trwał dłużej', 'to make the test take longer'), T('bez powodu', 'for no reason')], T('Przy <code>Next(0, 7)</code> zero wypada średnio raz na 7 rzutów – jeden rzut go zwykle nie pokaże.', 'With <code>Next(0, 7)</code> zero comes up about once in 7 throws – one throw usually will not show it.')),
      ],
    },
    {
      id: 'cs-seed', title: T('Ziarno i wstrzykiwanie generatora', 'The seed and injecting the generator'),
      theory: T(`<p><code>new Random(42)</code> tworzy generator z <b>ziarnem</b> (seed). Dwa generatory z tym samym ziarnem dają <b>ten sam ciąg</b> liczb – test staje się powtarzalny. Warunek: klasa musi dostać generator <b>z zewnątrz</b> (przez konstruktor), a nie tworzyć go sama.</p>
${PRE(KOSTKA.slice(0, KOSTKA.indexOf('public static class Lotto')).trimEnd() + '\n}\n')}
${PRE(MST('Gry', 'KostkaTests', [['Rzuc_TakieSameZiarno_TakieSameRzuty', SEQ(42, 42) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);']]))}
${TIP('nie wpisuj w teście konkretnych liczb wylosowanych z ziarnem (np. „z ziarnem 42 wypadnie 4”) – algorytm <code>Random</code> może się różnić między wersjami .NET. Porównuj dwa generatory z tym samym ziarnem albo użyj zastępnika (następna lekcja).')}`,
      `<p><code>new Random(42)</code> creates a generator with a <b>seed</b>. Two generators with the same seed give <b>the same sequence</b> of numbers – the test becomes repeatable. The condition: the class must get the generator <b>from outside</b> (through the constructor), not create it itself.</p>
${PRE(KOSTKA.slice(0, KOSTKA.indexOf('public static class Lotto')).trimEnd() + '\n}\n')}
${PRE(MST('Gry', 'KostkaTests', [['Rzuc_TakieSameZiarno_TakieSameRzuty', SEQ(42, 42) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);']]))}
${TIP('do not hard-code numbers drawn with a seed in a test (e.g. “with seed 42 a 4 comes up”) – the <code>Random</code> algorithm may differ between .NET versions. Compare two generators with the same seed or use a stub (next lesson).')}`),
      ex: [
        EX(KO([['Rzuc_TakieSameZiarno_TakieSameRzuty', SEQ(42, 42) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);'], ['Rzuc_RozneZiarna_RozneRzuty', SEQ(1, 2) + 'CollectionAssert.AreNotEqual(rzutyA, rzutyB);']]), T('To samo ziarno → te same 20 rzutów. Różne ziarna → inne ciągi.', 'The same seed → the same 20 throws. Different seeds → different sequences.'), { scene: { s: 'tests' } }),
        EX({ 'Program.cs': 'var a = new Random(2026);\nvar b = new Random(2026);\nfor (int i = 0; i < 5; i++)\n{\n    Console.WriteLine(a.Next(1, 7) == b.Next(1, 7));\n}\n' }, T('Dwa generatory z tym samym ziarnem idą „krok w krok”.', 'Two generators with the same seed go “in step”.'), { main: 'Program.cs' }),
      ],
      tasks: [
        QZ(1, T('Co daje ziarno w <code>new Random(42)</code>?', 'What does the seed in <code>new Random(42)</code> give?'), [T('przy każdym uruchomieniu ten sam ciąg liczb', 'the same sequence of numbers on every run'), T('liczby zawsze równe 42', 'numbers always equal to 42'), T('liczby z zakresu 0–42', 'numbers from 0–42'), T('szybsze losowanie', 'faster drawing')], T('Ziarno ustala punkt startowy generatora.', 'The seed sets the starting point of the generator.')),
        QZ(1, T('Dlaczego <code>Kostka</code> dostaje <code>Random</code> w konstruktorze?', 'Why does <code>Kostka</code> get a <code>Random</code> in its constructor?'), [T('żeby test mógł podać generator z ziarnem (albo inny)', 'so that a test can pass a seeded (or another) generator'), T('bo inaczej się nie skompiluje', 'because otherwise it does not compile'), T('żeby było szybciej', 'to make it faster'), T('bez powodu', 'for no reason')], T('To wstrzykiwanie zależności – klasa nie decyduje sama, skąd bierze liczby losowe.', 'This is dependency injection – the class does not decide by itself where random numbers come from.')),
        OUT(1, { 'Program.cs': 'var a = new Random(5);\nvar b = new Random(5);\nConsole.WriteLine(a.Next(100) == b.Next(100));\n' }, ['True', 'False', '5', '100'], T('Ten sam seed → ta sama pierwsza liczba.', 'The same seed → the same first number.')),
        FILL(1, T('Uzupełnij klasę generatora tworzonego z ziarnem.', 'Complete the class of the generator created with a seed.'), KO([['Ziarno', SEQ(7, 7).replace('new Random(7))', 'new ___(7))') + 'CollectionAssert.AreEqual(rzutyA, rzutyB);']]), ['Random'], T('<code>new Random(7)</code>.', '<code>new Random(7)</code>.')),
        FILL(1, T('Uzupełnij asercję – ciągi rzutów mają być identyczne (w tej samej kolejności).', 'Complete the assertion – the throw sequences must be identical (in the same order).'), KO([['Ziarno', SEQ(3, 3) + 'CollectionAssert.___(rzutyA, rzutyB);']]), ['AreEqual'], T('<code>CollectionAssert.AreEqual(rzutyA, rzutyB);</code>', '<code>CollectionAssert.AreEqual(rzutyA, rzutyB);</code>')),
        RES(2, KO([['TakieSameZiarno', SEQ(10, 10) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);'], ['RozneZiarna', SEQ(10, 11) + 'CollectionAssert.AreNotEqual(rzutyA, rzutyB);'], ['PrzesunietyCiag', SEQ(10, 10, 'a.Rzuc();\n') + 'CollectionAssert.AreEqual(rzutyA, rzutyB);'], ['Zakres', SEQ(10, 10) + 'Assert.IsTrue(rzutyA.All(x => x >= 1 && x <= 6));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Dodatkowy rzut kostką <code>a</code> przesuwa jej ciąg o jeden – listy przestają się zgadzać.', 'An extra throw of die <code>a</code> shifts its sequence by one – the lists no longer match.')),
        WHICH(2, KO([['Lotto_TakieSameZiarno', 'CollectionAssert.AreEqual(Lotto.Losuj(new Random(8)), Lotto.Losuj(new Random(8)));'], ['Lotto_JedenGenerator', 'var los = new Random(8);\nCollectionAssert.AreEqual(Lotto.Losuj(los), Lotto.Losuj(los));'], ['Lotto_Szesc', 'Assert.AreEqual(6, Lotto.Losuj(new Random(8)).Count);']]), ['Lotto_JedenGenerator', 'Lotto_TakieSameZiarno', '—', 'Lotto_JedenGenerator, Lotto_Szesc'], T('Jeden generator użyty dwa razy idzie dalej po swoim ciągu – drugie losowanie jest inne. Powtarzalność daje <b>nowy</b> generator z tym samym ziarnem.', 'One generator used twice moves on along its sequence – the second draw differs. Repeatability comes from a <b>new</b> generator with the same seed.')),
        BUG(2, KO([['TakieSameZiarno_TakieSameRzuty', SEQ(42, 42) + 'Assert.IsTrue(rzutyA.SequenceEqual(rzutyB), "Te same ziarna, różne rzuty");']], {}, KOSTKA.replace('this.los = los;', 'this.los = new Random();')), 'this.los = new Random();', 'this.los = los;', T('Konstruktor ignoruje przekazany generator i tworzy własny – ziarno z testu nie działa.', 'The constructor ignores the given generator and creates its own – the seed from the test has no effect.'), { file: 'Kostka.cs', noerr: true }),
        TESTS(2, T('Napisz test: dwie kostki z tym samym ziarnem dają te same 20 rzutów.', 'Write a test: two dice with the same seed give the same 20 throws.'),
          { 'Kostka.cs': KOSTKA }, 'KostkaTests.cs', MST('Gry', 'KostkaTests', [['TakieSameZiarno_TakieSameRzuty', '']]),
          MST('Gry', 'KostkaTests', [['TakieSameZiarno_TakieSameRzuty', SEQ(42, 42) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);']]),
          [[T('ignoruje przekazany generator', 'ignores the given generator'), 'this.los = los;', 'this.los = new Random();'], [T('nowy generator przy każdym rzucie', 'a new generator on every throw'), 'return los.Next(1, 7);', 'return new Random().Next(1, 7);']],
          T('Dwie kostki z <code>new Random(42)</code>, po 20 rzutów do dwóch list, <code>CollectionAssert.AreEqual</code>.', 'Two dice with <code>new Random(42)</code>, 20 throws each into two lists, <code>CollectionAssert.AreEqual</code>.')),
        FILL(2, T('Uzupełnij asercję – różne ziarna dają różne ciągi.', 'Complete the assertion – different seeds give different sequences.'), KO([['RozneZiarna', SEQ(1, 2) + 'CollectionAssert.___(rzutyA, rzutyB);']]), ['AreNotEqual'], T('<code>CollectionAssert.AreNotEqual</code>.', '<code>CollectionAssert.AreNotEqual</code>.')),
        IMPL(3, T('Napisz klasę <code>Kostka</code>: konstruktor przyjmuje <code>Random</code>, a <code>Rzuc()</code> zwraca liczbę 1–6 z tego generatora.', 'Write the <code>Kostka</code> class: the constructor takes a <code>Random</code>, and <code>Rzuc()</code> returns 1–6 from that generator.'),
          { 'KostkaTests.cs': MST('Gry', 'KostkaTests', [['TakieSameZiarno', SEQ(42, 42) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);'], ['Zakres', SEQ(5, 6) + 'Assert.IsTrue(rzutyA.Concat(rzutyB).All(x => x >= 1 && x <= 6));'], ['WypadaSzostka', SZOSTKA]]) }, 'Kostka.cs',
          NSC('Gry', 'public class Kostka\n{\n    public Kostka(Random los)\n    {\n    }\n\n    public int Rzuc()\n    {\n        return new Random().Next(1, 7);\n    }\n}'),
          NSC('Gry', 'public class Kostka\n{\n    private readonly Random los;\n\n    public Kostka(Random los)\n    {\n        this.los = los;\n    }\n\n    public int Rzuc()\n    {\n        return los.Next(1, 7);\n    }\n}'),
          T('Pole <code>private readonly Random los;</code>, w konstruktorze <code>this.los = los;</code>, w <code>Rzuc()</code> – <code>los.Next(1, 7)</code>.', 'A field <code>private readonly Random los;</code>, in the constructor <code>this.los = los;</code>, in <code>Rzuc()</code> – <code>los.Next(1, 7)</code>.')),
        TESTS(3, T('Napisz testy <code>Lotto.Losuj</code> z ziarnem: to samo ziarno → ten sam wynik, a wynik jest posortowany.', 'Write seeded <code>Lotto.Losuj</code> tests: the same seed → the same result, and the result is sorted.'),
          { 'Kostka.cs': KOSTKA }, 'KostkaTests.cs', MST('Gry', 'KostkaTests', []),
          MST('Gry', 'KostkaTests', [['TakieSameZiarno_TakiSamWynik', 'CollectionAssert.AreEqual(Lotto.Losuj(new Random(8)), Lotto.Losuj(new Random(8)));'], ['Wynik_Posortowany', 'for (int ziarno = 0; ziarno < 50; ziarno++)\n{\n    var liczby = Lotto.Losuj(new Random(ziarno));\n    CollectionAssert.AreEqual(liczby.OrderBy(x => x).ToList(), liczby);\n}']]),
          [[T('własny generator zamiast przekazanego', 'its own generator instead of the given one'), 'int x = los.Next(1, 50);', 'int x = new Random().Next(1, 50);'], [T('brak sortowania', 'no sorting'), 'liczby.Sort();', ';']],
          T('<code>CollectionAssert.AreEqual(Lotto.Losuj(new Random(8)), Lotto.Losuj(new Random(8)));</code> i pętla po ziarnach sprawdzająca kolejność.', '<code>CollectionAssert.AreEqual(Lotto.Losuj(new Random(8)), Lotto.Losuj(new Random(8)));</code> and a loop over seeds checking the order.'), { min: 2 }),
        QZ(3, T('Czy warto napisać <code>Assert.AreEqual(4, new Kostka(new Random(42)).Rzuc())</code>?', 'Is it worth writing <code>Assert.AreEqual(4, new Kostka(new Random(42)).Rzuc())</code>?'), [T('nie – wynik zależy od algorytmu Random, który może się zmienić; lepiej porównać dwie kostki albo użyć zastępnika', 'no – the result depends on the Random algorithm, which may change; better compare two dice or use a stub'), T('tak – ziarno gwarantuje 4 zawsze i wszędzie', 'yes – the seed guarantees 4 always and everywhere'), T('tak, bo 4 to średnia', 'yes, because 4 is the average'), T('nie, bo Rzuc zwraca void', 'no, because Rzuc returns void')], T('Taki test „wie za dużo” o wnętrzu Random – jest kruchy.', 'Such a test “knows too much” about Random internals – it is fragile.')),
      ],
    },
    {
      id: 'cs-zastepnik', title: T('Zastępnik (stub) zamiast losowania', 'A stub instead of drawing'),
      theory: T(`<p>Najpewniejszy sposób: klasa korzysta z <b>interfejsu</b> generatora, a w teście podajemy <b>zastępnik</b> (stub) – własną klasę, która zwraca <b>przygotowane</b> liczby. Wtedy możemy dokładnie przetestować np. „wyrzucono 6 i 6”.</p>
${PRE(GRA)}
${PRE(MST('Gry', 'GraTests', [['RzucDwiema_SzescISzesc_Zwraca12', 'var gra = new Gra(new StalyGenerator(6, 6));\nAssert.AreEqual(12, gra.RzucDwiema());'], ['Ruch_PrzekroczenieMety_PozycjaBezZmian', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 4, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(24, gra.Pozycja);']], { extra: STUB }))}
${TABLE(['klasa', 'gdzie', 'po co'], [
  ['<code>IGenerator</code>', 'aplikacja', 'wspólny „kontrakt” losowania'],
  ['<code>GeneratorLosowy</code>', 'aplikacja', 'prawdziwe losowanie w programie'],
  ['<code>StalyGenerator</code>', '<b>projekt testów</b>', 'zwraca liczby z kolejki – test wie, co „wypadnie”'],
])}
${EXAM('na egzaminie zwykle nie ma bibliotek do „mockowania” (np. Moq). Ręczny zastępnik wymaga tylko interfejsu i kilku linii kodu.')}`,
      `<p>The surest way: the class uses a generator <b>interface</b>, and the test passes a <b>stub</b> – its own class returning <b>prepared</b> numbers. Then we can test exactly e.g. “6 and 6 were thrown”.</p>
${PRE(GRA)}
${PRE(MST('Gry', 'GraTests', [['RzucDwiema_SzescISzesc_Zwraca12', 'var gra = new Gra(new StalyGenerator(6, 6));\nAssert.AreEqual(12, gra.RzucDwiema());'], ['Ruch_PrzekroczenieMety_PozycjaBezZmian', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 4, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(24, gra.Pozycja);']], { extra: STUB }))}
${TABLE(['class', 'where', 'why'], [
  ['<code>IGenerator</code>', 'the app', 'a common drawing “contract”'],
  ['<code>GeneratorLosowy</code>', 'the app', 'real drawing in the program'],
  ['<code>StalyGenerator</code>', '<b>the test project</b>', 'returns numbers from a queue – the test knows what “comes up”'],
])}
${EXAM('the exam usually has no mocking libraries (e.g. Moq). A hand-made stub needs only an interface and a few lines of code.')}`),
      ex: [
        EX(GR([['RzucDwiema_SzescISzesc_Zwraca12', 'var gra = new Gra(new StalyGenerator(6, 6));\nAssert.AreEqual(12, gra.RzucDwiema());'], ['Ruch_TrzyICztery_Pozycja7', 'var gra = new Gra(new StalyGenerator(3, 4));\ngra.Ruch();\nAssert.AreEqual(7, gra.Pozycja);'], ['Ruch_PrzekroczenieMety_PozycjaBezZmian', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 4, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(24, gra.Pozycja);']]), T('Zastępnik zwraca dokładnie te liczby, które przygotował test.', 'The stub returns exactly the numbers the test prepared.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Czym jest zastępnik (stub) w testach?', 'What is a stub in tests?'), [T('obiektem, który zamiast prawdziwej zależności zwraca przygotowane wartości', 'an object that returns prepared values instead of the real dependency'), T('testem bez asercji', 'a test without assertions'), T('pustą metodą w aplikacji', 'an empty method in the app'), T('atrybutem MSTest', 'an MSTest attribute')], T('Stub udaje generator: „wylosuj” = „weź następną liczbę z kolejki”.', 'A stub pretends to be the generator: “draw” = “take the next number from the queue”.')),
        QZ(1, T('Dlaczego <code>Gra</code> przyjmuje <code>IGenerator</code>, a nie <code>Random</code>?', 'Why does <code>Gra</code> take <code>IGenerator</code> rather than <code>Random</code>?'), [T('żeby w teście podać własną klasę implementującą interfejs', 'so that a test can pass its own class implementing the interface'), T('bo Random nie działa w grach', 'because Random does not work in games'), T('bo interfejsy są szybsze', 'because interfaces are faster'), T('bez powodu', 'for no reason')], T('Interfejs pozwala podmienić implementację bez zmiany kodu gry.', 'The interface lets you swap the implementation without changing the game code.')),
        QZ(1, T('Co zwróci <code>new Gra(new StalyGenerator(2, 5)).RzucDwiema()</code>?', 'What does <code>new Gra(new StalyGenerator(2, 5)).RzucDwiema()</code> return?'), ['7', '2', '5', T('losową liczbę', 'a random number')], T('Stub zwraca kolejno 2 i 5 → 7.', 'The stub returns 2 then 5 → 7.')),
        FILL(1, T('Uzupełnij interfejs implementowany przez zastępnik.', 'Complete the interface implemented by the stub.'), { 'Gra.cs': GRA, 'GraTests.cs': MST('Gry', 'GraTests', [['RzucDwiema_12', 'Assert.AreEqual(12, new Gra(new StalyGenerator(6, 6)).RzucDwiema());']], { extra: STUB.replace('public class StalyGenerator : IGenerator', 'public class StalyGenerator : ___') }) }, ['IGenerator'], T('<code>class StalyGenerator : IGenerator</code>.', '<code>class StalyGenerator : IGenerator</code>.')),
        FILL(1, T('Uzupełnij oczekiwaną pozycję po ruchu o 3 i 4.', 'Complete the expected position after a move of 3 and 4.'), GR([['Ruch_3i4', 'var gra = new Gra(new StalyGenerator(3, 4));\ngra.Ruch();\nAssert.AreEqual(___, gra.Pozycja);']]), ['7'], T('0 + 3 + 4 = 7.', '0 + 3 + 4 = 7.')),
        RES(2, GR([['Rzuc_2i5', 'Assert.AreEqual(7, new Gra(new StalyGenerator(2, 5)).RzucDwiema());'], ['Ruch_DwaRuchy', 'var gra = new Gra(new StalyGenerator(6, 6, 1, 2));\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(15, gra.Pozycja);'], ['Ruch_PonadMete', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 4, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(31, gra.Pozycja);'], ['Ruch_DokladnieNaMete', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 3, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(30, gra.Pozycja);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('24 + 7 = 31 przekracza metę – rzut przepada, pozycja zostaje 24.', '24 + 7 = 31 passes the finish – the throw is lost, the position stays 24.')),
        WHICH(2, GR([['Stub_ZaMaloLiczb', 'var gra = new Gra(new StalyGenerator(6));\nAssert.AreEqual(6, gra.RzucDwiema());'], ['Stub_DwieLiczby', 'Assert.AreEqual(9, new Gra(new StalyGenerator(4, 5)).RzucDwiema());'], ['Prawdziwy_Zakres', 'var gra = new Gra(new GeneratorLosowy());\nfor (int i = 0; i < 500; i++)\n{\n    int s = gra.RzucDwiema();\n    Assert.IsTrue(s >= 2 && s <= 12);\n}']]), ['Stub_ZaMaloLiczb', 'Stub_DwieLiczby', '—', 'Prawdziwy_Zakres, Stub_ZaMaloLiczb'], T('Zastępnik ma tylko jedną liczbę, a gra losuje dwa razy – pusta kolejka rzuca <code>InvalidOperationException</code>.', 'The stub has only one number but the game draws twice – an empty queue throws <code>InvalidOperationException</code>.')),
        BUG(2, { 'Gra.cs': GRA, 'GraTests.cs': MST('Gry', 'GraTests', [['Ruch_2i5_Pozycja7', 'var gra = new Gra(new StalyGenerator(2, 5));\ngra.Ruch();\nAssert.AreEqual(7, gra.Pozycja);']], { extra: STUB.replace('return wyniki.Dequeue();', 'return wyniki.Peek();') }) }, 'return wyniki.Peek();', 'return wyniki.Dequeue();', T('<code>Peek()</code> tylko podgląda pierwszy element – zastępnik zwraca w kółko 2. <code>Dequeue()</code> wyjmuje kolejne liczby.', '<code>Peek()</code> only looks at the first element – the stub keeps returning 2. <code>Dequeue()</code> takes the next numbers.'), { noerr: true }),
        TESTS(2, T('Napisz testy <code>Ruch</code> z zastępnikiem: zwykły ruch i dwa ruchy po sobie (pozycja się sumuje).', 'Write <code>Ruch</code> tests with the stub: an ordinary move and two moves in a row (the position adds up).'),
          { 'Gra.cs': GRA }, 'GraTests.cs', MST('Gry', 'GraTests', [], { extra: STUB }),
          MST('Gry', 'GraTests', [['Ruch_3i4_Pozycja7', 'var gra = new Gra(new StalyGenerator(3, 4));\ngra.Ruch();\nAssert.AreEqual(7, gra.Pozycja);'], ['Ruch_DwaRuchy_Sumuje', 'var gra = new Gra(new StalyGenerator(3, 4, 1, 2));\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(10, gra.Pozycja);']], { extra: STUB }),
          [[T('zapomina poprzednią pozycję', 'forgets the previous position'), 'int nowa = Pozycja + a + b;', 'int nowa = a + b;'], [T('liczy pierwszą kostkę dwa razy', 'counts the first die twice'), 'int nowa = Pozycja + a + b;', 'int nowa = Pozycja + a + a;'], [T('nie zmienia pozycji', 'does not change the position'), 'Pozycja = nowa;', ';']],
          T('Stub z różnymi liczbami (np. 3, 4), a w drugim teście dwa ruchy: 3+4 i 1+2 → 10.', 'A stub with different numbers (e.g. 3, 4), and in the second test two moves: 3+4 and 1+2 → 10.'), { min: 2 }),
        FILL(2, T('Uzupełnij liczby zastępnika, żeby suma dwóch kostek wynosiła 12.', 'Complete the stub numbers so the two dice sum to 12.'), GR([['Rzuc_12', 'var gra = new Gra(new StalyGenerator(___));\nAssert.AreEqual(12, gra.RzucDwiema());']]), [['6, 6', '6,6']], T('<code>new StalyGenerator(6, 6)</code>.', '<code>new StalyGenerator(6, 6)</code>.')),
        IMPL(3, T('Napisz zastępnik <code>StalyGenerator</code> (w projekcie testów): konstruktor przyjmuje <code>params int[]</code>, a <code>Losuj</code> zwraca kolejne liczby.', 'Write the <code>StalyGenerator</code> stub (in the test project): the constructor takes <code>params int[]</code>, and <code>Losuj</code> returns the numbers in order.'),
          { 'Gra.cs': GRA, 'GraTests.cs': MST('Gry', 'GraTests', [['Rzuc_6i6', 'Assert.AreEqual(12, new Gra(new StalyGenerator(6, 6)).RzucDwiema());'], ['Rzuc_1i2', 'Assert.AreEqual(3, new Gra(new StalyGenerator(1, 2)).RzucDwiema());'], ['Ruch_DwaRuchy', 'var gra = new Gra(new StalyGenerator(3, 4, 1, 2));\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(10, gra.Pozycja);']]) }, 'StalyGenerator.cs',
          NSC('Gry.Tests', 'public class StalyGenerator : IGenerator\n{\n    public StalyGenerator(params int[] wyniki)\n    {\n    }\n\n    public int Losuj(int min, int max)\n    {\n        return min;\n    }\n}'),
          NSC('Gry.Tests', STUB),
          T('Kolejka: <code>private readonly Queue&lt;int&gt; wyniki;</code>, w konstruktorze <code>new Queue&lt;int&gt;(wyniki)</code>, w <code>Losuj</code> – <code>wyniki.Dequeue()</code>.', 'A queue: <code>private readonly Queue&lt;int&gt; wyniki;</code>, in the constructor <code>new Queue&lt;int&gt;(wyniki)</code>, in <code>Losuj</code> – <code>wyniki.Dequeue()</code>.')),
        TESTS(3, T('Napisz testy mety: wejście <b>dokładnie</b> na pole 30 i rzut, który by je przekroczył.', 'Write finish-line tests: landing <b>exactly</b> on square 30 and a throw that would pass it.'),
          { 'Gra.cs': GRA }, 'GraTests.cs', MST('Gry', 'GraTests', [], { extra: STUB }),
          MST('Gry', 'GraTests', [['Ruch_DokladnieNaMete_30', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 3, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(30, gra.Pozycja);'], ['Ruch_PonadMete_PozycjaBezZmian', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 4, 3));\ngra.Ruch();\ngra.Ruch();\ngra.Ruch();\nAssert.AreEqual(24, gra.Pozycja);']], { extra: STUB }),
          [[T('nie można wejść dokładnie na metę', 'cannot land exactly on the finish'), 'if (nowa <= 30)', 'if (nowa < 30)'], [T('meta nie zatrzymuje', 'the finish does not stop'), 'if (nowa <= 30)', 'if (true)'], [T('przekroczenie ustawia metę', 'passing it sets the finish'), 'Pozycja = nowa;\n            }', 'Pozycja = nowa;\n            }\n            else\n            {\n                Pozycja = 30;\n            }']],
          T('Do pola 24 dojdź dwoma ruchami 6+6, potem 3+3 (→ 30) albo 4+3 (→ zostaje 24).', 'Reach square 24 with two moves of 6+6, then 3+3 (→ 30) or 4+3 (→ stays 24).'), { min: 2 }),
        QZ(3, T('Dlaczego na egzaminie lepiej napisać ręczny zastępnik niż używać biblioteki Moq?', 'Why is a hand-made stub better at the exam than the Moq library?'), [T('Moq to dodatkowy pakiet NuGet, którego może nie być; stub wymaga tylko interfejsu', 'Moq is an extra NuGet package that may be missing; a stub needs only an interface'), T('bo Moq nie działa z MSTest', 'because Moq does not work with MSTest'), T('bo stub jest losowy', 'because a stub is random'), T('nie ma różnicy', 'there is no difference')], T('Bez internetu nie doinstalujesz pakietu – własna klasa zawsze zadziała.', 'Without internet you cannot install a package – your own class always works.')),
        RES(3, GR([['Losowy_Szesc', 'var g = new GeneratorLosowy();\nbool byla = false;\nfor (int i = 0; i < 1000; i++)\n{\n    if (g.Losuj(1, 6) == 6)\n    {\n        byla = true;\n    }\n}\nAssert.IsTrue(byla);'], ['Losowy_NigdySiedem', 'var g = new GeneratorLosowy();\nfor (int i = 0; i < 1000; i++)\n{\n    Assert.AreNotEqual(7, g.Losuj(1, 6));\n}'], ['Losowy_StalyZakres', 'var g = new GeneratorLosowy();\nAssert.AreEqual(5, g.Losuj(5, 5));'], ['Losowy_PonizejSzesciu', 'var g = new GeneratorLosowy();\nfor (int i = 0; i < 1000; i++)\n{\n    Assert.IsTrue(g.Losuj(1, 6) < 6);\n}']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('<code>GeneratorLosowy.Losuj(min, max)</code> woła <code>Next(min, max + 1)</code>, więc 6 jest wliczane – test „poniżej 6” nie przejdzie.', '<code>GeneratorLosowy.Losuj(min, max)</code> calls <code>Next(min, max + 1)</code>, so 6 is included – the “below 6” test fails.')),
      ],
    },
  ],
});

// zadania praktyczne
const MKO = (tests) => MST('Gry', 'KostkaTests', tests);
const MGR = (tests) => MST('Gry', 'GraTests', tests, { extra: STUB });
MORE('losowosc', 0, [
  TESTS(1, T('Napisz test: w 100 losowaniach <code>Lotto.Losuj</code> zwraca zawsze 6 liczb, każdą z zakresu 1–49.', 'Write a test: in 100 draws <code>Lotto.Losuj</code> always returns 6 numbers, each in the range 1–49.'), { 'Kostka.cs': KOSTKA }, 'KostkaTests.cs', MKO([['Losuj_6Liczb_1do49', '']]),
    MKO([['Losuj_6Liczb_1do49', LOTTO_T('Assert.AreEqual(6, liczby.Count);\nforeach (int x in liczby)\n{\n    Assert.IsTrue(x >= 1 && x <= 49);\n}')]]),
    [[T('losuje 7 liczb', 'draws 7 numbers'), 'while (liczby.Count < 6)', 'while (liczby.Count < 7)'], [T('zakres do 59', 'a range up to 59'), 'los.Next(1, 50)', 'los.Next(1, 60)']],
    T('Pętla 100 prób, a w niej <code>Assert.AreEqual(6, liczby.Count)</code> i sprawdzenie każdej liczby.', 'A loop of 100 attempts with <code>Assert.AreEqual(6, liczby.Count)</code> and a check of every number.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Kostka</code> metodę <code>public List&lt;int&gt; RzucKilka(int ile)</code> – lista <code>ile</code> kolejnych rzutów; dla ujemnej liczby rzuca <code>ArgumentOutOfRangeException</code>.', 'The tests are ready. Add <code>public List&lt;int&gt; RzucKilka(int ile)</code> to the <code>Kostka</code> class – a list of <code>ile</code> successive throws; for a negative number it throws <code>ArgumentOutOfRangeException</code>.'), { 'KostkaTests.cs': MKO([['RzucKilka_TakJakRzuc', 'var a = new Kostka(new Random(5));\nvar b = new Kostka(new Random(5));\nvar lista = a.RzucKilka(10);\nAssert.AreEqual(10, lista.Count);\nfor (int i = 0; i < 10; i++)\n{\n    Assert.AreEqual(b.Rzuc(), lista[i]);\n}'], ['RzucKilka_Zero_Pusta', 'Assert.AreEqual(0, new Kostka(new Random()).RzucKilka(0).Count);'], ['RzucKilka_Ujemna_Rzuca', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => new Kostka(new Random()).RzucKilka(-1));']]) }, 'Kostka.cs', KOSTKA.replace('            return los.Next(1, 7);\n        }\n', '            return los.Next(1, 7);\n        }\n\n        // TODO: public List<int> RzucKilka(int ile)\n'), KOSTKA.replace('            return los.Next(1, 7);\n        }\n', '            return los.Next(1, 7);\n        }\n\n' + ind('public List<int> RzucKilka(int ile)\n{\n    if (ile < 0)\n    {\n        throw new ArgumentOutOfRangeException(nameof(ile));\n    }\n    var wynik = new List<int>();\n    for (int i = 0; i < ile; i++)\n    {\n        wynik.Add(Rzuc());\n    }\n    return wynik;\n}', 8) + '\n'), T('Wywołuj <code>Rzuc()</code> w pętli – wtedy ten sam generator z tym samym ziarnem da te same liczby co pojedyncze rzuty.', 'Call <code>Rzuc()</code> in a loop – then the same generator with the same seed gives the same numbers as single throws.')),
]);
MORE('losowosc', 1, [
  TESTS(1, T('Napisz test: dwie kostki z ziarnem 42 dają te same 20 rzutów (użyj <code>CollectionAssert.AreEqual</code>).', 'Write a test: two dice with seed 42 give the same 20 throws (use <code>CollectionAssert.AreEqual</code>).'), { 'Kostka.cs': KOSTKA }, 'KostkaTests.cs', MKO([['Ziarno42_TeSameRzuty', '']]),
    MKO([['Ziarno42_TeSameRzuty', SEQ(42, 42) + 'CollectionAssert.AreEqual(rzutyA, rzutyB);']]),
    [[T('ignoruje podany generator', 'ignores the given generator'), 'this.los = los;', 'this.los = new Random();'], [T('losuje nowym generatorem', 'draws with a new generator'), 'return los.Next(1, 7);', 'return new Random().Next(1, 7);']],
    T('To samo ziarno = ta sama sekwencja. Jeśli klasa nie używa podanego generatora, sekwencje się rozjadą.', 'The same seed = the same sequence. If the class does not use the given generator, the sequences diverge.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Lotto</code> metodę <code>public static int Trafienia(List&lt;int&gt; kupon, List&lt;int&gt; wylosowane)</code> – liczba wspólnych liczb; gdy kupon nie ma 6 różnych liczb, rzuca <code>ArgumentException</code>.', 'The tests are ready. Add <code>public static int Trafienia(List&lt;int&gt; kupon, List&lt;int&gt; wylosowane)</code> to the <code>Lotto</code> class – the number of common numbers; when the ticket does not have 6 different numbers, it throws <code>ArgumentException</code>.'), { 'KostkaTests.cs': MKO([['Trafienia_Szostka', 'var w = Lotto.Losuj(new Random(7));\nAssert.AreEqual(6, Lotto.Trafienia(w, w));'], ['Trafienia_Trzy', 'Assert.AreEqual(3, Lotto.Trafienia(new List<int> { 1, 2, 3, 4, 5, 6 }, new List<int> { 4, 5, 6, 7, 8, 9 }));'], ['Trafienia_Powtorka_Rzuca', 'Assert.ThrowsException<ArgumentException>(() => Lotto.Trafienia(new List<int> { 1, 1, 2, 3, 4, 5 }, new List<int> { 1, 2, 3, 4, 5, 6 }));'], ['Trafienia_PiecLiczb_Rzuca', 'Assert.ThrowsException<ArgumentException>(() => Lotto.Trafienia(new List<int> { 1, 2, 3, 4, 5 }, new List<int> { 1, 2, 3, 4, 5, 6 }));']]) }, 'Kostka.cs', CSADD(KOSTKA, '// TODO: public static int Trafienia(List<int> kupon, List<int> wylosowane)'), CSADD(KOSTKA, 'public static int Trafienia(List<int> kupon, List<int> wylosowane)\n{\n    if (kupon.Count != 6 || kupon.Distinct().Count() != 6)\n    {\n        throw new ArgumentException("Kupon musi mieć 6 różnych liczb.", nameof(kupon));\n    }\n    int n = 0;\n    foreach (int x in kupon)\n    {\n        if (wylosowane.Contains(x))\n        {\n            n++;\n        }\n    }\n    return n;\n}'), T('Najpierw walidacja: <code>kupon.Count != 6 || kupon.Distinct().Count() != 6</code>; potem pętla z <code>wylosowane.Contains(x)</code>.', 'First the validation: <code>kupon.Count != 6 || kupon.Distinct().Count() != 6</code>; then a loop with <code>wylosowane.Contains(x)</code>.')),
]);
MORE('losowosc', 2, [
  TESTS(2, T('Klasa <code>StalyGenerator</code> jest w pliku testów. Napisz testy: z wynikami 2 i 5 <code>RzucDwiema()</code> daje 7, a <code>Ruch()</code> z wynikami 3 i 4 przesuwa pionek na pole 7.', 'The <code>StalyGenerator</code> class is in the test file. Write tests: with results 2 and 5 <code>RzucDwiema()</code> gives 7, and <code>Ruch()</code> with results 3 and 4 moves the pawn to field 7.'), { 'Gra.cs': GRA }, 'GraTests.cs', MGR([['RzucDwiema_2i5', ''], ['Ruch_3i4', '']]),
    MGR([['RzucDwiema_2i5', 'var gra = new Gra(new StalyGenerator(2, 5));\nAssert.AreEqual(7, gra.RzucDwiema());'], ['Ruch_3i4', 'var gra = new Gra(new StalyGenerator(3, 4));\ngra.Ruch();\nAssert.AreEqual(7, gra.Pozycja);']]),
    [[T('podwaja pierwszy rzut', 'doubles the first throw'), 'return generator.Losuj(1, 6) + generator.Losuj(1, 6);', 'return generator.Losuj(1, 6) * 2;'], [T('ruch tylko o pierwszą kostkę', 'moves by the first die only'), 'int nowa = Pozycja + a + b;', 'int nowa = Pozycja + a;']],
    T('Różne wyniki kostek (2 i 5) wykryją podwajanie jednej z nich.', 'Different die results (2 and 5) catch doubling one of them.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Gra</code> metodę <code>public int Graj(int maksRuchow)</code> – wykonuje <code>Ruch()</code>, dopóki pionek nie stanie na mecie (30) albo nie skończą się ruchy; zwraca liczbę wykonanych ruchów.', 'The tests are ready. Add <code>public int Graj(int maksRuchow)</code> to the <code>Gra</code> class – it calls <code>Ruch()</code> until the pawn reaches the finish (30) or the moves run out; it returns the number of moves made.'), { 'GraTests.cs': MGR([['Graj_TrzyRuchy', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 3, 3));\nAssert.AreEqual(3, gra.Graj(10));\nAssert.AreEqual(30, gra.Pozycja);'], ['Graj_PrzepadlyRuch', 'var gra = new Gra(new StalyGenerator(6, 6, 6, 6, 6, 6, 3, 3));\nAssert.AreEqual(4, gra.Graj(10));\nAssert.AreEqual(30, gra.Pozycja);'], ['Graj_LimitRuchow', 'var gra = new Gra(new StalyGenerator(1, 1, 1, 1));\nAssert.AreEqual(2, gra.Graj(2));\nAssert.AreEqual(4, gra.Pozycja);'], ['Graj_Zero', 'var gra = new Gra(new StalyGenerator());\nAssert.AreEqual(0, gra.Graj(0));']]) }, 'Gra.cs', CSADD(GRA, '// TODO: public int Graj(int maksRuchow)'), CSADD(GRA, 'public int Graj(int maksRuchow)\n{\n    int n = 0;\n    while (n < maksRuchow && Pozycja < 30)\n    {\n        Ruch();\n        n++;\n    }\n    return n;\n}'), T('Pętla <code>while (n &lt; maksRuchow &amp;&amp; Pozycja &lt; 30)</code> z <code>Ruch()</code> i licznikiem; ruch, który przekroczyłby metę, też się liczy.', 'A <code>while (n &lt; maksRuchow &amp;&amp; Pozycja &lt; 30)</code> loop with <code>Ruch()</code> and a counter; a move that would overshoot the finish still counts.')),
]);
