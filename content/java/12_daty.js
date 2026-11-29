// Dział 12: Daty – wiek, lata przestępne, dni robocze, powtarzalność testów z datą „dziś”
const WIEK_D = PK('daty', c`public class Osoba {

    // wiek w pełnych latach w dniu "dzis" – datę podajemy z zewnątrz, żeby test był powtarzalny
    public static int wiek(LocalDate urodzenie, LocalDate dzis) {
        if (urodzenie.isAfter(dzis)) {
            throw new IllegalArgumentException("Data urodzenia z przyszłości");
        }
        return Period.between(urodzenie, dzis).getYears();
    }

    // wersja „produkcyjna” – zależy od zegara komputera, trudna do testowania
    public static int wiekDzis(LocalDate urodzenie) {
        return wiek(urodzenie, LocalDate.now());
    }
}`);
const PRZEST = PK('daty', c`public class Kalendarz {

    public static boolean czyPrzestepny(int rok) {
        return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;
    }

    public static int dniWMiesiacu(int rok, int miesiac) {
        switch (miesiac) {
            case 2:
                return czyPrzestepny(rok) ? 29 : 28;
            case 4: case 6: case 9: case 11:
                return 30;
            default:
                return 31;
        }
    }
}`);
const ROBOCZE = PK('daty', c`public class DniRobocze {

    // liczba dni od poniedziałku do piątku w przedziale [od, do] (obie daty włącznie)
    public static int policz(LocalDate od, LocalDate doDnia) {
        int ile = 0;
        for (LocalDate d = od; !d.isAfter(doDnia); d = d.plusDays(1)) {
            DayOfWeek dt = d.getDayOfWeek();
            if (dt != DayOfWeek.SATURDAY && dt != DayOfWeek.SUNDAY) {
                ile++;
            }
        }
        return ile;
    }
}`);
const OS = (tests, o, src) => ({ 'Osoba.java': src || WIEK_D, 'OsobaTest.java': JT('daty', 'OsobaTest', tests, Object.assign({ imports: ['java.time.LocalDate'] }, o)) });
const KAL = (tests, o, src) => ({ 'Kalendarz.java': src || PRZEST, 'KalendarzTest.java': JT('daty', 'KalendarzTest', tests, o) });
const DR = (tests, o, src) => ({ 'DniRobocze.java': src || ROBOCZE, 'DniRoboczeTest.java': JT('daty', 'DniRoboczeTest', tests, Object.assign({ imports: ['java.time.LocalDate'] }, o)) });
const D = (y, m, d) => `LocalDate.of(${y}, ${m}, ${d})`;

CH({
  id: 'daty',
  icon: { strazak: '📅', fotograf: '🗓️', nauczyciel: '🎂' },
  name: { neutral: T('Daty i czas', 'Dates and time'), strazak: T('Grafik dyżurów', 'The duty roster'), fotograf: T('Kalendarz sesji', 'The session calendar'), nauczyciel: T('Kalendarz szkolny', 'The school calendar') },
  topic: T('wiek z daty urodzenia (LocalDate, Period), lata przestępne, dni robocze między datami, powtarzalność testów z datą „dziś” (data jako parametr)', 'age from a birth date (LocalDate, Period), leap years, working days between dates, repeatable tests with “today” (the date as a parameter)'),
  outcomes: T('Testuje obliczenia na datach z przypadkami szczególnymi (urodziny dziś, 29 lutego, przełom roku) i tak, żeby wynik nie zależał od dnia uruchomienia.', 'Tests date calculations with special cases (birthday today, 29 February, year end) so that the result does not depend on the day the tests run.'),
  lessons: [
    {
      id: 'java-wiek', title: T('Wiek z daty urodzenia', 'Age from a birth date'),
      theory: T(`<p>Daty w Javie to <code>java.time.LocalDate</code>: <code>LocalDate.of(2008, 5, 20)</code>. Wiek w pełnych latach liczy <code>Period.between(urodzenie, dzis).getYears()</code>.</p>
${PRE(WIEK_D)}
<p>Metoda <code>wiekDzis</code> używa <code>LocalDate.now()</code> – jej wynik <b>zmienia się z dnia na dzień</b>, więc test z wpisanym na sztywno wiekiem przestanie działać za rok. Dlatego testujemy wersję, która dostaje „dziś” jako <b>parametr</b> (wstrzykiwanie daty):</p>
${TABLE(['przypadek', 'urodzenie → dziś', 'wiek'], [
  ['urodziny dziś', '2008-05-20 → 2026-05-20', '18'],
  ['dzień przed urodzinami', '2008-05-20 → 2026-05-19', '17'],
  ['urodzeni 29 lutego', '2008-02-29 → 2026-02-28', '17'],
  ['urodzeni dziś', '2026-05-20 → 2026-05-20', '0'],
  ['data z przyszłości', '2027-01-01 → 2026-05-20', 'wyjątek'],
])}
${EXAM('„test nie może zależeć od daty uruchomienia” – zamiast <code>LocalDate.now()</code> w testowanej metodzie przekaż datę jako parametr (albo obiekt <code>Clock</code>).')}`,
      `<p>Dates in Java are <code>java.time.LocalDate</code>: <code>LocalDate.of(2008, 5, 20)</code>. The age in full years is <code>Period.between(birth, today).getYears()</code>.</p>
${PRE(WIEK_D)}
<p><code>wiekDzis</code> uses <code>LocalDate.now()</code> – its result <b>changes from day to day</b>, so a test with a hard-coded age will stop working in a year. That is why we test the version that receives “today” as a <b>parameter</b> (date injection):</p>
${TABLE(['case', 'birth → today', 'age'], [
  ['birthday today', '2008-05-20 → 2026-05-20', '18'],
  ['the day before the birthday', '2008-05-20 → 2026-05-19', '17'],
  ['born on 29 February', '2008-02-29 → 2026-02-28', '17'],
  ['born today', '2026-05-20 → 2026-05-20', '0'],
  ['a date in the future', '2027-01-01 → 2026-05-20', 'exception'],
])}
${EXAM('“the test must not depend on the date it runs” – instead of <code>LocalDate.now()</code> in the tested method pass the date as a parameter (or a <code>Clock</code> object).')}`),
      ex: [
        EX(OS([['wiek_urodzinyDzis_18', `assertEquals(18, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 20)}));`], ['wiek_dzienPrzed_17', `assertEquals(17, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 19)}));`], ['wiek_29lutego', `assertEquals(17, Osoba.wiek(${D(2008, 2, 29)}, ${D(2026, 2, 28)}));`], ['wiek_przyszlosc_wyjatek', `assertThrows(IllegalArgumentException.class, () -> Osoba.wiek(${D(2027, 1, 1)}, ${D(2026, 5, 20)}));`]]), T('Urodziny dziś, dzień przed, 29 lutego i data z przyszłości – wszystko z ustaloną datą „dziś”.', 'Birthday today, the day before, 29 February and a future date – all with a fixed “today”.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile lat ma osoba urodzona 2008-05-20 w dniu 2026-05-19?', 'How old is a person born 2008-05-20 on 2026-05-19?'), ['17', '18', '19', '16'], T('Urodziny są dopiero jutro – jeszcze 17.', 'The birthday is tomorrow – still 17.')),
        QZ(1, T('Dlaczego test <code>assertEquals(18, Osoba.wiekDzis(LocalDate.of(2008, 5, 20)))</code> jest zły?', 'Why is <code>assertEquals(18, Osoba.wiekDzis(LocalDate.of(2008, 5, 20)))</code> a bad test?'), [T('wynik zależy od dnia uruchomienia testu', 'the result depends on the day the test runs'), T('LocalDate nie działa w testach', 'LocalDate does not work in tests'), T('brakuje komunikatu', 'the message is missing'), T('wiek musi być double', 'the age must be a double')], T('<code>LocalDate.now()</code> zmienia się – za rok ten sam test będzie czerwony.', '<code>LocalDate.now()</code> changes – next year the same test will be red.')),
        QZ(1, T('Jak utworzysz datę 1 września 2026 r.?', 'How do you create 1 September 2026?'), ['LocalDate.of(2026, 9, 1)', 'new LocalDate(2026, 9, 1)', 'LocalDate.of(1, 9, 2026)', 'LocalDate.parse("01.09.2026")'], T('<code>LocalDate.of(rok, miesiąc, dzień)</code>; miesiące od 1. <code>parse</code> przyjmuje format ISO „2026-09-01”.', '<code>LocalDate.of(year, month, day)</code>; months from 1. <code>parse</code> takes the ISO format “2026-09-01”.')),
        FILL(1, T('Wpisz wiek w dniu urodzin: urodzony 2010-03-15, dziś 2026-03-15.', 'Enter the age on the birthday: born 2010-03-15, today 2026-03-15.'), OS([['wiek', `assertEquals(___, Osoba.wiek(${D(2010, 3, 15)}, ${D(2026, 3, 15)}));`]]), ['16'], T('2026 − 2010 = 16, a urodziny są dziś.', '2026 − 2010 = 16, and the birthday is today.')),
        FILL(1, T('Uzupełnij metodę klasy <code>LocalDate</code> tworzącą datę.', 'Complete the <code>LocalDate</code> method that creates a date.'), OS([['wiek_noworodek', 'LocalDate d = LocalDate.___(2026, 1, 10);\nassertEquals(0, Osoba.wiek(d, d));']]), ['of'], T('<code>LocalDate.of(2026, 1, 10)</code>.', '<code>LocalDate.of(2026, 1, 10)</code>.')),
        RES(2, OS([['w1', `assertEquals(0, Osoba.wiek(${D(2025, 12, 31)}, ${D(2026, 1, 1)}));`], ['w2', `assertEquals(1, Osoba.wiek(${D(2025, 1, 1)}, ${D(2026, 1, 1)}));`], ['w3', `assertEquals(18, Osoba.wiek(${D(2008, 2, 29)}, ${D(2026, 2, 28)}));`], ['w4', `assertEquals(18, Osoba.wiek(${D(2008, 2, 29)}, ${D(2026, 3, 1)}));`]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Urodzony 29 lutego ma 18 lat dopiero 1 marca 2026 (w roku nieprzestępnym) – 28 lutego jeszcze 17.', 'Someone born on 29 February turns 18 only on 1 March 2026 (a non-leap year) – on 28 February still 17.')),
        WHICH(2, OS([['dzis', `assertEquals(0, Osoba.wiek(${D(2026, 6, 1)}, ${D(2026, 6, 1)}));`], ['jutro', `assertThrows(IllegalArgumentException.class, () -> Osoba.wiek(${D(2026, 6, 2)}, ${D(2026, 6, 1)}));`], ['wczoraj', `assertThrows(IllegalArgumentException.class, () -> Osoba.wiek(${D(2026, 5, 31)}, ${D(2026, 6, 1)}));`]]), ['wczoraj()', 'jutro()', '—', 'dzis(), wczoraj()'], T('Urodzony wczoraj ma 0 lat – nic nie leci, a test oczekuje wyjątku.', 'Born yesterday means 0 years – nothing is thrown, but the test expects an exception.')),
        BUG(2, OS([['dzienPrzed', `assertEquals(17, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 19)}));`]], {}, WIEK_D.replace('return Period.between(urodzenie, dzis).getYears();', 'return dzis.getYear() - urodzenie.getYear();')), 'return dzis.getYear() - urodzenie.getYear();', 'return Period.between(urodzenie, dzis).getYears();', T('Różnica samych lat ignoruje miesiąc i dzień – przed urodzinami daje o rok za dużo.', 'The difference of years alone ignores month and day – before the birthday it gives one year too many.'), { file: 'Osoba.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('daty', 'LocalDate d = LocalDate.of(2026, 1, 31);\nSystem.out.println(d.plusDays(1));\nSystem.out.println(d.plusMonths(1));\nSystem.out.println(d.getDayOfWeek());') }, ['2026-02-01\n2026-02-28\nSATURDAY', '2026-02-01\n2026-03-03\nSATURDAY', '2026-01-32\n2026-02-31\nFRIDAY', '2026-02-01\n2026-02-28\nSUNDAY'], T('Dzień po 31 stycznia to 1 lutego. Miesiąc później – ostatni dzień lutego (28). 31.01.2026 to sobota.', 'The day after 31 January is 1 February. A month later – the last day of February (28). 31.01.2026 is a Saturday.')),
        TESTS(2, T('Napisz testy <code>wiek</code>: w dniu urodzin (2008-05-20 → 2026-05-20: 18) i dzień przed (17).', 'Write tests of <code>wiek</code>: on the birthday (2008-05-20 → 2026-05-20: 18) and the day before (17).'),
          { 'Osoba.java': WIEK_D }, 'OsobaTest.java', JT('daty', 'OsobaTest', [], { imports: ['org.junit.jupiter.api.Test', 'java.time.LocalDate'] }),
          JT('daty', 'OsobaTest', [['wiek_urodziny_18', `assertEquals(18, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 20)}));`], ['wiek_dzienPrzed_17', `assertEquals(17, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 19)}));`]], { imports: ['java.time.LocalDate'] }),
          [[T('tylko różnica lat', 'only the year difference'), 'return Period.between(urodzenie, dzis).getYears();', 'return dzis.getYear() - urodzenie.getYear();'], [T('zaokrągla w górę', 'rounds up'), 'return Period.between(urodzenie, dzis).getYears();', 'return Period.between(urodzenie, dzis.plusDays(1)).getYears();'], [T('o rok za mało', 'one year too few'), 'return Period.between(urodzenie, dzis).getYears();', 'return Period.between(urodzenie, dzis.minusDays(1)).getYears();']],
          T('Para „w dniu urodzin” i „dzień przed” to wartości brzegowe – wykrywa przesunięcia o jeden dzień.', 'The pair “on the birthday” and “the day before” are boundary values – they catch one-day shifts.'), { min: 2 }),
        IMPL(3, T('Napisz <code>wiek(urodzenie, dzis)</code>: pełne lata, a dla daty urodzenia z przyszłości <code>IllegalArgumentException</code>.', 'Write <code>wiek(birth, today)</code>: full years, and <code>IllegalArgumentException</code> for a birth date in the future.'),
          { 'OsobaTest.java': JT('daty', 'OsobaTest', [['urodziny', `assertEquals(18, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 20)}));`], ['przed', `assertEquals(17, Osoba.wiek(${D(2008, 5, 20)}, ${D(2026, 5, 19)}));`], ['zero', `assertEquals(0, Osoba.wiek(${D(2026, 5, 20)}, ${D(2026, 5, 20)}));`], ['przyszlosc', `assertThrows(IllegalArgumentException.class, () -> Osoba.wiek(${D(2026, 5, 21)}, ${D(2026, 5, 20)}));`]], { imports: ['java.time.LocalDate'] }) }, 'Osoba.java',
          PK('daty', 'public class Osoba {\n\n    public static int wiek(LocalDate urodzenie, LocalDate dzis) {\n        return 0;\n    }\n}', { imports: ['java.time.Period'] }), PK('daty', 'public class Osoba {\n\n    public static int wiek(LocalDate urodzenie, LocalDate dzis) {\n        if (urodzenie.isAfter(dzis)) {\n            throw new IllegalArgumentException("Data urodzenia z przyszłości");\n        }\n        return Period.between(urodzenie, dzis).getYears();\n    }\n}'),
          T('<code>if (urodzenie.isAfter(dzis)) throw new IllegalArgumentException(…);</code>, potem <code>Period.between(urodzenie, dzis).getYears()</code>.', '<code>if (urodzenie.isAfter(dzis)) throw new IllegalArgumentException(…);</code>, then <code>Period.between(urodzenie, dzis).getYears()</code>.')),
        TESTS(3, T('Napisz testy osoby urodzonej 29 lutego 2008: 28 lutego 2026 ma 17 lat, 1 marca 2026 – 18.', 'Write tests for someone born on 29 February 2008: on 28 February 2026 they are 17, on 1 March 2026 – 18.'),
          { 'Osoba.java': WIEK_D }, 'OsobaTest.java', JT('daty', 'OsobaTest', [], { imports: ['org.junit.jupiter.api.Test', 'java.time.LocalDate'] }),
          JT('daty', 'OsobaTest', [['luty28_17', `assertEquals(17, Osoba.wiek(${D(2008, 2, 29)}, ${D(2026, 2, 28)}));`], ['marzec1_18', `assertEquals(18, Osoba.wiek(${D(2008, 2, 29)}, ${D(2026, 3, 1)}));`]], { imports: ['java.time.LocalDate'] }),
          [[T('różnica lat', 'year difference'), 'return Period.between(urodzenie, dzis).getYears();', 'return dzis.getYear() - urodzenie.getYear();'], [T('liczy dni / 365', 'counts days / 365'), 'return Period.between(urodzenie, dzis).getYears();', 'return (int) (java.time.temporal.ChronoUnit.DAYS.between(urodzenie, dzis) / 365);']],
          T('Rok 2026 nie jest przestępny – „urodziny” wypadają 1 marca. Dzielenie dni przez 365 myli się przez lata przestępne.', '2026 is not a leap year – the “birthday” falls on 1 March. Dividing days by 365 goes wrong because of leap years.'), { min: 2 }),
        QZ(3, T('Jak sprawić, żeby <code>wiekDzis</code> dało się przetestować bez zmiany daty w komputerze?', 'How can <code>wiekDzis</code> become testable without changing the computer date?'), [T('przekazać datę „dziś” (albo Clock) z zewnątrz', 'pass “today” (or a Clock) from outside'), T('uruchamiać testy zawsze tego samego dnia', 'always run the tests on the same day'), T('usunąć test', 'delete the test'), T('użyć Thread.sleep', 'use Thread.sleep')], T('Wstrzyknięcie zależności: metoda dostaje datę (albo <code>Clock</code>) jako parametr, test podaje stałą wartość.', 'Dependency injection: the method receives the date (or a <code>Clock</code>) as a parameter, the test passes a fixed value.')),
      ],
    },
    {
      id: 'java-przestepne', title: T('Lata przestępne', 'Leap years'),
      theory: T(`<p>Rok jest przestępny, gdy dzieli się przez 4 i nie dzieli przez 100, <b>albo</b> dzieli się przez 400. Każda część warunku potrzebuje własnego testu:</p>
${PRE(PRZEST)}
${TABLE(['rok', 'przestępny', 'która reguła'], [
  ['2024', 'tak', 'dzieli się przez 4'],
  ['2026', 'nie', 'nie dzieli się przez 4'],
  ['1900', 'nie', 'dzieli się przez 100 (wyjątek)'],
  ['2000', 'tak', 'dzieli się przez 400 (wyjątek od wyjątku)'],
])}
<p>W Javie jest gotowe <code>LocalDate.of(rok, 1, 1).isLeapYear()</code> – dobre jako <b>wzorzec</b> w teście własnej implementacji. A próba utworzenia 29 lutego w zwykłym roku rzuca <code>DateTimeException</code>.</p>
${EXAM('lata przestępne to częsty element arkuszy. Zestaw 2024 / 2026 / 1900 / 2000 sprawdza wszystkie trzy reguły.')}`,
      `<p>A year is a leap year when it divides by 4 and not by 100, <b>or</b> divides by 400. Each part of the condition needs its own test:</p>
${PRE(PRZEST)}
${TABLE(['year', 'leap', 'which rule'], [
  ['2024', 'yes', 'divisible by 4'],
  ['2026', 'no', 'not divisible by 4'],
  ['1900', 'no', 'divisible by 100 (exception)'],
  ['2000', 'yes', 'divisible by 400 (exception to the exception)'],
])}
<p>Java has a ready <code>LocalDate.of(year, 1, 1).isLeapYear()</code> – good as a <b>reference</b> when testing your own implementation. And trying to create 29 February in an ordinary year throws <code>DateTimeException</code>.</p>
${EXAM('leap years are a common element of the sheets. The set 2024 / 2026 / 1900 / 2000 checks all three rules.')}`),
      ex: [
        EX(KAL([['przestepny_2024', 'assertTrue(Kalendarz.czyPrzestepny(2024));'], ['przestepny_2026', 'assertFalse(Kalendarz.czyPrzestepny(2026));'], ['przestepny_1900', 'assertFalse(Kalendarz.czyPrzestepny(1900));'], ['przestepny_2000', 'assertTrue(Kalendarz.czyPrzestepny(2000));'], ['luty_2024', 'assertEquals(29, Kalendarz.dniWMiesiacu(2024, 2));']]), T('Cztery lata – cztery reguły – oraz luty w roku przestępnym.', 'Four years – four rules – and February in a leap year.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Czy rok 1900 był przestępny?', 'Was 1900 a leap year?'), [T('nie', 'no'), T('tak', 'yes'), T('tylko w Polsce', 'only in Poland'), T('zależy od kalendarza', 'depends on the calendar')], T('Dzieli się przez 100, a nie przez 400 – nie jest przestępny.', 'Divisible by 100 but not by 400 – not a leap year.')),
        QZ(1, T('Ile dni ma luty 2000 roku?', 'How many days did February 2000 have?'), ['29', '28', '30', '27'], T('2000 dzieli się przez 400 – przestępny.', '2000 divides by 400 – a leap year.')),
        QZ(1, T('Co się stanie przy <code>LocalDate.of(2026, 2, 29)</code>?', 'What happens with <code>LocalDate.of(2026, 2, 29)</code>?'), [T('DateTimeException – 2026 nie jest przestępny', 'DateTimeException – 2026 is not a leap year'), T('powstanie 1 marca', 'it becomes 1 March'), T('powstanie 28 lutego', 'it becomes 28 February'), T('nic', 'nothing')], T('<code>LocalDate.of</code> sprawdza poprawność daty i nie „przesuwa” jej.', '<code>LocalDate.of</code> validates the date and does not “shift” it.')),
        FILL(1, T('Uzupełnij asercję dla roku 2000.', 'Complete the assertion for the year 2000.'), KAL([['rok2000', '___(Kalendarz.czyPrzestepny(2000));']]), ['assertTrue'], T('2000 jest przestępny: <code>assertTrue</code>.', '2000 is a leap year: <code>assertTrue</code>.')),
        FILL(1, T('Wpisz liczbę dni kwietnia.', 'Enter the number of days in April.'), KAL([['kwiecien', 'assertEquals(___, Kalendarz.dniWMiesiacu(2026, 4));']]), ['30'], T('Kwiecień ma 30 dni.', 'April has 30 days.')),
        RES(2, KAL([['r2100', 'assertFalse(Kalendarz.czyPrzestepny(2100));'], ['r2400', 'assertTrue(Kalendarz.czyPrzestepny(2400));'], ['r2028', 'assertTrue(Kalendarz.czyPrzestepny(2028));'], ['r1996', 'assertFalse(Kalendarz.czyPrzestepny(1996));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('1996 dzieli się przez 4 i nie przez 100 – jest przestępny.', '1996 divides by 4 and not by 100 – it is a leap year.')),
        WHICH(2, KAL([['luty2026', 'assertEquals(28, Kalendarz.dniWMiesiacu(2026, 2));'], ['grudzien', 'assertEquals(31, Kalendarz.dniWMiesiacu(2026, 12));'], ['wrzesien', 'assertEquals(31, Kalendarz.dniWMiesiacu(2026, 9));']]), ['wrzesien()', 'grudzien()', '—', 'luty2026(), wrzesien()'], T('Wrzesień ma 30 dni („kwiecień, czerwiec, wrzesień, listopad”).', 'September has 30 days (“April, June, September, November”).')),
        BUG(2, KAL([['r1900', 'assertFalse(Kalendarz.czyPrzestepny(1900));'], ['r2024', 'assertTrue(Kalendarz.czyPrzestepny(2024));']], {}, PRZEST.replace('return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0;')), 'return rok % 4 == 0;', 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', T('Brakuje wyjątku dla lat podzielnych przez 100 (i wyjątku od wyjątku dla 400).', 'The exception for years divisible by 100 (and the exception for 400) is missing.'), { file: 'Kalendarz.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('daty', 'for (int rok : new int[] {1900, 2000, 2024, 2026}) {\n    System.out.print(LocalDate.of(rok, 1, 1).isLeapYear() + " ");\n}\nSystem.out.println();\nSystem.out.println(LocalDate.of(2024, 2, 28).plusDays(1));') }, ['false true true false \n2024-02-29', 'true true true false \n2024-03-01', 'false true true false \n2024-03-01', 'false false true false \n2024-02-29'], T('Wbudowane <code>isLeapYear</code> stosuje te same reguły. Po 28 lutego 2024 jest 29 lutego.', 'The built-in <code>isLeapYear</code> uses the same rules. After 28 February 2024 comes 29 February.')),
        TESTS(2, T('Napisz cztery testy <code>czyPrzestepny</code>: 2024, 2026, 1900 i 2000.', 'Write four tests of <code>czyPrzestepny</code>: 2024, 2026, 1900 and 2000.'),
          { 'Kalendarz.java': PRZEST }, 'KalendarzTest.java', JT('daty', 'KalendarzTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('daty', 'KalendarzTest', [['r2024', 'assertTrue(Kalendarz.czyPrzestepny(2024));'], ['r2026', 'assertFalse(Kalendarz.czyPrzestepny(2026));'], ['r1900', 'assertFalse(Kalendarz.czyPrzestepny(1900));'], ['r2000', 'assertTrue(Kalendarz.czyPrzestepny(2000));']]),
          [[T('tylko % 4', 'only % 4'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0;'], [T('bez reguły 400', 'no 400 rule'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0 && rok % 100 != 0;'], [T('zawsze false', 'always false'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return false;']],
          T('1900 wykrywa brak reguły 100, 2000 – brak reguły 400, 2024 – „zawsze false”.', '1900 catches the missing 100 rule, 2000 – the missing 400 rule, 2024 – “always false”.'), { min: 4 }),
        IMPL(3, T('Napisz <code>dniWMiesiacu(rok, miesiac)</code> z uwzględnieniem lat przestępnych.', 'Write <code>dniWMiesiacu(year, month)</code> taking leap years into account.'),
          { 'KalendarzTest.java': JT('daty', 'KalendarzTest', [['styczen', 'assertEquals(31, Kalendarz.dniWMiesiacu(2026, 1));'], ['luty', 'assertEquals(28, Kalendarz.dniWMiesiacu(2026, 2));'], ['lutyPrzestepny', 'assertEquals(29, Kalendarz.dniWMiesiacu(2024, 2));'], ['luty1900', 'assertEquals(28, Kalendarz.dniWMiesiacu(1900, 2));'], ['czerwiec', 'assertEquals(30, Kalendarz.dniWMiesiacu(2026, 6));'], ['listopad', 'assertEquals(30, Kalendarz.dniWMiesiacu(2026, 11));']]) }, 'Kalendarz.java',
          PRZEST.replace(PRZEST.slice(PRZEST.indexOf('        switch (miesiac) {'), PRZEST.lastIndexOf('    }\n}')), '        return 31;\n'), PRZEST,
          T('<code>switch</code>: luty → <code>czyPrzestepny(rok) ? 29 : 28</code>, 4/6/9/11 → 30, reszta → 31. Albo: <code>LocalDate.of(rok, miesiac, 1).lengthOfMonth()</code>.', '<code>switch</code>: February → <code>czyPrzestepny(rok) ? 29 : 28</code>, 4/6/9/11 → 30, the rest → 31. Or: <code>LocalDate.of(rok, miesiac, 1).lengthOfMonth()</code>.')),
        TESTS(3, T('Napisz test porównujący <code>czyPrzestepny</code> z wbudowanym <code>isLeapYear</code> dla wszystkich lat 1600–2400 (w pętli, z komunikatem z rokiem).', 'Write a test comparing <code>czyPrzestepny</code> with the built-in <code>isLeapYear</code> for all years 1600–2400 (in a loop, with the year in the message).'),
          { 'Kalendarz.java': PRZEST }, 'KalendarzTest.java', JT('daty', 'KalendarzTest', [['zgodnyZIsLeapYear', '']], { imports: ['java.time.LocalDate'] }),
          JT('daty', 'KalendarzTest', [['zgodnyZIsLeapYear', 'for (int rok = 1600; rok <= 2400; rok++) {\n    assertEquals(LocalDate.of(rok, 1, 1).isLeapYear(), Kalendarz.czyPrzestepny(rok), "rok " + rok);\n}']], { imports: ['java.time.LocalDate'] }),
          [[T('bez reguły 400', 'no 400 rule'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0 && rok % 100 != 0;'], [T('reguła 200 zamiast 400', 'a 200 rule instead of 400'), 'rok % 400 == 0', 'rok % 200 == 0'], [T('tylko % 4', 'only % 4'), 'return (rok % 4 == 0 && rok % 100 != 0) || rok % 400 == 0;', 'return rok % 4 == 0;']],
          T('Pętla z komunikatem <code>"rok " + rok</code> – przy porażce widać, który rok się nie zgadza. Zakres zawiera 1800, 1900, 2000 i 2200 – rozróżnia reguły 100, 200 i 400.', 'A loop with the message <code>"rok " + rok</code> – on failure you see which year is wrong. The range includes 1800, 1900, 2000 and 2200 – it tells the 100, 200 and 400 rules apart.')),
        QZ(3, T('Który zestaw lat wystarczy, żeby sprawdzić <b>wszystkie</b> reguły przestępności?', 'Which set of years is enough to check <b>all</b> the leap year rules?'), ['2024, 2026, 1900, 2000', '2020, 2024, 2028', '2000, 2400', '1900, 2100, 2200'], T('Po jednym roku na każdą gałąź: ÷4, nie ÷4, ÷100, ÷400.', 'One year per branch: ÷4, not ÷4, ÷100, ÷400.')),
      ],
    },
    {
      id: 'java-robocze', title: T('Dni robocze między datami', 'Working days between dates'),
      theory: T(`<p>Pętla po dniach od <code>od</code> do <code>do</code> (włącznie) zlicza dni od poniedziałku do piątku. <code>getDayOfWeek()</code> zwraca wyliczenie <code>DayOfWeek</code> (MONDAY…SUNDAY).</p>
${PRE(ROBOCZE)}
${TABLE(['przedział', 'dni robocze', 'co sprawdza'], [
  ['pon 2026-11-23 – pt 2026-11-27', '5', 'pełny tydzień roboczy'],
  ['sob 2026-11-28 – nd 2026-11-29', '0', 'sam weekend'],
  ['pon 2026-11-23 – pon 2026-11-23', '1', 'jeden dzień (obie daty włącznie)'],
  ['pt 2026-11-27 – pon 2026-11-30', '2', 'przez weekend'],
  ['2026-12-28 – 2027-01-08', '10', 'przełom roku'],
])}
${TIP('w testach dat zawsze sprawdź w kalendarzu, jaki to dzień tygodnia. 28 listopada 2026 to sobota.')}`,
      `<p>A loop over days from <code>od</code> to <code>do</code> (inclusive) counts days from Monday to Friday. <code>getDayOfWeek()</code> returns the <code>DayOfWeek</code> enum (MONDAY…SUNDAY).</p>
${PRE(ROBOCZE)}
${TABLE(['range', 'working days', 'what it checks'], [
  ['Mon 2026-11-23 – Fri 2026-11-27', '5', 'a full working week'],
  ['Sat 2026-11-28 – Sun 2026-11-29', '0', 'only a weekend'],
  ['Mon 2026-11-23 – Mon 2026-11-23', '1', 'a single day (both dates inclusive)'],
  ['Fri 2026-11-27 – Mon 2026-11-30', '2', 'across a weekend'],
  ['2026-12-28 – 2027-01-08', '10', 'the year end'],
])}
${TIP('in date tests always check in a calendar what day of the week it is. 28 November 2026 is a Saturday.')}`),
      ex: [
        EX(DR([['tydzien_5', `assertEquals(5, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 27)}));`], ['weekend_0', `assertEquals(0, DniRobocze.policz(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`], ['jedenDzien_1', `assertEquals(1, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 23)}));`], ['przelomRoku_10', `assertEquals(10, DniRobocze.policz(${D(2026, 12, 28)}, ${D(2027, 1, 8)}));`]]), T('Tydzień, weekend, jeden dzień i przełom roku.', 'A week, a weekend, a single day and the year end.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile dni roboczych jest od poniedziałku do niedzieli tego samego tygodnia?', 'How many working days are there from Monday to Sunday of the same week?'), ['5', '7', '6', '2'], T('Poniedziałek–piątek: 5.', 'Monday–Friday: 5.')),
        QZ(1, T('Co zwraca <code>LocalDate.of(2026, 11, 28).getDayOfWeek()</code>?', 'What does <code>LocalDate.of(2026, 11, 28).getDayOfWeek()</code> return?'), ['SATURDAY', 'FRIDAY', 'SUNDAY', '28'], T('28 listopada 2026 to sobota.', '28 November 2026 is a Saturday.')),
        QZ(1, T('Czy <code>policz(d, d)</code> dla poniedziałku daje 0 czy 1?', 'Does <code>policz(d, d)</code> for a Monday give 0 or 1?'), ['1', '0', '5', T('wyjątek', 'an exception')], T('Obie daty włącznie – jeden dzień roboczy.', 'Both dates inclusive – one working day.')),
        FILL(1, T('Wpisz liczbę dni roboczych od piątku 2026-11-27 do poniedziałku 2026-11-30.', 'Enter the number of working days from Friday 2026-11-27 to Monday 2026-11-30.'), DR([['przezWeekend', `assertEquals(___, DniRobocze.policz(${D(2026, 11, 27)}, ${D(2026, 11, 30)}));`]]), ['2'], T('Piątek i poniedziałek – weekend się nie liczy.', 'Friday and Monday – the weekend does not count.')),
        FILL(1, T('Uzupełnij stałą wyliczenia oznaczającą niedzielę.', 'Complete the enum constant for Sunday.'), { 'Main.java': MAIN('daty', 'System.out.println(LocalDate.of(2026, 11, 29).getDayOfWeek() == DayOfWeek.___);') }, ['SUNDAY'], T('<code>DayOfWeek.SUNDAY</code>.', '<code>DayOfWeek.SUNDAY</code>.'), { main: 'Main.java', expect: 'true' }),
        RES(2, DR([['dwaTygodnie', `assertEquals(10, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 12, 4)}));`], ['odwrotnie', `assertEquals(0, DniRobocze.policz(${D(2026, 11, 27)}, ${D(2026, 11, 23)}));`], ['sobotaPiatek', `assertEquals(5, DniRobocze.policz(${D(2026, 11, 28)}, ${D(2026, 12, 4)}));`], ['caly', `assertEquals(30, DniRobocze.policz(${D(2026, 11, 1)}, ${D(2026, 11, 30)}));`]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Listopad 2026 ma 21 dni roboczych, nie 30. Gdy <code>od</code> jest po <code>do</code>, pętla się nie wykona – 0.', 'November 2026 has 21 working days, not 30. When <code>od</code> is after <code>do</code>, the loop does not run – 0.')),
        WHICH(2, DR([['piatek', `assertEquals(1, DniRobocze.policz(${D(2026, 11, 27)}, ${D(2026, 11, 27)}));`], ['niedziela', `assertEquals(1, DniRobocze.policz(${D(2026, 11, 29)}, ${D(2026, 11, 29)}));`], ['wtorekCzwartek', `assertEquals(3, DniRobocze.policz(${D(2026, 11, 24)}, ${D(2026, 11, 26)}));`]]), ['niedziela()', 'piatek()', '—', 'niedziela(), wtorekCzwartek()'], T('Niedziela nie jest dniem roboczym – wynik 0.', 'Sunday is not a working day – the result is 0.')),
        BUG(2, DR([['tydzien', `assertEquals(5, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 27)}));`]], {}, ROBOCZE.replace('for (LocalDate d = od; !d.isAfter(doDnia); d = d.plusDays(1)) {', 'for (LocalDate d = od; d.isBefore(doDnia); d = d.plusDays(1)) {')), 'for (LocalDate d = od; d.isBefore(doDnia); d = d.plusDays(1)) {', 'for (LocalDate d = od; !d.isAfter(doDnia); d = d.plusDays(1)) {', T('<code>isBefore(doDnia)</code> pomija ostatni dzień – a przedział ma być włącznie. Potrzebne <code>!d.isAfter(doDnia)</code>.', '<code>isBefore(doDnia)</code> skips the last day – but the range is inclusive. You need <code>!d.isAfter(doDnia)</code>.'), { file: 'DniRobocze.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('daty', 'LocalDate a = LocalDate.of(2026, 12, 24);\nLocalDate b = LocalDate.of(2027, 1, 6);\nSystem.out.println(ChronoUnit.DAYS.between(a, b));\nSystem.out.println(a.isBefore(b) + " " + a.getDayOfWeek());') }, ['13\ntrue THURSDAY', '14\ntrue THURSDAY', '13\nfalse THURSDAY', '13\ntrue FRIDAY'], T('Od 24.12 do 6.01 jest 13 dni (bez dnia końcowego). 24 grudnia 2026 to czwartek.', 'From 24.12 to 6.01 there are 13 days (excluding the end day). 24 December 2026 is a Thursday.')),
        TESTS(2, T('Napisz testy <code>policz</code>: pełny tydzień pon–pt (5) i sam weekend (0).', 'Write tests of <code>policz</code>: a full Mon–Fri week (5) and only a weekend (0).'),
          { 'DniRobocze.java': ROBOCZE }, 'DniRoboczeTest.java', JT('daty', 'DniRoboczeTest', [], { imports: ['org.junit.jupiter.api.Test', 'java.time.LocalDate'] }),
          JT('daty', 'DniRoboczeTest', [['tydzien_5', `assertEquals(5, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 27)}));`], ['weekend_0', `assertEquals(0, DniRobocze.policz(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`]], { imports: ['java.time.LocalDate'] }),
          [[T('pomija ostatni dzień', 'skips the last day'), '!d.isAfter(doDnia)', 'd.isBefore(doDnia)'], [T('liczy soboty', 'counts Saturdays'), 'dt != DayOfWeek.SATURDAY && dt != DayOfWeek.SUNDAY', 'dt != DayOfWeek.SUNDAY'], [T('liczy wszystkie dni', 'counts all days'), 'if (dt != DayOfWeek.SATURDAY && dt != DayOfWeek.SUNDAY) {', 'if (true) {']],
          T('Tydzień (pon–pt) wykrywa pominięcie ostatniego dnia, a weekend – liczenie sobót i niedziel.', 'The week (Mon–Fri) catches skipping the last day, and the weekend – counting Saturdays and Sundays.'), { min: 2 }),
        IMPL(3, T('Napisz <code>policz(od, do)</code> – liczba dni pon–pt w przedziale włącznie.', 'Write <code>policz(od, do)</code> – the number of Mon–Fri days in the inclusive range.'),
          { 'DniRoboczeTest.java': JT('daty', 'DniRoboczeTest', [['tydzien', `assertEquals(5, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 27)}));`], ['weekend', `assertEquals(0, DniRobocze.policz(${D(2026, 11, 28)}, ${D(2026, 11, 29)}));`], ['jeden', `assertEquals(1, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 23)}));`], ['rok', `assertEquals(10, DniRobocze.policz(${D(2026, 12, 28)}, ${D(2027, 1, 8)}));`]], { imports: ['java.time.LocalDate'] }) }, 'DniRobocze.java',
          PK('daty', 'public class DniRobocze {\n\n    public static int policz(LocalDate od, LocalDate doDnia) {\n        return 0;\n    }\n}', { imports: ['java.time.DayOfWeek'] }), ROBOCZE,
          T('Pętla <code>for (LocalDate d = od; !d.isAfter(doDnia); d = d.plusDays(1))</code> i sprawdzenie, że dzień nie jest sobotą ani niedzielą.', 'A loop <code>for (LocalDate d = od; !d.isAfter(doDnia); d = d.plusDays(1))</code> and a check that the day is neither Saturday nor Sunday.')),
        TESTS(3, T('Napisz testy krańców przedziału: jeden poniedziałek (1), jedna sobota (0) i przełom roku 2026-12-28 – 2027-01-08 (10).', 'Write range edge tests: a single Monday (1), a single Saturday (0) and the year end 2026-12-28 – 2027-01-08 (10).'),
          { 'DniRobocze.java': ROBOCZE }, 'DniRoboczeTest.java', JT('daty', 'DniRoboczeTest', [], { imports: ['org.junit.jupiter.api.Test', 'java.time.LocalDate'] }),
          JT('daty', 'DniRoboczeTest', [['poniedzialek_1', `assertEquals(1, DniRobocze.policz(${D(2026, 11, 23)}, ${D(2026, 11, 23)}));`], ['sobota_0', `assertEquals(0, DniRobocze.policz(${D(2026, 11, 28)}, ${D(2026, 11, 28)}));`], ['przelomRoku_10', `assertEquals(10, DniRobocze.policz(${D(2026, 12, 28)}, ${D(2027, 1, 8)}));`]], { imports: ['java.time.LocalDate'] }),
          [[T('pomija ostatni dzień', 'skips the last day'), '!d.isAfter(doDnia)', 'd.isBefore(doDnia)'], [T('pomija pierwszy dzień', 'skips the first day'), 'for (LocalDate d = od;', 'for (LocalDate d = od.plusDays(1);'], [T('liczy soboty', 'counts Saturdays'), 'dt != DayOfWeek.SATURDAY && dt != DayOfWeek.SUNDAY', 'dt != DayOfWeek.SUNDAY']],
          T('Jednodniowy przedział wykrywa pominięcie pierwszego albo ostatniego dnia, a sobota – liczenie sobót.', 'A one-day range catches skipping the first or last day, and the Saturday – counting Saturdays.'), { min: 3 }),
        QZ(3, T('Dlaczego test dni roboczych podaje daty na sztywno, a nie używa <code>LocalDate.now()</code>?', 'Why does the working-days test use hard-coded dates rather than <code>LocalDate.now()</code>?'), [T('żeby wynik był taki sam każdego dnia', 'so that the result is the same every day'), T('bo now() nie działa w testach', 'because now() does not work in tests'), T('bo tak jest szybciej', 'because it is faster'), T('bez powodu', 'for no reason')], T('Wynik zależy od dnia tygodnia – z <code>now()</code> test byłby raz zielony, raz czerwony.', 'The result depends on the day of the week – with <code>now()</code> the test would be green one day and red another.')),
        RES(3, DR([['odwrotnaKolejnosc', `assertEquals(5, DniRobocze.policz(${D(2026, 11, 27)}, ${D(2026, 11, 23)}));`]]), [[0, 1], [1, 0], [0, 0], [1, 1]], T('Dla odwrotnej kolejności pętla nie wykona się ani razu – wynik 0. Specyfikacja powinna mówić, czy to błąd (wyjątek), czy 0 – test to ujawnia.', 'For the reversed order the loop never runs – the result is 0. The specification should say whether this is an error (exception) or 0 – the test reveals it.')),
      ],
    },
  ],
});

// zadania praktyczne
const OST = (tests, o) => JT('daty', 'OsobaTest', tests, Object.assign({ imports: ['java.time.LocalDate'] }, o));
const KLT2 = (tests, o) => JT('daty', 'KalendarzTest', tests, o);
const DRT = (tests, o) => JT('daty', 'DniRoboczeTest', tests, Object.assign({ imports: ['java.time.LocalDate'] }, o));
MORE('daty', 0, [
  TESTS(1, T('Napisz test <code>wiek</code>: osoba urodzona 2000-01-01 w dniu 2026-06-15 ma 26 lat.', 'Write a test of <code>wiek</code>: a person born on 2000-01-01 is 26 on 2026-06-15.'), { 'Osoba.java': WIEK_D }, 'OsobaTest.java', OST([['wiek_2000_26', '']]),
    OST([['wiek_2000_26', `assertEquals(26, Osoba.wiek(${D(2000, 1, 1)}, ${D(2026, 6, 15)}));`]]),
    [[T('rok za dużo', 'a year too many'), 'return Period.between(urodzenie, dzis).getYears();', 'return Period.between(urodzenie, dzis).getYears() + 1;'], [T('zamienione daty', 'swapped dates'), 'return Period.between(urodzenie, dzis).getYears();', 'return Period.between(dzis, urodzenie).getYears();']],
    T('Daty podajesz jako parametry: <code>LocalDate.of(2000, 1, 1)</code> i <code>LocalDate.of(2026, 6, 15)</code> – wynik nie zależy od dnia uruchomienia.', 'You pass the dates as parameters: <code>LocalDate.of(2000, 1, 1)</code> and <code>LocalDate.of(2026, 6, 15)</code> – the result does not depend on the day of running.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Osoba</code> metodę <code>public static boolean pelnoletnia(LocalDate urodzenie, LocalDate dzis)</code> – co najmniej 18 lat.', 'The tests are ready. Add <code>public static boolean pelnoletnia(LocalDate urodzenie, LocalDate dzis)</code> to the <code>Osoba</code> class – at least 18 years.'), { 'OsobaTest.java': OST([['pelnoletnia_urodziny18', `assertTrue(Osoba.pelnoletnia(${D(2008, 9, 1)}, ${D(2026, 9, 1)}));`], ['pelnoletnia_dzienPrzed', `assertFalse(Osoba.pelnoletnia(${D(2008, 9, 1)}, ${D(2026, 8, 31)}));`]]) }, 'Osoba.java', WIEK_D.replace('    // wersja „produkcyjna”', '    // TODO: public static boolean pelnoletnia(LocalDate urodzenie, LocalDate dzis)\n\n    // wersja „produkcyjna”'), WIEK_D.replace('    // wersja „produkcyjna”', '    public static boolean pelnoletnia(LocalDate urodzenie, LocalDate dzis) {\n        return wiek(urodzenie, dzis) >= 18;\n    }\n\n    // wersja „produkcyjna”'), T('Skorzystaj z gotowej metody: <code>return wiek(urodzenie, dzis) &gt;= 18;</code>', 'Use the existing method: <code>return wiek(urodzenie, dzis) &gt;= 18;</code>')),
]);
MORE('daty', 1, [
  TESTS(1, T('Napisz testy <code>dniWMiesiacu</code>: kwiecień 2023 ma 30 dni, styczeń 2023 – 31.', 'Write tests of <code>dniWMiesiacu</code>: April 2023 has 30 days, January 2023 – 31.'), { 'Kalendarz.java': PRZEST }, 'KalendarzTest.java', KLT2([['dniWMiesiacu_kwiecien', ''], ['dniWMiesiacu_styczen', '']]),
    KLT2([['dniWMiesiacu_kwiecien', 'assertEquals(30, Kalendarz.dniWMiesiacu(2023, 4));'], ['dniWMiesiacu_styczen', 'assertEquals(31, Kalendarz.dniWMiesiacu(2023, 1));']]),
    [[T('kwiecień ma 31', 'April has 31'), 'case 4: case 6:', 'case 6:'], [T('domyślnie 30', 'default 30'), '                return 31;', '                return 30;']],
    T('Jeden miesiąc 30-dniowy i jeden 31-dniowy.', 'One 30-day month and one 31-day month.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Kalendarz</code> metodę <code>public static int dzienRoku(int rok, int miesiac, int dzien)</code> – numer dnia w roku (1 stycznia = 1).', 'The tests are ready. Add <code>public static int dzienRoku(int rok, int miesiac, int dzien)</code> to the <code>Kalendarz</code> class – the day number in the year (1 January = 1).'), { 'KalendarzTest.java': KLT2([['dzienRoku_1stycznia', 'assertEquals(1, Kalendarz.dzienRoku(2024, 1, 1));'], ['dzienRoku_1marca2024', 'assertEquals(61, Kalendarz.dzienRoku(2024, 3, 1));'], ['dzienRoku_1marca2023', 'assertEquals(60, Kalendarz.dzienRoku(2023, 3, 1));'], ['dzienRoku_jakLocalDate', 'LocalDate d = LocalDate.of(2024, 1, 1);\nwhile (d.getYear() == 2024) {\n    assertEquals(d.getDayOfYear(), Kalendarz.dzienRoku(2024, d.getMonthValue(), d.getDayOfMonth()), d.toString());\n    d = d.plusDays(1);\n}']], { imports: ['java.time.LocalDate'] }) }, 'Kalendarz.java', PRZEST.replace('\n}\n', '\n\n    // TODO: public static int dzienRoku(int rok, int miesiac, int dzien)\n}\n'), PRZEST.replace('\n}\n', '\n\n    public static int dzienRoku(int rok, int miesiac, int dzien) {\n        int n = dzien;\n        for (int m = 1; m < miesiac; m++) {\n            n += dniWMiesiacu(rok, m);\n        }\n        return n;\n    }\n}\n'), T('Zacznij od <code>dzien</code> i dodaj długości wcześniejszych miesięcy: <code>for (int m = 1; m &lt; miesiac; m++) n += dniWMiesiacu(rok, m);</code>. Ostatni test porównuje każdy dzień 2024 z <code>getDayOfYear()</code>.', 'Start from <code>dzien</code> and add the lengths of earlier months: <code>for (int m = 1; m &lt; miesiac; m++) n += dniWMiesiacu(rok, m);</code>. The last test compares every day of 2024 with <code>getDayOfYear()</code>.')),
]);
MORE('daty', 2, [
  TESTS(2, T('Napisz testy <code>policz</code>: dwa pełne tygodnie (pon 2026-11-30 – nd 2026-12-13) to 10 dni roboczych, a sam piątek 2026-12-04 – 1.', 'Write tests of <code>policz</code>: two full weeks (Mon 2026-11-30 – Sun 2026-12-13) are 10 working days, and a single Friday 2026-12-04 – 1.'), { 'DniRobocze.java': ROBOCZE }, 'DniRoboczeTest.java', DRT([['policz_dwaTygodnie', ''], ['policz_jedenPiatek', '']]),
    DRT([['policz_dwaTygodnie', `assertEquals(10, DniRobocze.policz(${D(2026, 11, 30)}, ${D(2026, 12, 13)}));`], ['policz_jedenPiatek', `assertEquals(1, DniRobocze.policz(${D(2026, 12, 4)}, ${D(2026, 12, 4)}));`]]),
    [[T('pomija ostatni dzień', 'skips the last day'), '!d.isAfter(doDnia)', 'd.isBefore(doDnia)'], [T('liczy soboty', 'counts Saturdays'), 'dt != DayOfWeek.SATURDAY && ', '']],
    T('Przedział jednodniowy wykryje pominięcie końca przedziału, a dwa tygodnie – liczenie sobót.', 'A one-day range catches skipping the end of the range, and two weeks – counting Saturdays.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>DniRobocze</code> metodę <code>public static LocalDate dodajRobocze(LocalDate od, int n)</code> – data po n dniach roboczych (soboty i niedziele się nie liczą).', 'The tests are ready. Add <code>public static LocalDate dodajRobocze(LocalDate od, int n)</code> to the <code>DniRobocze</code> class – the date after n working days (Saturdays and Sundays do not count).'), { 'DniRoboczeTest.java': DRT([['dodajRobocze_piatekPlus1', `assertEquals(${D(2026, 12, 7)}, DniRobocze.dodajRobocze(${D(2026, 12, 4)}, 1));`], ['dodajRobocze_poniedzialekPlus5', `assertEquals(${D(2026, 12, 7)}, DniRobocze.dodajRobocze(${D(2026, 11, 30)}, 5));`], ['dodajRobocze_zero', `assertEquals(${D(2026, 12, 5)}, DniRobocze.dodajRobocze(${D(2026, 12, 5)}, 0));`]]) }, 'DniRobocze.java', ROBOCZE.replace('\n}\n', '\n\n    // TODO: public static LocalDate dodajRobocze(LocalDate od, int n)\n}\n'), ROBOCZE.replace('\n}\n', '\n\n    public static LocalDate dodajRobocze(LocalDate od, int n) {\n        LocalDate d = od;\n        int dodane = 0;\n        while (dodane < n) {\n            d = d.plusDays(1);\n            DayOfWeek dt = d.getDayOfWeek();\n            if (dt != DayOfWeek.SATURDAY && dt != DayOfWeek.SUNDAY) {\n                dodane++;\n            }\n        }\n        return d;\n    }\n}\n'), T('Przesuwaj datę o dzień (<code>plusDays(1)</code>) i licz tylko dni pon–pt, aż dojdziesz do n.', 'Move the date by a day (<code>plusDays(1)</code>) and count only Mon–Fri days until you reach n.')),
]);
