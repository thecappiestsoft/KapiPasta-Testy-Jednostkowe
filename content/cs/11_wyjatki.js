// Dział 11: Wyjątki i błędne dane
const DZIAL = NSC('Obliczenia', c`public static class Kalkulator
{
    public static int Podziel(int a, int b)
    {
        if (b == 0)
        {
            throw new ArgumentException("Dzielnik nie może być zerem.", nameof(b));
        }
        return a / b;
    }

    public static double Pierwiastek(double x)
    {
        if (x < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(x), "Liczba nie może być ujemna.");
        }
        return Math.Sqrt(x);
    }
}`);
const PORTFEL = NSC('Bank', c`public class Portfel
{
    public decimal Saldo { get; private set; }

    public Portfel(decimal saldo)
    {
        Saldo = saldo;
    }

    public void Wplac(decimal kwota)
    {
        if (kwota <= 0)
        {
            throw new ArgumentException("Kwota musi być dodatnia.", nameof(kwota));
        }
        Saldo += kwota;
    }

    public void Wyplac(decimal kwota)
    {
        if (kwota <= 0)
        {
            throw new ArgumentException("Kwota musi być dodatnia.", nameof(kwota));
        }
        if (kwota > Saldo)
        {
            throw new InvalidOperationException("Brak środków.");
        }
        Saldo -= kwota;
    }
}`);
const WIEKP = NSC('Formularz', c`public static class Wiek
{
    public static int Wczytaj(string tekst)
    {
        if (tekst == null)
        {
            throw new ArgumentNullException(nameof(tekst));
        }
        int wiek = int.Parse(tekst);
        if (wiek < 0 || wiek > 120)
        {
            throw new ArgumentOutOfRangeException(nameof(tekst), "Wiek musi być z zakresu 0–120.");
        }
        return wiek;
    }
}`);
const KZ = (tests, o, src) => ({ 'Kalkulator.cs': src || DZIAL, 'KalkulatorTests.cs': MST('Obliczenia', 'KalkulatorTests', tests, o) });
const PF = (tests, o, src) => ({ 'Portfel.cs': src || PORTFEL, 'PortfelTests.cs': MST('Bank', 'PortfelTests', tests, o) });
const PF_INIT = { fields: 'private Portfel portfel;', init: 'portfel = new Portfel(100m);' };
const WK = (tests, o, src) => ({ 'Wiek.cs': src || WIEKP, 'WiekTests.cs': MST('Formularz', 'WiekTests', tests, o) });
const TH = (typ, kod) => `Assert.ThrowsException<${typ}>(() => ${kod});`;

CH({
  id: 'wyjatki',
  icon: { strazak: '🔥', fotograf: '⚠️', nauczyciel: '🚫' },
  name: { neutral: T('Wyjątki i błędne dane', 'Exceptions and bad data'), strazak: T('Sytuacje awaryjne', 'Emergencies'), fotograf: T('Nieudane ujęcia', 'Failed shots'), nauczyciel: T('Ściąga przyłapana', 'Caught cheating') },
  topic: T('Assert.ThrowsException, [ExpectedException], komunikat i stan po wyjątku, ArgumentException, ArgumentOutOfRangeException, ArgumentNullException, FormatException, InvalidOperationException', 'Assert.ThrowsException, [ExpectedException], the message and state after an exception, ArgumentException, ArgumentOutOfRangeException, ArgumentNullException, FormatException, InvalidOperationException'),
  outcomes: T('Testuje, że metoda zgłasza właściwy wyjątek dla błędnych danych, z właściwym komunikatem, i nie zmienia przy tym stanu obiektu.', 'Tests that a method throws the right exception for bad data, with the right message, without changing the object state.'),
  lessons: [
    {
      id: 'cs-throws', title: T('Assert.ThrowsException – oczekiwany wyjątek', 'Assert.ThrowsException – the expected exception'),
      theory: T(`<p>Dla błędnych danych metoda powinna <b>zgłosić wyjątek</b>. Test sprawdza to tak:</p>
${PRE(MST('Obliczenia', 'KalkulatorTests', [['Podziel_PrzezZero_RzucaArgumentException', TH('ArgumentException', 'Kalkulator.Podziel(10, 0)')], ['Pierwiastek_Ujemna_RzucaArgumentOutOfRange', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-4)')]]))}
${TABLE(['element', 'znaczenie'], [
  ['<code>Assert.ThrowsException&lt;T&gt;(…)</code>', 'test przechodzi, gdy kod rzuci wyjątek <b>dokładnie typu T</b>'],
  ['<code>() =&gt; Kalkulator.Podziel(10, 0)</code>', 'lambda – „ten kod uruchom w środku asercji”'],
  ['brak wyjątku', 'test czerwony: <code>No exception thrown</code>'],
  ['inny typ wyjątku (także klasa pochodna!)', 'test czerwony'],
])}
${PRE(DZIAL)}
${TIP('nie wywołuj metody wprost (<code>Kalkulator.Podziel(10, 0);</code>) – nieobsłużony wyjątek kończy test na czerwono. W nowszych wersjach MSTest (3.8+) ta sama asercja nazywa się też <code>Assert.ThrowsExactly&lt;T&gt;</code>, a <code>Assert.Throws&lt;T&gt;</code> akceptuje także klasy pochodne.')}`,
      `<p>For bad data a method should <b>throw an exception</b>. A test checks it like this:</p>
${PRE(MST('Obliczenia', 'KalkulatorTests', [['Podziel_PrzezZero_RzucaArgumentException', TH('ArgumentException', 'Kalkulator.Podziel(10, 0)')], ['Pierwiastek_Ujemna_RzucaArgumentOutOfRange', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-4)')]]))}
${TABLE(['element', 'meaning'], [
  ['<code>Assert.ThrowsException&lt;T&gt;(…)</code>', 'the test passes when the code throws an exception of <b>exactly type T</b>'],
  ['<code>() =&gt; Kalkulator.Podziel(10, 0)</code>', 'a lambda – “run this code inside the assertion”'],
  ['no exception', 'red test: <code>No exception thrown</code>'],
  ['another exception type (also a derived class!)', 'red test'],
])}
${PRE(DZIAL)}
${TIP('do not call the method directly (<code>Kalkulator.Podziel(10, 0);</code>) – an unhandled exception ends the test red. In newer MSTest (3.8+) the same assertion is also called <code>Assert.ThrowsExactly&lt;T&gt;</code>, and <code>Assert.Throws&lt;T&gt;</code> also accepts derived classes.')}`),
      ex: [
        EX(KZ([['Podziel_PrzezZero_RzucaArgumentException', TH('ArgumentException', 'Kalkulator.Podziel(10, 0)')], ['Pierwiastek_Ujemna_RzucaArgumentOutOfRange', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-4)')], ['Podziel_BezWyjatku', TH('ArgumentException', 'Kalkulator.Podziel(10, 2)')], ['Podziel_WprostBezAsercji', 'Kalkulator.Podziel(10, 0);']]), T('Dwa zielone. Trzeci czerwony – wyjątku nie było. Czwarty czerwony – wyjątek „wyleciał” z testu.', 'Two green. The third is red – no exception. The fourth is red – the exception “escaped” the test.'), { green: false, scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jak w MSTest sprawdzić, że metoda rzuca wyjątek?', 'How do you check in MSTest that a method throws?'), ['Assert.ThrowsException<T>(() => …)', 'Assert.IsTrue(wyjatek)', 'Assert.Fail()', 'try { … } catch { }'], T('Asercja uruchamia lambdę i sprawdza typ wyjątku.', 'The assertion runs the lambda and checks the exception type.')),
        QZ(1, T('Co oznacza <code>() =&gt; Kalkulator.Podziel(1, 0)</code>?', 'What does <code>() =&gt; Kalkulator.Podziel(1, 0)</code> mean?'), [T('funkcję (lambdę), którą asercja uruchomi u siebie', 'a function (lambda) that the assertion runs itself'), T('wynik dzielenia', 'the result of the division'), T('porównanie', 'a comparison'), T('komentarz', 'a comment')], T('Kod w lambdzie nie wykonuje się od razu – dopiero w środku <code>ThrowsException</code>, które łapie wyjątek.', 'The lambda code does not run immediately – only inside <code>ThrowsException</code>, which catches the exception.')),
        QZ(1, T('Co się stanie, gdy w teście napiszesz po prostu <code>Kalkulator.Podziel(1, 0);</code>?', 'What happens if a test simply says <code>Kalkulator.Podziel(1, 0);</code>?'), [T('wyjątek przerwie test – będzie czerwony', 'the exception stops the test – it will be red'), T('test przejdzie', 'the test passes'), T('test zostanie pominięty', 'the test is skipped'), T('błąd kompilacji', 'a compile error')], T('Nieobsłużony wyjątek = test niezaliczony („threw exception”).', 'An unhandled exception = a failed test (“threw exception”).')),
        FILL(1, T('Uzupełnij typ oczekiwanego wyjątku.', 'Complete the expected exception type.'), KZ([['Podziel_PrzezZero', 'Assert.ThrowsException<___>(() => Kalkulator.Podziel(5, 0));']]), ['ArgumentException'], T('<code>Podziel</code> rzuca <code>ArgumentException</code>.', '<code>Podziel</code> throws <code>ArgumentException</code>.')),
        FILL(1, T('Uzupełnij nazwę asercji.', 'Complete the assertion name.'), KZ([['Pierwiastek_Ujemna', 'Assert.___<ArgumentOutOfRangeException>(() => Kalkulator.Pierwiastek(-1));']]), [['ThrowsException', 'ThrowsExactly']], T('<code>Assert.ThrowsException&lt;ArgumentOutOfRangeException&gt;(…)</code>.', '<code>Assert.ThrowsException&lt;ArgumentOutOfRangeException&gt;(…)</code>.')),
        RES(2, KZ([['Poprawny', TH('ArgumentException', 'Kalkulator.Podziel(1, 0)')], ['BrakWyjatku', TH('ArgumentException', 'Kalkulator.Podziel(4, 2)')], ['KlasaBazowa', TH('ArgumentException', 'Kalkulator.Pierwiastek(-1)')], ['Wprost', 'Kalkulator.Podziel(1, 0);']]), [[1, 3], [2, 2], [4, 0], [3, 1]], T('Zielony tylko pierwszy. <code>ThrowsException</code> wymaga <b>dokładnego</b> typu – <code>ArgumentOutOfRangeException</code> to nie <code>ArgumentException</code>.', 'Only the first is green. <code>ThrowsException</code> requires the <b>exact</b> type – <code>ArgumentOutOfRangeException</code> is not <code>ArgumentException</code>.')),
        WHICH(2, KZ([['Pierwiastek_Zero', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(0)')], ['Pierwiastek_Ujemna', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-0.5)')], ['Podziel_Zero_Przez_Piec', 'Assert.AreEqual(0, Kalkulator.Podziel(0, 5));']]), ['Pierwiastek_Zero', 'Pierwiastek_Ujemna', '—', 'Pierwiastek_Zero, Podziel_Zero_Przez_Piec'], T('Pierwiastek z 0 jest poprawny (0) – wyjątku nie ma. Dzielenie 0 / 5 też jest w porządku.', 'The square root of 0 is fine (0) – no exception. Dividing 0 / 5 is fine too.')),
        BUG(2, KZ([['Podziel_PrzezZero_Rzuca', 'Kalkulator.Podziel(10, 0);'], ['Podziel_10Przez2', 'Assert.AreEqual(5, Kalkulator.Podziel(10, 2));']]), 'Kalkulator.Podziel(10, 0);', 'Assert.ThrowsException<ArgumentException>(() => Kalkulator.Podziel(10, 0));', T('Wyjątek ma być sprawdzony przez asercję, a nie „wypuszczony” z testu. Owiń wywołanie w <code>Assert.ThrowsException</code>.', 'The exception must be checked by an assertion, not “released” from the test. Wrap the call in <code>Assert.ThrowsException</code>.'), { cause: true }),
        TESTS(2, T('Napisz testy <code>Podziel</code>: zwykły wynik i wyjątek dla dzielnika 0.', 'Write <code>Podziel</code> tests: a normal result and the exception for divisor 0.'),
          { 'Kalkulator.cs': DZIAL }, 'KalkulatorTests.cs', MST('Obliczenia', 'KalkulatorTests', []),
          MST('Obliczenia', 'KalkulatorTests', [['Podziel_10Przez2_Zwraca5', 'Assert.AreEqual(5, Kalkulator.Podziel(10, 2));'], ['Podziel_PrzezZero_RzucaArgumentException', TH('ArgumentException', 'Kalkulator.Podziel(10, 0)')]]),
          [[T('brak sprawdzenia zera (poleci DivideByZeroException)', 'no zero check (DivideByZeroException is thrown)'), 'if (b == 0)', 'if (false)'], [T('zły typ wyjątku', 'wrong exception type'), 'throw new ArgumentException("Dzielnik', 'throw new InvalidOperationException("Dzielnik'], [T('dzieli odwrotnie', 'divides the other way'), 'return a / b;', 'return b / a;']],
          T('<code>Assert.AreEqual(5, Kalkulator.Podziel(10, 2));</code> i <code>Assert.ThrowsException&lt;ArgumentException&gt;(() =&gt; Kalkulator.Podziel(10, 0));</code>', '<code>Assert.AreEqual(5, Kalkulator.Podziel(10, 2));</code> and <code>Assert.ThrowsException&lt;ArgumentException&gt;(() =&gt; Kalkulator.Podziel(10, 0));</code>'), { min: 2 }),
        FILL(2, T('Uzupełnij operator lambdy.', 'Complete the lambda operator.'), KZ([['Podziel_PrzezZero', 'Assert.ThrowsException<ArgumentException>(() ___ Kalkulator.Podziel(1, 0));']]), ['=>'], T('Lambda: <code>() =&gt; wyrażenie</code>.', 'A lambda: <code>() =&gt; expression</code>.')),
        IMPL(3, T('Napisz <code>Pierwiastek(double x)</code>: dla x &lt; 0 rzuca <code>ArgumentOutOfRangeException</code>, inaczej zwraca <code>Math.Sqrt(x)</code>.', 'Write <code>Pierwiastek(double x)</code>: for x &lt; 0 it throws <code>ArgumentOutOfRangeException</code>, otherwise returns <code>Math.Sqrt(x)</code>.'),
          { 'KalkulatorTests.cs': MST('Obliczenia', 'KalkulatorTests', [['Pierwiastek_9_Zwraca3', 'Assert.AreEqual(3.0, Kalkulator.Pierwiastek(9), 0.0001);'], ['Pierwiastek_0_Zwraca0', 'Assert.AreEqual(0.0, Kalkulator.Pierwiastek(0), 0.0001);'], ['Pierwiastek_Ujemna_Rzuca', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-1)')]]) }, 'Kalkulator.cs',
          NSC('Obliczenia', 'public static class Kalkulator\n{\n    public static double Pierwiastek(double x)\n    {\n        return Math.Sqrt(x);\n    }\n}'),
          NSC('Obliczenia', 'public static class Kalkulator\n{\n    public static double Pierwiastek(double x)\n    {\n        if (x < 0)\n        {\n            throw new ArgumentOutOfRangeException(nameof(x), "Liczba nie może być ujemna.");\n        }\n        return Math.Sqrt(x);\n    }\n}'),
          T('<code>if (x &lt; 0) throw new ArgumentOutOfRangeException(nameof(x), "…");</code> przed <code>return Math.Sqrt(x);</code>', '<code>if (x &lt; 0) throw new ArgumentOutOfRangeException(nameof(x), "…");</code> before <code>return Math.Sqrt(x);</code>')),
        TESTS(3, T('Napisz testy <code>Pierwiastek</code>, które wykryją każdą błędną wersję (granica 0, typ wyjątku).', 'Write <code>Pierwiastek</code> tests that catch every buggy version (the 0 boundary, the exception type).'),
          { 'Kalkulator.cs': DZIAL }, 'KalkulatorTests.cs', MST('Obliczenia', 'KalkulatorTests', []),
          MST('Obliczenia', 'KalkulatorTests', [['Pierwiastek_0_Zwraca0', 'Assert.AreEqual(0.0, Kalkulator.Pierwiastek(0), 0.0001);'], ['Pierwiastek_Ujemna_Rzuca', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-1)')]]),
          [[T('zero też rzuca wyjątek', 'zero throws too'), 'if (x < 0)', 'if (x <= 0)'], [T('ogólny ArgumentException', 'a general ArgumentException'), 'throw new ArgumentOutOfRangeException(nameof(x), "Liczba nie może być ujemna.");', 'throw new ArgumentException("Liczba nie może być ujemna.");'], [T('brak sprawdzenia (zwraca NaN)', 'no check (returns NaN)'), 'if (x < 0)', 'if (false)']],
          T('Granica: <code>Pierwiastek(0)</code> zwraca 0 bez wyjątku, a <code>Pierwiastek(-1)</code> rzuca dokładnie <code>ArgumentOutOfRangeException</code>.', 'Boundary: <code>Pierwiastek(0)</code> returns 0 without an exception, and <code>Pierwiastek(-1)</code> throws exactly <code>ArgumentOutOfRangeException</code>.'), { min: 2 }),
        QZ(3, T('Metoda rzuca <code>ArgumentOutOfRangeException</code> (klasa pochodna <code>ArgumentException</code>). Czy przejdzie <code>Assert.ThrowsException&lt;ArgumentException&gt;</code>?', 'A method throws <code>ArgumentOutOfRangeException</code> (derived from <code>ArgumentException</code>). Does <code>Assert.ThrowsException&lt;ArgumentException&gt;</code> pass?'), [T('nie – ThrowsException wymaga dokładnego typu', 'no – ThrowsException requires the exact type'), T('tak – to klasa pochodna', 'yes – it is a derived class'), T('tak, ale z ostrzeżeniem', 'yes, with a warning'), T('błąd kompilacji', 'a compile error')], T('Do akceptowania klas pochodnych służy <code>Assert.Throws&lt;T&gt;</code> (MSTest 3.8+).', 'To accept derived classes use <code>Assert.Throws&lt;T&gt;</code> (MSTest 3.8+).')),
      ],
    },
    {
      id: 'cs-komunikat', title: T('Komunikat i stan po wyjątku', 'The message and state after an exception'),
      theory: T(`<p><code>Assert.ThrowsException</code> <b>zwraca złapany wyjątek</b> – możesz sprawdzić jego komunikat. A po wyjątku warto sprawdzić, że <b>stan obiektu się nie zmienił</b>.</p>
${PRE(PORTFEL)}
${PRE(MST('Bank', 'PortfelTests', [['Wyplac_ZaDuzo_RzucaIZostawiaSaldo', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak środków.", ex.Message);\nAssert.AreEqual(100m, portfel.Saldo);'], ['Wplac_Ujemna_ParametrKwota', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(-5m));\nAssert.AreEqual("kwota", ex.ParamName);\nStringAssert.StartsWith(ex.Message, "Kwota musi być dodatnia.");']], PF_INIT))}
<p>Starszy sposób to atrybut <code>[ExpectedException(typeof(T))]</code> nad metodą testową. Ma wady: nie sprawdzisz komunikatu ani stanu po wyjątku, a test przejdzie, nawet jeśli wyjątek rzuci <b>dowolna</b> linia testu (np. przygotowanie).</p>
${PRE(MST('Bank', 'PortfelTests', [['Wyplac_ZaDuzo_Rzuca', 'portfel.Wyplac(500m);', '[TestMethod]\n[ExpectedException(typeof(InvalidOperationException))]']], PF_INIT))}
${TIP('dla <code>ArgumentException</code> z nazwą parametru komunikat ma dopisek: <code>Kwota musi być dodatnia. (Parameter \'kwota\')</code> – dlatego <code>StringAssert.StartsWith</code> albo <code>ex.ParamName</code>.')}`,
      `<p><code>Assert.ThrowsException</code> <b>returns the caught exception</b> – you can check its message. And after an exception it is worth checking that <b>the object state did not change</b>.</p>
${PRE(PORTFEL)}
${PRE(MST('Bank', 'PortfelTests', [['Wyplac_ZaDuzo_RzucaIZostawiaSaldo', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak środków.", ex.Message);\nAssert.AreEqual(100m, portfel.Saldo);'], ['Wplac_Ujemna_ParametrKwota', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(-5m));\nAssert.AreEqual("kwota", ex.ParamName);\nStringAssert.StartsWith(ex.Message, "Kwota musi być dodatnia.");']], PF_INIT))}
<p>The older way is the <code>[ExpectedException(typeof(T))]</code> attribute above the test method. It has drawbacks: you cannot check the message or the state after the exception, and the test passes even if <b>any</b> line of the test throws (e.g. the preparation).</p>
${PRE(MST('Bank', 'PortfelTests', [['Wyplac_ZaDuzo_Rzuca', 'portfel.Wyplac(500m);', '[TestMethod]\n[ExpectedException(typeof(InvalidOperationException))]']], PF_INIT))}
${TIP('for an <code>ArgumentException</code> with a parameter name the message has a suffix: <code>Kwota musi być dodatnia. (Parameter \'kwota\')</code> – hence <code>StringAssert.StartsWith</code> or <code>ex.ParamName</code>.')}`),
      ex: [
        EX(PF([['Wyplac_ZaDuzo_RzucaIZostawiaSaldo', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak środków.", ex.Message);\nAssert.AreEqual(100m, portfel.Saldo);'], ['Wplac_Ujemna_ParametrKwota', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(-5m));\nAssert.AreEqual("kwota", ex.ParamName);'], ['Wyplac_ZaDuzo_Atrybut', 'portfel.Wyplac(500m);', '[TestMethod]\n[ExpectedException(typeof(InvalidOperationException))]']], PF_INIT), T('Wyjątek, komunikat i niezmienione saldo – trzy rzeczy w jednym teście.', 'The exception, the message and the unchanged balance – three things in one test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwraca <code>Assert.ThrowsException&lt;T&gt;(…)</code>?', 'What does <code>Assert.ThrowsException&lt;T&gt;(…)</code> return?'), [T('złapany wyjątek (obiekt typu T)', 'the caught exception (an object of type T)'), T('true albo false', 'true or false'), T('nic (void)', 'nothing (void)'), T('komunikat jako string', 'the message as a string')], T('Dzięki temu możesz napisać <code>var ex = …; Assert.AreEqual("…", ex.Message);</code>.', 'Thanks to that you can write <code>var ex = …; Assert.AreEqual("…", ex.Message);</code>.')),
        QZ(1, T('Jaka jest wada atrybutu <code>[ExpectedException]</code>?', 'What is the drawback of the <code>[ExpectedException]</code> attribute?'), [T('nie sprawdzisz komunikatu ani stanu po wyjątku, a wyjątek może pochodzić z dowolnej linii testu', 'you cannot check the message or the state after the exception, and the exception may come from any line of the test'), T('nie działa w MSTest', 'it does not work in MSTest'), T('wymaga try/catch', 'it requires try/catch'), T('nie ma wad', 'it has no drawbacks')], T('Asercja <code>ThrowsException</code> sprawdza dokładnie jedną linię – Act.', 'The <code>ThrowsException</code> assertion checks exactly one line – the Act.')),
        QZ(1, T('Portfel ma 100 zł. <code>Wyplac(500m)</code> rzuca wyjątek. Ile powinno wynosić saldo potem?', 'The wallet has 100. <code>Wyplac(500m)</code> throws. What should the balance be afterwards?'), ['100', '0', '-400', '500'], T('Odrzucona operacja nie zmienia stanu.', 'A refused operation does not change the state.')),
        FILL(1, T('Uzupełnij właściwość z treścią wyjątku.', 'Complete the property holding the exception text.'), PF([['Wyplac_ZaDuzo_Komunikat', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak środków.", ex.___);']], PF_INIT), ['Message'], T('<code>ex.Message</code> – treść wyjątku.', '<code>ex.Message</code> – the exception text.')),
        FILL(1, T('Uzupełnij typ w atrybucie.', 'Complete the type in the attribute.'), PF([['Wplac_Zero_Rzuca', 'portfel.Wplac(0m);', '[TestMethod]\n[ExpectedException(typeof(___))]']], PF_INIT), ['ArgumentException'], T('<code>Wplac(0m)</code> rzuca <code>ArgumentException</code>.', '<code>Wplac(0m)</code> throws <code>ArgumentException</code>.')),
        RES(2, PF([['Atrybut_Dobry', 'portfel.Wyplac(500m);', '[TestMethod]\n[ExpectedException(typeof(InvalidOperationException))]'], ['Atrybut_BrakWyjatku', 'portfel.Wyplac(50m);', '[TestMethod]\n[ExpectedException(typeof(InvalidOperationException))]'], ['Komunikat_Inny', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak srodkow", ex.Message);'], ['Saldo_PoWyjatku', 'Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual(100m, portfel.Saldo);']], PF_INIT), [[2, 2], [3, 1], [4, 0], [1, 3]], T('Wypłata 50 zł się udaje – brak oczekiwanego wyjątku. Komunikat musi się zgadzać co do znaku (ś, ó, kropka).', 'Withdrawing 50 succeeds – the expected exception is missing. The message must match character by character (ś, ó, the dot).')),
        WHICH(2, PF([['Wplac_Ujemna_ParamName', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(-5m));\nAssert.AreEqual("kwota", ex.ParamName);'], ['Wplac_Ujemna_MessageCaly', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(-5m));\nAssert.AreEqual("Kwota musi być dodatnia.", ex.Message);'], ['Wplac_Ujemna_MessagePoczatek', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(-5m));\nStringAssert.StartsWith(ex.Message, "Kwota musi być dodatnia.");']], PF_INIT), ['Wplac_Ujemna_MessageCaly', 'Wplac_Ujemna_ParamName', '—', 'Wplac_Ujemna_MessageCaly, Wplac_Ujemna_MessagePoczatek'], T('Pełny komunikat to „Kwota musi być dodatnia. (Parameter \'kwota\')” – <code>AreEqual</code> z samym początkiem nie przejdzie.', 'The full message is “Kwota musi być dodatnia. (Parameter \'kwota\')” – <code>AreEqual</code> with only the beginning fails.')),
        BUG(2, PF([['Wyplac_ZaDuzo_Komunikat', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak środków.", ex.Message);']], PF_INIT, PORTFEL.replace('throw new InvalidOperationException("Brak środków.");', 'throw new InvalidOperationException("Brak srodkow");')), 'throw new InvalidOperationException("Brak srodkow");', 'throw new InvalidOperationException("Brak środków.");', T('Komunikat w kodzie nie zgadza się ze specyfikacją („Brak środków.” – z polskimi znakami i kropką).', 'The message in the code does not match the specification (“Brak środków.” – with Polish characters and a dot).'), { file: 'Portfel.cs', noerr: true }),
        TESTS(2, T('Napisz test wypłaty większej niż saldo: typ wyjątku, komunikat i niezmienione saldo.', 'Write a test of withdrawing more than the balance: the exception type, the message and the unchanged balance.'),
          { 'Portfel.cs': PORTFEL }, 'PortfelTests.cs', MST('Bank', 'PortfelTests', [], PF_INIT),
          MST('Bank', 'PortfelTests', [['Wyplac_ZaDuzo_RzucaIZostawiaSaldo', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(500m));\nAssert.AreEqual("Brak środków.", ex.Message);\nAssert.AreEqual(100m, portfel.Saldo);']], PF_INIT),
          [[T('zły typ wyjątku', 'wrong exception type'), 'throw new InvalidOperationException("Brak środków.");', 'throw new ArgumentException("Brak środków.");'], [T('inny komunikat', 'a different message'), '"Brak środków."', '"Za mało pieniędzy."'], [T('zmienia saldo przed wyjątkiem', 'changes the balance before the exception'), 'if (kwota > Saldo)\n            {', 'if (kwota > Saldo)\n            {\n                Saldo = 0;']],
          T('<code>var ex = Assert.ThrowsException&lt;InvalidOperationException&gt;(…);</code>, potem <code>ex.Message</code> i <code>portfel.Saldo</code>.', '<code>var ex = Assert.ThrowsException&lt;InvalidOperationException&gt;(…);</code>, then <code>ex.Message</code> and <code>portfel.Saldo</code>.')),
        FILL(2, T('Uzupełnij oczekiwaną nazwę parametru.', 'Complete the expected parameter name.'), PF([['Wyplac_Zero_ParamName', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wyplac(0m));\nAssert.AreEqual(___, ex.ParamName);']], PF_INIT), [['"kwota"']], T('<code>nameof(kwota)</code> → <code>"kwota"</code>.', '<code>nameof(kwota)</code> → <code>"kwota"</code>.')),
        IMPL(3, T('Napisz <code>Wyplac(decimal kwota)</code>: dla kwoty ≤ 0 – <code>ArgumentException</code> („Kwota musi być dodatnia.”, parametr kwota); ponad saldo – <code>InvalidOperationException("Brak środków.")</code>; inaczej zmniejsz saldo.', 'Write <code>Wyplac(decimal kwota)</code>: for an amount ≤ 0 – <code>ArgumentException</code> (“Kwota musi być dodatnia.”, parameter kwota); above the balance – <code>InvalidOperationException("Brak środków.")</code>; otherwise lower the balance.'),
          { 'PortfelTests.cs': MST('Bank', 'PortfelTests', [['Wyplac_30', 'portfel.Wyplac(30m);\nAssert.AreEqual(70m, portfel.Saldo);'], ['Wyplac_Zero', 'var ex = Assert.ThrowsException<ArgumentException>(() => portfel.Wyplac(0m));\nAssert.AreEqual("kwota", ex.ParamName);'], ['Wyplac_ZaDuzo', 'var ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(100.01m));\nAssert.AreEqual("Brak środków.", ex.Message);\nAssert.AreEqual(100m, portfel.Saldo);'], ['Wyplac_Cale', 'portfel.Wyplac(100m);\nAssert.AreEqual(0m, portfel.Saldo);']], PF_INIT) }, 'Portfel.cs',
          PORTFEL.replace(PORTFEL.slice(PORTFEL.indexOf('public void Wyplac'), PORTFEL.lastIndexOf('Saldo -= kwota;') + 15), 'public void Wyplac(decimal kwota)\n        {\n            Saldo -= kwota;'), PORTFEL,
          T('Dwa <code>if</code> z <code>throw</code> na początku metody, a dopiero na końcu <code>Saldo -= kwota;</code>.', 'Two <code>if</code>s with <code>throw</code> at the start of the method, and only at the end <code>Saldo -= kwota;</code>.')),
        TESTS(3, T('Napisz testy <code>Wplac</code> i <code>Wyplac</code>, które wykryją każdą błędną wersję (granice: kwota 0, wypłata całego salda).', 'Write <code>Wplac</code> and <code>Wyplac</code> tests that catch every buggy version (boundaries: amount 0, withdrawing the whole balance).'),
          { 'Portfel.cs': PORTFEL }, 'PortfelTests.cs', MST('Bank', 'PortfelTests', [], PF_INIT),
          MST('Bank', 'PortfelTests', [['Wplac_Zero_Rzuca', 'Assert.ThrowsException<ArgumentException>(() => portfel.Wplac(0m));\nAssert.AreEqual(100m, portfel.Saldo);'], ['Wyplac_CaleSaldo_Udana', 'portfel.Wyplac(100m);\nAssert.AreEqual(0m, portfel.Saldo);'], ['Wyplac_GroszWiecej_Rzuca', 'Assert.ThrowsException<InvalidOperationException>(() => portfel.Wyplac(100.01m));']], PF_INIT),
          [[T('wpłata 0 przyjęta', 'a deposit of 0 accepted'), 'if (kwota <= 0)\n            {\n                throw new ArgumentException("Kwota musi być dodatnia.", nameof(kwota));\n            }\n            Saldo += kwota;', 'if (kwota < 0)\n            {\n                throw new ArgumentException("Kwota musi być dodatnia.", nameof(kwota));\n            }\n            Saldo += kwota;'], [T('nie można wypłacić całego salda', 'cannot withdraw the whole balance'), 'if (kwota > Saldo)', 'if (kwota >= Saldo)'], [T('debet dozwolony', 'overdraft allowed'), 'if (kwota > Saldo)', 'if (kwota > Saldo + 1000)']],
          T('<code>Wplac(0m)</code> → wyjątek; <code>Wyplac(100m)</code> przy saldzie 100 → udana; <code>Wyplac(100.01m)</code> → wyjątek.', '<code>Wplac(0m)</code> → exception; <code>Wyplac(100m)</code> with balance 100 → success; <code>Wyplac(100.01m)</code> → exception.'), { min: 3 }),
        QZ(3, T('Dlaczego <code>Assert.ThrowsException</code> jest lepsze niż <code>[ExpectedException]</code>?', 'Why is <code>Assert.ThrowsException</code> better than <code>[ExpectedException]</code>?'), [T('wskazuje dokładnie linię, która ma rzucić, i pozwala potem sprawdzić komunikat oraz stan', 'it points exactly at the line that must throw and then lets you check the message and state'), T('jest krótsze', 'it is shorter'), T('działa szybciej', 'it runs faster'), T('nie jest lepsze', 'it is not better')], T('Atrybut zaakceptuje wyjątek z przygotowania danych – test może być zielony „przez przypadek”.', 'The attribute accepts an exception from the data preparation – the test may be green “by accident”.')),
        RES(3, PF([['Atrybut_WyjatekZArrange', 'var p = new Portfel(100m);\np.Wplac(0m);\np.Wyplac(500m);', '[TestMethod]\n[ExpectedException(typeof(ArgumentException))]'], ['Atrybut_InnyTyp', 'var p = new Portfel(100m);\np.Wplac(0m);\np.Wyplac(500m);', '[TestMethod]\n[ExpectedException(typeof(InvalidOperationException))]'], ['Atrybut_Pochodne', 'var p = new Portfel(100m);\np.Wyplac(-1m);', '[TestMethod]\n[ExpectedException(typeof(Exception), true)]']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Pierwszy jest zielony „przez przypadek” – wyjątek rzuciło <code>Wplac(0m)</code> w przygotowaniu, a <code>Wyplac</code> w ogóle się nie wykonało. Drugi oczekuje innego typu. Trzeci z <code>AllowDerivedTypes = true</code> akceptuje klasy pochodne.', 'The first is green “by accident” – <code>Wplac(0m)</code> threw in the preparation and <code>Wyplac</code> never ran. The second expects another type. The third with <code>AllowDerivedTypes = true</code> accepts derived classes.')),
      ],
    },
    {
      id: 'cs-typy', title: T('Typy wyjątków: Format, ArgumentNull, ArgumentOutOfRange', 'Exception types: Format, ArgumentNull, ArgumentOutOfRange'),
      theory: T(`<p>Dane z konsoli to tekst. Każdy rodzaj złych danych powinien kończyć się <b>innym wyjątkiem</b> – i każdy testujesz osobno.</p>
${PRE(WIEKP)}
${TABLE(['dane', 'wyjątek', 'skąd'], [
  ['<code>null</code>', '<code>ArgumentNullException</code>', 'jawne sprawdzenie'],
  ['<code>"abc"</code>, <code>"4.5"</code>, <code>""</code>', '<code>FormatException</code>', '<code>int.Parse</code>'],
  ['<code>"-1"</code>, <code>"121"</code>', '<code>ArgumentOutOfRangeException</code>', 'sprawdzenie zakresu'],
  ['<code>"17"</code>, <code>" 42 "</code>', 'brak – zwraca liczbę', '<code>int.Parse</code> pomija spacje na brzegach'],
])}
<p>Hierarchia: <code>ArgumentNullException</code> i <code>ArgumentOutOfRangeException</code> dziedziczą po <code>ArgumentException</code>. <code>Assert.ThrowsException</code> wymaga dokładnego typu.</p>
${TIP('<code>int.TryParse(tekst, out int x)</code> nie rzuca wyjątku – zwraca <code>false</code>. Na egzaminie przydaje się w <code>Program.cs</code> przy wczytywaniu danych.')}`,
      `<p>Console input is text. Each kind of bad data should end with a <b>different exception</b> – and you test each one separately.</p>
${PRE(WIEKP)}
${TABLE(['data', 'exception', 'from'], [
  ['<code>null</code>', '<code>ArgumentNullException</code>', 'an explicit check'],
  ['<code>"abc"</code>, <code>"4.5"</code>, <code>""</code>', '<code>FormatException</code>', '<code>int.Parse</code>'],
  ['<code>"-1"</code>, <code>"121"</code>', '<code>ArgumentOutOfRangeException</code>', 'the range check'],
  ['<code>"17"</code>, <code>" 42 "</code>', 'none – returns the number', '<code>int.Parse</code> skips surrounding spaces'],
])}
<p>Hierarchy: <code>ArgumentNullException</code> and <code>ArgumentOutOfRangeException</code> derive from <code>ArgumentException</code>. <code>Assert.ThrowsException</code> requires the exact type.</p>
${TIP('<code>int.TryParse(tekst, out int x)</code> does not throw – it returns <code>false</code>. At the exam it is handy in <code>Program.cs</code> when reading input.')}`),
      ex: [
        EX(WK([['Wczytaj_17_Zwraca17', 'Assert.AreEqual(17, Wiek.Wczytaj("17"));'], ['Wczytaj_Null_ArgumentNull', TH('ArgumentNullException', 'Wiek.Wczytaj(null)')], ['Wczytaj_Abc_Format', TH('FormatException', 'Wiek.Wczytaj("abc")')], ['Wczytaj_121_PozaZakresem', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("121")')]]), T('Cztery rodzaje danych – trzy różne wyjątki.', 'Four kinds of data – three different exceptions.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Jaki wyjątek rzuci <code>int.Parse("abc")</code>?', 'Which exception does <code>int.Parse("abc")</code> throw?'), ['FormatException', 'ArgumentException', 'NullReferenceException', 'OverflowException'], T('Tekst nie jest liczbą → FormatException.', 'The text is not a number → FormatException.')),
        QZ(1, T('Po jakiej klasie dziedziczy <code>ArgumentNullException</code>?', 'Which class does <code>ArgumentNullException</code> derive from?'), ['ArgumentException', 'FormatException', 'InvalidOperationException', 'NullReferenceException'], T('ArgumentNullException i ArgumentOutOfRangeException to szczególne przypadki ArgumentException.', 'ArgumentNullException and ArgumentOutOfRangeException are special cases of ArgumentException.')),
        QZ(1, T('Co zrobi <code>int.TryParse("abc", out int x)</code>?', 'What does <code>int.TryParse("abc", out int x)</code> do?'), [T('zwróci false, x = 0, bez wyjątku', 'returns false, x = 0, no exception'), T('rzuci FormatException', 'throws FormatException'), T('zwróci true', 'returns true'), T('błąd kompilacji', 'a compile error')], T('TryParse nie rzuca – mówi wynikiem, czy się udało.', 'TryParse does not throw – its result says whether it worked.')),
        FILL(1, T('Uzupełnij typ wyjątku dla tekstu, który nie jest liczbą.', 'Complete the exception type for text that is not a number.'), WK([['Wczytaj_Abc', 'Assert.ThrowsException<___>(() => Wiek.Wczytaj("abc"));']]), ['FormatException'], T('Rzuca go <code>int.Parse</code>.', '<code>int.Parse</code> throws it.')),
        FILL(1, T('Uzupełnij typ wyjątku dla <code>null</code>.', 'Complete the exception type for <code>null</code>.'), WK([['Wczytaj_Null', 'Assert.ThrowsException<___>(() => Wiek.Wczytaj(null));']]), ['ArgumentNullException'], T('Metoda jawnie rzuca <code>ArgumentNullException</code>.', 'The method explicitly throws <code>ArgumentNullException</code>.')),
        RES(2, WK([['Wczytaj_17', 'Assert.AreEqual(17, Wiek.Wczytaj("17"));'], ['Wczytaj_Spacje', 'Assert.AreEqual(42, Wiek.Wczytaj(" 42 "));'], ['Wczytaj_200', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("200")')], ['Wczytaj_Null_Bazowy', TH('ArgumentException', 'Wiek.Wczytaj(null)')]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('<code>ThrowsException&lt;ArgumentException&gt;</code> nie przyjmie <code>ArgumentNullException</code> – typ musi być dokładny.', '<code>ThrowsException&lt;ArgumentException&gt;</code> does not accept <code>ArgumentNullException</code> – the type must be exact.')),
        WHICH(2, WK([['Wczytaj_Ulamek', TH('FormatException', 'Wiek.Wczytaj("4.5")')], ['Wczytaj_Pusty', TH('ArgumentNullException', 'Wiek.Wczytaj("")')], ['Wczytaj_Zero', 'Assert.AreEqual(0, Wiek.Wczytaj("0"));']]), ['Wczytaj_Pusty', 'Wczytaj_Ulamek', '—', 'Wczytaj_Pusty, Wczytaj_Zero'], T('Pusty napis to nie <code>null</code> – <code>int.Parse("")</code> rzuca <code>FormatException</code>.', 'An empty string is not <code>null</code> – <code>int.Parse("")</code> throws <code>FormatException</code>.')),
        BUG(2, WK([['Wczytaj_120_Poprawny', 'Assert.AreEqual(120, Wiek.Wczytaj("120"));'], ['Wczytaj_121_Rzuca', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("121")')]], {}, WIEKP.replace('if (wiek < 0 || wiek > 120)', 'if (wiek < 0 || wiek >= 120)')), 'if (wiek < 0 || wiek >= 120)', 'if (wiek < 0 || wiek > 120)', T('120 to jeszcze poprawny wiek – warunek błędu to <code>wiek &gt; 120</code>.', '120 is still a valid age – the error condition is <code>wiek &gt; 120</code>.'), { file: 'Wiek.cs', cause: true }),
        TESTS(2, T('Napisz testy <code>Wczytaj</code> dla trzech rodzajów złych danych (null, nie-liczba, poza zakresem) i jednej poprawnej wartości.', 'Write <code>Wczytaj</code> tests for three kinds of bad data (null, not a number, out of range) and one valid value.'),
          { 'Wiek.cs': WIEKP }, 'WiekTests.cs', MST('Formularz', 'WiekTests', []),
          MST('Formularz', 'WiekTests', [['Wczytaj_17', 'Assert.AreEqual(17, Wiek.Wczytaj("17"));'], ['Wczytaj_Null', TH('ArgumentNullException', 'Wiek.Wczytaj(null)')], ['Wczytaj_Abc', TH('FormatException', 'Wiek.Wczytaj("abc")')], ['Wczytaj_150', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("150")')]]),
          [[T('brak sprawdzenia zakresu', 'no range check'), 'if (wiek < 0 || wiek > 120)', 'if (false)'], [T('zły typ wyjątku dla zakresu', 'wrong exception type for the range'), 'throw new ArgumentOutOfRangeException(nameof(tekst), "Wiek musi być z zakresu 0–120.");', 'throw new FormatException("Wiek musi być z zakresu 0–120.");'], [T('null zwraca 0', 'null returns 0'), 'throw new ArgumentNullException(nameof(tekst));', 'return 0;']],
          T('Cztery testy: "17" → 17, null, "abc", "150".', 'Four tests: "17" → 17, null, "abc", "150".'), { min: 4 }),
        QZ(2, T('Którą asercję wybierzesz w MSTest 3.8+, jeśli chcesz zaakceptować <code>ArgumentException</code> <b>i</b> klasy pochodne?', 'Which assertion do you pick in MSTest 3.8+ to accept <code>ArgumentException</code> <b>and</b> derived classes?'), ['Assert.Throws<ArgumentException>', 'Assert.ThrowsException<ArgumentException>', 'Assert.ThrowsExactly<ArgumentException>', 'Assert.IsInstanceOfType'], T('<code>Throws</code> – typ lub pochodny; <code>ThrowsExactly</code>/<code>ThrowsException</code> – tylko dokładny.', '<code>Throws</code> – the type or derived; <code>ThrowsExactly</code>/<code>ThrowsException</code> – exact only.')),
        IMPL(3, T('Napisz <code>Wczytaj(string tekst)</code> zgodnie z tabelą z teorii.', 'Write <code>Wczytaj(string tekst)</code> following the theory table.'),
          { 'WiekTests.cs': MST('Formularz', 'WiekTests', [['Wczytaj_0', 'Assert.AreEqual(0, Wiek.Wczytaj("0"));'], ['Wczytaj_120', 'Assert.AreEqual(120, Wiek.Wczytaj("120"));'], ['Wczytaj_Null', TH('ArgumentNullException', 'Wiek.Wczytaj(null)')], ['Wczytaj_Tekst', TH('FormatException', 'Wiek.Wczytaj("dziesięć")')], ['Wczytaj_Minus1', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("-1")')], ['Wczytaj_121', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("121")')]]) }, 'Wiek.cs',
          NSC('Formularz', 'public static class Wiek\n{\n    public static int Wczytaj(string tekst)\n    {\n        return 0;\n    }\n}'), WIEKP,
          T('Kolejno: <code>null</code> → ArgumentNullException; <code>int.Parse</code> (sam rzuci FormatException); zakres → ArgumentOutOfRangeException.', 'In order: <code>null</code> → ArgumentNullException; <code>int.Parse</code> (throws FormatException itself); range → ArgumentOutOfRangeException.')),
        TESTS(3, T('Napisz testy granic zakresu <code>Wczytaj</code>: -1, 0, 120 i 121.', 'Write tests of the <code>Wczytaj</code> range boundaries: -1, 0, 120 and 121.'),
          { 'Wiek.cs': WIEKP }, 'WiekTests.cs', MST('Formularz', 'WiekTests', []),
          MST('Formularz', 'WiekTests', [['Wczytaj_Minus1', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("-1")')], ['Wczytaj_0', 'Assert.AreEqual(0, Wiek.Wczytaj("0"));'], ['Wczytaj_120', 'Assert.AreEqual(120, Wiek.Wczytaj("120"));'], ['Wczytaj_121', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("121")')]]),
          [[T('0 odrzucone', '0 rejected'), 'wiek < 0 ||', 'wiek <= 0 ||'], [T('-1 przyjęte', '-1 accepted'), 'wiek < 0 ||', 'wiek < -1 ||'], [T('120 odrzucone', '120 rejected'), 'wiek > 120', 'wiek >= 120'], [T('121 przyjęte', '121 accepted'), 'wiek > 120', 'wiek > 121']],
          T('Dwa testy wyjątków (-1, 121) i dwa wartości (0, 120).', 'Two exception tests (-1, 121) and two value tests (0, 120).'), { min: 4 }),
        QZ(3, T('Dlaczego warto sprawdzać dokładny typ wyjątku (np. ArgumentNullException, a nie ogólny Exception)?', 'Why is it worth checking the exact exception type (e.g. ArgumentNullException rather than a general Exception)?'), [T('różne typy znaczą różne przyczyny – kod wywołujący może je inaczej obsłużyć', 'different types mean different causes – calling code may handle them differently'), T('bo Exception nie istnieje', 'because Exception does not exist'), T('bo tak jest szybciej', 'because it is faster'), T('nie warto', 'it is not worth it')], T('Test „rzuca cokolwiek” przepuści np. NullReferenceException z błędu w kodzie.', 'A “throws anything” test lets through e.g. a NullReferenceException caused by a bug.')),
      ],
    },
  ],
});

// zadania praktyczne
const MKZ = (tests) => MST('Obliczenia', 'KalkulatorTests', tests);
const MPF = (tests) => MST('Bank', 'PortfelTests', tests, PF_INIT);
const MWK = (tests) => MST('Formularz', 'WiekTests', tests);
MORE('wyjatki', 0, [
  TESTS(1, T('Napisz test: <code>Pierwiastek(-1)</code> rzuca <code>ArgumentOutOfRangeException</code>.', 'Write a test: <code>Pierwiastek(-1)</code> throws <code>ArgumentOutOfRangeException</code>.'), { 'Kalkulator.cs': DZIAL }, 'KalkulatorTests.cs', MKZ([['Pierwiastek_Ujemna_Rzuca', '']]),
    MKZ([['Pierwiastek_Ujemna_Rzuca', TH('ArgumentOutOfRangeException', 'Kalkulator.Pierwiastek(-1)')]]),
    [[T('nigdy nie rzuca', 'never throws'), 'if (x < 0)', 'if (false)'], [T('rzuca dopiero poniżej -1', 'throws only below -1'), 'if (x < 0)', 'if (x < -1)']],
    T('<code>Assert.ThrowsException&lt;ArgumentOutOfRangeException&gt;(() =&gt; Kalkulator.Pierwiastek(-1));</code>', '<code>Assert.ThrowsException&lt;ArgumentOutOfRangeException&gt;(() =&gt; Kalkulator.Pierwiastek(-1));</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>public static int Reszta(int a, int b)</code> – reszta z dzielenia; dla <code>b == 0</code> rzuca <code>ArgumentException</code>.', 'The tests are ready. Add <code>public static int Reszta(int a, int b)</code> to the <code>Kalkulator</code> class – the remainder of division; for <code>b == 0</code> it throws <code>ArgumentException</code>.'), { 'KalkulatorTests.cs': MKZ([['Reszta_7_3', 'Assert.AreEqual(1, Kalkulator.Reszta(7, 3));'], ['Reszta_6_3', 'Assert.AreEqual(0, Kalkulator.Reszta(6, 3));'], ['Reszta_Zero_Rzuca', TH('ArgumentException', 'Kalkulator.Reszta(5, 0)')]]) }, 'Kalkulator.cs', CSADD(DZIAL, '// TODO: public static int Reszta(int a, int b)'), CSADD(DZIAL, 'public static int Reszta(int a, int b)\n{\n    if (b == 0)\n    {\n        throw new ArgumentException("Dzielnik nie może być zerem.", nameof(b));\n    }\n    return a % b;\n}'), T('Tak jak w <code>Podziel</code>: najpierw <code>throw</code> dla zera, potem <code>a % b</code>.', 'Just like in <code>Podziel</code>: first <code>throw</code> for zero, then <code>a % b</code>.')),
]);
MORE('wyjatki', 1, [
  TESTS(1, T('Portfel ma 100 zł. Napisz test: <code>Wyplac(150m)</code> rzuca <code>InvalidOperationException</code>, a saldo dalej wynosi 100.', 'The wallet has 100 zł. Write a test: <code>Wyplac(150m)</code> throws <code>InvalidOperationException</code>, and the balance is still 100.'), { 'Portfel.cs': PORTFEL }, 'PortfelTests.cs', MPF([['Wyplac_ZaDuzo_Rzuca', '']]),
    MPF([['Wyplac_ZaDuzo_Rzuca', TH('InvalidOperationException', 'portfel.Wyplac(150m)') + '\nAssert.AreEqual(100m, portfel.Saldo);']]),
    [[T('pozwala na debet do 100 zł', 'allows a 100 zł overdraft'), 'if (kwota > Saldo)', 'if (kwota > Saldo + 100)'], [T('zły typ wyjątku', 'the wrong exception type'), 'throw new InvalidOperationException("Brak środków.");', 'throw new ArgumentException("Brak środków.");']],
    T('Po <code>ThrowsException</code> dopisz sprawdzenie salda.', 'After <code>ThrowsException</code> add a balance check.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Portfel</code> metodę <code>public void Przelej(Portfel cel, decimal kwota)</code>: dla <code>cel == null</code> rzuca <code>ArgumentNullException</code>; wyjątki z <code>Wyplac</code> przepuszcza dalej; po udanym przelewie wpłaca kwotę na <code>cel</code>.', 'The tests are ready. Add <code>public void Przelej(Portfel cel, decimal kwota)</code> to the <code>Portfel</code> class: for <code>cel == null</code> it throws <code>ArgumentNullException</code>; exceptions from <code>Wyplac</code> pass through; after a successful transfer it deposits the amount into <code>cel</code>.'), { 'PortfelTests.cs': MPF([['Przelej_30', 'var cel = new Portfel(0m);\nportfel.Przelej(cel, 30m);\nAssert.AreEqual(70m, portfel.Saldo);\nAssert.AreEqual(30m, cel.Saldo);'], ['Przelej_Null_Rzuca', TH('ArgumentNullException', 'portfel.Przelej(null, 30m)') + '\nAssert.AreEqual(100m, portfel.Saldo);'], ['Przelej_ZaDuzo_Komunikat', 'var cel = new Portfel(0m);\nvar ex = Assert.ThrowsException<InvalidOperationException>(() => portfel.Przelej(cel, 500m));\nAssert.AreEqual("Brak środków.", ex.Message);\nAssert.AreEqual(0m, cel.Saldo);']]) }, 'Portfel.cs', CSADD(PORTFEL, '// TODO: public void Przelej(Portfel cel, decimal kwota)'), CSADD(PORTFEL, 'public void Przelej(Portfel cel, decimal kwota)\n{\n    if (cel == null)\n    {\n        throw new ArgumentNullException(nameof(cel));\n    }\n    Wyplac(kwota);\n    cel.Wplac(kwota);\n}'), T('Sprawdź <code>null</code> przed jakąkolwiek zmianą; potem <code>Wyplac(kwota)</code> – jeśli rzuci, <code>cel.Wplac</code> się nie wykona.', 'Check <code>null</code> before any change; then <code>Wyplac(kwota)</code> – if it throws, <code>cel.Wplac</code> does not run.')),
]);
MORE('wyjatki', 2, [
  TESTS(2, T('Napisz testy obu granic: <code>Wczytaj("-1")</code> i <code>Wczytaj("121")</code> rzucają <code>ArgumentOutOfRangeException</code>.', 'Write tests of both boundaries: <code>Wczytaj("-1")</code> and <code>Wczytaj("121")</code> throw <code>ArgumentOutOfRangeException</code>.'), { 'Wiek.cs': WIEKP }, 'WiekTests.cs', MWK([['Wczytaj_Minus1_Rzuca', ''], ['Wczytaj_121_Rzuca', '']]),
    MWK([['Wczytaj_Minus1_Rzuca', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("-1")')], ['Wczytaj_121_Rzuca', TH('ArgumentOutOfRangeException', 'Wiek.Wczytaj("121")')]]),
    [[T('dolna granica przesunięta', 'the lower boundary shifted'), 'wiek < 0 ||', 'wiek < -1 ||'], [T('górna granica przesunięta', 'the upper boundary shifted'), 'wiek > 120', 'wiek > 121']],
    T('Wartości tuż za granicami: −1 i 121.', 'Values just outside the boundaries: −1 and 121.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Wiek</code> metodę <code>public static int WczytajLubDomyslny(string tekst, int domyslny)</code> – wynik <code>Wczytaj</code>, a gdy ta rzuci wyjątek (null, zły format, zakres) – <code>domyslny</code>.', 'The tests are ready. Add <code>public static int WczytajLubDomyslny(string tekst, int domyslny)</code> to the <code>Wiek</code> class – the result of <code>Wczytaj</code>, and when it throws (null, bad format, range) – <code>domyslny</code>.'), { 'WiekTests.cs': MWK([['Domyslny_30', 'Assert.AreEqual(30, Wiek.WczytajLubDomyslny("30", 18));'], ['Domyslny_Null', 'Assert.AreEqual(18, Wiek.WczytajLubDomyslny(null, 18));'], ['Domyslny_Format', 'Assert.AreEqual(18, Wiek.WczytajLubDomyslny("abc", 18));'], ['Domyslny_Zakres', 'Assert.AreEqual(18, Wiek.WczytajLubDomyslny("200", 18));']]) }, 'Wiek.cs', CSADD(WIEKP, '// TODO: public static int WczytajLubDomyslny(string tekst, int domyslny)'), CSADD(WIEKP, 'public static int WczytajLubDomyslny(string tekst, int domyslny)\n{\n    try\n    {\n        return Wczytaj(tekst);\n    }\n    catch (ArgumentException)\n    {\n        return domyslny;\n    }\n    catch (FormatException)\n    {\n        return domyslny;\n    }\n}'), T('<code>try</code> z wywołaniem <code>Wczytaj</code>; <code>catch (ArgumentException)</code> łapie też <code>ArgumentNullException</code> i <code>ArgumentOutOfRangeException</code> (dziedziczą po nim), osobno <code>catch (FormatException)</code>.', '<code>try</code> with a call to <code>Wczytaj</code>; <code>catch (ArgumentException)</code> also catches <code>ArgumentNullException</code> and <code>ArgumentOutOfRangeException</code> (they inherit from it), plus a separate <code>catch (FormatException)</code>.')),
]);
