// Dział 10: Ciągi znaków (napisy)
const CEZAR = NSC('Szyfry', c`public static class Szyfr
{
    public static string Cezar(string tekst, int przesuniecie)
    {
        var wynik = new StringBuilder();
        foreach (char c in tekst)
        {
            if (c >= 'a' && c <= 'z')
            {
                wynik.Append((char)('a' + (c - 'a' + przesuniecie) % 26));
            }
            else if (c >= 'A' && c <= 'Z')
            {
                wynik.Append((char)('A' + (c - 'A' + przesuniecie) % 26));
            }
            else
            {
                wynik.Append(c);
            }
        }
        return wynik.ToString();
    }

    public static string Odszyfruj(string szyfr, int przesuniecie)
    {
        return Cezar(szyfr, 26 - przesuniecie % 26);
    }
}`, 'using System.Text;');
const TEKST = NSC('Teksty', c`public static class Tekst
{
    private const string Samogloski = "aąeęioóuy";

    public static int LiczbaSamoglosek(string tekst)
    {
        int n = 0;
        foreach (char c in tekst.ToLower())
        {
            if (Samogloski.Contains(c))
            {
                n++;
            }
        }
        return n;
    }

    public static string UsunDuplikaty(string tekst)
    {
        var wynik = new StringBuilder();
        foreach (char c in tekst)
        {
            if (wynik.ToString().IndexOf(c) < 0)
            {
                wynik.Append(c);
            }
        }
        return wynik.ToString();
    }
}`, 'using System.Text;');
const PALI = NSC('Teksty', c`public static class Napisy
{
    public static string Odwroc(string tekst)
    {
        char[] znaki = tekst.ToCharArray();
        Array.Reverse(znaki);
        return new string(znaki);
    }

    public static bool CzyPalindrom(string tekst)
    {
        string oczyszczony = "";
        foreach (char c in tekst.ToLower())
        {
            if (char.IsLetterOrDigit(c))
            {
                oczyszczony += c;
            }
        }
        return oczyszczony == Odwroc(oczyszczony);
    }
}`);
const SZ = (tests, o, src) => ({ 'Szyfr.cs': src || CEZAR, 'SzyfrTests.cs': MST('Szyfry', 'SzyfrTests', tests, o) });
const TX = (tests, o, src) => ({ 'Tekst.cs': src || TEKST, 'TekstTests.cs': MST('Teksty', 'TekstTests', tests, o) });
const NP = (tests, o, src) => ({ 'Napisy.cs': src || PALI, 'NapisyTests.cs': MST('Teksty', 'NapisyTests', tests, o) });
const CZ = (inp, k, out) => `Assert.AreEqual("${out}", Szyfr.Cezar("${inp}", ${k}));`;

CH({
  id: 'napisy',
  icon: { strazak: '📻', fotograf: '🏷️', nauczyciel: '🔤' },
  name: { neutral: T('Ciągi znaków (napisy)', 'Strings'), strazak: T('Szyfrowana łączność radiowa', 'Encrypted radio messages'), fotograf: T('Podpisy i opisy zdjęć', 'Photo captions and labels'), nauczyciel: T('Dyktando i szyfry', 'Dictation and ciphers') },
  topic: T('szyfr Cezara, zliczanie samogłosek, usuwanie duplikatów znaków, odwracanie tekstu, palindromy, StringAssert', 'Caesar cipher, counting vowels, removing duplicate characters, reversing text, palindromes, StringAssert'),
  outcomes: T('Testuje funkcje przetwarzające tekst: wielkość liter, polskie znaki, znaki nieliterowe, puste napisy i „zawijanie” alfabetu.', 'Tests text-processing functions: letter case, Polish characters, non-letters, empty strings and alphabet wrap-around.'),
  lessons: [
    {
      id: 'cs-cezar', title: T('Szyfr Cezara', 'The Caesar cipher'),
      theory: T(`<p>Szyfr Cezara przesuwa każdą literę o <b>k</b> miejsc w alfabecie (a→b przy k = 1). Po „z” wracamy do „a” – stąd <code>% 26</code>. Znaki, które nie są literami a–z/A–Z, zostają bez zmian.</p>
${PRE(CEZAR)}
${TABLE(['przypadek', 'przykład', 'po co'], [
  ['zwykły', '<code>Cezar("abc", 1) == "bcd"</code>', 'podstawowe działanie'],
  ['zawijanie', '<code>Cezar("xyz", 3) == "abc"</code>', 'wykrywa brak <code>% 26</code>'],
  ['wielkie litery', '<code>Cezar("Kot", 1) == "Lpu"</code>', 'osobna gałąź w kodzie'],
  ['spacje, cyfry, znaki', '<code>Cezar("a b!", 1) == "b c!"</code>', 'nie mogą się zmienić'],
  ['powrót', '<code>Odszyfruj(Cezar(t, k), k) == t</code>', 'własność „tam i z powrotem”'],
])}
<p>Do napisów przydaje się też <code>StringAssert</code>: <code>StringAssert.StartsWith(s, "Bmb")</code>, <code>StringAssert.EndsWith(s, "!")</code>, <code>StringAssert.Contains(s, "nb")</code>.</p>`,
      `<p>The Caesar cipher shifts each letter <b>k</b> places in the alphabet (a→b for k = 1). After “z” we go back to “a” – hence <code>% 26</code>. Characters that are not letters a–z/A–Z stay unchanged.</p>
${PRE(CEZAR)}
${TABLE(['case', 'example', 'why'], [
  ['ordinary', '<code>Cezar("abc", 1) == "bcd"</code>', 'basic behaviour'],
  ['wrap-around', '<code>Cezar("xyz", 3) == "abc"</code>', 'catches a missing <code>% 26</code>'],
  ['capitals', '<code>Cezar("Kot", 1) == "Lpu"</code>', 'a separate branch in the code'],
  ['spaces, digits, symbols', '<code>Cezar("a b!", 1) == "b c!"</code>', 'must not change'],
  ['round trip', '<code>Odszyfruj(Cezar(t, k), k) == t</code>', 'the “there and back” property'],
])}
<p>For strings <code>StringAssert</code> is handy too: <code>StringAssert.StartsWith(s, "Bmb")</code>, <code>StringAssert.EndsWith(s, "!")</code>, <code>StringAssert.Contains(s, "nb")</code>.</p>`),
      ex: [
        EX(SZ([['Cezar_Abc1_Bcd', CZ('abc', 1, 'bcd')], ['Cezar_Xyz3_Zawija', CZ('xyz', 3, 'abc')], ['Cezar_ZdanieZeSpacja', CZ('Ala ma kota!', 1, 'Bmb nb lpub!')], ['Odszyfruj_PoCezarze_Oryginal', 'string szyfr = Szyfr.Cezar("Kapibara", 7);\nAssert.AreEqual("Kapibara", Szyfr.Odszyfruj(szyfr, 7));']]), T('„z” + 3 wraca na początek alfabetu: x→a, y→b, z→c.', '“z” + 3 wraps to the start of the alphabet: x→a, y→b, z→c.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwróci <code>Cezar("abc", 1)</code>?', 'What does <code>Cezar("abc", 1)</code> return?'), ['bcd', 'abc', 'zab', 'bbc'], T('Każda litera o jedno miejsce dalej.', 'Each letter one place further.')),
        QZ(1, T('Co zwróci <code>Cezar("xyz", 3)</code>?', 'What does <code>Cezar("xyz", 3)</code> return?'), ['abc', '{|}', 'xyz', 'abd'], T('Dzięki <code>% 26</code> po „z” wracamy do „a”.', 'Thanks to <code>% 26</code> after “z” we go back to “a”.')),
        QZ(1, T('Co dzieje się ze spacją i wykrzyknikiem w szyfrze Cezara?', 'What happens to a space and an exclamation mark in the Caesar cipher?'), [T('zostają bez zmian', 'they stay unchanged'), T('też się przesuwają', 'they shift too'), T('są usuwane', 'they are removed'), T('zamieniają się na „a”', 'they turn into “a”')], T('Gałąź <code>else</code> dopisuje znak bez zmian.', 'The <code>else</code> branch appends the character unchanged.')),
        FILL(1, T('Uzupełnij oczekiwany szyfr.', 'Complete the expected cipher.'), SZ([['Cezar_Kapi1', 'Assert.AreEqual(___, Szyfr.Cezar("kapi", 1));']]), [['"lbqj"']], T('k→l, a→b, p→q, i→j.', 'k→l, a→b, p→q, i→j.')),
        FILL(1, T('Uzupełnij liczbę liter alfabetu w operacji modulo.', 'Complete the number of alphabet letters in the modulo.'), { 'Szyfr.cs': CEZAR.replace("wynik.Append((char)('a' + (c - 'a' + przesuniecie) % 26));", "wynik.Append((char)('a' + (c - 'a' + przesuniecie) % ___));"), 'SzyfrTests.cs': MST('Szyfry', 'SzyfrTests', [['Zawijanie', CZ('xyz', 3, 'abc')], ['Zwykly', CZ('abc', 1, 'bcd')]]) }, ['26'], T('Alfabet a–z ma 26 liter.', 'The a–z alphabet has 26 letters.')),
        RES(2, SZ([['Cezar_Zero', CZ('kot', 0, 'kot')], ['Cezar_Wielkie', CZ('KOT', 1, 'LPU')], ['Cezar_Cyfry', CZ('a1', 1, 'b2')], ['Cezar_26', CZ('kot', 26, 'kot')]]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Cyfry się nie zmieniają: „a1” → „b1”, nie „b2”. Przesunięcie 26 to pełny obrót alfabetu.', 'Digits do not change: “a1” → “b1”, not “b2”. A shift of 26 is a full turn of the alphabet.')),
        WHICH(2, SZ([['Zdanie', CZ('Ala ma kota', 1, 'Bmb nb lpub')], ['Zet', CZ('Zebra', 1, 'Afcsb')], ['PolskaLitera', CZ('żaba', 1, 'ąbcb')]]), ['PolskaLitera', 'Zet', '—', 'PolskaLitera, Zdanie'], T('„ż” nie należy do a–z, więc zostaje bez zmian: wynik to „żbcb”.', '“ż” is not in a–z, so it stays unchanged: the result is “żbcb”.')),
        BUG(2, SZ([['Zwykly', CZ('abc', 1, 'bcd')], ['Zawijanie', CZ('xyz', 3, 'abc')]], {}, CEZAR.replace("wynik.Append((char)('a' + (c - 'a' + przesuniecie) % 26));", "wynik.Append((char)('a' + (c - 'a') % 26 + przesuniecie));")), "wynik.Append((char)('a' + (c - 'a') % 26 + przesuniecie));", "wynik.Append((char)('a' + (c - 'a' + przesuniecie) % 26));", T('Modulo musi objąć sumę z przesunięciem – inaczej „x” + 3 wychodzi poza „z”.', 'The modulo must cover the sum with the shift – otherwise “x” + 3 goes past “z”.'), { file: 'Szyfr.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Cezar</code>, które wykryją każdą błędną wersję: zawijanie, wielkie litery, znaki nieliterowe.', 'Write <code>Cezar</code> tests that catch every buggy version: wrap-around, capitals, non-letters.'),
          { 'Szyfr.cs': CEZAR }, 'SzyfrTests.cs', MST('Szyfry', 'SzyfrTests', []),
          MST('Szyfry', 'SzyfrTests', [['Cezar_Xyz3_Zawija', CZ('xyz', 3, 'abc')], ['Cezar_Wielkie', CZ('Kot', 1, 'Lpu')], ['Cezar_Spacja', CZ('a b!', 1, 'b c!')]]),
          [[T('brak zawijania dla małych liter', 'no wrap-around for lower case'), "(c - 'a' + przesuniecie) % 26", "(c - 'a' + przesuniecie)"], [T('wielkie litery bez zmian', 'capitals unchanged'), "wynik.Append((char)('A' + (c - 'A' + przesuniecie) % 26));", 'wynik.Append(c);'], [T('przesuwa też inne znaki', 'shifts other characters too'), 'wynik.Append(c);', 'wynik.Append((char)(c + przesuniecie));']],
          T('Trzy testy: „xyz” o 3, słowo z wielką literą, tekst ze spacją i znakiem.', 'Three tests: “xyz” by 3, a word with a capital, text with a space and a symbol.'), { min: 3 }),
        FILL(2, T('Uzupełnij asercję sprawdzającą tylko <b>początek</b> szyfru.', 'Complete the assertion checking only the <b>beginning</b> of the cipher.'), SZ([['Cezar_Poczatek', 'StringAssert.___(Szyfr.Cezar("Ala ma kota", 1), "Bmb");']]), ['StartsWith'], T('<code>StringAssert.StartsWith(napis, początek)</code>.', '<code>StringAssert.StartsWith(text, prefix)</code>.')),
        IMPL(3, T('Napisz <code>Odszyfruj(string szyfr, int przesuniecie)</code> – odwrotność <code>Cezar</code> (możesz użyć <code>Cezar</code>).', 'Write <code>Odszyfruj(string szyfr, int przesuniecie)</code> – the inverse of <code>Cezar</code> (you may use <code>Cezar</code>).'),
          { 'SzyfrTests.cs': MST('Szyfry', 'SzyfrTests', [['Odszyfruj_Bcd1', 'Assert.AreEqual("abc", Szyfr.Odszyfruj("bcd", 1));'], ['Odszyfruj_Abc3', 'Assert.AreEqual("xyz", Szyfr.Odszyfruj("abc", 3));'], ['Odszyfruj_TamIZPowrotem', 'Assert.AreEqual("Ala ma kota!", Szyfr.Odszyfruj(Szyfr.Cezar("Ala ma kota!", 11), 11));'], ['Odszyfruj_Zero', 'Assert.AreEqual("kot", Szyfr.Odszyfruj("kot", 0));']]) }, 'Szyfr.cs',
          CEZAR.replace('return Cezar(szyfr, 26 - przesuniecie % 26);', 'return szyfr;'), CEZAR,
          T('Przesunięcie o 26 − k to cofnięcie o k: <code>return Cezar(szyfr, 26 - przesuniecie % 26);</code>', 'Shifting by 26 − k undoes a shift by k: <code>return Cezar(szyfr, 26 - przesuniecie % 26);</code>')),
        TESTS(3, T('Napisz testy <code>Odszyfruj</code> oparte na własności „tam i z powrotem” dla kilku przesunięć (także 0).', 'Write <code>Odszyfruj</code> tests based on the “there and back” property for several shifts (including 0).'),
          { 'Szyfr.cs': CEZAR }, 'SzyfrTests.cs', MST('Szyfry', 'SzyfrTests', []),
          MST('Szyfry', 'SzyfrTests', [['TamIZPowrotem_3', 'Assert.AreEqual("Kapi!", Szyfr.Odszyfruj(Szyfr.Cezar("Kapi!", 3), 3));'], ['TamIZPowrotem_0', 'Assert.AreEqual("Kapi!", Szyfr.Odszyfruj(Szyfr.Cezar("Kapi!", 0), 0));']]),
          [[T('szyfruje drugi raz', 'encrypts a second time'), 'return Cezar(szyfr, 26 - przesuniecie % 26);', 'return Cezar(szyfr, przesuniecie);'], [T('cofa o jeden za dużo', 'shifts back one too many'), 'return Cezar(szyfr, 26 - przesuniecie % 26);', 'return Cezar(szyfr, 25 - przesuniecie % 26);'], [T('dla 0 przesuwa o 26 bez modulo', 'for 0 shifts by 26 without modulo'), "wynik.Append((char)('A' + (c - 'A' + przesuniecie) % 26));", "wynik.Append((char)('A' + (c - 'A' + przesuniecie % 26) % 26 + (przesuniecie == 26 ? 1 : 0)));"]],
          T('<code>Assert.AreEqual(tekst, Szyfr.Odszyfruj(Szyfr.Cezar(tekst, k), k));</code> dla k = 3 i k = 0, tekst z wielką literą.', '<code>Assert.AreEqual(text, Szyfr.Odszyfruj(Szyfr.Cezar(text, k), k));</code> for k = 3 and k = 0, with a capital in the text.'), { min: 2 }),
        QZ(3, T('Co daje test <code>Odszyfruj(Cezar(t, k), k) == t</code>?', 'What does the test <code>Odszyfruj(Cezar(t, k), k) == t</code> give?'), [T('sprawdza obie metody naraz bez ręcznego liczenia szyfru', 'checks both methods at once without working out the cipher by hand'), T('sprawdza tylko Cezar', 'checks only Cezar'), T('zawsze przechodzi', 'always passes'), T('nic', 'nothing')], T('Własność „tam i z powrotem” – dobra dla par operacji odwrotnych.', 'The “there and back” property – good for pairs of inverse operations.')),
      ],
    },
    {
      id: 'cs-samogloski', title: T('Samogłoski i duplikaty znaków', 'Vowels and duplicate characters'),
      theory: T(`<p>Funkcje tekstowe często psują się na <b>wielkich literach</b> i <b>polskich znakach</b>. W polskim samogłoski to: <b>a ą e ę i o ó u y</b>.</p>
${PRE(TEKST)}
${TABLE(['test', 'po co'], [
  ['<code>LiczbaSamoglosek("ALA") == 2</code>', 'czy działa <code>ToLower()</code>'],
  ['<code>LiczbaSamoglosek("żółw") == 1</code>', 'czy są polskie samogłoski (ó)'],
  ['<code>LiczbaSamoglosek("rytm") == 1</code>', '„y” to samogłoska'],
  ['<code>UsunDuplikaty("banan") == "ban"</code>', 'zostaje pierwsze wystąpienie'],
  ['<code>UsunDuplikaty("") == ""</code>', 'pusty napis'],
])}
${TIP('<code>"aąeęioóuy".Contains(c)</code> sprawdza, czy znak należy do zbioru samogłosek.')}`,
      `<p>Text functions often break on <b>capitals</b> and <b>Polish characters</b>. Polish vowels are: <b>a ą e ę i o ó u y</b>.</p>
${PRE(TEKST)}
${TABLE(['test', 'why'], [
  ['<code>LiczbaSamoglosek("ALA") == 2</code>', 'whether <code>ToLower()</code> works'],
  ['<code>LiczbaSamoglosek("żółw") == 1</code>', 'whether Polish vowels are there (ó)'],
  ['<code>LiczbaSamoglosek("rytm") == 1</code>', '“y” is a vowel'],
  ['<code>UsunDuplikaty("banan") == "ban"</code>', 'the first occurrence stays'],
  ['<code>UsunDuplikaty("") == ""</code>', 'the empty string'],
])}
${TIP('<code>"aąeęioóuy".Contains(c)</code> checks whether the character is in the vowel set.')}`),
      ex: [
        EX(TX([['Samogloski_Kapibara_4', 'Assert.AreEqual(4, Tekst.LiczbaSamoglosek("Kapibara"));'], ['Samogloski_Zolw_1', 'Assert.AreEqual(1, Tekst.LiczbaSamoglosek("ŻÓŁW"));'], ['Duplikaty_Banan_Ban', 'Assert.AreEqual("ban", Tekst.UsunDuplikaty("banan"));']]), T('„ŻÓŁW” po <code>ToLower()</code> to „żółw” – jedna samogłoska „ó”.', '“ŻÓŁW” after <code>ToLower()</code> is “żółw” – one vowel “ó”.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile samogłosek ma „kapibara”?', 'How many vowels does “kapibara” have?'), ['4', '3', '5', '8'], T('a, i, a, a.', 'a, i, a, a.')),
        QZ(1, T('Ile samogłosek ma „żółw” według metody z lekcji?', 'How many vowels does “żółw” have according to the lesson method?'), ['1', '0', '2', '4'], T('Tylko „ó”.', 'Only “ó”.')),
        QZ(1, T('Co zwróci <code>UsunDuplikaty("banan")</code>?', 'What does <code>UsunDuplikaty("banan")</code> return?'), ['ban', 'bn', 'banan', 'nab'], T('Zostają pierwsze wystąpienia: b, a, n.', 'The first occurrences stay: b, a, n.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę samogłosek.', 'Complete the expected number of vowels.'), TX([['Samogloski_Ala', 'Assert.AreEqual(___, Tekst.LiczbaSamoglosek("Ala"));']]), ['2'], T('„A” (po zmianie na małą) i „a”.', '“A” (after lower-casing) and “a”.')),
        FILL(1, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), TX([['Duplikaty_Kokos', 'Assert.AreEqual(___, Tekst.UsunDuplikaty("kokos"));']]), [['"kos"']], T('k, o, (k), (o), s → „kos”.', 'k, o, (k), (o), s → “kos”.')),
        RES(2, TX([['Samogloski_Pusty', 'Assert.AreEqual(0, Tekst.LiczbaSamoglosek(""));'], ['Samogloski_Rytm', 'Assert.AreEqual(0, Tekst.LiczbaSamoglosek("rytm"));'], ['Samogloski_Gesia', 'Assert.AreEqual(2, Tekst.LiczbaSamoglosek("gęś"));'], ['Duplikaty_Aaa', 'Assert.AreEqual("a", Tekst.UsunDuplikaty("aaa"));']]), [[2, 2], [4, 0], [3, 1], [1, 3]], T('„y” w „rytm” to samogłoska (1, nie 0). „gęś” ma tylko jedną samogłoskę: „ę”.', '“y” in “rytm” is a vowel (1, not 0). “gęś” has only one vowel: “ę”.')),
        WHICH(2, TX([['Duplikaty_WielkoscLiter', 'Assert.AreEqual("A", Tekst.UsunDuplikaty("Aa"));'], ['Duplikaty_Spacje', 'Assert.AreEqual("a b", Tekst.UsunDuplikaty("a b a b"));'], ['Duplikaty_Cyfry', 'Assert.AreEqual("12", Tekst.UsunDuplikaty("1212"));']]), ['Duplikaty_WielkoscLiter', 'Duplikaty_Spacje', '—', 'Duplikaty_Cyfry, Duplikaty_WielkoscLiter'], T('„A” i „a” to różne znaki – wynik to „Aa”. Spacja też jest znakiem, więc zostaje jedna.', '“A” and “a” are different characters – the result is “Aa”. A space is a character too, so one remains.')),
        BUG(2, TX([['Samogloski_Wielkie', 'Assert.AreEqual(2, Tekst.LiczbaSamoglosek("ALA"));'], ['Samogloski_Male', 'Assert.AreEqual(2, Tekst.LiczbaSamoglosek("ala"));']], {}, TEKST.replace('foreach (char c in tekst.ToLower())', 'foreach (char c in tekst)')), 'foreach (char c in tekst)', 'foreach (char c in tekst.ToLower())', T('Zbiór samogłosek ma tylko małe litery – tekst trzeba najpierw zamienić <code>ToLower()</code>.', 'The vowel set has only lower-case letters – the text must be lower-cased first with <code>ToLower()</code>.'), { file: 'Tekst.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>LiczbaSamoglosek</code>, które wykryją każdą błędną wersję (wielkie litery, polskie znaki, „y”).', 'Write <code>LiczbaSamoglosek</code> tests that catch every buggy version (capitals, Polish characters, “y”).'),
          { 'Tekst.cs': TEKST }, 'TekstTests.cs', MST('Teksty', 'TekstTests', []),
          MST('Teksty', 'TekstTests', [['Samogloski_Wielkie', 'Assert.AreEqual(2, Tekst.LiczbaSamoglosek("ALA"));'], ['Samogloski_Zolw', 'Assert.AreEqual(1, Tekst.LiczbaSamoglosek("żółw"));'], ['Samogloski_Rytm', 'Assert.AreEqual(1, Tekst.LiczbaSamoglosek("rytm"));']]),
          [[T('bez ToLower', 'without ToLower'), 'tekst.ToLower()', 'tekst'], [T('brak „ó”', 'no “ó”'), '"aąeęioóuy"', '"aąeęiouy"'], [T('brak „y”', 'no “y”'), '"aąeęioóuy"', '"aąeęioóu"']],
          T('Trzy słowa: z wielkimi literami („ALA”), z „ó” („żółw”) i z „y” („rytm”).', 'Three words: with capitals (“ALA”), with “ó” (“żółw”) and with “y” (“rytm”).'), { min: 3 }),
        TESTS(2, T('Napisz testy <code>UsunDuplikaty</code>, które wykryją każdą błędną wersję.', 'Write <code>UsunDuplikaty</code> tests that catch every buggy version.'),
          { 'Tekst.cs': TEKST }, 'TekstTests.cs', MST('Teksty', 'TekstTests', []),
          MST('Teksty', 'TekstTests', [['Duplikaty_Anna', 'Assert.AreEqual("an", Tekst.UsunDuplikaty("anna"));']]),
          [[T('nie usuwa niczego', 'removes nothing'), 'if (wynik.ToString().IndexOf(c) < 0)', 'if (true)'], [T('dubluje pierwszy znak', 'duplicates the first character'), 'IndexOf(c) < 0', 'IndexOf(c) <= 0']],
          T('Słowo, w którym powtarza się <b>pierwsza</b> litera, np. „anna” → „an”.', 'A word in which the <b>first</b> letter repeats, e.g. “anna” → “an”.')),
        IMPL(3, T('Napisz <code>LiczbaSamoglosek(string tekst)</code>: liczy samogłoski a ą e ę i o ó u y, bez względu na wielkość liter.', 'Write <code>LiczbaSamoglosek(string tekst)</code>: counts the vowels a ą e ę i o ó u y, ignoring letter case.'),
          { 'TekstTests.cs': MST('Teksty', 'TekstTests', [['Kapibara', 'Assert.AreEqual(4, Tekst.LiczbaSamoglosek("Kapibara"));'], ['Wielkie', 'Assert.AreEqual(3, Tekst.LiczbaSamoglosek("ODA I"));'], ['Polskie', 'Assert.AreEqual(3, Tekst.LiczbaSamoglosek("Gęsią"));'], ['Y', 'Assert.AreEqual(1, Tekst.LiczbaSamoglosek("rytm"));'], ['Pusty', 'Assert.AreEqual(0, Tekst.LiczbaSamoglosek(""));']]) }, 'Tekst.cs',
          NSC('Teksty', 'public static class Tekst\n{\n    public static int LiczbaSamoglosek(string tekst)\n    {\n        return 0;\n    }\n}'),
          NSC('Teksty', 'public static class Tekst\n{\n    private const string Samogloski = "aąeęioóuy";\n\n    public static int LiczbaSamoglosek(string tekst)\n    {\n        int n = 0;\n        foreach (char c in tekst.ToLower())\n        {\n            if (Samogloski.Contains(c))\n            {\n                n++;\n            }\n        }\n        return n;\n    }\n}'),
          T('Stała <code>"aąeęioóuy"</code>, pętla po <code>tekst.ToLower()</code> i licznik zwiększany, gdy <code>Samogloski.Contains(c)</code>.', 'A constant <code>"aąeęioóuy"</code>, a loop over <code>tekst.ToLower()</code> and a counter increased when <code>Samogloski.Contains(c)</code>.')),
        TESTS(3, T('Napisz testy <code>UsunDuplikaty</code> dla napisu pustego, napisu ze spacjami i napisu, w którym powtarza się pierwszy znak.', 'Write <code>UsunDuplikaty</code> tests for an empty string, a string with spaces and a string where the first character repeats.'),
          { 'Tekst.cs': TEKST }, 'TekstTests.cs', MST('Teksty', 'TekstTests', []),
          MST('Teksty', 'TekstTests', [['Duplikaty_Pusty', 'Assert.AreEqual("", Tekst.UsunDuplikaty(""));'], ['Duplikaty_Spacje', 'Assert.AreEqual("a b", Tekst.UsunDuplikaty("a b a b"));'], ['Duplikaty_Anna', 'Assert.AreEqual("an", Tekst.UsunDuplikaty("anna"));']]),
          [[T('nie usuwa niczego', 'removes nothing'), 'if (wynik.ToString().IndexOf(c) < 0)', 'if (true)'], [T('dubluje pierwszy znak', 'duplicates the first character'), 'IndexOf(c) < 0', 'IndexOf(c) <= 0'], [T('pomija spacje', 'drops spaces'), 'if (wynik.ToString().IndexOf(c) < 0)', "if (c != ' ' && wynik.ToString().IndexOf(c) < 0)"]],
          T('"" → "", "a b a b" → "a b", "anna" → "an".', '"" → "", "a b a b" → "a b", "anna" → "an".'), { min: 3 }),
        QZ(3, T('Dlaczego test z literą „y” jest ważny dla polskiej wersji <code>LiczbaSamoglosek</code>?', 'Why is a test with “y” important for the Polish <code>LiczbaSamoglosek</code>?'), [T('w polskim „y” to samogłoska, a w angielskich przykładach często jej brak', 'in Polish “y” is a vowel, while English examples often lack it'), T('bo „y” jest ostatnią literą', 'because “y” is the last letter'), T('bo „y” to spółgłoska', 'because “y” is a consonant'), T('nie jest ważny', 'it is not important')], T('Kod przepisany z angielskiego przykładu („aeiou”) zgubi y, ą, ę, ó.', 'Code copied from an English example (“aeiou”) loses y, ą, ę, ó.')),
        RES(3, TX([['Zawiera', 'StringAssert.Contains(Tekst.UsunDuplikaty("kapibara"), "pib");'], ['Poczatek', 'StringAssert.StartsWith(Tekst.UsunDuplikaty("kapibara"), "kap");'], ['Koniec', 'StringAssert.EndsWith(Tekst.UsunDuplikaty("kapibara"), "ra");'], ['Wielkie', 'StringAssert.StartsWith(Tekst.UsunDuplikaty("kapibara"), "KAP");']]), [[2, 2], [4, 0], [3, 1], [1, 3]], T('Wynik to „kapibr”: kończy się na „br”, a nie „ra”, i zaczyna od małego „kap” (StartsWith rozróżnia wielkość liter).', 'The result is “kapibr”: it ends with “br”, not “ra”, and starts with lower-case “kap” (StartsWith is case-sensitive).')),
      ],
    },
    {
      id: 'cs-palindrom', title: T('Odwracanie tekstu i palindromy', 'Reversing text and palindromes'),
      theory: T(`<p><b>Palindrom</b> czyta się tak samo od przodu i od tyłu (kajak, „Kobyła ma mały bok”). Przed porównaniem tekst <b>oczyszczamy</b>: małe litery, bez spacji i znaków przestankowych.</p>
${PRE(PALI)}
${TABLE(['test', 'oczekiwany', 'co sprawdza'], [
  ['<code>Odwroc("Kapi")</code>', '<code>"ipaK"</code>', 'odwracanie z zachowaniem wielkości liter'],
  ['<code>CzyPalindrom("kajak")</code>', 'true', 'podstawowy przypadek'],
  ['<code>CzyPalindrom("Kajak")</code>', 'true', 'wielkość liter'],
  ['<code>CzyPalindrom("Kobyła ma mały bok")</code>', 'true', 'spacje i polskie litery'],
  ['<code>CzyPalindrom("kapibara")</code>', 'false', 'przypadek negatywny'],
])}`,
      `<p>A <b>palindrome</b> reads the same forwards and backwards (kajak, “Kobyła ma mały bok”). Before comparing we <b>clean</b> the text: lower case, no spaces and punctuation.</p>
${PRE(PALI)}
${TABLE(['test', 'expected', 'what it checks'], [
  ['<code>Odwroc("Kapi")</code>', '<code>"ipaK"</code>', 'reversing keeps letter case'],
  ['<code>CzyPalindrom("kajak")</code>', 'true', 'the basic case'],
  ['<code>CzyPalindrom("Kajak")</code>', 'true', 'letter case'],
  ['<code>CzyPalindrom("Kobyła ma mały bok")</code>', 'true', 'spaces and Polish letters'],
  ['<code>CzyPalindrom("kapibara")</code>', 'false', 'a negative case'],
])}`),
      ex: [
        EX(NP([['Odwroc_Kapi', 'Assert.AreEqual("ipaK", Napisy.Odwroc("Kapi"));'], ['Palindrom_Kajak', 'Assert.IsTrue(Napisy.CzyPalindrom("Kajak"));'], ['Palindrom_Zdanie', 'Assert.IsTrue(Napisy.CzyPalindrom("Kobyła ma mały bok"));'], ['Palindrom_Kapibara', 'Assert.IsFalse(Napisy.CzyPalindrom("kapibara"));']]), T('Spacje i wielkie litery nie przeszkadzają – tekst jest najpierw oczyszczany.', 'Spaces and capitals do not matter – the text is cleaned first.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwróci <code>Odwroc("Kapi")</code>?', 'What does <code>Odwroc("Kapi")</code> return?'), ['ipaK', 'ipak', 'Kapi', 'IPAK'], T('Odwracanie nie zmienia wielkości liter.', 'Reversing does not change letter case.')),
        QZ(1, T('Który tekst jest palindromem (po pominięciu spacji i wielkości liter)?', 'Which text is a palindrome (ignoring spaces and case)?'), ['Kobyła ma mały bok', 'Ala ma kota', 'Kapibara', 'Mama'], T('kobyłamamałybok czytane od tyłu to to samo.', 'kobyłamamałybok read backwards is the same.')),
        QZ(1, T('Po co przed sprawdzeniem palindromu zamieniamy tekst na małe litery i usuwamy spacje?', 'Why do we lower-case the text and remove spaces before checking a palindrome?'), [T('żeby „Kajak” i zdania ze spacjami też były rozpoznane', 'so that “Kajak” and sentences with spaces are recognised too'), T('żeby tekst był krótszy', 'to make the text shorter'), T('bo C# nie porównuje wielkich liter', 'because C# cannot compare capitals'), T('to niepotrzebne', 'it is unnecessary')], T('Bez tego „Kajak” ≠ „kajaK”.', 'Without it “Kajak” ≠ “kajaK”.')),
        FILL(1, T('Uzupełnij oczekiwany wynik.', 'Complete the expected result.'), NP([['Odwroc_Abc', 'Assert.AreEqual(___, Napisy.Odwroc("abc"));']]), [['"cba"']], T('„abc” od tyłu to „cba”.', '“abc” backwards is “cba”.')),
        FILL(1, T('Uzupełnij asercję – „kajak” to palindrom.', 'Complete the assertion – “kajak” is a palindrome.'), NP([['Palindrom_Kajak', 'Assert.___(Napisy.CzyPalindrom("kajak"));']]), ['IsTrue'], T('<code>Assert.IsTrue(Napisy.CzyPalindrom("kajak"));</code>', '<code>Assert.IsTrue(Napisy.CzyPalindrom("kajak"));</code>')),
        RES(2, NP([['Odwroc_Pusty', 'Assert.AreEqual("", Napisy.Odwroc(""));'], ['Palindrom_Liczba', 'Assert.IsTrue(Napisy.CzyPalindrom("12321"));'], ['Palindrom_Znaki', 'Assert.IsTrue(Napisy.CzyPalindrom("A to kanapa? Pana kota!"));'], ['Palindrom_Dwa', 'Assert.IsTrue(Napisy.CzyPalindrom("ab"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„ab” od tyłu to „ba” – nie palindrom. Znaki przestankowe są pomijane, więc zdanie z „?” i „!” przechodzi.', '“ab” backwards is “ba” – not a palindrome. Punctuation is skipped, so the sentence with “?” and “!” passes.')),
        WHICH(2, NP([['Ala', 'Assert.IsTrue(Napisy.CzyPalindrom("Ala"));'], ['KajakWykrzyknik', 'Assert.IsTrue(Napisy.CzyPalindrom("Kajak!"));'], ['Kapibara', 'Assert.IsTrue(Napisy.CzyPalindrom("kapibara"));']]), ['Kapibara', 'Ala', '—', 'Ala, Kapibara'], T('„kapibara” od tyłu to „arabipak”.', '“kapibara” backwards is “arabipak”.')),
        BUG(2, NP([['Palindrom_Kajak', 'Assert.IsTrue(Napisy.CzyPalindrom("Kajak"));'], ['Palindrom_Male', 'Assert.IsTrue(Napisy.CzyPalindrom("kajak"));']], {}, PALI.replace('foreach (char c in tekst.ToLower())', 'foreach (char c in tekst)')), 'foreach (char c in tekst)', 'foreach (char c in tekst.ToLower())', T('Bez <code>ToLower()</code> „Kajak” od tyłu to „kajaK” – różne napisy.', 'Without <code>ToLower()</code> “Kajak” backwards is “kajaK” – different strings.'), { file: 'Napisy.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>CzyPalindrom</code>, które wykryją każdą błędną wersję.', 'Write <code>CzyPalindrom</code> tests that catch every buggy version.'),
          { 'Napisy.cs': PALI }, 'NapisyTests.cs', MST('Teksty', 'NapisyTests', []),
          MST('Teksty', 'NapisyTests', [['Palindrom_Kajak', 'Assert.IsTrue(Napisy.CzyPalindrom("Kajak"));'], ['Palindrom_Zdanie', 'Assert.IsTrue(Napisy.CzyPalindrom("Kobyła ma mały bok"));'], ['Palindrom_Kapibara', 'Assert.IsFalse(Napisy.CzyPalindrom("kapibara"));']]),
          [[T('bez ToLower', 'without ToLower'), 'tekst.ToLower()', 'tekst'], [T('liczy też spacje', 'counts spaces too'), 'if (char.IsLetterOrDigit(c))', 'if (true)'], [T('porównuje tekst z samym sobą', 'compares the text with itself'), 'return oczyszczony == Odwroc(oczyszczony);', 'return oczyszczony == oczyszczony;']],
          T('Palindrom z wielką literą, zdanie ze spacjami i jeden tekst, który palindromem nie jest.', 'A palindrome with a capital, a sentence with spaces and one text that is not a palindrome.'), { min: 3 }),
        FILL(2, T('Uzupełnij asercję – odwrócona „kapibara” zaczyna się od „ara”.', 'Complete the assertion – reversed “kapibara” starts with “ara”.'), NP([['Odwroc_Poczatek', 'StringAssert.___(Napisy.Odwroc("kapibara"), "ara");']]), ['StartsWith'], T('„arabipak” zaczyna się od „ara”.', '“arabipak” starts with “ara”.')),
        IMPL(3, T('Napisz <code>Odwroc</code> i <code>CzyPalindrom</code> (wielkość liter i znaki inne niż litery/cyfry nie mają znaczenia).', 'Write <code>Odwroc</code> and <code>CzyPalindrom</code> (letter case and characters other than letters/digits do not matter).'),
          { 'NapisyTests.cs': MST('Teksty', 'NapisyTests', [['Odwroc_Kapi', 'Assert.AreEqual("ipaK", Napisy.Odwroc("Kapi"));'], ['Odwroc_Pusty', 'Assert.AreEqual("", Napisy.Odwroc(""));'], ['Palindrom_Kajak', 'Assert.IsTrue(Napisy.CzyPalindrom("Kajak"));'], ['Palindrom_Zdanie', 'Assert.IsTrue(Napisy.CzyPalindrom("Kobyła ma mały bok!"));'], ['Palindrom_Nie', 'Assert.IsFalse(Napisy.CzyPalindrom("kapibara"));']]) }, 'Napisy.cs',
          NSC('Teksty', 'public static class Napisy\n{\n    public static string Odwroc(string tekst)\n    {\n        return tekst;\n    }\n\n    public static bool CzyPalindrom(string tekst)\n    {\n        return false;\n    }\n}'), PALI,
          T('<code>Odwroc</code>: <code>ToCharArray()</code>, <code>Array.Reverse</code>, <code>new string(…)</code>. <code>CzyPalindrom</code>: zbierz małe litery i cyfry do napisu i porównaj z jego odwróceniem.', '<code>Odwroc</code>: <code>ToCharArray()</code>, <code>Array.Reverse</code>, <code>new string(…)</code>. <code>CzyPalindrom</code>: collect lower-case letters and digits into a string and compare it with its reverse.')),
        TESTS(3, T('Napisz testy <code>Odwroc</code>, które wykryją każdą błędną wersję.', 'Write <code>Odwroc</code> tests that catch every buggy version.'),
          { 'Napisy.cs': PALI }, 'NapisyTests.cs', MST('Teksty', 'NapisyTests', []),
          MST('Teksty', 'NapisyTests', [['Odwroc_Kapi', 'Assert.AreEqual("ipaK", Napisy.Odwroc("Kapi"));']]),
          [[T('nie odwraca', 'does not reverse'), 'Array.Reverse(znaki);', ';'], [T('gubi pierwszy znak wyniku', 'loses the first character of the result'), 'return new string(znaki);', 'return new string(znaki).Substring(1);'], [T('zmienia na małe litery', 'lower-cases'), 'tekst.ToCharArray()', 'tekst.ToLower().ToCharArray()']],
          T('Słowo z wielką literą, które nie jest palindromem, np. „Kapi” → „ipaK”.', 'A word with a capital that is not a palindrome, e.g. “Kapi” → “ipaK”.')),
        QZ(3, T('Co zwraca <code>CzyPalindrom("")</code> w tej implementacji i co z tym zrobić w testach?', 'What does <code>CzyPalindrom("")</code> return in this implementation and what to do about it in tests?'), [T('true – warto to świadomie zapisać testem jako ustalone zachowanie', 'true – worth recording deliberately in a test as the agreed behaviour'), T('false – i to błąd', 'false – and that is a bug'), T('rzuca wyjątek', 'it throws an exception'), T('nie da się sprawdzić', 'it cannot be checked')], T('Pusty napis równa się swojemu odwróceniu. Test „dokumentuje”, że to zamierzone.', 'An empty string equals its reverse. A test “documents” that this is intended.')),
      ],
    },
  ],
});

// zadania praktyczne
const MSZ = (tests) => MST('Szyfry', 'SzyfrTests', tests);
const MTX = (tests) => MST('Teksty', 'TekstTests', tests);
const MNP = (tests) => MST('Teksty', 'NapisyTests', tests);
MORE('napisy', 0, [
  TESTS(1, T('Napisz test: <code>Cezar("abc", 1)</code> zwraca "bcd".', 'Write a test: <code>Cezar("abc", 1)</code> returns "bcd".'), { 'Szyfr.cs': CEZAR }, 'SzyfrTests.cs', MSZ([['Cezar_Abc_1', '']]),
    MSZ([['Cezar_Abc_1', CZ('abc', 1, 'bcd')]]),
    [[T('przesuwa o 1 za dużo', 'shifts one too far'), "(c - 'a' + przesuniecie)", "(c - 'a' + przesuniecie + 1)"], [T('zwraca tekst bez zmian', 'returns the text unchanged'), 'return wynik.ToString();', 'return tekst;']],
    T('<code>Assert.AreEqual("bcd", Szyfr.Cezar("abc", 1));</code>', '<code>Assert.AreEqual("bcd", Szyfr.Cezar("abc", 1));</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Szyfr</code> metodę <code>public static int Przesuniecie(char jawny, char zaszyfrowany)</code> – o ile (0–25) przesunięto małą literę.', 'The tests are ready. Add <code>public static int Przesuniecie(char jawny, char zaszyfrowany)</code> to the <code>Szyfr</code> class – by how much (0–25) a lowercase letter was shifted.'), { 'SzyfrTests.cs': MSZ([['Przesuniecie_AD_3', "Assert.AreEqual(3, Szyfr.Przesuniecie('a', 'd'));"], ['Przesuniecie_XA_3', "Assert.AreEqual(3, Szyfr.Przesuniecie('x', 'a'));"], ['Przesuniecie_KK_0', "Assert.AreEqual(0, Szyfr.Przesuniecie('k', 'k'));"]]) }, 'Szyfr.cs', CSADD(CEZAR, '// TODO: public static int Przesuniecie(char jawny, char zaszyfrowany)'), CSADD(CEZAR, 'public static int Przesuniecie(char jawny, char zaszyfrowany)\n{\n    return (zaszyfrowany - jawny + 26) % 26;\n}'), T('Różnica znaków; przy „zawinięciu” (x → a) wychodzi ujemna, więc dodaj 26 i weź resztę z dzielenia przez 26.', 'The difference of the characters; with a “wrap-around” (x → a) it is negative, so add 26 and take the remainder of dividing by 26.')),
]);
MORE('napisy', 1, [
  TESTS(1, T('Napisz test: <code>LiczbaSamoglosek("Ola")</code> zwraca 2 (wielka litera O też się liczy).', 'Write a test: <code>LiczbaSamoglosek("Ola")</code> returns 2 (the capital O counts too).'), { 'Tekst.cs': TEKST }, 'TekstTests.cs', MTX([['Samogloski_Ola_2', '']]),
    MTX([['Samogloski_Ola_2', 'Assert.AreEqual(2, Tekst.LiczbaSamoglosek("Ola"));']]),
    [[T('pomija wielkie litery', 'skips capital letters'), 'tekst.ToLower()', 'tekst'], [T('liczy podwójnie', 'counts twice'), 'n++;', 'n += 2;']],
    T('Wielka litera na początku wykryje brak <code>ToLower()</code>.', 'A capital letter at the start catches a missing <code>ToLower()</code>.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Tekst</code> metodę <code>public static string BezSamoglosek(string tekst)</code> – usuwa samogłoski (małe i wielkie), resztę znaków zostawia.', 'The tests are ready. Add <code>public static string BezSamoglosek(string tekst)</code> to the <code>Tekst</code> class – removes vowels (lowercase and capital) and keeps the other characters.'), { 'TekstTests.cs': MTX([['Bez_Kapibara', 'Assert.AreEqual("Kpbr", Tekst.BezSamoglosek("Kapibara"));'], ['Bez_Wielkie', 'Assert.AreEqual("L m kt!", Tekst.BezSamoglosek("ALA ma kota!"));'], ['Bez_Ogonki', 'Assert.AreEqual("ś", Tekst.BezSamoglosek("Ąśę"));'], ['Bez_Pusty', 'Assert.AreEqual("", Tekst.BezSamoglosek(""));']]) }, 'Tekst.cs', CSADD(TEKST, '// TODO: public static string BezSamoglosek(string tekst)'), CSADD(TEKST, 'public static string BezSamoglosek(string tekst)\n{\n    var wynik = new StringBuilder();\n    foreach (char c in tekst)\n    {\n        if (!Samogloski.Contains(char.ToLower(c)))\n        {\n            wynik.Append(c);\n        }\n    }\n    return wynik.ToString();\n}'), T('<code>StringBuilder</code> i pętla po znakach; sprawdzaj <code>Samogloski.Contains(char.ToLower(c))</code>, ale dopisuj oryginalny znak <code>c</code>.', 'A <code>StringBuilder</code> and a loop over the characters; check <code>Samogloski.Contains(char.ToLower(c))</code>, but append the original character <code>c</code>.')),
]);
MORE('napisy', 2, [
  TESTS(2, T('Napisz testy <code>CzyPalindrom</code>: „Kobyła ma mały bok” – true, „kot” – false.', 'Write <code>CzyPalindrom</code> tests: “Kobyła ma mały bok” – true, “kot” – false.'), { 'Napisy.cs': PALI }, 'NapisyTests.cs', MNP([['Palindrom_Kobyla', ''], ['Palindrom_Kot_False', '']]),
    MNP([['Palindrom_Kobyla', 'Assert.IsTrue(Napisy.CzyPalindrom("Kobyła ma mały bok"));'], ['Palindrom_Kot_False', 'Assert.IsFalse(Napisy.CzyPalindrom("kot"));']]),
    [[T('rozróżnia wielkość liter', 'is case-sensitive'), 'tekst.ToLower()', 'tekst'], [T('nie pomija spacji', 'keeps spaces'), 'if (char.IsLetterOrDigit(c))', 'if (true)'], [T('zawsze true', 'always true'), 'return oczyszczony == Odwroc(oczyszczony);', 'return true;']],
    T('Zdanie z wielką literą i spacjami wykryje dwa błędy, a „kot” – stałe true.', 'A sentence with a capital letter and spaces catches two bugs, and “kot” – a constant true.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Napisy</code> metodę <code>public static bool CzyAnagram(string a, string b)</code> – czy napisy mają te same litery w tych samych ilościach (bez względu na wielkość liter i spacje).', 'The tests are ready. Add <code>public static bool CzyAnagram(string a, string b)</code> to the <code>Napisy</code> class – whether the strings have the same letters in the same amounts (ignoring letter case and spaces).'), { 'NapisyTests.cs': MNP([['Anagram_KasaSaka', 'Assert.IsTrue(Napisy.CzyAnagram("Kasa", "saka"));'], ['Anagram_Spacje', 'Assert.IsTrue(Napisy.CzyAnagram("ala ma", "maala"));'], ['Anagram_RoznaDlugosc', 'Assert.IsFalse(Napisy.CzyAnagram("kot", "kota"));'], ['Anagram_InneIlosci', 'Assert.IsFalse(Napisy.CzyAnagram("ab", "bb"));']]) }, 'Napisy.cs', CSADD(PALI, '// TODO: public static bool CzyAnagram(string a, string b)'), CSADD(PALI, 'public static bool CzyAnagram(string a, string b)\n{\n    return Litery(a) == Litery(b);\n}\n\nprivate static string Litery(string tekst)\n{\n    char[] znaki = tekst.ToLower().Replace(" ", "").ToCharArray();\n    Array.Sort(znaki);\n    return new string(znaki);\n}'), T('Pomocnicza metoda: małe litery, bez spacji, <code>ToCharArray()</code> i <code>Array.Sort</code> – anagramy dają ten sam posortowany napis.', 'A helper method: lowercase, no spaces, <code>ToCharArray()</code> and <code>Array.Sort</code> – anagrams give the same sorted string.')),
]);
