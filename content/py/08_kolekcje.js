// Dział 8: Testowanie kolekcji, tablic i list obiektów
const LISTY = c`def parzyste(liczby):
    return [x for x in liczby if x % 2 == 0]


def bez_duplikatow(liczby):
    wynik = []
    for x in liczby:
        if x not in wynik:
            wynik.append(x)
    return wynik


def odwroc(lista):
    return lista[::-1]
`;
const DZIENNIK = c`class Dziennik:
    def __init__(self):
        self.uczniowie = []

    def dodaj(self, imie):
        if imie in self.uczniowie:
            return False
        self.uczniowie.append(imie)
        return True

    def usun(self, imie):
        if imie not in self.uczniowie:
            return False
        self.uczniowie.remove(imie)
        return True

    def liczba(self):
        return len(self.uczniowie)

    def alfabetycznie(self):
        return sorted(self.uczniowie)
`;
const ZLICZ = c`def zlicz_oceny(oceny):
    wynik = {}
    for o in oceny:
        wynik[o] = wynik.get(o, 0) + 1
    return wynik


def wspolni(a, b):
    return set(a) & set(b)
`;
const KT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'kolekcje',
  icon: { strazak: '🧺', fotograf: '🖼️', nauczyciel: '📒' },
  name: { neutral: T('Kolekcje i listy obiektów', 'Collections and object lists'), strazak: T('Ewidencja sprzętu', 'Equipment register'), fotograf: T('Galeria i albumy', 'Gallery and albums'), nauczyciel: T('Dziennik klasy', 'The class register') },
  topic: T('porównywanie list, liczba elementów po dodaniu/usunięciu, assertIn, assertCountEqual, assertSetEqual, assertDictEqual', 'comparing lists, element count after adding/removing, assertIn, assertCountEqual, assertSetEqual, assertDictEqual'),
  outcomes: T('Sprawdza zawartość tablic i list, liczbę elementów po dodaniu/usunięciu obiektu oraz porównuje całe zbiory.', 'Checks the contents of arrays and lists, the number of elements after adding/removing an object and compares whole collections.'),
  lessons: [
    {
      id: 'py-listy', title: T('Zawartość list', 'List contents'),
      theory: T(`<p>Funkcje, które zwracają listy, testujemy na kilka sposobów – zależnie od tego, co jest ważne:</p>
${TABLE(['co sprawdzamy', 'asercja'], [
  ['cała lista (elementy i kolejność)', '<code>assertEqual(wynik, [2, 4, 6])</code> / <code>assertListEqual</code>'],
  ['liczba elementów', '<code>assertEqual(len(wynik), 3)</code>'],
  ['czy element jest / nie ma go', '<code>assertIn(4, wynik)</code>, <code>assertNotIn(5, wynik)</code>'],
  ['konkretny element', '<code>assertEqual(wynik[0], 2)</code>, <code>wynik[-1]</code> – ostatni'],
  ['pusta lista', '<code>assertEqual(wynik, [])</code> albo <code>assertFalse(wynik)</code>'],
])}
${PRE(LISTY)}
<p>Gdy listy się różnią, <code>assertEqual</code> pokazuje dokładnie <b>pierwszą różnicę</b>: <code>First differing element 1: 4 != 3</code>. Dlatego porównanie całej listy daje najwięcej informacji.</p>`,
      `<p>Functions returning lists are tested in several ways – depending on what matters:</p>
${TABLE(['what we check', 'assertion'], [
  ['the whole list (elements and order)', '<code>assertEqual(wynik, [2, 4, 6])</code> / <code>assertListEqual</code>'],
  ['the number of elements', '<code>assertEqual(len(wynik), 3)</code>'],
  ['whether an element is there / not', '<code>assertIn(4, wynik)</code>, <code>assertNotIn(5, wynik)</code>'],
  ['a specific element', '<code>assertEqual(wynik[0], 2)</code>, <code>wynik[-1]</code> – the last'],
  ['an empty list', '<code>assertEqual(wynik, [])</code> or <code>assertFalse(wynik)</code>'],
])}
${PRE(LISTY)}
<p>When lists differ, <code>assertEqual</code> shows exactly the <b>first difference</b>: <code>First differing element 1: 4 != 3</code>. That is why comparing the whole list gives the most information.</p>`),
      ex: [
        EX({ 'listy.py': LISTY, 'test_listy.py': KT('from listy import parzyste, bez_duplikatow', 'TestListy', [['test_parzyste_cala_lista', 'self.assertEqual(parzyste([1, 2, 3, 4, 6]), [2, 4, 6])'], ['test_parzyste_liczba', 'self.assertEqual(len(parzyste([1, 2, 3, 4, 6])), 3)'], ['test_brak_nieparzystych', 'self.assertNotIn(3, parzyste([1, 2, 3]))'], ['test_bez_duplikatow_zachowuje_kolejnosc', 'self.assertEqual(bez_duplikatow([3, 1, 3, 2, 1]), [3, 1, 2])']]) }, T('Cała lista, długość, assertNotIn i kolejność po usunięciu duplikatów.', 'The whole list, the length, assertNotIn and the order after removing duplicates.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która asercja sprawdza zarówno elementy, jak i ich kolejność?', 'Which assertion checks both the elements and their order?'), ['assertEqual(wynik, [2, 4, 6])', 'assertEqual(len(wynik), 3)', 'assertIn(4, wynik)', 'assertTrue(wynik)'], T('Porównanie całej listy – kolejność też musi się zgadzać.', 'Comparing the whole list – the order must match too.')),
        FILL(1, T('Uzupełnij asercje.', 'Complete the assertions.'), { 'listy.py': LISTY, 'test_listy.py': KT('from listy import parzyste', 'TestParzyste', [['test_liczba', 'self.assertEqual(___(parzyste([2, 4, 5])), 2)'], ['test_zawiera_4', 'self.___(4, parzyste([2, 4, 5]))']]) }, ['len', 'assertIn'], T('<code>len</code> zwraca liczbę elementów, <code>assertIn</code> sprawdza obecność.', '<code>len</code> gives the number of elements, <code>assertIn</code> checks membership.')),
        RES(1, { 'listy.py': LISTY, 'test_listy.py': KT('from listy import odwroc', 'TestOdwroc', [['test_trzy', 'self.assertEqual(odwroc([1, 2, 3]), [3, 2, 1])'], ['test_pusta', 'self.assertEqual(odwroc([]), [])'], ['test_ostatni_element', 'self.assertEqual(odwroc([1, 2, 3])[-1], 3)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Po odwróceniu ostatnim elementem jest 1, nie 3.', 'After reversing, the last element is 1, not 3.')),
        QZ(1, T('Jak sprawdzić, że funkcja zwróciła pustą listę?', 'How do you check that a function returned an empty list?'), ['self.assertEqual(wynik, [])', 'self.assertIsNone(wynik)', 'self.assertEqual(wynik, 0)', "self.assertEqual(wynik, '')"], T('Pusta lista to <code>[]</code> – to nie to samo co <code>None</code>, <code>0</code> czy pusty napis.', 'An empty list is <code>[]</code> – not the same as <code>None</code>, <code>0</code> or an empty string.')),
        BUG(1, { 'listy.py': LISTY, 'test_listy.py': KT('from listy import parzyste', 'TestParzyste', [['test_parzyste', 'self.assertEqual(parzyste([5, 8, 2, 7]), [2, 8])']]) }, '[2, 8]', '        self.assertEqual(parzyste([5, 8, 2, 7]), [8, 2])', T('Funkcja zachowuje kolejność z wejścia: [8, 2]. assertEqual porównuje też kolejność.', 'The function keeps the input order: [8, 2]. assertEqual also compares the order.'), { noerr: true }),
        WHICH(2, { 'listy.py': LISTY, 'test_listy.py': KT('from listy import bez_duplikatow', 'TestBezDuplikatow', [['test_a', 'self.assertEqual(bez_duplikatow([1, 1, 1]), [1])'], ['test_b', 'self.assertEqual(bez_duplikatow([2, 1, 2]), [1, 2])'], ['test_c', 'self.assertEqual(len(bez_duplikatow([4, 4, 5])), 2)']]) }, ['test_b', 'test_a', 'test_c', '—'], T('Funkcja zachowuje kolejność pierwszych wystąpień: [2, 1], nie [1, 2].', 'The function keeps the order of first occurrences: [2, 1], not [1, 2].')),
        FILL(2, T('Uzupełnij test pierwszego i ostatniego elementu wyniku.', 'Complete the test of the first and the last element of the result.'), { 'listy.py': LISTY, 'test_listy.py': KT('from listy import odwroc', 'TestOdwroc', [['test_krance', "wynik = odwroc(['a', 'b', 'c', 'd'])\nself.assertEqual(wynik[___], 'd')\nself.assertEqual(wynik[___], 'a')"]]) }, ['0', '-1'], T('Indeks 0 – pierwszy, −1 – ostatni.', 'Index 0 – the first, −1 – the last.')),
        QZ(2, T('Test: <code>assertEqual(parzyste([1, 2, 3, 4]), [2, 4, 6])</code>. Jaki fragment komunikatu pokaże unittest?', 'Test: <code>assertEqual(parzyste([1, 2, 3, 4]), [2, 4, 6])</code>. Which part of the message will unittest show?'), [T('Second list contains 1 additional elements … 6', 'Second list contains 1 additional elements … 6'), T('First differing element 0: 1 != 2', 'First differing element 0: 1 != 2'), 'IndexError', T('OK', 'OK')], T('Wynik [2, 4] jest krótszy – unittest wskaże dodatkowy element w drugiej liście.', 'The result [2, 4] is shorter – unittest points to the extra element in the second list.')),
        TESTS(2, T('Napisz testy funkcji <code>parzyste</code>: lista mieszana, lista bez parzystych (wynik pusty) i z liczbami ujemnymi oraz zerem.', 'Write tests of <code>parzyste</code>: a mixed list, a list with no evens (empty result) and one with negatives and zero.'),
          { 'listy.py': LISTY }, 'test_listy.py', 'import unittest\nfrom listy import parzyste\n',
          KT('from listy import parzyste', 'TestParzyste', [['test_mieszana', 'self.assertEqual(parzyste([1, 2, 3, 4]), [2, 4])'], ['test_bez_parzystych', 'self.assertEqual(parzyste([1, 3, 5]), [])'], ['test_ujemne_i_zero', 'self.assertEqual(parzyste([-4, -3, 0, 7]), [-4, 0])']], { main: false }),
          [[T('zwraca nieparzyste', 'returns odds'), 'x % 2 == 0', 'x % 2 == 1'], [T('pomija zero', 'skips zero'), 'if x % 2 == 0', 'if x % 2 == 0 and x != 0'], [T('pomija ujemne', 'skips negatives'), 'if x % 2 == 0', 'if x % 2 == 0 and x >= 0'], [T('sortuje wynik malejąco', 'sorts the result descending'), 'return [x for x in liczby if x % 2 == 0]', 'return sorted([x for x in liczby if x % 2 == 0], reverse=True)']],
          T('Porównuj całe listy – wykryją też złą kolejność.', 'Compare whole lists – they also catch a wrong order.'), { min: 3 }),
        TESTS(2, T('Napisz testy funkcji <code>bez_duplikatow</code> – pamiętaj o kolejności pierwszych wystąpień.', 'Write tests of <code>bez_duplikatow</code> – remember the order of first occurrences.'),
          { 'listy.py': LISTY }, 'test_listy.py', 'import unittest\nfrom listy import bez_duplikatow\n',
          KT('from listy import bez_duplikatow', 'TestBezDuplikatow', [['test_kolejnosc', 'self.assertEqual(bez_duplikatow([3, 1, 3, 2, 1]), [3, 1, 2])'], ['test_pusta', 'self.assertEqual(bez_duplikatow([]), [])']], { main: false }),
          [[T('sortuje (traci kolejność)', 'sorts (loses order)'), '    return wynik\n\n\ndef odwroc', '    return sorted(wynik)\n\n\ndef odwroc'], [T('zostawia ostatnie wystąpienia', 'keeps last occurrences'), '    wynik = []\n    for x in liczby:', '    wynik = []\n    for x in liczby[::-1]:'], [T('nic nie usuwa', 'removes nothing'), '        if x not in wynik:\n', '        if True:\n']],
          T('Lista typu [3, 1, 3, 2, 1] → [3, 1, 2] wykryje sortowanie i zmianę kolejności.', 'A list like [3, 1, 3, 2, 1] → [3, 1, 2] catches sorting and reordering.'), { min: 2 }),
        QZ(3, T('Funkcja zwraca <b>krotkę</b> <code>(2, 4)</code>, a test ma <code>assertEqual(wynik, [2, 4])</code>. Wynik?', 'A function returns the <b>tuple</b> <code>(2, 4)</code> and the test has <code>assertEqual(wynik, [2, 4])</code>. Result?'), [T('Czerwony – krotka nie jest równa liście', 'Red – a tuple is not equal to a list'), T('Zielony – elementy są te same', 'Green – the elements are the same'), T('Błąd TypeError', 'A TypeError'), T('Test pominięty', 'Test skipped')], T('<code>(2, 4) == [2, 4]</code> to <code>False</code>. Do porównania samych elementów w kolejności: <code>assertSequenceEqual</code> albo <code>list(wynik)</code>.', '<code>(2, 4) == [2, 4]</code> is <code>False</code>. To compare only the elements in order: <code>assertSequenceEqual</code> or <code>list(wynik)</code>.')),
        RES(3, { 'listy.py': LISTY, 'test_listy.py': KT('from listy import odwroc', 'TestOdwroc', [['test_nie_zmienia_oryginalu', 'dane = [1, 2, 3]\nodwroc(dane)\nself.assertEqual(dane, [1, 2, 3])'], ['test_krotka', 'self.assertEqual(odwroc((1, 2)), [2, 1])'], ['test_napis', "self.assertEqual(odwroc('kapi'), 'ipak')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Wycinek <code>[::-1]</code> zachowuje typ: z krotki robi krotkę <code>(2, 1)</code> ≠ <code>[2, 1]</code>. Lista wejściowa się nie zmienia, napis też da się odwrócić.', 'The slice <code>[::-1]</code> keeps the type: a tuple gives the tuple <code>(2, 1)</code> ≠ <code>[2, 1]</code>. The input list does not change, and a string can be reversed too.')),
        IMPL(3, T('Testy opisują funkcję <code>podziel_na_grupy(lista, n)</code>. Napisz ją.', 'The tests describe <code>podziel_na_grupy(lista, n)</code>. Write it.'),
          { 'test_grupy.py': KT('from grupy import podziel_na_grupy', 'TestGrupy', [['test_rowne', 'self.assertEqual(podziel_na_grupy([1, 2, 3, 4], 2), [[1, 2], [3, 4]])'], ['test_reszta', 'self.assertEqual(podziel_na_grupy([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]])'], ['test_pusta', 'self.assertEqual(podziel_na_grupy([], 3), [])'], ['test_liczba_grup', 'self.assertEqual(len(podziel_na_grupy(list(range(10)), 3)), 4)']]) }, 'grupy.py', 'def podziel_na_grupy(lista, n):\n    pass\n', 'def podziel_na_grupy(lista, n):\n    return [lista[i:i + n] for i in range(0, len(lista), n)]\n',
          T('Wycinki co n: <code>[lista[i:i + n] for i in range(0, len(lista), n)]</code>.', 'Slices every n: <code>[lista[i:i + n] for i in range(0, len(lista), n)]</code>.')),
      ],
    },
    {
      id: 'py-dodaj-usun', title: T('Dodawanie i usuwanie obiektów', 'Adding and removing objects'),
      theory: T(`<p>Klasa przechowująca listę (dziennik, magazyn, koszyk) ma metody dodające i usuwające elementy. Typowe testy:</p>
${TABLE(['scenariusz', 'sprawdzamy'], [
  ['nowy obiekt', 'lista pusta, liczba = 0'],
  ['dodanie elementu', 'liczba wzrosła o 1, element jest na liście'],
  ['dodanie duplikatu', 'zgodnie ze specyfikacją: odrzucony (liczba bez zmian, metoda zwraca <code>False</code>)'],
  ['usunięcie elementu', 'liczba spadła o 1, elementu już nie ma (<code>assertNotIn</code>)'],
  ['usunięcie nieistniejącego', 'nic się nie zmienia, metoda zwraca <code>False</code> (albo rzuca wyjątek – dział 11)'],
])}
${PRE(DZIENNIK)}
${PRE(KT('from dziennik import Dziennik', 'TestDziennik', [['test_dodanie_zwieksza_liczbe', "d = Dziennik()\nd.dodaj('Ola')\nself.assertEqual(d.liczba(), 1)\nself.assertIn('Ola', d.uczniowie)"], ['test_usuniecie_zmniejsza_liczbe', "d = Dziennik()\nd.dodaj('Ola')\nd.dodaj('Ala')\nd.usun('Ola')\nself.assertEqual(d.liczba(), 1)\nself.assertNotIn('Ola', d.uczniowie)"]], { main: false }))}`,
      `<p>A class holding a list (register, warehouse, cart) has methods that add and remove elements. Typical tests:</p>
${TABLE(['scenario', 'we check'], [
  ['a new object', 'the list is empty, count = 0'],
  ['adding an element', 'the count went up by 1, the element is on the list'],
  ['adding a duplicate', 'as the spec says: rejected (count unchanged, the method returns <code>False</code>)'],
  ['removing an element', 'the count went down by 1, the element is gone (<code>assertNotIn</code>)'],
  ['removing a missing one', 'nothing changes, the method returns <code>False</code> (or raises – chapter 11)'],
])}
${PRE(DZIENNIK)}
${PRE(KT('from dziennik import Dziennik', 'TestDziennik', [['test_dodanie_zwieksza_liczbe', "d = Dziennik()\nd.dodaj('Ola')\nself.assertEqual(d.liczba(), 1)\nself.assertIn('Ola', d.uczniowie)"], ['test_usuniecie_zmniejsza_liczbe', "d = Dziennik()\nd.dodaj('Ola')\nd.dodaj('Ala')\nd.usun('Ola')\nself.assertEqual(d.liczba(), 1)\nself.assertNotIn('Ola', d.uczniowie)"]], { main: false }))}`),
      ex: [
        EX({ 'dziennik.py': DZIENNIK, 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_nowy_jest_pusty', 'self.assertEqual(self.d.liczba(), 0)'], ['test_dodanie', "self.d.dodaj('Ola')\nself.assertEqual(self.d.liczba(), 1)\nself.assertIn('Ola', self.d.uczniowie)"], ['test_duplikat_odrzucony', "self.d.dodaj('Ola')\nself.assertFalse(self.d.dodaj('Ola'))\nself.assertEqual(self.d.liczba(), 1)"], ['test_usuniecie', "self.d.dodaj('Ola')\nself.d.usun('Ola')\nself.assertNotIn('Ola', self.d.uczniowie)"], ['test_usuniecie_nieistniejacego', "self.assertFalse(self.d.usun('Ewa'))"]], { setup: 'self.d = Dziennik()' }) }, T('Pięć scenariuszy z tabeli – każdy test dostaje świeży dziennik z setUp.', 'Five scenarios from the table – every test gets a fresh register from setUp.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jak sprawdzić, że po <code>usun("Ola")</code> imienia nie ma już w liście?', 'How do you check that after <code>usun("Ola")</code> the name is gone from the list?'), ["self.assertNotIn('Ola', d.uczniowie)", "self.assertIn('Ola', d.uczniowie)", "self.assertIsNone('Ola')", "self.assertFalse(d.uczniowie)"], T('<code>assertNotIn(element, kolekcja)</code>.', '<code>assertNotIn(element, collection)</code>.')),
        FILL(1, T('Uzupełnij liczby po dodaniu dwóch uczniów i usunięciu jednego.', 'Complete the counts after adding two students and removing one.'), { 'dziennik.py': DZIENNIK, 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_liczby', "d = Dziennik()\nd.dodaj('Ola')\nd.dodaj('Ala')\nself.assertEqual(d.liczba(), ___)\nd.usun('Ola')\nself.assertEqual(d.liczba(), ___)"]]) }, ['2', '1'], T('Po dwóch dodaniach – 2, po usunięciu – 1.', 'After two adds – 2, after removing – 1.')),
        RES(1, { 'dziennik.py': DZIENNIK, 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_duplikat', "d = Dziennik()\nd.dodaj('Ola')\nd.dodaj('Ola')\nself.assertEqual(d.liczba(), 2)"], ['test_dodaj_zwraca_true', "d = Dziennik()\nself.assertTrue(d.dodaj('Ola'))"], ['test_usun_brak', "d = Dziennik()\nself.assertFalse(d.usun('Ola'))"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Dziennik odrzuca duplikaty – liczba to 1, nie 2.', 'The register rejects duplicates – the count is 1, not 2.')),
        QZ(1, T('Co sprawdza się w pierwszym, najprostszym teście klasy przechowującej listę?', 'What is checked in the first, simplest test of a class holding a list?'), [T('Że nowy obiekt ma pustą listę', 'That a new object has an empty list'), T('Usuwanie nieistniejącego elementu', 'Removing a missing element'), T('Sortowanie', 'Sorting'), T('Duplikaty', 'Duplicates')], T('Stan początkowy to punkt wyjścia dla pozostałych testów.', 'The initial state is the starting point for the other tests.')),
        BUG(1, { 'dziennik.py': DZIENNIK, 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_usuniecie', "d = Dziennik()\nd.dodaj('Ola')\nd.usun('Ola')\nself.assertIn('Ola', d.uczniowie)"]]) }, "self.assertIn('Ola', d.uczniowie)", "        self.assertNotIn('Ola', d.uczniowie)", T('Po usunięciu imienia nie powinno być na liście – potrzebny <code>assertNotIn</code>.', 'After removing, the name should not be on the list – <code>assertNotIn</code> is needed.'), { noerr: true }),
        WHICH(2, { 'dziennik.py': DZIENNIK.replace('        if imie in self.uczniowie:\n            return False\n', ''), 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_dodanie', "d = Dziennik()\nd.dodaj('Ola')\nself.assertEqual(d.liczba(), 1)"], ['test_duplikat', "d = Dziennik()\nd.dodaj('Ola')\nself.assertFalse(d.dodaj('Ola'))"], ['test_usuniecie', "d = Dziennik()\nd.dodaj('Ola')\nd.usun('Ola')\nself.assertEqual(d.liczba(), 0)"]]) }, ['test_duplikat', 'test_dodanie', 'test_usuniecie', '—'], T('Bez sprawdzenia duplikatu <code>dodaj</code> zawsze zwraca True – wykrywa to tylko test duplikatu.', 'Without the duplicate check <code>dodaj</code> always returns True – only the duplicate test notices.')),
        QZ(2, T('Specyfikacja: „usunięcie nieistniejącego ucznia nic nie zmienia i zwraca False”. Ile asercji warto mieć w tym teście?', 'Spec: “removing a missing student changes nothing and returns False”. How many assertions is it worth having in this test?'), [T('Dwie: wynik False i niezmieniona liczba uczniów', 'Two: the result False and an unchanged student count'), T('Jedną: wynik False', 'One: the result False'), T('Żadnej', 'None'), T('Pięć', 'Five')], T('Specyfikacja mówi o dwóch rzeczach – wyniku i stanie. Obie sprawdzamy (to ten sam scenariusz, więc w jednym teście).', 'The spec mentions two things – the result and the state. We check both (the same scenario, so in one test).')),
        FILL(2, T('Uzupełnij test alfabetycznej listy uczniów.', 'Complete the test of the alphabetical student list.'), { 'dziennik.py': DZIENNIK, 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_alfabetycznie', "d = Dziennik()\nfor imie in ['Zosia', 'Ala', 'Marek']:\n    d.dodaj(imie)\nself.assertEqual(d.alfabetycznie(), ['Ala', ___, ___])"]]) }, [["'Marek'", '"Marek"'], ["'Zosia'", '"Zosia"']], T('Ala, Marek, Zosia.', 'Ala, Marek, Zosia.')),
        TESTS(2, T('Napisz testy klasy <code>Dziennik</code>: dodanie, odrzucenie duplikatu i usunięcie.', 'Write tests of <code>Dziennik</code>: adding, rejecting a duplicate and removing.'),
          { 'dziennik.py': DZIENNIK }, 'test_dziennik.py', 'import unittest\nfrom dziennik import Dziennik\n',
          KT('from dziennik import Dziennik', 'TestDziennik', [['test_dodanie', "self.assertTrue(self.d.dodaj('Ola'))\nself.assertEqual(self.d.liczba(), 1)"], ['test_duplikat', "self.d.dodaj('Ola')\nself.assertFalse(self.d.dodaj('Ola'))\nself.assertEqual(self.d.liczba(), 1)"], ['test_usuniecie', "self.d.dodaj('Ola')\nself.assertTrue(self.d.usun('Ola'))\nself.assertNotIn('Ola', self.d.uczniowie)"]], { setup: 'self.d = Dziennik()', main: false }),
          [[T('dodaje duplikaty', 'adds duplicates'), '        if imie in self.uczniowie:\n            return False\n        self.uczniowie.append', '        self.uczniowie.append'], [T('usun nic nie usuwa', 'usun removes nothing'), '        self.uczniowie.remove(imie)\n', ''], [T('liczba o 1 za duża', 'count one too big'), 'return len(self.uczniowie)', 'return len(self.uczniowie) + 1'], [T('dodaj zwraca None', 'dodaj returns None'), '        self.uczniowie.append(imie)\n        return True', '        self.uczniowie.append(imie)']],
          T('W każdym teście sprawdź wynik metody i stan dziennika.', 'In every test check the method result and the register state.'), { min: 3 }),
        TESTS(2, T('Napisz testy usuwania: usunięcie istniejącego ucznia i próba usunięcia nieistniejącego (nic się nie zmienia, wynik <code>False</code>).', 'Write removal tests: removing an existing student and trying to remove a missing one (nothing changes, result <code>False</code>).'),
          { 'dziennik.py': DZIENNIK }, 'test_dziennik.py', 'import unittest\nfrom dziennik import Dziennik\n',
          KT('from dziennik import Dziennik', 'TestUsun', [['test_usun_istniejacego', "d = Dziennik()\nfor imie in ['Ola', 'Ala', 'Ewa']:\n    d.dodaj(imie)\nself.assertTrue(d.usun('Ala'))\nself.assertEqual(d.uczniowie, ['Ola', 'Ewa'])"], ['test_usun_nieistniejacego', "d = Dziennik()\nd.dodaj('Ola')\nself.assertFalse(d.usun('Ewa'))\nself.assertEqual(d.uczniowie, ['Ola'])"]], { main: false }),
          [[T('usuwa ostatniego zamiast wskazanego', 'removes the last instead of the given one'), 'self.uczniowie.remove(imie)', 'self.uczniowie.pop()'], [T('usun zawsze True', 'usun always True'), '        if imie not in self.uczniowie:\n            return False\n        self.uczniowie.remove', '        if imie not in self.uczniowie:\n            return True\n        self.uczniowie.remove'], [T('usuwa pierwszego zamiast wskazanego', 'removes the first instead of the given one'), 'self.uczniowie.remove(imie)', 'self.uczniowie.pop(0)']],
          T('Dodaj trzech uczniów i usuń środkowego – wtedy sprawdzisz, czy zniknął TEN właściwy (a nie pierwszy albo ostatni).', 'Add three students and remove the middle one – then you check that the RIGHT one disappeared (not the first or the last).'), { min: 2 }),
        QZ(3, T('Test: <code>d.uczniowie.append("Ola"); self.assertEqual(d.liczba(), 1)</code>. Co jest z nim nie tak?', 'Test: <code>d.uczniowie.append("Ola"); self.assertEqual(d.liczba(), 1)</code>. What is wrong with it?'), [T('Omija metodę dodaj – nie testuje jej logiki (np. duplikatów)', 'It bypasses dodaj – it does not test its logic (e.g. duplicates)'), T('Nic – działa', 'Nothing – it works'), T('append nie działa na listach', 'append does not work on lists'), T('liczba() zawsze zwraca 0', 'liczba() always returns 0')], T('W kroku Act wywołujemy testowaną metodę publiczną, a nie „grzebiemy” w polach obiektu.', 'In the Act step we call the tested public method instead of poking at the object’s fields.')),
        BUG(3, { 'dziennik.py': DZIENNIK, 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestDziennik', [['test_dodanie', "self.d.dodaj('Ola')\nself.assertEqual(self.d.liczba(), 1)"], ['test_drugi_uczen', "self.d.dodaj('Ala')\nself.assertEqual(self.d.liczba(), 2)"]], { setup: 'self.d = Dziennik()' }) }, 'self.d.liczba(), 2', '        self.assertEqual(self.d.liczba(), 1)', T('setUp tworzy NOWY dziennik przed każdym testem – w drugim teście jest tylko Ala, więc liczba to 1. Test błędnie zakłada, że Ola została z pierwszego testu.', 'setUp creates a NEW register before each test – in the second test there is only Ala, so the count is 1. The test wrongly assumes Ola stayed from the first test.'), { noerr: true }),
        IMPL(3, T('Testy opisują klasę <code>Magazyn</code> z metodami <code>przyjmij(towar, ilosc)</code>, <code>wydaj(towar, ilosc)</code> (zwraca False, gdy brakuje towaru) i <code>stan(towar)</code>. Napisz ją.', 'The tests describe a <code>Magazyn</code> class with <code>przyjmij(towar, ilosc)</code>, <code>wydaj(towar, ilosc)</code> (returns False when there is not enough) and <code>stan(towar)</code>. Write it.'),
          { 'test_magazyn.py': KT('from magazyn import Magazyn', 'TestMagazyn', [['test_nowy_stan_zero', "self.assertEqual(self.m.stan('węże'), 0)"], ['test_przyjecie', "self.m.przyjmij('węże', 5)\nself.m.przyjmij('węże', 3)\nself.assertEqual(self.m.stan('węże'), 8)"], ['test_wydanie', "self.m.przyjmij('hełmy', 4)\nself.assertTrue(self.m.wydaj('hełmy', 3))\nself.assertEqual(self.m.stan('hełmy'), 1)"], ['test_za_malo', "self.m.przyjmij('hełmy', 2)\nself.assertFalse(self.m.wydaj('hełmy', 3))\nself.assertEqual(self.m.stan('hełmy'), 2)"]], { setup: 'self.m = Magazyn()' }) }, 'magazyn.py', 'class Magazyn:\n    pass\n', "class Magazyn:\n    def __init__(self):\n        self.towary = {}\n\n    def przyjmij(self, towar, ilosc):\n        self.towary[towar] = self.towary.get(towar, 0) + ilosc\n\n    def wydaj(self, towar, ilosc):\n        if self.stan(towar) < ilosc:\n            return False\n        self.towary[towar] -= ilosc\n        return True\n\n    def stan(self, towar):\n        return self.towary.get(towar, 0)\n",
          T('Słownik <code>{towar: ilość}</code>; <code>dict.get(towar, 0)</code> zwraca 0 dla nieznanego towaru.', 'A dictionary <code>{item: amount}</code>; <code>dict.get(towar, 0)</code> returns 0 for an unknown item.')),
      ],
    },
    {
      id: 'py-zbiory', title: T('Zbiory, słowniki i kolejność bez znaczenia', 'Sets, dictionaries and order that does not matter'),
      theory: T(`<p>Czasem kolejność elementów <b>nie ma znaczenia</b> (np. lista uczniów, którzy zdali). Wtedy <code>assertEqual</code> z listą byłby zbyt surowy. Mamy specjalne asercje:</p>
${TABLE(['asercja', 'porównuje'], [
  ['<code>assertCountEqual(a, b)</code>', 'te same elementy w tej samej liczbie, kolejność dowolna'],
  ['<code>assertSetEqual(a, b)</code>', 'dwa zbiory (<code>set</code>) – bez powtórzeń i kolejności'],
  ['<code>assertDictEqual(a, b)</code>', 'dwa słowniki – te same klucze i wartości'],
  ['<code>assertEqual(a, b)</code>', 'też działa dla <code>set</code> i <code>dict</code> (sam wybiera porównanie)'],
])}
${PRE(ZLICZ)}
${PRE(KT('from zbiory import zlicz_oceny, wspolni', 'TestZbiory', [['test_zlicz_oceny', 'self.assertDictEqual(zlicz_oceny([5, 3, 5, 6]), {5: 2, 3: 1, 6: 1})'], ['test_wspolni', "self.assertSetEqual(wspolni(['Ola', 'Ala'], ['Ala', 'Ewa']), {'Ala'})"]], { main: false }))}
${TIP('Słowniki porównywane są bez względu na kolejność kluczy: <code>{1: "a", 2: "b"} == {2: "b", 1: "a"}</code>.')}`,
      `<p>Sometimes the order of elements <b>does not matter</b> (e.g. a list of students who passed). Then <code>assertEqual</code> with a list would be too strict. There are special assertions:</p>
${TABLE(['assertion', 'compares'], [
  ['<code>assertCountEqual(a, b)</code>', 'the same elements the same number of times, any order'],
  ['<code>assertSetEqual(a, b)</code>', 'two sets (<code>set</code>) – no duplicates, no order'],
  ['<code>assertDictEqual(a, b)</code>', 'two dictionaries – the same keys and values'],
  ['<code>assertEqual(a, b)</code>', 'also works for <code>set</code> and <code>dict</code> (it picks the comparison)'],
])}
${PRE(ZLICZ)}
${PRE(KT('from zbiory import zlicz_oceny, wspolni', 'TestZbiory', [['test_zlicz_oceny', 'self.assertDictEqual(zlicz_oceny([5, 3, 5, 6]), {5: 2, 3: 1, 6: 1})'], ['test_wspolni', "self.assertSetEqual(wspolni(['Ola', 'Ala'], ['Ala', 'Ewa']), {'Ala'})"]], { main: false }))}
${TIP('Dictionaries are compared regardless of key order: <code>{1: "a", 2: "b"} == {2: "b", 1: "a"}</code>.')}`),
      ex: [
        EX({ 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import zlicz_oceny, wspolni', 'TestZbiory', [['test_zlicz_oceny', 'self.assertDictEqual(zlicz_oceny([5, 3, 5, 6]), {5: 2, 3: 1, 6: 1})'], ['test_wspolni', "self.assertSetEqual(wspolni(['Ola', 'Ala'], ['Ala', 'Ewa']), {'Ala'})"], ['test_kolejnosc_bez_znaczenia', 'self.assertCountEqual([3, 1, 2], [1, 2, 3])'], ['test_pusta_lista_ocen', 'self.assertEqual(zlicz_oceny([]), {})']]) }, T('Słownik, zbiór i lista bez kolejności – cztery zielone testy.', 'A dictionary, a set and a list without order – four green tests.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kolejność uczniów w wyniku nie ma znaczenia. Której asercji użyjesz?', 'The order of students in the result does not matter. Which assertion do you use?'), ['assertCountEqual', 'assertEqual z listą', 'assertIs', 'assertTrue'], T('<code>assertCountEqual</code> ignoruje kolejność, ale pilnuje liczby wystąpień.', '<code>assertCountEqual</code> ignores the order but checks the number of occurrences.')),
        RES(1, { 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import zlicz_oceny', 'TestZlicz', [['test_a', 'self.assertEqual(zlicz_oceny([2, 2]), {2: 2})'], ['test_b', 'self.assertEqual(zlicz_oceny([4, 5]), {5: 1, 4: 1})'], ['test_c', 'self.assertEqual(zlicz_oceny([3, 3, 3]), {3: 2})']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Kolejność kluczy w słowniku nie ma znaczenia (test_b zielony), ale trzy trójki to {3: 3}.', 'Key order does not matter in a dict (test_b green), but three threes are {3: 3}.')),
        FILL(1, T('Uzupełnij asercje dla zbioru i słownika.', 'Complete the assertions for a set and a dictionary.'), { 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import zlicz_oceny, wspolni', 'TestZbiory', [['test_zbior', "self.___(wspolni([1, 2, 3], [2, 3, 4]), {2, 3})"], ['test_slownik', 'self.___(zlicz_oceny([1, 1]), {1: 2})']]) }, ['assertSetEqual', 'assertDictEqual'], T('Zbiory – <code>assertSetEqual</code>, słowniki – <code>assertDictEqual</code>.', 'Sets – <code>assertSetEqual</code>, dicts – <code>assertDictEqual</code>.')),
        QZ(1, T('Czy <code>assertCountEqual([1, 1, 2], [1, 2, 2])</code> przejdzie?', 'Does <code>assertCountEqual([1, 1, 2], [1, 2, 2])</code> pass?'), [T('Nie – liczba wystąpień się różni', 'No – the occurrence counts differ'), T('Tak – te same wartości', 'Yes – the same values'), T('Tak – ta sama długość', 'Yes – the same length'), T('Błąd TypeError', 'A TypeError')], T('Jedynka występuje 2 razy vs 1 raz – asercja to wykryje.', 'One appears twice vs once – the assertion catches it.')),
        FILL(1, T('Uzupełnij oczekiwany słownik.', 'Complete the expected dictionary.'), { 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import zlicz_oceny', 'TestZlicz', [['test_zlicz', 'self.assertDictEqual(zlicz_oceny([6, 4, 6]), {6: ___, 4: ___})']]) }, ['2', '1'], T('Szóstki: 2, czwórki: 1.', 'Sixes: 2, fours: 1.')),
        WHICH(2, { 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import wspolni', 'TestWspolni', [['test_a', "self.assertSetEqual(wspolni(['a', 'b'], ['b', 'c']), {'b'})"], ['test_b', "self.assertEqual(wspolni([1, 2], [3]), set())"], ['test_c', "self.assertEqual(wspolni([1, 2], [3]), {})"], ['test_d', "self.assertCountEqual(wspolni([1, 1, 2], [1, 2]), [1, 1, 2])"]]) }, ['test_c, test_d', 'test_c', 'test_d', 'test_b, test_c'], T('<code>{}</code> to pusty SŁOWNIK, a nie zbiór (pusty zbiór to <code>set()</code>). Zbiór nie ma powtórzeń, więc wynik {1, 2} ma dwa elementy, nie trzy.', '<code>{}</code> is an empty DICTIONARY, not a set (the empty set is <code>set()</code>). A set has no duplicates, so {1, 2} has two elements, not three.')),
        QZ(2, T('Funkcja zwraca listę zdających uczniów w losowej kolejności. Test <code>assertEqual(wynik, ["Ala", "Ola"])</code> raz jest zielony, raz czerwony. Co poprawić?', 'A function returns passing students in random order. <code>assertEqual(wynik, ["Ala", "Ola"])</code> is sometimes green, sometimes red. What to fix?'), [T('Użyć assertCountEqual (albo posortować wynik przed porównaniem)', 'Use assertCountEqual (or sort the result before comparing)'), T('Uruchamiać test kilka razy', 'Run the test several times'), T('Usunąć test', 'Delete the test'), T('Zmienić na assertIn', 'Change to assertIn')], T('Test „migający” (flaky) to zły test. Gdy kolejność nie jest częścią specyfikacji, nie sprawdzamy jej.', 'A “flaky” test is a bad test. When order is not part of the spec, we do not check it.')),
        BUG(2, { 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import wspolni', 'TestWspolni', [['test_brak_wspolnych', "self.assertEqual(wspolni(['Ola'], ['Ala']), [])"]]) }, "['Ala']), [])", "        self.assertEqual(wspolni(['Ola'], ['Ala']), set())", T('Funkcja zwraca zbiór. Pusty zbiór to <code>set()</code> – nie jest równy pustej liście <code>[]</code>.', 'The function returns a set. The empty set is <code>set()</code> – not equal to an empty list <code>[]</code>.'), { noerr: true }),
        TESTS(2, T('Napisz testy funkcji <code>zlicz_oceny</code>: kilka ocen z powtórzeniami i pusta lista.', 'Write tests of <code>zlicz_oceny</code>: several grades with repeats and an empty list.'),
          { 'zbiory.py': ZLICZ }, 'test_zbiory.py', 'import unittest\nfrom zbiory import zlicz_oceny\n',
          KT('from zbiory import zlicz_oceny', 'TestZlicz', [['test_powtorzenia', 'self.assertDictEqual(zlicz_oceny([5, 3, 5, 6, 5]), {5: 3, 3: 1, 6: 1})'], ['test_pusta', 'self.assertDictEqual(zlicz_oceny([]), {})']], { main: false }),
          [[T('każda ocena liczona raz', 'each grade counted once'), 'wynik.get(o, 0) + 1', '1'], [T('licznik startuje od 1', 'counter starts at 1'), 'wynik.get(o, 0) + 1', 'wynik.get(o, 1) + 1'], [T('pomija ostatnią ocenę', 'skips the last grade'), 'for o in oceny:', 'for o in oceny[:-1]:']],
          T('Lista z ocenami powtórzonymi kilka razy + pusta lista → <code>{}</code>.', 'A list with grades repeated several times + an empty list → <code>{}</code>.'), { min: 2 }),
        TESTS(2, T('Napisz testy funkcji <code>wspolni(a, b)</code>: są wspólne elementy, nie ma żadnych i elementy powtarzają się na listach.', 'Write tests of <code>wspolni(a, b)</code>: some common elements, none, and elements repeated on the lists.'),
          { 'zbiory.py': ZLICZ }, 'test_zbiory.py', 'import unittest\nfrom zbiory import wspolni\n',
          KT('from zbiory import wspolni', 'TestWspolni', [['test_wspolne', "self.assertSetEqual(wspolni(['Ola', 'Ala', 'Ewa'], ['Ala', 'Ewa', 'Iza']), {'Ala', 'Ewa'})"], ['test_brak', "self.assertSetEqual(wspolni(['Ola'], ['Iza']), set())"]], { main: false }),
          [[T('suma zamiast części wspólnej', 'union instead of intersection'), 'set(a) & set(b)', 'set(a) | set(b)'], [T('różnica zamiast części wspólnej', 'difference instead of intersection'), 'set(a) & set(b)', 'set(a) - set(b)'], [T('zwraca tylko pierwszy wspólny', 'returns only the first common element'), 'return set(a) & set(b)', 'return set(sorted(set(a) & set(b))[:1])']],
          T('Wspólne muszą być co najmniej 2 elementy – wtedy złapiesz wersję „tylko pierwszy”.', 'Use at least 2 common elements – then you catch the “only the first” version.'), { min: 2 }),
        QZ(3, T('Funkcja zwraca słownik <code>{"Ola": 5.0, "Ala": 4.67}</code> ze średnimi. Jak porównać go z oczekiwanym, gdy średnie są ułamkami?', 'A function returns <code>{"Ola": 5.0, "Ala": 4.67}</code> with means. How do you compare it when the means are fractions?'), [T('Sprawdzić klucze (assertCountEqual/assertSetEqual) i każdą wartość assertAlmostEqual', 'Check the keys (assertCountEqual/assertSetEqual) and every value with assertAlmostEqual'), T('assertDictEqual i gotowe', 'assertDictEqual and done'), T('assertIn dla słownika', 'assertIn for the dict'), T('Nie da się', 'It is impossible')], T('assertDictEqual porównuje wartości przez ==, co dla ułamków bywa zawodne.', 'assertDictEqual compares values with ==, which is unreliable for fractions.')),
        RES(3, { 'zbiory.py': ZLICZ, 'test_zbiory.py': KT('from zbiory import zlicz_oceny', 'TestZlicz', [['test_klucze', 'self.assertCountEqual(zlicz_oceny([3, 5, 3]).keys(), [5, 3])'], ['test_wartosci', 'self.assertEqual(sorted(zlicz_oceny([3, 5, 3]).values()), [1, 2])'], ['test_lista_par', 'self.assertEqual(list(zlicz_oceny([3, 5, 3]).items()), [(5, 1), (3, 2)])']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Słownik zachowuje kolejność dodania kluczy: najpierw 3, potem 5. Lista par to [(3, 2), (5, 1)] – trzeci test zależy od kolejności i jest czerwony.', 'A dict keeps the insertion order of keys: 3 first, then 5. The list of pairs is [(3, 2), (5, 1)] – the third test depends on order and is red.')),
        TESTS(3, T('Funkcja <code>kto_ma_ocene(oceny, ocena)</code> zwraca imiona uczniów z daną oceną. Specyfikacja <b>nie</b> określa kolejności imion. Napisz testy, które nie zależą od kolejności.', '<code>kto_ma_ocene(oceny, ocena)</code> returns the names of students with a given grade. The spec does <b>not</b> define the order of names. Write tests that do not depend on order.'),
          { 'oceny.py': "def kto_ma_ocene(oceny, ocena):\n    return [imie for imie, o in oceny.items() if o == ocena]\n" }, 'test_oceny.py', 'import unittest\nfrom oceny import kto_ma_ocene\n',
          KT('from oceny import kto_ma_ocene', 'TestKtoMaOcene', [['test_dwie_piatki', "oceny = {'Ola': 5, 'Ala': 3, 'Ewa': 5}\nself.assertCountEqual(kto_ma_ocene(oceny, 5), ['Ewa', 'Ola'])"], ['test_nikt', "self.assertCountEqual(kto_ma_ocene({'Ola': 5}, 1), [])"]], { main: false }),
          [[T('zwraca też wyższe oceny', 'also returns higher grades'), 'o == ocena', 'o >= ocena'], [T('zwraca tylko pierwszą osobę', 'returns only the first person'), 'return [imie for imie, o in oceny.items() if o == ocena]', 'return [imie for imie, o in oceny.items() if o == ocena][:1]'], [T('zwraca osoby z INNĄ oceną', 'returns people with a DIFFERENT grade'), 'o == ocena', 'o != ocena']],
          T('Użyj <code>assertCountEqual</code> – kolejność imion nie ma znaczenia. Weź co najmniej dwie osoby z tą samą oceną.', 'Use <code>assertCountEqual</code> – the order of names does not matter. Take at least two people with the same grade.'), { min: 2, need: [['assertCountEqual|assertSetEqual|sorted\\(', 'Porównaj bez względu na kolejność (np. assertCountEqual).', 'Compare regardless of order (e.g. assertCountEqual).']] }),
        IMPL(3, T('Testy opisują funkcję <code>grupuj_po_ocenie(uczniowie)</code>: z listy par (imię, ocena) robi słownik ocena → lista imion. Napisz ją.', 'The tests describe <code>grupuj_po_ocenie(uczniowie)</code>: from (name, grade) pairs it makes a dict grade → list of names. Write it.'),
          { 'test_grupuj.py': KT('from grupuj import grupuj_po_ocenie', 'TestGrupuj', [['test_grupy', "wynik = grupuj_po_ocenie([('Ola', 5), ('Ala', 4), ('Ewa', 5)])\nself.assertDictEqual(wynik, {5: ['Ola', 'Ewa'], 4: ['Ala']})"], ['test_pusta', 'self.assertEqual(grupuj_po_ocenie([]), {})'], ['test_klucze', "wynik = grupuj_po_ocenie([('A', 1), ('B', 6), ('C', 3)])\nself.assertSetEqual(set(wynik), {1, 3, 6})"]]) }, 'grupuj.py', 'def grupuj_po_ocenie(uczniowie):\n    pass\n', 'def grupuj_po_ocenie(uczniowie):\n    wynik = {}\n    for imie, ocena in uczniowie:\n        wynik.setdefault(ocena, []).append(imie)\n    return wynik\n',
          T('<code>wynik.setdefault(ocena, []).append(imie)</code> – tworzy listę przy pierwszym wystąpieniu oceny.', '<code>wynik.setdefault(ocena, []).append(imie)</code> – creates the list on the first occurrence of a grade.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('kolekcje', 0, [
  TESTS(1, T('Napisz test: <code>parzyste([1, 2, 3, 4])</code> zwraca <code>[2, 4]</code>.', 'Write a test: <code>parzyste([1, 2, 3, 4])</code> returns <code>[2, 4]</code>.'), { 'listy.py': LISTY }, 'test_listy.py', KT('from listy import parzyste', 'TestParzyste', [['test_1234', 'pass']], { main: false }),
    KT('from listy import parzyste', 'TestParzyste', [['test_1234', 'self.assertEqual(parzyste([1, 2, 3, 4]), [2, 4])']], { main: false }),
    [[T('wybiera nieparzyste', 'picks odd numbers'), 'if x % 2 == 0]', 'if x % 2 != 0]'], [T('zwraca wejście', 'returns the input'), 'return [x for x in liczby if x % 2 == 0]', 'return liczby']],
    T('<code>assertEqual</code> porównuje listy element po elemencie, razem z kolejnością.', '<code>assertEqual</code> compares lists element by element, including the order.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>listy.py</code> funkcję <code>ostatnie(lista, n)</code> – <code>n</code> ostatnich elementów (cała lista, gdy jest krótsza; pusta dla <code>n == 0</code>).', 'The tests are ready. Add <code>ostatnie(lista, n)</code> to <code>listy.py</code> – the last <code>n</code> elements (the whole list when it is shorter; empty for <code>n == 0</code>).'), { 'test_listy.py': KT('from listy import ostatnie', 'TestOstatnie', [['test_dwa', 'self.assertEqual(ostatnie([1, 2, 3, 4], 2), [3, 4])'], ['test_wiecej_niz_dlugosc', 'self.assertEqual(ostatnie([1, 2], 5), [1, 2])'], ['test_zero', 'self.assertEqual(ostatnie([1, 2, 3], 0), [])']]) }, 'listy.py', PYADD(LISTY, '# TODO: def ostatnie(lista, n):'), PYADD(LISTY, 'def ostatnie(lista, n):\n    if n == 0:\n        return []\n    return lista[-n:]'), T('<code>lista[-n:]</code> działa też dla za dużego <code>n</code>, ale uwaga: <code>lista[-0:]</code> to cała lista – zero obsłuż osobno.', '<code>lista[-n:]</code> also works for a too big <code>n</code>, but watch out: <code>lista[-0:]</code> is the whole list – handle zero separately.')),
]);
MORE('kolekcje', 1, [
  TESTS(1, T('Napisz test: pierwsze <code>dodaj(\'Ala\')</code> zwraca <code>True</code>, drugie – <code>False</code>, a <code>liczba()</code> to 1.', 'Write a test: the first <code>dodaj(\'Ala\')</code> returns <code>True</code>, the second – <code>False</code>, and <code>liczba()</code> is 1.'), { 'dziennik.py': DZIENNIK }, 'test_dziennik.py', KT('from dziennik import Dziennik', 'TestDziennik', [['test_duplikat', 'pass']], { main: false }),
    KT('from dziennik import Dziennik', 'TestDziennik', [['test_duplikat', "d = Dziennik()\nself.assertTrue(d.dodaj('Ala'))\nself.assertFalse(d.dodaj('Ala'))\nself.assertEqual(d.liczba(), 1)"]], { main: false }),
    [[T('przyjmuje duplikaty', 'accepts duplicates'), '        if imie in self.uczniowie:\n            return False\n        self.uczniowie.append', '        if False:\n            return False\n        self.uczniowie.append'], [T('dopisuje dwa razy', 'appends twice'), 'self.uczniowie.append(imie)', 'self.uczniowie.append(imie)\n        self.uczniowie.append(imie)']],
    T('Sprawdź wynik obu wywołań i liczbę uczniów.', 'Check the result of both calls and the student count.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Dziennik</code> metodę <code>zmien_imie(self, stare, nowe)</code> – podmienia imię w tym samym miejscu listy; <code>False</code>, gdy starego nie ma albo nowe już jest.', 'The tests are ready. Add <code>zmien_imie(self, stare, nowe)</code> to the <code>Dziennik</code> class – it replaces the name in the same place in the list; <code>False</code> when the old one is missing or the new one already exists.'), { 'test_dziennik.py': KT('from dziennik import Dziennik', 'TestZmien', [['test_zmiana', "self.assertTrue(self.d.zmien_imie('Bartek', 'Bogdan'))\nself.assertEqual(self.d.uczniowie, ['Ala', 'Bogdan', 'Celina'])"], ['test_brak_starego', "self.assertFalse(self.d.zmien_imie('Zenek', 'Zuza'))\nself.assertEqual(self.d.liczba(), 3)"], ['test_nowe_zajete', "self.assertFalse(self.d.zmien_imie('Ala', 'Celina'))\nself.assertEqual(self.d.uczniowie, ['Ala', 'Bartek', 'Celina'])"]], { setup: "self.d = Dziennik()\nfor imie in ['Ala', 'Bartek', 'Celina']:\n    self.d.dodaj(imie)" }) }, 'dziennik.py', PYMETH(DZIENNIK, '# TODO: def zmien_imie(self, stare, nowe):'), PYMETH(DZIENNIK, 'def zmien_imie(self, stare, nowe):\n    if stare not in self.uczniowie or nowe in self.uczniowie:\n        return False\n    i = self.uczniowie.index(stare)\n    self.uczniowie[i] = nowe\n    return True'), T('Najpierw oba warunki odrzucenia; potem <code>i = self.uczniowie.index(stare)</code> i podmiana <code>self.uczniowie[i] = nowe</code>.', 'First both rejecting conditions; then <code>i = self.uczniowie.index(stare)</code> and the replacement <code>self.uczniowie[i] = nowe</code>.')),
]);
MORE('kolekcje', 2, [
  TESTS(2, T('Napisz testy: <code>zlicz_oceny([5, 3, 5, 5])</code> to <code>{5: 3, 3: 1}</code>, a <code>wspolni([1, 2, 3], [3, 4, 1])</code> to <code>{1, 3}</code>.', 'Write tests: <code>zlicz_oceny([5, 3, 5, 5])</code> is <code>{5: 3, 3: 1}</code>, and <code>wspolni([1, 2, 3], [3, 4, 1])</code> is <code>{1, 3}</code>.'), { 'zbiory.py': ZLICZ }, 'test_zbiory.py', 'import unittest\nfrom zbiory import zlicz_oceny, wspolni\n',
    KT('from zbiory import zlicz_oceny, wspolni', 'TestZbiory', [['test_zlicz', 'self.assertEqual(zlicz_oceny([5, 3, 5, 5]), {5: 3, 3: 1})'], ['test_wspolni', 'self.assertEqual(wspolni([1, 2, 3], [3, 4, 1]), {1, 3})']], { main: false }),
    [[T('liczy od 1 zamiast od 0', 'counts from 1 instead of 0'), 'wynik.get(o, 0) + 1', 'wynik.get(o, 1) + 1'], [T('suma zamiast części wspólnej', 'the union instead of the intersection'), 'set(a) & set(b)', 'set(a) | set(b)']],
    T('Słowniki i zbiory porównujesz <code>assertEqual</code> – kolejność nie ma znaczenia.', 'You compare dictionaries and sets with <code>assertEqual</code> – the order does not matter.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>zbiory.py</code> funkcję <code>najczestsza_ocena(oceny)</code> – ocena występująca najczęściej; przy remisie wyższa; dla pustej listy <code>None</code>.', 'The tests are ready. Add <code>najczestsza_ocena(oceny)</code> to <code>zbiory.py</code> – the most frequent grade; on a tie the higher one; <code>None</code> for an empty list.'), { 'test_zbiory.py': KT('from zbiory import najczestsza_ocena', 'TestNajczestsza', [['test_piatka', 'self.assertEqual(najczestsza_ocena([5, 3, 5, 4]), 5)'], ['test_remis_wyzsza', 'self.assertEqual(najczestsza_ocena([2, 4, 2, 4]), 4)'], ['test_jedna', 'self.assertEqual(najczestsza_ocena([1]), 1)'], ['test_pusta', 'self.assertIsNone(najczestsza_ocena([]))']]) }, 'zbiory.py', PYADD(ZLICZ, '# TODO: def najczestsza_ocena(oceny):'), PYADD(ZLICZ, 'def najczestsza_ocena(oceny):\n    if not oceny:\n        return None\n    licznik = zlicz_oceny(oceny)\n    return max(licznik, key=lambda o: (licznik[o], o))'), T('Policz wystąpienia przez <code>zlicz_oceny</code>, a potem <code>max</code> z kluczem <code>(liczba, ocena)</code> – przy remisie wygra wyższa ocena.', 'Count with <code>zlicz_oceny</code>, then <code>max</code> with the key <code>(count, grade)</code> – on a tie the higher grade wins.')),
]);
