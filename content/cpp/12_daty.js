// Dział 12: Daty – lata przestępne, własna struktura Data (następny dzień, dni między datami), wiek z datą „dziś” jako parametrem
const KALEND = HDR(c`class Kalendarz
{
public:
    static bool czyPrzestepny(int rok)
    {
        return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;
    }

    static int dniWMiesiacu(int rok, int miesiac)
    {
        switch (miesiac)
        {
        case 2:
            return czyPrzestepny(rok) ? 29 : 28;
        case 4:
        case 6:
        case 9:
        case 11:
            return 30;
        default:
            return 31;
        }
    }
};`);
const KL = (tests, o, src) => ({ 'Kalendarz.h': src || KALEND, 'KalendarzTest.cpp': UT('KalendarzTest', tests, Object.assign({ hdrs: ['Kalendarz.h'] }, o)) });
const DATA = HDR(c`struct Data
{
    int rok;
    int miesiac;
    int dzien;

    bool operator==(const Data& o) const
    {
        return rok == o.rok && miesiac == o.miesiac && dzien == o.dzien;
    }
};

class Daty
{
public:
    static bool poprawna(const Data& x)
    {
        return x.miesiac >= 1 && x.miesiac <= 12 && x.dzien >= 1 && x.dzien <= Kalendarz::dniWMiesiacu(x.rok, x.miesiac);
    }

    // czy a jest wcześniej niż b
    static bool przed(const Data& a, const Data& b)
    {
        if (a.rok != b.rok)
        {
            return a.rok < b.rok;
        }
        if (a.miesiac != b.miesiac)
        {
            return a.miesiac < b.miesiac;
        }
        return a.dzien < b.dzien;
    }

    static Data nastepny(Data x)
    {
        x.dzien++;
        if (x.dzien > Kalendarz::dniWMiesiacu(x.rok, x.miesiac))
        {
            x.dzien = 1;
            x.miesiac++;
            if (x.miesiac > 12)
            {
                x.miesiac = 1;
                x.rok++;
            }
        }
        return x;
    }

    // liczba dni od a do b; a nie może być później niż b
    static int dniMiedzy(Data a, const Data& b)
    {
        if (przed(b, a))
        {
            throw std::invalid_argument("Zla kolejnosc dat");
        }
        int n = 0;
        while (!(a == b))
        {
            a = nastepny(a);
            n++;
        }
        return n;
    }
};`, { hdrs: ['Kalendarz.h'], inc: ['stdexcept'] });
const DT = (tests, o, src) => ({ 'Kalendarz.h': KALEND, 'Data.h': src || DATA, 'DataTest.cpp': UT('DataTest', tests, Object.assign({ hdrs: ['Data.h'] }, o)) });
const OSOBA = HDR(c`class Osoba
{
public:
    // wiek w pełnych latach w dniu "dzis" – datę podajemy z zewnątrz, żeby test był powtarzalny
    static int wiek(const Data& urodzenie, const Data& dzis)
    {
        if (Daty::przed(dzis, urodzenie))
        {
            throw std::invalid_argument("Data urodzenia z przyszlosci");
        }
        int lata = dzis.rok - urodzenie.rok;
        if (dzis.miesiac < urodzenie.miesiac || (dzis.miesiac == urodzenie.miesiac && dzis.dzien < urodzenie.dzien))
        {
            lata--;
        }
        return lata;
    }
};`, { hdrs: ['Data.h'] });
const OS = (tests, o, src) => ({ 'Kalendarz.h': KALEND, 'Data.h': DATA, 'Osoba.h': src || OSOBA, 'OsobaTest.cpp': UT('OsobaTest', tests, Object.assign({ hdrs: ['Osoba.h'] }, o)) });
const DD = (y, m, d) => `Data{ ${y}, ${m}, ${d} }`;

CH({
  id: 'daty',
  icon: { strazak: '📅', fotograf: '🗓️', nauczyciel: '🎂' },
  name: { neutral: T('Daty i czas', 'Dates and time'), strazak: T('Grafik dyżurów', 'The duty roster'), fotograf: T('Kalendarz sesji', 'The session calendar'), nauczyciel: T('Kalendarz szkolny', 'The school calendar') },
  topic: T('lata przestępne, liczba dni w miesiącu, własna struktura Data i operator==, następny dzień (koniec miesiąca, roku, 29 lutego), dni między datami, wiek z datą „dziś” jako parametrem', 'leap years, days in a month, an own Data struct and operator==, the next day (end of month, year, 29 February), days between dates, age with “today” as a parameter'),
  outcomes: T('Testuje obliczenia na datach z przypadkami szczególnymi (29 lutego, przełom miesiąca i roku, urodziny dziś) i tak, żeby wynik nie zależał od dnia uruchomienia testów.', 'Tests date calculations with special cases (29 February, end of month and year, birthday today) so that the result does not depend on the day the tests run.'),
  lessons: [
    {
      id: 'cpp-przestepne', title: T('Lata przestępne', 'Leap years'),
      theory: T(`<p>Rok jest przestępny, gdy dzieli się przez 4, ale nie przez 100 – <b>chyba że</b> dzieli się przez 400. Reguła ma trzy warunki, więc potrzebujemy co najmniej czterech przypadków testowych:</p>
${PRE(KALEND)}
${TABLE(['rok', 'reguła', 'przestępny?'], [['2024', 'dzieli się przez 4', 'tak'], ['2023', 'nie dzieli się przez 4', 'nie'], ['1900', 'dzieli się przez 100', 'nie'], ['2000', 'dzieli się przez 400', 'tak']])}
${TIP('Lata 1900 i 2000 to najważniejsze przypadki – większość błędnych wersji (np. tylko <code>rok % 4 == 0</code>) myli się właśnie dla nich.')}`,
      `<p>A year is a leap year when it divides by 4 but not by 100 – <b>unless</b> it divides by 400. The rule has three conditions, so we need at least four test cases:</p>
${PRE(KALEND)}
${TABLE(['year', 'rule', 'leap?'], [['2024', 'divides by 4', 'yes'], ['2023', 'does not divide by 4', 'no'], ['1900', 'divides by 100', 'no'], ['2000', 'divides by 400', 'yes']])}
${TIP('The years 1900 and 2000 are the most important cases – most buggy versions (e.g. only <code>rok % 4 == 0</code>) go wrong exactly there.')}`),
      ex: [EX(KL([['CzyPrzestepny_2024_Tak', '@TRUE(Kalendarz::czyPrzestepny(2024));'], ['CzyPrzestepny_1900_Nie', '@FALSE(Kalendarz::czyPrzestepny(1900));'], ['CzyPrzestepny_2000_Tak', '@TRUE(Kalendarz::czyPrzestepny(2000));'], ['DniWMiesiacu_Luty2023_28', '@EQ(28, Kalendarz::dniWMiesiacu(2023, 2));']]), T('Trzy gałęzie reguły i luty w roku zwykłym.', 'Three branches of the rule and February in an ordinary year.'))],
      tasks: [
        QZ(1, T('Który rok jest przestępny?', 'Which year is a leap year?'), ['2000', '1900', '2023', '2100'], T('2000 dzieli się przez 400.', '2000 divides by 400.')),
        QZ(1, T('Ile dni ma kwiecień?', 'How many days does April have?'), ['30', '31', '28', '29'], T('Kwiecień, czerwiec, wrzesień i listopad mają po 30 dni.', 'April, June, September and November have 30 days each.')),
        RES(1, KL([['A', '@TRUE(Kalendarz::czyPrzestepny(2020));'], ['B', '@EQ(29, Kalendarz::dniWMiesiacu(2024, 2));'], ['C', '@TRUE(Kalendarz::czyPrzestepny(2100));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('2100 dzieli się przez 100, ale nie przez 400 – nie jest przestępny.', '2100 divides by 100 but not by 400 – it is not a leap year.')),
        FILL(1, T('Uzupełnij liczbę dni lutego w roku przestępnym.', 'Complete the number of days of February in a leap year.'), KL([['Luty2024', '@EQ(___, Kalendarz::dniWMiesiacu(2024, 2));']]), ['29'], T('2024 jest przestępny.', '2024 is a leap year.')),
        OUT(1, { 'Kalendarz.h': KALEND, 'main.cpp': MAINC('cout << Kalendarz::dniWMiesiacu(2023, 1) << " " << Kalendarz::dniWMiesiacu(2023, 9) << " " << Kalendarz::dniWMiesiacu(1900, 2) << endl;', { hdrs: ['Kalendarz.h'] }) }, ['31 30 28', '31 31 28', '31 30 29', '30 30 28'], T('Styczeń 31, wrzesień 30, luty 1900 – 28 (1900 nie jest przestępny).', 'January 31, September 30, February 1900 – 28 (1900 is not a leap year).'), { main: 'main.cpp' }),
        BUG(2, KL([['CzyPrzestepny_1900_Nie', '@FALSE(Kalendarz::czyPrzestepny(1900));']], {}, KALEND.replace('return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0;')), 'return rok % 4 == 0;', '        return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', T('Uproszczona reguła „co 4 lata” myli się dla lat podzielnych przez 100.', 'The simplified “every 4 years” rule is wrong for years divisible by 100.'), { noerr: true, file: 'Kalendarz.h' }),
        TESTS(2, T('Napisz testy <code>czyPrzestepny</code> dla lat 1900 (nie) i 2000 (tak).', 'Write tests of <code>czyPrzestepny</code> for the years 1900 (no) and 2000 (yes).'), { 'Kalendarz.h': KALEND }, 'KalendarzTest.cpp', UT('KalendarzTest', [['CzyPrzestepny_1900', '\n'], ['CzyPrzestepny_2000', '\n']], { hdrs: ['Kalendarz.h'] }),
          UT('KalendarzTest', [['CzyPrzestepny_1900', '@FALSE(Kalendarz::czyPrzestepny(1900));'], ['CzyPrzestepny_2000', '@TRUE(Kalendarz::czyPrzestepny(2000));']], { hdrs: ['Kalendarz.h'] }),
          [[T('tylko % 4', 'only % 4'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0;'], [T('bez reguły 400', 'no 400 rule'), ' || rok % 400 == 0;', ';'], [T('odwrócony warunek 100', 'the inverted 100 condition'), 'rok % 100 != 0', 'rok % 100 == 0']],
          T('1900 łapie brak wyjątku „co 100 lat”, 2000 – brak reguły 400.', '1900 catches the missing “every 100 years” exception, 2000 – the missing 400 rule.'), { min: 2 }),
        WHICH(2, KL([['A_Grudzien', '@EQ(31, Kalendarz::dniWMiesiacu(2023, 12));'], ['B_Listopad', '@EQ(31, Kalendarz::dniWMiesiacu(2023, 11));'], ['C_Luty1600', '@EQ(29, Kalendarz::dniWMiesiacu(1600, 2));']]), ['B_Listopad', '—', 'C_Luty1600', 'B_Listopad, C_Luty1600'], T('Listopad ma 30 dni. 1600 dzieli się przez 400 – luty ma 29 dni.', 'November has 30 days. 1600 divides by 400 – February has 29 days.')),
        FILL(2, T('Uzupełnij brakujący miesiąc z 30 dniami.', 'Complete the missing month with 30 days.'), KL([['Wrzesien_30', '@EQ(30, Kalendarz::dniWMiesiacu(2023, 9));'], ['Lipiec_31', '@EQ(31, Kalendarz::dniWMiesiacu(2023, 7));']], {}, KALEND.replace('        case 9:\n', '        case ___:\n')), ['9'], T('Wrzesień to 9. miesiąc.', 'September is the 9th month.'), { file: 'Kalendarz.h' }),
        QZ(2, T('W <code>switch</code> kilka etykiet <code>case 4: case 6: …</code> stoi jedna pod drugą bez <code>return</code>. Co to oznacza?', 'In the <code>switch</code> several labels <code>case 4: case 6: …</code> stand one below another with no <code>return</code>. What does it mean?'), [T('Wszystkie te miesiące wykonują ten sam kod (return 30)', 'All those months run the same code (return 30)'), T('Błąd kompilacji', 'A compile error'), T('Tylko case 11 zwraca 30', 'Only case 11 returns 30'), T('Każdy z nich zwraca 31', 'Each of them returns 31')], T('Puste etykiety „przechodzą” (fall-through) do następnej instrukcji.', 'Empty labels “fall through” to the next statement.')),
        TESTS(3, T('Napisz test, który wykryje <code>dniWMiesiacu</code>, w którym zgubiono <code>case 6:</code> (czerwiec dostaje 31 dni).', 'Write a test that catches <code>dniWMiesiacu</code> where <code>case 6:</code> was lost (June gets 31 days).'), { 'Kalendarz.h': KALEND }, 'KalendarzTest.cpp', UT('KalendarzTest', [['DniWMiesiacu_Czerwiec', '\n']], { hdrs: ['Kalendarz.h'] }),
          UT('KalendarzTest', [['DniWMiesiacu_Czerwiec', '@EQ(30, Kalendarz::dniWMiesiacu(2023, 6));']], { hdrs: ['Kalendarz.h'] }),
          [[T('brak case 6', 'no case 6'), '        case 6:\n', '']],
          T('Jeden test dla czerwca: oczekiwane 30.', 'One test for June: expected 30.')),
        RES(3, KL([['Rok0', '@TRUE(Kalendarz::czyPrzestepny(0));'], ['Rok2400', '@TRUE(Kalendarz::czyPrzestepny(2400));'], ['Miesiac13', '@EQ(31, Kalendarz::dniWMiesiacu(2023, 13));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('0 i 2400 dzielą się przez 400. Miesiąc 13 trafia do default i dostaje 31 – test przechodzi, choć to pokazuje brak walidacji!', '0 and 2400 divide by 400. Month 13 goes to default and gets 31 – the test passes, though it reveals missing validation!')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kalendarz</code> metodę <code>static int dniWRoku(int rok)</code>.', 'The tests are ready. Add <code>static int dniWRoku(int rok)</code> to the <code>Kalendarz</code> class.'), { 'KalendarzTest.cpp': UT('KalendarzTest', [['DniWRoku_2024', '@EQ(366, Kalendarz::dniWRoku(2024));'], ['DniWRoku_1900', '@EQ(365, Kalendarz::dniWRoku(1900));']], { hdrs: ['Kalendarz.h'] }) }, 'Kalendarz.h', KALEND.replace('    static int dniWMiesiacu', '    // TODO: static int dniWRoku(int rok)\n\n    static int dniWMiesiacu'), KALEND.replace('    static int dniWMiesiacu', '    static int dniWRoku(int rok)\n    {\n        return czyPrzestepny(rok) ? 366 : 365;\n    }\n\n    static int dniWMiesiacu'), T('<code>return czyPrzestepny(rok) ? 366 : 365;</code>', '<code>return czyPrzestepny(rok) ? 366 : 365;</code>')),
      ],
    },
    {
      id: 'cpp-data', title: T('Struktura Data i następny dzień', 'The Data struct and the next day'),
      theory: T(`<p>Datę trzymamy w prostej strukturze z trzema polami. Operator <code>==</code> pozwala porównać dwie daty w teście.</p>
${PRE(DATA)}
${TABLE(['data', 'nastepny', 'przypadek'], [['2024-05-10', '2024-05-11', 'zwykły dzień'], ['2024-04-30', '2024-05-01', 'koniec miesiąca 30-dniowego'], ['2024-02-28', '2024-02-29', 'rok przestępny'], ['2023-02-28', '2023-03-01', 'rok zwykły'], ['2024-12-31', '2025-01-01', 'koniec roku']])}
${TIP(F2('<code>Assert::AreEqual</code> dla własnego typu wymaga specjalizacji <code>ToString&lt;Data&gt;</code> (inaczej błąd C2338) – dlatego porównujemy <code>Assert::IsTrue(a == b)</code> albo pole po polu.', '<code>EXPECT_EQ(a, b)</code> działa dzięki <code>operator==</code>, ale przy porażce gtest wypisze bajty obiektu („12-byte object &lt;…&gt;”) – czytelniej porównać pole po polu albo dopisać <code>operator&lt;&lt;</code>. Uwaga: <code>EXPECT_TRUE(d == Data{ 2025, 1, 1 })</code> się nie skompiluje – przecinki w klamrach dzielą argumenty makra (C4002). Użyj zmiennej albo dodatkowych nawiasów.'))}`,
      `<p>We keep a date in a simple struct with three fields. The <code>==</code> operator lets a test compare two dates.</p>
${PRE(DATA)}
${TABLE(['date', 'nastepny', 'case'], [['2024-05-10', '2024-05-11', 'an ordinary day'], ['2024-04-30', '2024-05-01', 'end of a 30-day month'], ['2024-02-28', '2024-02-29', 'a leap year'], ['2023-02-28', '2023-03-01', 'an ordinary year'], ['2024-12-31', '2025-01-01', 'end of the year']])}
${TIP(F2('<code>Assert::AreEqual</code> for your own type needs a <code>ToString&lt;Data&gt;</code> specialisation (otherwise error C2338) – so we compare with <code>Assert::IsTrue(a == b)</code> or field by field.', '<code>EXPECT_EQ(a, b)</code> works thanks to <code>operator==</code>, but on failure gtest prints the object bytes (“12-byte object &lt;…&gt;”) – it is clearer to compare field by field or add <code>operator&lt;&lt;</code>. Note: <code>EXPECT_TRUE(d == Data{ 2025, 1, 1 })</code> does not compile – commas inside braces split the macro arguments (C4002). Use a variable or extra parentheses.'))}`),
      ex: [EX(DT([['Nastepny_KoniecRoku', `Data n = Daty::nastepny(${DD(2024, 12, 31)});\n@EQ(2025, n.rok);\n@EQ(1, n.miesiac);\n@EQ(1, n.dzien);`], ['Nastepny_29Lutego', `Data oczekiwana{ 2024, 2, 29 };\n@TRUE(Daty::nastepny(${DD(2024, 2, 28)}) == oczekiwana);`], ['Poprawna_30Lutego_Nie', `@FALSE(Daty::poprawna(${DD(2024, 2, 30)}));`]]), T('Przełom roku pole po polu, 29 lutego operatorem == i walidacja daty.', 'The year end field by field, 29 February with operator== and date validation.'))],
      tasks: [
        QZ(1, T('Jaki jest następny dzień po 2023-02-28?', 'What is the next day after 2023-02-28?'), ['2023-03-01', '2023-02-29', '2023-03-00', '2023-02-01'], T('2023 nie jest przestępny – luty ma 28 dni.', '2023 is not a leap year – February has 28 days.')),
        QZ(1, T('Jak w teście utworzyć datę 1 maja 2024?', 'How do you create the date 1 May 2024 in a test?'), ['Data d{ 2024, 5, 1 };', 'Data d(1, 5, 2024);', 'Data d = "2024-05-01";', 'Data d = 2024.5.1;'], T('Inicjalizacja klamrowa w kolejności pól: rok, miesiąc, dzień.', 'Brace initialisation in field order: year, month, day.')),
        RES(1, DT([['A', `@TRUE(Daty::poprawna(${DD(2024, 2, 29)}));`], ['B', `@TRUE(Daty::poprawna(${DD(2023, 2, 29)}));`], ['C', `@FALSE(Daty::poprawna(${DD(2024, 13, 1)}));`]]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('29 lutego 2023 nie istnieje – B jest czerwony.', '29 February 2023 does not exist – B is red.')),
        FILL(1, T('Uzupełnij oczekiwany miesiąc po 30 kwietnia.', 'Complete the expected month after 30 April.'), DT([['Nastepny_30Kwietnia', `Data n = Daty::nastepny(${DD(2024, 4, 30)});\n@EQ(___, n.miesiac);\n@EQ(1, n.dzien);`]]), ['5'], T('Po 30 kwietnia jest 1 maja.', 'After 30 April comes 1 May.')),
        OUT(1, { 'Kalendarz.h': KALEND, 'Data.h': DATA, 'main.cpp': MAINC(`Data d = Daty::nastepny(${DD(2024, 1, 31)});\ncout << d.rok << "-" << d.miesiac << "-" << d.dzien << endl;`, { hdrs: ['Data.h'] }) }, ['2024-2-1', '2024-1-32', '2024-02-01', '2024-2-0'], T('Po 31 stycznia jest 1 lutego; int wypisuje się bez zera wiodącego.', 'After 31 January comes 1 February; an int prints without a leading zero.'), { main: 'main.cpp' }),
        BUG(2, DT([['Nastepny_KoniecRoku', `Data n = Daty::nastepny(${DD(2024, 12, 31)});\n@EQ(2025, n.rok);\n@EQ(1, n.miesiac);`]], {}, DATA.replace('if (x.miesiac > 12)', 'if (x.miesiac > 13)')), 'if (x.miesiac > 13)', '            if (x.miesiac > 12)', T('Po grudniu pojawia się miesiąc 13 – rok się nie zmienia.', 'After December month 13 appears – the year does not change.'), { noerr: true, file: 'Data.h' }),
        TESTS(2, T('Napisz testy <code>nastepny</code>: koniec roku (2024-12-31 → 2025-01-01) i 28 lutego w roku przestępnym (→ 29 lutego).', 'Write tests of <code>nastepny</code>: the year end (2024-12-31 → 2025-01-01) and 28 February in a leap year (→ 29 February).'), { 'Kalendarz.h': KALEND, 'Data.h': DATA }, 'DataTest.cpp', UT('DataTest', [['Nastepny_KoniecRoku', '\n'], ['Nastepny_LutyPrzestepny', '\n']], { hdrs: ['Data.h'] }),
          UT('DataTest', [['Nastepny_KoniecRoku', `Data oczekiwana{ 2025, 1, 1 };\n@TRUE(Daty::nastepny(${DD(2024, 12, 31)}) == oczekiwana);`], ['Nastepny_LutyPrzestepny', `Data oczekiwana{ 2024, 2, 29 };\n@TRUE(Daty::nastepny(${DD(2024, 2, 28)}) == oczekiwana);`]], { hdrs: ['Data.h'] }),
          [[T('rok się nie zmienia', 'the year does not change'), 'x.rok++;', ';', 'Data.h'], [T('miesiąc nie wraca do 1', 'the month does not go back to 1'), 'x.miesiac = 1;\n                x.rok++;', 'x.rok++;', 'Data.h'], [T('luty zawsze 28', 'February always 28'), 'if (x.dzien > Kalendarz::dniWMiesiacu(x.rok, x.miesiac))', 'if (x.dzien > (x.miesiac == 2 ? 28 : Kalendarz::dniWMiesiacu(x.rok, x.miesiac)))', 'Data.h']],
          T('Porównuj całe daty operatorem == – wykryjesz błąd w dowolnym polu.', 'Compare whole dates with operator== – you catch a bug in any field.'), { min: 2 }),
        WHICH(2, DT([['A_Przed', `@TRUE(Daty::przed(${DD(2023, 12, 31)}, ${DD(2024, 1, 1)}));`], ['B_TenSam', `@TRUE(Daty::przed(${DD(2024, 1, 1)}, ${DD(2024, 1, 1)}));`], ['C_Miesiac', `@FALSE(Daty::przed(${DD(2024, 3, 1)}, ${DD(2024, 2, 29)}));`]]), ['B_TenSam', '—', 'A_Przed', 'B_TenSam, C_Miesiac'], T('Ta sama data nie jest „wcześniej” – przed zwraca false.', 'The same date is not “earlier” – przed returns false.')),
        FILL(2, T('Uzupełnij warunek poprawnego dnia.', 'Complete the valid day condition.'), DT([['Poprawna_31Stycznia', `@TRUE(Daty::poprawna(${DD(2024, 1, 31)}));`], ['Poprawna_32Stycznia', `@FALSE(Daty::poprawna(${DD(2024, 1, 32)}));`], ['Poprawna_Dzien0', `@FALSE(Daty::poprawna(${DD(2024, 1, 0)}));`]], {}, DATA.replace('x.dzien >= 1 && x.dzien <= Kalendarz', 'x.dzien >= ___ && x.dzien <= Kalendarz')), ['1'], T('Dni liczymy od 1.', 'Days count from 1.'), { file: 'Data.h' }),
        QZ(2, T(F2('Dlaczego <code>Assert::AreEqual(oczekiwana, wynik)</code> dla dwóch obiektów Data się nie kompiluje?', 'Dlaczego przy porażce <code>EXPECT_EQ(oczekiwana, wynik)</code> dla Data widać „12-byte object &lt;…&gt;”?'), F2('Why does <code>Assert::AreEqual(oczekiwana, wynik)</code> for two Data objects not compile?', 'Why does a failing <code>EXPECT_EQ(oczekiwana, wynik)</code> for Data show “12-byte object &lt;…&gt;”?')), F2([T('Framework nie wie, jak zamienić Data na tekst do komunikatu (brak ToString&lt;Data&gt;)', 'The framework does not know how to turn Data into text for the message (no ToString&lt;Data&gt;)'), T('Struktury nie można porównywać', 'Structs cannot be compared'), T('Brak konstruktora', 'No constructor'), T('Bo pola są publiczne', 'Because the fields are public')], [T('gtest nie zna operatora &lt;&lt; dla Data, więc wypisuje bajty obiektu', 'gtest does not know an &lt;&lt; operator for Data, so it prints the object bytes'), T('Struktury nie można porównywać', 'Structs cannot be compared'), T('Brak konstruktora', 'No constructor'), T('Bo pola są publiczne', 'Because the fields are public')]), T('Komunikat asercji musi pokazać obie wartości – dla własnego typu trzeba to frameworkowi umożliwić albo porównywać pola.', 'The assertion message has to show both values – for your own type you must enable that for the framework or compare fields.')),
        TESTS(3, T('Napisz test, który wykryje <code>przed</code> porównujące tylko <b>dni</b>, gdy lata są równe (miesiące pominięte).', 'Write a test that catches <code>przed</code> comparing only <b>days</b> when the years are equal (months skipped).'), { 'Kalendarz.h': KALEND, 'Data.h': DATA }, 'DataTest.cpp', UT('DataTest', [['Przed_InnyMiesiac', '\n']], { hdrs: ['Data.h'] }),
          UT('DataTest', [['Przed_InnyMiesiac', `@TRUE(Daty::przed(${DD(2024, 1, 20)}, ${DD(2024, 2, 5)}));`]], { hdrs: ['Data.h'] }),
          [[T('pominięte miesiące', 'months skipped'), 'if (a.miesiac != b.miesiac)\n        {\n            return a.miesiac < b.miesiac;\n        }\n', '', 'Data.h']],
          T('Dwie daty z tego samego roku: wcześniejszy miesiąc, ale większy dzień (np. 20 stycznia i 5 lutego).', 'Two dates in the same year: an earlier month but a bigger day (e.g. 20 January and 5 February).')),
        RES(3, DT([['Dwa', `Data oczekiwana{ 2023, 3, 1 };\n@TRUE(Daty::nastepny(Daty::nastepny(${DD(2023, 2, 27)})) == oczekiwana);`], ['Grudzien30', `Data oczekiwana{ 2025, 1, 1 };\n@TRUE(Daty::nastepny(${DD(2024, 12, 30)}) == oczekiwana);`]]), [[1, 1], [2, 0], [0, 2], [1, 0]], T('27 → 28 lutego → 1 marca (zielony). Po 30 grudnia jest 31 grudnia, a nie 1 stycznia.', '27 → 28 February → 1 March (green). After 30 December comes 31 December, not 1 January.')),
        QZ(3, T('W teście napisano <code>Data d;</code> (bez klamer) i od razu <code>Daty::nastepny(d)</code>. Co z tego wyjdzie?', 'A test has <code>Data d;</code> (no braces) and straight away <code>Daty::nastepny(d)</code>. What comes of it?'), [T('Pola są niezainicjalizowane – kompilator ostrzega (C4700), a wynik jest przypadkowy', 'The fields are uninitialised – the compiler warns (C4700) and the result is random'), T('Data 0000-00-00 i następny 0000-00-01', 'The date 0000-00-00 and the next one 0000-00-01'), T('Data dzisiejsza', 'Today\'s date'), T('Wyjątek invalid_argument', 'An invalid_argument exception')], T('Lokalna struktura bez inicjalizacji ma śmieci w polach – zawsze pisz <code>Data d{ … };</code>.', 'A local struct without initialisation has garbage in its fields – always write <code>Data d{ … };</code>.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Daty</code> metodę <code>static int dzienRoku(const Data&amp; x)</code> – numer dnia w roku (1 stycznia = 1).', 'The tests are ready. Add <code>static int dzienRoku(const Data&amp; x)</code> to the <code>Daty</code> class – the day number in the year (1 January = 1).'), { 'Kalendarz.h': KALEND, 'DataTest.cpp': UT('DataTest', [['DzienRoku_1Stycznia', `@EQ(1, Daty::dzienRoku(${DD(2024, 1, 1)}));`], ['DzienRoku_1Marca2024', `@EQ(61, Daty::dzienRoku(${DD(2024, 3, 1)}));`], ['DzienRoku_1Marca2023', `@EQ(60, Daty::dzienRoku(${DD(2023, 3, 1)}));`], ['DzienRoku_31Grudnia', `@EQ(366, Daty::dzienRoku(${DD(2024, 12, 31)}));`]], { hdrs: ['Data.h'] }) }, 'Data.h', DATA.replace('    static Data nastepny(Data x)', '    // TODO: static int dzienRoku(const Data& x)\n\n    static Data nastepny(Data x)'), DATA.replace('    static Data nastepny(Data x)', '    static int dzienRoku(const Data& x)\n    {\n        int n = x.dzien;\n        for (int m = 1; m < x.miesiac; m++)\n        {\n            n += Kalendarz::dniWMiesiacu(x.rok, m);\n        }\n        return n;\n    }\n\n    static Data nastepny(Data x)'), T('Zacznij od <code>x.dzien</code> i dodaj długości wszystkich wcześniejszych miesięcy: <code>for (int m = 1; m &lt; x.miesiac; m++) n += Kalendarz::dniWMiesiacu(x.rok, m);</code>', 'Start from <code>x.dzien</code> and add the lengths of all earlier months: <code>for (int m = 1; m &lt; x.miesiac; m++) n += Kalendarz::dniWMiesiacu(x.rok, m);</code>')),
      ],
    },
    {
      id: 'cpp-wiek', title: T('Wiek i dni między datami – data „dziś” jako parametr', 'Age and days between dates – “today” as a parameter'),
      theory: T(`<p>Funkcja, która sama odczytuje dzisiejszą datę z zegara komputera (<code>std::time</code>, <code>std::chrono::system_clock::now()</code>), daje <b>inny wynik każdego dnia</b> – test, który dziś jest zielony, za rok będzie czerwony. Rozwiązanie: datę „dziś” przekazujemy jako <b>parametr</b>.</p>
${PRE(OSOBA)}
${TABLE(['urodzenie', 'dzis', 'wiek', 'przypadek'], [['2008-05-10', '2024-05-09', '15', 'dzień przed urodzinami'], ['2008-05-10', '2024-05-10', '16', 'urodziny dziś'], ['2008-12-31', '2024-01-01', '15', 'przełom roku'], ['2025-01-01', '2024-01-01', 'invalid_argument', 'data z przyszłości']])}
${TIP('<code>Daty::dniMiedzy(a, b)</code> liczy, ile razy trzeba wywołać <code>nastepny</code>, żeby z a dojść do b. Gdy b jest wcześniej niż a, pętla nie skończyłaby się nigdy – dlatego funkcja najpierw rzuca wyjątek.')}`,
      `<p>A function that reads today's date from the computer clock itself (<code>std::time</code>, <code>std::chrono::system_clock::now()</code>) gives <b>a different result every day</b> – a test that is green today will be red in a year. The solution: we pass “today” as a <b>parameter</b>.</p>
${PRE(OSOBA)}
${TABLE(['birth', 'dzis', 'age', 'case'], [['2008-05-10', '2024-05-09', '15', 'the day before the birthday'], ['2008-05-10', '2024-05-10', '16', 'birthday today'], ['2008-12-31', '2024-01-01', '15', 'the year end'], ['2025-01-01', '2024-01-01', 'invalid_argument', 'a date in the future']])}
${TIP('<code>Daty::dniMiedzy(a, b)</code> counts how many times <code>nastepny</code> must be called to get from a to b. When b is earlier than a, the loop would never end – that is why the function throws an exception first.')}`),
      ex: [EX(OS([['Wiek_DzienPrzedUrodzinami', `@EQ(15, Osoba::wiek(${DD(2008, 5, 10)}, ${DD(2024, 5, 9)}));`], ['Wiek_UrodzinyDzis', `@EQ(16, Osoba::wiek(${DD(2008, 5, 10)}, ${DD(2024, 5, 10)}));`], ['Wiek_Przyszlosc_Rzuca', `@THROW(Osoba::wiek(${DD(2025, 1, 1)}, ${DD(2024, 1, 1)}), std::invalid_argument);`]]), T('Wartości brzegowe wokół urodzin i data z przyszłości.', 'Boundary values around the birthday and a date in the future.'))],
      tasks: [
        QZ(1, T('Dlaczego <code>wiek</code> przyjmuje datę „dziś” jako parametr?', 'Why does <code>wiek</code> take “today” as a parameter?'), [T('Żeby test dawał ten sam wynik niezależnie od dnia uruchomienia', 'So the test gives the same result regardless of the day it runs'), T('Bo C++ nie zna dzisiejszej daty', 'Because C++ does not know today\'s date'), T('Dla szybkości', 'For speed'), T('Bez powodu', 'For no reason')], T('Wynik zależny od zegara to test niepowtarzalny.', 'A result depending on the clock makes a non-repeatable test.')),
        QZ(1, T('Ile lat ma osoba urodzona 2010-03-01 w dniu 2024-03-01?', 'How old is a person born on 2010-03-01 on 2024-03-01?'), ['14', '13', '15', '24'], T('Urodziny tego dnia – pełne 14 lat.', 'The birthday is that day – a full 14 years.')),
        RES(1, OS([['A', `@EQ(0, Osoba::wiek(${DD(2024, 1, 1)}, ${DD(2024, 12, 31)}));`], ['B', `@EQ(1, Osoba::wiek(${DD(2023, 6, 1)}, ${DD(2024, 6, 1)}));`], ['C', `@EQ(1, Osoba::wiek(${DD(2023, 6, 2)}, ${DD(2024, 6, 1)}));`]]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('W C urodziny są dzień później – osoba ma jeszcze 0 lat.', 'In C the birthday is a day later – the person is still 0.')),
        FILL(1, T('Uzupełnij liczbę dni od 1 do 31 stycznia.', 'Complete the number of days from 1 to 31 January.'), DT([['DniMiedzy_Styczen', `@EQ(___, Daty::dniMiedzy(${DD(2024, 1, 1)}, ${DD(2024, 1, 31)}));`]]), ['30'], T('Od 1 do 31 jest 30 kroków „następny dzień”.', 'From 1 to 31 there are 30 “next day” steps.')),
        OUT(1, { 'Kalendarz.h': KALEND, 'Data.h': DATA, 'Osoba.h': OSOBA, 'main.cpp': MAINC(`cout << Osoba::wiek(${DD(2000, 2, 29)}, ${DD(2024, 2, 28)}) << " " << Osoba::wiek(${DD(2000, 2, 29)}, ${DD(2024, 2, 29)}) << endl;`, { hdrs: ['Osoba.h'] }) }, ['23 24', '24 24', '23 23', '24 25'], T('Urodzeni 29 lutego: 28 lutego 2024 to jeszcze 23 lata, 29 lutego – 24.', 'Born on 29 February: 28 February 2024 is still 23 years, 29 February – 24.'), { main: 'main.cpp' }),
        BUG(2, OS([['Wiek_DzienPrzedUrodzinami', `@EQ(15, Osoba::wiek(${DD(2008, 5, 10)}, ${DD(2024, 5, 9)}));`]], {}, OSOBA.replace('dzis.dzien < urodzenie.dzien', 'dzis.dzien > urodzenie.dzien')), 'dzis.dzien > urodzenie.dzien', '        if (dzis.miesiac < urodzenie.miesiac || (dzis.miesiac == urodzenie.miesiac && dzis.dzien < urodzenie.dzien))', T('Odwrócone porównanie dni – w miesiącu urodzin wiek jest liczony odwrotnie.', 'An inverted day comparison – in the birth month the age is counted the wrong way round.'), { noerr: true, file: 'Osoba.h' }),
        TESTS(2, T('Napisz testy <code>wiek</code>: dzień przed urodzinami (2008-05-10, 2024-05-09 → 15) i urodziny dziś (→ 16).', 'Write tests of <code>wiek</code>: the day before the birthday (2008-05-10, 2024-05-09 → 15) and birthday today (→ 16).'), { 'Kalendarz.h': KALEND, 'Data.h': DATA, 'Osoba.h': OSOBA }, 'OsobaTest.cpp', UT('OsobaTest', [['Wiek_DzienPrzed', '\n'], ['Wiek_UrodzinyDzis', '\n']], { hdrs: ['Osoba.h'] }),
          UT('OsobaTest', [['Wiek_DzienPrzed', `@EQ(15, Osoba::wiek(${DD(2008, 5, 10)}, ${DD(2024, 5, 9)}));`], ['Wiek_UrodzinyDzis', `@EQ(16, Osoba::wiek(${DD(2008, 5, 10)}, ${DD(2024, 5, 10)}));`]], { hdrs: ['Osoba.h'] }),
          [[T('tylko różnica lat', 'only the difference of years'), 'if (dzis.miesiac < urodzenie.miesiac || (dzis.miesiac == urodzenie.miesiac && dzis.dzien < urodzenie.dzien))', 'if (false)', 'Osoba.h'], [T('&lt;= zamiast &lt;', '&lt;= instead of &lt;'), 'dzis.dzien < urodzenie.dzien', 'dzis.dzien <= urodzenie.dzien', 'Osoba.h'], [T('pominięte dni', 'days skipped'), ' || (dzis.miesiac == urodzenie.miesiac && dzis.dzien < urodzenie.dzien)', '', 'Osoba.h']],
          T('Dwa dni po obu stronach granicy – urodzin.', 'Two days on both sides of the boundary – the birthday.'), { min: 2 }),
        WHICH(2, DT([['A_Zero', `@EQ(0, Daty::dniMiedzy(${DD(2024, 3, 3)}, ${DD(2024, 3, 3)}));`], ['B_Luty', `@EQ(28, Daty::dniMiedzy(${DD(2024, 2, 1)}, ${DD(2024, 3, 1)}));`], ['C_Rok', `@EQ(366, Daty::dniMiedzy(${DD(2024, 1, 1)}, ${DD(2025, 1, 1)}));`]]), ['B_Luty', '—', 'C_Rok', 'A_Zero, B_Luty'], T('Luty 2024 ma 29 dni – od 1 lutego do 1 marca jest 29 dni, nie 28.', 'February 2024 has 29 days – from 1 February to 1 March there are 29 days, not 28.')),
        FILL(2, T('Uzupełnij typ wyjątku dla dat w złej kolejności.', 'Complete the exception type for dates in the wrong order.'), DT([['DniMiedzy_ZlaKolejnosc', `@THROW(Daty::dniMiedzy(${DD(2024, 5, 1)}, ${DD(2024, 4, 1)}), ___);`]]), [['std::invalid_argument', 'std::logic_error', 'std::exception']], T('dniMiedzy rzuca <code>std::invalid_argument</code> (w pliku testów nie ma <code>using namespace std;</code>).', 'dniMiedzy throws <code>std::invalid_argument</code> (the test file has no <code>using namespace std;</code>).')),
        QZ(2, T('Co by się stało, gdyby <code>dniMiedzy</code> nie sprawdzało kolejności dat, a test wywołał je dla b wcześniejszego niż a?', 'What would happen if <code>dniMiedzy</code> did not check the order of dates and a test called it with b earlier than a?'), [T('Pętla while nie skończyłaby się – test by „zawisł”', 'The while loop would never end – the test would “hang”'), T('Zwróciłoby wynik ujemny', 'It would return a negative result'), T('Zwróciłoby 0', 'It would return 0'), T('Błąd kompilacji', 'A compile error')], T('nastepny zawsze idzie do przodu – nigdy nie dojdzie do wcześniejszej daty.', 'nastepny always goes forward – it never reaches an earlier date.')),
        TESTS(3, T('Napisz test, który wykryje <code>wiek</code> akceptujące datę urodzenia z przyszłości (brak warunku z wyjątkiem).', 'Write a test that catches <code>wiek</code> accepting a birth date in the future (the condition with the exception is missing).'), { 'Kalendarz.h': KALEND, 'Data.h': DATA, 'Osoba.h': OSOBA }, 'OsobaTest.cpp', UT('OsobaTest', [['Wiek_Przyszlosc_Rzuca', '\n']], { hdrs: ['Osoba.h'] }),
          UT('OsobaTest', [['Wiek_Przyszlosc_Rzuca', `@THROW(Osoba::wiek(${DD(2024, 6, 2)}, ${DD(2024, 6, 1)}), std::invalid_argument);`]], { hdrs: ['Osoba.h'] }),
          [[T('brak sprawdzenia przyszłości', 'no future check'), 'if (Daty::przed(dzis, urodzenie))\n        {\n            throw std::invalid_argument("Data urodzenia z przyszlosci");\n        }', '', 'Osoba.h']],
          T('Data urodzenia dzień po „dziś”: bez warunku wiek wyszedłby −1 lub 0.', 'A birth date one day after “today”: without the condition the age would come out −1 or 0.')),
        RES(3, OS([['PrzelomRoku', `@EQ(15, Osoba::wiek(${DD(2008, 12, 31)}, ${DD(2024, 1, 1)}));`], ['DniRok2023', `@EQ(365, Daty::dniMiedzy(${DD(2023, 1, 1)}, ${DD(2024, 1, 1)}));`]]), [[2, 0], [1, 1], [0, 2], [0, 0]], T('2024 − 2008 = 16, ale urodziny dopiero w grudniu → 15. Rok 2023 ma 365 dni.', '2024 − 2008 = 16, but the birthday is only in December → 15. The year 2023 has 365 days.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Osoba</code> metodę <code>static bool pelnoletnia(const Data&amp; urodzenie, const Data&amp; dzis)</code> – co najmniej 18 lat.', 'The tests are ready. Add <code>static bool pelnoletnia(const Data&amp; urodzenie, const Data&amp; dzis)</code> to the <code>Osoba</code> class – at least 18 years.'), { 'Kalendarz.h': KALEND, 'Data.h': DATA, 'OsobaTest.cpp': UT('OsobaTest', [['Pelnoletnia_Urodziny18', `@TRUE(Osoba::pelnoletnia(${DD(2006, 9, 1)}, ${DD(2024, 9, 1)}));`], ['Pelnoletnia_DzienPrzed', `@FALSE(Osoba::pelnoletnia(${DD(2006, 9, 1)}, ${DD(2024, 8, 31)}));`]], { hdrs: ['Osoba.h'] }) }, 'Osoba.h', OSOBA.replace('\n};', '\n\n    // TODO: static bool pelnoletnia(const Data& urodzenie, const Data& dzis)\n};'), OSOBA.replace('\n};', '\n\n    static bool pelnoletnia(const Data& urodzenie, const Data& dzis)\n    {\n        return wiek(urodzenie, dzis) >= 18;\n    }\n};'), T('Skorzystaj z gotowej funkcji: <code>return wiek(urodzenie, dzis) &gt;= 18;</code>', 'Use the existing function: <code>return wiek(urodzenie, dzis) &gt;= 18;</code>')),
      ],
    },
  ],
});

// zadania praktyczne
const DV = (n, y, m, d) => `Data ${n}{ ${y}, ${m}, ${d} };`;
MORE('daty', 0, [
  TESTS(1, T('Napisz test <code>czyPrzestepny</code>: 2024 jest przestępny, 2023 nie.', 'Write a test of <code>czyPrzestepny</code>: 2024 is a leap year, 2023 is not.'), { 'Kalendarz.h': KALEND }, 'KalendarzTest.cpp', UT('KalendarzTest', [['CzyPrzestepny_2024i2023', '\n']], { hdrs: ['Kalendarz.h'] }),
    UT('KalendarzTest', [['CzyPrzestepny_2024i2023', '@TRUE(Kalendarz::czyPrzestepny(2024));\n@FALSE(Kalendarz::czyPrzestepny(2023));']], { hdrs: ['Kalendarz.h'] }),
    [[T('zawsze true', 'always true'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return true;'], [T('zła reszta', 'the wrong remainder'), 'rok % 4 == 0 &&', 'rok % 4 == 1 &&']],
    T(`${A.TRUE} dla 2024 i ${A.FALSE} dla 2023.`, `${A.TRUE} for 2024 and ${A.FALSE} for 2023.`)),
  TESTS(2, T('Napisz test, który zsumuje <code>dniWMiesiacu</code> dla miesięcy 1–12: rok 2023 ma mieć 365 dni, a 2024 – 366.', 'Write a test that adds up <code>dniWMiesiacu</code> for months 1–12: the year 2023 must have 365 days, and 2024 – 366.'), { 'Kalendarz.h': KALEND }, 'KalendarzTest.cpp', UT('KalendarzTest', [['DniWRoku_Suma', '\n']], { hdrs: ['Kalendarz.h'] }),
    UT('KalendarzTest', [['DniWRoku_Suma', 'int s2023 = 0, s2024 = 0;\nfor (int m = 1; m <= 12; m++)\n{\n    s2023 += Kalendarz::dniWMiesiacu(2023, m);\n    s2024 += Kalendarz::dniWMiesiacu(2024, m);\n}\n@EQ(365, s2023);\n@EQ(366, s2024);']], { hdrs: ['Kalendarz.h'] }),
    [[T('brak case 9', 'no case 9'), '        case 9:\n', ''], [T('default 30', 'default 30'), '            return 31;', '            return 30;'], [T('luty zawsze 28', 'February always 28'), 'return czyPrzestepny(rok) ? 29 : 28;', 'return 28;']],
    T('Jedna pętla po miesiącach i dwie sumy – każda pomyłka w długości miesiąca zmieni wynik.', 'One loop over the months and two sums – any mistake in a month length changes the result.')),
]);
MORE('daty', 1, [
  IMPL(1, T('Testy są gotowe. Dopisz w klasie <code>Daty</code> funkcję <code>static int kwartal(const Data&amp; x)</code> – numer kwartału 1–4 (styczeń–marzec to 1).', 'The tests are ready. Add <code>static int kwartal(const Data&amp; x)</code> to the <code>Daty</code> class – the quarter number 1–4 (January–March is 1).'), { 'Kalendarz.h': KALEND, 'DataTest.cpp': UT('DataTest', [['Kwartal_Styczen_1', DV('d', 2024, 1, 15) + '\n@EQ(1, Daty::kwartal(d));'], ['Kwartal_Marzec_1', DV('d', 2024, 3, 31) + '\n@EQ(1, Daty::kwartal(d));'], ['Kwartal_Kwiecien_2', DV('d', 2024, 4, 1) + '\n@EQ(2, Daty::kwartal(d));'], ['Kwartal_Grudzien_4', DV('d', 2024, 12, 31) + '\n@EQ(4, Daty::kwartal(d));']], { hdrs: ['Data.h'] }) }, 'Data.h', DATA.replace('    // czy a jest wcześniej niż b', '    // TODO: static int kwartal(const Data& x)\n\n    // czy a jest wcześniej niż b'), DATA.replace('    // czy a jest wcześniej niż b', '    static int kwartal(const Data& x)\n    {\n        return (x.miesiac - 1) / 3 + 1;\n    }\n\n    // czy a jest wcześniej niż b'), T('Dzielenie całkowite: <code>(x.miesiac - 1) / 3 + 1</code>.', 'Integer division: <code>(x.miesiac - 1) / 3 + 1</code>.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Daty</code> funkcję <code>static Data poprzedni(Data x)</code> – dzień wcześniej (przełom miesiąca, roku i luty w roku przestępnym).', 'The tests are ready. Add <code>static Data poprzedni(Data x)</code> to the <code>Daty</code> class – the day before (end of month, year and February in a leap year).'), { 'Kalendarz.h': KALEND, 'DataTest.cpp': UT('DataTest', [['Poprzedni_Zwykly', DV('d', 2024, 5, 10) + '\n' + DV('o', 2024, 5, 9) + '\n@TRUE(Daty::poprzedni(d) == o);'], ['Poprzedni_1Marca2024', DV('d', 2024, 3, 1) + '\n' + DV('o', 2024, 2, 29) + '\n@TRUE(Daty::poprzedni(d) == o);'], ['Poprzedni_1Marca2023', DV('d', 2023, 3, 1) + '\n' + DV('o', 2023, 2, 28) + '\n@TRUE(Daty::poprzedni(d) == o);'], ['Poprzedni_NowyRok', DV('d', 2025, 1, 1) + '\n' + DV('o', 2024, 12, 31) + '\n@TRUE(Daty::poprzedni(d) == o);'], ['Poprzedni_OdwrotnoscNastepnego', DV('d', 2024, 7, 31) + '\n@TRUE(Daty::poprzedni(Daty::nastepny(d)) == d);']], { hdrs: ['Data.h'] }) }, 'Data.h', DATA.replace('    // liczba dni od a do b', '    // TODO: static Data poprzedni(Data x)\n\n    // liczba dni od a do b'), DATA.replace('    // liczba dni od a do b', '    static Data poprzedni(Data x)\n    {\n        x.dzien--;\n        if (x.dzien < 1)\n        {\n            x.miesiac--;\n            if (x.miesiac < 1)\n            {\n                x.miesiac = 12;\n                x.rok--;\n            }\n            x.dzien = Kalendarz::dniWMiesiacu(x.rok, x.miesiac);\n        }\n        return x;\n    }\n\n    // liczba dni od a do b'), T('Odwrotność <code>nastepny</code>: zmniejsz dzień; gdy spadnie poniżej 1 – cofnij miesiąc (i ewentualnie rok), a dzień ustaw na ostatni dzień <b>nowego</b> miesiąca (<code>dniWMiesiacu</code> liczysz już po zmianie miesiąca).', 'The opposite of <code>nastepny</code>: decrease the day; when it drops below 1 – go back a month (and maybe a year), and set the day to the last day of the <b>new</b> month (compute <code>dniWMiesiacu</code> after changing the month).')),
]);
MORE('daty', 2, [
  TESTS(2, T('Napisz testy <code>dniMiedzy</code>: przełom roku (2023-12-31 → 2024-01-01 to 1 dzień) i luty przestępny (2024-02-28 → 2024-03-01 to 2 dni).', 'Write tests of <code>dniMiedzy</code>: the year end (2023-12-31 → 2024-01-01 is 1 day) and a leap February (2024-02-28 → 2024-03-01 is 2 days).'), { 'Kalendarz.h': KALEND, 'Data.h': DATA }, 'DataTest.cpp', UT('DataTest', [['DniMiedzy_PrzelomRoku', '\n'], ['DniMiedzy_LutyPrzestepny', '\n']], { hdrs: ['Data.h'] }),
    UT('DataTest', [['DniMiedzy_PrzelomRoku', DV('a', 2023, 12, 31) + '\n' + DV('b', 2024, 1, 1) + '\n@EQ(1, Daty::dniMiedzy(a, b));'], ['DniMiedzy_LutyPrzestepny', DV('a', 2024, 2, 28) + '\n' + DV('b', 2024, 3, 1) + '\n@EQ(2, Daty::dniMiedzy(a, b));']], { hdrs: ['Data.h'] }),
    [[T('luty zawsze 28', 'February always 28'), 'return czyPrzestepny(rok) ? 29 : 28;', 'return 28;', 'Kalendarz.h'], [T('odwrócone sprawdzenie kolejności', 'the inverted order check'), 'if (przed(b, a))', 'if (przed(a, b))', 'Data.h'], [T('wynik o 1 za duży', 'the result 1 too big'), '        int n = 0;\n        while', '        int n = 1;\n        while', 'Data.h']],
    T('Daty zapisz w zmiennych (<code>Data a{ 2023, 12, 31 };</code>) – w makrze asercji przecinki w klamrach dzieliłyby argumenty.', 'Put the dates in variables (<code>Data a{ 2023, 12, 31 };</code>) – in an assertion macro commas inside braces would split the arguments.'), { min: 2 }),
  TESTS(3, T('Osoba urodzona 29 lutego 2004. Napisz testy <code>wiek</code> dla dni: 2023-01-30 (18), 2023-02-28 (18), 2023-03-01 (19) i 2024-02-29 (20).', 'A person born on 29 February 2004. Write tests of <code>wiek</code> for the days: 2023-01-30 (18), 2023-02-28 (18), 2023-03-01 (19) and 2024-02-29 (20).'), { 'Kalendarz.h': KALEND, 'Data.h': DATA, 'Osoba.h': OSOBA }, 'OsobaTest.cpp', UT('OsobaTest', [['Wiek_29Lutego', '\n']], { hdrs: ['Osoba.h'] }),
    UT('OsobaTest', [['Wiek_29Lutego', DV('ur', 2004, 2, 29) + '\n' + DV('d1', 2023, 1, 30) + '\n' + DV('d2', 2023, 2, 28) + '\n' + DV('d3', 2023, 3, 1) + '\n' + DV('d4', 2024, 2, 29) + '\n@EQ(18, Osoba::wiek(ur, d1));\n@EQ(18, Osoba::wiek(ur, d2));\n@EQ(19, Osoba::wiek(ur, d3));\n@EQ(20, Osoba::wiek(ur, d4));']], { hdrs: ['Osoba.h'] }),
    [[T('&lt;= dla dnia', '&lt;= for the day'), 'dzis.dzien < urodzenie.dzien', 'dzis.dzien <= urodzenie.dzien', 'Osoba.h'], [T('pomija porównanie miesięcy', 'skips comparing months'), 'dzis.miesiac < urodzenie.miesiac || ', '', 'Osoba.h'], [T('pomija dni', 'skips days'), ' || (dzis.miesiac == urodzenie.miesiac && dzis.dzien < urodzenie.dzien)', '', 'Osoba.h']],
    T('Cztery daty wokół „urodzin” 29 lutego: wcześniejszy miesiąc z większym dniem, dzień przed, dzień po i same urodziny w roku przestępnym.', 'Four dates around the 29 February “birthday”: an earlier month with a bigger day, the day before, the day after and the birthday itself in a leap year.')),
]);
