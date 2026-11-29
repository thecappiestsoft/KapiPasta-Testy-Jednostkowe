// Dział 12: Testowanie operacji na datach i czasie
const WIEKD = c`from datetime import date


def wiek(data_urodzenia, dzis=None):
    if dzis is None:
        dzis = date.today()
    lata = dzis.year - data_urodzenia.year
    if (dzis.month, dzis.day) < (data_urodzenia.month, data_urodzenia.day):
        lata -= 1
    return lata
`;
const PRZEST = c`def czy_przestepny(rok):
    return rok % 4 == 0 and (rok % 100 != 0 or rok % 400 == 0)


def dni_w_miesiacu(miesiac, rok):
    if miesiac == 2:
        return 29 if czy_przestepny(rok) else 28
    if miesiac in (4, 6, 9, 11):
        return 30
    return 31
`;
const ROBOCZE = c`from datetime import timedelta


def dni_robocze(poczatek, koniec):
    """Liczba dni od poniedziałku do piątku w przedziale [poczatek, koniec]."""
    if koniec < poczatek:
        raise ValueError('koniec przed początkiem')
    licznik = 0
    dzien = poczatek
    while dzien <= koniec:
        if dzien.weekday() < 5:
            licznik += 1
        dzien += timedelta(days=1)
    return licznik
`;
const DT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'daty',
  icon: { strazak: '📅', fotograf: '🗓️', nauczyciel: '📆' },
  name: { neutral: T('Daty i czas', 'Dates and time'), strazak: T('Grafik dyżurów', 'The duty roster'), fotograf: T('Kalendarz sesji', 'The shoot calendar'), nauczyciel: T('Kalendarz roku szkolnego', 'The school-year calendar') },
  topic: T('wiek z daty urodzenia, lata przestępne, liczba dni roboczych między datami, powtarzalność testów z datą „dziś”', 'age from a birth date, leap years, working days between dates, repeatable tests with “today”'),
  outcomes: T('Sprawdza testami funkcje obliczające wiek, rozpoznające lata przestępne i liczące dni robocze – z przypadkami brzegowymi i bez zależności od dzisiejszej daty.', 'Checks with tests functions computing age, recognising leap years and counting working days – with edge cases and without depending on today’s date.'),
  lessons: [
    {
      id: 'py-wiek', title: T('Wiek z daty urodzenia', 'Age from a birth date'),
      theory: T(`<p>Funkcja liczy wiek względem <b>dzisiejszej daty</b>. Gdyby test używał <code>date.today()</code>, to za rok dałby inny wynik! Dlatego funkcja przyjmuje datę „dziś” jako <b>parametr</b> – w teście podajemy ją na sztywno. To ważna technika: <b>wstrzykiwanie zależności</b> (tu: zegara).</p>
${PRE(WIEKD)}
${TABLE(['przypadek', 'urodzenie', 'dziś', 'wiek'], [
  ['urodziny już były w tym roku', '<code>2008-03-10</code>', '<code>2026-06-01</code>', '18'],
  ['urodziny dopiero będą', '<code>2008-09-10</code>', '<code>2026-06-01</code>', '17'],
  ['urodziny są <b>dziś</b> (granica!)', '<code>2008-06-01</code>', '<code>2026-06-01</code>', '18'],
  ['urodziny jutro', '<code>2008-06-02</code>', '<code>2026-06-01</code>', '17'],
  ['urodzony 29 lutego, rok nieprzestępny', '<code>2008-02-29</code>', '<code>2026-02-28</code>', '17'],
])}
${PRE(`from datetime import date

def test_urodziny_dzis(self):
    self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 18)`)}`,
      `<p>The function computes age relative to <b>today’s date</b>. If the test used <code>date.today()</code>, it would give a different result in a year! That is why the function takes “today” as a <b>parameter</b> – in the test we pass a fixed date. An important technique: <b>dependency injection</b> (here: of the clock).</p>
${PRE(WIEKD)}
${TABLE(['case', 'born', 'today', 'age'], [
  ['the birthday already passed this year', '<code>2008-03-10</code>', '<code>2026-06-01</code>', '18'],
  ['the birthday is still to come', '<code>2008-09-10</code>', '<code>2026-06-01</code>', '17'],
  ['the birthday is <b>today</b> (the limit!)', '<code>2008-06-01</code>', '<code>2026-06-01</code>', '18'],
  ['the birthday is tomorrow', '<code>2008-06-02</code>', '<code>2026-06-01</code>', '17'],
  ['born on 29 February, a non-leap year', '<code>2008-02-29</code>', '<code>2026-02-28</code>', '17'],
])}
${PRE(`from datetime import date

def test_urodziny_dzis(self):
    self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 18)`)}`),
      ex: [
        EX({ 'wiek.py': WIEKD, 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_urodziny_juz_byly', 'self.assertEqual(wiek(date(2008, 3, 10), dzis=date(2026, 6, 1)), 18)'], ['test_urodziny_dopiero_beda', 'self.assertEqual(wiek(date(2008, 9, 10), dzis=date(2026, 6, 1)), 17)'], ['test_urodziny_dzis', 'self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 18)'], ['test_urodziny_jutro', 'self.assertEqual(wiek(date(2008, 6, 2), dzis=date(2026, 6, 1)), 17)']]) }, T('„Dziś” jest podane na sztywno – test da ten sam wynik za rok i za 10 lat.', '“Today” is fixed – the test gives the same result in a year and in 10 years.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Dlaczego funkcja <code>wiek</code> przyjmuje parametr <code>dzis</code>?', 'Why does <code>wiek</code> take a <code>dzis</code> parameter?'), [T('Żeby test dawał zawsze ten sam wynik, niezależnie od dnia uruchomienia', 'So the test always gives the same result, whatever the day it runs'), T('Bo date.today() nie działa', 'Because date.today() does not work'), T('Żeby było szybciej', 'To make it faster'), T('Bez powodu', 'For no reason')], T('Testy muszą być powtarzalne. Datę „dziś” wstrzykujemy jako parametr.', 'Tests must be repeatable. We inject “today” as a parameter.')),
        FILL(1, T('Uzupełnij oczekiwany wiek.', 'Complete the expected age.'), { 'wiek.py': WIEKD, 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_przed_urodzinami', 'self.assertEqual(wiek(date(2010, 12, 24), dzis=date(2026, 12, 1)), ___)'], ['test_po_urodzinach', 'self.assertEqual(wiek(date(2010, 1, 5), dzis=date(2026, 12, 1)), ___)']]) }, ['15', '16'], T('Wigilijne urodziny jeszcze nie minęły (15), styczniowe – tak (16).', 'The Christmas Eve birthday has not happened yet (15), the January one has (16).')),
        RES(1, { 'wiek.py': WIEKD, 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_a', 'self.assertEqual(wiek(date(2000, 1, 1), dzis=date(2026, 1, 1)), 26)'], ['test_b', 'self.assertEqual(wiek(date(2000, 1, 2), dzis=date(2026, 1, 1)), 26)'], ['test_c', 'self.assertEqual(wiek(date(2026, 1, 1), dzis=date(2026, 1, 1)), 0)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Urodziny 2 stycznia jeszcze nie minęły 1 stycznia – wiek 25.', 'The 2 January birthday has not passed on 1 January – age 25.')),
        QZ(1, T('Który przypadek to <b>wartość brzegowa</b> dla funkcji liczącej wiek?', 'Which case is a <b>boundary value</b> for an age function?'), [T('Urodziny przypadają dokładnie dziś', 'The birthday is exactly today'), T('Urodzony 100 lat temu', 'Born 100 years ago'), T('Urodzony w lipcu', 'Born in July'), T('Urodzony w przestępnym roku', 'Born in a leap year')], T('Dziś (wiek już większy) i jutro (jeszcze nie) – to granica.', 'Today (the age already up) and tomorrow (not yet) – that is the limit.')),
        BUG(1, { 'wiek.py': WIEKD, 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_urodziny_dzis', 'self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 17)']]) }, '2026, 6, 1)), 17)', '        self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 18)', T('W dniu urodzin wiek już się zwiększa – 18, nie 17.', 'On the birthday the age already goes up – 18, not 17.'), { noerr: true }),
        WHICH(2, { 'wiek.py': WIEKD.replace('if (dzis.month, dzis.day) < (data_urodzenia.month, data_urodzenia.day):', 'if (dzis.month, dzis.day) <= (data_urodzenia.month, data_urodzenia.day):'), 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_po', 'self.assertEqual(wiek(date(2008, 3, 10), dzis=date(2026, 6, 1)), 18)'], ['test_przed', 'self.assertEqual(wiek(date(2008, 9, 10), dzis=date(2026, 6, 1)), 17)'], ['test_dzis', 'self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 18)']]) }, ['test_dzis', 'test_przed', 'test_po', '—'], T('Błąd „&lt;=” obniża wiek w dniu urodzin – wykrywa to tylko test „dziś”.', 'The “&lt;=” bug lowers the age on the birthday – only the “today” test catches it.')),
        QZ(2, T('Test używa <code>date.today()</code> i oczekuje wieku 18 dla osoby urodzonej 1.06.2008. Co się stanie 1.06.2027?', 'A test uses <code>date.today()</code> and expects age 18 for someone born on 1.06.2008. What happens on 1.06.2027?'), [T('Test zrobi się czerwony, choć kod się nie zmienił', 'The test turns red although the code did not change'), T('Nic, test przejdzie', 'Nothing, it passes'), T('Python sam poprawi wynik', 'Python fixes the result'), T('Test zostanie pominięty', 'The test is skipped')], T('Test zależny od dzisiejszej daty „psuje się” z upływem czasu – to klasyczny niepowtarzalny test.', 'A test depending on today’s date “breaks” over time – a classic non-repeatable test.')),
        FILL(2, T('Uzupełnij wywołanie tak, by test nie zależał od dzisiejszej daty.', 'Complete the call so the test does not depend on today’s date.'), { 'wiek.py': WIEKD, 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_wiek', 'self.assertEqual(wiek(date(2010, 5, 5), ___=date(2026, 5, 5)), 16)']]) }, ['dzis'], T('Nazwany argument <code>dzis=date(…)</code>.', 'The named argument <code>dzis=date(…)</code>.')),
        TESTS(2, T('Napisz testy funkcji <code>wiek</code>: urodziny już były, dopiero będą, dziś i jutro. Zawsze podawaj <code>dzis</code>!', 'Write tests of <code>wiek</code>: the birthday passed, is to come, today and tomorrow. Always pass <code>dzis</code>!'),
          { 'wiek.py': WIEKD }, 'test_wiek.py', 'import unittest\nfrom datetime import date\nfrom wiek import wiek\n',
          DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_juz_byly', 'self.assertEqual(wiek(date(2008, 3, 10), dzis=date(2026, 6, 1)), 18)'], ['test_dopiero_beda', 'self.assertEqual(wiek(date(2008, 9, 10), dzis=date(2026, 6, 1)), 17)'], ['test_dzis', 'self.assertEqual(wiek(date(2008, 6, 1), dzis=date(2026, 6, 1)), 18)'], ['test_jutro', 'self.assertEqual(wiek(date(2008, 6, 2), dzis=date(2026, 6, 1)), 17)']], { main: false }),
          [[T('w dniu urodzin jeszcze młodszy', 'younger on the birthday'), '(dzis.month, dzis.day) < (', '(dzis.month, dzis.day) <= ('], [T('porównuje tylko miesiące', 'compares only months'), 'if (dzis.month, dzis.day) < (data_urodzenia.month, data_urodzenia.day):', 'if dzis.month < data_urodzenia.month:'], [T('nigdy nie odejmuje roku', 'never subtracts a year'), '        lata -= 1\n', '        pass\n'], [T('porównuje tylko dni', 'compares only days'), 'if (dzis.month, dzis.day) < (data_urodzenia.month, data_urodzenia.day):', 'if dzis.day < data_urodzenia.day:']],
          T('Cztery przypadki z tabeli w teorii (bez 29 lutego).', 'Four cases from the theory table (without 29 Feb).'), { min: 4, need: [['dzis\\s*=', 'Podawaj datę dzis w każdym wywołaniu.', 'Pass the dzis date in every call.']] }),
        QZ(2, T('Osoba urodzona 29.02.2008. Ile ma lat 28.02.2026 według funkcji z teorii?', 'Someone born on 29.02.2008. How old are they on 28.02.2026 by the theory’s function?'), ['17', '18', T('Błąd – nie ma 29 lutego w 2026', 'An error – there is no 29 Feb in 2026'), '16'], T('(2, 28) &lt; (2, 29), więc odejmujemy rok: 18 − 1 = 17. Pełnoletność dopiero 1 marca.', '(2, 28) &lt; (2, 29), so we subtract a year: 18 − 1 = 17. Adulthood only on 1 March.')),
        QZ(3, T('Jak przetestować kod, który <b>na stałe</b> wywołuje <code>date.today()</code> w środku i nie ma parametru?', 'How do you test code that calls <code>date.today()</code> <b>inside</b> with no parameter?'), [T('Podmienić zegar w teście (np. unittest.mock.patch) albo przerobić funkcję, by przyjmowała datę', 'Replace the clock in the test (e.g. unittest.mock.patch) or rework the function to take the date'), T('Uruchamiać test zawsze tego samego dnia', 'Always run the test on the same day'), T('Nie da się', 'It is impossible'), T('Zmienić datę w systemie', 'Change the system date')], T('Najprościej – parametr z wartością domyślną (jak w teorii). Podmianę obiektów (mock) zobaczysz w dziale 13.', 'The simplest – a parameter with a default value (as in the theory). Replacing objects (mocks) comes in chapter 13.')),
        RES(3, { 'wiek.py': WIEKD, 'test_wiek.py': DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_29_lutego_przed', 'self.assertEqual(wiek(date(2008, 2, 29), dzis=date(2026, 2, 28)), 17)'], ['test_29_lutego_po', 'self.assertEqual(wiek(date(2008, 2, 29), dzis=date(2026, 3, 1)), 18)'], ['test_przestepny_rok', 'self.assertEqual(wiek(date(2008, 2, 29), dzis=date(2028, 2, 29)), 19)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('W 2028 r. osoba kończy 20 lat (2028 − 2008), a nie 19.', 'In 2028 the person turns 20 (2028 − 2008), not 19.')),
        IMPL(3, T('Testy opisują funkcję <code>dni_do_urodzin(data_urodzenia, dzis)</code> – ile dni do najbliższych urodzin (0, gdy urodziny są dziś). Napisz ją (pomiń 29 lutego).', 'The tests describe <code>dni_do_urodzin(data_urodzenia, dzis)</code> – days until the next birthday (0 when it is today). Write it (ignore 29 Feb).'),
          { 'test_urodziny.py': DT('from datetime import date\nfrom urodziny import dni_do_urodzin', 'TestDniDoUrodzin', [['test_dzis', 'self.assertEqual(dni_do_urodzin(date(2010, 6, 1), date(2026, 6, 1)), 0)'], ['test_jutro', 'self.assertEqual(dni_do_urodzin(date(2010, 6, 2), date(2026, 6, 1)), 1)'], ['test_wczoraj', 'self.assertEqual(dni_do_urodzin(date(2010, 5, 31), date(2026, 6, 1)), 364)'], ['test_koniec_roku', 'self.assertEqual(dni_do_urodzin(date(2010, 1, 1), date(2026, 12, 31)), 1)']]) }, 'urodziny.py', 'def dni_do_urodzin(data_urodzenia, dzis):\n    pass\n', 'from datetime import date\n\n\ndef dni_do_urodzin(data_urodzenia, dzis):\n    urodziny = date(dzis.year, data_urodzenia.month, data_urodzenia.day)\n    if urodziny < dzis:\n        urodziny = date(dzis.year + 1, data_urodzenia.month, data_urodzenia.day)\n    return (urodziny - dzis).days\n',
          T('Urodziny w tym roku: <code>date(dzis.year, m, d)</code>; jeśli już minęły – w następnym. Różnica dat ma pole <code>.days</code>.', 'This year’s birthday: <code>date(dzis.year, m, d)</code>; if it passed – next year’s. A date difference has a <code>.days</code> field.')),
      ],
    },
    {
      id: 'py-przestepne', title: T('Lata przestępne', 'Leap years'),
      theory: T(`<p>Rok jest przestępny, gdy dzieli się przez 4, ale <b>nie</b> przez 100 – <b>chyba że</b> dzieli się przez 400. Każda część reguły to osobna klasa równoważności i osobny test:</p>
${TABLE(['rok', 'reguła', 'przestępny?'], [
  ['2024', 'podzielny przez 4', '<code>True</code>'],
  ['2023', 'niepodzielny przez 4', '<code>False</code>'],
  ['1900', 'podzielny przez 100, nie przez 400', '<code>False</code>'],
  ['2000', 'podzielny przez 400', '<code>True</code>'],
])}
${PRE(PRZEST)}
${TIP('Testowanie tylko 2024 i 2023 przepuści najczęstszy błąd: <code>return rok % 4 == 0</code>. Lata 1900 i 2000 to „podchwytliwe” przypadki, które ten błąd ujawniają.')}`,
      `<p>A year is a leap year when it divides by 4 but <b>not</b> by 100 – <b>unless</b> it divides by 400. Each part of the rule is a separate equivalence class and a separate test:</p>
${TABLE(['year', 'rule', 'leap?'], [
  ['2024', 'divisible by 4', '<code>True</code>'],
  ['2023', 'not divisible by 4', '<code>False</code>'],
  ['1900', 'divisible by 100, not by 400', '<code>False</code>'],
  ['2000', 'divisible by 400', '<code>True</code>'],
])}
${PRE(PRZEST)}
${TIP('Testing only 2024 and 2023 lets the most common bug through: <code>return rok % 4 == 0</code>. 1900 and 2000 are the “tricky” cases that reveal it.')}`),
      ex: [
        EX({ 'kalendarz.py': PRZEST, 'test_kalendarz.py': DT('from kalendarz import czy_przestepny, dni_w_miesiacu', 'TestKalendarz', [['test_2024', 'self.assertTrue(czy_przestepny(2024))'], ['test_2023', 'self.assertFalse(czy_przestepny(2023))'], ['test_1900', 'self.assertFalse(czy_przestepny(1900))'], ['test_2000', 'self.assertTrue(czy_przestepny(2000))'], ['test_luty_2024', 'self.assertEqual(dni_w_miesiacu(2, 2024), 29)']]) }, T('Cztery klasy reguły + luty w roku przestępnym.', 'Four classes of the rule + February in a leap year.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Czy rok 1900 był przestępny?', 'Was 1900 a leap year?'), [T('Nie', 'No'), T('Tak', 'Yes'), T('Tylko w Polsce', 'Only in Poland'), T('Nie da się ustalić', 'It cannot be determined')], T('1900 dzieli się przez 100, ale nie przez 400.', '1900 divides by 100 but not by 400.')),
        FILL(1, T('Uzupełnij asercje.', 'Complete the assertions.'), { 'kalendarz.py': PRZEST, 'test_kalendarz.py': DT('from kalendarz import czy_przestepny', 'TestPrzestepny', [['test_2000', 'self.___(czy_przestepny(2000))'], ['test_2100', 'self.___(czy_przestepny(2100))']]) }, ['assertTrue', 'assertFalse'], T('2000 – podzielny przez 400 (tak), 2100 – przez 100, nie przez 400 (nie).', '2000 – divisible by 400 (yes), 2100 – by 100, not by 400 (no).')),
        RES(1, { 'kalendarz.py': PRZEST, 'test_kalendarz.py': DT('from kalendarz import dni_w_miesiacu', 'TestDni', [['test_luty_2023', 'self.assertEqual(dni_w_miesiacu(2, 2023), 28)'], ['test_kwiecien', 'self.assertEqual(dni_w_miesiacu(4, 2023), 31)'], ['test_grudzien', 'self.assertEqual(dni_w_miesiacu(12, 2023), 31)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Kwiecień ma 30 dni.', 'April has 30 days.')),
        QZ(1, T('Który zestaw lat najlepiej testuje regułę roku przestępnego?', 'Which set of years best tests the leap-year rule?'), ['2024, 2023, 1900, 2000', '2020, 2024, 2028', '2023, 2025, 2027', '2000, 2400'], T('Po jednym roku z każdej części reguły.', 'One year from each part of the rule.')),
        BUG(1, { 'kalendarz.py': PRZEST, 'test_kalendarz.py': DT('from kalendarz import czy_przestepny', 'TestPrzestepny', [['test_2000_przestepny', 'self.assertTrue(czy_przestepny(2000))'], ['test_1900_nieprzestepny', 'self.assertTrue(czy_przestepny(1900))']]) }, 'czy_przestepny(1900)', '        self.assertFalse(czy_przestepny(1900))', T('1900 nie jest przestępny – test powinien użyć <code>assertFalse</code>.', '1900 is not a leap year – the test should use <code>assertFalse</code>.'), { noerr: true }),
        WHICH(2, { 'kalendarz.py': 'def czy_przestepny(rok):\n    return rok % 4 == 0\n', 'test_kalendarz.py': DT('from kalendarz import czy_przestepny', 'TestPrzestepny', [['test_2024', 'self.assertTrue(czy_przestepny(2024))'], ['test_2023', 'self.assertFalse(czy_przestepny(2023))'], ['test_1900', 'self.assertFalse(czy_przestepny(1900))'], ['test_2000', 'self.assertTrue(czy_przestepny(2000))']]) }, ['test_1900', 'test_2000', 'test_1900, test_2000', '—'], T('Uproszczona reguła „podzielny przez 4” myli się tylko dla lat podzielnych przez 100 (ale nie 400).', 'The simplified “divisible by 4” rule is wrong only for years divisible by 100 (but not 400).')),
        QZ(2, T('Funkcja ma błąd: <code>rok % 4 == 0 and rok % 100 != 0</code> (brak części „lub przez 400”). Który rok to wykryje?', 'The function has a bug: <code>rok % 4 == 0 and rok % 100 != 0</code> (missing “or by 400”). Which year catches it?'), ['2000', '1900', '2024', '2023'], T('2000 powinien być przestępny, a błędna funkcja zwróci False.', '2000 should be a leap year, but the buggy function returns False.')),
        FILL(2, T('Uzupełnij liczbę dni lutego.', 'Complete the number of days in February.'), { 'kalendarz.py': PRZEST, 'test_kalendarz.py': DT('from kalendarz import dni_w_miesiacu', 'TestLuty', [['test_luty_2000', 'self.assertEqual(dni_w_miesiacu(2, 2000), ___)'], ['test_luty_1900', 'self.assertEqual(dni_w_miesiacu(2, 1900), ___)']]) }, ['29', '28'], T('2000 – przestępny (29), 1900 – nie (28).', '2000 – leap (29), 1900 – not (28).')),
        TESTS(2, T('Napisz testy <code>czy_przestepny</code> – po jednym roku z każdej części reguły.', 'Write tests of <code>czy_przestepny</code> – one year from each part of the rule.'),
          { 'kalendarz.py': PRZEST }, 'test_kalendarz.py', 'import unittest\nfrom kalendarz import czy_przestepny\n',
          DT('from kalendarz import czy_przestepny', 'TestPrzestepny', [['test_podzielny_przez_4', 'self.assertTrue(czy_przestepny(2024))'], ['test_niepodzielny_przez_4', 'self.assertFalse(czy_przestepny(2023))'], ['test_podzielny_przez_100', 'self.assertFalse(czy_przestepny(1900))'], ['test_podzielny_przez_400', 'self.assertTrue(czy_przestepny(2000))'], ['test_parzysty_niepodzielny_przez_4', 'self.assertFalse(czy_przestepny(2022))']], { main: false }),
          [[T('tylko podzielność przez 4', 'only divisibility by 4'), 'return rok % 4 == 0 and (rok % 100 != 0 or rok % 400 == 0)', 'return rok % 4 == 0'], [T('brak wyjątku dla 400', 'no 400 exception'), ' or rok % 400 == 0', ''], [T('podzielność przez 2', 'divisibility by 2'), 'rok % 4 == 0 and', 'rok % 2 == 0 and'], [T('zawsze False', 'always False'), 'return rok % 4 == 0 and (rok % 100 != 0 or rok % 400 == 0)', 'return False']],
          T('2024, 2023, 1900 i 2000 – a do tego rok parzysty, ale niepodzielny przez 4 (np. 2022), bo 2023 jest nieparzysty i nie odróżni „przez 4” od „przez 2”.', '2024, 2023, 1900 and 2000 – plus an even year not divisible by 4 (e.g. 2022), because 2023 is odd and cannot tell “by 4” from “by 2”.'), { min: 4 }),
        TESTS(2, T('Napisz testy <code>dni_w_miesiacu</code>: luty w roku przestępnym i nie, miesiąc 30-dniowy i 31-dniowy.', 'Write tests of <code>dni_w_miesiacu</code>: February in a leap and a non-leap year, a 30-day and a 31-day month.'),
          { 'kalendarz.py': PRZEST }, 'test_kalendarz.py', 'import unittest\nfrom kalendarz import dni_w_miesiacu\n',
          DT('from kalendarz import dni_w_miesiacu', 'TestDniWMiesiacu', [['test_luty_przestepny', 'self.assertEqual(dni_w_miesiacu(2, 2024), 29)'], ['test_luty_zwykly', 'self.assertEqual(dni_w_miesiacu(2, 2023), 28)'], ['test_listopad', 'self.assertEqual(dni_w_miesiacu(11, 2023), 30)'], ['test_lipiec', 'self.assertEqual(dni_w_miesiacu(7, 2023), 31)']], { main: false }),
          [[T('luty zawsze 28', 'February always 28'), 'return 29 if czy_przestepny(rok) else 28', 'return 28'], [T('brak listopada wśród 30-dniowych', 'November missing from 30-day months'), '(4, 6, 9, 11)', '(4, 6, 9)'], [T('wszystkie miesiące po 30', 'all months 30'), '    return 31\n', '    return 30\n'], [T('luty zawsze 29', 'February always 29'), 'return 29 if czy_przestepny(rok) else 28', 'return 29']],
          T('Luty 2024 i 2023, listopad (30) i lipiec (31).', 'February 2024 and 2023, November (30) and July (31).'), { min: 4 }),
        QZ(3, T('Możesz porównać swoją funkcję z biblioteczną: <code>calendar.isleap(rok)</code>. Jak wykorzystać to w teście?', 'You can compare your function with the library one: <code>calendar.isleap(rok)</code>. How to use it in a test?'), [T('Sprawdzić w pętli wiele lat, że oba wyniki są równe', 'Check in a loop over many years that both results are equal'), T('Usunąć własną funkcję', 'Delete your function'), T('Testować tylko calendar.isleap', 'Test only calendar.isleap'), T('Nie da się', 'It is impossible')], T('Porównanie z zaufanym wzorcem (jak <code>sorted</code> dla sortowania) to mocny test.', 'Comparing with a trusted reference (like <code>sorted</code> for sorting) is a strong test.')),
        RES(3, { 'kalendarz.py': PRZEST, 'test_kalendarz.py': DT('import calendar\nfrom kalendarz import czy_przestepny', 'TestZWzorcem', [['test_zgodnosc_1800_2400', 'for rok in range(1800, 2401):\n    self.assertEqual(czy_przestepny(rok), calendar.isleap(rok))'], ['test_liczba_przestepnych_w_xxi_wieku', 'ile = sum(czy_przestepny(r) for r in range(2001, 2101))\nself.assertEqual(ile, 25)']]) }, [[1, 1], [2, 0], [0, 2], [1, 0]], T('Lata 2004–2096 to 24 lata przestępne (2100 nie jest!). Test oczekujący 25 jest czerwony; zgodność z wzorcem – zielona.', '2004–2096 gives 24 leap years (2100 is not one!). The test expecting 25 is red; agreement with the reference – green.')),
        IMPL(3, T('Testy opisują funkcję <code>dzien_roku(d, m, rok)</code> – numer dnia w roku (1 stycznia = 1). Napisz ją, korzystając z <code>dni_w_miesiacu</code>.', 'The tests describe <code>dzien_roku(d, m, rok)</code> – the day number in the year (1 January = 1). Write it using <code>dni_w_miesiacu</code>.'),
          { 'test_kalendarz.py': DT('from kalendarz import dzien_roku', 'TestDzienRoku', [['test_1_stycznia', 'self.assertEqual(dzien_roku(1, 1, 2023), 1)'], ['test_1_marca_zwykly', 'self.assertEqual(dzien_roku(1, 3, 2023), 60)'], ['test_1_marca_przestepny', 'self.assertEqual(dzien_roku(1, 3, 2024), 61)'], ['test_31_grudnia_przestepny', 'self.assertEqual(dzien_roku(31, 12, 2024), 366)']]) }, 'kalendarz.py', PRZEST + '\n\ndef dzien_roku(d, m, rok):\n    pass\n', PRZEST + '\n\ndef dzien_roku(d, m, rok):\n    return sum(dni_w_miesiacu(i, rok) for i in range(1, m)) + d\n',
          T('Suma dni pełnych miesięcy przed <code>m</code> + <code>d</code>.', 'The sum of days of the full months before <code>m</code> + <code>d</code>.')),
      ],
    },
    {
      id: 'py-robocze', title: T('Dni robocze między datami', 'Working days between dates'),
      theory: T(`<p>Funkcja liczy dni od poniedziałku do piątku w przedziale dat <b>włącznie</b>. Do testów wybieramy daty, których dzień tygodnia znamy (np. kalendarz z marca 2026: <b>2 marca to poniedziałek</b>).</p>
${PRE(ROBOCZE)}
${TABLE(['przypadek', 'od – do', 'dni robocze'], [
  ['pełny tydzień pon–pt', '2026-03-02 – 2026-03-06', '5'],
  ['pon–niedz (weekend się nie liczy)', '2026-03-02 – 2026-03-08', '5'],
  ['ten sam dzień, roboczy', '2026-03-04 – 2026-03-04', '1 (włącznie!)'],
  ['sam weekend', '2026-03-07 – 2026-03-08', '0'],
  ['dwa tygodnie', '2026-03-02 – 2026-03-13', '10'],
  ['koniec przed początkiem', '2026-03-10 – 2026-03-02', '<code>ValueError</code>'],
])}
${TIP('<code>date.weekday()</code>: poniedziałek = 0, … niedziela = 6. „Włącznie czy nie?” to typowe pytanie do specyfikacji – test „ten sam dzień” je rozstrzyga.')}`,
      `<p>The function counts Monday-to-Friday days in a date range <b>inclusive</b>. For tests we pick dates whose weekday we know (e.g. the March 2026 calendar: <b>2 March is a Monday</b>).</p>
${PRE(ROBOCZE)}
${TABLE(['case', 'from – to', 'working days'], [
  ['a full week Mon–Fri', '2026-03-02 – 2026-03-06', '5'],
  ['Mon–Sun (the weekend does not count)', '2026-03-02 – 2026-03-08', '5'],
  ['the same day, a working day', '2026-03-04 – 2026-03-04', '1 (inclusive!)'],
  ['only the weekend', '2026-03-07 – 2026-03-08', '0'],
  ['two weeks', '2026-03-02 – 2026-03-13', '10'],
  ['end before start', '2026-03-10 – 2026-03-02', '<code>ValueError</code>'],
])}
${TIP('<code>date.weekday()</code>: Monday = 0, … Sunday = 6. “Inclusive or not?” is a typical question for the spec – the “same day” test settles it.')}`),
      ex: [
        EX({ 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_pelny_tydzien', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 6)), 5)'], ['test_z_weekendem', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 8)), 5)'], ['test_ten_sam_dzien', 'self.assertEqual(dni_robocze(date(2026, 3, 4), date(2026, 3, 4)), 1)'], ['test_sam_weekend', 'self.assertEqual(dni_robocze(date(2026, 3, 7), date(2026, 3, 8)), 0)'], ['test_odwrocone_daty', 'with self.assertRaises(ValueError):\n    dni_robocze(date(2026, 3, 10), date(2026, 3, 2))']]) }, T('Daty z marca 2026 – dzień tygodnia każdej znamy.', 'Dates from March 2026 – we know each weekday.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile dni roboczych jest od poniedziałku do niedzieli (włącznie)?', 'How many working days are there from Monday to Sunday (inclusive)?'), ['5', '7', '6', '2'], T('Poniedziałek–piątek: 5.', 'Monday–Friday: 5.')),
        FILL(1, T('Uzupełnij oczekiwane wartości (2 marca 2026 to poniedziałek).', 'Complete the expected values (2 March 2026 is a Monday).'), { 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_pon_sr', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 4)), ___)'], ['test_sobota', 'self.assertEqual(dni_robocze(date(2026, 3, 7), date(2026, 3, 7)), ___)']]) }, ['3', '0'], T('pon, wt, śr – 3; sobota – 0.', 'Mon, Tue, Wed – 3; Saturday – 0.')),
        RES(1, { 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_a', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 13)), 10)'], ['test_b', 'self.assertEqual(dni_robocze(date(2026, 3, 6), date(2026, 3, 9)), 4)'], ['test_c', 'self.assertEqual(dni_robocze(date(2026, 3, 5), date(2026, 3, 5)), 1)']]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Piątek 6.03 – poniedziałek 9.03: pt i pon to 2 dni robocze, nie 4.', 'Friday 6.03 – Monday 9.03: Fri and Mon are 2 working days, not 4.')),
        QZ(1, T('Co zwraca <code>date(2026, 3, 8).weekday()</code> (niedziela)?', 'What does <code>date(2026, 3, 8).weekday()</code> return (Sunday)?'), ['6', '0', '7', '1'], T('weekday(): poniedziałek 0 … niedziela 6.', 'weekday(): Monday 0 … Sunday 6.')),
        BUG(1, { 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_jeden_dzien', 'self.assertEqual(dni_robocze(date(2026, 3, 3), date(2026, 3, 3)), 0)']]) }, '2026, 3, 3)), 0)', '        self.assertEqual(dni_robocze(date(2026, 3, 3), date(2026, 3, 3)), 1)', T('Przedział jest włącznie – wtorek 3.03 to 1 dzień roboczy.', 'The range is inclusive – Tuesday 3.03 is 1 working day.'), { noerr: true }),
        WHICH(2, { 'robocze.py': ROBOCZE.replace('while dzien <= koniec:', 'while dzien < koniec:'), 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_pon_niedz', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 8)), 5)'], ['test_pon_pt', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 6)), 5)'], ['test_ten_sam_dzien', 'self.assertEqual(dni_robocze(date(2026, 3, 4), date(2026, 3, 4)), 1)']]) }, ['test_pon_pt, test_ten_sam_dzien', 'test_ten_sam_dzien', 'test_pon_niedz', '—'], T('„&lt;” pomija ostatni dzień. Gdy ostatni jest niedzielą, wynik się zgadza – ale piątek i „ten sam dzień” już nie.', '“&lt;” skips the last day. When the last one is a Sunday the result is right – but Friday and “the same day” are not.')),
        QZ(2, T('Który przypadek najlepiej sprawdza, czy przedział jest liczony <b>włącznie</b>?', 'Which case best checks that the range is counted <b>inclusively</b>?'), [T('Ten sam dzień roboczy jako początek i koniec', 'The same working day as start and end'), T('Dwa pełne tygodnie', 'Two full weeks'), T('Sam weekend', 'Only the weekend'), T('Daty odwrócone', 'Reversed dates')], T('Dla jednego dnia wynik 1 (włącznie) albo 0 (bez końca) – widać różnicę od razu.', 'For one day the result is 1 (inclusive) or 0 (without the end) – the difference shows at once.')),
        FILL(2, T('Uzupełnij test błędnego przedziału.', 'Complete the test of a wrong range.'), { 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_koniec_przed_poczatkiem', 'with self.assertRaises(___):\n    dni_robocze(date(2026, 3, 9), date(2026, 3, ___))']]) }, ['ValueError', ['2', '3', '4', '5', '6', '7', '8']], T('Koniec wcześniejszy niż początek → ValueError.', 'An end earlier than the start → ValueError.'), { run: false }),
        TESTS(2, T('Napisz testy <code>dni_robocze</code>: pełny tydzień z weekendem, ten sam dzień roboczy, sam weekend i odwrócone daty (wyjątek). 2.03.2026 to poniedziałek.', 'Write tests of <code>dni_robocze</code>: a full week with the weekend, the same working day, only the weekend and reversed dates (exception). 2.03.2026 is a Monday.'),
          { 'robocze.py': ROBOCZE }, 'test_robocze.py', 'import unittest\nfrom datetime import date\nfrom robocze import dni_robocze\n',
          DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_tydzien_z_weekendem', 'self.assertEqual(dni_robocze(date(2026, 3, 2), date(2026, 3, 8)), 5)'], ['test_ten_sam_dzien', 'self.assertEqual(dni_robocze(date(2026, 3, 4), date(2026, 3, 4)), 1)'], ['test_sam_weekend', 'self.assertEqual(dni_robocze(date(2026, 3, 7), date(2026, 3, 8)), 0)'], ['test_odwrocone', 'with self.assertRaises(ValueError):\n    dni_robocze(date(2026, 3, 10), date(2026, 3, 2))']], { main: false }),
          [[T('bez ostatniego dnia', 'without the last day'), 'while dzien <= koniec:', 'while dzien < koniec:'], [T('liczy soboty', 'counts Saturdays'), 'dzien.weekday() < 5', 'dzien.weekday() < 6'], [T('pomija piątki', 'skips Fridays'), 'dzien.weekday() < 5', 'dzien.weekday() < 4'], [T('odwrócone daty dają 0', 'reversed dates give 0'), "        raise ValueError('koniec przed początkiem')", '        return 0']],
          T('Pamiętaj: weekend musi być W ŚRODKU albo NA KOŃCU przedziału, żeby wykryć liczenie sobót.', 'Remember: the weekend must be INSIDE or AT THE END of the range to catch counting Saturdays.'), { min: 4 }),
        QZ(2, T('Przedział zaczyna się w piątek 6.03, kończy w poniedziałek 9.03.2026. Ile dni roboczych?', 'The range starts on Friday 6.03 and ends on Monday 9.03.2026. How many working days?'), ['2', '4', '1', '3'], T('Piątek i poniedziałek; sobota i niedziela się nie liczą.', 'Friday and Monday; Saturday and Sunday do not count.')),
        QZ(3, T('W specyfikacji dodano: „święta (lista dat) nie są dniami roboczymi”. Jak zmienią się testy?', 'The spec adds: “holidays (a list of dates) are not working days”. How do the tests change?'), [T('Dochodzą przypadki ze świętem w dzień roboczy i w weekend', 'Cases with a holiday on a working day and on a weekend are added'), T('Nie zmienią się', 'They do not change'), T('Trzeba usunąć stare testy', 'The old tests must be deleted'), T('Testuje się tylko święta', 'Only holidays are tested')], T('Święto w weekend nie powinno zmniejszać wyniku dwa razy – to dobry przypadek brzegowy.', 'A holiday on a weekend should not reduce the result twice – a good edge case.')),
        RES(3, { 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_luty_2024', 'self.assertEqual(dni_robocze(date(2024, 2, 1), date(2024, 2, 29)), 21)'], ['test_caly_rok_2026', 'self.assertEqual(dni_robocze(date(2026, 1, 1), date(2026, 12, 31)), 261)'], ['test_przelom_roku', 'self.assertEqual(dni_robocze(date(2026, 12, 31), date(2027, 1, 1)), 2)']]) }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Luty 2024 (przestępny) ma 21 dni roboczych, rok 2026 – 261 (pon–pt bez świąt), a 31.12.2026 (czwartek) i 1.01.2027 (piątek) to 2 dni.', 'February 2024 (leap) has 21 working days, 2026 – 261 (Mon–Fri without holidays), and 31.12.2026 (Thu) and 1.01.2027 (Fri) are 2 days.')),
        BUG(3, { 'robocze.py': ROBOCZE, 'test_robocze.py': DT('from datetime import date\nfrom robocze import dni_robocze', 'TestDniRobocze', [['test_sam_weekend', 'self.assertEqual(dni_robocze(date(2026, 3, 1), date(2026, 3, 2)), 0)']]) }, 'date(2026, 3, 1)', '        self.assertEqual(dni_robocze(date(2026, 3, 7), date(2026, 3, 8)), 0)', T('1 marca 2026 to niedziela, ale 2 marca – poniedziałek. Test „sam weekend” wybrał złe daty; weekend to 7–8 marca. Błąd był w Arrange, nie w kodzie.', '1 March 2026 is a Sunday but 2 March is a Monday. The “only the weekend” test picked wrong dates; the weekend is 7–8 March. The bug was in Arrange, not in the code.'), { noerr: true }),
        IMPL(3, T('Testy opisują funkcję <code>dodaj_dni_robocze(start, n)</code> – data po upływie n dni roboczych (weekendy pomijane). Napisz ją.', 'The tests describe <code>dodaj_dni_robocze(start, n)</code> – the date after n working days (weekends skipped). Write it.'),
          { 'test_robocze.py': DT('from datetime import date\nfrom robocze import dodaj_dni_robocze', 'TestDodajDniRobocze', [['test_zero', 'self.assertEqual(dodaj_dni_robocze(date(2026, 3, 4), 0), date(2026, 3, 4))'], ['test_w_tygodniu', 'self.assertEqual(dodaj_dni_robocze(date(2026, 3, 2), 3), date(2026, 3, 5))'], ['test_przez_weekend', 'self.assertEqual(dodaj_dni_robocze(date(2026, 3, 6), 1), date(2026, 3, 9))'], ['test_10_dni', 'self.assertEqual(dodaj_dni_robocze(date(2026, 3, 2), 10), date(2026, 3, 16))']]) }, 'robocze.py', 'from datetime import timedelta\n\n\ndef dodaj_dni_robocze(start, n):\n    return start + timedelta(days=n)\n', 'from datetime import timedelta\n\n\ndef dodaj_dni_robocze(start, n):\n    dzien = start\n    while n > 0:\n        dzien += timedelta(days=1)\n        if dzien.weekday() < 5:\n            n -= 1\n    return dzien\n',
          T('Przesuwaj datę o 1 dzień i zmniejszaj n tylko w dni robocze (<code>weekday() &lt; 5</code>).', 'Move the date by 1 day and decrease n only on working days (<code>weekday() &lt; 5</code>).')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('daty', 0, [
  TESTS(1, T('Napisz test: osoba urodzona 10.05.2008 ma 10.05.2026 (w dniu urodzin) dokładnie 18 lat.', 'Write a test: a person born on 10.05.2008 is exactly 18 on 10.05.2026 (on the birthday).'), { 'wiek.py': WIEKD }, 'test_wiek.py', DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_w_dniu_urodzin', 'pass']], { main: false }),
    DT('from datetime import date\nfrom wiek import wiek', 'TestWiek', [['test_w_dniu_urodzin', 'self.assertEqual(wiek(date(2008, 5, 10), date(2026, 5, 10)), 18)']], { main: false }),
    [[T('urodziny liczą się dzień później', 'the birthday counts a day later'), ') < (data_urodzenia.month', ') <= (data_urodzenia.month'], [T('zawsze o rok mniej', 'always one year less'), 'lata = dzis.year - data_urodzenia.year', 'lata = dzis.year - data_urodzenia.year - 1']],
    T('Dzień urodzin to granica – sprawdź właśnie ją. Datę „dziś” podaj jako drugi argument.', 'The birthday is the boundary – check exactly that. Pass “today” as the second argument.')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>wiek.py</code> funkcję <code>osiemnastka(data_urodzenia)</code> – data 18. urodzin; urodzeni 29 lutego świętują 28 lutego, jeśli rok nie jest przestępny.', 'The tests are ready. Add <code>osiemnastka(data_urodzenia)</code> to <code>wiek.py</code> – the date of the 18th birthday; people born on 29 February celebrate on 28 February if the year is not a leap year.'), { 'test_wiek.py': DT('from datetime import date\nfrom wiek import osiemnastka', 'TestOsiemnastka', [['test_10_maja', 'self.assertEqual(osiemnastka(date(2008, 5, 10)), date(2026, 5, 10))'], ['test_29_lutego', 'self.assertEqual(osiemnastka(date(2008, 2, 29)), date(2026, 2, 28))'], ['test_29_lutego_przestepny', 'self.assertEqual(osiemnastka(date(2004, 2, 29)), date(2022, 2, 28))']]) }, 'wiek.py', PYADD(WIEKD, '# TODO: def osiemnastka(data_urodzenia):'), PYADD(WIEKD, 'def osiemnastka(data_urodzenia):\n    try:\n        return data_urodzenia.replace(year=data_urodzenia.year + 18)\n    except ValueError:\n        return data_urodzenia.replace(year=data_urodzenia.year + 18, day=28)'), T('<code>replace(year=…)</code> rzuca <code>ValueError</code> dla 29 lutego w zwykłym roku – złap go i ustaw <code>day=28</code>.', '<code>replace(year=…)</code> raises <code>ValueError</code> for 29 February in an ordinary year – catch it and set <code>day=28</code>.')),
]);
MORE('daty', 1, [
  TESTS(1, T('Napisz testy <code>czy_przestepny</code>: 2024 – <code>True</code>, 2023 – <code>False</code>.', 'Write <code>czy_przestepny</code> tests: 2024 – <code>True</code>, 2023 – <code>False</code>.'), { 'kalendarz.py': PRZEST }, 'test_kalendarz.py', DT('from kalendarz import czy_przestepny', 'TestPrzestepny', [['test_2024', 'pass'], ['test_2023', 'pass']], { main: false }),
    DT('from kalendarz import czy_przestepny', 'TestPrzestepny', [['test_2024', 'self.assertTrue(czy_przestepny(2024))'], ['test_2023', 'self.assertFalse(czy_przestepny(2023))']], { main: false }),
    [[T('pomija podzielność przez 4', 'skips divisibility by 4'), 'rok % 4 == 0 and ', ''], [T('tylko co 400 lat', 'only every 400 years'), 'return rok % 4 == 0 and (rok % 100 != 0 or rok % 400 == 0)', 'return rok % 400 == 0']],
    T('Jeden rok przestępny i jeden zwykły.', 'One leap year and one ordinary year.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>kalendarz.py</code> funkcję <code>dzien_roku(d)</code> – numer dnia w roku dla daty <code>d</code> (1 stycznia = 1). Skorzystaj z <code>dni_w_miesiacu</code>.', 'The tests are ready. Add <code>dzien_roku(d)</code> to <code>kalendarz.py</code> – the day number in the year for the date <code>d</code> (1 January = 1). Use <code>dni_w_miesiacu</code>.'), { 'test_kalendarz.py': DT('from datetime import date\nfrom kalendarz import dzien_roku', 'TestDzienRoku', [['test_1_stycznia', 'self.assertEqual(dzien_roku(date(2025, 1, 1)), 1)'], ['test_1_marca_2024', 'self.assertEqual(dzien_roku(date(2024, 3, 1)), 61)'], ['test_1_marca_2023', 'self.assertEqual(dzien_roku(date(2023, 3, 1)), 60)'], ['test_sylwester_2024', 'self.assertEqual(dzien_roku(date(2024, 12, 31)), 366)']]) }, 'kalendarz.py', PYADD(PRZEST, '# TODO: def dzien_roku(d):'), PYADD(PRZEST, 'def dzien_roku(d):\n    return d.day + sum(dni_w_miesiacu(m, d.year) for m in range(1, d.month))'), T('Do <code>d.day</code> dodaj długości wcześniejszych miesięcy: <code>range(1, d.month)</code>.', 'Add the lengths of the earlier months to <code>d.day</code>: <code>range(1, d.month)</code>.')),
]);
MORE('daty', 2, [
  TESTS(2, T('Napisz testy <code>dni_robocze</code>: od poniedziałku 23.11.2026 do piątku 27.11.2026 – 5, a sam weekend 28–29.11.2026 – 0.', 'Write <code>dni_robocze</code> tests: from Monday 23.11.2026 to Friday 27.11.2026 – 5, and the weekend alone 28–29.11.2026 – 0.'), { 'robocze.py': ROBOCZE }, 'test_robocze.py', 'import unittest\nfrom datetime import date\nfrom robocze import dni_robocze\n',
    DT('from datetime import date\nfrom robocze import dni_robocze', 'TestRobocze', [['test_pon_pt', 'self.assertEqual(dni_robocze(date(2026, 11, 23), date(2026, 11, 27)), 5)'], ['test_weekend', 'self.assertEqual(dni_robocze(date(2026, 11, 28), date(2026, 11, 29)), 0)']], { main: false }),
    [[T('pomija ostatni dzień', 'skips the last day'), 'while dzien <= koniec:', 'while dzien < koniec:'], [T('liczy soboty', 'counts Saturdays'), 'dzien.weekday() < 5', 'dzien.weekday() < 6']],
    T('Zakres kończący się w piątek wykryje pominięcie ostatniego dnia, a weekend – liczenie soboty.', 'A range ending on Friday catches skipping the last day, and the weekend – counting Saturday.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>robocze.py</code> funkcję <code>dodaj_dni_robocze(poczatek, n)</code> – data po upływie <code>n</code> dni roboczych (weekendy się pomija); dla ujemnego <code>n</code> <code>ValueError</code>.', 'The tests are ready. Add <code>dodaj_dni_robocze(poczatek, n)</code> to <code>robocze.py</code> – the date after <code>n</code> working days (weekends are skipped); <code>ValueError</code> for a negative <code>n</code>.'), { 'test_robocze.py': DT('from datetime import date\nfrom robocze import dodaj_dni_robocze', 'TestDodaj', [['test_piatek_plus_1', 'self.assertEqual(dodaj_dni_robocze(date(2026, 11, 27), 1), date(2026, 11, 30))'], ['test_poniedzialek_plus_5', 'self.assertEqual(dodaj_dni_robocze(date(2026, 11, 23), 5), date(2026, 11, 30))'], ['test_zero', 'self.assertEqual(dodaj_dni_robocze(date(2026, 11, 25), 0), date(2026, 11, 25))'], ['test_ujemne', 'with self.assertRaises(ValueError):\n    dodaj_dni_robocze(date(2026, 11, 25), -1)']]) }, 'robocze.py', PYADD(ROBOCZE, '# TODO: def dodaj_dni_robocze(poczatek, n):'), PYADD(ROBOCZE, "def dodaj_dni_robocze(poczatek, n):\n    if n < 0:\n        raise ValueError('n nie może być ujemne')\n    dzien = poczatek\n    while n > 0:\n        dzien += timedelta(days=1)\n        if dzien.weekday() < 5:\n            n -= 1\n    return dzien"), T('Pętla <code>while n &gt; 0</code>: przesuń o dzień (<code>timedelta(days=1)</code>), a <code>n</code> zmniejszaj tylko w dni robocze.', 'A <code>while n &gt; 0</code> loop: move by a day (<code>timedelta(days=1)</code>), and decrease <code>n</code> only on working days.')),
]);
