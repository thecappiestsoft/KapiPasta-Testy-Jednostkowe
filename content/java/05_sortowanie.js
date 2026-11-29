// Dział 5: Sortowanie i wyszukiwanie
const BABEL = PK('algorytmy', c`public class Sortowanie {

    // sortowanie bąbelkowe – zwraca posortowaną KOPIĘ tablicy
    public static int[] babelkowe(int[] dane) {
        int[] t = dane.clone();
        for (int i = 0; i < t.length - 1; i++) {
            for (int j = 0; j < t.length - 1 - i; j++) {
                if (t[j] > t[j + 1]) {
                    int tmp = t[j];
                    t[j] = t[j + 1];
                    t[j + 1] = tmp;
                }
            }
        }
        return t;
    }

    // sortowanie przez wybieranie – sortuje tablicę W MIEJSCU
    public static void wybieranie(int[] t) {
        for (int i = 0; i < t.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < t.length; j++) {
                if (t[j] < t[min]) {
                    min = j;
                }
            }
            int tmp = t[i];
            t[i] = t[min];
            t[min] = tmp;
        }
    }
}`);
const QUICK = PK('algorytmy', c`public class Sortowanie {

    public static void szybkie(int[] t) {
        szybkie(t, 0, t.length - 1);
    }

    private static void szybkie(int[] t, int lewy, int prawy) {
        if (lewy >= prawy) {
            return;
        }
        int pivot = t[(lewy + prawy) / 2];
        int i = lewy, j = prawy;
        while (i <= j) {
            while (t[i] < pivot) {
                i++;
            }
            while (t[j] > pivot) {
                j--;
            }
            if (i <= j) {
                int tmp = t[i];
                t[i] = t[j];
                t[j] = tmp;
                i++;
                j--;
            }
        }
        szybkie(t, lewy, j);
        szybkie(t, i, prawy);
    }
}`);
const SZUKAJ = PK('algorytmy', c`public class Wyszukiwanie {

    // wyszukiwanie liniowe z wartownikiem: dopisujemy szukaną wartość na końcu kopii tablicy
    public static int liniowe(int[] t, int x) {
        int[] z = Arrays.copyOf(t, t.length + 1);
        z[t.length] = x;
        int i = 0;
        while (z[i] != x) {
            i++;
        }
        return i < t.length ? i : -1;
    }

    // wyszukiwanie binarne: tablica MUSI być posortowana rosnąco
    public static int binarne(int[] t, int x) {
        int lewy = 0, prawy = t.length - 1;
        while (lewy <= prawy) {
            int srodek = (lewy + prawy) / 2;
            if (t[srodek] == x) {
                return srodek;
            }
            if (t[srodek] < x) {
                lewy = srodek + 1;
            } else {
                prawy = srodek - 1;
            }
        }
        return -1;
    }
}`);
const ST = (app, tests, o) => ({ 'Sortowanie.java': app, 'SortowanieTest.java': JT('algorytmy', 'SortowanieTest', tests, o) });
const WT = (tests, o) => ({ 'Wyszukiwanie.java': SZUKAJ, 'WyszukiwanieTest.java': JT('algorytmy', 'WyszukiwanieTest', tests, o) });

CH({
  id: 'sortowanie',
  icon: { strazak: '🪜', fotograf: '🗃️', nauczyciel: '📊' },
  name: { neutral: T('Sortowanie i wyszukiwanie', 'Sorting and searching'), strazak: T('Ustawianie węży według długości', 'Lining up hoses by length'), fotograf: T('Porządkowanie archiwum zdjęć', 'Sorting the photo archive'), nauczyciel: T('Lista uczniów alfabetycznie', 'The class list in order') },
  topic: T('sortowanie bąbelkowe, przez wybieranie, szybkie; wyszukiwanie liniowe z wartownikiem i binarne; assertArrayEquals', 'bubble, selection and quick sort; linear search with a sentinel and binary search; assertArrayEquals'),
  outcomes: T('Testuje algorytmy sortowania i wyszukiwania: porównuje całe tablice, sprawdza przypadki szczególne (pusta, jeden element, duplikaty, wartości ujemne) i element nieobecny.', 'Tests sorting and searching algorithms: compares whole arrays, checks special cases (empty, one element, duplicates, negatives) and a missing element.'),
  lessons: [
    {
      id: 'java-babel', title: T('Sortowanie bąbelkowe i przez wybieranie', 'Bubble sort and selection sort'),
      theory: T(`<p>Wynik sortowania to <b>cała tablica</b>. Porównuje się ją asercją <code>assertArrayEquals</code> – sprawdza długość i każdy element po kolei:</p>
${PRE(JT('algorytmy', 'SortowanieTest', [['babelkowe_trzyLiczby_rosnaco', 'int[] wynik = Sortowanie.babelkowe(new int[] {3, 1, 2});\nassertArrayEquals(new int[] {1, 2, 3}, wynik);']]))}
${TABLE(['asercja', 'komunikat przy porażce'], [
  ['<code>assertArrayEquals(oczekiwana, wynik)</code>', '<code>array contents differ at index [1], expected: &lt;2&gt; but was: &lt;3&gt;</code>'],
  ['(inna długość)', '<code>array lengths differ, expected: &lt;3&gt; but was: &lt;2&gt;</code>'],
  ['<code>assertEquals(tab1, tab2)</code>', '<b>pułapka</b>: porównuje referencje – dwie różne tablice z tymi samymi liczbami są „różne”'],
])}
<p>Zwróć uwagę na <b>kontrakt</b>: <code>babelkowe</code> zwraca nową tablicę (<code>clone()</code>), a <code>wybieranie</code> zmienia tablicę przekazaną w argumencie i nic nie zwraca (<code>void</code>). Test <code>wybieranie</code> sprawdza więc tę samą tablicę po wywołaniu.</p>
${EXAM('zestaw przypadków do sortowania: tablica nieposortowana, już posortowana, odwrotnie posortowana, z duplikatami, z liczbami ujemnymi, jednoelementowa i pusta.')}`,
      `<p>The result of sorting is the <b>whole array</b>. Compare it with <code>assertArrayEquals</code> – it checks the length and every element in turn:</p>
${PRE(JT('algorytmy', 'SortowanieTest', [['babelkowe_trzyLiczby_rosnaco', 'int[] wynik = Sortowanie.babelkowe(new int[] {3, 1, 2});\nassertArrayEquals(new int[] {1, 2, 3}, wynik);']]))}
${TABLE(['assertion', 'failure message'], [
  ['<code>assertArrayEquals(expected, result)</code>', '<code>array contents differ at index [1], expected: &lt;2&gt; but was: &lt;3&gt;</code>'],
  ['(different length)', '<code>array lengths differ, expected: &lt;3&gt; but was: &lt;2&gt;</code>'],
  ['<code>assertEquals(arr1, arr2)</code>', '<b>trap</b>: compares references – two different arrays with the same numbers are “different”'],
])}
<p>Note the <b>contract</b>: <code>babelkowe</code> returns a new array (<code>clone()</code>), while <code>wybieranie</code> changes the array passed in and returns nothing (<code>void</code>). A test of <code>wybieranie</code> therefore checks the same array after the call.</p>
${EXAM('a set of sorting cases: an unsorted array, an already sorted one, a reversed one, with duplicates, with negative numbers, a one-element one and an empty one.')}`),
      ex: [
        EX(ST(BABEL, [['babelkowe_nieposortowana', 'assertArrayEquals(new int[] {1, 2, 3, 5, 8}, Sortowanie.babelkowe(new int[] {5, 3, 8, 1, 2}));'], ['babelkowe_duplikatyIUjemne', 'assertArrayEquals(new int[] {-4, 0, 2, 2, 7}, Sortowanie.babelkowe(new int[] {2, -4, 7, 0, 2}));'], ['wybieranie_wMiejscu', 'int[] t = {9, 7, 8};\nSortowanie.wybieranie(t);\nassertArrayEquals(new int[] {7, 8, 9}, t);'], ['babelkowe_pusta', 'assertArrayEquals(new int[0], Sortowanie.babelkowe(new int[0]));']]), T('Cztery przypadki – w tym duplikaty, liczby ujemne i pusta tablica.', 'Four cases – including duplicates, negatives and an empty array.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Którą asercją porównasz całe tablice <code>int[]</code> element po elemencie?', 'Which assertion compares whole <code>int[]</code> arrays element by element?'), ['assertArrayEquals', 'assertEquals', 'assertSame', 'assertTrue'], T('<code>assertArrayEquals</code> porównuje zawartość. <code>assertEquals</code> na tablicach porównuje tylko referencje.', '<code>assertArrayEquals</code> compares the contents. <code>assertEquals</code> on arrays compares only references.')),
        QZ(1, T('Metoda <code>wybieranie(int[] t)</code> jest <code>void</code>. Gdzie test znajdzie wynik sortowania?', '<code>wybieranie(int[] t)</code> is <code>void</code>. Where does the test find the sorting result?'), [T('w tej samej tablicy t, przekazanej jako argument', 'in the same array t passed as the argument'), T('w wartości zwróconej', 'in the return value'), T('na konsoli', 'on the console'), T('nigdzie – nie da się tego przetestować', 'nowhere – it cannot be tested')], T('Tablica w Javie jest obiektem: metoda dostaje referencję i zmienia oryginał.', 'An array in Java is an object: the method gets a reference and changes the original.')),
        QZ(1, T('Który przypadek <b>nie</b> jest typowym przypadkiem szczególnym sortowania?', 'Which one is <b>not</b> a typical special case for sorting?'), [T('tablica z liczbami od 1 do 1000 w losowej kolejności', 'an array with numbers 1 to 1000 in random order'), T('pusta tablica', 'an empty array'), T('jeden element', 'one element'), T('duplikaty', 'duplicates')], T('Duża losowa tablica to przypadek „zwykły”. Szczególne są: pusta, jednoelementowa, z duplikatami, już posortowana, odwrotna.', 'A big random array is an “ordinary” case. Special ones are: empty, one element, duplicates, already sorted, reversed.')),
        FILL(1, T('Uzupełnij oczekiwaną tablicę.', 'Complete the expected array.'), ST(BABEL, [['babelkowe_odwrotna', 'assertArrayEquals(new int[] {___}, Sortowanie.babelkowe(new int[] {3, 2, 1}));']]), [['1, 2, 3', '1,2,3']], T('Rosnąco: <code>new int[] {1, 2, 3}</code>.', 'Ascending: <code>new int[] {1, 2, 3}</code>.')),
        FILL(1, T('Uzupełnij nazwę asercji porównującej tablice.', 'Complete the name of the array-comparing assertion.'), ST(BABEL, [['babelkowe_dwie', '___(new int[] {1, 2}, Sortowanie.babelkowe(new int[] {2, 1}));']]), ['assertArrayEquals'], T('<code>assertArrayEquals(oczekiwana, wynik)</code>.', '<code>assertArrayEquals(expected, result)</code>.')),
        RES(2, ST(BABEL, [['tablice_assertEquals', 'assertEquals(new int[] {1, 2}, Sortowanie.babelkowe(new int[] {2, 1}));'], ['tablice_assertArrayEquals', 'assertArrayEquals(new int[] {1, 2}, Sortowanie.babelkowe(new int[] {2, 1}));']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('<code>assertEquals</code> porównuje referencje dwóch różnych tablic – czerwony, choć zawartość jest ta sama.', '<code>assertEquals</code> compares the references of two different arrays – red, although the contents are the same.')),
        WHICH(2, ST(BABEL, [['babelkowe_jeden', 'assertArrayEquals(new int[] {7}, Sortowanie.babelkowe(new int[] {7}));'], ['babelkowe_malejaco', 'assertArrayEquals(new int[] {9, 5, 1}, Sortowanie.babelkowe(new int[] {1, 9, 5}));'], ['babelkowe_ujemne', 'assertArrayEquals(new int[] {-3, -1}, Sortowanie.babelkowe(new int[] {-1, -3}));']]), ['babelkowe_malejaco()', 'babelkowe_jeden()', '—', 'babelkowe_ujemne(), babelkowe_malejaco()'], T('Sortowanie jest rosnące, a test oczekuje kolejności malejącej.', 'The sort is ascending, but the test expects descending order.')),
        BUG(2, { 'Sortowanie.java': BABEL.replace('if (t[j] > t[j + 1]) {', 'if (t[j] < t[j + 1]) {'), 'SortowanieTest.java': JT('algorytmy', 'SortowanieTest', [['babelkowe_rosnaco', 'assertArrayEquals(new int[] {1, 2, 3}, Sortowanie.babelkowe(new int[] {3, 1, 2}));']]) }, 'if (t[j] < t[j + 1]) {', 'if (t[j] > t[j + 1]) {', T('Zamieniamy sąsiadów, gdy lewy jest <b>większy</b> – wtedy duże liczby „wypływają” na koniec. Znak <code>&lt;</code> sortuje malejąco.', 'Swap neighbours when the left one is <b>greater</b> – then big numbers “bubble” to the end. The <code>&lt;</code> sign sorts descending.'), { file: 'Sortowanie.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('algorytmy', 'int[] dane = {4, 2, 3};\nint[] wynik = Sortowanie.babelkowe(dane);\nSystem.out.println(Arrays.toString(dane));\nSystem.out.println(Arrays.toString(wynik));'), 'Sortowanie.java': BABEL }, ['[4, 2, 3]\n[2, 3, 4]', '[2, 3, 4]\n[2, 3, 4]', '[4, 2, 3]\n[4, 2, 3]', '[I@1b6d3586\n[I@4554617c'], T('<code>babelkowe</code> sortuje kopię (<code>clone()</code>) – oryginał zostaje bez zmian. <code>Arrays.toString</code> wypisuje zawartość tablicy.', '<code>babelkowe</code> sorts a copy (<code>clone()</code>) – the original stays unchanged. <code>Arrays.toString</code> prints the array contents.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test <code>wybieranie</code>: tablica {5, 1, 4} po wywołaniu ma być {1, 4, 5}.', 'Write a test of <code>wybieranie</code>: the array {5, 1, 4} must be {1, 4, 5} after the call.'),
          { 'Sortowanie.java': BABEL }, 'SortowanieTest.java', JT('algorytmy', 'SortowanieTest', [['wybieranie_trzyLiczby', 'int[] t = {5, 1, 4};\n']]),
          JT('algorytmy', 'SortowanieTest', [['wybieranie_trzyLiczby', 'int[] t = {5, 1, 4};\nSortowanie.wybieranie(t);\nassertArrayEquals(new int[] {1, 4, 5}, t);']]),
          [[T('szuka maksimum', 'looks for the maximum'), 'if (t[j] < t[min]) {', 'if (t[j] > t[min]) {'], [T('nie zamienia', 'does not swap'), '            t[i] = t[min];\n            t[min] = tmp;', '            t[i] = t[i];'], [T('pomija ostatni element', 'skips the last element'), 'for (int j = i + 1; j < t.length; j++) {', 'for (int j = i + 1; j < t.length - 1; j++) {']],
          T('<code>Sortowanie.wybieranie(t); assertArrayEquals(new int[] {1, 4, 5}, t);</code> – asercja na tej samej tablicy.', '<code>Sortowanie.wybieranie(t); assertArrayEquals(new int[] {1, 4, 5}, t);</code> – assert on the same array.')),
        IMPL(3, T('Napisz <code>babelkowe</code>: zwraca posortowaną rosnąco <b>kopię</b>, nie zmieniając tablicy wejściowej.', 'Write <code>babelkowe</code>: it returns an ascending sorted <b>copy</b> without changing the input array.'),
          { 'SortowanieTest.java': JT('algorytmy', 'SortowanieTest', [['babelkowe_sortuje', 'assertArrayEquals(new int[] {1, 2, 3, 5}, Sortowanie.babelkowe(new int[] {5, 3, 1, 2}));'], ['babelkowe_duplikaty', 'assertArrayEquals(new int[] {2, 2, 9}, Sortowanie.babelkowe(new int[] {9, 2, 2}));'], ['babelkowe_pusta', 'assertArrayEquals(new int[0], Sortowanie.babelkowe(new int[0]));'], ['babelkowe_nieZmieniaWejscia', 'int[] dane = {3, 1};\nSortowanie.babelkowe(dane);\nassertArrayEquals(new int[] {3, 1}, dane);']]) }, 'Sortowanie.java',
          PK('algorytmy', 'public class Sortowanie {\n\n    public static int[] babelkowe(int[] dane) {\n        return dane;\n    }\n}'), PK('algorytmy', 'public class Sortowanie {\n\n    public static int[] babelkowe(int[] dane) {\n        int[] t = dane.clone();\n        for (int i = 0; i < t.length - 1; i++) {\n            for (int j = 0; j < t.length - 1 - i; j++) {\n                if (t[j] > t[j + 1]) {\n                    int tmp = t[j];\n                    t[j] = t[j + 1];\n                    t[j + 1] = tmp;\n                }\n            }\n        }\n        return t;\n    }\n}'),
          T('Zacznij od <code>int[] t = dane.clone();</code>, potem dwie pętle i zamiana sąsiadów, gdy <code>t[j] &gt; t[j + 1]</code>.', 'Start with <code>int[] t = dane.clone();</code>, then two loops and swapping neighbours when <code>t[j] &gt; t[j + 1]</code>.')),
        TESTS(3, T('Napisz testy <code>babelkowe</code>: tablica z duplikatami i liczbami ujemnymi oraz test, że tablica wejściowa <b>nie</b> zmienia się.', 'Write tests of <code>babelkowe</code>: an array with duplicates and negatives, and a test that the input array does <b>not</b> change.'),
          { 'Sortowanie.java': BABEL }, 'SortowanieTest.java', JT('algorytmy', 'SortowanieTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('algorytmy', 'SortowanieTest', [['babelkowe_duplikatyIUjemne', 'assertArrayEquals(new int[] {-2, 0, 3, 3}, Sortowanie.babelkowe(new int[] {3, -2, 3, 0}));'], ['babelkowe_nieZmieniaWejscia', 'int[] dane = {2, 1};\nSortowanie.babelkowe(dane);\nassertArrayEquals(new int[] {2, 1}, dane);']]),
          [[T('sortuje oryginał', 'sorts the original'), 'int[] t = dane.clone();', 'int[] t = dane;'], [T('za krótka pętla wewnętrzna', 'inner loop too short'), 'j < t.length - 1 - i;', 'j < t.length - 2 - i;'], [T('jeden przebieg zewnętrzny', 'one outer pass only'), 'for (int i = 0; i < t.length - 1; i++) {\n            for (int j = 0;', 'for (int i = 0; i < 1; i++) {\n            for (int j = 0;']],
          T('Test „nie zmienia wejścia” wykryje brak <code>clone()</code>. Dłuższa tablica (4 elementy) wykryje za krótkie pętle.', 'The “does not change the input” test catches a missing <code>clone()</code>. A longer array (4 elements) catches too-short loops.'), { min: 2 }),
        QZ(3, T('Test <code>babelkowe</code> sprawdza tylko <code>{2, 1} → {1, 2}</code>. Który błąd przejdzie niezauważony?', 'A <code>babelkowe</code> test checks only <code>{2, 1} → {1, 2}</code>. Which bug goes unnoticed?'), [T('tylko jeden przebieg pętli zewnętrznej', 'only one pass of the outer loop'), T('sortowanie malejące', 'descending sort'), T('brak zamiany elementów', 'no swapping'), T('zwracanie tablicy wejściowej bez zmian', 'returning the input unchanged')], T('Dla dwóch elementów jeden przebieg wystarcza. Potrzebna dłuższa tablica, np. {3, 2, 1}.', 'For two elements one pass is enough. You need a longer array, e.g. {3, 2, 1}.')),
      ],
    },
    {
      id: 'java-quick', title: T('Sortowanie szybkie i testy własności', 'Quicksort and property tests'),
      theory: T(`<p>Sortowanie szybkie (quicksort) dzieli tablicę względem <b>elementu osiowego</b> (pivot) i sortuje obie części rekurencyjnie. Algorytm jest trudniejszy, więc testy powinny sprawdzić różne „kształty” danych.</p>
${PRE(QUICK)}
<p>Oprócz konkretnych przykładów warto sprawdzić <b>własności</b> wyniku – coś, co musi być prawdą dla każdych danych. Dobrym wzorcem jest wbudowane <code>Arrays.sort</code>:</p>
${PRE(JT('algorytmy', 'SortowanieTest', [['szybkie_zgodneZArraysSort', 'int[] t = {5, -1, 5, 0, 12, 3, -7};\nint[] wzor = t.clone();\nArrays.sort(wzor);\nSortowanie.szybkie(t);\nassertArrayEquals(wzor, t);']]))}
${TABLE(['własność', 'co wykrywa'], [
  ['każdy element ≤ następny', 'złe porównanie, za wczesny koniec rekurencji'],
  ['ten sam zbiór elementów (np. porównanie z <code>Arrays.sort</code>)', 'gubienie albo dublowanie elementów'],
  ['ta sama długość', 'ucięcie tablicy'],
])}
${TIP('quicksort ma pułapki przy duplikatach i tablicach już posortowanych – zawsze dodaj test z wieloma takimi samymi liczbami.')}`,
      `<p>Quicksort splits the array around a <b>pivot</b> element and sorts both parts recursively. The algorithm is harder, so the tests should check different data “shapes”.</p>
${PRE(QUICK)}
<p>Besides concrete examples it is worth checking <b>properties</b> of the result – something that must hold for any data. The built-in <code>Arrays.sort</code> is a good reference:</p>
${PRE(JT('algorytmy', 'SortowanieTest', [['szybkie_zgodneZArraysSort', 'int[] t = {5, -1, 5, 0, 12, 3, -7};\nint[] wzor = t.clone();\nArrays.sort(wzor);\nSortowanie.szybkie(t);\nassertArrayEquals(wzor, t);']]))}
${TABLE(['property', 'what it catches'], [
  ['each element ≤ the next', 'a wrong comparison, recursion ending too early'],
  ['the same set of elements (e.g. comparing with <code>Arrays.sort</code>)', 'losing or duplicating elements'],
  ['the same length', 'cutting the array'],
])}
${TIP('quicksort has traps with duplicates and already sorted arrays – always add a test with many equal numbers.')}`),
      ex: [
        EX(ST(QUICK, [['szybkie_zgodneZArraysSort', 'int[] t = {5, -1, 5, 0, 12, 3, -7};\nint[] wzor = t.clone();\nArrays.sort(wzor);\nSortowanie.szybkie(t);\nassertArrayEquals(wzor, t);'], ['szybkie_takieSame', 'int[] t = {4, 4, 4, 4};\nSortowanie.szybkie(t);\nassertArrayEquals(new int[] {4, 4, 4, 4}, t);'], ['szybkie_kazdyMniejszyOdNastepnego', 'int[] t = {9, 8, 7, 6, 5, 4, 3, 2, 1};\nSortowanie.szybkie(t);\nfor (int i = 0; i < t.length - 1; i++) {\n    assertTrue(t[i] <= t[i + 1], "pozycja " + i);\n}']]), T('Porównanie z <code>Arrays.sort</code>, same duplikaty i własność „każdy ≤ następny”.', 'A comparison with <code>Arrays.sort</code>, all duplicates and the “each ≤ next” property.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jak nazywa się element, względem którego quicksort dzieli tablicę?', 'What is the element quicksort splits the array around called?'), [T('element osiowy (pivot)', 'the pivot'), T('wartownik', 'the sentinel'), T('mediana zawsze', 'always the median'), T('klucz główny', 'the primary key')], T('Pivot – mniejsze idą na lewo, większe na prawo.', 'The pivot – smaller ones go left, bigger ones go right.')),
        QZ(1, T('Która wbudowana metoda Javy sortuje tablicę <code>int[]</code> rosnąco?', 'Which built-in Java method sorts an <code>int[]</code> ascending?'), ['Arrays.sort(t)', 't.sort()', 'Collections.sort(t)', 'Math.sort(t)'], T('<code>Arrays.sort</code> dla tablic, <code>Collections.sort</code> – dla list.', '<code>Arrays.sort</code> for arrays, <code>Collections.sort</code> – for lists.')),
        QZ(1, T('Co sprawdza test własności „każdy element ≤ następny”?', 'What does the “each element ≤ the next” property test check?'), [T('że wynik jest uporządkowany rosnąco', 'that the result is in ascending order'), T('że nie zgubiono elementów', 'that no element was lost'), T('że tablica jest pusta', 'that the array is empty'), T('że algorytm jest szybki', 'that the algorithm is fast')], T('Kolejność – tak. Ale zgubienia elementów ta własność nie wykryje (np. pusta tablica też jest „uporządkowana”).', 'The order – yes. But this property does not catch lost elements (an empty array is also “ordered”).')),
        FILL(1, T('Uzupełnij wywołanie wbudowanego sortowania wzorca.', 'Complete the call of the built-in sort of the reference.'), ST(QUICK, [['szybkie_jakArrays', 'int[] t = {3, 9, 1};\nint[] wzor = t.clone();\n___.sort(wzor);\nSortowanie.szybkie(t);\nassertArrayEquals(wzor, t);']], { imports: ['java.util.Arrays'] }), ['Arrays'], T('<code>Arrays.sort(wzor);</code> – z <code>java.util.Arrays</code>.', '<code>Arrays.sort(wzor);</code> – from <code>java.util.Arrays</code>.')),
        FILL(1, T('Uzupełnij warunek własności: każdy element nie większy od następnego.', 'Complete the property condition: each element not greater than the next.'), ST(QUICK, [['szybkie_uporzadkowana', 'int[] t = {5, 2, 8, 1};\nSortowanie.szybkie(t);\nfor (int i = 0; i < t.length - 1; i++) {\n    assertTrue(t[i] ___ t[i + 1]);\n}']]), ['<='], T('<code>t[i] &lt;= t[i + 1]</code> – „&lt;=” bo mogą być duplikaty.', '<code>t[i] &lt;= t[i + 1]</code> – “&lt;=” because duplicates are possible.')),
        RES(2, ST(QUICK, [['szybkie_pusta', 'int[] t = {};\nSortowanie.szybkie(t);\nassertEquals(0, t.length);'], ['szybkie_jeden', 'int[] t = {42};\nSortowanie.szybkie(t);\nassertArrayEquals(new int[] {42}, t);'], ['szybkie_posortowana', 'int[] t = {1, 2, 3, 4};\nSortowanie.szybkie(t);\nassertArrayEquals(new int[] {1, 2, 3, 4}, t);']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Warunek <code>lewy &gt;= prawy</code> obsługuje pustą i jednoelementową tablicę; posortowana zostaje bez zmian.', 'The <code>lewy &gt;= prawy</code> condition handles empty and one-element arrays; a sorted one stays unchanged.')),
        WHICH(2, ST(QUICK, [['szybkie_zgubionyElement', 'int[] t = {3, 1, 2};\nSortowanie.szybkie(t);\nassertEquals(3, t.length);'], ['szybkie_pierwszy', 'int[] t = {3, 1, 2};\nSortowanie.szybkie(t);\nassertEquals(1, t[0]);'], ['szybkie_ostatni', 'int[] t = {3, 1, 2};\nSortowanie.szybkie(t);\nassertEquals(2, t[2]);']]), ['szybkie_ostatni()', 'szybkie_pierwszy()', '—', 'szybkie_zgubionyElement(), szybkie_ostatni()'], T('Po sortowaniu {1, 2, 3} ostatni element to 3, nie 2.', 'After sorting {1, 2, 3} the last element is 3, not 2.')),
        BUG(2, { 'Sortowanie.java': QUICK.replace('        szybkie(t, i, prawy);\n', ''), 'SortowanieTest.java': JT('algorytmy', 'SortowanieTest', [['szybkie_szescLiczb', 'int[] t = {3, 1, 2, 6, 5, 4};\nSortowanie.szybkie(t);\nassertArrayEquals(new int[] {1, 2, 3, 4, 5, 6}, t);']]) }, '        szybkie(t, lewy, j);', '        szybkie(t, lewy, j); szybkie(t, i, prawy);', T('Po podziale trzeba posortować <b>obie</b> części: lewą (<code>lewy..j</code>) i prawą (<code>i..prawy</code>). Bez drugiego wywołania prawa część zostaje nieposortowana.', 'After partitioning you must sort <b>both</b> parts: left (<code>lewy..j</code>) and right (<code>i..prawy</code>). Without the second call the right part stays unsorted.'), { file: 'Sortowanie.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('algorytmy', 'int[] t = {3, 1, 2};\nint[] u = {1, 2, 3};\nSortowanie.szybkie(t);\nSystem.out.println(t == u);\nSystem.out.println(Arrays.equals(t, u));'), 'Sortowanie.java': QUICK }, ['false\ntrue', 'true\ntrue', 'false\nfalse', 'true\nfalse'], T('<code>==</code> porównuje referencje (to dwie różne tablice), <code>Arrays.equals</code> – zawartość.', '<code>==</code> compares references (two different arrays), <code>Arrays.equals</code> – contents.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test <code>szybkie</code> porównujący wynik z <code>Arrays.sort</code> dla tablicy z duplikatami i liczbami ujemnymi.', 'Write a test of <code>szybkie</code> comparing the result with <code>Arrays.sort</code> for an array with duplicates and negatives.'),
          { 'Sortowanie.java': QUICK }, 'SortowanieTest.java', JT('algorytmy', 'SortowanieTest', [['szybkie_jakArraysSort', 'int[] t = {3, -1, 2, 6, 5, 4, 6, -1};\n']], { imports: ['java.util.Arrays'] }),
          JT('algorytmy', 'SortowanieTest', [['szybkie_jakArraysSort', 'int[] t = {3, -1, 2, 6, 5, 4, 6, -1};\nint[] wzor = t.clone();\nArrays.sort(wzor);\nSortowanie.szybkie(t);\nassertArrayEquals(wzor, t);']]),
          [[T('brak prawej rekurencji', 'no right recursion'), '        szybkie(t, i, prawy);\n', ''], [T('brak lewej rekurencji', 'no left recursion'), '        szybkie(t, lewy, j);\n', ''], [T('pivot zawsze pierwszy i zły podział', 'pivot always first with a bad split'), 'while (t[i] < pivot) {', 'while (t[i] <= pivot && i < prawy) {']],
          T('<code>int[] wzor = t.clone(); Arrays.sort(wzor); Sortowanie.szybkie(t); assertArrayEquals(wzor, t);</code> – np. dla {3, -1, 2, 6, 5, 4, 6, -1}.', '<code>int[] wzor = t.clone(); Arrays.sort(wzor); Sortowanie.szybkie(t); assertArrayEquals(wzor, t);</code>')),
        OUT(3, { 'Main.java': MAIN('algorytmy', 'String[] owoce = {"banan", "Arbuz", "ananas"};\nArrays.sort(owoce);\nSystem.out.println(Arrays.toString(owoce));') }, ['[Arbuz, ananas, banan]', '[ananas, Arbuz, banan]', '[banan, Arbuz, ananas]', '[ananas, banan, Arbuz]'], T('Napisy sortują się według kodów znaków: wielkie litery (A = 65) są przed małymi (a = 97). Do sortowania „po polsku” służy <code>Collator</code>.', 'Strings sort by character codes: capital letters (A = 65) come before lower-case ones (a = 97). For locale-aware sorting use <code>Collator</code>.')),
        QZ(3, T('Test sprawdza tylko własność „każdy ≤ następny”. Który błąd przejdzie?', 'A test checks only the “each ≤ next” property. Which bug passes?'), [T('metoda zamienia wszystkie elementy na zera', 'the method replaces all elements with zeros'), T('sortowanie malejące', 'descending sort'), T('brak sortowania prawej części', 'the right part not sorted'), T('brak jakiegokolwiek sortowania', 'no sorting at all')], T('Same zera są uporządkowane, choć to zupełnie inne dane. Dlatego potrzeba też porównania z wzorcem.', 'All zeros are ordered, although the data is completely different. That is why a comparison with a reference is needed too.')),
        TESTS(3, T('Napisz dwa testy <code>szybkie</code>: tablica samych takich samych liczb i wymieszana tablica {3, 1, 2, 6, 5, 4}.', 'Write two tests of <code>szybkie</code>: an array of identical numbers and the shuffled array {3, 1, 2, 6, 5, 4}.'),
          { 'Sortowanie.java': QUICK }, 'SortowanieTest.java', JT('algorytmy', 'SortowanieTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('algorytmy', 'SortowanieTest', [['szybkie_takieSame', 'int[] t = {6, 6, 6, 6, 6};\nSortowanie.szybkie(t);\nassertArrayEquals(new int[] {6, 6, 6, 6, 6}, t);'], ['szybkie_wymieszana', 'int[] t = {3, 1, 2, 6, 5, 4};\nSortowanie.szybkie(t);\nassertArrayEquals(new int[] {1, 2, 3, 4, 5, 6}, t);']]),
          [[T('brak prawej rekurencji', 'no right recursion'), '        szybkie(t, i, prawy);\n', ''], [T('zamienia tylko gdy i < j', 'swaps only when i < j'), 'if (i <= j) {', 'if (i < j) {']],
          T('Same szóstki wykrywają nieskończoną pętlę przy <code>i &lt; j</code>, a wymieszana tablica – brak rekurencji. Uwaga: tablica odwrotnie posortowana akurat by tego nie wykryła!', 'All sixes catch the endless loop with <code>i &lt; j</code>, and the shuffled array – missing recursion. Note: a reversed array happens not to catch it!'), { min: 2 }),
        IMPL(3, T('Napisz metodę <code>czyPosortowana(int[] t)</code>: <code>true</code>, gdy każdy element ≤ następny (pusta i jednoelementowa też są posortowane).', 'Write <code>czyPosortowana(int[] t)</code>: <code>true</code> when each element ≤ the next (empty and one-element arrays are sorted too).'),
          { 'SortowanieTest.java': JT('algorytmy', 'SortowanieTest', [['posortowana_tak', 'assertTrue(Sortowanie.czyPosortowana(new int[] {1, 2, 2, 5}));'], ['posortowana_nie', 'assertFalse(Sortowanie.czyPosortowana(new int[] {1, 3, 2}));'], ['posortowana_koniec', 'assertFalse(Sortowanie.czyPosortowana(new int[] {1, 2, 3, 0}));'], ['posortowana_pusta', 'assertTrue(Sortowanie.czyPosortowana(new int[0]));'], ['posortowana_jeden', 'assertTrue(Sortowanie.czyPosortowana(new int[] {7}));']]) }, 'Sortowanie.java',
          PK('algorytmy', 'public class Sortowanie {\n\n    public static boolean czyPosortowana(int[] t) {\n        return false;\n    }\n}'), PK('algorytmy', 'public class Sortowanie {\n\n    public static boolean czyPosortowana(int[] t) {\n        for (int i = 0; i < t.length - 1; i++) {\n            if (t[i] > t[i + 1]) {\n                return false;\n            }\n        }\n        return true;\n    }\n}'),
          T('Pętla do <code>t.length - 1</code>: jeśli <code>t[i] &gt; t[i + 1]</code>, zwróć <code>false</code>; po pętli <code>true</code>.', 'A loop to <code>t.length - 1</code>: if <code>t[i] &gt; t[i + 1]</code>, return <code>false</code>; after the loop <code>true</code>.')),
      ],
    },
    {
      id: 'java-szukaj', title: T('Wyszukiwanie: liniowe z wartownikiem i binarne', 'Searching: linear with a sentinel and binary'),
      theory: T(`<p>Metody wyszukiwania zwracają <b>indeks</b> znalezionego elementu albo <code>-1</code>, gdy go nie ma.</p>
${PRE(SZUKAJ)}
${TABLE(['wariant', 'jak działa', 'koszt'], [
  ['liniowe z wartownikiem', 'kopia o 1 dłuższa; pętla nie sprawdza końca tablicy', 'do n + 1 porównań, ale prostszy warunek'],
  ['binarne', 'połowienie przedziału – tablica musi być <b>posortowana</b>', 'ok. log₂ n porównań'],
])}
${TABLE(['przypadek', 'oczekiwany wynik'], [
  ['element na początku / w środku / na końcu', 'jego indeks'],
  ['brak elementu', '<code>-1</code>'],
  ['pusta tablica', '<code>-1</code>'],
  ['duplikaty (liniowe)', 'indeks <b>pierwszego</b> wystąpienia'],
])}
${EXAM('test „brak elementu” jest obowiązkowy – to w nim najczęściej siedzą błędy (np. zwracanie długości tablicy zamiast −1).')}`,
      `<p>Search methods return the <b>index</b> of the found element or <code>-1</code> when it is missing.</p>
${PRE(SZUKAJ)}
${TABLE(['variant', 'how it works', 'cost'], [
  ['linear with a sentinel', 'a copy 1 longer; the loop does not check the array end', 'up to n + 1 comparisons, but a simpler condition'],
  ['binary', 'halving the range – the array must be <b>sorted</b>', 'about log₂ n comparisons'],
])}
${TABLE(['case', 'expected result'], [
  ['element at the start / middle / end', 'its index'],
  ['missing element', '<code>-1</code>'],
  ['empty array', '<code>-1</code>'],
  ['duplicates (linear)', 'the index of the <b>first</b> occurrence'],
])}
${EXAM('the “missing element” test is mandatory – that is where bugs most often hide (e.g. returning the array length instead of −1).')}`),
      ex: [
        EX(WT([['liniowe_wSrodku', 'assertEquals(2, Wyszukiwanie.liniowe(new int[] {4, 8, 15, 16}, 15));'], ['liniowe_brak', 'assertEquals(-1, Wyszukiwanie.liniowe(new int[] {4, 8, 15, 16}, 23));'], ['binarne_ostatni', 'assertEquals(3, Wyszukiwanie.binarne(new int[] {4, 8, 15, 16}, 16));'], ['binarne_brak', 'assertEquals(-1, Wyszukiwanie.binarne(new int[] {4, 8, 15, 16}, 5));']]), T('Znalezione indeksy i −1 dla brakujących wartości.', 'Found indices and −1 for missing values.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Po co jest wartownik w wyszukiwaniu liniowym?', 'What is the sentinel for in linear search?'), [T('pętla zawsze znajdzie element, więc nie trzeba w niej sprawdzać końca tablicy', 'the loop always finds the element, so it need not check the array end'), T('żeby tablica była posortowana', 'to keep the array sorted'), T('żeby zwracać -1', 'to return -1'), T('żeby szukać od końca', 'to search from the end')], T('Szukana wartość dopisana na końcu kopii zatrzyma pętlę <code>while (z[i] != x)</code>.', 'The searched value appended at the end of the copy stops the <code>while (z[i] != x)</code> loop.')),
        QZ(1, T('Jaki warunek musi spełniać tablica w wyszukiwaniu binarnym?', 'What must the array satisfy for binary search?'), [T('musi być posortowana', 'it must be sorted'), T('musi mieć parzystą długość', 'it must have an even length'), T('nie może mieć zer', 'it must have no zeros'), T('żaden', 'nothing')], T('Połowienie ma sens tylko, gdy wiadomo, po której stronie środka może być szukana wartość.', 'Halving makes sense only when you know on which side of the middle the value can be.')),
        QZ(1, T('Co zwraca <code>liniowe(new int[] {5, 7, 5}, 5)</code>?', 'What does <code>liniowe(new int[] {5, 7, 5}, 5)</code> return?'), ['0', '2', '-1', '1'], T('Pierwsze wystąpienie 5 jest na indeksie 0.', 'The first occurrence of 5 is at index 0.')),
        FILL(1, T('Wpisz wynik oczekiwany dla brakującego elementu.', 'Enter the expected result for a missing element.'), WT([['binarne_brak', 'assertEquals(___, Wyszukiwanie.binarne(new int[] {1, 3, 5}, 4));']]), ['-1'], T('Brak elementu = <code>-1</code>.', 'Missing element = <code>-1</code>.')),
        FILL(1, T('Wpisz indeks liczby 16 w tablicy {4, 8, 15, 16}.', 'Enter the index of 16 in {4, 8, 15, 16}.'), WT([['liniowe_16', 'assertEquals(___, Wyszukiwanie.liniowe(new int[] {4, 8, 15, 16}, 16));']]), ['3'], T('Indeksy liczymy od 0: 4→0, 8→1, 15→2, 16→3.', 'Indices count from 0: 4→0, 8→1, 15→2, 16→3.')),
        RES(2, WT([['liniowe_pusta', 'assertEquals(-1, Wyszukiwanie.liniowe(new int[0], 7));'], ['binarne_pusta', 'assertEquals(-1, Wyszukiwanie.binarne(new int[0], 7));'], ['binarne_pierwszy', 'assertEquals(0, Wyszukiwanie.binarne(new int[] {2, 4, 6}, 2));'], ['binarne_nieposortowana', 'assertEquals(0, Wyszukiwanie.binarne(new int[] {9, 1, 5}, 9));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Dla nieposortowanej {9, 1, 5} środek to 1 &lt; 9, więc szukanie idzie w prawo i nie znajduje 9 – wynik −1.', 'For the unsorted {9, 1, 5} the middle is 1 &lt; 9, so the search goes right and misses 9 – result −1.')),
        WHICH(2, WT([['liniowe_ostatni', 'assertEquals(2, Wyszukiwanie.liniowe(new int[] {1, 2, 3}, 3));'], ['liniowe_duplikat', 'assertEquals(2, Wyszukiwanie.liniowe(new int[] {7, 1, 7}, 7));'], ['binarne_srodek', 'assertEquals(1, Wyszukiwanie.binarne(new int[] {1, 2, 3}, 2));']]), ['liniowe_duplikat()', 'liniowe_ostatni()', '—', 'liniowe_duplikat(), binarne_srodek()'], T('Liniowe zwraca <b>pierwsze</b> wystąpienie 7 – indeks 0, nie 2.', 'Linear search returns the <b>first</b> occurrence of 7 – index 0, not 2.')),
        BUG(2, { 'Wyszukiwanie.java': SZUKAJ.replace('return i < t.length ? i : -1;', 'return i;'), 'WyszukiwanieTest.java': JT('algorytmy', 'WyszukiwanieTest', [['liniowe_jest', 'assertEquals(1, Wyszukiwanie.liniowe(new int[] {3, 6, 9}, 6));'], ['liniowe_brak', 'assertEquals(-1, Wyszukiwanie.liniowe(new int[] {3, 6, 9}, 4));']]) }, 'return i;', 'return i < t.length ? i : -1;', T('Gdy pętla zatrzyma się na wartowniku, <code>i == t.length</code> – to znaczy „nie znaleziono” i trzeba zwrócić −1.', 'When the loop stops on the sentinel, <code>i == t.length</code> – it means “not found” and −1 must be returned.'), { file: 'Wyszukiwanie.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('algorytmy', 'int[] t = {10, 20, 30, 40, 50};\nSystem.out.println(Wyszukiwanie.binarne(t, 40));\nSystem.out.println(Wyszukiwanie.binarne(t, 35));\nSystem.out.println(Arrays.binarySearch(t, 40));'), 'Wyszukiwanie.java': SZUKAJ }, ['3\n-1\n3', '4\n-1\n4', '3\n-4\n3', '3\n0\n3'], T('40 ma indeks 3; 35 nie ma → −1. Wbudowane <code>Arrays.binarySearch</code> też zwraca 3.', '40 has index 3; 35 is missing → −1. The built-in <code>Arrays.binarySearch</code> also returns 3.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz testy <code>binarne</code>: element pierwszy, ostatni i brakujący (tablica {2, 4, 6, 8, 10}).', 'Write tests of <code>binarne</code>: the first element, the last one and a missing one (array {2, 4, 6, 8, 10}).'),
          { 'Wyszukiwanie.java': SZUKAJ }, 'WyszukiwanieTest.java', JT('algorytmy', 'WyszukiwanieTest', [], { imports: ['org.junit.jupiter.api.Test'], fields: 'private final int[] t = {2, 4, 6, 8, 10};' }),
          JT('algorytmy', 'WyszukiwanieTest', [['binarne_pierwszy', 'assertEquals(0, Wyszukiwanie.binarne(t, 2));'], ['binarne_ostatni', 'assertEquals(4, Wyszukiwanie.binarne(t, 10));'], ['binarne_brak', 'assertEquals(-1, Wyszukiwanie.binarne(t, 5));']], { fields: 'private final int[] t = {2, 4, 6, 8, 10};' }),
          [[T('warunek lewy < prawy', 'condition lewy < prawy'), 'while (lewy <= prawy) {', 'while (lewy < prawy) {'], [T('zwraca lewy zamiast -1', 'returns lewy instead of -1'), '        return -1;\n    }\n}', '        return lewy;\n    }\n}'], [T('prawy = t.length', 'prawy = t.length'), 'int lewy = 0, prawy = t.length - 1;', 'int lewy = 0, prawy = t.length - 2;']],
          T('Krańce (indeks 0 i 4) wykrywają złe warunki pętli, a brakujący element – zły wynik „nie znaleziono”.', 'The edges (index 0 and 4) catch wrong loop conditions, and the missing element – a wrong “not found” result.'), { min: 3 }),
        IMPL(3, T('Napisz <code>binarne</code> – wyszukiwanie binarne zwracające indeks albo −1.', 'Write <code>binarne</code> – a binary search returning the index or −1.'),
          { 'WyszukiwanieTest.java': JT('algorytmy', 'WyszukiwanieTest', [['binarne_srodek', 'assertEquals(2, Wyszukiwanie.binarne(new int[] {1, 3, 5, 7, 9}, 5));'], ['binarne_pierwszy', 'assertEquals(0, Wyszukiwanie.binarne(new int[] {1, 3, 5, 7, 9}, 1));'], ['binarne_ostatni', 'assertEquals(4, Wyszukiwanie.binarne(new int[] {1, 3, 5, 7, 9}, 9));'], ['binarne_brak', 'assertEquals(-1, Wyszukiwanie.binarne(new int[] {1, 3, 5, 7, 9}, 4));'], ['binarne_pusta', 'assertEquals(-1, Wyszukiwanie.binarne(new int[0], 1));']]) }, 'Wyszukiwanie.java',
          PK('algorytmy', 'public class Wyszukiwanie {\n\n    public static int binarne(int[] t, int x) {\n        return -1;\n    }\n}'), PK('algorytmy', 'public class Wyszukiwanie {\n\n    public static int binarne(int[] t, int x) {\n        int lewy = 0, prawy = t.length - 1;\n        while (lewy <= prawy) {\n            int srodek = (lewy + prawy) / 2;\n            if (t[srodek] == x) {\n                return srodek;\n            }\n            if (t[srodek] < x) {\n                lewy = srodek + 1;\n            } else {\n                prawy = srodek - 1;\n            }\n        }\n        return -1;\n    }\n}'),
          T('<code>lewy = 0, prawy = t.length - 1</code>; dopóki <code>lewy &lt;= prawy</code>: środek, porównanie, przesunięcie lewego albo prawego końca.', '<code>lewy = 0, prawy = t.length - 1</code>; while <code>lewy &lt;= prawy</code>: middle, comparison, moving the left or right end.')),
        TESTS(3, T('Napisz testy <code>liniowe</code>: duplikat (indeks pierwszego wystąpienia), brak elementu i element ostatni.', 'Write tests of <code>liniowe</code>: a duplicate (index of the first occurrence), a missing element and the last element.'),
          { 'Wyszukiwanie.java': SZUKAJ }, 'WyszukiwanieTest.java', JT('algorytmy', 'WyszukiwanieTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('algorytmy', 'WyszukiwanieTest', [['liniowe_duplikat_pierwszy', 'assertEquals(1, Wyszukiwanie.liniowe(new int[] {4, 9, 9}, 9));'], ['liniowe_brak', 'assertEquals(-1, Wyszukiwanie.liniowe(new int[] {4, 9, 9}, 5));'], ['liniowe_ostatni', 'assertEquals(2, Wyszukiwanie.liniowe(new int[] {4, 9, 1}, 1));']]),
          [[T('zwraca długość zamiast -1', 'returns the length instead of -1'), 'return i < t.length ? i : -1;', 'return i;'], [T('nie kopiuje ostatniego elementu', 'does not copy the last element'), 'int[] z = Arrays.copyOf(t, t.length + 1);', 'int[] z = Arrays.copyOf(Arrays.copyOf(t, Math.max(0, t.length - 1)), t.length + 1);'], [T('szuka od końca', 'searches from the end'), 'int i = 0;\n        while (z[i] != x) {\n            i++;\n        }\n        return i < t.length ? i : -1;', 'for (int k = t.length - 1; k >= 0; k--) {\n            if (t[k] == x) {\n                return k;\n            }\n        }\n        return -1;']],
          T('Duplikat wykrywa szukanie od końca, brak elementu – zły wynik −1, a ostatni element – zgubienie końca tablicy.', 'A duplicate catches searching from the end, a missing element – the wrong −1 result, and the last element – losing the array end.'), { min: 3 }),
        QZ(3, T('Ile porównań wykona wyszukiwanie binarne w najgorszym razie dla 1024 posortowanych liczb?', 'How many comparisons does binary search make at worst for 1024 sorted numbers?'), [T('około 10–11', 'about 10–11'), '1024', '512', '1'], T('Każdy krok połowi przedział: 2¹⁰ = 1024, więc ok. 10 kroków (+1 na ostateczne sprawdzenie).', 'Each step halves the range: 2¹⁰ = 1024, so about 10 steps (+1 for the final check).')),
      ],
    },
  ],
});

// zadania praktyczne
const SRT = (tests, o) => JT('algorytmy', 'SortowanieTest', tests, o);
const WST = (tests, o) => JT('algorytmy', 'WyszukiwanieTest', tests, o);
MORE('sortowanie', 0, [
  TESTS(1, T('Napisz test <code>babelkowe</code>: tablica odwrócona {3, 2, 1} po sortowaniu to {1, 2, 3} (<code>assertArrayEquals</code>).', 'Write a test of <code>babelkowe</code>: the reversed array {3, 2, 1} after sorting is {1, 2, 3} (<code>assertArrayEquals</code>).'), { 'Sortowanie.java': BABEL }, 'SortowanieTest.java', SRT([['babelkowe_odwrocona', '']]),
    SRT([['babelkowe_odwrocona', 'assertArrayEquals(new int[] {1, 2, 3}, Sortowanie.babelkowe(new int[] {3, 2, 1}));']]),
    [[T('sortuje malejąco', 'sorts descending'), 'if (t[j] > t[j + 1]) {', 'if (t[j] < t[j + 1]) {'], [T('za mało przebiegów', 'too few passes'), 'for (int i = 0; i < t.length - 1; i++) {\n            for (int j = 0; j < t.length - 1 - i; j++) {', 'for (int i = 0; i < t.length - 2; i++) {\n            for (int j = 0; j < t.length - 1 - i; j++) {']],
    T('Tablice porównujesz przez <code>assertArrayEquals(oczekiwana, wynik)</code> – <code>assertEquals</code> porównałby referencje.', 'You compare arrays with <code>assertArrayEquals(expected, result)</code> – <code>assertEquals</code> would compare references.')),
  TESTS(2, T('Napisz test <code>wybieranie</code> dla liczb ujemnych i powtórzeń: {0, -5, 3, -5} → {-5, -5, 0, 3}.', 'Write a test of <code>wybieranie</code> for negative numbers and repetitions: {0, -5, 3, -5} → {-5, -5, 0, 3}.'), { 'Sortowanie.java': BABEL }, 'SortowanieTest.java', SRT([['wybieranie_ujemneIPowtorzenia', '']]),
    SRT([['wybieranie_ujemneIPowtorzenia', 'int[] t = {0, -5, 3, -5};\nSortowanie.wybieranie(t);\nassertArrayEquals(new int[] {-5, -5, 0, 3}, t);']]),
    [[T('szuka maksimum', 'looks for the maximum'), 'if (t[j] < t[min]) {', 'if (t[j] > t[min]) {'], [T('pomija sąsiada', 'skips the neighbour'), 'for (int j = i + 1; j < t.length; j++) {', 'for (int j = i + 2; j < t.length; j++) {']],
    T('<code>wybieranie</code> sortuje w miejscu – wywołaj je i sprawdź tę samą tablicę.', '<code>wybieranie</code> sorts in place – call it and check the same array.')),
]);
MORE('sortowanie', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Sortowanie</code> metodę <code>public static int[] malejaco(int[] t)</code> – posortowana malejąco <b>kopia</b> (skorzystaj z <code>szybkie</code>).', 'The tests are ready. Add <code>public static int[] malejaco(int[] t)</code> to the <code>Sortowanie</code> class – a descending sorted <b>copy</b> (use <code>szybkie</code>).'), { 'SortowanieTest.java': SRT([['malejaco_trzy', 'assertArrayEquals(new int[] {9, 4, 1}, Sortowanie.malejaco(new int[] {4, 9, 1}));'], ['malejaco_nieZmieniaWejscia', 'int[] t = {4, 9, 1};\nSortowanie.malejaco(t);\nassertArrayEquals(new int[] {4, 9, 1}, t);'], ['malejaco_pusta', 'assertEquals(0, Sortowanie.malejaco(new int[0]).length);']]) }, 'Sortowanie.java', QUICK.replace('    private static void szybkie', '    // TODO: public static int[] malejaco(int[] t)\n\n    private static void szybkie'), QUICK.replace('    private static void szybkie', '    public static int[] malejaco(int[] t) {\n        int[] k = t.clone();\n        szybkie(k);\n        int[] w = new int[k.length];\n        for (int i = 0; i < k.length; i++) {\n            w[i] = k[k.length - 1 - i];\n        }\n        return w;\n    }\n\n    private static void szybkie'), T('<code>int[] k = t.clone(); szybkie(k);</code>, potem przepisz <code>k</code> od końca do nowej tablicy.', '<code>int[] k = t.clone(); szybkie(k);</code>, then copy <code>k</code> from the end into a new array.')),
  TESTS(3, T('Napisz test własności: dla wielu tablic (długości 0–8, powtórzenia, liczby ujemne) wynik <code>szybkie</code> ma być równy wynikowi <code>Arrays.sort</code>.', 'Write a property test: for many arrays (lengths 0–8, repetitions, negative numbers) the result of <code>szybkie</code> must equal the result of <code>Arrays.sort</code>.'), { 'Sortowanie.java': QUICK }, 'SortowanieTest.java', SRT([['szybkie_jakArraysSort', '']]),
    SRT([['szybkie_jakArraysSort', 'for (int n = 0; n <= 8; n++) {\n    int[] t = new int[n];\n    for (int i = 0; i < n; i++) {\n        t[i] = (i * 7 + n) % 5 - 2;\n    }\n    int[] wzor = t.clone();\n    Arrays.sort(wzor);\n    Sortowanie.szybkie(t);\n    assertArrayEquals(wzor, t, "n = " + n);\n}']]),
    [[T('nie sortuje par', 'does not sort pairs'), 'if (lewy >= prawy) {', 'if (lewy + 1 >= prawy) {'], [T('pomija element po prawej', 'skips an element on the right'), 'szybkie(t, i, prawy);', 'szybkie(t, i + 1, prawy);'], [T('pomija element po lewej', 'skips an element on the left'), 'szybkie(t, lewy, j);', 'szybkie(t, lewy, j - 1);']],
    T('Wygeneruj tablice w pętli (np. <code>(i * 7 + n) % 5 - 2</code>), posortuj kopię przez <code>Arrays.sort</code> i porównaj. Arrays.sort jest tu „wyrocznią”.', 'Generate arrays in a loop (e.g. <code>(i * 7 + n) % 5 - 2</code>), sort a copy with <code>Arrays.sort</code> and compare. Arrays.sort is the “oracle” here.')),
]);
MORE('sortowanie', 2, [
  TESTS(2, T('Napisz testy przypadków skrajnych <code>binarne</code>: pusta tablica (−1) i tablica jednoelementowa {7} (szukane 7 → 0).', 'Write edge-case tests of <code>binarne</code>: an empty array (−1) and a one-element array {7} (searching 7 → 0).'), { 'Wyszukiwanie.java': SZUKAJ }, 'WyszukiwanieTest.java', WST([['binarne_pusta', ''], ['binarne_jedenElement', '']]),
    WST([['binarne_pusta', 'assertEquals(-1, Wyszukiwanie.binarne(new int[0], 5));'], ['binarne_jedenElement', 'assertEquals(0, Wyszukiwanie.binarne(new int[] {7}, 7));']]),
    [[T('&lt; zamiast &lt;=', '&lt; instead of &lt;='), 'while (lewy <= prawy) {', 'while (lewy < prawy) {'], [T('prawy poza tablicą', 'prawy outside the array'), 'int lewy = 0, prawy = t.length - 1;', 'int lewy = 0, prawy = t.length;']],
    T('Najmniejsze tablice to wartości brzegowe pętli: dla jednego elementu <code>lewy == prawy</code>.', 'The smallest arrays are the boundary values of the loop: for one element <code>lewy == prawy</code>.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Wyszukiwanie</code> metodę <code>public static int pierwszyNieMniejszy(int[] t, int x)</code> – w posortowanej tablicy indeks pierwszego elementu ≥ x (albo <code>t.length</code>). Użyj wyszukiwania binarnego.', 'The tests are ready. Add <code>public static int pierwszyNieMniejszy(int[] t, int x)</code> to the <code>Wyszukiwanie</code> class – in a sorted array the index of the first element ≥ x (or <code>t.length</code>). Use binary search.'), { 'WyszukiwanieTest.java': WST([['pierwszyNieMniejszy_powtorzenia', 'assertEquals(1, Wyszukiwanie.pierwszyNieMniejszy(new int[] {1, 3, 3, 3, 8}, 3));'], ['pierwszyNieMniejszy_pomiedzy', 'assertEquals(4, Wyszukiwanie.pierwszyNieMniejszy(new int[] {1, 3, 3, 3, 8}, 4));'], ['pierwszyNieMniejszy_wiekszy', 'assertEquals(3, Wyszukiwanie.pierwszyNieMniejszy(new int[] {1, 3, 8}, 9));'], ['pierwszyNieMniejszy_mniejszy', 'assertEquals(0, Wyszukiwanie.pierwszyNieMniejszy(new int[] {1, 3, 8}, -4));'], ['pierwszyNieMniejszy_pusta', 'assertEquals(0, Wyszukiwanie.pierwszyNieMniejszy(new int[0], 1));']]) }, 'Wyszukiwanie.java', SZUKAJ.replace('\n}\n', '\n\n    // TODO: public static int pierwszyNieMniejszy(int[] t, int x)\n}\n'), SZUKAJ.replace('\n}\n', '\n\n    public static int pierwszyNieMniejszy(int[] t, int x) {\n        int lewy = 0, prawy = t.length;\n        while (lewy < prawy) {\n            int srodek = (lewy + prawy) / 2;\n            if (t[srodek] < x) {\n                lewy = srodek + 1;\n            } else {\n                prawy = srodek;\n            }\n        }\n        return lewy;\n    }\n}\n'), T('Przedział półotwarty [lewy, prawy) z <code>prawy = t.length</code>; gdy <code>t[srodek] &lt; x</code> → <code>lewy = srodek + 1</code>, inaczej <code>prawy = srodek</code>; wynik <code>lewy</code>.', 'A half-open range [lewy, prawy) with <code>prawy = t.length</code>; when <code>t[srodek] &lt; x</code> → <code>lewy = srodek + 1</code>, otherwise <code>prawy = srodek</code>; the result is <code>lewy</code>.')),
]);
