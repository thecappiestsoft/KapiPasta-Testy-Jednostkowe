// Dział 11: Wyjątki – oczekiwany wyjątek, komunikat what(), stan po wyjątku, hierarchia std::exception
const KALW = HDR(c`class Kalkulator
{
public:
    static int podziel(int a, int b)
    {
        if (b == 0)
        {
            throw std::invalid_argument("Dzielnik nie moze byc zerem");
        }
        return a / b;
    }

    static double pierwiastek(double x)
    {
        if (x < 0)
        {
            throw std::domain_error("Liczba ujemna");
        }
        return std::sqrt(x);
    }
};`, { inc: ['stdexcept', 'cmath'] });
const KW = (tests, o, src) => ({ 'Kalkulator.h': src || KALW, 'KalkulatorTest.cpp': UT('KalkulatorTest', tests, Object.assign({ hdrs: ['Kalkulator.h'], std: true }, o)) });
const PORTFEL = HDR(c`class Portfel
{
    int saldo;

public:
    explicit Portfel(int saldo) : saldo(saldo)
    {
        if (saldo < 0)
        {
            throw std::invalid_argument("Saldo nie moze byc ujemne");
        }
    }

    int getSaldo() const
    {
        return saldo;
    }

    void wyplac(int kwota)
    {
        if (kwota <= 0)
        {
            throw std::invalid_argument("Kwota musi byc dodatnia");
        }
        if (kwota > saldo)
        {
            throw std::runtime_error("Brak srodkow: saldo " + std::to_string(saldo) + ", kwota " + std::to_string(kwota));
        }
        saldo -= kwota;
    }
};`, { inc: ['stdexcept', 'string'] });
const PF = (tests, o, src) => ({ 'Portfel.h': src || PORTFEL, 'PortfelTest.cpp': UT('PortfelTest', tests, Object.assign({ hdrs: ['Portfel.h'], std: true }, o)) });
const PARSER = HDR(c`class Parser
{
public:
    // "12" -> 12; "abc" -> invalid_argument; "99999999999" -> out_of_range (std::stoi)
    static int liczba(const std::string& tekst)
    {
        return std::stoi(tekst);
    }

    // ocena 1-6, inaczej out_of_range (vector::at)
    static std::string slownie(int ocena)
    {
        const std::vector<std::string> nazwy = { "niedostateczny", "dopuszczajacy", "dostateczny", "dobry", "bardzo dobry", "celujacy" };
        return nazwy.at(ocena - 1);
    }

    static int pierwszy(const std::vector<int>& lista)
    {
        if (lista.empty())
        {
            throw std::length_error("Pusta lista");
        }
        return lista[0];
    }
};`, { inc: ['stdexcept', 'string', 'vector'] });
const PRS = (tests, o, src) => ({ 'Parser.h': src || PARSER, 'ParserTest.cpp': UT('ParserTest', tests, Object.assign({ hdrs: ['Parser.h'], std: true }, o)) });
// sprawdzenie komunikatu: try { … @FAIL } catch (const typ& e) { @EQ(komunikat, string(e.what())) }
const MSG = (stmt, typ, msg) => `try\n{\n    ${stmt};\n    @FAIL("brak wyjatku");\n}\ncatch (const ${typ}& e)\n{\n    @EQ(${msg}, string(e.what()));\n}`;

CH({
  id: 'wyjatki',
  icon: { strazak: '🧯', fotograf: '⚠️', nauczyciel: '🚫' },
  name: { neutral: T('Testowanie wyjątków', 'Testing exceptions'), strazak: T('Procedury awaryjne', 'Emergency procedures'), fotograf: T('Błędy aparatu', 'Camera errors'), nauczyciel: T('Niedozwolone odpowiedzi', 'Forbidden answers') },
  topic: T(`${F2('Assert::ExpectException', 'EXPECT_THROW, EXPECT_NO_THROW, EXPECT_ANY_THROW')}, komunikat what() i stan po wyjątku, hierarchia std::exception: invalid_argument, domain_error, out_of_range, length_error, runtime_error`, `${F2('Assert::ExpectException', 'EXPECT_THROW, EXPECT_NO_THROW, EXPECT_ANY_THROW')}, the what() message and state after an exception, the std::exception hierarchy: invalid_argument, domain_error, out_of_range, length_error, runtime_error`),
  outcomes: T('Sprawdza, że kod rzuca właściwy wyjątek z właściwym komunikatem, nie rzuca go dla poprawnych danych i nie psuje stanu obiektu.', 'Checks that code throws the right exception with the right message, does not throw it for valid data and does not break the object state.'),
  lessons: [
    {
      id: 'cpp-throws', title: T('Oczekiwany wyjątek', 'The expected exception'),
      theory: T(`<p>Test „ma rzucić wyjątek” przechodzi tylko wtedy, gdy kod rzuci wyjątek <b>podanego typu</b> (albo typu pochodnego). ${F2('W CppUnitTest kod przekazujemy jako lambdę:', 'W GoogleTest podajemy instrukcję i typ:')}</p>
${PRE(KALW)}
${PRE(GTEST ? 'EXPECT_THROW(Kalkulator::podziel(1, 0), invalid_argument);   // rzuci → zielony\nEXPECT_NO_THROW(Kalkulator::podziel(6, 3));                  // nie rzuci → zielony\nEXPECT_ANY_THROW(Kalkulator::pierwiastek(-1));               // dowolny wyjątek → zielony' : 'Assert::ExpectException<invalid_argument>([] { Kalkulator::podziel(1, 0); });  // rzuci → zielony\nAssert::ExpectException<exception>([] { Kalkulator::pierwiastek(-1); });     // typ bazowy też łapie')}
${TABLE(['kod', 'test oczekuje', 'wynik'], [['rzuca invalid_argument', 'invalid_argument', '✔'], ['rzuca invalid_argument', 'logic_error (klasa bazowa)', '✔'], ['nie rzuca nic', 'invalid_argument', F2('✘ (Assert failed – brak wyjątku)', '✘ (Actual: it throws nothing)')], ['rzuca domain_error', 'runtime_error', F2('✘ – wyjątek „wylatuje” z testu', '✘ (Actual: it throws a different type)')]])}
${TIP('Hierarchia: <code>exception</code> → <code>logic_error</code> → <code>invalid_argument</code>, <code>domain_error</code>, <code>out_of_range</code>, <code>length_error</code>; <code>exception</code> → <code>runtime_error</code> → <code>overflow_error</code>, <code>range_error</code>.')}`,
      `<p>A “must throw” test passes only when the code throws an exception of <b>the given type</b> (or a derived type). ${F2('In CppUnitTest we pass the code as a lambda:', 'In GoogleTest we give the statement and the type:')}</p>
${PRE(KALW)}
${PRE(GTEST ? 'EXPECT_THROW(Kalkulator::podziel(1, 0), invalid_argument);   // throws → green\nEXPECT_NO_THROW(Kalkulator::podziel(6, 3));                  // does not throw → green\nEXPECT_ANY_THROW(Kalkulator::pierwiastek(-1));               // any exception → green' : 'Assert::ExpectException<invalid_argument>([] { Kalkulator::podziel(1, 0); });  // throws → green\nAssert::ExpectException<exception>([] { Kalkulator::pierwiastek(-1); });     // a base type catches too')}
${TABLE(['code', 'the test expects', 'result'], [['throws invalid_argument', 'invalid_argument', '✔'], ['throws invalid_argument', 'logic_error (a base class)', '✔'], ['throws nothing', 'invalid_argument', F2('✘ (Assert failed – no exception)', '✘ (Actual: it throws nothing)')], ['throws domain_error', 'runtime_error', F2('✘ – the exception “escapes” the test', '✘ (Actual: it throws a different type)')]])}
${TIP('The hierarchy: <code>exception</code> → <code>logic_error</code> → <code>invalid_argument</code>, <code>domain_error</code>, <code>out_of_range</code>, <code>length_error</code>; <code>exception</code> → <code>runtime_error</code> → <code>overflow_error</code>, <code>range_error</code>.')}`),
      ex: [EX(KW([['Podziel_PrzezZero_Rzuca', '@THROW(Kalkulator::podziel(1, 0), invalid_argument);'], ['Pierwiastek_Ujemna_Rzuca', '@THROW(Kalkulator::pierwiastek(-4), domain_error);'], ['Podziel_Poprawne_NieRzuca', '@NOTHROW(Kalkulator::podziel(6, 3));\n@EQ(2, Kalkulator::podziel(6, 3));']]), T('Dwa oczekiwane wyjątki i przypadek bez wyjątku.', 'Two expected exceptions and a case with no exception.'))],
      tasks: [
        QZ(1, T(`Kiedy test <code>${A.THROW}</code> z typem <code>invalid_argument</code> jest zielony?`, `When is a <code>${A.THROW}</code> test with the type <code>invalid_argument</code> green?`), [T('Gdy kod rzuci invalid_argument (lub typ pochodny)', 'When the code throws invalid_argument (or a derived type)'), T('Gdy kod nie rzuci nic', 'When the code throws nothing'), T('Gdy kod rzuci dowolny wyjątek', 'When the code throws any exception'), T('Zawsze', 'Always')], T('Typ wyjątku musi pasować do oczekiwanego.', 'The exception type must match the expected one.')),
        QZ(1, T('Który typ jest klasą bazową <code>invalid_argument</code>?', 'Which type is a base class of <code>invalid_argument</code>?'), ['logic_error', 'runtime_error', 'out_of_range', 'domain_error'], T('<code>invalid_argument</code> dziedziczy po <code>logic_error</code>, a ten po <code>exception</code>.', '<code>invalid_argument</code> derives from <code>logic_error</code>, which derives from <code>exception</code>.')),
        RES(1, KW([['A', '@THROW(Kalkulator::podziel(5, 0), invalid_argument);'], ['B', '@THROW(Kalkulator::podziel(5, 1), invalid_argument);'], ['C', '@THROW(Kalkulator::pierwiastek(-1), domain_error);']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('podziel(5, 1) nie rzuca – B jest czerwony.', 'podziel(5, 1) does not throw – B is red.')),
        FILL(1, T('Uzupełnij typ wyjątku dla pierwiastka z liczby ujemnej.', 'Complete the exception type for the square root of a negative number.'), KW([['Pierwiastek_Ujemna', '@THROW(Kalkulator::pierwiastek(-9), ___);']]), [['domain_error', 'std::domain_error', 'logic_error', 'std::logic_error', 'exception', 'std::exception']], T('pierwiastek rzuca <code>domain_error</code> (pasują też klasy bazowe).', 'pierwiastek throws <code>domain_error</code> (base classes match too).')),
        OUT(1, { 'Kalkulator.h': KALW, 'main.cpp': MAINC('try\n{\n    cout << Kalkulator::podziel(8, 2) << " ";\n    cout << Kalkulator::podziel(8, 0) << " ";\n}\ncatch (const invalid_argument& e)\n{\n    cout << e.what();\n}\ncout << endl;', { hdrs: ['Kalkulator.h'] }) }, ['4 Dzielnik nie moze byc zerem', '4 0 Dzielnik nie moze byc zerem', 'Dzielnik nie moze byc zerem', '4 '], T('Po wyjątku reszta bloku try jest pomijana – drugie dzielenie nic nie wypisuje.', 'After the exception the rest of the try block is skipped – the second division prints nothing.'), { main: 'main.cpp' }),
        BUG(2, KW([['Podziel_PrzezZero_Rzuca', '@THROW(Kalkulator::podziel(1, 0), invalid_argument);']], {}, KALW.replace('throw std::invalid_argument("Dzielnik nie moze byc zerem");', 'return 0;')), 'return 0;', '            throw std::invalid_argument("Dzielnik nie moze byc zerem");', T('Zamiast zgłosić błąd wyjątkiem, funkcja „po cichu” zwraca 0 – test oczekujący wyjątku jest czerwony.', 'Instead of reporting the error with an exception, the function “quietly” returns 0 – the test expecting an exception is red.'), { noerr: true, file: 'Kalkulator.h' }),
        TESTS(2, T('Napisz testy: <code>podziel(7, 0)</code> rzuca invalid_argument, a <code>podziel(7, 7)</code> zwraca 1 bez wyjątku.', 'Write tests: <code>podziel(7, 0)</code> throws invalid_argument, and <code>podziel(7, 7)</code> returns 1 without an exception.'), { 'Kalkulator.h': KALW }, 'KalkulatorTest.cpp', UT('KalkulatorTest', [['Podziel_PrzezZero_Rzuca', '\n'], ['Podziel_Rowne_Zwraca1', '\n']], { hdrs: ['Kalkulator.h'], std: true }),
          UT('KalkulatorTest', [['Podziel_PrzezZero_Rzuca', '@THROW(Kalkulator::podziel(7, 0), invalid_argument);'], ['Podziel_Rowne_Zwraca1', '@EQ(1, Kalkulator::podziel(7, 7));']], { hdrs: ['Kalkulator.h'], std: true }),
          [[T('brak sprawdzenia zera', 'no zero check'), 'if (b == 0)\n        {\n            throw std::invalid_argument("Dzielnik nie moze byc zerem");\n        }', 'if (b == 0)\n        {\n            return 0;\n        }'], [T('zły typ wyjątku', 'the wrong exception type'), 'throw std::invalid_argument("Dzielnik', 'throw std::runtime_error("Dzielnik'], [T('rzuca też dla a == b', 'also throws for a == b'), 'if (b == 0)', 'if (b == 0 || a == b)']],
          T(`${A.THROW} dla zera i ${A.EQ} dla poprawnego dzielenia.`, `${A.THROW} for zero and ${A.EQ} for a valid division.`), { min: 2 }),
        WHICH(2, KW([['A_Baza', '@THROW(Kalkulator::podziel(1, 0), logic_error);'], ['B_Runtime', '@THROW(Kalkulator::pierwiastek(-1), runtime_error);'], ['C_Exception', '@THROW(Kalkulator::pierwiastek(-1), exception);']]), ['B_Runtime', '—', 'A_Baza', 'A_Baza, B_Runtime'], T('domain_error nie jest runtime_error (to logic_error) – B jest czerwony. Klasy bazowe logic_error i exception pasują.', 'domain_error is not a runtime_error (it is a logic_error) – B is red. The base classes logic_error and exception match.')),
        FILL(2, T('Uzupełnij typ tak, by test łapał <b>każdy</b> wyjątek standardowy.', 'Complete the type so the test catches <b>any</b> standard exception.'), KW([['Pierwiastek_DowolnyWyjatek', '@THROW(Kalkulator::pierwiastek(-2), ___);']]), [['exception', 'std::exception']], T('<code>std::exception</code> to wspólna klasa bazowa wyjątków biblioteki standardowej.', '<code>std::exception</code> is the common base class of the standard library exceptions.')),
        QZ(2, T('Dlaczego lepiej oczekiwać <code>invalid_argument</code> niż <code>exception</code>?', 'Why is it better to expect <code>invalid_argument</code> than <code>exception</code>?'), [T('Test wykryje zmianę na zły typ wyjątku – exception przepuści każdy', 'The test catches a change to a wrong exception type – exception lets any through'), T('exception nie działa w testach', 'exception does not work in tests'), T('Bo invalid_argument jest szybszy', 'Because invalid_argument is faster'), T('Nie ma różnicy', 'There is no difference')], T('Im dokładniejszy typ, tym więcej błędów test wykrywa.', 'The more precise the type, the more bugs the test catches.')),
        TESTS(3, T('Napisz test, który wykryje <code>pierwiastek</code> rzucający wyjątek także dla <b>zera</b> (warunek <code>x &lt;= 0</code>).', 'Write a test that catches <code>pierwiastek</code> throwing also for <b>zero</b> (the condition <code>x &lt;= 0</code>).'), { 'Kalkulator.h': KALW }, 'KalkulatorTest.cpp', UT('KalkulatorTest', [['Pierwiastek_Zero', '\n']], { hdrs: ['Kalkulator.h'], std: true }),
          UT('KalkulatorTest', [['Pierwiastek_Zero', '@NEAR(0.0, Kalkulator::pierwiastek(0), 1e-9);']], { hdrs: ['Kalkulator.h'], std: true }),
          [[T('rzuca dla zera', 'throws for zero'), 'if (x < 0)', 'if (x <= 0)']],
          T('Wartość brzegowa 0: pierwiastek(0) to 0 i nie ma wyjątku.', 'The boundary value 0: pierwiastek(0) is 0 and there is no exception.')),
        QZ(3, T(GTEST ? 'Co zgłosi <code>EXPECT_THROW(f(), invalid_argument)</code>, gdy f() rzuci <code>domain_error</code>?' : 'Co się stanie z <code>Assert::ExpectException&lt;invalid_argument&gt;</code>, gdy kod rzuci <code>domain_error</code>?', GTEST ? 'What does <code>EXPECT_THROW(f(), invalid_argument)</code> report when f() throws <code>domain_error</code>?' : 'What happens with <code>Assert::ExpectException&lt;invalid_argument&gt;</code> when the code throws <code>domain_error</code>?'), GTEST ? [T('Porażkę: „it throws a different type”', 'A failure: “it throws a different type”'), T('Sukces – oba to logic_error', 'Success – both are logic_error'), T('Brak komunikatu', 'No message'), T('Program kończy się crashem', 'The program crashes')] : [T('Wyjątek nie zostanie złapany – test kończy się błędem z nieobsłużonym wyjątkiem', 'The exception is not caught – the test ends with an unhandled exception error'), T('Sukces – oba to logic_error', 'Success – both are logic_error'), T('Test zostanie pominięty', 'The test is skipped'), T('Assert zamieni typ', 'Assert converts the type')], T('Rodzeństwo w hierarchii (oba pochodzą od logic_error) to różne typy – pasuje tylko ten sam typ albo pochodny.', 'Siblings in the hierarchy (both derive from logic_error) are different types – only the same or a derived type matches.')),
        RES(3, KW([['Baza', '@THROW(Kalkulator::podziel(0, 0), logic_error);'], ['Zero', '@EQ(0, Kalkulator::podziel(0, 5));'], ['Ujemne', '@EQ(-2, Kalkulator::podziel(-7, 3));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie zielone: dzielnik 0 rzuca; 0 / 5 = 0; dzielenie całkowite w C++ obcina do zera: −7 / 3 = −2.', 'All green: divisor 0 throws; 0 / 5 = 0; integer division in C++ truncates towards zero: −7 / 3 = −2.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kalkulator</code> metodę <code>static int reszta(int a, int b)</code> – reszta z dzielenia; dla b = 0 rzuca invalid_argument.', 'The tests are ready. Add <code>static int reszta(int a, int b)</code> to the <code>Kalkulator</code> class – the remainder; for b = 0 it throws invalid_argument.'), { 'KalkulatorTest.cpp': UT('KalkulatorTest', [['Reszta_7i3', '@EQ(1, Kalkulator::reszta(7, 3));'], ['Reszta_PrzezZero', '@THROW(Kalkulator::reszta(7, 0), invalid_argument);'], ['Reszta_Podzielne', '@EQ(0, Kalkulator::reszta(9, 3));']], { hdrs: ['Kalkulator.h'], std: true }) }, 'Kalkulator.h', KALW.replace('    static double pierwiastek', '    // TODO: static int reszta(int a, int b)\n\n    static double pierwiastek'), KALW.replace('    static double pierwiastek', '    static int reszta(int a, int b)\n    {\n        if (b == 0)\n        {\n            throw std::invalid_argument("Dzielnik nie moze byc zerem");\n        }\n        return a % b;\n    }\n\n    static double pierwiastek'), T('Najpierw warunek <code>if (b == 0) throw std::invalid_argument(…);</code>, potem <code>return a % b;</code> – bez warunku program przerwałby się błędem dzielenia przez zero.', 'First the condition <code>if (b == 0) throw std::invalid_argument(…);</code>, then <code>return a % b;</code> – without it the program would stop with a division by zero error.')),
      ],
    },
    {
      id: 'cpp-komunikat', title: T('Komunikat what() i stan po wyjątku', 'The what() message and state after an exception'),
      theory: T(`<p>${A.THROW} sprawdza tylko <b>typ</b>. Żeby sprawdzić <b>komunikat</b>, łapiemy wyjątek w <code>try/catch</code> i porównujemy <code>e.what()</code>. Gdy wyjątku nie ma, <code>${A.FAIL}</code> oblewa test.</p>
${PRE(PORTFEL)}
${PRE(UT('PortfelTest', [['Wyplac_ZaDuzo_Komunikat', 'Portfel p(100);\n' + MSG('p.wyplac(500)', 'runtime_error', '"Brak srodkow: saldo 100, kwota 500"') + '\n@EQ(100, p.getSaldo());']], { hdrs: ['Portfel.h'], std: true }))}
${TIP('Po nieudanej operacji sprawdź też <b>stan</b> – saldo ma się nie zmienić.')}`,
      `<p>${A.THROW} checks only the <b>type</b>. To check the <b>message</b>, we catch the exception in <code>try/catch</code> and compare <code>e.what()</code>. When there is no exception, <code>${A.FAIL}</code> fails the test.</p>
${PRE(PORTFEL)}
${PRE(UT('PortfelTest', [['Wyplac_ZaDuzo_Komunikat', 'Portfel p(100);\n' + MSG('p.wyplac(500)', 'runtime_error', '"Brak srodkow: saldo 100, kwota 500"') + '\n@EQ(100, p.getSaldo());']], { hdrs: ['Portfel.h'], std: true }))}
${TIP('After a failed operation also check the <b>state</b> – the balance must not change.')}`),
      ex: [EX(PF([['Wyplac_ZaDuzo_Komunikat', 'Portfel p(100);\n' + MSG('p.wyplac(500)', 'runtime_error', '"Brak srodkow: saldo 100, kwota 500"')], ['Wyplac_Zero_SaldoBezZmian', 'Portfel p(50);\n@THROW(p.wyplac(0), invalid_argument);\n@EQ(50, p.getSaldo());']]), T('Komunikat z what() i stan po nieudanej wypłacie.', 'The message from what() and the state after a failed withdrawal.'))],
      tasks: [
        QZ(1, T('Jaką metodą wyjątek standardowy zwraca swój komunikat?', 'Which method does a standard exception use to return its message?'), ['what()', 'message()', 'getMessage()', 'toString()'], T('<code>e.what()</code> zwraca <code>const char*</code> – w teście zamieniamy go na <code>string</code>.', '<code>e.what()</code> returns a <code>const char*</code> – in a test we turn it into a <code>string</code>.')),
        QZ(1, T(`Po co <code>${A.FAIL}</code> zaraz po instrukcji w bloku <code>try</code>?`, `Why <code>${A.FAIL}</code> right after the statement in the <code>try</code> block?`), [T('Żeby test oblał, gdy wyjątek nie został rzucony', 'So the test fails when no exception was thrown'), T('Żeby złapać wyjątek', 'To catch the exception'), T('Żeby wypisać komunikat', 'To print the message'), T('Nie jest potrzebne', 'It is not needed')], T('Bez niego test bez wyjątku przeszedłby „na zielono” – catch by się nie wykonał.', 'Without it a test without an exception would pass “green” – catch would not run.')),
        RES(1, PF([['A', 'Portfel p(10);\n' + MSG('p.wyplac(20)', 'runtime_error', '"Brak srodkow: saldo 10, kwota 20"')], ['B', 'Portfel p(10);\n' + MSG('p.wyplac(-1)', 'invalid_argument', '"Kwota musi byc dodatnia"')], ['C', 'Portfel p(10);\n' + MSG('p.wyplac(5)', 'runtime_error', '"Brak srodkow"')]]), [[2, 1], [3, 0], [1, 2], [0, 3]], T(`wyplac(5) się udaje – w C ${A.FAIL} oblewa test.`, `wyplac(5) succeeds – in C ${A.FAIL} fails the test.`)),
        FILL(1, T('Uzupełnij oczekiwany komunikat.', 'Complete the expected message.'), PF([['Konstruktor_Ujemne_Komunikat', MSG('Portfel p(-5)', 'invalid_argument', '"___"')]]), ['Saldo nie moze byc ujemne'], T('Komunikat z konstruktora Portfel.', 'The message from the Portfel constructor.')),
        OUT(1, { 'Portfel.h': PORTFEL, 'main.cpp': MAINC('Portfel p(30);\ntry\n{\n    p.wyplac(45);\n}\ncatch (const exception& e)\n{\n    cout << e.what() << endl;\n}', { hdrs: ['Portfel.h'] }) }, ['Brak srodkow: saldo 30, kwota 45', 'Brak srodkow: saldo 45, kwota 30', 'Brak srodkow', 'Kwota musi byc dodatnia'], T('Komunikat składa się z saldo (30) i kwoty (45).', 'The message is built from the balance (30) and the amount (45).'), { main: 'main.cpp' }),
        BUG(2, PF([['Wyplac_ZaDuzo_Komunikat', 'Portfel p(100);\n' + MSG('p.wyplac(500)', 'runtime_error', '"Brak srodkow: saldo 100, kwota 500"')]], {}, PORTFEL.replace('"Brak srodkow: saldo " + std::to_string(saldo) + ", kwota " + std::to_string(kwota)', '"Brak srodkow: saldo " + std::to_string(kwota) + ", kwota " + std::to_string(saldo)')), 'std::to_string(kwota) + ", kwota "', '            throw std::runtime_error("Brak srodkow: saldo " + std::to_string(saldo) + ", kwota " + std::to_string(kwota));', T('Saldo i kwota są w komunikacie zamienione miejscami.', 'The balance and the amount are swapped in the message.'), { noerr: true, file: 'Portfel.h' }),
        TESTS(2, T('Napisz testy wypłaty zera: rzuca invalid_argument z komunikatem "Kwota musi byc dodatnia" i saldo zostaje bez zmian.', 'Write tests of withdrawing zero: it throws invalid_argument with the message "Kwota musi byc dodatnia" and the balance stays unchanged.'), { 'Portfel.h': PORTFEL }, 'PortfelTest.cpp', UT('PortfelTest', [['Wyplac_Zero_Komunikat', '\n'], ['Wyplac_Zero_SaldoBezZmian', '\n']], { hdrs: ['Portfel.h'], std: true }),
          UT('PortfelTest', [['Wyplac_Zero_Komunikat', 'Portfel p(40);\n' + MSG('p.wyplac(0)', 'invalid_argument', '"Kwota musi byc dodatnia"')], ['Wyplac_Zero_SaldoBezZmian', 'Portfel p(40);\n@THROW(p.wyplac(0), invalid_argument);\n@EQ(40, p.getSaldo());']], { hdrs: ['Portfel.h'], std: true }),
          [[T('inny komunikat', 'a different message'), '"Kwota musi byc dodatnia"', '"Zla kwota"'], [T('zero dozwolone', 'zero allowed'), 'if (kwota <= 0)', 'if (kwota < 0)'], [T('zmienia saldo przed wyjątkiem', 'changes the balance before the exception'), 'if (kwota <= 0)\n        {\n            throw', 'if (kwota <= 0)\n        {\n            saldo = 0;\n            throw']],
          T('try/catch z porównaniem what() i drugi test na saldo po wyjątku.', 'try/catch comparing what() and a second test of the balance after the exception.'), { min: 2 }),
        WHICH(2, PF([['A_Konstruktor', MSG('Portfel p(-1)', 'invalid_argument', '"Saldo nie moze byc ujemne"')], ['B_Kwota', 'Portfel p(5);\n' + MSG('p.wyplac(-3)', 'invalid_argument', '"Kwota musi byc ujemna"')], ['C_Saldo', 'Portfel p(5);\ntry\n{\n    p.wyplac(9);\n}\ncatch (const runtime_error&)\n{\n}\n@EQ(5, p.getSaldo());']]), ['B_Kwota', '—', 'C_Saldo', 'A_Konstruktor, B_Kwota'], T('Komunikat to „…dodatnia”, nie „…ujemna”.', 'The message is “…dodatnia”, not “…ujemna”.')),
        FILL(2, T('Uzupełnij typ wyjątku w <code>catch</code>.', 'Complete the exception type in <code>catch</code>.'), PF([['Wyplac_ZaDuzo', 'Portfel p(1);\n' + MSG('p.wyplac(2)', '___', '"Brak srodkow: saldo 1, kwota 2"')]]), [['runtime_error', 'std::runtime_error', 'exception', 'std::exception']], T('Brak środków to <code>runtime_error</code> (albo klasa bazowa exception).', 'Insufficient funds is a <code>runtime_error</code> (or the base class exception).')),
        QZ(2, T('Dlaczego w <code>catch</code> piszemy <code>const runtime_error&amp; e</code>, a nie <code>runtime_error e</code>?', 'Why do we write <code>const runtime_error&amp; e</code> in <code>catch</code> instead of <code>runtime_error e</code>?'), [T('Referencja nie kopiuje wyjątku i nie „ucina” typu pochodnego', 'A reference does not copy the exception and does not “slice” a derived type'), T('Bez & kod się nie skompiluje', 'Without & the code does not compile'), T('Bo what() działa tylko na referencjach', 'Because what() works only on references'), T('Nie ma różnicy', 'There is no difference')], T('Zasada: rzucaj przez wartość, łap przez (const) referencję.', 'The rule: throw by value, catch by (const) reference.')),
        TESTS(3, T('Napisz test, który wykryje komunikat bez kwoty (np. "Brak srodkow: saldo 100"). Wystarczy sprawdzić, że <code>what()</code> <b>zawiera</b> tekst "kwota 500".', 'Write a test that catches a message without the amount (e.g. "Brak srodkow: saldo 100"). It is enough to check that <code>what()</code> <b>contains</b> the text "kwota 500".'), { 'Portfel.h': PORTFEL }, 'PortfelTest.cpp', UT('PortfelTest', [['Wyplac_KomunikatZawieraKwote', '\n']], { hdrs: ['Portfel.h'], std: true }),
          UT('PortfelTest', [['Wyplac_KomunikatZawieraKwote', 'Portfel p(100);\ntry\n{\n    p.wyplac(500);\n    @FAIL("brak wyjatku");\n}\ncatch (const runtime_error& e)\n{\n    @TRUE(string(e.what()).find("kwota 500") != string::npos);\n}']], { hdrs: ['Portfel.h'], std: true }),
          [[T('komunikat bez kwoty', 'a message without the amount'), ' + ", kwota " + std::to_string(kwota)', '']],
          T('<code>string(e.what()).find("kwota 500") != string::npos</code> w asercji prawdy.', '<code>string(e.what()).find("kwota 500") != string::npos</code> in a truth assertion.')),
        RES(3, PF([['Seria', 'Portfel p(100);\np.wyplac(60);\ntry\n{\n    p.wyplac(60);\n}\ncatch (const runtime_error&)\n{\n}\np.wyplac(40);\n@EQ(0, p.getSaldo());'], ['Komunikat', 'Portfel p(100);\np.wyplac(60);\n' + MSG('p.wyplac(60)', 'runtime_error', '"Brak srodkow: saldo 100, kwota 60"')]]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('Po pierwszej wypłacie saldo to 40 – komunikat mówi „saldo 40”, nie „saldo 100”.', 'After the first withdrawal the balance is 40 – the message says “saldo 40”, not “saldo 100”.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Portfel</code> metodę <code>void wplac(int kwota)</code>: kwota ≤ 0 → invalid_argument("Kwota musi byc dodatnia"), kwota &gt; 10000 → invalid_argument("Limit wplaty 10000").', 'The tests are ready. Add <code>void wplac(int kwota)</code> to the <code>Portfel</code> class: amount ≤ 0 → invalid_argument("Kwota musi byc dodatnia"), amount &gt; 10000 → invalid_argument("Limit wplaty 10000").'), { 'PortfelTest.cpp': UT('PortfelTest', [['Wplac_100', 'Portfel p(0);\np.wplac(100);\n@EQ(100, p.getSaldo());'], ['Wplac_Limit_Dozwolony', 'Portfel p(0);\np.wplac(10000);\n@EQ(10000, p.getSaldo());'], ['Wplac_PonadLimit', 'Portfel p(0);\n' + MSG('p.wplac(10001)', 'invalid_argument', '"Limit wplaty 10000"') + '\n@EQ(0, p.getSaldo());'], ['Wplac_Zero', 'Portfel p(0);\n' + MSG('p.wplac(0)', 'invalid_argument', '"Kwota musi byc dodatnia"')]], { hdrs: ['Portfel.h'], std: true }) }, 'Portfel.h', PORTFEL.replace('    void wyplac(int kwota)', '    // TODO: void wplac(int kwota)\n\n    void wyplac(int kwota)'), PORTFEL.replace('    void wyplac(int kwota)', '    void wplac(int kwota)\n    {\n        if (kwota <= 0)\n        {\n            throw std::invalid_argument("Kwota musi byc dodatnia");\n        }\n        if (kwota > 10000)\n        {\n            throw std::invalid_argument("Limit wplaty 10000");\n        }\n        saldo += kwota;\n    }\n\n    void wyplac(int kwota)'), T('Dwa warunki z <code>throw</code> przed <code>saldo += kwota;</code> – dokładnie jak w <code>wyplac</code>.', 'Two conditions with <code>throw</code> before <code>saldo += kwota;</code> – just like in <code>wyplac</code>.')),
      ],
    },
    {
      id: 'cpp-typy', title: T('Wyjątki biblioteki standardowej', 'Standard library exceptions'),
      theory: T(`<p>Część wyjątków rzuca sama biblioteka standardowa – test powinien znać ich typy:</p>
${PRE(PARSER)}
${TABLE(['wywołanie', 'wyjątek'], [['std::stoi("abc")', 'invalid_argument'], ['std::stoi("99999999999")', 'out_of_range (poza zakresem int)'], ['std::stoi(" 12abc")', 'brak – wynik 12 (białe znaki na początku i śmieci na końcu są pomijane)'], ['v.at(i) poza zakresem', 'out_of_range'], ['v[i] poza zakresem', 'brak wyjątku – niezdefiniowane zachowanie (w Debug: asercja)'], ['własny throw std::length_error', 'length_error']])}
${TIP('Indeksuj przez <code>at()</code>, gdy chcesz, by błąd indeksu był wyjątkiem, który da się przetestować.')}`,
      `<p>Some exceptions are thrown by the standard library itself – a test should know their types:</p>
${PRE(PARSER)}
${TABLE(['call', 'exception'], [['std::stoi("abc")', 'invalid_argument'], ['std::stoi("99999999999")', 'out_of_range (outside the int range)'], ['std::stoi(" 12abc")', 'none – the result is 12 (leading whitespace and trailing junk are skipped)'], ['v.at(i) out of range', 'out_of_range'], ['v[i] out of range', 'no exception – undefined behaviour (in Debug: an assertion)'], ['your own throw std::length_error', 'length_error']])}
${TIP('Index with <code>at()</code> when you want an index error to be an exception you can test.')}`),
      ex: [EX(PRS([['Liczba_Tekst_Rzuca', '@THROW(Parser::liczba("abc"), invalid_argument);'], ['Liczba_ZaDuza_Rzuca', '@THROW(Parser::liczba("99999999999"), out_of_range);'], ['Slownie_7_Rzuca', '@THROW(Parser::slownie(7), out_of_range);'], ['Slownie_6_Celujacy', '@EQ("celujacy", Parser::slownie(6));']]), T('Wyjątki z std::stoi i vector::at oraz wartość na granicy.', 'Exceptions from std::stoi and vector::at and a value on the boundary.'))],
      tasks: [
        QZ(1, T('Jaki wyjątek rzuci <code>std::stoi("kapi")</code>?', 'What exception does <code>std::stoi("kapi")</code> throw?'), ['invalid_argument', 'out_of_range', 'runtime_error', T('żadnego – zwróci 0', 'none – it returns 0')], T('Napis nie zaczyna się od liczby.', 'The string does not start with a number.')),
        QZ(1, T('Jaki wyjątek rzuci <code>v.at(10)</code> dla wektora 3-elementowego?', 'What exception does <code>v.at(10)</code> throw for a 3-element vector?'), ['out_of_range', 'invalid_argument', 'length_error', 'domain_error'], T('<code>at()</code> sprawdza zakres i rzuca out_of_range.', '<code>at()</code> checks the range and throws out_of_range.')),
        RES(1, PRS([['A', '@EQ(12, Parser::liczba("12"));'], ['B', '@THROW(Parser::liczba("x1"), invalid_argument);'], ['C', '@EQ("dobry", Parser::slownie(3));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Ocena 3 to "dostateczny" (indeks 2), a nie "dobry".', 'Grade 3 is "dostateczny" (index 2), not "dobry".')),
        FILL(1, T('Uzupełnij typ wyjątku dla oceny 0.', 'Complete the exception type for grade 0.'), PRS([['Slownie_0', '@THROW(Parser::slownie(0), ___);']]), [['out_of_range', 'std::out_of_range', 'logic_error', 'std::logic_error', 'exception', 'std::exception']], T('nazwy.at(-1) – indeks poza zakresem (size_t zawija się do ogromnej liczby).', 'nazwy.at(-1) – an index out of range (size_t wraps around to a huge number).')),
        OUT(1, { 'Parser.h': PARSER, 'main.cpp': MAINC('cout << Parser::liczba("42") + Parser::liczba(" 8 kg") << endl;', { hdrs: ['Parser.h'] }) }, ['50', '42 8', '428', T('wyjątek invalid_argument', 'an invalid_argument exception')], T('stoi pomija spację na początku i " kg" na końcu: 42 + 8 = 50.', 'stoi skips the leading space and " kg" at the end: 42 + 8 = 50.'), { main: 'main.cpp' }),
        BUG(2, PRS([['Pierwszy_Pusta_Rzuca', '@THROW(Parser::pierwszy({}), length_error);'], ['Pierwszy_Zwraca', 'vector<int> v{ 7, 8 };\n@EQ(7, Parser::pierwszy(v));']], {}, PARSER.replace('return lista[0];', 'return lista[lista.size() - 1];')), 'return lista[lista.size() - 1];', '        return lista[0];', T('Wyjątek dla pustej listy działa, ale funkcja zwraca ostatni element zamiast pierwszego.', 'The exception for an empty list works, but the function returns the last element instead of the first.'), { noerr: true, file: 'Parser.h' }),
        TESTS(2, T('Napisz testy <code>slownie</code>: ocena 1 → "niedostateczny" i ocena 7 → out_of_range.', 'Write tests of <code>slownie</code>: grade 1 → "niedostateczny" and grade 7 → out_of_range.'), { 'Parser.h': PARSER }, 'ParserTest.cpp', UT('ParserTest', [['Slownie_1', '\n'], ['Slownie_7_Rzuca', '\n']], { hdrs: ['Parser.h'], std: true }),
          UT('ParserTest', [['Slownie_1', '@EQ("niedostateczny", Parser::slownie(1));'], ['Slownie_7_Rzuca', '@THROW(Parser::slownie(7), out_of_range);']], { hdrs: ['Parser.h'], std: true }),
          [[T('przesunięty indeks', 'a shifted index'), 'return nazwy.at(ocena - 1);', 'return nazwy.at(ocena % 6);'], [T('ocena zamiast ocena - 1', 'ocena instead of ocena - 1'), 'return nazwy.at(ocena - 1);', 'return nazwy.at(ocena);'], [T('obcina do ostatniej', 'clamps to the last one'), 'return nazwy.at(ocena - 1);', 'return nazwy.at(ocena > 6 ? 5 : ocena - 1);']],
          T('Najniższa poprawna ocena i pierwsza niepoprawna powyżej skali.', 'The lowest valid grade and the first invalid one above the scale.'), { min: 2 }),
        WHICH(2, PRS([['A_Spacja', '@EQ(5, Parser::liczba(" 5"));'], ['B_Pusty', '@THROW(Parser::liczba(""), invalid_argument);'], ['C_Ulamek', '@THROW(Parser::liczba("3.7"), invalid_argument);']]), ['C_Ulamek', '—', 'B_Pusty', 'A_Spacja, C_Ulamek'], T('stoi("3.7") zwraca 3 (".7" to śmieci na końcu) – wyjątku nie ma, więc C jest czerwony.', 'stoi("3.7") returns 3 (".7" is trailing junk) – there is no exception, so C is red.')),
        FILL(2, T('Uzupełnij typ wyjątku dla liczby spoza zakresu int.', 'Complete the exception type for a number outside the int range.'), PRS([['Liczba_ZaDuza', '@THROW(Parser::liczba("3000000000"), ___);']]), [['out_of_range', 'std::out_of_range', 'logic_error', 'std::logic_error', 'exception', 'std::exception']], T('3 000 000 000 &gt; 2 147 483 647 – stoi rzuca out_of_range.', '3,000,000,000 &gt; 2,147,483,647 – stoi throws out_of_range.')),
        QZ(2, T('Dlaczego <code>slownie</code> używa <code>nazwy.at(i)</code>, a nie <code>nazwy[i]</code>?', 'Why does <code>slownie</code> use <code>nazwy.at(i)</code> rather than <code>nazwy[i]</code>?'), [T('at() rzuca out_of_range, który da się przetestować; [] poza zakresem to niezdefiniowane zachowanie', 'at() throws out_of_range, which can be tested; [] out of range is undefined behaviour'), T('[] nie działa dla stringów', '[] does not work for strings'), T('at() jest szybsze', 'at() is faster'), T('Nie ma różnicy', 'There is no difference')], T('W Debug VS indeks [] poza zakresem kończy się asercją, a w Release – czymkolwiek.', 'In VS Debug an out-of-range [] ends with an assertion, and in Release – with anything.')),
        TESTS(3, T('Napisz test, który wykryje <code>pierwszy</code> rzucający <code>out_of_range</code> zamiast <code>length_error</code> dla pustej listy.', 'Write a test that catches <code>pierwszy</code> throwing <code>out_of_range</code> instead of <code>length_error</code> for an empty list.'), { 'Parser.h': PARSER }, 'ParserTest.cpp', UT('ParserTest', [['Pierwszy_Pusta_LengthError', '\n']], { hdrs: ['Parser.h'], std: true }),
          UT('ParserTest', [['Pierwszy_Pusta_LengthError', 'vector<int> pusta;\n@THROW(Parser::pierwszy(pusta), length_error);']], { hdrs: ['Parser.h'], std: true }),
          [[T('out_of_range zamiast length_error', 'out_of_range instead of length_error'), 'throw std::length_error("Pusta lista");', 'throw std::out_of_range("Pusta lista");']],
          T('Oczekuj dokładnego typu length_error – logic_error albo exception przepuściłyby mutanta.', 'Expect the exact type length_error – logic_error or exception would let the mutant through.')),
        RES(3, PRS([['Minus', '@EQ(-7, Parser::liczba("-7"));'], ['Plus', '@EQ(7, Parser::liczba("+7"));'], ['Slownie5', '@EQ("bardzo dobry", Parser::slownie(5));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('stoi rozumie znak + i −; ocena 5 to "bardzo dobry".', 'stoi understands the + and − signs; grade 5 is "bardzo dobry".')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Parser</code> metodę <code>static int ocena(const std::string&amp; tekst)</code>: zamienia tekst na liczbę (stoi), a gdy wynik jest spoza 1–6, rzuca <code>out_of_range("Ocena 1-6")</code>.', 'The tests are ready. Add <code>static int ocena(const std::string&amp; tekst)</code> to the <code>Parser</code> class: it converts the text to a number (stoi), and when the result is outside 1–6 it throws <code>out_of_range("Ocena 1-6")</code>.'), { 'ParserTest.cpp': UT('ParserTest', [['Ocena_5', '@EQ(5, Parser::ocena("5"));'], ['Ocena_Tekst', '@THROW(Parser::ocena("piec"), invalid_argument);'], ['Ocena_0', MSG('Parser::ocena("0")', 'out_of_range', '"Ocena 1-6"')], ['Ocena_7', '@THROW(Parser::ocena("7"), out_of_range);']], { hdrs: ['Parser.h'], std: true }) }, 'Parser.h', PARSER.replace('    // ocena 1-6, inaczej', '    // TODO: static int ocena(const std::string& tekst)\n\n    // ocena 1-6, inaczej'), PARSER.replace('    // ocena 1-6, inaczej', '    static int ocena(const std::string& tekst)\n    {\n        int o = std::stoi(tekst);\n        if (o < 1 || o > 6)\n        {\n            throw std::out_of_range("Ocena 1-6");\n        }\n        return o;\n    }\n\n    // ocena 1-6, inaczej'), T('<code>int o = std::stoi(tekst);</code> (stoi sam rzuci invalid_argument dla „piec”), potem <code>if (o &lt; 1 || o &gt; 6) throw std::out_of_range("Ocena 1-6");</code>', '<code>int o = std::stoi(tekst);</code> (stoi itself throws invalid_argument for “piec”), then <code>if (o &lt; 1 || o &gt; 6) throw std::out_of_range("Ocena 1-6");</code>')),
      ],
    },
  ],
});
