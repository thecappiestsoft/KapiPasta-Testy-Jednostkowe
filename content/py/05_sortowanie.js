// Dział 5: Testowanie algorytmów sortowania i wyszukiwania
const SORT = c`def sortuj_babelkowo(t):
    t = list(t)
    n = len(t)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if t[j] > t[j + 1]:
                t[j], t[j + 1] = t[j + 1], t[j]
    return t


def sortuj_przez_wybieranie(t):
    t = list(t)
    for i in range(len(t)):
        m = i
        for j in range(i + 1, len(t)):
            if t[j] < t[m]:
                m = j
        t[i], t[m] = t[m], t[i]
    return t
`;
const QUICK = c`def quicksort(t):
    if len(t) <= 1:
        return list(t)
    pivot = t[0]
    mniejsze = [x for x in t[1:] if x < pivot]
    wieksze = [x for x in t[1:] if x >= pivot]
    return quicksort(mniejsze) + [pivot] + quicksort(wieksze)
`;
const SZUKAJ = c`def szukaj_z_wartownikiem(t, x):
    t = list(t) + [x]
    i = 0
    while t[i] != x:
        i += 1
    if i == len(t) - 1:
        return -1
    return i


def szukaj_binarnie(t, x):
    lewy, prawy = 0, len(t) - 1
    while lewy <= prawy:
        srodek = (lewy + prawy) // 2
        if t[srodek] == x:
            return srodek
        if t[srodek] < x:
            lewy = srodek + 1
        else:
            prawy = srodek - 1
    return -1
`;
const ST = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'sortowanie',
  icon: { strazak: '🧯', fotograf: '🗂️', nauczyciel: '📊' },
  name: { neutral: T('Sortowanie i wyszukiwanie', 'Sorting and searching'), strazak: T('Kolejka zgłoszeń', 'The call queue'), fotograf: T('Album i katalog zdjęć', 'Album and photo catalogue'), nauczyciel: T('Lista klasowa', 'The class list') },
  topic: T('sortowanie bąbelkowe, przez wybieranie, szybkie; wyszukiwanie liniowe z wartownikiem i binarne', 'bubble, selection and quick sort; linear search with a sentinel and binary search'),
  outcomes: T('Sprawdza testami poprawność posortowanych tablic/list oraz indeksy zwracane przez wyszukiwanie liniowe (z wartownikiem) i binarne.', 'Checks with tests that arrays/lists are sorted correctly and that linear (sentinel) and binary search return the right indexes.'),
  lessons: [
    {
      id: 'py-babel', title: T('Sortowanie bąbelkowe i przez wybieranie', 'Bubble sort and selection sort'),
      theory: T(`<p>Wynik sortowania to lista – porównujemy ją <b>w całości</b> z oczekiwaną: <code>assertEqual(sortuj([3, 1, 2]), [1, 2, 3])</code>. Ale jedna lista to za mało. Klasyczny zestaw przypadków dla sortowania:</p>
${TABLE(['przypadek', 'dane', 'oczekiwane'], [
  ['pusta lista', '<code>[]</code>', '<code>[]</code>'],
  ['jeden element', '<code>[7]</code>', '<code>[7]</code>'],
  ['typowa', '<code>[5, 2, 9, 1]</code>', '<code>[1, 2, 5, 9]</code>'],
  ['już posortowana', '<code>[1, 2, 3]</code>', '<code>[1, 2, 3]</code>'],
  ['odwrotnie posortowana', '<code>[3, 2, 1]</code>', '<code>[1, 2, 3]</code>'],
  ['powtórzenia', '<code>[2, 1, 2, 1]</code>', '<code>[1, 1, 2, 2]</code>'],
  ['liczby ujemne', '<code>[0, -5, 3]</code>', '<code>[-5, 0, 3]</code>'],
])}
<p>Pewnym „wzorcem” jest wbudowana funkcja <code>sorted()</code>: <code>assertEqual(sortuj(dane), sorted(dane))</code>. Warto też sprawdzić, czy funkcja <b>nie zmienia</b> listy wejściowej (jeśli tak mówi specyfikacja).</p>
${PRE(SORT.split('\n\n\n')[0])}`,
      `<p>A sort returns a list – we compare it <b>as a whole</b> with the expected one: <code>assertEqual(sortuj([3, 1, 2]), [1, 2, 3])</code>. But one list is too little. The classic set of cases for sorting:</p>
${TABLE(['case', 'data', 'expected'], [
  ['empty list', '<code>[]</code>', '<code>[]</code>'],
  ['one element', '<code>[7]</code>', '<code>[7]</code>'],
  ['typical', '<code>[5, 2, 9, 1]</code>', '<code>[1, 2, 5, 9]</code>'],
  ['already sorted', '<code>[1, 2, 3]</code>', '<code>[1, 2, 3]</code>'],
  ['reverse sorted', '<code>[3, 2, 1]</code>', '<code>[1, 2, 3]</code>'],
  ['duplicates', '<code>[2, 1, 2, 1]</code>', '<code>[1, 1, 2, 2]</code>'],
  ['negative numbers', '<code>[0, -5, 3]</code>', '<code>[-5, 0, 3]</code>'],
])}
<p>A reliable “reference” is the built-in <code>sorted()</code>: <code>assertEqual(sortuj(dane), sorted(dane))</code>. It is also worth checking that the function <b>does not change</b> the input list (if the specification says so).</p>
${PRE(SORT.split('\n\n\n')[0])}`),
      ex: [
        EX({ 'sortowanie.py': SORT, 'test_sortowanie.py': ST('from sortowanie import sortuj_babelkowo', 'TestBabelkowe', [['test_pusta_lista', 'self.assertEqual(sortuj_babelkowo([]), [])'], ['test_typowa_lista', 'self.assertEqual(sortuj_babelkowo([5, 2, 9, 1]), [1, 2, 5, 9])'], ['test_odwrotnie_posortowana', 'self.assertEqual(sortuj_babelkowo([3, 2, 1]), [1, 2, 3])'], ['test_powtorzenia', 'self.assertEqual(sortuj_babelkowo([2, 1, 2, 1]), [1, 1, 2, 2])'], ['test_nie_zmienia_wejscia', 'dane = [3, 1, 2]\nsortuj_babelkowo(dane)\nself.assertEqual(dane, [3, 1, 2])']]) }, T('Pięć przypadków dla sortowania bąbelkowego.', 'Five cases for bubble sort.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jak najprościej sprawdzić wynik sortowania <code>[4, 1, 3]</code>?', 'What is the simplest way to check the result of sorting <code>[4, 1, 3]</code>?'), ['self.assertEqual(sortuj([4, 1, 3]), [1, 3, 4])', 'self.assertTrue(sortuj([4, 1, 3]))', 'self.assertIn(1, sortuj([4, 1, 3]))', 'self.assertEqual(len(sortuj([4, 1, 3])), 3)'], T('Porównujemy całą listę – tylko to sprawdza i elementy, i kolejność.', 'We compare the whole list – only that checks both the elements and the order.')),
        FILL(1, T('Uzupełnij oczekiwane listy.', 'Complete the expected lists.'), { 'sortowanie.py': SORT, 'test_sortowanie.py': ST('from sortowanie import sortuj_przez_wybieranie', 'TestWybieranie', [['test_typowa', 'self.assertEqual(sortuj_przez_wybieranie([9, 4, 7]), ___)'], ['test_jeden_element', 'self.assertEqual(sortuj_przez_wybieranie([5]), ___)']]) }, [['[4, 7, 9]', '[4,7,9]'], '[5]'], T('[9, 4, 7] → [4, 7, 9]; lista jednoelementowa się nie zmienia.', '[9, 4, 7] → [4, 7, 9]; a one-element list stays the same.')),
        RES(1, { 'sortowanie.py': SORT, 'test_sortowanie.py': ST('from sortowanie import sortuj_babelkowo', 'TestBabelkowe', [['test_ujemne', 'self.assertEqual(sortuj_babelkowo([0, -5, 3]), [-5, 0, 3])'], ['test_malejaco', 'self.assertEqual(sortuj_babelkowo([1, 2, 3]), [3, 2, 1])'], ['test_pusta', 'self.assertEqual(sortuj_babelkowo([]), [])']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Sortowanie jest rosnące – test oczekujący [3, 2, 1] jest czerwony.', 'Sorting is ascending – the test expecting [3, 2, 1] is red.')),
        QZ(1, T('Który przypadek testowy sprawdza, czy algorytm radzi sobie z <b>powtórzeniami</b>?', 'Which test case checks how the algorithm handles <b>duplicates</b>?'), ['[2, 1, 2, 1] → [1, 1, 2, 2]', '[3, 2, 1] → [1, 2, 3]', '[] → []', '[7] → [7]'], T('Powtórzenia to częsty kłopot, np. przy złym warunku porównania.', 'Duplicates are a common trouble spot, e.g. with a wrong comparison.')),
        BUG(1, { 'sortowanie.py': SORT, 'test_sortowanie.py': ST('from sortowanie import sortuj_babelkowo', 'TestBabelkowe', [['test_typowa', 'self.assertEqual(sortuj_babelkowo([8, 3, 5]), [3, 8, 5])']]) }, '[3, 8, 5]', '        self.assertEqual(sortuj_babelkowo([8, 3, 5]), [3, 5, 8])', T('Oczekiwana lista nie jest posortowana – powinno być [3, 5, 8].', 'The expected list is not sorted – it should be [3, 5, 8].'), { noerr: true }),
        WHICH(2, { 'sortowanie.py': SORT.replace('for i in range(n - 1):', 'for i in range(1):'), 'test_sortowanie.py': ST('from sortowanie import sortuj_babelkowo', 'TestBabelkowe', [['test_dwa_elementy', 'self.assertEqual(sortuj_babelkowo([2, 1]), [1, 2])'], ['test_posortowana', 'self.assertEqual(sortuj_babelkowo([1, 2, 3]), [1, 2, 3])'], ['test_odwrotna', 'self.assertEqual(sortuj_babelkowo([3, 2, 1]), [1, 2, 3])']]) }, ['test_odwrotna', 'test_dwa_elementy', 'test_dwa_elementy, test_odwrotna', '—'],
          T('Jeden przebieg pętli zewnętrznej wystarczy dla 2 elementów i dla listy posortowanej, ale nie dla [3, 2, 1] – dlatego warto testować listę odwrotnie posortowaną.', 'One outer pass is enough for 2 elements and a sorted list, but not for [3, 2, 1] – that is why testing a reverse-sorted list is worth it.')),
        FILL(2, T('Użyj wbudowanej funkcji jako wzorca.', 'Use the built-in function as the reference.'), { 'sortowanie.py': SORT, 'test_sortowanie.py': ST('from sortowanie import sortuj_przez_wybieranie', 'TestWybieranie', [['test_zgodnosc_z_wbudowanym', 'dane = [12, -4, 7, 7, 0, 33, 5]\nself.assertEqual(sortuj_przez_wybieranie(dane), ___(dane))']]) }, ['sorted'], T('<code>sorted(dane)</code> zwraca nową, posortowaną listę – dobry wzorzec.', '<code>sorted(dane)</code> returns a new sorted list – a good reference.')),
        QZ(2, T('Specyfikacja: „funkcja zwraca posortowaną KOPIĘ i nie zmienia listy wejściowej”. Jak to sprawdzić?', 'Spec: “the function returns a sorted COPY and does not change the input list”. How do you check it?'), [T('Po wywołaniu sprawdzić, że lista wejściowa ma dalej ten sam porządek', 'After the call check that the input list still has the same order'), T('Sprawdzić tylko wynik funkcji', 'Check only the result'), T('Sprawdzić, że wynik ma tę samą długość', 'Check that the result has the same length'), T('Nie da się tego przetestować', 'It cannot be tested')], T('<code>dane = [3, 1, 2]; sortuj(dane); self.assertEqual(dane, [3, 1, 2])</code>.', '<code>dane = [3, 1, 2]; sortuj(dane); self.assertEqual(dane, [3, 1, 2])</code>.')),
        TESTS(2, T('Napisz testy sortowania bąbelkowego, które wykryją każdy z błędów (pomyśl o liście odwrotnie posortowanej i o powtórzeniach).', 'Write bubble-sort tests that catch every bug (think of a reverse-sorted list and duplicates).'),
          { 'sortowanie.py': SORT }, 'test_sortowanie.py', 'import unittest\nfrom sortowanie import sortuj_babelkowo\n',
          ST('from sortowanie import sortuj_babelkowo', 'TestBabelkowe', [['test_odwrotnie_posortowana', 'self.assertEqual(sortuj_babelkowo([5, 4, 3, 2, 1]), [1, 2, 3, 4, 5])'], ['test_powtorzenia', 'self.assertEqual(sortuj_babelkowo([2, 1, 2, 1]), [1, 1, 2, 2])']], { main: false }),
          [[T('tylko jeden przebieg', 'only one pass'), 'for i in range(n - 1):', 'for i in range(1):'], [T('sortuje malejąco', 'sorts descending'), 'if t[j] > t[j + 1]:', 'if t[j] < t[j + 1]:'], [T('wewnętrzna pętla o 1 za krótka', 'inner loop one too short'), 'range(n - 1 - i)', 'range(n - 2 - i)'], [T('gubi duplikaty', 'loses duplicates'), '    return t\n\n\ndef sortuj_przez', '    return sorted(set(t))\n\n\ndef sortuj_przez']],
          T('Lista odwrotnie posortowana wymaga wszystkich przebiegów, a powtórzenia wykryją „gubienie” elementów.', 'A reverse-sorted list needs all the passes, and duplicates catch “losing” elements.'), { min: 2 }),
        TESTS(2, T('Napisz testy sortowania przez wybieranie: lista typowa, pusta i z liczbami ujemnymi.', 'Write selection-sort tests: a typical list, an empty one and one with negative numbers.'),
          { 'sortowanie.py': SORT }, 'test_sortowanie.py', 'import unittest\nfrom sortowanie import sortuj_przez_wybieranie\n',
          ST('from sortowanie import sortuj_przez_wybieranie', 'TestWybieranie', [['test_typowa', 'self.assertEqual(sortuj_przez_wybieranie([4, 1, 3, 2]), [1, 2, 3, 4])'], ['test_pusta', 'self.assertEqual(sortuj_przez_wybieranie([]), [])'], ['test_ujemne', 'self.assertEqual(sortuj_przez_wybieranie([0, -7, 5, -1]), [-7, -1, 0, 5])']], { main: false }),
          [[T('szuka maksimum zamiast minimum', 'finds the max instead of the min'), 'if t[j] < t[m]:', 'if t[j] > t[m]:'], [T('pętla wewnętrzna od i + 2', 'inner loop from i + 2'), 'range(i + 1, len(t))', 'range(i + 2, len(t))'], [T('pomija ostatni element', 'skips the last element'), '    for i in range(len(t)):\n        m = i', '    for i in range(len(t) - 2):\n        m = i']],
          T('Przypadki: [4, 1, 3, 2], [] i lista z liczbami ujemnymi.', 'Cases: [4, 1, 3, 2], [] and a list with negative numbers.'), { min: 3 }),
        QZ(3, T('Funkcja sortuje <b>w miejscu</b> (zmienia listę) i zwraca <code>None</code>. Który test jest poprawny?', 'The function sorts <b>in place</b> (changes the list) and returns <code>None</code>. Which test is correct?'), ['dane = [3, 1, 2]\nsortuj(dane)\nself.assertEqual(dane, [1, 2, 3])', 'self.assertEqual(sortuj([3, 1, 2]), [1, 2, 3])', 'self.assertIsNone(sortuj([3, 1, 2]) == [1, 2, 3])', 'dane = [3, 1, 2]\nself.assertEqual(sortuj(dane), dane)'], T('Gdy funkcja zwraca <code>None</code>, sprawdzamy zmienioną listę wejściową.', 'When the function returns <code>None</code>, we check the changed input list.')),
        BUG(3, { 'sortowanie.py': SORT, 'test_sortowanie.py': ST('from sortowanie import sortuj_babelkowo', 'TestBabelkowe', [['test_nie_zmienia_wejscia', 'dane = [3, 1, 2]\nwynik = sortuj_babelkowo(dane)\nself.assertEqual(dane, [1, 2, 3])']]) }, 'self.assertEqual(dane, [1, 2, 3])', '        self.assertEqual(dane, [3, 1, 2])', T('Funkcja zwraca KOPIĘ (<code>t = list(t)</code>), więc <code>dane</code> zostają [3, 1, 2]. Test sprawdza zły stan.', 'The function returns a COPY (<code>t = list(t)</code>), so <code>dane</code> stays [3, 1, 2]. The test checks the wrong state.'), { noerr: true }),
        IMPL(3, T('Testy opisują funkcję <code>czy_posortowana(t)</code>. Napisz ją.', 'The tests describe <code>czy_posortowana(t)</code>. Write it.'),
          { 'test_sortowanie.py': ST('from sortowanie import czy_posortowana', 'TestCzyPosortowana', [['test_posortowana', 'self.assertTrue(czy_posortowana([1, 2, 2, 5]))'], ['test_nieposortowana', 'self.assertFalse(czy_posortowana([1, 3, 2]))'], ['test_pusta', 'self.assertTrue(czy_posortowana([]))'], ['test_malejaca', 'self.assertFalse(czy_posortowana([3, 2, 1]))']]) }, 'sortowanie.py', 'def czy_posortowana(t):\n    pass\n', 'def czy_posortowana(t):\n    return all(t[i] <= t[i + 1] for i in range(len(t) - 1))\n',
          T('Każdy element ≤ następny: <code>all(t[i] &lt;= t[i + 1] for i in range(len(t) - 1))</code>.', 'Every element ≤ the next one: <code>all(t[i] &lt;= t[i + 1] for i in range(len(t) - 1))</code>.')),
      ],
    },
    {
      id: 'py-quick', title: T('Sortowanie szybkie i testy właściwości', 'Quicksort and property tests'),
      theory: T(`<p>Sortowanie szybkie (quicksort) dzieli listę względem <b>elementu osiowego</b> (pivot) i sortuje części rekurencyjnie. Jego błędy często dotyczą powtórzeń (elementy równe pivotowi giną albo się dublują).</p>
${PRE(QUICK)}
<p>Oprócz porównania z konkretną listą możemy sprawdzać <b>właściwości</b>, które musi mieć każdy poprawny wynik sortowania:</p>
<ul><li>wynik ma tyle samo elementów: <code>assertEqual(len(wynik), len(dane))</code>,</li>
<li>wynik zawiera te same elementy (z powtórzeniami): <code>assertCountEqual(wynik, dane)</code>,</li>
<li>każdy element jest ≤ następnego,</li>
<li>wynik jest równy <code>sorted(dane)</code>.</li></ul>
${TIP('<code>assertCountEqual(a, b)</code> sprawdza, czy a i b mają te same elementy w tej samej liczbie – <b>kolejność nie ma znaczenia</b>. Dobre do wykrywania zgubionych lub zdublowanych elementów.')}`,
      `<p>Quicksort splits the list around a <b>pivot</b> and sorts the parts recursively. Its bugs often concern duplicates (elements equal to the pivot get lost or doubled).</p>
${PRE(QUICK)}
<p>Besides comparing with a concrete list we can check <b>properties</b> that every correct sort result must have:</p>
<ul><li>the result has as many elements: <code>assertEqual(len(wynik), len(dane))</code>,</li>
<li>the result contains the same elements (with duplicates): <code>assertCountEqual(wynik, dane)</code>,</li>
<li>every element is ≤ the next one,</li>
<li>the result equals <code>sorted(dane)</code>.</li></ul>
${TIP('<code>assertCountEqual(a, b)</code> checks that a and b have the same elements the same number of times – <b>order does not matter</b>. Good for catching lost or doubled elements.')}`),
      ex: [
        EX({ 'quick.py': QUICK.replace('x >= pivot', 'x > pivot'), 'test_quick.py': ST('from quick import quicksort', 'TestQuicksort', [['test_bez_powtorzen', 'self.assertEqual(quicksort([5, 3, 8, 1]), [1, 3, 5, 8])'], ['test_powtorzenia_ta_sama_liczba', 'dane = [3, 1, 3, 2, 3]\nself.assertCountEqual(quicksort(dane), dane)'], ['test_dlugosc_wyniku', 'dane = [2, 2, 2]\nself.assertEqual(len(quicksort(dane)), 3)']]) }, T('Błąd „>” zamiast „>=” gubi powtórzenia – wykrywają go testy właściwości.', 'The “>” instead of “>=” bug loses duplicates – the property tests catch it.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co sprawdza <code>assertCountEqual(a, b)</code>?', 'What does <code>assertCountEqual(a, b)</code> check?'), [T('Czy a i b mają te same elementy w tej samej liczbie, bez względu na kolejność', 'Whether a and b have the same elements the same number of times, regardless of order'), T('Czy a i b mają tę samą długość', 'Whether a and b have the same length'), T('Czy a i b są posortowane', 'Whether a and b are sorted'), T('Czy a == b', 'Whether a == b')], T('Kolejność się nie liczy, liczba wystąpień – tak.', 'Order does not count, the number of occurrences does.')),
        RES(1, { 'quick.py': QUICK, 'test_quick.py': ST('from quick import quicksort', 'TestQuicksort', [['test_a', 'self.assertCountEqual(quicksort([3, 1, 2]), [1, 2, 3])'], ['test_b', 'self.assertCountEqual(quicksort([3, 1, 2]), [3, 2, 1])'], ['test_c', 'self.assertEqual(quicksort([3, 1, 2]), [3, 2, 1])']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('assertCountEqual nie patrzy na kolejność (a i b zielone), assertEqual – patrzy (c czerwony).', 'assertCountEqual ignores order (a and b green), assertEqual does not (c red).')),
        FILL(1, T('Sprawdź, czy sortowanie nie zgubiło ani nie dodało elementów (kolejność pomiń).', 'Check that sorting did not lose or add elements (ignore order).'), { 'quick.py': QUICK, 'test_quick.py': ST('from quick import quicksort', 'TestQuicksort', [['test_te_same_elementy', 'dane = [4, 4, 1, 9, 1]\nself.___(quicksort(dane), dane)']]) }, ['assertCountEqual'], T('<code>assertCountEqual</code> porówna zawartość z powtórzeniami.', '<code>assertCountEqual</code> compares the contents including duplicates.')),
        QZ(1, T('Który przypadek najczęściej wykrywa błędy w quicksorcie?', 'Which case most often catches quicksort bugs?'), [T('Lista z powtórzeniami elementu osiowego', 'A list with duplicates of the pivot'), T('Lista jednoelementowa', 'A one-element list'), T('Lista z samymi różnymi liczbami', 'A list of all different numbers'), T('Lista pusta', 'An empty list')], T('Elementy równe pivotowi trzeba umieścić dokładnie raz – to częste źródło błędów.', 'Elements equal to the pivot must end up exactly once – a common bug source.')),
        FILL(1, T('Sprawdź długość wyniku.', 'Check the length of the result.'), { 'quick.py': QUICK, 'test_quick.py': ST('from quick import quicksort', 'TestQuicksort', [['test_dlugosc', 'dane = [5, 5, 5, 1]\nself.assertEqual(___(quicksort(dane)), 4)']]) }, ['len'], T('<code>len(lista)</code> to liczba elementów.', '<code>len(lista)</code> is the number of elements.')),
        WHICH(2, { 'quick.py': QUICK.replace('x >= pivot', 'x > pivot'), 'test_quick.py': ST('from quick import quicksort', 'TestQuicksort', [['test_rozne', 'self.assertEqual(quicksort([4, 2, 6]), [2, 4, 6])'], ['test_powtorzenie_pivota', 'self.assertEqual(quicksort([2, 1, 2]), [1, 2, 2])'], ['test_powtorzenie_innego', 'self.assertEqual(quicksort([3, 1, 1]), [1, 1, 3])']]) }, ['test_powtorzenie_innego, test_powtorzenie_pivota', 'test_powtorzenie_pivota', 'test_powtorzenie_innego', '—'],
          T('W [2, 1, 2] druga dwójka nie trafia ani do „mniejszych”, ani do „większych” (warunek >) – ginie. W [3, 1, 1] jedynki trafiają do „mniejszych”, ale tam przy rekurencji [1, 1] pivotem jest 1 – i druga jedynka też ginie. Każde powtórzenie jest groźne!', 'In [2, 1, 2] the second two goes neither to “smaller” nor “bigger” (condition >) – it is lost. In [3, 1, 1] the ones go to “smaller”, but in the recursion [1, 1] the pivot is 1 – and the second one is lost too. Every duplicate is dangerous!')),
        BUG(2, { 'quick.py': QUICK, 'test_quick.py': ST('from quick import quicksort', 'TestQuicksort', [['test_wlasciwosci', 'dane = [9, 2, 7, 2]\nwynik = quicksort(dane)\nself.assertEqual(len(wynik), len(dane))\nself.assertCountEqual(wynik, sorted(dane, reverse=True))\nself.assertEqual(wynik, sorted(dane, reverse=True))']]) }, 'self.assertEqual(wynik, sorted(dane, reverse=True))', '        self.assertEqual(wynik, sorted(dane))', T('Sortowanie jest rosnące. <code>assertCountEqual</code> przechodzi (kolejność bez znaczenia), ale porównanie z <code>reverse=True</code> – już nie.', 'Sorting is ascending. <code>assertCountEqual</code> passes (order does not matter), but the comparison with <code>reverse=True</code> does not.'), { noerr: true }),
        QZ(2, T('Test: <code>self.assertEqual(len(quicksort(dane)), len(dane))</code>. Jakiego błędu NIE wykryje?', 'Test: <code>self.assertEqual(len(quicksort(dane)), len(dane))</code>. Which bug will it NOT catch?'), [T('Zwracania elementów w złej kolejności', 'Returning the elements in the wrong order'), T('Gubienia elementów', 'Losing elements'), T('Dublowania elementów', 'Doubling elements'), T('Zwracania pustej listy', 'Returning an empty list')], T('Długość się zgadza także dla nieposortowanej listy – taki test sprawdza tylko jedną właściwość.', 'The length also matches for an unsorted list – this test checks only one property.')),
        TESTS(2, T('Napisz testy quicksorta: porównaj z <code>sorted</code> listę z powtórzeniami i sprawdź listę pustą.', 'Write quicksort tests: compare a list with duplicates to <code>sorted</code> and check an empty list.'),
          { 'quick.py': QUICK }, 'test_quick.py', 'import unittest\nfrom quick import quicksort\n',
          ST('from quick import quicksort', 'TestQuicksort', [['test_powtorzenia_jak_sorted', 'dane = [3, 1, 3, 2, 3, 1]\nself.assertEqual(quicksort(dane), sorted(dane))'], ['test_pusta', 'self.assertEqual(quicksort([]), [])']], { main: false }),
          [[T('gubi elementy równe pivotowi', 'loses elements equal to the pivot'), 'x >= pivot', 'x > pivot'], [T('pomija pivot', 'drops the pivot'), '+ [pivot] +', '+'], [T('odwrócona kolejność części', 'parts swapped'), 'return quicksort(mniejsze) + [pivot] + quicksort(wieksze)', 'return quicksort(wieksze) + [pivot] + quicksort(mniejsze)']],
          T('Lista z powtórzeniami porównana z <code>sorted(dane)</code> wykryje i zgubione, i źle ułożone elementy.', 'A list with duplicates compared to <code>sorted(dane)</code> catches both lost and misplaced elements.'), { min: 2 }),
        TESTS(2, T('Napisz test <b>właściwości</b>: dla listy <code>[5, 3, 5, 1, 9, 3]</code> wynik quicksorta ma te same elementy (<code>assertCountEqual</code>) i każdy element ≤ następnego.', 'Write a <b>property</b> test: for <code>[5, 3, 5, 1, 9, 3]</code> the quicksort result has the same elements (<code>assertCountEqual</code>) and every element ≤ the next one.'),
          { 'quick.py': QUICK }, 'test_quick.py', 'import unittest\nfrom quick import quicksort\n',
          ST('from quick import quicksort', 'TestQuicksort', [['test_wlasciwosci', 'dane = [5, 3, 5, 1, 9, 3]\nwynik = quicksort(dane)\nself.assertCountEqual(wynik, dane)\nfor i in range(len(wynik) - 1):\n    self.assertLessEqual(wynik[i], wynik[i + 1])']], { main: false }),
          [[T('gubi powtórzenia', 'loses duplicates'), 'x >= pivot', 'x > pivot'], [T('odwrócona kolejność', 'reversed order'), 'return quicksort(mniejsze) + [pivot] + quicksort(wieksze)', 'return quicksort(wieksze) + [pivot] + quicksort(mniejsze)'], [T('dubluje pivot', 'doubles the pivot'), '+ [pivot] +', '+ [pivot, pivot] +']],
          T('<code>assertCountEqual(wynik, dane)</code> i pętla z <code>assertLessEqual(wynik[i], wynik[i + 1])</code>.', '<code>assertCountEqual(wynik, dane)</code> and a loop with <code>assertLessEqual(wynik[i], wynik[i + 1])</code>.'), { need: [['assertCountEqual', 'Użyj assertCountEqual.', 'Use assertCountEqual.']] }),
        QZ(3, T('Masz trzy różne funkcje sortujące (bąbelkowe, wybieranie, quicksort). Jak napisać testy, żeby nie powtarzać kodu?', 'You have three sorting functions (bubble, selection, quicksort). How do you write the tests without repeating code?'), [T('Przejść w pętli po funkcjach i przypadkach (subTest / parametryzacja)', 'Loop over the functions and cases (subTest / parametrisation)'), T('Testować tylko jedną funkcję', 'Test only one function'), T('Skopiować testy trzy razy, zmieniając nazwę funkcji', 'Copy the tests three times, changing the name'), T('Nie da się', 'It is impossible')], T('Wszystkie spełniają tę samą specyfikację – jeden zestaw przypadków można uruchomić dla każdej funkcji (dział 14).', 'They all meet the same spec – one set of cases can run for every function (chapter 14).')),
        RES(3, { 'sortowanie.py': SORT, 'quick.py': QUICK, 'test_wszystkie.py': c`import unittest
from sortowanie import sortuj_babelkowo, sortuj_przez_wybieranie
from quick import quicksort


class TestWszystkie(unittest.TestCase):
    def test_bez_powtorzen(self):
        for f in (sortuj_babelkowo, sortuj_przez_wybieranie, quicksort):
            self.assertEqual(f([3, 1, 2]), [1, 2, 3])

    def test_z_powtorzeniami(self):
        for f in (sortuj_babelkowo, sortuj_przez_wybieranie, quicksort):
            self.assertEqual(f([2, 2, 1]), [1, 2, 2])

    def test_ujemne(self):
        for f in (sortuj_babelkowo, sortuj_przez_wybieranie, quicksort):
            self.assertEqual(f([0, -1]), [0, -1])
` }, [[2, 1], [3, 0], [0, 3], [1, 2]], T('Wszystkie funkcje sortują poprawnie, ale trzeci test ma złą oczekiwaną listę ([−1, 0]).', 'All the functions sort correctly, but the third test has a wrong expected list ([−1, 0]).')),
        IMPL(3, T('Testy opisują funkcję <code>top3(wyniki)</code>: zwraca trzy największe wyniki malejąco. Napisz ją.', 'The tests describe <code>top3(wyniki)</code>: it returns the three highest scores in descending order. Write it.'),
          { 'test_ranking.py': ST('from ranking import top3', 'TestTop3', [['test_typowy', 'self.assertEqual(top3([40, 90, 75, 60, 85]), [90, 85, 75])'], ['test_mniej_niz_trzy', 'self.assertEqual(top3([5, 9]), [9, 5])'], ['test_remisy', 'self.assertEqual(top3([7, 7, 3, 7]), [7, 7, 7])'], ['test_nie_zmienia_wejscia', 'dane = [1, 3, 2]\ntop3(dane)\nself.assertEqual(dane, [1, 3, 2])']]) }, 'ranking.py', 'def top3(wyniki):\n    wyniki.sort()\n    return wyniki[:3]\n', 'def top3(wyniki):\n    return sorted(wyniki, reverse=True)[:3]\n',
          T('<code>sorted(wyniki, reverse=True)[:3]</code> – <code>sorted</code> nie zmienia listy wejściowej.', '<code>sorted(wyniki, reverse=True)[:3]</code> – <code>sorted</code> does not change the input list.')),
      ],
    },
    {
      id: 'py-szukaj', title: T('Wyszukiwanie: liniowe z wartownikiem i binarne', 'Search: linear with a sentinel and binary'),
      theory: T(`<p>Funkcje wyszukiwania zwracają <b>indeks</b> znalezionego elementu albo <code>-1</code>, gdy go nie ma. Testujemy:</p>
${TABLE(['przypadek', 'po co'], [
  ['element w środku', 'typowe działanie'],
  ['<b>pierwszy</b> element (indeks 0)', 'błędy „o jeden” na początku'],
  ['<b>ostatni</b> element', 'błędy „o jeden” na końcu'],
  ['brak elementu → <code>-1</code>', 'czy wartownik nie zostaje uznany za wynik'],
  ['pusta lista → <code>-1</code>', 'przypadek szczególny'],
  ['powtórzenia', 'który indeks? (zwykle pierwszy – tak mówi specyfikacja)'],
])}
<p><b>Wartownik</b> to szukany element dopisany na końcu tablicy – pętla nie musi wtedy sprawdzać końca tablicy. Jeśli zatrzyma się na wartowniku, elementu nie było. <b>Wyszukiwanie binarne</b> działa tylko na <b>posortowanej</b> liście.</p>
${PRE(SZUKAJ)}`,
      `<p>Search functions return the <b>index</b> of the found element or <code>-1</code> when it is missing. We test:</p>
${TABLE(['case', 'why'], [
  ['element in the middle', 'typical behaviour'],
  ['the <b>first</b> element (index 0)', 'off-by-one bugs at the start'],
  ['the <b>last</b> element', 'off-by-one bugs at the end'],
  ['missing element → <code>-1</code>', 'the sentinel must not be taken as the result'],
  ['empty list → <code>-1</code>', 'a special case'],
  ['duplicates', 'which index? (usually the first – as the spec says)'],
])}
<p>A <b>sentinel</b> is the searched element appended at the end of the array – then the loop does not have to check the end of the array. If it stops at the sentinel, the element was not there. <b>Binary search</b> works only on a <b>sorted</b> list.</p>
${PRE(SZUKAJ)}`),
      ex: [
        EX({ 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_z_wartownikiem, szukaj_binarnie', 'TestSzukaj', [['test_wartownik_srodek', 'self.assertEqual(szukaj_z_wartownikiem([4, 8, 15, 16], 15), 2)'], ['test_wartownik_brak', 'self.assertEqual(szukaj_z_wartownikiem([4, 8, 15], 42), -1)'], ['test_binarne_pierwszy', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 1), 0)'], ['test_binarne_ostatni', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 9), 4)'], ['test_binarne_pusta', 'self.assertEqual(szukaj_binarnie([], 5), -1)']]) }, T('Środek, brak, pierwszy, ostatni i pusta lista.', 'Middle, missing, first, last and an empty list.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwraca funkcja wyszukiwania, gdy elementu nie ma w liście?', 'What does a search function return when the element is not in the list?'), ['-1', '0', 'len(t)', 'True'], T('Umowna wartość „nie znaleziono” to −1 (żaden poprawny indeks nie jest ujemny).', 'The agreed “not found” value is −1 (no valid index is negative).')),
        FILL(1, T('Uzupełnij oczekiwane indeksy.', 'Complete the expected indexes.'), { 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_z_wartownikiem', 'TestWartownik', [['test_pierwszy', "self.assertEqual(szukaj_z_wartownikiem(['a', 'b', 'c'], 'a'), ___)"], ['test_brak', "self.assertEqual(szukaj_z_wartownikiem(['a', 'b', 'c'], 'z'), ___)"]]) }, ['0', '-1'], T('Indeksy liczymy od 0; brak elementu to −1.', 'Indexes start at 0; a missing element is −1.')),
        RES(1, { 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_binarnie', 'TestBinarne', [['test_srodek', 'self.assertEqual(szukaj_binarnie([2, 4, 6, 8, 10], 6), 2)'], ['test_ostatni', 'self.assertEqual(szukaj_binarnie([2, 4, 6, 8, 10], 10), 5)'], ['test_brak', 'self.assertEqual(szukaj_binarnie([2, 4, 6], 5), -1)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Ostatni element listy 5-elementowej ma indeks 4, nie 5.', 'The last element of a 5-element list has index 4, not 5.')),
        QZ(1, T('Na jakiej liście działa wyszukiwanie binarne?', 'What kind of list does binary search work on?'), [T('Posortowanej', 'A sorted one'), T('Dowolnej', 'Any'), T('Tylko z liczbami parzystymi', 'Only with even numbers'), T('Tylko z napisami', 'Only with strings')], T('Binarne dzieli przedział na pół, zakładając, że na lewo są mniejsze, a na prawo większe elementy.', 'Binary search halves the range assuming smaller elements are on the left and bigger on the right.')),
        BUG(1, { 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_z_wartownikiem', 'TestWartownik', [['test_drugi_element', 'self.assertEqual(szukaj_z_wartownikiem([7, 3, 9], 3), 2)']]) }, '3), 2)', '        self.assertEqual(szukaj_z_wartownikiem([7, 3, 9], 3), 1)', T('3 jest drugim elementem, ale indeksy liczymy od 0 – to indeks 1.', '3 is the second element, but indexes start at 0 – it is index 1.'), { noerr: true }),
        WHICH(2, { 'szukaj.py': SZUKAJ.replace('    if i == len(t) - 1:\n        return -1\n', ''), 'test_szukaj.py': ST('from szukaj import szukaj_z_wartownikiem', 'TestWartownik', [['test_srodek', 'self.assertEqual(szukaj_z_wartownikiem([5, 6, 7], 6), 1)'], ['test_brak', 'self.assertEqual(szukaj_z_wartownikiem([5, 6, 7], 9), -1)'], ['test_pusta', 'self.assertEqual(szukaj_z_wartownikiem([], 9), -1)']]) }, ['test_brak, test_pusta', 'test_brak', 'test_pusta', '—'],
          T('Bez sprawdzenia „czy to wartownik” funkcja zwraca indeks wartownika (3 i 0) zamiast −1.', 'Without the “is it the sentinel” check the function returns the sentinel’s index (3 and 0) instead of −1.')),
        QZ(2, T('Lista <code>[4, 7, 4, 1]</code>, szukamy 4. Specyfikacja: „zwraca indeks pierwszego wystąpienia”. Jaki wynik powinien sprawdzić test?', 'The list <code>[4, 7, 4, 1]</code>, we look for 4. Spec: “returns the index of the first occurrence”. What result should the test check?'), ['0', '2', T('[0, 2]', '[0, 2]'), '1'], T('Pierwsze wystąpienie 4 jest pod indeksem 0.', 'The first occurrence of 4 is at index 0.')),
        FILL(2, T('Uzupełnij test brzegowy wyszukiwania binarnego (ostatni element).', 'Complete the edge test of binary search (the last element).'), { 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_binarnie', 'TestBinarne', [['test_ostatni', 'dane = [3, 6, 9, 12, 15, 18]\nself.assertEqual(szukaj_binarnie(dane, 18), ___)']]) }, [['5', 'len(dane) - 1']], T('Ostatni indeks listy 6-elementowej to 5 (czyli <code>len(dane) - 1</code>).', 'The last index of a 6-element list is 5 (i.e. <code>len(dane) - 1</code>).')),
        TESTS(2, T('Napisz testy wyszukiwania z wartownikiem: element w środku, pierwszy, ostatni i brak.', 'Write sentinel-search tests: a middle element, the first, the last and a missing one.'),
          { 'szukaj.py': SZUKAJ }, 'test_szukaj.py', 'import unittest\nfrom szukaj import szukaj_z_wartownikiem\n',
          ST('from szukaj import szukaj_z_wartownikiem', 'TestWartownik', [['test_srodek', 'self.assertEqual(szukaj_z_wartownikiem([4, 8, 15, 16], 8), 1)'], ['test_pierwszy', 'self.assertEqual(szukaj_z_wartownikiem([4, 8, 15, 16], 4), 0)'], ['test_ostatni', 'self.assertEqual(szukaj_z_wartownikiem([4, 8, 15, 16], 16), 3)'], ['test_brak', 'self.assertEqual(szukaj_z_wartownikiem([4, 8, 15, 16], 42), -1)']], { main: false }),
          [[T('zwraca indeks wartownika zamiast -1', 'returns the sentinel index instead of -1'), '    if i == len(t) - 1:\n        return -1\n', ''], [T('zaczyna od indeksu 1', 'starts at index 1'), '    i = 0\n    while t[i] != x:', '    i = 1\n    while t[i] != x:'], [T('wynik przesunięty o 1', 'result off by one'), '    return i\n\n\ndef szukaj_binarnie', '    return i + 1\n\n\ndef szukaj_binarnie'], [T('ostatni element brany za wartownika', 'the last element taken as the sentinel'), 'if i == len(t) - 1:', 'if i >= len(t) - 2:']],
          T('Cztery testy: środek, indeks 0, ostatni indeks i −1.', 'Four tests: middle, index 0, the last index and −1.'), { min: 4 }),
        TESTS(2, T('Napisz testy wyszukiwania binarnego.', 'Write binary-search tests.'),
          { 'szukaj.py': SZUKAJ }, 'test_szukaj.py', 'import unittest\nfrom szukaj import szukaj_binarnie\n',
          ST('from szukaj import szukaj_binarnie', 'TestBinarne', [['test_pierwszy', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 1), 0)'], ['test_ostatni', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 9), 4)'], ['test_srodek', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 7), 3)'], ['test_brak', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 4), -1)']], { main: false }),
          [[T('warunek < zamiast <= (pomija ostatni przedział)', '< instead of <= (skips the last range)'), 'while lewy <= prawy:', 'while lewy < prawy:'], [T('prawy = len(t) - 2', 'right = len(t) - 2'), 'lewy, prawy = 0, len(t) - 1', 'lewy, prawy = 0, len(t) - 2'], [T('odwrócony kierunek', 'reversed direction'), 'if t[srodek] < x:', 'if t[srodek] > x:'], [T('brak zwraca 0', 'missing returns 0'), '            prawy = srodek - 1\n    return -1', '            prawy = srodek - 1\n    return 0']],
          T('Pierwszy, ostatni, jakiś w środku i brakujący.', 'First, last, one in the middle and a missing one.'), { min: 4 }),
        QZ(3, T('Wyszukiwanie binarne wywołano na <b>nieposortowanej</b> liście <code>[9, 1, 5]</code>, szukając 9. Co zwróci?', 'Binary search was called on the <b>unsorted</b> list <code>[9, 1, 5]</code>, looking for 9. What does it return?'), ['-1', '0', '2', T('błąd', 'an error')], T('Środek to 1 &lt; 9, więc szuka na prawo (5) i nie znajduje – zwraca −1, choć 9 jest w liście. Warunek wstępny „lista posortowana” trzeba spełnić w Arrange!', 'The middle is 1 &lt; 9, so it searches to the right (5) and fails – returns −1 although 9 is in the list. The precondition “sorted list” must be met in Arrange!')),
        BUG(3, { 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_binarnie', 'TestBinarne', [['test_znajduje_3', 'dane = [9, 7, 3, 1]\nself.assertEqual(szukaj_binarnie(dane, 3), 2)']]) }, 'dane = [9, 7, 3, 1]', '        dane = [1, 3, 7, 9]  # i oczekiwany indeks 1', T('W kroku Arrange lista jest posortowana malejąco – binarne wymaga rosnącej. Funkcja działa, test przygotował złe dane.', 'In Arrange the list is sorted descending – binary search needs ascending. The function works, the test prepared bad data.'), { noerr: true, fixcheck: false }),
        WHICH(3, { 'szukaj.py': SZUKAJ, 'test_szukaj.py': ST('from szukaj import szukaj_binarnie', 'TestBinarne', [['test_jeden_element', 'self.assertEqual(szukaj_binarnie([4], 4), 0)'], ['test_same_dwojki_pierwsze_wystapienie', 'self.assertEqual(szukaj_binarnie([2, 2, 2, 2, 2], 2), 0)'], ['test_brak_w_jednym', 'self.assertEqual(szukaj_binarnie([4], 5), -1)']]) }, ['test_same_dwojki_pierwsze_wystapienie', 'test_jeden_element', 'test_brak_w_jednym', '—'],
          T('Binarne trafia w środek (indeks 2) i od razu zwraca wynik. Jeśli specyfikacja wymaga PIERWSZEGO wystąpienia, ten test wykrył niezgodność ze specyfikacją.', 'Binary search hits the middle (index 2) and returns at once. If the spec requires the FIRST occurrence, this test found a mismatch with the spec.')),
        IMPL(3, T('Testy opisują funkcję <code>ile_razy(t, x)</code> – zlicza wystąpienia. Napisz ją.', 'The tests describe <code>ile_razy(t, x)</code> – it counts occurrences. Write it.'),
          { 'test_szukaj.py': ST('from szukaj import ile_razy', 'TestIleRazy', [['test_trzy_razy', 'self.assertEqual(ile_razy([1, 2, 1, 3, 1], 1), 3)'], ['test_brak', 'self.assertEqual(ile_razy([1, 2], 5), 0)'], ['test_pusta', 'self.assertEqual(ile_razy([], 1), 0)']]) }, 'szukaj.py', 'def ile_razy(t, x):\n    pass\n', 'def ile_razy(t, x):\n    licznik = 0\n    for e in t:\n        if e == x:\n            licznik += 1\n    return licznik\n',
          T('Pętla z licznikiem albo <code>t.count(x)</code>.', 'A loop with a counter or <code>t.count(x)</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('sortowanie', 0, [
  TESTS(1, T('Napisz test: <code>sortuj_babelkowo([3, 2, 1])</code> zwraca <code>[1, 2, 3]</code>.', 'Write a test: <code>sortuj_babelkowo([3, 2, 1])</code> returns <code>[1, 2, 3]</code>.'), { 'sortowanie.py': SORT }, 'test_sortowanie.py', ST('from sortowanie import sortuj_babelkowo', 'TestBabel', [['test_odwrocona', 'pass']], { main: false }),
    ST('from sortowanie import sortuj_babelkowo', 'TestBabel', [['test_odwrocona', 'self.assertEqual(sortuj_babelkowo([3, 2, 1]), [1, 2, 3])']], { main: false }),
    [[T('sortuje malejąco', 'sorts descending'), 'if t[j] > t[j + 1]:', 'if t[j] < t[j + 1]:'], [T('za krótka pętla wewnętrzna', 'the inner loop is too short'), 'range(n - 1 - i)', 'range(n - 2 - i)']],
    T('Lista odwrócona to najtrudniejszy przypadek dla sortowania bąbelkowego.', 'A reversed list is the hardest case for bubble sort.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>sortowanie.py</code> funkcję <code>czy_posortowana(t)</code> – czy elementy są niemalejące.', 'The tests are ready. Add <code>czy_posortowana(t)</code> to <code>sortowanie.py</code> – whether the elements are non-decreasing.'), { 'test_sortowanie.py': ST('from sortowanie import czy_posortowana', 'TestCzyPosortowana', [['test_pusta', 'self.assertTrue(czy_posortowana([]))'], ['test_powtorzenia', 'self.assertTrue(czy_posortowana([1, 2, 2, 3]))'], ['test_dwa_odwrotnie', 'self.assertFalse(czy_posortowana([2, 1]))'], ['test_blad_na_koncu', 'self.assertFalse(czy_posortowana([1, 3, 2]))']]) }, 'sortowanie.py', PYADD(SORT, '# TODO: def czy_posortowana(t):'), PYADD(SORT, 'def czy_posortowana(t):\n    for i in range(len(t) - 1):\n        if t[i] > t[i + 1]:\n            return False\n    return True'), T('Porównuj sąsiadów <code>t[i]</code> i <code>t[i + 1]</code>; równe są w porządku.', 'Compare neighbours <code>t[i]</code> and <code>t[i + 1]</code>; equal ones are fine.')),
]);
MORE('sortowanie', 1, [
  TESTS(1, T('Napisz test <code>quicksort</code> dla listy z powtórzeniem: <code>[3, 1, 3, 2]</code> → <code>[1, 2, 3, 3]</code>.', 'Write a <code>quicksort</code> test for a list with a repeat: <code>[3, 1, 3, 2]</code> → <code>[1, 2, 3, 3]</code>.'), { 'quick.py': QUICK }, 'test_quick.py', ST('from quick import quicksort', 'TestQuick', [['test_powtorzenia', 'pass']], { main: false }),
    ST('from quick import quicksort', 'TestQuick', [['test_powtorzenia', 'self.assertEqual(quicksort([3, 1, 3, 2]), [1, 2, 3, 3])']], { main: false }),
    [[T('gubi elementy równe pivotowi', 'loses elements equal to the pivot'), 'if x >= pivot]', 'if x > pivot]'], [T('podwaja elementy równe pivotowi', 'doubles elements equal to the pivot'), 'if x < pivot]', 'if x <= pivot]']],
    T('Powtórzona wartość równa pivotowi (pierwszy element 3) wykryje błąd w podziale.', 'A repeated value equal to the pivot (the first element 3) catches a bug in the partition.')),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>quick.py</code> funkcję <code>k_ty_najmniejszy(t, k)</code> – k-ty najmniejszy element (k od 1); dla k spoza 1…len(t) <code>ValueError</code>.', 'The tests are ready. Add <code>k_ty_najmniejszy(t, k)</code> to <code>quick.py</code> – the k-th smallest element (k from 1); <code>ValueError</code> for k outside 1…len(t).'), { 'test_quick.py': ST('from quick import k_ty_najmniejszy', 'TestKty', [['test_pierwszy', 'self.assertEqual(k_ty_najmniejszy([5, 2, 9, 1], 1), 1)'], ['test_trzeci', 'self.assertEqual(k_ty_najmniejszy([5, 2, 9, 1], 3), 5)'], ['test_ostatni', 'self.assertEqual(k_ty_najmniejszy([5, 2, 9, 1], 4), 9)'], ['test_zero', 'with self.assertRaises(ValueError):\n    k_ty_najmniejszy([5, 2], 0)'], ['test_za_duzo', 'with self.assertRaises(ValueError):\n    k_ty_najmniejszy([5, 2], 3)']]) }, 'quick.py', PYADD(QUICK, '# TODO: def k_ty_najmniejszy(t, k):'), PYADD(QUICK, 'def k_ty_najmniejszy(t, k):\n    if k < 1 or k > len(t):\n        raise ValueError("k poza zakresem")\n    return quicksort(t)[k - 1]'), T('Sprawdź zakres <code>k</code>, posortuj przez <code>quicksort(t)</code> i weź indeks <code>k - 1</code>.', 'Check the range of <code>k</code>, sort with <code>quicksort(t)</code> and take index <code>k - 1</code>.')),
]);
MORE('sortowanie', 2, [
  TESTS(2, T('Napisz testy <code>szukaj_binarnie</code> dla <code>[1, 3, 5, 7, 9]</code>: pierwszy (1 → 0) i ostatni element (9 → 4) oraz brak (4 → -1).', 'Write <code>szukaj_binarnie</code> tests for <code>[1, 3, 5, 7, 9]</code>: the first (1 → 0) and the last element (9 → 4) and a missing one (4 → -1).'), { 'szukaj.py': SZUKAJ }, 'test_szukaj.py', 'import unittest\nfrom szukaj import szukaj_binarnie\n',
    ST('from szukaj import szukaj_binarnie', 'TestBinarne', [['test_pierwszy', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 1), 0)'], ['test_ostatni', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 9), 4)'], ['test_brak', 'self.assertEqual(szukaj_binarnie([1, 3, 5, 7, 9], 4), -1)']], { main: false }),
    [[T('pomija ostatni krok (lewy == prawy)', 'skips the last step (lewy == prawy)'), 'while lewy <= prawy:', 'while lewy < prawy:'], [T('indeks przesunięty o 1', 'the index is off by 1'), 'return srodek', 'return srodek + 1']],
    T('Skrajne elementy wymagają kroku, w którym <code>lewy == prawy</code>.', 'The extreme elements need the step where <code>lewy == prawy</code>.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>szukaj.py</code> funkcję <code>szukaj_wszystkie(t, x)</code> – lista wszystkich indeksów, pod którymi jest <code>x</code>.', 'The tests are ready. Add <code>szukaj_wszystkie(t, x)</code> to <code>szukaj.py</code> – a list of all indexes where <code>x</code> is.'), { 'test_szukaj.py': ST('from szukaj import szukaj_wszystkie', 'TestWszystkie', [['test_trzy_wystapienia', 'self.assertEqual(szukaj_wszystkie([1, 2, 1, 3, 1], 1), [0, 2, 4])'], ['test_jedno', 'self.assertEqual(szukaj_wszystkie([1, 2, 1, 3, 1], 3), [3])'], ['test_brak', 'self.assertEqual(szukaj_wszystkie([1, 2, 3], 5), [])'], ['test_pusta', 'self.assertEqual(szukaj_wszystkie([], 1), [])']]) }, 'szukaj.py', PYADD(SZUKAJ, '# TODO: def szukaj_wszystkie(t, x):'), PYADD(SZUKAJ, 'def szukaj_wszystkie(t, x):\n    return [i for i, v in enumerate(t) if v == x]'), T('<code>enumerate(t)</code> daje pary (indeks, wartość) – zostaw indeksy, gdzie wartość to <code>x</code>.', '<code>enumerate(t)</code> gives (index, value) pairs – keep the indexes where the value is <code>x</code>.')),
]);
