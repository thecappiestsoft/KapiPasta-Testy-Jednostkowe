// Dział 15: Dokumentacja testów – nazwy, komunikaty, pomijanie testu, zielone i czerwone przebiegi, zadanie od A do Z
const TERM = HDR(c`class Termometr
{
public:
    static double naFahrenheita(double celsjusz)
    {
        return celsjusz * 9 / 5 + 32;
    }

    // "mroz" ponizej 0, "chlodno" 0-14, "cieplo" 15-24, "upal" od 25
    static std::string opis(double celsjusz)
    {
        if (celsjusz < 0)
        {
            return "mroz";
        }
        if (celsjusz < 15)
        {
            return "chlodno";
        }
        if (celsjusz < 25)
        {
            return "cieplo";
        }
        return "upal";
    }
};`);
const ZAM = HDR(c`class Zamowienie
{
    std::vector<int> ceny;

public:
    void dodaj(int cena)
    {
        if (cena <= 0)
        {
            throw std::invalid_argument("Cena musi byc dodatnia");
        }
        ceny.push_back(cena);
    }

    int liczbaPozycji() const
    {
        return (int)ceny.size();
    }

    // od 200 zl darmowa dostawa, inaczej 15 zl; puste zamowienie = 0
    int doZaplaty() const
    {
        int suma = 0;
        for (int c : ceny)
        {
            suma += c;
        }
        if (suma == 0)
        {
            return 0;
        }
        return suma >= 200 ? suma : suma + 15;
    }
};`, { inc: ['stdexcept', 'vector'] });
const TRM = (tests, o, src) => ({ 'Termometr.h': src || TERM, 'TermometrTest.cpp': UT('TermometrTest', tests, Object.assign({ hdrs: ['Termometr.h'], std: true }, o)) });
const Z_FIX = { fields: 'Zamowienie z;' };
const ZMW = (tests, o, src) => ({ 'Zamowienie.h': src || ZAM, 'ZamowienieTest.cpp': UT('ZamowienieTest', tests, Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX, o)) });
// test pominięty: CppUnitTest – atrybut TEST_IGNORE(), GoogleTest – przedrostek DISABLED_
const IGN = (name, body) => (GTEST ? ['DISABLED_' + name, body] : [name, body, `BEGIN_TEST_METHOD_ATTRIBUTE(${name})\n    TEST_IGNORE()\nEND_TEST_METHOD_ATTRIBUTE()`]);
const RUNWIN = F2('Eksplorator testów (Test Explorer)', 'Eksplorator testów (Test Explorer) z adapterem Google Test');
const RUNWIN_EN = F2('Test Explorer', 'Test Explorer with the Google Test adapter');
const MAINZ = 'Zamowienie z;\nint n;\ncout << "Ile produktow? ";\ncin >> n;\nfor (int i = 0; i < n; i++)\n{\n    int cena;\n    cout << "Cena: ";\n    cin >> cena;\n    z.dodaj(cena);\n}\ncout << "Do zaplaty: " << z.doZaplaty() << " zl" << endl;';

CH({
  id: 'dokumentacja',
  icon: { strazak: '📝', fotograf: '🖨️', nauczyciel: '📑' },
  name: { neutral: T('Dokumentacja testów', 'Test documentation'), strazak: T('Raport z akcji', 'The call-out report'), fotograf: T('Portfolio sesji', 'The session portfolio'), nauczyciel: T('Protokół sprawdzianu', 'The test report') },
  topic: T(`konwencja Metoda_Scenariusz_Wynik, komunikaty asercji, ${F2('TEST_IGNORE() i Logger::WriteMessage', 'DISABLED_ i GTEST_SKIP()')}, zielone i czerwone przebiegi, zrzuty ekranu Eksploratora testów do dokumentacji, zadanie od A do Z`, `the Method_Scenario_Result convention, assertion messages, ${F2('TEST_IGNORE() and Logger::WriteMessage', 'DISABLED_ and GTEST_SKIP()')}, green and red runs, Test Explorer screenshots for the documentation, a task from A to Z`),
  outcomes: T('Nazywa testy tak, że raport sam opisuje wymagania, i dokumentuje przebiegi testów zgodnie z wymaganiami arkusza.', 'Names tests so that the report describes the requirements by itself, and documents test runs as the exam sheet requires.'),
  lessons: [
    {
      id: 'cpp-nazwy', title: T('Nazwa testu i komunikat', 'Test names and messages'),
      theory: T(`<p>Nazwa testu to pierwsza linijka dokumentacji. Popularna konwencja: <b>Metoda_Scenariusz_Wynik</b>. W C++ nazwa testu to identyfikator – bez spacji i polskich liter. Dodatkowy opis dajemy w <b>komunikacie asercji</b> – pojawi się w raporcie, gdy test będzie czerwony.</p>
${PRE(UT('TermometrTest', [['NaFahrenheita_Zero_Zwraca32', '@NEAR(32.0, Termometr::naFahrenheita(0), 0.001);'], ['Opis_Minus1_Mroz', '@EQM("mroz", Termometr::opis(-1), "-1 stopien to mroz");']], { hdrs: ['Termometr.h'], std: true }))}
${TABLE(['nazwa', 'ocena'], [['<code>NaFahrenheita_Zero_Zwraca32</code>', '✔ wiadomo: co, w jakiej sytuacji, czego oczekujemy'], ['<code>Opis_Minus1_Mroz</code> + komunikat', '✔ komunikat wyjaśnia wymaganie w raporcie'], ['<code>Test1</code>, <code>TestOpis</code>', '✘ nic nie mówi – przy czerwonym wyniku trzeba czytać kod']])}
${TIP(F2('W CppUnitTest komunikat to napis szeroki <code>L"…"</code>, a <code>Logger::WriteMessage("…")</code> dopisuje tekst do wyniku testu (widać go w szczegółach testu).', 'W GoogleTest nazwa składa się z dwóch części: <code>TEST(TermometrTest, Opis_Minus1_Mroz)</code> – w raporcie <code>TermometrTest.Opis_Minus1_Mroz</code>. Komunikat dopisujemy operatorem <code>&lt;&lt;</code>.'))}`,
      `<p>The test name is the first line of documentation. A popular convention: <b>Method_Scenario_Result</b>. In C++ a test name is an identifier – no spaces or Polish letters. We put an extra description in the <b>assertion message</b> – it appears in the report when the test is red.</p>
${PRE(UT('TermometrTest', [['NaFahrenheita_Zero_Zwraca32', '@NEAR(32.0, Termometr::naFahrenheita(0), 0.001);'], ['Opis_Minus1_Mroz', '@EQM("mroz", Termometr::opis(-1), "-1 stopien to mroz");']], { hdrs: ['Termometr.h'], std: true }))}
${TABLE(['name', 'verdict'], [['<code>NaFahrenheita_Zero_Zwraca32</code>', '✔ clear: what, in which situation, what we expect'], ['<code>Opis_Minus1_Mroz</code> + a message', '✔ the message explains the requirement in the report'], ['<code>Test1</code>, <code>TestOpis</code>', '✘ says nothing – on a red result you must read the code']])}
${TIP(F2('In CppUnitTest a message is a wide string <code>L"…"</code>, and <code>Logger::WriteMessage("…")</code> adds text to the test result (visible in the test details).', 'In GoogleTest a name has two parts: <code>TEST(TermometrTest, Opis_Minus1_Mroz)</code> – in the report <code>TermometrTest.Opis_Minus1_Mroz</code>. We add a message with the <code>&lt;&lt;</code> operator.'))}`),
      ex: [EX(TRM([['NaFahrenheita_Zero_Zwraca32', '@NEAR(32.0, Termometr::naFahrenheita(0), 0.001);'], ['NaFahrenheita_Sto_Zwraca212', '@NEAR(212.0, Termometr::naFahrenheita(100), 0.001);'], ['Opis_Minus1_Mroz', '@EQM("mroz", Termometr::opis(-1), "-1 stopien to mroz");'], ['Opis_25_Upal', '@EQM("upal", Termometr::opis(25), "od 25 stopni upal");']]), T('Nazwy według konwencji i komunikaty opisujące wymaganie.', 'Convention names and messages describing the requirement.'))],
      tasks: [
        QZ(1, T('Która nazwa testu jest zgodna z konwencją Metoda_Scenariusz_Wynik?', 'Which test name follows the Method_Scenario_Result convention?'), ['Opis_MinusPiec_Mroz', 'TestOpisu', 'Sprawdzenie', 'Test_5'], T('Metoda (Opis), scenariusz (−5), oczekiwany wynik (mróz).', 'Method (Opis), scenario (−5), expected result (frost).')),
        QZ(1, T('Czy nazwa testu w C++ może zawierać spacje?', 'Can a C++ test name contain spaces?'), [T('Nie – to identyfikator; opis dajemy w komunikacie', 'No – it is an identifier; the description goes in a message'), T('Tak', 'Yes'), T('Tylko w GoogleTest', 'Only in GoogleTest'), T('Tylko w cudzysłowie', 'Only in quotes')], T(`${A.TEST}(…) tworzy funkcję – jej nazwa musi być poprawnym identyfikatorem.`, `${A.TEST}(…) creates a function – its name must be a valid identifier.`)),
        RES(1, TRM([['Opis_0_Chlodno', '@EQ("chlodno", Termometr::opis(0));'], ['Opis_14_9_Chlodno', '@EQ("chlodno", Termometr::opis(14.9));'], ['Opis_24_9_Upal', '@EQM("upal", Termometr::opis(24.9), "24,9 stopnia to upal");']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('24,9 &lt; 25 – to jeszcze „cieplo”. Nazwa i komunikat opisywały złe wymaganie.', '24.9 &lt; 25 – that is still “cieplo”. The name and message described a wrong requirement.')),
        FILL(1, T('Uzupełnij oczekiwany wynik zgodnie z nazwą testu.', 'Complete the expected result according to the test name.'), TRM([['Opis_15_Cieplo', '@EQ("___", Termometr::opis(15));']]), ['cieplo'], T('Nazwa mówi: 15 stopni → „cieplo”.', 'The name says: 15 degrees → “cieplo”.')),
        FILL(1, T('Uzupełnij asercję, która dopisuje komunikat.', 'Complete the assertion that adds a message.'), TRM([['Opis_10_Chlodno', F2('Assert::AreEqual(string("chlodno"), Termometr::opis(10), ___);', 'EXPECT_EQ("chlodno", Termometr::opis(10)) << ___;')]]), F2([['L"10 stopni to chlodno"', 'L"chlodno"', 'L"10 stopni"']], [['"10 stopni to chlodno"', '"chlodno"', '"10 stopni"']]), T(F2('Komunikat w CppUnitTest to napis szeroki: <code>L"…"</code>.', 'Komunikat w GoogleTest dopisujemy operatorem &lt;&lt;: <code>&lt;&lt; "…"</code>.'), F2('A message in CppUnitTest is a wide string: <code>L"…"</code>.', 'In GoogleTest we add a message with &lt;&lt;: <code>&lt;&lt; "…"</code>.'))),
        BUG(2, TRM([['NaFahrenheita_37', '@NEAR(98.6, Termometr::naFahrenheita(37), 0.001);']], {}, TERM.replace('return celsjusz * 9 / 5 + 32;', 'return celsjusz * (9 / 5) + 32;')), 'celsjusz * (9 / 5) + 32', '        return celsjusz * 9 / 5 + 32;', T('<code>9 / 5</code> w nawiasie to dzielenie całkowite = 1. Wynik: 37 + 32 = 69 zamiast 98,6.', '<code>9 / 5</code> in parentheses is integer division = 1. Result: 37 + 32 = 69 instead of 98.6.'), { noerr: true, file: 'Termometr.h' }),
        TESTS(2, T('Napisz dwa testy <code>opis</code> z nazwami według konwencji: −0,5 → "mroz" i 0 → "chlodno".', 'Write two tests of <code>opis</code> with convention names: −0.5 → "mroz" and 0 → "chlodno".'), { 'Termometr.h': TERM }, 'TermometrTest.cpp', UT('TermometrTest', [['Opis_MinusPol_Mroz', '\n'], ['Opis_Zero_Chlodno', '\n']], { hdrs: ['Termometr.h'], std: true }),
          UT('TermometrTest', [['Opis_MinusPol_Mroz', '@EQ("mroz", Termometr::opis(-0.5));'], ['Opis_Zero_Chlodno', '@EQ("chlodno", Termometr::opis(0));']], { hdrs: ['Termometr.h'], std: true }),
          [[T('mróz od 0', 'frost from 0'), 'if (celsjusz < 0)', 'if (celsjusz <= 0)'], [T('mróz od −1', 'frost from −1'), 'if (celsjusz < 0)', 'if (celsjusz < -1)']],
          T('Wartości po obu stronach granicy 0 – nazwy podpowiadają, co testujesz.', 'Values on both sides of the 0 boundary – the names tell what you test.'), { min: 2 }),
        WHICH(2, TRM([['NaF_Minus40', '@NEAR(-40.0, Termometr::naFahrenheita(-40), 0.001);'], ['NaF_37', '@NEAR(98.6, Termometr::naFahrenheita(37), 0.001);'], ['NaF_10', '@NEAR(52.0, Termometr::naFahrenheita(10), 0.001);']]), ['NaF_10', 'NaF_37', '—', 'NaF_10, NaF_Minus40'], T('10 · 9 / 5 + 32 = 50, nie 52. (−40°C = −40°F – tu skale się przecinają.)', '10 · 9 / 5 + 32 = 50, not 52. (−40°C = −40°F – the scales cross here.)')),
        QZ(2, T('W raporcie widać czerwony test <code>Test3</code> bez komunikatu. Co trzeba zrobić, żeby zrozumieć, co nie działa?', 'The report shows a red test <code>Test3</code> with no message. What must you do to understand what fails?'), [T('Otworzyć i przeczytać kod testu', 'Open and read the test code'), T('Nic – nazwa wystarczy', 'Nothing – the name is enough'), T('Uruchomić aplikację', 'Run the app'), T('Usunąć test', 'Delete the test')], T('Dobra nazwa i komunikat oszczędzają tę pracę.', 'A good name and message save that work.')),
        OUT(2, { 'Termometr.h': TERM, 'main.cpp': MAINC('cout << Termometr::naFahrenheita(20) << " " << Termometr::opis(20) << endl;', { hdrs: ['Termometr.h'] }) }, ['68 cieplo', '68.0 cieplo', '68 chlodno', '52 cieplo'], T('20 · 9 / 5 + 32 = 68; cout wypisuje double 68.0 jako „68”.', '20 · 9 / 5 + 32 = 68; cout prints the double 68.0 as “68”.'), { main: 'main.cpp' }),
        TESTS(3, T('Napisz testy <code>naFahrenheita</code> z komunikatami: 0°C = 32°F i 100°C = 212°F.', 'Write tests of <code>naFahrenheita</code> with messages: 0°C = 32°F and 100°C = 212°F.'), { 'Termometr.h': TERM }, 'TermometrTest.cpp', UT('TermometrTest', [['NaFahrenheita_Zero_32', '\n'], ['NaFahrenheita_Sto_212', '\n']], { hdrs: ['Termometr.h'], std: true }),
          UT('TermometrTest', [['NaFahrenheita_Zero_32', '@NEARM(32.0, Termometr::naFahrenheita(0), 0.001, "woda zamarza: 32 F");'], ['NaFahrenheita_Sto_212', '@NEARM(212.0, Termometr::naFahrenheita(100), 0.001, "woda wrze: 212 F");']], { hdrs: ['Termometr.h'], std: true }),
          [[T('bez + 32', 'no + 32'), 'return celsjusz * 9 / 5 + 32;', 'return celsjusz * 9 / 5;'], [T('dzielenie całkowite 9/5', 'integer division 9/5'), 'return celsjusz * 9 / 5 + 32;', 'return celsjusz * (9 / 5) + 32;'], [T('odwrotny wzór', 'the reverse formula'), 'return celsjusz * 9 / 5 + 32;', 'return (celsjusz - 32) * 5 / 9;']],
          T('Dwa punkty wzorcowe skali: zamarzanie i wrzenie wody. Dodaj komunikat do każdej asercji.', 'Two reference points of the scale: water freezing and boiling. Add a message to each assertion.'), { min: 2, need: [[F2('L"', '<<'), 'Dodaj komunikat do asercji.', 'Add a message to the assertion.']] }),
        IMPL(3, T('Napisz <code>opis(celsjusz)</code> zgodnie z nazwami testów.', 'Write <code>opis(celsjusz)</code> following the test names.'), { 'TermometrTest.cpp': UT('TermometrTest', [['Opis_Minus1_Mroz', '@EQ("mroz", Termometr::opis(-1));'], ['Opis_0_Chlodno', '@EQ("chlodno", Termometr::opis(0));'], ['Opis_14_Chlodno', '@EQ("chlodno", Termometr::opis(14));'], ['Opis_15_Cieplo', '@EQ("cieplo", Termometr::opis(15));'], ['Opis_24_Cieplo', '@EQ("cieplo", Termometr::opis(24));'], ['Opis_25_Upal', '@EQ("upal", Termometr::opis(25));']], { hdrs: ['Termometr.h'], std: true }) }, 'Termometr.h', TERM.slice(0, TERM.indexOf('    static std::string opis')) + '    static std::string opis(double celsjusz)\n    {\n        return "";\n    }\n};\n', TERM, T('Nazwy testów są specyfikacją: progi 0, 15 i 25 z warunkami <code>&lt;</code>.', 'The test names are the specification: thresholds 0, 15 and 25 with <code>&lt;</code> conditions.')),
        QZ(3, T('Jak nazwiesz test „zamówienie za 250 zł – dostawa gratis”?', 'How would you name the test “an order of 250 zł – free delivery”?'), ['DoZaplaty_250_BezDostawy', 'Test250', 'ZamowienieTest', 'SprawdzDostawe'], T('Metoda (DoZaplaty), scenariusz (250), wynik (bez dostawy).', 'Method (DoZaplaty), scenario (250), result (no delivery).')),
      ],
    },
    {
      id: 'cpp-zrzuty', title: T('Zielone i czerwone przebiegi – zrzuty ekranu', 'Green and red runs – screenshots'),
      theory: T(`<p>Arkusz INF.04 zwykle wymaga dokumentacji testów: <b>zrzutu ekranu</b> okna ${RUNWIN} w Visual Studio. Dobra praktyka to pokazać dwa przebiegi:</p>
${TABLE(['przebieg', 'co pokazuje', 'po co'], [['<span class="badc">czerwony</span>', 'test wykrywa błąd (np. celowo zepsuty warunek albo przed implementacją)', 'dowód, że test naprawdę coś sprawdza'], ['<span class="okc">zielony</span>', 'wszystkie testy przechodzą po poprawce', 'dowód, że kod spełnia wymagania']])}
<p>Na zrzucie powinny być widoczne: <b>nazwy testów</b>, ich wyniki, podsumowanie (liczba zaliczonych / niezaliczonych) i – przy czerwonym – komunikat ${F2('<code>Assert failed. Expected:&lt;…&gt; Actual:&lt;…&gt;</code>', '<code>Expected equality of these values: … Which is: …</code>')}.</p>
${TABLE(['sposób', 'w raporcie'], [[F2('<code>BEGIN_TEST_METHOD_ATTRIBUTE(Nazwa) TEST_IGNORE() END_TEST_METHOD_ATTRIBUTE()</code>', 'przedrostek <code>DISABLED_</code> w nazwie testu'), 'test pominięty – lepsze niż zakomentowanie, bo widać go w raporcie'], [F2('<code>Logger::WriteMessage("…")</code>', '<code>GTEST_SKIP() &lt;&lt; "powód";</code>'), F2('tekst w szczegółach testu', 'test pominięty w trakcie działania, z powodem')]])}
${EXAM('w dokumentacji opisz krótko: nazwa testu, dane wejściowe, oczekiwany wynik, wynik (zaliczony / niezaliczony). Zrzut Eksploratora testów to dowód.')}`,
      `<p>The INF.04 sheet usually requires test documentation: a <b>screenshot</b> of the ${RUNWIN_EN} window in Visual Studio. A good practice is to show two runs:</p>
${TABLE(['run', 'what it shows', 'why'], [['<span class="badc">red</span>', 'the test catches a bug (e.g. a deliberately broken condition or before implementing)', 'proof that the test really checks something'], ['<span class="okc">green</span>', 'all tests pass after the fix', 'proof that the code meets the requirements']])}
<p>The screenshot should show: <b>test names</b>, their results, the summary (passed / failed count) and – for a red one – the message ${F2('<code>Assert failed. Expected:&lt;…&gt; Actual:&lt;…&gt;</code>', '<code>Expected equality of these values: … Which is: …</code>')}.</p>
${TABLE(['way', 'in the report'], [[F2('<code>BEGIN_TEST_METHOD_ATTRIBUTE(Name) TEST_IGNORE() END_TEST_METHOD_ATTRIBUTE()</code>', 'the <code>DISABLED_</code> prefix in the test name'), 'a skipped test – better than commenting it out, because it shows in the report'], [F2('<code>Logger::WriteMessage("…")</code>', '<code>GTEST_SKIP() &lt;&lt; "reason";</code>'), F2('text in the test details', 'a test skipped while running, with a reason')]])}
${EXAM('in the documentation briefly describe: test name, input data, expected result, outcome (passed / failed). The Test Explorer screenshot is the proof.')}`),
      ex: [EX(ZMW([['Dodaj_JednaPozycja', 'z.dodaj(50);\n@EQ(1, z.liczbaPozycji());'], ['DoZaplaty_Ponizej200_ZDostawa', 'z.dodaj(150);\n@EQM(165, z.doZaplaty(), "ponizej 200 zl doliczana jest dostawa");'], ['DoZaplaty_200_BezDostawy', 'z.dodaj(200);\n@EQ(200, z.doZaplaty());'], IGN('DoZaplaty_Rabat', 'z.dodaj(300);\n@EQ(270, z.doZaplaty());')]), T('Trzy zielone testy i jeden pominięty (rabaty w następnej wersji).', 'Three green tests and one skipped (discounts in the next version).'))],
      tasks: [
        QZ(1, T('Po co w dokumentacji pokazuje się także <b>czerwony</b> przebieg testów?', 'Why does the documentation also show a <b>red</b> test run?'), [T('Żeby udowodnić, że testy wykrywają błędy', 'To prove the tests catch bugs'), T('Bo zawsze któryś test jest czerwony', 'Because some test is always red'), T('Żeby raport był dłuższy', 'To make the report longer'), T('Nie pokazuje się', 'It is not shown')], T('Test, który nigdy nie był czerwony, mógłby nic nie sprawdzać.', 'A test that was never red might check nothing.')),
        QZ(1, T('Jak tymczasowo wyłączyć test, zostawiając ślad w raporcie?', 'How do you temporarily disable a test while leaving a trace in the report?'), [F2('TEST_IGNORE() w BEGIN_TEST_METHOD_ATTRIBUTE', 'Przedrostek DISABLED_ w nazwie'), T('Zakomentować go', 'Comment it out'), T('Usunąć go', 'Delete it'), T('Zmienić nazwę na Test0', 'Rename it to Test0')], T('Pominięty test widać w raporcie – zakomentowany znika bez śladu.', 'A skipped test shows in the report – a commented-out one disappears without a trace.')),
        RES(1, ZMW([['A_Dwa100', 'z.dodaj(100);\nz.dodaj(100);\n@EQ(200, z.doZaplaty());'], ['B_199', 'z.dodaj(199);\n@EQ(214, z.doZaplaty());'], ['C_Pusta', '@EQ(0, z.doZaplaty());'], IGN('D_Pominiety', 'z.dodaj(10);\n@EQ(10, z.doZaplaty());')]), [[3, 0], [2, 1], [3, 1], [4, 0]], T('Trzy zielone; czwarty jest pominięty – nie liczy się ani jako zaliczony, ani jako niezaliczony.', 'Three green; the fourth is skipped – it counts neither as passed nor as failed.')),
        FILL(1, T('Uzupełnij oczekiwaną kwotę: zamówienie za 120 zł (z dostawą).', 'Complete the expected amount: an order of 120 zł (with delivery).'), ZMW([['DoZaplaty_120_ZDostawa', 'z.dodaj(120);\n@EQ(___, z.doZaplaty());']]), ['135'], T('120 &lt; 200, więc + 15 zł = 135.', '120 &lt; 200, so + 15 zł = 135.')),
        FILL(1, GTEST ? T('Uzupełnij przedrostek, który pomija test.', 'Complete the prefix that skips the test.') : T('Uzupełnij makro, które pomija test.', 'Complete the macro that skips the test.'), ZMW([GTEST ? ['___DoZaplaty_Rabat', 'z.dodaj(300);\n@EQ(270, z.doZaplaty());'] : ['DoZaplaty_Rabat', 'z.dodaj(300);\n@EQ(270, z.doZaplaty());', 'BEGIN_TEST_METHOD_ATTRIBUTE(DoZaplaty_Rabat)\n    ___\nEND_TEST_METHOD_ATTRIBUTE()']]), GTEST ? ['DISABLED_'] : [['TEST_IGNORE()']], GTEST ? T('<code>DISABLED_</code> na początku nazwy – gtest pokaże test jako wyłączony.', '<code>DISABLED_</code> at the start of the name – gtest shows the test as disabled.') : T('<code>TEST_IGNORE()</code> w bloku atrybutów metody.', '<code>TEST_IGNORE()</code> in the method attribute block.'), { expect: [0, 0] }),
        BUG(2, ZMW([['DoZaplaty_Dokladnie200_BezDostawy', 'z.dodaj(200);\n@EQ(200, z.doZaplaty());']], {}, ZAM.replace('return suma >= 200 ? suma : suma + 15;', 'return suma > 200 ? suma : suma + 15;')), 'suma > 200 ?', '        return suma >= 200 ? suma : suma + 15;', T('„Od 200 zł” obejmuje 200 – potrzebne <code>&gt;=</code>.', '“From 200 zł” includes 200 – <code>&gt;=</code> is needed.'), { noerr: true, file: 'Zamowienie.h' }),
        TESTS(2, T('Napisz test z komunikatem: zamówienie za 199 zł kosztuje 214 zł (z dostawą).', 'Write a test with a message: an order of 199 zł costs 214 zł (with delivery).'), { 'Zamowienie.h': ZAM }, 'ZamowienieTest.cpp', UT('ZamowienieTest', [['DoZaplaty_199_ZDostawa', '\n']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          UT('ZamowienieTest', [['DoZaplaty_199_ZDostawa', 'z.dodaj(199);\n@EQM(214, z.doZaplaty(), "199 zl to jeszcze platna dostawa");']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          [[T('próg 199', 'threshold 199'), 'return suma >= 200 ? suma : suma + 15;', 'return suma >= 199 ? suma : suma + 15;'], [T('dostawa 10 zł', '10 zł delivery'), 'suma + 15;', 'suma + 10;']],
          T('199 to wartość tuż przed progiem – pilnuje granicy darmowej dostawy.', '199 is the value just before the threshold – it guards the free delivery boundary.'), { need: [[F2('L"', '<<'), 'Dodaj komunikat do asercji.', 'Add a message to the assertion.']] }),
        WHICH(2, ZMW([['Dodaj_Zero_Wyjatek', '@THROW(z.dodaj(0), invalid_argument);'], ['Dodaj_Ujemna_Wyjatek', '@THROW(z.dodaj(-5), invalid_argument);'], ['DoZaplaty_Pusta_15', '@EQ(15, z.doZaplaty());']]), ['DoZaplaty_Pusta_15', 'Dodaj_Zero_Wyjatek', '—', 'Dodaj_Ujemna_Wyjatek, DoZaplaty_Pusta_15'], T('Puste zamówienie kosztuje 0 – bez dostawy. Nazwa testu opisywała złe wymaganie.', 'An empty order costs 0 – no delivery. The test name described a wrong requirement.')),
        QZ(2, T('Co powinno być widoczne na zrzucie ekranu Eksploratora testów w dokumentacji?', 'What should be visible on the Test Explorer screenshot in the documentation?'), [T('Nazwy testów, ich wyniki i podsumowanie liczby testów', 'Test names, their results and the test count summary'), T('Tylko kod testów', 'Only the test code'), T('Tylko pulpit', 'Only the desktop'), T('Kod aplikacji', 'The app code')], T('Zrzut ma być dowodem uruchomienia – z wynikami, nie z kodem.', 'The screenshot must prove the run – with results, not code.')),
        RES(2, ZMW([['Dodaj_Zero_Komunikat', 'try\n{\n    z.dodaj(0);\n    @FAIL("brak wyjatku");\n}\ncatch (const invalid_argument& e)\n{\n    @EQ("Cena musi byc dodatnia", string(e.what()));\n}'], ['Dodaj_StanPoWyjatku', 'try\n{\n    z.dodaj(-1);\n}\ncatch (const invalid_argument&)\n{\n}\n@EQ(0, z.liczbaPozycji());']]), [[2, 0], [1, 1], [0, 2], [1, 0]], T('Komunikat się zgadza, a nieudane dodanie nie zmienia liczby pozycji.', 'The message matches, and a failed add does not change the item count.')),
        TESTS(3, T('Napisz testy granicy darmowej dostawy: 199 zł → 214 zł i 200 zł → 200 zł (nazwy według konwencji).', 'Write free-delivery boundary tests: 199 zł → 214 zł and 200 zł → 200 zł (convention names).'), { 'Zamowienie.h': ZAM }, 'ZamowienieTest.cpp', UT('ZamowienieTest', [['DoZaplaty_199_ZDostawa', '\n'], ['DoZaplaty_200_BezDostawy', '\n']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          UT('ZamowienieTest', [['DoZaplaty_199_ZDostawa', 'z.dodaj(199);\n@EQ(214, z.doZaplaty());'], ['DoZaplaty_200_BezDostawy', 'z.dodaj(200);\n@EQ(200, z.doZaplaty());']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          [[T('próg &gt; 200', 'threshold &gt; 200'), 'suma >= 200 ?', 'suma > 200 ?'], [T('próg &gt;= 199', 'threshold &gt;= 199'), 'suma >= 200 ?', 'suma >= 199 ?'], [T('dostawa zawsze', 'delivery always'), 'return suma >= 200 ? suma : suma + 15;', 'return suma + 15;']],
          T('199 i 200 – para wartości brzegowych progu dostawy.', '199 and 200 – the boundary pair of the delivery threshold.'), { min: 2 }),
        QZ(3, T('Masz test, który jeszcze nie może przejść (funkcja nie jest gotowa). Co jest najlepsze na czas oddania dokumentacji?', 'You have a test that cannot pass yet (the feature is not ready). What is best for the documentation deadline?'), [T('Pominąć go – w raporcie widać pominięty test', 'Skip it – the report shows a skipped test'), T('Usunąć test', 'Delete the test'), T('Zmienić asercję, żeby przeszła', 'Change the assertion so it passes'), T('Zakomentować cały plik', 'Comment out the whole file')], T('Uczciwa dokumentacja: widać, co jeszcze nie działa.', 'Honest documentation: you can see what does not work yet.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Zamowienie</code> metodę <code>int najdrozsza() const</code> – najwyższa cena (0 dla pustego zamówienia).', 'The tests are ready. Add <code>int najdrozsza() const</code> to the <code>Zamowienie</code> class – the highest price (0 for an empty order).'), { 'ZamowienieTest.cpp': UT('ZamowienieTest', [['Najdrozsza_Pusta_0', '@EQ(0, z.najdrozsza());'], ['Najdrozsza_Trzy_80', 'z.dodaj(30);\nz.dodaj(80);\nz.dodaj(50);\n@EQ(80, z.najdrozsza());']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)) }, 'Zamowienie.h', ZAM.replace('    // od 200 zl', '    // TODO: int najdrozsza() const\n\n    // od 200 zl'), ZAM.replace('    // od 200 zl', '    int najdrozsza() const\n    {\n        int m = 0;\n        for (int c : ceny)\n        {\n            if (c > m)\n            {\n                m = c;\n            }\n        }\n        return m;\n    }\n\n    // od 200 zl'), T('Pętla z maksimum startującym od 0 – ceny są dodatnie, więc 0 jest dobrym wynikiem dla pustego zamówienia.', 'A loop with a maximum starting at 0 – prices are positive, so 0 is a good result for an empty order.')),
      ],
    },
    {
      id: 'cpp-egzamin', title: T('Zadanie egzaminacyjne od A do Z', 'An exam task from A to Z'),
      theory: T(`<p>Typowe zadanie z części praktycznej INF.04: „Napisz aplikację konsolową … oraz testy jednostkowe dla metody …”. Kolejność pracy w Visual Studio:</p>
${TABLE(['krok', 'co robisz'], [['1. Projekt', 'Aplikacja konsoli C++; klasa z logiką w pliku .h, <code>main</code> z <code>cin</code>/<code>cout</code>'], ['2. Logika w klasie', 'metody liczące (bez <code>cin</code> i <code>cout</code>) – tylko je testujemy'], ['3. Projekt testów', F2('Dodaj → Nowy projekt → Projekt testu jednostkowego natywnego (CppUnitTest); <code>#include "../Kapi/Zamowienie.h"</code>', 'Dodaj → Nowy projekt → Google Test; <code>#include "../Kapi/Zamowienie.h"</code>')], ['4. Przypadki', 'zwykłe, brzegowe, błędne dane (wyjątki) – po jednym zachowaniu na test'], ['5. Uruchomienie', 'Test → Uruchom wszystkie testy (<kbd>Ctrl+R, A</kbd>); czerwony przebieg → poprawka → zielony'], ['6. Dokumentacja', 'zrzut Eksploratora testów + tabela przypadków']])}
${PRE(ZAM)}
${PRE(MAINC(MAINZ, { hdrs: ['Zamowienie.h'] }))}
${EXAM('nie testuj funkcji <code>main</code> – testuj klasę z logiką. Jeśli logika jest w <code>main</code>, najpierw wydziel ją do osobnej funkcji albo klasy.')}`,
      `<p>A typical INF.04 practical task: “Write a console application … and unit tests for the method …”. The order of work in Visual Studio:</p>
${TABLE(['step', 'what you do'], [['1. Project', 'C++ Console App; a logic class in a .h file, <code>main</code> with <code>cin</code>/<code>cout</code>'], ['2. Logic in a class', 'computing methods (no <code>cin</code> or <code>cout</code>) – only these are tested'], ['3. Test project', F2('Add → New Project → Native Unit Test Project (CppUnitTest); <code>#include "../Kapi/Zamowienie.h"</code>', 'Add → New Project → Google Test; <code>#include "../Kapi/Zamowienie.h"</code>')], ['4. Cases', 'ordinary, boundary, invalid data (exceptions) – one behaviour per test'], ['5. Running', 'Test → Run All Tests (<kbd>Ctrl+R, A</kbd>); a red run → fix → green'], ['6. Documentation', 'a Test Explorer screenshot + a case table']])}
${PRE(ZAM)}
${PRE(MAINC(MAINZ, { hdrs: ['Zamowienie.h'] }))}
${EXAM('do not test the <code>main</code> function – test the logic class. If the logic is in <code>main</code>, first extract it into a separate function or class.')}`),
      ex: [EX({ 'Zamowienie.h': ZAM, 'main.cpp': MAINC(MAINZ, { hdrs: ['Zamowienie.h'] }) }, T('Aplikacja konsolowa z danymi 2, 80, 70 – zmień je w placu zabaw.', 'The console app with the data 2, 80, 70 – change them in the playground.'), { main: 'main.cpp', stdin: '2\n80\n70\n' }), EX(ZMW([['Dodaj_DwaProdukty_Liczba2', 'z.dodaj(80);\nz.dodaj(70);\n@EQ(2, z.liczbaPozycji());'], ['DoZaplaty_150_ZDostawa165', 'z.dodaj(80);\nz.dodaj(70);\n@EQ(165, z.doZaplaty());'], ['DoZaplaty_200_BezDostawy', 'z.dodaj(200);\n@EQ(200, z.doZaplaty());'], ['Dodaj_Zero_Wyjatek', '@THROW(z.dodaj(0), invalid_argument);']]), T('Komplet testów: zwykły przypadek, próg, błędne dane.', 'A full test set: an ordinary case, the threshold, invalid data.'))],
      tasks: [
        QZ(1, T('Co testujesz w aplikacji konsolowej?', 'What do you test in a console app?'), [T('Metody klasy z logiką (np. doZaplaty)', 'The methods of the logic class (e.g. doZaplaty)'), 'main', 'cin >> n', 'cout << …'], T('Logika w osobnej klasie – test wywołuje jej metody z danymi i sprawdza wynik.', 'Logic in a separate class – the test calls its methods with data and checks the result.')),
        QZ(1, T('Jaki skrót w Visual Studio uruchamia wszystkie testy?', 'Which Visual Studio shortcut runs all tests?'), ['Ctrl+R, A', 'Ctrl+Shift+T', 'Shift+F10', 'Alt+F4'], T('<kbd>Ctrl+R, A</kbd> – Test → Uruchom wszystkie testy.', '<kbd>Ctrl+R, A</kbd> – Test → Run All Tests.')),
        QZ(1, T('Które trzy rodzaje przypadków powinien zawierać komplet testów?', 'Which three kinds of cases should a full test set contain?'), [T('Zwykłe, brzegowe i błędne dane', 'Ordinary, boundary and invalid data'), T('Tylko zwykłe', 'Only ordinary'), T('Tylko błędne', 'Only invalid'), T('Losowe', 'Random ones')], T('Każdy rodzaj wykrywa inne błędy.', 'Each kind catches different bugs.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę pozycji po dodaniu trzech produktów.', 'Complete the expected number of items after adding three products.'), ZMW([['Dodaj_Trzy_Liczba3', 'z.dodaj(10);\nz.dodaj(20);\nz.dodaj(30);\n@EQ(___, z.liczbaPozycji());']]), ['3'], T('Trzy wywołania <code>dodaj</code> = 3 pozycje.', 'Three <code>dodaj</code> calls = 3 items.')),
        FILL(1, T('Uzupełnij typ wyjątku dla ceny 0.', 'Complete the exception type for a price of 0.'), ZMW([['Dodaj_Zero_Wyjatek', '@THROW(z.dodaj(0), ___);']]), [['invalid_argument', 'std::invalid_argument', 'logic_error', 'std::logic_error', 'exception', 'std::exception']], T('<code>dodaj</code> rzuca <code>invalid_argument</code> dla ceny ≤ 0.', '<code>dodaj</code> throws <code>invalid_argument</code> for a price ≤ 0.')),
        OUT(2, { 'Zamowienie.h': ZAM, 'main.cpp': MAINC('Zamowienie z;\nvector<int> ceny = { 70, 70, 70 };\nfor (int c : ceny)\n{\n    z.dodaj(c);\n}\ncout << z.liczbaPozycji() << " " << z.doZaplaty() << endl;', { hdrs: ['Zamowienie.h'] }) }, ['3 210', '3 225', '2 210', '3 195'], T('70 + 70 + 70 = 210 ≥ 200 – dostawa gratis, 3 pozycje.', '70 + 70 + 70 = 210 ≥ 200 – free delivery, 3 items.'), { main: 'main.cpp' }),
        RES(2, ZMW([['Dodaj_Liczba', 'z.dodaj(5);\n@EQ(1, z.liczbaPozycji());'], ['DoZaplaty_5', 'z.dodaj(5);\n@EQ(20, z.doZaplaty());'], ['Dodaj_Ujemna', '@THROW(z.dodaj(-10), invalid_argument);'], ['DoZaplaty_Dwa100', 'z.dodaj(100);\nz.dodaj(100);\n@EQ(215, z.doZaplaty());']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Dwa razy po 100 = 200 – dostawa gratis, więc 200, nie 215.', 'Two times 100 = 200 – free delivery, so 200, not 215.')),
        WHICH(2, ZMW([['Pusta_0', '@EQ(0, z.doZaplaty());'], ['JednaZlotowka', 'z.dodaj(1);\n@EQ(16, z.doZaplaty());'], ['PoWyjatku', '@THROW(z.dodaj(0), invalid_argument);\n@EQ(15, z.doZaplaty());']]), ['PoWyjatku', 'JednaZlotowka', '—', 'Pusta_0, PoWyjatku'], T('Po odrzuconej cenie zamówienie nadal jest puste – 0 zł, nie 15.', 'After a rejected price the order is still empty – 0 zł, not 15.')),
        BUG(2, ZMW([['Pusta_0', '@EQ(0, z.doZaplaty());'], ['ZDostawa', 'z.dodaj(50);\n@EQ(65, z.doZaplaty());']], {}, ZAM.replace('        if (suma == 0)\n        {\n            return 0;\n        }\n', '        if (suma == 1)\n        {\n            return 0;\n        }\n')), 'if (suma == 1)', '        if (suma == 0)', T('Warunek pustego zamówienia porównuje z 1 zamiast z 0 – puste zamówienie płaci 15 zł dostawy.', 'The empty-order condition compares with 1 instead of 0 – an empty order pays 15 zł delivery.'), { noerr: true, file: 'Zamowienie.h' }),
        TESTS(2, T('Napisz testy <code>dodaj</code>: poprawna cena zwiększa liczbę pozycji, a cena ujemna rzuca wyjątek i nie zmienia liczby pozycji.', 'Write tests of <code>dodaj</code>: a valid price increases the item count, and a negative price throws and does not change the count.'), { 'Zamowienie.h': ZAM }, 'ZamowienieTest.cpp', UT('ZamowienieTest', [['Dodaj_Poprawna_Liczba1', '\n'], ['Dodaj_Ujemna_WyjatekIBezZmian', '\n']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          UT('ZamowienieTest', [['Dodaj_Poprawna_Liczba1', 'z.dodaj(30);\n@EQ(1, z.liczbaPozycji());'], ['Dodaj_Ujemna_WyjatekIBezZmian', '@THROW(z.dodaj(-3), invalid_argument);\n@EQ(0, z.liczbaPozycji());']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          [[T('dodaje przed sprawdzeniem', 'adds before checking'), '        if (cena <= 0)\n        {\n            throw std::invalid_argument("Cena musi byc dodatnia");\n        }\n        ceny.push_back(cena);', '        ceny.push_back(cena);\n        if (cena <= 0)\n        {\n            throw std::invalid_argument("Cena musi byc dodatnia");\n        }'], [T('brak walidacji', 'no validation'), '        if (cena <= 0)\n        {\n            throw std::invalid_argument("Cena musi byc dodatnia");\n        }\n', ''], [T('liczba pozycji o 1 za mało', 'the item count 1 too low'), 'return (int)ceny.size();', 'return (int)ceny.size() - 1;']],
          T('Sprawdź wyjątek <b>i</b> stan po nim (liczba pozycji 0) – to wykrywa dodawanie przed walidacją.', 'Check the exception <b>and</b> the state after it (0 items) – this catches adding before validating.'), { min: 2 }),
        IMPL(3, T('Napisz metody klasy <code>Zamowienie</code> (dodaj z walidacją, liczbaPozycji, doZaplaty) według testów.', 'Write the methods of the <code>Zamowienie</code> class (dodaj with validation, liczbaPozycji, doZaplaty) according to the tests.'), { 'ZamowienieTest.cpp': UT('ZamowienieTest', [['Pusta_0', '@EQ(0, z.doZaplaty());'], ['Dodaj_Dwa', 'z.dodaj(80);\nz.dodaj(70);\n@EQ(2, z.liczbaPozycji());'], ['Dostawa', 'z.dodaj(80);\nz.dodaj(70);\n@EQ(165, z.doZaplaty());'], ['Gratis', 'z.dodaj(200);\n@EQ(200, z.doZaplaty());'], ['Zero_Wyjatek', '@THROW(z.dodaj(0), invalid_argument);']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)) }, 'Zamowienie.h', HDR(c`class Zamowienie
{
    std::vector<int> ceny;

public:
    void dodaj(int cena)
    {
    }

    int liczbaPozycji() const
    {
        return 0;
    }

    int doZaplaty() const
    {
        return 0;
    }
};`, { inc: ['stdexcept', 'vector'] }), ZAM, T('Wektor cen; <code>dodaj</code> z wyjątkiem dla ceny ≤ 0; <code>liczbaPozycji</code> = <code>size()</code>; <code>doZaplaty</code> – suma, 0 dla pustego, dostawa poniżej 200.', 'A vector of prices; <code>dodaj</code> with an exception for price ≤ 0; <code>liczbaPozycji</code> = <code>size()</code>; <code>doZaplaty</code> – the sum, 0 for empty, delivery below 200.')),
        TESTS(3, T('Napisz komplet testów <code>Zamowienie</code>: zwykły przypadek z dostawą, próg 200 zł, puste zamówienie i błędna cena.', 'Write a full set of <code>Zamowienie</code> tests: an ordinary case with delivery, the 200 zł threshold, an empty order and an invalid price.'), { 'Zamowienie.h': ZAM }, 'ZamowienieTest.cpp', UT('ZamowienieTest', [['DoZaplaty_150_ZDostawa', '\n']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          UT('ZamowienieTest', [['DoZaplaty_150_ZDostawa', 'z.dodaj(150);\n@EQ(165, z.doZaplaty());'], ['DoZaplaty_200_BezDostawy', 'z.dodaj(200);\n@EQ(200, z.doZaplaty());'], ['DoZaplaty_Pusta_0', '@EQ(0, z.doZaplaty());'], ['Dodaj_Zero_Wyjatek', '@THROW(z.dodaj(0), invalid_argument);']], Object.assign({ hdrs: ['Zamowienie.h'], std: true }, Z_FIX)),
          [[T('próg &gt; 200', 'threshold &gt; 200'), 'suma >= 200 ?', 'suma > 200 ?'], [T('pusta płaci dostawę', 'empty pays delivery'), '        if (suma == 0)\n        {\n            return 0;\n        }\n', ''], [T('cena 0 przyjmowana', 'price 0 accepted'), 'if (cena <= 0)', 'if (cena < 0)'], [T('dostawa 20 zł', '20 zł delivery'), 'suma + 15;', 'suma + 20;']],
          T('Cztery testy – po jednym na każdą regułę zadania. Każdy mutant łamie dokładnie jedną z nich.', 'Four tests – one per rule of the task. Each mutant breaks exactly one of them.'), { min: 4 }),
        RES(3, ZMW([['Seria_PoBledzie', 'z.dodaj(100);\nz.dodaj(50);\ntry\n{\n    z.dodaj(-20);\n}\ncatch (const invalid_argument&)\n{\n}\nz.dodaj(60);\n@EQ(210, z.doZaplaty());\n@EQ(3, z.liczbaPozycji());'], ['NowyObiekt', '@EQ(0, z.liczbaPozycji());']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Odrzucona cena nie trafia do zamówienia: 100 + 50 + 60 = 210 (bez dostawy), 3 pozycje. Każdy test dostaje nowy obiekt z – drugi zaczyna od pustego zamówienia.', 'A rejected price does not get into the order: 100 + 50 + 60 = 210 (no delivery), 3 items. Each test gets a new z object – the second starts from an empty order.')),
        QZ(3, T('Logika obliczeń jest w <code>main</code> razem z <code>cin</code>. Co zrobić przed pisaniem testów?', 'The calculation logic is in <code>main</code> together with <code>cin</code>. What should you do before writing tests?'), [T('Wydzielić obliczenia do funkcji z parametrami i wynikiem', 'Extract the calculations into a function with parameters and a result'), T('Testować main', 'Test main'), T('Podawać dane testowe z klawiatury', 'Type the test data on the keyboard'), T('Nic – nie da się testować', 'Nothing – it cannot be tested')], T('Funkcja bez wejścia/wyjścia konsoli jest łatwa do wywołania w teście.', 'A function without console input/output is easy to call in a test.')),
      ],
    },
  ],
});
