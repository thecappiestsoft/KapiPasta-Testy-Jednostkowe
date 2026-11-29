// Dział 3: Asercje – równość, warunki logiczne, liczby zmiennoprzecinkowe
const OCENY = HDR(c`class Oceny
{
public:
    static std::string slownie(int ocena)
    {
        switch (ocena)
        {
        case 6: return "celujacy";
        case 5: return "bardzo dobry";
        case 4: return "dobry";
        case 3: return "dostateczny";
        case 2: return "dopuszczajacy";
        case 1: return "niedostateczny";
        default: return "brak";
        }
    }

    static bool zdal(int ocena)
    {
        return ocena >= 2;
    }

    static int najlepsza(int a, int b)
    {
        return a > b ? a : b;
    }
};`);
const OT = (tests, o) => ({ 'Oceny.h': OCENY, 'OcenyTest.cpp': UT('OcenyTest', tests, Object.assign({ hdrs: ['Oceny.h'] }, o)) });
const GEO = HDR(c`class Geometria
{
public:
    static double poleKola(double r)
    {
        return 3.14159 * r * r;
    }

    static double srednia(double a, double b)
    {
        return (a + b) / 2;
    }

    static double brutto(double netto)
    {
        return netto * 1.23;
    }
};`);
const GT3 = (tests, o) => ({ 'Geometria.h': GEO, 'GeometriaTest.cpp': UT('GeometriaTest', tests, Object.assign({ hdrs: ['Geometria.h'] }, o)) });
const EQ_EX = UT('OcenyTest', [['Slownie_4_ZwracaDobry', '@EQ("dobry", Oceny::slownie(4));'], ['Najlepsza_3i5_Zwraca5', '@EQ(5, Oceny::najlepsza(3, 5));'], ['Slownie_7_NieJestCelujacy', '@NE("celujacy", Oceny::slownie(7));']], { hdrs: ['Oceny.h'] });

CH({
  id: 'asercje',
  icon: { strazak: '🔍', fotograf: '🔎', nauczyciel: '✅' },
  name: { neutral: T('Asercje', 'Assertions'), strazak: T('Kontrola sprzętu', 'Equipment check'), fotograf: T('Ostrość i ekspozycja', 'Focus and exposure'), nauczyciel: T('Klucz odpowiedzi', 'The answer key') },
  topic: T(F2('Assert::AreEqual, AreNotEqual, IsTrue, IsFalse, tolerancja dla double', 'EXPECT_EQ, EXPECT_NE, EXPECT_TRUE/FALSE, EXPECT_LT/GT, EXPECT_NEAR, EXPECT_DOUBLE_EQ'), F2('Assert::AreEqual, AreNotEqual, IsTrue, IsFalse, tolerance for double', 'EXPECT_EQ, EXPECT_NE, EXPECT_TRUE/FALSE, EXPECT_LT/GT, EXPECT_NEAR, EXPECT_DOUBLE_EQ')),
  outcomes: T('Dobiera właściwą asercję do sprawdzanej wartości (liczba, napis, warunek, double z tolerancją) i czyta komunikaty o błędach.', 'Picks the right assertion for the checked value (number, string, condition, double with tolerance) and reads the failure messages.'),
  lessons: [
    {
      id: 'cpp-equal', title: T('Równość i nierówność', 'Equality and inequality'),
      theory: T(`<p>Najczęstsza asercja porównuje wartość oczekiwaną z rzeczywistą:</p>
${TABLE(['asercja', 'test przechodzi, gdy'], F2([
  ['<code>Assert::AreEqual(oczekiwana, wynik)</code>', 'wartości są równe (operator <code>==</code>)'],
  ['<code>Assert::AreNotEqual(niechciana, wynik)</code>', 'wartości są różne'],
  ['<code>Assert::AreEqual(string("dobry"), wynik)</code>', 'napisy są równe – oczekiwany napis owiń w <code>string(…)</code>, bo oba argumenty muszą mieć ten sam typ'],
], [
  ['<code>EXPECT_EQ(oczekiwana, wynik)</code>', 'wartości są równe (<code>==</code>) – działa też dla <code>std::string</code> i <code>vector</code>'],
  ['<code>EXPECT_NE(a, b)</code>', 'wartości są różne'],
  ['<code>EXPECT_LT(a, b)</code> / <code>EXPECT_LE</code>', 'a &lt; b / a ≤ b'],
  ['<code>EXPECT_GT(a, b)</code> / <code>EXPECT_GE</code>', 'a &gt; b / a ≥ b'],
]))}
${PRE(EQ_EX)}
${TIP(F2('<code>Assert::AreEqual("dobry", wynik)</code> się nie skompiluje: <code>"dobry"</code> to <code>const char*</code>, a wynik to <code>std::string</code> – szablon AreEqual wymaga dwóch takich samych typów.', 'W komunikacie Google Test pokazuje tekst wyrażenia i jego wartość: <code>Which is: 4</code> – od razu widać, co porównano.'))}`,
      `<p>The most common assertion compares the expected value with the actual one:</p>
${TABLE(['assertion', 'the test passes when'], F2([
  ['<code>Assert::AreEqual(expected, result)</code>', 'the values are equal (operator <code>==</code>)'],
  ['<code>Assert::AreNotEqual(unwanted, result)</code>', 'the values differ'],
  ['<code>Assert::AreEqual(string("dobry"), result)</code>', 'the strings are equal – wrap the expected text in <code>string(…)</code>, because both arguments must have the same type'],
], [
  ['<code>EXPECT_EQ(expected, result)</code>', 'the values are equal (<code>==</code>) – also works for <code>std::string</code> and <code>vector</code>'],
  ['<code>EXPECT_NE(a, b)</code>', 'the values differ'],
  ['<code>EXPECT_LT(a, b)</code> / <code>EXPECT_LE</code>', 'a &lt; b / a ≤ b'],
  ['<code>EXPECT_GT(a, b)</code> / <code>EXPECT_GE</code>', 'a &gt; b / a ≥ b'],
]))}
${PRE(EQ_EX)}
${TIP(F2('<code>Assert::AreEqual("dobry", result)</code> does not compile: <code>"dobry"</code> is a <code>const char*</code> and the result is a <code>std::string</code> – the AreEqual template needs two identical types.', 'In the message Google Test shows the expression text and its value: <code>Which is: 4</code> – you see immediately what was compared.'))}`),
      ex: [EX({ 'Oceny.h': OCENY, 'OcenyTest.cpp': EQ_EX }, T('Równość napisu i liczby oraz nierówność – wszystkie zielone.', 'String and number equality and an inequality – all green.'))],
      tasks: [
        QZ(1, T('Która asercja sprawdza, że dwie wartości są <b>różne</b>?', 'Which assertion checks that two values are <b>different</b>?'), [A.NE, A.EQ, A.TRUE, A.FAIL], T(`${A.NE} przechodzi, gdy wartości się różnią.`, `${A.NE} passes when the values differ.`)),
        FILL(1, T('Uzupełnij oczekiwany napis.', 'Complete the expected string.'), OT([['Slownie_5_ZwracaBardzoDobry', '@EQ("___", Oceny::slownie(5));']]), ['bardzo dobry'], T('Dla 5 metoda zwraca "bardzo dobry".', 'For 5 the method returns "bardzo dobry".')),
        RES(1, OT([['Slownie_3', '@EQ("dostateczny", Oceny::slownie(3));'], ['Slownie_6', '@EQ("celujacy", Oceny::slownie(6));'], ['Slownie_0', '@EQ("brak", Oceny::slownie(0));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('3 → dostateczny, 6 → celujacy, 0 → default "brak".', '3 → dostateczny, 6 → celujacy, 0 → default "brak".')),
        WHICH(1, OT([['Najlepsza_2i9', '@EQ(9, Oceny::najlepsza(2, 9));'], ['Najlepsza_9i2', '@EQ(9, Oceny::najlepsza(9, 2));'], ['Najlepsza_4i4', '@EQ(8, Oceny::najlepsza(4, 4));']]), ['Najlepsza_4i4', '—', 'Najlepsza_9i2', 'Najlepsza_2i9, Najlepsza_4i4'], T('Dla równych ocen najlepsza to 4, a nie 8.', 'For equal grades the best is 4, not 8.')),
        QZ(1, F2(T('Dlaczego <code>Assert::AreEqual("dobry", Oceny::slownie(4))</code> się nie kompiluje?', 'Why does <code>Assert::AreEqual("dobry", Oceny::slownie(4))</code> not compile?'), T('Którą asercją sprawdzisz, że <code>a</code> jest <b>mniejsze</b> od <code>b</code>?', 'Which assertion checks that <code>a</code> is <b>less</b> than <code>b</code>?')),
          F2([T('Argumenty mają różne typy: const char* i std::string', 'The arguments have different types: const char* and std::string'), T('Napisów nie wolno porównywać', 'Strings cannot be compared'), T('Brakuje średnika', 'A semicolon is missing'), T('slownie jest metodą statyczną', 'slownie is a static method')], ['EXPECT_LT(a, b)', 'EXPECT_GT(a, b)', 'EXPECT_LE(b, a)', 'EXPECT_NE(a, b)']),
          F2(T('AreEqual&lt;T&gt; potrzebuje dwóch takich samych typów – napisz <code>string("dobry")</code>.', 'AreEqual&lt;T&gt; needs two identical types – write <code>string("dobry")</code>.'), T('LT = less than (&lt;), LE = ≤, GT = &gt;, GE = ≥.', 'LT = less than (&lt;), LE = ≤, GT = &gt;, GE = ≥.'))),
        BUG(2, { 'Oceny.h': OCENY.replace('case 2: return "dopuszczajacy";', 'case 2: return "dopuszczajcy";'), 'OcenyTest.cpp': UT('OcenyTest', [['Slownie_2_ZwracaDopuszczajacy', '@EQ("dopuszczajacy", Oceny::slownie(2));']], { hdrs: ['Oceny.h'] }) }, 'case 2: return "dopuszczajcy";', 'case 2: return "dopuszczajacy";', T('Literówka w kodzie: zwracany napis różni się od oczekiwanego o jedną literę – test słusznie jest czerwony.', 'A typo in the code: the returned string differs from the expected one by one letter – the test is rightly red.'), { noerr: true, file: 'Oceny.h' }),
        RES(2, OT([['Slownie_1_NieJestDopuszczajacy', '@NE("dopuszczajacy", Oceny::slownie(1));'], ['Slownie_4_NieJestDobry', '@NE("dobry", Oceny::slownie(4));'], ['Najlepsza_NieJest0', '@NE(0, Oceny::najlepsza(0, 0));']]), [[1, 2], [2, 1], [3, 0], [0, 3]], T('Dla 4 wynik to właśnie "dobry", a najlepsza(0, 0) zwraca 0 – dwie asercje nierówności są fałszywe.', 'For 4 the result is exactly "dobry", and najlepsza(0, 0) returns 0 – two inequality assertions are false.')),
        RES(2, OT([['Slownie_6_NieBrak', '@NE("brak", Oceny::slownie(6));'], ['Slownie_8_NieBrak', '@NE("brak", Oceny::slownie(8));'], ['Najlepsza_1i2_Nie1', '@NE(1, Oceny::najlepsza(1, 2));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('8 jest poza skalą – slownie(8) zwraca właśnie "brak", więc asercja nierówności jest fałszywa.', '8 is out of range – slownie(8) returns exactly "brak", so the inequality assertion is false.')),
        TESTS(2, T('Napisz testy <code>slownie</code> dla ocen 6, 1 i wartości spoza skali 7 (oczekiwane "brak").', 'Write tests of <code>slownie</code> for grades 6, 1 and the out-of-range value 7 (expected "brak").'), { 'Oceny.h': OCENY }, 'OcenyTest.cpp', UT('OcenyTest', [['Slownie_6', '\n'], ['Slownie_1', '\n'], ['Slownie_7_ZwracaBrak', '\n']], { hdrs: ['Oceny.h'] }),
          UT('OcenyTest', [['Slownie_6', '@EQ("celujacy", Oceny::slownie(6));'], ['Slownie_1', '@EQ("niedostateczny", Oceny::slownie(1));'], ['Slownie_7_ZwracaBrak', '@EQ("brak", Oceny::slownie(7));']], { hdrs: ['Oceny.h'] }),
          [[T('6 zwraca "bardzo dobry"', '6 returns "bardzo dobry"'), 'case 6: return "celujacy";', 'case 6: return "bardzo dobry";'], [T('1 zwraca "brak"', '1 returns "brak"'), 'case 1: return "niedostateczny";', 'case 1: return "brak";'], [T('default zwraca pusty napis', 'default returns an empty string'), 'default: return "brak";', 'default: return "";']],
          T(F2('Napisy oczekiwane owiń w <code>string(…)</code>: <code>Assert::AreEqual(string("celujacy"), Oceny::slownie(6));</code>.', '<code>EXPECT_EQ("celujacy", Oceny::slownie(6));</code> – i podobnie dla 1 i 7.'), F2('Wrap the expected strings in <code>string(…)</code>: <code>Assert::AreEqual(string("celujacy"), Oceny::slownie(6));</code>.', '<code>EXPECT_EQ("celujacy", Oceny::slownie(6));</code> – and similarly for 1 and 7.')), { min: 3 }),
        FILL(2, F2(T('Uzupełnij asercję tak, żeby się skompilowała.', 'Complete the assertion so that it compiles.'), T('Uzupełnij asercję: najlepsza ocena ma być większa lub równa 5.', 'Complete the assertion: the best grade must be greater than or equal to 5.')), OT([['Najlepsza_5i3', F2('Assert::AreEqual(___("dobry"), Oceny::slownie(4));', '___(Oceny::najlepsza(5, 3), 5);')]], { std: true }), [F2(['string', 'std::string'], 'EXPECT_GE')], F2(T('<code>string("dobry")</code> ma ten sam typ co wynik metody.', '<code>string("dobry")</code> has the same type as the method result.'), T('<code>EXPECT_GE(a, b)</code> – a ≥ b.', '<code>EXPECT_GE(a, b)</code> – a ≥ b.'))),
        QZ(3, F2(T('Komunikat: <code>Assert failed. Expected:&lt;dobry&gt; Actual:&lt;dostateczny&gt;</code>. Co wywołał test?', 'Message: <code>Assert failed. Expected:&lt;dobry&gt; Actual:&lt;dostateczny&gt;</code>. What did the test call?'), T('Komunikat: <code>Expected equality of these values: "dobry" / Oceny::slownie(x) Which is: "dostateczny"</code>. Co wywołał test?', 'Message: <code>Expected equality of these values: "dobry" / Oceny::slownie(x) Which is: "dostateczny"</code>. What did the test call?')),
          [T('slownie(3), a oczekiwał "dobry"', 'slownie(3), expecting "dobry"'), T('slownie(4), a oczekiwał "dostateczny"', 'slownie(4), expecting "dostateczny"'), T('slownie(4) i test przeszedł', 'slownie(4) and the test passed'), T('najlepsza(3, 4)', 'najlepsza(3, 4)')], T('Rzeczywisty wynik "dostateczny" to ocena 3, a oczekiwano napisu "dobry".', 'The actual result "dostateczny" is grade 3, and "dobry" was expected.')),
        TESTS(3, T(`Metoda <code>najlepsza</code> ma zwracać większą z ocen. Napisz testy, które wykryją wersję zwracającą zawsze <code>a</code> i wersję zwracającą mniejszą ocenę.`, 'The <code>najlepsza</code> method must return the higher grade. Write tests that catch a version always returning <code>a</code> and a version returning the lower grade.'), { 'Oceny.h': OCENY }, 'OcenyTest.cpp', UT('OcenyTest', [['Najlepsza_DrugaWieksza', '\n'], ['Najlepsza_PierwszaWieksza', '\n']], { hdrs: ['Oceny.h'] }),
          UT('OcenyTest', [['Najlepsza_DrugaWieksza', '@EQ(5, Oceny::najlepsza(3, 5));'], ['Najlepsza_PierwszaWieksza', '@EQ(5, Oceny::najlepsza(5, 3));']], { hdrs: ['Oceny.h'] }),
          [[T('zawsze a', 'always a'), 'return a > b ? a : b;', 'return a;'], [T('mniejsza ocena', 'the lower grade'), 'return a > b ? a : b;', 'return a < b ? a : b;'], [T('zawsze b', 'always b'), 'return a > b ? a : b;', 'return b;']],
          T('Potrzebne są dwa przypadki: raz większa jest pierwsza ocena, raz druga.', 'You need two cases: once the first grade is higher, once the second.'), { min: 2 }),
        QZ(3, T('Test porównuje dwa obiekty własnej klasy <code>Punkt</code> asercją równości. Co jest potrzebne, żeby to zadziałało?', 'A test compares two objects of your own class <code>Punkt</code> with an equality assertion. What is needed for this to work?'), [F2(T('operator== i specjalizacja ToString dla klasy Punkt', 'operator== and a ToString specialisation for Punkt'), T('operator== (a do czytelnego komunikatu – operator&lt;&lt;)', 'operator== (and for a readable message – operator&lt;&lt;)')), T('Nic – framework porówna pola sam', 'Nothing – the framework compares the fields itself'), T('Metoda equals()', 'An equals() method'), T('Dziedziczenie po klasie Test', 'Inheriting from the Test class')], F2(T('CppUnitTest wymaga ToString&lt;Punkt&gt;, inaczej kompilacja kończy się błędem; prościej porównać pola albo użyć Assert::IsTrue(a == b).', 'CppUnitTest requires ToString&lt;Punkt&gt;, otherwise compilation fails; it is simpler to compare fields or use Assert::IsTrue(a == b).'), T('EXPECT_EQ używa operator==; bez operator&lt;&lt; komunikat pokaże tylko bajty obiektu.', 'EXPECT_EQ uses operator==; without operator&lt;&lt; the message only shows the object\'s bytes.'))),
        OUT(3, { 'Oceny.h': OCENY, 'main.cpp': MAINC('for (int o = 1; o <= 6; o++)\n{\n    if (Oceny::zdal(o))\n    {\n        cout << o;\n    }\n}\ncout << endl;', { hdrs: ['Oceny.h'] }) }, ['23456', '123456', '3456', '2345'], T('zdal zwraca true od 2 wzwyż.', 'zdal returns true from 2 up.'), { main: 'main.cpp' }),
      ],
    },
    {
      id: 'cpp-bool', title: T('Warunki: prawda i fałsz', 'Conditions: true and false'),
      theory: T(`<p>Gdy wynik jest typu <code>bool</code> albo sprawdzasz warunek, użyj asercji logicznych:</p>
${TABLE(['asercja', 'test przechodzi, gdy'], [
  [`<code>${A.TRUE}(warunek)</code>`, 'warunek jest prawdziwy'],
  [`<code>${A.FALSE}(warunek)</code>`, 'warunek jest fałszywy'],
  [`<code>${A.FAIL}${F2('(L"powód")', ' &lt;&lt; "powód"')}</code>`, 'nigdy – oznacza miejsce, do którego test nie powinien dojść'],
])}
${PRE(UT('OcenyTest', [['Zdal_2_ZwracaTrue', '@TRUE(Oceny::zdal(2));'], ['Zdal_1_ZwracaFalse', '@FALSEM(Oceny::zdal(1), "1 to ocena niedostateczna");']], { hdrs: ['Oceny.h'] }))}
<p>${F2('Komunikat <code>Assert::IsTrue</code> jest krótki (<code>Assert failed</code>) – dlatego warto dodać własny opis albo, gdy porównujesz liczby, użyć <code>AreEqual</code>.', 'Komunikat <code>EXPECT_TRUE</code> pokazuje wyrażenie: <code>Value of: Oceny::zdal(1) Actual: true Expected: false</code>. Do porównań liczb lepsze są <code>EXPECT_LT</code>, <code>EXPECT_GE</code> … – pokażą obie wartości.')}</p>`,
      `<p>When the result is a <code>bool</code> or you check a condition, use the logical assertions:</p>
${TABLE(['assertion', 'the test passes when'], [
  [`<code>${A.TRUE}(condition)</code>`, 'the condition is true'],
  [`<code>${A.FALSE}(condition)</code>`, 'the condition is false'],
  [`<code>${A.FAIL}${F2('(L"reason")', ' &lt;&lt; "reason"')}</code>`, 'never – marks a place the test must not reach'],
])}
${PRE(UT('OcenyTest', [['Zdal_2_ZwracaTrue', '@TRUE(Oceny::zdal(2));'], ['Zdal_1_ZwracaFalse', '@FALSEM(Oceny::zdal(1), "1 to ocena niedostateczna");']], { hdrs: ['Oceny.h'] }))}
<p>${F2('The <code>Assert::IsTrue</code> message is short (<code>Assert failed</code>) – so add your own description or, when comparing numbers, use <code>AreEqual</code>.', 'The <code>EXPECT_TRUE</code> message shows the expression: <code>Value of: Oceny::zdal(1) Actual: true Expected: false</code>. For number comparisons <code>EXPECT_LT</code>, <code>EXPECT_GE</code> … are better – they show both values.')}</p>`),
      ex: [EX(OT([['Zdal_2_ZwracaTrue', '@TRUE(Oceny::zdal(2));'], ['Zdal_1_ZwracaTrue', '@TRUEM(Oceny::zdal(1), "1 to ocena niedostateczna");']]), T('Drugi test jest czerwony – widać własny komunikat.', 'The second test is red – the custom message is shown.'), { green: false })],
      tasks: [
        QZ(1, T(`Metoda zwraca <code>bool</code>. Którą asercją sprawdzisz, że wynik to <code>false</code>?`, 'A method returns <code>bool</code>. Which assertion checks that the result is <code>false</code>?'), [A.FALSE, A.TRUE, A.NE, A.FAIL], T(`${A.FALSE}(x) przechodzi, gdy x jest fałszywe.`, `${A.FALSE}(x) passes when x is false.`)),
        FILL(1, T('Uzupełnij nazwę asercji: ocena 5 to zdany przedmiot.', 'Complete the assertion name: grade 5 means passed.'), OT([['Zdal_5', F2('Assert::___(Oceny::zdal(5));', '___(Oceny::zdal(5));')]]), [F2('IsTrue', 'EXPECT_TRUE')], T('Warunek ma być prawdziwy.', 'The condition must be true.')),
        RES(1, OT([['Zdal_2', '@TRUE(Oceny::zdal(2));'], ['Zdal_0', '@FALSE(Oceny::zdal(0));'], ['Zdal_3', '@FALSE(Oceny::zdal(3));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('3 ≥ 2, więc zdal(3) to true – trzecia asercja jest fałszywa.', '3 ≥ 2, so zdal(3) is true – the third assertion is false.')),
        QZ(1, T(`Do czego służy ${A.FAIL}?`, `What is ${A.FAIL} for?`), [T('Oznacza miejsce, do którego test nie powinien dojść – zawsze oblewa test', 'Marks a place the test must not reach – always fails the test'), T('Kończy test sukcesem', 'Ends the test successfully'), T('Pomija test', 'Skips the test'), T('Sprawdza, że wartość jest fałszywa', 'Checks that a value is false')], T('Fail oblewa test bezwarunkowo – np. w gałęzi, która nie powinna się wykonać.', 'Fail fails the test unconditionally – e.g. in a branch that should not run.')),
        WHICH(1, OT([['A_Zdal6', '@TRUE(Oceny::zdal(6));'], ['B_Najlepsza', '@TRUE(Oceny::najlepsza(2, 3) == 3);'], ['C_NieZdal2', '@FALSE(Oceny::zdal(2));']]), ['C_NieZdal2', '—', 'B_Najlepsza', 'A_Zdal6, C_NieZdal2'], T('Ocena 2 to zaliczenie, więc zdal(2) == true.', 'Grade 2 is a pass, so zdal(2) == true.')),
        BUG(2, { 'Oceny.h': OCENY.replace('return ocena >= 2;', 'return ocena > 2;'), 'OcenyTest.cpp': UT('OcenyTest', [['Zdal_2_ZwracaTrue', '@TRUE(Oceny::zdal(2));'], ['Zdal_1_ZwracaFalse', '@FALSE(Oceny::zdal(1));']], { hdrs: ['Oceny.h'] }) }, 'return ocena > 2;', 'return ocena >= 2;', T('Ocena 2 (dopuszczający) to zaliczenie – warunek musi obejmować 2: <code>&gt;=</code>.', 'Grade 2 (dopuszczający) is a pass – the condition must include 2: <code>&gt;=</code>.'), { noerr: true, file: 'Oceny.h' }),
        TESTS(2, T('Napisz dwa testy <code>zdal</code> na granicy: 2 → true, 1 → false.', 'Write two boundary tests of <code>zdal</code>: 2 → true, 1 → false.'), { 'Oceny.h': OCENY }, 'OcenyTest.cpp', UT('OcenyTest', [['Zdal_2_ZwracaTrue', '\n'], ['Zdal_1_ZwracaFalse', '\n']], { hdrs: ['Oceny.h'] }),
          UT('OcenyTest', [['Zdal_2_ZwracaTrue', '@TRUE(Oceny::zdal(2));'], ['Zdal_1_ZwracaFalse', '@FALSE(Oceny::zdal(1));']], { hdrs: ['Oceny.h'] }),
          [[T('próg > 2', 'threshold > 2'), 'return ocena >= 2;', 'return ocena > 2;'], [T('próg >= 1', 'threshold >= 1'), 'return ocena >= 2;', 'return ocena >= 1;'], [T('zawsze true', 'always true'), 'return ocena >= 2;', 'return true;']],
          T(`<code>${A.TRUE}(Oceny::zdal(2))</code> i <code>${A.FALSE}(Oceny::zdal(1))</code> – obie strony granicy.`, `<code>${A.TRUE}(Oceny::zdal(2))</code> and <code>${A.FALSE}(Oceny::zdal(1))</code> – both sides of the boundary.`), { min: 2 }),
        RES(2, OT([['Zdal_Wszystkie', 'for (int o = 2; o <= 6; o++)\n{\n    @TRUE(Oceny::zdal(o));\n}'], ['Zdal_Zadna', 'for (int o = -3; o <= 1; o++)\n{\n    @FALSE(Oceny::zdal(o));\n}']]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Pętle sprawdzają całe przedziały – oba warunki są spełnione.', 'The loops check whole ranges – both conditions hold.')),
        FILL(2, T('Uzupełnij warunek: najlepsza z (2, 4) jest większa niż 3.', 'Complete the condition: the best of (2, 4) is greater than 3.'), OT([['Najlepsza_Wieksza3', '@TRUE(Oceny::najlepsza(2, 4) ___ 3);']]), ['>'], T('4 &gt; 3 – warunek prawdziwy.', '4 &gt; 3 – the condition is true.')),
        QZ(2, F2(T('Test <code>Assert::IsTrue(Oceny::najlepsza(2, 3) == 5);</code> jest czerwony. Co pokaże komunikat?', 'The test <code>Assert::IsTrue(Oceny::najlepsza(2, 3) == 5);</code> is red. What will the message show?'), T('Test <code>EXPECT_TRUE(Oceny::najlepsza(2, 3) == 5);</code> jest czerwony. Czego NIE zobaczysz w komunikacie?', 'The test <code>EXPECT_TRUE(Oceny::najlepsza(2, 3) == 5);</code> is red. What will you NOT see in the message?')),
          F2([T('Tylko „Assert failed” – bez wartości 3 i 5', 'Only “Assert failed” – without the values 3 and 5'), T('Expected:<5> Actual:<3>', 'Expected:<5> Actual:<3>'), T('Błąd kompilacji', 'A compile error'), T('Nic, test jest zielony', 'Nothing, the test is green')], [T('Wartości 3 – widać tylko, że wyrażenie dało false', 'The value 3 – you only see that the expression gave false'), T('Tekstu wyrażenia', 'The expression text'), T('Że oczekiwano true', 'That true was expected'), T('Że otrzymano false', 'That false was received')]),
          T(`Asercja logiczna zna tylko true/false. Do porównania liczb lepsza jest ${A.EQ}(5, Oceny::najlepsza(2, 3)).`, `A logical assertion knows only true/false. For comparing numbers ${A.EQ}(5, Oceny::najlepsza(2, 3)) is better.`)),
        TESTS(3, T(`Napisz test, który w pętli sprawdzi, że <code>slownie</code> dla ocen 1–6 <b>nigdy</b> nie zwraca "brak" (${A.NE} albo ${A.FALSE}).`, `Write a test that checks in a loop that <code>slownie</code> for grades 1–6 <b>never</b> returns "brak" (${A.NE} or ${A.FALSE}).`), { 'Oceny.h': OCENY }, 'OcenyTest.cpp', UT('OcenyTest', [['Slownie_SkalaOd1Do6_NieZwracaBrak', '\n']], { hdrs: ['Oceny.h'] }),
          UT('OcenyTest', [['Slownie_SkalaOd1Do6_NieZwracaBrak', 'for (int o = 1; o <= 6; o++)\n{\n    @NE("brak", Oceny::slownie(o));\n}']], { hdrs: ['Oceny.h'] }),
          [[T('brak przypadku 3', 'case 3 missing'), 'case 3: return "dostateczny";\n', ''], [T('brak przypadku 6', 'case 6 missing'), 'case 6: return "celujacy";\n', '']],
          T('Pętla <code>for (int o = 1; o &lt;= 6; o++)</code> z asercją nierówności wobec "brak".', 'A loop <code>for (int o = 1; o &lt;= 6; o++)</code> with an inequality assertion against "brak".')),
        BUG(3, OT([['Zdal_Wszystkie_2do6', 'for (int o = 2; o < 6; o++)\n{\n    @TRUE(Oceny::zdal(o));\n}\n@TRUE(Oceny::zdal(7));']]), 'Oceny::zdal(7)', F2('Assert::IsTrue(Oceny::zdal(6));', 'EXPECT_TRUE(Oceny::zdal(6));'), T('Pętla kończy się przed 6 (<code>o &lt; 6</code>), a ostatnia asercja sprawdza 7 zamiast 6 – ocena 6 nie jest w ogóle testowana. Test jest zielony, ale nie pilnuje tego, co obiecuje nazwa.', 'The loop stops before 6 (<code>o &lt; 6</code>), and the last assertion checks 7 instead of 6 – grade 6 is not tested at all. The test is green but does not guard what its name promises.'), { noerr: true, stillGreen: true }),
        QZ(3, F2(T('Którą asercję wybierzesz, żeby sprawdzić, że wynik jest większy niż 10, i dostać czytelny komunikat?', 'Which assertion do you pick to check the result is greater than 10 and get a readable message?'), T('Którą asercję wybierzesz, żeby sprawdzić, że wynik jest większy niż 10, i dostać czytelny komunikat?', 'Which assertion do you pick to check the result is greater than 10 and get a readable message?')),
          F2([T('Assert::IsTrue(wynik > 10, L"wynik musi być większy niż 10")', 'Assert::IsTrue(wynik > 10, L"result must be greater than 10")'), 'Assert::AreEqual(11, wynik)', 'Assert::IsFalse(wynik)', 'Assert::Fail()'], ['EXPECT_GT(wynik, 10)', 'EXPECT_TRUE(wynik)', 'EXPECT_EQ(11, wynik)', 'EXPECT_FALSE(wynik < 10)']),
          F2(T('CppUnitTest nie ma asercji „większe niż”, więc warunek z własnym komunikatem jest najczytelniejszy.', 'CppUnitTest has no “greater than” assertion, so a condition with a custom message is the most readable.'), T('EXPECT_GT pokaże obie wartości: „Expected: (wynik) &gt; (10), actual: 7 vs 10”.', 'EXPECT_GT shows both values: “Expected: (wynik) &gt; (10), actual: 7 vs 10”.'))),
      ],
    },
    {
      id: 'cpp-float', title: T('Liczby double: tolerancja', 'double numbers: tolerance'),
      theory: T(`<p>Liczby <code>double</code> są przybliżone: <code>0.1 + 0.2</code> to w pamięci <code>0.30000000000000004</code>. Porównanie <code>==</code> z <code>0.3</code> daje <b>false</b>! Dlatego wynik zmiennoprzecinkowy porównujemy <b>z tolerancją</b>:</p>
${TABLE(['asercja', 'znaczenie'], F2([
  ['<code>Assert::AreEqual(0.3, wynik, 0.0001)</code>', '|0.3 − wynik| ≤ 0.0001 – trzeci argument to tolerancja'],
  ['<code>Assert::AreEqual(0.3, wynik)</code>', 'dokładna równość – dla double prawie zawsze zły pomysł'],
], [
  ['<code>EXPECT_NEAR(0.3, wynik, 0.0001)</code>', '|0.3 − wynik| ≤ 0.0001'],
  ['<code>EXPECT_DOUBLE_EQ(0.3, wynik)</code>', 'równe z dokładnością do kilku ostatnich bitów (4 ULP)'],
  ['<code>EXPECT_EQ(0.3, wynik)</code>', 'dokładna równość – dla double prawie zawsze zły pomysł'],
]))}
${PRE(UT('GeometriaTest', [['PoleKola_R1_ZwracaPi', '@NEAR(3.14159, Geometria::poleKola(1), 0.00001);'], ['Brutto_100_Zwraca123', '@NEAR(123.0, Geometria::brutto(100), 0.001);']], { hdrs: ['Geometria.h'] }))}
${TIP(F2('Komunikat CppUnitTest pokazuje liczby z 6 cyframi: <code>Expected:&lt;0.3&gt; Actual:&lt;0.3&gt;</code> – wygląda na równe, a test jest czerwony. To właśnie znak, że brakuje tolerancji.', 'Komunikat Google Test pokazuje pełną wartość: <code>Which is: 0.30000000000000004</code> – widać, skąd różnica.'))}`,
      `<p><code>double</code> numbers are approximate: <code>0.1 + 0.2</code> is <code>0.30000000000000004</code> in memory. Comparing it with <code>==</code> to <code>0.3</code> gives <b>false</b>! So we compare floating-point results <b>with a tolerance</b>:</p>
${TABLE(['assertion', 'meaning'], F2([
  ['<code>Assert::AreEqual(0.3, result, 0.0001)</code>', '|0.3 − result| ≤ 0.0001 – the third argument is the tolerance'],
  ['<code>Assert::AreEqual(0.3, result)</code>', 'exact equality – for double almost always a bad idea'],
], [
  ['<code>EXPECT_NEAR(0.3, result, 0.0001)</code>', '|0.3 − result| ≤ 0.0001'],
  ['<code>EXPECT_DOUBLE_EQ(0.3, result)</code>', 'equal up to the last few bits (4 ULP)'],
  ['<code>EXPECT_EQ(0.3, result)</code>', 'exact equality – for double almost always a bad idea'],
]))}
${PRE(UT('GeometriaTest', [['PoleKola_R1_ZwracaPi', '@NEAR(3.14159, Geometria::poleKola(1), 0.00001);'], ['Brutto_100_Zwraca123', '@NEAR(123.0, Geometria::brutto(100), 0.001);']], { hdrs: ['Geometria.h'] }))}
${TIP(F2('The CppUnitTest message shows numbers with 6 digits: <code>Expected:&lt;0.3&gt; Actual:&lt;0.3&gt;</code> – they look equal, but the test is red. That is exactly the sign the tolerance is missing.', 'The Google Test message shows the full value: <code>Which is: 0.30000000000000004</code> – you can see where the difference comes from.'))}`),
      ex: [EX(GT3([['Suma_01i02_Dokladnie', '@EQ(0.3, 0.1 + 0.2);'], ['Suma_01i02_ZTolerancja', '@NEAR(0.3, 0.1 + 0.2, 0.000001);']]), T('Dokładne porównanie double jest czerwone, z tolerancją – zielone.', 'Exact double comparison is red, with a tolerance – green.'), { green: false })],
      tasks: [
        QZ(1, T('Dlaczego wyniki typu <code>double</code> porównujemy z tolerancją?', 'Why do we compare <code>double</code> results with a tolerance?'), [T('Bo double przechowuje liczby w przybliżeniu (np. 0.1 + 0.2 ≠ 0.3)', 'Because double stores numbers approximately (e.g. 0.1 + 0.2 ≠ 0.3)'), T('Bo double jest wolniejszy', 'Because double is slower'), T('Bo framework nie umie porównać double', 'Because the framework cannot compare doubles'), T('Bo tolerancja jest wymagana przez składnię', 'Because the syntax requires a tolerance')], T('Ułamki dziesiętne nie mają dokładnego zapisu binarnego – drobne różnice są normalne.', 'Decimal fractions have no exact binary representation – tiny differences are normal.')),
        QZ(1, T('Którą asercją porównasz wynik typu double z tolerancją 0.001?', 'Which assertion compares a double result with a 0.001 tolerance?'), F2(['Assert::AreEqual(2.5, wynik, 0.001)', 'Assert::AreEqual(2.5, wynik)', 'Assert::IsTrue(wynik)', 'Assert::AreNotEqual(2.5, wynik)'], ['EXPECT_NEAR(2.5, wynik, 0.001)', 'EXPECT_EQ(2.5, wynik)', 'EXPECT_TRUE(wynik)', 'EXPECT_NE(2.5, wynik)']), F2(T('Przeciążenie AreEqual z trzecim argumentem double to wersja z tolerancją.', 'The AreEqual overload with a third double argument is the tolerance version.'), T('EXPECT_NEAR(oczekiwana, wynik, tolerancja).', 'EXPECT_NEAR(expected, result, tolerance).'))),
        RES(1, GT3([['Srednia_2i4', '@NEAR(3.0, Geometria::srednia(2, 4), 0.001);'], ['Srednia_1i2', '@NEAR(1.5, Geometria::srednia(1, 2), 0.001);'], ['Suma_Dokladnie', '@EQ(0.3, 0.1 + 0.2);']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Średnie się zgadzają, ale dokładne 0.1 + 0.2 == 0.3 jest fałszywe.', 'The averages match, but the exact 0.1 + 0.2 == 0.3 is false.')),
        FILL(1, T('Uzupełnij tolerancję (trzeci argument) – wystarczy 0.01.', 'Complete the tolerance (third argument) – 0.01 is enough.'), GT3([['Brutto_10_Zwraca12_3', F2('Assert::AreEqual(12.3, Geometria::brutto(10), ___);', 'EXPECT_NEAR(12.3, Geometria::brutto(10), ___);')]]), [['0.01', '0.001', '0.0001', '0.1']], T('Tolerancja to dopuszczalna różnica – np. 0.01.', 'The tolerance is the allowed difference – e.g. 0.01.')),
        QZ(1, F2(T('Co oznacza trzeci argument w <code>Assert::AreEqual(3.14, x, 0.01)</code>?', 'What does the third argument in <code>Assert::AreEqual(3.14, x, 0.01)</code> mean?'), T('Co oznacza trzeci argument w <code>EXPECT_NEAR(3.14, x, 0.01)</code>?', 'What does the third argument in <code>EXPECT_NEAR(3.14, x, 0.01)</code> mean?')), [T('Największą dopuszczalną różnicę między wartościami', 'The largest allowed difference between the values'), T('Liczbę miejsc po przecinku', 'The number of decimal places'), T('Komunikat błędu', 'The error message'), T('Liczbę powtórzeń', 'The number of repetitions')], T('Test przechodzi, gdy |3.14 − x| ≤ 0.01.', 'The test passes when |3.14 − x| ≤ 0.01.')),
        WHICH(2, GT3([['PoleKola_R2', '@NEAR(12.566, Geometria::poleKola(2), 0.001);'], ['PoleKola_R10', '@NEAR(314.0, Geometria::poleKola(10), 0.1);'], ['Brutto_1', '@NEAR(1.2, Geometria::brutto(1), 0.01);']]), ['Brutto_1, PoleKola_R10', '—', 'PoleKola_R2', 'Brutto_1'], T('poleKola(10) = 314.159 (różnica 0.159 &gt; 0.1), brutto(1) = 1.23 (różnica 0.03 &gt; 0.01). poleKola(2) = 12.56636 – mieści się w 0.001.', 'poleKola(10) = 314.159 (difference 0.159 &gt; 0.1), brutto(1) = 1.23 (difference 0.03 &gt; 0.01). poleKola(2) = 12.56636 – within 0.001.')),
        BUG(2, GT3([['Srednia_1i2_Zwraca1i5', '@EQ(1.5, Geometria::srednia(1, 2));'], ['Srednia_01i02_Zwraca0_15', '@EQ(0.15, Geometria::srednia(0.1, 0.2));']]), F2('Assert::AreEqual(0.15, Geometria::srednia(0.1, 0.2));', 'EXPECT_EQ(0.15, Geometria::srednia(0.1, 0.2));'), F2('Assert::AreEqual(0.15, Geometria::srednia(0.1, 0.2), 0.0001);', 'EXPECT_NEAR(0.15, Geometria::srednia(0.1, 0.2), 0.0001);'), T('(0.1 + 0.2) / 2 to w double 0.15000000000000002 – dokładne porównanie zawodzi. Potrzebna tolerancja. (1.5 da się zapisać dokładnie, dlatego pierwszy test przechodzi).', '(0.1 + 0.2) / 2 in double is 0.15000000000000002 – the exact comparison fails. A tolerance is needed. (1.5 can be stored exactly, which is why the first test passes).'), { noerr: true }),
        TESTS(2, T('Napisz test <code>poleKola</code> dla r = 3 (oczekiwane ≈ 28.274) z tolerancją 0.001.', 'Write a test of <code>poleKola</code> for r = 3 (expected ≈ 28.274) with a 0.001 tolerance.'), { 'Geometria.h': GEO }, 'GeometriaTest.cpp', UT('GeometriaTest', [['PoleKola_R3', '\n']], { hdrs: ['Geometria.h'] }), UT('GeometriaTest', [['PoleKola_R3', '@NEAR(28.274, Geometria::poleKola(3), 0.001);']], { hdrs: ['Geometria.h'] }),
          [[T('pi zaokrąglone do 3.14', 'pi rounded to 3.14'), '3.14159 * r * r', '3.14 * r * r'], [T('2 * pi * r (obwód)', '2 * pi * r (circumference)'), '3.14159 * r * r', '2 * 3.14159 * r'], [T('pi * r', 'pi * r'), '3.14159 * r * r', '3.14159 * r']],
          T(`${A.NEAR.split('(')[0]}(28.274, Geometria::poleKola(3), 0.001) – 3.14159 × 9 = 28.27431.`, `${A.NEAR.split('(')[0]}(28.274, Geometria::poleKola(3), 0.001) – 3.14159 × 9 = 28.27431.`)),
        RES(2, GT3([['Tolerancja_Za_Mala', '@NEAR(3.14, Geometria::poleKola(1), 0.0001);'], ['Tolerancja_Dobra', '@NEAR(3.14, Geometria::poleKola(1), 0.01);']]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('3.14159 − 3.14 = 0.00159: mieści się w 0.01, ale nie w 0.0001.', '3.14159 − 3.14 = 0.00159: within 0.01, but not within 0.0001.')),
        QZ(3, T('Jak dobrać tolerancję dla ceny w złotych liczonej w double?', 'How do you choose the tolerance for a price in złoty computed as a double?'), [T('Mniejszą niż najmniejsza ważna różnica, np. 0.001 (mniej niż 1 grosz)', 'Smaller than the smallest meaningful difference, e.g. 0.001 (less than 1 grosz)'), T('Jak największą, np. 10', 'As large as possible, e.g. 10'), T('Zawsze 0', 'Always 0'), T('Równą oczekiwanej cenie', 'Equal to the expected price')], T('Za duża tolerancja przepuści błędy (np. pomyłkę o 1 zł), za mała – złapie szum zaokrągleń.', 'Too big a tolerance lets bugs through (e.g. a 1 zł mistake), too small catches rounding noise.')),
        TESTS(3, T('Metoda <code>srednia</code> ma zwracać średnią ułamkową. Napisz test, który wykryje wersję z dzieleniem całkowitym <code>(int)(a + b) / 2</code>.', 'The <code>srednia</code> method must return a fractional average. Write a test that catches the version with integer division <code>(int)(a + b) / 2</code>.'), { 'Geometria.h': GEO }, 'GeometriaTest.cpp', UT('GeometriaTest', [['Srednia_NieparzystaSuma', '\n']], { hdrs: ['Geometria.h'] }), UT('GeometriaTest', [['Srednia_NieparzystaSuma', '@NEAR(2.5, Geometria::srednia(2, 3), 0.0001);']], { hdrs: ['Geometria.h'] }),
          [[T('dzielenie całkowite', 'integer division'), 'return (a + b) / 2;', 'return (int)(a + b) / 2;'], [T('brak nawiasu', 'missing parentheses'), 'return (a + b) / 2;', 'return a + b / 2;']],
          T('Suma nieparzysta (2 + 3 = 5) daje 2.5 – wersja całkowita zwróci 2.', 'An odd sum (2 + 3 = 5) gives 2.5 – the integer version returns 2.')),
        QZ(3, F2(T('Test <code>Assert::AreEqual(0.3, 0.1 + 0.2);</code> jest czerwony, a komunikat to <code>Expected:&lt;0.3&gt; Actual:&lt;0.3&gt;</code>. Dlaczego obie wartości wyglądają tak samo?', 'The test <code>Assert::AreEqual(0.3, 0.1 + 0.2);</code> is red and the message is <code>Expected:&lt;0.3&gt; Actual:&lt;0.3&gt;</code>. Why do both values look the same?'), T('Kiedy <code>EXPECT_DOUBLE_EQ(0.3, 0.1 + 0.2)</code> przejdzie, a <code>EXPECT_EQ(0.3, 0.1 + 0.2)</code> nie?', 'When does <code>EXPECT_DOUBLE_EQ(0.3, 0.1 + 0.2)</code> pass while <code>EXPECT_EQ(0.3, 0.1 + 0.2)</code> does not?')),
          F2([T('Komunikat zaokrągla do 6 cyfr, a różnica jest na 17. miejscu', 'The message rounds to 6 digits, and the difference is at the 17th place'), T('To błąd frameworka', 'It is a framework bug'), T('0.1 + 0.2 to int', '0.1 + 0.2 is an int'), T('Test jest naprawdę zielony', 'The test is actually green')], [T('Zawsze – DOUBLE_EQ akceptuje różnicę kilku ostatnich bitów', 'Always – DOUBLE_EQ accepts a difference in the last few bits'), T('Nigdy', 'Never'), T('Tylko w trybie Release', 'Only in Release'), T('Gdy dopiszemy komunikat', 'When we add a message')]),
          F2(T('ToString(double) pokazuje 6 cyfr znaczących – prawdziwa wartość to 0.30000000000000004.', 'ToString(double) shows 6 significant digits – the real value is 0.30000000000000004.'), T('0.30000000000000004 i 0.3 różnią się o 1 ULP – DOUBLE_EQ dopuszcza do 4 ULP.', '0.30000000000000004 and 0.3 differ by 1 ULP – DOUBLE_EQ allows up to 4 ULP.'))),
        OUT(2, { 'main.cpp': MAINC('double x = 0.1 + 0.2;\ncout << (x == 0.3) << " " << (x - 0.3 < 0.000001) << endl;') }, ['0 1', '1 1', '1 0', '0 0'], T('<code>cout</code> wypisuje bool jako 0/1: dokładna równość jest fałszywa, a różnica jest mniejsza niż 0.000001.', '<code>cout</code> prints bool as 0/1: exact equality is false, and the difference is below 0.000001.'), { main: 'main.cpp' }),
      ],
    },
  ],
});

// zadania praktyczne
MORE('asercje', 0, [
  TESTS(1, T('Napisz test <code>najlepsza</code> z dwiema asercjami: najlepsza(3, 8) = 8 i najlepsza(9, 2) = 9.', 'Write a test of <code>najlepsza</code> with two assertions: najlepsza(3, 8) = 8 and najlepsza(9, 2) = 9.'), { 'Oceny.h': OCENY }, 'OcenyTest.cpp', UT('OcenyTest', [['Najlepsza_ZwracaWieksza', '\n']], { hdrs: ['Oceny.h'] }),
    UT('OcenyTest', [['Najlepsza_ZwracaWieksza', '@EQ(8, Oceny::najlepsza(3, 8));\n@EQ(9, Oceny::najlepsza(9, 2));']], { hdrs: ['Oceny.h'] }),
    [[T('zwraca mniejszą', 'returns the smaller one'), 'return a > b ? a : b;', 'return a < b ? a : b;'], [T('zawsze pierwszy argument', 'always the first argument'), 'return a > b ? a : b;', 'return a;'], [T('zawsze drugi argument', 'always the second argument'), 'return a > b ? a : b;', 'return b;']],
    T('Raz większa jest pierwsza, raz druga – tak wykryjesz funkcję, która zawsze zwraca ten sam argument.', 'Once the bigger one is first, once second – this catches a function that always returns the same argument.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Oceny</code> funkcję <code>static int najgorsza(int a, int b)</code>.', 'The tests are ready. Add <code>static int najgorsza(int a, int b)</code> to the <code>Oceny</code> class.'), { 'OcenyTest.cpp': UT('OcenyTest', [['Najgorsza_3i5_Zwraca3', '@EQ(3, Oceny::najgorsza(3, 5));'], ['Najgorsza_6i1_Zwraca1', '@EQ(1, Oceny::najgorsza(6, 1));'], ['Najgorsza_Rowne_Zwraca4', '@EQ(4, Oceny::najgorsza(4, 4));'], ['Najgorsza_NieJestNajlepsza', '@NE(Oceny::najlepsza(2, 5), Oceny::najgorsza(2, 5));']], { hdrs: ['Oceny.h'] }) }, 'Oceny.h', OCENY.replace('\n};', '\n\n    // TODO: static int najgorsza(int a, int b)\n};'), OCENY.replace('\n};', '\n\n    static int najgorsza(int a, int b)\n    {\n        return a < b ? a : b;\n    }\n};'), T('Odwrotność <code>najlepsza</code>: <code>return a &lt; b ? a : b;</code>', 'The opposite of <code>najlepsza</code>: <code>return a &lt; b ? a : b;</code>')),
]);
MORE('asercje', 1, [
  TESTS(1, T(`Napisz test <code>zdal</code> z dwiema asercjami logicznymi: ocena 6 → zdał (${A.TRUE}), ocena 1 → nie zdał (${A.FALSE}).`, `Write a test of <code>zdal</code> with two logical assertions: grade 6 → passed (${A.TRUE}), grade 1 → failed (${A.FALSE}).`), { 'Oceny.h': OCENY }, 'OcenyTest.cpp', UT('OcenyTest', [['Zdal_6iJeden', '\n']], { hdrs: ['Oceny.h'] }),
    UT('OcenyTest', [['Zdal_6iJeden', '@TRUE(Oceny::zdal(6));\n@FALSE(Oceny::zdal(1));']], { hdrs: ['Oceny.h'] }),
    [[T('zawsze true', 'always true'), 'return ocena >= 2;', 'return true;'], [T('zawsze false', 'always false'), 'return ocena >= 2;', 'return false;'], [T('odwrócony warunek', 'the inverted condition'), 'return ocena >= 2;', 'return ocena <= 2;']],
    T(`${A.TRUE}(Oceny::zdal(6)) i ${A.FALSE}(Oceny::zdal(1)).`, `${A.TRUE}(Oceny::zdal(6)) and ${A.FALSE}(Oceny::zdal(1)).`)),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Oceny</code> funkcję <code>static bool czyPoprawna(int ocena)</code> – true tylko dla ocen 1–6.', 'The tests are ready. Add <code>static bool czyPoprawna(int ocena)</code> to the <code>Oceny</code> class – true only for grades 1–6.'), { 'OcenyTest.cpp': UT('OcenyTest', [['CzyPoprawna_0_False', '@FALSE(Oceny::czyPoprawna(0));'], ['CzyPoprawna_1_True', '@TRUE(Oceny::czyPoprawna(1));'], ['CzyPoprawna_6_True', '@TRUE(Oceny::czyPoprawna(6));'], ['CzyPoprawna_7_False', '@FALSE(Oceny::czyPoprawna(7));'], ['CzyPoprawna_ZgodnaZeSlownie', 'for (int o = -2; o <= 9; o++)\n{\n    @EQ(Oceny::czyPoprawna(o), Oceny::slownie(o) != "brak");\n}']], { hdrs: ['Oceny.h'], std: true }) }, 'Oceny.h', OCENY.replace('\n};', '\n\n    // TODO: static bool czyPoprawna(int ocena)\n};'), OCENY.replace('\n};', '\n\n    static bool czyPoprawna(int ocena)\n    {\n        return ocena >= 1 && ocena <= 6;\n    }\n};'), T('Dwa warunki połączone <code>&amp;&amp;</code>: <code>ocena &gt;= 1 &amp;&amp; ocena &lt;= 6</code>. Ostatni test porównuje wynik z <code>slownie</code> dla zakresu −2…9.', 'Two conditions joined with <code>&amp;&amp;</code>: <code>ocena &gt;= 1 &amp;&amp; ocena &lt;= 6</code>. The last test compares the result with <code>slownie</code> for −2…9.')),
]);
MORE('asercje', 2, [
  TESTS(2, T('Napisz test <code>brutto</code>: 10 zł netto to 12,30 zł brutto (tolerancja 0.001).', 'Write a test of <code>brutto</code>: 10 zł net is 12.30 zł gross (tolerance 0.001).'), { 'Geometria.h': GEO }, 'GeometriaTest.cpp', UT('GeometriaTest', [['Brutto_10_Zwraca12_3', '\n']], { hdrs: ['Geometria.h'] }),
    UT('GeometriaTest', [['Brutto_10_Zwraca12_3', '@NEAR(12.3, Geometria::brutto(10), 0.001);']], { hdrs: ['Geometria.h'] }),
    [[T('przestawione cyfry 1.32', 'swapped digits 1.32'), 'netto * 1.23', 'netto * 1.32'], [T('dodaje 1.23', 'adds 1.23'), 'netto * 1.23', 'netto + 1.23'], [T('zaokrągla do złotych', 'rounds to whole złoty'), 'return netto * 1.23;', 'return (int)(netto * 1.23);']],
    T(`${A.NEAR}(12.3, Geometria::brutto(10), 0.001) – 0.1 · 3 nie jest w double dokładne, dlatego tolerancja.`, `${A.NEAR}(12.3, Geometria::brutto(10), 0.001) – 0.1 · 3 is not exact in double, hence the tolerance.`)),
  TESTS(3, T('Napisz test <code>poleKola</code>, który wykryje zbyt zgrubne π (3.14 zamiast 3.14159) oraz wzór na obwód (2πr). Dobierz promień i tolerancję.', 'Write a test of <code>poleKola</code> that catches too rough a π (3.14 instead of 3.14159) and the circumference formula (2πr). Choose the radius and the tolerance.'), { 'Geometria.h': GEO }, 'GeometriaTest.cpp', UT('GeometriaTest', [['PoleKola_DokladnePi', '\n']], { hdrs: ['Geometria.h'] }),
    UT('GeometriaTest', [['PoleKola_DokladnePi', '@NEAR(314.159, Geometria::poleKola(10), 0.01);']], { hdrs: ['Geometria.h'] }),
    [[T('π = 3.14', 'π = 3.14'), 'return 3.14159 * r * r;', 'return 3.14 * r * r;'], [T('obwód zamiast pola', 'circumference instead of area'), 'return 3.14159 * r * r;', 'return 2 * 3.14159 * r;'], [T('bez drugiego r', 'without the second r'), 'return 3.14159 * r * r;', 'return 3.14159 * r;']],
    T('Dla r = 10 pole to 314.159, a przy π = 3.14 wychodzi 314.0 – tolerancja musi być mniejsza niż różnica (np. 0.01). Za duża tolerancja przepuści błąd.', 'For r = 10 the area is 314.159, and with π = 3.14 it is 314.0 – the tolerance must be smaller than the difference (e.g. 0.01). Too big a tolerance lets the bug through.')),
]);
