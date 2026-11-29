// Dział 9: Obiekty – stan po konstruktorze, metody zmieniające stan
const KONTO = PK('bank', c`public class Konto {

    private final String wlasciciel;
    private double saldo;
    private int liczbaOperacji;

    public Konto(String wlasciciel) {
        this.wlasciciel = wlasciciel;
        this.saldo = 0;
    }

    public Konto(String wlasciciel, double saldoPoczatkowe) {
        this.wlasciciel = wlasciciel;
        this.saldo = saldoPoczatkowe;
    }

    public String getWlasciciel() {
        return wlasciciel;
    }

    public double getSaldo() {
        return saldo;
    }

    public int getLiczbaOperacji() {
        return liczbaOperacji;
    }

    // wpłata musi być dodatnia; zwraca true, gdy się udała
    public boolean wplacSrodki(double kwota) {
        if (kwota <= 0) {
            return false;
        }
        saldo += kwota;
        liczbaOperacji++;
        return true;
    }

    // wypłata nie może przekroczyć salda
    public boolean wyplac(double kwota) {
        if (kwota <= 0 || kwota > saldo) {
            return false;
        }
        saldo -= kwota;
        liczbaOperacji++;
        return true;
    }
}`);
const LICZNIK = PK('licznik', c`public class Licznik {

    private int wartosc;
    private final int maks;

    public Licznik(int maks) {
        this.maks = maks;
    }

    public int getWartosc() {
        return wartosc;
    }

    // po osiągnięciu maks licznik wraca do 0
    public void zwiekszLicznik() {
        wartosc++;
        if (wartosc > maks) {
            wartosc = 0;
        }
    }

    public void resetuj() {
        wartosc = 0;
    }
}`);
const UZYTK = PK('konta', c`public class Uzytkownik {

    private String haslo;
    private int bledneProby;

    public Uzytkownik(String haslo) {
        this.haslo = haslo;
    }

    public boolean czyZablokowany() {
        return bledneProby >= 3;
    }

    public int getBledneProby() {
        return bledneProby;
    }

    public boolean zaloguj(String podane) {
        if (czyZablokowany()) {
            return false;
        }
        if (haslo.equals(podane)) {
            bledneProby = 0;
            return true;
        }
        bledneProby++;
        return false;
    }

    // nowe hasło: co najmniej 8 znaków i inne niż stare
    public boolean zmienHaslo(String stare, String nowe) {
        if (!haslo.equals(stare) || nowe.length() < 8 || nowe.equals(stare)) {
            return false;
        }
        haslo = nowe;
        return true;
    }
}`);
const KT = (tests, o, src) => ({ 'Konto.java': src || KONTO, 'KontoTest.java': JT('bank', 'KontoTest', tests, o) });
const LT2 = (tests, o, src) => ({ 'Licznik.java': src || LICZNIK, 'LicznikTest.java': JT('licznik', 'LicznikTest', tests, o) });
const UT = (tests, o, src) => ({ 'Uzytkownik.java': src || UZYTK, 'UzytkownikTest.java': JT('konta', 'UzytkownikTest', tests, o) });
const U_INIT = { fields: 'private Uzytkownik u;', init: 'u = new Uzytkownik("Kapibara1");' };

CH({
  id: 'obiekty',
  icon: { strazak: '🚒', fotograf: '📷', nauczyciel: '🎒' },
  name: { neutral: T('Testowanie obiektów', 'Testing objects'), strazak: T('Stan wozu po akcji', 'Truck status after a call-out'), fotograf: T('Ustawienia aparatu', 'Camera settings'), nauczyciel: T('Konto ucznia', 'A student account') },
  topic: T('stan po konstruktorze, metody zmieniające pola (wplacSrodki, zwiekszLicznik, zmienHaslo), wartości zwracane i niezmieniony stan przy błędzie', 'state after the constructor, methods changing fields (wplacSrodki, zwiekszLicznik, zmienHaslo), return values and unchanged state on error'),
  outcomes: T('Testuje klasy: stan obiektu po utworzeniu, po każdej operacji i po operacji odrzuconej.', 'Tests classes: the object state after creation, after each operation and after a rejected operation.'),
  lessons: [
    {
      id: 'java-konstruktor', title: T('Stan po utworzeniu obiektu', 'State after creating an object'),
      theory: T(`<p>Pierwszy test każdej klasy: <b>co zawiera obiekt zaraz po konstruktorze</b>. Pola prywatne odczytujesz getterami:</p>
${PRE(KONTO)}
${PRE(JT('bank', 'KontoTest', [['konstruktor_tylkoWlasciciel_saldo0', 'Konto k = new Konto("Kapi");\nassertEquals("Kapi", k.getWlasciciel());\nassertEquals(0.0, k.getSaldo(), 0.001);\nassertEquals(0, k.getLiczbaOperacji());']]))}
${TABLE(['pole', 'wartość domyślna w Javie'], [
  ['<code>int</code>, <code>long</code>, <code>double</code>', '<code>0</code> / <code>0.0</code>'],
  ['<code>boolean</code>', '<code>false</code>'],
  ['obiekty (<code>String</code>, listy…)', '<code>null</code>'],
])}
<p>Kilka asercji o stanie <b>jednego</b> obiektu po <b>jednym</b> działaniu to wciąż jeden test. Gdy chcesz zobaczyć wszystkie rozbieżności naraz, użyj <code>assertAll</code>:</p>
${PRE('assertAll(\n    () -> assertEquals("Kapi", k.getWlasciciel()),\n    () -> assertEquals(100.0, k.getSaldo(), 0.001)\n);')}
${EXAM('arkusz często zawiera klasę z konstruktorem i polami („Konto”, „Samochód”, „Uczeń”). Zacznij od testu konstruktora – sprawdź każde pole.')}`,
      `<p>The first test of every class: <b>what the object holds right after the constructor</b>. Read private fields through getters:</p>
${PRE(KONTO)}
${PRE(JT('bank', 'KontoTest', [['konstruktor_tylkoWlasciciel_saldo0', 'Konto k = new Konto("Kapi");\nassertEquals("Kapi", k.getWlasciciel());\nassertEquals(0.0, k.getSaldo(), 0.001);\nassertEquals(0, k.getLiczbaOperacji());']]))}
${TABLE(['field', 'default value in Java'], [
  ['<code>int</code>, <code>long</code>, <code>double</code>', '<code>0</code> / <code>0.0</code>'],
  ['<code>boolean</code>', '<code>false</code>'],
  ['objects (<code>String</code>, lists…)', '<code>null</code>'],
])}
<p>Several assertions about the state of <b>one</b> object after <b>one</b> action are still one test. When you want to see all mismatches at once, use <code>assertAll</code>:</p>
${PRE('assertAll(\n    () -> assertEquals("Kapi", k.getWlasciciel()),\n    () -> assertEquals(100.0, k.getSaldo(), 0.001)\n);')}
${EXAM('the sheet often contains a class with a constructor and fields (“Konto”, “Samochód”, “Uczeń”). Start with a constructor test – check every field.')}`),
      ex: [
        EX(KT([['konstruktor_tylkoWlasciciel', 'Konto k = new Konto("Kapi");\nassertEquals("Kapi", k.getWlasciciel());\nassertEquals(0.0, k.getSaldo(), 0.001);'], ['konstruktor_zSaldem', 'Konto k = new Konto("Kapi", 250.0);\nassertAll(\n    () -> assertEquals("Kapi", k.getWlasciciel()),\n    () -> assertEquals(250.0, k.getSaldo(), 0.001),\n    () -> assertEquals(0, k.getLiczbaOperacji())\n);']]), T('Dwa konstruktory, dwa testy stanu początkowego.', 'Two constructors, two tests of the initial state.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaką wartość ma pole <code>int liczbaOperacji</code> zaraz po konstruktorze, który go nie ustawia?', 'What is the value of the <code>int liczbaOperacji</code> field right after a constructor that does not set it?'), ['0', 'null', '-1', T('losową', 'random')], T('Pola liczbowe mają domyślnie 0.', 'Numeric fields default to 0.')),
        QZ(1, T('Jak test odczyta prywatne pole <code>saldo</code>?', 'How does a test read the private <code>saldo</code> field?'), [T('przez getter getSaldo()', 'via the getSaldo() getter'), 'k.saldo', T('nie da się', 'it cannot'), T('przez refleksję zawsze', 'always via reflection')], T('Testujemy publiczny interfejs klasy – gettery.', 'We test the public interface of the class – getters.')),
        QZ(1, T('Czym różni się <code>assertAll</code> od kilku osobnych asercji?', 'How does <code>assertAll</code> differ from several separate assertions?'), [T('sprawdza wszystkie i zgłasza wszystkie porażki naraz', 'it checks all and reports all failures at once'), T('niczym', 'not at all'), T('zatrzymuje się na pierwszej', 'it stops at the first one'), T('działa tylko dla liczb', 'it works only for numbers')], T('Zwykła asercja przerywa test. <code>assertAll</code> wykonuje każdą lambdę i zbiera błędy („Multiple Failures”).', 'A normal assertion stops the test. <code>assertAll</code> runs each lambda and collects the errors (“Multiple Failures”).')),
        FILL(1, T('Uzupełnij oczekiwane saldo konta utworzonego z kwotą 300.', 'Complete the expected balance of an account created with 300.'), KT([['konstruktor_300', 'Konto k = new Konto("Ola", 300.0);\nassertEquals(___, k.getSaldo(), 0.001);']]), [['300.0', '300', '300.00']], T('Drugi konstruktor ustawia saldo początkowe: 300.0.', 'The second constructor sets the initial balance: 300.0.')),
        FILL(1, T('Uzupełnij getter właściciela.', 'Complete the owner getter.'), KT([['konstruktor_wlasciciel', 'Konto k = new Konto("Ola");\nassertEquals("Ola", k.___());']]), ['getWlasciciel'], T('<code>k.getWlasciciel()</code> – konwencja nazw getterów w Javie: <code>get</code> + nazwa pola.', '<code>k.getWlasciciel()</code> – the Java getter naming convention: <code>get</code> + the field name.')),
        RES(2, KT([['k1', 'assertEquals(0.0, new Konto("A").getSaldo(), 0.001);'], ['k2', 'assertEquals(0, new Konto("A", 50).getLiczbaOperacji());'], ['k3', 'assertEquals("A", new Konto("A", 50).getWlasciciel());'], ['k4', 'assertEquals(0.0, new Konto("A", 50).getSaldo(), 0.001);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Konto z saldem początkowym 50 ma saldo 50, nie 0.', 'An account with an initial balance of 50 has 50, not 0.')),
        RES(2, KT([['assertAll_dwaBledy', 'Konto k = new Konto("Kapi", 10);\nassertAll(\n    () -> assertEquals("Kapibara", k.getWlasciciel()),\n    () -> assertEquals(20.0, k.getSaldo(), 0.001)\n);'], ['ok', 'assertEquals("Kapi", new Konto("Kapi").getWlasciciel());']]), [[1, 1], [0, 2], [1, 2], [2, 0]], T('<code>assertAll</code> z dwoma błędami to nadal <b>jeden</b> czerwony test (z dwiema porażkami w komunikacie).', '<code>assertAll</code> with two errors is still <b>one</b> red test (with two failures in the message).')),
        BUG(2, KT([['konstruktor_zSaldem', 'Konto k = new Konto("Kapi", 99.0);\nassertEquals(99.0, k.getSaldo(), 0.001);']], {}, KONTO.replace('        this.saldo = saldoPoczatkowe;', '        saldo = saldo;')), '        saldo = saldo;', '        this.saldo = saldoPoczatkowe;', T('<code>saldo = saldo</code> przypisuje pole samo sobie. Trzeba przypisać parametr: <code>this.saldo = saldoPoczatkowe;</code>.', '<code>saldo = saldo</code> assigns the field to itself. Assign the parameter: <code>this.saldo = saldoPoczatkowe;</code>.'), { file: 'Konto.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('bank', 'Konto a = new Konto("Ola", 10);\nKonto b = a;\nb.wplacSrodki(5);\nSystem.out.println(a.getSaldo());\nSystem.out.println(a == b);'), 'Konto.java': KONTO }, ['15.0\ntrue', '10.0\nfalse', '15.0\nfalse', '10.0\ntrue'], T('<code>b = a</code> kopiuje referencję – to ten sam obiekt. Wpłata przez <code>b</code> zmienia saldo widziane przez <code>a</code>.', '<code>b = a</code> copies the reference – it is the same object. A deposit through <code>b</code> changes the balance seen through <code>a</code>.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test konstruktora z saldem początkowym: właściciel, saldo i liczba operacji (0).', 'Write a test of the constructor with an initial balance: owner, balance and operation count (0).'),
          { 'Konto.java': KONTO }, 'KontoTest.java', JT('bank', 'KontoTest', [['konstruktor_zSaldem', 'Konto k = new Konto("Ola", 120.0);\n']]),
          JT('bank', 'KontoTest', [['konstruktor_zSaldem', 'Konto k = new Konto("Ola", 120.0);\nassertEquals("Ola", k.getWlasciciel());\nassertEquals(120.0, k.getSaldo(), 0.001);\nassertEquals(0, k.getLiczbaOperacji());']]),
          [[T('saldo nie ustawiane', 'balance not set'), '        this.saldo = saldoPoczatkowe;', '        this.saldo = 0;'], [T('właściciel nie ustawiany', 'owner not set'), '        this.wlasciciel = wlasciciel;\n        this.saldo = saldoPoczatkowe;', '        this.wlasciciel = "?";\n        this.saldo = saldoPoczatkowe;'], [T('licznik zaczyna od 1', 'counter starts at 1'), '        this.saldo = saldoPoczatkowe;', '        this.saldo = saldoPoczatkowe;\n        liczbaOperacji = 1;']],
          T('Trzy asercje – po jednej na każde pole ustawiane przez konstruktor.', 'Three assertions – one for each field set by the constructor.')),
        IMPL(3, T('Napisz klasę <code>Licznik</code>: konstruktor z maksimum, <code>getWartosc()</code> (na start 0).', 'Write <code>Licznik</code>: a constructor with a maximum, <code>getWartosc()</code> (0 at start).'),
          { 'LicznikTest.java': JT('licznik', 'LicznikTest', [['nowy_wartosc0', 'assertEquals(0, new Licznik(9).getWartosc());'], ['nowy_innyMaks_wartosc0', 'assertEquals(0, new Licznik(3).getWartosc());']]) }, 'Licznik.java',
          PK('licznik', 'public class Licznik {\n}'), PK('licznik', 'public class Licznik {\n\n    private int wartosc;\n    private final int maks;\n\n    public Licznik(int maks) {\n        this.maks = maks;\n    }\n\n    public int getWartosc() {\n        return wartosc;\n    }\n}'),
          T('Pola <code>int wartosc</code> i <code>final int maks</code>, konstruktor <code>public Licznik(int maks) { this.maks = maks; }</code> i getter.', 'Fields <code>int wartosc</code> and <code>final int maks</code>, the constructor <code>public Licznik(int maks) { this.maks = maks; }</code> and a getter.')),
        TESTS(3, T('Napisz test konstruktora <code>Konto(String)</code> z <code>assertAll</code>: właściciel, saldo 0 i liczba operacji 0.', 'Write a test of the <code>Konto(String)</code> constructor with <code>assertAll</code>: owner, balance 0 and operation count 0.'),
          { 'Konto.java': KONTO }, 'KontoTest.java', JT('bank', 'KontoTest', [['konstruktor_tylkoWlasciciel', 'Konto k = new Konto("Jan");\n']]),
          JT('bank', 'KontoTest', [['konstruktor_tylkoWlasciciel', 'Konto k = new Konto("Jan");\nassertAll(\n    () -> assertEquals("Jan", k.getWlasciciel()),\n    () -> assertEquals(0.0, k.getSaldo(), 0.001),\n    () -> assertEquals(0, k.getLiczbaOperacji())\n);']]),
          [[T('saldo startowe 100', 'starting balance 100'), '        this.saldo = 0;', '        this.saldo = 100;'], [T('właściciel null', 'owner null'), '        this.wlasciciel = wlasciciel;\n        this.saldo = 0;', '        this.wlasciciel = null;\n        this.saldo = 0;']],
          T('<code>assertAll(() -&gt; assertEquals("Jan", k.getWlasciciel()), () -&gt; assertEquals(0.0, k.getSaldo(), 0.001), …);</code>', '<code>assertAll(() -&gt; assertEquals("Jan", k.getWlasciciel()), () -&gt; assertEquals(0.0, k.getSaldo(), 0.001), …);</code>'),
          { need: [['assertAll', 'Użyj assertAll.', 'Use assertAll.']] }),
        QZ(3, T('Dlaczego pole <code>wlasciciel</code> jest <code>final</code>?', 'Why is the <code>wlasciciel</code> field <code>final</code>?'), [T('bo po konstruktorze nie można go zmienić', 'because it cannot change after the constructor'), T('bo jest prywatne', 'because it is private'), T('bo to String', 'because it is a String'), T('żeby test był szybszy', 'to make the test faster')], T('<code>final</code> = przypisanie tylko raz (w konstruktorze). Kompilator pilnuje, że nikt go później nie nadpisze.', '<code>final</code> = assigned only once (in the constructor). The compiler ensures nobody overwrites it later.')),
      ],
    },
    {
      id: 'java-metody', title: T('Metody zmieniające stan', 'Methods that change state'),
      theory: T(`<p>Test metody zmieniającej stan ma schemat: <b>stan przed</b> (Arrange) → <b>wywołanie</b> (Act) → <b>stan po</b> (Assert). Sprawdzaj wszystko, co metoda zmienia – i wartość, którą zwraca:</p>
${PRE(JT('bank', 'KontoTest', [['wplacSrodki_50_zwiekszaSaldoILicznik', 'Konto k = new Konto("Kapi", 100);\nboolean ok = k.wplacSrodki(50);\nassertTrue(ok);\nassertEquals(150.0, k.getSaldo(), 0.001);\nassertEquals(1, k.getLiczbaOperacji());']]))}
${PRE(LICZNIK)}
<p>Licznik ma <b>zawijanie</b>: po wartości <code>maks</code> wraca do 0. To przypadek brzegowy, który trzeba przetestować osobno – zwiększając licznik w pętli dokładnie <code>maks + 1</code> razy.</p>
${TIP('w teście zawijania policz na kartce: licznik z <code>maks = 3</code> przyjmuje kolejno 1, 2, 3, 0.')}`,
      `<p>A test of a state-changing method follows the scheme: <b>state before</b> (Arrange) → <b>call</b> (Act) → <b>state after</b> (Assert). Check everything the method changes – and the value it returns:</p>
${PRE(JT('bank', 'KontoTest', [['wplacSrodki_50_zwiekszaSaldoILicznik', 'Konto k = new Konto("Kapi", 100);\nboolean ok = k.wplacSrodki(50);\nassertTrue(ok);\nassertEquals(150.0, k.getSaldo(), 0.001);\nassertEquals(1, k.getLiczbaOperacji());']]))}
${PRE(LICZNIK)}
<p>The counter <b>wraps around</b>: after <code>maks</code> it goes back to 0. That is an edge case to test separately – incrementing the counter in a loop exactly <code>maks + 1</code> times.</p>
${TIP('for the wrap test count on paper: a counter with <code>maks = 3</code> takes 1, 2, 3, 0 in turn.')}`),
      ex: [
        EX(KT([['wplacSrodki_50', 'Konto k = new Konto("Kapi", 100);\nassertTrue(k.wplacSrodki(50));\nassertEquals(150.0, k.getSaldo(), 0.001);\nassertEquals(1, k.getLiczbaOperacji());'], ['wyplac_30', 'Konto k = new Konto("Kapi", 100);\nassertTrue(k.wyplac(30));\nassertEquals(70.0, k.getSaldo(), 0.001);']]), T('Wpłata i wypłata: wynik, saldo i licznik.', 'Deposit and withdrawal: result, balance and counter.'), { scene: { s: 'tests' } }),
        EX(LT2([['zwieksz_trzyRazy', 'Licznik l = new Licznik(9);\nfor (int i = 0; i < 3; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(3, l.getWartosc());'], ['zwieksz_zawija', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 4; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(0, l.getWartosc());']]), T('Licznik: zwykłe zwiększanie i zawijanie po maksimum.', 'Counter: normal increments and wrapping after the maximum.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Konto ma 100 zł. Po <code>wplacSrodki(50)</code> saldo wynosi…', 'An account has 100 zł. After <code>wplacSrodki(50)</code> the balance is…'), ['150.0', '50.0', '100.0', '5000.0'], T('100 + 50 = 150.', '100 + 50 = 150.')),
        QZ(1, T('Licznik z <code>maks = 3</code>, nowy. Jaką wartość ma po 4 wywołaniach <code>zwiekszLicznik()</code>?', 'A new counter with <code>maks = 3</code>. What is its value after 4 <code>zwiekszLicznik()</code> calls?'), ['0', '4', '3', '1'], T('1, 2, 3, a czwarte przekracza maks → 0.', '1, 2, 3, and the fourth exceeds maks → 0.')),
        QZ(1, T('Co sprawdzić po udanej wpłacie, oprócz salda?', 'What else should you check after a successful deposit, besides the balance?'), [T('wartość zwróconą i licznik operacji', 'the return value and the operation counter'), T('nazwę klasy', 'the class name'), T('czy konto jest final', 'whether the account is final'), T('nic więcej', 'nothing else')], T('Metoda zmienia dwa pola i zwraca <code>boolean</code> – każda z tych rzeczy może być zepsuta.', 'The method changes two fields and returns a <code>boolean</code> – each of these may be broken.')),
        FILL(1, T('Uzupełnij oczekiwane saldo po wypłacie 40 zł ze 100 zł.', 'Complete the expected balance after withdrawing 40 from 100.'), KT([['wyplac_40', 'Konto k = new Konto("A", 100);\nk.wyplac(40);\nassertEquals(___, k.getSaldo(), 0.001);']]), [['60.0', '60', '60.00']], T('100 − 40 = 60.', '100 − 40 = 60.')),
        FILL(1, T('Uzupełnij wartość licznika po 2 zwiększeniach.', 'Complete the counter value after 2 increments.'), LT2([['zwieksz_dwa', 'Licznik l = new Licznik(5);\nl.zwiekszLicznik();\nl.zwiekszLicznik();\nassertEquals(___, l.getWartosc());']]), ['2'], T('0 → 1 → 2.', '0 → 1 → 2.')),
        RES(2, KT([['wplac_dwieWplaty', 'Konto k = new Konto("A");\nk.wplacSrodki(10);\nk.wplacSrodki(15);\nassertEquals(25.0, k.getSaldo(), 0.001);'], ['wplac_licznik', 'Konto k = new Konto("A");\nk.wplacSrodki(10);\nk.wplacSrodki(15);\nassertEquals(2, k.getLiczbaOperacji());'], ['wyplac_licznik', 'Konto k = new Konto("A", 50);\nk.wyplac(10);\nk.wplacSrodki(5);\nassertEquals(3, k.getLiczbaOperacji());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Wypłata i wpłata to 2 operacje, nie 3.', 'A withdrawal and a deposit are 2 operations, not 3.')),
        WHICH(2, LT2([['maks0_zawsze0', 'Licznik l = new Licznik(0);\nl.zwiekszLicznik();\nassertEquals(0, l.getWartosc());'], ['reset', 'Licznik l = new Licznik(5);\nl.zwiekszLicznik();\nl.resetuj();\nassertEquals(0, l.getWartosc());'], ['naMaks', 'Licznik l = new Licznik(2);\nl.zwiekszLicznik();\nl.zwiekszLicznik();\nassertEquals(0, l.getWartosc());']]), ['naMaks()', 'maks0_zawsze0()', '—', 'naMaks(), reset()'], T('Po 2 zwiększeniach licznik z maks 2 ma wartość 2 – zawija dopiero przy przekroczeniu.', 'After 2 increments a counter with maks 2 is 2 – it wraps only when exceeding.')),
        BUG(2, LT2([['zawija', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 4; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(0, l.getWartosc());'], ['trzy', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 3; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(3, l.getWartosc());']], {}, LICZNIK.replace('if (wartosc > maks) {', 'if (wartosc >= maks) {')), 'if (wartosc >= maks) {', 'if (wartosc > maks) {', T('Wartość <code>maks</code> jest dozwolona – zawijamy dopiero, gdy ją przekroczymy.', 'The <code>maks</code> value is allowed – we wrap only when it is exceeded.'), { file: 'Licznik.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('licznik', 'Licznik l = new Licznik(2);\nfor (int i = 0; i < 5; i++) {\n    l.zwiekszLicznik();\n    System.out.print(l.getWartosc() + " ");\n}\nSystem.out.println();'), 'Licznik.java': LICZNIK }, ['1 2 0 1 2', '1 2 3 4 5', '0 1 2 0 1', '1 2 0 0 0'], T('Maks 2: 1, 2, potem zawinięcie do 0, i dalej 1, 2.', 'Maks 2: 1, 2, then wrap to 0, then 1, 2.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test wpłaty 50 zł na konto ze 100 zł: wynik <code>true</code>, saldo 150 i licznik 1.', 'Write a test of depositing 50 to an account with 100: result <code>true</code>, balance 150 and counter 1.'),
          { 'Konto.java': KONTO }, 'KontoTest.java', JT('bank', 'KontoTest', [['wplacSrodki_50', 'Konto k = new Konto("Kapi", 100);\n']]),
          JT('bank', 'KontoTest', [['wplacSrodki_50', 'Konto k = new Konto("Kapi", 100);\nboolean ok = k.wplacSrodki(50);\nassertTrue(ok);\nassertEquals(150.0, k.getSaldo(), 0.001);\nassertEquals(1, k.getLiczbaOperacji());']]),
          [[T('nie zwiększa licznika', 'does not increment the counter'), '        saldo += kwota;\n        liczbaOperacji++;', '        saldo += kwota;'], [T('zwraca false', 'returns false'), '        liczbaOperacji++;\n        return true;\n    }\n\n    // wypłata', '        liczbaOperacji++;\n        return false;\n    }\n\n    // wypłata'], [T('nadpisuje saldo', 'overwrites the balance'), 'saldo += kwota;', 'saldo = kwota;']],
          T('Trzy asercje: <code>assertTrue(ok)</code>, saldo 150 (wykrywa nadpisanie) i licznik 1.', 'Three assertions: <code>assertTrue(ok)</code>, balance 150 (catches overwriting) and counter 1.')),
        IMPL(3, T('Dopisz w <code>Licznik</code> metodę <code>zwiekszLicznik()</code> z zawijaniem do 0 po przekroczeniu <code>maks</code>.', 'Add <code>zwiekszLicznik()</code> to <code>Licznik</code>, wrapping to 0 after exceeding <code>maks</code>.'),
          { 'LicznikTest.java': JT('licznik', 'LicznikTest', [['jeden', 'Licznik l = new Licznik(3);\nl.zwiekszLicznik();\nassertEquals(1, l.getWartosc());'], ['naMaks', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 3; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(3, l.getWartosc());'], ['zawija', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 4; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(0, l.getWartosc());'], ['poZawinieciu', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 6; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(2, l.getWartosc());']]) }, 'Licznik.java',
          LICZNIK.replace('        wartosc++;\n        if (wartosc > maks) {\n            wartosc = 0;\n        }\n', ''), LICZNIK,
          T('<code>wartosc++; if (wartosc &gt; maks) wartosc = 0;</code>', '<code>wartosc++; if (wartosc &gt; maks) wartosc = 0;</code>')),
        TESTS(3, T('Napisz testy licznika z <code>maks = 3</code>: po 3 zwiększeniach wartość 3, po 4 – zawinięcie do 0.', 'Write tests of a counter with <code>maks = 3</code>: after 3 increments the value is 3, after 4 – wrap to 0.'),
          { 'Licznik.java': LICZNIK }, 'LicznikTest.java', JT('licznik', 'LicznikTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('licznik', 'LicznikTest', [['trzy_wartosc3', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 3; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(3, l.getWartosc());'], ['cztery_zawija', 'Licznik l = new Licznik(3);\nfor (int i = 0; i < 4; i++) {\n    l.zwiekszLicznik();\n}\nassertEquals(0, l.getWartosc());']]),
          [[T('zawija za wcześnie (>=)', 'wraps too early (>=)'), 'if (wartosc > maks) {', 'if (wartosc >= maks) {'], [T('nie zawija', 'does not wrap'), '            wartosc = 0;\n        }\n    }\n\n    public void resetuj', '            wartosc = maks;\n        }\n    }\n\n    public void resetuj'], [T('zawija na 1', 'wraps to 1'), '            wartosc = 0;\n        }\n    }\n\n    public void resetuj', '            wartosc = 1;\n        }\n    }\n\n    public void resetuj']],
          T('Wartość na samym maksimum (3) i tuż za nim (0) – klasyczna para wartości brzegowych.', 'The value at the maximum itself (3) and just past it (0) – the classic boundary pair.'), { min: 2 }),
        QZ(3, T('Test woła <code>wplacSrodki(50)</code> i sprawdza tylko <code>assertTrue(wynik)</code>. Który błąd przeoczy?', 'A test calls <code>wplacSrodki(50)</code> and only checks <code>assertTrue(result)</code>. Which bug does it miss?'), [T('saldo się nie zmienia', 'the balance does not change'), T('metoda zwraca false', 'the method returns false'), T('metoda rzuca wyjątek', 'the method throws'), T('żadnego', 'none')], T('Zwracana wartość może być poprawna, choć stan obiektu jest zły. Sprawdzaj też saldo.', 'The return value may be right while the object state is wrong. Check the balance too.')),
      ],
    },
    {
      id: 'java-haslo-obiekt', title: T('zmienHaslo i blokada konta', 'zmienHaslo and account lockout'),
      theory: T(`<p>Gdy metoda <b>odrzuca</b> operację, ważne jest nie tylko <code>false</code>, ale też to, że <b>stan się nie zmienił</b>. Po odrzuconej zmianie hasła stare hasło nadal działa, a nowe – nie:</p>
${PRE(UZYTK)}
${TABLE(['scenariusz', 'co sprawdzić'], [
  ['zmiana poprawna', '<code>true</code>; logowanie nowym hasłem działa, starym – nie'],
  ['złe stare hasło', '<code>false</code>; stare hasło dalej działa'],
  ['nowe za krótkie (7 znaków)', '<code>false</code>; stan bez zmian'],
  ['3 błędne logowania', '<code>czyZablokowany()</code>; nawet dobre hasło już nie wpuszcza'],
  ['2 błędne + 1 dobre', 'licznik błędów wraca do 0'],
])}
${EXAM('„sprawdź, że po nieudanej operacji obiekt pozostaje w stanie sprzed operacji” – to częsty wymóg. Test: Arrange, nieudany Act, a w Assert odczyt stanu.')}`,
      `<p>When a method <b>rejects</b> an operation, it matters not only that it returns <code>false</code>, but also that <b>the state did not change</b>. After a rejected password change the old password still works and the new one does not:</p>
${PRE(UZYTK)}
${TABLE(['scenario', 'what to check'], [
  ['valid change', '<code>true</code>; logging in with the new password works, the old one does not'],
  ['wrong old password', '<code>false</code>; the old password still works'],
  ['new one too short (7 characters)', '<code>false</code>; state unchanged'],
  ['3 failed logins', '<code>czyZablokowany()</code>; even the right password no longer lets you in'],
  ['2 failed + 1 good', 'the failure counter goes back to 0'],
])}
${EXAM('“check that after a failed operation the object stays in its previous state” – a common requirement. Test: Arrange, a failed Act, and read the state in Assert.')}`),
      ex: [
        EX(UT([['zmienHaslo_poprawne', 'assertTrue(u.zmienHaslo("Kapibara1", "Pomarancza2"));\nassertTrue(u.zaloguj("Pomarancza2"));'], ['zmienHaslo_zaKrotkie_staneBezZmian', 'assertFalse(u.zmienHaslo("Kapibara1", "Krotkie"));\nassertTrue(u.zaloguj("Kapibara1"));'], ['zaloguj_trzyBledy_blokada', 'u.zaloguj("x");\nu.zaloguj("y");\nu.zaloguj("z");\nassertTrue(u.czyZablokowany());\nassertFalse(u.zaloguj("Kapibara1"));']], U_INIT), T('Udana zmiana, odrzucona zmiana (stan bez zmian) i blokada po 3 błędach.', 'A successful change, a rejected change (state unchanged) and the lockout after 3 errors.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Po ilu błędnych logowaniach konto jest blokowane?', 'After how many failed logins is the account locked?'), ['3', '1', '2', '5'], T('<code>bledneProby &gt;= 3</code>.', '<code>bledneProby &gt;= 3</code>.')),
        QZ(1, T('Zmiana hasła się nie udała. Co jeszcze warto sprawdzić oprócz <code>false</code>?', 'A password change failed. What else is worth checking besides <code>false</code>?'), [T('że stare hasło nadal działa', 'that the old password still works'), T('że nowe hasło działa', 'that the new password works'), T('liczbę znaków nowego hasła', 'the length of the new password'), T('nic', 'nothing')], T('Odrzucona operacja nie może zmienić stanu obiektu.', 'A rejected operation must not change the object state.')),
        QZ(1, T('Czy hasło „Pies1234” (8 znaków) spełnia warunek długości?', 'Does the password “Pies1234” (8 characters) meet the length rule?'), [T('tak – co najmniej 8', 'yes – at least 8'), T('nie – musi mieć ponad 8', 'no – it must have over 8'), T('nie – brak znaku specjalnego', 'no – no special character'), T('zależy od starego hasła', 'it depends on the old password')], T('<code>nowe.length() &lt; 8</code> odrzuca tylko krótsze niż 8.', '<code>nowe.length() &lt; 8</code> rejects only those shorter than 8.')),
        FILL(1, T('Uzupełnij asercję: po zmianie hasła logowanie nowym hasłem działa.', 'Complete the assertion: after the change, logging in with the new password works.'), UT([['zmien_iZaloguj', 'u.zmienHaslo("Kapibara1", "NoweHaslo9");\n___(u.zaloguj("NoweHaslo9"));']], U_INIT), ['assertTrue'], T('<code>assertTrue(u.zaloguj("NoweHaslo9"));</code>', '<code>assertTrue(u.zaloguj("NoweHaslo9"));</code>')),
        FILL(1, T('Uzupełnij liczbę błędnych prób po dwóch nieudanych logowaniach.', 'Complete the number of failed attempts after two failed logins.'), UT([['dwaBledy', 'u.zaloguj("a");\nu.zaloguj("b");\nassertEquals(___, u.getBledneProby());']], U_INIT), ['2'], T('Każde błędne logowanie zwiększa licznik o 1.', 'Each failed login increments the counter by 1.')),
        RES(2, UT([['zleStare', 'assertFalse(u.zmienHaslo("zle", "NoweHaslo9"));'], ['takieSamo', 'assertFalse(u.zmienHaslo("Kapibara1", "Kapibara1"));'], ['osiemZnakow', 'assertTrue(u.zmienHaslo("Kapibara1", "Abcdefg8"));'], ['siedemZnakow', 'assertTrue(u.zmienHaslo("Kapibara1", "Abcdef7"));']], U_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('7 znaków to za mało – <code>zmienHaslo</code> zwraca <code>false</code>.', '7 characters are too few – <code>zmienHaslo</code> returns <code>false</code>.')),
        WHICH(2, UT([['dwaBledyIDobre_zeruje', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("Kapibara1");\nassertEquals(0, u.getBledneProby());'], ['trzyBledy_blokada', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\nassertTrue(u.czyZablokowany());'], ['poBlokadzie_dobreHaslo', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\nassertTrue(u.zaloguj("Kapibara1"));']], U_INIT), ['poBlokadzie_dobreHaslo()', 'trzyBledy_blokada()', '—', 'dwaBledyIDobre_zeruje(), poBlokadzie_dobreHaslo()'], T('Zablokowane konto nie wpuszcza nawet z dobrym hasłem.', 'A locked account does not let you in even with the right password.')),
        BUG(2, UT([['zleStare_stareDziala', 'assertFalse(u.zmienHaslo("zle", "NoweHaslo9"));\nassertTrue(u.zaloguj("Kapibara1"));']], U_INIT, UZYTK.replace('        if (!haslo.equals(stare) || nowe.length() < 8 || nowe.equals(stare)) {\n            return false;\n        }\n        haslo = nowe;', '        haslo = nowe;\n        if (!haslo.equals(stare) || nowe.length() < 8 || nowe.equals(stare)) {\n            return false;\n        }')), '        haslo = nowe;', '        if (!haslo.equals(stare) || nowe.length() < 8 || nowe.equals(stare)) { return false; } haslo = nowe;', T('Hasło jest zmieniane <b>przed</b> sprawdzeniem warunków – nawet odrzucona zmiana nadpisuje stan.', 'The password is changed <b>before</b> checking the conditions – even a rejected change overwrites the state.'), { file: 'Uzytkownik.java', noerr: true, fixcheck: false }),
        OUT(2, { 'Main.java': MAIN('konta', 'Uzytkownik u = new Uzytkownik("Tajne123");\nfor (String h : new String[] {"a", "b", "Tajne123", "c"}) {\n    System.out.print(u.zaloguj(h) + " " + u.getBledneProby() + " | ");\n}\nSystem.out.println();'), 'Uzytkownik.java': UZYTK }, ['false 1 | false 2 | true 0 | false 1 | ', 'false 1 | false 2 | true 2 | false 3 | ', 'false 1 | false 2 | false 3 | false 3 | ', 'false 0 | false 0 | true 0 | false 0 | '], T('Dobre hasło zeruje licznik błędów, więc po kolejnym błędzie jest znów 1.', 'The right password resets the failure counter, so after the next error it is 1 again.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test odrzuconej zmiany hasła (nowe za krótkie): wynik <code>false</code>, a stare hasło dalej działa.', 'Write a test of a rejected password change (new one too short): result <code>false</code>, and the old password still works.'),
          { 'Uzytkownik.java': UZYTK }, 'UzytkownikTest.java', JT('konta', 'UzytkownikTest', [['zmienHaslo_zaKrotkie', '']], U_INIT),
          JT('konta', 'UzytkownikTest', [['zmienHaslo_zaKrotkie', 'assertFalse(u.zmienHaslo("Kapibara1", "Krotkie"));\nassertTrue(u.zaloguj("Kapibara1"));']], U_INIT),
          [[T('brak sprawdzenia długości', 'no length check'), ' || nowe.length() < 8', ''], [T('zmienia hasło mimo odrzucenia', 'changes the password despite rejecting'), '        if (!haslo.equals(stare) || nowe.length() < 8 || nowe.equals(stare)) {\n            return false;', '        if (!haslo.equals(stare) || nowe.length() < 8 || nowe.equals(stare)) {\n            haslo = nowe;\n            return false;']],
          T('Dwie asercje: wynik <code>false</code> i <code>assertTrue(u.zaloguj("Kapibara1"))</code> – ta druga wykrywa zmianę stanu mimo odrzucenia.', 'Two assertions: the <code>false</code> result and <code>assertTrue(u.zaloguj("Kapibara1"))</code> – the second catches the state change despite rejection.')),
        IMPL(3, T('Napisz <code>zaloguj</code>: 3 błędy blokują konto, poprawne hasło zeruje licznik błędów.', 'Write <code>zaloguj</code>: 3 errors lock the account, the right password resets the failure counter.'),
          { 'UzytkownikTest.java': JT('konta', 'UzytkownikTest', [['dobre', 'assertTrue(u.zaloguj("Kapibara1"));'], ['zle', 'assertFalse(u.zaloguj("x"));\nassertEquals(1, u.getBledneProby());'], ['zeruje', 'u.zaloguj("x");\nu.zaloguj("Kapibara1");\nassertEquals(0, u.getBledneProby());'], ['blokada', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\nassertFalse(u.zaloguj("Kapibara1"));']], U_INIT) }, 'Uzytkownik.java',
          UZYTK.replace(UZYTK.slice(UZYTK.indexOf('        if (czyZablokowany()) {'), UZYTK.indexOf('    // nowe hasło')), '        return false;\n    }\n\n'), UZYTK,
          T('Najpierw <code>if (czyZablokowany()) return false;</code>, potem porównanie hasła: dobre – zeruj licznik i <code>true</code>, złe – <code>bledneProby++</code> i <code>false</code>.', 'First <code>if (czyZablokowany()) return false;</code>, then compare the password: right – reset the counter and <code>true</code>, wrong – <code>bledneProby++</code> and <code>false</code>.')),
        TESTS(3, T('Napisz testy blokady: po 2 błędach konto <b>nie</b> jest zablokowane, po 3 – jest, a dobre hasło już nie wpuszcza.', 'Write lockout tests: after 2 errors the account is <b>not</b> locked, after 3 – it is, and the right password no longer lets you in.'),
          { 'Uzytkownik.java': UZYTK }, 'UzytkownikTest.java', JT('konta', 'UzytkownikTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, U_INIT)),
          JT('konta', 'UzytkownikTest', [['dwaBledy_niezablokowane', 'u.zaloguj("a");\nu.zaloguj("b");\nassertFalse(u.czyZablokowany());'], ['trzyBledy_zablokowane', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\nassertTrue(u.czyZablokowany());\nassertFalse(u.zaloguj("Kapibara1"));']], U_INIT),
          [[T('blokada po 2', 'lock after 2'), 'return bledneProby >= 3;', 'return bledneProby >= 2;'], [T('blokada po 4', 'lock after 4'), 'return bledneProby >= 3;', 'return bledneProby >= 4;'], [T('blokada nie blokuje logowania', 'the lock does not block login'), '        if (czyZablokowany()) {\n            return false;\n        }\n        if (haslo', '        if (haslo']],
          T('2 i 3 błędy to para wartości brzegowych progu blokady. Logowanie po blokadzie sprawdza, że blokada naprawdę działa.', '2 and 3 errors are the boundary pair of the lock threshold. Logging in after the lock checks it really works.'), { min: 2 }),
        QZ(3, T('Która nazwa testu najlepiej opisuje scenariusz „złe stare hasło – zmiana odrzucona, stan bez zmian”?', 'Which test name best describes “wrong old password – change rejected, state unchanged”?'), ['zmienHaslo_zleStare_zwracaFalseIStareDziala', 'testHasla', 'zmienHaslo_dziala', 'blad1'], T('Wzór: metoda_scenariusz_oczekiwanyWynik.', 'The pattern: method_scenario_expectedResult.')),
        RES(3, UT([['zmianaPoBlokadzie', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\nassertTrue(u.zmienHaslo("Kapibara1", "NoweHaslo9"));']], U_INIT), [[1, 0], [0, 1], [0, 0], [1, 1]], T('<code>zmienHaslo</code> nie sprawdza blokady – zablokowany użytkownik może zmienić hasło. Test jest zielony, ale pokazuje lukę w logice, którą warto zgłosić.', '<code>zmienHaslo</code> does not check the lock – a locked user can change the password. The test is green but shows a logic gap worth reporting.')),
      ],
    },
  ],
});

// zadania praktyczne
const KTT = (tests, o) => JT('bank', 'KontoTest', tests, o);
const UZT = (tests, o) => JT('konta', 'UzytkownikTest', tests, o);
MORE('obiekty', 0, [
  TESTS(1, T('Napisz test konstruktora <code>Konto("Ola")</code>: saldo 0.0 i liczba operacji 0.', 'Write a test of the <code>Konto("Ola")</code> constructor: balance 0.0 and 0 operations.'), { 'Konto.java': KONTO }, 'KontoTest.java', KTT([['konstruktor_bezSalda', '']]),
    KTT([['konstruktor_bezSalda', 'Konto k = new Konto("Ola");\nassertEquals(0.0, k.getSaldo(), 0.001);\nassertEquals(0, k.getLiczbaOperacji());']]),
    [[T('saldo startowe 100', 'starting balance 100'), 'this.saldo = 0;', 'this.saldo = 100;'], [T('licznik od 1', 'the counter from 1'), 'private int liczbaOperacji;', 'private int liczbaOperacji = 1;']],
    T('Saldo to double – <code>assertEquals(0.0, k.getSaldo(), 0.001)</code>; liczba operacji to int.', 'The balance is a double – <code>assertEquals(0.0, k.getSaldo(), 0.001)</code>; the operation count is an int.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Konto</code> metodę <code>public boolean przelej(Konto cel, double kwota)</code> – wypłata z tego konta i wpłata na cel; gdy wypłata się nie uda, nic się nie zmienia i wynik to false.', 'The tests are ready. Add <code>public boolean przelej(Konto cel, double kwota)</code> to the <code>Konto</code> class – a withdrawal from this account and a deposit to the target; when the withdrawal fails, nothing changes and the result is false.'), { 'KontoTest.java': KTT([['przelej_50', 'Konto a = new Konto("Ala", 100);\nKonto b = new Konto("Bob");\nassertTrue(a.przelej(b, 50));\nassertEquals(50.0, a.getSaldo(), 0.001);\nassertEquals(50.0, b.getSaldo(), 0.001);'], ['przelej_zaDuzo', 'Konto a = new Konto("Ala", 10);\nKonto b = new Konto("Bob", 5);\nassertFalse(a.przelej(b, 20));\nassertEquals(10.0, a.getSaldo(), 0.001);\nassertEquals(5.0, b.getSaldo(), 0.001);\nassertEquals(0, b.getLiczbaOperacji());']]) }, 'Konto.java', KONTO.replace('    // wypłata nie może', '    // TODO: public boolean przelej(Konto cel, double kwota)\n\n    // wypłata nie może'), KONTO.replace('    // wypłata nie może', '    public boolean przelej(Konto cel, double kwota) {\n        if (!wyplac(kwota)) {\n            return false;\n        }\n        cel.wplacSrodki(kwota);\n        return true;\n    }\n\n    // wypłata nie może'), T('Najpierw <code>wyplac(kwota)</code> – jeśli zwróci false, zakończ; potem <code>cel.wplacSrodki(kwota)</code>.', 'First <code>wyplac(kwota)</code> – if it returns false, stop; then <code>cel.wplacSrodki(kwota)</code>.')),
]);
MORE('obiekty', 1, [
  TESTS(1, T('Napisz test: wpłata 0 zł zwraca <code>false</code>, a saldo i liczba operacji się nie zmieniają.', 'Write a test: a deposit of 0 zł returns <code>false</code>, and the balance and the operation count do not change.'), { 'Konto.java': KONTO }, 'KontoTest.java', KTT([['wplacSrodki_zero_odrzucona', '']]),
    KTT([['wplacSrodki_zero_odrzucona', 'Konto k = new Konto("Ala", 100);\nassertFalse(k.wplacSrodki(0));\nassertEquals(100.0, k.getSaldo(), 0.001);\nassertEquals(0, k.getLiczbaOperacji());']]),
    [[T('przyjmuje zero', 'accepts zero'), 'if (kwota <= 0) {\n            return false;\n        }\n        saldo += kwota;', 'if (kwota < 0) {\n            return false;\n        }\n        saldo += kwota;'], [T('liczy odrzuconą operację', 'counts a rejected operation'), '        if (kwota <= 0) {\n            return false;\n        }\n        saldo += kwota;', '        if (kwota <= 0) {\n            liczbaOperacji++;\n            return false;\n        }\n        saldo += kwota;']],
    T('Sprawdź trzy rzeczy: wynik, saldo i licznik operacji.', 'Check three things: the result, the balance and the operation counter.')),
  TESTS(3, T('Napisz testy granicy wypłaty z konta ze 100 zł: wypłata całości (true, saldo 0) i wypłata 100.01 (false, saldo bez zmian).', 'Write tests of the withdrawal boundary on an account with 100 zł: withdrawing everything (true, balance 0) and withdrawing 100.01 (false, balance unchanged).'), { 'Konto.java': KONTO }, 'KontoTest.java', KTT([['wyplac_calosc', ''], ['wyplac_oGroszZaDuzo', '']]),
    KTT([['wyplac_calosc', 'Konto k = new Konto("Ala", 100);\nassertTrue(k.wyplac(100));\nassertEquals(0.0, k.getSaldo(), 0.001);'], ['wyplac_oGroszZaDuzo', 'Konto k = new Konto("Ala", 100);\nassertFalse(k.wyplac(100.01));\nassertEquals(100.0, k.getSaldo(), 0.001);']]),
    [[T('&gt;= zamiast &gt;', '&gt;= instead of &gt;'), 'if (kwota <= 0 || kwota > saldo) {', 'if (kwota <= 0 || kwota >= saldo) {'], [T('dopuszcza grosz debetu', 'allows a grosz of overdraft'), 'if (kwota <= 0 || kwota > saldo) {', 'if (kwota <= 0 || kwota > saldo + 0.01) {'], [T('odejmuje przed sprawdzeniem', 'subtracts before checking'), '        if (kwota <= 0 || kwota > saldo) {\n            return false;\n        }\n        saldo -= kwota;', '        saldo -= kwota;\n        if (kwota <= 0 || saldo < 0) {\n            return false;\n        }']],
    T('Wartość brzegowa (całe saldo) i tuż za nią (o grosz więcej); przy odrzuconej wypłacie sprawdź też saldo.', 'The boundary value (the whole balance) and just past it (a grosz more); with a rejected withdrawal check the balance too.'), { min: 2 }),
]);
MORE('obiekty', 2, [
  TESTS(2, T('Napisz test licznika błędów (<code>@BeforeEach</code> tworzy użytkownika z hasłem "Kapibara1"): po 2 złych próbach <code>getBledneProby()</code> to 2, a po poprawnym logowaniu – 0.', 'Write a test of the error counter (<code>@BeforeEach</code> creates a user with the password "Kapibara1"): after 2 wrong attempts <code>getBledneProby()</code> is 2, and after a correct login – 0.'), { 'Uzytkownik.java': UZYTK }, 'UzytkownikTest.java', UZT([['bledneProby_liczenieIZerowanie', '']], U_INIT),
    UZT([['bledneProby_liczenieIZerowanie', 'u.zaloguj("x");\nu.zaloguj("y");\nassertEquals(2, u.getBledneProby());\nassertTrue(u.zaloguj("Kapibara1"));\nassertEquals(0, u.getBledneProby());']], U_INIT),
    [[T('nie zeruje licznika', 'does not reset the counter'), '            bledneProby = 0;\n            return true;', '            return true;'], [T('liczy podwójnie', 'counts twice'), '        bledneProby++;\n        return false;', '        bledneProby += 2;\n        return false;']],
    T('Sprawdź stan po serii wywołań: licznik po złych próbach i po dobrej.', 'Check the state after a series of calls: the counter after wrong attempts and after a right one.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Uzytkownik</code> metodę <code>public int pozostaleProby()</code> – ile złych prób zostało do blokady (0, gdy konto jest zablokowane).', 'The tests are ready. Add <code>public int pozostaleProby()</code> to the <code>Uzytkownik</code> class – how many wrong attempts are left before the lock (0 when the account is locked).'), { 'UzytkownikTest.java': UZT([['pozostale_naStarcie_3', 'assertEquals(3, u.pozostaleProby());'], ['pozostale_poJednejZlej_2', 'u.zaloguj("x");\nassertEquals(2, u.pozostaleProby());'], ['pozostale_poDobrej_3', 'u.zaloguj("x");\nu.zaloguj("Kapibara1");\nassertEquals(3, u.pozostaleProby());'], ['pozostale_zablokowane_0', 'for (int i = 0; i < 5; i++) {\n    u.zaloguj("x");\n}\nassertEquals(0, u.pozostaleProby());']], U_INIT) }, 'Uzytkownik.java', UZYTK.replace('    public int getBledneProby()', '    // TODO: public int pozostaleProby()\n\n    public int getBledneProby()'), UZYTK.replace('    public int getBledneProby()', '    public int pozostaleProby() {\n        return Math.max(0, 3 - bledneProby);\n    }\n\n    public int getBledneProby()'), T('<code>Math.max(0, 3 - bledneProby)</code> – po blokadzie licznik już nie rośnie, ale <code>max</code> chroni przed wynikiem ujemnym.', '<code>Math.max(0, 3 - bledneProby)</code> – after the lock the counter no longer grows, but <code>max</code> guards against a negative result.')),
]);
