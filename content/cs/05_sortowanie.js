// Dział 5: Sortowanie i wyszukiwanie
const BABEL = NSC('Algorytmy', c`public static class Sortowania
{
    public static void Babelkowe(int[] t)
    {
        for (int i = 0; i < t.Length - 1; i++)
        {
            for (int j = 0; j < t.Length - 1 - i; j++)
            {
                if (t[j] > t[j + 1])
                {
                    int tmp = t[j];
                    t[j] = t[j + 1];
                    t[j + 1] = tmp;
                }
            }
        }
    }

    public static void PrzezWybieranie(int[] t)
    {
        for (int i = 0; i < t.Length - 1; i++)
        {
            int min = i;
            for (int j = i + 1; j < t.Length; j++)
            {
                if (t[j] < t[min])
                {
                    min = j;
                }
            }
            int tmp = t[i];
            t[i] = t[min];
            t[min] = tmp;
        }
    }
}`);
const QUICK = NSC('Algorytmy', c`public static class Sortowania
{
    public static void Szybkie(int[] t, int lewy, int prawy)
    {
        if (lewy >= prawy)
        {
            return;
        }
        int pivot = t[(lewy + prawy) / 2];
        int i = lewy, j = prawy;
        while (i <= j)
        {
            while (t[i] < pivot) i++;
            while (t[j] > pivot) j--;
            if (i <= j)
            {
                int tmp = t[i];
                t[i] = t[j];
                t[j] = tmp;
                i++;
                j--;
            }
        }
        Szybkie(t, lewy, j);
        Szybkie(t, i, prawy);
    }

    public static bool CzyPosortowana(int[] t)
    {
        for (int k = 0; k < t.Length - 1; k++)
        {
            if (t[k] > t[k + 1])
            {
                return false;
            }
        }
        return true;
    }
}`);
const SZUKAJ = NSC('Algorytmy', c`public static class Wyszukiwanie
{
    // wyszukiwanie liniowe z wartownikiem: dopisujemy szukaną wartość na końcu kopii tablicy
    public static int Liniowe(int[] t, int x)
    {
        int[] z = new int[t.Length + 1];
        for (int k = 0; k < t.Length; k++)
        {
            z[k] = t[k];
        }
        z[t.Length] = x;
        int i = 0;
        while (z[i] != x)
        {
            i++;
        }
        return i < t.Length ? i : -1;
    }

    // wyszukiwanie binarne: tablica MUSI być posortowana rosnąco
    public static int Binarne(int[] t, int x)
    {
        int lewy = 0, prawy = t.Length - 1;
        while (lewy <= prawy)
        {
            int srodek = (lewy + prawy) / 2;
            if (t[srodek] == x)
            {
                return srodek;
            }
            if (t[srodek] < x)
            {
                lewy = srodek + 1;
            }
            else
            {
                prawy = srodek - 1;
            }
        }
        return -1;
    }
}`);
const SO = (src, tests, o) => ({ 'Sortowania.cs': src, 'SortowaniaTests.cs': MST('Algorytmy', 'SortowaniaTests', tests, o) });
const WY = (tests, o) => ({ 'Wyszukiwanie.cs': SZUKAJ, 'WyszukiwanieTests.cs': MST('Algorytmy', 'WyszukiwanieTests', tests, o) });
const SORT_T = (m, inp, exp) => `int[] t = { ${inp} };\nSortowania.${m}(t);\nCollectionAssert.AreEqual(new[] { ${exp} }, t);`;
const QS_T = (inp) => `int[] t = { ${inp} };\nint[] oczekiwana = (int[])t.Clone();\nArray.Sort(oczekiwana);\nSortowania.Szybkie(t, 0, t.Length - 1);\nCollectionAssert.AreEqual(oczekiwana, t);`;

CH({
  id: 'sortowanie',
  icon: { strazak: '📶', fotograf: '🗃️', nauczyciel: '📚' },
  name: { neutral: T('Sortowanie i wyszukiwanie', 'Sorting and searching'), strazak: T('Kolejność wyjazdów i szukanie hydrantu', 'Call-out order and finding the hydrant'), fotograf: T('Porządkowanie zdjęć w albumie', 'Ordering photos in the album'), nauczyciel: T('Lista uczniów i szukanie w dzienniku', 'The class list and searching the register') },
  topic: T('sortowanie bąbelkowe, przez wybieranie, szybkie; wyszukiwanie liniowe z wartownikiem i binarne; CollectionAssert', 'bubble, selection and quick sort; linear search with a sentinel and binary search; CollectionAssert'),
  outcomes: T('Testuje algorytmy sortowania i wyszukiwania na typowych i brzegowych danych, sprawdza całe tablice i własności wyniku.', 'Tests sorting and searching algorithms on typical and edge data, checking whole arrays and properties of the result.'),
  lessons: [
    {
      id: 'cs-babel', title: T('Sortowanie bąbelkowe i przez wybieranie', 'Bubble sort and selection sort'),
      theory: T(`<p>Obie metody sortują tablicę <b>w miejscu</b> (<code>void</code>) – zmieniają przekazaną tablicę. W teście sprawdzasz więc <b>tę samą tablicę</b> po wywołaniu.</p>
${PRE(BABEL)}
<p>Do porównania całych tablic służy <code>CollectionAssert.AreEqual</code> – porównuje element po elemencie. Zwykłe <code>Assert.AreEqual(tablica1, tablica2)</code> sprawdza, czy to <b>ten sam obiekt</b>, więc dwie różne tablice o tej samej zawartości dadzą porażkę!</p>
${PRE(MST('Algorytmy', 'SortowaniaTests', [['Babelkowe_Nieposortowana_SortujeRosnaco', SORT_T('Babelkowe', '5, 2, 9, 1', '1, 2, 5, 9')], ['PrzezWybieranie_Odwrocona_SortujeRosnaco', SORT_T('PrzezWybieranie', '4, 3, 2, 1', '1, 2, 3, 4')]]))}
${TABLE(['dane testowe', 'po co'], [
  ['zwykła nieposortowana', 'typowe działanie'],
  ['odwrócona (malejąca)', 'najwięcej zamian – wykrywa za krótkie pętle'],
  ['już posortowana', 'algorytm nie może jej popsuć'],
  ['z powtórzeniami, ujemne, pusta, 1 element', 'przypadki brzegowe'],
])}`,
      `<p>Both methods sort the array <b>in place</b> (<code>void</code>) – they change the array passed in. So in the test you check <b>the same array</b> after the call.</p>
${PRE(BABEL)}
<p>To compare whole arrays use <code>CollectionAssert.AreEqual</code> – it compares element by element. A plain <code>Assert.AreEqual(array1, array2)</code> checks whether they are <b>the same object</b>, so two different arrays with the same contents fail!</p>
${PRE(MST('Algorytmy', 'SortowaniaTests', [['Babelkowe_Nieposortowana_SortujeRosnaco', SORT_T('Babelkowe', '5, 2, 9, 1', '1, 2, 5, 9')], ['PrzezWybieranie_Odwrocona_SortujeRosnaco', SORT_T('PrzezWybieranie', '4, 3, 2, 1', '1, 2, 3, 4')]]))}
${TABLE(['test data', 'why'], [
  ['an ordinary unsorted array', 'typical behaviour'],
  ['reversed (descending)', 'the most swaps – catches loops that are too short'],
  ['already sorted', 'the algorithm must not break it'],
  ['duplicates, negatives, empty, 1 element', 'edge cases'],
])}`),
      ex: [
        EX(SO(BABEL, [['Babelkowe_Nieposortowana_SortujeRosnaco', SORT_T('Babelkowe', '5, 2, 9, 1', '1, 2, 5, 9')], ['PrzezWybieranie_Odwrocona_SortujeRosnaco', SORT_T('PrzezWybieranie', '4, 3, 2, 1', '1, 2, 3, 4')], ['Babelkowe_ZwyklyAreEqual', 'int[] t = { 2, 1 };\nSortowania.Babelkowe(t);\nAssert.AreEqual(new[] { 1, 2 }, t);']]), T('Ostatni test jest czerwony mimo dobrej zawartości – <code>Assert.AreEqual</code> porównuje referencje tablic.', 'The last test is red despite the right contents – <code>Assert.AreEqual</code> compares array references.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Gdzie po pierwszym przebiegu sortowania bąbelkowego (rosnąco) trafia największy element?', 'Where does the largest element end up after the first pass of bubble sort (ascending)?'), [T('na koniec tablicy', 'at the end of the array'), T('na początek tablicy', 'at the start of the array'), T('na środek', 'in the middle'), T('zostaje na miejscu', 'it stays in place')], T('Największy element „wypływa” jak bąbelek na sam koniec.', 'The largest element “bubbles up” to the very end.')),
        QZ(1, T('Co robi jeden krok sortowania przez wybieranie?', 'What does one step of selection sort do?'), [T('szuka minimum w nieposortowanej części i zamienia je z pozycją i', 'finds the minimum in the unsorted part and swaps it to position i'), T('zamienia sąsiednie elementy', 'swaps neighbouring elements'), T('dzieli tablicę na pół', 'splits the array in half'), T('wstawia element na koniec', 'appends an element at the end')], T('Wybieranie = wybierz najmniejszy i postaw na początku nieposortowanej części.', 'Selection = select the smallest and put it at the start of the unsorted part.')),
        QZ(1, T('Metoda <code>void Babelkowe(int[] t)</code> nic nie zwraca. Co sprawdzasz w teście?', '<code>void Babelkowe(int[] t)</code> returns nothing. What do you check in the test?'), [T('tablicę t po wywołaniu metody', 'the array t after calling the method'), T('wartość zwróconą przez metodę', 'the value returned by the method'), T('nic – metod void się nie testuje', 'nothing – void methods are not tested'), T('liczbę zamian', 'the number of swaps')], T('Sortowanie w miejscu zmienia przekazaną tablicę – to ją porównujesz z oczekiwaną.', 'In-place sorting changes the array passed in – that is what you compare with the expected one.')),
        FILL(1, T('Uzupełnij asercję porównującą tablice element po elemencie.', 'Complete the assertion comparing arrays element by element.'), SO(BABEL, [['Babelkowe_TrzyLiczby', 'int[] t = { 3, 1, 2 };\nSortowania.Babelkowe(t);\nCollectionAssert.___(new[] { 1, 2, 3 }, t);']]), ['AreEqual'], T('<code>CollectionAssert.AreEqual(oczekiwana, t);</code>', '<code>CollectionAssert.AreEqual(expected, t);</code>')),
        FILL(1, T('Uzupełnij znak porównania w sortowaniu bąbelkowym (rosnąco).', 'Complete the comparison sign in bubble sort (ascending).'), { 'Sortowania.cs': BABEL.replace('if (t[j] > t[j + 1])', 'if (t[j] ___ t[j + 1])'), 'SortowaniaTests.cs': MST('Algorytmy', 'SortowaniaTests', [['Babelkowe_Sortuje', SORT_T('Babelkowe', '5, 2, 9, 1', '1, 2, 5, 9')]]) }, [['>', '>=']], T('Zamieniamy, gdy lewy jest większy: <code>t[j] &gt; t[j + 1]</code>.', 'Swap when the left one is bigger: <code>t[j] &gt; t[j + 1]</code>.')),
        RES(2, SO(BABEL, [['Babelkowe_Zwykla', SORT_T('Babelkowe', '3, 1, 2', '1, 2, 3')], ['Babelkowe_Powtorzenia', SORT_T('Babelkowe', '2, 1, 2, 1', '1, 1, 2, 2')], ['Babelkowe_Ujemne', SORT_T('Babelkowe', '0, -5, 3', '-5, 0, 3')], ['Babelkowe_Malejaco', SORT_T('Babelkowe', '1, 2, 3', '3, 2, 1')]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Metoda sortuje rosnąco – oczekiwanie kolejności malejącej jest złe.', 'The method sorts ascending – expecting descending order is wrong.')),
        WHICH(2, SO(BABEL, [['Wybieranie_CollectionAssert', 'int[] t = { 2, 1 };\nSortowania.PrzezWybieranie(t);\nCollectionAssert.AreEqual(new[] { 1, 2 }, t);'], ['Wybieranie_AssertAreEqual', 'int[] t = { 2, 1 };\nSortowania.PrzezWybieranie(t);\nAssert.AreEqual(new[] { 1, 2 }, t);'], ['Wybieranie_Elementy', 'int[] t = { 2, 1 };\nSortowania.PrzezWybieranie(t);\nAssert.AreEqual(1, t[0]);\nAssert.AreEqual(2, t[1]);']]), ['Wybieranie_AssertAreEqual', '—', 'Wybieranie_CollectionAssert', 'Wybieranie_AssertAreEqual, Wybieranie_Elementy'], T('<code>Assert.AreEqual</code> na dwóch różnych tablicach porównuje referencje – zawsze porażka. Porównanie pojedynczych elementów działa.', '<code>Assert.AreEqual</code> on two different arrays compares references – always a failure. Comparing single elements works.')),
        BUG(2, { 'Sortowania.cs': BABEL.replace('if (t[j] < t[min])', 'if (t[j] > t[min])'), 'SortowaniaTests.cs': MST('Algorytmy', 'SortowaniaTests', [['PrzezWybieranie_Sortuje', SORT_T('PrzezWybieranie', '4, 1, 3, 2', '1, 2, 3, 4')]]) }, 'if (t[j] > t[min])', 'if (t[j] < t[min])', T('Szukamy minimum, więc nowy kandydat musi być <b>mniejszy</b>. Z <code>&gt;</code> tablica sortuje się malejąco.', 'We look for the minimum, so a new candidate must be <b>smaller</b>. With <code>&gt;</code> the array is sorted descending.'), { file: 'Sortowania.cs', noerr: true }),
        TESTS(2, T('Napisz testy metody <code>Babelkowe</code>, które wykryją każdą błędną wersję. Pomyśl o tablicy odwróconej.', 'Write <code>Babelkowe</code> tests that catch every buggy version. Think of a reversed array.'),
          { 'Sortowania.cs': BABEL }, 'SortowaniaTests.cs', MST('Algorytmy', 'SortowaniaTests', [['Babelkowe_Test', '']]),
          MST('Algorytmy', 'SortowaniaTests', [['Babelkowe_Odwrocona_SortujeRosnaco', SORT_T('Babelkowe', '5, 4, 3, 2, 1', '1, 2, 3, 4, 5')]]),
          [[T('pomija ostatnią parę', 'skips the last pair'), 'j < t.Length - 1 - i', 'j < t.Length - 2 - i'], [T('sortuje malejąco', 'sorts descending'), 't[j] > t[j + 1]', 't[j] < t[j + 1]'], [T('tylko jeden przebieg', 'only one pass'), 'for (int i = 0; i < t.Length - 1; i++)', 'for (int i = 0; i < 1; i++)']],
          T('Odwrócona tablica, np. {5, 4, 3, 2, 1}, i <code>CollectionAssert.AreEqual(new[] { 1, 2, 3, 4, 5 }, t);</code>', 'A reversed array, e.g. {5, 4, 3, 2, 1}, and <code>CollectionAssert.AreEqual(new[] { 1, 2, 3, 4, 5 }, t);</code>')),
        FILL(2, T('Uzupełnij oczekiwaną tablicę po sortowaniu.', 'Complete the expected array after sorting.'), SO(BABEL, [['Babelkowe_Trzy', 'int[] t = { 4, 1, 3 };\nSortowania.Babelkowe(t);\nCollectionAssert.AreEqual(new[] { ___ }, t);']]), [['1, 3, 4', '1,3,4']], T('Rosnąco: 1, 3, 4.', 'Ascending: 1, 3, 4.')),
        IMPL(3, T('Napisz <code>PrzezWybieranie(int[] t)</code> – sortowanie przez wybieranie (rosnąco, w miejscu).', 'Write <code>PrzezWybieranie(int[] t)</code> – selection sort (ascending, in place).'),
          { 'SortowaniaTests.cs': MST('Algorytmy', 'SortowaniaTests', [['Wybieranie_Zwykla', SORT_T('PrzezWybieranie', '4, 1, 3, 2', '1, 2, 3, 4')], ['Wybieranie_Powtorzenia', SORT_T('PrzezWybieranie', '2, 2, 1, 1', '1, 1, 2, 2')], ['Wybieranie_Ujemne', SORT_T('PrzezWybieranie', '0, -3, 7, -1', '-3, -1, 0, 7')], ['Wybieranie_Pusta', 'int[] t = { };\nSortowania.PrzezWybieranie(t);\nAssert.AreEqual(0, t.Length);']]) }, 'Sortowania.cs',
          NSC('Algorytmy', 'public static class Sortowania\n{\n    public static void PrzezWybieranie(int[] t)\n    {\n    }\n}'),
          NSC('Algorytmy', 'public static class Sortowania\n{\n    public static void PrzezWybieranie(int[] t)\n    {\n        for (int i = 0; i < t.Length - 1; i++)\n        {\n            int min = i;\n            for (int j = i + 1; j < t.Length; j++)\n            {\n                if (t[j] < t[min])\n                {\n                    min = j;\n                }\n            }\n            int tmp = t[i];\n            t[i] = t[min];\n            t[min] = tmp;\n        }\n    }\n}'),
          T('Dla każdego i: znajdź indeks minimum w części od i do końca, potem zamień <code>t[i]</code> z <code>t[min]</code>.', 'For each i: find the index of the minimum from i to the end, then swap <code>t[i]</code> with <code>t[min]</code>.')),
        TESTS(3, T('Napisz testy <code>PrzezWybieranie</code>, które wykryją każdą błędną wersję.', 'Write <code>PrzezWybieranie</code> tests that catch every buggy version.'),
          { 'Sortowania.cs': BABEL }, 'SortowaniaTests.cs', MST('Algorytmy', 'SortowaniaTests', []),
          MST('Algorytmy', 'SortowaniaTests', [['Wybieranie_Odwrocona', SORT_T('PrzezWybieranie', '4, 3, 2, 1', '1, 2, 3, 4')], ['Wybieranie_Mieszana', SORT_T('PrzezWybieranie', '3, 1, 4, 2', '1, 2, 3, 4')]]),
          [[T('minimum zawsze od indeksu 0', 'minimum always from index 0'), 'int min = i;', 'int min = 0;'], [T('pomija element tuż za i', 'skips the element right after i'), 'int j = i + 1', 'int j = i + 2'], [T('zamiana gubi element', 'the swap loses an element'), 't[min] = tmp;', 't[min] = t[i];']],
          T('Sprawdź kilka różnych tablic, np. odwróconą i mieszaną, porównując całość <code>CollectionAssert.AreEqual</code>.', 'Check a few different arrays, e.g. reversed and mixed, comparing the whole with <code>CollectionAssert.AreEqual</code>.'), { min: 1 }),
        QZ(3, T('Który zestaw danych najlepiej sprawdza algorytm sortowania?', 'Which data set best checks a sorting algorithm?'), [T('pusta, 1 element, posortowana, odwrócona, z powtórzeniami i ujemnymi', 'empty, 1 element, sorted, reversed, with duplicates and negatives'), T('jedna losowa tablica', 'one random array'), T('tylko już posortowana', 'only an already sorted one'), T('tablica 1000 jednakowych liczb', 'an array of 1000 equal numbers')], T('Różne kształty danych wykrywają różne błędy (za krótkie pętle, złe porównania, zgubione elementy).', 'Different data shapes catch different bugs (loops too short, wrong comparisons, lost elements).')),
      ],
    },
    {
      id: 'cs-quick', title: T('Sortowanie szybkie i testy własności', 'Quicksort and property tests'),
      theory: T(`<p>Sortowanie szybkie wybiera <b>pivot</b> (element środkowy), przerzuca mniejsze na lewo, większe na prawo i rekurencyjnie sortuje obie części.</p>
${PRE(QUICK)}
<p>Zamiast wypisywać oczekiwaną tablicę ręcznie, możesz sprawdzić <b>własności</b> wyniku albo porównać z <b>wyrocznią</b> – zaufaną implementacją (<code>Array.Sort</code>):</p>
${TABLE(['własność', 'jak sprawdzić'], [
  ['wynik jest posortowany', '<code>Assert.IsTrue(Sortowania.CzyPosortowana(t))</code>'],
  ['te same elementy (nic nie zginęło)', '<code>CollectionAssert.AreEquivalent(kopia, t)</code> – kolejność bez znaczenia'],
  ['zgodność z wyrocznią', '<code>Array.Sort(oczekiwana)</code>, potem <code>CollectionAssert.AreEqual(oczekiwana, t)</code>'],
])}
${PRE(MST('Algorytmy', 'SortowaniaTests', [['Szybkie_ZgodneZArraySort', QS_T('7, -2, 9, 0, 7, 3')], ['Szybkie_WynikPosortowany', 'int[] t = { 5, 1, 4, 2, 3 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nAssert.IsTrue(Sortowania.CzyPosortowana(t));']]))}
${TIP('<code>(int[])t.Clone()</code> robi kopię tablicy – sortujesz oryginał, a kopia zostaje do porównania.')}`,
      `<p>Quicksort picks a <b>pivot</b> (the middle element), moves smaller ones to the left, bigger ones to the right and recursively sorts both parts.</p>
${PRE(QUICK)}
<p>Instead of writing the expected array by hand, you can check <b>properties</b> of the result or compare with an <b>oracle</b> – a trusted implementation (<code>Array.Sort</code>):</p>
${TABLE(['property', 'how to check'], [
  ['the result is sorted', '<code>Assert.IsTrue(Sortowania.CzyPosortowana(t))</code>'],
  ['the same elements (nothing lost)', '<code>CollectionAssert.AreEquivalent(copy, t)</code> – order does not matter'],
  ['agreement with the oracle', '<code>Array.Sort(expected)</code>, then <code>CollectionAssert.AreEqual(expected, t)</code>'],
])}
${PRE(MST('Algorytmy', 'SortowaniaTests', [['Szybkie_ZgodneZArraySort', QS_T('7, -2, 9, 0, 7, 3')], ['Szybkie_WynikPosortowany', 'int[] t = { 5, 1, 4, 2, 3 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nAssert.IsTrue(Sortowania.CzyPosortowana(t));']]))}
${TIP('<code>(int[])t.Clone()</code> copies the array – you sort the original and keep the copy for comparison.')}`),
      ex: [
        EX(SO(QUICK, [['Szybkie_ZgodneZArraySort', QS_T('7, -2, 9, 0, 7, 3')], ['Szybkie_WynikPosortowany', 'int[] t = { 5, 1, 4, 2, 3 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nAssert.IsTrue(Sortowania.CzyPosortowana(t));'], ['Szybkie_TeSameElementy', 'int[] t = { 3, 3, 1 };\nint[] kopia = (int[])t.Clone();\nSortowania.Szybkie(t, 0, t.Length - 1);\nCollectionAssert.AreEquivalent(kopia, t);']]), T('Trzy testy własności: zgodność z <code>Array.Sort</code>, kolejność i komplet elementów.', 'Three property tests: agreement with <code>Array.Sort</code>, order and the complete set of elements.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Czym jest pivot w sortowaniu szybkim?', 'What is the pivot in quicksort?'), [T('elementem, względem którego dzielimy tablicę na mniejsze i większe', 'the element used to split the array into smaller and bigger parts'), T('największym elementem tablicy', 'the largest element of the array'), T('licznikiem zamian', 'a swap counter'), T('kopią tablicy', 'a copy of the array')], T('Na lewo od pivota trafiają mniejsze, na prawo – większe.', 'Smaller elements go left of the pivot, bigger ones go right.')),
        QZ(1, T('Kiedy tablica jest posortowana rosnąco?', 'When is an array sorted ascending?'), [T('gdy każdy element jest ≤ następnemu', 'when each element is ≤ the next one'), T('gdy pierwszy jest najmniejszy', 'when the first is the smallest'), T('gdy ostatni jest największy', 'when the last is the largest'), T('gdy nie ma powtórzeń', 'when there are no duplicates')], T('Sprawdzamy wszystkie sąsiednie pary: <code>t[k] &lt;= t[k + 1]</code>.', 'We check all neighbouring pairs: <code>t[k] &lt;= t[k + 1]</code>.')),
        QZ(1, T('Po co w teście porównywać wynik z <code>Array.Sort</code>?', 'Why compare the result with <code>Array.Sort</code> in a test?'), [T('to zaufana „wyrocznia” – nie trzeba ręcznie liczyć oczekiwanej tablicy', 'it is a trusted “oracle” – no need to work out the expected array by hand'), T('bo Array.Sort jest szybsze', 'because Array.Sort is faster'), T('żeby test zawsze przechodził', 'so the test always passes'), T('bo MSTest tego wymaga', 'because MSTest requires it')], T('Wyrocznia daje poprawny wynik dla dowolnych danych.', 'An oracle gives the correct result for any data.')),
        FILL(1, T('Uzupełnij asercję: te same elementy, kolejność bez znaczenia.', 'Complete the assertion: the same elements, order does not matter.'), SO(QUICK, [['Szybkie_TeSameElementy', 'int[] t = { 3, 1, 2 };\nint[] kopia = (int[])t.Clone();\nSortowania.Szybkie(t, 0, t.Length - 1);\nCollectionAssert.___(kopia, t);']]), ['AreEquivalent'], T('<code>AreEquivalent</code> – te same elementy w dowolnej kolejności.', '<code>AreEquivalent</code> – the same elements in any order.')),
        FILL(1, T('Uzupełnij wywołanie – sortujemy całą tablicę.', 'Complete the call – sort the whole array.'), SO(QUICK, [['Szybkie_Cala', 'int[] t = { 3, 1, 2 };\nSortowania.Szybkie(t, 0, t.Length ___ 1);\nCollectionAssert.AreEqual(new[] { 1, 2, 3 }, t);']]), ['-'], T('Ostatni indeks to <code>t.Length - 1</code>.', 'The last index is <code>t.Length - 1</code>.')),
        RES(2, SO(QUICK, [['Szybkie_Zwykla', QS_T('9, 4, 7, 1')], ['Szybkie_Pusta', QS_T('')], ['Szybkie_Jeden', QS_T('42')], ['Szybkie_Rowne', QS_T('5, 5, 5')]]), [[4, 0], [3, 1], [2, 2], [0, 4]], T('Wszystkie przechodzą – także pusta tablica (<code>Szybkie(t, 0, -1)</code> od razu kończy) i same równe elementy.', 'All pass – including the empty array (<code>Szybkie(t, 0, -1)</code> returns at once) and all-equal elements.')),
        WHICH(2, SO(QUICK, [['Kolejnosc_AreEqual', 'int[] t = { 3, 1, 2 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nCollectionAssert.AreEqual(new[] { 3, 1, 2 }, t);'], ['Elementy_AreEquivalent', 'int[] t = { 3, 1, 2 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nCollectionAssert.AreEquivalent(new[] { 3, 1, 2 }, t);'], ['Posortowana_IsTrue', 'int[] t = { 3, 1, 2 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nAssert.IsTrue(Sortowania.CzyPosortowana(t));']]), ['Kolejnosc_AreEqual', 'Elementy_AreEquivalent', '—', 'Elementy_AreEquivalent, Kolejnosc_AreEqual'], T('Po sortowaniu kolejność to 1, 2, 3 – <code>AreEqual</code> z {3, 1, 2} nie przejdzie, a <code>AreEquivalent</code> (bez kolejności) tak.', 'After sorting the order is 1, 2, 3 – <code>AreEqual</code> with {3, 1, 2} fails, while <code>AreEquivalent</code> (order ignored) passes.')),
        BUG(2, SO(QUICK, [['Szybkie_Posortowana', 'int[] t = { 4, 2, 3, 1 };\nSortowania.Szybkie(t, 0, t.Length - 1);\nAssert.IsTrue(CzyRosnaco(t));']], { extra: 'private static bool CzyRosnaco(int[] t)\n{\n    for (int k = 0; k < t.Length; k++)\n    {\n        if (t[k] > t[k + 1])\n        {\n            return false;\n        }\n    }\n    return true;\n}' }), 'for (int k = 0; k < t.Length; k++)', 'for (int k = 0; k < t.Length - 1; k++)', T('Pomocnicza metoda w teście sięga do <code>t[k + 1]</code> także dla ostatniego k – <code>IndexOutOfRangeException</code>. Pętla musi kończyć się na <code>t.Length - 1</code>.', 'The helper in the test reaches <code>t[k + 1]</code> also for the last k – <code>IndexOutOfRangeException</code>. The loop must stop at <code>t.Length - 1</code>.'), { cause: true }),
        TESTS(2, T('Napisz test <code>Szybkie</code> porównujący wynik z wyrocznią <code>Array.Sort</code>.', 'Write a <code>Szybkie</code> test comparing the result with the <code>Array.Sort</code> oracle.'),
          { 'Sortowania.cs': QUICK }, 'SortowaniaTests.cs', MST('Algorytmy', 'SortowaniaTests', [['Szybkie_ZgodneZArraySort', 'int[] t = { 8, 3, 5, 1, 9, 2 };\n']]),
          MST('Algorytmy', 'SortowaniaTests', [['Szybkie_ZgodneZArraySort', QS_T('8, 3, 5, 1, 9, 2')]]),
          [[T('brak sortowania prawej części', 'the right part is not sorted'), 'Szybkie(t, i, prawy);', ';'], [T('brak sortowania lewej części', 'the left part is not sorted'), 'Szybkie(t, lewy, j);', ';'], [T('zamiana gubi element', 'the swap loses an element'), 't[j] = tmp;', ';']],
          T('Kopia: <code>int[] oczekiwana = (int[])t.Clone(); Array.Sort(oczekiwana);</code>, potem <code>Sortowania.Szybkie(t, 0, t.Length - 1);</code> i <code>CollectionAssert.AreEqual(oczekiwana, t);</code>', 'Copy: <code>int[] oczekiwana = (int[])t.Clone(); Array.Sort(oczekiwana);</code>, then <code>Sortowania.Szybkie(t, 0, t.Length - 1);</code> and <code>CollectionAssert.AreEqual(oczekiwana, t);</code>'),
          { need: [['Array\\.Sort', 'Użyj wyroczni Array.Sort.', 'Use the Array.Sort oracle.']] }),
        FILL(2, T('Uzupełnij wywołanie wyroczni.', 'Complete the oracle call.'), SO(QUICK, [['Szybkie_Wyrocznia', 'int[] t = { 5, 3, 8 };\nint[] oczekiwana = (int[])t.Clone();\nArray.___(oczekiwana);\nSortowania.Szybkie(t, 0, t.Length - 1);\nCollectionAssert.AreEqual(oczekiwana, t);']]), ['Sort'], T('<code>Array.Sort(oczekiwana);</code> sortuje kopię wbudowaną metodą .NET.', '<code>Array.Sort(oczekiwana);</code> sorts the copy with the built-in .NET method.')),
        IMPL(3, T('Napisz metodę <code>CzyPosortowana(int[] t)</code> – zwraca <code>true</code>, gdy tablica jest posortowana rosnąco (pusta i jednoelementowa też są).', 'Write <code>CzyPosortowana(int[] t)</code> – returns <code>true</code> when the array is sorted ascending (empty and one-element arrays are too).'),
          { 'SortowaniaTests.cs': MST('Algorytmy', 'SortowaniaTests', [['Posortowana_Rosnaca', 'Assert.IsTrue(Sortowania.CzyPosortowana(new[] { 1, 2, 2, 5 }));'], ['Posortowana_ZlaPara', 'Assert.IsFalse(Sortowania.CzyPosortowana(new[] { 1, 3, 2 }));'], ['Posortowana_ZlyKoniec', 'Assert.IsFalse(Sortowania.CzyPosortowana(new[] { 1, 2, 3, 0 }));'], ['Posortowana_Pusta', 'Assert.IsTrue(Sortowania.CzyPosortowana(new int[0]));']]) }, 'Sortowania.cs',
          NSC('Algorytmy', 'public static class Sortowania\n{\n    public static bool CzyPosortowana(int[] t)\n    {\n        return true;\n    }\n}'),
          NSC('Algorytmy', 'public static class Sortowania\n{\n    public static bool CzyPosortowana(int[] t)\n    {\n        for (int k = 0; k < t.Length - 1; k++)\n        {\n            if (t[k] > t[k + 1])\n            {\n                return false;\n            }\n        }\n        return true;\n    }\n}'),
          T('Pętla po parach sąsiadów do <code>t.Length - 1</code>; jeśli <code>t[k] &gt; t[k + 1]</code>, zwróć <code>false</code>. Po pętli <code>true</code>.', 'Loop over neighbouring pairs up to <code>t.Length - 1</code>; if <code>t[k] &gt; t[k + 1]</code>, return <code>false</code>. After the loop return <code>true</code>.')),
        TESTS(3, T('Napisz testy <code>Szybkie</code> na <b>kilku</b> tablicach (np. z powtórzeniami, ujemnymi, odwróconą), które wykryją każdą błędną wersję.', 'Write <code>Szybkie</code> tests on <b>several</b> arrays (e.g. with duplicates, negatives, reversed) that catch every buggy version.'),
          { 'Sortowania.cs': QUICK }, 'SortowaniaTests.cs', MST('Algorytmy', 'SortowaniaTests', []),
          MST('Algorytmy', 'SortowaniaTests', [['Szybkie_Powtorzenia', QS_T('4, 1, 4, 2, 1')], ['Szybkie_Ujemne', QS_T('-3, 8, -10, 0')], ['Szybkie_Przeplatana', QS_T('1, 9, 2, 8, 3, 7')]]),
          [[T('brak sortowania prawej części', 'the right part is not sorted'), 'Szybkie(t, i, prawy);', ';'], [T('brak sortowania lewej części', 'the left part is not sorted'), 'Szybkie(t, lewy, j);', ';'], [T('zamiana gubi element', 'the swap loses an element'), 't[i] = t[j];', ';']],
          T('Każda tablica w osobnym teście z wyrocznią <code>Array.Sort</code>. Weź też tablicę „przeplataną”, np. {1, 9, 2, 8, 3, 7} – po pierwszym podziale jej prawa część nie jest jeszcze posortowana.', 'Each array in its own test with the <code>Array.Sort</code> oracle. Also take an “interleaved” array, e.g. {1, 9, 2, 8, 3, 7} – after the first split its right part is not sorted yet.'), { min: 2 }),
        QZ(3, T('Który błąd łatwiej wykryje test własności „te same elementy” (<code>AreEquivalent</code>) niż sprawdzenie samej kolejności?', 'Which bug does the “same elements” property test (<code>AreEquivalent</code>) catch that an order-only check misses?'), [T('zgubienie lub zdublowanie elementu przy zamianie', 'losing or duplicating an element during a swap'), T('sortowanie malejące', 'sorting descending'), T('zbyt wolne działanie', 'running too slowly'), T('brak komentarzy', 'missing comments')], T('Tablica {1, 1, 1} jest „posortowana”, choć powinna być {1, 2, 3} – tylko porównanie elementów to wyłapie.', 'The array {1, 1, 1} is “sorted” although it should be {1, 2, 3} – only comparing elements catches it.')),
      ],
    },
    {
      id: 'cs-szukaj', title: T('Wyszukiwanie: liniowe z wartownikiem i binarne', 'Searching: linear with a sentinel and binary'),
      theory: T(`<p>Obie metody zwracają <b>indeks</b> znalezionego elementu albo <b>-1</b>, gdy go nie ma.</p>
${PRE(SZUKAJ)}
${TABLE(['metoda', 'wymaganie', 'liczba porównań (n elementów)'], [
  ['liniowe', 'brak – działa na dowolnej tablicy', 'do n'],
  ['liniowe z wartownikiem', 'kopia o 1 dłuższa; pętla nie sprawdza końca tablicy', 'do n + 1, ale prostszy warunek'],
  ['binarne', 'tablica <b>posortowana</b> rosnąco', 'ok. log₂ n (dla 1000 – ok. 10)'],
])}
${TABLE(['przypadek testowy', 'przykład dla {1, 3, 5, 7}'], [
  ['pierwszy / ostatni / środkowy', '1 → 0, 7 → 3, 5 → 2'],
  ['brak: mniejszy od wszystkich / większy / pomiędzy', '0, 8, 4 → -1'],
  ['pusta tablica, jeden element', '<code>new int[0]</code> → -1'],
])}`,
      `<p>Both methods return the <b>index</b> of the found element or <b>-1</b> when it is missing.</p>
${PRE(SZUKAJ)}
${TABLE(['method', 'requirement', 'comparisons (n elements)'], [
  ['linear', 'none – works on any array', 'up to n'],
  ['linear with a sentinel', 'a copy 1 longer; the loop does not check the array end', 'up to n + 1, but a simpler condition'],
  ['binary', 'the array <b>sorted</b> ascending', 'about log₂ n (for 1000 – about 10)'],
])}
${TABLE(['test case', 'example for {1, 3, 5, 7}'], [
  ['first / last / middle', '1 → 0, 7 → 3, 5 → 2'],
  ['missing: below all / above / between', '0, 8, 4 → -1'],
  ['empty array, one element', '<code>new int[0]</code> → -1'],
])}`),
      ex: [
        EX(WY([['Binarne_Ostatni_Zwraca3', 'Assert.AreEqual(3, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 7));'], ['Binarne_Brak_ZwracaMinus1', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 4));'], ['Liniowe_Pierwszy_Zwraca0', 'Assert.AreEqual(0, Wyszukiwanie.Liniowe(new[] { 8, 2, 8 }, 8));'], ['Liniowe_Brak_ZwracaMinus1', 'Assert.AreEqual(-1, Wyszukiwanie.Liniowe(new[] { 8, 2, 8 }, 5));']]), T('Wyszukiwanie liniowe zwraca <b>pierwsze</b> wystąpienie (8 → indeks 0).', 'Linear search returns the <b>first</b> occurrence (8 → index 0).'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwracają metody wyszukiwania, gdy elementu nie ma w tablicy?', 'What do the search methods return when the element is not in the array?'), ['-1', '0', 't.Length', 'null'], T('-1 nie jest poprawnym indeksem, więc oznacza „brak”.', '-1 is not a valid index, so it means “not found”.')),
        QZ(1, T('Jaki warunek musi spełniać tablica dla wyszukiwania binarnego?', 'What must the array satisfy for binary search?'), [T('musi być posortowana', 'it must be sorted'), T('nie może mieć powtórzeń', 'it must have no duplicates'), T('musi mieć parzystą długość', 'it must have an even length'), T('musi zawierać szukany element', 'it must contain the searched element')], T('Binarne odrzuca połowę tablicy na podstawie porównania – to ma sens tylko w posortowanej.', 'Binary search discards half the array based on a comparison – that only makes sense when sorted.')),
        QZ(1, T('Po co jest wartownik w wyszukiwaniu liniowym?', 'What is the sentinel for in linear search?'), [T('pętla zawsze znajdzie element, więc nie trzeba w niej sprawdzać końca tablicy', 'the loop always finds the element, so it need not check the array end'), T('żeby tablica była posortowana', 'to keep the array sorted'), T('żeby zwracać -1', 'to return -1'), T('żeby szukać od końca', 'to search from the end')], T('Szukana wartość dopisana na końcu kopii zatrzyma pętlę <code>while (z[i] != x)</code>.', 'The searched value appended at the end of the copy stops the <code>while (z[i] != x)</code> loop.')),
        FILL(1, T('Uzupełnij oczekiwany wynik – liczby 4 nie ma w tablicy.', 'Complete the expected result – 4 is not in the array.'), WY([['Binarne_Brak', 'Assert.AreEqual(___, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 4));']]), ['-1'], T('Brak elementu → -1.', 'Missing element → -1.')),
        FILL(1, T('Uzupełnij oczekiwany indeks liczby 7.', 'Complete the expected index of 7.'), WY([['Binarne_Siodemka', 'Assert.AreEqual(___, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 7));']]), ['3'], T('Indeksy liczymy od 0: 1→0, 3→1, 5→2, 7→3.', 'Indexes start at 0: 1→0, 3→1, 5→2, 7→3.')),
        RES(2, WY([['Binarne_Pierwszy', 'Assert.AreEqual(0, Wyszukiwanie.Binarne(new[] { 2, 4, 6, 8 }, 2));'], ['Binarne_Szostka', 'Assert.AreEqual(3, Wyszukiwanie.Binarne(new[] { 2, 4, 6, 8 }, 6));'], ['Binarne_Brak', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new[] { 2, 4, 6, 8 }, 5));'], ['Binarne_Pusta', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new int[0], 5));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('6 ma indeks 2 (liczymy od zera), nie 3.', '6 has index 2 (counting from zero), not 3.')),
        WHICH(2, WY([['Liniowe_Powtorzenia', 'Assert.AreEqual(2, Wyszukiwanie.Liniowe(new[] { 5, 1, 5 }, 5));'], ['Liniowe_Ostatni', 'Assert.AreEqual(2, Wyszukiwanie.Liniowe(new[] { 5, 1, 9 }, 9));'], ['Liniowe_Pusta', 'Assert.AreEqual(-1, Wyszukiwanie.Liniowe(new int[0], 9));']]), ['Liniowe_Powtorzenia', 'Liniowe_Ostatni', '—', 'Liniowe_Ostatni, Liniowe_Pusta'], T('Liniowe zwraca <b>pierwsze</b> wystąpienie – dla {5, 1, 5} to indeks 0.', 'Linear search returns the <b>first</b> occurrence – for {5, 1, 5} that is index 0.')),
        BUG(2, { 'Wyszukiwanie.cs': SZUKAJ.replace('while (lewy <= prawy)', 'while (lewy < prawy)'), 'WyszukiwanieTests.cs': MST('Algorytmy', 'WyszukiwanieTests', [['Binarne_Ostatni', 'Assert.AreEqual(3, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 7));'], ['Binarne_Srodek', 'Assert.AreEqual(1, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 3));']]) }, 'while (lewy < prawy)', 'while (lewy <= prawy)', T('Gdy zostaje jeden kandydat (<code>lewy == prawy</code>), pętla musi go jeszcze sprawdzić.', 'When one candidate is left (<code>lewy == prawy</code>), the loop must still check it.'), { file: 'Wyszukiwanie.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Binarne</code>, które wykryją każdą błędną wersję.', 'Write <code>Binarne</code> tests that catch every buggy version.'),
          { 'Wyszukiwanie.cs': SZUKAJ }, 'WyszukiwanieTests.cs', MST('Algorytmy', 'WyszukiwanieTests', []),
          MST('Algorytmy', 'WyszukiwanieTests', [['Binarne_Ostatni_Zwraca3', 'Assert.AreEqual(3, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 7));'], ['Binarne_Piatka_Zwraca2', 'Assert.AreEqual(2, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 5));'], ['Binarne_Brak_ZwracaMinus1', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 4));']]),
          [[T('nie sprawdza ostatniego kandydata', 'does not check the last candidate'), 'while (lewy <= prawy)', 'while (lewy < prawy)'], [T('przeskakuje o 2', 'jumps by 2'), 'lewy = srodek + 1;', 'lewy = srodek + 2;'], [T('brak zwraca 0', 'missing returns 0'), 'return -1;', 'return 0;']],
          T('Szukaj kilku różnych elementów (np. 5 i 7 w {1, 3, 5, 7}) i elementu, którego nie ma.', 'Search for several different elements (e.g. 5 and 7 in {1, 3, 5, 7}) and for one that is missing.'), { min: 2 }),
        TESTS(2, T('Napisz testy <code>Liniowe</code>, które wykryją każdą błędną wersję.', 'Write <code>Liniowe</code> tests that catch every buggy version.'),
          { 'Wyszukiwanie.cs': SZUKAJ }, 'WyszukiwanieTests.cs', MST('Algorytmy', 'WyszukiwanieTests', []),
          MST('Algorytmy', 'WyszukiwanieTests', [['Liniowe_Pierwszy', 'Assert.AreEqual(0, Wyszukiwanie.Liniowe(new[] { 4, 9, 2 }, 4));'], ['Liniowe_Znaleziony', 'Assert.AreEqual(1, Wyszukiwanie.Liniowe(new[] { 4, 9, 2 }, 9));'], ['Liniowe_Brak', 'Assert.AreEqual(-1, Wyszukiwanie.Liniowe(new[] { 4, 9, 2 }, 7));']]),
          [[T('brak zwraca długość tablicy', 'missing returns the array length'), 'return i < t.Length ? i : -1;', 'return i;'], [T('zły wartownik', 'wrong sentinel'), 'z[t.Length] = x;', 'z[t.Length] = 0;'], [T('zaczyna od indeksu 1', 'starts at index 1'), 'int i = 0;', 'int i = 1;']],
          T('Testy dla pierwszego elementu, elementu w środku i brakującego.', 'Tests for the first element, an element in the middle and a missing one.'), { min: 2 }),
        IMPL(3, T('Napisz <code>Binarne(int[] t, int x)</code> – wyszukiwanie binarne w tablicy posortowanej rosnąco.', 'Write <code>Binarne(int[] t, int x)</code> – binary search in an ascending array.'),
          { 'WyszukiwanieTests.cs': MST('Algorytmy', 'WyszukiwanieTests', [['Binarne_Pierwszy', 'Assert.AreEqual(0, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7, 9 }, 1));'], ['Binarne_Ostatni', 'Assert.AreEqual(4, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7, 9 }, 9));'], ['Binarne_Srodek', 'Assert.AreEqual(2, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7, 9 }, 5));'], ['Binarne_Brak', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7, 9 }, 6));'], ['Binarne_Pusta', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new int[0], 6));']]) }, 'Wyszukiwanie.cs',
          NSC('Algorytmy', 'public static class Wyszukiwanie\n{\n    public static int Binarne(int[] t, int x)\n    {\n        return -1;\n    }\n}'),
          NSC('Algorytmy', 'public static class Wyszukiwanie\n{\n    public static int Binarne(int[] t, int x)\n    {\n        int lewy = 0, prawy = t.Length - 1;\n        while (lewy <= prawy)\n        {\n            int srodek = (lewy + prawy) / 2;\n            if (t[srodek] == x)\n            {\n                return srodek;\n            }\n            if (t[srodek] < x)\n            {\n                lewy = srodek + 1;\n            }\n            else\n            {\n                prawy = srodek - 1;\n            }\n        }\n        return -1;\n    }\n}'),
          T('<code>lewy = 0, prawy = t.Length - 1</code>; dopóki <code>lewy &lt;= prawy</code>: środek, porównanie, przesunięcie jednej granicy. Na końcu <code>-1</code>.', '<code>lewy = 0, prawy = t.Length - 1</code>; while <code>lewy &lt;= prawy</code>: middle, compare, move one bound. At the end <code>-1</code>.')),
        TESTS(3, T('Napisz testy <code>Binarne</code> obejmujące pierwszy i ostatni element oraz brak elementu. Wykryj każdą błędną wersję.', 'Write <code>Binarne</code> tests covering the first and last element and a missing one. Catch every buggy version.'),
          { 'Wyszukiwanie.cs': SZUKAJ }, 'WyszukiwanieTests.cs', MST('Algorytmy', 'WyszukiwanieTests', []),
          MST('Algorytmy', 'WyszukiwanieTests', [['Binarne_Pierwszy', 'Assert.AreEqual(0, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 1));'], ['Binarne_Ostatni', 'Assert.AreEqual(3, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 7));'], ['Binarne_Brak', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new[] { 1, 3, 5, 7 }, 4));']]),
          [[T('pomija ostatni element tablicy', 'skips the last element of the array'), 'prawy = t.Length - 1;', 'prawy = t.Length - 2;'], [T('nie sprawdza ostatniego kandydata', 'does not check the last candidate'), 'while (lewy <= prawy)', 'while (lewy < prawy)'], [T('w lewo przeskakuje o 2', 'jumps left by 2'), 'prawy = srodek - 1;', 'prawy = srodek - 2;']],
          T('Pierwszy (1 → 0), ostatni (7 → 3) i brakujący (4 → -1) w tablicy {1, 3, 5, 7}.', 'First (1 → 0), last (7 → 3) and missing (4 → -1) in {1, 3, 5, 7}.'), { min: 2 }),
        QZ(3, T('Ile najwyżej porównań z elementem środkowym wykona wyszukiwanie binarne w posortowanej tablicy 1000 liczb?', 'At most how many middle-element comparisons does binary search make in a sorted array of 1000 numbers?'), [T('ok. 10', 'about 10'), T('ok. 500', 'about 500'), T('1000', '1000'), '2'], T('Każdy krok dzieli zakres na pół: 2¹⁰ = 1024 ≥ 1000.', 'Each step halves the range: 2¹⁰ = 1024 ≥ 1000.')),
        RES(3, WY([['Binarne_9', 'Assert.AreEqual(0, Wyszukiwanie.Binarne(new[] { 9, 1, 7, 3, 5 }, 9));'], ['Binarne_7', 'Assert.AreEqual(2, Wyszukiwanie.Binarne(new[] { 9, 1, 7, 3, 5 }, 7));'], ['Binarne_1', 'Assert.AreEqual(1, Wyszukiwanie.Binarne(new[] { 9, 1, 7, 3, 5 }, 1));'], ['Binarne_5', 'Assert.AreEqual(4, Wyszukiwanie.Binarne(new[] { 9, 1, 7, 3, 5 }, 5));']]), [[1, 3], [4, 0], [2, 2], [0, 4]], T('Tablica nie jest posortowana! Binarne znajduje tylko 7 (akurat w środku); dla 9, 1 i 5 idzie w złą stronę i zwraca -1.', 'The array is not sorted! Binary search finds only 7 (it happens to be in the middle); for 9, 1 and 5 it goes the wrong way and returns -1.')),
      ],
    },
  ],
});

// zadania praktyczne
const SRM = (tests, o) => MST('Algorytmy', 'SortowaniaTests', tests, o);
const WSM = (tests, o) => MST('Algorytmy', 'WyszukiwanieTests', tests, o);
MORE('sortowanie', 0, [
  TESTS(1, T('Napisz test <code>PrzezWybieranie</code>: tablica {2, 1} po sortowaniu to {1, 2} (<code>CollectionAssert.AreEqual</code>).', 'Write a test of <code>PrzezWybieranie</code>: the array {2, 1} after sorting is {1, 2} (<code>CollectionAssert.AreEqual</code>).'), { 'Sortowania.cs': BABEL }, 'SortowaniaTests.cs', SRM([['PrzezWybieranie_DwaElementy', '']]),
    SRM([['PrzezWybieranie_DwaElementy', 'int[] t = { 2, 1 };\nSortowania.PrzezWybieranie(t);\nCollectionAssert.AreEqual(new[] { 1, 2 }, t);']]),
    [[T('szuka maksimum', 'looks for the maximum'), 'if (t[j] < t[min])', 'if (t[j] > t[min])'], [T('za mało przebiegów', 'too few passes'), '        for (int i = 0; i < t.Length - 1; i++)\n            {\n                int min = i;', '        for (int i = 0; i < t.Length - 2; i++)\n            {\n                int min = i;']],
    T('Metoda sortuje w miejscu – wywołaj ją i porównaj tę samą tablicę z oczekiwaną.', 'The method sorts in place – call it and compare the same array with the expected one.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Sortowania</code> metodę <code>public static int[] Posortowana(int[] t)</code> – posortowana <b>kopia</b> (tablica wejściowa ma się nie zmienić).', 'The tests are ready. Add <code>public static int[] Posortowana(int[] t)</code> to the <code>Sortowania</code> class – a sorted <b>copy</b> (the input array must not change).'), { 'SortowaniaTests.cs': SRM([['Posortowana_Wynik', 'CollectionAssert.AreEqual(new[] { 1, 4, 9 }, Sortowania.Posortowana(new[] { 4, 9, 1 }));'], ['Posortowana_NieZmieniaWejscia', 'int[] t = { 4, 9, 1 };\nSortowania.Posortowana(t);\nCollectionAssert.AreEqual(new[] { 4, 9, 1 }, t);']]) }, 'Sortowania.cs', CSADD(BABEL, '// TODO: public static int[] Posortowana(int[] t)'), CSADD(BABEL, 'public static int[] Posortowana(int[] t)\n{\n    int[] kopia = (int[])t.Clone();\n    Babelkowe(kopia);\n    return kopia;\n}'), T('<code>int[] kopia = (int[])t.Clone();</code>, posortuj kopię i ją zwróć – tablica to typ referencyjny, więc bez kopii zmienisz dane wywołującego.', '<code>int[] kopia = (int[])t.Clone();</code>, sort the copy and return it – an array is a reference type, so without a copy you change the caller\'s data.')),
]);
MORE('sortowanie', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Sortowania</code> metodę <code>public static int[] Malejaco(int[] t)</code> – kopia posortowana malejąco (skorzystaj z <code>Szybkie</code> i <code>Array.Reverse</code>).', 'The tests are ready. Add <code>public static int[] Malejaco(int[] t)</code> to the <code>Sortowania</code> class – a copy sorted descending (use <code>Szybkie</code> and <code>Array.Reverse</code>).'), { 'SortowaniaTests.cs': SRM([['Malejaco_Trzy', 'CollectionAssert.AreEqual(new[] { 9, 4, 1 }, Sortowania.Malejaco(new[] { 4, 9, 1 }));'], ['Malejaco_Pusta', 'Assert.AreEqual(0, Sortowania.Malejaco(new int[0]).Length);']]) }, 'Sortowania.cs', CSADD(QUICK, '// TODO: public static int[] Malejaco(int[] t)'), CSADD(QUICK, 'public static int[] Malejaco(int[] t)\n{\n    int[] k = (int[])t.Clone();\n    Szybkie(k, 0, k.Length - 1);\n    Array.Reverse(k);\n    return k;\n}'), T('Kopia, <code>Szybkie(k, 0, k.Length - 1)</code>, potem <code>Array.Reverse(k)</code>.', 'A copy, <code>Szybkie(k, 0, k.Length - 1)</code>, then <code>Array.Reverse(k)</code>.')),
  TESTS(3, T('Napisz testy <code>CzyPosortowana</code>: pusta i jednoelementowa (true), {1, 1} (true – równe elementy są w porządku), {2, 1} i {1, 3, 2} (false – błąd w ostatniej parze).', 'Write tests of <code>CzyPosortowana</code>: empty and one-element (true), {1, 1} (true – equal elements are in order), {2, 1} and {1, 3, 2} (false – the error in the last pair).'), { 'Sortowania.cs': QUICK }, 'SortowaniaTests.cs', SRM([['CzyPosortowana_Krance', ''], ['CzyPosortowana_Nieposortowane', '']]),
    SRM([['CzyPosortowana_Krance', 'Assert.IsTrue(Sortowania.CzyPosortowana(new int[0]));\nAssert.IsTrue(Sortowania.CzyPosortowana(new[] { 5 }));\nAssert.IsTrue(Sortowania.CzyPosortowana(new[] { 1, 1 }));'], ['CzyPosortowana_Nieposortowane', 'Assert.IsFalse(Sortowania.CzyPosortowana(new[] { 2, 1 }));\nAssert.IsFalse(Sortowania.CzyPosortowana(new[] { 1, 3, 2 }));']]),
    [[T('&gt;= zamiast &gt; (równe uznane za błąd)', '&gt;= instead of &gt; (equal ones treated as an error)'), 'if (t[k] > t[k + 1])', 'if (t[k] >= t[k + 1])'], [T('pomija ostatnią parę', 'skips the last pair'), 'for (int k = 0; k < t.Length - 1; k++)', 'for (int k = 0; k < t.Length - 2; k++)'], [T('zawsze true', 'always true'), 'if (t[k] > t[k + 1])', 'if (false)']],
    T('Krańce (pusta, jeden element, równe elementy) i błąd ukryty w <b>ostatniej</b> parze.', 'The extremes (empty, one element, equal elements) and an error hidden in the <b>last</b> pair.'), { min: 2 }),
]);
MORE('sortowanie', 2, [
  TESTS(2, T('Napisz testy przypadków skrajnych <code>Binarne</code>: pusta tablica (−1) i tablica jednoelementowa {7} (szukane 7 → 0).', 'Write edge-case tests of <code>Binarne</code>: an empty array (−1) and a one-element array {7} (searching 7 → 0).'), { 'Wyszukiwanie.cs': SZUKAJ }, 'WyszukiwanieTests.cs', WSM([['Binarne_Pusta', ''], ['Binarne_JedenElement', '']]),
    WSM([['Binarne_Pusta', 'Assert.AreEqual(-1, Wyszukiwanie.Binarne(new int[0], 5));'], ['Binarne_JedenElement', 'Assert.AreEqual(0, Wyszukiwanie.Binarne(new[] { 7 }, 7));']]),
    [[T('&lt; zamiast &lt;=', '&lt; instead of &lt;='), 'while (lewy <= prawy)', 'while (lewy < prawy)'], [T('prawy poza tablicą', 'prawy outside the array'), 'int lewy = 0, prawy = t.Length - 1;', 'int lewy = 0, prawy = t.Length;']],
    T('Najmniejsze tablice to wartości brzegowe pętli: dla jednego elementu <code>lewy == prawy</code>.', 'The smallest arrays are the boundary values of the loop: for one element <code>lewy == prawy</code>.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Wyszukiwanie</code> metodę <code>public static int PierwszyNieMniejszy(int[] t, int x)</code> – w posortowanej tablicy indeks pierwszego elementu ≥ x (albo <code>t.Length</code>). Użyj wyszukiwania binarnego.', 'The tests are ready. Add <code>public static int PierwszyNieMniejszy(int[] t, int x)</code> to the <code>Wyszukiwanie</code> class – in a sorted array the index of the first element ≥ x (or <code>t.Length</code>). Use binary search.'), { 'WyszukiwanieTests.cs': WSM([['PierwszyNieMniejszy_Powtorzenia', 'Assert.AreEqual(1, Wyszukiwanie.PierwszyNieMniejszy(new[] { 1, 3, 3, 3, 8 }, 3));'], ['PierwszyNieMniejszy_Pomiedzy', 'Assert.AreEqual(4, Wyszukiwanie.PierwszyNieMniejszy(new[] { 1, 3, 3, 3, 8 }, 4));'], ['PierwszyNieMniejszy_Wiekszy', 'Assert.AreEqual(3, Wyszukiwanie.PierwszyNieMniejszy(new[] { 1, 3, 8 }, 9));'], ['PierwszyNieMniejszy_Mniejszy', 'Assert.AreEqual(0, Wyszukiwanie.PierwszyNieMniejszy(new[] { 1, 3, 8 }, -4));'], ['PierwszyNieMniejszy_Pusta', 'Assert.AreEqual(0, Wyszukiwanie.PierwszyNieMniejszy(new int[0], 1));']]) }, 'Wyszukiwanie.cs', CSADD(SZUKAJ, '// TODO: public static int PierwszyNieMniejszy(int[] t, int x)'), CSADD(SZUKAJ, 'public static int PierwszyNieMniejszy(int[] t, int x)\n{\n    int lewy = 0, prawy = t.Length;\n    while (lewy < prawy)\n    {\n        int srodek = (lewy + prawy) / 2;\n        if (t[srodek] < x)\n        {\n            lewy = srodek + 1;\n        }\n        else\n        {\n            prawy = srodek;\n        }\n    }\n    return lewy;\n}'), T('Przedział półotwarty [lewy, prawy) z <code>prawy = t.Length</code>; gdy <code>t[srodek] &lt; x</code> → <code>lewy = srodek + 1</code>, inaczej <code>prawy = srodek</code>; wynik <code>lewy</code>.', 'A half-open range [lewy, prawy) with <code>prawy = t.Length</code>; when <code>t[srodek] &lt; x</code> → <code>lewy = srodek + 1</code>, otherwise <code>prawy = srodek</code>; the result is <code>lewy</code>.')),
]);
