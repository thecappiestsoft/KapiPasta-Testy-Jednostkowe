// Dział 11: Wyjątki – assertThrows, komunikat, stan po wyjątku, typy wyjątków
const DZIEL_W = PK('kalkulator', c`public class Kalkulator {

    public static int podziel(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException("Dzielnik nie może być zerem");
        }
        return a / b;
    }

    public static double pierwiastek(double x) {
        if (x < 0) {
            throw new IllegalArgumentException("Liczba ujemna: " + x);
        }
        return Math.sqrt(x);
    }
}`);
const PORTFEL = PK('bank', c`public class Portfel {

    private int saldo;

    public Portfel(int saldo) {
        if (saldo < 0) {
            throw new IllegalArgumentException("Saldo nie może być ujemne");
        }
        this.saldo = saldo;
    }

    public int getSaldo() {
        return saldo;
    }

    public void wyplac(int kwota) {
        if (kwota <= 0) {
            throw new IllegalArgumentException("Kwota musi być dodatnia");
        }
        if (kwota > saldo) {
            throw new IllegalStateException("Brak środków: saldo " + saldo + ", kwota " + kwota);
        }
        saldo -= kwota;
    }
}`);
const PARSER = PK('dane', c`public class Parser {

    // "12" -> 12; null -> NullPointerException; "abc" -> NumberFormatException
    public static int liczba(String tekst) {
        Objects.requireNonNull(tekst, "tekst");
        return Integer.parseInt(tekst.trim());
    }

    // ocena 1–6, inaczej IndexOutOfBoundsException
    public static String slownie(int ocena) {
        String[] nazwy = {"niedostateczny", "dopuszczający", "dostateczny", "dobry", "bardzo dobry", "celujący"};
        return nazwy[ocena - 1];
    }

    public static int pierwszy(List<Integer> lista) {
        if (lista.isEmpty()) {
            throw new NoSuchElementException("Pusta lista");
        }
        return lista.get(0);
    }
}`);
const KZ = (tests, o, src) => ({ 'Kalkulator.java': src || DZIEL_W, 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', tests, o) });
const PF = (tests, o, src) => ({ 'Portfel.java': src || PORTFEL, 'PortfelTest.java': JT('bank', 'PortfelTest', tests, o) });
const PR = (tests, o, src) => ({ 'Parser.java': src || PARSER, 'ParserTest.java': JT('dane', 'ParserTest', tests, o) });

CH({
  id: 'wyjatki',
  icon: { strazak: '🧯', fotograf: '⚠️', nauczyciel: '🚫' },
  name: { neutral: T('Testowanie wyjątków', 'Testing exceptions'), strazak: T('Alarm i procedury awaryjne', 'Alarms and emergency procedures'), fotograf: T('Prześwietlone ujęcia', 'Overexposed shots'), nauczyciel: T('Niedozwolone odpowiedzi', 'Forbidden answers') },
  topic: T('assertThrows, assertThrowsExactly, assertDoesNotThrow, komunikat i stan po wyjątku, IllegalArgumentException, IllegalStateException, NumberFormatException, NullPointerException, IndexOutOfBoundsException', 'assertThrows, assertThrowsExactly, assertDoesNotThrow, message and state after an exception, IllegalArgumentException, IllegalStateException, NumberFormatException, NullPointerException, IndexOutOfBoundsException'),
  outcomes: T('Sprawdza, że metoda rzuca właściwy wyjątek z właściwym komunikatem i że obiekt pozostaje w poprawnym stanie.', 'Checks that a method throws the right exception with the right message and that the object stays in a valid state.'),
  lessons: [
    {
      id: 'java-throws', title: T('assertThrows – oczekiwany wyjątek', 'assertThrows – the expected exception'),
      theory: T(`<p>Gdy dane są złe, metoda powinna <b>rzucić wyjątek</b>. W JUnit 5 sprawdzasz to asercją <code>assertThrows</code> – kod, który ma rzucić, podajesz jako <b>lambdę</b> <code>() -&gt; …</code>:</p>
${PRE(DZIEL_W)}
${PRE(JT('kalkulator', 'KalkulatorTest', [['podziel_przezZero_rzucaIAE', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(5, 0));']]))}
${TABLE(['asercja', 'przechodzi, gdy', 'komunikat przy porażce'], [
  ['<code>assertThrows(X.class, () -&gt; …)</code>', 'poleci X <b>albo jego podklasa</b>', '<code>Expected X to be thrown, but nothing was thrown.</code>'],
  ['', '(poleci inny typ)', '<code>Unexpected exception type thrown, expected: &lt;X&gt; but was: &lt;Y&gt;</code>'],
  ['<code>assertThrowsExactly(X.class, …)</code>', 'poleci dokładnie X', ''],
  ['<code>assertDoesNotThrow(() -&gt; …)</code>', 'nic nie poleci', '<code>Unexpected exception thrown: …</code>'],
])}
<p>W JUnit 4 pisało się <code>@Test(expected = X.class)</code> – w JUnit 5 tej opcji nie ma. Wywołanie bez lambdy (<code>assertThrows(X.class, Kalkulator.podziel(5, 0))</code>) się nie skompiluje – wyjątek poleciałby, zanim <code>assertThrows</code> by ruszył.</p>
${EXAM('„napisz test sprawdzający, że dla dzielnika 0 funkcja zgłasza wyjątek” – to <code>assertThrows</code> z lambdą.')}`,
      `<p>When data is wrong, a method should <b>throw an exception</b>. In JUnit 5 you check this with <code>assertThrows</code> – the code that should throw is passed as a <b>lambda</b> <code>() -&gt; …</code>:</p>
${PRE(DZIEL_W)}
${PRE(JT('kalkulator', 'KalkulatorTest', [['podziel_przezZero_rzucaIAE', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(5, 0));']]))}
${TABLE(['assertion', 'passes when', 'failure message'], [
  ['<code>assertThrows(X.class, () -&gt; …)</code>', 'X <b>or a subclass</b> is thrown', '<code>Expected X to be thrown, but nothing was thrown.</code>'],
  ['', '(another type is thrown)', '<code>Unexpected exception type thrown, expected: &lt;X&gt; but was: &lt;Y&gt;</code>'],
  ['<code>assertThrowsExactly(X.class, …)</code>', 'exactly X is thrown', ''],
  ['<code>assertDoesNotThrow(() -&gt; …)</code>', 'nothing is thrown', '<code>Unexpected exception thrown: …</code>'],
])}
<p>In JUnit 4 you wrote <code>@Test(expected = X.class)</code> – JUnit 5 has no such option. A call without a lambda (<code>assertThrows(X.class, Kalkulator.podziel(5, 0))</code>) does not compile – the exception would fly before <code>assertThrows</code> even started.</p>
${EXAM('“write a test checking that the function reports an exception for divisor 0” – that is <code>assertThrows</code> with a lambda.')}`),
      ex: [
        EX(KZ([['podziel_przezZero_rzucaIAE', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(5, 0));'], ['podziel_zwykle_nieRzuca', 'assertDoesNotThrow(() -> Kalkulator.podziel(6, 3));'], ['pierwiastek_ujemny_rzucaIAE', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.pierwiastek(-4));'], ['podziel_zlyTyp', 'assertThrows(ArithmeticException.class, () -> Kalkulator.podziel(5, 0));']]), T('Ostatni test oczekuje innego typu wyjątku – czerwony z komunikatem „Unexpected exception type thrown”.', 'The last test expects another exception type – red with “Unexpected exception type thrown”.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Którą asercją JUnit 5 sprawdzisz, że metoda rzuca wyjątek?', 'Which JUnit 5 assertion checks that a method throws?'), ['assertThrows', 'assertException', '@Test(expected = …)', 'assertFails'], T('<code>assertThrows(Typ.class, () -&gt; kod)</code>. <code>expected</code> w <code>@Test</code> był w JUnit 4.', '<code>assertThrows(Type.class, () -&gt; code)</code>. <code>expected</code> in <code>@Test</code> was JUnit 4.')),
        QZ(1, T('Dlaczego kod w <code>assertThrows</code> podajesz jako lambdę <code>() -&gt; …</code>?', 'Why do you pass the code to <code>assertThrows</code> as a lambda <code>() -&gt; …</code>?'), [T('żeby JUnit sam go wywołał i złapał wyjątek', 'so that JUnit calls it itself and catches the exception'), T('bo lambdy są szybsze', 'because lambdas are faster'), T('żeby kod wykonał się dwa razy', 'so that the code runs twice'), T('nie trzeba – można bez lambdy', 'no need – it works without one')], T('Bez lambdy wyjątek poleciałby przy obliczaniu argumentu – jeszcze przed wejściem do <code>assertThrows</code>.', 'Without a lambda the exception would fly while evaluating the argument – before entering <code>assertThrows</code>.')),
        QZ(1, T('Test <code>assertThrows(RuntimeException.class, () -&gt; Kalkulator.podziel(1, 0))</code> – metoda rzuca <code>IllegalArgumentException</code>. Wynik?', 'The test <code>assertThrows(RuntimeException.class, () -&gt; Kalkulator.podziel(1, 0))</code> – the method throws <code>IllegalArgumentException</code>. Result?'), [T('zielony – IAE jest podklasą RuntimeException', 'green – IAE is a subclass of RuntimeException'), T('czerwony – inny typ', 'red – a different type'), T('błąd kompilacji', 'a compile error'), T('pominięty', 'skipped')], T('<code>assertThrows</code> akceptuje podklasy. Dokładny typ sprawdza <code>assertThrowsExactly</code>.', '<code>assertThrows</code> accepts subclasses. <code>assertThrowsExactly</code> checks the exact type.')),
        FILL(1, T('Uzupełnij typ oczekiwanego wyjątku.', 'Complete the expected exception type.'), KZ([['pierwiastek_ujemny', 'assertThrows(___.class, () -> Kalkulator.pierwiastek(-1));']]), ['IllegalArgumentException'], T('<code>pierwiastek</code> rzuca <code>IllegalArgumentException</code>.', '<code>pierwiastek</code> throws <code>IllegalArgumentException</code>.')),
        FILL(1, T('Uzupełnij asercję, że zwykłe dzielenie <b>nie</b> rzuca wyjątku.', 'Complete the assertion that ordinary division does <b>not</b> throw.'), KZ([['podziel_6i2', '___(() -> Kalkulator.podziel(6, 2));']]), ['assertDoesNotThrow'], T('<code>assertDoesNotThrow(() -&gt; …)</code>.', '<code>assertDoesNotThrow(() -&gt; …)</code>.')),
        RES(2, KZ([['a', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(0, 0));'], ['b', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(0, 5));'], ['c', 'assertThrows(Exception.class, () -> Kalkulator.pierwiastek(-9));'], ['d', 'assertDoesNotThrow(() -> Kalkulator.pierwiastek(0));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('<code>podziel(0, 5)</code> to 0 / 5 = 0 – nic nie leci, więc test „b” jest czerwony („nothing was thrown”).', '<code>podziel(0, 5)</code> is 0 / 5 = 0 – nothing is thrown, so test “b” is red (“nothing was thrown”).')),
        WHICH(2, KZ([['dokladnie_IAE', 'assertThrowsExactly(IllegalArgumentException.class, () -> Kalkulator.podziel(1, 0));'], ['dokladnie_RE', 'assertThrowsExactly(RuntimeException.class, () -> Kalkulator.podziel(1, 0));'], ['nadklasa_RE', 'assertThrows(RuntimeException.class, () -> Kalkulator.podziel(1, 0));']]), ['dokladnie_RE()', 'nadklasa_RE()', '—', 'dokladnie_IAE(), dokladnie_RE()'], T('<code>assertThrowsExactly</code> nie akceptuje podklas: IAE ≠ RuntimeException.', '<code>assertThrowsExactly</code> does not accept subclasses: IAE ≠ RuntimeException.')),
        BUG(2, KZ([['podziel_zero', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(4, 0));']], {}, DZIEL_W.replace('        if (b == 0) {\n            throw new IllegalArgumentException("Dzielnik nie może być zerem");\n        }\n', '')), '        return a / b;', '        if (b == 0) { throw new IllegalArgumentException("Dzielnik nie może być zerem"); } return a / b;', T('Bez sprawdzenia <code>b == 0</code> Java sama rzuci <code>ArithmeticException: / by zero</code> – inny typ niż wymaga specyfikacja.', 'Without the <code>b == 0</code> check Java itself throws <code>ArithmeticException: / by zero</code> – a different type than the specification requires.'), { file: 'Kalkulator.java', noerr: true, fixcheck: false }),
        OUT(2, { 'Main.java': MAIN('kalkulator', 'try {\n    System.out.println(Kalkulator.podziel(7, 0));\n} catch (IllegalArgumentException e) {\n    System.out.println("Błąd: " + e.getMessage());\n}\nSystem.out.println("koniec");'), 'Kalkulator.java': DZIEL_W }, ['Błąd: Dzielnik nie może być zerem\nkoniec', 'koniec', 'Błąd: / by zero\nkoniec', '0\nkoniec'], T('Wyjątek przerywa <code>println(podziel(…))</code>, <code>catch</code> wypisuje komunikat, a program działa dalej.', 'The exception interrupts <code>println(podziel(…))</code>, <code>catch</code> prints the message and the program continues.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test: <code>pierwiastek(-4)</code> rzuca <code>IllegalArgumentException</code>.', 'Write a test: <code>pierwiastek(-4)</code> throws <code>IllegalArgumentException</code>.'),
          { 'Kalkulator.java': DZIEL_W }, 'KalkulatorTest.java', JT('kalkulator', 'KalkulatorTest', [['pierwiastek_ujemny_rzucaWyjatek', '']]),
          JT('kalkulator', 'KalkulatorTest', [['pierwiastek_ujemny_rzucaWyjatek', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.pierwiastek(-4));']]),
          [[T('brak sprawdzenia', 'no check'), '        if (x < 0) {\n            throw new IllegalArgumentException("Liczba ujemna: " + x);\n        }\n', ''], [T('zły typ wyjątku', 'wrong exception type'), 'throw new IllegalArgumentException("Liczba ujemna: " + x);', 'throw new IllegalStateException("Liczba ujemna: " + x);']],
          T('<code>assertThrows(IllegalArgumentException.class, () -&gt; Kalkulator.pierwiastek(-4));</code>', '<code>assertThrows(IllegalArgumentException.class, () -&gt; Kalkulator.pierwiastek(-4));</code>')),
        IMPL(3, T('Dopisz do <code>podziel</code> rzucanie <code>IllegalArgumentException</code> dla dzielnika 0.', 'Make <code>podziel</code> throw <code>IllegalArgumentException</code> for divisor 0.'),
          { 'KalkulatorTest.java': JT('kalkulator', 'KalkulatorTest', [['zero_IAE', 'assertThrowsExactly(IllegalArgumentException.class, () -> Kalkulator.podziel(9, 0));'], ['zwykle', 'assertEquals(3, Kalkulator.podziel(9, 3));'], ['licznikZero', 'assertEquals(0, Kalkulator.podziel(0, 3));']]) }, 'Kalkulator.java',
          PK('kalkulator', 'public class Kalkulator {\n\n    public static int podziel(int a, int b) {\n        return a / b;\n    }\n}'), PK('kalkulator', 'public class Kalkulator {\n\n    public static int podziel(int a, int b) {\n        if (b == 0) {\n            throw new IllegalArgumentException("Dzielnik nie może być zerem");\n        }\n        return a / b;\n    }\n}'),
          T('<code>if (b == 0) throw new IllegalArgumentException("…");</code> przed dzieleniem.', '<code>if (b == 0) throw new IllegalArgumentException("…");</code> before dividing.')),
        TESTS(3, T('Napisz dwa testy <code>podziel</code>: dzielnik 0 rzuca <b>dokładnie</b> <code>IllegalArgumentException</code>, a licznik 0 (0 / 5) nie rzuca i daje 0.', 'Write two tests of <code>podziel</code>: divisor 0 throws <b>exactly</b> <code>IllegalArgumentException</code>, and numerator 0 (0 / 5) does not throw and gives 0.'),
          { 'Kalkulator.java': DZIEL_W }, 'KalkulatorTest.java', JT('kalkulator', 'KalkulatorTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('kalkulator', 'KalkulatorTest', [['dzielnikZero_IAE', 'assertThrowsExactly(IllegalArgumentException.class, () -> Kalkulator.podziel(5, 0));'], ['licznikZero_0', 'assertEquals(0, Kalkulator.podziel(0, 5));']]),
          [[T('rzuca przy liczniku 0', 'throws for numerator 0'), 'if (b == 0) {', 'if (a == 0 || b == 0) {'], [T('podklasa zamiast IAE', 'a subclass instead of IAE'), 'throw new IllegalArgumentException("Dzielnik nie może być zerem");', 'throw new NumberFormatException("Dzielnik nie może być zerem");'], [T('brak sprawdzenia (ArithmeticException)', 'no check (ArithmeticException)'), '        if (b == 0) {\n            throw new IllegalArgumentException("Dzielnik nie może być zerem");\n        }\n', '']],
          T('<code>assertThrowsExactly</code> wykrywa podklasę (<code>NumberFormatException</code> dziedziczy po IAE), a test 0 / 5 – zbyt szeroki warunek.', '<code>assertThrowsExactly</code> catches the subclass (<code>NumberFormatException</code> extends IAE), and the 0 / 5 test – a too-broad condition.'), { min: 2 }),
        QZ(3, T('Który zapis się <b>nie skompiluje</b>?', 'Which line does <b>not</b> compile?'), ['assertThrows(IllegalArgumentException.class, Kalkulator.podziel(1, 0));', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(1, 0));', 'assertThrows(IllegalArgumentException.class, () -> { Kalkulator.podziel(1, 0); });', 'var e = assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(1, 0));'], T('Drugi argument musi być typu <code>Executable</code> (lambda). Wynik <code>int</code> metody <code>podziel</code> nim nie jest.', 'The second argument must be an <code>Executable</code> (lambda). The <code>int</code> result of <code>podziel</code> is not one.')),
      ],
    },
    {
      id: 'java-komunikat', title: T('Komunikat i stan po wyjątku', 'Message and state after an exception'),
      theory: T(`<p><code>assertThrows</code> <b>zwraca</b> złapany wyjątek – możesz sprawdzić jego komunikat. Po wyjątku obiekt musi zostać w poprawnym stanie (np. saldo bez zmian):</p>
${PRE(PORTFEL)}
${PRE(JT('bank', 'PortfelTest', [['wyplac_zaDuzo_rzucaIKomunikat', 'Portfel p = new Portfel(100);\nIllegalStateException e = assertThrows(IllegalStateException.class, () -> p.wyplac(150));\nassertEquals("Brak środków: saldo 100, kwota 150", e.getMessage());\nassertEquals(100, p.getSaldo());']]))}
${TABLE(['co sprawdzić', 'jak'], [
  ['typ wyjątku', '<code>assertThrows(X.class, …)</code>'],
  ['komunikat', '<code>assertEquals("…", e.getMessage())</code> albo <code>assertTrue(e.getMessage().contains("…"))</code>'],
  ['stan obiektu po wyjątku', 'gettery po <code>assertThrows</code>'],
  ['wyjątek w konstruktorze', '<code>assertThrows(X.class, () -&gt; new Portfel(-5))</code>'],
])}
${TIP('<code>IllegalArgumentException</code> – złe argumenty („kwota musi być dodatnia”), <code>IllegalStateException</code> – obiekt nie może teraz wykonać operacji („brak środków”).')}`,
      `<p><code>assertThrows</code> <b>returns</b> the caught exception – you can check its message. After the exception the object must stay in a valid state (e.g. the balance unchanged):</p>
${PRE(PORTFEL)}
${PRE(JT('bank', 'PortfelTest', [['wyplac_zaDuzo_rzucaIKomunikat', 'Portfel p = new Portfel(100);\nIllegalStateException e = assertThrows(IllegalStateException.class, () -> p.wyplac(150));\nassertEquals("Brak środków: saldo 100, kwota 150", e.getMessage());\nassertEquals(100, p.getSaldo());']]))}
${TABLE(['what to check', 'how'], [
  ['the exception type', '<code>assertThrows(X.class, …)</code>'],
  ['the message', '<code>assertEquals("…", e.getMessage())</code> or <code>assertTrue(e.getMessage().contains("…"))</code>'],
  ['the object state after the exception', 'getters after <code>assertThrows</code>'],
  ['an exception in a constructor', '<code>assertThrows(X.class, () -&gt; new Portfel(-5))</code>'],
])}
${TIP('<code>IllegalArgumentException</code> – bad arguments (“the amount must be positive”), <code>IllegalStateException</code> – the object cannot perform the operation now (“insufficient funds”).')}`),
      ex: [
        EX(PF([['wyplac_zaDuzo', 'Portfel p = new Portfel(100);\nIllegalStateException e = assertThrows(IllegalStateException.class, () -> p.wyplac(150));\nassertEquals("Brak środków: saldo 100, kwota 150", e.getMessage());\nassertEquals(100, p.getSaldo());'], ['wyplac_ujemna', 'Portfel p = new Portfel(100);\nIllegalArgumentException e = assertThrows(IllegalArgumentException.class, () -> p.wyplac(-1));\nassertTrue(e.getMessage().contains("dodatnia"));'], ['konstruktor_ujemne', 'assertThrows(IllegalArgumentException.class, () -> new Portfel(-5));']]), T('Typ, komunikat, stan po wyjątku i wyjątek z konstruktora.', 'Type, message, state after the exception and an exception from the constructor.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwraca <code>assertThrows</code>?', 'What does <code>assertThrows</code> return?'), [T('złapany wyjątek', 'the caught exception'), 'void', 'boolean', T('komunikat jako String', 'the message as a String')], T('Dzięki temu można sprawdzić <code>e.getMessage()</code>.', 'This lets you check <code>e.getMessage()</code>.')),
        QZ(1, T('Którą metodą odczytasz komunikat wyjątku?', 'Which method reads the exception message?'), ['getMessage()', 'getText()', 'message()', 'toString()'], T('<code>e.getMessage()</code> zwraca tekst podany w konstruktorze wyjątku. <code>toString()</code> dodaje nazwę klasy.', '<code>e.getMessage()</code> returns the text given in the exception constructor. <code>toString()</code> adds the class name.')),
        QZ(1, T('Wypłata 150 zł z portfela ze 100 zł rzuciła wyjątek. Ile powinno wynosić saldo?', 'Withdrawing 150 from a wallet with 100 threw an exception. What should the balance be?'), ['100', '-50', '0', '150'], T('Odrzucona operacja nie zmienia stanu.', 'A rejected operation does not change the state.')),
        FILL(1, T('Uzupełnij odczyt komunikatu wyjątku.', 'Complete reading the exception message.'), PF([['wyplac_zero', 'Portfel p = new Portfel(10);\nvar e = assertThrows(IllegalArgumentException.class, () -> p.wyplac(0));\nassertEquals("Kwota musi być dodatnia", e.___());']]), ['getMessage'], T('<code>e.getMessage()</code>.', '<code>e.getMessage()</code>.')),
        FILL(1, T('Uzupełnij oczekiwane saldo po odrzuconej wypłacie.', 'Complete the expected balance after the rejected withdrawal.'), PF([['saldoBezZmian', 'Portfel p = new Portfel(40);\nassertThrows(IllegalStateException.class, () -> p.wyplac(50));\nassertEquals(___, p.getSaldo());']]), ['40'], T('Saldo bez zmian: 40.', 'Balance unchanged: 40.')),
        RES(2, PF([['k1', 'Portfel p = new Portfel(10);\nvar e = assertThrows(IllegalStateException.class, () -> p.wyplac(11));\nassertEquals("Brak środków: saldo 10, kwota 11", e.getMessage());'], ['k2', 'var e = assertThrows(IllegalArgumentException.class, () -> new Portfel(-1));\nassertEquals("Saldo nie może być ujemne", e.getMessage());'], ['k3', 'Portfel p = new Portfel(10);\nvar e = assertThrows(IllegalArgumentException.class, () -> p.wyplac(-3));\nassertEquals("Kwota musi być ujemna", e.getMessage());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Komunikat to „Kwota musi być dodatnia” – test oczekuje innego tekstu.', 'The message is “Kwota musi być dodatnia” – the test expects a different text.')),
        WHICH(2, PF([['wyplacCalosc', 'Portfel p = new Portfel(30);\nassertDoesNotThrow(() -> p.wyplac(30));\nassertEquals(0, p.getSaldo());'], ['wyplacJedenZaDuzo', 'Portfel p = new Portfel(30);\nassertThrows(IllegalStateException.class, () -> p.wyplac(31));'], ['portfelZero', 'assertThrows(IllegalArgumentException.class, () -> new Portfel(0));']]), ['portfelZero()', 'wyplacCalosc()', '—', 'wyplacJedenZaDuzo(), portfelZero()'], T('Saldo 0 jest dozwolone (<code>saldo &lt; 0</code> rzuca tylko dla ujemnych) – nic nie leci.', 'A balance of 0 is allowed (<code>saldo &lt; 0</code> throws only for negatives) – nothing is thrown.')),
        BUG(2, PF([['zaDuzo_saldoBezZmian', 'Portfel p = new Portfel(100);\nassertThrows(IllegalStateException.class, () -> p.wyplac(150));\nassertEquals(100, p.getSaldo());']], {}, PORTFEL.replace('        if (kwota > saldo) {\n            throw new IllegalStateException("Brak środków: saldo " + saldo + ", kwota " + kwota);\n        }\n        saldo -= kwota;', '        saldo -= kwota;\n        if (saldo < 0) {\n            throw new IllegalStateException("Brak środków: saldo " + saldo + ", kwota " + kwota);\n        }')), '        saldo -= kwota;', '        if (kwota > saldo) { throw new IllegalStateException("Brak środków: saldo " + saldo + ", kwota " + kwota); } saldo -= kwota;', T('Saldo zmniejsza się <b>przed</b> sprawdzeniem – wyjątek leci, ale stan jest już zepsuty (−50).', 'The balance decreases <b>before</b> the check – the exception is thrown but the state is already broken (−50).'), { file: 'Portfel.java', noerr: true, fixcheck: false }),
        OUT(2, { 'Main.java': MAIN('bank', 'Portfel p = new Portfel(20);\ntry {\n    p.wyplac(5);\n    p.wyplac(30);\n    p.wyplac(1);\n} catch (IllegalStateException e) {\n    System.out.println(e.getMessage());\n}\nSystem.out.println(p.getSaldo());'), 'Portfel.java': PORTFEL }, ['Brak środków: saldo 15, kwota 30\n15', 'Brak środków: saldo 20, kwota 30\n15', 'Brak środków: saldo 15, kwota 30\n14', '14'], T('Pierwsza wypłata się udaje (15), druga rzuca – trzecia już się nie wykona.', 'The first withdrawal succeeds (15), the second throws – the third never runs.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz test: wypłata 80 z portfela z 50 rzuca <code>IllegalStateException</code>, a saldo zostaje 50.', 'Write a test: withdrawing 80 from a wallet with 50 throws <code>IllegalStateException</code>, and the balance stays 50.'),
          { 'Portfel.java': PORTFEL }, 'PortfelTest.java', JT('bank', 'PortfelTest', [['wyplac_zaDuzo', 'Portfel p = new Portfel(50);\n']]),
          JT('bank', 'PortfelTest', [['wyplac_zaDuzo', 'Portfel p = new Portfel(50);\nassertThrows(IllegalStateException.class, () -> p.wyplac(80));\nassertEquals(50, p.getSaldo());']]),
          [[T('zmienia saldo przed wyjątkiem', 'changes the balance before throwing'), '        if (kwota > saldo) {\n            throw', '        saldo -= kwota;\n        if (kwota > saldo + kwota) {\n            throw'], [T('zły typ wyjątku', 'wrong exception type'), 'throw new IllegalStateException("Brak środków', 'throw new IllegalArgumentException("Brak środków'], [T('pozwala na debet', 'allows overdraft'), 'if (kwota > saldo) {', 'if (kwota > saldo + 100) {']],
          T('Typ wyjątku i saldo po nim – obie asercje są potrzebne.', 'The exception type and the balance after it – both assertions are needed.')),
        IMPL(3, T('Napisz <code>wyplac</code>: kwota ≤ 0 → <code>IllegalArgumentException("Kwota musi być dodatnia")</code>, kwota &gt; saldo → <code>IllegalStateException</code>, inaczej zmniejsz saldo.', 'Write <code>wyplac</code>: amount ≤ 0 → <code>IllegalArgumentException("Kwota musi być dodatnia")</code>, amount &gt; balance → <code>IllegalStateException</code>, otherwise decrease the balance.'),
          { 'PortfelTest.java': JT('bank', 'PortfelTest', [['ok', 'Portfel p = new Portfel(50);\np.wyplac(20);\nassertEquals(30, p.getSaldo());'], ['calosc', 'Portfel p = new Portfel(50);\np.wyplac(50);\nassertEquals(0, p.getSaldo());'], ['zero', 'Portfel p = new Portfel(50);\nvar e = assertThrows(IllegalArgumentException.class, () -> p.wyplac(0));\nassertEquals("Kwota musi być dodatnia", e.getMessage());'], ['zaDuzo', 'Portfel p = new Portfel(50);\nassertThrows(IllegalStateException.class, () -> p.wyplac(51));\nassertEquals(50, p.getSaldo());']]) }, 'Portfel.java',
          PORTFEL.replace(PORTFEL.slice(PORTFEL.indexOf('        if (kwota <= 0) {'), PORTFEL.indexOf('        saldo -= kwota;')), ''), PORTFEL,
          T('Dwa <code>if</code>-y z <code>throw</code> <b>przed</b> <code>saldo -= kwota;</code>.', 'Two <code>if</code>s with <code>throw</code> <b>before</b> <code>saldo -= kwota;</code>.')),
        TESTS(3, T('Napisz test komunikatu: wypłata 7 z portfela z 5 daje komunikat „Brak środków: saldo 5, kwota 7”.', 'Write a message test: withdrawing 7 from a wallet with 5 gives “Brak środków: saldo 5, kwota 7”.'),
          { 'Portfel.java': PORTFEL }, 'PortfelTest.java', JT('bank', 'PortfelTest', [['komunikat', '']]),
          JT('bank', 'PortfelTest', [['komunikat', 'Portfel p = new Portfel(5);\nIllegalStateException e = assertThrows(IllegalStateException.class, () -> p.wyplac(7));\nassertEquals("Brak środków: saldo 5, kwota 7", e.getMessage());']]),
          [[T('zamienione liczby w komunikacie', 'swapped numbers in the message'), '"Brak środków: saldo " + saldo + ", kwota " + kwota', '"Brak środków: saldo " + kwota + ", kwota " + saldo'], [T('komunikat bez liczb', 'a message without numbers'), '"Brak środków: saldo " + saldo + ", kwota " + kwota', '"Brak środków"']],
          T('<code>IllegalStateException e = assertThrows(…); assertEquals("Brak środków: saldo 5, kwota 7", e.getMessage());</code>', '<code>IllegalStateException e = assertThrows(…); assertEquals("Brak środków: saldo 5, kwota 7", e.getMessage());</code>')),
        QZ(3, T('Który wyjątek lepiej pasuje do „portfel ma za mało środków”?', 'Which exception fits “the wallet has insufficient funds” better?'), ['IllegalStateException', 'IllegalArgumentException', 'NullPointerException', 'ArithmeticException'], T('Argument (kwota) jest poprawny, ale obiekt w obecnym stanie nie może wykonać operacji – to <code>IllegalStateException</code>.', 'The argument (amount) is valid, but the object in its current state cannot perform the operation – that is <code>IllegalStateException</code>.')),
      ],
    },
    {
      id: 'java-typy', title: T('Typy wyjątków standardowych', 'Standard exception types'),
      theory: T(`<p>Biblioteka Javy sama rzuca wyjątki w typowych sytuacjach – warto wiedzieć, jakie i z jakim komunikatem:</p>
${PRE(PARSER)}
${TABLE(['wyjątek', 'kiedy', 'przykład komunikatu'], [
  ['<code>NumberFormatException</code>', '<code>Integer.parseInt("abc")</code>', '<code>For input string: "abc"</code>'],
  ['<code>NullPointerException</code>', 'wywołanie metody na <code>null</code>, <code>Objects.requireNonNull</code>', '<code>tekst</code>'],
  ['<code>ArrayIndexOutOfBoundsException</code>', 'indeks poza tablicą', '<code>Index 6 out of bounds for length 6</code>'],
  ['<code>IndexOutOfBoundsException</code>', 'indeks poza listą', '<code>Index 3 out of bounds for length 2</code>'],
  ['<code>NoSuchElementException</code>', 'brak elementu (np. pusta kolejka)', '<code>Pusta lista</code>'],
  ['<code>ArithmeticException</code>', 'dzielenie całkowite przez 0', '<code>/ by zero</code>'],
])}
<p>Hierarchia ma znaczenie: <code>NumberFormatException</code> dziedziczy po <code>IllegalArgumentException</code>, a <code>ArrayIndexOutOfBoundsException</code> po <code>IndexOutOfBoundsException</code> – <code>assertThrows</code> z nadklasą też przejdzie.</p>
${EXAM('przy wczytywaniu danych z konsoli (<code>Integer.parseInt</code>, <code>Scanner.nextInt</code>) testuj błędne dane – oczekiwany <code>NumberFormatException</code> albo <code>InputMismatchException</code>.')}`,
      `<p>The Java library itself throws exceptions in typical situations – it is worth knowing which ones and with what message:</p>
${PRE(PARSER)}
${TABLE(['exception', 'when', 'example message'], [
  ['<code>NumberFormatException</code>', '<code>Integer.parseInt("abc")</code>', '<code>For input string: "abc"</code>'],
  ['<code>NullPointerException</code>', 'calling a method on <code>null</code>, <code>Objects.requireNonNull</code>', '<code>tekst</code>'],
  ['<code>ArrayIndexOutOfBoundsException</code>', 'an index outside an array', '<code>Index 6 out of bounds for length 6</code>'],
  ['<code>IndexOutOfBoundsException</code>', 'an index outside a list', '<code>Index 3 out of bounds for length 2</code>'],
  ['<code>NoSuchElementException</code>', 'no element (e.g. an empty queue)', '<code>Pusta lista</code>'],
  ['<code>ArithmeticException</code>', 'integer division by 0', '<code>/ by zero</code>'],
])}
<p>The hierarchy matters: <code>NumberFormatException</code> extends <code>IllegalArgumentException</code>, and <code>ArrayIndexOutOfBoundsException</code> extends <code>IndexOutOfBoundsException</code> – <code>assertThrows</code> with the superclass passes too.</p>
${EXAM('when reading console data (<code>Integer.parseInt</code>, <code>Scanner.nextInt</code>) test bad input – the expected <code>NumberFormatException</code> or <code>InputMismatchException</code>.')}`),
      ex: [
        EX(PR([['liczba_12', 'assertEquals(12, Parser.liczba(" 12 "));'], ['liczba_abc_NFE', 'var e = assertThrows(NumberFormatException.class, () -> Parser.liczba("abc"));\nassertEquals("For input string: \\"abc\\"", e.getMessage());'], ['liczba_null_NPE', 'assertThrows(NullPointerException.class, () -> Parser.liczba(null));'], ['slownie_7', 'assertThrows(ArrayIndexOutOfBoundsException.class, () -> Parser.slownie(7));'], ['pierwszy_pusta', 'assertThrows(NoSuchElementException.class, () -> Parser.pierwszy(List.of()));']]), T('Wyjątki z biblioteki standardowej i ich komunikaty.', 'Exceptions from the standard library and their messages.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaki wyjątek rzuca <code>Integer.parseInt("12a")</code>?', 'Which exception does <code>Integer.parseInt("12a")</code> throw?'), ['NumberFormatException', 'IllegalStateException', 'NullPointerException', 'ArithmeticException'], T('Tekst nie jest liczbą – <code>NumberFormatException: For input string: "12a"</code>.', 'The text is not a number – <code>NumberFormatException: For input string: "12a"</code>.')),
        QZ(1, T('Jaki wyjątek rzuci <code>Parser.slownie(0)</code>?', 'Which exception does <code>Parser.slownie(0)</code> throw?'), ['ArrayIndexOutOfBoundsException', 'NumberFormatException', 'NoSuchElementException', T('żaden', 'none')], T('Indeks 0 − 1 = −1 jest poza tablicą.', 'Index 0 − 1 = −1 is outside the array.')),
        QZ(1, T('Po której klasie dziedziczy <code>NumberFormatException</code>?', 'Which class does <code>NumberFormatException</code> extend?'), ['IllegalArgumentException', 'IllegalStateException', 'IndexOutOfBoundsException', 'Error'], T('Zły format to szczególny przypadek złego argumentu.', 'A bad format is a special case of a bad argument.')),
        FILL(1, T('Uzupełnij typ wyjątku dla tekstu, który nie jest liczbą.', 'Complete the exception type for text that is not a number.'), PR([['liczba_xyz', 'assertThrows(___.class, () -> Parser.liczba("xyz"));']]), [['NumberFormatException', 'IllegalArgumentException']], T('<code>NumberFormatException</code> (zadziała też nadklasa <code>IllegalArgumentException</code>).', '<code>NumberFormatException</code> (the superclass <code>IllegalArgumentException</code> works too).')),
        FILL(1, T('Uzupełnij oczekiwany wynik dla tekstu ze spacjami.', 'Complete the expected result for text with spaces.'), PR([['liczba_spacje', 'assertEquals(___, Parser.liczba("  7 "));']]), ['7'], T('<code>trim()</code> usuwa spacje – wynik 7.', '<code>trim()</code> removes spaces – the result is 7.')),
        RES(2, PR([['ujemna', 'assertEquals(-5, Parser.liczba("-5"));'], ['plus', 'assertEquals(5, Parser.liczba("+5"));'], ['ulamek', 'assertThrows(NumberFormatException.class, () -> Parser.liczba("2.5"));'], ['pusty', 'assertThrows(NullPointerException.class, () -> Parser.liczba(""));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Pusty napis to nie <code>null</code> – <code>parseInt("")</code> rzuca <code>NumberFormatException</code>, więc ostatni test jest czerwony.', 'An empty string is not <code>null</code> – <code>parseInt("")</code> throws <code>NumberFormatException</code>, so the last test is red.')),
        WHICH(2, PR([['slownie_1', 'assertEquals("niedostateczny", Parser.slownie(1));'], ['slownie_6', 'assertEquals("celujący", Parser.slownie(6));'], ['slownie_7_IOOBE', 'assertThrows(IndexOutOfBoundsException.class, () -> Parser.slownie(7));']]), ['—', 'slownie_7_IOOBE()', 'slownie_6()', 'slownie_1(), slownie_6()'], T('<code>ArrayIndexOutOfBoundsException</code> jest podklasą <code>IndexOutOfBoundsException</code> – <code>assertThrows</code> przechodzi.', '<code>ArrayIndexOutOfBoundsException</code> is a subclass of <code>IndexOutOfBoundsException</code> – <code>assertThrows</code> passes.')),
        BUG(2, PR([['slownie_1', 'assertEquals("niedostateczny", Parser.slownie(1));'], ['slownie_6', 'assertEquals("celujący", Parser.slownie(6));']], {}, PARSER.replace('return nazwy[ocena - 1];', 'return nazwy[ocena];')), 'return nazwy[ocena];', 'return nazwy[ocena - 1];', T('Ocena 1 ma indeks 0. Bez <code>- 1</code> ocena 6 daje indeks 6 → <code>ArrayIndexOutOfBoundsException</code>.', 'Grade 1 has index 0. Without <code>- 1</code> grade 6 gives index 6 → <code>ArrayIndexOutOfBoundsException</code>.'), { file: 'Parser.java' }),
        OUT(2, { 'Main.java': MAIN('dane', 'String[] dane = {"5", "x", "7"};\nint suma = 0;\nfor (String d : dane) {\n    try {\n        suma += Integer.parseInt(d);\n    } catch (NumberFormatException e) {\n        System.out.println("Pomijam: " + e.getMessage());\n    }\n}\nSystem.out.println(suma);') }, ['Pomijam: For input string: "x"\n12', '12', 'Pomijam: x\n12', 'Pomijam: For input string: "x"\n5'], T('Błędny element jest pomijany, a pętla działa dalej: 5 + 7 = 12.', 'The bad element is skipped and the loop continues: 5 + 7 = 12.')),
        TESTS(2, T('Napisz testy <code>liczba</code>: „ 42 ” → 42 oraz „4x” → <code>NumberFormatException</code>.', 'Write tests of <code>liczba</code>: “ 42 ” → 42 and “4x” → <code>NumberFormatException</code>.'),
          { 'Parser.java': PARSER }, 'ParserTest.java', JT('dane', 'ParserTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('dane', 'ParserTest', [['liczba_zeSpacjami', 'assertEquals(42, Parser.liczba(" 42 "));'], ['liczba_4x_NFE', 'assertThrows(NumberFormatException.class, () -> Parser.liczba("4x"));']]),
          [[T('bez trim', 'no trim'), 'Integer.parseInt(tekst.trim())', 'Integer.parseInt(tekst)'], [T('zwraca 0 dla złych danych', 'returns 0 for bad data'), '        return Integer.parseInt(tekst.trim());', '        try {\n            return Integer.parseInt(tekst.trim());\n        } catch (NumberFormatException e) {\n            return 0;\n        }']],
          T('„ 42 ” wykrywa brak <code>trim()</code>, a „4x” – połykanie wyjątku.', '“ 42 ” catches a missing <code>trim()</code>, and “4x” – swallowing the exception.'), { min: 2 }),
        IMPL(3, T('Napisz <code>pierwszy(List&lt;Integer&gt;)</code>: pierwszy element albo <code>NoSuchElementException("Pusta lista")</code>.', 'Write <code>pierwszy(List&lt;Integer&gt;)</code>: the first element or <code>NoSuchElementException("Pusta lista")</code>.'),
          { 'ParserTest.java': JT('dane', 'ParserTest', [['pierwszy_trzy', 'assertEquals(4, Parser.pierwszy(List.of(4, 5, 6)));'], ['pierwszy_pusta', 'var e = assertThrowsExactly(NoSuchElementException.class, () -> Parser.pierwszy(List.of()));\nassertEquals("Pusta lista", e.getMessage());']]) }, 'Parser.java',
          PK('dane', 'public class Parser {\n\n    public static int pierwszy(List<Integer> lista) {\n        return lista.get(0);\n    }\n}', { imports: ['java.util.NoSuchElementException'] }), PK('dane', 'public class Parser {\n\n    public static int pierwszy(List<Integer> lista) {\n        if (lista.isEmpty()) {\n            throw new NoSuchElementException("Pusta lista");\n        }\n        return lista.get(0);\n    }\n}'),
          T('Bez sprawdzenia <code>get(0)</code> na pustej liście rzuci <code>IndexOutOfBoundsException</code> (dla <code>List.of()</code> – <code>ArrayIndexOutOfBoundsException</code>) – inny typ. Dodaj <code>if (lista.isEmpty()) throw new NoSuchElementException("Pusta lista");</code>.', 'Without a check <code>get(0)</code> on an empty list throws <code>IndexOutOfBoundsException</code> – a different type. Add <code>if (lista.isEmpty()) throw new NoSuchElementException("Pusta lista");</code>.')),
        TESTS(3, T('Napisz testy <code>slownie</code> dla krańców: 1 i 6 (poprawne nazwy) oraz 0 i 7 (wyjątek <code>ArrayIndexOutOfBoundsException</code>).', 'Write tests of <code>slownie</code> for the edges: 1 and 6 (correct names) and 0 and 7 (<code>ArrayIndexOutOfBoundsException</code>).'),
          { 'Parser.java': PARSER }, 'ParserTest.java', JT('dane', 'ParserTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('dane', 'ParserTest', [['slownie_1', 'assertEquals("niedostateczny", Parser.slownie(1));'], ['slownie_6', 'assertEquals("celujący", Parser.slownie(6));'], ['slownie_0', 'assertThrows(ArrayIndexOutOfBoundsException.class, () -> Parser.slownie(0));'], ['slownie_7', 'assertThrows(ArrayIndexOutOfBoundsException.class, () -> Parser.slownie(7));']]),
          [[T('bez - 1', 'no - 1'), 'return nazwy[ocena - 1];', 'return nazwy[Math.min(ocena, 5)];'], [T('przycina indeks', 'clamps the index'), 'return nazwy[ocena - 1];', 'return nazwy[Math.max(0, Math.min(5, ocena - 1))];'], [T('zamienione nazwy', 'swapped names'), '"bardzo dobry", "celujący"', '"celujący", "bardzo dobry"']],
          T('Cztery krańce: dwie poprawne granice i dwie tuż za nimi.', 'Four edges: two valid boundaries and two just past them.'), { min: 4 }),
        OUT(3, { 'Main.java': MAIN('dane', 'List<Integer> l = new ArrayList<>(List.of(1, 2));\ntry {\n    l.get(2);\n} catch (IndexOutOfBoundsException e) {\n    System.out.println(e.getMessage());\n}\nint[] t = {1, 2};\ntry {\n    t[2] = 5;\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(e.getMessage());\n}') }, ['Index 2 out of bounds for length 2\nIndex 2 out of bounds for length 2', 'Index 2 out of bounds for length 1\nIndex 2 out of bounds for length 1', 'null\nnull', 'Index: 2, Size: 2\n2'], T('Lista i tablica mają po 2 elementy (indeksy 0 i 1). Komunikat podaje zły indeks i długość – w teście można go sprawdzić przez <code>getMessage()</code>.', 'The list and the array have 2 elements each (indices 0 and 1). The message gives the bad index and the length – a test can check it with <code>getMessage()</code>.')),
        QZ(3, T('Test łapie wyjątek <code>try { … } catch (Exception e) { }</code> i nie ma asercji. Jaki będzie wynik, gdy metoda <b>nie</b> rzuci wyjątku?', 'A test catches the exception with <code>try { … } catch (Exception e) { }</code> and has no assertion. What is the result when the method does <b>not</b> throw?'), [T('zielony – test niczego nie pilnuje', 'green – the test guards nothing'), T('czerwony', 'red'), T('pominięty', 'skipped'), T('błąd kompilacji', 'a compile error')], T('Brak wyjątku i brak asercji = zielony test. <code>assertThrows</code> zgłosi „nothing was thrown”.', 'No exception and no assertion = a green test. <code>assertThrows</code> would report “nothing was thrown”.')),
      ],
    },
  ],
});

// zadania praktyczne
const KZT = (tests, o) => JT('kalkulator', 'KalkulatorTest', tests, o);
const PFT = (tests, o) => JT('bank', 'PortfelTest', tests, o);
const PRT = (tests, o) => JT('dane', 'ParserTest', tests, o);
MORE('wyjatki', 0, [
  TESTS(1, T('Napisz testy <code>podziel</code>: 9 / 3 = 3, a dzielenie przez 0 rzuca <code>IllegalArgumentException</code>.', 'Write tests of <code>podziel</code>: 9 / 3 = 3, and division by 0 throws <code>IllegalArgumentException</code>.'), { 'Kalkulator.java': DZIEL_W }, 'KalkulatorTest.java', KZT([['podziel_9i3', ''], ['podziel_przezZero_rzuca', '']]),
    KZT([['podziel_9i3', 'assertEquals(3, Kalkulator.podziel(9, 3));'], ['podziel_przezZero_rzuca', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.podziel(9, 0));']]),
    [[T('zero zwraca 0', 'zero returns 0'), 'throw new IllegalArgumentException("Dzielnik nie może być zerem");', 'return 0;'], [T('mnożenie zamiast dzielenia', 'multiplication instead of division'), 'return a / b;', 'return a * b;']],
    T('Zwykły przypadek przez <code>assertEquals</code>, wyjątek przez <code>assertThrows(…class, () -&gt; …)</code>.', 'The ordinary case with <code>assertEquals</code>, the exception with <code>assertThrows(…class, () -&gt; …)</code>.'), { min: 2 }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>public static double odwrotnosc(double x)</code> – 1 / x; dla x = 0 rzuca <code>IllegalArgumentException</code>.', 'The tests are ready. Add <code>public static double odwrotnosc(double x)</code> to the <code>Kalkulator</code> class – 1 / x; for x = 0 it throws <code>IllegalArgumentException</code>.'), { 'KalkulatorTest.java': KZT([['odwrotnosc_2', 'assertEquals(0.5, Kalkulator.odwrotnosc(2), 1e-9);'], ['odwrotnosc_minus4', 'assertEquals(-0.25, Kalkulator.odwrotnosc(-4), 1e-9);'], ['odwrotnosc_zero_rzuca', 'assertThrows(IllegalArgumentException.class, () -> Kalkulator.odwrotnosc(0));']]) }, 'Kalkulator.java', DZIEL_W.replace('    public static double pierwiastek', '    // TODO: public static double odwrotnosc(double x)\n\n    public static double pierwiastek'), DZIEL_W.replace('    public static double pierwiastek', '    public static double odwrotnosc(double x) {\n        if (x == 0) {\n            throw new IllegalArgumentException("Zero nie ma odwrotności");\n        }\n        return 1 / x;\n    }\n\n    public static double pierwiastek'), T('Dzielenie <code>double</code> przez 0 nie rzuca wyjątku (daje <code>Infinity</code>), dlatego potrzebny jest warunek <code>if (x == 0) throw …</code>.', 'Dividing a <code>double</code> by 0 does not throw (it gives <code>Infinity</code>), so the <code>if (x == 0) throw …</code> condition is needed.')),
]);
MORE('wyjatki', 1, [
  TESTS(1, T('Napisz test komunikatu: <code>new Portfel(-5)</code> rzuca <code>IllegalArgumentException</code> z komunikatem „Saldo nie może być ujemne”.', 'Write a message test: <code>new Portfel(-5)</code> throws <code>IllegalArgumentException</code> with the message “Saldo nie może być ujemne”.'), { 'Portfel.java': PORTFEL }, 'PortfelTest.java', PFT([['konstruktor_ujemne_komunikat', '']]),
    PFT([['konstruktor_ujemne_komunikat', 'IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () -> new Portfel(-5));\nassertEquals("Saldo nie może być ujemne", e.getMessage());']]),
    [[T('inny komunikat', 'a different message'), '"Saldo nie może być ujemne"', '"Złe saldo"'], [T('brak sprawdzenia', 'no check'), 'if (saldo < 0) {', 'if (false) {']],
    T('<code>assertThrows</code> zwraca złapany wyjątek – sprawdź jego <code>getMessage()</code>.', '<code>assertThrows</code> returns the caught exception – check its <code>getMessage()</code>.')),
  TESTS(3, T('Napisz test serii operacji: Portfel(50), wypłata 30, potem wypłata 30 (wyjątek z komunikatem „Brak środków: saldo 20, kwota 30”), a na koniec wypłata 20 – saldo 0.', 'Write a test of a series of operations: Portfel(50), withdraw 30, then withdraw 30 (an exception with the message “Brak środków: saldo 20, kwota 30”), and finally withdraw 20 – balance 0.'), { 'Portfel.java': PORTFEL }, 'PortfelTest.java', PFT([['wyplac_seria', '']]),
    PFT([['wyplac_seria', 'Portfel p = new Portfel(50);\np.wyplac(30);\nIllegalStateException e = assertThrows(IllegalStateException.class, () -> p.wyplac(30));\nassertEquals("Brak środków: saldo 20, kwota 30", e.getMessage());\np.wyplac(20);\nassertEquals(0, p.getSaldo());']]),
    [[T('&gt;= zamiast &gt;', '&gt;= instead of &gt;'), 'if (kwota > saldo) {', 'if (kwota >= saldo) {'], [T('komunikat z kwotą zamiast salda', 'the message with the amount instead of the balance'), '"Brak środków: saldo " + saldo', '"Brak środków: saldo " + kwota'], [T('odejmuje przed sprawdzeniem', 'subtracts before checking'), '        if (kwota > saldo) {\n            throw new IllegalStateException("Brak środków: saldo " + saldo + ", kwota " + kwota);\n        }\n        saldo -= kwota;', '        saldo -= kwota;\n        if (saldo < 0) {\n            throw new IllegalStateException("Brak środków: saldo " + saldo + ", kwota " + kwota);\n        }']],
    T('Komunikat po pierwszej wypłacie pokazuje aktualne saldo (20), a ostatnia wypłata całości musi się udać.', 'The message after the first withdrawal shows the current balance (20), and the final withdrawal of everything must succeed.')),
]);
MORE('wyjatki', 2, [
  TESTS(2, T('Napisz testy <code>pierwszy</code>: dla [5, 9] zwraca 5, a dla pustej listy rzuca <b>dokładnie</b> <code>NoSuchElementException</code> (<code>assertThrowsExactly</code>).', 'Write tests of <code>pierwszy</code>: for [5, 9] it returns 5, and for an empty list it throws <b>exactly</b> <code>NoSuchElementException</code> (<code>assertThrowsExactly</code>).'), { 'Parser.java': PARSER }, 'ParserTest.java', PRT([['pierwszy_59', ''], ['pierwszy_pusta_rzuca', '']]),
    PRT([['pierwszy_59', 'assertEquals(5, Parser.pierwszy(List.of(5, 9)));'], ['pierwszy_pusta_rzuca', 'assertThrowsExactly(NoSuchElementException.class, () -> Parser.pierwszy(List.of()));']]),
    [[T('ostatni zamiast pierwszego', 'the last instead of the first'), 'return lista.get(0);', 'return lista.get(lista.size() - 1);'], [T('IllegalStateException zamiast NoSuchElementException', 'IllegalStateException instead of NoSuchElementException'), 'throw new NoSuchElementException("Pusta lista");', 'throw new IllegalStateException("Pusta lista");']],
    T('Lista z dwoma różnymi elementami i lista pusta; <code>assertThrowsExactly</code> nie przepuści innego typu wyjątku.', 'A list with two different elements and an empty list; <code>assertThrowsExactly</code> does not let another exception type through.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Parser</code> metodę <code>public static int sumaListy(String tekst)</code> – suma liczb oddzielonych przecinkami („1, 2, 3” → 6, „” → 0); niepoprawna liczba ma dać <code>NumberFormatException</code>.', 'The tests are ready. Add <code>public static int sumaListy(String tekst)</code> to the <code>Parser</code> class – the sum of comma-separated numbers (“1, 2, 3” → 6, “” → 0); an invalid number must give a <code>NumberFormatException</code>.'), { 'ParserTest.java': PRT([['sumaListy_123', 'assertEquals(6, Parser.sumaListy("1, 2, 3"));'], ['sumaListy_ujemne', 'assertEquals(-1, Parser.sumaListy("4,-5"));'], ['sumaListy_pusta', 'assertEquals(0, Parser.sumaListy(""));'], ['sumaListy_zlaLiczba', 'assertThrows(NumberFormatException.class, () -> Parser.sumaListy("1,x,3"));']]) }, 'Parser.java', PARSER.replace('    // ocena 1–6', '    // TODO: public static int sumaListy(String tekst)\n\n    // ocena 1–6'), PARSER.replace('    // ocena 1–6', '    public static int sumaListy(String tekst) {\n        int suma = 0;\n        for (String s : tekst.split(",")) {\n            if (!s.isBlank()) {\n                suma += liczba(s);\n            }\n        }\n        return suma;\n    }\n\n    // ocena 1–6'), T('<code>tekst.split(",")</code>, pomiń puste kawałki (<code>isBlank()</code>) i dodawaj <code>liczba(s)</code> – ona sama przytnie spacje i rzuci <code>NumberFormatException</code>.', '<code>tekst.split(",")</code>, skip empty pieces (<code>isBlank()</code>) and add <code>liczba(s)</code> – it trims spaces and throws <code>NumberFormatException</code> itself.')),
]);
