// Dział 5: Sortowanie i wyszukiwanie – bąbelkowe, przez wybieranie, szybkie, testy własności, wyszukiwanie liniowe i binarne
const SORT = HDR(c`class Sortowanie
{
public:
    static void babelkowe(std::vector<int>& v)
    {
        int n = (int)v.size();
        for (int i = 0; i < n - 1; i++)
        {
            for (int j = 0; j < n - 1 - i; j++)
            {
                if (v[j] > v[j + 1])
                {
                    int tmp = v[j];
                    v[j] = v[j + 1];
                    v[j + 1] = tmp;
                }
            }
        }
    }

    static void przezWybieranie(std::vector<int>& v)
    {
        int n = (int)v.size();
        for (int i = 0; i < n - 1; i++)
        {
            int min = i;
            for (int j = i + 1; j < n; j++)
            {
                if (v[j] < v[min])
                {
                    min = j;
                }
            }
            int tmp = v[i];
            v[i] = v[min];
            v[min] = tmp;
        }
    }
};`);
const SRT = (tests, o) => ({ 'Sortowanie.h': SORT, 'SortowanieTest.cpp': UT('SortowanieTest', tests, Object.assign({ hdrs: ['Sortowanie.h'], std: true }, o)) });
const QUICK = HDR(c`class Szybkie
{
    static void sortuj(std::vector<int>& v, int lewy, int prawy)
    {
        if (lewy >= prawy)
        {
            return;
        }
        int os = v[(lewy + prawy) / 2];
        int i = lewy, j = prawy;
        while (i <= j)
        {
            while (v[i] < os) i++;
            while (v[j] > os) j--;
            if (i <= j)
            {
                int tmp = v[i];
                v[i] = v[j];
                v[j] = tmp;
                i++;
                j--;
            }
        }
        sortuj(v, lewy, j);
        sortuj(v, i, prawy);
    }

public:
    // zwraca posortowaną kopię – parametr przez wartość, oryginał się nie zmienia
    static std::vector<int> posortowane(std::vector<int> v)
    {
        sortuj(v, 0, (int)v.size() - 1);
        return v;
    }
};`);
const QK = (tests, o) => ({ 'Szybkie.h': QUICK, 'SzybkieTest.cpp': UT('SzybkieTest', tests, Object.assign({ hdrs: ['Szybkie.h'], std: true }, o)) });
const SZUK = HDR(c`class Szukanie
{
public:
    // wyszukiwanie liniowe: indeks pierwszego wystąpienia albo -1
    static int liniowe(const std::vector<int>& v, int x)
    {
        for (int i = 0; i < (int)v.size(); i++)
        {
            if (v[i] == x)
            {
                return i;
            }
        }
        return -1;
    }

    // wyszukiwanie binarne w POSORTOWANYM wektorze: indeks albo -1
    static int binarne(const std::vector<int>& v, int x)
    {
        int lewy = 0, prawy = (int)v.size() - 1;
        while (lewy <= prawy)
        {
            int srodek = (lewy + prawy) / 2;
            if (v[srodek] == x)
            {
                return srodek;
            }
            if (v[srodek] < x)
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
};`);
const SZ = (tests, o) => ({ 'Szukanie.h': SZUK, 'SzukanieTest.cpp': UT('SzukanieTest', tests, Object.assign({ hdrs: ['Szukanie.h'], std: true }, o)) });
const BAB_EX = UT('SortowanieTest', [['Babelkowe_Odwrocony_Rosnaco', '// Arrange\nvector<int> v = { 5, 4, 3, 2, 1 };\nvector<int> oczekiwane = { 1, 2, 3, 4, 5 };\n// Act\nSortowanie::babelkowe(v);\n// Assert\n@VEQ(oczekiwane, v);'], ['Babelkowe_Pusty_ZostajePusty', 'vector<int> v;\nSortowanie::babelkowe(v);\n@TRUE(v.empty());']], { hdrs: ['Sortowanie.h'] });

CH({
  id: 'sortowanie',
  icon: { strazak: '📊', fotograf: '🗂️', nauczyciel: '📚' },
  name: { neutral: T('Sortowanie i wyszukiwanie', 'Sorting and searching'), strazak: T('Kolejka zgłoszeń', 'The call queue'), fotograf: T('Porządkowanie zdjęć', 'Sorting photos'), nauczyciel: T('Lista uczniów', 'The class list') },
  topic: T('Sortowanie bąbelkowe, przez wybieranie i szybkie, testy własności (is_sorted, permutacja), wyszukiwanie liniowe i binarne', 'Bubble, selection and quick sort, property tests (is_sorted, permutation), linear and binary search'),
  outcomes: T('Testuje algorytmy sortowania i wyszukiwania dla przypadków brzegowych (pusty wektor, jeden element, duplikaty, element na końcu) i sprawdza własności wyniku.', 'Tests sorting and searching algorithms for edge cases (empty vector, one element, duplicates, element at the end) and checks properties of the result.'),
  lessons: [
    {
      id: 'cpp-babel', title: T('Bąbelkowe i przez wybieranie', 'Bubble and selection sort'),
      theory: T(`<p>Funkcja <code>void babelkowe(std::vector&lt;int&gt;&amp; v)</code> dostaje wektor <b>przez referencję</b> (<code>&amp;</code>) i sortuje go w miejscu. Test przygotowuje wektor, wywołuje funkcję i porównuje go z oczekiwanym:</p>
${PRE(BAB_EX)}
${TABLE(['przypadek', 'dane', 'po co'], [
  ['pusty', '<code>{}</code>', 'pętla nie może wyjść poza wektor'],
  ['jeden element', '<code>{7}</code>', 'nic nie zamieniamy'],
  ['już posortowany', '<code>{1, 2, 3}</code>', 'nie psujemy dobrej kolejności'],
  ['odwrócony', '<code>{3, 2, 1}</code>', 'najwięcej zamian'],
  ['duplikaty i ujemne', '<code>{2, -1, 2, 0}</code>', 'porównanie &gt; a nie &gt;=, liczby ujemne'],
])}
${TIP('Zapomniane <code>&amp;</code> w parametrze to klasyczny błąd: funkcja sortuje <b>kopię</b>, a wektor w teście zostaje nieposortowany.')}`,
      `<p>The function <code>void babelkowe(std::vector&lt;int&gt;&amp; v)</code> takes the vector <b>by reference</b> (<code>&amp;</code>) and sorts it in place. The test prepares the vector, calls the function and compares it with the expected one:</p>
${PRE(BAB_EX)}
${TABLE(['case', 'data', 'why'], [
  ['empty', '<code>{}</code>', 'the loop must not go outside the vector'],
  ['one element', '<code>{7}</code>', 'nothing to swap'],
  ['already sorted', '<code>{1, 2, 3}</code>', 'do not break a good order'],
  ['reversed', '<code>{3, 2, 1}</code>', 'the most swaps'],
  ['duplicates and negatives', '<code>{2, -1, 2, 0}</code>', 'comparison &gt; not &gt;=, negative numbers'],
])}
${TIP('A forgotten <code>&amp;</code> in the parameter is a classic bug: the function sorts a <b>copy</b>, and the vector in the test stays unsorted.')}`),
      ex: [EX({ 'Sortowanie.h': SORT, 'SortowanieTest.cpp': BAB_EX }, T('Wektor odwrócony i pusty – oba przypadki zielone.', 'A reversed and an empty vector – both cases green.'))],
      tasks: [
        QZ(1, T('Co oznacza <code>&amp;</code> w parametrze <code>std::vector&lt;int&gt;&amp; v</code>?', 'What does <code>&amp;</code> mean in the parameter <code>std::vector&lt;int&gt;&amp; v</code>?'), [T('Przekazanie przez referencję – funkcja zmienia oryginalny wektor', 'Pass by reference – the function changes the original vector'), T('Adres w pamięci wypisywany na ekran', 'A memory address printed on screen'), T('Kopię wektora', 'A copy of the vector'), T('Operator logiczny AND', 'The logical AND operator')], T('Referencja to inna nazwa tego samego obiektu – zmiany są widoczne w miejscu wywołania.', 'A reference is another name for the same object – changes are visible at the call site.')),
        QZ(1, T('Który przypadek testowy sprawdza, że sortowanie nie wychodzi poza wektor?', 'Which test case checks that sorting does not go outside the vector?'), [T('Pusty wektor', 'An empty vector'), T('Wektor 1000 losowych liczb', 'A vector of 1000 random numbers'), T('Wektor już posortowany', 'An already sorted vector'), T('Wektor z samymi zerami', 'A vector of zeros')], T('Dla pustego wektora <code>n - 1</code> to −1 – pętle nie mogą się wykonać ani razu.', 'For an empty vector <code>n - 1</code> is −1 – the loops must not run at all.')),
        RES(1, SRT([['Babelkowe_Trzy', 'vector<int> v = { 3, 1, 2 };\nvector<int> o = { 1, 2, 3 };\nSortowanie::babelkowe(v);\n@VEQ(o, v);'], ['Wybieranie_Trzy', 'vector<int> v = { 3, 1, 2 };\nvector<int> o = { 1, 2, 3 };\nSortowanie::przezWybieranie(v);\n@VEQ(o, v);'], ['Babelkowe_Jeden', 'vector<int> v = { 7 };\nSortowanie::babelkowe(v);\n@EQ(7, v[0]);']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Oba algorytmy poprawnie sortują, a jeden element zostaje bez zmian.', 'Both algorithms sort correctly, and one element stays unchanged.')),
        FILL(1, T('Uzupełnij oczekiwany wektor.', 'Complete the expected vector.'), SRT([['Babelkowe_Ujemne', 'vector<int> v = { 0, -3, 5, -1 };\nvector<int> o = { ___ };\nSortowanie::babelkowe(v);\n@VEQ(o, v);']]), [['-3, -1, 0, 5', '-3,-1,0,5']], T('Rosnąco: −3, −1, 0, 5.', 'Ascending: −3, −1, 0, 5.')),
        OUT(1, { 'Sortowanie.h': SORT, 'main.cpp': MAINC('vector<int> v = { 4, 2, 2, 9, 1 };\nSortowanie::przezWybieranie(v);\nfor (int x : v)\n{\n    cout << x << " ";\n}\ncout << endl;', { hdrs: ['Sortowanie.h'] }) }, ['1 2 2 4 9', '9 4 2 2 1', '1 2 4 9', '4 2 2 9 1'], T('Sortowanie rosnące zachowuje duplikaty.', 'An ascending sort keeps duplicates.'), { main: 'main.cpp' }),
        BUG(2, { 'Sortowanie.h': SORT.replace('static void babelkowe(std::vector<int>& v)', 'static void babelkowe(std::vector<int> v)'), 'SortowanieTest.cpp': UT('SortowanieTest', [['Babelkowe_Trzy', 'vector<int> v = { 3, 1, 2 };\nvector<int> o = { 1, 2, 3 };\nSortowanie::babelkowe(v);\n@VEQ(o, v);']], { hdrs: ['Sortowanie.h'] }) }, 'static void babelkowe(std::vector<int> v)', 'static void babelkowe(std::vector<int>& v)', T('Bez <code>&amp;</code> funkcja dostaje <b>kopię</b> wektora i sortuje kopię – wektor w teście się nie zmienia.', 'Without <code>&amp;</code> the function gets a <b>copy</b> of the vector and sorts the copy – the vector in the test does not change.'), { noerr: true, file: 'Sortowanie.h' }),
        WHICH(2, SRT([['A_Posortowany', 'vector<int> v = { 1, 2, 3 };\nvector<int> o = { 1, 2, 3 };\nSortowanie::babelkowe(v);\n@VEQ(o, v);'], ['B_Duplikaty', 'vector<int> v = { 2, 1, 2 };\nvector<int> o = { 1, 2 };\nSortowanie::babelkowe(v);\n@VEQ(o, v);'], ['C_Rozmiar', 'vector<int> v = { 5, 3 };\nSortowanie::babelkowe(v);\n@EQ(2, (int)v.size());']]), ['B_Duplikaty', '—', 'A_Posortowany', 'B_Duplikaty, C_Rozmiar'], T('Sortowanie nie usuwa duplikatów – wynik to {1, 2, 2}, a test oczekuje {1, 2}.', 'Sorting does not remove duplicates – the result is {1, 2, 2}, but the test expects {1, 2}.')),
        TESTS(2, T('Napisz testy <code>przezWybieranie</code>: wektor {2, 1, 3} (zamieniona pierwsza para) i {1, 3, 2} (zamieniona ostatnia para).', 'Write tests of <code>przezWybieranie</code>: the vector {2, 1, 3} (the first pair swapped) and {1, 3, 2} (the last pair swapped).'), { 'Sortowanie.h': SORT }, 'SortowanieTest.cpp', UT('SortowanieTest', [['Wybieranie_PierwszaPara', '\n'], ['Wybieranie_OstatniaPara', '\n']], { hdrs: ['Sortowanie.h'], std: true, inc: ['vector'] }),
          UT('SortowanieTest', [['Wybieranie_PierwszaPara', 'vector<int> v = { 2, 1, 3 };\nvector<int> o = { 1, 2, 3 };\nSortowanie::przezWybieranie(v);\n@VEQ(o, v);'], ['Wybieranie_OstatniaPara', 'vector<int> v = { 1, 3, 2 };\nvector<int> o = { 1, 2, 3 };\nSortowanie::przezWybieranie(v);\n@VEQ(o, v);']], { hdrs: ['Sortowanie.h'] }),
          [[T('szuka maksimum zamiast minimum', 'looks for the maximum instead of the minimum'), 'if (v[j] < v[min])', 'if (v[j] > v[min])'], [T('wewnętrzna pętla od i + 2', 'the inner loop from i + 2'), 'for (int j = i + 1; j < n; j++)', 'for (int j = i + 2; j < n; j++)'], [T('zewnętrzna pętla kończy się za wcześnie', 'the outer loop ends too early'), 'for (int i = 0; i < n - 1; i++)\n        {\n            int min = i;', 'for (int i = 0; i < n - 2; i++)\n        {\n            int min = i;']],
          T('Małe przypadki, w których jedna para jest zamieniona, wykrywają pominięte porównania. Porównuj cały wektor ze zmienną <code>vector&lt;int&gt; o = {…};</code>.', 'Small cases with one swapped pair catch skipped comparisons. Compare the whole vector with a <code>vector&lt;int&gt; o = {…};</code> variable.'), { min: 2 }),
        FILL(2, T('Uzupełnij warunek zamiany w sortowaniu bąbelkowym (rosnąco).', 'Complete the swap condition of bubble sort (ascending).'), { 'Sortowanie.h': SORT.replace('if (v[j] > v[j + 1])', 'if (v[j] ___ v[j + 1])'), 'SortowanieTest.cpp': BAB_EX }, ['>'], T('Zamieniamy, gdy lewy element jest większy od prawego.', 'We swap when the left element is greater than the right one.')),
        QZ(2, T('Test sortowania sprawdza tylko <code>v[0]</code> (najmniejszy element). Jakiego błędu nie wykryje?', 'A sorting test checks only <code>v[0]</code> (the smallest element). Which bug will it miss?'), [T('Złej kolejności dalszych elementów', 'A wrong order of the further elements'), T('Pustego wektora', 'An empty vector'), T('Braku minimum na początku', 'A missing minimum at the start'), T('Żadnego', 'None')], T('Jedno pole wyniku to za mało – porównuj cały wektor.', 'One field of the result is not enough – compare the whole vector.')),
        TESTS(3, T('Napisz test, który wykryje sortowanie bąbelkowe z pętlą wewnętrzną <code>j &lt; n - 2 - i</code> (o jeden przebieg za krótką). Użyj wektora odwróconego.', 'Write a test that catches bubble sort with the inner loop <code>j &lt; n - 2 - i</code> (one step too short). Use a reversed vector.'), { 'Sortowanie.h': SORT }, 'SortowanieTest.cpp', UT('SortowanieTest', [['Babelkowe_Odwrocony', '\n']], { hdrs: ['Sortowanie.h'], std: true, inc: ['vector'] }),
          UT('SortowanieTest', [['Babelkowe_Odwrocony', 'vector<int> v = { 4, 3, 2, 1 };\nvector<int> o = { 1, 2, 3, 4 };\nSortowanie::babelkowe(v);\n@VEQ(o, v);']], { hdrs: ['Sortowanie.h'] }),
          [[T('wewnętrzna pętla o jeden krótsza', 'inner loop one step shorter'), 'for (int j = 0; j < n - 1 - i; j++)', 'for (int j = 0; j < n - 2 - i; j++)'], [T('zewnętrzna pętla o jeden krótsza', 'outer loop one step shorter'), 'for (int i = 0; i < n - 1; i++)\n        {\n            for', 'for (int i = 0; i < n - 2; i++)\n        {\n            for']],
          T('W wektorze odwróconym każdy przebieg jest potrzebny – brak ostatniego porównania zostawia element na złym miejscu.', 'In a reversed vector every pass is needed – a missing last comparison leaves an element in the wrong place.')),
        QZ(3, T('Funkcja przyjmuje <code>const std::vector&lt;int&gt;&amp; v</code>. Co się stanie, gdy spróbuje wykonać <code>v[0] = 5;</code>?', 'A function takes <code>const std::vector&lt;int&gt;&amp; v</code>. What happens when it tries <code>v[0] = 5;</code>?'), [T('Błąd kompilacji – nie można zmieniać obiektu przez referencję do const', 'A compile error – you cannot modify an object through a const reference'), T('Zmieni oryginał', 'It changes the original'), T('Zmieni kopię', 'It changes a copy'), T('Wyjątek out_of_range', 'An out_of_range exception')], T('<code>const T&amp;</code> = bez kopii i bez zmian. Idealne dla funkcji, które tylko czytają (np. wyszukiwanie).', '<code>const T&amp;</code> = no copy and no changes. Ideal for functions that only read (e.g. searching).')),
        OUT(3, { 'Sortowanie.h': SORT, 'main.cpp': MAINC('vector<int> a = { 3, 1, 2 };\nvector<int> b = a;\nSortowanie::babelkowe(b);\ncout << a[0] << b[0] << endl;', { hdrs: ['Sortowanie.h'] }) }, ['31', '11', '33', '13'], T('<code>vector&lt;int&gt; b = a;</code> robi kopię – sortowanie b nie zmienia a.', '<code>vector&lt;int&gt; b = a;</code> makes a copy – sorting b does not change a.'), { main: 'main.cpp' }),
      ],
    },
    {
      id: 'cpp-quick', title: T('Sortowanie szybkie i testy własności', 'Quicksort and property tests'),
      theory: T(`<p>Zamiast wypisywać oczekiwany wynik dla każdych danych, można sprawdzać <b>własności</b>, które musi spełniać każdy poprawnie posortowany wektor:</p>
${TABLE(['własność', 'jak sprawdzić'], [
  ['wynik jest uporządkowany', '<code>is_sorted(w.begin(), w.end())</code> (nagłówek <code>&lt;algorithm&gt;</code>)'],
  ['ten sam rozmiar', '<code>w.size() == v.size()</code>'],
  ['te same elementy (permutacja)', 'porównanie z wynikiem <code>std::sort</code> na kopii'],
  ['oryginał bez zmian (gdy funkcja zwraca kopię)', 'porównanie <code>v</code> przed i po'],
])}
${PRE(UT('SzybkieTest', [['Posortowane_Wlasnosci', 'vector<int> v = { 9, -2, 7, 7, 0, 3 };\nvector<int> w = Szybkie::posortowane(v);\nvector<int> wzorzec = v;\nsort(wzorzec.begin(), wzorzec.end());\n@TRUE(is_sorted(w.begin(), w.end()));\n@VEQ(wzorzec, w);']], { hdrs: ['Szybkie.h'], inc: ['algorithm'] }))}
<p><code>Szybkie::posortowane</code> przyjmuje wektor <b>przez wartość</b> – sortuje kopię i ją zwraca, więc oryginał w teście się nie zmienia.</p>`,
      `<p>Instead of writing the expected result for every input, you can check <b>properties</b> that every correctly sorted vector must have:</p>
${TABLE(['property', 'how to check'], [
  ['the result is ordered', '<code>is_sorted(w.begin(), w.end())</code> (header <code>&lt;algorithm&gt;</code>)'],
  ['the same size', '<code>w.size() == v.size()</code>'],
  ['the same elements (a permutation)', 'compare with the result of <code>std::sort</code> on a copy'],
  ['the original unchanged (when the function returns a copy)', 'compare <code>v</code> before and after'],
])}
${PRE(UT('SzybkieTest', [['Posortowane_Wlasnosci', 'vector<int> v = { 9, -2, 7, 7, 0, 3 };\nvector<int> w = Szybkie::posortowane(v);\nvector<int> wzorzec = v;\nsort(wzorzec.begin(), wzorzec.end());\n@TRUE(is_sorted(w.begin(), w.end()));\n@VEQ(wzorzec, w);']], { hdrs: ['Szybkie.h'], inc: ['algorithm'] }))}
<p><code>Szybkie::posortowane</code> takes the vector <b>by value</b> – it sorts a copy and returns it, so the original in the test does not change.</p>`),
      ex: [EX(QK([['Posortowane_Wlasnosci', 'vector<int> v = { 9, -2, 7, 7, 0, 3 };\nvector<int> w = Szybkie::posortowane(v);\nvector<int> wzorzec = v;\nsort(wzorzec.begin(), wzorzec.end());\n@TRUE(is_sorted(w.begin(), w.end()));\n@VEQ(wzorzec, w);'], ['Posortowane_NieZmieniaOryginalu', 'vector<int> v = { 3, 1, 2 };\nSzybkie::posortowane(v);\n@EQ(3, v[0]);']], { inc: ['algorithm'] }), T('Testy własności: uporządkowanie, te same elementy, oryginał bez zmian.', 'Property tests: order, the same elements, the original unchanged.'))],
      tasks: [
        QZ(1, T('Co sprawdza <code>is_sorted(w.begin(), w.end())</code>?', 'What does <code>is_sorted(w.begin(), w.end())</code> check?'), [T('Czy elementy są ułożone niemalejąco', 'Whether the elements are in non-decreasing order'), T('Czy wektor jest pusty', 'Whether the vector is empty'), T('Czy elementy są różne', 'Whether the elements are distinct'), T('Sortuje wektor', 'It sorts the vector')], T('is_sorted zwraca true, gdy każdy element jest ≥ poprzedniego.', 'is_sorted returns true when every element is ≥ the previous one.')),
        QZ(1, T('Funkcja <code>posortowane(std::vector&lt;int&gt; v)</code> przyjmuje wektor przez wartość. Co się dzieje z wektorem w teście?', 'The function <code>posortowane(std::vector&lt;int&gt; v)</code> takes the vector by value. What happens to the vector in the test?'), [T('Zostaje bez zmian – funkcja pracuje na kopii', 'It stays unchanged – the function works on a copy'), T('Zostaje posortowany', 'It gets sorted'), T('Zostaje wyczyszczony', 'It gets cleared'), T('Błąd kompilacji', 'A compile error')], T('Parametr przez wartość to kopia; wynik trzeba odebrać z return.', 'A by-value parameter is a copy; the result must be taken from return.')),
        RES(1, QK([['Pusty', 'vector<int> v;\n@TRUE(Szybkie::posortowane(v).empty());'], ['Jeden', 'vector<int> v = { 4 };\n@EQ(4, Szybkie::posortowane(v)[0]);'], ['Rozmiar', 'vector<int> v = { 5, 1, 5, 1 };\n@EQ(4, (int)Szybkie::posortowane(v).size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Pusty zostaje pusty, jeden element bez zmian, rozmiar się zgadza.', 'Empty stays empty, one element unchanged, the size matches.')),
        FILL(1, T('Uzupełnij sprawdzenie własności: wynik ma być uporządkowany.', 'Complete the property check: the result must be ordered.'), QK([['Wynik_Uporzadkowany', 'vector<int> w = Szybkie::posortowane({ 3, 9, 1, 4 });\n@TRUE(___(w.begin(), w.end()));']], { inc: ['algorithm'] }), ['is_sorted'], T('<code>is_sorted</code> z <code>&lt;algorithm&gt;</code>.', '<code>is_sorted</code> from <code>&lt;algorithm&gt;</code>.')),
        WHICH(2, QK([['A_Wlasnosc', 'vector<int> w = Szybkie::posortowane({ 2, 8, 1 });\n@TRUE(is_sorted(w.begin(), w.end()));'], ['B_Oryginal', 'vector<int> v = { 2, 8, 1 };\nvector<int> w = Szybkie::posortowane(v);\n@EQ(1, v[0]);'], ['C_Max', 'vector<int> w = Szybkie::posortowane({ 2, 8, 1 });\n@EQ(8, w.back());']], { inc: ['algorithm'] }), ['B_Oryginal', '—', 'A_Wlasnosc', 'B_Oryginal, C_Max'], T('Oryginał się nie zmienia – v[0] to wciąż 2.', 'The original does not change – v[0] is still 2.')),
        TESTS(2, T('Napisz test własności dla <code>posortowane</code> na danych {9, -2, 7, 7, 0, 3}: wynik uporządkowany <b>i</b> równy wynikowi std::sort.', 'Write a property test of <code>posortowane</code> on {9, -2, 7, 7, 0, 3}: the result is ordered <b>and</b> equal to the std::sort result.'), { 'Szybkie.h': QUICK }, 'SzybkieTest.cpp', UT('SzybkieTest', [['Posortowane_Wlasnosci', '\n']], { hdrs: ['Szybkie.h'], inc: ['vector', 'algorithm'], std: true }),
          UT('SzybkieTest', [['Posortowane_Wlasnosci', 'vector<int> v = { 9, -2, 7, 7, 0, 3 };\nvector<int> w = Szybkie::posortowane(v);\nvector<int> wzorzec = v;\nsort(wzorzec.begin(), wzorzec.end());\n@TRUE(is_sorted(w.begin(), w.end()));\n@VEQ(wzorzec, w);']], { hdrs: ['Szybkie.h'], inc: ['algorithm'] }),
          [[T('gubi ostatni element', 'loses the last element'), 'sortuj(v, 0, (int)v.size() - 1);\n        return v;', 'sortuj(v, 0, (int)v.size() - 1);\n        if (!v.empty()) v.pop_back();\n        return v;'], [T('nie sortuje prawej części', 'does not sort the right part'), 'sortuj(v, i, prawy);', ';'], [T('sortuje malejąco', 'sorts descending'), 'sortuj(v, 0, (int)v.size() - 1);\n        return v;', 'sortuj(v, 0, (int)v.size() - 1);\n        std::reverse(v.begin(), v.end());\n        return v;']],
          T('is_sorted złapie złą kolejność, a porównanie ze wzorcem z std::sort – zgubione lub zmienione elementy.', 'is_sorted catches a wrong order, and the comparison with the std::sort pattern – lost or changed elements.')),
        QZ(2, T('Dlaczego sam test <code>is_sorted</code> nie wystarczy?', 'Why is an <code>is_sorted</code> test alone not enough?'), [T('Pusty albo „wymyślony” wektor też jest uporządkowany – trzeba sprawdzić, że elementy są te same', 'An empty or “invented” vector is also ordered – you must check the elements are the same'), T('is_sorted działa tylko dla liczb dodatnich', 'is_sorted works only for positive numbers'), T('is_sorted zmienia wektor', 'is_sorted modifies the vector'), T('Wystarczy', 'It is enough')], T('Funkcja, która zwraca pusty wektor, przejdzie test is_sorted – dlatego dodajemy porównanie z permutacją wejścia.', 'A function returning an empty vector passes the is_sorted test – that is why we add the comparison with a permutation of the input.')),
        BUG(2, QK([['Posortowane_Rosnaco', 'vector<int> v = { 4, 1, 3 };\nSzybkie::posortowane(v);\n@TRUE(is_sorted(v.begin(), v.end()));']], { inc: ['algorithm'] }), 'Szybkie::posortowane(v);', 'v = Szybkie::posortowane(v);', T('Wynik funkcji został wyrzucony – <code>posortowane</code> zwraca posortowaną <b>kopię</b>, a test sprawdza nieruszony oryginał.', 'The function result was thrown away – <code>posortowane</code> returns a sorted <b>copy</b>, and the test checks the untouched original.'), { noerr: true }),
        FILL(2, T('Uzupełnij przygotowanie wzorca: posortuj kopię wejścia funkcją z &lt;algorithm&gt;.', 'Complete the pattern: sort a copy of the input with the &lt;algorithm&gt; function.'), QK([['Posortowane_JakStdSort', 'vector<int> v = { 4, -1, 4, 2 };\nvector<int> wzorzec = v;\n___(wzorzec.begin(), wzorzec.end());\n@VEQ(wzorzec, Szybkie::posortowane(v));']], { inc: ['algorithm'] }), [['sort', 'std::sort', 'stable_sort']], T('<code>sort(wzorzec.begin(), wzorzec.end());</code> – zaufany wzorzec do porównania.', '<code>sort(wzorzec.begin(), wzorzec.end());</code> – a trusted pattern to compare with.')),
        OUT(2, { 'Szybkie.h': QUICK, 'main.cpp': MAINC('vector<int> v = { 5, 3, 8, 1 };\nvector<int> w = Szybkie::posortowane(v);\ncout << v[0] << " " << w[0] << " " << w[3] << endl;', { hdrs: ['Szybkie.h'] }) }, ['5 1 8', '1 1 8', '5 5 1', '1 5 8'], T('v jest bez zmian (5), w posortowane: 1 … 8.', 'v is unchanged (5), w is sorted: 1 … 8.'), { main: 'main.cpp' }),
        TESTS(3, T('Napisz test, który sprawdzi, że <code>posortowane</code> <b>nie zmienia</b> wektora wejściowego.', 'Write a test checking that <code>posortowane</code> does <b>not change</b> the input vector.'), { 'Szybkie.h': QUICK }, 'SzybkieTest.cpp', UT('SzybkieTest', [['Posortowane_NieZmieniaOryginalu', '\n']], { hdrs: ['Szybkie.h'], inc: ['vector'], std: true }),
          UT('SzybkieTest', [['Posortowane_NieZmieniaOryginalu', 'vector<int> v = { 3, 1, 2 };\nvector<int> kopia = v;\nSzybkie::posortowane(v);\n@VEQ(kopia, v);']], { hdrs: ['Szybkie.h'] }),
          [[T('parametr przez referencję (zmienia oryginał)', 'a by-reference parameter (changes the original)'), 'static std::vector<int> posortowane(std::vector<int> v)', 'static std::vector<int> posortowane(std::vector<int>& v)']],
          T('Zapamiętaj kopię <code>vector&lt;int&gt; kopia = v;</code>, wywołaj funkcję i porównaj v z kopią.', 'Keep a copy <code>vector&lt;int&gt; kopia = v;</code>, call the function and compare v with the copy.')),
        QZ(3, T('Sortowanie szybkie z osią na środku działa w czasie O(n log n) średnio. Który test najlepiej sprawdzi, że algorytm nie „zapętla się” na powtórzeniach?', 'Quicksort with a middle pivot runs in O(n log n) on average. Which test best checks the algorithm does not loop forever on repeats?'), [T('Wektor z samymi takimi samymi wartościami, np. {7, 7, 7, 7}', 'A vector of identical values, e.g. {7, 7, 7, 7}'), T('Wektor {1, 2}', 'The vector {1, 2}'), T('Pusty wektor', 'An empty vector'), T('Wektor odwrócony', 'A reversed vector')], T('Same duplikaty sprawdzają warunki i &lt;= j oraz ruch wskaźników przy równości z osią.', 'All duplicates exercise the i &lt;= j conditions and moving the indices when equal to the pivot.')),
        RES(3, QK([['Duplikaty', 'vector<int> w = Szybkie::posortowane({ 7, 7, 7, 7 });\n@EQ(4, (int)w.size());'], ['Ujemne', 'vector<int> w = Szybkie::posortowane({ -1, -9, -5 });\n@EQ(-9, w.front());'], ['Duze', 'vector<int> v;\nfor (int i = 0; i < 200; i++)\n{\n    v.push_back((i * 37) % 101);\n}\nvector<int> w = Szybkie::posortowane(v);\n@TRUE(is_sorted(w.begin(), w.end()));']], { inc: ['algorithm'] }), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Sortowanie szybkie radzi sobie z duplikatami, liczbami ujemnymi i większymi danymi.', 'Quicksort handles duplicates, negative numbers and bigger data.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Szybkie</code> funkcję <code>static bool czyPosortowany(const std::vector&lt;int&gt;&amp; v)</code> (bez std::is_sorted – pętlą).', 'The tests are ready. Add <code>static bool czyPosortowany(const std::vector&lt;int&gt;&amp; v)</code> to the <code>Szybkie</code> class (no std::is_sorted – use a loop).'), { 'SzybkieTest.cpp': UT('SzybkieTest', [['CzyPosortowany_Pusty', 'vector<int> v;\n@TRUE(Szybkie::czyPosortowany(v));'], ['CzyPosortowany_Rosnacy', 'vector<int> v = { 1, 2, 2, 5 };\n@TRUE(Szybkie::czyPosortowany(v));'], ['CzyPosortowany_Nie', 'vector<int> v = { 1, 3, 2 };\n@FALSE(Szybkie::czyPosortowany(v));']], { hdrs: ['Szybkie.h'] }) }, 'Szybkie.h', HDR('class Szybkie\n{\npublic:\n};', { inc: ['vector'] }), HDR('class Szybkie\n{\npublic:\n    static bool czyPosortowany(const std::vector<int>& v)\n    {\n        for (int i = 1; i < (int)v.size(); i++)\n        {\n            if (v[i] < v[i - 1])\n            {\n                return false;\n            }\n        }\n        return true;\n    }\n};'), T('Pętla od 1: jeśli któryś element jest mniejszy od poprzedniego – false. Pusty i jednoelementowy są posortowane.', 'A loop from 1: if an element is smaller than the previous one – false. Empty and one-element vectors are sorted.')),
      ],
    },
    {
      id: 'cpp-szukaj', title: T('Wyszukiwanie liniowe i binarne', 'Linear and binary search'),
      theory: T(`<p>Wyszukiwanie zwraca <b>indeks</b> elementu albo <b>−1</b>, gdy go nie ma. Wyszukiwanie binarne działa tylko na wektorze <b>posortowanym</b> – w każdym kroku odrzuca połowę.</p>
${PRE(SZUK)}
${TABLE(['przypadek', 'dlaczego ważny'], [['element na początku i na końcu', 'błędy o jeden (<code>&lt;</code> zamiast <code>&lt;=</code>) gubią skrajne elementy'], ['brak elementu (mniejszy, większy, w środku)', 'pętla musi się zakończyć i zwrócić −1'], ['pusty wektor', 'prawy = −1, pętla nie startuje'], ['duplikaty', 'liniowe zwraca pierwsze wystąpienie']])}`,
      `<p>Searching returns the element's <b>index</b> or <b>−1</b> when it is missing. Binary search works only on a <b>sorted</b> vector – each step discards half.</p>
${PRE(SZUK)}
${TABLE(['case', 'why it matters'], [['element at the start and at the end', 'off-by-one bugs (<code>&lt;</code> instead of <code>&lt;=</code>) lose the edge elements'], ['missing element (smaller, bigger, in the middle)', 'the loop must end and return −1'], ['empty vector', 'prawy = −1, the loop does not start'], ['duplicates', 'linear search returns the first occurrence']])}`),
      ex: [EX(SZ([['Binarne_Ostatni', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(4, Szukanie::binarne(v, 9));'], ['Binarne_Brak', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(-1, Szukanie::binarne(v, 4));']]), T('Ostatni element i brak elementu – oba przypadki zielone.', 'The last element and a missing element – both cases green.'))],
      tasks: [
        QZ(1, T('Co zwraca wyszukiwanie, gdy elementu nie ma w wektorze?', 'What does the search return when the element is not in the vector?'), ['-1', '0', T('rozmiar wektora', 'the vector size'), T('wyjątek', 'an exception')], T('−1 to umowna wartość „nie znaleziono” – indeksy są ≥ 0.', '−1 is the agreed “not found” value – indices are ≥ 0.')),
        QZ(1, T('Kiedy wolno użyć wyszukiwania binarnego?', 'When can you use binary search?'), [T('Gdy wektor jest posortowany', 'When the vector is sorted'), T('Zawsze', 'Always'), T('Tylko dla wektorów o parzystej długości', 'Only for vectors of even length'), T('Tylko dla liczb dodatnich', 'Only for positive numbers')], T('Odrzucanie połowy ma sens tylko wtedy, gdy elementy są uporządkowane.', 'Discarding half makes sense only when the elements are ordered.')),
        RES(1, SZ([['Liniowe_Srodek', 'vector<int> v = { 4, 8, 15, 16, 23, 42 };\n@EQ(2, Szukanie::liniowe(v, 15));'], ['Liniowe_Brak', 'vector<int> v = { 4, 8, 15 };\n@EQ(-1, Szukanie::liniowe(v, 5));'], ['Liniowe_Duplikat', 'vector<int> v = { 7, 1, 7 };\n@EQ(2, Szukanie::liniowe(v, 7));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Liniowe zwraca <b>pierwsze</b> wystąpienie – indeks 0, a nie 2.', 'Linear search returns the <b>first</b> occurrence – index 0, not 2.')),
        FILL(1, T('Uzupełnij oczekiwany indeks.', 'Complete the expected index.'), SZ([['Binarne_Pierwszy', 'vector<int> v = { 2, 4, 6, 8 };\n@EQ(___, Szukanie::binarne(v, 2));']]), ['0'], T('2 jest pierwszym elementem – indeks 0.', '2 is the first element – index 0.')),
        OUT(1, { 'Szukanie.h': SZUK, 'main.cpp': MAINC('vector<int> v = { 1, 3, 5, 7 };\ncout << Szukanie::binarne(v, 7) << " " << Szukanie::binarne(v, 0) << " " << Szukanie::liniowe(v, 3) << endl;', { hdrs: ['Szukanie.h'] }) }, ['3 -1 1', '4 -1 2', '3 0 1', '-1 -1 1'], T('7 ma indeks 3, 0 nie ma (−1), 3 ma indeks 1.', '7 has index 3, 0 is missing (−1), 3 has index 1.'), { main: 'main.cpp' }),
        BUG(2, { 'Szukanie.h': SZUK.replace('while (lewy <= prawy)', 'while (lewy < prawy)'), 'SzukanieTest.cpp': UT('SzukanieTest', [['Binarne_Ostatni', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(4, Szukanie::binarne(v, 9));'], ['Binarne_Jeden', 'vector<int> v = { 5 };\n@EQ(0, Szukanie::binarne(v, 5));']], { hdrs: ['Szukanie.h'], std: true }) }, 'while (lewy < prawy)', 'while (lewy <= prawy)', T('Gdy zostaje jeden kandydat (lewy == prawy), pętla <code>&lt;</code> kończy się, zanim go sprawdzi – stąd <code>&lt;=</code>.', 'When one candidate remains (lewy == prawy), a <code>&lt;</code> loop ends before checking it – hence <code>&lt;=</code>.'), { noerr: true, file: 'Szukanie.h' }),
        TESTS(2, T('Napisz testy <code>binarne</code>: pierwszy element, ostatni element i element, którego brak.', 'Write tests of <code>binarne</code>: the first element, the last element and a missing element.'), { 'Szukanie.h': SZUK }, 'SzukanieTest.cpp', UT('SzukanieTest', [['Binarne_Pierwszy', '\n'], ['Binarne_Ostatni', '\n'], ['Binarne_Brak', '\n']], { hdrs: ['Szukanie.h'], std: true, inc: ['vector'] }),
          UT('SzukanieTest', [['Binarne_Pierwszy', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(0, Szukanie::binarne(v, 1));'], ['Binarne_Ostatni', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(4, Szukanie::binarne(v, 9));'], ['Binarne_Brak', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(-1, Szukanie::binarne(v, 6));']], { hdrs: ['Szukanie.h'] }),
          [[T('lewy &lt; prawy', 'lewy &lt; prawy'), 'while (lewy <= prawy)', 'while (lewy < prawy)'], [T('prawy = size − 2', 'prawy = size − 2'), 'int lewy = 0, prawy = (int)v.size() - 1;', 'int lewy = 0, prawy = (int)v.size() - 2;'], [T('zwraca 0 zamiast −1', 'returns 0 instead of −1'), '        return -1;\n    }\n};', '        return 0;\n    }\n};']],
          T('Skrajne elementy łapią błędy granic, brak elementu – złą wartość zwrotną.', 'The edge elements catch boundary bugs, the missing element – a wrong return value.'), { min: 3 }),
        WHICH(2, SZ([['A', 'vector<int> v = { 10, 20, 30 };\n@EQ(1, Szukanie::binarne(v, 20));'], ['B', 'vector<int> v;\n@EQ(-1, Szukanie::binarne(v, 5));'], ['C', 'vector<int> v = { 30, 10, 20 };\n@EQ(0, Szukanie::binarne(v, 30));']]), ['C', '—', 'B', 'B, C'], T('Wektor C nie jest posortowany – binarne idzie w złą stronę i nie znajduje 30.', 'Vector C is not sorted – binary search goes the wrong way and does not find 30.')),
        FILL(2, T('Uzupełnij przesunięcie lewej granicy w wyszukiwaniu binarnym.', 'Complete moving the left bound in binary search.'), { 'Szukanie.h': SZUK.replace('lewy = srodek + 1;', 'lewy = ___;'), 'SzukanieTest.cpp': UT('SzukanieTest', [['Binarne_Ostatni', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(4, Szukanie::binarne(v, 9));'], ['Binarne_Brak', 'vector<int> v = { 1, 3, 5, 7, 9 };\n@EQ(-1, Szukanie::binarne(v, 10));']], { hdrs: ['Szukanie.h'], std: true }) }, [['srodek + 1', 'srodek+1']], T('Środek już sprawdziliśmy, więc nowa lewa granica to <code>srodek + 1</code>.', 'The middle is already checked, so the new left bound is <code>srodek + 1</code>.')),
        QZ(3, T('Wyszukiwanie binarne z <code>lewy = srodek;</code> (bez +1). Co się stanie dla v = {1, 3} i x = 3?', 'Binary search with <code>lewy = srodek;</code> (without +1). What happens for v = {1, 3} and x = 3?'), [T('Pętla nieskończona – środek ciągle wynosi 0', 'An infinite loop – the middle stays 0'), T('Zwróci 1', 'It returns 1'), T('Zwróci −1', 'It returns −1'), T('Błąd kompilacji', 'A compile error')], T('lewy = 0, prawy = 1: srodek = 0, v[0] = 1 &lt; 3, lewy = 0 – nic się nie zmienia. Test zakończyłby się przekroczeniem czasu.', 'lewy = 0, prawy = 1: srodek = 0, v[0] = 1 &lt; 3, lewy = 0 – nothing changes. The test would time out.')),
        TESTS(3, T('Napisz test, który porówna wynik <code>binarne</code> z <code>liniowe</code> dla każdej wartości od 0 do 12 w posortowanym wektorze {1, 3, 5, 7, 9, 11} (pętla).', 'Write a test comparing <code>binarne</code> with <code>liniowe</code> for every value from 0 to 12 in the sorted vector {1, 3, 5, 7, 9, 11} (a loop).'), { 'Szukanie.h': SZUK }, 'SzukanieTest.cpp', UT('SzukanieTest', [['Binarne_ZgodneZLiniowym', '\n']], { hdrs: ['Szukanie.h'], std: true, inc: ['vector'] }),
          UT('SzukanieTest', [['Binarne_ZgodneZLiniowym', 'vector<int> v = { 1, 3, 5, 7, 9, 11 };\nfor (int x = 0; x <= 12; x++)\n{\n    @EQ(Szukanie::liniowe(v, x), Szukanie::binarne(v, x));\n}']], { hdrs: ['Szukanie.h'] }),
          [[T('lewy &lt; prawy', 'lewy &lt; prawy'), 'while (lewy <= prawy)', 'while (lewy < prawy)'], [T('prawa granica przesuwa się o 2', 'the right bound moves by 2'), 'prawy = srodek - 1;', 'prawy = srodek - 2;']],
          T('Liniowe jest proste i pewne – służy jako „wyrocznia” dla szybszego binarnego.', 'Linear search is simple and reliable – it serves as an “oracle” for the faster binary one.')),
        RES(3, SZ([['Binarne_Brak_Mniejszy', 'vector<int> v = { 5, 6 };\n@EQ(-1, Szukanie::binarne(v, 1));'], ['Binarne_Brak_Wiekszy', 'vector<int> v = { 5, 6 };\n@EQ(-1, Szukanie::binarne(v, 99));'], ['Binarne_Duzo', 'vector<int> v;\nfor (int i = 0; i < 1000; i++)\n{\n    v.push_back(i * 2);\n}\n@EQ(500, Szukanie::binarne(v, 1000));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Brak mniejszego i większego – −1; w wektorze 0, 2, 4 … liczba 1000 ma indeks 500.', 'Missing smaller and bigger – −1; in the vector 0, 2, 4 … the number 1000 has index 500.')),
        QZ(1, T('Biblioteka standardowa ma <code>binary_search(v.begin(), v.end(), x)</code>. Co zwraca?', 'The standard library has <code>binary_search(v.begin(), v.end(), x)</code>. What does it return?'), [T('bool – czy element jest w posortowanym zakresie', 'bool – whether the element is in the sorted range'), T('indeks elementu', 'the element index'), T('iterator na element', 'an iterator to the element'), T('liczbę wystąpień', 'the number of occurrences')], T('std::binary_search odpowiada tylko tak/nie. Gdy potrzebny indeks – własna funkcja albo lower_bound.', 'std::binary_search answers only yes/no. When you need the index – your own function or lower_bound.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('sortowanie', 0, [
  TESTS(1, T('Napisz test <code>babelkowe</code>: wektor odwrócony {3, 2, 1} po sortowaniu to {1, 2, 3}.', 'Write a test of <code>babelkowe</code>: the reversed vector {3, 2, 1} after sorting is {1, 2, 3}.'), { 'Sortowanie.h': SORT }, 'SortowanieTest.cpp', UT('SortowanieTest', [['Babelkowe_Odwrocony', '\n']], { hdrs: ['Sortowanie.h'], std: true }),
    UT('SortowanieTest', [['Babelkowe_Odwrocony', 'vector<int> v = { 3, 2, 1 };\nSortowanie::babelkowe(v);\nvector<int> oczekiwane = { 1, 2, 3 };\n@VEQ(oczekiwane, v);']], { hdrs: ['Sortowanie.h'], std: true }),
    [[T('sortuje malejąco', 'sorts descending'), 'if (v[j] > v[j + 1])', 'if (v[j] < v[j + 1])'], [T('za mało przebiegów', 'too few passes'), 'for (int i = 0; i < n - 1; i++)\n        {\n            for (int j = 0; j < n - 1 - i; j++)', 'for (int i = 0; i < n - 2; i++)\n        {\n            for (int j = 0; j < n - 1 - i; j++)']],
    T('Przygotuj wektor, wywołaj <code>Sortowanie::babelkowe(v)</code> (sortuje w miejscu) i porównaj z oczekiwanym wektorem.', 'Prepare a vector, call <code>Sortowanie::babelkowe(v)</code> (it sorts in place) and compare with the expected vector.')),
  TESTS(2, T('Napisz test <code>babelkowe</code> dla liczb ujemnych i powtórzeń: {0, -5, 3, -5} → {-5, -5, 0, 3}.', 'Write a test of <code>babelkowe</code> for negative numbers and repetitions: {0, -5, 3, -5} → {-5, -5, 0, 3}.'), { 'Sortowanie.h': SORT }, 'SortowanieTest.cpp', UT('SortowanieTest', [['Babelkowe_UjemneIPowtorzenia', '\n']], { hdrs: ['Sortowanie.h'], std: true }),
    UT('SortowanieTest', [['Babelkowe_UjemneIPowtorzenia', 'vector<int> v = { 0, -5, 3, -5 };\nSortowanie::babelkowe(v);\nvector<int> oczekiwane = { -5, -5, 0, 3 };\n@VEQ(oczekiwane, v);']], { hdrs: ['Sortowanie.h'], std: true }),
    [[T('porównuje kwadraty (gubi znak)', 'compares squares (loses the sign)'), 'if (v[j] > v[j + 1])', 'if (v[j] * v[j] > v[j + 1] * v[j + 1])'], [T('zamiast zamiany kopiuje', 'copies instead of swapping'), 'v[j + 1] = tmp;', 'v[j + 1] = v[j];']],
    T('Liczby ujemne wykrywają porównywanie „bez znaku”, a powtórzenia – zepsutą zamianę.', 'Negative numbers catch comparing “without the sign”, and repetitions – a broken swap.')),
]);
MORE('sortowanie', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Szybkie</code> funkcję <code>static std::vector&lt;int&gt; malejaco(std::vector&lt;int&gt; v)</code> – kopia posortowana malejąco (skorzystaj z <code>posortowane</code>).', 'The tests are ready. Add <code>static std::vector&lt;int&gt; malejaco(std::vector&lt;int&gt; v)</code> to the <code>Szybkie</code> class – a copy sorted descending (use <code>posortowane</code>).'), { 'SzybkieTest.cpp': UT('SzybkieTest', [['Malejaco_Trzy', 'vector<int> oczekiwane = { 9, 4, 1 };\n@VEQ(oczekiwane, Szybkie::malejaco({ 4, 9, 1 }));'], ['Malejaco_Pusty', '@TRUE(Szybkie::malejaco({}).empty());']], { hdrs: ['Szybkie.h'], std: true }) }, 'Szybkie.h', QUICK.replace('\n};', '\n\n    // TODO: static std::vector<int> malejaco(std::vector<int> v)\n};'), QUICK.replace('\n};', '\n\n    static std::vector<int> malejaco(std::vector<int> v)\n    {\n        std::vector<int> r = posortowane(v);\n        std::vector<int> wynik;\n        for (int i = (int)r.size() - 1; i >= 0; i--)\n        {\n            wynik.push_back(r[i]);\n        }\n        return wynik;\n    }\n};'), T('Posortuj rosnąco przez <code>posortowane(v)</code>, a potem przepisz elementy od końca do nowego wektora.', 'Sort ascending with <code>posortowane(v)</code>, then copy the elements from the end into a new vector.')),
  TESTS(3, T('Napisz test własności: dla wielu wektorów (różne długości 0–8, powtórzenia, liczby ujemne) wynik <code>posortowane</code> ma być równy wynikowi <code>std::sort</code>.', 'Write a property test: for many vectors (lengths 0–8, repetitions, negative numbers) the result of <code>posortowane</code> must equal the result of <code>std::sort</code>.'), { 'Szybkie.h': QUICK }, 'SzybkieTest.cpp', UT('SzybkieTest', [['Posortowane_JakStdSort', '\n']], { hdrs: ['Szybkie.h'], std: true, inc: ['algorithm'] }),
    UT('SzybkieTest', [['Posortowane_JakStdSort', 'for (int n = 0; n <= 8; n++)\n{\n    vector<int> v;\n    for (int i = 0; i < n; i++)\n    {\n        v.push_back((i * 7 + n) % 5 - 2);\n    }\n    vector<int> wzor = v;\n    sort(wzor.begin(), wzor.end());\n    @VEQ(wzor, Szybkie::posortowane(v));\n}']], { hdrs: ['Szybkie.h'], std: true }),
    [[T('nie sortuje par', 'does not sort pairs'), 'if (lewy >= prawy)', 'if (lewy + 1 >= prawy)'], [T('pomija element po prawej', 'skips an element on the right'), 'sortuj(v, i, prawy);', 'sortuj(v, i + 1, prawy);'], [T('pomija element po lewej', 'skips an element on the left'), 'sortuj(v, lewy, j);', 'sortuj(v, lewy, j - 1);']],
    T('Wygeneruj wektory w pętli (np. <code>(i * 7 + n) % 5 - 2</code>), posortuj kopię przez <code>sort</code> i porównaj z <code>posortowane</code>. Std::sort jest tu „wyrocznią”.', 'Generate vectors in a loop (e.g. <code>(i * 7 + n) % 5 - 2</code>), sort a copy with <code>sort</code> and compare with <code>posortowane</code>. std::sort is the “oracle” here.')),
]);
MORE('sortowanie', 2, [
  TESTS(2, T('Napisz testy <code>liniowe</code>: przy powtórzeniach zwraca indeks <b>pierwszego</b> wystąpienia ({4, 7, 4}, x = 4 → 0), a dla brakującej wartości −1.', 'Write tests of <code>liniowe</code>: with repetitions it returns the index of the <b>first</b> occurrence ({4, 7, 4}, x = 4 → 0), and −1 for a missing value.'), { 'Szukanie.h': SZUK }, 'SzukanieTest.cpp', UT('SzukanieTest', [['Liniowe_Powtorzenia_Pierwsze', '\n'], ['Liniowe_Brak', '\n']], { hdrs: ['Szukanie.h'], std: true }),
    UT('SzukanieTest', [['Liniowe_Powtorzenia_Pierwsze', 'vector<int> v = { 4, 7, 4 };\n@EQ(0, Szukanie::liniowe(v, 4));'], ['Liniowe_Brak', 'vector<int> v = { 4, 7, 4 };\n@EQ(-1, Szukanie::liniowe(v, 5));']], { hdrs: ['Szukanie.h'], std: true }),
    [[T('szuka od końca (ostatnie wystąpienie)', 'searches from the end (the last occurrence)'), 'for (int i = 0; i < (int)v.size(); i++)\n        {\n            if (v[i] == x)', 'for (int i = (int)v.size() - 1; i >= 0; i--)\n        {\n            if (v[i] == x)'], [T('brak zwraca 0', 'missing returns 0'), '        return -1;\n    }\n\n    // wyszukiwanie binarne', '        return 0;\n    }\n\n    // wyszukiwanie binarne']],
    T('Wektor z powtórzoną wartością na początku i na końcu; drugi test – wartość, której nie ma.', 'A vector with a value repeated at the start and at the end; the second test – a value that is missing.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Szukanie</code> funkcję <code>static int pierwszyNieMniejszy(const std::vector&lt;int&gt;&amp; v, int x)</code> – w posortowanym wektorze indeks pierwszego elementu ≥ x (albo <code>v.size()</code>, gdy takiego nie ma). Użyj wyszukiwania binarnego.', 'The tests are ready. Add <code>static int pierwszyNieMniejszy(const std::vector&lt;int&gt;&amp; v, int x)</code> to the <code>Szukanie</code> class – in a sorted vector the index of the first element ≥ x (or <code>v.size()</code> when there is none). Use binary search.'), { 'SzukanieTest.cpp': UT('SzukanieTest', [['PierwszyNieMniejszy_Powtorzenia', 'vector<int> v = { 1, 3, 3, 3, 8 };\n@EQ(1, Szukanie::pierwszyNieMniejszy(v, 3));'], ['PierwszyNieMniejszy_Pomiedzy', 'vector<int> v = { 1, 3, 3, 3, 8 };\n@EQ(4, Szukanie::pierwszyNieMniejszy(v, 4));'], ['PierwszyNieMniejszy_Wiekszy', 'vector<int> v = { 1, 3, 8 };\n@EQ(3, Szukanie::pierwszyNieMniejszy(v, 9));'], ['PierwszyNieMniejszy_Mniejszy', 'vector<int> v = { 1, 3, 8 };\n@EQ(0, Szukanie::pierwszyNieMniejszy(v, -4));'], ['PierwszyNieMniejszy_Pusty', 'vector<int> v;\n@EQ(0, Szukanie::pierwszyNieMniejszy(v, 1));']], { hdrs: ['Szukanie.h'], std: true }) }, 'Szukanie.h', SZUK.replace('\n};', '\n\n    // TODO: static int pierwszyNieMniejszy(const std::vector<int>& v, int x)\n};'), SZUK.replace('\n};', '\n\n    static int pierwszyNieMniejszy(const std::vector<int>& v, int x)\n    {\n        int lewy = 0, prawy = (int)v.size();\n        while (lewy < prawy)\n        {\n            int srodek = (lewy + prawy) / 2;\n            if (v[srodek] < x)\n            {\n                lewy = srodek + 1;\n            }\n            else\n            {\n                prawy = srodek;\n            }\n        }\n        return lewy;\n    }\n};'), T('Przedział półotwarty [lewy, prawy) z <code>prawy = v.size()</code>; gdy <code>v[srodek] &lt; x</code> → <code>lewy = srodek + 1</code>, inaczej <code>prawy = srodek</code>; pętla <code>while (lewy &lt; prawy)</code>, wynik <code>lewy</code>.', 'A half-open range [lewy, prawy) with <code>prawy = v.size()</code>; when <code>v[srodek] &lt; x</code> → <code>lewy = srodek + 1</code>, otherwise <code>prawy = srodek</code>; loop <code>while (lewy &lt; prawy)</code>, result <code>lewy</code>.')),
]);
