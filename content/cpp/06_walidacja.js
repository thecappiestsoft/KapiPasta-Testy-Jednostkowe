// Dział 6: Walidacja danych – PESEL (suma kontrolna), siła hasła, format adresu e-mail
const PESEL = HDR(c`class Pesel
{
public:
    // 11 cyfr i poprawna cyfra kontrolna (wagi 1 3 7 9 1 3 7 9 1 3)
    static bool poprawny(const std::string& p)
    {
        if (p.size() != 11)
        {
            return false;
        }
        for (char c : p)
        {
            if (c < '0' || c > '9')
            {
                return false;
            }
        }
        const int wagi[10] = { 1, 3, 7, 9, 1, 3, 7, 9, 1, 3 };
        int suma = 0;
        for (int i = 0; i < 10; i++)
        {
            suma += (p[i] - '0') * wagi[i];
        }
        int kontrolna = (10 - suma % 10) % 10;
        return kontrolna == p[10] - '0';
    }

    // płeć z przedostatniej cyfry: parzysta – kobieta, nieparzysta – mężczyzna
    static char plec(const std::string& p)
    {
        return (p[9] - '0') % 2 == 0 ? 'K' : 'M';
    }
};`);
const PS = (tests, o) => ({ 'Pesel.h': PESEL, 'PeselTest.cpp': UT('PeselTest', tests, Object.assign({ hdrs: ['Pesel.h'] }, o)) });
const HASLO = HDR(c`class Haslo
{
public:
    // punkt za: długość >= 8, małą literę, wielką literę, cyfrę, znak specjalny
    static int sila(const std::string& h)
    {
        bool mala = false, wielka = false, cyfra = false, specjalny = false;
        for (char c : h)
        {
            if (c >= 'a' && c <= 'z') mala = true;
            else if (c >= 'A' && c <= 'Z') wielka = true;
            else if (c >= '0' && c <= '9') cyfra = true;
            else specjalny = true;
        }
        int punkty = 0;
        if (h.size() >= 8) punkty++;
        if (mala) punkty++;
        if (wielka) punkty++;
        if (cyfra) punkty++;
        if (specjalny) punkty++;
        return punkty;
    }

    static bool silne(const std::string& h)
    {
        return sila(h) >= 4;
    }
};`);
const HS = (tests, o) => ({ 'Haslo.h': HASLO, 'HasloTest.cpp': UT('HasloTest', tests, Object.assign({ hdrs: ['Haslo.h'] }, o)) });
const EMAIL = HDR(c`class Email
{
public:
    // dokładnie jedna @, coś przed nią, po niej kropka (nie od razu po @ i nie na końcu)
    static bool poprawny(const std::string& e)
    {
        size_t at = e.find('@');
        if (at == std::string::npos || at == 0)
        {
            return false;
        }
        if (e.find('@', at + 1) != std::string::npos)
        {
            return false;
        }
        size_t kropka = e.find('.', at + 1);
        if (kropka == std::string::npos || kropka == at + 1 || kropka == e.size() - 1)
        {
            return false;
        }
        return true;
    }
};`);
const ES = (tests, o) => ({ 'Email.h': EMAIL, 'EmailTest.cpp': UT('EmailTest', tests, Object.assign({ hdrs: ['Email.h'] }, o)) });

CH({
  id: 'walidacja',
  icon: { strazak: '🪪', fotograf: '🏷️', nauczyciel: '🧾' },
  name: { neutral: T('Walidacja danych', 'Data validation'), strazak: T('Kontrola zgłoszeń', 'Checking reports'), fotograf: T('Metadane zdjęć', 'Photo metadata'), nauczyciel: T('Sprawdzanie formularzy', 'Checking forms') },
  topic: T('PESEL i cyfra kontrolna, siła hasła (klasy znaków), format e-mail (find, npos)', 'PESEL and the check digit, password strength (character classes), e-mail format (find, npos)'),
  outcomes: T('Testuje funkcje walidujące dla danych poprawnych i dla każdego rodzaju niepoprawności osobno.', 'Tests validating functions for valid data and for each kind of invalid data separately.'),
  lessons: [
    {
      id: 'cpp-pesel', title: T('PESEL – suma kontrolna', 'PESEL – the checksum'),
      theory: T(`<p>Funkcja walidująca odpowiada <code>true</code>/<code>false</code>. Dobre testy sprawdzają <b>jeden przypadek poprawny</b> i <b>każdy powód odrzucenia osobno</b> – wtedy czerwony test mówi dokładnie, która reguła nie działa.</p>
${PRE(PESEL)}
${TABLE(['przypadek', 'przykład', 'oczekiwane'], [['poprawny', '<code>"44051401359"</code>', 'true'], ['zła cyfra kontrolna', '<code>"44051401358"</code>', 'false'], ['za krótki / za długi', '<code>"4405140135"</code>', 'false'], ['litera', '<code>"4405140135A"</code>', 'false']])}
${TIP('Cyfrę ze znaku zamieniasz na liczbę przez <code>c - \'0\'</code> – kody znaków \'0\'…\'9\' leżą obok siebie.')}`,
      `<p>A validating function answers <code>true</code>/<code>false</code>. Good tests check <b>one valid case</b> and <b>each rejection reason separately</b> – then a red test says exactly which rule does not work.</p>
${PRE(PESEL)}
${TABLE(['case', 'example', 'expected'], [['valid', '<code>"44051401359"</code>', 'true'], ['wrong check digit', '<code>"44051401358"</code>', 'false'], ['too short / too long', '<code>"4405140135"</code>', 'false'], ['a letter', '<code>"4405140135A"</code>', 'false']])}
${TIP('You turn a digit character into a number with <code>c - \'0\'</code> – the character codes \'0\'…\'9\' are next to each other.')}`),
      ex: [EX(PS([['Poprawny_Prawdziwy', '@TRUE(Pesel::poprawny("44051401359"));'], ['Poprawny_ZlaKontrolna', '@FALSE(Pesel::poprawny("44051401358"));'], ['Poprawny_Litera', '@FALSE(Pesel::poprawny("4405140135A"));']]), T('Jeden przypadek poprawny i dwa powody odrzucenia.', 'One valid case and two rejection reasons.'))],
      tasks: [
        QZ(1, T('Ile cyfr ma numer PESEL?', 'How many digits does a PESEL number have?'), ['11', '10', '9', '12'], T('10 cyfr danych i 1 cyfra kontrolna.', '10 data digits and 1 check digit.')),
        QZ(1, T('Co oblicza wyrażenie <code>p[3] - \'0\'</code> dla napisu <code>"44051401359"</code>?', 'What does <code>p[3] - \'0\'</code> compute for the string <code>"44051401359"</code>?'), ['5', '53', '0', '3'], T('p[3] to znak \'5\'; odjęcie \'0\' daje liczbę 5.', 'p[3] is the character \'5\'; subtracting \'0\' gives the number 5.')),
        RES(1, PS([['Poprawny', '@TRUE(Pesel::poprawny("44051401359"));'], ['ZaKrotki', '@FALSE(Pesel::poprawny("4405140135"));'], ['Pusty', '@TRUE(Pesel::poprawny(""));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Pusty napis nie jest poprawnym PESEL-em – trzeci test oczekuje błędnie true.', 'An empty string is not a valid PESEL – the third test wrongly expects true.')),
        FILL(1, T('Uzupełnij asercję dla PESEL z literą.', 'Complete the assertion for a PESEL with a letter.'), PS([['Litera_Niepoprawny', F2('Assert::___(Pesel::poprawny("4405140135X"));', '___(Pesel::poprawny("4405140135X"));')]]), [F2('IsFalse', 'EXPECT_FALSE')], T('Litera to powód odrzucenia – oczekujemy false.', 'A letter is a reason to reject – we expect false.')),
        OUT(1, { 'Pesel.h': PESEL, 'main.cpp': MAINC('cout << Pesel::plec("44051401359") << Pesel::plec("02070803628") << endl;', { hdrs: ['Pesel.h'] }) }, ['MK', 'KM', 'MM', 'KK'], T('Przedostatnia cyfra: 5 (nieparzysta – M) i 2 (parzysta – K).', 'The second-to-last digit: 5 (odd – M) and 2 (even – K).'), { main: 'main.cpp' }),
        BUG(2, { 'Pesel.h': PESEL.replace('int kontrolna = (10 - suma % 10) % 10;', 'int kontrolna = 10 - suma % 10;'), 'PeselTest.cpp': UT('PeselTest', [['Poprawny_44051401359', '@TRUE(Pesel::poprawny("44051401359"));'], ['Poprawny_KontrolnaZero', '@TRUE(Pesel::poprawny("02070803680"));']], { hdrs: ['Pesel.h'] }) }, 'int kontrolna = 10 - suma % 10;', 'int kontrolna = (10 - suma % 10) % 10;', T('Gdy suma kończy się zerem, 10 − 0 = 10, a cyfra kontrolna to 0 – stąd drugie <code>% 10</code>.', 'When the sum ends with zero, 10 − 0 = 10, but the check digit is 0 – hence the second <code>% 10</code>.'), { noerr: true, file: 'Pesel.h' }),
        TESTS(2, T('Napisz 3 testy <code>poprawny</code>: poprawny "44051401359", zła cyfra kontrolna "44051401358" i za długi "440514013590".', 'Write 3 tests of <code>poprawny</code>: valid "44051401359", wrong check digit "44051401358" and too long "440514013590".'), { 'Pesel.h': PESEL }, 'PeselTest.cpp', UT('PeselTest', [['Poprawny_Prawdziwy', '\n'], ['Poprawny_ZlaKontrolna', '\n'], ['Poprawny_ZaDlugi', '\n']], { hdrs: ['Pesel.h'] }),
          UT('PeselTest', [['Poprawny_Prawdziwy', '@TRUE(Pesel::poprawny("44051401359"));'], ['Poprawny_ZlaKontrolna', '@FALSE(Pesel::poprawny("44051401358"));'], ['Poprawny_ZaDlugi', '@FALSE(Pesel::poprawny("440514013590"));']], { hdrs: ['Pesel.h'] }),
          [[T('nie sprawdza długości', 'does not check the length'), 'if (p.size() != 11)', 'if (p.size() < 11)'], [T('nie sprawdza cyfry kontrolnej', 'does not check the check digit'), 'return kontrolna == p[10] - \'0\';', 'return true;'], [T('zawsze false', 'always false'), 'return kontrolna == p[10] - \'0\';', 'return false;']],
          T('Jeden przypadek poprawny i po jednym na każdy powód odrzucenia.', 'One valid case and one for each rejection reason.'), { min: 3 }),
        WHICH(2, PS([['A_Spacja', '@FALSE(Pesel::poprawny("4405140135 "));'], ['B_Plec', '@EQ(\'K\', Pesel::plec("44051401359"));'], ['C_Poprawny', '@TRUE(Pesel::poprawny("02070803628"));']]), ['B_Plec', '—', 'A_Spacja', 'B_Plec, C_Plec'.replace(', C_Plec', ', C_Poprawny')], T('Przedostatnia cyfra 44051401359 to 5 – mężczyzna, a test oczekuje K.', 'The second-to-last digit of 44051401359 is 5 – a man, but the test expects K.')),
        FILL(2, T('Uzupełnij zamianę znaku na cyfrę.', 'Complete turning the character into a digit.'), { 'Pesel.h': PESEL.replace("suma += (p[i] - '0') * wagi[i];", "suma += (p[i] - ___) * wagi[i];"), 'PeselTest.cpp': UT('PeselTest', [['Poprawny', '@TRUE(Pesel::poprawny("44051401359"));'], ['ZlaKontrolna', '@FALSE(Pesel::poprawny("44051401358"));']], { hdrs: ['Pesel.h'] }) }, [["'0'", '48']], T('<code>\'0\'</code> (kod 48) – różnica kodów daje wartość cyfry.', '<code>\'0\'</code> (code 48) – the code difference gives the digit value.')),
        TESTS(3, T('Napisz test, który wykryje sprawdzanie cyfr warunkiem <code>c &lt; \'0\' || c &gt; \'8\'</code> (pomija 9). Użyj poprawnego PESEL z cyfrą 9.', 'Write a test that catches the digit check <code>c &lt; \'0\' || c &gt; \'8\'</code> (it rejects 9). Use a valid PESEL containing 9.'), { 'Pesel.h': PESEL }, 'PeselTest.cpp', UT('PeselTest', [['Poprawny_ZDziewiatka', '\n']], { hdrs: ['Pesel.h'] }),
          UT('PeselTest', [['Poprawny_ZDziewiatka', '@TRUE(Pesel::poprawny("44051401359"));']], { hdrs: ['Pesel.h'] }),
          [[T('cyfra 9 uznana za niepoprawną', 'the digit 9 treated as invalid'), "if (c < '0' || c > '9')", "if (c < '0' || c > '8')"]],
          T('"44051401359" ma 9 na końcu – wersja z &gt; \'8\' odrzuci go.', '"44051401359" ends with 9 – the version with &gt; \'8\' rejects it.')),
        QZ(3, T('Dlaczego PESEL-u nie trzymamy w <code>long long</code>, tylko w <code>std::string</code>?', 'Why do we keep a PESEL in a <code>std::string</code> and not in a <code>long long</code>?'), [T('Bo może zaczynać się od 0 (np. 02…) i liczba zgubiłaby zera z przodu', 'Because it may start with 0 (e.g. 02…) and a number would lose the leading zeros'), T('Bo long long jest za mały', 'Because long long is too small'), T('Bo string jest szybszy', 'Because string is faster'), T('Bez powodu', 'No reason')], T('PESEL to identyfikator, a nie wartość do liczenia – napis zachowuje każdą cyfrę.', 'A PESEL is an identifier, not a value to compute with – a string keeps every digit.')),
        RES(2, PS([['Kontrolna0', '@TRUE(Pesel::poprawny("02070803620"));'], ['Kontrolna8', '@TRUE(Pesel::poprawny("02070803628"));'], ['Zera', '@TRUE(Pesel::poprawny("00000000000"));']]), [[2, 1], [1, 2], [3, 0], [0, 3]], T('Dla 0207080362… suma wag daje 2, więc cyfra kontrolna to 8 – "…620" jest błędny. Same zera mają sumę 0 i kontrolną 0 – formalnie poprawne.', 'For 0207080362… the weighted sum gives 2, so the check digit is 8 – "…620" is wrong. All zeros have sum 0 and check digit 0 – formally valid.')),
      ],
    },
    {
      id: 'cpp-haslo', title: T('Siła hasła', 'Password strength'),
      theory: T(`<p>Funkcja <code>sila</code> przyznaje punkty za spełnione reguły. Dla każdej reguły piszemy test, w którym <b>tylko ona</b> zmienia wynik – wtedy błąd jednej reguły nie ukryje się za innymi.</p>
${PRE(HASLO)}
${TABLE(['hasło', 'punkty', 'dlaczego'], [['<code>"abc"</code>', '1', 'tylko małe litery'], ['<code>"abcdefgh"</code>', '2', '+ długość 8'], ['<code>"Abcdefgh"</code>', '3', '+ wielka litera'], ['<code>"Abcdefg1"</code>', '4', '+ cyfra'], ['<code>"Abcdef1!"</code>', '5', '+ znak specjalny']])}`,
      `<p>The <code>sila</code> function gives points for satisfied rules. For each rule we write a test in which <b>only that rule</b> changes the result – then a bug in one rule does not hide behind the others.</p>
${PRE(HASLO)}
${TABLE(['password', 'points', 'why'], [['<code>"abc"</code>', '1', 'only lowercase'], ['<code>"abcdefgh"</code>', '2', '+ length 8'], ['<code>"Abcdefgh"</code>', '3', '+ uppercase'], ['<code>"Abcdefg1"</code>', '4', '+ digit'], ['<code>"Abcdef1!"</code>', '5', '+ special character']])}`),
      ex: [EX(HS([['Sila_TylkoMale_1', '@EQ(1, Haslo::sila("abc"));'], ['Sila_Wszystko_5', '@EQ(5, Haslo::sila("Abcdef1!"));'], ['Silne_Abcdefg1', '@TRUE(Haslo::silne("Abcdefg1"));']]), T('Od 1 do 5 punktów; silne od 4.', 'From 1 to 5 points; strong from 4.'))],
      tasks: [
        QZ(1, T('Ile punktów dostaje hasło <code>"abcdefgh"</code>?', 'How many points does <code>"abcdefgh"</code> get?'), ['2', '1', '3', '8'], T('Małe litery (1) i długość 8 (1).', 'Lowercase (1) and length 8 (1).')),
        QZ(1, T('Ile punktów dostaje puste hasło <code>""</code>?', 'How many points does the empty password <code>""</code> get?'), ['0', '1', '-1', '5'], T('Żadna reguła nie jest spełniona.', 'No rule is satisfied.')),
        RES(1, HS([['A', '@EQ(3, Haslo::sila("Abcdefgh"));'], ['B', '@EQ(4, Haslo::sila("Abcdefg1"));'], ['C', '@EQ(5, Haslo::sila("Abc1!"));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('"Abc1!" ma 5 znaków – brak punktu za długość, razem 4.', '"Abc1!" has 5 characters – no length point, 4 in total.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę punktów.', 'Complete the expected number of points.'), HS([['Sila_Cyfry', '@EQ(___, Haslo::sila("12345678"));']]), ['2'], T('Cyfry (1) i długość 8 (1).', 'Digits (1) and length 8 (1).')),
        OUT(1, { 'Haslo.h': HASLO, 'main.cpp': MAINC('cout << Haslo::silne("kapibara") << Haslo::silne("Kapibara1") << endl;', { hdrs: ['Haslo.h'] }) }, ['01', '10', '11', '00'], T('"kapibara" ma 2 punkty (słabe), "Kapibara1" – 4 (silne).', '"kapibara" has 2 points (weak), "Kapibara1" – 4 (strong).'), { main: 'main.cpp' }),
        BUG(2, { 'Haslo.h': HASLO.replace('if (h.size() >= 8) punkty++;', 'if (h.size() > 8) punkty++;'), 'HasloTest.cpp': UT('HasloTest', [['Sila_8Znakow_2', '@EQ(2, Haslo::sila("abcdefgh"));']], { hdrs: ['Haslo.h'] }) }, 'if (h.size() > 8) punkty++;', 'if (h.size() >= 8) punkty++;', T('8 znaków ma już dać punkt – warunek <code>&gt;= 8</code>.', '8 characters must already give the point – the condition <code>&gt;= 8</code>.'), { noerr: true, file: 'Haslo.h' }),
        TESTS(2, T('Napisz testy, w których każdy dodaje <b>jedną</b> regułę: "abcdefgh" (2), "Abcdefgh" (3), "Abcdefg1" (4), "Abcdef1!" (5).', 'Write tests where each adds <b>one</b> rule: "abcdefgh" (2), "Abcdefgh" (3), "Abcdefg1" (4), "Abcdef1!" (5).'), { 'Haslo.h': HASLO }, 'HasloTest.cpp', UT('HasloTest', [['Sila_2', '\n'], ['Sila_3', '\n'], ['Sila_4', '\n'], ['Sila_5', '\n']], { hdrs: ['Haslo.h'] }),
          UT('HasloTest', [['Sila_2', '@EQ(2, Haslo::sila("abcdefgh"));'], ['Sila_3', '@EQ(3, Haslo::sila("Abcdefgh"));'], ['Sila_4', '@EQ(4, Haslo::sila("Abcdefg1"));'], ['Sila_5', '@EQ(5, Haslo::sila("Abcdef1!"));']], { hdrs: ['Haslo.h'] }),
          [[T('brak punktu za wielką literę', 'no point for uppercase'), 'if (wielka) punkty++;', ';'], [T('brak punktu za cyfrę', 'no point for a digit'), 'if (cyfra) punkty++;', ';'], [T('brak punktu za znak specjalny', 'no point for a special character'), 'if (specjalny) punkty++;', ';'], [T('długość &gt; 8', 'length &gt; 8'), 'if (h.size() >= 8) punkty++;', 'if (h.size() > 8) punkty++;']],
          T('Kolejne hasła różnią się jedną regułą, więc każdy mutant zmienia wynik dokładnie jednego testu.', 'Consecutive passwords differ by one rule, so each mutant changes the result of exactly one test.'), { min: 4 }),
        WHICH(2, HS([['Silne_3pkt', '@FALSE(Haslo::silne("Abcdefgh"));'], ['Silne_4pkt', '@TRUE(Haslo::silne("abcdefg1!"));'], ['Silne_Krotkie', '@TRUE(Haslo::silne("Ab1!"));']]), ['—', 'Silne_Krotkie', 'Silne_3pkt', 'Silne_4pkt'], T('"abcdefg1!" ma 4 punkty (długość, małe, cyfra, specjalny), "Ab1!" też 4 (bez długości) – oba silne.', '"abcdefg1!" has 4 points (length, lowercase, digit, special), "Ab1!" also 4 (no length) – both strong.')),
        FILL(2, T('Uzupełnij warunek wielkiej litery.', 'Complete the uppercase condition.'), { 'Haslo.h': HASLO.replace("else if (c >= 'A' && c <= 'Z') wielka = true;", "else if (c >= 'A' && c <= ___) wielka = true;"), 'HasloTest.cpp': UT('HasloTest', [['Sila_Z_Wielka', '@EQ(3, Haslo::sila("Zabcdefg"));']], { hdrs: ['Haslo.h'] }) }, [["'Z'", '90']], T('Wielkie litery to zakres od \'A\' do \'Z\'.', 'Uppercase letters are the range from \'A\' to \'Z\'.')),
        QZ(2, T('Test <code>sila("Abcdef1!") == 5</code> jest czerwony. Dlaczego warto mieć też testy z 2, 3 i 4 punktami?', 'The test <code>sila("Abcdef1!") == 5</code> is red. Why is it worth having tests with 2, 3 and 4 points too?'), [T('Pokażą, która reguła nie przyznaje punktu', 'They show which rule does not give its point'), T('Nie warto – jeden test wystarczy', 'It is not – one test is enough'), T('Bo framework wymaga 4 testów', 'Because the framework requires 4 tests'), T('Żeby test był szybszy', 'To make the test faster')], T('Test „wszystko naraz” mówi tylko, że coś jest źle; testy dokładające po jednej regule wskazują winowajcę.', 'An “everything at once” test only says something is wrong; tests adding one rule at a time point to the culprit.')),
        TESTS(3, T('Napisz testy granicy funkcji <code>silne</code>: hasło z 3 punktami → false, hasło z 4 punktami → true.', 'Write boundary tests of <code>silne</code>: a 3-point password → false, a 4-point password → true.'), { 'Haslo.h': HASLO }, 'HasloTest.cpp', UT('HasloTest', [['Silne_3Punkty_False', '\n'], ['Silne_4Punkty_True', '\n']], { hdrs: ['Haslo.h'] }),
          UT('HasloTest', [['Silne_3Punkty_False', '@FALSE(Haslo::silne("Abcdefgh"));'], ['Silne_4Punkty_True', '@TRUE(Haslo::silne("Abcdefg1"));']], { hdrs: ['Haslo.h'] }),
          [[T('próg &gt;= 3', 'threshold &gt;= 3'), 'return sila(h) >= 4;', 'return sila(h) >= 3;'], [T('próg &gt;= 5', 'threshold &gt;= 5'), 'return sila(h) >= 4;', 'return sila(h) >= 5;']],
          T('Dwa hasła tuż po obu stronach progu wykrywają przesunięcie progu w górę i w dół.', 'Two passwords right on both sides of the threshold catch shifting it up and down.'), { min: 2 }),
        QZ(3, T('Spacja w haśle – jaka reguła ją policzy?', 'A space in a password – which rule counts it?'), [T('Znak specjalny (gałąź else)', 'Special character (the else branch)'), T('Żadna', 'None'), T('Mała litera', 'Lowercase'), T('Długość', 'Length')], T('Wszystko, co nie jest literą ani cyfrą, trafia do <code>else</code> – także spacja i polskie litery.', 'Everything that is not a letter or a digit goes to <code>else</code> – including a space and Polish letters.')),
        RES(3, HS([['Spacja', '@EQ(3, Haslo::sila("ala ma kota"));'], ['Dlugie', '@EQ(2, Haslo::sila("aaaaaaaaaaaaaaaaaaaa"));'], ['Specjalne', '@EQ(2, Haslo::sila("!@#$%^&*"));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('"ala ma kota": długość, małe, specjalny (spacja) = 3; 20 × a: długość + małe = 2; same znaki specjalne: długość + specjalny = 2.', '"ala ma kota": length, lowercase, special (space) = 3; 20 × a: length + lowercase = 2; only special characters: length + special = 2.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Haslo</code> funkcję <code>static bool maCyfre(const std::string&amp; h)</code>.', 'The tests are ready. Add <code>static bool maCyfre(const std::string&amp; h)</code> to the <code>Haslo</code> class.'), { 'HasloTest.cpp': UT('HasloTest', [['MaCyfre_Tak', '@TRUE(Haslo::maCyfre("abc7"));'], ['MaCyfre_Nie', '@FALSE(Haslo::maCyfre("abc"));'], ['MaCyfre_Pusty', '@FALSE(Haslo::maCyfre(""));']], { hdrs: ['Haslo.h'] }) }, 'Haslo.h', HDR('class Haslo\n{\npublic:\n};', { inc: ['string'] }), HDR("class Haslo\n{\npublic:\n    static bool maCyfre(const std::string& h)\n    {\n        for (char c : h)\n        {\n            if (c >= '0' && c <= '9')\n            {\n                return true;\n            }\n        }\n        return false;\n    }\n};"), T("Pętla <code>for (char c : h)</code> i <code>if (c &gt;= '0' &amp;&amp; c &lt;= '9') return true;</code>, na końcu <code>return false;</code>.", "A loop <code>for (char c : h)</code> and <code>if (c &gt;= '0' &amp;&amp; c &lt;= '9') return true;</code>, then <code>return false;</code> at the end.")),
      ],
    },
    {
      id: 'cpp-email', title: T('Format adresu e-mail', 'E-mail address format'),
      theory: T(`<p><code>find</code> zwraca pozycję znaku albo <code>std::string::npos</code>, gdy znaku nie ma. Typ wyniku to <code>size_t</code> (bez znaku), dlatego porównujemy go z <code>npos</code>, a nie z −1.</p>
${PRE(EMAIL)}
${TABLE(['adres', 'poprawny?', 'reguła'], [['<code>kapi@zoo.pl</code>', 'tak', '—'], ['<code>kapizoo.pl</code>', 'nie', 'brak @'], ['<code>@zoo.pl</code>', 'nie', 'nic przed @'], ['<code>kapi@@zoo.pl</code>', 'nie', 'dwie @'], ['<code>kapi@.pl</code>', 'nie', 'kropka zaraz po @'], ['<code>kapi@zoo.</code>', 'nie', 'kropka na końcu'], ['<code>kapi@zoo</code>', 'nie', 'brak kropki po @']])}`,
      `<p><code>find</code> returns the position of a character or <code>std::string::npos</code> when it is missing. The result type is <code>size_t</code> (unsigned), so we compare it with <code>npos</code>, not with −1.</p>
${PRE(EMAIL)}
${TABLE(['address', 'valid?', 'rule'], [['<code>kapi@zoo.pl</code>', 'yes', '—'], ['<code>kapizoo.pl</code>', 'no', 'no @'], ['<code>@zoo.pl</code>', 'no', 'nothing before @'], ['<code>kapi@@zoo.pl</code>', 'no', 'two @'], ['<code>kapi@.pl</code>', 'no', 'a dot right after @'], ['<code>kapi@zoo.</code>', 'no', 'a dot at the end'], ['<code>kapi@zoo</code>', 'no', 'no dot after @']])}`),
      ex: [EX(ES([['Poprawny_Typowy', '@TRUE(Email::poprawny("kapi@zoo.pl"));'], ['Poprawny_BezMalpy', '@FALSE(Email::poprawny("kapizoo.pl"));'], ['Poprawny_DwieMalpy', '@FALSE(Email::poprawny("kapi@@zoo.pl"));']]), T('Adres poprawny i dwa powody odrzucenia.', 'A valid address and two rejection reasons.'))],
      tasks: [
        QZ(1, T('Co zwraca <code>s.find(\'@\')</code>, gdy w napisie nie ma @?', 'What does <code>s.find(\'@\')</code> return when the string has no @?'), ['std::string::npos', '-1 (typ int)', '0', T('wyjątek', 'an exception')], T('npos to największa wartość size_t – umowny znacznik „nie znaleziono”.', 'npos is the largest size_t value – the agreed “not found” marker.')),
        QZ(1, T('Który adres jest poprawny według tabeli?', 'Which address is valid according to the table?'), ['ala@kot.pl', 'ala@kot', '@kot.pl', 'ala@.pl'], T('Ma znaki przed @, jedną @ i kropkę dalej w domenie.', 'It has characters before @, one @ and a dot further in the domain.')),
        RES(1, ES([['A', '@TRUE(Email::poprawny("a@b.c"));'], ['B', '@FALSE(Email::poprawny("a@b"));'], ['C', '@TRUE(Email::poprawny("a@b."));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Kropka na końcu jest niedozwolona – "a@b." jest niepoprawny.', 'A dot at the end is not allowed – "a@b." is invalid.')),
        FILL(1, T('Uzupełnij asercję: adres bez znaków przed @ jest niepoprawny.', 'Complete the assertion: an address with nothing before @ is invalid.'), ES([['NicPrzedMalpa', F2('Assert::___(Email::poprawny("@zoo.pl"));', '___(Email::poprawny("@zoo.pl"));')]]), [F2('IsFalse', 'EXPECT_FALSE')], T('at == 0 → false.', 'at == 0 → false.')),
        OUT(1, { 'main.cpp': MAINC('string s = "kapi@zoo.pl";\ncout << s.find(\'@\') << " " << s.find(\'.\') << " " << (s.find(\'#\') == string::npos) << endl;') }, ['4 8 1', '5 9 1', '4 8 0', '3 7 1'], T('Indeksy od 0: @ na pozycji 4, kropka na 8; # nie ma (npos → 1).', 'Indices from 0: @ at position 4, the dot at 8; there is no # (npos → 1).'), { main: 'main.cpp' }),
        BUG(2, { 'Email.h': EMAIL.replace('if (e.find(\'@\', at + 1) != std::string::npos)', 'if (e.find(\'@\', at) != std::string::npos)'), 'EmailTest.cpp': UT('EmailTest', [['Poprawny_Typowy', '@TRUE(Email::poprawny("kapi@zoo.pl"));'], ['Poprawny_DwieMalpy', '@FALSE(Email::poprawny("kapi@@zoo.pl"));']], { hdrs: ['Email.h'] }) }, "if (e.find('@', at) != std::string::npos)", "if (e.find('@', at + 1) != std::string::npos)", T('Szukanie od <code>at</code> znajduje tę samą @ – każdy adres jest odrzucany. Drugiej @ szukamy od <code>at + 1</code>.', 'Searching from <code>at</code> finds the same @ – every address is rejected. The second @ is searched from <code>at + 1</code>.'), { noerr: true, file: 'Email.h' }),
        TESTS(2, T('Napisz testy: adres poprawny, kropka zaraz po @ ("kapi@.pl") i kropka na końcu ("kapi@zoo.").', 'Write tests: a valid address, a dot right after @ ("kapi@.pl") and a dot at the end ("kapi@zoo.").'), { 'Email.h': EMAIL }, 'EmailTest.cpp', UT('EmailTest', [['Poprawny_Typowy', '\n'], ['Poprawny_KropkaPoMalpie', '\n'], ['Poprawny_KropkaNaKoncu', '\n']], { hdrs: ['Email.h'] }),
          UT('EmailTest', [['Poprawny_Typowy', '@TRUE(Email::poprawny("kapi@zoo.pl"));'], ['Poprawny_KropkaPoMalpie', '@FALSE(Email::poprawny("kapi@.pl"));'], ['Poprawny_KropkaNaKoncu', '@FALSE(Email::poprawny("kapi@zoo."));']], { hdrs: ['Email.h'] }),
          [[T('nie sprawdza kropki po @', 'does not check the dot after @'), 'kropka == at + 1 || ', ''], [T('nie sprawdza kropki na końcu', 'does not check the dot at the end'), ' || kropka == e.size() - 1', ''], [T('zawsze false', 'always false'), '        return true;\n    }\n};', '        return false;\n    }\n};']],
          T('Każdy przypadek niepoprawny wyłącza dokładnie jedną regułę.', 'Each invalid case switches off exactly one rule.'), { min: 3 }),
        WHICH(2, ES([['A_Subdomena', '@TRUE(Email::poprawny("kapi@mail.zoo.pl"));'], ['B_KropkaPrzed', '@TRUE(Email::poprawny("kapi.bara@zoo.pl"));'], ['C_BezDomeny', '@TRUE(Email::poprawny("kapi@zoo"));']]), ['C_BezDomeny', '—', 'A_Subdomena', 'B_KropkaPrzed, C_BezDomeny'], T('Bez kropki po @ adres jest odrzucany; kropki przed @ i subdomeny są w porządku.', 'Without a dot after @ the address is rejected; dots before @ and subdomains are fine.')),
        FILL(2, T('Uzupełnij porównanie wyniku <code>find</code>.', 'Complete the comparison of the <code>find</code> result.'), { 'Email.h': EMAIL.replace('if (at == std::string::npos || at == 0)', 'if (at == std::string::___ || at == 0)'), 'EmailTest.cpp': UT('EmailTest', [['BezMalpy', '@FALSE(Email::poprawny("kapizoo.pl"));'], ['Typowy', '@TRUE(Email::poprawny("kapi@zoo.pl"));']], { hdrs: ['Email.h'] }) }, ['npos'], T('<code>std::string::npos</code> – „nie znaleziono”.', '<code>std::string::npos</code> – “not found”.')),
        QZ(2, T('Jakiego typu jest wynik <code>s.find(\'@\')</code>?', 'What is the type of <code>s.find(\'@\')</code>?'), ['size_t', 'int', 'bool', 'char'], T('find zwraca pozycję typu size_t (bez znaku) – albo npos.', 'find returns a position of type size_t (unsigned) – or npos.')),
        QZ(3, T('Co się stanie, jeśli wynik <code>find</code> zapiszesz w <code>int</code> i porównasz z −1?', 'What happens if you store the <code>find</code> result in an <code>int</code> and compare it with −1?'), [T('Zadziała w praktyce (npos zamienia się na −1), ale kompilator ostrzega o mieszaniu typów – czytelniej porównać z npos', 'It works in practice (npos turns into −1), but the compiler warns about mixing types – comparing with npos is clearer'), T('Błąd kompilacji', 'A compile error'), T('Zawsze true', 'Always true'), T('Wyjątek', 'An exception')], T('npos to (size_t)−1; po zamianie na int daje −1. Kod z npos jest jednak jednoznaczny i bez ostrzeżeń.', 'npos is (size_t)−1; converted to int it gives −1. Code with npos is unambiguous and warning-free, though.')),
        TESTS(3, T('Napisz test, który wykryje wersję akceptującą dwie @ (brak drugiego <code>find</code>).', 'Write a test that catches a version accepting two @ (the second <code>find</code> is missing).'), { 'Email.h': EMAIL }, 'EmailTest.cpp', UT('EmailTest', [['Poprawny_DwieMalpy_False', '\n']], { hdrs: ['Email.h'] }),
          UT('EmailTest', [['Poprawny_DwieMalpy_False', '@FALSE(Email::poprawny("kapi@zoo@pl.pl"));']], { hdrs: ['Email.h'] }),
          [[T('druga @ dozwolona', 'a second @ allowed'), "if (e.find('@', at + 1) != std::string::npos)\n        {\n            return false;\n        }", '']],
          T('Adres z dwiema @ i kropką w domenie przechodzi pozostałe reguły – wykryje go tylko sprawdzenie drugiej @.', 'An address with two @ and a dot in the domain passes the other rules – only the second-@ check catches it.')),
        RES(3, ES([['Spacja', '@TRUE(Email::poprawny("ka pi@zoo.pl"));'], ['Polskie', '@TRUE(Email::poprawny("żółw@zoo.pl"));'], ['Krotki', '@TRUE(Email::poprawny("a@b.cd"));']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Nasza funkcja sprawdza tylko @ i kropki – spacja i polskie litery przechodzą. Testy pokazują, czego specyfikacja NIE zabrania.', 'Our function only checks @ and dots – a space and Polish letters pass. The tests show what the specification does NOT forbid.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Email</code> funkcję <code>static std::string domena(const std::string&amp; e)</code> – tekst po @ (dla adresu poprawnego).', 'The tests are ready. Add <code>static std::string domena(const std::string&amp; e)</code> to the <code>Email</code> class – the text after @ (for a valid address).'), { 'EmailTest.cpp': UT('EmailTest', [['Domena_Typowa', '@EQ("zoo.pl", Email::domena("kapi@zoo.pl"));'], ['Domena_Subdomena', '@EQ("mail.zoo.pl", Email::domena("a@mail.zoo.pl"));']], { hdrs: ['Email.h'] }) }, 'Email.h', HDR('class Email\n{\npublic:\n};', { inc: ['string'] }), HDR("class Email\n{\npublic:\n    static std::string domena(const std::string& e)\n    {\n        return e.substr(e.find('@') + 1);\n    }\n};"), T("<code>return e.substr(e.find('@') + 1);</code> – substr z jednym argumentem bierze resztę napisu.", "<code>return e.substr(e.find('@') + 1);</code> – substr with one argument takes the rest of the string.")),
      ],
    },
  ],
});

// zadania praktyczne
MORE('walidacja', 0, [
  TESTS(1, T('Napisz test <code>plec</code>: PESEL "44051401359" (przedostatnia cyfra 5) to mężczyzna (\'M\'), a "02270803628" (przedostatnia 2) – kobieta (\'K\').', 'Write a test of <code>plec</code>: PESEL "44051401359" (the second last digit 5) is a man (\'M\'), and "02270803628" (the second last 2) – a woman (\'K\').'), { 'Pesel.h': PESEL }, 'PeselTest.cpp', UT('PeselTest', [['Plec_MiK', '\n']], { hdrs: ['Pesel.h'] }),
    UT('PeselTest', [['Plec_MiK', "@EQ('M', Pesel::plec(\"44051401359\"));\n@EQ('K', Pesel::plec(\"02270803628\"));"]], { hdrs: ['Pesel.h'] }),
    [[T('zamienione litery', 'swapped letters'), "? 'K' : 'M'", "? 'M' : 'K'"], [T('zawsze M', 'always M'), "return (p[9] - '0') % 2 == 0 ? 'K' : 'M';", "return 'M';"], [T('zawsze K', 'always K'), "return (p[9] - '0') % 2 == 0 ? 'K' : 'M';", "return 'K';"]],
    T("Porównujesz znaki: <code>('M', Pesel::plec(\"44051401359\"))</code> – w apostrofach, bo to <code>char</code>.", "You compare characters: <code>('M', Pesel::plec(\"44051401359\"))</code> – in single quotes, because it is a <code>char</code>.")),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Pesel</code> funkcję <code>static int rok(const std::string&amp; p)</code> – rok urodzenia: cyfry 1–2 to końcówka roku, a miesiąc 01–12 oznacza lata 1900–1999, miesiąc 21–32 – lata 2000–2099.', 'The tests are ready. Add <code>static int rok(const std::string&amp; p)</code> to the <code>Pesel</code> class – the birth year: digits 1–2 are the end of the year, and month 01–12 means 1900–1999, month 21–32 – 2000–2099.'), { 'PeselTest.cpp': UT('PeselTest', [['Rok_1944', '@EQ(1944, Pesel::rok("44051401359"));'], ['Rok_2002', '@EQ(2002, Pesel::rok("02270803628"));'], ['Rok_1999Grudzien', '@EQ(1999, Pesel::rok("99121512345"));'], ['Rok_2000Styczen', '@EQ(2000, Pesel::rok("00210112345"));']], { hdrs: ['Pesel.h'] }) }, 'Pesel.h', PESEL.replace('\n};', '\n\n    // TODO: static int rok(const std::string& p)\n};'), PESEL.replace('\n};', "\n\n    static int rok(const std::string& p)\n    {\n        int rr = (p[0] - '0') * 10 + (p[1] - '0');\n        int mm = (p[2] - '0') * 10 + (p[3] - '0');\n        return (mm > 20 ? 2000 : 1900) + rr;\n    }\n};"), T("Zamień cyfry na liczby: <code>(p[0] - '0') * 10 + (p[1] - '0')</code>; tak samo miesiąc z cyfr 3–4. Miesiąc &gt; 20 → 2000 + rr, inaczej 1900 + rr.", "Turn the digits into numbers: <code>(p[0] - '0') * 10 + (p[1] - '0')</code>; the month from digits 3–4 the same way. Month &gt; 20 → 2000 + rr, otherwise 1900 + rr.")),
]);
MORE('walidacja', 1, [
  TESTS(1, T('Napisz testy <code>sila</code>: "abc" ma 1 punkt (tylko małe litery), a pusty napis – 0.', 'Write tests of <code>sila</code>: "abc" has 1 point (only lowercase letters), and an empty string – 0.'), { 'Haslo.h': HASLO }, 'HasloTest.cpp', UT('HasloTest', [['Sila_abc_Zwraca1', '\n'], ['Sila_Pusty_Zwraca0', '\n']], { hdrs: ['Haslo.h'] }),
    UT('HasloTest', [['Sila_abc_Zwraca1', '@EQ(1, Haslo::sila("abc"));'], ['Sila_Pusty_Zwraca0', '@EQ(0, Haslo::sila(""));']], { hdrs: ['Haslo.h'] }),
    [[T('punkty od 1', 'points from 1'), 'int punkty = 0;', 'int punkty = 1;'], [T('punkt za długość zawsze', 'the length point always'), 'if (h.size() >= 8) punkty++;', 'if (h.size() >= 0) punkty++;'], [T('pusty to znak specjalny', 'empty is a special character'), 'bool mala = false, wielka = false, cyfra = false, specjalny = false;', 'bool mala = false, wielka = false, cyfra = false, specjalny = true;']],
    T('Dwa testy: krótkie hasło z jednej klasy znaków i pusty napis.', 'Two tests: a short password from one class of characters and an empty string.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Haslo</code> funkcję <code>static std::string opis(const std::string&amp; h)</code>: "slabe" dla 0–2 punktów, "srednie" dla 3, "silne" dla 4–5.', 'The tests are ready. Add <code>static std::string opis(const std::string&amp; h)</code> to the <code>Haslo</code> class: "slabe" for 0–2 points, "srednie" for 3, "silne" for 4–5.'), { 'HasloTest.cpp': UT('HasloTest', [['Opis_2_Slabe', '@EQ("slabe", Haslo::opis("abcdefgh"));'], ['Opis_3_Srednie', '@EQ("srednie", Haslo::opis("Abcdefgh"));'], ['Opis_4_Silne', '@EQ("silne", Haslo::opis("Abcdefg1"));'], ['Opis_0_Slabe', '@EQ("slabe", Haslo::opis(""));']], { hdrs: ['Haslo.h'] }) }, 'Haslo.h', HASLO.replace('\n};', '\n\n    // TODO: static std::string opis(const std::string& h)\n};'), HASLO.replace('\n};', '\n\n    static std::string opis(const std::string& h)\n    {\n        int p = sila(h);\n        if (p >= 4)\n        {\n            return "silne";\n        }\n        if (p == 3)\n        {\n            return "srednie";\n        }\n        return "slabe";\n    }\n};'), T('Policz raz <code>int p = sila(h);</code> i sprawdzaj progi od najwyższego: ≥ 4 → "silne", 3 → "srednie", reszta → "slabe".', 'Compute <code>int p = sila(h);</code> once and check the thresholds from the highest: ≥ 4 → "silne", 3 → "srednie", the rest → "slabe".')),
]);
MORE('walidacja', 2, [
  TESTS(2, T('Napisz testy adresów bez poprawnej @: "kapi.zoo.pl" (brak @) i "@zoo.pl" (nic przed @) – oba niepoprawne.', 'Write tests of addresses without a valid @: "kapi.zoo.pl" (no @) and "@zoo.pl" (nothing before @) – both invalid.'), { 'Email.h': EMAIL }, 'EmailTest.cpp', UT('EmailTest', [['Poprawny_BezMalpy_False', '\n'], ['Poprawny_MalpaNaPoczatku_False', '\n']], { hdrs: ['Email.h'] }),
    UT('EmailTest', [['Poprawny_BezMalpy_False', '@FALSE(Email::poprawny("kapi.zoo.pl"));'], ['Poprawny_MalpaNaPoczatku_False', '@FALSE(Email::poprawny("@zoo.pl"));']], { hdrs: ['Email.h'] }),
    [[T('nie sprawdza braku @', 'does not check a missing @'), 'if (at == std::string::npos || at == 0)', 'if (at == 0)'], [T('dopuszcza @ na początku', 'allows @ at the start'), 'if (at == std::string::npos || at == 0)', 'if (at == std::string::npos)']],
    T('Każdy test łamie inną część pierwszego warunku: brak @ i @ na pozycji 0.', 'Each test breaks a different part of the first condition: no @ and @ at position 0.'), { min: 2 }),
  TESTS(3, T('Napisz testy, które wykryją szukanie kropki <b>od początku</b> adresu zamiast od @ ("jan.kowalski@zoopl" ma być niepoprawny) oraz zbyt surowy warunek końca (najkrótszy poprawny adres "a@b.c").', 'Write tests that catch searching for the dot <b>from the start</b> of the address instead of from @ ("jan.kowalski@zoopl" must be invalid) and too strict an end condition (the shortest valid address "a@b.c").'), { 'Email.h': EMAIL }, 'EmailTest.cpp', UT('EmailTest', [['Poprawny_KropkaTylkoPrzedMalpa', '\n'], ['Poprawny_Najkrotszy', '\n']], { hdrs: ['Email.h'] }),
    UT('EmailTest', [['Poprawny_KropkaTylkoPrzedMalpa', '@FALSE(Email::poprawny("jan.kowalski@zoopl"));'], ['Poprawny_Najkrotszy', '@TRUE(Email::poprawny("a@b.c"));']], { hdrs: ['Email.h'] }),
    [[T('kropka szukana od początku', 'the dot searched from the start'), "size_t kropka = e.find('.', at + 1);", "size_t kropka = e.find('.');"], [T('za surowy koniec', 'too strict an end'), 'kropka == e.size() - 1)', 'kropka >= e.size() - 2)']],
    T('Adres z kropką tylko przed @ oraz najkrótszy poprawny adres – wartość brzegowa warunku „kropka nie na końcu”.', 'An address with a dot only before @ and the shortest valid address – the boundary value of the “dot not at the end” condition.'), { min: 2 }),
]);
