// Dział 11: Testowanie obsługi wyjątków i błędnych danych
const KALKW = c`def podziel(a, b):
    if b == 0:
        raise ZeroDivisionError('nie można dzielić przez zero')
    return a / b


def pierwiastek(x):
    if x < 0:
        raise ValueError('liczba nie może być ujemna')
    return x ** 0.5


def dlugosc_nazwy(nazwa):
    if nazwa is None:
        raise TypeError('nazwa nie może być None')
    return len(nazwa)
`;
const KONTOW = c`class KontoBankowe:
    def __init__(self, saldo=0):
        if saldo < 0:
            raise ValueError('saldo początkowe nie może być ujemne')
        self.saldo = saldo

    def wplac(self, kwota):
        if kwota <= 0:
            raise ValueError('kwota musi być dodatnia')
        self.saldo += kwota

    def wyplac(self, kwota):
        if kwota <= 0:
            raise ValueError('kwota musi być dodatnia')
        if kwota > self.saldo:
            raise ValueError('brak środków')
        self.saldo -= kwota
`;
const OCENYW = c`def ocena_slownie(ocena):
    if not isinstance(ocena, int):
        raise TypeError('ocena musi być liczbą całkowitą')
    if ocena < 1 or ocena > 6:
        raise ValueError(f'ocena spoza zakresu 1-6: {ocena}')
    return ['niedostateczny', 'dopuszczający', 'dostateczny', 'dobry', 'bardzo dobry', 'celujący'][int(ocena) - 1]
`;
const WT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'wyjatki',
  icon: { strazak: '🔥', fotograf: '⚠️', nauczyciel: '🚫' },
  name: { neutral: T('Wyjątki i błędne dane', 'Exceptions and bad data'), strazak: T('Sytuacje awaryjne', 'Emergencies'), fotograf: T('Nieudane ujęcia', 'Failed shots'), nauczyciel: T('Ściąga przyłapana', 'Caught cheating') },
  topic: T('assertRaises, with assertRaises as cm, assertRaisesRegex, pytest.raises, ValueError, ZeroDivisionError, TypeError, None', 'assertRaises, with assertRaises as cm, assertRaisesRegex, pytest.raises, ValueError, ZeroDivisionError, TypeError, None'),
  outcomes: T('Weryfikuje testami, czy program rzuca odpowiedni wyjątek przy wartościach ujemnych, None lub dzieleniu przez zero, oraz że stan obiektu się wtedy nie zmienia.', 'Verifies with tests that the program raises the right exception for negative values, None or division by zero, and that the object’s state does not change then.'),
  lessons: [
    {
      id: 'py-raises', title: T('assertRaises – oczekiwany wyjątek', 'assertRaises – an expected exception'),
      theory: T(`<p>Czasem <b>poprawne</b> zachowanie to rzucenie wyjątku – np. dzielenie przez zero albo ujemna kwota. Test ma wtedy być zielony, <b>gdy wyjątek wystąpi</b>, a czerwony, gdy go nie będzie. Służy do tego <code>assertRaises</code> – najwygodniej jako blok <code>with</code>:</p>
${PRE(`def test_dzielenie_przez_zero_rzuca_wyjatek(self):
    with self.assertRaises(ZeroDivisionError):
        podziel(10, 0)

def test_ujemny_pierwiastek_rzuca_valueerror(self):
    with self.assertRaises(ValueError):
        pierwiastek(-4)`)}
<p>Inny zapis (bez <code>with</code>): <code>self.assertRaises(ValueError, pierwiastek, -4)</code> – podajesz funkcję i jej argumenty <b>osobno</b> (bez wywołania!).</p>
${TABLE(['sytuacja', 'typowy wyjątek'], [
  ['dzielenie przez zero', '<code>ZeroDivisionError</code>'],
  ['zła wartość (ujemna kwota, ocena 7)', '<code>ValueError</code>'],
  ['zły typ (None, napis zamiast liczby)', '<code>TypeError</code>'],
  ['brak elementu / klucza', '<code>IndexError</code>, <code>KeyError</code>'],
])}
${PRE(KALKW)}
${EXAM('w C# odpowiednikiem jest <code>Assert.ThrowsException&lt;ArgumentException&gt;(() =&gt; …)</code>, a w Javie <code>assertThrows</code>. Idea zawsze ta sama: test przechodzi, gdy kod rzuci oczekiwany wyjątek.')}`,
      `<p>Sometimes the <b>correct</b> behaviour is raising an exception – e.g. division by zero or a negative amount. The test should be green <b>when the exception happens</b> and red when it does not. That is what <code>assertRaises</code> is for – most conveniently as a <code>with</code> block:</p>
${PRE(`def test_dzielenie_przez_zero_rzuca_wyjatek(self):
    with self.assertRaises(ZeroDivisionError):
        podziel(10, 0)

def test_ujemny_pierwiastek_rzuca_valueerror(self):
    with self.assertRaises(ValueError):
        pierwiastek(-4)`)}
<p>Another form (without <code>with</code>): <code>self.assertRaises(ValueError, pierwiastek, -4)</code> – you pass the function and its arguments <b>separately</b> (without calling it!).</p>
${TABLE(['situation', 'typical exception'], [
  ['division by zero', '<code>ZeroDivisionError</code>'],
  ['a wrong value (negative amount, grade 7)', '<code>ValueError</code>'],
  ['a wrong type (None, a string instead of a number)', '<code>TypeError</code>'],
  ['a missing element / key', '<code>IndexError</code>, <code>KeyError</code>'],
])}
${PRE(KALKW)}
${EXAM('in C# the equivalent is <code>Assert.ThrowsException&lt;ArgumentException&gt;(() =&gt; …)</code>, in Java <code>assertThrows</code>. The idea is always the same: the test passes when the code throws the expected exception.')}`),
      ex: [
        EX({ 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import podziel, pierwiastek, dlugosc_nazwy', 'TestWyjatki', [['test_dzielenie_przez_zero', 'with self.assertRaises(ZeroDivisionError):\n    podziel(10, 0)'], ['test_ujemny_pierwiastek', 'with self.assertRaises(ValueError):\n    pierwiastek(-4)'], ['test_none', 'with self.assertRaises(TypeError):\n    dlugosc_nazwy(None)'], ['test_dzielenie_dziala', 'self.assertEqual(podziel(10, 4), 2.5)'], ['test_brak_wyjatku', 'with self.assertRaises(ValueError):\n    pierwiastek(9)']]) }, T('Ostatni test jest czerwony: pierwiastek(9) NIE rzuca wyjątku, a test go oczekiwał.', 'The last test is red: pierwiastek(9) does NOT raise, but the test expected it.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy test z <code>with self.assertRaises(ValueError):</code> jest zielony?', 'When is a test with <code>with self.assertRaises(ValueError):</code> green?'), [T('Gdy kod w bloku rzuci ValueError', 'When the code in the block raises ValueError'), T('Gdy kod nie rzuci żadnego wyjątku', 'When the code raises no exception'), T('Zawsze', 'Always'), T('Gdy kod rzuci dowolny wyjątek', 'When the code raises any exception')], T('Brak wyjątku → test czerwony (<code>AssertionError: ValueError not raised</code>).', 'No exception → red test (<code>AssertionError: ValueError not raised</code>).')),
        FILL(1, T('Uzupełnij test dzielenia przez zero.', 'Complete the division-by-zero test.'), { 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import podziel', 'TestPodziel', [['test_przez_zero', 'with self.___(___):\n    podziel(5, 0)']]) }, ['assertRaises', 'ZeroDivisionError'], T('<code>with self.assertRaises(ZeroDivisionError):</code>.', '<code>with self.assertRaises(ZeroDivisionError):</code>.')),
        RES(1, { 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import pierwiastek', 'TestPierwiastek', [['test_ujemna', 'with self.assertRaises(ValueError):\n    pierwiastek(-1)'], ['test_zero', 'with self.assertRaises(ValueError):\n    pierwiastek(0)'], ['test_cztery', 'self.assertEqual(pierwiastek(4), 2)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('pierwiastek(0) to 0 – bez wyjątku, więc test_zero jest czerwony.', 'pierwiastek(0) is 0 – no exception, so test_zero is red.')),
        QZ(1, T('Jaki wyjątek najlepiej pasuje do „ocena 7 jest spoza zakresu”?', 'Which exception best fits “grade 7 is out of range”?'), ['ValueError', 'TypeError', 'ZeroDivisionError', 'KeyError'], T('Typ jest dobry (liczba), ale wartość nie – ValueError.', 'The type is right (a number), the value is not – ValueError.')),
        BUG(1, { 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import pierwiastek', 'TestPierwiastek', [['test_ujemna', 'with self.assertRaises(ValueError):\n    pierwiastek(16)']]) }, 'pierwiastek(16)', '            pierwiastek(-16)', T('Test sprawdza wyjątek dla liczby ujemnej, a wywołuje funkcję z 16 – brak wyjątku, test czerwony.', 'The test checks the exception for a negative number but calls the function with 16 – no exception, a red test.'), { noerr: true }),
        WHICH(2, { 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import podziel, dlugosc_nazwy', 'TestWyjatki', [['test_a', 'with self.assertRaises(ValueError):\n    podziel(1, 0)'], ['test_b', 'with self.assertRaises(TypeError):\n    dlugosc_nazwy(None)'], ['test_c', 'with self.assertRaises(Exception):\n    podziel(1, 0)']]) }, ['test_a', 'test_b', 'test_c', '—'], T('podziel rzuca ZeroDivisionError, a test_a oczekuje ValueError – nie pasuje, wyjątek „przelatuje” i test jest czerwony (z błędem). <code>Exception</code> łapie wszystko (test_c zielony – ale to zbyt ogólne!).', 'podziel raises ZeroDivisionError but test_a expects ValueError – no match, the exception “flies through” and the test is red (with an error). <code>Exception</code> catches everything (test_c green – but too general!).')),
        QZ(2, T('Dlaczego <code>assertRaises(Exception)</code> to zły pomysł?', 'Why is <code>assertRaises(Exception)</code> a bad idea?'), [T('Przejdzie przy KAŻDYM błędzie, także przypadkowym (np. literówce → NameError)', 'It passes on ANY error, also an accidental one (e.g. a typo → NameError)'), T('Nie działa w Pythonie 3', 'It does not work in Python 3'), T('Jest wolny', 'It is slow'), T('Nic złego', 'Nothing wrong')], T('Podawaj najbardziej konkretny typ wyjątku z wymagań.', 'Give the most specific exception type from the requirements.')),
        FILL(2, T('Uzupełnij test w formie bez <code>with</code> (funkcja i argument osobno).', 'Complete the test in the form without <code>with</code> (the function and the argument separately).'), { 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import pierwiastek', 'TestPierwiastek', [['test_ujemna', 'self.assertRaises(ValueError, ___, ___)']]) }, ['pierwiastek', ['-9', '-1', '-4', '-2', '-100', '-0.5']], T('<code>self.assertRaises(ValueError, pierwiastek, -9)</code> – bez nawiasów przy funkcji!', '<code>self.assertRaises(ValueError, pierwiastek, -9)</code> – no brackets on the function!'), { run: false }),
        TESTS(2, T('Napisz testy wyjątków modułu <code>kalkulator</code>: dzielenie przez zero, pierwiastek z liczby ujemnej i <code>None</code> jako nazwa.', 'Write exception tests for <code>kalkulator</code>: division by zero, the root of a negative number and <code>None</code> as a name.'),
          { 'kalkulator.py': KALKW }, 'test_kalkulator.py', 'import unittest\nfrom kalkulator import podziel, pierwiastek, dlugosc_nazwy\n',
          WT('from kalkulator import podziel, pierwiastek, dlugosc_nazwy', 'TestWyjatki', [['test_przez_zero', 'with self.assertRaises(ZeroDivisionError):\n    podziel(3, 0)'], ['test_ujemny_pierwiastek', 'with self.assertRaises(ValueError):\n    pierwiastek(-1)'], ['test_none', 'with self.assertRaises(TypeError):\n    dlugosc_nazwy(None)']], { main: false }),
          [[T('brak sprawdzenia zera (Python sam rzuci, ale…)', 'no zero check'), "        raise ZeroDivisionError('nie można dzielić przez zero')", "        return 0"], [T('pierwiastek bez sprawdzenia', 'root without a check'), "        raise ValueError('liczba nie może być ujemna')", '        return 0'], [T('ValueError zamiast TypeError dla None', 'ValueError instead of TypeError for None'), "raise TypeError('nazwa nie może być None')", "raise ValueError('nazwa nie może być None')"], [T('None zwraca 0', 'None returns 0'), "        raise TypeError('nazwa nie może być None')", '        return 0']],
          T('Trzy bloki <code>with self.assertRaises(…)</code> z właściwymi typami wyjątków.', 'Three <code>with self.assertRaises(…)</code> blocks with the right exception types.'), { min: 3, need: [['assertRaises', 'Użyj assertRaises.', 'Use assertRaises.']] }),
        TESTS(2, T('Napisz testy <code>ocena_slownie</code>: dla 1 i 6 zwraca słowa; dla 0 i 7 – <code>ValueError</code>; dla ułamka 4.5 – <code>TypeError</code>.', 'Write tests of <code>ocena_slownie</code>: for 1 and 6 it returns words; for 0 and 7 – <code>ValueError</code>; for the fraction 4.5 – <code>TypeError</code>.'),
          { 'oceny.py': OCENYW }, 'test_oceny.py', 'import unittest\nfrom oceny import ocena_slownie\n',
          WT('from oceny import ocena_slownie', 'TestOcenaSlownie', [['test_1', "self.assertEqual(ocena_slownie(1), 'niedostateczny')"], ['test_6', "self.assertEqual(ocena_slownie(6), 'celujący')"], ['test_0', 'with self.assertRaises(ValueError):\n    ocena_slownie(0)'], ['test_7', 'with self.assertRaises(ValueError):\n    ocena_slownie(7)'], ['test_ulamek', "with self.assertRaises(TypeError):\n    ocena_slownie(4.5)"]], { main: false }),
          [[T('przyjmuje 0', 'accepts 0'), 'ocena < 1', 'ocena < 0'], [T('przyjmuje 7', 'accepts 7'), 'ocena > 6', 'ocena > 7'], [T('brak sprawdzenia typu', 'no type check'), "    if not isinstance(ocena, int):\n        raise TypeError('ocena musi być liczbą całkowitą')\n", ''], [T('przesunięta lista słów', 'shifted word list'), '[int(ocena) - 1]', '[int(ocena) % 6]']],
          T('Wartości brzegowe 0, 1, 6, 7 + zły typ.', 'Boundary values 0, 1, 6, 7 + a wrong type.'), { min: 5 }),
        QZ(3, T('Test: <code>with self.assertRaises(ValueError):</code>, a w bloku DWIE instrukcje: <code>k.wplac(-5)</code> i <code>k.wplac(10)</code>. Co się stanie?', 'Test: <code>with self.assertRaises(ValueError):</code> with TWO statements in the block: <code>k.wplac(-5)</code> and <code>k.wplac(10)</code>. What happens?'), [T('Druga instrukcja się nie wykona – wyjątek kończy blok', 'The second statement will not run – the exception ends the block'), T('Obie się wykonają', 'Both run'), T('Test będzie czerwony', 'The test will be red'), T('Błąd składni', 'A syntax error')], T('W bloku <code>with assertRaises</code> trzymaj tylko JEDNO wywołanie, które ma rzucić wyjątek.', 'Keep only ONE call that should raise inside a <code>with assertRaises</code> block.')),
        BUG(3, { 'kalkulator.py': KALKW, 'test_kalkulator.py': WT('from kalkulator import podziel', 'TestPodziel', [['test_przez_zero', 'self.assertRaises(ZeroDivisionError, podziel(1, 0))']]) }, 'podziel(1, 0))', '        self.assertRaises(ZeroDivisionError, podziel, 1, 0)', T('<code>podziel(1, 0)</code> wywołuje się PRZED assertRaises, więc wyjątek leci poza asercję. Trzeba podać funkcję i argumenty osobno: <code>assertRaises(ZeroDivisionError, podziel, 1, 0)</code>.', '<code>podziel(1, 0)</code> runs BEFORE assertRaises, so the exception escapes the assertion. Pass the function and arguments separately: <code>assertRaises(ZeroDivisionError, podziel, 1, 0)</code>.'), { cause: true }),
        IMPL(3, T('Testy opisują funkcję <code>srednia(oceny)</code>: dla pustej listy rzuca <code>ValueError</code>, dla <code>None</code> – <code>TypeError</code>. Napisz ją.', 'The tests describe <code>srednia(oceny)</code>: it raises <code>ValueError</code> for an empty list and <code>TypeError</code> for <code>None</code>. Write it.'),
          { 'test_srednia.py': WT('from statystyka import srednia', 'TestSrednia', [['test_typowa', 'self.assertEqual(srednia([4, 5, 6]), 5)'], ['test_pusta', 'with self.assertRaises(ValueError):\n    srednia([])'], ['test_none', 'with self.assertRaises(TypeError):\n    srednia(None)']]) }, 'statystyka.py', 'def srednia(oceny):\n    return sum(oceny) / len(oceny)\n', "def srednia(oceny):\n    if oceny is None:\n        raise TypeError('oceny nie mogą być None')\n    if len(oceny) == 0:\n        raise ValueError('brak ocen')\n    return sum(oceny) / len(oceny)\n",
          T('Najpierw sprawdź <code>None</code> (inaczej <code>len(None)</code> rzuci TypeError z innym komunikatem – też przejdzie, ale bądź jawny), potem pustą listę.', 'Check <code>None</code> first, then the empty list.')),
      ],
    },
    {
      id: 'py-komunikat', title: T('Komunikat wyjątku i stan po wyjątku', 'The exception message and the state after it'),
      theory: T(`<p>Czasem jeden typ wyjątku oznacza różne problemy (np. <code>ValueError</code> dla ujemnej kwoty i dla braku środków). Wtedy sprawdzamy też <b>komunikat</b>:</p>
${PRE(`def test_brak_srodkow(self):
    konto = KontoBankowe(50)
    with self.assertRaises(ValueError) as cm:      # cm = context manager
        konto.wyplac(100)
    self.assertEqual(str(cm.exception), 'brak środków')
    self.assertEqual(konto.saldo, 50)               # stan się NIE zmienił

def test_ujemna_kwota(self):
    konto = KontoBankowe(50)
    with self.assertRaisesRegex(ValueError, 'dodatnia'):
        konto.wplac(-5)`)}
${TABLE(['narzędzie', 'co robi'], [
  ['<code>with self.assertRaises(E) as cm:</code>', 'po bloku <code>cm.exception</code> to złapany wyjątek'],
  ['<code>str(cm.exception)</code>', 'jego komunikat'],
  ['<code>assertRaisesRegex(E, "wzorzec")</code>', 'typ + komunikat pasujący do wyrażenia regularnego (wystarczy fragment)'],
])}
<p>Po wyjątku sprawdź <b>stan obiektu</b>: błędna operacja nie może „po cichu” zmienić danych. Asercje stanu piszemy <b>za</b> blokiem <code>with</code> (wcięcie jak przy <code>with</code>).</p>`,
      `<p>Sometimes one exception type means different problems (e.g. <code>ValueError</code> for a negative amount and for missing funds). Then we also check the <b>message</b>:</p>
${PRE(`def test_brak_srodkow(self):
    konto = KontoBankowe(50)
    with self.assertRaises(ValueError) as cm:      # cm = context manager
        konto.wyplac(100)
    self.assertEqual(str(cm.exception), 'brak środków')
    self.assertEqual(konto.saldo, 50)               # the state did NOT change

def test_ujemna_kwota(self):
    konto = KontoBankowe(50)
    with self.assertRaisesRegex(ValueError, 'dodatnia'):
        konto.wplac(-5)`)}
${TABLE(['tool', 'what it does'], [
  ['<code>with self.assertRaises(E) as cm:</code>', 'after the block <code>cm.exception</code> is the caught exception'],
  ['<code>str(cm.exception)</code>', 'its message'],
  ['<code>assertRaisesRegex(E, "pattern")</code>', 'type + a message matching a regular expression (a fragment is enough)'],
])}
<p>After an exception check the <b>object’s state</b>: a failed operation must not “silently” change data. State assertions go <b>after</b> the <code>with</code> block (indented like the <code>with</code>).</p>`),
      ex: [
        EX({ 'konto.py': KONTOW, 'test_konto.py': WT('from konto import KontoBankowe', 'TestKonto', [['test_brak_srodkow', "with self.assertRaises(ValueError) as cm:\n    self.konto.wyplac(100)\nself.assertEqual(str(cm.exception), 'brak środków')\nself.assertEqual(self.konto.saldo, 50)"], ['test_ujemna_wplata', "with self.assertRaisesRegex(ValueError, 'dodatnia'):\n    self.konto.wplac(-5)\nself.assertEqual(self.konto.saldo, 50)"], ['test_ujemne_saldo_poczatkowe', 'with self.assertRaises(ValueError):\n    KontoBankowe(-1)']], { setup: 'self.konto = KontoBankowe(50)' }) }, T('Typ, komunikat i niezmieniony stan po wyjątku.', 'The type, the message and an unchanged state after the exception.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zawiera <code>cm.exception</code> po bloku <code>with self.assertRaises(ValueError) as cm:</code>?', 'What does <code>cm.exception</code> hold after <code>with self.assertRaises(ValueError) as cm:</code>?'), [T('Złapany obiekt wyjątku', 'The caught exception object'), T('Nazwę testu', 'The test name'), T('True albo False', 'True or False'), T('Wynik funkcji', 'The function’s result')], T('Z niego odczytasz komunikat: <code>str(cm.exception)</code>.', 'From it you read the message: <code>str(cm.exception)</code>.')),
        FILL(1, T('Uzupełnij sprawdzenie komunikatu.', 'Complete the message check.'), { 'konto.py': KONTOW, 'test_konto.py': WT('from konto import KontoBankowe', 'TestKonto', [['test_komunikat', "k = KontoBankowe(10)\nwith self.assertRaises(ValueError) ___ cm:\n    k.wyplac(20)\nself.assertEqual(str(cm.___), 'brak środków')"]]) }, ['as', 'exception'], T('<code>with … as cm:</code> i <code>str(cm.exception)</code>.', '<code>with … as cm:</code> and <code>str(cm.exception)</code>.')),
        RES(1, { 'konto.py': KONTOW, 'test_konto.py': WT('from konto import KontoBankowe', 'TestKonto', [['test_a', "with self.assertRaisesRegex(ValueError, 'środków'):\n    KontoBankowe(0).wyplac(5)"], ['test_b', "with self.assertRaisesRegex(ValueError, 'brak środków'):\n    KontoBankowe(10).wyplac(-5)"], ['test_c', "with self.assertRaisesRegex(ValueError, 'ujemne'):\n    KontoBankowe(-3)"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Wypłata −5 rzuca ValueError z komunikatem „kwota musi być dodatnia” – nie pasuje do „brak środków”.', 'Withdrawing −5 raises ValueError with “kwota musi być dodatnia” – it does not match “brak środków”.')),
        QZ(1, T('Gdzie piszemy asercję stanu (np. saldo) po oczekiwanym wyjątku?', 'Where do we write a state assertion (e.g. the balance) after an expected exception?'), [T('Za blokiem with, na tym samym poziomie wcięcia co with', 'After the with block, at the same indentation as with'), T('W bloku with, po wywołaniu', 'Inside the with block, after the call'), T('W setUp', 'In setUp'), T('Nigdzie', 'Nowhere')], T('W bloku <code>with</code> kod po wyjątku się nie wykona.', 'Inside the <code>with</code> block the code after the exception does not run.')),
        BUG(1, { 'konto.py': KONTOW, 'test_konto.py': WT('from konto import KontoBankowe', 'TestKonto', [['test_brak_srodkow', "k = KontoBankowe(10)\nwith self.assertRaises(ValueError) as cm:\n    k.wyplac(20)\nself.assertEqual(str(cm.exception), 'Brak środków')"]]) }, "'Brak środków'", "        self.assertEqual(str(cm.exception), 'brak środków')", T('Komunikat zaczyna się małą literą: „brak środków”. Porównanie napisów jest dokładne.', 'The message starts with a lower-case letter: “brak środków”. String comparison is exact.'), { noerr: true }),
        WHICH(2, { 'konto.py': KONTOW.replace("        if kwota > self.saldo:\n            raise ValueError('brak środków')\n        self.saldo -= kwota", "        self.saldo -= kwota\n        if self.saldo < 0:\n            raise ValueError('brak środków')"), 'test_konto.py': WT('from konto import KontoBankowe', 'TestKonto', [['test_wyjatek', 'k = KontoBankowe(10)\nwith self.assertRaises(ValueError):\n    k.wyplac(50)'], ['test_saldo_bez_zmian', 'k = KontoBankowe(10)\nwith self.assertRaises(ValueError):\n    k.wyplac(50)\nself.assertEqual(k.saldo, 10)'], ['test_zwykla_wyplata', 'k = KontoBankowe(10)\nk.wyplac(4)\nself.assertEqual(k.saldo, 6)']]) }, ['test_saldo_bez_zmian', 'test_wyjatek', 'test_zwykla_wyplata', '—'], T('Wyjątek jest, ale saldo zmieniło się wcześniej (−40). Wykrywa to tylko test stanu po wyjątku.', 'The exception is raised, but the balance changed before (−40). Only the state test after the exception catches it.')),
        QZ(2, T('Którą asercją sprawdzisz typ wyjątku i to, że komunikat ZAWIERA słowo „zakresu”?', 'Which assertion checks the exception type and that the message CONTAINS “zakresu”?'), ["assertRaisesRegex(ValueError, 'zakresu')", "assertRaises(ValueError, 'zakresu')", "assertIn('zakresu', ValueError)", "assertEqual(ValueError, 'zakresu')"], T('<code>assertRaisesRegex</code> szuka wzorca w komunikacie – wystarczy fragment.', '<code>assertRaisesRegex</code> searches the message for the pattern – a fragment is enough.')),
        FILL(2, T('Uzupełnij test – komunikat ma zawierać złą ocenę.', 'Complete the test – the message must contain the wrong grade.'), { 'oceny.py': OCENYW, 'test_oceny.py': WT('from oceny import ocena_slownie', 'TestOcena', [['test_komunikat', "with self.___(ValueError, '___'):\n    ocena_slownie(9)"]]) }, ['assertRaisesRegex', ['9', 'spoza zakresu 1-6: 9', 'zakresu 1-6: 9', ': 9']], T('Komunikat to „ocena spoza zakresu 1-6: 9” – fragment „9” wystarczy.', 'The message is “ocena spoza zakresu 1-6: 9” – the fragment “9” is enough.')),
        TESTS(2, T('Napisz testy błędów klasy <code>KontoBankowe</code>: brak środków (sprawdź komunikat i niezmienione saldo) i wpłata ujemna (komunikat zawiera „dodatnia”).', 'Write error tests of <code>KontoBankowe</code>: missing funds (check the message and the unchanged balance) and a negative deposit (the message contains “dodatnia”).'),
          { 'konto.py': KONTOW }, 'test_konto.py', 'import unittest\nfrom konto import KontoBankowe\n',
          WT('from konto import KontoBankowe', 'TestBledy', [['test_brak_srodkow', "with self.assertRaises(ValueError) as cm:\n    self.k.wyplac(100)\nself.assertEqual(str(cm.exception), 'brak środków')\nself.assertEqual(self.k.saldo, 50)"], ['test_ujemna_wplata', "with self.assertRaisesRegex(ValueError, 'dodatnia'):\n    self.k.wplac(-5)\nself.assertEqual(self.k.saldo, 50)"]], { setup: 'self.k = KontoBankowe(50)', main: false }),
          [[T('zmienia saldo przed sprawdzeniem środków', 'changes the balance before checking funds'), "        if kwota > self.saldo:\n            raise ValueError('brak środków')\n        self.saldo -= kwota", "        self.saldo -= kwota\n        if self.saldo < 0:\n            raise ValueError('brak środków')"], [T('zły komunikat braku środków', 'wrong missing-funds message'), "raise ValueError('brak środków')", "raise ValueError('błąd')"], [T('ujemna wpłata dozwolona', 'negative deposit allowed'), "        if kwota <= 0:\n            raise ValueError('kwota musi być dodatnia')\n        self.saldo += kwota", '        self.saldo += kwota'], [T('wpłata zmienia saldo przed sprawdzeniem', 'deposit changes the balance before checking'), "        if kwota <= 0:\n            raise ValueError('kwota musi być dodatnia')\n        self.saldo += kwota", "        self.saldo += kwota\n        if kwota <= 0:\n            raise ValueError('kwota musi być dodatnia')"]],
          T('W obu testach: typ, komunikat i saldo po wyjątku (za blokiem with).', 'In both tests: the type, the message and the balance after the exception (after the with block).'), { min: 2 }),
        TESTS(2, T('Napisz test sprawdzający, że konstruktor <code>KontoBankowe(-1)</code> rzuca <code>ValueError</code> z komunikatem o ujemnym saldzie, a <code>KontoBankowe(0)</code> działa (saldo 0).', 'Write a test checking that <code>KontoBankowe(-1)</code> raises <code>ValueError</code> with a message about a negative balance, and <code>KontoBankowe(0)</code> works (balance 0).'),
          { 'konto.py': KONTOW }, 'test_konto.py', 'import unittest\nfrom konto import KontoBankowe\n',
          WT('from konto import KontoBankowe', 'TestKonstruktor', [['test_ujemne_saldo', "with self.assertRaisesRegex(ValueError, 'ujemne'):\n    KontoBankowe(-1)"], ['test_zero_dziala', 'self.assertEqual(KontoBankowe(0).saldo, 0)']], { main: false }),
          [[T('przyjmuje ujemne saldo', 'accepts a negative balance'), "        if saldo < 0:\n            raise ValueError('saldo początkowe nie może być ujemne')\n", ''], [T('odrzuca zero', 'rejects zero'), 'if saldo < 0:', 'if saldo <= 0:'], [T('inny komunikat', 'another message'), "'saldo początkowe nie może być ujemne'", "'złe saldo'"]],
          T('−1 → ValueError (komunikat z „ujemne”), 0 → działa. To wartości brzegowe!', '−1 → ValueError (message with “ujemne”), 0 → works. Boundary values!'), { min: 2 }),
        QZ(3, T('Wymaganie: „wypłata kwoty większej niż saldo rzuca ValueError i nie zmienia salda”. Ile minimum asercji?', 'Requirement: “withdrawing more than the balance raises ValueError and does not change the balance”. How many assertions at minimum?'), ['2', '1', '3', '0'], T('Wyjątek (assertRaises) + saldo bez zmian (assertEqual).', 'The exception (assertRaises) + the balance unchanged (assertEqual).')),
        BUG(3, { 'konto.py': KONTOW, 'test_konto.py': WT('from konto import KontoBankowe', 'TestKonto', [['test_saldo_po_bledzie', 'k = KontoBankowe(10)\nwith self.assertRaises(ValueError):\n    k.wyplac(50)\n    self.assertEqual(k.saldo, 999)']]) }, 'self.assertEqual(k.saldo, 999)', '        self.assertEqual(k.saldo, 10)', T('Asercja stanu jest WEWNĄTRZ bloku <code>with</code> – nigdy się nie wykona, więc test jest zielony mimo absurdalnego 999! Trzeba ją przenieść za blok (i poprawić na 10). Zdradliwe: zielony test, który nic nie sprawdza.', 'The state assertion is INSIDE the <code>with</code> block – it never runs, so the test is green despite the absurd 999! Move it after the block (and fix it to 10). Treacherous: a green test that checks nothing.'), { noerr: true, stillGreen: true, fixcheck: false, q: T('Test jest zielony, ale nic nie sprawdza. Kliknij linię z błędem.', 'The test is green but checks nothing. Click the buggy line.') }),
        RES(3, { 'oceny.py': OCENYW, 'test_oceny.py': WT('from oceny import ocena_slownie', 'TestOcena', [['test_a', "with self.assertRaisesRegex(ValueError, 'spoza zakresu'):\n    ocena_slownie(10)"], ['test_b', "with self.assertRaisesRegex(ValueError, '^ocena'):\n    ocena_slownie(10)"], ['test_c', "with self.assertRaisesRegex(ValueError, 'zakresu 1-6: 1$'):\n    ocena_slownie(10)"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Wzorzec to wyrażenie regularne: <code>^</code> – początek, <code>$</code> – koniec komunikatu. Komunikat kończy się na „10”, a nie „1”, więc test_c jest czerwony.', 'The pattern is a regular expression: <code>^</code> – start, <code>$</code> – end of the message. The message ends with “10”, not “1”, so test_c is red.')),
        IMPL(3, T('Testy opisują funkcję <code>parsuj_wiek(tekst)</code>: zamienia napis na liczbę; rzuca <code>ValueError</code> z komunikatem „to nie jest liczba” albo „wiek poza zakresem 0-130”. Napisz ją.', 'The tests describe <code>parsuj_wiek(tekst)</code>: it turns a string into a number; it raises <code>ValueError</code> with “to nie jest liczba” or “wiek poza zakresem 0-130”. Write it.'),
          { 'test_wiek.py': WT('from wiek import parsuj_wiek', 'TestParsujWiek', [['test_poprawny', "self.assertEqual(parsuj_wiek('17'), 17)"], ['test_spacje', "self.assertEqual(parsuj_wiek(' 42 '), 42)"], ['test_litery', "with self.assertRaisesRegex(ValueError, 'to nie jest liczba'):\n    parsuj_wiek('abc')"], ['test_za_duzy', "with self.assertRaisesRegex(ValueError, 'poza zakresem'):\n    parsuj_wiek('131')"], ['test_ujemny', "with self.assertRaisesRegex(ValueError, 'poza zakresem'):\n    parsuj_wiek('-1')"]]) }, 'wiek.py', 'def parsuj_wiek(tekst):\n    return int(tekst)\n', "def parsuj_wiek(tekst):\n    try:\n        wiek = int(tekst)\n    except ValueError:\n        raise ValueError('to nie jest liczba')\n    if wiek < 0 or wiek > 130:\n        raise ValueError('wiek poza zakresem 0-130')\n    return wiek\n",
          T('<code>int()</code> sam rzuca ValueError z angielskim komunikatem – złap go w <code>try/except</code> i rzuć własny.', '<code>int()</code> raises ValueError with an English message – catch it in <code>try/except</code> and raise your own.')),
      ],
    },
    {
      id: 'py-pytest-raises', title: T('pytest.raises i dane typu None', 'pytest.raises and None data'),
      theory: T(`<p>W <b>pytest</b> wyjątki sprawdza <code>pytest.raises</code> – też jako blok <code>with</code>. Parametr <code>match</code> działa jak <code>assertRaisesRegex</code>:</p>
${PRE(`import pytest
from kalkulator import podziel, dlugosc_nazwy

def test_dzielenie_przez_zero():
    with pytest.raises(ZeroDivisionError):
        podziel(1, 0)

def test_none_rzuca_typeerror():
    with pytest.raises(TypeError, match='None'):
        dlugosc_nazwy(None)

def test_komunikat():
    with pytest.raises(ValueError) as info:
        pierwiastek(-1)
    assert 'ujemna' in str(info.value)        # w pytest: .value, nie .exception`)}
<p><b>None</b> to częsty „zły” argument. Specyfikacja powinna mówić, co wtedy: wyjątek (<code>TypeError</code> / <code>ValueError</code>) czy np. wartość domyślna. Test utrwala tę decyzję.</p>
${TIP('Nie pisz w teście <code>try: … except: pass</code> – taki test przejdzie zawsze, nawet gdy wyjątku nie ma. Do wyjątków służą <code>assertRaises</code> / <code>pytest.raises</code>.')}`,
      `<p>In <b>pytest</b> exceptions are checked with <code>pytest.raises</code> – also as a <code>with</code> block. The <code>match</code> parameter works like <code>assertRaisesRegex</code>:</p>
${PRE(`import pytest
from kalkulator import podziel, dlugosc_nazwy

def test_dzielenie_przez_zero():
    with pytest.raises(ZeroDivisionError):
        podziel(1, 0)

def test_none_rzuca_typeerror():
    with pytest.raises(TypeError, match='None'):
        dlugosc_nazwy(None)

def test_komunikat():
    with pytest.raises(ValueError) as info:
        pierwiastek(-1)
    assert 'ujemna' in str(info.value)        # in pytest: .value, not .exception`)}
<p><b>None</b> is a common “bad” argument. The spec should say what happens then: an exception (<code>TypeError</code> / <code>ValueError</code>) or e.g. a default value. The test locks that decision in.</p>
${TIP('Do not write <code>try: … except: pass</code> in a test – such a test always passes, even when there is no exception. Use <code>assertRaises</code> / <code>pytest.raises</code> for exceptions.')}`),
      ex: [
        EX({ 'kalkulator.py': KALKW, 'test_kalkulator.py': PT('import pytest\nfrom kalkulator import podziel, pierwiastek, dlugosc_nazwy', [['test_dzielenie_przez_zero', 'with pytest.raises(ZeroDivisionError):\n    podziel(1, 0)'], ['test_none', "with pytest.raises(TypeError, match='None'):\n    dlugosc_nazwy(None)"], ['test_komunikat', "with pytest.raises(ValueError) as info:\n    pierwiastek(-1)\nassert 'ujemna' in str(info.value)"]]) }, T('Te same sprawdzenia w pytest.', 'The same checks in pytest.'), Object.assign({ scene: { s: 'tests' } }, PYT)),
      ],
      tasks: [
        QZ(1, T('Jaki jest odpowiednik <code>self.assertRaises</code> w pytest?', 'What is the pytest equivalent of <code>self.assertRaises</code>?'), ['pytest.raises', 'pytest.throws', 'pytest.assert_raises', 'pytest.error'], T('<code>with pytest.raises(TypWyjatku):</code>.', '<code>with pytest.raises(ExceptionType):</code>.')),
        FILL(1, T('Uzupełnij test w pytest.', 'Complete the pytest test.'), { 'kalkulator.py': KALKW, 'test_kalkulator.py': 'import pytest\nfrom kalkulator import pierwiastek\n\n\ndef test_ujemna():\n    with pytest.___(___):\n        pierwiastek(-2)\n' }, ['raises', 'ValueError'], T('<code>with pytest.raises(ValueError):</code>.', '<code>with pytest.raises(ValueError):</code>.'), PYT),
        RES(1, { 'kalkulator.py': KALKW, 'test_kalkulator.py': PT('import pytest\nfrom kalkulator import podziel, dlugosc_nazwy', [['test_a', 'with pytest.raises(ZeroDivisionError):\n    podziel(5, 0)'], ['test_b', 'with pytest.raises(TypeError):\n    dlugosc_nazwy("")'], ['test_c', 'assert dlugosc_nazwy("Kapi") == 4']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Pusty napis to nie None – <code>dlugosc_nazwy("")</code> zwraca 0 bez wyjątku.', 'An empty string is not None – <code>dlugosc_nazwy("")</code> returns 0 without an exception.'), PYT),
        QZ(1, T('W pytest po <code>with pytest.raises(ValueError) as info:</code> komunikat odczytasz przez:', 'In pytest after <code>with pytest.raises(ValueError) as info:</code> you read the message with:'), ['str(info.value)', 'str(info.exception)', 'info.message()', 'info.text'], T('W pytest – <code>.value</code>, w unittest – <code>.exception</code>.', 'In pytest – <code>.value</code>, in unittest – <code>.exception</code>.')),
        BUG(1, { 'kalkulator.py': KALKW, 'test_kalkulator.py': 'import pytest\nfrom kalkulator import podziel\n\n\ndef test_przez_zero():\n    with pytest.raises(ZeroDivisionError):\n        podziel(0, 1)\n' }, 'podziel(0, 1)', '        podziel(1, 0)', T('Dzielenie ZERA przez 1 jest poprawne (wynik 0). Przez zero dzieli <code>podziel(1, 0)</code>.', 'Dividing ZERO by 1 is fine (result 0). Dividing by zero is <code>podziel(1, 0)</code>.'), Object.assign({ noerr: true }, PYT)),
        WHICH(2, { 'kalkulator.py': KALKW, 'test_kalkulator.py': PT('import pytest\nfrom kalkulator import pierwiastek', [['test_a', "with pytest.raises(ValueError, match='ujemna'):\n    pierwiastek(-1)"], ['test_b', "with pytest.raises(ValueError, match='zero'):\n    pierwiastek(-1)"], ['test_c', "try:\n    pierwiastek(4)\nexcept ValueError:\n    pass"]]) }, ['test_b', 'test_c', 'test_a, test_b', '—'], T('test_b: komunikat nie zawiera „zero”. test_c jest zielony… ale niczego nie sprawdza (try/except bez asercji)!', 'test_b: the message does not contain “zero”. test_c is green… but checks nothing (try/except without an assertion)!'), PYT),
        QZ(2, T('Test: <code>try: podziel(1, 0)</code> <code>except ZeroDivisionError: pass</code>. Co jest z nim nie tak?', 'Test: <code>try: podziel(1, 0)</code> <code>except ZeroDivisionError: pass</code>. What is wrong with it?'), [T('Przejdzie też, gdy wyjątku nie będzie – niczego nie sprawdza', 'It also passes when there is no exception – it checks nothing'), T('Nic, jest poprawny', 'Nothing, it is correct'), T('Zawsze będzie czerwony', 'It is always red'), T('Nie zadziała w pytest', 'It does not work in pytest')], T('Gdy kod nie rzuci wyjątku, blok try po prostu się skończy i test „przejdzie”. Używaj <code>pytest.raises</code>.', 'When the code does not raise, the try block just ends and the test “passes”. Use <code>pytest.raises</code>.')),
        FILL(2, T('Uzupełnij test z dopasowaniem komunikatu.', 'Complete the test with message matching.'), { 'oceny.py': OCENYW, 'test_oceny.py': "import pytest\nfrom oceny import ocena_slownie\n\n\ndef test_zly_typ():\n    with pytest.raises(TypeError, ___='całkowitą'):\n        ocena_slownie(4.5)\n" }, ['match'], T('<code>match=</code> to wyrażenie regularne szukane w komunikacie.', '<code>match=</code> is a regular expression searched in the message.'), PYT),
        TESTS(2, T('Napisz testy w <b>pytest</b> dla <code>ocena_slownie</code>: ocena 0 i 7 → ValueError, 4.5 i None → TypeError.', 'Write <b>pytest</b> tests for <code>ocena_slownie</code>: grades 0 and 7 → ValueError, 4.5 and None → TypeError.'),
          { 'oceny.py': OCENYW }, 'test_oceny.py', 'import pytest\nfrom oceny import ocena_slownie\n',
          PT('import pytest\nfrom oceny import ocena_slownie', [['test_zero', 'with pytest.raises(ValueError):\n    ocena_slownie(0)'], ['test_siedem', 'with pytest.raises(ValueError):\n    ocena_slownie(7)'], ['test_ulamek', 'with pytest.raises(TypeError):\n    ocena_slownie(4.5)'], ['test_none', 'with pytest.raises(TypeError):\n    ocena_slownie(None)']]),
          [[T('przyjmuje 0', 'accepts 0'), 'ocena < 1', 'ocena < 0'], [T('przyjmuje 7', 'accepts 7'), 'ocena > 6', 'ocena > 7'], [T('brak sprawdzenia typu', 'no type check'), "    if not isinstance(ocena, int):\n        raise TypeError('ocena musi być liczbą całkowitą')\n", ''], [T('ValueError zamiast TypeError', 'ValueError instead of TypeError'), "raise TypeError('ocena musi być liczbą całkowitą')", "raise ValueError('ocena musi być liczbą całkowitą')"]],
          T('Cztery funkcje <code>test_…</code> z <code>pytest.raises</code>.', 'Four <code>test_…</code> functions with <code>pytest.raises</code>.'), Object.assign({ min: 4, need: [['pytest\\.raises', 'Użyj pytest.raises.', 'Use pytest.raises.']] }, PYT)),
        BUG(2, { 'kalkulator.py': KALKW, 'test_kalkulator.py': PT('import pytest\nfrom kalkulator import pierwiastek', [['test_komunikat', "with pytest.raises(ValueError) as info:\n    pierwiastek(-1)\nassert 'ujemna' in str(info.exception)"]]) }, 'info.exception', "    assert 'ujemna' in str(info.value)", T('W pytest obiekt ma pole <code>.value</code> (a nie <code>.exception</code> jak w unittest) – stąd <code>AttributeError</code>.', 'In pytest the object has <code>.value</code> (not <code>.exception</code> like unittest) – hence the <code>AttributeError</code>.'), PYT),
        QZ(3, T('Funkcja dla <code>None</code> rzuca <code>AttributeError: \'NoneType\' object has no attribute \'lower\'</code>. Czy test <code>pytest.raises(AttributeError)</code> to dobre rozwiązanie?', 'For <code>None</code> a function raises <code>AttributeError: \'NoneType\' object has no attribute \'lower\'</code>. Is a <code>pytest.raises(AttributeError)</code> test a good solution?'), [T('Raczej nie – to przypadkowy błąd; lepiej, by funkcja jawnie rzucała TypeError/ValueError, a test to sprawdzał', 'Rather not – it is an accidental error; better the function explicitly raises TypeError/ValueError and the test checks that'), T('Tak, zawsze', 'Yes, always'), T('Tak – AttributeError to najlepszy wyjątek dla None', 'Yes – AttributeError is the best exception for None'), T('Nie da się testować None', 'None cannot be tested')], T('Testy powinny opisywać zamierzone zachowanie z wymagań, a nie utrwalać przypadkowe błędy.', 'Tests should describe the intended behaviour from the requirements, not lock in accidental errors.')),
        TESTS(3, T('Funkcja <code>normalizuj_imie(imie)</code> zwraca imię z wielkiej litery bez spacji na brzegach. Dla <code>None</code> rzuca <code>TypeError</code>, dla pustego napisu (także samych spacji) – <code>ValueError</code>. Napisz testy (unittest).', '<code>normalizuj_imie(imie)</code> returns the name capitalised without surrounding spaces. For <code>None</code> it raises <code>TypeError</code>, for an empty string (also only spaces) – <code>ValueError</code>. Write tests (unittest).'),
          { 'imie.py': c`def normalizuj_imie(imie):
    if imie is None:
        raise TypeError('imię nie może być None')
    imie = imie.strip()
    if not imie:
        raise ValueError('imię nie może być puste')
    return imie.capitalize()
` }, 'test_imie.py', 'import unittest\nfrom imie import normalizuj_imie\n',
          WT('from imie import normalizuj_imie', 'TestNormalizujImie', [['test_poprawne', "self.assertEqual(normalizuj_imie('  oLA '), 'Ola')"], ['test_none', 'with self.assertRaises(TypeError):\n    normalizuj_imie(None)'], ['test_pusty', "with self.assertRaises(ValueError):\n    normalizuj_imie('')"], ['test_same_spacje', "with self.assertRaises(ValueError):\n    normalizuj_imie('   ')"]], { main: false }),
          [[T('nie usuwa spacji', 'does not strip'), '    imie = imie.strip()\n', ''], [T('pusty → zwraca pusty', 'empty → returns empty'), "        raise ValueError('imię nie może być puste')", "        return ''"], [T('None bez sprawdzenia (AttributeError)', 'None without a check (AttributeError)'), "    if imie is None:\n        raise TypeError('imię nie może być None')\n", ''], [T('upper zamiast capitalize', 'upper instead of capitalize'), 'imie.capitalize()', 'imie.upper()']],
          T('Poprawne imię ze spacjami i mieszaną wielkością liter, None, "" i "   ".', 'A valid name with spaces and mixed case, None, "" and "   ".'), { min: 4 }),
        IMPL(3, T('Testy (pytest) opisują funkcję <code>pobierz_element(lista, i)</code>: dla złego indeksu rzuca <code>IndexError</code> z komunikatem „indeks poza listą”, dla <code>None</code> zamiast listy – <code>TypeError</code>. Ujemne indeksy są niedozwolone. Napisz ją.', 'pytest tests describe <code>pobierz_element(lista, i)</code>: for a wrong index it raises <code>IndexError</code> with “indeks poza listą”, for <code>None</code> instead of a list – <code>TypeError</code>. Negative indexes are not allowed. Write it.'),
          { 'test_lista.py': PT('import pytest\nfrom lista import pobierz_element', [['test_poprawny', "assert pobierz_element(['a', 'b'], 1) == 'b'"], ['test_za_duzy', "with pytest.raises(IndexError, match='poza listą'):\n    pobierz_element(['a'], 1)"], ['test_ujemny', "with pytest.raises(IndexError):\n    pobierz_element(['a', 'b'], -1)"], ['test_none', 'with pytest.raises(TypeError):\n    pobierz_element(None, 0)']]) }, 'lista.py', 'def pobierz_element(lista, i):\n    return lista[i]\n', "def pobierz_element(lista, i):\n    if lista is None:\n        raise TypeError('lista nie może być None')\n    if i < 0 or i >= len(lista):\n        raise IndexError('indeks poza listą')\n    return lista[i]\n",
          T('Najpierw <code>None</code>, potem zakres <code>0 &lt;= i &lt; len(lista)</code> – Python sam pozwala na ujemne indeksy, więc trzeba to zablokować.', 'First <code>None</code>, then the range <code>0 &lt;= i &lt; len(lista)</code> – Python allows negative indexes by itself, so block them.'), PYT),
      ],
    },
  ],
});

// zadania praktyczne
const KW_SETUP = { setup: 'self.konto = KontoBankowe(100)' };
MORE('wyjatki', 0, [
  TESTS(1, T('Napisz test: <code>pierwiastek(-1)</code> rzuca <code>ValueError</code>.', 'Write a test: <code>pierwiastek(-1)</code> raises <code>ValueError</code>.'), { 'kalkulator.py': KALKW }, 'test_kalkulator.py', WT('from kalkulator import pierwiastek', 'TestPierwiastek', [['test_ujemna', 'pass']], { main: false }),
    WT('from kalkulator import pierwiastek', 'TestPierwiastek', [['test_ujemna', 'with self.assertRaises(ValueError):\n    pierwiastek(-1)']], { main: false }),
    [[T('rzuca dopiero poniżej -1', 'raises only below -1'), 'if x < 0:', 'if x < -1:'], [T('zły typ wyjątku', 'the wrong exception type'), "raise ValueError('liczba nie może być ujemna')", "raise TypeError('liczba nie może być ujemna')"]],
    T('<code>with self.assertRaises(ValueError):</code> i w środku wywołanie.', '<code>with self.assertRaises(ValueError):</code> with the call inside.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>kalkulator.py</code> funkcję <code>reszta(a, b)</code> – reszta z dzielenia; dla <code>b == 0</code> rzuca <code>ZeroDivisionError</code>.', 'The tests are ready. Add <code>reszta(a, b)</code> to <code>kalkulator.py</code> – the remainder of division; for <code>b == 0</code> it raises <code>ZeroDivisionError</code>.'), { 'test_kalkulator.py': WT('from kalkulator import reszta', 'TestReszta', [['test_7_3', 'self.assertEqual(reszta(7, 3), 1)'], ['test_6_3', 'self.assertEqual(reszta(6, 3), 0)'], ['test_przez_zero', 'with self.assertRaises(ZeroDivisionError):\n    reszta(5, 0)']]) }, 'kalkulator.py', PYADD(KALKW, '# TODO: def reszta(a, b):'), PYADD(KALKW, "def reszta(a, b):\n    if b == 0:\n        raise ZeroDivisionError('nie można dzielić przez zero')\n    return a % b"), T('Tak jak w <code>podziel</code>: najpierw <code>raise</code> dla zera, potem <code>a % b</code>.', 'Just like in <code>podziel</code>: first <code>raise</code> for zero, then <code>a % b</code>.')),
]);
MORE('wyjatki', 1, [
  TESTS(1, T('Konto ma 100 zł. Napisz test: <code>wyplac(150)</code> rzuca <code>ValueError</code>, a saldo dalej wynosi 100.', 'The account has 100 zł. Write a test: <code>wyplac(150)</code> raises <code>ValueError</code>, and the balance is still 100.'), { 'konto.py': KONTOW }, 'test_konto.py', WT('from konto import KontoBankowe', 'TestWyplata', [['test_za_duzo', 'pass']], Object.assign({ main: false }, KW_SETUP)),
    WT('from konto import KontoBankowe', 'TestWyplata', [['test_za_duzo', 'with self.assertRaises(ValueError):\n    self.konto.wyplac(150)\nself.assertEqual(self.konto.saldo, 100)']], Object.assign({ main: false }, KW_SETUP)),
    [[T('debet do 100 zł', 'a 100 zł overdraft'), 'if kwota > self.saldo:', 'if kwota > self.saldo + 100:'], [T('zły typ wyjątku', 'the wrong exception type'), "raise ValueError('brak środków')", "raise TypeError('brak środków')"]],
    T('Po bloku <code>with</code> (bez wcięcia) sprawdź saldo.', 'After the <code>with</code> block (not indented) check the balance.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>KontoBankowe</code> metodę <code>przelej(self, cel, kwota)</code>: dla <code>cel is None</code> rzuca <code>TypeError</code>; wyjątki z <code>wyplac</code> przepuszcza; po udanej wypłacie wpłaca kwotę na <code>cel</code>.', 'The tests are ready. Add <code>przelej(self, cel, kwota)</code> to the <code>KontoBankowe</code> class: for <code>cel is None</code> it raises <code>TypeError</code>; exceptions from <code>wyplac</code> pass through; after a successful withdrawal it deposits the amount into <code>cel</code>.'), { 'test_konto.py': WT('from konto import KontoBankowe', 'TestPrzelew', [['test_przelew', 'cel = KontoBankowe()\nself.konto.przelej(cel, 30)\nself.assertEqual((self.konto.saldo, cel.saldo), (70, 30))'], ['test_none', 'with self.assertRaises(TypeError):\n    self.konto.przelej(None, 30)\nself.assertEqual(self.konto.saldo, 100)'], ['test_brak_srodkow', "cel = KontoBankowe()\nwith self.assertRaises(ValueError) as cm:\n    self.konto.przelej(cel, 500)\nself.assertEqual(str(cm.exception), 'brak środków')\nself.assertEqual(cel.saldo, 0)"]], KW_SETUP) }, 'konto.py', PYMETH(KONTOW, '# TODO: def przelej(self, cel, kwota):'), PYMETH(KONTOW, "def przelej(self, cel, kwota):\n    if cel is None:\n        raise TypeError('brak konta docelowego')\n    self.wyplac(kwota)\n    cel.wplac(kwota)"), T('Sprawdź <code>None</code> przed jakąkolwiek zmianą; potem <code>self.wyplac(kwota)</code> – jeśli rzuci, <code>cel.wplac</code> się nie wykona.', 'Check <code>None</code> before any change; then <code>self.wyplac(kwota)</code> – if it raises, <code>cel.wplac</code> does not run.')),
]);
MORE('wyjatki', 2, [
  TESTS(2, T('Napisz w pytest testy obu granic: <code>ocena_slownie(0)</code> i <code>ocena_slownie(7)</code> rzucają <code>ValueError</code> (użyj <code>pytest.raises</code>).', 'Write pytest tests of both boundaries: <code>ocena_slownie(0)</code> and <code>ocena_slownie(7)</code> raise <code>ValueError</code> (use <code>pytest.raises</code>).'), { 'oceny.py': OCENYW }, 'test_oceny.py', 'import pytest\nfrom oceny import ocena_slownie\n',
    PT('import pytest\nfrom oceny import ocena_slownie', [['test_zero', 'with pytest.raises(ValueError):\n    ocena_slownie(0)'], ['test_siedem', 'with pytest.raises(ValueError):\n    ocena_slownie(7)']]),
    [[T('dolna granica przesunięta', 'the lower bound shifted'), 'ocena < 1', 'ocena < 0'], [T('górna granica przesunięta', 'the upper bound shifted'), 'ocena > 6', 'ocena > 7']],
    T('Wartości tuż za granicami: 0 i 7. <code>with pytest.raises(ValueError):</code>', 'Values just outside the boundaries: 0 and 7. <code>with pytest.raises(ValueError):</code>'), Object.assign({ min: 2, need: [['pytest\\.raises', 'Użyj pytest.raises.', 'Use pytest.raises.']] }, PYT)),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>oceny.py</code> funkcję <code>srednia_ocen(oceny)</code> – średnia zaokrąglona do 2 miejsc; każda ocena przechodzi przez <code>ocena_slownie</code> (te same wyjątki), a pusta lista daje <code>ValueError</code>.', 'The tests are ready. Add <code>srednia_ocen(oceny)</code> to <code>oceny.py</code> – the mean rounded to 2 places; each grade goes through <code>ocena_slownie</code> (the same exceptions), and an empty list gives <code>ValueError</code>.'), { 'test_oceny.py': WT('from oceny import srednia_ocen', 'TestSrednia', [['test_srednia', 'self.assertEqual(srednia_ocen([5, 4, 4]), 4.33)'], ['test_pusta', 'with self.assertRaises(ValueError):\n    srednia_ocen([])'], ['test_zla_ocena', 'with self.assertRaises(ValueError):\n    srednia_ocen([5, 9])'], ['test_ulamek', "with self.assertRaises(TypeError):\n    srednia_ocen([5, 4.5])"]]) }, 'oceny.py', PYADD(OCENYW, '# TODO: def srednia_ocen(oceny):'), PYADD(OCENYW, "def srednia_ocen(oceny):\n    if not oceny:\n        raise ValueError('pusta lista ocen')\n    for o in oceny:\n        ocena_slownie(o)\n    return round(sum(oceny) / len(oceny), 2)"), T('Pusta lista – <code>raise ValueError</code>; potem wywołaj <code>ocena_slownie(o)</code> dla każdej oceny (wyjątki „przelecą” same) i policz średnią.', 'An empty list – <code>raise ValueError</code>; then call <code>ocena_slownie(o)</code> for each grade (the exceptions pass through by themselves) and compute the mean.')),
]);
