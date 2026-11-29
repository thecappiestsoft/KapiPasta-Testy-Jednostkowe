// Dział 10: Napisy – szyfr Cezara, samogłoski, duplikaty, palindromy (std::string, znaki ASCII)
const CEZAR = HDR(c`class Cezar
{
public:
    // przesuwa litery a-z i A-Z o k pozycji (z zawijaniem), inne znaki bez zmian
    static std::string szyfruj(const std::string& tekst, int k)
    {
        std::string wynik;
        for (char c : tekst)
        {
            if (c >= 'a' && c <= 'z')
            {
                wynik += (char)('a' + (c - 'a' + k) % 26);
            }
            else if (c >= 'A' && c <= 'Z')
            {
                wynik += (char)('A' + (c - 'A' + k) % 26);
            }
            else
            {
                wynik += c;
            }
        }
        return wynik;
    }

    static std::string odszyfruj(const std::string& tekst, int k)
    {
        return szyfruj(tekst, 26 - k % 26);
    }
};`);
const LITERY = HDR(c`class Litery
{
public:
    static int samogloski(const std::string& tekst)
    {
        const std::string samo = "aeiouy";
        int ile = 0;
        for (char c : tekst)
        {
            if (samo.find((char)tolower(c)) != std::string::npos)
            {
                ile++;
            }
        }
        return ile;
    }

    // zostawia pierwsze wystąpienie każdego znaku
    static std::string bezDuplikatow(const std::string& tekst)
    {
        std::string wynik;
        for (char c : tekst)
        {
            if (wynik.find(c) == std::string::npos)
            {
                wynik += c;
            }
        }
        return wynik;
    }
};`, { inc: ['cctype'] });
const PALI = HDR(c`class Palindrom
{
public:
    static std::string odwroc(const std::string& tekst)
    {
        std::string wynik = tekst;
        std::reverse(wynik.begin(), wynik.end());
        return wynik;
    }

    // ignoruje wielkość liter i spacje
    static bool czyPalindrom(const std::string& tekst)
    {
        std::string s;
        for (char c : tekst)
        {
            if (c != ' ')
            {
                s += (char)tolower(c);
            }
        }
        return s == odwroc(s);
    }
};`, { inc: ['algorithm', 'cctype'] });
const CZ = (tests, o, src) => ({ 'Cezar.h': src || CEZAR, 'CezarTest.cpp': UT('CezarTest', tests, Object.assign({ hdrs: ['Cezar.h'] }, o)) });
const LI = (tests, o, src) => ({ 'Litery.h': src || LITERY, 'LiteryTest.cpp': UT('LiteryTest', tests, Object.assign({ hdrs: ['Litery.h'] }, o)) });
const PA = (tests, o, src) => ({ 'Palindrom.h': src || PALI, 'PalindromTest.cpp': UT('PalindromTest', tests, Object.assign({ hdrs: ['Palindrom.h'] }, o)) });

CH({
  id: 'napisy',
  icon: { strazak: '📻', fotograf: '🏷️', nauczyciel: '🔤' },
  name: { neutral: T('Operacje na napisach', 'String operations'), strazak: T('Szyfrowana łączność', 'Encrypted radio'), fotograf: T('Podpisy zdjęć', 'Photo captions'), nauczyciel: T('Dyktando i szyfry', 'Dictation and ciphers') },
  topic: T('szyfr Cezara, zliczanie samogłosek, usuwanie duplikatów znaków, odwracanie tekstu (std::reverse), palindromy, asercje na std::string', 'Caesar cipher, counting vowels, removing duplicate characters, reversing text (std::reverse), palindromes, assertions on std::string'),
  outcomes: T('Testuje funkcje tekstowe z przypadkami szczególnymi: pusty napis, wielkie litery, znaki spoza alfabetu, zawijanie, spacje.', 'Tests text functions with special cases: empty string, capitals, non-alphabet characters, wrapping, spaces.'),
  lessons: [
    {
      id: 'cpp-cezar', title: T('Szyfr Cezara', 'The Caesar cipher'),
      theory: T(`<p>Szyfr Cezara przesuwa każdą literę o <code>k</code> pozycji w alfabecie: przy <code>k = 3</code> <code>a → d</code>, a <code>x → a</code> (zawijanie dzięki <code>% 26</code>). Dobre testy funkcji tekstowej sprawdzają <b>przypadki szczególne</b>:</p>
${PRE(CEZAR)}
${TABLE(['przypadek', 'wejście', 'oczekiwane'], [['zwykły', '"abc", 3', '"def"'], ['zawijanie', '"xyz", 3', '"abc"'], ['wielkie litery', '"Abc", 1', '"Bcd"'], ['inne znaki', '"a-b c!", 1', '"b-c d!"'], ['pusty napis', '"", 5', '""'], ['k = 26', '"kapi", 26', '"kapi"'], ['w obie strony', 'odszyfruj(szyfruj(t, k), k)', 't']])}
${TIP(`Porównując napisy w ${FWN}, porównuj <code>std::string</code>${F2(' – <code>Assert::AreEqual(string("def"), wynik)</code>; dwa literały <code>"..."</code> porównałyby wskaźniki', ' – <code>EXPECT_EQ("def", wynik)</code> działa, bo po prawej jest <code>std::string</code>')}.`)}`,
      `<p>The Caesar cipher shifts each letter by <code>k</code> positions in the alphabet: with <code>k = 3</code> <code>a → d</code>, and <code>x → a</code> (wrapping thanks to <code>% 26</code>). Good tests of a text function check the <b>special cases</b>:</p>
${PRE(CEZAR)}
${TABLE(['case', 'input', 'expected'], [['ordinary', '"abc", 3', '"def"'], ['wrapping', '"xyz", 3', '"abc"'], ['capitals', '"Abc", 1', '"Bcd"'], ['other characters', '"a-b c!", 1', '"b-c d!"'], ['empty string', '"", 5', '""'], ['k = 26', '"kapi", 26', '"kapi"'], ['both ways', 'odszyfruj(szyfruj(t, k), k)', 't']])}
${TIP(`When comparing strings in ${FWN}, compare <code>std::string</code>${F2(' – <code>Assert::AreEqual(string("def"), wynik)</code>; two <code>"..."</code> literals would compare pointers', ' – <code>EXPECT_EQ("def", wynik)</code> works because the right side is a <code>std::string</code>')}.`)}`),
      ex: [EX(CZ([['Szyfruj_Abc3_Def', '@EQ("def", Cezar::szyfruj("abc", 3));'], ['Szyfruj_Zawijanie', '@EQ("abc", Cezar::szyfruj("xyz", 3));'], ['WObieStrony', '@EQ("Kapi!", Cezar::odszyfruj(Cezar::szyfruj("Kapi!", 7), 7));']], { std: true }), T('Zwykły przypadek, zawijanie i szyfrowanie w obie strony.', 'An ordinary case, wrapping and encrypting both ways.'))],
      tasks: [
        QZ(1, T('Co da <code>Cezar::szyfruj("abc", 1)</code>?', 'What does <code>Cezar::szyfruj("abc", 1)</code> give?'), ['"bcd"', '"abc"', '"zab"', '"bbc"'], T('Każda litera przesuwa się o 1.', 'Each letter shifts by 1.')),
        QZ(1, T('Dzięki czemu <code>z</code> przy k = 1 staje się <code>a</code>?', 'What makes <code>z</code> become <code>a</code> with k = 1?'), [T('Dzięki % 26 (reszta z dzielenia)', 'Thanks to % 26 (the remainder)'), T('Dzięki tolower', 'Thanks to tolower'), T('To błąd – wyjdzie {', 'It is a bug – you get {'), T('Dzięki std::reverse', 'Thanks to std::reverse')], T('(25 + 1) % 26 = 0 → \'a\'.', '(25 + 1) % 26 = 0 → \'a\'.')),
        RES(1, CZ([['A', '@EQ("def", Cezar::szyfruj("abc", 3));'], ['B', '@EQ("", Cezar::szyfruj("", 3));'], ['C', '@EQ("a b", Cezar::szyfruj("a b", 3));']], { std: true }), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Spacja zostaje, ale litery się przesuwają: wynik to "d e", a nie "a b".', 'The space stays, but the letters shift: the result is "d e", not "a b".')),
        FILL(1, T('Uzupełnij oczekiwany szyfr przy zawijaniu.', 'Complete the expected cipher when wrapping.'), CZ([['Szyfruj_Zawijanie', '@EQ("___", Cezar::szyfruj("yz", 2));']], { std: true }), ['ab'], T('y + 2 → a, z + 2 → b.', 'y + 2 → a, z + 2 → b.')),
        OUT(1, { 'Cezar.h': CEZAR, 'main.cpp': MAINC('cout << Cezar::szyfruj("Kapi", 1) << endl;', { hdrs: ['Cezar.h'] }) }, ['Lbqj', 'lbqj', 'Kapi', 'LBQJ'], T('Wielka litera zostaje wielka: K → L.', 'A capital stays a capital: K → L.'), { main: 'main.cpp' }),
        BUG(2, CZ([['Szyfruj_Zawijanie', '@EQ("abc", Cezar::szyfruj("xyz", 3));']], { std: true }, CEZAR.replace("wynik += (char)('a' + (c - 'a' + k) % 26);", "wynik += (char)(c + k);")), "wynik += (char)(c + k);", "                wynik += (char)('a' + (c - 'a' + k) % 26);", T('Brak <code>% 26</code> – za literą z pojawiają się znaki { | }.', 'No <code>% 26</code> – after z you get the characters { | }.'), { noerr: true, file: 'Cezar.h' }),
        TESTS(2, T('Napisz testy <code>szyfruj</code>: zawijanie ("xyz", 3 → "abc") i wielkie litery ("ABC", 1 → "BCD").', 'Write tests of <code>szyfruj</code>: wrapping ("xyz", 3 → "abc") and capitals ("ABC", 1 → "BCD").'), { 'Cezar.h': CEZAR }, 'CezarTest.cpp', UT('CezarTest', [['Szyfruj_Zawijanie', '\n'], ['Szyfruj_WielkieLitery', '\n']], { hdrs: ['Cezar.h'], std: true }),
          UT('CezarTest', [['Szyfruj_Zawijanie', '@EQ("abc", Cezar::szyfruj("xyz", 3));'], ['Szyfruj_WielkieLitery', '@EQ("BCD", Cezar::szyfruj("ABC", 1));']], { hdrs: ['Cezar.h'], std: true }),
          [[T('brak zawijania małych liter', 'no wrapping of lowercase letters'), "wynik += (char)('a' + (c - 'a' + k) % 26);", 'wynik += (char)(c + k);'], [T('wielkie litery bez zmian', 'capitals unchanged'), "wynik += (char)('A' + (c - 'A' + k) % 26);", 'wynik += c;'], [T('wielkie litery zamieniane na małe', 'capitals turned into lowercase'), "wynik += (char)('A' + (c - 'A' + k) % 26);", "wynik += (char)('a' + (c - 'A' + k) % 26);"]],
          T('Dwa testy – po jednym na każdą gałąź <code>if</code> z literami.', 'Two tests – one for each letter branch of the <code>if</code>.'), { min: 2 }),
        WHICH(2, CZ([['A_Pusty', '@EQ("", Cezar::szyfruj("", 4));'], ['B_K26', '@EQ("kapi", Cezar::szyfruj("kapi", 26));'], ['C_Cyfry', '@EQ("234", Cezar::szyfruj("123", 1));']], { std: true }), ['C_Cyfry', '—', 'B_K26', 'A_Pusty, C_Cyfry'], T('Cyfry nie są literami – zostają bez zmian ("123").', 'Digits are not letters – they stay unchanged ("123").')),
        FILL(2, T('Uzupełnij przesunięcie, które odszyfruje tekst zaszyfrowany z k = 5.', 'Complete the shift that decrypts a text encrypted with k = 5.'), CZ([['Odszyfruj_Recznie', '@EQ("kapi", Cezar::szyfruj(Cezar::szyfruj("kapi", 5), ___));']], { std: true }), ['21'], T('5 + 21 = 26 – pełny obrót alfabetu.', '5 + 21 = 26 – a full turn of the alphabet.')),
        QZ(2, T('Dlaczego warto dodać test „w obie strony” <code>odszyfruj(szyfruj(t, k), k) == t</code>?', 'Why is it worth adding a “both ways” test <code>odszyfruj(szyfruj(t, k), k) == t</code>?'), [T('Sprawdza zgodność dwóch funkcji niezależnie od konkretnego szyfru', 'It checks two functions agree, regardless of the specific cipher'), T('Zastępuje wszystkie inne testy', 'It replaces all other tests'), T('Bo szyfruj jest wolne', 'Because szyfruj is slow'), T('Nie warto – to ten sam test', 'It is not worth it – it is the same test')], T('Taki test (właściwość) łatwo uruchomić dla wielu napisów i wartości k.', 'Such a test (a property) is easy to run for many strings and values of k.')),
        TESTS(3, T('Napisz test, który wykryje <code>odszyfruj</code> źle działające dla dużych k (<code>26 - k</code> zamiast <code>26 - k % 26</code>; sprawdź k &gt; 26, np. 29).', 'Write a test that catches <code>odszyfruj</code> working badly for large k (<code>26 - k</code> instead of <code>26 - k % 26</code>; check k &gt; 26, e.g. 29).'), { 'Cezar.h': CEZAR }, 'CezarTest.cpp', UT('CezarTest', [['Odszyfruj_DuzeK', '\n']], { hdrs: ['Cezar.h'], std: true }),
          UT('CezarTest', [['Odszyfruj_DuzeK', '@EQ("xyz", Cezar::odszyfruj("abc", 29));']], { hdrs: ['Cezar.h'], std: true }),
          [[T('26 - k bez % 26', '26 - k without % 26'), 'return szyfruj(tekst, 26 - k % 26);', 'return szyfruj(tekst, 26 - k);']],
          T('Dla k = 29 przesunięcie 26 − 29 = −3 daje ujemną resztę dla liter z początku alfabetu – sprawdź np. odszyfruj("abc", 29) → "xyz".', 'For k = 29 the shift 26 − 29 = −3 gives a negative remainder for letters at the start of the alphabet – check e.g. odszyfruj("abc", 29) → "xyz".')),
        QZ(3, T('W C++ <code>-3 % 26</code> daje:', 'In C++ <code>-3 % 26</code> gives:'), ['-3', '23', '3', '0'], T('Reszta w C++ ma znak dzielnej – dlatego szyfr z ujemnym przesunięciem psuje znaki.', 'In C++ the remainder has the sign of the dividend – that is why a cipher with a negative shift breaks the characters.')),
        RES(3, CZ([['Ostatnia', '@EQ("a", Cezar::szyfruj("z", 1));'], ['DuzeK', '@EQ("b", Cezar::szyfruj("a", 27));'], ['Odszyfruj', '@EQ("z", Cezar::odszyfruj("a", 1));']], { std: true }), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie poprawne: z+1 → a; 27 % 26 = 1; odszyfruj("a", 1) = szyfruj("a", 25) = "z".', 'All correct: z+1 → a; 27 % 26 = 1; odszyfruj("a", 1) = szyfruj("a", 25) = "z".')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Cezar</code> metodę <code>static std::string rot13(const std::string&amp; tekst)</code>.', 'The tests are ready. Add <code>static std::string rot13(const std::string&amp; tekst)</code> to the <code>Cezar</code> class.'), { 'CezarTest.cpp': UT('CezarTest', [['Rot13_Kapi', '@EQ("Xncv", Cezar::rot13("Kapi"));'], ['Rot13_DwaRazy', '@EQ("Kapi!", Cezar::rot13(Cezar::rot13("Kapi!")));']], { hdrs: ['Cezar.h'], std: true }) }, 'Cezar.h', CEZAR.replace('    static std::string odszyfruj', '    // TODO: static std::string rot13(const std::string& tekst)\n\n    static std::string odszyfruj'), CEZAR.replace('    static std::string odszyfruj', '    static std::string rot13(const std::string& tekst)\n    {\n        return szyfruj(tekst, 13);\n    }\n\n    static std::string odszyfruj'), T('ROT13 to szyfr Cezara z k = 13: <code>return szyfruj(tekst, 13);</code>', 'ROT13 is the Caesar cipher with k = 13: <code>return szyfruj(tekst, 13);</code>')),
      ],
    },
    {
      id: 'cpp-samogloski', title: T('Samogłoski i duplikaty znaków', 'Vowels and duplicate characters'),
      theory: T(`<p>Funkcje liczące i filtrujące znaki testujemy na napisach, które zawierają <b>to, czego szukamy</b>, <b>tego nie zawierają</b> i mają <b>wielkie litery</b>. Do szukania znaku w <code>std::string</code> służy <code>find</code> – gdy nie znajdzie, zwraca <code>std::string::npos</code>.</p>
${PRE(LITERY)}
${TABLE(['wywołanie', 'wynik'], [['samogloski("kapibara")', '4'], ['samogloski("KAPI")', '2 (tolower)'], ['samogloski("xyz")', '1 (y to samogłoska)'], ['samogloski("")', '0'], ['bezDuplikatow("kapibara")', '"kapibr"'], ['bezDuplikatow("aaa")', '"a"'], ['bezDuplikatow("Aa")', '"Aa" (różne znaki)']])}`,
      `<p>We test functions that count and filter characters on strings that contain <b>what we look for</b>, <b>do not contain it</b> and have <b>capitals</b>. To find a character in a <code>std::string</code> we use <code>find</code> – when it finds nothing it returns <code>std::string::npos</code>.</p>
${PRE(LITERY)}
${TABLE(['call', 'result'], [['samogloski("kapibara")', '4'], ['samogloski("KAPI")', '2 (tolower)'], ['samogloski("xyz")', '1 (y is a vowel)'], ['samogloski("")', '0'], ['bezDuplikatow("kapibara")', '"kapibr"'], ['bezDuplikatow("aaa")', '"a"'], ['bezDuplikatow("Aa")', '"Aa" (different characters)']])}`),
      ex: [EX(LI([['Samogloski_Kapibara_4', '@EQ(4, Litery::samogloski("kapibara"));'], ['Samogloski_WielkieLitery', '@EQ(2, Litery::samogloski("KAPI"));'], ['BezDuplikatow_Kapibara', '@EQ("kapibr", Litery::bezDuplikatow("kapibara"));']], { std: true }), T('Liczenie z wielkimi literami i usuwanie powtórzeń.', 'Counting with capitals and removing repetitions.'))],
      tasks: [
        QZ(1, T('Ile samogłosek policzy <code>samogloski("kot")</code>?', 'How many vowels does <code>samogloski("kot")</code> count?'), ['1', '0', '2', '3'], T('Tylko „o”.', 'Only “o”.')),
        QZ(1, T('Co zwraca <code>s.find(c)</code>, gdy znaku nie ma w napisie?', 'What does <code>s.find(c)</code> return when the character is not in the string?'), ['std::string::npos', '-1 typu int', '0', T('rzuca wyjątek', 'it throws')], T('<code>npos</code> to największa wartość <code>size_t</code> – porównujemy z nią, a nie z 0.', '<code>npos</code> is the largest <code>size_t</code> value – we compare with it, not with 0.')),
        RES(1, LI([['A', '@EQ(0, Litery::samogloski(""));'], ['B', '@EQ(3, Litery::samogloski("Ola ma"));'], ['C', '@EQ("ab", Litery::bezDuplikatow("abab"));']], { std: true }), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Wszystkie zielone: pusty → 0; O, a, a → 3; "abab" → "ab".', 'All green: empty → 0; O, a, a → 3; "abab" → "ab".')),
        FILL(1, T('Uzupełnij wynik usuwania duplikatów.', 'Complete the result of removing duplicates.'), LI([['BezDuplikatow', '@EQ("___", Litery::bezDuplikatow("mama"));']], { std: true }), ['ma'], T('Zostają pierwsze wystąpienia: m, a.', 'The first occurrences stay: m, a.')),
        OUT(1, { 'Litery.h': LITERY, 'main.cpp': MAINC('cout << Litery::samogloski("Kapi") << " " << Litery::bezDuplikatow("kapi kapi!") << endl;', { hdrs: ['Litery.h'] }) }, ['2 kapi !', '2 kapi!', '2 kapikapi!', '4 kapi !'], T('Spacja to też znak – zostaje jej pierwsze wystąpienie: "kapi !".', 'A space is a character too – its first occurrence stays: "kapi !".'), { main: 'main.cpp' }),
        BUG(2, LI([['Samogloski_WielkieLitery', '@EQ(2, Litery::samogloski("KAPI"));']], { std: true }, LITERY.replace('samo.find((char)tolower(c))', 'samo.find(c)')), 'samo.find(c)', '            if (samo.find((char)tolower(c)) != std::string::npos)', T('Bez <code>tolower</code> wielkie samogłoski nie są liczone.', 'Without <code>tolower</code> capital vowels are not counted.'), { noerr: true, file: 'Litery.h' }),
        TESTS(2, T('Napisz testy <code>samogloski</code>: napis z wielkimi literami ("ALA" → 2) i bez samogłosek ("krt" → 0).', 'Write tests of <code>samogloski</code>: a string with capitals ("ALA" → 2) and with no vowels ("krt" → 0).'), { 'Litery.h': LITERY }, 'LiteryTest.cpp', UT('LiteryTest', [['Samogloski_WielkieLitery', '\n'], ['Samogloski_Brak', '\n']], { hdrs: ['Litery.h'], std: true }),
          UT('LiteryTest', [['Samogloski_WielkieLitery', '@EQ(2, Litery::samogloski("ALA"));'], ['Samogloski_Brak', '@EQ(0, Litery::samogloski("krt"));']], { hdrs: ['Litery.h'], std: true }),
          [[T('bez tolower', 'without tolower'), 'samo.find((char)tolower(c))', 'samo.find(c)'], [T('liczy spółgłoski', 'counts consonants'), '!= std::string::npos)\n            {\n                ile++;', '== std::string::npos)\n            {\n                ile++;'], [T('licznik od 1', 'counter from 1'), 'int ile = 0;', 'int ile = 1;']],
          T('Wielkie litery łapią brak tolower, napis bez samogłosek – licznik od 1 i odwrócony warunek.', 'Capitals catch the missing tolower, a string with no vowels – a counter from 1 and an inverted condition.'), { min: 2 }),
        WHICH(2, LI([['A_Pusty', '@EQ("", Litery::bezDuplikatow(""));'], ['B_WielkieMale', '@EQ("A", Litery::bezDuplikatow("Aa"));'], ['C_Jeden', '@EQ("x", Litery::bezDuplikatow("xxxx"));']], { std: true }), ['B_WielkieMale', '—', 'A_Pusty', 'B_WielkieMale, C_Jeden'], T('\'A\' i \'a\' to różne znaki – wynik to "Aa".', '\'A\' and \'a\' are different characters – the result is "Aa".')),
        FILL(2, T('Uzupełnij warunek „znaku jeszcze nie ma w wyniku”.', 'Complete the “the character is not in the result yet” condition.'), LI([['BezDuplikatow', '@EQ("kapibr", Litery::bezDuplikatow("kapibara"));']], { std: true }, LITERY.replace('if (wynik.find(c) == std::string::npos)', 'if (wynik.find(c) == ___)')), ['std::string::npos'], T('Porównanie z <code>std::string::npos</code>.', 'A comparison with <code>std::string::npos</code>.'), { file: 'Litery.h' }),
        QZ(2, T('Ktoś napisał warunek <code>if (wynik.find(c) == 0)</code>. Kiedy to zadziała źle?', 'Someone wrote the condition <code>if (wynik.find(c) == 0)</code>. When does it work wrongly?'), [T('Prawie zawsze – 0 oznacza „znaleziono na pozycji 0”, a nie „nie znaleziono”', 'Almost always – 0 means “found at position 0”, not “not found”'), T('Tylko dla pustego napisu', 'Only for an empty string'), T('Nigdy', 'Never'), T('Tylko dla spacji', 'Only for a space')], T('Brak znaku to <code>npos</code>; 0 to pierwsza pozycja.', 'No character is <code>npos</code>; 0 is the first position.')),
        TESTS(3, T('Napisz test, który wykryje <code>bezDuplikatow</code> zostawiające <b>ostatnie</b> zamiast pierwszego wystąpienia (np. "abca" → "bca" zamiast "abc").', 'Write a test that catches <code>bezDuplikatow</code> keeping the <b>last</b> instead of the first occurrence (e.g. "abca" → "bca" instead of "abc").'), { 'Litery.h': LITERY }, 'LiteryTest.cpp', UT('LiteryTest', [['BezDuplikatow_Kolejnosc', '\n']], { hdrs: ['Litery.h'], std: true }),
          UT('LiteryTest', [['BezDuplikatow_Kolejnosc', '@EQ("abc", Litery::bezDuplikatow("abca"));']], { hdrs: ['Litery.h'], std: true }),
          [[T('zostawia ostatnie wystąpienie', 'keeps the last occurrence'), 'if (wynik.find(c) == std::string::npos)\n            {\n                wynik += c;\n            }', 'size_t p = wynik.find(c);\n            if (p != std::string::npos)\n            {\n                wynik.erase(p, 1);\n            }\n            wynik += c;']],
          T('Napis, w którym powtórzony znak jest na początku i na końcu, np. "abca".', 'A string where the repeated character is at the start and at the end, e.g. "abca".')),
        RES(3, LI([['Samogloski_Y', '@EQ(1, Litery::samogloski("rytm"));'], ['Samogloski_Cyfry', '@EQ(0, Litery::samogloski("2024!"));'], ['Duplikaty_Spacje', '@EQ("a b", Litery::bezDuplikatow("a  b b"));']], { std: true }), [[3, 0], [2, 1], [1, 2], [0, 3]], T('y jest samogłoską; cyfry nie; "a  b b" → a, spacja, b → "a b".', 'y is a vowel; digits are not; "a  b b" → a, space, b → "a b".')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Litery</code> metodę <code>static int ile(const std::string&amp; tekst, char znak)</code> – ile razy znak występuje (wielkość liter ma znaczenie).', 'The tests are ready. Add <code>static int ile(const std::string&amp; tekst, char znak)</code> to the <code>Litery</code> class – how many times the character occurs (case matters).'), { 'LiteryTest.cpp': UT('LiteryTest', [['Ile_A_W_Kapibara', '@EQ(3, Litery::ile("kapibara", \'a\'));'], ['Ile_Brak', '@EQ(0, Litery::ile("kapi", \'z\'));'], ['Ile_WielkaLitera', '@EQ(1, Litery::ile("Ala", \'A\'));']], { hdrs: ['Litery.h'], std: true }) }, 'Litery.h', LITERY.replace('    // zostawia pierwsze', '    // TODO: static int ile(const std::string& tekst, char znak)\n\n    // zostawia pierwsze'), LITERY.replace('    // zostawia pierwsze', '    static int ile(const std::string& tekst, char znak)\n    {\n        int n = 0;\n        for (char c : tekst)\n        {\n            if (c == znak)\n            {\n                n++;\n            }\n        }\n        return n;\n    }\n\n    // zostawia pierwsze'), T('Pętla po znakach i licznik albo <code>std::count(tekst.begin(), tekst.end(), znak)</code> z &lt;algorithm&gt;.', 'A loop over the characters and a counter, or <code>std::count(tekst.begin(), tekst.end(), znak)</code> from &lt;algorithm&gt;.')),
      ],
    },
    {
      id: 'cpp-palindrom', title: T('Odwracanie tekstu i palindromy', 'Reversing text and palindromes'),
      theory: T(`<p><code>std::reverse(s.begin(), s.end())</code> z &lt;algorithm&gt; odwraca napis <b>w miejscu</b> – dlatego <code>odwroc</code> najpierw robi kopię. Palindrom czyta się tak samo od końca; nasza funkcja ignoruje wielkość liter i spacje.</p>
${PRE(PALI)}
${TABLE(['wywołanie', 'wynik'], [['odwroc("kapi")', '"ipak"'], ['odwroc("")', '""'], ['czyPalindrom("kajak")', 'true'], ['czyPalindrom("Kajak")', 'true (tolower)'], ['czyPalindrom("Kobyla ma maly bok")', 'true (spacje pominięte)'], ['czyPalindrom("kapi")', 'false'], ['czyPalindrom("")', 'true (pusty napis)']])}`,
      `<p><code>std::reverse(s.begin(), s.end())</code> from &lt;algorithm&gt; reverses a string <b>in place</b> – that is why <code>odwroc</code> makes a copy first. A palindrome reads the same backwards; our function ignores case and spaces.</p>
${PRE(PALI)}
${TABLE(['call', 'result'], [['odwroc("kapi")', '"ipak"'], ['odwroc("")', '""'], ['czyPalindrom("kajak")', 'true'], ['czyPalindrom("Kajak")', 'true (tolower)'], ['czyPalindrom("Kobyla ma maly bok")', 'true (spaces skipped)'], ['czyPalindrom("kapi")', 'false'], ['czyPalindrom("")', 'true (empty string)']])}`),
      ex: [EX(PA([['Odwroc_Kapi', '@EQ("ipak", Palindrom::odwroc("kapi"));'], ['Palindrom_ZeSpacjami', '@TRUE(Palindrom::czyPalindrom("Kobyla ma maly bok"));'], ['Palindrom_Nie', '@FALSE(Palindrom::czyPalindrom("kapi"));']], { std: true }), T('Odwracanie, palindrom ze spacjami i wielką literą, przypadek negatywny.', 'Reversing, a palindrome with spaces and a capital, a negative case.'))],
      tasks: [
        QZ(1, T('Co zwraca <code>Palindrom::odwroc("abc")</code>?', 'What does <code>Palindrom::odwroc("abc")</code> return?'), ['"cba"', '"abc"', '"bca"', '"cab"'], T('Znaki w odwrotnej kolejności.', 'The characters in reverse order.')),
        QZ(1, T('Który napis <b>nie</b> jest palindromem dla naszej funkcji?', 'Which string is <b>not</b> a palindrome for our function?'), ['"kapibara"', '"kajak"', '"Anna"', '"a"'], T('"kapibara" od końca to "arabipak".', '"kapibara" backwards is "arabipak".')),
        RES(1, PA([['A', '@TRUE(Palindrom::czyPalindrom("oko"));'], ['B', '@TRUE(Palindrom::czyPalindrom("Oko"));'], ['C', '@TRUE(Palindrom::czyPalindrom("okno"));']], { std: true }), [[2, 1], [3, 0], [1, 2], [0, 3]], T('"okno" od końca to "onko" – nie jest palindromem.', '"okno" backwards is "onko" – it is not a palindrome.')),
        FILL(1, T('Uzupełnij odwrócony napis.', 'Complete the reversed string.'), PA([['Odwroc', '@EQ("___", Palindrom::odwroc("Kapi"));']], { std: true }), ['ipaK'], T('Wielkość liter zostaje: "ipaK".', 'The case stays: "ipaK".')),
        OUT(1, { 'Palindrom.h': PALI, 'main.cpp': MAINC('cout << Palindrom::czyPalindrom("Ala") << Palindrom::czyPalindrom("Ola") << endl;', { hdrs: ['Palindrom.h'] }) }, ['10', '11', '01', '00'], T('"ala" jest palindromem (1), "ola" nie (0).', '"ala" is a palindrome (1), "ola" is not (0).'), { main: 'main.cpp' }),
        BUG(2, PA([['Palindrom_WielkaLitera', '@TRUE(Palindrom::czyPalindrom("Kajak"));']], { std: true }, PALI.replace('s += (char)tolower(c);', 's += c;')), 's += c;', '                s += (char)tolower(c);', T('Bez <code>tolower</code> "Kajak" od końca to "kajaK" – różne napisy.', 'Without <code>tolower</code> "Kajak" backwards is "kajaK" – different strings.'), { noerr: true, file: 'Palindrom.h' }),
        TESTS(2, T('Napisz testy <code>czyPalindrom</code>: palindrom ze spacjami ("ab a" → true) i nie-palindrom ("ab" → false).', 'Write tests of <code>czyPalindrom</code>: a palindrome with spaces ("ab a" → true) and a non-palindrome ("ab" → false).'), { 'Palindrom.h': PALI }, 'PalindromTest.cpp', UT('PalindromTest', [['CzyPalindrom_ZeSpacjami', '\n'], ['CzyPalindrom_Nie', '\n']], { hdrs: ['Palindrom.h'], std: true }),
          UT('PalindromTest', [['CzyPalindrom_ZeSpacjami', '@TRUE(Palindrom::czyPalindrom("ab a"));'], ['CzyPalindrom_Nie', '@FALSE(Palindrom::czyPalindrom("ab"));']], { hdrs: ['Palindrom.h'], std: true }),
          [[T('nie pomija spacji', 'does not skip spaces'), "if (c != ' ')", 'if (true)'], [T('zawsze true', 'always true'), 'return s == odwroc(s);', 'return true;'], [T('porównuje z oryginałem', 'compares with the original'), 'return s == odwroc(s);', 'return tekst == odwroc(tekst);']],
          T('Spacje rozłożone nierówno (np. "ab a") łapią brak ich pomijania; przypadek negatywny łapie „zawsze true”.', 'Unevenly placed spaces (e.g. "ab a") catch not skipping them; a negative case catches “always true”.'), { min: 2 }),
        WHICH(2, PA([['A_Pusty', '@TRUE(Palindrom::czyPalindrom(""));'], ['B_JednaLitera', '@TRUE(Palindrom::czyPalindrom("x"));'], ['C_OdwrocPusty', '@EQ(" ", Palindrom::odwroc(""));']], { std: true }), ['C_OdwrocPusty', '—', 'A_Pusty', 'A_Pusty, C_OdwrocPusty'], T('Odwrócony pusty napis to "" – nie spacja.', 'A reversed empty string is "" – not a space.')),
        FILL(2, T('Uzupełnij wywołanie odwracające kopię napisu.', 'Complete the call that reverses the copy of the string.'), PA([['Odwroc', '@EQ("ipak", Palindrom::odwroc("kapi"));']], { std: true }, PALI.replace('std::reverse(wynik.begin(), wynik.end());', 'std::reverse(wynik.begin(), ___);')), [['wynik.end()', 'end(wynik)', 'std::end(wynik)']], T('Zakres od <code>begin()</code> do <code>end()</code> – cały napis.', 'The range from <code>begin()</code> to <code>end()</code> – the whole string.'), { file: 'Palindrom.h' }),
        QZ(2, T('Dlaczego <code>odwroc</code> przyjmuje <code>const std::string&amp;</code> i robi kopię przed <code>std::reverse</code>?', 'Why does <code>odwroc</code> take a <code>const std::string&amp;</code> and make a copy before <code>std::reverse</code>?'), [T('reverse zmienia napis w miejscu – bez kopii zmienilibyśmy argument wywołującego (a const na to nie pozwala)', 'reverse changes the string in place – without a copy we would change the caller\'s argument (and const does not allow it)'), T('Bo reverse działa tylko na kopiach', 'Because reverse works only on copies'), T('Dla szybkości', 'For speed'), T('Nie ma powodu', 'There is no reason')], T('Funkcja zwraca nowy napis i nie ma skutków ubocznych – łatwo ją testować.', 'The function returns a new string and has no side effects – it is easy to test.')),
        TESTS(3, T('Napisz test, który wykryje <code>czyPalindrom</code> porównujące tylko <b>pierwszą i ostatnią</b> literę.', 'Write a test that catches <code>czyPalindrom</code> comparing only the <b>first and last</b> letter.'), { 'Palindrom.h': PALI }, 'PalindromTest.cpp', UT('PalindromTest', [['CzyPalindrom_SrodekInny', '\n']], { hdrs: ['Palindrom.h'], std: true }),
          UT('PalindromTest', [['CzyPalindrom_SrodekInny', '@FALSE(Palindrom::czyPalindrom("abca"));']], { hdrs: ['Palindrom.h'], std: true }),
          [[T('porównuje tylko skrajne znaki', 'compares only the end characters'), 'return s == odwroc(s);', 'return s.empty() || s[0] == s[s.size() - 1];']],
          T('Napis z takimi samymi skrajnymi znakami, ale różnym środkiem: "abca".', 'A string with the same end characters but a different middle: "abca".')),
        RES(3, PA([['Zdanie', '@TRUE(Palindrom::czyPalindrom("Kobyla ma maly bok"));'], ['Interpunkcja', '@TRUE(Palindrom::czyPalindrom("kajak!"));'], ['DwaRazy', '@EQ("Kapi", Palindrom::odwroc(Palindrom::odwroc("Kapi")));']], { std: true }), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Funkcja pomija tylko spacje – wykrzyknik zostaje, więc "kajak!" nie jest palindromem.', 'The function skips only spaces – the exclamation mark stays, so "kajak!" is not a palindrome.')),
        IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Palindrom</code> metodę <code>static std::string wielkie(const std::string&amp; tekst)</code> – zamienia litery na wielkie (użyj <code>toupper</code>).', 'The tests are ready. Add <code>static std::string wielkie(const std::string&amp; tekst)</code> to the <code>Palindrom</code> class – it turns letters into capitals (use <code>toupper</code>).'), { 'PalindromTest.cpp': UT('PalindromTest', [['Wielkie_Kapi', '@EQ("KAPI 2!", Palindrom::wielkie("Kapi 2!"));'], ['Wielkie_Pusty', '@EQ("", Palindrom::wielkie(""));']], { hdrs: ['Palindrom.h'], std: true }) }, 'Palindrom.h', PALI.replace('    // ignoruje', '    // TODO: static std::string wielkie(const std::string& tekst)\n\n    // ignoruje'), PALI.replace('    // ignoruje', '    static std::string wielkie(const std::string& tekst)\n    {\n        std::string wynik;\n        for (char c : tekst)\n        {\n            wynik += (char)toupper(c);\n        }\n        return wynik;\n    }\n\n    // ignoruje'), T('Pętla po znakach: <code>wynik += (char)toupper(c);</code> – toupper nie zmienia cyfr ani znaków interpunkcyjnych.', 'A loop over the characters: <code>wynik += (char)toupper(c);</code> – toupper does not change digits or punctuation.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('napisy', 0, [
  TESTS(1, T('Napisz test <code>szyfruj</code>: "kot" przesunięty o 1 to "lpu".', 'Write a test of <code>szyfruj</code>: "kot" shifted by 1 is "lpu".'), { 'Cezar.h': CEZAR }, 'CezarTest.cpp', UT('CezarTest', [['Szyfruj_Kot1', '\n']], { hdrs: ['Cezar.h'], std: true }),
    UT('CezarTest', [['Szyfruj_Kot1', '@EQ("lpu", Cezar::szyfruj("kot", 1));']], { hdrs: ['Cezar.h'], std: true }),
    [[T('przesunięcie o 1 za duże', 'the shift 1 too big'), "wynik += (char)('a' + (c - 'a' + k) % 26);", "wynik += (char)('a' + (c - 'a' + k + 1) % 26);"], [T('małe litery bez zmian', 'lowercase letters unchanged'), "wynik += (char)('a' + (c - 'a' + k) % 26);", 'wynik += c;'], [T('przesunięcie w lewo', 'a shift to the left'), "wynik += (char)('a' + (c - 'a' + k) % 26);", "wynik += (char)('a' + (c - 'a' + 26 - k) % 26);"]],
    T(`${A.EQ}("lpu", Cezar::szyfruj("kot", 1));`, `${A.EQ}("lpu", Cezar::szyfruj("kot", 1));`)),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Cezar</code> funkcję <code>static int przesuniecie(char jawna, char zaszyfrowana)</code> – o ile przesunięto małą literę (0–25).', 'The tests are ready. Add <code>static int przesuniecie(char jawna, char zaszyfrowana)</code> to the <code>Cezar</code> class – by how much a lowercase letter was shifted (0–25).'), { 'CezarTest.cpp': UT('CezarTest', [['Przesuniecie_aD_3', "@EQ(3, Cezar::przesuniecie('a', 'd'));"], ['Przesuniecie_xA_3', "@EQ(3, Cezar::przesuniecie('x', 'a'));"], ['Przesuniecie_kK_0', "@EQ(0, Cezar::przesuniecie('k', 'k'));"], ['Przesuniecie_ZgodneZSzyfruj', 'for (int k = 0; k < 26; k++)\n{\n    string s = Cezar::szyfruj("m", k);\n    @EQ(k, Cezar::przesuniecie(\'m\', s[0]));\n}']], { hdrs: ['Cezar.h'], std: true }) }, 'Cezar.h', CEZAR.replace('    static std::string odszyfruj', '    // TODO: static int przesuniecie(char jawna, char zaszyfrowana)\n\n    static std::string odszyfruj'), CEZAR.replace('    static std::string odszyfruj', '    static int przesuniecie(char jawna, char zaszyfrowana)\n    {\n        return (zaszyfrowana - jawna + 26) % 26;\n    }\n\n    static std::string odszyfruj'), T('Różnica kodów znaków, ale dla zawinięcia (x → a) wynik byłby ujemny – dodaj 26 przed <code>% 26</code>: <code>(zaszyfrowana - jawna + 26) % 26</code>.', 'The difference of character codes, but for wrapping (x → a) the result would be negative – add 26 before <code>% 26</code>: <code>(zaszyfrowana - jawna + 26) % 26</code>.')),
]);
MORE('napisy', 1, [
  TESTS(1, T('Napisz testy <code>bezDuplikatow</code>: "aabbcc" → "abc" i pusty napis → "".', 'Write tests of <code>bezDuplikatow</code>: "aabbcc" → "abc" and an empty string → "".'), { 'Litery.h': LITERY }, 'LiteryTest.cpp', UT('LiteryTest', [['BezDuplikatow_aabbcc', '\n'], ['BezDuplikatow_Pusty', '\n']], { hdrs: ['Litery.h'], std: true }),
    UT('LiteryTest', [['BezDuplikatow_aabbcc', '@EQ("abc", Litery::bezDuplikatow("aabbcc"));'], ['BezDuplikatow_Pusty', '@EQ("", Litery::bezDuplikatow(""));']], { hdrs: ['Litery.h'], std: true }),
    [[T('zwraca wejście', 'returns the input'), '        std::string wynik;\n        for (char c : tekst)\n        {\n            if (wynik.find(c) == std::string::npos)', '        return tekst;\n        std::string wynik;\n        for (char c : tekst)\n        {\n            if (wynik.find(c) == std::string::npos)'], [T('dodaje tylko powtórzenia', 'adds only repetitions'), 'if (wynik.find(c) == std::string::npos)', 'if (wynik.find(c) != std::string::npos)']],
    T('Dwa testy: z powtórzeniami i pusty.', 'Two tests: with repetitions and empty.'), { min: 2 }),
  TESTS(3, T('Napisz testy <code>samogloski</code>, które sprawdzą <b>wszystkie</b> samogłoski małe i wielkie ("AEIOUYaeiouy" → 12) oraz napis bez samogłosek ("bcd" → 0).', 'Write tests of <code>samogloski</code> that check <b>all</b> vowels, lowercase and capitals ("AEIOUYaeiouy" → 12) and a string with no vowels ("bcd" → 0).'), { 'Litery.h': LITERY }, 'LiteryTest.cpp', UT('LiteryTest', [['Samogloski_Wszystkie', '\n'], ['Samogloski_Brak', '\n']], { hdrs: ['Litery.h'], std: true }),
    UT('LiteryTest', [['Samogloski_Wszystkie', '@EQ(12, Litery::samogloski("AEIOUYaeiouy"));'], ['Samogloski_Brak', '@EQ(0, Litery::samogloski("bcd"));']], { hdrs: ['Litery.h'], std: true }),
    [[T('brak y', 'no y'), 'const std::string samo = "aeiouy";', 'const std::string samo = "aeiou";'], [T('toupper zamiast tolower', 'toupper instead of tolower'), 'samo.find((char)tolower(c))', 'samo.find((char)toupper(c))'], [T('pomija samogłoskę na pozycji 0', 'skips the vowel at position 0'), 'samo.find((char)tolower(c)) != std::string::npos', 'samo.find((char)tolower(c)) > 0 && samo.find((char)tolower(c)) != std::string::npos'], [T('liczy wszystkie znaki', 'counts all characters'), 'if (samo.find((char)tolower(c)) != std::string::npos)', 'if (true)']],
    T('Napis ze wszystkimi samogłoskami w obu wielkościach wykrywa brakującą literę i złą zamianę wielkości; "bcd" – liczenie wszystkiego.', 'A string with all vowels in both cases catches a missing letter and the wrong case conversion; "bcd" – counting everything.'), { min: 2 }),
]);
MORE('napisy', 2, [
  TESTS(2, T('Napisz testy <code>odwroc</code>: "ab c" → "c ba" (spacja też się przenosi) i jedna litera "x" → "x".', 'Write tests of <code>odwroc</code>: "ab c" → "c ba" (the space moves too) and one letter "x" → "x".'), { 'Palindrom.h': PALI }, 'PalindromTest.cpp', UT('PalindromTest', [['Odwroc_ZeSpacja', '\n'], ['Odwroc_JednaLitera', '\n']], { hdrs: ['Palindrom.h'], std: true }),
    UT('PalindromTest', [['Odwroc_ZeSpacja', '@EQ("c ba", Palindrom::odwroc("ab c"));'], ['Odwroc_JednaLitera', '@EQ("x", Palindrom::odwroc("x"));']], { hdrs: ['Palindrom.h'], std: true }),
    [[T('nie odwraca', 'does not reverse'), 'std::reverse(wynik.begin(), wynik.end());', ';'], [T('pomija pierwszy znak', 'skips the first character'), 'std::reverse(wynik.begin(), wynik.end());', 'std::reverse(wynik.begin() + 1, wynik.end());'], [T('gubi ostatni znak', 'loses the last character'), '        return wynik;\n    }\n\n    // ignoruje', '        return wynik.substr(1);\n    }\n\n    // ignoruje']],
    T('Napis ze spacją w środku i napis jednoznakowy.', 'A string with a space in the middle and a one-character string.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Palindrom</code> funkcję <code>static bool czyAnagram(const std::string&amp; a, const std::string&amp; b)</code> – czy napisy mają te same litery w innej kolejności (bez spacji, bez rozróżniania wielkości).', 'The tests are ready. Add <code>static bool czyAnagram(const std::string&amp; a, const std::string&amp; b)</code> to the <code>Palindrom</code> class – whether the strings have the same letters in a different order (no spaces, case-insensitive).'), { 'PalindromTest.cpp': UT('PalindromTest', [['Anagram_KotTok', '@TRUE(Palindrom::czyAnagram("kot", "tok"));'], ['Anagram_WielkoscISpacje', '@TRUE(Palindrom::czyAnagram("Ala ma", "maaal"));'], ['Anagram_InnaLiczbaLiter', '@FALSE(Palindrom::czyAnagram("kot", "kott"));'], ['Anagram_InneLitery', '@FALSE(Palindrom::czyAnagram("kot", "kos"));']], { hdrs: ['Palindrom.h'], std: true }) }, 'Palindrom.h', PALI.replace('\n};', '\n\n    // TODO: static bool czyAnagram(const std::string& a, const std::string& b)\n};'), PALI.replace('\n};', "\n\n    static bool czyAnagram(const std::string& a, const std::string& b)\n    {\n        std::string x, y;\n        for (char c : a)\n        {\n            if (c != ' ')\n            {\n                x += (char)tolower(c);\n            }\n        }\n        for (char c : b)\n        {\n            if (c != ' ')\n            {\n                y += (char)tolower(c);\n            }\n        }\n        std::sort(x.begin(), x.end());\n        std::sort(y.begin(), y.end());\n        return x == y;\n    }\n};"), T('Zbuduj z obu napisów wersje bez spacji i małymi literami, posortuj je <code>std::sort</code> i porównaj.', 'Build versions of both strings without spaces and in lowercase, sort them with <code>std::sort</code> and compare.')),
]);
