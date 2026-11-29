// Dział 14: Testy parametryzowane – CppUnitTest: tabela danych i pętla w jednym teście; GoogleTest: TEST_P, INSTANTIATE_TEST_SUITE_P, Values
const LICZ_P = HDR(c`class Liczby
{
public:
    static bool czyParzysta(int n)
    {
        return n % 2 == 0;
    }

    static int bezwzgledna(int n)
    {
        return n < 0 ? -n : n;
    }

    // podzielne przez 3 -> "Fizz", przez 5 -> "Buzz", przez oba -> "FizzBuzz", inaczej sama liczba
    static std::string fizzBuzz(int n)
    {
        if (n % 15 == 0)
        {
            return "FizzBuzz";
        }
        if (n % 3 == 0)
        {
            return "Fizz";
        }
        if (n % 5 == 0)
        {
            return "Buzz";
        }
        return std::to_string(n);
    }
};`);
const BILET_P = HDR(c`class Bilet
{
public:
    // dzieci do 12 lat: 15 zł, młodzież 13-17 i seniorzy 65+: 20 zł, pozostali: 28 zł
    static int cena(int wiek)
    {
        if (wiek < 0)
        {
            throw std::invalid_argument("Wiek ujemny");
        }
        if (wiek <= 12)
        {
            return 15;
        }
        if (wiek <= 17)
        {
            return 20;
        }
        if (wiek >= 65)
        {
            return 20;
        }
        return 28;
    }
};`, { inc: ['stdexcept'] });
const LZP = (tests, o, src) => ({ 'Liczby.h': src || LICZ_P, 'LiczbyTest.cpp': UT('LiczbyTest', tests, Object.assign({ hdrs: ['Liczby.h'], std: true }, o)) });
const BLP = (tests, o, src) => ({ 'Bilet.h': src || BILET_P, 'BiletTest.cpp': UT('BiletTest', tests, Object.assign({ hdrs: ['Bilet.h'], std: true }, o)) });
// komunikat z numerem przypadku (x – wartość z tabeli)
const XM = F2('(L"x = " + to_wstring(x)).c_str()', '"x = " << x');
// test z jedną wartością na przypadek: CppUnitTest – pętla po wektorze, GoogleTest – TEST_P + Values
function P1(fix, name, typ, vals, body) {
  const b = asr(body.replace(/\bXM\b/g, XM));
  if (GTEST) return `class ${fix} : public ::testing::TestWithParam<${typ}>\n{\n};\n\nTEST_P(${fix}, ${name})\n{\n    ${typ} x = GetParam();\n${ind(b, 4)}\n}\n\nINSTANTIATE_TEST_SUITE_P(Przypadki, ${fix}, ::testing::Values(${vals.join(', ')}));`;
  return `TEST_METHOD(${name})\n{\n    vector<${typ}> dane = { ${vals.join(', ')} };\n    for (${typ} x : dane)\n    {\n${ind(b, 8)}\n    }\n}`;
}
// test z parą (wejście, oczekiwane): CppUnitTest – vector<pair>, GoogleTest – tuple + make_tuple
function P2(fix, name, tys, rows, body) {
  const [ta, tb] = tys; const b = asr(body.replace(/\bXM\b/g, XM));
  if (GTEST) return `class ${fix} : public ::testing::TestWithParam<tuple<${ta}, ${tb}>>\n{\n};\n\nTEST_P(${fix}, ${name})\n{\n    ${ta} x = get<0>(GetParam());\n    ${tb} oczekiwane = get<1>(GetParam());\n${ind(b, 4)}\n}\n\nINSTANTIATE_TEST_SUITE_P(Przypadki, ${fix}, ::testing::Values(\n${rows.map(r => `    make_tuple(${r[0]}, ${r[1]})`).join(',\n')}));`;
  return `TEST_METHOD(${name})\n{\n    vector<pair<${ta}, ${tb}>> dane = {\n${rows.map(r => `        { ${r[0]}, ${r[1]} }`).join(',\n')}\n    };\n    for (const auto& p : dane)\n    {\n        ${ta} x = p.first;\n        ${tb} oczekiwane = p.second;\n${ind(b, 8)}\n    }\n}`;
}
// nazwy przypadków GoogleTest: Nazwa/0, Nazwa/1, …
const GN = (name, ...ix) => ix.map(i => `${name}/${i}`).join(', ');
const PARZ = (vals, name = 'CzyParzysta_Parzyste') => P1('ParzysteTest', name, 'int', vals, '@TRUEM(Liczby::czyParzysta(x), XM);');
const BEZW = rows => P2('BezwzglednaTest', 'Bezwzgledna', ['int', 'int'], rows, '@EQM(oczekiwane, Liczby::bezwzgledna(x), XM);');
const FIZZ = rows => P2('FizzBuzzTest', 'FizzBuzz', ['int', 'string'], rows, '@EQM(oczekiwane, Liczby::fizzBuzz(x), XM);');
const CENA = (rows, name = 'Cena') => P2('CenaTest', name, ['int', 'int'], rows, '@EQM(oczekiwane, Bilet::cena(x), XM);');

CH({
  id: 'parametryzowane',
  icon: { strazak: '📋', fotograf: '🖼️', nauczyciel: '🧾' },
  name: { neutral: T('Testy parametryzowane', 'Parameterized tests'), strazak: T('Lista kontrolna sprzętu', 'Equipment checklist'), fotograf: T('Seria ujęć', 'A series of shots'), nauczyciel: T('Tabela odpowiedzi', 'The answer table') },
  topic: T(F2('tabela danych i pętla w jednym TEST_METHOD, komunikat z numerem przypadku (to_wstring), pary wejście → oczekiwane, projekt tabeli przypadków (klasy równoważności i granice)', 'TEST_P, TestWithParam, GetParam, INSTANTIATE_TEST_SUITE_P i ::testing::Values, krotki tuple (make_tuple, get), nazwy przypadków Nazwa/0, projekt tabeli przypadków (klasy równoważności i granice)'), F2('a data table and a loop in one TEST_METHOD, a message with the case (to_wstring), input → expected pairs, designing a case table (equivalence classes and boundaries)', 'TEST_P, TestWithParam, GetParam, INSTANTIATE_TEST_SUITE_P and ::testing::Values, tuples (make_tuple, get), case names Name/0, designing a case table (equivalence classes and boundaries)')),
  outcomes: T('Zamienia wiele podobnych testów na jeden test z czytelną tabelą danych i dobiera przypadki tak, by pokryć każdą klasę i każdą granicę.', 'Turns many similar tests into one test with a readable data table and picks cases to cover every class and every boundary.'),
  lessons: [
    {
      id: 'cpp-wartosci', title: T(F2('Wiele wartości w jednym teście', 'TEST_P i ::testing::Values'), F2('Many values in one test', 'TEST_P and ::testing::Values')),
      theory: T(GTEST ? `<p>Gdy ten sam test chcesz uruchomić dla wielu wartości, zamiast kopiować go użyj <b>testu parametryzowanego</b>: klasa pochodna <code>::testing::TestWithParam&lt;T&gt;</code>, test <code>TEST_P</code> odczytuje wartość przez <code>GetParam()</code>, a <code>INSTANTIATE_TEST_SUITE_P</code> podaje listę wartości.</p>
${PRE(UT('LiczbyTest', [PARZ(['0', '2', '-4', '100'])], { hdrs: ['Liczby.h'], std: true }))}
<p>Każda wartość to <b>osobny test</b> w Eksploratorze testów: <code>Przypadki/ParzysteTest.CzyParzysta_Parzyste/0</code>, <code>…/1</code>, <code>…/2</code>… Gdy jeden jest czerwony, pozostałe i tak się wykonują.</p>
${TIP('Pierwszy argument INSTANTIATE_TEST_SUITE_P (tu <code>Przypadki</code>) to przedrostek nazw – ten sam TEST_P można uruchomić z kilkoma zestawami danych.')}`
      : `<p>CppUnitTest nie ma wbudowanych testów parametryzowanych. Wiele wartości sprawdzamy w <b>jednym teście</b>: tabela danych (<code>vector</code>) i pętla. Do asercji dodajemy <b>komunikat z wartością</b> – inaczej nie wiadomo, który przypadek zawiódł.</p>
${PRE(UT('LiczbyTest', [PARZ(['0', '2', '-4', '100'])], { hdrs: ['Liczby.h'], std: true }))}
<p>Komunikat w CppUnitTest to napis szeroki (<code>const wchar_t*</code>): <code>(L"x = " + to_wstring(x)).c_str()</code>.</p>
${TIP('Asercja przerywa test przy pierwszym błędzie – <b>kolejne przypadki z tabeli nie są już sprawdzane</b>. W Eksploratorze testów widać jeden test, a w komunikacie – który przypadek zawiódł.')}`,
      GTEST ? `<p>When you want to run the same test for many values, instead of copying it use a <b>parameterized test</b>: a class derived from <code>::testing::TestWithParam&lt;T&gt;</code>, a <code>TEST_P</code> test reads the value with <code>GetParam()</code>, and <code>INSTANTIATE_TEST_SUITE_P</code> gives the list of values.</p>
${PRE(UT('LiczbyTest', [PARZ(['0', '2', '-4', '100'])], { hdrs: ['Liczby.h'], std: true }))}
<p>Each value is a <b>separate test</b> in Test Explorer: <code>Przypadki/ParzysteTest.CzyParzysta_Parzyste/0</code>, <code>…/1</code>, <code>…/2</code>… When one is red, the others still run.</p>
${TIP('The first argument of INSTANTIATE_TEST_SUITE_P (here <code>Przypadki</code>) is the name prefix – the same TEST_P can run with several data sets.')}`
      : `<p>CppUnitTest has no built-in parameterized tests. We check many values in <b>one test</b>: a data table (<code>vector</code>) and a loop. We add a <b>message with the value</b> to the assertion – otherwise you do not know which case failed.</p>
${PRE(UT('LiczbyTest', [PARZ(['0', '2', '-4', '100'])], { hdrs: ['Liczby.h'], std: true }))}
<p>A message in CppUnitTest is a wide string (<code>const wchar_t*</code>): <code>(L"x = " + to_wstring(x)).c_str()</code>.</p>
${TIP('An assertion stops the test at the first failure – <b>the next cases in the table are no longer checked</b>. Test Explorer shows one test, and the message tells which case failed.')}`),
      ex: [EX(LZP([PARZ(['0', '2', '-4', '100']), P1('NieparzysteTest', 'CzyParzysta_Nieparzyste', 'int', ['1', '-3', '99'], '@FALSEM(Liczby::czyParzysta(x), XM);')]), T('Dwa zestawy danych: liczby parzyste i nieparzyste (także ujemne).', 'Two data sets: even and odd numbers (negative ones too).'))],
      tasks: [
        QZ(1, T('Po co testy parametryzowane (tabela danych)?', 'What are parameterized tests (a data table) for?'), [T('Żeby sprawdzić tę samą regułę dla wielu wartości bez kopiowania testu', 'To check the same rule for many values without copying the test'), T('Żeby testy działały szybciej', 'To make tests run faster'), T('Żeby nie pisać asercji', 'To avoid writing assertions'), T('Żeby testować tylko jedną wartość', 'To test only one value')], T('Jedna asercja, wiele przypadków – mniej kodu i łatwiej dopisać nowy przypadek.', 'One assertion, many cases – less code and easier to add a new case.')),
        QZ(1, GTEST ? T('Skąd test <code>TEST_P</code> bierze bieżącą wartość?', 'Where does a <code>TEST_P</code> test get the current value from?') : T('Dlaczego w asercji w pętli dodajemy komunikat z wartością <code>x</code>?', 'Why do we add a message with the value <code>x</code> to the assertion in the loop?'), GTEST ? [T('Z GetParam()', 'From GetParam()'), T('Z argumentu funkcji testu', 'From the test function argument'), T('Ze zmiennej globalnej', 'From a global variable'), T('Z SetUp()', 'From SetUp()')] : [T('Żeby wiedzieć, który przypadek z tabeli zawiódł', 'To know which case in the table failed'), T('Bo bez komunikatu kod się nie skompiluje', 'Because without a message the code does not compile'), T('Żeby test był szybszy', 'To make the test faster'), T('Żeby pętla się nie zatrzymała', 'So the loop does not stop')], GTEST ? T('<code>GetParam()</code> zwraca wartość z listy <code>::testing::Values(…)</code> dla bieżącego przypadku.', '<code>GetParam()</code> returns the value from the <code>::testing::Values(…)</code> list for the current case.') : T('W Eksploratorze testów widać tylko jeden test – komunikat mówi, dla jakiego x nie przeszedł.', 'Test Explorer shows only one test – the message says for which x it failed.')),
        RES(1, LZP([PARZ(['0', '2', '4']), P1('NieparzysteTest', 'CzyParzysta_Nieparzyste', 'int', ['1', '3', '6'], '@FALSEM(Liczby::czyParzysta(x), XM);')]), F2([[1, 1], [2, 0], [0, 2], [1, 0]], [[5, 1], [6, 0], [4, 2], [3, 3]]), T(F2('6 jest parzyste – drugi test (cała tabela) jest czerwony.', '6 jest parzyste – czerwony jest tylko jeden przypadek z sześciu.'), F2('6 is even – the second test (the whole table) is red.', '6 is even – only one case out of six is red.'))),
        FILL(1, T('Uzupełnij wartość tak, by wszystkie przypadki były zielone.', 'Complete the value so all cases are green.'), LZP([PARZ(['0', '___', '-8'])]), [['2', '4', '6', '8', '10', '-2', '-4', '-6', '12', '20', '100']], T('Dowolna liczba parzysta.', 'Any even number.')),
        NUM(1, LZP([PARZ(['0', '2', '4', '6', '8'])]), F2(['1', '5', '0', '2'], ['5', '1', '6', '4']), T(F2('Pętla to wciąż jeden TEST_METHOD – Eksplorator testów pokaże 1 test.', 'Każda wartość z Values to osobny test: 5.'), F2('The loop is still one TEST_METHOD – Test Explorer shows 1 test.', 'Each value from Values is a separate test: 5.'))),
        BUG(2, LZP([PARZ(['0', '2', '-4'])], {}, LICZ_P.replace('return n % 2 == 0;', 'return n % 2 == 0 && n > 0;')), 'n % 2 == 0 && n > 0', '        return n % 2 == 0;', T('Dodatkowy warunek <code>n &gt; 0</code> odrzuca 0 i liczby ujemne.', 'The extra condition <code>n &gt; 0</code> rejects 0 and negative numbers.'), { noerr: true, file: 'Liczby.h' }),
        TESTS(2, T('Napisz test parametryzowany <code>czyParzysta</code> dla liczb parzystych, który obejmie 0 i liczbę ujemną.', 'Write a parameterized test of <code>czyParzysta</code> for even numbers that includes 0 and a negative number.'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [PARZ(['2'])], { hdrs: ['Liczby.h'], std: true }),
          UT('LiczbyTest', [PARZ(['0', '2', '-4', '10'])], { hdrs: ['Liczby.h'], std: true }),
          [[T('zero nie jest parzyste', 'zero is not even'), 'return n % 2 == 0;', 'return n != 0 && n % 2 == 0;'], [T('ujemne nie są parzyste', 'negatives are not even'), 'return n % 2 == 0;', 'return n >= 0 && n % 2 == 0;'], [T('zawsze false', 'always false'), 'return n % 2 == 0;', 'return false;']],
          T('W tabeli: 0, jakaś dodatnia i jakaś ujemna liczba parzysta.', 'In the table: 0, some positive and some negative even number.'), { need: [['-\\d', 'Dodaj liczbę ujemną.', 'Add a negative number.']] }),
        WHICH(2, LZP([P1('NieparzysteTest', 'Nieparzyste', 'int', ['1', '-1', '7', '-8'], '@FALSEM(Liczby::czyParzysta(x), XM);')]), F2(['Nieparzyste', '—', 'Nieparzyste/3', 'Nieparzyste/1, Nieparzyste/3'], [GN('Nieparzyste', 3), '—', GN('Nieparzyste', 1, 3), GN('Nieparzyste', 1)]), T('−8 jest parzyste. W C++ <code>-1 % 2</code> to −1 (nie 0), więc −1 poprawnie jest nieparzyste.', '−8 is even. In C++ <code>-1 % 2</code> is −1 (not 0), so −1 is correctly odd.')),
        FILL(2, GTEST ? T('Uzupełnij odczyt bieżącej wartości w TEST_P.', 'Complete reading the current value in TEST_P.') : T('Uzupełnij typ elementów tabeli danych.', 'Complete the type of the data table elements.'), GTEST ? LZP([PARZ(['0', '2']).replace('int x = GetParam();', 'int x = ___;')]) : LZP([PARZ(['0', '2']).replace('vector<int> dane', 'vector<___> dane')]), GTEST ? ['GetParam()'] : ['int'], GTEST ? T('<code>GetParam()</code> – wartość bieżącego przypadku.', '<code>GetParam()</code> – the value of the current case.') : T('Tabela liczb całkowitych: <code>vector&lt;int&gt;</code>.', 'A table of integers: <code>vector&lt;int&gt;</code>.')),
        QZ(2, GTEST ? T('Lista <code>Values(0, 2, 5, 8)</code>, przypadek 5 jest czerwony. Co z przypadkiem 8?', 'The list <code>Values(0, 2, 5, 8)</code>, the case 5 is red. What about the case 8?') : T('Tabela <code>{ 0, 2, 5, 8 }</code>, przypadek 5 jest zły. Co z przypadkiem 8?', 'The table <code>{ 0, 2, 5, 8 }</code>, the case 5 is bad. What about the case 8?'), GTEST ? [T('Wykona się normalnie – każdy przypadek to osobny test', 'It runs normally – each case is a separate test'), T('Nie wykona się', 'It does not run'), T('Też będzie czerwony', 'It is red too'), T('Zostanie pominięty', 'It is skipped')] : [T('Nie zostanie sprawdzony – asercja przerwała test na 5', 'It is not checked – the assertion stopped the test at 5'), T('Zostanie sprawdzony po 5', 'It is checked after 5'), T('Będzie osobnym testem', 'It is a separate test'), T('Też będzie czerwony', 'It is red too')], GTEST ? T('To przewaga TEST_P nad pętlą: widać wszystkie wyniki naraz.', 'That is the advantage of TEST_P over a loop: you see all results at once.') : T('Dlatego po poprawce warto uruchomić test ponownie – mogą się ujawnić kolejne błędy.', 'That is why it is worth rerunning the test after a fix – further bugs may appear.')),
        TESTS(3, T('Napisz test parametryzowany <code>bezwzgledna</code>, który wykryje wersję zwracającą <code>n</code> dla liczb ujemnych <b>parzystych</b> (<code>n % 2 == 0 ? n : …</code>).', 'Write a parameterized test of <code>bezwzgledna</code> that catches a version returning <code>n</code> for <b>even</b> negative numbers (<code>n % 2 == 0 ? n : …</code>).'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [BEZW([['0', '0']])], { hdrs: ['Liczby.h'], std: true }),
          UT('LiczbyTest', [BEZW([['0', '0'], ['5', '5'], ['-3', '3'], ['-4', '4']])], { hdrs: ['Liczby.h'], std: true }),
          [[T('ujemne parzyste bez zmiany', 'even negatives unchanged'), 'return n < 0 ? -n : n;', 'return n < 0 && n % 2 != 0 ? -n : n;']],
          T('Dodaj do tabeli parę z ujemną liczbą parzystą, np. (−4, 4).', 'Add a pair with an even negative number to the table, e.g. (−4, 4).')),
        RES(3, LZP([PARZ(['0', '-2']), BEZW([['-7', '7'], ['7', '7'], ['0', '1']])]), F2([[1, 1], [2, 0], [0, 2], [1, 0]], [[4, 1], [5, 0], [3, 2], [2, 3]]), T(F2('|0| = 0, a nie 1 – drugi test jest czerwony (przypadki -7 i 7 przeszły, 0 zawiódł).', '|0| = 0, a nie 1 – czerwony jest jeden przypadek.'), F2('|0| = 0, not 1 – the second test is red (the cases -7 and 7 passed, 0 failed).', '|0| = 0, not 1 – one case is red.'))),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Liczby</code> metodę <code>static int znak(int n)</code>: −1 dla ujemnych, 0 dla zera, 1 dla dodatnich.', 'The tests are ready. Add <code>static int znak(int n)</code> to the <code>Liczby</code> class: −1 for negatives, 0 for zero, 1 for positives.'), { 'LiczbyTest.cpp': UT('LiczbyTest', [P2('ZnakTest', 'Znak', ['int', 'int'], [['-50', '-1'], ['-1', '-1'], ['0', '0'], ['1', '1'], ['99', '1']], '@EQM(oczekiwane, Liczby::znak(x), XM);')], { hdrs: ['Liczby.h'], std: true }) }, 'Liczby.h', LICZ_P.replace('    // podzielne przez 3', '    // TODO: static int znak(int n)\n\n    // podzielne przez 3'), LICZ_P.replace('    // podzielne przez 3', '    static int znak(int n)\n    {\n        if (n < 0)\n        {\n            return -1;\n        }\n        if (n > 0)\n        {\n            return 1;\n        }\n        return 0;\n    }\n\n    // podzielne przez 3'), T('Dwa warunki: <code>n &lt; 0</code> → −1, <code>n &gt; 0</code> → 1, w pozostałych przypadkach 0.', 'Two conditions: <code>n &lt; 0</code> → −1, <code>n &gt; 0</code> → 1, otherwise 0.')),
      ],
    },
    {
      id: 'cpp-pary', title: T('Wejście i oczekiwany wynik', 'Input and the expected result'),
      theory: T(GTEST ? `<p>Gdy każdy przypadek ma <b>inny oczekiwany wynik</b>, parametrem jest para wartości – krotka <code>tuple&lt;int, string&gt;</code>. Wartości tworzymy przez <code>make_tuple</code>, a odczytujemy przez <code>get&lt;0&gt;</code> i <code>get&lt;1&gt;</code>.</p>
${PRE(LICZ_P)}
${PRE(UT('LiczbyTest', [FIZZ([['1', '"1"'], ['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }))}
${TIP('Zamiast krotki można użyć własnej struktury <code>struct Przypadek { int x; string oczekiwane; };</code> – wtedy warto dopisać jej <code>operator&lt;&lt;</code>, żeby gtest czytelnie wypisał przypadek.')}`
      : `<p>Gdy każdy przypadek ma <b>inny oczekiwany wynik</b>, tabela zawiera <b>pary</b>: wejście i oczekiwany wynik – <code>vector&lt;pair&lt;int, string&gt;&gt;</code>. W pętli odczytujemy <code>p.first</code> i <code>p.second</code>.</p>
${PRE(LICZ_P)}
${PRE(UT('LiczbyTest', [FIZZ([['1', '"1"'], ['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }))}
${TIP('Zamiast <code>pair</code> można użyć własnej struktury <code>struct Przypadek { int x; string oczekiwane; };</code> – nazwy pól są czytelniejsze niż first/second.')}`,
      GTEST ? `<p>When each case has <b>a different expected result</b>, the parameter is a pair of values – a <code>tuple&lt;int, string&gt;</code>. We create values with <code>make_tuple</code> and read them with <code>get&lt;0&gt;</code> and <code>get&lt;1&gt;</code>.</p>
${PRE(LICZ_P)}
${PRE(UT('LiczbyTest', [FIZZ([['1', '"1"'], ['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }))}
${TIP('Instead of a tuple you can use your own struct <code>struct Przypadek { int x; string oczekiwane; };</code> – then it is worth adding its <code>operator&lt;&lt;</code> so gtest prints the case readably.')}`
      : `<p>When each case has <b>a different expected result</b>, the table holds <b>pairs</b>: the input and the expected result – <code>vector&lt;pair&lt;int, string&gt;&gt;</code>. In the loop we read <code>p.first</code> and <code>p.second</code>.</p>
${PRE(LICZ_P)}
${PRE(UT('LiczbyTest', [FIZZ([['1', '"1"'], ['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }))}
${TIP('Instead of <code>pair</code> you can use your own struct <code>struct Przypadek { int x; string oczekiwane; };</code> – field names read better than first/second.')}`),
      ex: [EX(LZP([FIZZ([['1', '"1"'], ['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"'], ['30', '"FizzBuzz"']]), BEZW([['-7', '7'], ['0', '0'], ['7', '7']])]), T('Tabele par: FizzBuzz i wartość bezwzględna.', 'Tables of pairs: FizzBuzz and the absolute value.'))],
      tasks: [
        QZ(1, T('Co zawiera każdy wiersz tabeli „wejście → oczekiwane”?', 'What does each row of an “input → expected” table hold?'), [T('Dane wejściowe i wynik, jakiego oczekujemy', 'The input data and the result we expect'), T('Tylko dane wejściowe', 'Only the input data'), T('Nazwę testu', 'The test name'), T('Czas wykonania', 'The run time')], T('Jedna asercja porównuje oczekiwane z wynikiem dla każdego wiersza.', 'One assertion compares the expected value with the result for each row.')),
        QZ(1, T('Co zwróci <code>fizzBuzz(9)</code>?', 'What does <code>fizzBuzz(9)</code> return?'), ['"Fizz"', '"Buzz"', '"FizzBuzz"', '"9"'], T('9 dzieli się przez 3, ale nie przez 5.', '9 divides by 3 but not by 5.')),
        RES(1, LZP([FIZZ([['6', '"Fizz"'], ['10', '"Buzz"'], ['7', '"7"'], ['45', '"Fizz"']])]), F2([[0, 1], [1, 0], [0, 0], [1, 1]], [[3, 1], [4, 0], [2, 2], [1, 3]]), T(F2('45 dzieli się przez 15 → "FizzBuzz" – jedyny test (z całą tabelą) jest czerwony.', '45 dzieli się przez 15 → "FizzBuzz" – czerwony jest ostatni przypadek.'), F2('45 divides by 15 → "FizzBuzz" – the only test (with the whole table) is red.', '45 divides by 15 → "FizzBuzz" – the last case is red.'))),
        FILL(1, T('Uzupełnij oczekiwany wynik dla 20.', 'Complete the expected result for 20.'), LZP([FIZZ([['3', '"Fizz"'], ['20', '"___"']])]), ['Buzz'], T('20 dzieli się przez 5, ale nie przez 3.', '20 divides by 5 but not by 3.')),
        OUT(1, { 'Liczby.h': LICZ_P, 'main.cpp': MAINC('for (int n = 9; n <= 15; n += 3)\n{\n    cout << Liczby::fizzBuzz(n) << " ";\n}\ncout << endl;', { hdrs: ['Liczby.h'] }) }, ['Fizz Fizz FizzBuzz', 'Fizz 12 FizzBuzz', 'Fizz Buzz FizzBuzz', '9 12 FizzBuzz'], T('Pętla co 3: 9, 12 → Fizz; 15 → FizzBuzz.', 'A loop in steps of 3: 9, 12 → Fizz; 15 → FizzBuzz.'), { main: 'main.cpp' }),
        BUG(2, LZP([FIZZ([['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"']])], {}, LICZ_P.replace('if (n % 15 == 0)', 'if (n % 5 == 0 && n % 2 == 0)')), 'n % 5 == 0 && n % 2 == 0', '        if (n % 15 == 0)', T('Warunek FizzBuzz sprawdza podzielność przez 2 zamiast przez 3 – 15 daje "Buzz".', 'The FizzBuzz condition checks divisibility by 2 instead of 3 – 15 gives "Buzz".'), { noerr: true, file: 'Liczby.h' }),
        TESTS(2, T('Napisz test parametryzowany <code>fizzBuzz</code> z czterema przypadkami: zwykła liczba, Fizz, Buzz, FizzBuzz.', 'Write a parameterized test of <code>fizzBuzz</code> with four cases: an ordinary number, Fizz, Buzz, FizzBuzz.'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [FIZZ([['1', '"1"']])], { hdrs: ['Liczby.h'], std: true }),
          UT('LiczbyTest', [FIZZ([['1', '"1"'], ['3', '"Fizz"'], ['5', '"Buzz"'], ['15', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }),
          [[T('brak FizzBuzz', 'no FizzBuzz'), 'if (n % 15 == 0)\n        {\n            return "FizzBuzz";\n        }\n', ''], [T('Fizz dla 5', 'Fizz for 5'), 'if (n % 5 == 0)\n        {\n            return "Buzz";', 'if (n % 5 == 0)\n        {\n            return "Fizz";'], [T('Buzz zamiast Fizz', 'Buzz instead of Fizz'), 'return "Fizz";', 'return "Buzz";']],
          T('Po jednym wierszu na każdą gałąź funkcji: 1 → "1", 3 → "Fizz", 5 → "Buzz", 15 → "FizzBuzz".', 'One row per branch of the function: 1 → "1", 3 → "Fizz", 5 → "Buzz", 15 → "FizzBuzz".'), { min: 1 }),
        WHICH(2, LZP([BEZW([['-1', '1'], ['-100', '-100'], ['2', '2']])]), F2(['Bezwzgledna', '—', GN('Bezwzgledna', 1), 'Bezwzgledna, FizzBuzz'], [GN('Bezwzgledna', 1), '—', 'Bezwzgledna', GN('Bezwzgledna', 0, 1)]), T('|−100| = 100 – drugi wiersz ma zły oczekiwany wynik.', '|−100| = 100 – the second row has a wrong expected result.')),
        FILL(2, GTEST ? T('Uzupełnij odczyt oczekiwanego wyniku z krotki.', 'Complete reading the expected result from the tuple.') : T('Uzupełnij odczyt oczekiwanego wyniku z pary.', 'Complete reading the expected result from the pair.'), GTEST ? LZP([BEZW([['-2', '2'], ['3', '3']]).replace('int oczekiwane = get<1>(GetParam());', 'int oczekiwane = ___;')]) : LZP([BEZW([['-2', '2'], ['3', '3']]).replace('int oczekiwane = p.second;', 'int oczekiwane = ___;')]), GTEST ? [['get<1>(GetParam())', 'std::get<1>(GetParam())']] : ['p.second'], GTEST ? T('Druga pozycja krotki: <code>get&lt;1&gt;(GetParam())</code>.', 'The second item of the tuple: <code>get&lt;1&gt;(GetParam())</code>.') : T('Druga wartość pary: <code>p.second</code>.', 'The second value of the pair: <code>p.second</code>.')),
        QZ(2, T('Tabela FizzBuzz ma 20 wierszy, ale wszystkie to liczby podzielne przez 3 i nie przez 5. Co jest nie tak?', 'The FizzBuzz table has 20 rows, but all are numbers divisible by 3 and not by 5. What is wrong?'), [T('Testuje tylko jedną gałąź – brak przypadków Buzz, FizzBuzz i zwykłej liczby', 'It tests only one branch – no Buzz, FizzBuzz or ordinary number cases'), T('Za mało wierszy', 'Too few rows'), T('Nic', 'Nothing'), T('Za dużo asercji', 'Too many assertions')], T('Liczy się różnorodność przypadków, a nie ich liczba.', 'What counts is the variety of cases, not their number.')),
        TESTS(3, T('Napisz test parametryzowany, który wykryje <code>fizzBuzz</code> sprawdzające <code>n % 3</code> <b>przed</b> <code>n % 15</code> (FizzBuzz nigdy się nie pojawia).', 'Write a parameterized test that catches <code>fizzBuzz</code> checking <code>n % 3</code> <b>before</b> <code>n % 15</code> (FizzBuzz never appears).'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [FIZZ([['1', '"1"']])], { hdrs: ['Liczby.h'], std: true }),
          UT('LiczbyTest', [FIZZ([['15', '"FizzBuzz"'], ['30', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }),
          [[T('% 3 przed % 15', '% 3 before % 15'), 'if (n % 15 == 0)\n        {\n            return "FizzBuzz";\n        }\n        if (n % 3 == 0)\n        {\n            return "Fizz";\n        }', 'if (n % 3 == 0)\n        {\n            return "Fizz";\n        }\n        if (n % 15 == 0)\n        {\n            return "FizzBuzz";\n        }']],
          T('Wiersz z liczbą podzielną przez 15 (np. 15 → "FizzBuzz").', 'A row with a number divisible by 15 (e.g. 15 → "FizzBuzz").')),
        RES(3, LZP([FIZZ([['0', '"FizzBuzz"'], ['-3', '"Fizz"'], ['-7', '"-7"']])]), F2([[1, 0], [0, 1], [0, 0], [1, 1]], [[3, 0], [2, 1], [1, 2], [0, 3]]), T('0 dzieli się przez 15 → "FizzBuzz"; −3 % 3 == 0 → "Fizz"; to_string(−7) = "-7". Wszystko zielone.', '0 divides by 15 → "FizzBuzz"; −3 % 3 == 0 → "Fizz"; to_string(−7) = "-7". All green.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Liczby</code> metodę <code>static std::string slownie(int n)</code> dla 0–3: "zero", "jeden", "dwa", "trzy", a dla innych liczb "duzo".', 'The tests are ready. Add <code>static std::string slownie(int n)</code> to the <code>Liczby</code> class for 0–3: "zero", "jeden", "dwa", "trzy", and "duzo" for other numbers.'), { 'LiczbyTest.cpp': UT('LiczbyTest', [P2('SlownieTest', 'Slownie', ['int', 'string'], [['0', '"zero"'], ['1', '"jeden"'], ['2', '"dwa"'], ['3', '"trzy"'], ['4', '"duzo"'], ['-1', '"duzo"']], '@EQM(oczekiwane, Liczby::slownie(x), XM);')], { hdrs: ['Liczby.h'], std: true }) }, 'Liczby.h', LICZ_P.replace('    // podzielne przez 3', '    // TODO: static std::string slownie(int n)\n\n    // podzielne przez 3'), LICZ_P.replace('    // podzielne przez 3', '    static std::string slownie(int n)\n    {\n        switch (n)\n        {\n        case 0:\n            return "zero";\n        case 1:\n            return "jeden";\n        case 2:\n            return "dwa";\n        case 3:\n            return "trzy";\n        default:\n            return "duzo";\n        }\n    }\n\n    // podzielne przez 3'), T('<code>switch (n)</code> z czterema <code>case</code> i <code>default: return "duzo";</code> – albo tablica nazw i sprawdzenie zakresu.', '<code>switch (n)</code> with four <code>case</code>s and <code>default: return "duzo";</code> – or an array of names and a range check.')),
      ],
    },
    {
      id: 'cpp-tabela', title: T('Projekt tabeli przypadków', 'Designing a case table'),
      theory: T(`<p>Dobra tabela przypadków ma <b>po jednym wierszu z każdej klasy równoważności</b> i <b>wartości na granicach</b> między klasami. Dla ceny biletu:</p>
${PRE(BILET_P)}
${TABLE(['klasa', 'zakres', 'granice', 'cena'], [['błąd', 'wiek &lt; 0', '−1', 'invalid_argument'], ['dziecko', '0–12', '0, 12', '15'], ['młodzież', '13–17', '13, 17', '20'], ['dorosły', '18–64', '18, 64', '28'], ['senior', '65+', '65', '20']])}
${PRE(UT('BiletTest', [CENA([['0', '15'], ['12', '15'], ['13', '20'], ['17', '20'], ['18', '28'], ['64', '28'], ['65', '20']])], { hdrs: ['Bilet.h'], std: true }))}
${TIP('Wyjątek (wiek ujemny) testujemy osobnym testem – w tabeli „wejście → cena” nie ma dla niego miejsca.')}`,
      `<p>A good case table has <b>one row from each equivalence class</b> and <b>values on the boundaries</b> between classes. For the ticket price:</p>
${PRE(BILET_P)}
${TABLE(['class', 'range', 'boundaries', 'price'], [['error', 'age &lt; 0', '−1', 'invalid_argument'], ['child', '0–12', '0, 12', '15'], ['youth', '13–17', '13, 17', '20'], ['adult', '18–64', '18, 64', '28'], ['senior', '65+', '65', '20']])}
${PRE(UT('BiletTest', [CENA([['0', '15'], ['12', '15'], ['13', '20'], ['17', '20'], ['18', '28'], ['64', '28'], ['65', '20']])], { hdrs: ['Bilet.h'], std: true }))}
${TIP('The exception (a negative age) is tested in a separate test – there is no place for it in an “input → price” table.')}`),
      ex: [EX(BLP([CENA([['0', '15'], ['12', '15'], ['13', '20'], ['17', '20'], ['18', '28'], ['64', '28'], ['65', '20']]), ['Cena_WiekUjemny_Rzuca', '@THROW(Bilet::cena(-1), invalid_argument);']]), T('Wszystkie klasy i granice w tabeli, wyjątek osobno.', 'All classes and boundaries in the table, the exception separately.'))],
      tasks: [
        QZ(1, T('Ile klas równoważności (z wyjątkiem) ma funkcja <code>cena</code>?', 'How many equivalence classes (including the exception) does <code>cena</code> have?'), ['5', '4', '3', '7'], T('Błąd, dziecko, młodzież, dorosły, senior.', 'Error, child, youth, adult, senior.')),
        QZ(1, T('Która para to granica między młodzieżą a dorosłymi?', 'Which pair is the boundary between youth and adults?'), ['17 i 18', '12 i 13', '64 i 65', '18 i 19'], T('17 → 20 zł, 18 → 28 zł.', '17 → 20 zł, 18 → 28 zł.')),
        RES(1, BLP([CENA([['5', '15'], ['15', '20'], ['30', '28'], ['70', '28']])]), F2([[0, 1], [1, 0], [0, 0], [1, 1]], [[3, 1], [4, 0], [2, 2], [1, 3]]), T('Senior (70 lat) płaci 20, a nie 28.', 'A senior (70) pays 20, not 28.')),
        FILL(1, T('Uzupełnij cenę na granicy 65 lat.', 'Complete the price at the 65 boundary.'), BLP([CENA([['64', '28'], ['65', '___']])]), ['20'], T('Od 65 lat – bilet seniora za 20 zł.', 'From 65 – a senior ticket for 20 zł.')),
        OUT(1, { 'Bilet.h': BILET_P, 'main.cpp': MAINC('vector<int> wieki = { 12, 13, 64, 65 };\nfor (int w : wieki)\n{\n    cout << Bilet::cena(w) << " ";\n}\ncout << endl;', { hdrs: ['Bilet.h'] }) }, ['15 20 28 20', '15 15 28 28', '15 20 20 20', '20 20 28 20'], T('Cztery wartości po obu stronach dwóch granic.', 'Four values on both sides of two boundaries.'), { main: 'main.cpp' }),
        BUG(2, BLP([CENA([['12', '15'], ['13', '20']])], {}, BILET_P.replace('if (wiek <= 12)', 'if (wiek < 12)')), 'if (wiek < 12)', '        if (wiek <= 12)', T('Granica przesunięta o 1: dwunastolatek płaci 20 zamiast 15.', 'The boundary is shifted by 1: a twelve-year-old pays 20 instead of 15.'), { noerr: true, file: 'Bilet.h' }),
        TESTS(2, T('Napisz tabelę przypadków <code>cena</code> z wartościami na obu granicach przedziału młodzieży (12/13 i 17/18).', 'Write a <code>cena</code> case table with values on both boundaries of the youth range (12/13 and 17/18).'), { 'Bilet.h': BILET_P }, 'BiletTest.cpp', UT('BiletTest', [CENA([['0', '15']])], { hdrs: ['Bilet.h'], std: true }),
          UT('BiletTest', [CENA([['12', '15'], ['13', '20'], ['17', '20'], ['18', '28']])], { hdrs: ['Bilet.h'], std: true }),
          [[T('dziecko do 11', 'child up to 11'), 'if (wiek <= 12)', 'if (wiek < 12)'], [T('dziecko do 13', 'child up to 13'), 'if (wiek <= 12)', 'if (wiek <= 13)'], [T('młodzież do 16', 'youth up to 16'), 'if (wiek <= 17)', 'if (wiek < 17)'], [T('młodzież do 18', 'youth up to 18'), 'if (wiek <= 17)', 'if (wiek <= 18)']],
          T('Cztery wiersze: 12, 13, 17, 18 – po obu stronach każdej granicy.', 'Four rows: 12, 13, 17, 18 – on both sides of each boundary.'), { min: 1 }),
        WHICH(2, BLP([CENA([['0', '15'], ['18', '20'], ['100', '20']], 'Cena')]), F2(['Cena', '—', GN('Cena', 1), GN('Cena', 0, 1)], [GN('Cena', 1), '—', 'Cena', GN('Cena', 1, 2)]), T('18 lat to już dorosły – 28 zł, nie 20.', 'At 18 you are an adult – 28 zł, not 20.')),
        FILL(2, T('Uzupełnij typ wyjątku w osobnym teście.', 'Complete the exception type in the separate test.'), BLP([['Cena_WiekUjemny', '@THROW(Bilet::cena(-5), ___);']]), [['invalid_argument', 'std::invalid_argument', 'logic_error', 'std::logic_error', 'exception', 'std::exception']], T('Wiek ujemny → <code>invalid_argument</code>.', 'A negative age → <code>invalid_argument</code>.')),
        QZ(2, T('Tabela ma wiersze 5, 15, 30, 70. Czego brakuje najbardziej?', 'The table has rows 5, 15, 30, 70. What is missing most?'), [T('Wartości na granicach (12/13, 17/18, 64/65)', 'Values on the boundaries (12/13, 17/18, 64/65)'), T('Więcej wartości w środku przedziałów', 'More values in the middle of the ranges'), T('Niczego', 'Nothing'), T('Wartości ujemnych w tabeli', 'Negative values in the table')], T('Każda klasa jest pokryta, ale błędy „o jeden” na granicach przejdą niezauważone.', 'Every class is covered, but off-by-one errors on the boundaries go unnoticed.')),
        TESTS(3, T('Napisz tabelę przypadków, która wykryje błąd granicy seniora (<code>wiek &gt; 65</code> zamiast <code>&gt;= 65</code>) i granicy dorosłego (<code>wiek &gt;= 64</code>).', 'Write a case table that catches a senior boundary bug (<code>wiek &gt; 65</code> instead of <code>&gt;= 65</code>) and an adult boundary bug (<code>wiek &gt;= 64</code>).'), { 'Bilet.h': BILET_P }, 'BiletTest.cpp', UT('BiletTest', [CENA([['30', '28']])], { hdrs: ['Bilet.h'], std: true }),
          UT('BiletTest', [CENA([['64', '28'], ['65', '20']])], { hdrs: ['Bilet.h'], std: true }),
          [[T('senior od 66', 'senior from 66'), 'if (wiek >= 65)', 'if (wiek > 65)'], [T('senior od 64', 'senior from 64'), 'if (wiek >= 65)', 'if (wiek >= 64)']],
          T('Dwa wiersze: 64 → 28 i 65 → 20.', 'Two rows: 64 → 28 and 65 → 20.')),
        RES(3, BLP([CENA([['0', '15'], ['17', '20'], ['65', '20'], ['200', '20']]), ['Cena_Minus1', '@THROW(Bilet::cena(-1), invalid_argument);']]), F2([[2, 0], [1, 1], [0, 2], [1, 0]], [[5, 0], [4, 1], [3, 2], [2, 3]]), T('Wszystko zielone – funkcja nie ma górnego limitu wieku (200 → 20), co pokazuje, że tabela może ujawnić brak walidacji.', 'All green – the function has no upper age limit (200 → 20), which shows a table can reveal missing validation.')),
        QZ(3, T('Tabela ma 7 wierszy, a funkcja jest błędna dla wierszy 2 i 5. Co pokaże uruchomienie testów?', 'The table has 7 rows and the function is wrong for rows 2 and 5. What does running the tests show?'), F2([T('Jeden czerwony test z komunikatem o wierszu 2 – wiersz 5 nie zostanie sprawdzony', 'One red test with a message about row 2 – row 5 is not checked'), T('Dwa czerwone testy', 'Two red tests'), T('Siedem czerwonych testów', 'Seven red tests'), T('Jeden czerwony test z komunikatem o obu wierszach', 'One red test with a message about both rows')], [T('Dwa czerwone przypadki (…/1 i …/4) i pięć zielonych', 'Two red cases (…/1 and …/4) and five green'), T('Jeden czerwony test', 'One red test'), T('Siedem czerwonych testów', 'Seven red tests'), T('Tylko przypadek …/1 – reszta jest pomijana', 'Only the case …/1 – the rest is skipped')]), T(F2('Pętla kończy się na pierwszej nieudanej asercji.', 'Każdy przypadek TEST_P to osobny test, numerowany od 0.'), F2('The loop ends at the first failed assertion.', 'Each TEST_P case is a separate test, numbered from 0.'))),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Bilet</code> metodę <code>static int cenaGrupy(int dzieci, int dorosli)</code> – suma cen: dziecko 15, dorosły 28, a od 5 osób łącznie rabat 10 zł.', 'The tests are ready. Add <code>static int cenaGrupy(int dzieci, int dorosli)</code> to the <code>Bilet</code> class – the sum of prices: child 15, adult 28, and from 5 people in total a 10 zł discount.'), { 'BiletTest.cpp': UT('BiletTest', [P2('GrupaTest', 'CenaGrupy', ['int', 'int'], [['1', '43'], ['2', '58'], ['3', '91']], '// x – liczba dzieci; dorosłych: 1, 1 i 2\nint dorosli = x == 3 ? 2 : 1;\n@EQM(oczekiwane, Bilet::cenaGrupy(x, dorosli), XM);'), ['CenaGrupy_Pusta', '@EQ(0, Bilet::cenaGrupy(0, 0));']], { hdrs: ['Bilet.h'], std: true }) }, 'Bilet.h', BILET_P.replace('\n};', '\n\n    // TODO: static int cenaGrupy(int dzieci, int dorosli)\n};'), BILET_P.replace('\n};', '\n\n    static int cenaGrupy(int dzieci, int dorosli)\n    {\n        int suma = dzieci * 15 + dorosli * 28;\n        if (dzieci + dorosli >= 5)\n        {\n            suma -= 10;\n        }\n        return suma;\n    }\n};'), T('<code>int suma = dzieci * 15 + dorosli * 28;</code>, a gdy <code>dzieci + dorosli &gt;= 5</code> – odejmij 10.', '<code>int suma = dzieci * 15 + dorosli * 28;</code>, and when <code>dzieci + dorosli &gt;= 5</code> – subtract 10.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('parametryzowane', 0, [
  TESTS(1, T('Napisz test parametryzowany <code>czyParzysta</code> dla liczb nieparzystych: 1, −3 i 7 (wszystkie mają dać false).', 'Write a parameterized test of <code>czyParzysta</code> for odd numbers: 1, −3 and 7 (all must give false).'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [P1('NieparzysteTest', 'CzyParzysta_Nieparzyste', 'int', ['1'], '@FALSEM(Liczby::czyParzysta(x), XM);')], { hdrs: ['Liczby.h'], std: true }),
    UT('LiczbyTest', [P1('NieparzysteTest', 'CzyParzysta_Nieparzyste', 'int', ['1', '-3', '7'], '@FALSEM(Liczby::czyParzysta(x), XM);')], { hdrs: ['Liczby.h'], std: true }),
    [[T('n % 2 != 1 (błąd dla ujemnych)', 'n % 2 != 1 (wrong for negatives)'), 'return n % 2 == 0;', 'return n % 2 != 1;'], [T('zawsze true', 'always true'), 'return n % 2 == 0;', 'return true;']],
    T(F2('Dopisz wartości do wektora <code>dane</code>: <code>{ 1, -3, 7 }</code>. W C++ −3 % 2 to −1, więc warunek „reszta ≠ 1” myli się dla liczb ujemnych.', 'Dopisz wartości do <code>::testing::Values(1, -3, 7)</code>. W C++ −3 % 2 to −1, więc warunek „reszta ≠ 1” myli się dla liczb ujemnych.'), F2('Add the values to the <code>dane</code> vector: <code>{ 1, -3, 7 }</code>. In C++ −3 % 2 is −1, so the “remainder ≠ 1” condition is wrong for negative numbers.', 'Add the values to <code>::testing::Values(1, -3, 7)</code>. In C++ −3 % 2 is −1, so the “remainder ≠ 1” condition is wrong for negative numbers.'))),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Liczby</code> funkcję <code>static int sumaCyfr(int n)</code> – suma cyfr liczby (dla ujemnych cyfry bez minusa).', 'The tests are ready. Add <code>static int sumaCyfr(int n)</code> to the <code>Liczby</code> class – the sum of the digits (for negatives the digits without the minus).'), { 'LiczbyTest.cpp': UT('LiczbyTest', [P2('SumaCyfrTest', 'SumaCyfr', ['int', 'int'], [['0', '0'], ['7', '7'], ['123', '6'], ['909', '18'], ['-45', '9']], '@EQM(oczekiwane, Liczby::sumaCyfr(x), XM);')], { hdrs: ['Liczby.h'], std: true }) }, 'Liczby.h', LICZ_P.replace('    // podzielne przez 3', '    // TODO: static int sumaCyfr(int n)\n\n    // podzielne przez 3'), LICZ_P.replace('    // podzielne przez 3', '    static int sumaCyfr(int n)\n    {\n        n = bezwzgledna(n);\n        int s = 0;\n        while (n > 0)\n        {\n            s += n % 10;\n            n /= 10;\n        }\n        return s;\n    }\n\n    // podzielne przez 3'), T('Najpierw <code>n = bezwzgledna(n);</code>, potem pętla: <code>s += n % 10; n /= 10;</code> dopóki n &gt; 0.', 'First <code>n = bezwzgledna(n);</code>, then a loop: <code>s += n % 10; n /= 10;</code> while n &gt; 0.')),
]);
MORE('parametryzowane', 1, [
  TESTS(1, T('Napisz tabelę przypadków <code>bezwzgledna</code>: (0, 0), (5, 5) i (−5, 5).', 'Write a case table for <code>bezwzgledna</code>: (0, 0), (5, 5) and (−5, 5).'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [BEZW([['0', '0']])], { hdrs: ['Liczby.h'], std: true }),
    UT('LiczbyTest', [BEZW([['0', '0'], ['5', '5'], ['-5', '5']])], { hdrs: ['Liczby.h'], std: true }),
    [[T('zwraca n', 'returns n'), 'return n < 0 ? -n : n;', 'return n;'], [T('zawsze zmienia znak', 'always changes the sign'), 'return n < 0 ? -n : n;', 'return -n;']],
    T('Dopisz wiersze z liczbą dodatnią i ujemną – zero samo nie wykryje żadnego błędu.', 'Add rows with a positive and a negative number – zero alone catches no bug.')),
  TESTS(3, T('Napisz tabelę <code>fizzBuzz</code> dla liczb ujemnych i zera: (−15, "FizzBuzz"), (−7, "-7"), (0, "FizzBuzz").', 'Write a <code>fizzBuzz</code> table for negative numbers and zero: (−15, "FizzBuzz"), (−7, "-7"), (0, "FizzBuzz").'), { 'Liczby.h': LICZ_P }, 'LiczbyTest.cpp', UT('LiczbyTest', [FIZZ([['1', '"1"']])], { hdrs: ['Liczby.h'], std: true }),
    UT('LiczbyTest', [FIZZ([['-15', '"FizzBuzz"'], ['-7', '"-7"'], ['0', '"FizzBuzz"']])], { hdrs: ['Liczby.h'], std: true }),
    [[T('FizzBuzz tylko dla dodatnich', 'FizzBuzz only for positives'), 'if (n % 15 == 0)', 'if (n % 15 == 0 && n > 0)'], [T('gubi minus', 'loses the minus'), 'return std::to_string(n);', 'return std::to_string(n < 0 ? -n : n);']],
    T('Liczby ujemne i zero to osobne klasy – w C++ −15 % 15 to 0, więc −15 też jest FizzBuzz.', 'Negative numbers and zero are separate classes – in C++ −15 % 15 is 0, so −15 is FizzBuzz too.')),
]);
MORE('parametryzowane', 2, [
  TESTS(2, T('Napisz tabelę przypadków dla seniorów i granicy 64|65: (64, 28), (65, 20), (90, 20).', 'Write a case table for seniors and the 64|65 boundary: (64, 28), (65, 20), (90, 20).'), { 'Bilet.h': BILET_P }, 'BiletTest.cpp', UT('BiletTest', [CENA([['30', '28']])], { hdrs: ['Bilet.h'], std: true }),
    UT('BiletTest', [CENA([['64', '28'], ['65', '20'], ['90', '20']])], { hdrs: ['Bilet.h'], std: true }),
    [[T('senior od 66', 'senior from 66'), 'if (wiek >= 65)', 'if (wiek > 65)'], [T('senior płaci 15', 'a senior pays 15'), 'if (wiek >= 65)\n        {\n            return 20;', 'if (wiek >= 65)\n        {\n            return 15;']],
    T('Wiersze po obu stronach granicy i jeden „w środku” klasy seniorów.', 'Rows on both sides of the boundary and one “in the middle” of the senior class.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Bilet</code> funkcję <code>static int cenaRodziny(const std::vector&lt;int&gt;&amp; wieki)</code> – suma cen biletów; gdy w grupie jest co najmniej 2 dorosłych (18–64) i co najmniej 1 dziecko (do 12 lat), rabat 10% (zaokrąglenie w dół).', 'The tests are ready. Add <code>static int cenaRodziny(const std::vector&lt;int&gt;&amp; wieki)</code> to the <code>Bilet</code> class – the sum of ticket prices; when the group has at least 2 adults (18–64) and at least 1 child (up to 12), 10% off (rounded down).'), { 'BiletTest.cpp': UT('BiletTest', [['CenaRodziny_Rodzina', 'vector<int> w = { 40, 38, 8 };\n@EQ(63, Bilet::cenaRodziny(w));'], ['CenaRodziny_JedenDorosly', 'vector<int> w = { 40, 8 };\n@EQ(43, Bilet::cenaRodziny(w));'], ['CenaRodziny_BezDzieci', 'vector<int> w = { 40, 38, 15 };\n@EQ(76, Bilet::cenaRodziny(w));'], ['CenaRodziny_Pusta', 'vector<int> w;\n@EQ(0, Bilet::cenaRodziny(w));']], { hdrs: ['Bilet.h'], std: true }) }, 'Bilet.h', HDR(BILET_P.slice(BILET_P.indexOf('class')).replace('\n};\n', '\n\n    // TODO: static int cenaRodziny(const std::vector<int>& wieki)\n};'), { inc: ['stdexcept', 'vector'] }), HDR(BILET_P.slice(BILET_P.indexOf('class')).replace('\n};\n', '\n\n    static int cenaRodziny(const std::vector<int>& wieki)\n    {\n        int suma = 0, dorosli = 0, dzieci = 0;\n        for (int w : wieki)\n        {\n            suma += cena(w);\n            if (w >= 18 && w <= 64)\n            {\n                dorosli++;\n            }\n            if (w <= 12)\n            {\n                dzieci++;\n            }\n        }\n        if (dorosli >= 2 && dzieci >= 1)\n        {\n            suma = suma * 90 / 100;\n        }\n        return suma;\n    }\n};'), { inc: ['stdexcept', 'vector'] }), T('Jedna pętla: sumuj <code>cena(w)</code> i licz dorosłych oraz dzieci; na końcu, jeśli warunek rodziny jest spełniony, <code>suma = suma * 90 / 100;</code> (28 + 28 + 15 = 71 → 63).', 'One loop: add up <code>cena(w)</code> and count adults and children; at the end, if the family condition holds, <code>suma = suma * 90 / 100;</code> (28 + 28 + 15 = 71 → 63).')),
]);
