// Dział 1: Konfiguracja projektu testowego i podpinanie zależności
const KALK = c`def dodaj(a, b):
    return a + b


def odejmij(a, b):
    return a - b


def pomnoz(a, b):
    return a * b
`;
const KALK_APP = c`def dodaj(a, b):
    return a + b


def main():
    a = int(input("a = "))
    b = int(input("b = "))
    print("Suma:", dodaj(a, b))


if __name__ == '__main__':
    main()
`;
const T_KALK = UT('from kalkulator import dodaj, odejmij', 'TestKalkulator', [
  ['test_dodaj_dwie_dodatnie_zwraca_sume', 'self.assertEqual(dodaj(2, 3), 5)'],
  ['test_odejmij_wieksza_od_mniejszej_zwraca_roznice', 'self.assertEqual(odejmij(10, 4), 6)'],
]);

CH({
  id: 'konfig',
  icon: { strazak: '🧰', fotograf: '🎒', nauczyciel: '🗂️' },
  name: { neutral: T('Konfiguracja projektu testowego', 'Setting up a test project'), strazak: T('Remiza i sprzęt testowy', 'Fire station and test gear'), fotograf: T('Studio i statyw testowy', 'Studio and test tripod'), nauczyciel: T('Dziennik i pokój nauczycielski', 'Register and staff room') },
  topic: T('projekt testowy, plik test_*.py, import testowanego modułu, uruchamianie testów', 'test project, test_*.py file, importing the tested module, running tests'),
  outcomes: T('Tworzy projekt testowy w IDE i poprawnie podpina (importuje) testowaną aplikację konsolową.', 'Creates a test project in the IDE and correctly imports the tested console application.'),
  lessons: [
    {
      id: 'py-projekt', title: T('Projekt i plik z testami', 'The project and the test file'),
      theory: T(`<p><b>Test jednostkowy</b> to mały program, który wywołuje jedną funkcję (albo metodę) z ustalonymi danymi i <b>sprawdza</b>, czy wynik jest taki, jak powinien. Testy piszemy raz, a uruchamiamy po każdej zmianie kodu – jednym kliknięciem.</p>
<p>W Pythonie biblioteka do testów jest wbudowana: <code>unittest</code>. Nie trzeba niczego instalować. Typowy projekt w PyCharm wygląda tak:</p>
${PRE(`kalkulator/            ← projekt (folder)
├── kalkulator.py      ← testowany kod (aplikacja konsolowa)
└── test_kalkulator.py ← testy jednostkowe`)}
<p>Plik z testami tworzysz w PyCharm: <b>File → New → Python File</b> i nadajesz nazwę zaczynającą się od <code>test_</code>. Zasady, dzięki którym <code>unittest</code> znajdzie testy:</p>
<ul><li>nazwa pliku zaczyna się od <code>test</code> (np. <code>test_kalkulator.py</code>),</li>
<li>klasa testów dziedziczy po <code>unittest.TestCase</code>,</li>
<li>nazwa każdej metody testowej zaczyna się od <code>test</code>.</li></ul>
${EXAM('w zadaniu z testami jednostkowymi trzeba zwykle utworzyć <b>osobny plik / projekt testowy</b>, zaimportować testowaną funkcję lub klasę i napisać kilka metod testowych. Na końcu robisz zrzut ekranu z wynikiem testów.')}`,
      `<p>A <b>unit test</b> is a small program that calls one function (or method) with fixed data and <b>checks</b> whether the result is what it should be. We write tests once and run them after every code change – with one click.</p>
<p>Python has a built-in testing library: <code>unittest</code>. Nothing to install. A typical PyCharm project looks like this:</p>
${PRE(`kalkulator/            ← project (folder)
├── kalkulator.py      ← the tested code (console application)
└── test_kalkulator.py ← unit tests`)}
<p>You create the test file in PyCharm with <b>File → New → Python File</b> and give it a name starting with <code>test_</code>. The rules that let <code>unittest</code> find the tests:</p>
<ul><li>the file name starts with <code>test</code> (e.g. <code>test_kalkulator.py</code>),</li>
<li>the test class inherits from <code>unittest.TestCase</code>,</li>
<li>the name of every test method starts with <code>test</code>.</li></ul>
${EXAM('a unit-testing task usually asks you to create a <b>separate test file / project</b>, import the tested function or class and write a few test methods. At the end you take a screenshot of the test results.')}`),
      more: T(`<p>W PyCharm możesz wybrać domyślny „runner” testów: <b>Settings → Tools → Python Integrated Tools → Default test runner</b> (Unittests albo pytest). Kliknięcie zielonej strzałki ▶ obok klasy lub metody testowej uruchamia tylko ją.</p>`,
      `<p>In PyCharm you can choose the default test runner: <b>Settings → Tools → Python Integrated Tools → Default test runner</b> (Unittests or pytest). Clicking the green ▶ arrow next to a test class or method runs only that one.</p>`),
      ex: [
        EX({ 'kalkulator.py': KALK, 'test_kalkulator.py': T_KALK }, T('Dwa testy, dwa zielone ✔. Kliknij ▶ i zobacz okno Run.', 'Two tests, two green ✔. Press ▶ and look at the Run window.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która nazwa pliku z testami zostanie znaleziona przez <code>unittest</code> (domyślny wzorzec <code>test*.py</code>)?', 'Which test file name will <code>unittest</code> find (default pattern <code>test*.py</code>)?'),
          ['test_kalkulator.py', 'kalkulator_testy.py', 'Kalkulator.py', 'testy.txt'], T('Domyślnie <code>unittest</code> szuka plików pasujących do <code>test*.py</code> – nazwa musi zaczynać się od „test”.', 'By default <code>unittest</code> looks for files matching <code>test*.py</code> – the name must start with “test”.')),
        FILL(1, T('Uzupełnij nagłówek klasy testów.', 'Complete the test class header.'), { 'kalkulator.py': KALK, 'test_kalkulator.py': T_KALK.replace('unittest.TestCase', 'unittest.___') }, ['TestCase'], T('Klasa testów dziedziczy po <code>unittest.TestCase</code>.', 'A test class inherits from <code>unittest.TestCase</code>.')),
        NUM(1, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestDodaj', [['test_dwie_dodatnie', 'self.assertEqual(dodaj(2, 3), 5)'], ['sprawdz_zera', 'self.assertEqual(dodaj(0, 0), 0)'], ['test_ujemne', 'self.assertEqual(dodaj(-2, -3), -5)']]) }, [2, 3, 1, 0],
          T('Metoda <code>sprawdz_zera</code> nie zaczyna się od <code>test</code>, więc <code>unittest</code> jej nie uruchomi – zostają 2 testy.', '<code>sprawdz_zera</code> does not start with <code>test</code>, so <code>unittest</code> will not run it – 2 tests remain.')),
        BUG(1, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestDodaj', [['test_dwie_dodatnie', 'self.assertEqual(dodaj(2, 3), 5)']]).replace('import unittest\n', '') }, 'class TestDodaj', 'import unittest', T('Brakuje <code>import unittest</code> na początku pliku, więc nazwa <code>unittest</code> jest nieznana w linii z klasą. Poprawka: dopisz import (tu – zamiast pustej linii).', '<code>import unittest</code> is missing at the top, so the name <code>unittest</code> is unknown on the class line. Fix: add the import (here – instead of the empty line).'), { fixcheck: false }),
        QZ(2, T('Gdzie najlepiej umieścić plik <code>test_kalkulator.py</code>, żeby instrukcja <code>from kalkulator import dodaj</code> zadziałała bez dodatkowej konfiguracji?', 'Where is it best to put <code>test_kalkulator.py</code> so that <code>from kalkulator import dodaj</code> works without extra configuration?'),
          [T('W tym samym folderze co kalkulator.py', 'In the same folder as kalkulator.py'), T('W folderze Pulpit', 'On the Desktop'), T('W folderze z instalacją Pythona', 'In the Python installation folder'), T('Wszystko jedno – Python przeszuka cały dysk', 'It does not matter – Python searches the whole disk')],
          T('Python szuka modułów m.in. w folderze, z którego uruchamia testy. Najprościej trzymać testy obok testowanego pliku (albo w pakiecie <code>tests</code> projektu).', 'Python looks for modules in the folder the tests are run from (among others). It is simplest to keep tests next to the tested file (or in the project’s <code>tests</code> package).')),
        NUM(2, { 'kalkulator.py': KALK, 'test_kalkulator.py': c`import unittest
from kalkulator import dodaj, pomnoz


class TestDodaj(unittest.TestCase):
    def test_dodaj(self):
        self.assertEqual(dodaj(1, 1), 2)

    def test_dodaj_zero(self):
        self.assertEqual(dodaj(5, 0), 5)


class TestPomnoz:
    def test_pomnoz(self):
        assert pomnoz(2, 3) == 6
` }, [2, 3, 1, 4], T('Klasa <code>TestPomnoz</code> nie dziedziczy po <code>unittest.TestCase</code>, więc <code>unittest</code> pomija jej metody. (pytest by ją znalazł!)', '<code>TestPomnoz</code> does not inherit from <code>unittest.TestCase</code>, so <code>unittest</code> skips its methods. (pytest would find it!)')),
        FILL(2, T('Uzupełnij plik testów tak, żeby test sprawdzał funkcję <code>pomnoz</code>.', 'Complete the test file so that the test checks <code>pomnoz</code>.'), { 'kalkulator.py': KALK, 'test_kalkulator.py': c`import ___
from kalkulator import pomnoz


class TestPomnoz(unittest.TestCase):
    def ___pomnoz_3_i_4_zwraca_12(self):
        self.assertEqual(pomnoz(3, 4), 12)
` }, ['unittest', 'test_'],
          T('Importujemy moduł <code>unittest</code>, a nazwa metody musi zaczynać się od <code>test</code> – inaczej test się nie uruchomi.', 'We import the <code>unittest</code> module and the method name must start with <code>test</code> – otherwise the test will not run.')),
        RES(2, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj, odejmij', 'TestKalkulator', [['test_dodaj', 'self.assertEqual(dodaj(2, 2), 4)'], ['test_odejmij', 'self.assertEqual(odejmij(2, 5), 3)'], ['test_dodaj_ujemne', 'self.assertEqual(dodaj(-1, -1), -2)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]],
          T('<code>odejmij(2, 5)</code> to <code>-3</code>, a test oczekuje <code>3</code> – ten test jest czerwony. Pozostałe dwa są zielone.', '<code>odejmij(2, 5)</code> is <code>-3</code> but the test expects <code>3</code> – this test is red. The other two are green.')),
        QZ(3, T('W PyCharm klikasz prawym przyciskiem plik <code>test_kalkulator.py</code>. Które polecenie uruchomi testy w oknie <b>Run</b> z drzewkiem zielonych/czerwonych wyników?', 'In PyCharm you right-click <code>test_kalkulator.py</code>. Which command runs the tests in the <b>Run</b> window with a tree of green/red results?'),
          ["Run 'Python tests in test_kalkulator.py'", "Run 'test_kalkulator' (Python)", 'Open in Terminal', 'Mark Directory as → Sources Root'], T('PyCharm rozpoznaje plik testów i proponuje konfigurację <b>Python tests</b> – wtedy wyniki pokazuje graficzny przegląd testów.', 'PyCharm recognises the test file and offers a <b>Python tests</b> configuration – then a graphical test overview shows the results.')),
        TESTS(1, T('Napisz test sprawdzający, że <code>dodaj(2, 3)</code> zwraca <code>5</code>. Klasa testów jest już gotowa – dopisz metodę testową.', 'Write a test checking that <code>dodaj(2, 3)</code> returns <code>5</code>. The test class is ready – add a test method.'),
          { 'kalkulator.py': KALK }, 'test_kalkulator.py', c`import unittest
from kalkulator import dodaj


class TestDodaj(unittest.TestCase):
    pass
`, c`import unittest
from kalkulator import dodaj


class TestDodaj(unittest.TestCase):
    def test_dodaj_2_i_3_zwraca_5(self):
        self.assertEqual(dodaj(2, 3), 5)
`, [[T('dodaj odejmuje zamiast dodawać', 'dodaj subtracts instead of adding'), 'return a + b', 'return a - b'], [T('dodaj mnoży zamiast dodawać', 'dodaj multiplies instead of adding'), 'return a + b', 'return a * b']],
          T('Metoda musi zaczynać się od <code>test</code>, a w środku: <code>self.assertEqual(dodaj(2, 3), 5)</code>.', 'The method must start with <code>test</code> and contain <code>self.assertEqual(dodaj(2, 3), 5)</code>.')),
        TESTS(2, T('Utwórz od zera cały plik testów dla funkcji <code>odejmij</code>: import, klasę dziedziczącą po <code>unittest.TestCase</code> i co najmniej jeden test.', 'Create the whole test file for <code>odejmij</code> from scratch: imports, a class inheriting from <code>unittest.TestCase</code> and at least one test.'),
          { 'kalkulator.py': KALK }, 'test_kalkulator.py', T('# «Twoje testy funkcji odejmij|Your tests of odejmij»\n', '# Your tests of odejmij\n'), UT('from kalkulator import odejmij', 'TestOdejmij', [['test_odejmij_10_i_4_zwraca_6', 'self.assertEqual(odejmij(10, 4), 6)']], { main: false }),
          [[T('odejmuje w odwrotnej kolejności (b - a)', 'subtracts in reverse order (b - a)'), 'return a - b', 'return b - a'], [T('dodaje zamiast odejmować', 'adds instead of subtracting'), 'return a - b', 'return a + b']],
          T('Zacznij od <code>import unittest</code> i <code>from kalkulator import odejmij</code>. Pamiętaj, że <code>odejmij(2, 2)</code> nie odróżni <code>a - b</code> od <code>b - a</code>!', 'Start with <code>import unittest</code> and <code>from kalkulator import odejmij</code>. Remember that <code>odejmij(2, 2)</code> cannot tell <code>a - b</code> from <code>b - a</code>!')),
        IMPL(3, T('Testy dla nowej funkcji <code>potega(a, n)</code> są już napisane. Napisz funkcję w pliku <code>kalkulator.py</code> tak, żeby wszystkie testy były zielone.', 'Tests for a new function <code>potega(a, n)</code> are already written. Write the function in <code>kalkulator.py</code> so that all tests are green.'),
          { 'test_kalkulator.py': UT('from kalkulator import potega', 'TestPotega', [['test_potega_2_do_3_zwraca_8', 'self.assertEqual(potega(2, 3), 8)'], ['test_potega_do_zera_zwraca_1', 'self.assertEqual(potega(7, 0), 1)'], ['test_potega_ujemnej_podstawy', 'self.assertEqual(potega(-3, 3), -27)']]) }, 'kalkulator.py', 'def potega(a, n):\n    pass\n', 'def potega(a, n):\n    return a ** n\n',
          T('Potęgę w Pythonie liczy operator <code>**</code>.', 'In Python the power operator is <code>**</code>.')),
      ],
    },
    {
      id: 'py-import', title: T('Podpinanie testowanego kodu (import)', 'Hooking up the tested code (import)'),
      theory: T(`<p>Test i testowany kod leżą w <b>osobnych plikach</b>. Plik testów musi więc <b>zaimportować</b> funkcję albo klasę. Nazwa modułu to nazwa pliku bez <code>.py</code>:</p>
${PRE(`from kalkulator import dodaj, odejmij   # konkretne funkcje
import kalkulator                       # cały moduł → kalkulator.dodaj(2, 3)
from konto import KontoBankowe          # klasa z pliku konto.py`)}
<p><b>Uwaga na aplikacje konsolowe!</b> Program z egzaminu zwykle pyta użytkownika o dane (<code>input()</code>). Jeżeli ten kod leży „luzem” w pliku, to <b>import uruchomi go</b> – test zatrzyma się na <code>input()</code>. Dlatego logikę zamykamy w funkcjach, a część z <code>input()</code>/<code>print()</code> uruchamiamy tylko wtedy, gdy plik jest startowany bezpośrednio:</p>
${PRE(KALK_APP)}
<p>Przy imporcie <code>__name__</code> ma wartość <code>'kalkulator'</code>, więc <code>main()</code> się nie wykona. Przy uruchomieniu <code>python kalkulator.py</code> – ma wartość <code>'__main__'</code> i program działa normalnie.</p>`,
      `<p>The test and the tested code live in <b>separate files</b>, so the test file has to <b>import</b> the function or class. The module name is the file name without <code>.py</code>:</p>
${PRE(`from kalkulator import dodaj, odejmij   # specific functions
import kalkulator                       # the whole module → kalkulator.dodaj(2, 3)
from konto import KontoBankowe          # a class from konto.py`)}
<p><b>Watch out for console applications!</b> An exam program usually asks the user for data (<code>input()</code>). If that code sits “loose” in the file, <b>importing it runs it</b> – the test stops at <code>input()</code>. That is why we put the logic into functions and run the <code>input()</code>/<code>print()</code> part only when the file is started directly:</p>
${PRE(KALK_APP)}
<p>When imported, <code>__name__</code> is <code>'kalkulator'</code>, so <code>main()</code> does not run. When started with <code>python kalkulator.py</code> it is <code>'__main__'</code> and the program works normally.</p>`),
      ex: [
        EX({ 'kalkulator.py': KALK_APP, 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestDodaj', [['test_dodaj_zwraca_sume', 'self.assertEqual(dodaj(20, 22), 42)']]) }, T('Import nie uruchamia main() – test od razu sprawdza dodaj().', 'The import does not run main() – the test checks dodaj() straight away.'), { scene: { s: 'tests' } }),
        EX({ 'kalkulator.py': KALK_APP }, T('Ten sam plik uruchomiony jako program pyta o dane.', 'The same file started as a program asks for data.'), { main: 'kalkulator.py', stdin: '20\n22\n' }),
      ],
      tasks: [
        QZ(1, T('Funkcja <code>nwd</code> jest w pliku <code>matematyka.py</code>. Który import jest poprawny w pliku testów?', 'The function <code>nwd</code> is in <code>matematyka.py</code>. Which import is correct in the test file?'),
          ['from matematyka import nwd', 'from matematyka.py import nwd', 'import nwd from matematyka', 'include matematyka.py'], T('W imporcie podajemy nazwę modułu bez rozszerzenia <code>.py</code>.', 'An import uses the module name without the <code>.py</code> extension.')),
        QZ(1, T('Napisano <code>import kalkulator</code>. Jak wywołać w teście funkcję <code>dodaj</code>?', 'We wrote <code>import kalkulator</code>. How do we call <code>dodaj</code> in a test?'),
          ['kalkulator.dodaj(2, 3)', 'dodaj(2, 3)', 'kalkulator->dodaj(2, 3)', 'import.dodaj(2, 3)'], T('Po <code>import moduł</code> funkcje wywołujemy przez nazwę modułu i kropkę.', 'After <code>import module</code> we call functions with the module name and a dot.')),
        BUG(1, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulatr import dodaj', 'TestDodaj', [['test_dodaj', 'self.assertEqual(dodaj(1, 2), 3)']]) }, 'from kalkulatr', 'from kalkulator import dodaj', T('Literówka w nazwie modułu: <code>kalkulatr</code> → <code>ModuleNotFoundError</code>.', 'A typo in the module name: <code>kalkulatr</code> → <code>ModuleNotFoundError</code>.')),
        BUG(1, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestKalkulator', [['test_dodaj', 'self.assertEqual(dodaj(1, 2), 3)'], ['test_pomnoz', 'self.assertEqual(pomnoz(2, 5), 10)']]) }, 'pomnoz(2, 5)', '        self.assertEqual(dodaj(2, 5), 7)', T('Funkcja <code>pomnoz</code> nie została zaimportowana – w teście jest <code>NameError</code>. Można też dopisać ją do importu (<code>from kalkulator import dodaj, pomnoz</code>).', '<code>pomnoz</code> was not imported – the test raises <code>NameError</code>. You could also add it to the import (<code>from kalkulator import dodaj, pomnoz</code>).'), { fixcheck: false }),
        FILL(1, T('Uzupełnij import tak, żeby test widział obie funkcje.', 'Complete the import so the test sees both functions.'), { 'kalkulator.py': KALK, 'test_kalkulator.py': T_KALK.replace('from kalkulator import dodaj, odejmij', 'from ___ import dodaj, ___') }, ['kalkulator', 'odejmij'], T('Moduł to <code>kalkulator</code> (plik <code>kalkulator.py</code>), a importujemy <code>dodaj</code> i <code>odejmij</code>.', 'The module is <code>kalkulator</code> (file <code>kalkulator.py</code>), and we import <code>dodaj</code> and <code>odejmij</code>.')),
        QZ(2, T('Plik <code>sklep.py</code> zawiera na samej górze <code>cena = float(input("Cena: "))</code> (bez funkcji i bez <code>if __name__</code>). Co się stanie, gdy test zrobi <code>from sklep import rabat</code>?', '<code>sklep.py</code> starts with <code>cena = float(input("Cena: "))</code> (no function, no <code>if __name__</code>). What happens when a test does <code>from sklep import rabat</code>?'),
          [T('Import wykona input() – testy zatrzymają się albo skończą błędem', 'The import runs input() – the tests hang or end with an error'), T('Nic – import pomija input()', 'Nothing – the import skips input()'), T('Python zapyta o cenę tylko raz, przed pierwszym testem, i testy przejdą', 'Python asks for the price once before the first test and the tests pass'), T('Funkcja rabat zostanie zaimportowana bez wykonywania reszty pliku', 'rabat is imported without running the rest of the file')],
          T('Import wykonuje cały kod modułu. Kod z <code>input()</code> trzeba schować w funkcji <code>main()</code> uruchamianej w <code>if __name__ == "__main__":</code>.', 'An import runs all of the module’s code. Code with <code>input()</code> must go into <code>main()</code> run under <code>if __name__ == "__main__":</code>.')),
        BUG(2, { 'sklep.py': c`def rabat(cena):
    if cena >= 100:
        return cena * 0.9
    return cena


cena = float(input("Cena: "))
print("Do zapłaty:", rabat(cena))
`, 'test_sklep.py': UT('from sklep import rabat', 'TestRabat', [['test_rabat_od_100', 'self.assertEqual(rabat(200), 180)']]) }, 'cena = float', 'def main(): …  +  if __name__ == "__main__": main()', T('Import <code>sklep</code> wykonuje <code>input()</code>, a w testach nie ma kto wpisać ceny (<code>EOFError</code>). Kod konsolowy trzeba schować w <code>main()</code> pod <code>if __name__ == "__main__":</code>.', 'Importing <code>sklep</code> runs <code>input()</code> and nobody can type a price in the tests (<code>EOFError</code>). The console code must go into <code>main()</code> under <code>if __name__ == "__main__":</code>.'), { file: 'sklep.py', fixcheck: false }),
        FILL(2, T('Uzupełnij aplikację konsolową tak, żeby dało się ją importować w testach.', 'Complete the console app so it can be imported in tests.'), { 'kalkulator.py': KALK_APP.replace("if __name__ == '__main__':", "if ___ == '___':"), 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestDodaj', [['test_dodaj', 'self.assertEqual(dodaj(2, 2), 4)']]) }, ['__name__', '__main__'], T('<code>if __name__ == "__main__":</code> – blok wykona się tylko przy uruchomieniu pliku jako programu.', '<code>if __name__ == "__main__":</code> – the block runs only when the file is started as a program.')),
        WHICH(2, { 'konto.py': c`class KontoBankowe:
    def __init__(self, saldo=0):
        self.saldo = saldo

    def wplac(self, kwota):
        self.saldo += kwota
`, 'test_konto.py': UT('from konto import KontoBankowe', 'TestKonto', [['test_nowe_konto_ma_saldo_zero', 'k = KontoBankowe()\nself.assertEqual(k.saldo, 0)'], ['test_wplata_zwieksza_saldo', 'k = KontoBankowe(50)\nk.wplac(25)\nself.assertEqual(k.saldo, 75)'], ['test_wyplata_zmniejsza_saldo', 'k = KontoBankowe(50)\nk.wyplac(20)\nself.assertEqual(k.saldo, 30)']]) }, ['test_wyplata_zmniejsza_saldo', 'test_wplata_zwieksza_saldo', 'test_nowe_konto_ma_saldo_zero', '—'],
          T('Klasa nie ma metody <code>wyplac</code> → <code>AttributeError</code> (czerwony test z błędem). Pozostałe dwa testy przechodzą.', 'The class has no <code>wyplac</code> method → <code>AttributeError</code> (a red test with an error). The other two pass.')),
        QZ(3, T('Projekt ma foldery <code>app/kalkulator.py</code> i <code>tests/test_kalkulator.py</code>. Testy uruchamiasz z folderu projektu. Który import w teście jest poprawny (folder <code>app</code> ma plik <code>__init__.py</code>)?', 'The project has <code>app/kalkulator.py</code> and <code>tests/test_kalkulator.py</code>. You run tests from the project folder. Which import in the test is correct (<code>app</code> has an <code>__init__.py</code>)?'),
          ['from app.kalkulator import dodaj', 'from kalkulator import dodaj', 'from ../app/kalkulator import dodaj', 'import app/kalkulator'], T('Folder z <code>__init__.py</code> jest pakietem – moduł w nim importujemy przez kropkę: <code>pakiet.moduł</code>.', 'A folder with <code>__init__.py</code> is a package – we import a module inside it with a dot: <code>package.module</code>.')),
        IMPL(2, T('Aplikacja konsolowa liczy pole prostokąta, ale cały kod jest „luzem”, więc testy nie mogą jej zaimportować. Przerób plik: wydziel funkcję <code>pole(a, b)</code> i schowaj część z <code>input()</code> w <code>main()</code> uruchamianej tylko jako program.', 'The console app computes a rectangle area, but all the code is loose, so the tests cannot import it. Rework the file: extract <code>pole(a, b)</code> and put the <code>input()</code> part into <code>main()</code> that runs only as a program.'),
          { 'test_prostokat.py': UT('from prostokat import pole', 'TestPole', [['test_pole_3_na_4', 'self.assertEqual(pole(3, 4), 12)'], ['test_pole_kwadratu', 'self.assertEqual(pole(5, 5), 25)']]) }, 'prostokat.py', c`a = float(input("a = "))
b = float(input("b = "))
print("Pole:", a * b)
`, c`def pole(a, b):
    return a * b


def main():
    a = float(input("a = "))
    b = float(input("b = "))
    print("Pole:", pole(a, b))


if __name__ == '__main__':
    main()
`, T('Wzór: <code>def pole(a, b): return a * b</code>, potem <code>def main(): …</code> i na końcu <code>if __name__ == "__main__": main()</code>.', 'Pattern: <code>def pole(a, b): return a * b</code>, then <code>def main(): …</code> and finally <code>if __name__ == "__main__": main()</code>.')),
        QZ(3, T('W teście jest <code>import kalkulator</code>, a w <code>kalkulator.py</code> zmieniono nazwę funkcji z <code>dodaj</code> na <code>suma</code>. Kiedy pojawi się błąd?', 'The test has <code>import kalkulator</code> and in <code>kalkulator.py</code> the function was renamed from <code>dodaj</code> to <code>suma</code>. When will the error appear?'),
          [T('Dopiero w teście, który wywoła kalkulator.dodaj – AttributeError', 'Only in the test that calls kalkulator.dodaj – AttributeError'), T('Już przy imporcie – ImportError', 'Already at import time – ImportError'), T('Nigdy – Python sam znajdzie nową nazwę', 'Never – Python finds the new name by itself'), T('Przy zapisie pliku w PyCharm', 'When saving the file in PyCharm')],
          T('<code>import kalkulator</code> importuje cały moduł, więc sam import się uda. Błąd <code>AttributeError</code> pojawi się dopiero przy <code>kalkulator.dodaj</code>. Przy <code>from kalkulator import dodaj</code> byłby od razu <code>ImportError</code>.', '<code>import kalkulator</code> imports the whole module, so the import succeeds. <code>AttributeError</code> appears only at <code>kalkulator.dodaj</code>. With <code>from kalkulator import dodaj</code> there would be an <code>ImportError</code> straight away.')),
        TESTS(3, T('Moduł <code>pogoda.py</code> to aplikacja konsolowa. Napisz testy funkcji <code>na_fahrenheity</code> (co najmniej 2 testy) – pamiętaj, że <code>main()</code> nie może się uruchomić przy imporcie.', '<code>pogoda.py</code> is a console app. Write tests of <code>na_fahrenheity</code> (at least 2 tests) – remember that <code>main()</code> must not run on import.'),
          { 'pogoda.py': c`def na_fahrenheity(c):
    return c * 9 / 5 + 32


def main():
    c = float(input("Temperatura [°C]: "))
    print("To", na_fahrenheity(c), "°F")


if __name__ == '__main__':
    main()
` }, 'test_pogoda.py', 'import unittest\n', UT('from pogoda import na_fahrenheity', 'TestFahrenheit', [['test_zero_stopni_to_32', 'self.assertEqual(na_fahrenheity(0), 32)'], ['test_100_stopni_to_212', 'self.assertEqual(na_fahrenheity(100), 212)']], { main: false }),
          [[T('zapomniane +32', 'missing +32'), ' + 32', ''], [T('odwrócony ułamek 5/9', 'inverted fraction 5/9'), '9 / 5', '5 / 9']],
          T('Dla 0 °C wynik to 32 °F, a dla 100 °C – 212 °F.', '0 °C is 32 °F and 100 °C is 212 °F.'), { min: 2 }),
      ],
    },
    {
      id: 'py-uruchom', title: T('Uruchamianie testów i czytanie wyników', 'Running tests and reading the results'),
      theory: T(`<p>Testy możesz uruchomić na kilka sposobów:</p>
${TABLE(['sposób', 'co robi'], [
  ['<b>PyCharm</b>: ▶ obok klasy / <b>Run \'Python tests…\'</b>', 'okno <b>Run</b> z drzewkiem: ✔ zielone (zaliczone), ✘ czerwone (niezaliczone)'],
  ['<code>python -m unittest</code>', 'w terminalu: znajduje wszystkie pliki <code>test*.py</code> w folderze'],
  ['<code>python -m unittest -v test_kalkulator</code>', 'jeden moduł, <code>-v</code> = nazwa i wynik każdego testu'],
  ['<code>python test_kalkulator.py</code>', 'działa, gdy na końcu pliku jest <code>unittest.main()</code>'],
  ['<code>pytest</code>', 'inny popularny framework – uruchamia też testy <code>unittest</code>'],
])}
<p>Wynik w terminalu: każdy test to jeden znak – <code>.</code> zaliczony, <code>F</code> niezaliczony (asercja nie przeszła), <code>E</code> błąd (wyjątek w teście). Na końcu <code>OK</code> albo <code>FAILED (failures=1, errors=1)</code>.</p>
${PRE(`..F
======================================================================
FAIL: test_odejmij (test_kalkulator.TestKalkulator.test_odejmij)
----------------------------------------------------------------------
AssertionError: -3 != 3

Ran 3 tests in 0.001s

FAILED (failures=1)`)}
${TIP('Komunikat <code>-3 != 3</code> czytamy: „otrzymano -3, a oczekiwano 3” – pierwszy argument <code>assertEqual</code> to wynik funkcji, drugi – wartość oczekiwana.')}`,
      `<p>You can run tests in several ways:</p>
${TABLE(['way', 'what it does'], [
  ['<b>PyCharm</b>: ▶ next to the class / <b>Run \'Python tests…\'</b>', 'the <b>Run</b> window with a tree: ✔ green (passed), ✘ red (failed)'],
  ['<code>python -m unittest</code>', 'in the terminal: finds all <code>test*.py</code> files in the folder'],
  ['<code>python -m unittest -v test_kalkulator</code>', 'one module, <code>-v</code> = the name and result of each test'],
  ['<code>python test_kalkulator.py</code>', 'works when the file ends with <code>unittest.main()</code>'],
  ['<code>pytest</code>', 'another popular framework – it also runs <code>unittest</code> tests'],
])}
<p>Terminal output: each test is one character – <code>.</code> passed, <code>F</code> failed (an assertion did not hold), <code>E</code> error (an exception in the test). At the end <code>OK</code> or <code>FAILED (failures=1, errors=1)</code>.</p>
${PRE(`..F
======================================================================
FAIL: test_odejmij (test_kalkulator.TestKalkulator.test_odejmij)
----------------------------------------------------------------------
AssertionError: -3 != 3

Ran 3 tests in 0.001s

FAILED (failures=1)`)}
${TIP('Read <code>-3 != 3</code> as “got -3 but expected 3” – the first argument of <code>assertEqual</code> is the function result, the second the expected value.')}`),
      ex: [
        EX({ 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj, odejmij', 'TestKalkulator', [['test_dodaj', 'self.assertEqual(dodaj(2, 2), 4)'], ['test_odejmij', 'self.assertEqual(odejmij(2, 5), 3)'], ['test_dzielenie', 'self.assertEqual(podziel(6, 3), 2)']]) }, T('Jeden zielony, jeden czerwony (F – zła wartość) i jeden z błędem (E – NameError).', 'One green, one red (F – wrong value) and one with an error (E – NameError).'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co oznacza litera <code>F</code> w wyniku <code>python -m unittest</code>?', 'What does the letter <code>F</code> mean in <code>python -m unittest</code> output?'),
          [T('Test niezaliczony – asercja nie przeszła', 'A failed test – an assertion did not hold'), T('Test zaliczony', 'A passed test'), T('Błąd składni w pliku', 'A syntax error in the file'), T('Plik testów nie został znaleziony', 'The test file was not found')], T('<code>.</code> = zaliczony, <code>F</code> = failure (zły wynik), <code>E</code> = error (wyjątek w trakcie testu).', '<code>.</code> = passed, <code>F</code> = failure (wrong result), <code>E</code> = error (an exception during the test).')),
        QZ(1, T('Wynik testów kończy się linią <code>OK</code>. Co to znaczy?', 'The test output ends with <code>OK</code>. What does it mean?'),
          [T('Wszystkie uruchomione testy przeszły', 'All the tests that ran passed'), T('Program nie ma błędów', 'The program has no bugs'), T('Co najmniej jeden test przeszedł', 'At least one test passed'), T('Testy się nie uruchomiły', 'The tests did not run')], T('<code>OK</code> mówi tylko, że każdy uruchomiony test był zielony. Testy nie dowodzą braku błędów – sprawdzają tylko to, co w nich zapisano.', '<code>OK</code> only says that every test that ran was green. Tests do not prove there are no bugs – they check only what they contain.')),
        QZ(1, T('Którym poleceniem w terminalu uruchomisz wszystkie testy <code>unittest</code> w bieżącym folderze?', 'Which terminal command runs all <code>unittest</code> tests in the current folder?'),
          ['python -m unittest', 'python unittest', 'pip test', 'python -run tests'], T('<code>python -m unittest</code> uruchamia moduł <code>unittest</code>, który sam wyszukuje pliki <code>test*.py</code>.', '<code>python -m unittest</code> runs the <code>unittest</code> module, which finds <code>test*.py</code> files by itself.')),
        RES(1, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj, pomnoz', 'TestKalkulator', [['test_dodaj', 'self.assertEqual(dodaj(3, 3), 6)'], ['test_pomnoz', 'self.assertEqual(pomnoz(3, 3), 6)']]) }, [[1, 1], [2, 0], [0, 2], [1, 0]],
          T('<code>pomnoz(3, 3)</code> to 9, nie 6 – drugi test jest czerwony.', '<code>pomnoz(3, 3)</code> is 9, not 6 – the second test is red.')),
        FILL(1, T('Uzupełnij koniec pliku, żeby testy uruchamiały się poleceniem <code>python test_kalkulator.py</code>.', 'Complete the end of the file so the tests run with <code>python test_kalkulator.py</code>.'), { 'kalkulator.py': KALK, 'test_kalkulator.py': T_KALK.replace('    unittest.main()', '    unittest.___()') }, ['main'], T('<code>unittest.main()</code> zbiera testy z pliku i je uruchamia.', '<code>unittest.main()</code> collects the tests in the file and runs them.')),
        QZ(2, T('Test zawiera <code>self.assertEqual(odejmij(2, 5), 3)</code>. Jaki komunikat pokaże unittest?', 'A test contains <code>self.assertEqual(odejmij(2, 5), 3)</code>. Which message does unittest show?'),
          ['AssertionError: -3 != 3', 'AssertionError: 3 != -3', 'ValueError: -3', 'OK'], T('<code>assertEqual(a, b)</code> przy błędzie wypisuje <code>a != b</code> – najpierw wynik funkcji (−3), potem oczekiwana wartość (3).', 'On failure <code>assertEqual(a, b)</code> prints <code>a != b</code> – first the function result (−3), then the expected value (3).')),
        RES(2, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj, odejmij', 'TestKalkulator', [['test_dodaj', 'self.assertEqual(dodaj(1, 2), 3)'], ['test_odejmij', 'self.assertEqual(odejmij(5, 2), 3)'], ['test_dzielenie', 'self.assertEqual(podziel(6, 3), 2)'], ['test_dodaj_napisy', "self.assertEqual(dodaj('Ka', 'pi'), 'Kapi')"]]) }, [[3, 1], [4, 0], [2, 2], [3, 0]],
          T('<code>podziel</code> nie istnieje → <code>NameError</code> (E, liczy się jako niezaliczony). Dodawanie napisów działa: <code>"Ka" + "pi" == "Kapi"</code>.', '<code>podziel</code> does not exist → <code>NameError</code> (E, counts as failed). Adding strings works: <code>"Ka" + "pi" == "Kapi"</code>.')),
        WHICH(2, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj, odejmij, pomnoz', 'TestKalkulator', [['test_a_dodaj', 'self.assertEqual(dodaj(-1, 1), 0)'], ['test_b_odejmij', 'self.assertEqual(odejmij(0, 3), 3)'], ['test_c_pomnoz', 'self.assertEqual(pomnoz(-2, -2), 4)'], ['test_d_pomnoz_zero', 'self.assertEqual(pomnoz(0, 99), 99)']]) }, ['test_b_odejmij, test_d_pomnoz_zero', 'test_b_odejmij', 'test_d_pomnoz_zero', 'test_a_dodaj, test_c_pomnoz'],
          T('<code>odejmij(0, 3)</code> = −3 (nie 3), a <code>pomnoz(0, 99)</code> = 0 (nie 99).', '<code>odejmij(0, 3)</code> = −3 (not 3) and <code>pomnoz(0, 99)</code> = 0 (not 99).')),
        QZ(2, T('Wynik kończy się <code>FAILED (failures=2, errors=1)</code>, a uruchomiono 6 testów. Ile testów jest zielonych?', 'The output ends with <code>FAILED (failures=2, errors=1)</code> and 6 tests ran. How many are green?'),
          ['3', '4', '5', '1'], T('Niezaliczone to failures + errors = 3, więc zielonych jest 6 − 3 = 3.', 'Not passed = failures + errors = 3, so 6 − 3 = 3 are green.')),
        BUG(2, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestDodaj', [['test_dodaj_dodatnie', 'self.assertEqual(dodaj(2, 2), 4)'], ['test_dodaj_ujemne', 'self.assertEqual(dodaj(-2, -2), 4)']]) }, 'dodaj(-2, -2), 4', '        self.assertEqual(dodaj(-2, -2), -4)', T('Kod jest dobry – to <b>test</b> ma złą wartość oczekiwaną: −2 + (−2) = −4. Czerwony test nie zawsze oznacza błąd w programie!', 'The code is fine – the <b>test</b> has a wrong expected value: −2 + (−2) = −4. A red test does not always mean a bug in the program!'), { noerr: true }),
        TESTS(3, T('Napisz 3 testy dla <code>pomnoz</code>: dwie liczby dodatnie, mnożenie przez zero i dwie liczby ujemne.', 'Write 3 tests for <code>pomnoz</code>: two positive numbers, multiplying by zero and two negative numbers.'),
          { 'kalkulator.py': KALK }, 'test_kalkulator.py', UT('from kalkulator import pomnoz', 'TestPomnoz', [['test_dwie_dodatnie', 'pass']], { main: false }), UT('from kalkulator import pomnoz', 'TestPomnoz', [['test_dwie_dodatnie', 'self.assertEqual(pomnoz(3, 4), 12)'], ['test_razy_zero', 'self.assertEqual(pomnoz(7, 0), 0)'], ['test_dwie_ujemne', 'self.assertEqual(pomnoz(-2, -3), 6)']], { main: false }),
          [[T('dodaje zamiast mnożyć', 'adds instead of multiplying'), 'return a * b', 'return a + b'], [T('zawsze zwraca wartość dodatnią (abs)', 'always returns a positive value (abs)'), 'return a * b', 'return abs(a) * b'], [T('ignoruje zero', 'ignores zero'), 'return a * b', 'return a * b if b != 0 else a']],
          T('Trzy metody <code>test_…</code>, w każdej <code>self.assertEqual(pomnoz(…), …)</code>. Przy liczbach ujemnych pomyśl o <code>pomnoz(-2, 3)</code>.', 'Three <code>test_…</code> methods, each with <code>self.assertEqual(pomnoz(…), …)</code>. For negative numbers think of <code>pomnoz(-2, 3)</code>.'), { min: 3 }),
        QZ(3, T('Jak uruchomić z terminala tylko jeden test <code>test_dodaj</code> z klasy <code>TestKalkulator</code> w pliku <code>test_kalkulator.py</code>?', 'How do you run from the terminal only <code>test_dodaj</code> from <code>TestKalkulator</code> in <code>test_kalkulator.py</code>?'),
          ['python -m unittest test_kalkulator.TestKalkulator.test_dodaj', 'python -m unittest test_dodaj', 'python test_kalkulator.py --only test_dodaj', 'python -m unittest TestKalkulator::test_dodaj'], T('<code>unittest</code> przyjmuje ścieżkę z kropkami: <code>moduł.Klasa.metoda</code>. (Zapis <code>::</code> jest w pytest.)', '<code>unittest</code> takes a dotted path: <code>module.Class.method</code>. (The <code>::</code> form is pytest’s.)')),
        RES(3, { 'kalkulator.py': KALK, 'test_kalkulator.py': UT('from kalkulator import dodaj', 'TestDodaj', [['test_ulamki', 'self.assertEqual(dodaj(0.1, 0.2), 0.3)'], ['test_calkowite', 'self.assertEqual(dodaj(1, 2), 3)'], ['test_listy', 'self.assertEqual(dodaj([1], [2]), [1, 2])']]) }, [[2, 1], [3, 0], [1, 2], [2, 0]],
          T('<code>0.1 + 0.2</code> to w komputerze <code>0.30000000000000004</code>, więc <code>assertEqual</code> nie przejdzie – dla ułamków używamy <code>assertAlmostEqual</code> (dział 3). Listy też da się „dodać”.', 'In a computer <code>0.1 + 0.2</code> is <code>0.30000000000000004</code>, so <code>assertEqual</code> fails – for fractions we use <code>assertAlmostEqual</code> (chapter 3). Lists can be “added” too.')),
        IMPL(3, T('Testy opisują funkcję <code>srednia(lista)</code>, która zwraca średnią arytmetyczną, a dla pustej listy – <code>0</code>. Napisz ją.', 'The tests describe <code>srednia(lista)</code>, which returns the arithmetic mean and <code>0</code> for an empty list. Write it.'),
          { 'test_statystyka.py': UT('from statystyka import srednia', 'TestSrednia', [['test_srednia_trzech_liczb', 'self.assertEqual(srednia([2, 4, 6]), 4)'], ['test_srednia_jednej_liczby', 'self.assertEqual(srednia([5]), 5)'], ['test_pusta_lista_daje_zero', 'self.assertEqual(srednia([]), 0)']]) }, 'statystyka.py', 'def srednia(lista):\n    return sum(lista) / len(lista)\n', 'def srednia(lista):\n    if not lista:\n        return 0\n    return sum(lista) / len(lista)\n',
          T('Najpierw obsłuż pustą listę (<code>if not lista: return 0</code>) – inaczej dzielisz przez zero.', 'Handle the empty list first (<code>if not lista: return 0</code>) – otherwise you divide by zero.')),
        TESTS(3, T('Moduł <code>oceny.py</code> zamienia punkty na „zal” / „niezal” (próg 50). Napisz testy, które wykryją każdą pomyłkę w progu.', '<code>oceny.py</code> turns points into “zal” / “niezal” (threshold 50). Write tests that catch any mistake in the threshold.'),
          { 'oceny.py': c`def zaliczenie(punkty):
    if punkty >= 50:
        return 'zal'
    return 'niezal'
` }, 'test_oceny.py', 'import unittest\nfrom oceny import zaliczenie\n', UT('from oceny import zaliczenie', 'TestZaliczenie', [['test_50_punktow_zalicza', "self.assertEqual(zaliczenie(50), 'zal')"], ['test_49_punktow_nie_zalicza', "self.assertEqual(zaliczenie(49), 'niezal')"]], { main: false }),
          [[T('próg > zamiast >=', 'threshold > instead of >='), 'punkty >= 50', 'punkty > 50'], [T('próg 49 zamiast 50', 'threshold 49 instead of 50'), 'punkty >= 50', 'punkty >= 49'], [T('odwrócone wyniki', 'swapped results'), "return 'zal'", "return 'niezal_'"]],
          T('Sprawdź dokładnie próg: 50 i 49 punktów. To zapowiedź działu o wartościach brzegowych!', 'Check exactly the threshold: 50 and 49 points. A preview of the boundary values chapter!'), { min: 2 }),
      ],
    },
  ],
});

// zadania praktyczne
const TEMP_PY = c`def na_celsjusza(f):
    return (f - 32) * 5 / 9
`;
MORE('konfig', 0, [
  TESTS(1, T('Klasa testów jest gotowa. Dopisz test: <code>dodaj(-2, 5)</code> zwraca <code>3</code>.', 'The test class is ready. Add a test: <code>dodaj(-2, 5)</code> returns <code>3</code>.'), { 'kalkulator.py': KALK }, 'test_kalkulator.py', 'import unittest\nfrom kalkulator import dodaj\n\n\nclass TestDodaj(unittest.TestCase):\n    pass\n',
    UT('from kalkulator import dodaj', 'TestDodaj', [['test_dodaj_ujemna_i_dodatnia', 'self.assertEqual(dodaj(-2, 5), 3)']], { main: false }),
    [[T('gubi znak minus (abs)', 'loses the minus sign (abs)'), 'return a + b', 'return abs(a) + b'], [T('odejmuje', 'subtracts'), 'return a + b', 'return a - b']],
    T('Zamień <code>pass</code> na metodę <code>def test_…(self):</code> z <code>self.assertEqual(dodaj(-2, 5), 3)</code>.', 'Replace <code>pass</code> with a <code>def test_…(self):</code> method containing <code>self.assertEqual(dodaj(-2, 5), 3)</code>.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>kalkulator.py</code> funkcję <code>podziel(a, b)</code>: zwraca iloraz, a przy dzieleniu przez zero – <code>None</code>.', 'The tests are ready. Add <code>podziel(a, b)</code> to <code>kalkulator.py</code>: it returns the quotient, and when dividing by zero – <code>None</code>.'), { 'test_kalkulator.py': UT('from kalkulator import podziel', 'TestPodziel', [['test_podziel_10_przez_4', 'self.assertEqual(podziel(10, 4), 2.5)'], ['test_podziel_9_przez_3', 'self.assertEqual(podziel(9, 3), 3)'], ['test_podziel_przez_zero_daje_none', 'self.assertIsNone(podziel(1, 0))']]) }, 'kalkulator.py', PYADD(KALK, '# TODO: def podziel(a, b):'), PYADD(KALK, 'def podziel(a, b):\n    if b == 0:\n        return None\n    return a / b'), T('Najpierw <code>if b == 0: return None</code>, potem <code>return a / b</code>.', 'First <code>if b == 0: return None</code>, then <code>return a / b</code>.')),
]);
MORE('konfig', 1, [
  TESTS(1, T('<code>kalkulator.py</code> to aplikacja konsolowa z <code>main()</code>. Napisz test: <code>dodaj(7, 8)</code> zwraca 15.', '<code>kalkulator.py</code> is a console app with <code>main()</code>. Write a test: <code>dodaj(7, 8)</code> returns 15.'), { 'kalkulator.py': KALK_APP }, 'test_kalkulator.py', 'import unittest\n',
    UT('from kalkulator import dodaj', 'TestDodaj', [['test_dodaj_7_i_8_zwraca_15', 'self.assertEqual(dodaj(7, 8), 15)']], { main: false }),
    [[T('mnoży', 'multiplies'), 'return a + b', 'return a * b'], [T('o 1 za dużo', 'one too many'), 'return a + b', 'return a + b + 1']],
    T('Dopisz <code>from kalkulator import dodaj</code>, klasę <code>unittest.TestCase</code> i test – <code>main()</code> nie uruchomi się przy imporcie dzięki <code>if __name__ == \'__main__\'</code>.', 'Add <code>from kalkulator import dodaj</code>, a <code>unittest.TestCase</code> class and the test – <code>main()</code> does not run on import thanks to <code>if __name__ == \'__main__\'</code>.')),
  IMPL(3, T('Program <code>waluty.py</code> działa „luzem”, więc nie da się go przetestować. Przerób go: funkcja <code>na_zlote(kwota, kurs=4.30)</code> zwraca kwotę w złotych zaokrągloną do groszy, dla ujemnej kwoty rzuca <code>ValueError</code>; część z <code>input()</code> schowaj w <code>main()</code>.', 'The <code>waluty.py</code> program runs loose code, so it cannot be tested. Rework it: <code>na_zlote(kwota, kurs=4.30)</code> returns the amount in złoty rounded to grosz and raises <code>ValueError</code> for a negative amount; put the <code>input()</code> part into <code>main()</code>.'), { 'test_waluty.py': UT('from waluty import na_zlote', 'TestWaluty', [['test_10_euro_po_domyslnym_kursie', 'self.assertEqual(na_zlote(10), 43.0)'], ['test_wlasny_kurs', 'self.assertEqual(na_zlote(10, 4.0), 40.0)'], ['test_grosze', 'self.assertEqual(na_zlote(0.99), 4.26)'], ['test_ujemna_kwota', 'with self.assertRaises(ValueError):\n    na_zlote(-1)']]) }, 'waluty.py', 'kwota = float(input("Kwota w euro: "))\nprint("To", round(kwota * 4.30, 2), "zł")\n', 'def na_zlote(kwota, kurs=4.30):\n    if kwota < 0:\n        raise ValueError("Kwota nie może być ujemna")\n    return round(kwota * kurs, 2)\n\n\ndef main():\n    kwota = float(input("Kwota w euro: "))\n    print("To", na_zlote(kwota), "zł")\n\n\nif __name__ == \'__main__\':\n    main()\n', T('Obliczenie przenieś do <code>na_zlote</code> (z <code>raise ValueError</code> dla ujemnych), <code>input()</code> – do <code>main()</code>, a na końcu <code>if __name__ == \'__main__\': main()</code>.', 'Move the calculation into <code>na_zlote</code> (with <code>raise ValueError</code> for negatives), <code>input()</code> – into <code>main()</code>, and at the end <code>if __name__ == \'__main__\': main()</code>.')),
]);
MORE('konfig', 2, [
  TESTS(2, T('Moduł <code>temperatura.py</code> zamienia °F na °C. Napisz co najmniej 2 testy: 32 °F → 0 °C i 212 °F → 100 °C.', '<code>temperatura.py</code> converts °F to °C. Write at least 2 tests: 32 °F → 0 °C and 212 °F → 100 °C.'), { 'temperatura.py': TEMP_PY }, 'test_temperatura.py', 'import unittest\nfrom temperatura import na_celsjusza\n',
    UT('from temperatura import na_celsjusza', 'TestCelsjusz', [['test_32_to_0', 'self.assertEqual(na_celsjusza(32), 0)'], ['test_212_to_100', 'self.assertEqual(na_celsjusza(212), 100)']], { main: false }),
    [[T('brak nawiasów', 'missing parentheses'), '(f - 32) * 5 / 9', 'f - 32 * 5 / 9'], [T('odwrócony ułamek', 'inverted fraction'), '5 / 9', '9 / 5']],
    T('Punkt zamarzania i wrzenia wody: 32 °F i 212 °F.', 'The freezing and boiling points of water: 32 °F and 212 °F.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Napisz w <code>statystyka.py</code> funkcję <code>mediana(lista)</code>: środkowy element posortowanej listy (dla parzystej długości – średnia dwóch środkowych), dla pustej listy <code>None</code>; listy wejściowej nie wolno zmieniać.', 'The tests are ready. Write <code>mediana(lista)</code> in <code>statystyka.py</code>: the middle element of the sorted list (for an even length – the mean of the two middle ones), <code>None</code> for an empty list; the input list must not change.'), { 'test_statystyka.py': UT('from statystyka import mediana', 'TestMediana', [['test_nieparzysta_dlugosc', 'self.assertEqual(mediana([3, 1, 2]), 2)'], ['test_parzysta_dlugosc', 'self.assertEqual(mediana([4, 1, 3, 2]), 2.5)'], ['test_pusta_lista', 'self.assertIsNone(mediana([]))'], ['test_nie_zmienia_listy', 'lista = [3, 1, 2]\nmediana(lista)\nself.assertEqual(lista, [3, 1, 2])']]) }, 'statystyka.py', 'def mediana(lista):\n    pass\n', 'def mediana(lista):\n    if not lista:\n        return None\n    t = sorted(lista)\n    n = len(t)\n    if n % 2 == 1:\n        return t[n // 2]\n    return (t[n // 2 - 1] + t[n // 2]) / 2\n', T('<code>sorted(lista)</code> tworzy nową listę (oryginał zostaje). Środek to <code>n // 2</code>; dla parzystego <code>n</code> uśrednij <code>t[n // 2 - 1]</code> i <code>t[n // 2]</code>.', '<code>sorted(lista)</code> makes a new list (the original stays). The middle is <code>n // 2</code>; for an even <code>n</code> average <code>t[n // 2 - 1]</code> and <code>t[n // 2]</code>.')),
]);
