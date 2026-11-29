// Dział 9: Stan obiektów (OOP)
const KONTO = NSC('Bank', c`public class KontoBankowe
{
    public string Wlasciciel { get; }
    public decimal Saldo { get; private set; }
    public int LiczbaOperacji { get; private set; }

    public KontoBankowe(string wlasciciel, decimal saldoPoczatkowe = 0)
    {
        Wlasciciel = wlasciciel;
        Saldo = saldoPoczatkowe;
    }

    public bool WplacSrodki(decimal kwota)
    {
        if (kwota <= 0)
        {
            return false;
        }
        Saldo += kwota;
        LiczbaOperacji++;
        return true;
    }

    public bool WyplacSrodki(decimal kwota)
    {
        if (kwota <= 0 || kwota > Saldo)
        {
            return false;
        }
        Saldo -= kwota;
        LiczbaOperacji++;
        return true;
    }
}`);
const LICZNIK = NSC('Liczniki', c`public class Licznik
{
    public int Wartosc { get; private set; }
    public int Maksimum { get; }

    public Licznik(int maksimum)
    {
        Maksimum = maksimum;
    }

    public void ZwiekszLicznik()
    {
        if (Wartosc < Maksimum)
        {
            Wartosc++;
        }
    }

    public void Resetuj()
    {
        Wartosc = 0;
    }
}`);
const UZYT = NSC('Logowanie', c`public class Uzytkownik
{
    private string haslo;
    public string Login { get; }
    public int NieudaneProby { get; private set; }
    public bool Zablokowany => NieudaneProby >= 3;

    public Uzytkownik(string login, string haslo)
    {
        Login = login;
        this.haslo = haslo;
    }

    public bool Zaloguj(string podane)
    {
        if (Zablokowany)
        {
            return false;
        }
        if (podane == haslo)
        {
            NieudaneProby = 0;
            return true;
        }
        NieudaneProby++;
        return false;
    }

    public bool ZmienHaslo(string stare, string nowe)
    {
        if (stare != haslo || nowe.Length < 8 || nowe == stare)
        {
            return false;
        }
        haslo = nowe;
        return true;
    }
}`);
const KB = (tests, o, src) => ({ 'KontoBankowe.cs': src || KONTO, 'KontoBankoweTests.cs': MST('Bank', 'KontoBankoweTests', tests, o) });
const LI = (tests, o, src) => ({ 'Licznik.cs': src || LICZNIK, 'LicznikTests.cs': MST('Liczniki', 'LicznikTests', tests, o) });
const UZ = (tests, o, src) => ({ 'Uzytkownik.cs': src || UZYT, 'UzytkownikTests.cs': MST('Logowanie', 'UzytkownikTests', tests, o) });
const UZ_INIT = { fields: 'private Uzytkownik kapi;', init: 'kapi = new Uzytkownik("kapi", "Pomarancza1");' };

CH({
  id: 'obiekty',
  icon: { strazak: '🚒', fotograf: '📸', nauczyciel: '🎒' },
  name: { neutral: T('Stan obiektów (OOP)', 'Object state (OOP)'), strazak: T('Wóz bojowy i jego stan', 'The fire engine and its state'), fotograf: T('Aparat i jego ustawienia', 'The camera and its settings'), nauczyciel: T('Konto ucznia w e-dzienniku', 'A student account in the e-register') },
  topic: T('stan po konstruktorze, metody zmieniające pola (WplacSrodki, ZwiekszLicznik, ZmienHaslo), wartości zwracane i niezmieniony stan przy błędzie', 'state after the constructor, methods changing fields (WplacSrodki, ZwiekszLicznik, ZmienHaslo), return values and unchanged state on error'),
  outcomes: T('Testuje klasy: stan obiektu po utworzeniu i po wywołaniu metod, a także to, że błędna operacja nie zmienia stanu.', 'Tests classes: the object state after creation and after method calls, and that an invalid operation leaves the state unchanged.'),
  lessons: [
    {
      id: 'cs-konstruktor', title: T('Stan po utworzeniu obiektu', 'State after creating an object'),
      theory: T(`<p>Pierwszy test klasy sprawdza, czy <b>konstruktor</b> poprawnie ustawił właściwości. To krótkie testy, ale wyłapują pomyłki typu „zapomniałem przypisać pole”.</p>
${PRE(KONTO)}
${PRE(MST('Bank', 'KontoBankoweTests', [['Konstruktor_ZImieniem_UstawiaWlasciciela', 'var konto = new KontoBankowe("Kapi");\nAssert.AreEqual("Kapi", konto.Wlasciciel);'], ['Konstruktor_BezSalda_SaldoZero', 'var konto = new KontoBankowe("Kapi");\nAssert.AreEqual(0m, konto.Saldo);'], ['Konstruktor_ZSaldem100_Saldo100', 'var konto = new KontoBankowe("Kapi", 100m);\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);']]))}
${TABLE(['element', 'co testujesz'], [
  ['parametry konstruktora', 'czy trafiły do właściwości (<code>Wlasciciel</code>, <code>Saldo</code>)'],
  ['parametr domyślny (<code>= 0</code>)', 'wersję bez tego argumentu'],
  ['pola bez parametru', 'wartość początkową (<code>LiczbaOperacji == 0</code>)'],
])}
${TIP('<code>private set</code> oznacza, że test może odczytać <code>Saldo</code>, ale nie może go zmienić – stan zmienia się tylko przez metody klasy.')}`,
      `<p>The first test of a class checks whether the <b>constructor</b> set the properties correctly. These are short tests, but they catch mistakes like “I forgot to assign the field”.</p>
${PRE(KONTO)}
${PRE(MST('Bank', 'KontoBankoweTests', [['Konstruktor_ZImieniem_UstawiaWlasciciela', 'var konto = new KontoBankowe("Kapi");\nAssert.AreEqual("Kapi", konto.Wlasciciel);'], ['Konstruktor_BezSalda_SaldoZero', 'var konto = new KontoBankowe("Kapi");\nAssert.AreEqual(0m, konto.Saldo);'], ['Konstruktor_ZSaldem100_Saldo100', 'var konto = new KontoBankowe("Kapi", 100m);\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);']]))}
${TABLE(['element', 'what you test'], [
  ['constructor parameters', 'whether they reached the properties (<code>Wlasciciel</code>, <code>Saldo</code>)'],
  ['a default parameter (<code>= 0</code>)', 'the version without that argument'],
  ['fields without a parameter', 'the initial value (<code>LiczbaOperacji == 0</code>)'],
])}
${TIP('<code>private set</code> means the test can read <code>Saldo</code> but cannot change it – the state changes only through the class methods.')}`),
      ex: [
        EX(KB([['Konstruktor_ZImieniem_UstawiaWlasciciela', 'var konto = new KontoBankowe("Kapi");\nAssert.AreEqual("Kapi", konto.Wlasciciel);'], ['Konstruktor_BezSalda_SaldoZero', 'var konto = new KontoBankowe("Kapi");\nAssert.AreEqual(0m, konto.Saldo);'], ['Konstruktor_ZSaldem100_Saldo100', 'var konto = new KontoBankowe("Kapi", 100m);\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);']]), T('Trzy testy stanu początkowego obiektu.', 'Three tests of the initial object state.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jakie saldo ma <code>new KontoBankowe("Kapi")</code>?', 'What balance does <code>new KontoBankowe("Kapi")</code> have?'), ['0', '100', 'null', T('nie da się utworzyć', 'it cannot be created')], T('Parametr <code>saldoPoczatkowe</code> ma wartość domyślną 0.', 'The <code>saldoPoczatkowe</code> parameter defaults to 0.')),
        QZ(1, T('Co oznacza <code>public decimal Saldo { get; private set; }</code>?', 'What does <code>public decimal Saldo { get; private set; }</code> mean?'), [T('każdy może odczytać, zmienić może tylko sama klasa', 'anyone can read it, only the class itself can change it'), T('nikt nie może odczytać', 'nobody can read it'), T('test może ustawić saldo', 'the test can set the balance'), T('saldo jest stałą', 'the balance is a constant')], T('Odczyt publiczny, zapis prywatny – zmiany tylko przez metody.', 'Public read, private write – changes only through methods.')),
        QZ(1, T('Który test sprawdza stan <b>po konstruktorze</b>?', 'Which test checks the state <b>after the constructor</b>?'), ['Assert.AreEqual("Kapi", new KontoBankowe("Kapi").Wlasciciel);', 'Assert.IsTrue(konto.WplacSrodki(10m));', 'Assert.IsFalse(konto.WyplacSrodki(1000m));', 'Assert.AreEqual(2, konto.LiczbaOperacji);'], T('Tylko pierwszy nie wywołuje żadnej metody po utworzeniu obiektu.', 'Only the first calls no method after creating the object.')),
        FILL(1, T('Uzupełnij oczekiwanego właściciela.', 'Complete the expected owner.'), KB([['Konstruktor_Wlasciciel', 'var konto = new KontoBankowe("Ola", 50m);\nAssert.AreEqual(___, konto.Wlasciciel);']]), [['"Ola"']], T('Konstruktor zapisuje przekazane imię: <code>"Ola"</code>.', 'The constructor stores the given name: <code>"Ola"</code>.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę operacji nowego konta.', 'Complete the expected operation count of a new account.'), KB([['Konstruktor_LiczbaOperacji', 'var konto = new KontoBankowe("Ola", 50m);\nAssert.AreEqual(___, konto.LiczbaOperacji);']]), ['0'], T('Nowe konto nie ma jeszcze żadnej operacji – 0.', 'A new account has no operations yet – 0.')),
        RES(2, KB([['Saldo_Domyslne', 'Assert.AreEqual(0m, new KontoBankowe("A").Saldo);'], ['Saldo_Podane', 'Assert.AreEqual(250m, new KontoBankowe("A", 250m).Saldo);'], ['Wlasciciel_Wielkosc', 'Assert.AreEqual("kapi", new KontoBankowe("Kapi").Wlasciciel);'], ['Operacje_Zero', 'Assert.AreEqual(0, new KontoBankowe("A", 9m).LiczbaOperacji);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('"Kapi" ≠ "kapi" – wielkość liter ma znaczenie.', '"Kapi" ≠ "kapi" – letter case matters.')),
        WHICH(2, LI([['Nowy_Wartosc0', 'Assert.AreEqual(0, new Licznik(5).Wartosc);'], ['Nowy_Maksimum', 'Assert.AreEqual(5, new Licznik(5).Maksimum);'], ['Nowy_Wartosc1', 'Assert.AreEqual(1, new Licznik(1).Wartosc);']]), ['Nowy_Wartosc1', 'Nowy_Maksimum', '—', 'Nowy_Maksimum, Nowy_Wartosc1'], T('Konstruktor ustawia tylko <code>Maksimum</code>. <code>Wartosc</code> startuje od 0.', 'The constructor sets only <code>Maksimum</code>. <code>Wartosc</code> starts at 0.')),
        BUG(2, KB([['Konstruktor_Saldo100', 'Assert.AreEqual(100m, new KontoBankowe("Kapi", 100m).Saldo);'], ['Konstruktor_Wlasciciel', 'Assert.AreEqual("Kapi", new KontoBankowe("Kapi", 100m).Wlasciciel);']], {}, KONTO.replace('Saldo = saldoPoczatkowe;', 'Saldo = 0;')), 'Saldo = 0;', 'Saldo = saldoPoczatkowe;', T('Konstruktor ignoruje parametr <code>saldoPoczatkowe</code> – trzeba go przypisać do <code>Saldo</code>.', 'The constructor ignores <code>saldoPoczatkowe</code> – it must be assigned to <code>Saldo</code>.'), { file: 'KontoBankowe.cs', noerr: true }),
        TESTS(2, T('Napisz testy konstruktora <code>KontoBankowe</code>: właściciel, saldo podane i saldo domyślne.', 'Write <code>KontoBankowe</code> constructor tests: the owner, a given balance and the default balance.'),
          { 'KontoBankowe.cs': KONTO }, 'KontoBankoweTests.cs', MST('Bank', 'KontoBankoweTests', []),
          MST('Bank', 'KontoBankoweTests', [['Konstruktor_Wlasciciel', 'Assert.AreEqual("Kapi", new KontoBankowe("Kapi", 100m).Wlasciciel);'], ['Konstruktor_SaldoPodane', 'Assert.AreEqual(100m, new KontoBankowe("Kapi", 100m).Saldo);'], ['Konstruktor_SaldoDomyslne', 'Assert.AreEqual(0m, new KontoBankowe("Kapi").Saldo);']]),
          [[T('nie zapisuje właściciela', 'does not store the owner'), 'Wlasciciel = wlasciciel;', 'Wlasciciel = "";'], [T('ignoruje saldo początkowe', 'ignores the initial balance'), 'Saldo = saldoPoczatkowe;', 'Saldo = 0;'], [T('zła wartość domyślna', 'wrong default value'), 'decimal saldoPoczatkowe = 0', 'decimal saldoPoczatkowe = 10']],
          T('Trzy testy: <code>Wlasciciel</code>, <code>Saldo</code> z podaną kwotą i <code>Saldo</code> bez drugiego argumentu.', 'Three tests: <code>Wlasciciel</code>, <code>Saldo</code> with a given amount and <code>Saldo</code> without the second argument.'), { min: 3 }),
        FILL(2, T('Uzupełnij tworzenie konta z saldem 75 zł.', 'Complete creating an account with a balance of 75.'), KB([['Konstruktor_75', 'var konto = new KontoBankowe("Kapi", ___);\nAssert.AreEqual(75m, konto.Saldo);']]), [['75m', '75', '75.00m', '75M']], T('<code>new KontoBankowe("Kapi", 75m)</code>.', '<code>new KontoBankowe("Kapi", 75m)</code>.')),
        IMPL(3, T('Napisz konstruktor klasy <code>Licznik</code>: ustawia <code>Maksimum</code>, a <code>Wartosc</code> zaczyna od 0. Dopisz też <code>ZwiekszLicznik()</code> (nie więcej niż <code>Maksimum</code>).', 'Write the <code>Licznik</code> constructor: it sets <code>Maksimum</code>, and <code>Wartosc</code> starts at 0. Also add <code>ZwiekszLicznik()</code> (no more than <code>Maksimum</code>).'),
          { 'LicznikTests.cs': MST('Liczniki', 'LicznikTests', [['Nowy_Maksimum3', 'Assert.AreEqual(3, new Licznik(3).Maksimum);'], ['Nowy_Wartosc0', 'Assert.AreEqual(0, new Licznik(3).Wartosc);'], ['Zwieksz_Raz_Wartosc1', 'var l = new Licznik(3);\nl.ZwiekszLicznik();\nAssert.AreEqual(1, l.Wartosc);'], ['Zwieksz_PonadMaksimum_Zostaje3', 'var l = new Licznik(3);\nfor (int i = 0; i < 5; i++)\n{\n    l.ZwiekszLicznik();\n}\nAssert.AreEqual(3, l.Wartosc);']]) }, 'Licznik.cs',
          NSC('Liczniki', 'public class Licznik\n{\n    public int Wartosc { get; private set; }\n    public int Maksimum { get; }\n\n    public Licznik(int maksimum)\n    {\n    }\n\n    public void ZwiekszLicznik()\n    {\n    }\n}'),
          NSC('Liczniki', 'public class Licznik\n{\n    public int Wartosc { get; private set; }\n    public int Maksimum { get; }\n\n    public Licznik(int maksimum)\n    {\n        Maksimum = maksimum;\n    }\n\n    public void ZwiekszLicznik()\n    {\n        if (Wartosc < Maksimum)\n        {\n            Wartosc++;\n        }\n    }\n}'),
          T('W konstruktorze <code>Maksimum = maksimum;</code>. W <code>ZwiekszLicznik</code>: <code>if (Wartosc &lt; Maksimum) Wartosc++;</code>.', 'In the constructor <code>Maksimum = maksimum;</code>. In <code>ZwiekszLicznik</code>: <code>if (Wartosc &lt; Maksimum) Wartosc++;</code>.')),
        TESTS(3, T('Napisz testy stanu nowego obiektu <code>Uzytkownik</code>: login, brak nieudanych prób, brak blokady i to, że hasło z konstruktora pozwala się zalogować.', 'Write tests of a new <code>Uzytkownik</code> object state: the login, no failed attempts, no lock and that the password from the constructor lets you log in.'),
          { 'Uzytkownik.cs': UZYT }, 'UzytkownikTests.cs', MST('Logowanie', 'UzytkownikTests', []),
          MST('Logowanie', 'UzytkownikTests', [['Nowy_Login', 'Assert.AreEqual("kapi", new Uzytkownik("kapi", "Pomarancza1").Login);'], ['Nowy_ZeroProb', 'Assert.AreEqual(0, new Uzytkownik("kapi", "Pomarancza1").NieudaneProby);'], ['Nowy_NieZablokowany', 'Assert.IsFalse(new Uzytkownik("kapi", "Pomarancza1").Zablokowany);'], ['Nowy_HasloDziala', 'Assert.IsTrue(new Uzytkownik("kapi", "Pomarancza1").Zaloguj("Pomarancza1"));']]),
          [[T('nie zapisuje loginu', 'does not store the login'), 'Login = login;', 'Login = haslo;'], [T('blokada już od 0 prób', 'locked from 0 attempts'), 'NieudaneProby >= 3', 'NieudaneProby >= 0'], [T('nie zapisuje hasła', 'does not store the password'), 'this.haslo = haslo;', 'this.haslo = login;']],
          T('<code>Login</code>, <code>NieudaneProby == 0</code>, <code>IsFalse(Zablokowany)</code>, a hasło – przez <code>IsTrue(u.Zaloguj("Pomarancza1"))</code>, bo pola prywatnego nie odczytasz.', '<code>Login</code>, <code>NieudaneProby == 0</code>, <code>IsFalse(Zablokowany)</code>, and the password via <code>IsTrue(u.Zaloguj("Pomarancza1"))</code>, since you cannot read the private field.'), { min: 3 }),
        QZ(3, T('Pole <code>haslo</code> jest prywatne. Jak test może sprawdzić, że konstruktor je zapisał?', 'The <code>haslo</code> field is private. How can a test check that the constructor stored it?'), [T('przez publiczne zachowanie: Zaloguj(to hasło) zwraca true', 'through public behaviour: Zaloguj(that password) returns true'), T('odczytać konto.haslo', 'read konto.haslo'), T('zmienić private na public w teście', 'change private to public in the test'), T('nie da się tego przetestować', 'it cannot be tested')], T('Testujemy klasę „z zewnątrz” – przez jej publiczne metody i właściwości.', 'We test a class “from the outside” – through its public methods and properties.')),
        RES(3, KB([['Konto_DwaObiekty', 'var a = new KontoBankowe("Kapi", 10m);\nvar b = new KontoBankowe("Kapi", 10m);\nAssert.AreEqual(a, b);'], ['Konto_TenSam', 'var a = new KontoBankowe("Kapi", 10m);\nvar b = a;\nAssert.AreSame(a, b);'], ['Konto_Saldo', 'var a = new KontoBankowe("Kapi", 10m);\nvar b = new KontoBankowe("Kapi", 10m);\nAssert.AreEqual(a.Saldo, b.Saldo);']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Dwa osobne obiekty z tymi samymi danymi nie są równe (klasa nie ma własnego <code>Equals</code>). Porównuj właściwości.', 'Two separate objects with the same data are not equal (the class has no own <code>Equals</code>). Compare properties.')),
      ],
    },
    {
      id: 'cs-metody', title: T('Metody zmieniające stan: WplacSrodki, ZwiekszLicznik', 'State-changing methods: WplacSrodki, ZwiekszLicznik'),
      theory: T(`<p>Metoda zmieniająca stan ma zwykle <b>trzy rzeczy do sprawdzenia</b>: wartość zwróconą, nowy stan obiektu oraz to, że przy <b>błędnych danych stan się nie zmienia</b>.</p>
${PRE(MST('Bank', 'KontoBankoweTests', [['WplacSrodki_50_ZwiekszaSaldo', 'bool wynik = konto.WplacSrodki(50m);\nAssert.IsTrue(wynik);\nAssert.AreEqual(150m, konto.Saldo);\nAssert.AreEqual(1, konto.LiczbaOperacji);'], ['WplacSrodki_Ujemna_NieZmieniaSalda', 'bool wynik = konto.WplacSrodki(-20m);\nAssert.IsFalse(wynik);\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);'], ['WyplacSrodki_WiecejNizSaldo_Odmawia', 'Assert.IsFalse(konto.WyplacSrodki(100.01m));\nAssert.AreEqual(100m, konto.Saldo);']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }))}
${TABLE(['operacja', 'zwraca', 'stan po'], [
  ['<code>WplacSrodki(50m)</code>', 'true', 'saldo +50, operacje +1'],
  ['<code>WplacSrodki(0m)</code> / ujemna', 'false', '<b>bez zmian</b>'],
  ['<code>WyplacSrodki(kwota &gt; Saldo)</code>', 'false', '<b>bez zmian</b>'],
  ['<code>WyplacSrodki(Saldo)</code>', 'true', 'saldo 0 (granica!)'],
])}
${EXAM('nazwy w stylu <code>WplacSrodki</code>, <code>ZwiekszLicznik</code>, <code>ZmienHaslo</code> pojawiają się w arkuszach. Zawsze testuj też przypadek odmowy.')}`,
      `<p>A state-changing method usually has <b>three things to check</b>: the returned value, the new object state, and that with <b>invalid data the state does not change</b>.</p>
${PRE(MST('Bank', 'KontoBankoweTests', [['WplacSrodki_50_ZwiekszaSaldo', 'bool wynik = konto.WplacSrodki(50m);\nAssert.IsTrue(wynik);\nAssert.AreEqual(150m, konto.Saldo);\nAssert.AreEqual(1, konto.LiczbaOperacji);'], ['WplacSrodki_Ujemna_NieZmieniaSalda', 'bool wynik = konto.WplacSrodki(-20m);\nAssert.IsFalse(wynik);\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);'], ['WyplacSrodki_WiecejNizSaldo_Odmawia', 'Assert.IsFalse(konto.WyplacSrodki(100.01m));\nAssert.AreEqual(100m, konto.Saldo);']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }))}
${TABLE(['operation', 'returns', 'state after'], [
  ['<code>WplacSrodki(50m)</code>', 'true', 'balance +50, operations +1'],
  ['<code>WplacSrodki(0m)</code> / negative', 'false', '<b>unchanged</b>'],
  ['<code>WyplacSrodki(amount &gt; Saldo)</code>', 'false', '<b>unchanged</b>'],
  ['<code>WyplacSrodki(Saldo)</code>', 'true', 'balance 0 (a boundary!)'],
])}
${EXAM('names like <code>WplacSrodki</code>, <code>ZwiekszLicznik</code>, <code>ZmienHaslo</code> appear in exam sheets. Always test the refusal case too.')}`),
      ex: [
        EX(KB([['WplacSrodki_50_ZwiekszaSaldo', 'Assert.IsTrue(konto.WplacSrodki(50m));\nAssert.AreEqual(150m, konto.Saldo);'], ['WplacSrodki_Ujemna_NieZmieniaSalda', 'Assert.IsFalse(konto.WplacSrodki(-20m));\nAssert.AreEqual(100m, konto.Saldo);'], ['WyplacSrodki_CaleSaldo_Zero', 'Assert.IsTrue(konto.WyplacSrodki(100m));\nAssert.AreEqual(0m, konto.Saldo);']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }), T('Udana operacja zmienia saldo, odrzucona – zostawia je bez zmian.', 'A successful operation changes the balance, a refused one leaves it unchanged.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Konto ma 100 zł. Ile wynosi saldo po <code>WplacSrodki(-20m)</code>?', 'The account has 100. What is the balance after <code>WplacSrodki(-20m)</code>?'), ['100', '80', '120', '0'], T('Ujemna wpłata jest odrzucana – saldo bez zmian.', 'A negative deposit is refused – the balance is unchanged.')),
        QZ(1, T('Licznik ma maksimum 2 i wartość 2. Co zrobi <code>ZwiekszLicznik()</code>?', 'The counter has max 2 and value 2. What does <code>ZwiekszLicznik()</code> do?'), [T('nic – wartość zostaje 2', 'nothing – the value stays 2'), T('ustawi 3', 'sets 3'), T('ustawi 0', 'sets 0'), T('rzuci wyjątek', 'throws an exception')], T('Warunek <code>Wartosc &lt; Maksimum</code> nie jest spełniony.', 'The condition <code>Wartosc &lt; Maksimum</code> is not met.')),
        QZ(1, T('Co warto sprawdzić po <b>odrzuconej</b> wypłacie?', 'What is worth checking after a <b>refused</b> withdrawal?'), [T('że metoda zwróciła false i saldo się nie zmieniło', 'that the method returned false and the balance did not change'), T('tylko że zwróciła false', 'only that it returned false'), T('że saldo wynosi 0', 'that the balance is 0'), T('nic', 'nothing')], T('Błędna operacja nie może „po cichu” zmienić stanu.', 'An invalid operation must not change the state “silently”.')),
        FILL(1, T('Uzupełnij oczekiwane saldo po wpłacie 50 zł na konto ze 100 zł.', 'Complete the expected balance after depositing 50 into an account with 100.'), KB([['Wplac_50', 'var konto = new KontoBankowe("Kapi", 100m);\nkonto.WplacSrodki(50m);\nAssert.AreEqual(___, konto.Saldo);']]), [['150m', '150.00m', '150M', '150.0m']], T('100 + 50 = 150 → <code>150m</code>.', '100 + 50 = 150 → <code>150m</code>.')),
        FILL(1, T('Uzupełnij asercję – wypłata ponad saldo musi się nie udać.', 'Complete the assertion – a withdrawal above the balance must fail.'), KB([['Wyplac_ZaDuzo', 'var konto = new KontoBankowe("Kapi", 100m);\nAssert.___(konto.WyplacSrodki(500m));']]), ['IsFalse'], T('<code>WyplacSrodki</code> zwraca false → <code>IsFalse</code>.', '<code>WyplacSrodki</code> returns false → <code>IsFalse</code>.')),
        RES(2, KB([['Wplac_Zero', 'Assert.IsFalse(konto.WplacSrodki(0m));'], ['Wyplac_Cale', 'Assert.IsTrue(konto.WyplacSrodki(100m));'], ['Operacje_PoDwoch', 'konto.WplacSrodki(10m);\nkonto.WyplacSrodki(5m);\nAssert.AreEqual(2, konto.LiczbaOperacji);'], ['Operacje_PoOdmowie', 'konto.WyplacSrodki(1000m);\nAssert.AreEqual(1, konto.LiczbaOperacji);']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Odrzucona wypłata nie zwiększa licznika operacji – zostaje 0.', 'A refused withdrawal does not increase the operation count – it stays 0.')),
        WHICH(2, LI([['Zwieksz_Trzy', 'var l = new Licznik(5);\nl.ZwiekszLicznik();\nl.ZwiekszLicznik();\nl.ZwiekszLicznik();\nAssert.AreEqual(3, l.Wartosc);'], ['Zwieksz_PonadMax', 'var l = new Licznik(1);\nl.ZwiekszLicznik();\nl.ZwiekszLicznik();\nAssert.AreEqual(2, l.Wartosc);'], ['Resetuj_Zero', 'var l = new Licznik(5);\nl.ZwiekszLicznik();\nl.Resetuj();\nAssert.AreEqual(0, l.Wartosc);']]), ['Zwieksz_PonadMax', 'Zwieksz_Trzy', '—', 'Resetuj_Zero, Zwieksz_PonadMax'], T('Licznik z maksimum 1 nie przekroczy 1.', 'A counter with max 1 does not exceed 1.')),
        BUG(2, KB([['Wplac_Ujemna_SaldoBezZmian', 'var konto = new KontoBankowe("Kapi", 100m);\nkonto.WplacSrodki(-20m);\nAssert.AreEqual(100m, konto.Saldo);'], ['Wplac_50', 'var konto = new KontoBankowe("Kapi", 100m);\nkonto.WplacSrodki(50m);\nAssert.AreEqual(150m, konto.Saldo);']], {}, KONTO.replace('if (kwota <= 0)\n            {\n                return false;\n            }\n            Saldo += kwota;', 'Saldo += kwota;\n            if (kwota <= 0)\n            {\n                return false;\n            }')), 'Saldo += kwota;', 'if (kwota <= 0) return false; Saldo += kwota;', T('Saldo zmienia się <b>przed</b> sprawdzeniem kwoty – ujemna wpłata zmniejsza saldo. Najpierw walidacja, potem zmiana stanu.', 'The balance changes <b>before</b> the amount is checked – a negative deposit lowers the balance. Validate first, then change the state.'), { file: 'KontoBankowe.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>WplacSrodki</code>: udana wpłata (wynik, saldo) i wpłata ujemna (wynik i <b>niezmienione</b> saldo).', 'Write <code>WplacSrodki</code> tests: a successful deposit (result, balance) and a negative one (result and <b>unchanged</b> balance).'),
          { 'KontoBankowe.cs': KONTO }, 'KontoBankoweTests.cs', MST('Bank', 'KontoBankoweTests', [], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }),
          MST('Bank', 'KontoBankoweTests', [['Wplac_50_Udana', 'Assert.IsTrue(konto.WplacSrodki(50m));\nAssert.AreEqual(150m, konto.Saldo);'], ['Wplac_Ujemna_Odrzucona', 'Assert.IsFalse(konto.WplacSrodki(-20m));\nAssert.AreEqual(100m, konto.Saldo);']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }),
          [[T('przyjmuje ujemne kwoty', 'accepts negative amounts'), 'if (kwota <= 0)\n            {\n                return false;\n            }\n            Saldo += kwota;', 'Saldo += kwota;'], [T('nie zmienia salda', 'does not change the balance'), 'Saldo += kwota;', ';'], [T('odejmuje zamiast dodawać', 'subtracts instead of adding'), 'Saldo += kwota;', 'Saldo -= kwota;']],
          T('Dwa testy: <code>WplacSrodki(50m)</code> → true i 150; <code>WplacSrodki(-20m)</code> → false i nadal 100.', 'Two tests: <code>WplacSrodki(50m)</code> → true and 150; <code>WplacSrodki(-20m)</code> → false and still 100.'), { min: 2 }),
        FILL(2, T('Uzupełnij oczekiwane saldo po wypłacie całego salda.', 'Complete the expected balance after withdrawing the whole balance.'), KB([['Wyplac_Cale', 'var konto = new KontoBankowe("Kapi", 80m);\nkonto.WyplacSrodki(80m);\nAssert.AreEqual(___, konto.Saldo);']]), [['0m', '0.00m', '0M', '0.0m']], T('80 − 80 = 0 → <code>0m</code>.', '80 − 80 = 0 → <code>0m</code>.')),
        IMPL(3, T('Napisz <code>WyplacSrodki(decimal kwota)</code>: odmawia (false) dla kwoty ≤ 0 lub większej niż saldo; inaczej zmniejsza saldo, zwiększa <code>LiczbaOperacji</code> i zwraca true.', 'Write <code>WyplacSrodki(decimal kwota)</code>: refuses (false) for an amount ≤ 0 or above the balance; otherwise lowers the balance, increases <code>LiczbaOperacji</code> and returns true.'),
          { 'KontoBankoweTests.cs': MST('Bank', 'KontoBankoweTests', [['Wyplac_30', 'Assert.IsTrue(konto.WyplacSrodki(30m));\nAssert.AreEqual(70m, konto.Saldo);\nAssert.AreEqual(1, konto.LiczbaOperacji);'], ['Wyplac_CaleSaldo', 'Assert.IsTrue(konto.WyplacSrodki(100m));\nAssert.AreEqual(0m, konto.Saldo);'], ['Wyplac_Ponad', 'Assert.IsFalse(konto.WyplacSrodki(100.01m));\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);'], ['Wyplac_Zero', 'Assert.IsFalse(konto.WyplacSrodki(0m));']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }) }, 'KontoBankowe.cs',
          KONTO.replace(KONTO.slice(KONTO.indexOf('public bool WyplacSrodki'), KONTO.lastIndexOf('return true;') + 12), 'public bool WyplacSrodki(decimal kwota)\n        {\n            return false;'), KONTO,
          T('Najpierw <code>if (kwota &lt;= 0 || kwota &gt; Saldo) return false;</code>, potem <code>Saldo -= kwota; LiczbaOperacji++; return true;</code>.', 'First <code>if (kwota &lt;= 0 || kwota &gt; Saldo) return false;</code>, then <code>Saldo -= kwota; LiczbaOperacji++; return true;</code>.')),
        TESTS(3, T('Napisz testy <code>WyplacSrodki</code> na granicy salda (dokładnie saldo i grosz więcej) oraz licznika operacji.', 'Write <code>WyplacSrodki</code> tests at the balance boundary (exactly the balance and one cent more) and of the operation counter.'),
          { 'KontoBankowe.cs': KONTO }, 'KontoBankoweTests.cs', MST('Bank', 'KontoBankoweTests', [], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }),
          MST('Bank', 'KontoBankoweTests', [['Wyplac_CaleSaldo_Udana', 'Assert.IsTrue(konto.WyplacSrodki(100m));\nAssert.AreEqual(0m, konto.Saldo);\nAssert.AreEqual(1, konto.LiczbaOperacji);'], ['Wyplac_GroszWiecej_Odrzucona', 'Assert.IsFalse(konto.WyplacSrodki(100.01m));\nAssert.AreEqual(100m, konto.Saldo);\nAssert.AreEqual(0, konto.LiczbaOperacji);']], { fields: 'private KontoBankowe konto;', init: 'konto = new KontoBankowe("Kapi", 100m);' }),
          [[T('nie pozwala wypłacić całego salda', 'does not allow withdrawing the whole balance'), 'kwota > Saldo', 'kwota >= Saldo'], [T('pozwala na debet', 'allows an overdraft'), 'kwota <= 0 || kwota > Saldo', 'kwota <= 0'], [T('nie liczy operacji wypłaty', 'does not count withdrawals'), 'Saldo -= kwota;\n            LiczbaOperacji++;', 'Saldo -= kwota;']],
          T('<code>WyplacSrodki(100m)</code> → true, saldo 0, 1 operacja; <code>WyplacSrodki(100.01m)</code> → false, saldo 100.', '<code>WyplacSrodki(100m)</code> → true, balance 0, 1 operation; <code>WyplacSrodki(100.01m)</code> → false, balance 100.'), { min: 2 }),
        QZ(3, T('Test sprawdza tylko <code>Assert.IsFalse(konto.WyplacSrodki(500m))</code>. Jakiego błędu może nie wykryć?', 'A test checks only <code>Assert.IsFalse(konto.WyplacSrodki(500m))</code>. Which bug may it miss?'), [T('metoda zwraca false, ale i tak zmienia saldo', 'the method returns false but still changes the balance'), T('metoda zwraca true', 'the method returns true'), T('metoda się nie kompiluje', 'the method does not compile'), T('żadnego', 'none')], T('Dlatego po odmowie sprawdzaj także stan: <code>Assert.AreEqual(100m, konto.Saldo)</code>.', 'That is why after a refusal you also check the state: <code>Assert.AreEqual(100m, konto.Saldo)</code>.')),
      ],
    },
    {
      id: 'cs-haslo-obiekt', title: T('ZmienHaslo i blokada konta', 'ZmienHaslo and account lockout'),
      theory: T(`<p>Klasa <code>Uzytkownik</code> ma prywatne hasło. Po 3 nieudanych logowaniach konto się blokuje, a udane logowanie zeruje licznik prób. <code>ZmienHaslo</code> wymaga starego hasła i nowego o długości co najmniej 8 znaków, innego niż stare.</p>
${PRE(UZYT)}
${TABLE(['scenariusz', 'oczekiwany stan'], [
  ['3 × złe hasło', '<code>Zablokowany == true</code>, a nawet dobre hasło już nie wpuszcza'],
  ['2 × złe, potem dobre', 'zalogowany, <code>NieudaneProby == 0</code>'],
  ['<code>ZmienHaslo</code> ze złym starym', 'false, stare hasło <b>nadal działa</b>'],
  ['<code>ZmienHaslo</code> poprawne', 'true, nowe działa, stare już nie'],
])}
${TIP('hasła nie odczytasz – sprawdzasz je zachowaniem: <code>Assert.IsTrue(kapi.Zaloguj("NoweHaslo9"))</code>.')}`,
      `<p>The <code>Uzytkownik</code> class has a private password. After 3 failed logins the account locks, and a successful login resets the attempt counter. <code>ZmienHaslo</code> needs the old password and a new one at least 8 characters long, different from the old one.</p>
${PRE(UZYT)}
${TABLE(['scenario', 'expected state'], [
  ['3 × wrong password', '<code>Zablokowany == true</code>, and even the right password no longer works'],
  ['2 × wrong, then right', 'logged in, <code>NieudaneProby == 0</code>'],
  ['<code>ZmienHaslo</code> with a wrong old one', 'false, the old password <b>still works</b>'],
  ['a valid <code>ZmienHaslo</code>', 'true, the new one works, the old one no longer'],
])}
${TIP('you cannot read the password – check it by behaviour: <code>Assert.IsTrue(kapi.Zaloguj("NoweHaslo9"))</code>.')}`),
      ex: [
        EX(UZ([['Zaloguj_TrzyRazyZle_Blokuje', 'kapi.Zaloguj("x");\nkapi.Zaloguj("y");\nkapi.Zaloguj("z");\nAssert.IsTrue(kapi.Zablokowany);\nAssert.IsFalse(kapi.Zaloguj("Pomarancza1"));'], ['ZmienHaslo_Poprawne_NoweDziala', 'Assert.IsTrue(kapi.ZmienHaslo("Pomarancza1", "Kapibara22"));\nAssert.IsTrue(kapi.Zaloguj("Kapibara22"));\nAssert.IsFalse(kapi.Zaloguj("Pomarancza1"));']], UZ_INIT), T('Po trzech pomyłkach nawet dobre hasło nie wpuści.', 'After three mistakes even the right password does not get in.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile nieudanych prób blokuje konto?', 'How many failed attempts lock the account?'), ['3', '1', '2', '5'], T('<code>Zablokowany =&gt; NieudaneProby &gt;= 3</code>.', '<code>Zablokowany =&gt; NieudaneProby &gt;= 3</code>.')),
        QZ(1, T('Co się dzieje z licznikiem prób po <b>udanym</b> logowaniu?', 'What happens to the attempt counter after a <b>successful</b> login?'), [T('zeruje się', 'it resets to 0'), T('rośnie o 1', 'it grows by 1'), T('nie zmienia się', 'it does not change'), T('maleje o 1', 'it drops by 1')], T('<code>NieudaneProby = 0;</code> przy dobrym haśle.', '<code>NieudaneProby = 0;</code> on the right password.')),
        QZ(1, T('Czy <code>ZmienHaslo("Pomarancza1", "kot")</code> się uda?', 'Does <code>ZmienHaslo("Pomarancza1", "kot")</code> succeed?'), [T('nie – nowe hasło ma mniej niż 8 znaków', 'no – the new password has fewer than 8 characters'), T('tak', 'yes'), T('nie – stare hasło jest złe', 'no – the old password is wrong'), T('rzuci wyjątek', 'it throws an exception')], T('„kot” ma 3 znaki.', '“kot” has 3 characters.')),
        FILL(1, T('Uzupełnij asercję – po 3 złych hasłach konto jest zablokowane.', 'Complete the assertion – after 3 wrong passwords the account is locked.'), UZ([['Blokada', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nkapi.Zaloguj("c");\nAssert.___(kapi.Zablokowany);']], UZ_INIT), ['IsTrue'], T('<code>Assert.IsTrue(kapi.Zablokowany);</code>', '<code>Assert.IsTrue(kapi.Zablokowany);</code>')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę nieudanych prób po dwóch pomyłkach.', 'Complete the expected number of failed attempts after two mistakes.'), UZ([['DwiePomylki', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nAssert.AreEqual(___, kapi.NieudaneProby);']], UZ_INIT), ['2'], T('Dwie pomyłki → 2.', 'Two mistakes → 2.')),
        RES(2, UZ([['Dobre_Haslo', 'Assert.IsTrue(kapi.Zaloguj("Pomarancza1"));'], ['Wielkosc_Liter', 'Assert.IsTrue(kapi.Zaloguj("pomarancza1"));'], ['Dwie_Pomylki_NieBlokuja', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nAssert.IsFalse(kapi.Zablokowany);'], ['Zmiana_ZlyStary', 'Assert.IsFalse(kapi.ZmienHaslo("zle", "NoweHaslo9"));']], UZ_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Hasło rozróżnia wielkość liter – „pomarancza1” to złe hasło.', 'The password is case-sensitive – “pomarancza1” is wrong.')),
        WHICH(2, UZ([['Reset_PoSukcesie', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nkapi.Zaloguj("Pomarancza1");\nAssert.AreEqual(0, kapi.NieudaneProby);'], ['Zmiana_TakieSamo', 'Assert.IsTrue(kapi.ZmienHaslo("Pomarancza1", "Pomarancza1"));'], ['Zablokowany_DobreHaslo', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nkapi.Zaloguj("c");\nAssert.IsFalse(kapi.Zaloguj("Pomarancza1"));']], UZ_INIT), ['Zmiana_TakieSamo', 'Reset_PoSukcesie', '—', 'Zablokowany_DobreHaslo, Zmiana_TakieSamo'], T('Nowe hasło nie może być takie samo jak stare – <code>ZmienHaslo</code> zwraca false.', 'The new password cannot equal the old one – <code>ZmienHaslo</code> returns false.')),
        BUG(2, UZ([['ZleStare_StareNadalDziala', 'kapi.ZmienHaslo("zle", "NoweHaslo9");\nAssert.IsTrue(kapi.Zaloguj("Pomarancza1"));']], UZ_INIT, UZYT.replace('if (stare != haslo || nowe.Length < 8 || nowe == stare)', 'if (nowe.Length < 8 || nowe == stare)')), 'if (nowe.Length < 8 || nowe == stare)', 'if (stare != haslo || nowe.Length < 8 || nowe == stare)', T('Metoda nie sprawdza starego hasła – każdy może zmienić hasło. Brakuje warunku <code>stare != haslo</code>.', 'The method does not check the old password – anyone can change it. The condition <code>stare != haslo</code> is missing.'), { file: 'Uzytkownik.cs', noerr: true }),
        TESTS(2, T('Napisz testy blokady: po 3 złych hasłach konto jest zablokowane i dobre hasło nie działa; po 2 złych i dobrym licznik się zeruje.', 'Write lockout tests: after 3 wrong passwords the account is locked and the right password fails; after 2 wrong and a right one the counter resets.'),
          { 'Uzytkownik.cs': UZYT }, 'UzytkownikTests.cs', MST('Logowanie', 'UzytkownikTests', [], UZ_INIT),
          MST('Logowanie', 'UzytkownikTests', [['TrzyPomylki_Blokuje', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nkapi.Zaloguj("c");\nAssert.IsTrue(kapi.Zablokowany);\nAssert.IsFalse(kapi.Zaloguj("Pomarancza1"));'], ['DwiePomylkiIDobre_Zeruje', 'kapi.Zaloguj("a");\nkapi.Zaloguj("b");\nAssert.IsTrue(kapi.Zaloguj("Pomarancza1"));\nAssert.AreEqual(0, kapi.NieudaneProby);']], UZ_INIT),
          [[T('blokada dopiero od 4 prób', 'lock only from 4 attempts'), 'NieudaneProby >= 3', 'NieudaneProby >= 4'], [T('zablokowany i tak może się zalogować', 'locked but can still log in'), 'if (Zablokowany)\n            {\n                return false;\n            }', ''], [T('sukces nie zeruje licznika', 'success does not reset the counter'), 'NieudaneProby = 0;', ';']],
          T('Dwa scenariusze: 3 × zło → zablokowany + dobre hasło nie działa; 2 × zło + dobre → true i <code>NieudaneProby == 0</code>.', 'Two scenarios: 3 × wrong → locked + the right password fails; 2 × wrong + right → true and <code>NieudaneProby == 0</code>.'), { min: 2 }),
        FILL(2, T('Uzupełnij nowe hasło tak, żeby zmiana się udała (min. 8 znaków, inne niż stare).', 'Complete the new password so the change succeeds (min. 8 characters, different from the old one).'), UZ([['Zmiana_Udana', 'Assert.IsTrue(kapi.ZmienHaslo("Pomarancza1", "___"));']], UZ_INIT), [['Kapibara22', 'Kapibara2026', 'NoweHaslo9', 'Arbuz12345', 'Mandarynka1']], T('Np. <code>"Kapibara22"</code> – 10 znaków, inne niż stare.', 'E.g. <code>"Kapibara22"</code> – 10 characters, different from the old one.'), { run: false }),
        IMPL(3, T('Napisz <code>ZmienHaslo(string stare, string nowe)</code> zgodnie z teorią: false (i bez zmian), gdy stare jest złe, nowe ma mniej niż 8 znaków albo jest takie samo; inaczej zmienia hasło i zwraca true.', 'Write <code>ZmienHaslo(string stare, string nowe)</code> as in the theory: false (no change) when the old one is wrong, the new one is shorter than 8 or the same; otherwise change the password and return true.'),
          { 'UzytkownikTests.cs': MST('Logowanie', 'UzytkownikTests', [['Zmiana_Poprawna', 'Assert.IsTrue(kapi.ZmienHaslo("Pomarancza1", "Kapibara22"));\nAssert.IsTrue(kapi.Zaloguj("Kapibara22"));'], ['Zmiana_ZlyStary', 'Assert.IsFalse(kapi.ZmienHaslo("zle", "Kapibara22"));\nAssert.IsTrue(kapi.Zaloguj("Pomarancza1"));'], ['Zmiana_Krotkie', 'Assert.IsFalse(kapi.ZmienHaslo("Pomarancza1", "Kapi7"));'], ['Zmiana_TakieSamo', 'Assert.IsFalse(kapi.ZmienHaslo("Pomarancza1", "Pomarancza1"));']], UZ_INIT) }, 'Uzytkownik.cs',
          UZYT.replace(UZYT.slice(UZYT.indexOf('if (stare != haslo'), UZYT.lastIndexOf('return true;') + 12), 'return false;'), UZYT,
          T('<code>if (stare != haslo || nowe.Length &lt; 8 || nowe == stare) return false;</code> potem <code>haslo = nowe; return true;</code>.', '<code>if (stare != haslo || nowe.Length &lt; 8 || nowe == stare) return false;</code> then <code>haslo = nowe; return true;</code>.')),
        TESTS(3, T('Napisz testy <code>ZmienHaslo</code>, które wykryją każdą błędną wersję. Sprawdzaj stan hasła przez <code>Zaloguj</code>.', 'Write <code>ZmienHaslo</code> tests that catch every buggy version. Check the password state through <code>Zaloguj</code>.'),
          { 'Uzytkownik.cs': UZYT }, 'UzytkownikTests.cs', MST('Logowanie', 'UzytkownikTests', [], UZ_INIT),
          MST('Logowanie', 'UzytkownikTests', [['Zmiana_Poprawna_NoweDziala', 'Assert.IsTrue(kapi.ZmienHaslo("Pomarancza1", "Kapibara"));\nAssert.IsTrue(kapi.Zaloguj("Kapibara"));'], ['Zmiana_ZlyStary_BezZmian', 'Assert.IsFalse(kapi.ZmienHaslo("zle", "Kapibara22"));\nAssert.IsTrue(kapi.Zaloguj("Pomarancza1"));'], ['Zmiana_Siedem_Odrzucona', 'Assert.IsFalse(kapi.ZmienHaslo("Pomarancza1", "Kapibar"));']], UZ_INIT),
          [[T('nie zapisuje nowego hasła', 'does not store the new password'), 'haslo = nowe;', ';'], [T('minimum 9 znaków zamiast 8', 'minimum 9 characters instead of 8'), 'nowe.Length < 8', 'nowe.Length < 9'], [T('przyjmuje 7 znaków', 'accepts 7 characters'), 'nowe.Length < 8', 'nowe.Length < 7'], [T('nie sprawdza starego hasła', 'does not check the old password'), 'stare != haslo || ', '']],
          T('Granica długości: nowe hasło z dokładnie 8 znakami (udane) i z 7 (odrzucone). Do tego złe stare hasło.', 'Length boundary: a new password with exactly 8 characters (accepted) and with 7 (refused). Plus a wrong old password.'), { min: 3 }),
        QZ(3, T('Dlaczego po nieudanym <code>ZmienHaslo</code> warto wywołać <code>Zaloguj(stare)</code>?', 'Why call <code>Zaloguj(old)</code> after a failed <code>ZmienHaslo</code>?'), [T('żeby sprawdzić, że hasło się NIE zmieniło', 'to check that the password did NOT change'), T('żeby zablokować konto', 'to lock the account'), T('żeby wyzerować licznik', 'to reset the counter'), T('nie warto', 'it is not worth it')], T('Wynik false to połowa prawdy – stan obiektu też musi zostać bez zmian.', 'The false result is half the truth – the object state must also stay unchanged.')),
      ],
    },
  ],
});

// zadania praktyczne
const MKB = (tests, o) => MST('Bank', 'KontoBankoweTests', tests, o);
const MLI = (tests, o) => MST('Liczniki', 'LicznikTests', tests, o);
const MUZ = (tests) => MST('Logowanie', 'UzytkownikTests', tests, UZ_INIT);
MORE('obiekty', 0, [
  TESTS(1, T('Napisz test konstruktora: <code>new KontoBankowe("Ola", 50m)</code> ma właściciela „Ola”, saldo 50 i 0 operacji.', 'Write a constructor test: <code>new KontoBankowe("Ola", 50m)</code> has the owner “Ola”, balance 50 and 0 operations.'), { 'KontoBankowe.cs': KONTO }, 'KontoBankoweTests.cs', MKB([['Konstruktor_Ola50', '']]),
    MKB([['Konstruktor_Ola50', 'var k = new KontoBankowe("Ola", 50m);\nAssert.AreEqual("Ola", k.Wlasciciel);\nAssert.AreEqual(50m, k.Saldo);\nAssert.AreEqual(0, k.LiczbaOperacji);']]),
    [[T('ignoruje saldo początkowe', 'ignores the initial balance'), 'Saldo = saldoPoczatkowe;', 'Saldo = 0;'], [T('nie zapisuje właściciela', 'does not store the owner'), 'Wlasciciel = wlasciciel;', 'Wlasciciel = "";']],
    T('Utwórz obiekt i sprawdź wszystkie trzy właściwości.', 'Create the object and check all three properties.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Licznik</code> metodę <code>public int Pozostalo()</code> – ile jeszcze można zwiększyć licznik do maksimum.', 'The tests are ready. Add <code>public int Pozostalo()</code> to the <code>Licznik</code> class – how many more times the counter can be increased up to the maximum.'), { 'LicznikTests.cs': MLI([['Pozostalo_Nowy_3', 'Assert.AreEqual(3, new Licznik(3).Pozostalo());'], ['Pozostalo_PoDwoch_1', 'var l = new Licznik(3);\nl.ZwiekszLicznik();\nl.ZwiekszLicznik();\nAssert.AreEqual(1, l.Pozostalo());'], ['Pozostalo_PonadMaksimum_0', 'var l = new Licznik(3);\nfor (int i = 0; i < 5; i++)\n{\n    l.ZwiekszLicznik();\n}\nAssert.AreEqual(0, l.Pozostalo());']]) }, 'Licznik.cs', CSADD(LICZNIK, '// TODO: public int Pozostalo()'), CSADD(LICZNIK, 'public int Pozostalo()\n{\n    return Maksimum - Wartosc;\n}'), T('Różnica między <code>Maksimum</code> a <code>Wartosc</code>.', 'The difference between <code>Maksimum</code> and <code>Wartosc</code>.')),
]);
MORE('obiekty', 1, [
  TESTS(1, T('Napisz testy: <code>WplacSrodki(0m)</code> i <code>WplacSrodki(-5m)</code> zwracają false i nie zmieniają salda.', 'Write tests: <code>WplacSrodki(0m)</code> and <code>WplacSrodki(-5m)</code> return false and do not change the balance.'), { 'KontoBankowe.cs': KONTO }, 'KontoBankoweTests.cs', MKB([['Wplac_Zero_False', ''], ['Wplac_Ujemna_False', '']]),
    MKB([['Wplac_Zero_False', 'var k = new KontoBankowe("Ola");\nAssert.IsFalse(k.WplacSrodki(0m));\nAssert.AreEqual(0m, k.Saldo);'], ['Wplac_Ujemna_False', 'var k = new KontoBankowe("Ola");\nAssert.IsFalse(k.WplacSrodki(-5m));\nAssert.AreEqual(0m, k.Saldo);']]),
    [[T('przyjmuje 0', 'accepts 0'), 'if (kwota <= 0)', 'if (kwota < 0)'], [T('zwraca true dla złej kwoty', 'returns true for a bad amount'), '                return false;\n            }\n            Saldo += kwota;', '                return true;\n            }\n            Saldo += kwota;']],
    T('Zero to granica – sprawdź ją osobno. Sprawdź wynik metody i saldo.', 'Zero is the boundary – check it separately. Check the method result and the balance.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>KontoBankowe</code> metodę <code>public bool Przelej(KontoBankowe cel, decimal kwota)</code> – wypłaca z tego konta i wpłaca na <code>cel</code>; gdy wypłata się nie uda, nic się nie zmienia i wynik to false.', 'The tests are ready. Add <code>public bool Przelej(KontoBankowe cel, decimal kwota)</code> to the <code>KontoBankowe</code> class – withdraws from this account and deposits to <code>cel</code>; when the withdrawal fails nothing changes and the result is false.'), { 'KontoBankoweTests.cs': MKB([['Przelej_30', 'var a = new KontoBankowe("Ala", 100m);\nvar b = new KontoBankowe("Bartek");\nAssert.IsTrue(a.Przelej(b, 30m));\nAssert.AreEqual(70m, a.Saldo);\nAssert.AreEqual(30m, b.Saldo);'], ['Przelej_ZaDuzo', 'var a = new KontoBankowe("Ala", 100m);\nvar b = new KontoBankowe("Bartek");\nAssert.IsFalse(a.Przelej(b, 200m));\nAssert.AreEqual(100m, a.Saldo);\nAssert.AreEqual(0m, b.Saldo);'], ['Przelej_Zero', 'var a = new KontoBankowe("Ala", 100m);\nvar b = new KontoBankowe("Bartek");\nAssert.IsFalse(a.Przelej(b, 0m));\nAssert.AreEqual(0, b.LiczbaOperacji);']]) }, 'KontoBankowe.cs', CSADD(KONTO, '// TODO: public bool Przelej(KontoBankowe cel, decimal kwota)'), CSADD(KONTO, 'public bool Przelej(KontoBankowe cel, decimal kwota)\n{\n    if (!WyplacSrodki(kwota))\n    {\n        return false;\n    }\n    cel.WplacSrodki(kwota);\n    return true;\n}'), T('Wykorzystaj istniejące metody: najpierw <code>WyplacSrodki</code> (sprawdza kwotę i saldo), a tylko gdy się uda – <code>cel.WplacSrodki</code>.', 'Reuse the existing methods: first <code>WyplacSrodki</code> (it checks the amount and the balance), and only when it succeeds – <code>cel.WplacSrodki</code>.')),
]);
MORE('obiekty', 2, [
  TESTS(2, T('Napisz testy <code>ZmienHaslo</code>: nowe hasło takie samo jak stare – false; po udanej zmianie na „Truskawka22” logowanie nowym hasłem działa.', 'Write <code>ZmienHaslo</code> tests: a new password equal to the old one – false; after a successful change to “Truskawka22” logging in with the new password works.'), { 'Uzytkownik.cs': UZYT }, 'UzytkownikTests.cs', MUZ([['ZmienHaslo_TakieSamo_False', ''], ['ZmienHaslo_NoweDziala', '']]),
    MUZ([['ZmienHaslo_TakieSamo_False', 'Assert.IsFalse(kapi.ZmienHaslo("Pomarancza1", "Pomarancza1"));'], ['ZmienHaslo_NoweDziala', 'Assert.IsTrue(kapi.ZmienHaslo("Pomarancza1", "Truskawka22"));\nAssert.IsTrue(kapi.Zaloguj("Truskawka22"));']]),
    [[T('pozwala na to samo hasło', 'allows the same password'), ' || nowe == stare)', ')'], [T('nie zapisuje nowego hasła', 'does not store the new password'), 'haslo = nowe;', ';']],
    T('Drugi test sprawdza skutek zmiany, a nie tylko wynik metody – dlatego zaloguj się nowym hasłem.', 'The second test checks the effect of the change, not just the method result – so log in with the new password.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Uzytkownik</code> metodę <code>public bool Odblokuj(string kod)</code>: gdy konto jest zablokowane, a kod to <code>"ADMIN-" + Login</code>, zeruje nieudane próby i zwraca true; w każdym innym przypadku false.', 'The tests are ready. Add <code>public bool Odblokuj(string kod)</code> to the <code>Uzytkownik</code> class: when the account is locked and the code is <code>"ADMIN-" + Login</code>, it resets the failed attempts and returns true; in every other case false.'), { 'UzytkownikTests.cs': MUZ([['Odblokuj_DobryKod', 'for (int i = 0; i < 3; i++)\n{\n    kapi.Zaloguj("zle");\n}\nAssert.IsTrue(kapi.Odblokuj("ADMIN-kapi"));\nAssert.IsFalse(kapi.Zablokowany);\nAssert.IsTrue(kapi.Zaloguj("Pomarancza1"));'], ['Odblokuj_ZlyKod', 'for (int i = 0; i < 3; i++)\n{\n    kapi.Zaloguj("zle");\n}\nAssert.IsFalse(kapi.Odblokuj("ADMIN-ola"));\nAssert.IsTrue(kapi.Zablokowany);'], ['Odblokuj_NiezablokowaneFalse', 'Assert.IsFalse(kapi.Odblokuj("ADMIN-kapi"));']]) }, 'Uzytkownik.cs', CSADD(UZYT, '// TODO: public bool Odblokuj(string kod)'), CSADD(UZYT, 'public bool Odblokuj(string kod)\n{\n    if (!Zablokowany || kod != "ADMIN-" + Login)\n    {\n        return false;\n    }\n    NieudaneProby = 0;\n    return true;\n}'), T('Jeden warunek odrzucający (<code>!Zablokowany || kod != "ADMIN-" + Login</code>), potem <code>NieudaneProby = 0</code> – prywatny setter działa wewnątrz klasy.', 'One rejecting condition (<code>!Zablokowany || kod != "ADMIN-" + Login</code>), then <code>NieudaneProby = 0</code> – the private setter works inside the class.')),
]);
