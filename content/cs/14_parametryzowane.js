// Dział 14: Testy parametryzowane – [DataTestMethod] + [DataRow], [DynamicData]
const RZYM = NSC('Konwersje', c`public static class Konwerter
{
    private static readonly int[] Wartosci = { 1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1 };
    private static readonly string[] Symbole = { "M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I" };

    public static string NaRzymskie(int liczba)
    {
        var wynik = new StringBuilder();
        for (int i = 0; i < Wartosci.Length; i++)
        {
            while (liczba >= Wartosci[i])
            {
                wynik.Append(Symbole[i]);
                liczba -= Wartosci[i];
            }
        }
        return wynik.ToString();
    }
}`, 'using System.Text;');
const PACZKA = NSC('Poczta', c`public static class Przesylka
{
    // do 1 kg – 10 zł, do 5 kg – 15 zł, do 20 kg – 25 zł; cięższe i niedodatnie – wyjątek
    public static decimal Koszt(double waga)
    {
        if (waga <= 0 || waga > 20)
        {
            throw new ArgumentOutOfRangeException(nameof(waga));
        }
        if (waga <= 1)
        {
            return 10m;
        }
        if (waga <= 5)
        {
            return 15m;
        }
        return 25m;
    }
}`);
const BILET = NSC('Kino', c`public static class Bilet
{
    // normalny 30 zł; dzieci do 12 lat i seniorzy od 65 lat – 15 zł; student (do 26 lat) – 20 zł
    public static int Cena(int wiek, bool student)
    {
        if (wiek <= 12 || wiek >= 65)
        {
            return 15;
        }
        if (student && wiek <= 26)
        {
            return 20;
        }
        return 30;
    }
}`);
const RZ = (tests, o, src) => ({ 'Konwerter.cs': src || RZYM, 'KonwerterTests.cs': MST('Konwersje', 'KonwerterTests', tests, o) });
const PZ = (tests, o, src) => ({ 'Przesylka.cs': src || PACZKA, 'PrzesylkaTests.cs': MST('Poczta', 'PrzesylkaTests', tests, o) });
const BL = (tests, o, src) => ({ 'Bilet.cs': src || BILET, 'BiletTests.cs': MST('Kino', 'BiletTests', tests, o) });
const DR = rows => '[DataTestMethod]\n' + rows.map(r => `[DataRow(${r})]`).join('\n');
const RZ_T = (rows, name) => [name || 'NaRzymskie_ZwracaPoprawnyZapis', 'Assert.AreEqual(oczekiwany, Konwerter.NaRzymskie(liczba));', DR(rows), 'int liczba, string oczekiwany'];
const DANE = rows => `public static IEnumerable<object[]> Dane => new List<object[]>\n{\n${rows.map(r => `    new object[] { ${r} },`).join('\n')}\n};`;
const PZ_DYN = (rows, extra) => ({ extra: DANE(rows) + (extra ? '\n\n' + extra : '') });
const PZ_T = ['Koszt_DlaWagi_ZwracaCene', 'Assert.AreEqual(oczekiwany, Przesylka.Koszt(waga));', '[DataTestMethod]\n[DynamicData(nameof(Dane))]', 'double waga, decimal oczekiwany'];
const BL_T = (rows) => ['Cena_DlaKlienta_ZwracaCene', 'Assert.AreEqual(oczekiwana, Bilet.Cena(wiek, student));', DR(rows), 'int wiek, bool student, int oczekiwana'];

CH({
  id: 'parametryzowane',
  icon: { strazak: '📋', fotograf: '🧮', nauczyciel: '📑' },
  name: { neutral: T('Testy parametryzowane', 'Parameterised tests'), strazak: T('Lista kontrolna sprzętu', 'The equipment checklist'), fotograf: T('Seria zdjęć', 'A photo series'), nauczyciel: T('Arkusz z odpowiedziami', 'The answer sheet') },
  topic: T('[DataTestMethod] i [DataRow], [DynamicData], tabela przypadków (wejście → oczekiwane), DisplayName, odpowiedniki: subTest/parametrize (Python) i @ParameterizedTest (JUnit)', '[DataTestMethod] and [DataRow], [DynamicData], a table of cases (input → expected), DisplayName, equivalents: subTest/parametrize (Python) and @ParameterizedTest (JUnit)'),
  outcomes: T('Zamienia powtarzalne testy na jeden test parametryzowany z tabelą przypadków, czytelną w raporcie.', 'Turns repetitive tests into one parameterised test with a table of cases that reads well in the report.'),
  lessons: [
    {
      id: 'cs-datarow', title: T('[DataTestMethod] i [DataRow]', '[DataTestMethod] and [DataRow]'),
      theory: T(`<p>Zamiast pisać pięć prawie takich samych testów, piszesz <b>jedną metodę z parametrami</b> i <b>wiersze danych</b>. Każdy <code>[DataRow]</code> to osobny przypadek w raporcie.</p>
${PRE(MST('Konwersje', 'KonwerterTests', [RZ_T(['1, "I"', '4, "IV"', '9, "IX"', '14, "XIV"', '2026, "MMXXVI"'])]))}
${TABLE(['element', 'znaczenie'], [
  ['<code>[DataTestMethod]</code>', 'test z danymi (w nowszym MSTest wystarczy też <code>[TestMethod]</code>)'],
  ['<code>[DataRow(4, "IV")]</code>', 'jeden przypadek: wartości trafiają do parametrów metody w tej kolejności'],
  ['<code>int liczba, string oczekiwany</code>', 'parametry metody – typy muszą pasować do danych'],
  ['raport', '<code>NaRzymskie_ZwracaPoprawnyZapis (4,"IV")</code> – każdy wiersz osobno ✔/✘'],
])}
${PRE(RZYM)}
${TIP('w Pythonie to samo daje <code>subTest</code> / <code>@pytest.mark.parametrize</code>, a w JUnit – <code>@ParameterizedTest</code> z <code>@CsvSource</code>.')}`,
      `<p>Instead of writing five almost identical tests, you write <b>one method with parameters</b> and <b>rows of data</b>. Each <code>[DataRow]</code> is a separate case in the report.</p>
${PRE(MST('Konwersje', 'KonwerterTests', [RZ_T(['1, "I"', '4, "IV"', '9, "IX"', '14, "XIV"', '2026, "MMXXVI"'])]))}
${TABLE(['element', 'meaning'], [
  ['<code>[DataTestMethod]</code>', 'a test with data (in newer MSTest <code>[TestMethod]</code> is enough too)'],
  ['<code>[DataRow(4, "IV")]</code>', 'one case: the values go to the method parameters in this order'],
  ['<code>int liczba, string oczekiwany</code>', 'method parameters – the types must match the data'],
  ['report', '<code>NaRzymskie_ZwracaPoprawnyZapis (4,"IV")</code> – each row separately ✔/✘'],
])}
${PRE(RZYM)}
${TIP('in Python the same comes from <code>subTest</code> / <code>@pytest.mark.parametrize</code>, and in JUnit – <code>@ParameterizedTest</code> with <code>@CsvSource</code>.')}`),
      ex: [
        EX(RZ([RZ_T(['1, "I"', '4, "IV"', '9, "IX"', '14, "XIV"', '40, "XXXX"', '2026, "MMXXVI"'])]), T('Sześć przypadków w jednej metodzie. Wiersz 40 → „XXXX” jest czerwony (poprawnie „XL”) – reszta przechodzi.', 'Six cases in one method. Row 40 → “XXXX” is red (correct is “XL”) – the rest pass.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile przypadków testowych pokaże raport dla metody z trzema atrybutami <code>[DataRow]</code>?', 'How many test cases does the report show for a method with three <code>[DataRow]</code> attributes?'), ['3', '1', '0', '6'], T('Każdy wiersz danych to osobny przypadek.', 'Each data row is a separate case.')),
        QZ(1, T('Do czego trafiają wartości z <code>[DataRow(4, "IV")]</code>?', 'Where do the values from <code>[DataRow(4, "IV")]</code> go?'), [T('do parametrów metody testowej, w tej samej kolejności', 'to the test method parameters, in the same order'), T('do pól klasy testów', 'to the test class fields'), T('do metody [TestInitialize]', 'to the [TestInitialize] method'), T('do komunikatu błędu', 'to the error message')], T('<code>liczba = 4</code>, <code>oczekiwany = "IV"</code>.', '<code>liczba = 4</code>, <code>oczekiwany = "IV"</code>.')),
        QZ(1, T('Jaka jest główna zaleta testów parametryzowanych?', 'What is the main advantage of parameterised tests?'), [T('jedna metoda sprawdza wiele przypadków, a raport pokazuje każdy osobno', 'one method checks many cases, and the report shows each separately'), T('testy są zawsze zielone', 'the tests are always green'), T('nie trzeba asercji', 'no assertions needed'), T('działają bez [TestClass]', 'they work without [TestClass]')], T('Mniej powtórzonego kodu, łatwo dopisać nowy przypadek.', 'Less repeated code, easy to add a new case.')),
        FILL(1, T('Uzupełnij atrybut wiersza danych.', 'Complete the data row attribute.'), RZ([['NaRzymskie_9', 'Assert.AreEqual(oczekiwany, Konwerter.NaRzymskie(liczba));', '[DataTestMethod]\n[___(9, "IX")]', 'int liczba, string oczekiwany']]), ['DataRow'], T('<code>[DataRow(9, "IX")]</code>.', '<code>[DataRow(9, "IX")]</code>.')),
        FILL(1, T('Uzupełnij oczekiwany zapis rzymski w wierszu danych.', 'Complete the expected Roman numeral in the data row.'), RZ([RZ_T(['1, "I"', '50, ___'])]), [['"L"']], T('50 = L.', '50 = L.')),
        RES(2, RZ([RZ_T(['3, "III"', '5, "V"', '90, "XC"', '400, "CCCC"'])]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('400 to „CD”, nie „CCCC”. Każdy wiersz liczy się jako osobny test.', '400 is “CD”, not “CCCC”. Each row counts as a separate test.')),
        NUM(2, RZ([RZ_T(['1, "I"', '2, "II"']), ['NaRzymskie_Zero_PustyNapis', 'Assert.AreEqual("", Konwerter.NaRzymskie(0));'], RZ_T(['10, "X"', '20, "XX"', '30, "XXX"'], 'NaRzymskie_Dziesiatki')]), ['6', '3', '5', '2'], T('2 wiersze + 1 zwykły test + 3 wiersze = 6 przypadków.', '2 rows + 1 ordinary test + 3 rows = 6 cases.')),
        BUG(2, RZ([RZ_T(['4, "IV"', '9, "IX"', '6, "VI"'])], {}, RZYM.replace('"V", "IV", "I"', '"V", "VI", "I"')), 'private static readonly string[] Symbole = { "M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "VI", "I" };', 'private static readonly string[] Symbole = { "M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I" };', T('Symbol dla 4 to „IV”, a w tablicy wpisano „VI”.', 'The symbol for 4 is “IV”, but the array has “VI”.'), { file: 'Konwerter.cs', noerr: true }),
        TESTS(2, T('Napisz <b>jeden</b> test parametryzowany <code>NaRzymskie</code> z co najmniej 4 wierszami, który wykryje każdą błędną wersję.', 'Write <b>one</b> parameterised <code>NaRzymskie</code> test with at least 4 rows that catches every buggy version.'),
          { 'Konwerter.cs': RZYM }, 'KonwerterTests.cs', MST('Konwersje', 'KonwerterTests', [['NaRzymskie_ZwracaPoprawnyZapis', '', '[DataTestMethod]\n[DataRow(1, "I")]', 'int liczba, string oczekiwany']]),
          MST('Konwersje', 'KonwerterTests', [RZ_T(['3, "III"', '4, "IV"', '9, "IX"', '40, "XL"', '1994, "MCMXCIV"'])]),
          [[T('brak 4 (IV)', 'no 4 (IV)'), '5, 4, 1 }', '5, 1 }', 'Konwerter.cs'], [T('brak 9 (IX)', 'no 9 (IX)'), '10, 9, 5', '10, 5', 'Konwerter.cs'], [T('if zamiast while (każdy symbol najwyżej raz)', 'if instead of while (each symbol at most once)'), 'while (liczba >= Wartosci[i])', 'if (liczba >= Wartosci[i])']],
          T('Wiersze np. 3 → III (powtórzenia), 4 → IV, 9 → IX, 40 → XL. Treść metody: <code>Assert.AreEqual(oczekiwany, Konwerter.NaRzymskie(liczba));</code>', 'Rows e.g. 3 → III (repeats), 4 → IV, 9 → IX, 40 → XL. Method body: <code>Assert.AreEqual(oczekiwany, Konwerter.NaRzymskie(liczba));</code>'),
          { need: [['DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow', 'Dodaj co najmniej 4 wiersze [DataRow].', 'Add at least 4 [DataRow] rows.']] }),
        FILL(2, T('Uzupełnij parametry metody testowej pasujące do <code>[DataRow(14, "XIV")]</code>.', 'Complete the test method parameters matching <code>[DataRow(14, "XIV")]</code>.'), RZ([['NaRzymskie_14', 'Assert.AreEqual(oczekiwany, Konwerter.NaRzymskie(liczba));', '[DataTestMethod]\n[DataRow(14, "XIV")]', 'int liczba, ___ oczekiwany']]), ['string'], T('"XIV" to napis → <code>string oczekiwany</code>.', '"XIV" is a string → <code>string oczekiwany</code>.')),
        IMPL(3, T('Napisz <code>NaRzymskie(int liczba)</code> (1–3999) tak, żeby przeszły wszystkie wiersze testu.', 'Write <code>NaRzymskie(int liczba)</code> (1–3999) so that all test rows pass.'),
          { 'KonwerterTests.cs': MST('Konwersje', 'KonwerterTests', [RZ_T(['1, "I"', '3, "III"', '4, "IV"', '9, "IX"', '14, "XIV"', '40, "XL"', '90, "XC"', '400, "CD"', '1994, "MCMXCIV"', '2026, "MMXXVI"'])]) }, 'Konwerter.cs',
          NSC('Konwersje', 'public static class Konwerter\n{\n    public static string NaRzymskie(int liczba)\n    {\n        return "";\n    }\n}'), RZYM,
          T('Dwie tablice: wartości (1000, 900, 500, 400, …, 4, 1) i symbole (M, CM, D, CD, …, IV, I). Dla każdej pary: dopóki liczba ≥ wartość – dopisz symbol i odejmij.', 'Two arrays: values (1000, 900, 500, 400, …, 4, 1) and symbols (M, CM, D, CD, …, IV, I). For each pair: while the number ≥ the value – append the symbol and subtract.')),
        RES(3, RZ([['NaRzymskie_Typ', 'Assert.AreEqual(oczekiwany, Konwerter.NaRzymskie(liczba));', '[DataTestMethod]\n[DataRow(5, "V")]\n[DataRow("5", "V")]', 'int liczba, string oczekiwany'], ['NaRzymskie_ZaMalo', 'Assert.AreEqual("X", Konwerter.NaRzymskie(liczba));', '[DataTestMethod]\n[DataRow(10, "X")]', 'int liczba, string oczekiwany']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Wiersz <code>[DataRow("5", "V")]</code> podaje napis zamiast liczby – MSTest nie przekształci go w <code>int</code> i przypadek kończy się błędem.', 'The row <code>[DataRow("5", "V")]</code> passes a string instead of a number – MSTest does not convert it to <code>int</code> and the case ends with an error.')),
        QZ(3, T('Masz testy <code>NaRzymskie_1</code>, <code>NaRzymskie_4</code>, <code>NaRzymskie_9</code> – każdy z jedną asercją. Jak je uprościć?', 'You have tests <code>NaRzymskie_1</code>, <code>NaRzymskie_4</code>, <code>NaRzymskie_9</code> – each with one assertion. How to simplify them?'), [T('jedna metoda z parametrami i trzema [DataRow]', 'one method with parameters and three [DataRow]s'), T('jedna metoda z trzema asercjami', 'one method with three assertions'), T('pętla w [TestInitialize]', 'a loop in [TestInitialize]'), T('nie da się', 'it cannot be done')], T('Jedna metoda z trzema asercjami zatrzyma się na pierwszym błędzie; z [DataRow] każdy przypadek jest osobno w raporcie.', 'One method with three assertions stops at the first failure; with [DataRow] each case is separate in the report.')),
      ],
    },
    {
      id: 'cs-dynamicdata', title: T('[DynamicData] – dane z właściwości', '[DynamicData] – data from a property'),
      theory: T(`<p><code>[DataRow]</code> przyjmuje tylko stałe (liczby, napisy, <code>typeof</code>). Gdy dane są dłuższe albo innego typu (np. <code>decimal</code>, obiekty), umieszczasz je we <b>właściwości statycznej</b> zwracającej <code>IEnumerable&lt;object[]&gt;</code> i wskazujesz ją atrybutem <code>[DynamicData]</code>.</p>
${PRE(MST('Poczta', 'PrzesylkaTests', [PZ_T], PZ_DYN(['0.5, 10m', '1.0, 10m', '1.01, 15m', '5.0, 15m', '20.0, 25m'])))}
${PRE(PACZKA)}
${TABLE(['element', 'znaczenie'], [
  ['<code>public static IEnumerable&lt;object[]&gt; Dane</code>', 'tabela przypadków: każdy <code>object[]</code> to jeden wiersz'],
  ['<code>[DynamicData(nameof(Dane))]</code>', 'skąd brać wiersze (<code>nameof</code> chroni przed literówką)'],
  ['<code>new object[] { 1.01, 15m }</code>', 'waga 1,01 kg → 15 zł (<code>decimal</code> nie zmieści się w <code>[DataRow]</code>)'],
])}`,
      `<p><code>[DataRow]</code> accepts only constants (numbers, strings, <code>typeof</code>). When the data is longer or of another type (e.g. <code>decimal</code>, objects), you put it in a <b>static property</b> returning <code>IEnumerable&lt;object[]&gt;</code> and point to it with <code>[DynamicData]</code>.</p>
${PRE(MST('Poczta', 'PrzesylkaTests', [PZ_T], PZ_DYN(['0.5, 10m', '1.0, 10m', '1.01, 15m', '5.0, 15m', '20.0, 25m'])))}
${PRE(PACZKA)}
${TABLE(['element', 'meaning'], [
  ['<code>public static IEnumerable&lt;object[]&gt; Dane</code>', 'the table of cases: each <code>object[]</code> is one row'],
  ['<code>[DynamicData(nameof(Dane))]</code>', 'where to take the rows from (<code>nameof</code> guards against typos)'],
  ['<code>new object[] { 1.01, 15m }</code>', 'weight 1.01 kg → 15 (a <code>decimal</code> does not fit in <code>[DataRow]</code>)'],
])}`),
      ex: [
        EX(PZ([PZ_T], PZ_DYN(['0.5, 10m', '1.0, 10m', '1.01, 15m', '5.0, 15m', '5.01, 25m', '20.0, 25m'])), T('Sześć wierszy z jednej właściwości – granice 1 kg i 5 kg z obu stron.', 'Six rows from one property – the 1 kg and 5 kg boundaries from both sides.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy zamiast <code>[DataRow]</code> użyjesz <code>[DynamicData]</code>?', 'When do you use <code>[DynamicData]</code> instead of <code>[DataRow]</code>?'), [T('gdy dane nie są stałymi atrybutu, np. decimal, obiekty, długie tabele', 'when the data are not attribute constants, e.g. decimal, objects, long tables'), T('zawsze', 'always'), T('gdy test nie ma parametrów', 'when the test has no parameters'), T('nigdy', 'never')], T('Atrybuty przyjmują tylko stałe kompilacji – <code>10m</code> (decimal) do nich nie należy.', 'Attributes accept only compile-time constants – <code>10m</code> (decimal) is not one of them.')),
        QZ(1, T('Jaki typ zwraca właściwość z danymi dla <code>[DynamicData]</code>?', 'What type does the data property for <code>[DynamicData]</code> return?'), ['IEnumerable<object[]>', 'int[]', 'string', 'List<int>'], T('Każdy <code>object[]</code> to argumenty jednego przypadku.', 'Each <code>object[]</code> holds the arguments of one case.')),
        QZ(1, T('Ile kosztuje przesyłka 1,01 kg?', 'How much is a 1.01 kg parcel?'), ['15 zł', '10 zł', '25 zł', T('wyjątek', 'an exception')], T('Powyżej 1 kg do 5 kg – 15 zł.', 'Above 1 kg up to 5 kg – 15.')),
        FILL(1, T('Uzupełnij atrybut wskazujący źródło danych.', 'Complete the attribute pointing to the data source.'), PZ([['Koszt', 'Assert.AreEqual(oczekiwany, Przesylka.Koszt(waga));', '[DataTestMethod]\n[___(nameof(Dane))]', 'double waga, decimal oczekiwany']], PZ_DYN(['0.5, 10m', '3.0, 15m'])), ['DynamicData'], T('<code>[DynamicData(nameof(Dane))]</code>.', '<code>[DynamicData(nameof(Dane))]</code>.')),
        FILL(1, T('Uzupełnij oczekiwany koszt w wierszu danych (waga 4,5 kg).', 'Complete the expected cost in the data row (weight 4.5 kg).'), PZ([PZ_T], PZ_DYN(['4.5, ___'])), [['15m', '15.00m', '15M', '15.0m']], T('Do 5 kg – 15 zł → <code>15m</code>.', 'Up to 5 kg – 15 → <code>15m</code>.')),
        RES(2, PZ([PZ_T], PZ_DYN(['0.1, 10m', '1.0, 15m', '5.0, 15m', '19.9, 25m'])), [[3, 1], [4, 0], [2, 2], [1, 3]], T('1 kg to jeszcze najtańsza stawka (<code>waga &lt;= 1</code>) – 10 zł, nie 15.', '1 kg is still the cheapest rate (<code>waga &lt;= 1</code>) – 10, not 15.')),
        WHICH(2, PZ([PZ_T], PZ_DYN(['20.0, 25m', '21.0, 25m', '2.0, 15m'])), ['Koszt_DlaWagi_ZwracaCene (21,25)', 'Koszt_DlaWagi_ZwracaCene (20,25)', '—', 'Koszt_DlaWagi_ZwracaCene (2,15), Koszt_DlaWagi_ZwracaCene (21,25)'], T('Powyżej 20 kg metoda rzuca wyjątek – ten wiersz jest czerwony. Raport nazywa przypadki wartościami z wiersza.', 'Above 20 kg the method throws – that row is red. The report names the cases by the row values.')),
        BUG(2, PZ([PZ_T], PZ_DYN(['1.0, 10m', '1.01, 15m']), PACZKA.replace('if (waga <= 1)', 'if (waga < 1)')), 'if (waga < 1)', 'if (waga <= 1)', T('Przesyłka ważąca dokładnie 1 kg mieści się w najtańszej stawce – potrzebny <code>&lt;=</code>.', 'A parcel weighing exactly 1 kg fits the cheapest rate – <code>&lt;=</code> is needed.'), { file: 'Przesylka.cs', noerr: true }),
        TESTS(2, T('Uzupełnij właściwość <code>Dane</code> wierszami, które sprawdzą obie strony granic 1 kg i 5 kg.', 'Fill the <code>Dane</code> property with rows that check both sides of the 1 kg and 5 kg boundaries.'),
          { 'Przesylka.cs': PACZKA }, 'PrzesylkaTests.cs', MST('Poczta', 'PrzesylkaTests', [PZ_T], PZ_DYN(['0.5, 10m'])),
          MST('Poczta', 'PrzesylkaTests', [PZ_T], PZ_DYN(['1.0, 10m', '1.01, 15m', '5.0, 15m', '5.01, 25m'])),
          [[T('granica 1 kg z &lt;', '1 kg boundary with &lt;'), 'waga <= 1', 'waga < 1'], [T('granica 5 kg z &lt;', '5 kg boundary with &lt;'), 'waga <= 5', 'waga < 5'], [T('granica 2 kg zamiast 1', '2 kg boundary instead of 1'), 'waga <= 1', 'waga <= 2']],
          T('Wiersze: <code>new object[] { 1.0, 10m }</code>, <code>{ 1.01, 15m }</code>, <code>{ 5.0, 15m }</code>, <code>{ 5.01, 25m }</code>.', 'Rows: <code>new object[] { 1.0, 10m }</code>, <code>{ 1.01, 15m }</code>, <code>{ 5.0, 15m }</code>, <code>{ 5.01, 25m }</code>.')),
        FILL(2, T('Uzupełnij typ elementów tabeli danych.', 'Complete the element type of the data table.'), PZ([PZ_T], { extra: 'public static IEnumerable<___> Dane => new List<object[]>\n{\n    new object[] { 0.5, 10m },\n};' }), ['object[]'], T('<code>IEnumerable&lt;object[]&gt;</code>.', '<code>IEnumerable&lt;object[]&gt;</code>.')),
        IMPL(3, T('Napisz <code>Przesylka.Koszt(double waga)</code> zgodnie z tabelą przypadków z testu.', 'Write <code>Przesylka.Koszt(double waga)</code> following the table of cases in the test.'),
          { 'PrzesylkaTests.cs': MST('Poczta', 'PrzesylkaTests', [PZ_T, ['Koszt_ZaCiezka_Wyjatek', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => Przesylka.Koszt(waga));', '[DataTestMethod]\n[DataRow(0.0)]\n[DataRow(-1.0)]\n[DataRow(20.01)]', 'double waga']], PZ_DYN(['0.01, 10m', '1.0, 10m', '1.01, 15m', '5.0, 15m', '5.01, 25m', '20.0, 25m'])) }, 'Przesylka.cs',
          NSC('Poczta', 'public static class Przesylka\n{\n    public static decimal Koszt(double waga)\n    {\n        return 0m;\n    }\n}'), PACZKA,
          T('Najpierw wyjątek dla <code>waga &lt;= 0 || waga &gt; 20</code>, potem progi <code>&lt;= 1</code> → 10m, <code>&lt;= 5</code> → 15m, reszta 25m.', 'First the exception for <code>waga &lt;= 0 || waga &gt; 20</code>, then thresholds <code>&lt;= 1</code> → 10m, <code>&lt;= 5</code> → 15m, the rest 25m.')),
        TESTS(3, T('Napisz test parametryzowany wyjątków <code>Koszt</code> (<code>[DataRow]</code> z wagami spoza zakresu) i test z <code>[DynamicData]</code> dla poprawnych wag przy granicach.', 'Write a parameterised exception test of <code>Koszt</code> (<code>[DataRow]</code> with out-of-range weights) and a <code>[DynamicData]</code> test for valid weights at the boundaries.'),
          { 'Przesylka.cs': PACZKA }, 'PrzesylkaTests.cs', MST('Poczta', 'PrzesylkaTests', [], PZ_DYN(['0.5, 10m'])),
          MST('Poczta', 'PrzesylkaTests', [PZ_T, ['Koszt_PozaZakresem_Wyjatek', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => Przesylka.Koszt(waga));', '[DataTestMethod]\n[DataRow(0.0)]\n[DataRow(20.01)]', 'double waga']], PZ_DYN(['0.01, 10m', '20.0, 25m'])),
          [[T('0 kg przyjęte', '0 kg accepted'), 'waga <= 0 ||', 'waga < 0 ||'], [T('20 kg odrzucone', '20 kg rejected'), 'waga > 20', 'waga >= 20'], [T('ponad 20 kg przyjęte', 'above 20 kg accepted'), 'waga > 20', 'waga > 25']],
          T('Wyjątek dla 0.0 i 20.01 (<code>[DataRow]</code>), a poprawne 0.01 → 10m i 20.0 → 25m (<code>Dane</code>).', 'An exception for 0.0 and 20.01 (<code>[DataRow]</code>), and valid 0.01 → 10m and 20.0 → 25m (<code>Dane</code>).'), { min: 2 }),
        QZ(3, T('Dlaczego w <code>[DynamicData(nameof(Dane))]</code> używa się <code>nameof</code>, a nie <code>"Dane"</code>?', 'Why use <code>nameof</code> in <code>[DynamicData(nameof(Dane))]</code> rather than <code>"Dane"</code>?'), [T('kompilator sprawdzi, że taka właściwość istnieje – literówka da błąd kompilacji', 'the compiler checks that the property exists – a typo becomes a compile error'), T('bo napisy są zakazane w atrybutach', 'because strings are not allowed in attributes'), T('bo tak jest szybciej', 'because it is faster'), T('bez powodu', 'for no reason')], T('Z <code>"Dnae"</code> błąd wyjdzie dopiero przy uruchamianiu testów.', 'With <code>"Dnae"</code> the error appears only when the tests run.')),
        RES(3, PZ([PZ_T, ['Koszt_Wyjatek', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => Przesylka.Koszt(waga));', '[DataTestMethod]\n[DataRow(-0.5)]\n[DataRow(25.0)]\n[DataRow(10.0)]', 'double waga']], PZ_DYN(['0.5, 10m', '12.0, 25m'])), [[4, 1], [5, 0], [3, 2], [2, 3]], T('Waga 10 kg jest poprawna (25 zł) – wyjątku nie ma, więc ten wiersz jest czerwony. Razem 5 przypadków.', 'A weight of 10 kg is valid (25) – there is no exception, so that row is red. 5 cases in total.')),
      ],
    },
    {
      id: 'cs-tabela', title: T('Projekt tabeli przypadków', 'Designing the table of cases'),
      theory: T(`<p>Test parametryzowany jest tak dobry, jak jego <b>tabela przypadków</b>. Projektujesz ją z klas równoważności i wartości brzegowych – dla <b>każdego</b> parametru. Przykład: cena biletu zależy od wieku i od tego, czy klient jest studentem.</p>
${PRE(BILET)}
${TABLE(['wiek', 'student', 'cena', 'dlaczego ten wiersz'], [
  ['12', 'false', '15', 'górna granica „dziecka”'],
  ['13', 'false', '30', 'tuż za nią – normalny'],
  ['13', 'true', '20', 'student'],
  ['26', 'true', '20', 'ostatni rok zniżki studenckiej'],
  ['27', 'true', '30', 'student za stary na zniżkę'],
  ['64', 'false', '30', 'tuż przed seniorem'],
  ['65', 'true', '15', 'senior – lepsza zniżka niż studencka'],
])}
${PRE(MST('Kino', 'BiletTests', [BL_T(['12, false, 15', '13, false, 30', '13, true, 20', '26, true, 20', '27, true, 30', '64, false, 30', '65, true, 15'])]))}
${TIP('<code>DisplayName</code> nadaje wierszowi czytelną nazwę w raporcie: <code>[DataRow(65, true, 15, DisplayName = "Senior-student płaci jak senior")]</code>.')}`,
      `<p>A parameterised test is as good as its <b>table of cases</b>. You design it from equivalence classes and boundary values – for <b>each</b> parameter. Example: the ticket price depends on age and on whether the customer is a student.</p>
${PRE(BILET)}
${TABLE(['age', 'student', 'price', 'why this row'], [
  ['12', 'false', '15', 'the upper boundary of “child”'],
  ['13', 'false', '30', 'right after it – regular'],
  ['13', 'true', '20', 'a student'],
  ['26', 'true', '20', 'the last year of the student discount'],
  ['27', 'true', '30', 'a student too old for the discount'],
  ['64', 'false', '30', 'just before senior'],
  ['65', 'true', '15', 'a senior – a better discount than the student one'],
])}
${PRE(MST('Kino', 'BiletTests', [BL_T(['12, false, 15', '13, false, 30', '13, true, 20', '26, true, 20', '27, true, 30', '64, false, 30', '65, true, 15'])]))}
${TIP('<code>DisplayName</code> gives a row a readable name in the report: <code>[DataRow(65, true, 15, DisplayName = "Senior-student płaci jak senior")]</code>.')}`),
      ex: [
        EX(BL([BL_T(['12, false, 15', '13, false, 30', '13, true, 20', '26, true, 20', '27, true, 30', '64, false, 30', '65, true, 15, DisplayName = "Senior-student płaci jak senior"'])]), T('Siedem wierszy pokrywa wszystkie klasy i granice obu parametrów.', 'Seven rows cover all classes and boundaries of both parameters.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile zapłaci 26-letni student?', 'How much does a 26-year-old student pay?'), ['20', '30', '15', '0'], T('Zniżka studencka obowiązuje do 26 lat włącznie.', 'The student discount applies up to 26 inclusive.')),
        QZ(1, T('Ile zapłaci 70-letni student?', 'How much does a 70-year-old student pay?'), ['15', '20', '30', '35'], T('Warunek seniora jest sprawdzany pierwszy – 15 zł.', 'The senior condition is checked first – 15.')),
        QZ(1, T('Skąd brać wiersze do tabeli przypadków?', 'Where do the rows of a table of cases come from?'), [T('z klas równoważności i wartości brzegowych każdego parametru', 'from equivalence classes and boundary values of each parameter'), T('z losowych liczb', 'from random numbers'), T('z jednego typowego przykładu', 'from one typical example'), T('z nazwy metody', 'from the method name')], T('Tak jak w dziale o wartościach brzegowych – tylko w formie tabeli.', 'As in the boundary values chapter – just as a table.')),
        FILL(1, T('Uzupełnij cenę w wierszu dla 13-latka, który nie jest studentem.', 'Complete the price in the row for a 13-year-old who is not a student.'), BL([BL_T(['13, false, ___'])]), ['30'], T('13 lat to już nie dziecko – bilet normalny 30 zł.', '13 is no longer a child – a regular ticket at 30.')),
        FILL(1, T('Uzupełnij właściwość nadającą wierszowi nazwę w raporcie.', 'Complete the property giving the row a name in the report.'), BL([BL_T(['65, true, 15, ___ = "Senior-student"'])]), ['DisplayName'], T('<code>DisplayName = "…"</code>.', '<code>DisplayName = "…"</code>.')),
        RES(2, BL([BL_T(['0, false, 15', '18, true, 20', '27, true, 20', '100, false, 15'])]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('27-letni student nie ma już zniżki – płaci 30 zł.', 'A 27-year-old student no longer has the discount – pays 30.')),
        WHICH(2, BL([['Cena_Nazwane', 'Assert.AreEqual(oczekiwana, Bilet.Cena(wiek, student));', '[DataTestMethod]\n[DataRow(12, true, 15, DisplayName = "Dziecko-student")]\n[DataRow(64, true, 15, DisplayName = "Prawie senior")]\n[DataRow(20, false, 30, DisplayName = "Dorosly")]', 'int wiek, bool student, int oczekiwana']]), ['Prawie senior', 'Dziecko-student', '—', 'Dorosly, Prawie senior'], T('64-letni student ma ponad 26 lat i nie jest jeszcze seniorem – płaci 30 zł. W raporcie widać nazwę z <code>DisplayName</code>.', 'A 64-year-old student is over 26 and not a senior yet – pays 30. The report shows the <code>DisplayName</code> name.')),
        BUG(2, BL([BL_T(['26, true, 20', '27, true, 30'])], {}, BILET.replace('wiek <= 26', 'wiek < 26')), 'if (student && wiek < 26)', 'if (student && wiek <= 26)', T('Zniżka studencka jest do 26 lat <b>włącznie</b>.', 'The student discount is up to 26 <b>inclusive</b>.'), { file: 'Bilet.cs', noerr: true }),
        TESTS(2, T('Napisz test parametryzowany <code>Cena</code> z wierszami na granicach wieku dziecka (12/13) i seniora (64/65).', 'Write a parameterised <code>Cena</code> test with rows at the child (12/13) and senior (64/65) age boundaries.'),
          { 'Bilet.cs': BILET }, 'BiletTests.cs', MST('Kino', 'BiletTests', [BL_T(['30, false, 30'])]),
          MST('Kino', 'BiletTests', [BL_T(['12, false, 15', '13, false, 30', '64, false, 30', '65, false, 15'])]),
          [[T('dziecko do 11 lat', 'child up to 11'), 'wiek <= 12', 'wiek < 12'], [T('dziecko do 13 lat', 'child up to 13'), 'wiek <= 12', 'wiek <= 13'], [T('senior od 66', 'senior from 66'), 'wiek >= 65', 'wiek > 65'], [T('senior od 64', 'senior from 64'), 'wiek >= 65', 'wiek >= 64']],
          T('Wiersze: 12 → 15, 13 → 30, 64 → 30, 65 → 15 (student = false).', 'Rows: 12 → 15, 13 → 30, 64 → 30, 65 → 15 (student = false).'), { need: [['DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow', 'Potrzebne są co najmniej 4 wiersze.', 'At least 4 rows are needed.']] }),
        FILL(2, T('Uzupełnij typ parametru dla wartości <code>true</code>/<code>false</code>.', 'Complete the parameter type for <code>true</code>/<code>false</code> values.'), BL([['Cena_Student', 'Assert.AreEqual(oczekiwana, Bilet.Cena(wiek, student));', DR(['20, true, 20']), 'int wiek, ___ student, int oczekiwana']]), ['bool'], T('<code>bool student</code>.', '<code>bool student</code>.')),
        IMPL(3, T('Napisz <code>Bilet.Cena(int wiek, bool student)</code> zgodnie z tabelą z teorii.', 'Write <code>Bilet.Cena(int wiek, bool student)</code> following the theory table.'),
          { 'BiletTests.cs': MST('Kino', 'BiletTests', [BL_T(['12, false, 15', '13, false, 30', '13, true, 20', '26, true, 20', '27, true, 30', '64, false, 30', '65, true, 15', '65, false, 15'])]) }, 'Bilet.cs',
          NSC('Kino', 'public static class Bilet\n{\n    public static int Cena(int wiek, bool student)\n    {\n        return 30;\n    }\n}'), BILET,
          T('Najpierw dziecko/senior (15), potem student do 26 lat (20), na końcu 30.', 'First child/senior (15), then a student up to 26 (20), finally 30.')),
        TESTS(3, T('Zaprojektuj pełną tabelę przypadków <code>Cena</code> (oba parametry), która wykryje każdą błędną wersję.', 'Design a full table of cases for <code>Cena</code> (both parameters) that catches every buggy version.'),
          { 'Bilet.cs': BILET }, 'BiletTests.cs', MST('Kino', 'BiletTests', [BL_T(['30, false, 30'])]),
          MST('Kino', 'BiletTests', [BL_T(['12, false, 15', '13, false, 30', '13, true, 20', '26, true, 20', '27, true, 30', '64, true, 30', '65, true, 15'])]),
          [[T('zniżka studencka bez limitu wieku', 'a student discount without an age limit'), 'student && wiek <= 26', 'student'], [T('student-senior płaci 20', 'a student-senior pays 20'), 'if (wiek <= 12 || wiek >= 65)\n            {\n                return 15;\n            }\n            if (student && wiek <= 26)\n            {\n                return 20;\n            }', 'if (student && wiek <= 26 || student && wiek >= 65)\n            {\n                return 20;\n            }\n            if (wiek <= 12 || wiek >= 65)\n            {\n                return 15;\n            }'], [T('każdy student płaci 20, nawet 13-latek… tylko do 25', 'students only up to 25'), 'wiek <= 26', 'wiek <= 25'], [T('zniżka studencka dla wszystkich', 'the student discount for everyone'), 'if (student && wiek <= 26)', 'if (wiek <= 26)']],
          T('Wiersze dla studenta i nie-studenta po obu stronach granic 12/13, 26/27 i 64/65 (m.in. 65-letni student).', 'Rows for a student and a non-student on both sides of the 12/13, 26/27 and 64/65 boundaries (incl. a 65-year-old student).'), { need: [['DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow', 'Potrzebne jest co najmniej 5 wierszy.', 'At least 5 rows are needed.']] }),
        QZ(3, T('Tabela ma 7 wierszy, ale wszystkie z <code>student = false</code>. Czego nie sprawdzi?', 'The table has 7 rows but all with <code>student = false</code>. What will it not check?'), [T('całej logiki zniżki studenckiej', 'the whole student discount logic'), T('wieku dziecka', 'the child age'), T('wieku seniora', 'the senior age'), T('niczego – 7 wierszy wystarczy', 'nothing – 7 rows is enough')], T('Klasy równoważności trzeba zrobić dla każdego parametru – także dla <code>bool</code>.', 'Equivalence classes are needed for each parameter – the <code>bool</code> too.')),
      ],
    },
  ],
});

// zadania praktyczne
const MRZ = (tests) => MST('Konwersje', 'KonwerterTests', tests);
const MPZ = (tests, o) => MST('Poczta', 'PrzesylkaTests', tests, o);
const MBL = (tests) => MST('Kino', 'BiletTests', tests);
MORE('parametryzowane', 0, [
  TESTS(1, T('Napisz test parametryzowany <code>NaRzymskie</code> z trzema wierszami: 1 → "I", 5 → "V", 10 → "X".', 'Write a parameterised <code>NaRzymskie</code> test with three rows: 1 → "I", 5 → "V", 10 → "X".'), { 'Konwerter.cs': RZYM }, 'KonwerterTests.cs', MRZ([['NaRzymskie_ZwracaPoprawnyZapis', '', '[DataTestMethod]\n[DataRow(1, "I")]', 'int liczba, string oczekiwany']]),
    MRZ([RZ_T(['1, "I"', '5, "V"', '10, "X"'])]),
    [[T('zły symbol dla 5', 'a wrong symbol for 5'), '"IX", "V", "IV"', '"IX", "W", "IV"'], [T('zły symbol dla 10', 'a wrong symbol for 10'), '"XL", "X", "IX"', '"XL", "Z", "IX"']],
    T('Dopisz <code>[DataRow(5, "V")]</code> i <code>[DataRow(10, "X")]</code> pod istniejącym wierszem.', 'Add <code>[DataRow(5, "V")]</code> and <code>[DataRow(10, "X")]</code> below the existing row.'),
    { need: [['DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow', 'Dodaj co najmniej 3 wiersze [DataRow].', 'Add at least 3 [DataRow] rows.']] }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Konwerter</code> metodę <code>public static bool CzyDoZapisania(int liczba)</code> – czy liczbę da się zapisać cyframi rzymskimi (1–3999).', 'The tests are ready. Add <code>public static bool CzyDoZapisania(int liczba)</code> to the <code>Konwerter</code> class – whether the number can be written in Roman numerals (1–3999).'), { 'KonwerterTests.cs': MRZ([['CzyDoZapisania_Granice', 'Assert.AreEqual(oczekiwany, Konwerter.CzyDoZapisania(liczba));', DR(['-5, false', '0, false', '1, true', '3999, true', '4000, false']), 'int liczba, bool oczekiwany']]) }, 'Konwerter.cs', CSADD(RZYM, '// TODO: public static bool CzyDoZapisania(int liczba)'), CSADD(RZYM, 'public static bool CzyDoZapisania(int liczba)\n{\n    return liczba >= 1 && liczba <= 3999;\n}'), T('Jeden warunek z dwiema granicami: <code>liczba &gt;= 1 &amp;&amp; liczba &lt;= 3999</code>.', 'One condition with two boundaries: <code>liczba &gt;= 1 &amp;&amp; liczba &lt;= 3999</code>.')),
]);
MORE('parametryzowane', 1, [
  TESTS(1, T('Uzupełnij właściwość <code>Dane</code> wierszami dla najcięższej klasy: 10 kg → 25 zł i 20 kg → 25 zł.', 'Fill the <code>Dane</code> property with rows for the heaviest class: 10 kg → 25 zł and 20 kg → 25 zł.'), { 'Przesylka.cs': PACZKA }, 'PrzesylkaTests.cs', MPZ([PZ_T], PZ_DYN(['0.5, 10m'])),
    MPZ([PZ_T], PZ_DYN(['10.0, 25m', '20.0, 25m'])),
    [[T('20 kg to już wyjątek', '20 kg is already an exception'), 'waga > 20', 'waga >= 20'], [T('zła cena najcięższej klasy', 'a wrong price for the heaviest class'), 'return 25m;', 'return 20m;']],
    T('Każdy wiersz to <code>new object[] { 20.0, 25m }</code> – waga i oczekiwana cena.', 'Each row is <code>new object[] { 20.0, 25m }</code> – the weight and the expected price.'),
    { need: [['20\\.0\\s*,\\s*25m', 'Dodaj wiersz dla 20 kg.', 'Add a row for 20 kg.']] }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Przesylka</code> metodę <code>public static decimal KosztWielu(double[] wagi)</code> – suma kosztów paczek; od 3 paczek 10% rabatu (zaokrąglenie do groszy); zła waga rzuca wyjątek jak w <code>Koszt</code>.', 'The tests are ready. Add <code>public static decimal KosztWielu(double[] wagi)</code> to the <code>Przesylka</code> class – the sum of parcel costs; from 3 parcels 10% off (rounded to grosz); a bad weight throws an exception like in <code>Koszt</code>.'), { 'PrzesylkaTests.cs': MPZ([['KosztWielu_Dwie', 'Assert.AreEqual(25m, Przesylka.KosztWielu(new double[] { 0.5, 3.0 }));'], ['KosztWielu_TrzyZRabatem', 'Assert.AreEqual(45m, Przesylka.KosztWielu(new double[] { 1.0, 2.0, 15.0 }));'], ['KosztWielu_Pusta', 'Assert.AreEqual(0m, Przesylka.KosztWielu(new double[0]));'], ['KosztWielu_ZlaWaga', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => Przesylka.KosztWielu(new double[] { 1.0, 25.0 }));']]) }, 'Przesylka.cs', CSADD(PACZKA, '// TODO: public static decimal KosztWielu(double[] wagi)'), CSADD(PACZKA, 'public static decimal KosztWielu(double[] wagi)\n{\n    decimal suma = 0m;\n    foreach (double w in wagi)\n    {\n        suma += Koszt(w);\n    }\n    if (wagi.Length >= 3)\n    {\n        suma = Math.Round(suma * 0.90m, 2);\n    }\n    return suma;\n}'), T('Sumuj <code>Koszt(w)</code> w pętli (wyjątek przejdzie sam), a na końcu dla <code>wagi.Length &gt;= 3</code> pomnóż przez 0.90m.', 'Sum <code>Koszt(w)</code> in a loop (the exception passes through by itself), and at the end for <code>wagi.Length &gt;= 3</code> multiply by 0.90m.')),
]);
MORE('parametryzowane', 2, [
  TESTS(2, T('Napisz test parametryzowany granicy zniżki studenckiej: (26, true) → 20, (27, true) → 30, a dorosły nie-student (20, false) → 30.', 'Write a parameterised test of the student discount boundary: (26, true) → 20, (27, true) → 30, and an adult non-student (20, false) → 30.'), { 'Bilet.cs': BILET }, 'BiletTests.cs', MBL([['Cena_DlaKlienta_ZwracaCene', '', '[DataTestMethod]\n[DataRow(26, true, 20)]', 'int wiek, bool student, int oczekiwana']]),
    MBL([BL_T(['26, true, 20', '27, true, 30', '20, false, 30'])]),
    [[T('zniżka do 25 lat', 'the discount up to 25'), 'student && wiek <= 26', 'student && wiek < 26'], [T('zniżka do 27 lat', 'the discount up to 27'), 'student && wiek <= 26', 'student && wiek <= 27'], [T('zniżka bez legitymacji', 'the discount without a student card'), 'student && wiek <= 26', 'wiek <= 26']],
    T('Obie strony granicy 26|27 oraz wiersz, w którym <code>student</code> to false.', 'Both sides of the 26|27 boundary and a row where <code>student</code> is false.'),
    { need: [['DataRow[\\s\\S]*DataRow[\\s\\S]*DataRow', 'Dodaj co najmniej 3 wiersze [DataRow].', 'Add at least 3 [DataRow] rows.']] }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Bilet</code> metodę <code>public static int CenaRodzinna(int dorosli, int dzieci)</code>: dorosły 30 zł, dziecko 15 zł; przy co najmniej 1 dorosłym i 2 dzieciach 20% rabatu; ujemne liczby – <code>ArgumentOutOfRangeException</code>.', 'The tests are ready. Add <code>public static int CenaRodzinna(int dorosli, int dzieci)</code> to the <code>Bilet</code> class: an adult 30 zł, a child 15 zł; with at least 1 adult and 2 children 20% off; negative numbers – <code>ArgumentOutOfRangeException</code>.'), { 'BiletTests.cs': MBL([['CenaRodzinna_Tabela', 'Assert.AreEqual(oczekiwana, Bilet.CenaRodzinna(dorosli, dzieci));', DR(['1, 0, 30', '1, 1, 45', '1, 2, 48', '2, 2, 72', '0, 3, 45']), 'int dorosli, int dzieci, int oczekiwana'], ['CenaRodzinna_Ujemne', 'Assert.ThrowsException<ArgumentOutOfRangeException>(() => Bilet.CenaRodzinna(dorosli, dzieci));', DR(['-1, 2', '1, -2']), 'int dorosli, int dzieci']]) }, 'Bilet.cs', CSADD(BILET, '// TODO: public static int CenaRodzinna(int dorosli, int dzieci)'), CSADD(BILET, 'public static int CenaRodzinna(int dorosli, int dzieci)\n{\n    if (dorosli < 0 || dzieci < 0)\n    {\n        throw new ArgumentOutOfRangeException(nameof(dorosli));\n    }\n    int suma = dorosli * 30 + dzieci * 15;\n    if (dorosli >= 1 && dzieci >= 2)\n    {\n        suma = suma * 80 / 100;\n    }\n    return suma;\n}'), T('Najpierw wyjątek, potem suma; rabat na liczbach całkowitych: <code>suma * 80 / 100</code>.', 'First the exception, then the sum; the discount in integers: <code>suma * 80 / 100</code>.')),
]);
