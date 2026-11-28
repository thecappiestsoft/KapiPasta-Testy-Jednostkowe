// Dział 9: Testowanie stanu obiektów i klas (OOP)
const KONTO = c`class KontoBankowe:
    def __init__(self, wlasciciel, saldo=0):
        self.wlasciciel = wlasciciel
        self.saldo = saldo
        self.historia = []

    def wplac_srodki(self, kwota):
        if kwota <= 0:
            return False
        self.saldo += kwota
        self.historia.append(('wpłata', kwota))
        return True

    def wyplac_srodki(self, kwota):
        if kwota <= 0 or kwota > self.saldo:
            return False
        self.saldo -= kwota
        self.historia.append(('wypłata', kwota))
        return True
`;
const LICZNIK = c`class Licznik:
    def __init__(self, start=0, krok=1):
        self.wartosc = start
        self.krok = krok

    def zwieksz_licznik(self):
        self.wartosc += self.krok

    def zeruj(self):
        self.wartosc = 0
`;
const UZYTK = c`class Uzytkownik:
    def __init__(self, login, haslo):
        self.login = login
        self._haslo = haslo
        self.bledne_proby = 0
        self.zablokowany = False

    def zaloguj(self, haslo):
        if self.zablokowany:
            return False
        if haslo == self._haslo:
            self.bledne_proby = 0
            return True
        self.bledne_proby += 1
        if self.bledne_proby >= 3:
            self.zablokowany = True
        return False

    def zmien_haslo(self, stare, nowe):
        if stare != self._haslo or len(nowe) < 8 or nowe == stare:
            return False
        self._haslo = nowe
        return True
`;
const OT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'obiekty',
  icon: { strazak: '🚒', fotograf: '📸', nauczyciel: '🎒' },
  name: { neutral: T('Stan obiektów (OOP)', 'Object state (OOP)'), strazak: T('Wóz bojowy i jego stan', 'The fire engine and its state'), fotograf: T('Aparat i jego ustawienia', 'The camera and its settings'), nauczyciel: T('Konto ucznia w e-dzienniku', 'A student account in the e-register') },
  topic: T('stan po konstruktorze, metody zmieniające pola (WplacSrodki, ZwiekszLicznik, ZmienHaslo), wartości zwracane i niezmieniony stan przy błędzie', 'state after the constructor, methods changing fields (deposit, increment, change password), return values and unchanged state on error'),
  outcomes: T('Weryfikuje, czy wywołanie metody prawidłowo modyfikuje pola i właściwości obiektu po jego utworzeniu.', 'Verifies that calling a method correctly modifies the fields and properties of an object after it is created.'),
  lessons: [
    {
      id: 'py-konstruktor', title: T('Stan po utworzeniu obiektu', 'The state after creating an object'),
      theory: T(`<p>Testowanie klasy zaczynamy od <b>konstruktora</b>: czy nowy obiekt ma właściwe wartości pól – te podane w argumentach i te <b>domyślne</b>.</p>
${PRE(LICZNIK)}
${PRE(OT('from licznik import Licznik', 'TestLicznik', [['test_nowy_licznik_ma_wartosc_zero', 'licznik = Licznik()\nself.assertEqual(licznik.wartosc, 0)\nself.assertEqual(licznik.krok, 1)'], ['test_licznik_z_parametrami', 'licznik = Licznik(start=10, krok=5)\nself.assertEqual(licznik.wartosc, 10)\nself.assertEqual(licznik.krok, 5)']], { main: false }))}
<p>Kilka asercji w jednym teście konstruktora jest w porządku – wszystkie sprawdzają <b>jeden</b> stan po <b>jednym</b> działaniu (utworzeniu obiektu).</p>
${EXAM('typowe zadanie: „Napisz test sprawdzający, czy po utworzeniu obiektu klasy Konto saldo wynosi 0”, a potem testy metod (WplacSrodki, ZwiekszLicznik…). Obiekt tworzysz w Arrange (albo w setUp).')}`,
      `<p>Testing a class starts with the <b>constructor</b>: does a new object have the right field values – the ones given as arguments and the <b>default</b> ones.</p>
${PRE(LICZNIK)}
${PRE(OT('from licznik import Licznik', 'TestLicznik', [['test_nowy_licznik_ma_wartosc_zero', 'licznik = Licznik()\nself.assertEqual(licznik.wartosc, 0)\nself.assertEqual(licznik.krok, 1)'], ['test_licznik_z_parametrami', 'licznik = Licznik(start=10, krok=5)\nself.assertEqual(licznik.wartosc, 10)\nself.assertEqual(licznik.krok, 5)']], { main: false }))}
<p>Several assertions in one constructor test are fine – they all check <b>one</b> state after <b>one</b> action (creating the object).</p>
${EXAM('a typical task: “Write a test checking that after creating a Konto object the balance is 0”, then tests of the methods (deposit, increment…). You create the object in Arrange (or in setUp).')}`),
      ex: [
        EX({ 'licznik.py': LICZNIK, 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_nowy_licznik_ma_wartosc_zero', 'licznik = Licznik()\nself.assertEqual(licznik.wartosc, 0)\nself.assertEqual(licznik.krok, 1)'], ['test_licznik_z_parametrami', 'licznik = Licznik(start=10, krok=5)\nself.assertEqual(licznik.wartosc, 10)\nself.assertEqual(licznik.krok, 5)']]) }, T('Wartości domyślne i podane w konstruktorze.', 'Default values and values passed to the constructor.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co sprawdza pierwszy test klasy <code>KontoBankowe("Ola")</code>?', 'What does the first test of <code>KontoBankowe("Ola")</code> check?'), [T('Że właściciel to „Ola”, saldo 0, historia pusta', 'That the owner is “Ola”, the balance 0, the history empty'), T('Że wypłata działa', 'That withdrawing works'), T('Że wpłata 100 zwiększa saldo', 'That depositing 100 raises the balance'), T('Nic – konstruktorów się nie testuje', 'Nothing – constructors are not tested')], T('Stan początkowy po konstruktorze to podstawa – inne testy zakładają, że jest poprawny.', 'The initial state after the constructor is the base – other tests assume it is right.')),
        FILL(1, T('Uzupełnij test stanu nowego konta.', 'Complete the test of a new account’s state.'), { 'konto.py': KONTO, 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_nowe_konto', "konto = KontoBankowe('Ola')\nself.assertEqual(konto.___, 'Ola')\nself.assertEqual(konto.saldo, ___)\nself.assertEqual(konto.historia, ___)"]]) }, ['wlasciciel', '0', '[]'], T('Pola: wlasciciel = „Ola”, saldo = 0 (domyślnie), historia = [].', 'Fields: wlasciciel = “Ola”, saldo = 0 (default), historia = [].')),
        RES(1, { 'licznik.py': LICZNIK, 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_start', 'self.assertEqual(Licznik(start=3).wartosc, 3)'], ['test_krok_domyslny', 'self.assertEqual(Licznik().krok, 0)'], ['test_krok', 'self.assertEqual(Licznik(krok=2).krok, 2)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Domyślny krok to 1, nie 0.', 'The default step is 1, not 0.')),
        QZ(1, T('Gdzie najlepiej utworzyć obiekt, z którego korzysta wiele testów klasy?', 'Where is it best to create an object used by many tests of a class?'), [T('W setUp – świeży obiekt przed każdym testem', 'In setUp – a fresh object before every test'), T('W pierwszym teście', 'In the first test'), T('Na poziomie modułu, raz dla wszystkich', 'At module level, once for all'), T('W tearDown', 'In tearDown')], T('setUp gwarantuje niezależność testów – każdy dostaje nowy obiekt.', 'setUp guarantees independent tests – each gets a new object.')),
        BUG(1, { 'konto.py': KONTO, 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_saldo_poczatkowe', "konto = KontoBankowe('Ola', 50)\nself.assertEqual(konto.saldo(), 50)"]]) }, 'konto.saldo()', '        self.assertEqual(konto.saldo, 50)', T('<code>saldo</code> to pole (liczba), nie metoda – nawiasy <code>()</code> powodują <code>TypeError: \'int\' object is not callable</code>.', '<code>saldo</code> is a field (a number), not a method – the brackets <code>()</code> cause <code>TypeError: \'int\' object is not callable</code>.')),
        WHICH(2, { 'licznik.py': LICZNIK.replace('self.wartosc = start', 'self.wartosc = 0'), 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_domyslny', 'self.assertEqual(Licznik().wartosc, 0)'], ['test_start_5', 'self.assertEqual(Licznik(start=5).wartosc, 5)'], ['test_krok_3', 'self.assertEqual(Licznik(krok=3).krok, 3)']]) }, ['test_start_5', 'test_domyslny', 'test_krok_3', '—'], T('Konstruktor ignoruje <code>start</code>. Wartość domyślna 0 tego nie zdradzi – potrzebny test z innym startem.', 'The constructor ignores <code>start</code>. The default 0 does not reveal it – you need a test with another start.')),
        QZ(2, T('Test konstruktora sprawdza tylko <code>Licznik().wartosc == 0</code>. Jaki błąd przeoczy?', 'The constructor test only checks <code>Licznik().wartosc == 0</code>. Which bug does it miss?'), [T('Ignorowanie parametru start', 'Ignoring the start parameter'), T('Brak pola wartosc', 'A missing wartosc field'), T('Wartość domyślna 1', 'A default value of 1'), T('Literówkę w nazwie klasy', 'A typo in the class name')], T('Gdy parametr jest ignorowany, a domyślna wartość się zgadza, test z wartościami domyślnymi nic nie zauważy.', 'When a parameter is ignored and the default matches, a test with defaults notices nothing.')),
        FILL(2, T('Uzupełnij test – konto założone z saldem 200.', 'Complete the test – an account opened with a balance of 200.'), { 'konto.py': KONTO, 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_konto_z_saldem', "konto = KontoBankowe('Kapi', ___)\nself.assertEqual(konto.saldo, 200)"]]) }, [['200', 'saldo=200']], T('Drugi argument konstruktora to saldo początkowe.', 'The second constructor argument is the initial balance.')),
        TESTS(2, T('Napisz testy konstruktora klasy <code>Licznik</code> – wartości domyślne i podane.', 'Write tests of the <code>Licznik</code> constructor – default and given values.'),
          { 'licznik.py': LICZNIK }, 'test_licznik.py', 'import unittest\nfrom licznik import Licznik\n',
          OT('from licznik import Licznik', 'TestLicznik', [['test_domyslne', 'l = Licznik()\nself.assertEqual(l.wartosc, 0)\nself.assertEqual(l.krok, 1)'], ['test_podane', 'l = Licznik(start=7, krok=3)\nself.assertEqual(l.wartosc, 7)\nself.assertEqual(l.krok, 3)']], { main: false }),
          [[T('ignoruje start', 'ignores start'), 'self.wartosc = start', 'self.wartosc = 0'], [T('ignoruje krok', 'ignores the step'), 'self.krok = krok', 'self.krok = 1'], [T('domyślny krok 0', 'default step 0'), 'krok=1', 'krok=0'], [T('domyślny start 1', 'default start 1'), 'start=0', 'start=1']],
          T('Jeden test z wartościami domyślnymi, drugi z innymi niż domyślne.', 'One test with defaults, another with non-default values.'), { min: 2 }),
        TESTS(2, T('Napisz test konstruktora <code>KontoBankowe</code>: właściciel, saldo (domyślne i podane) i pusta historia.', 'Write a test of the <code>KontoBankowe</code> constructor: the owner, the balance (default and given) and an empty history.'),
          { 'konto.py': KONTO }, 'test_konto.py', 'import unittest\nfrom konto import KontoBankowe\n',
          OT('from konto import KontoBankowe', 'TestKonto', [['test_nowe_konto', "k = KontoBankowe('Ola')\nself.assertEqual(k.wlasciciel, 'Ola')\nself.assertEqual(k.saldo, 0)\nself.assertEqual(k.historia, [])"], ['test_konto_z_saldem', "self.assertEqual(KontoBankowe('Ola', 150).saldo, 150)"]], { main: false }),
          [[T('ignoruje saldo początkowe', 'ignores the initial balance'), 'self.saldo = saldo', 'self.saldo = 0'], [T('właściciel zawsze „Kapi”', 'owner always “Kapi”'), 'self.wlasciciel = wlasciciel', "self.wlasciciel = 'Kapi'"], [T('historia z wpisem startowym', 'history with a starting entry'), 'self.historia = []', "self.historia = [('start', saldo)]"]],
          T('Sprawdź wszystkie trzy pola nowego konta i osobno konto z saldem.', 'Check all three fields of a new account and separately an account with a balance.'), { min: 2 }),
        QZ(3, T('Klasa ma pole „prywatne” <code>_haslo</code>. Czy test powinien sprawdzać <code>uzytkownik._haslo</code>?', 'A class has a “private” field <code>_haslo</code>. Should a test check <code>uzytkownik._haslo</code>?'), [T('Raczej nie – lepiej sprawdzić zachowanie (np. czy logowanie nowym hasłem działa)', 'Rather not – better check the behaviour (e.g. whether logging in with the new password works)'), T('Tak, zawsze', 'Yes, always'), T('Nie da się', 'It is impossible'), T('Tylko w pytest', 'Only in pytest')], T('Testy przez publiczne metody są odporne na zmiany wewnętrzne (np. haszowanie hasła).', 'Tests through public methods survive internal changes (e.g. hashing the password).')),
        RES(3, { 'licznik.py': LICZNIK, 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_dwa_obiekty_niezalezne', 'a = Licznik()\nb = Licznik()\na.zwieksz_licznik()\nself.assertEqual(b.wartosc, 0)'], ['test_ten_sam_obiekt', 'a = Licznik()\nb = a\na.zwieksz_licznik()\nself.assertEqual(b.wartosc, 0)'], ['test_typ', 'self.assertIsInstance(Licznik(), Licznik)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('<code>b = a</code> nie tworzy kopii – to ten sam obiekt, więc b.wartosc to 1.', '<code>b = a</code> does not make a copy – it is the same object, so b.wartosc is 1.')),
        WHICH(3, { 'grupa.py': "class Grupa:\n    def __init__(self, uczniowie=[]):\n        self.uczniowie = uczniowie\n\n    def dodaj(self, imie):\n        self.uczniowie.append(imie)\n", 'test_grupa.py': OT('from grupa import Grupa', 'TestGrupa', [['test_a_dodanie', "g = Grupa()\ng.dodaj('Ola')\nself.assertEqual(g.uczniowie, ['Ola'])"], ['test_b_nowa_grupa_pusta', 'g = Grupa()\nself.assertEqual(g.uczniowie, [])']]) }, ['test_b_nowa_grupa_pusta', 'test_a_dodanie', 'test_a_dodanie, test_b_nowa_grupa_pusta', '—'],
          T('Klasyczna pułapka Pythona: domyślna lista <code>uczniowie=[]</code> jest tworzona RAZ i współdzielona przez wszystkie obiekty. Drugi „nowy” obiekt widzi Olę z pierwszego testu. Test stanu po konstruktorze wykrył prawdziwy błąd!', 'A classic Python trap: the default list <code>uczniowie=[]</code> is created ONCE and shared by all objects. The second “new” object sees Ola from the first test. The constructor state test found a real bug!')),
        IMPL(3, T('Testy opisują klasę <code>Prostokat(a, b)</code> z polami <code>a</code>, <code>b</code> i metodami <code>pole()</code>, <code>obwod()</code>, <code>czy_kwadrat()</code>. Napisz ją.', 'The tests describe <code>Prostokat(a, b)</code> with fields <code>a</code>, <code>b</code> and methods <code>pole()</code>, <code>obwod()</code>, <code>czy_kwadrat()</code>. Write it.'),
          { 'test_figury.py': OT('from figury import Prostokat', 'TestProstokat', [['test_pola_obiektu', 'p = Prostokat(3, 4)\nself.assertEqual((p.a, p.b), (3, 4))'], ['test_pole_i_obwod', 'p = Prostokat(3, 4)\nself.assertEqual(p.pole(), 12)\nself.assertEqual(p.obwod(), 14)'], ['test_kwadrat', 'self.assertTrue(Prostokat(5, 5).czy_kwadrat())\nself.assertFalse(Prostokat(5, 6).czy_kwadrat())']]) }, 'figury.py', 'class Prostokat:\n    pass\n', 'class Prostokat:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def pole(self):\n        return self.a * self.b\n\n    def obwod(self):\n        return 2 * (self.a + self.b)\n\n    def czy_kwadrat(self):\n        return self.a == self.b\n',
          T('Konstruktor zapisuje <code>self.a</code> i <code>self.b</code>; pole = a·b, obwód = 2(a+b).', 'The constructor stores <code>self.a</code> and <code>self.b</code>; area = a·b, perimeter = 2(a+b).')),
      ],
    },
    {
      id: 'py-metody', title: T('Metody zmieniające stan: WplacSrodki, ZwiekszLicznik', 'State-changing methods: deposit, increment'),
      theory: T(`<p>Metoda typu <code>wplac_srodki</code> czy <code>zwieksz_licznik</code> <b>zmienia pola obiektu</b>. Test w stylu AAA: utwórz obiekt (Arrange), wywołaj metodę (Act), sprawdź pola (Assert). Sprawdzaj też <b>wartość zwracaną</b> (np. <code>True</code>/<code>False</code>) i to, czy przy <b>błędnych danych stan się nie zmienił</b>.</p>
${PRE(KONTO)}
${TABLE(['scenariusz', 'oczekiwany stan'], [
  ['wpłata 100 na puste konto', 'saldo 100, wynik True, historia [("wpłata", 100)]'],
  ['wpłata −50 albo 0', 'saldo bez zmian, wynik False, historia pusta'],
  ['wypłata 30 z 100', 'saldo 70'],
  ['wypłata 150 z 100 (brak środków)', 'saldo 100 bez zmian, wynik False'],
  ['wypłata całego salda', 'saldo 0 – wartość brzegowa!'],
])}
${TIP('Najczęstszy przeoczony błąd: metoda odrzuca złe dane (zwraca False), ale <b>i tak zmienia stan</b>. Dlatego przy błędnych danych sprawdzaj i wynik, i pola.')}`,
      `<p>A method like <code>wplac_srodki</code> or <code>zwieksz_licznik</code> <b>changes the object’s fields</b>. An AAA test: create the object (Arrange), call the method (Act), check the fields (Assert). Also check the <b>return value</b> (e.g. <code>True</code>/<code>False</code>) and that with <b>bad data the state did not change</b>.</p>
${PRE(KONTO)}
${TABLE(['scenario', 'expected state'], [
  ['deposit 100 into an empty account', 'balance 100, result True, history [("wpłata", 100)]'],
  ['deposit −50 or 0', 'balance unchanged, result False, history empty'],
  ['withdraw 30 from 100', 'balance 70'],
  ['withdraw 150 from 100 (no funds)', 'balance 100 unchanged, result False'],
  ['withdraw the whole balance', 'balance 0 – a boundary value!'],
])}
${TIP('The most commonly missed bug: the method rejects bad data (returns False) but <b>changes the state anyway</b>. So with bad data check both the result and the fields.')}`),
      ex: [
        EX({ 'konto.py': KONTO, 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_wplata_zwieksza_saldo', 'self.assertTrue(self.konto.wplac_srodki(50))\nself.assertEqual(self.konto.saldo, 150)'], ['test_ujemna_wplata_nie_zmienia_salda', 'self.assertFalse(self.konto.wplac_srodki(-50))\nself.assertEqual(self.konto.saldo, 100)'], ['test_wyplata_calego_salda', 'self.assertTrue(self.konto.wyplac_srodki(100))\nself.assertEqual(self.konto.saldo, 0)'], ['test_brak_srodkow', 'self.assertFalse(self.konto.wyplac_srodki(100.01))\nself.assertEqual(self.konto.saldo, 100)']], { setup: "self.konto = KontoBankowe('Ola', 100)" }) }, T('Wynik metody + stan obiektu w każdym teście.', 'The method’s result + the object’s state in every test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Konto ma saldo 100. Po <code>wplac_srodki(25)</code> jakie powinno być saldo?', 'The account has a balance of 100. After <code>wplac_srodki(25)</code> what should the balance be?'), ['125', '100', '25', '75'], T('Wpłata zwiększa saldo: 100 + 25.', 'A deposit raises the balance: 100 + 25.')),
        FILL(1, T('Uzupełnij test metody <code>zwieksz_licznik</code>.', 'Complete the test of <code>zwieksz_licznik</code>.'), { 'licznik.py': LICZNIK, 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_trzy_razy', 'l = Licznik()\nfor _ in range(3):\n    l.___()\nself.assertEqual(l.wartosc, ___)']]) }, ['zwieksz_licznik', '3'], T('Trzy wywołania z krokiem 1 → 3.', 'Three calls with step 1 → 3.')),
        RES(1, { 'konto.py': KONTO, 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_wplata', "k = KontoBankowe('Ola')\nk.wplac_srodki(40)\nself.assertEqual(k.saldo, 40)"], ['test_wyplata', "k = KontoBankowe('Ola', 40)\nk.wyplac_srodki(15)\nself.assertEqual(k.saldo, 15)"], ['test_historia', "k = KontoBankowe('Ola')\nk.wplac_srodki(40)\nself.assertEqual(len(k.historia), 1)"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('40 − 15 = 25, nie 15.', '40 − 15 = 25, not 15.')),
        QZ(1, T('Metoda <code>zwieksz_licznik()</code> nic nie zwraca. Co sprawdza test?', '<code>zwieksz_licznik()</code> returns nothing. What does the test check?'), [T('Pole wartosc po wywołaniu', 'The wartosc field after the call'), T('Wartość zwróconą przez metodę', 'The value returned by the method'), T('Nic się nie da sprawdzić', 'Nothing can be checked'), T('Czy metoda istnieje', 'Whether the method exists')], T('Gdy metoda zmienia stan, sprawdzamy stan (pola) obiektu po jej wywołaniu.', 'When a method changes state, we check the object’s state (fields) after the call.')),
        BUG(1, { 'licznik.py': LICZNIK, 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_krok_5', 'l = Licznik(krok=5)\nl.zwieksz_licznik()\nl.zwieksz_licznik()\nself.assertEqual(l.wartosc, 2)']]) }, 'l.wartosc, 2', '        self.assertEqual(l.wartosc, 10)', T('Krok wynosi 5: dwa wywołania dają 10. Test zakłada krok 1.', 'The step is 5: two calls give 10. The test assumes step 1.'), { noerr: true }),
        WHICH(2, { 'konto.py': KONTO.replace('        if kwota <= 0:\n            return False\n        self.saldo += kwota', '        self.saldo += kwota\n        if kwota <= 0:\n            return False'), 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_ujemna_zwraca_false', "k = KontoBankowe('Ola', 100)\nself.assertFalse(k.wplac_srodki(-30))"], ['test_ujemna_nie_zmienia_salda', "k = KontoBankowe('Ola', 100)\nk.wplac_srodki(-30)\nself.assertEqual(k.saldo, 100)"], ['test_dodatnia', "k = KontoBankowe('Ola', 100)\nk.wplac_srodki(30)\nself.assertEqual(k.saldo, 130)"]]) }, ['test_ujemna_nie_zmienia_salda', 'test_ujemna_zwraca_false', 'test_dodatnia', '—'], T('Metoda zwraca False, ale wcześniej zmieniła saldo – wykryje to tylko test sprawdzający stan.', 'The method returns False but changed the balance before – only the state test catches it.')),
        QZ(2, T('Który przypadek wypłaty jest <b>wartością brzegową</b>?', 'Which withdrawal case is a <b>boundary value</b>?'), [T('Wypłata dokładnie całego salda', 'Withdrawing exactly the whole balance'), T('Wypłata połowy salda', 'Withdrawing half the balance'), T('Wypłata 1 zł z 1000 zł', 'Withdrawing 1 from 1000'), T('Wpłata 1000 zł', 'Depositing 1000')], T('Warunek <code>kwota &gt; saldo</code> – granica to kwota == saldo (ma się udać) i saldo + grosz (ma się nie udać).', 'The condition <code>kwota &gt; saldo</code> – the limit is amount == balance (must succeed) and balance + 1 grosz (must fail).')),
        FILL(2, T('Uzupełnij test zerowania licznika.', 'Complete the test of resetting the counter.'), { 'licznik.py': LICZNIK, 'test_licznik.py': OT('from licznik import Licznik', 'TestLicznik', [['test_zeruj', 'l = Licznik(start=8)\nl.zwieksz_licznik()\nl.___()\nself.assertEqual(l.wartosc, ___)']]) }, ['zeruj', '0'], T('Po <code>zeruj()</code> wartość to 0.', 'After <code>zeruj()</code> the value is 0.')),
        TESTS(2, T('Napisz testy metody <code>wplac_srodki</code>: poprawna wpłata (saldo, wynik, historia) oraz wpłata ujemna i zero (nic się nie zmienia).', 'Write tests of <code>wplac_srodki</code>: a valid deposit (balance, result, history) and a negative and zero deposit (nothing changes).'),
          { 'konto.py': KONTO }, 'test_konto.py', 'import unittest\nfrom konto import KontoBankowe\n',
          OT('from konto import KontoBankowe', 'TestWplata', [['test_poprawna_wplata', "self.assertTrue(self.k.wplac_srodki(50))\nself.assertEqual(self.k.saldo, 150)\nself.assertEqual(self.k.historia, [('wpłata', 50)])"], ['test_ujemna_wplata', 'self.assertFalse(self.k.wplac_srodki(-50))\nself.assertEqual(self.k.saldo, 100)\nself.assertEqual(self.k.historia, [])'], ['test_zerowa_wplata', 'self.assertFalse(self.k.wplac_srodki(0))\nself.assertEqual(self.k.saldo, 100)']], { setup: "self.k = KontoBankowe('Ola', 100)", main: false }),
          [[T('akceptuje 0', 'accepts 0'), 'if kwota <= 0:', 'if kwota < 0:'], [T('zmienia saldo przed sprawdzeniem', 'changes the balance before checking'), '        if kwota <= 0:\n            return False\n        self.saldo += kwota', '        self.saldo += kwota\n        if kwota <= 0:\n            return False'], [T('nie zapisuje historii', 'does not record history'), "        self.historia.append(('wpłata', kwota))\n", ''], [T('zwraca None zamiast True', 'returns None instead of True'), "        self.historia.append(('wpłata', kwota))\n        return True", "        self.historia.append(('wpłata', kwota))"]],
          T('Dla każdego przypadku: wynik metody, saldo i historia.', 'For each case: the method result, the balance and the history.'), { min: 3 }),
        TESTS(2, T('Napisz testy metody <code>wyplac_srodki</code>: zwykła wypłata, cały stan konta (granica) i o grosz za dużo.', 'Write tests of <code>wyplac_srodki</code>: a normal withdrawal, the whole balance (limit) and one grosz too much.'),
          { 'konto.py': KONTO }, 'test_konto.py', 'import unittest\nfrom konto import KontoBankowe\n',
          OT('from konto import KontoBankowe', 'TestWyplata', [['test_zwykla', 'self.assertTrue(self.k.wyplac_srodki(30))\nself.assertEqual(self.k.saldo, 70)'], ['test_cale_saldo', 'self.assertTrue(self.k.wyplac_srodki(100))\nself.assertEqual(self.k.saldo, 0)'], ['test_o_grosz_za_duzo', 'self.assertFalse(self.k.wyplac_srodki(100.01))\nself.assertEqual(self.k.saldo, 100)']], { setup: "self.k = KontoBankowe('Ola', 100)", main: false }),
          [[T('nie można wypłacić całego salda', 'cannot withdraw the whole balance'), 'kwota > self.saldo', 'kwota >= self.saldo'], [T('pozwala na debet', 'allows overdraft'), 'kwota <= 0 or kwota > self.saldo', 'kwota <= 0'], [T('dodaje zamiast odejmować', 'adds instead of subtracting'), 'self.saldo -= kwota', 'self.saldo += kwota'], [T('zmienia saldo nawet przy odmowie', 'changes the balance even when refusing'), '        if kwota <= 0 or kwota > self.saldo:\n            return False\n        self.saldo -= kwota', '        self.saldo -= kwota\n        if kwota <= 0 or kwota > self.saldo + kwota:\n            self.saldo += 0\n            return False']],
          T('30 z 100 → 70; 100 z 100 → 0 (True); 100.01 → False i saldo 100.', '30 from 100 → 70; 100 from 100 → 0 (True); 100.01 → False and balance 100.'), { min: 3 }),
        QZ(3, T('Test robi trzy wpłaty i sprawdza tylko końcowe saldo. Czego nie wykryje?', 'A test makes three deposits and checks only the final balance. What will it miss?'), [T('Błędu w historii operacji (np. zapisywania tylko ostatniej)', 'A bug in the operation history (e.g. recording only the last one)'), T('Błędnego sumowania', 'Wrong summing'), T('Zwiększania salda', 'Raising the balance'), T('Niczego', 'Nothing')], T('Sprawdzaj wszystkie pola, które metoda ma zmieniać – nie tylko najbardziej oczywiste.', 'Check every field the method should change – not only the most obvious one.')),
        BUG(3, { 'konto.py': KONTO, 'test_konto.py': OT('from konto import KontoBankowe', 'TestKonto', [['test_historia_dwoch_operacji', "k = KontoBankowe('Ola')\nk.wplac_srodki(100)\nk.wyplac_srodki(40)\nself.assertEqual(k.historia, [('wypłata', 40), ('wpłata', 100)])"]]) }, "self.assertEqual(k.historia", "        self.assertEqual(k.historia, [('wpłata', 100), ('wypłata', 40)])", T('Historia jest w kolejności operacji: najpierw wpłata, potem wypłata.', 'The history is in operation order: the deposit first, then the withdrawal.'), { noerr: true }),
        IMPL(3, T('Testy opisują metodę <code>przelew(cel, kwota)</code> klasy <code>KontoBankowe</code>: przenosi środki na inne konto (False, gdy brak środków – wtedy żadne saldo się nie zmienia). Dopisz ją.', 'The tests describe <code>przelew(cel, kwota)</code> of <code>KontoBankowe</code>: it moves money to another account (False when funds are missing – then no balance changes). Add it.'),
          { 'test_konto.py': OT('from konto import KontoBankowe', 'TestPrzelew', [['test_przelew', 'self.assertTrue(self.a.przelew(self.b, 30))\nself.assertEqual((self.a.saldo, self.b.saldo), (70, 30))'], ['test_brak_srodkow', 'self.assertFalse(self.a.przelew(self.b, 500))\nself.assertEqual((self.a.saldo, self.b.saldo), (100, 0))'], ['test_ujemna_kwota', 'self.assertFalse(self.a.przelew(self.b, -10))\nself.assertEqual((self.a.saldo, self.b.saldo), (100, 0))']], { setup: "self.a = KontoBankowe('Ola', 100)\nself.b = KontoBankowe('Ala')" }) }, 'konto.py', KONTO + '\n    def przelew(self, cel, kwota):\n        pass\n', KONTO + '\n    def przelew(self, cel, kwota):\n        if not self.wyplac_srodki(kwota):\n            return False\n        cel.wplac_srodki(kwota)\n        return True\n',
          T('Wykorzystaj istniejące metody: najpierw <code>wyplac_srodki</code> (sprawdza środki i kwotę), potem <code>cel.wplac_srodki</code>.', 'Reuse the existing methods: first <code>wyplac_srodki</code> (checks funds and amount), then <code>cel.wplac_srodki</code>.')),
      ],
    },
    {
      id: 'py-haslo-obiekt', title: T('ZmienHaslo i blokada konta', 'Changing the password and locking the account'),
      theory: T(`<p>Obiekt użytkownika pamięta stan: liczbę błędnych prób logowania i to, czy konto jest zablokowane. Test sprawdza <b>sekwencję</b> działań i stan po niej.</p>
${PRE(UZYTK)}
${TABLE(['scenariusz', 'oczekiwane'], [
  ['zmiana z poprawnym starym hasłem, nowe ≥ 8 znaków', 'True; logowanie nowym działa, starym – nie'],
  ['złe stare hasło', 'False; logowanie starym nadal działa'],
  ['nowe za krótkie / takie samo jak stare', 'False'],
  ['2 błędne logowania', 'nie zablokowany, bledne_proby == 2'],
  ['3 błędne logowania', 'zablokowany; nawet dobre hasło nie wpuszcza'],
  ['poprawne logowanie po 2 błędach', 'licznik prób wraca do 0'],
])}
${TIP('Sprawdzenie „czy hasło się zmieniło” najlepiej zrobić przez zachowanie: <code>assertTrue(u.zaloguj(nowe))</code> i <code>assertFalse(u.zaloguj(stare))</code>.')}`,
      `<p>A user object remembers state: the number of failed login attempts and whether the account is locked. A test checks a <b>sequence</b> of actions and the state after it.</p>
${PRE(UZYTK)}
${TABLE(['scenario', 'expected'], [
  ['change with the correct old password, new ≥ 8 chars', 'True; logging in with the new one works, with the old one – not'],
  ['wrong old password', 'False; logging in with the old one still works'],
  ['new too short / same as the old', 'False'],
  ['2 failed logins', 'not locked, bledne_proby == 2'],
  ['3 failed logins', 'locked; even the right password does not let you in'],
  ['a correct login after 2 failures', 'the attempt counter goes back to 0'],
])}
${TIP('Check “did the password change” through behaviour: <code>assertTrue(u.zaloguj(nowe))</code> and <code>assertFalse(u.zaloguj(stare))</code>.')}`),
      ex: [
        EX({ 'uzytkownik.py': UZYTK, 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestUzytkownik', [['test_zmiana_hasla', "self.assertTrue(self.u.zmien_haslo('Kapibara1', 'NoweHaslo7'))\nself.assertTrue(self.u.zaloguj('NoweHaslo7'))"], ['test_zle_stare_haslo', "self.assertFalse(self.u.zmien_haslo('zle', 'NoweHaslo7'))\nself.assertTrue(self.u.zaloguj('Kapibara1'))"], ['test_blokada_po_trzech_bledach', "for _ in range(3):\n    self.u.zaloguj('zle')\nself.assertTrue(self.u.zablokowany)\nself.assertFalse(self.u.zaloguj('Kapibara1'))"]], { setup: "self.u = Uzytkownik('kapi', 'Kapibara1')" }) }, T('Zmiana hasła i blokada sprawdzane przez zachowanie obiektu.', 'Changing the password and locking checked through the object’s behaviour.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jak najlepiej sprawdzić, że <code>zmien_haslo</code> naprawdę zmieniła hasło?', 'How do you best check that <code>zmien_haslo</code> really changed the password?'), [T('Zalogować się nowym hasłem (True) i starym (False)', 'Log in with the new password (True) and the old one (False)'), T('Sprawdzić tylko, że metoda zwróciła True', 'Only check that the method returned True'), T('Wypisać hasło print()', 'Print the password'), T('Sprawdzić długość hasła', 'Check the password length')], T('Zachowanie obiektu jest najlepszym dowodem – i nie zależy od tego, jak hasło jest przechowywane.', 'The object’s behaviour is the best proof – and it does not depend on how the password is stored.')),
        FILL(1, T('Uzupełnij test blokady konta po 3 błędach.', 'Complete the test of locking after 3 failures.'), { 'uzytkownik.py': UZYTK, 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestBlokada', [['test_trzy_bledy', "u = Uzytkownik('kapi', 'Kapibara1')\nfor _ in range(___):\n    u.zaloguj('zle')\nself.___(u.zablokowany)"]]) }, ['3', 'assertTrue'], T('Trzy błędne próby → <code>zablokowany</code> jest True.', 'Three failed attempts → <code>zablokowany</code> is True.')),
        RES(1, { 'uzytkownik.py': UZYTK, 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestUzytkownik', [['test_dobre_haslo', "u = Uzytkownik('kapi', 'Kapibara1')\nself.assertTrue(u.zaloguj('Kapibara1'))"], ['test_dwa_bledy', "u = Uzytkownik('kapi', 'Kapibara1')\nu.zaloguj('x')\nu.zaloguj('y')\nself.assertTrue(u.zablokowany)"], ['test_licznik', "u = Uzytkownik('kapi', 'Kapibara1')\nu.zaloguj('x')\nself.assertEqual(u.bledne_proby, 1)"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Blokada następuje dopiero po 3 błędach – po 2 konto nie jest zablokowane.', 'The lock happens only after 3 failures – after 2 the account is not locked.')),
        QZ(1, T('Nowe hasło „kapi” (4 znaki). Co powinno zwrócić <code>zmien_haslo("Kapibara1", "kapi")</code>?', 'New password “kapi” (4 chars). What should <code>zmien_haslo("Kapibara1", "kapi")</code> return?'), ['False', 'True', 'None', T('Wyjątek', 'An exception')], T('Nowe hasło musi mieć co najmniej 8 znaków.', 'The new password must have at least 8 characters.')),
        BUG(1, { 'uzytkownik.py': UZYTK, 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestZmianaHasla', [['test_zmiana', "u = Uzytkownik('kapi', 'Kapibara1')\nu.zmien_haslo('Kapibara1', 'NoweHaslo7')\nself.assertTrue(u.zaloguj('Kapibara1'))"]]) }, "u.zaloguj('Kapibara1')", "        self.assertTrue(u.zaloguj('NoweHaslo7'))", T('Po zmianie trzeba logować się NOWYM hasłem.', 'After the change you log in with the NEW password.'), { noerr: true }),
        WHICH(2, { 'uzytkownik.py': UZYTK.replace('            self.bledne_proby = 0\n            return True', '            return True'), 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestUzytkownik', [['test_reset_licznika', "u = Uzytkownik('kapi', 'Kapibara1')\nu.zaloguj('x')\nu.zaloguj('x')\nu.zaloguj('Kapibara1')\nself.assertEqual(u.bledne_proby, 0)"], ['test_blokada', "u = Uzytkownik('kapi', 'Kapibara1')\nfor _ in range(3):\n    u.zaloguj('x')\nself.assertTrue(u.zablokowany)"], ['test_dobre', "u = Uzytkownik('kapi', 'Kapibara1')\nself.assertTrue(u.zaloguj('Kapibara1'))"]]) }, ['test_reset_licznika', 'test_blokada', 'test_dobre', '—'], T('Brak zerowania licznika po udanym logowaniu – wykryje to tylko test resetu.', 'The counter is not reset after a successful login – only the reset test catches it.')),
        QZ(2, T('Który test sprawdzi, że <b>zablokowane</b> konto nie wpuszcza nawet z dobrym hasłem?', 'Which test checks that a <b>locked</b> account does not let you in even with the right password?'), [T('3× złe hasło, potem assertFalse(zaloguj(dobre))', '3× wrong password, then assertFalse(zaloguj(good))'), T('assertTrue(zaloguj(dobre))', 'assertTrue(zaloguj(good))'), T('2× złe hasło, potem assertFalse(zaloguj(dobre))', '2× wrong password, then assertFalse(zaloguj(good))'), T('assertFalse(zablokowany)', 'assertFalse(zablokowany)')], T('Najpierw doprowadź obiekt do stanu „zablokowany” (Arrange), potem spróbuj się zalogować (Act).', 'First bring the object to the “locked” state (Arrange), then try to log in (Act).')),
        FILL(2, T('Uzupełnij test: nowe hasło takie samo jak stare jest odrzucane.', 'Complete the test: a new password equal to the old one is rejected.'), { 'uzytkownik.py': UZYTK, 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestZmianaHasla', [['test_to_samo_haslo', "u = Uzytkownik('kapi', 'Kapibara1')\nself.___(u.zmien_haslo('Kapibara1', '___'))"]]) }, ['assertFalse', 'Kapibara1'], T('Nowe == stare → <code>False</code>.', 'New == old → <code>False</code>.')),
        TESTS(2, T('Napisz testy metody <code>zmien_haslo</code>: udana zmiana (sprawdź logowanie nowym i starym), złe stare hasło, za krótkie nowe i nowe równe staremu.', 'Write tests of <code>zmien_haslo</code>: a successful change (check logging in with new and old), wrong old password, a too short new one and new equal to old.'),
          { 'uzytkownik.py': UZYTK }, 'test_uzytkownik.py', 'import unittest\nfrom uzytkownik import Uzytkownik\n',
          OT('from uzytkownik import Uzytkownik', 'TestZmienHaslo', [['test_udana_zmiana', "self.assertTrue(self.u.zmien_haslo('Kapibara1', 'NoweHaslo7'))\nself.assertTrue(self.u.zaloguj('NoweHaslo7'))\nself.assertFalse(self.u.zaloguj('Kapibara1'))"], ['test_zle_stare', "self.assertFalse(self.u.zmien_haslo('zle', 'NoweHaslo7'))\nself.assertTrue(self.u.zaloguj('Kapibara1'))"], ['test_za_krotkie', "self.assertFalse(self.u.zmien_haslo('Kapibara1', 'Krotki7'))"], ['test_to_samo', "self.assertFalse(self.u.zmien_haslo('Kapibara1', 'Kapibara1'))"]], { setup: "self.u = Uzytkownik('kapi', 'Kapibara1')", main: false }),
          [[T('nie sprawdza starego hasła', 'does not check the old password'), 'stare != self._haslo or ', ''], [T('nie sprawdza długości', 'does not check the length'), 'len(nowe) < 8 or ', ''], [T('pozwala na to samo hasło', 'allows the same password'), ' or nowe == stare', ''], [T('nie zapisuje nowego hasła', 'does not store the new password'), '        self._haslo = nowe\n', ''], [T('długość minimum 7', 'minimum length 7'), 'len(nowe) < 8', 'len(nowe) < 7']],
          T('Każdy warunek osobno, a przy „za krótkim” użyj hasła 7-znakowego (granica!).', 'Each condition separately, and for “too short” use a 7-char password (the limit!).'), { min: 4 }),
        TESTS(2, T('Napisz testy blokady konta: po 2 błędach brak blokady, po 3 – blokada i dobre hasło nie wpuszcza, a udane logowanie zeruje licznik.', 'Write lock tests: after 2 failures no lock, after 3 – locked and the right password does not let you in, and a successful login resets the counter.'),
          { 'uzytkownik.py': UZYTK }, 'test_uzytkownik.py', 'import unittest\nfrom uzytkownik import Uzytkownik\n',
          OT('from uzytkownik import Uzytkownik', 'TestBlokada', [['test_dwa_bledy_bez_blokady', "for _ in range(2):\n    self.u.zaloguj('zle')\nself.assertFalse(self.u.zablokowany)\nself.assertEqual(self.u.bledne_proby, 2)"], ['test_trzy_bledy_blokada', "for _ in range(3):\n    self.u.zaloguj('zle')\nself.assertTrue(self.u.zablokowany)\nself.assertFalse(self.u.zaloguj('Kapibara1'))"], ['test_reset_licznika', "self.u.zaloguj('zle')\nself.u.zaloguj('zle')\nself.u.zaloguj('Kapibara1')\nself.assertEqual(self.u.bledne_proby, 0)"]], { setup: "self.u = Uzytkownik('kapi', 'Kapibara1')", main: false }),
          [[T('blokada po 2 błędach', 'locks after 2 failures'), '>= 3', '>= 2'], [T('blokada po 4 błędach', 'locks after 4 failures'), '>= 3', '>= 4'], [T('zablokowany wpuszcza z dobrym hasłem', 'a locked account lets you in with the right password'), '        if self.zablokowany:\n            return False\n', ''], [T('brak zerowania licznika', 'no counter reset'), '            self.bledne_proby = 0\n            return True', '            return True']],
          T('Trzy testy z tabeli w teorii – sprawdzaj pola <code>zablokowany</code> i <code>bledne_proby</code>.', 'Three tests from the theory table – check the <code>zablokowany</code> and <code>bledne_proby</code> fields.'), { min: 3 }),
        QZ(3, T('Po 3 błędnych próbach konto się blokuje. Czy test „po 2 błędach NIE jest zablokowane” jest potrzebny, skoro jest test „po 3 jest”?', 'After 3 failures the account locks. Is the test “after 2 failures it is NOT locked” needed when there is a test “after 3 it is”?'), [T('Tak – to druga strona granicy; wykryje blokadę po 2 albo po 1 błędzie', 'Yes – it is the other side of the limit; it catches locking after 2 or after 1 failure'), T('Nie – wystarczy jeden test', 'No – one test is enough'), T('Tylko w pytest', 'Only in pytest'), T('Nie – to duplikat', 'No – it is a duplicate')], T('Wartości brzegowe działają też dla liczników zdarzeń: 2 (jeszcze nie) i 3 (już tak).', 'Boundary values work for event counters too: 2 (not yet) and 3 (already).')),
        BUG(3, { 'uzytkownik.py': UZYTK, 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestBlokada', [['test_blokada', "u = Uzytkownik('kapi', 'Kapibara1')\nfor _ in range(3):\n    u.zaloguj('Kapibara1')\nself.assertTrue(u.zablokowany)"]]) }, "u.zaloguj('Kapibara1')", "            u.zaloguj('zle')", T('W pętli test loguje się POPRAWNYM hasłem – konto nie może się zablokować. Arrange musi użyć złego hasła.', 'In the loop the test logs in with the CORRECT password – the account cannot lock. Arrange must use a wrong password.'), { noerr: true }),
        IMPL(3, T('Testy opisują metodę <code>odblokuj(kod)</code>: kod „KAPI-123” odblokowuje konto i zeruje licznik; zły kod nic nie zmienia. Dopisz ją do <code>Uzytkownik</code>.', 'The tests describe <code>odblokuj(kod)</code>: the code “KAPI-123” unlocks the account and resets the counter; a wrong code changes nothing. Add it to <code>Uzytkownik</code>.'),
          { 'test_uzytkownik.py': OT('from uzytkownik import Uzytkownik', 'TestOdblokuj', [['test_dobry_kod', "self.assertTrue(self.u.odblokuj('KAPI-123'))\nself.assertFalse(self.u.zablokowany)\nself.assertEqual(self.u.bledne_proby, 0)\nself.assertTrue(self.u.zaloguj('Kapibara1'))"], ['test_zly_kod', "self.assertFalse(self.u.odblokuj('1234'))\nself.assertTrue(self.u.zablokowany)"]], { setup: "self.u = Uzytkownik('kapi', 'Kapibara1')\nfor _ in range(3):\n    self.u.zaloguj('zle')" }) }, 'uzytkownik.py', UZYTK + '\n    def odblokuj(self, kod):\n        pass\n', UZYTK + "\n    def odblokuj(self, kod):\n        if kod != 'KAPI-123':\n            return False\n        self.zablokowany = False\n        self.bledne_proby = 0\n        return True\n",
          T('Przy złym kodzie zwróć False; przy dobrym ustaw <code>zablokowany = False</code>, <code>bledne_proby = 0</code> i zwróć True.', 'With a wrong code return False; with the right one set <code>zablokowany = False</code>, <code>bledne_proby = 0</code> and return True.')),
      ],
    },
  ],
});
