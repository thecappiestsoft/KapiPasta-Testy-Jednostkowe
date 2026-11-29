// Dział 9: Obiekty – stan po konstruktorze, metody zmieniające stan, kopia obiektu, blokada konta
const KONTO = HDR(c`class Konto
{
    std::string wlasciciel;
    int saldo; // w groszach

public:
    Konto(const std::string& wlasciciel, int saldo = 0)
        : wlasciciel(wlasciciel), saldo(saldo)
    {
        if (wlasciciel.empty())
        {
            throw std::invalid_argument("brak wlasciciela");
        }
        if (saldo < 0)
        {
            throw std::invalid_argument("saldo ujemne");
        }
    }

    std::string getWlasciciel() const
    {
        return wlasciciel;
    }

    int getSaldo() const
    {
        return saldo;
    }

    void wplac(int kwota)
    {
        if (kwota <= 0)
        {
            throw std::invalid_argument("kwota musi byc dodatnia");
        }
        saldo += kwota;
    }

    void wyplac(int kwota)
    {
        if (kwota <= 0)
        {
            throw std::invalid_argument("kwota musi byc dodatnia");
        }
        if (kwota > saldo)
        {
            throw std::runtime_error("brak srodkow");
        }
        saldo -= kwota;
    }
};`);
const KN = (tests, o) => ({ 'Konto.h': KONTO, 'KontoTest.cpp': UT('KontoTest', tests, Object.assign({ hdrs: ['Konto.h'], std: true }, o)) });
const UZYT = HDR(c`class Uzytkownik
{
    std::string login;
    std::string haslo;
    int nieudane = 0;
    bool zablokowany = false;

public:
    Uzytkownik(const std::string& login, const std::string& haslo)
        : login(login), haslo(haslo)
    {
    }

    // 3 nieudane próby z rzędu blokują konto; udane logowanie zeruje licznik
    bool zaloguj(const std::string& proba)
    {
        if (zablokowany)
        {
            return false;
        }
        if (proba == haslo)
        {
            nieudane = 0;
            return true;
        }
        nieudane++;
        if (nieudane >= 3)
        {
            zablokowany = true;
        }
        return false;
    }

    bool czyZablokowany() const
    {
        return zablokowany;
    }

    // nowe hasło: co najmniej 8 znaków i inne niż stare
    bool zmienHaslo(const std::string& stare, const std::string& nowe)
    {
        if (stare != haslo || nowe.size() < 8 || nowe == haslo)
        {
            return false;
        }
        haslo = nowe;
        return true;
    }
};`);
const UZ = (tests, o) => ({ 'Uzytkownik.h': UZYT, 'UzytkownikTest.cpp': UT('UzytkownikTest', tests, Object.assign({ hdrs: ['Uzytkownik.h'] }, o)) });
const UFIX = { fields: 'Uzytkownik u{ "kapi", "pomarancza1" };' };

CH({
  id: 'obiekty',
  icon: { strazak: '🚒', fotograf: '📷', nauczyciel: '🧑‍🎓' },
  name: { neutral: T('Testowanie obiektów', 'Testing objects'), strazak: T('Wóz bojowy', 'The fire engine'), fotograf: T('Aparat i ustawienia', 'Camera and settings'), nauczyciel: T('Uczeń i jego oceny', 'A student and their grades') },
  topic: T('Stan obiektu po konstruktorze, lista inicjalizacyjna, metody zmieniające stan, stan po wyjątku, kopia obiektu, blokada konta', 'Object state after the constructor, the initialiser list, state-changing methods, state after an exception, an object copy, account lock'),
  outcomes: T('Testuje klasę przez jej publiczny interfejs: stan po utworzeniu, po każdej operacji i po operacji zakończonej wyjątkiem.', 'Tests a class through its public interface: the state after creation, after each operation and after an operation that ended with an exception.'),
  lessons: [
    {
      id: 'cpp-konstruktor', title: T('Stan po utworzeniu obiektu', 'State after creating an object'),
      theory: T(`<p>Konstruktor ustawia <b>stan początkowy</b>. Testujemy go przez gettery – pola są <code>private</code>, więc test (jak każdy inny kod) ich nie widzi.</p>
${PRE(KONTO)}
${TABLE(['test', 'co sprawdza'], [['<code>Konto k("Ala");</code> → saldo 0', 'wartość domyślna parametru'], ['<code>Konto k("Ala", 500);</code> → saldo 500, właściciel "Ala"', 'lista inicjalizacyjna <code>: wlasciciel(…), saldo(…)</code>'], ['<code>Konto k("", 0);</code> → invalid_argument', 'walidacja w konstruktorze'], ['<code>Konto k("Ala", -1);</code> → invalid_argument', 'walidacja salda']])}
${TIP(`Gdy konstruktor rzuca wyjątek, obiekt w ogóle nie powstaje – w teście: <code>${A.THROW === 'EXPECT_THROW' ? 'EXPECT_THROW(Konto k("", 0), invalid_argument);' : 'Assert::ExpectException&lt;invalid_argument&gt;([] { Konto k("", 0); });'}</code>`)}`,
      `<p>The constructor sets the <b>initial state</b>. We test it through getters – the fields are <code>private</code>, so the test (like any other code) does not see them.</p>
${PRE(KONTO)}
${TABLE(['test', 'what it checks'], [['<code>Konto k("Ala");</code> → balance 0', 'the default parameter value'], ['<code>Konto k("Ala", 500);</code> → balance 500, owner "Ala"', 'the initialiser list <code>: wlasciciel(…), saldo(…)</code>'], ['<code>Konto k("", 0);</code> → invalid_argument', 'validation in the constructor'], ['<code>Konto k("Ala", -1);</code> → invalid_argument', 'balance validation']])}
${TIP(`When a constructor throws, the object is not created at all – in a test: <code>${A.THROW === 'EXPECT_THROW' ? 'EXPECT_THROW(Konto k("", 0), invalid_argument);' : 'Assert::ExpectException&lt;invalid_argument&gt;([] { Konto k("", 0); });'}</code>`)}`),
      ex: [EX(KN([['Konstruktor_Domyslne_Saldo0', 'Konto k("Ala");\n@EQ(0, k.getSaldo());\n@EQ("Ala", k.getWlasciciel());'], ['Konstruktor_PustyWlasciciel_Rzuca', '@THROW(Konto k("", 0), invalid_argument);']]), T('Stan domyślny i walidacja w konstruktorze.', 'The default state and validation in the constructor.'))],
      tasks: [
        QZ(1, T('Jak test sprawdza wartość prywatnego pola <code>saldo</code>?', 'How does a test check the value of the private field <code>saldo</code>?'), [T('Przez publiczny getter getSaldo()', 'Through the public getter getSaldo()'), T('Pisząc k.saldo', 'By writing k.saldo'), T('Nie da się', 'It cannot'), T('Zmieniając private na public', 'By changing private to public')], T('Test korzysta z publicznego interfejsu klasy – tak jak każdy jej użytkownik.', 'A test uses the class\'s public interface – like any of its users.')),
        QZ(1, T('Co oznacza <code>int saldo = 0</code> w parametrze konstruktora?', 'What does <code>int saldo = 0</code> in the constructor parameter mean?'), [T('Wartość domyślną – można ją pominąć przy tworzeniu obiektu', 'A default value – it can be omitted when creating the object'), T('Saldo jest zawsze 0', 'The balance is always 0'), T('Błąd składni', 'A syntax error'), T('Pole stałe', 'A constant field')], T('<code>Konto k("Ala");</code> ustawi saldo na 0.', '<code>Konto k("Ala");</code> sets the balance to 0.')),
        RES(1, KN([['A', 'Konto k("Ola", 300);\n@EQ(300, k.getSaldo());'], ['B', 'Konto k("Ola");\n@EQ("Ola", k.getWlasciciel());'], ['C', 'Konto k("Ola");\n@EQ(100, k.getSaldo());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Bez drugiego argumentu saldo to 0, a nie 100.', 'Without the second argument the balance is 0, not 100.')),
        FILL(1, T('Uzupełnij oczekiwane saldo nowego konta.', 'Complete the expected balance of a new account.'), KN([['Nowe_Saldo', 'Konto k("Ela");\n@EQ(___, k.getSaldo());']]), ['0'], T('Domyślne saldo to 0.', 'The default balance is 0.')),
        OUT(1, { 'Konto.h': KONTO, 'main.cpp': MAINC('Konto a("Ala", 1000);\nKonto b("Bob");\ncout << a.getWlasciciel() << a.getSaldo() << b.getWlasciciel() << b.getSaldo() << endl;', { hdrs: ['Konto.h'] }) }, ['Ala1000Bob0', 'Ala1000Bob', 'Ala0Bob0', 'Ala 1000 Bob 0'], T('Wartości są wypisywane jedna za drugą, bez spacji.', 'The values are printed one after another, without spaces.'), { main: 'main.cpp' }),
        BUG(2, { 'Konto.h': KONTO.replace(': wlasciciel(wlasciciel), saldo(saldo)', ': wlasciciel(wlasciciel), saldo(0)'), 'KontoTest.cpp': UT('KontoTest', [['Konstruktor_Saldo500', 'Konto k("Ala", 500);\n@EQ(500, k.getSaldo());']], { hdrs: ['Konto.h'] }) }, ': wlasciciel(wlasciciel), saldo(0)', '        : wlasciciel(wlasciciel), saldo(saldo)', T('Lista inicjalizacyjna wpisuje 0 zamiast parametru – konto zawsze startuje od zera.', 'The initialiser list stores 0 instead of the parameter – the account always starts from zero.'), { noerr: true, file: 'Konto.h' }),
        TESTS(2, T('Napisz testy konstruktora: saldo i właściciel dla <code>Konto("Ala", 250)</code> oraz wyjątek dla ujemnego salda.', 'Write constructor tests: the balance and owner for <code>Konto("Ala", 250)</code> and an exception for a negative balance.'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Konstruktor_UstawiaPola', '\n'], ['Konstruktor_UjemneSaldo_Rzuca', '\n']], { hdrs: ['Konto.h'], std: true, inc: ['stdexcept'] }),
          UT('KontoTest', [['Konstruktor_UstawiaPola', 'Konto k("Ala", 250);\n@EQ(250, k.getSaldo());\n@EQ("Ala", k.getWlasciciel());'], ['Konstruktor_UjemneSaldo_Rzuca', '@THROW(Konto k("Ala", -1), invalid_argument);']], { hdrs: ['Konto.h'], std: true }),
          [[T('saldo zawsze 0', 'balance always 0'), ': wlasciciel(wlasciciel), saldo(saldo)', ': wlasciciel(wlasciciel), saldo(0)'], [T('brak walidacji salda', 'no balance validation'), 'if (saldo < 0)\n        {\n            throw std::invalid_argument("saldo ujemne");\n        }', ''], [T('pusty właściciel w getterze', 'an empty owner in the getter'), 'return wlasciciel;', 'return "";']],
          T(`Saldo i właściciel przez gettery; wyjątek przez ${A.THROW}.`, `The balance and owner via getters; the exception via ${A.THROW}.`), { min: 2 }),
        WHICH(2, KN([['A_Zero', '@NOTHROW(Konto k("Ala", 0));'], ['B_Pusty', '@THROW(Konto k("", 100), invalid_argument);'], ['C_Ujemne', '@THROW(Konto k("Ala", -5), runtime_error);']]), ['C_Ujemne', '—', 'B_Pusty', 'A_Zero, C_Ujemne'], T('Ujemne saldo rzuca invalid_argument, a nie runtime_error – C_Ujemne się nie powiedzie.', 'A negative balance throws invalid_argument, not runtime_error – C_Ujemne fails.')),
        FILL(2, T('Uzupełnij listę inicjalizacyjną.', 'Complete the initialiser list.'), { 'Konto.h': KONTO.replace(': wlasciciel(wlasciciel), saldo(saldo)', ': wlasciciel(wlasciciel), saldo(___)'), 'KontoTest.cpp': UT('KontoTest', [['Saldo700', 'Konto k("Ala", 700);\n@EQ(700, k.getSaldo());']], { hdrs: ['Konto.h'] }) }, ['saldo'], T('Pole saldo dostaje wartość parametru saldo.', 'The saldo field gets the value of the saldo parameter.')),
        QZ(2, T('Konstruktor rzucił wyjątek. W jakim stanie jest obiekt?', 'The constructor threw an exception. What state is the object in?'), [T('Obiekt nie istnieje – nie da się go użyć', 'The object does not exist – it cannot be used'), T('Ma saldo 0', 'It has balance 0'), T('Ma pola z parametrów', 'It has the fields from the parameters'), T('Jest częściowo utworzony i działa', 'It is partly created and works')], T('Nieudany konstruktor oznacza brak obiektu – dlatego walidacja w konstruktorze chroni przed „złym” stanem.', 'A failed constructor means no object – that is why validation in the constructor protects against a “bad” state.')),
        TESTS(3, T('Napisz test, który wykryje konstruktor przyjmujący pustego właściciela (brak warunku <code>wlasciciel.empty()</code>).', 'Write a test that catches a constructor accepting an empty owner (the <code>wlasciciel.empty()</code> condition is missing).'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Konstruktor_PustyWlasciciel_Rzuca', '\n']], { hdrs: ['Konto.h'], std: true, inc: ['stdexcept'] }),
          UT('KontoTest', [['Konstruktor_PustyWlasciciel_Rzuca', '@THROW(Konto k(""), invalid_argument);']], { hdrs: ['Konto.h'], std: true }),
          [[T('pusty właściciel dozwolony', 'an empty owner allowed'), 'if (wlasciciel.empty())\n        {\n            throw std::invalid_argument("brak wlasciciela");\n        }', '']],
          T(`<code>${A.THROW}</code> z utworzeniem <code>Konto k("")</code> wewnątrz.`, `<code>${A.THROW}</code> with creating <code>Konto k("")</code> inside.`)),
        QZ(3, T('Dlaczego pola <code>wlasciciel</code> i <code>saldo</code> ustawiamy listą inicjalizacyjną, a nie przypisaniem w ciele konstruktora?', 'Why do we set <code>wlasciciel</code> and <code>saldo</code> with the initialiser list rather than by assignment in the constructor body?'), [T('Pola są inicjalizowane od razu właściwą wartością (bez tworzenia „pustych” i nadpisywania)', 'The fields are initialised straight away with the right value (no creating “empty” ones and overwriting)'), T('Bo w ciele konstruktora nie wolno przypisywać', 'Because assigning in the body is not allowed'), T('Bo lista jest wymagana dla int', 'Because the list is required for int'), T('Nie ma różnicy w żadnym przypadku', 'There is never any difference')], T('Lista inicjalizacyjna to jedyny sposób dla pól const, referencji i obiektów bez konstruktora domyślnego.', 'The initialiser list is the only way for const fields, references and objects without a default constructor.')),
        RES(3, KN([['Kopia_Niezalezna', 'Konto a("Ala", 100);\nKonto b = a;\nb.wplac(50);\n@EQ(100, a.getSaldo());\n@EQ(150, b.getSaldo());'], ['Kopia_TenSamWlasciciel', 'Konto a("Ala", 100);\nKonto b = a;\n@EQ(a.getWlasciciel(), b.getWlasciciel());']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('<code>Konto b = a;</code> tworzy <b>kopię</b> – wpłata na b nie zmienia a.', '<code>Konto b = a;</code> creates a <b>copy</b> – a deposit to b does not change a.')),
        RES(3, KN([['Referencja_TenSamObiekt', 'Konto a("Ala", 100);\nKonto& r = a;\nr.wplac(50);\n@EQ(150, a.getSaldo());'], ['Kopia_Osobna', 'Konto a("Ala", 100);\nKonto b = a;\nb.wplac(50);\n@EQ(150, a.getSaldo());']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('<code>Konto&amp; r = a;</code> to inna nazwa tego samego obiektu (a ma 150), a <code>Konto b = a;</code> to kopia – a zostaje ze 100.', '<code>Konto&amp; r = a;</code> is another name for the same object (a has 150), while <code>Konto b = a;</code> is a copy – a stays at 100.')),
      ],
    },
    {
      id: 'cpp-metody', title: T('Metody zmieniające stan', 'State-changing methods'),
      theory: T(`<p>Po wywołaniu metody sprawdzamy <b>nowy stan</b>. Gdy metoda rzuca wyjątek, sprawdzamy dwie rzeczy: <b>typ wyjątku</b> i to, że <b>stan się nie zmienił</b>.</p>
${PRE(UT('KontoTest', [['Wyplac_ZaDuzo_RzucaISaldoBezZmian', 'Konto k("Ala", 100);\n@THROW(k.wyplac(500), runtime_error);\n@EQ(100, k.getSaldo());']], { hdrs: ['Konto.h'] }))}
${TABLE(['operacja', 'stan przed', 'stan po'], [['wplac(50)', '100', '150'], ['wyplac(30)', '100', '70'], ['wyplac(100)', '100', '0 (granica!)'], ['wyplac(101)', '100', 'wyjątek, saldo 100'], ['wplac(0)', '100', 'wyjątek, saldo 100']])}`,
      `<p>After calling a method we check the <b>new state</b>. When a method throws, we check two things: the <b>exception type</b> and that <b>the state did not change</b>.</p>
${PRE(UT('KontoTest', [['Wyplac_ZaDuzo_RzucaISaldoBezZmian', 'Konto k("Ala", 100);\n@THROW(k.wyplac(500), runtime_error);\n@EQ(100, k.getSaldo());']], { hdrs: ['Konto.h'] }))}
${TABLE(['operation', 'state before', 'state after'], [['wplac(50)', '100', '150'], ['wyplac(30)', '100', '70'], ['wyplac(100)', '100', '0 (a boundary!)'], ['wyplac(101)', '100', 'exception, balance 100'], ['wplac(0)', '100', 'exception, balance 100']])}`),
      ex: [EX(KN([['Wplac_50_Saldo150', 'Konto k("Ala", 100);\nk.wplac(50);\n@EQ(150, k.getSaldo());'], ['Wyplac_Calosc_Saldo0', 'Konto k("Ala", 100);\nk.wyplac(100);\n@EQ(0, k.getSaldo());'], ['Wyplac_ZaDuzo_Rzuca', 'Konto k("Ala", 100);\n@THROW(k.wyplac(101), runtime_error);\n@EQ(100, k.getSaldo());']]), T('Stan po wpłacie, wypłacie na granicy i po wyjątku.', 'The state after a deposit, a withdrawal on the boundary and after an exception.'))],
      tasks: [
        QZ(1, T('Konto ma 100, wywołujesz <code>wplac(40)</code>. Jakie jest saldo?', 'The account has 100, you call <code>wplac(40)</code>. What is the balance?'), ['140', '100', '60', '40'], T('Wpłata dodaje kwotę do salda.', 'A deposit adds the amount to the balance.')),
        QZ(1, T('Co dwa sprawdzamy po metodzie, która rzuciła wyjątek?', 'What two things do we check after a method that threw?'), [T('Typ wyjątku i to, że stan się nie zmienił', 'The exception type and that the state did not change'), T('Tylko komunikat', 'Only the message'), T('Czas działania i pamięć', 'Time and memory'), T('Nic – wyjątek kończy test', 'Nothing – an exception ends the test')], T('Nieudana operacja nie może zostawić obiektu w „połowie”.', 'A failed operation must not leave the object “half-done”.')),
        RES(1, KN([['A', 'Konto k("Ala", 100);\nk.wyplac(30);\n@EQ(70, k.getSaldo());'], ['B', 'Konto k("Ala", 100);\nk.wplac(1);\nk.wyplac(1);\n@EQ(100, k.getSaldo());'], ['C', 'Konto k("Ala", 100);\nk.wyplac(100);\n@EQ(100, k.getSaldo());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Po wypłacie całości saldo to 0, a nie 100.', 'After withdrawing everything the balance is 0, not 100.')),
        FILL(1, T('Uzupełnij typ wyjątku dla wypłaty większej niż saldo.', 'Complete the exception type for a withdrawal bigger than the balance.'), KN([['Wyplac_ZaDuzo', 'Konto k("Ala", 10);\n@THROW(k.wyplac(20), ___);']]), [['runtime_error', 'std::runtime_error', 'exception', 'std::exception']], T('wyplac rzuca <code>runtime_error("brak srodkow")</code> (pochodna std::exception).', 'wyplac throws <code>runtime_error("brak srodkow")</code> (derived from std::exception).')),
        OUT(1, { 'Konto.h': KONTO, 'main.cpp': MAINC('Konto k("Ala", 50);\ntry\n{\n    k.wyplac(80);\n}\ncatch (const runtime_error& e)\n{\n    cout << e.what() << " ";\n}\ncout << k.getSaldo() << endl;', { hdrs: ['Konto.h'] }) }, ['brak srodkow 50', 'brak srodkow -30', '50', 'brak srodkow 0'], T('Wyjątek zostaje złapany, saldo bez zmian (50).', 'The exception is caught, the balance is unchanged (50).'), { main: 'main.cpp' }),
        BUG(2, { 'Konto.h': KONTO.replace('        saldo -= kwota;', '        saldo = saldo + kwota;'), 'KontoTest.cpp': UT('KontoTest', [['Wyplac_30_Saldo70', 'Konto k("Ala", 100);\nk.wyplac(30);\n@EQ(70, k.getSaldo());']], { hdrs: ['Konto.h'] }) }, 'saldo = saldo + kwota;', '        saldo -= kwota;', T('Wypłata dodaje zamiast odejmować – stan po operacji jest zły.', 'The withdrawal adds instead of subtracting – the state after the operation is wrong.'), { noerr: true, file: 'Konto.h' }),
        TESTS(2, T('Napisz testy <code>wyplac</code>: wypłata całego salda (granica, saldo 0) i wypłata o 1 za dużo (wyjątek, saldo bez zmian).', 'Write tests of <code>wyplac</code>: withdrawing the whole balance (a boundary, balance 0) and withdrawing 1 too much (an exception, balance unchanged).'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Wyplac_Calosc', '\n'], ['Wyplac_OJedenZaDuzo', '\n']], { hdrs: ['Konto.h'], std: true, inc: ['stdexcept'] }),
          UT('KontoTest', [['Wyplac_Calosc', 'Konto k("Ala", 100);\nk.wyplac(100);\n@EQ(0, k.getSaldo());'], ['Wyplac_OJedenZaDuzo', 'Konto k("Ala", 100);\n@THROW(k.wyplac(101), runtime_error);\n@EQ(100, k.getSaldo());']], { hdrs: ['Konto.h'], std: true }),
          [[T('warunek &gt;= (blokuje całość)', 'the &gt;= condition (blocks everything)'), 'if (kwota > saldo)', 'if (kwota >= saldo)'], [T('najpierw odejmuje, potem sprawdza', 'subtracts first, then checks'), 'if (kwota > saldo)\n        {\n            throw std::runtime_error("brak srodkow");\n        }\n        saldo -= kwota;', 'saldo -= kwota;\n        if (saldo < 0)\n        {\n            throw std::runtime_error("brak srodkow");\n        }'], [T('dopuszcza debet', 'allows overdraft'), 'if (kwota > saldo)', 'if (kwota > saldo + 1)']],
          T('Wartość brzegowa (cała kwota) i tuż za nią; przy wyjątku sprawdź też saldo.', 'The boundary value (the whole amount) and just past it; with the exception check the balance too.'), { min: 2 }),
        WHICH(2, KN([['A_Wplac0', 'Konto k("Ala", 10);\n@THROW(k.wplac(0), invalid_argument);'], ['B_WplacUjemna', 'Konto k("Ala", 10);\n@THROW(k.wplac(-5), runtime_error);'], ['C_Wyplac0', 'Konto k("Ala", 10);\n@THROW(k.wyplac(0), invalid_argument);']]), ['B_WplacUjemna', '—', 'A_Wplac0', 'A_Wplac0, C_Wyplac0'], T('Ujemna kwota to invalid_argument, a nie runtime_error.', 'A negative amount is invalid_argument, not runtime_error.')),
        FILL(2, T('Uzupełnij sprawdzenie, że saldo się nie zmieniło po wyjątku.', 'Complete checking the balance did not change after the exception.'), KN([['Wplac_Zero_SaldoBezZmian', 'Konto k("Ala", 40);\n@THROW(k.wplac(0), invalid_argument);\n@EQ(___, k.getSaldo());']]), ['40'], T('Nieudana wpłata zostawia saldo 40.', 'A failed deposit leaves the balance at 40.')),
        QZ(2, T('Metoda <code>getSaldo() const</code> ma dopisek <code>const</code>. Co on gwarantuje?', 'The method <code>getSaldo() const</code> has a <code>const</code> suffix. What does it guarantee?'), [T('Metoda nie zmienia stanu obiektu (kompilator to pilnuje)', 'The method does not change the object state (the compiler enforces it)'), T('Wynik jest stały', 'The result is constant'), T('Metodę można wywołać tylko raz', 'The method can be called only once'), T('Nic', 'Nothing')], T('W metodzie const przypisanie do pola to błąd kompilacji C3490.', 'In a const method assigning to a field is compile error C3490.')),
        TESTS(3, T('Napisz test, który wykryje <code>wyplac</code> zmniejszające saldo <b>przed</b> sprawdzeniem środków (saldo ujemne po wyjątku).', 'Write a test that catches <code>wyplac</code> decreasing the balance <b>before</b> checking the funds (a negative balance after the exception).'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Wyplac_ZaDuzo_SaldoBezZmian', '\n']], { hdrs: ['Konto.h'], std: true, inc: ['stdexcept'] }),
          UT('KontoTest', [['Wyplac_ZaDuzo_SaldoBezZmian', 'Konto k("Ala", 100);\ntry\n{\n    k.wyplac(500);\n}\ncatch (const runtime_error&)\n{\n}\n@EQ(100, k.getSaldo());']], { hdrs: ['Konto.h'], std: true }),
          [[T('odejmuje przed sprawdzeniem', 'subtracts before checking'), 'if (kwota > saldo)\n        {\n            throw std::runtime_error("brak srodkow");\n        }\n        saldo -= kwota;', 'saldo -= kwota;\n        if (saldo < 0)\n        {\n            throw std::runtime_error("brak srodkow");\n        }']],
          T('Złap wyjątek (try/catch albo asercją wyjątku) i sprawdź saldo – musi zostać 100.', 'Catch the exception (try/catch or an exception assertion) and check the balance – it must stay 100.')),
        RES(3, KN([['Seria', 'Konto k("Ala");\nk.wplac(100);\nk.wyplac(30);\nk.wplac(5);\n@EQ(75, k.getSaldo());'], ['PoWyjatku', 'Konto k("Ala", 10);\ntry\n{\n    k.wyplac(20);\n}\ncatch (...)\n{\n}\nk.wplac(5);\n@EQ(15, k.getSaldo());']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('100 − 30 + 5 = 75; po nieudanej wypłacie konto działa dalej: 10 + 5 = 15.', '100 − 30 + 5 = 75; after a failed withdrawal the account keeps working: 10 + 5 = 15.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Konto</code> metodę <code>void przelej(Konto&amp; cel, int kwota)</code> – wypłata z tego konta i wpłata na cel.', 'The tests are ready. Add <code>void przelej(Konto&amp; cel, int kwota)</code> to the <code>Konto</code> class – a withdrawal from this account and a deposit to the target.'), { 'KontoTest.cpp': UT('KontoTest', [['Przelej_50', 'Konto a("Ala", 100);\nKonto b("Bob");\na.przelej(b, 50);\n@EQ(50, a.getSaldo());\n@EQ(50, b.getSaldo());'], ['Przelej_ZaDuzo_NicSieNieZmienia', 'Konto a("Ala", 10);\nKonto b("Bob", 5);\n@THROW(a.przelej(b, 20), runtime_error);\n@EQ(10, a.getSaldo());\n@EQ(5, b.getSaldo());']], { hdrs: ['Konto.h'], std: true }) }, 'Konto.h', KONTO.replace('    void wyplac(int kwota)', '    // TODO: void przelej(Konto& cel, int kwota)\n\n    void wyplac(int kwota)'), KONTO.replace('    void wyplac(int kwota)', '    void przelej(Konto& cel, int kwota)\n    {\n        wyplac(kwota);\n        cel.wplac(kwota);\n    }\n\n    void wyplac(int kwota)'), T('Najpierw <code>wyplac(kwota)</code> (może rzucić – wtedy cel zostaje nietknięty), potem <code>cel.wplac(kwota)</code>. Parametr <code>Konto&amp;</code> – bez &amp; wpłata trafiłaby do kopii!', 'First <code>wyplac(kwota)</code> (it may throw – then the target stays untouched), then <code>cel.wplac(kwota)</code>. The <code>Konto&amp;</code> parameter – without &amp; the deposit would go to a copy!')),
      ],
    },
    {
      id: 'cpp-haslo-obiekt', title: T('zmienHaslo i blokada konta', 'zmienHaslo and account lock'),
      theory: T(`<p>Niektóre zachowania wymagają <b>serii wywołań</b>: konto blokuje się dopiero po trzech nieudanych logowaniach z rzędu. Test przygotowuje tę serię w kroku Arrange, a w Act wykonuje ostatnie, decydujące wywołanie.</p>
${PRE(UZYT)}
${TABLE(['scenariusz', 'oczekiwane'], [['2 złe hasła', 'nie zablokowane'], ['3 złe hasła', 'zablokowane, nawet dobre hasło → false'], ['2 złe, dobre, 2 złe', 'nie zablokowane (dobre zeruje licznik)'], ['zmienHaslo ze złym starym', 'false, stare hasło działa'], ['zmienHaslo na 7 znaków', 'false']])}`,
      `<p>Some behaviours need a <b>series of calls</b>: the account locks only after three failed logins in a row. The test prepares this series in the Arrange step, and Act performs the last, decisive call.</p>
${PRE(UZYT)}
${TABLE(['scenario', 'expected'], [['2 wrong passwords', 'not locked'], ['3 wrong passwords', 'locked, even the right password → false'], ['2 wrong, right, 2 wrong', 'not locked (the right one resets the counter)'], ['zmienHaslo with a wrong old one', 'false, the old password works'], ['zmienHaslo to 7 characters', 'false']])}`),
      ex: [EX(UZ([['Zaloguj_TrzyZle_Blokuje', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\n@TRUE(u.czyZablokowany());\n@FALSE(u.zaloguj("pomarancza1"));']], UFIX), T('Trzy złe próby blokują konto – potem nawet dobre hasło nie działa.', 'Three wrong attempts lock the account – then even the right password does not work.'))],
      tasks: [
        QZ(1, T('Po ilu nieudanych próbach z rzędu konto się blokuje?', 'After how many failed attempts in a row does the account lock?'), ['3', '2', '1', '5'], T('Warunek <code>nieudane &gt;= 3</code>.', 'The condition <code>nieudane &gt;= 3</code>.')),
        QZ(1, T('Co robi udane logowanie z licznikiem nieudanych prób?', 'What does a successful login do with the failed attempts counter?'), [T('Zeruje go', 'Resets it'), T('Zwiększa go', 'Increments it'), T('Nic', 'Nothing'), T('Blokuje konto', 'Locks the account')], T('<code>nieudane = 0;</code> – liczą się próby z rzędu.', '<code>nieudane = 0;</code> – attempts in a row count.')),
        RES(1, UZ([['Dobre', '@TRUE(u.zaloguj("pomarancza1"));'], ['Zle', '@FALSE(u.zaloguj("kiwi"));'], ['DwieZle', 'u.zaloguj("x");\nu.zaloguj("y");\n@TRUE(u.czyZablokowany());']], UFIX), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Po dwóch złych próbach konto nie jest jeszcze zablokowane.', 'After two wrong attempts the account is not locked yet.')),
        FILL(1, T('Uzupełnij liczbę złych prób potrzebną do blokady.', 'Complete the number of wrong attempts needed to lock.'), UZ([['Blokada', 'for (int i = 0; i < ___; i++)\n{\n    u.zaloguj("zle");\n}\n@TRUE(u.czyZablokowany());']], UFIX), ['3'], T('Trzy nieudane próby.', 'Three failed attempts.')),
        OUT(1, { 'Uzytkownik.h': UZYT, 'main.cpp': MAINC('Uzytkownik u("kapi", "pomarancza1");\ncout << u.zaloguj("zle") << u.zaloguj("pomarancza1") << u.czyZablokowany() << endl;', { hdrs: ['Uzytkownik.h'] }) }, ['010', '011', '110', '000'], T('Złe → 0, dobre → 1, nie zablokowane → 0.', 'Wrong → 0, right → 1, not locked → 0.'), { main: 'main.cpp' }),
        BUG(2, { 'Uzytkownik.h': UZYT.replace('            nieudane = 0;', '            nieudane--;'), 'UzytkownikTest.cpp': UT('UzytkownikTest', [['Zaloguj_DobreZerujeLicznik', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("pomarancza1");\nu.zaloguj("c");\nu.zaloguj("d");\n@FALSE(u.czyZablokowany());']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)) }, 'nieudane--;', '            nieudane = 0;', T('Udane logowanie tylko zmniejsza licznik zamiast go wyzerować – po dwóch kolejnych złych próbach konto się blokuje.', 'A successful login only decreases the counter instead of resetting it – after two more wrong attempts the account locks.'), { noerr: true, file: 'Uzytkownik.h' }),
        TESTS(2, T('Napisz testy blokady: 2 złe próby → nie zablokowane; 3 złe → zablokowane.', 'Write lock tests: 2 wrong attempts → not locked; 3 wrong → locked.'), { 'Uzytkownik.h': UZYT }, 'UzytkownikTest.cpp', UT('UzytkownikTest', [['Zaloguj_DwieZle_NieBlokuje', '\n'], ['Zaloguj_TrzyZle_Blokuje', '\n']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)),
          UT('UzytkownikTest', [['Zaloguj_DwieZle_NieBlokuje', 'u.zaloguj("a");\nu.zaloguj("b");\n@FALSE(u.czyZablokowany());'], ['Zaloguj_TrzyZle_Blokuje', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\n@TRUE(u.czyZablokowany());']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)),
          [[T('blokada po 2', 'lock after 2'), 'if (nieudane >= 3)', 'if (nieudane >= 2)'], [T('blokada po 4', 'lock after 4'), 'if (nieudane >= 3)', 'if (nieudane >= 4)'], [T('nigdy nie blokuje', 'never locks'), 'zablokowany = true;', ';']],
          T('2 i 3 to dwie strony progu blokady.', '2 and 3 are the two sides of the lock threshold.'), { min: 2 }),
        WHICH(2, UZ([['A_Zmien_Ok', '@TRUE(u.zmienHaslo("pomarancza1", "mandarynka7"));'], ['B_Zmien_Krotkie', '@TRUE(u.zmienHaslo("pomarancza1", "kiwi"));'], ['C_Zmien_ZleStare', '@FALSE(u.zmienHaslo("zle", "mandarynka7"));']], UFIX), ['B_Zmien_Krotkie', '—', 'A_Zmien_Ok', 'B_Zmien_Krotkie, C_Zmien_ZleStare'], T('"kiwi" ma mniej niż 8 znaków – zmiana się nie uda.', '"kiwi" has fewer than 8 characters – the change fails.')),
        FILL(2, T('Uzupełnij warunek długości nowego hasła.', 'Complete the new password length condition.'), { 'Uzytkownik.h': UZYT.replace('nowe.size() < 8', 'nowe.size() < ___'), 'UzytkownikTest.cpp': UT('UzytkownikTest', [['Zmien_7Znakow_False', '@FALSE(u.zmienHaslo("pomarancza1", "kiwi123"));'], ['Zmien_8Znakow_True', '@TRUE(u.zmienHaslo("pomarancza1", "kiwi1234"));']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)) }, ['8'], T('Co najmniej 8 znaków → odrzucamy mniej niż 8.', 'At least 8 characters → we reject fewer than 8.')),
        QZ(2, T('Test zmienia hasło i sprawdza tylko wynik <code>true</code>. Czego brakuje?', 'A test changes the password and checks only the <code>true</code> result. What is missing?'), [T('Sprawdzenia, że nowym hasłem da się zalogować, a starym – nie', 'Checking you can log in with the new password and not with the old one'), T('Niczego', 'Nothing'), T('Sprawdzenia długości loginu', 'Checking the login length'), T('Komentarza', 'A comment')], T('Metoda może zwrócić true, a mimo to nie zapisać hasła – efekt widać dopiero przy logowaniu.', 'The method may return true and still not store the password – the effect shows only when logging in.')),
        TESTS(3, T('Napisz test, który wykryje <code>zmienHaslo</code> zwracające true, ale <b>niezapisujące</b> nowego hasła (sprawdź logowanie nowym i starym hasłem).', 'Write a test that catches <code>zmienHaslo</code> returning true but <b>not storing</b> the new password (check logging in with the new and the old password).'), { 'Uzytkownik.h': UZYT }, 'UzytkownikTest.cpp', UT('UzytkownikTest', [['ZmienHaslo_NoweDziala_StareNie', '\n']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)),
          UT('UzytkownikTest', [['ZmienHaslo_NoweDziala_StareNie', '@TRUE(u.zmienHaslo("pomarancza1", "mandarynka7"));\n@TRUE(u.zaloguj("mandarynka7"));\n@FALSE(u.zaloguj("pomarancza1"));']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)),
          [[T('nie zapisuje nowego hasła', 'does not store the new password'), 'haslo = nowe;', ';']],
          T('Efekt zmiany sprawdzasz zachowaniem obiektu: nowe hasło loguje, stare – nie.', 'You check the effect of the change through the object\'s behaviour: the new password logs in, the old one does not.'), { need: [['zaloguj', 'Sprawdź logowanie po zmianie hasła.', 'Check logging in after changing the password.']] }),
        RES(3, UZ([['PoBlokadzie_ZmianaHasla', 'for (int i = 0; i < 3; i++)\n{\n    u.zaloguj("zle");\n}\n@TRUE(u.zmienHaslo("pomarancza1", "mandarynka7"));\n@FALSE(u.zaloguj("mandarynka7"));'], ['TakieSamo', '@FALSE(u.zmienHaslo("pomarancza1", "pomarancza1"));']], UFIX), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Zmiana hasła działa także na zablokowanym koncie, ale logowanie nadal jest zablokowane. Takie samo hasło jest odrzucane.', 'Changing the password works on a locked account too, but logging in stays locked. The same password is rejected.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Uzytkownik</code> metodę <code>void odblokuj()</code> – zdejmuje blokadę i zeruje licznik.', 'The tests are ready. Add <code>void odblokuj()</code> to the <code>Uzytkownik</code> class – it removes the lock and resets the counter.'), { 'UzytkownikTest.cpp': UT('UzytkownikTest', [['Odblokuj_PozwalaZalogowac', 'for (int i = 0; i < 3; i++)\n{\n    u.zaloguj("zle");\n}\nu.odblokuj();\n@FALSE(u.czyZablokowany());\n@TRUE(u.zaloguj("pomarancza1"));'], ['Odblokuj_ZerujeLicznik', 'for (int i = 0; i < 3; i++)\n{\n    u.zaloguj("zle");\n}\nu.odblokuj();\nu.zaloguj("zle");\nu.zaloguj("zle");\n@FALSE(u.czyZablokowany());']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)) }, 'Uzytkownik.h', UZYT.replace('    bool czyZablokowany() const', '    // TODO: void odblokuj()\n\n    bool czyZablokowany() const'), UZYT.replace('    bool czyZablokowany() const', '    void odblokuj()\n    {\n        zablokowany = false;\n        nieudane = 0;\n    }\n\n    bool czyZablokowany() const'), T('<code>zablokowany = false; nieudane = 0;</code> – bez zerowania licznika kolejna zła próba od razu zablokowałaby konto.', '<code>zablokowany = false; nieudane = 0;</code> – without resetting the counter the next wrong attempt would lock the account straight away.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('obiekty', 0, [
  TESTS(1, T('Napisz test: konto utworzone z samym właścicielem (<code>Konto k("Ola");</code>) ma saldo 0.', 'Write a test: an account created with only the owner (<code>Konto k("Ola");</code>) has balance 0.'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Konstruktor_BezSalda_Zwraca0', '\n']], { hdrs: ['Konto.h'], std: true }),
    UT('KontoTest', [['Konstruktor_BezSalda_Zwraca0', 'Konto k("Ola");\n@EQ(0, k.getSaldo());']], { hdrs: ['Konto.h'], std: true }),
    [[T('domyślne saldo 100', 'default balance 100'), 'int saldo = 0)', 'int saldo = 100)'], [T('getter zwraca 1', 'the getter returns 1'), '        return saldo;\n    }\n\n    void wplac', '        return 1;\n    }\n\n    void wplac']],
    T(`Utwórz konto z jednym argumentem i sprawdź <code>getSaldo()</code> przez ${A.EQ}.`, `Create an account with one argument and check <code>getSaldo()</code> with ${A.EQ}.`)),
  TESTS(2, T('Napisz testy granicy salda w konstruktorze: saldo 0 jest dozwolone (bez wyjątku), saldo −1 rzuca <code>invalid_argument</code>.', 'Write tests of the balance boundary in the constructor: balance 0 is allowed (no exception), balance −1 throws <code>invalid_argument</code>.'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Konstruktor_Saldo0_Dozwolone', '\n'], ['Konstruktor_SaldoMinus1_Rzuca', '\n']], { hdrs: ['Konto.h'], std: true }),
    UT('KontoTest', [['Konstruktor_Saldo0_Dozwolone', 'Konto k("Ala", 0);\n@EQ(0, k.getSaldo());'], ['Konstruktor_SaldoMinus1_Rzuca', '@THROW(Konto k("Ala", -1), invalid_argument);']], { hdrs: ['Konto.h'], std: true }),
    [[T('odrzuca saldo 0', 'rejects balance 0'), 'if (saldo < 0)', 'if (saldo <= 0)'], [T('przyjmuje −1', 'accepts −1'), 'if (saldo < 0)', 'if (saldo < -1)']],
    T('0 i −1 – wartości po obu stronach granicy warunku <code>saldo &lt; 0</code>.', '0 and −1 – values on both sides of the <code>saldo &lt; 0</code> condition.'), { min: 2 }),
]);
MORE('obiekty', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Konto</code> metodę <code>bool czyPuste() const</code> – true, gdy saldo wynosi 0.', 'The tests are ready. Add <code>bool czyPuste() const</code> to the <code>Konto</code> class – true when the balance is 0.'), { 'KontoTest.cpp': UT('KontoTest', [['CzyPuste_Nowe_True', 'Konto k("Ala");\n@TRUE(k.czyPuste());'], ['CzyPuste_PoWplacie_False', 'Konto k("Ala");\nk.wplac(5);\n@FALSE(k.czyPuste());'], ['CzyPuste_PoWyplacieCalosci_True', 'Konto k("Ala", 30);\nk.wyplac(30);\n@TRUE(k.czyPuste());']], { hdrs: ['Konto.h'], std: true }) }, 'Konto.h', KONTO.replace('    void wplac(int kwota)', '    // TODO: bool czyPuste() const\n\n    void wplac(int kwota)'), KONTO.replace('    void wplac(int kwota)', '    bool czyPuste() const\n    {\n        return saldo == 0;\n    }\n\n    void wplac(int kwota)'), T('<code>return saldo == 0;</code> – metoda <code>const</code>, bo tylko odczytuje stan.', '<code>return saldo == 0;</code> – a <code>const</code> method, because it only reads the state.')),
  TESTS(3, T('Napisz test, który wykryje <code>wyplac</code> bez sprawdzania ujemnej kwoty: <code>wyplac(-5)</code> ma rzucić <code>invalid_argument</code>, a saldo zostać bez zmian.', 'Write a test that catches <code>wyplac</code> without checking a negative amount: <code>wyplac(-5)</code> must throw <code>invalid_argument</code>, and the balance must stay unchanged.'), { 'Konto.h': KONTO }, 'KontoTest.cpp', UT('KontoTest', [['Wyplac_Ujemna_RzucaISaldoBezZmian', '\n']], { hdrs: ['Konto.h'], std: true }),
    UT('KontoTest', [['Wyplac_Ujemna_RzucaISaldoBezZmian', 'Konto k("Ala", 100);\n@THROW(k.wyplac(-5), invalid_argument);\n@EQ(100, k.getSaldo());']], { hdrs: ['Konto.h'], std: true }),
    [[T('brak sprawdzenia kwoty w wyplac', 'no amount check in wyplac'), '    void wyplac(int kwota)\n    {\n        if (kwota <= 0)\n        {\n            throw std::invalid_argument("kwota musi byc dodatnia");\n        }\n', '    void wyplac(int kwota)\n    {\n'], [T('zły typ wyjątku', 'the wrong exception type'), '    void wyplac(int kwota)\n    {\n        if (kwota <= 0)\n        {\n            throw std::invalid_argument', '    void wyplac(int kwota)\n    {\n        if (kwota <= 0)\n        {\n            throw std::runtime_error']],
    T('Bez sprawdzenia ujemna wypłata <b>zwiększyłaby</b> saldo (100 − (−5) = 105). Sprawdź typ wyjątku i saldo.', 'Without the check a negative withdrawal would <b>increase</b> the balance (100 − (−5) = 105). Check the exception type and the balance.')),
]);
MORE('obiekty', 2, [
  TESTS(2, T('Napisz test: po zablokowaniu (3 złe próby) nawet poprawne hasło "pomarancza1" nie loguje.', 'Write a test: after locking (3 wrong attempts) even the right password "pomarancza1" does not log in.'), { 'Uzytkownik.h': UZYT }, 'UzytkownikTest.cpp', UT('UzytkownikTest', [['Zaloguj_PoBlokadzie_False', '\n']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)),
    UT('UzytkownikTest', [['Zaloguj_PoBlokadzie_False', 'u.zaloguj("a");\nu.zaloguj("b");\nu.zaloguj("c");\n@FALSE(u.zaloguj("pomarancza1"));']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)),
    [[T('blokada nie działa przy logowaniu', 'the lock does not work on login'), '        if (zablokowany)\n        {\n            return false;\n        }\n', ''], [T('nigdy nie blokuje', 'never locks'), 'zablokowany = true;', ';']],
    T('Arrange: trzy złe próby; Act: logowanie poprawnym hasłem; Assert: false.', 'Arrange: three wrong attempts; Act: logging in with the right password; Assert: false.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Uzytkownik</code> metodę <code>int pozostaleProby() const</code> – ile złych prób z rzędu zostało do blokady (0, gdy konto jest zablokowane).', 'The tests are ready. Add <code>int pozostaleProby() const</code> to the <code>Uzytkownik</code> class – how many wrong attempts in a row are left before the lock (0 when the account is locked).'), { 'UzytkownikTest.cpp': UT('UzytkownikTest', [['Pozostale_NaStarcie_3', '@EQ(3, u.pozostaleProby());'], ['Pozostale_PoJednejZlej_2', 'u.zaloguj("x");\n@EQ(2, u.pozostaleProby());'], ['Pozostale_PoDobrej_3', 'u.zaloguj("x");\nu.zaloguj("pomarancza1");\n@EQ(3, u.pozostaleProby());'], ['Pozostale_Zablokowane_0', 'for (int i = 0; i < 5; i++)\n{\n    u.zaloguj("x");\n}\n@EQ(0, u.pozostaleProby());']], Object.assign({ hdrs: ['Uzytkownik.h'] }, UFIX)) }, 'Uzytkownik.h', UZYT.replace('    bool czyZablokowany() const', '    // TODO: int pozostaleProby() const\n\n    bool czyZablokowany() const'), UZYT.replace('    bool czyZablokowany() const', '    int pozostaleProby() const\n    {\n        if (zablokowany)\n        {\n            return 0;\n        }\n        return 3 - nieudane;\n    }\n\n    bool czyZablokowany() const'), T('Gdy <code>zablokowany</code> – 0; inaczej <code>3 - nieudane</code>. Uwaga: po blokadzie kolejne próby nie zwiększają już licznika (zaloguj kończy się wcześniej).', 'When <code>zablokowany</code> – 0; otherwise <code>3 - nieudane</code>. Note: after the lock further attempts no longer increase the counter (zaloguj returns early).')),
]);
