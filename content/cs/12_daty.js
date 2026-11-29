// Dział 12: Daty i czas
const M_WIEK = c`public static int Wiek(DateTime urodzenie, DateTime dzis)
{
    int wiek = dzis.Year - urodzenie.Year;
    if (dzis.Month < urodzenie.Month || (dzis.Month == urodzenie.Month && dzis.Day < urodzenie.Day))
    {
        wiek--;
    }
    return wiek;
}`;
const M_PRZ = c`public static bool CzyPrzestepny(int rok)
{
    return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;
}

public static int DniWMiesiacu(int rok, int miesiac)
{
    if (miesiac == 2)
    {
        return CzyPrzestepny(rok) ? 29 : 28;
    }
    if (miesiac == 4 || miesiac == 6 || miesiac == 9 || miesiac == 11)
    {
        return 30;
    }
    return 31;
}`;
const M_ROB = c`public static int DniRobocze(DateTime od, DateTime doDnia)
{
    int n = 0;
    for (DateTime d = od; d <= doDnia; d = d.AddDays(1))
    {
        if (d.DayOfWeek != DayOfWeek.Saturday && d.DayOfWeek != DayOfWeek.Sunday)
        {
            n++;
        }
    }
    return n;
}`;
const DATY_CLS = (...ms) => NSC('Kalendarz', 'public static class Daty\n{\n' + ind(ms.join('\n\n'), 4) + '\n}');
const KAL = DATY_CLS(M_WIEK, M_PRZ, M_ROB);
const KARTA = NSC('Biblioteka', c`public class Wypozyczenie
{
    private readonly Func<DateTime> zegar;
    public DateTime Termin { get; }

    // zegar podajemy z zewnątrz: w programie () => DateTime.Today, w teście stała data
    public Wypozyczenie(DateTime dataWypozyczenia, Func<DateTime> zegar)
    {
        Termin = dataWypozyczenia.AddDays(30);
        this.zegar = zegar;
    }

    public bool CzyPoTerminie()
    {
        return zegar() > Termin;
    }

    public decimal Kara()
    {
        if (!CzyPoTerminie())
        {
            return 0m;
        }
        int dni = (zegar() - Termin).Days;
        return dni * 0.50m;
    }
}`);
const DT = (tests, o, src) => ({ 'Daty.cs': src || KAL, 'DatyTests.cs': MST('Kalendarz', 'DatyTests', tests, o) });
const WY_ = (tests, o, src) => ({ 'Wypozyczenie.cs': src || KARTA, 'WypozyczenieTests.cs': MST('Biblioteka', 'WypozyczenieTests', tests, o) });
const D = (y, m, d) => `new DateTime(${y}, ${m}, ${d})`;
const WIEK_T = (u, z, w) => `Assert.AreEqual(${w}, Daty.Wiek(${u}, ${z}));`;

CH({
  id: 'daty',
  icon: { strazak: '📅', fotograf: '🗓️', nauczyciel: '📆' },
  name: { neutral: T('Daty i czas', 'Dates and time'), strazak: T('Grafik dyżurów', 'The duty roster'), fotograf: T('Kalendarz sesji', 'The shoot calendar'), nauczyciel: T('Kalendarz roku szkolnego', 'The school-year calendar') },
  topic: T('wiek z daty urodzenia, lata przestępne, dni robocze między datami, powtarzalność testów z datą „dziś” (wstrzykiwanie zegara)', 'age from the date of birth, leap years, working days between dates, repeatable tests with “today” (injecting a clock)'),
  outcomes: T('Testuje obliczenia na datach z ustalonymi datami (a nie DateTime.Now), z uwzględnieniem urodzin, lat przestępnych i weekendów.', 'Tests date calculations with fixed dates (not DateTime.Now), taking birthdays, leap years and weekends into account.'),
  lessons: [
    {
      id: 'cs-wiek', title: T('Wiek z daty urodzenia', 'Age from the date of birth'),
      theory: T(`<p>Test nie może zależeć od dnia, w którym go uruchomisz. Jeśli metoda używa <code>DateTime.Today</code>, wynik zmienia się co rok – test „sam” się psuje. Dlatego datę „dziś” <b>przekazujemy jako parametr</b> albo wstrzykujemy <b>zegar</b>.</p>
${PRE(KAL)}
${TABLE(['przypadek', 'urodzenie → dziś', 'wiek'], [
  ['urodziny jutro', '2008-06-15 → 2026-06-14', '17'],
  ['urodziny dziś', '2008-06-15 → 2026-06-15', '18'],
  ['urodziny były', '2008-06-15 → 2026-12-01', '18'],
  ['urodzony 29 lutego', '2008-02-29 → 2026-02-28', '17'],
])}
${PRE(KARTA)}
${PRE(MST('Biblioteka', 'WypozyczenieTests', [['CzyPoTerminie_31DzienPo_True', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 2));\nAssert.IsTrue(w.CzyPoTerminie());']]))}
${EXAM('nie pisz w teście <code>DateTime.Now</code> ani <code>DateTime.Today</code> jako danych wejściowych – za rok test będzie czerwony.')}`,
      `<p>A test must not depend on the day you run it. If a method uses <code>DateTime.Today</code>, the result changes every year – the test breaks “by itself”. That is why we <b>pass “today” as a parameter</b> or inject a <b>clock</b>.</p>
${PRE(KAL)}
${TABLE(['case', 'birth → today', 'age'], [
  ['birthday tomorrow', '2008-06-15 → 2026-06-14', '17'],
  ['birthday today', '2008-06-15 → 2026-06-15', '18'],
  ['birthday already passed', '2008-06-15 → 2026-12-01', '18'],
  ['born on 29 February', '2008-02-29 → 2026-02-28', '17'],
])}
${PRE(KARTA)}
${PRE(MST('Biblioteka', 'WypozyczenieTests', [['CzyPoTerminie_31DzienPo_True', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 2));\nAssert.IsTrue(w.CzyPoTerminie());']]))}
${EXAM('do not use <code>DateTime.Now</code> or <code>DateTime.Today</code> as test input – a year later the test will be red.')}`),
      ex: [
        EX(DT([['Wiek_UrodzinyJutro_17', WIEK_T(D(2008, 6, 15), D(2026, 6, 14), 17)], ['Wiek_UrodzinyDzis_18', WIEK_T(D(2008, 6, 15), D(2026, 6, 15), 18)], ['Wiek_UrodzinyByly_18', WIEK_T(D(2008, 6, 15), D(2026, 12, 1), 18)]]), T('Dzień przed urodzinami jeszcze 17, w dniu urodzin – już 18.', 'The day before the birthday still 17, on the birthday – already 18.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Dlaczego test nie powinien używać <code>DateTime.Today</code> jako daty „dziś”?', 'Why should a test not use <code>DateTime.Today</code> as “today”?'), [T('wynik zmieni się z upływem czasu i test zacznie się psuć', 'the result changes over time and the test starts failing'), T('bo DateTime.Today nie działa w testach', 'because DateTime.Today does not work in tests'), T('bo jest za wolne', 'because it is too slow'), T('można go używać', 'it can be used')], T('Test ma dawać ten sam wynik dziś i za rok.', 'A test must give the same result today and a year from now.')),
        QZ(1, T('Ile lat ma osoba urodzona 2008-06-15 w dniu 2026-06-14?', 'How old is a person born on 2008-06-15 on 2026-06-14?'), ['17', '18', '16', '19'], T('Urodziny są dopiero jutro.', 'The birthday is only tomorrow.')),
        QZ(1, T('Jak przekazać „dzisiejszą” datę do obiektu, żeby dało się go testować?', 'How do you pass “today” to an object so it can be tested?'), [T('jako parametr albo wstrzyknięty zegar (Func&lt;DateTime&gt;)', 'as a parameter or an injected clock (Func&lt;DateTime&gt;)'), T('czytać DateTime.Now w środku metody', 'read DateTime.Now inside the method'), T('zmieniać datę w systemie', 'change the system date'), T('nie da się', 'it cannot be done')], T('W programie podajesz <code>() =&gt; DateTime.Today</code>, w teście stałą datę.', 'In the program you pass <code>() =&gt; DateTime.Today</code>, in the test a fixed date.')),
        FILL(1, T('Uzupełnij oczekiwany wiek w dniu urodzin.', 'Complete the expected age on the birthday.'), DT([['Wiek_DzienUrodzin', `Assert.AreEqual(___, Daty.Wiek(${D(2008, 6, 15)}, ${D(2026, 6, 15)}));`]]), ['18'], T('2026 − 2008 = 18, a urodziny są dziś.', '2026 − 2008 = 18, and the birthday is today.')),
        FILL(1, T('Uzupełnij tworzenie daty 1 września 2026.', 'Complete creating the date 1 September 2026.'), DT([['Wiek_Wrzesien', 'Assert.AreEqual(10, Daty.Wiek(new DateTime(2016, 9, 1), new DateTime(2026, ___, 1)));']]), ['9'], T('<code>new DateTime(rok, miesiąc, dzień)</code> → <code>new DateTime(2026, 9, 1)</code>.', '<code>new DateTime(year, month, day)</code> → <code>new DateTime(2026, 9, 1)</code>.')),
        RES(2, DT([['Wiek_Noworodek', WIEK_T(D(2026, 1, 1), D(2026, 1, 1), 0)], ['Wiek_DzienPrzed', WIEK_T(D(2000, 12, 31), D(2025, 12, 30), 25)], ['Wiek_Luty29', WIEK_T(D(2008, 2, 29), D(2026, 2, 28), 17)], ['Wiek_Marzec1', WIEK_T(D(2008, 2, 29), D(2026, 3, 1), 18)]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Urodziny 31 grudnia – 30.12.2025 to dzień przed 25. urodzinami, więc wiek to 24, nie 25. Urodzony 29 lutego w roku nieprzestępnym 28 lutego ma jeszcze 17 lat, a 1 marca – już 18.', 'A birthday on 31 December – 30.12.2025 is the day before the 25th birthday, so the age is 24, not 25. Someone born on 29 February is still 17 on 28 February of a non-leap year and 18 on 1 March.')),
        WHICH(2, WY_([['Kara_DzienPoTerminie', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 2));\nAssert.AreEqual(0.50m, w.Kara());'], ['Kara_WDniuTerminu', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 1));\nAssert.AreEqual(0.50m, w.Kara());'], ['Kara_PrzedTerminem', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 9, 15));\nAssert.AreEqual(0m, w.Kara());']]), ['Kara_WDniuTerminu', 'Kara_DzienPoTerminie', '—', 'Kara_DzienPoTerminie, Kara_WDniuTerminu'], T('Termin to 1 października (1 września + 30 dni). W dniu terminu kary jeszcze nie ma.', 'The due date is 1 October (1 September + 30 days). On the due date there is no fine yet.')),
        BUG(2, DT([['Wiek_UrodzinyJutro_17', WIEK_T(D(2008, 6, 15), D(2026, 6, 14), 17)], ['Wiek_UrodzinyDzis_18', WIEK_T(D(2008, 6, 15), D(2026, 6, 15), 18)]], {}, KAL.replace('dzis.Day < urodzenie.Day', 'dzis.Day <= urodzenie.Day')), 'if (dzis.Month < urodzenie.Month || (dzis.Month == urodzenie.Month && dzis.Day <= urodzenie.Day))', 'if (dzis.Month < urodzenie.Month || (dzis.Month == urodzenie.Month && dzis.Day < urodzenie.Day))', T('W dniu urodzin rok już się liczy – warunek odejmowania ma być <code>dzis.Day &lt; urodzenie.Day</code>.', 'On the birthday the year already counts – the decrement condition must be <code>dzis.Day &lt; urodzenie.Day</code>.'), { file: 'Daty.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Wiek</code> wokół urodzin: dzień przed i w dniu urodzin.', 'Write <code>Wiek</code> tests around the birthday: the day before and on the day.'),
          { 'Daty.cs': KAL }, 'DatyTests.cs', MST('Kalendarz', 'DatyTests', []),
          MST('Kalendarz', 'DatyTests', [['Wiek_DzienPrzed_17', WIEK_T(D(2008, 6, 15), D(2026, 6, 14), 17)], ['Wiek_DzienUrodzin_18', WIEK_T(D(2008, 6, 15), D(2026, 6, 15), 18)]]),
          [[T('urodziny liczą się dzień później', 'the birthday counts a day later'), 'dzis.Day < urodzenie.Day', 'dzis.Day <= urodzenie.Day'], [T('pomija dni (tylko miesiące)', 'ignores days (months only)'), '|| (dzis.Month == urodzenie.Month && dzis.Day < urodzenie.Day)', ''], [T('różnica lat bez korekty', 'year difference without correction'), 'wiek--;', ';']],
          T('Data urodzenia np. 2008-06-15; dziś 2026-06-14 → 17 i 2026-06-15 → 18.', 'Birth date e.g. 2008-06-15; today 2026-06-14 → 17 and 2026-06-15 → 18.'), { min: 2 }),
        FILL(2, T('Uzupełnij zegar, który zawsze zwraca 2 października 2026.', 'Complete a clock that always returns 2 October 2026.'), WY_([['PoTerminie', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () ___ new DateTime(2026, 10, 2));\nAssert.IsTrue(w.CzyPoTerminie());']]), ['=>'], T('Lambda bez parametrów: <code>() =&gt; new DateTime(2026, 10, 2)</code>.', 'A parameterless lambda: <code>() =&gt; new DateTime(2026, 10, 2)</code>.')),
        IMPL(3, T('Napisz <code>Wiek(DateTime urodzenie, DateTime dzis)</code> – pełne lata.', 'Write <code>Wiek(DateTime urodzenie, DateTime dzis)</code> – full years.'),
          { 'DatyTests.cs': MST('Kalendarz', 'DatyTests', [['Jutro', WIEK_T(D(2008, 6, 15), D(2026, 6, 14), 17)], ['Dzis', WIEK_T(D(2008, 6, 15), D(2026, 6, 15), 18)], ['WczesniejszyMiesiac', WIEK_T(D(2008, 6, 15), D(2026, 5, 30), 17)], ['PozniejszyMiesiac', WIEK_T(D(2008, 6, 15), D(2026, 7, 1), 18)], ['Noworodek', WIEK_T(D(2026, 3, 3), D(2026, 3, 3), 0)]]) }, 'Daty.cs',
          NSC('Kalendarz', 'public static class Daty\n{\n    public static int Wiek(DateTime urodzenie, DateTime dzis)\n    {\n        return dzis.Year - urodzenie.Year;\n    }\n}'),
          NSC('Kalendarz', 'public static class Daty\n{\n    public static int Wiek(DateTime urodzenie, DateTime dzis)\n    {\n        int wiek = dzis.Year - urodzenie.Year;\n        if (dzis.Month < urodzenie.Month || (dzis.Month == urodzenie.Month && dzis.Day < urodzenie.Day))\n        {\n            wiek--;\n        }\n        return wiek;\n    }\n}'),
          T('Różnica lat, a jeśli tegoroczne urodziny jeszcze nie były (wcześniejszy miesiąc albo ten sam miesiąc i wcześniejszy dzień) – odejmij 1.', 'The year difference, and if this year’s birthday has not happened yet (an earlier month, or the same month and an earlier day) – subtract 1.')),
        TESTS(3, T('Napisz testy <code>CzyPoTerminie</code> i <code>Kara</code> z wstrzykniętym zegarem: w dniu terminu, dzień po terminie i 10 dni po.', 'Write <code>CzyPoTerminie</code> and <code>Kara</code> tests with an injected clock: on the due date, one day after and 10 days after.'),
          { 'Wypozyczenie.cs': KARTA }, 'WypozyczenieTests.cs', MST('Biblioteka', 'WypozyczenieTests', []),
          MST('Biblioteka', 'WypozyczenieTests', [['WDniuTerminu_BezKary', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 1));\nAssert.IsFalse(w.CzyPoTerminie());\nAssert.AreEqual(0m, w.Kara());'], ['DzienPo_50Groszy', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 2));\nAssert.IsTrue(w.CzyPoTerminie());\nAssert.AreEqual(0.50m, w.Kara());'], ['DziesiecDniPo_5Zl', 'var w = new Wypozyczenie(new DateTime(2026, 9, 1), () => new DateTime(2026, 10, 11));\nAssert.AreEqual(5.00m, w.Kara());']]),
          [[T('termin 31 dni', 'due in 31 days'), 'dataWypozyczenia.AddDays(30)', 'dataWypozyczenia.AddDays(31)'], [T('kara już w dniu terminu', 'a fine already on the due date'), 'return zegar() > Termin;', 'return zegar() >= Termin;'], [T('stawka 1 zł', 'a rate of 1.00'), 'dni * 0.50m', 'dni * 1.00m']],
          T('Wypożyczenie 1.09.2026, termin 1.10.2026. Zegary: 1.10 (brak kary), 2.10 (0,50 zł), 11.10 (5,00 zł).', 'Borrowed 1.09.2026, due 1.10.2026. Clocks: 1.10 (no fine), 2.10 (0.50), 11.10 (5.00).'), { min: 3 }),
        QZ(3, T('Klasa używa <code>DateTime.Today</code> wewnątrz metody. Jak ją poprawić, żeby była testowalna?', 'A class uses <code>DateTime.Today</code> inside a method. How do you make it testable?'), [T('przyjąć w konstruktorze Func&lt;DateTime&gt; (zegar) i wołać go zamiast DateTime.Today', 'take a Func&lt;DateTime&gt; (clock) in the constructor and call it instead of DateTime.Today'), T('dodać [Ignore] do testów', 'add [Ignore] to the tests'), T('uruchamiać testy zawsze tego samego dnia', 'always run tests on the same day'), T('nie da się', 'it cannot be done')], T('To „wstrzykiwanie zależności” – test podaje swój zegar, program prawdziwy.', 'This is “dependency injection” – the test passes its own clock, the program the real one.')),
      ],
    },
    {
      id: 'cs-przestepne', title: T('Lata przestępne', 'Leap years'),
      theory: T(`<p>Rok jest przestępny, gdy dzieli się przez 4, ale nie przez 100 – <b>chyba że</b> dzieli się przez 400.</p>
${PRE(DATY_CLS(M_PRZ))}
${TABLE(['rok', 'przestępny?', 'dlaczego'], [
  ['2024', 'tak', 'podzielny przez 4'],
  ['2026', 'nie', 'niepodzielny przez 4'],
  ['1900', '<b>nie</b>', 'podzielny przez 100, nie przez 400'],
  ['2000', '<b>tak</b>', 'podzielny przez 400'],
])}
<p>Każdy wiersz tabeli to inna gałąź warunku – testuj wszystkie cztery. Sam rok 2024 nie wykryje błędu w regule stulecia.</p>
${TIP('wbudowana metoda <code>DateTime.IsLeapYear(rok)</code> może być <b>wyrocznią</b> w teście.')}`,
      `<p>A year is a leap year when it is divisible by 4 but not by 100 – <b>unless</b> it is divisible by 400.</p>
${PRE(DATY_CLS(M_PRZ))}
${TABLE(['year', 'leap?', 'why'], [
  ['2024', 'yes', 'divisible by 4'],
  ['2026', 'no', 'not divisible by 4'],
  ['1900', '<b>no</b>', 'divisible by 100, not by 400'],
  ['2000', '<b>yes</b>', 'divisible by 400'],
])}
<p>Each row of the table is a different branch of the condition – test all four. The year 2024 alone does not catch a bug in the century rule.</p>
${TIP('the built-in <code>DateTime.IsLeapYear(year)</code> can be an <b>oracle</b> in a test.')}`),
      ex: [
        EX(DT([['CzyPrzestepny_2024_True', 'Assert.IsTrue(Daty.CzyPrzestepny(2024));'], ['CzyPrzestepny_2026_False', 'Assert.IsFalse(Daty.CzyPrzestepny(2026));'], ['CzyPrzestepny_1900_False', 'Assert.IsFalse(Daty.CzyPrzestepny(1900));'], ['CzyPrzestepny_2000_True', 'Assert.IsTrue(Daty.CzyPrzestepny(2000));'], ['DniWMiesiacu_Luty2024_29', 'Assert.AreEqual(29, Daty.DniWMiesiacu(2024, 2));']]), T('Cztery lata – cztery gałęzie warunku.', 'Four years – four branches of the condition.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Czy rok 1900 był przestępny?', 'Was 1900 a leap year?'), [T('nie', 'no'), T('tak', 'yes'), T('tylko w lutym', 'only in February'), T('nie wiadomo', 'unknown')], T('Podzielny przez 100, ale nie przez 400.', 'Divisible by 100 but not by 400.')),
        QZ(1, T('Czy rok 2000 był przestępny?', 'Was 2000 a leap year?'), [T('tak', 'yes'), T('nie', 'no'), T('tylko co drugi', 'only every other'), T('nie wiadomo', 'unknown')], T('Podzielny przez 400 → przestępny.', 'Divisible by 400 → leap.')),
        QZ(1, T('Ile dni ma luty 2026?', 'How many days does February 2026 have?'), ['28', '29', '30', '31'], T('2026 nie dzieli się przez 4.', '2026 is not divisible by 4.')),
        FILL(1, T('Uzupełnij asercję dla roku 2024.', 'Complete the assertion for 2024.'), DT([['Rok2024', 'Assert.___(Daty.CzyPrzestepny(2024));']]), ['IsTrue'], T('2024 jest przestępny.', '2024 is a leap year.')),
        FILL(1, T('Uzupełnij liczbę dni kwietnia.', 'Complete the number of days in April.'), DT([['Kwiecien', 'Assert.AreEqual(___, Daty.DniWMiesiacu(2026, 4));']]), ['30'], T('Kwiecień ma 30 dni.', 'April has 30 days.')),
        RES(2, DT([['Rok2100', 'Assert.IsFalse(Daty.CzyPrzestepny(2100));'], ['Rok2400', 'Assert.IsTrue(Daty.CzyPrzestepny(2400));'], ['Rok2028', 'Assert.IsTrue(Daty.CzyPrzestepny(2028));'], ['Luty2000', 'Assert.AreEqual(28, Daty.DniWMiesiacu(2000, 2));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('2000 był przestępny – luty miał 29 dni.', '2000 was a leap year – February had 29 days.')),
        WHICH(2, DT([['Grudzien', 'Assert.AreEqual(31, Daty.DniWMiesiacu(2026, 12));'], ['Wrzesien', 'Assert.AreEqual(31, Daty.DniWMiesiacu(2026, 9));'], ['Lipiec', 'Assert.AreEqual(31, Daty.DniWMiesiacu(2026, 7));']]), ['Wrzesien', 'Grudzien', '—', 'Lipiec, Wrzesien'], T('Wrzesień ma 30 dni.', 'September has 30 days.')),
        BUG(2, DT([['Rok1900', 'Assert.IsFalse(Daty.CzyPrzestepny(1900));'], ['Rok2024', 'Assert.IsTrue(Daty.CzyPrzestepny(2024));']], {}, KAL.replace('return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0 || rok % 400 == 0;')), 'return rok % 4 == 0 || rok % 400 == 0;', 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', T('Brakuje wyjątku dla stuleci: lata podzielne przez 100 (a nie przez 400) nie są przestępne.', 'The century exception is missing: years divisible by 100 (but not by 400) are not leap years.'), { file: 'Daty.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>CzyPrzestepny</code> dla czterech gałęzi warunku.', 'Write <code>CzyPrzestepny</code> tests for the four branches of the condition.'),
          { 'Daty.cs': KAL }, 'DatyTests.cs', MST('Kalendarz', 'DatyTests', []),
          MST('Kalendarz', 'DatyTests', [['Rok2024_True', 'Assert.IsTrue(Daty.CzyPrzestepny(2024));'], ['Rok2026_False', 'Assert.IsFalse(Daty.CzyPrzestepny(2026));'], ['Rok1900_False', 'Assert.IsFalse(Daty.CzyPrzestepny(1900));'], ['Rok2000_True', 'Assert.IsTrue(Daty.CzyPrzestepny(2000));']]),
          [[T('brak reguły stulecia', 'no century rule'), ' && rok % 100 != 0', ''], [T('brak reguły 400', 'no 400 rule'), ' || rok % 400 == 0', ''], [T('co 2 lata', 'every 2 years'), 'rok % 4 == 0 &&', 'rok % 2 == 0 &&']],
          T('2024 (tak), 2026 (nie), 1900 (nie), 2000 (tak).', '2024 (yes), 2026 (no), 1900 (no), 2000 (yes).'), { min: 4 }),
        FILL(2, T('Uzupełnij wbudowaną metodę – wyrocznię.', 'Complete the built-in method – the oracle.'), DT([['Wyrocznia', 'for (int rok = 1890; rok <= 2030; rok++)\n{\n    Assert.AreEqual(DateTime.___(rok), Daty.CzyPrzestepny(rok), $"rok {rok}");\n}']]), ['IsLeapYear'], T('<code>DateTime.IsLeapYear(rok)</code>.', '<code>DateTime.IsLeapYear(year)</code>.')),
        IMPL(3, T('Napisz <code>DniWMiesiacu(int rok, int miesiac)</code> (możesz użyć <code>CzyPrzestepny</code>).', 'Write <code>DniWMiesiacu(int rok, int miesiac)</code> (you may use <code>CzyPrzestepny</code>).'),
          { 'DatyTests.cs': MST('Kalendarz', 'DatyTests', [['Styczen', 'Assert.AreEqual(31, Daty.DniWMiesiacu(2026, 1));'], ['Luty2026', 'Assert.AreEqual(28, Daty.DniWMiesiacu(2026, 2));'], ['Luty2024', 'Assert.AreEqual(29, Daty.DniWMiesiacu(2024, 2));'], ['Luty1900', 'Assert.AreEqual(28, Daty.DniWMiesiacu(1900, 2));'], ['Czerwiec', 'Assert.AreEqual(30, Daty.DniWMiesiacu(2026, 6));'], ['Listopad', 'Assert.AreEqual(30, Daty.DniWMiesiacu(2026, 11));'], ['Sierpien', 'Assert.AreEqual(31, Daty.DniWMiesiacu(2026, 8));']]) }, 'Daty.cs',
          KAL.replace(KAL.slice(KAL.indexOf('if (miesiac == 2)'), KAL.indexOf('return 31;') + 10), 'return 30;'), KAL,
          T('Luty: 29 albo 28 zależnie od roku; kwiecień, czerwiec, wrzesień, listopad – 30; reszta – 31.', 'February: 29 or 28 depending on the year; April, June, September, November – 30; the rest – 31.')),
        TESTS(3, T('Napisz test <code>CzyPrzestepny</code> porównujący wynik z wyrocznią <code>DateTime.IsLeapYear</code> dla wszystkich lat 1890–2030.', 'Write a <code>CzyPrzestepny</code> test comparing the result with the <code>DateTime.IsLeapYear</code> oracle for all years 1890–2030.'),
          { 'Daty.cs': KAL }, 'DatyTests.cs', MST('Kalendarz', 'DatyTests', [['ZgodnyZWyrocznia', '']]),
          MST('Kalendarz', 'DatyTests', [['ZgodnyZWyrocznia', 'for (int rok = 1890; rok <= 2030; rok++)\n{\n    Assert.AreEqual(DateTime.IsLeapYear(rok), Daty.CzyPrzestepny(rok), $"rok {rok}");\n}']]),
          [[T('brak reguły stulecia', 'no century rule'), ' && rok % 100 != 0', ''], [T('stulecia zawsze przestępne', 'centuries always leap'), 'rok % 400 == 0', 'rok % 100 == 0'], [T('co 4 lata od 1', 'every 4 years from 1'), 'rok % 4 == 0 &&', 'rok % 4 == 1 &&']],
          T('Pętla <code>for</code> po latach i <code>Assert.AreEqual(DateTime.IsLeapYear(rok), Daty.CzyPrzestepny(rok), $"rok {rok}");</code> – komunikat pokaże, który rok zawiódł.', 'A <code>for</code> loop over years and <code>Assert.AreEqual(DateTime.IsLeapYear(rok), Daty.CzyPrzestepny(rok), $"rok {rok}");</code> – the message shows which year failed.'),
          { need: [['IsLeapYear', 'Użyj wyroczni DateTime.IsLeapYear.', 'Use the DateTime.IsLeapYear oracle.']] }),
        RES(3, DT([['AddYears_Luty29', 'Assert.AreEqual(new DateTime(2025, 2, 28), new DateTime(2024, 2, 29).AddYears(1));'], ['AddMonths_Styczen31', 'Assert.AreEqual(new DateTime(2024, 2, 29), new DateTime(2024, 1, 31).AddMonths(1));'], ['AddDays_KoniecLutego', 'Assert.AreEqual(new DateTime(2026, 3, 1), new DateTime(2026, 2, 28).AddDays(1));'], ['Roznica_Luty2024', 'Assert.AreEqual(28, (new DateTime(2024, 3, 1) - new DateTime(2024, 2, 1)).Days);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Luty 2024 ma 29 dni, więc różnica dat to 29. <code>AddYears</code> i <code>AddMonths</code> „przycinają” dzień do ostatniego dnia miesiąca (29.02 + rok → 28.02).', 'February 2024 has 29 days, so the date difference is 29. <code>AddYears</code> and <code>AddMonths</code> “clip” the day to the last day of the month (29.02 + a year → 28.02).')),
        QZ(3, T('Test w pętli sprawdza 141 lat. Co pokaże raport, gdy zawiedzie rok 1900?', 'A loop test checks 141 years. What does the report show when 1900 fails?'), [T('jeden czerwony test z komunikatem zawierającym „rok 1900”', 'one red test with a message containing “rok 1900”'), T('141 czerwonych testów', '141 red tests'), T('nic – pętla ukrywa błędy', 'nothing – the loop hides errors'), T('listę wszystkich lat', 'a list of all years')], T('To jedna metoda testowa – kończy się na pierwszym błędzie; komunikat w trzecim argumencie mówi, który rok.', 'It is one test method – it stops at the first failure; the message in the third argument tells which year.')),
      ],
    },
    {
      id: 'cs-robocze', title: T('Dni robocze między datami', 'Working days between dates'),
      theory: T(`<p>Liczenie dni roboczych (poniedziałek–piątek) w przedziale <b>włącznie z obiema datami</b>. Przypadki brzegowe: początek lub koniec w weekend, jeden dzień, przedział pusty (koniec przed początkiem), przełom miesiąca.</p>
${PRE(DATY_CLS(M_ROB))}
${TABLE(['od → do', 'dni robocze', 'co sprawdza'], [
  ['pon 23.11.2026 → nd 29.11.2026', '5', 'pełny tydzień'],
  ['sob 28.11.2026 → nd 29.11.2026', '0', 'sam weekend'],
  ['pt 27.11.2026 → pt 27.11.2026', '1', 'jeden dzień, oba końce włącznie'],
  ['pon 30.11.2026 → pt 4.12.2026', '5', 'przełom miesiąca'],
  ['pt 27.11.2026 → czw 26.11.2026', '0', 'koniec przed początkiem'],
])}`,
      `<p>Counting working days (Monday–Friday) in a range <b>including both dates</b>. Edge cases: the start or end on a weekend, a single day, an empty range (end before start), a month boundary.</p>
${PRE(DATY_CLS(M_ROB))}
${TABLE(['from → to', 'working days', 'what it checks'], [
  ['Mon 23.11.2026 → Sun 29.11.2026', '5', 'a full week'],
  ['Sat 28.11.2026 → Sun 29.11.2026', '0', 'only a weekend'],
  ['Fri 27.11.2026 → Fri 27.11.2026', '1', 'one day, both ends inclusive'],
  ['Mon 30.11.2026 → Fri 4.12.2026', '5', 'a month boundary'],
  ['Fri 27.11.2026 → Thu 26.11.2026', '0', 'the end before the start'],
])}`),
      ex: [
        EX(DT([['DniRobocze_PelnyTydzien_5', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 29)}));`], ['DniRobocze_Weekend_0', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`], ['DniRobocze_JedenPiatek_1', `Assert.AreEqual(1, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 27)}));`], ['DniRobocze_PrzelomMiesiaca_5', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 30)}, ${D(2026, 12, 4)}));`]]), T('Konkretne daty z kalendarza – wynik zawsze ten sam.', 'Concrete calendar dates – the result is always the same.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile dni roboczych jest od poniedziałku do niedzieli tego samego tygodnia (włącznie)?', 'How many working days are there from Monday to Sunday of the same week (inclusive)?'), ['5', '7', '6', '4'], T('Pon–pt to 5 dni.', 'Mon–Fri is 5 days.')),
        QZ(1, T('Ile dni roboczych zwróci <code>DniRobocze(piątek, ten sam piątek)</code>?', 'How many working days does <code>DniRobocze(Friday, the same Friday)</code> return?'), ['1', '0', '2', '5'], T('Oba końce są włączone – jeden dzień roboczy.', 'Both ends are inclusive – one working day.')),
        QZ(1, T('Jakie przypadki brzegowe warto sprawdzić dla dni roboczych?', 'Which edge cases are worth checking for working days?'), [T('weekend na początku/końcu, jeden dzień, koniec przed początkiem, przełom miesiąca', 'a weekend at the start/end, one day, the end before the start, a month boundary'), T('tylko pełne tygodnie', 'only full weeks'), T('tylko dzisiejszą datę', 'only today’s date'), T('daty z przyszłości', 'future dates')], T('Każdy z nich może ujawnić inny błąd (np. <code>&lt;</code> zamiast <code>&lt;=</code>).', 'Each may reveal a different bug (e.g. <code>&lt;</code> instead of <code>&lt;=</code>).')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę dni roboczych w samym weekendzie.', 'Complete the expected working days in a weekend only.'), DT([['Weekend', `Assert.AreEqual(___, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`]]), ['0'], T('Sobota i niedziela to nie dni robocze.', 'Saturday and Sunday are not working days.')),
        FILL(1, T('Uzupełnij dzień tygodnia pomijany obok niedzieli.', 'Complete the weekday skipped next to Sunday.'), { 'Daty.cs': KAL.replace('d.DayOfWeek != DayOfWeek.Saturday', 'd.DayOfWeek != DayOfWeek.___'), 'DatyTests.cs': MST('Kalendarz', 'DatyTests', [['Tydzien', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 29)}));`]]) }, ['Saturday'], T('<code>DayOfWeek.Saturday</code> – sobota.', '<code>DayOfWeek.Saturday</code> – Saturday.')),
        RES(2, DT([['Dwa_Tygodnie', `Assert.AreEqual(10, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 12, 6)}));`], ['Sroda_Piatek', `Assert.AreEqual(3, Daty.DniRobocze(${D(2026, 11, 25)}, ${D(2026, 11, 27)}));`], ['Odwrotnie', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 26)}));`], ['Sobota_Poniedzialek', `Assert.AreEqual(2, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 30)}));`]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Sobota → poniedziałek to tylko 1 dzień roboczy (poniedziałek).', 'Saturday → Monday is only 1 working day (Monday).')),
        WHICH(2, DT([['Luty2024', `Assert.AreEqual(21, Daty.DniRobocze(${D(2024, 2, 1)}, ${D(2024, 2, 29)}));`], ['Luty2026', `Assert.AreEqual(21, Daty.DniRobocze(${D(2026, 2, 1)}, ${D(2026, 2, 28)}));`], ['Styczen2026', `Assert.AreEqual(22, Daty.DniRobocze(${D(2026, 1, 1)}, ${D(2026, 1, 31)}));`]]), ['Luty2026', 'Luty2024', '—', 'Luty2024, Styczen2026'], T('W lutym 2026 jest 20 dni roboczych (zaczyna się w niedzielę). Święta nie są tu odejmowane.', 'February 2026 has 20 working days (it starts on a Sunday). Holidays are not subtracted here.')),
        BUG(2, DT([['JedenDzien', `Assert.AreEqual(1, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 27)}));`], ['Tydzien', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 29)}));`]], {}, KAL.replace('d <= doDnia;', 'd < doDnia;')), 'for (DateTime d = od; d < doDnia; d = d.AddDays(1))', 'for (DateTime d = od; d <= doDnia; d = d.AddDays(1))', T('Ostatni dzień ma być wliczony – warunek <code>d &lt;= doDnia</code>.', 'The last day must be included – the condition is <code>d &lt;= doDnia</code>.'), { file: 'Daty.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>DniRobocze</code>: pełny tydzień, sam weekend i jeden dzień roboczy.', 'Write <code>DniRobocze</code> tests: a full week, only a weekend and a single working day.'),
          { 'Daty.cs': KAL }, 'DatyTests.cs', MST('Kalendarz', 'DatyTests', []),
          MST('Kalendarz', 'DatyTests', [['Tydzien_5', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 29)}));`], ['Weekend_0', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`], ['JedenPiatek_1', `Assert.AreEqual(1, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 27)}));`]]),
          [[T('pomija ostatni dzień', 'skips the last day'), 'd <= doDnia', 'd < doDnia'], [T('liczy soboty', 'counts Saturdays'), 'd.DayOfWeek != DayOfWeek.Saturday && ', ''], [T('liczy wszystkie dni', 'counts all days'), 'if (d.DayOfWeek != DayOfWeek.Saturday && d.DayOfWeek != DayOfWeek.Sunday)', 'if (true)']],
          T('Pon 23.11 → nd 29.11.2026 = 5; sob 28.11 → nd 29.11 = 0; pt 27.11 → pt 27.11 = 1.', 'Mon 23.11 → Sun 29.11.2026 = 5; Sat 28.11 → Sun 29.11 = 0; Fri 27.11 → Fri 27.11 = 1.'), { min: 3 }),
        FILL(2, T('Uzupełnij oczekiwaną liczbę dni roboczych na przełomie listopada i grudnia.', 'Complete the expected working days across the November–December boundary.'), DT([['Przelom', `Assert.AreEqual(___, Daty.DniRobocze(${D(2026, 11, 30)}, ${D(2026, 12, 4)}));`]]), ['5'], T('Pon 30.11 – pt 4.12 to pięć dni.', 'Mon 30.11 – Fri 4.12 is five days.')),
        IMPL(3, T('Napisz <code>DniRobocze(DateTime od, DateTime doDnia)</code> – liczba dni pon–pt w przedziale włącznie (0, gdy koniec jest przed początkiem).', 'Write <code>DniRobocze(DateTime od, DateTime doDnia)</code> – the number of Mon–Fri days in the range inclusive (0 when the end is before the start).'),
          { 'DatyTests.cs': MST('Kalendarz', 'DatyTests', [['Tydzien', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 29)}));`], ['Weekend', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`], ['JedenDzien', `Assert.AreEqual(1, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 27)}));`], ['Odwrotnie', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 26)}));`], ['Przelom', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 30)}, ${D(2026, 12, 4)}));`]]) }, 'Daty.cs',
          NSC('Kalendarz', 'public static class Daty\n{\n    public static int DniRobocze(DateTime od, DateTime doDnia)\n    {\n        return (doDnia - od).Days;\n    }\n}'),
          NSC('Kalendarz', 'public static class Daty\n{\n    public static int DniRobocze(DateTime od, DateTime doDnia)\n    {\n        int n = 0;\n        for (DateTime d = od; d <= doDnia; d = d.AddDays(1))\n        {\n            if (d.DayOfWeek != DayOfWeek.Saturday && d.DayOfWeek != DayOfWeek.Sunday)\n            {\n                n++;\n            }\n        }\n        return n;\n    }\n}'),
          T('Pętla <code>for (DateTime d = od; d &lt;= doDnia; d = d.AddDays(1))</code> i licznik dla dni innych niż sobota i niedziela.', 'A loop <code>for (DateTime d = od; d &lt;= doDnia; d = d.AddDays(1))</code> and a counter for days other than Saturday and Sunday.')),
        TESTS(3, T('Napisz testy <code>DniRobocze</code>, które wykryją każdą błędną wersję – także te, które mylą się tylko na brzegach przedziału.', 'Write <code>DniRobocze</code> tests that catch every buggy version – including those wrong only at the range edges.'),
          { 'Daty.cs': KAL }, 'DatyTests.cs', MST('Kalendarz', 'DatyTests', []),
          MST('Kalendarz', 'DatyTests', [['JedenPoniedzialek_1', `Assert.AreEqual(1, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 23)}));`], ['JedenPiatek_1', `Assert.AreEqual(1, Daty.DniRobocze(${D(2026, 11, 27)}, ${D(2026, 11, 27)}));`], ['Weekend_0', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`]]),
          [[T('pomija pierwszy dzień', 'skips the first day'), 'for (DateTime d = od;', 'for (DateTime d = od.AddDays(1);'], [T('pomija ostatni dzień', 'skips the last day'), 'd <= doDnia', 'd < doDnia'], [T('liczy niedziele', 'counts Sundays'), ' && d.DayOfWeek != DayOfWeek.Sunday', '']],
          T('Jednodniowe przedziały (np. sam poniedziałek, sam piątek) wykrywają błędy na brzegach. Do tego weekend.', 'One-day ranges (e.g. a Monday alone, a Friday alone) catch edge bugs. Plus a weekend.'), { min: 3 }),
        QZ(3, T('Dlaczego w testach dat warto podawać konkretne daty (np. 23.11.2026), a nie „dziś + 7 dni”?', 'Why use concrete dates in date tests (e.g. 23.11.2026) rather than “today + 7 days”?'), [T('bo liczba dni roboczych zależy od dnia tygodnia – wynik byłby różny w różne dni', 'because the number of working days depends on the weekday – the result would differ on different days'), T('bo „dziś” nie działa w C#', 'because “today” does not work in C#'), T('bo tak jest krócej', 'because it is shorter'), T('to bez różnicy', 'it makes no difference')], T('Od poniedziałku 7 dni to 5 roboczych, od środy – też 5, ale np. od soboty 6 dni to 5, a 5 dni – 4. Stałe daty = powtarzalny test.', 'From Monday 7 days is 5 working days, from Wednesday too, but e.g. from Saturday 6 days is 5 and 5 days is 4. Fixed dates = a repeatable test.')),
      ],
    },
  ],
});

// zadania praktyczne
const MDT = (tests) => MST('Kalendarz', 'DatyTests', tests);
MORE('daty', 0, [
  TESTS(1, T('Napisz test: osoba urodzona 10.05.2008 ma 10.05.2026 (w dniu urodzin) dokładnie 18 lat.', 'Write a test: a person born on 10.05.2008 is exactly 18 on 10.05.2026 (on the birthday).'), { 'Daty.cs': KAL }, 'DatyTests.cs', MDT([['Wiek_WDniuUrodzin_18', '']]),
    MDT([['Wiek_WDniuUrodzin_18', WIEK_T(D(2008, 5, 10), D(2026, 5, 10), 18)]]),
    [[T('urodziny liczą się dzień później', 'the birthday counts a day later'), 'dzis.Day < urodzenie.Day', 'dzis.Day <= urodzenie.Day'], [T('zawsze o rok mniej', 'always one year less'), 'int wiek = dzis.Year - urodzenie.Year;', 'int wiek = dzis.Year - urodzenie.Year - 1;']],
    T('Dzień urodzin to granica – sprawdź właśnie ją.', 'The birthday is the boundary – check exactly that.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Daty</code> metodę <code>public static DateTime Osiemnastka(DateTime urodzenie)</code> – dzień 18. urodzin.', 'The tests are ready. Add <code>public static DateTime Osiemnastka(DateTime urodzenie)</code> to the <code>Daty</code> class – the day of the 18th birthday.'), { 'DatyTests.cs': MDT([['Osiemnastka_10Maja', `Assert.AreEqual(${D(2026, 5, 10)}, Daty.Osiemnastka(${D(2008, 5, 10)}));`], ['Osiemnastka_29Lutego', `Assert.AreEqual(${D(2026, 2, 28)}, Daty.Osiemnastka(${D(2008, 2, 29)}));`]]) }, 'Daty.cs', CSADD(KAL, '// TODO: public static DateTime Osiemnastka(DateTime urodzenie)'), CSADD(KAL, 'public static DateTime Osiemnastka(DateTime urodzenie)\n{\n    return urodzenie.AddYears(18);\n}'), T('<code>AddYears(18)</code> – sama poprawi 29 lutego na 28 lutego w roku nieprzestępnym.', '<code>AddYears(18)</code> – it turns 29 February into 28 February in a non-leap year by itself.')),
]);
MORE('daty', 1, [
  TESTS(1, T('Napisz testy <code>CzyPrzestepny</code>: 2024 – true, 2023 – false.', 'Write <code>CzyPrzestepny</code> tests: 2024 – true, 2023 – false.'), { 'Daty.cs': KAL }, 'DatyTests.cs', MDT([['Przestepny_2024', ''], ['Przestepny_2023_False', '']]),
    MDT([['Przestepny_2024', 'Assert.IsTrue(Daty.CzyPrzestepny(2024));'], ['Przestepny_2023_False', 'Assert.IsFalse(Daty.CzyPrzestepny(2023));']]),
    [[T('pomija warunek podzielności przez 4', 'skips the divisible-by-4 condition'), 'rok % 4 == 0 && rok % 100 != 0', 'rok % 100 != 0'], [T('tylko co 400 lat', 'only every 400 years'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 400 == 0;']],
    T('Jeden rok przestępny i jeden zwykły – po jednym z każdej klasy.', 'One leap year and one ordinary year – one from each class.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Daty</code> metodę <code>public static int DzienRoku(DateTime data)</code> – numer dnia w roku (1 stycznia = 1). Skorzystaj z <code>DniWMiesiacu</code>.', 'The tests are ready. Add <code>public static int DzienRoku(DateTime data)</code> to the <code>Daty</code> class – the day number in the year (1 January = 1). Use <code>DniWMiesiacu</code>.'), { 'DatyTests.cs': MDT([['DzienRoku_1Stycznia', `Assert.AreEqual(1, Daty.DzienRoku(${D(2025, 1, 1)}));`], ['DzienRoku_1Marca2024', `Assert.AreEqual(61, Daty.DzienRoku(${D(2024, 3, 1)}));`], ['DzienRoku_1Marca2023', `Assert.AreEqual(60, Daty.DzienRoku(${D(2023, 3, 1)}));`], ['DzienRoku_Sylwester2024', `Assert.AreEqual(366, Daty.DzienRoku(${D(2024, 12, 31)}));`]]) }, 'Daty.cs', CSADD(KAL, '// TODO: public static int DzienRoku(DateTime data)'), CSADD(KAL, 'public static int DzienRoku(DateTime data)\n{\n    int dzien = data.Day;\n    for (int m = 1; m < data.Month; m++)\n    {\n        dzien += DniWMiesiacu(data.Year, m);\n    }\n    return dzien;\n}'), T('Zacznij od <code>data.Day</code> i dodaj długości wszystkich wcześniejszych miesięcy (pętla <code>m &lt; data.Month</code>).', 'Start with <code>data.Day</code> and add the lengths of all earlier months (a loop with <code>m &lt; data.Month</code>).')),
]);
MORE('daty', 2, [
  TESTS(2, T('Napisz testy <code>DniRobocze</code>: od poniedziałku 23.11.2026 do piątku 27.11.2026 – 5, a sam weekend 28–29.11.2026 – 0.', 'Write <code>DniRobocze</code> tests: from Monday 23.11.2026 to Friday 27.11.2026 – 5, and the weekend alone 28–29.11.2026 – 0.'), { 'Daty.cs': KAL }, 'DatyTests.cs', MDT([['Robocze_PonPt_5', ''], ['Robocze_Weekend_0', '']]),
    MDT([['Robocze_PonPt_5', `Assert.AreEqual(5, Daty.DniRobocze(${D(2026, 11, 23)}, ${D(2026, 11, 27)}));`], ['Robocze_Weekend_0', `Assert.AreEqual(0, Daty.DniRobocze(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`]]),
    [[T('pomija ostatni dzień', 'skips the last day'), 'd <= doDnia', 'd < doDnia'], [T('liczy niedziele', 'counts Sundays'), ' && d.DayOfWeek != DayOfWeek.Sunday', '']],
    T('Zakres kończący się w piątek wykryje pominięcie ostatniego dnia, a sam weekend – liczenie niedziel.', 'A range ending on Friday catches skipping the last day, and the weekend alone – counting Sundays.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Daty</code> metodę <code>public static DateTime DodajDniRobocze(DateTime od, int dni)</code> – data po upływie podanej liczby dni roboczych (soboty i niedziele się pomija).', 'The tests are ready. Add <code>public static DateTime DodajDniRobocze(DateTime od, int dni)</code> to the <code>Daty</code> class – the date after the given number of working days (Saturdays and Sundays are skipped).'), { 'DatyTests.cs': MDT([['Dodaj_Piatek_1', `Assert.AreEqual(${D(2026, 11, 30)}, Daty.DodajDniRobocze(${D(2026, 11, 27)}, 1));`], ['Dodaj_Poniedzialek_5', `Assert.AreEqual(${D(2026, 11, 30)}, Daty.DodajDniRobocze(${D(2026, 11, 23)}, 5));`], ['Dodaj_Zero', `Assert.AreEqual(${D(2026, 11, 25)}, Daty.DodajDniRobocze(${D(2026, 11, 25)}, 0));`]]) }, 'Daty.cs', CSADD(KAL, '// TODO: public static DateTime DodajDniRobocze(DateTime od, int dni)'), CSADD(KAL, 'public static DateTime DodajDniRobocze(DateTime od, int dni)\n{\n    DateTime d = od;\n    while (dni > 0)\n    {\n        d = d.AddDays(1);\n        if (d.DayOfWeek != DayOfWeek.Saturday && d.DayOfWeek != DayOfWeek.Sunday)\n        {\n            dni--;\n        }\n    }\n    return d;\n}'), T('Pętla <code>while (dni &gt; 0)</code>: przesuń datę o dzień, a licznik zmniejszaj tylko w dni robocze.', 'A <code>while (dni &gt; 0)</code> loop: move the date by one day, and decrease the counter only on working days.')),
]);
