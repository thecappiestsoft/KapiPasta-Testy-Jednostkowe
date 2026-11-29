// Dział 10: Napisy – szyfr Cezara, samogłoski, duplikaty, palindromy
const CEZAR = PK('napisy', c`public class Cezar {

    // przesuwa litery a–z i A–Z o k pozycji (z zawijaniem), inne znaki bez zmian
    public static String szyfruj(String tekst, int k) {
        StringBuilder sb = new StringBuilder();
        for (char c : tekst.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                sb.append((char) ('a' + (c - 'a' + k) % 26));
            } else if (c >= 'A' && c <= 'Z') {
                sb.append((char) ('A' + (c - 'A' + k) % 26));
            } else {
                sb.append(c);
            }
        }
        return sb.toString();
    }

    public static String odszyfruj(String tekst, int k) {
        return szyfruj(tekst, 26 - k % 26);
    }
}`);
const LITERY = PK('napisy', c`public class Litery {

    public static int samogloski(String tekst) {
        int ile = 0;
        for (char c : tekst.toLowerCase().toCharArray()) {
            if ("aeiouyąęó".indexOf(c) >= 0) {
                ile++;
            }
        }
        return ile;
    }

    // zostawia pierwsze wystąpienie każdego znaku
    public static String bezDuplikatow(String tekst) {
        StringBuilder sb = new StringBuilder();
        for (char c : tekst.toCharArray()) {
            if (sb.indexOf(String.valueOf(c)) < 0) {
                sb.append(c);
            }
        }
        return sb.toString();
    }
}`);
const PALI = PK('napisy', c`public class Palindrom {

    public static String odwroc(String tekst) {
        return new StringBuilder(tekst).reverse().toString();
    }

    // ignoruje wielkość liter i spacje
    public static boolean czyPalindrom(String tekst) {
        String s = tekst.toLowerCase().replace(" ", "");
        return s.equals(odwroc(s));
    }
}`);
const CZ = (tests, o, src) => ({ 'Cezar.java': src || CEZAR, 'CezarTest.java': JT('napisy', 'CezarTest', tests, o) });
const LI = (tests, o, src) => ({ 'Litery.java': src || LITERY, 'LiteryTest.java': JT('napisy', 'LiteryTest', tests, o) });
const PA = (tests, o, src) => ({ 'Palindrom.java': src || PALI, 'PalindromTest.java': JT('napisy', 'PalindromTest', tests, o) });

CH({
  id: 'napisy',
  icon: { strazak: '📻', fotograf: '🏷️', nauczyciel: '🔤' },
  name: { neutral: T('Operacje na napisach', 'String operations'), strazak: T('Szyfrowana łączność', 'Encrypted radio'), fotograf: T('Podpisy zdjęć', 'Photo captions'), nauczyciel: T('Dyktando i szyfry', 'Dictation and ciphers') },
  topic: T('szyfr Cezara, zliczanie samogłosek, usuwanie duplikatów znaków, odwracanie tekstu, palindromy, asercje na napisach', 'Caesar cipher, counting vowels, removing duplicate characters, reversing text, palindromes, assertions on strings'),
  outcomes: T('Testuje funkcje tekstowe z przypadkami szczególnymi: pusty napis, wielkie litery, znaki spoza alfabetu, polskie litery, zawijanie.', 'Tests text functions with special cases: empty string, capitals, non-alphabet characters, Polish letters, wrapping.'),
  lessons: [
    {
      id: 'java-cezar', title: T('Szyfr Cezara', 'The Caesar cipher'),
      theory: T(`<p>Szyfr Cezara przesuwa każdą literę o <code>k</code> pozycji w alfabecie: przy <code>k = 3</code> „a” → „d”, a „z” → „c” (<b>zawijanie</b> przez <code>% 26</code>). Inne znaki zostają bez zmian.</p>
${PRE(CEZAR)}
${TABLE(['przypadek', 'przykład', 'wynik'], [
  ['zwykły', '<code>szyfruj("abc", 3)</code>', '<code>"def"</code>'],
  ['zawijanie', '<code>szyfruj("xyz", 3)</code>', '<code>"abc"</code>'],
  ['wielkie litery', '<code>szyfruj("Kapi", 1)</code>', '<code>"Lbqj"</code>'],
  ['spacje i znaki', '<code>szyfruj("a b!", 1)</code>', '<code>"b c!"</code>'],
  ['pusty napis', '<code>szyfruj("", 5)</code>', '<code>""</code>'],
  ['odszyfrowanie', '<code>odszyfruj(szyfruj(t, k), k)</code>', '<code>t</code> – test „w obie strony”'],
])}
${TIP('test „w obie strony” (szyfruj, potem odszyfruj) wykrywa wiele błędów naraz, ale nie zastąpi przykładu z konkretnym wynikiem – „szyfr”, który nic nie zmienia, też go przejdzie!')}`,
      `<p>The Caesar cipher shifts each letter by <code>k</code> positions in the alphabet: with <code>k = 3</code> “a” → “d”, and “z” → “c” (<b>wrapping</b> via <code>% 26</code>). Other characters stay unchanged.</p>
${PRE(CEZAR)}
${TABLE(['case', 'example', 'result'], [
  ['ordinary', '<code>szyfruj("abc", 3)</code>', '<code>"def"</code>'],
  ['wrapping', '<code>szyfruj("xyz", 3)</code>', '<code>"abc"</code>'],
  ['capitals', '<code>szyfruj("Kapi", 1)</code>', '<code>"Lbqj"</code>'],
  ['spaces and symbols', '<code>szyfruj("a b!", 1)</code>', '<code>"b c!"</code>'],
  ['empty string', '<code>szyfruj("", 5)</code>', '<code>""</code>'],
  ['decrypting', '<code>odszyfruj(szyfruj(t, k), k)</code>', '<code>t</code> – a “round-trip” test'],
])}
${TIP('the “round-trip” test (encrypt, then decrypt) catches many bugs at once, but it does not replace an example with a concrete result – a “cipher” that changes nothing also passes it!')}`),
      ex: [
        EX(CZ([['szyfruj_abc', 'assertEquals("def", Cezar.szyfruj("abc", 3));'], ['szyfruj_zawijanie', 'assertEquals("abc", Cezar.szyfruj("xyz", 3));'], ['szyfruj_wielkieIZnaki', 'assertEquals("Lbqj, b!", Cezar.szyfruj("Kapi, a!", 1));'], ['wObieStrony', 'assertEquals("Ala ma kota", Cezar.odszyfruj(Cezar.szyfruj("Ala ma kota", 7), 7));']]), T('Zwykły przypadek, zawijanie, wielkie litery i znaki oraz test w obie strony.', 'An ordinary case, wrapping, capitals and symbols, and a round-trip test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwróci <code>szyfruj("abc", 1)</code>?', 'What does <code>szyfruj("abc", 1)</code> return?'), ['"bcd"', '"abc"', '"zab"', '"bbc"'], T('Każda litera o jedną dalej.', 'Each letter one further.')),
        QZ(1, T('Co zwróci <code>szyfruj("z", 1)</code>?', 'What does <code>szyfruj("z", 1)</code> return?'), ['"a"', '"{"', '"z"', '"b"'], T('Zawijanie: (25 + 1) % 26 = 0 → „a”. Bez <code>% 26</code> wyszedłby znak „{”.', 'Wrapping: (25 + 1) % 26 = 0 → “a”. Without <code>% 26</code> you would get “{”.')),
        QZ(1, T('Co dzieje się ze spacją w <code>szyfruj</code>?', 'What happens to a space in <code>szyfruj</code>?'), [T('zostaje bez zmian', 'it stays unchanged'), T('zmienia się w literę', 'it becomes a letter'), T('jest usuwana', 'it is removed'), T('metoda rzuca wyjątek', 'the method throws')], T('Gałąź <code>else</code> dopisuje każdy inny znak bez zmian.', 'The <code>else</code> branch appends any other character unchanged.')),
        FILL(1, T('Wpisz wynik szyfrowania „kot” z <code>k = 1</code>.', 'Enter the result of encrypting “kot” with <code>k = 1</code>.'), CZ([['szyfruj_kot', 'assertEquals(___, Cezar.szyfruj("kot", 1));']]), [['"lpu"']], T('k → l, o → p, t → u.', 'k → l, o → p, t → u.')),
        FILL(1, T('Uzupełnij wywołanie odszyfrowania w teście „w obie strony”.', 'Complete the decryption call in the round-trip test.'), CZ([['wObieStrony', 'String tajne = Cezar.szyfruj("Kapibara", 5);\nassertEquals("Kapibara", Cezar.___(tajne, 5));']]), ['odszyfruj'], T('<code>Cezar.odszyfruj(tajne, 5)</code> przesuwa o 26 − 5 = 21, czyli z powrotem.', '<code>Cezar.odszyfruj(tajne, 5)</code> shifts by 26 − 5 = 21, i.e. back.')),
        RES(2, CZ([['k0', 'assertEquals("abc", Cezar.szyfruj("abc", 0));'], ['k26', 'assertEquals("abc", Cezar.szyfruj("abc", 26));'], ['cyfry', 'assertEquals("b2", Cezar.szyfruj("a1", 1));'], ['pusty', 'assertEquals("", Cezar.szyfruj("", 3));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Cyfry nie są literami – „1” zostaje „1”, więc wynik to „b1”.', 'Digits are not letters – “1” stays “1”, so the result is “b1”.')),
        WHICH(2, CZ([['wielka_Z', 'assertEquals("A", Cezar.szyfruj("Z", 1));'], ['polska_ą', 'assertEquals("ą", Cezar.szyfruj("ą", 3));'], ['mieszane', 'assertEquals("Bcd", Cezar.szyfruj("abc", 1));']]), ['mieszane()', 'polska_ą()', '—', 'wielka_Z(), mieszane()'], T('Szyfr nie zmienia wielkości liter: „abc” → „bcd”, nie „Bcd”. Polskie litery są poza a–z, więc zostają.', 'The cipher keeps letter case: “abc” → “bcd”, not “Bcd”. Polish letters are outside a–z, so they stay.')),
        BUG(2, CZ([['zawijanie', 'assertEquals("abc", Cezar.szyfruj("xyz", 3));']], {}, CEZAR.replace("sb.append((char) ('a' + (c - 'a' + k) % 26));", "sb.append((char) (c + k));")), "sb.append((char) (c + k));", "sb.append((char) ('a' + (c - 'a' + k) % 26));", T('Samo <code>c + k</code> wychodzi poza „z” (np. „{”, „|”). Potrzebne zawijanie: <code>\'a\' + (c - \'a\' + k) % 26</code>.', 'Plain <code>c + k</code> goes beyond “z” (e.g. “{”, “|”). Wrapping is needed: <code>\'a\' + (c - \'a\' + k) % 26</code>.'), { file: 'Cezar.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('napisy', 'String t = "Hej, Kapi!";\nString s = Cezar.szyfruj(t, 13);\nSystem.out.println(s);\nSystem.out.println(Cezar.szyfruj(s, 13));'), 'Cezar.java': CEZAR }, ['Urw, Xncv!\nHej, Kapi!', 'Urw, Xncv!\nUrw, Xncv!', 'Hej, Kapi!\nHej, Kapi!', 'urw, xncv!\nhej, kapi!'], T('ROT13: przesunięcie o 13 dwa razy daje 26, czyli tekst wyjściowy.', 'ROT13: shifting by 13 twice gives 26, i.e. the original text.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz testy <code>szyfruj</code>: zwykły przypadek („abc”, 2 → „cde”) i zawijanie („yz”, 2 → „ab”).', 'Write tests of <code>szyfruj</code>: an ordinary case (“abc”, 2 → “cde”) and wrapping (“yz”, 2 → “ab”).'),
          { 'Cezar.java': CEZAR }, 'CezarTest.java', JT('napisy', 'CezarTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('napisy', 'CezarTest', [['szyfruj_abc2', 'assertEquals("cde", Cezar.szyfruj("abc", 2));'], ['szyfruj_zawijanie', 'assertEquals("ab", Cezar.szyfruj("yz", 2));']]),
          [[T('brak zawijania', 'no wrapping'), "sb.append((char) ('a' + (c - 'a' + k) % 26));", "sb.append((char) (c + k));"], [T('przesuwa w drugą stronę', 'shifts the other way'), "('a' + (c - 'a' + k) % 26)", "('a' + (c - 'a' + 26 - k) % 26)"], [T('nic nie zmienia', 'changes nothing'), "sb.append((char) ('a' + (c - 'a' + k) % 26));", 'sb.append(c);']],
          T('Konkretne wyniki: <code>assertEquals("cde", …)</code> i <code>assertEquals("ab", …)</code>. Test „w obie strony” nie wykryłby szyfru, który nic nie robi.', 'Concrete results: <code>assertEquals("cde", …)</code> and <code>assertEquals("ab", …)</code>. A round-trip test would not catch a cipher that does nothing.'), { min: 2 }),
        IMPL(3, T('Napisz <code>szyfruj</code> dla małych i wielkich liter (inne znaki bez zmian).', 'Write <code>szyfruj</code> for lower- and upper-case letters (other characters unchanged).'),
          { 'CezarTest.java': JT('napisy', 'CezarTest', [['male', 'assertEquals("def", Cezar.szyfruj("abc", 3));'], ['zawijanie', 'assertEquals("abc", Cezar.szyfruj("xyz", 3));'], ['wielkie', 'assertEquals("ABC", Cezar.szyfruj("XYZ", 3));'], ['znaki', 'assertEquals("b c!", Cezar.szyfruj("a b!", 1));'], ['pusty', 'assertEquals("", Cezar.szyfruj("", 4));']]) }, 'Cezar.java',
          PK('napisy', 'public class Cezar {\n\n    public static String szyfruj(String tekst, int k) {\n        return tekst;\n    }\n}'), PK('napisy', CEZAR.slice(CEZAR.indexOf('public class'), CEZAR.indexOf('    public static String odszyfruj')).replace(/\n\n$/, '\n') + '}'),
          T('<code>StringBuilder</code> i pętla po znakach. Dla <code>\'a\'..\'z\'</code>: <code>(char) (\'a\' + (c - \'a\' + k) % 26)</code>, analogicznie dla wielkich, reszta bez zmian.', 'A <code>StringBuilder</code> and a loop over characters. For <code>\'a\'..\'z\'</code>: <code>(char) (\'a\' + (c - \'a\' + k) % 26)</code>, likewise for capitals, the rest unchanged.')),
        TESTS(3, T('Napisz test wielkich liter („XYZ”, 3 → „ABC”) i test, że znaki spoza alfabetu się nie zmieniają („1-2!”).', 'Write a capitals test (“XYZ”, 3 → “ABC”) and a test that non-alphabet characters do not change (“1-2!”).'),
          { 'Cezar.java': CEZAR }, 'CezarTest.java', JT('napisy', 'CezarTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('napisy', 'CezarTest', [['wielkie_zawijanie', 'assertEquals("ABC", Cezar.szyfruj("XYZ", 3));'], ['znaki_bezZmian', 'assertEquals("1-2!", Cezar.szyfruj("1-2!", 3));']]),
          [[T('wielkie jak małe', 'capitals as lower case'), "sb.append((char) ('A' + (c - 'A' + k) % 26));", "sb.append((char) ('a' + (c - 'A' + k) % 26));"], [T('wielkie bez zawijania', 'capitals without wrapping'), "sb.append((char) ('A' + (c - 'A' + k) % 26));", 'sb.append((char) (c + k));'], [T('przesuwa też znaki', 'shifts symbols too'), '            } else {\n                sb.append(c);', '            } else {\n                sb.append((char) (c + k));']],
          T('„XYZ” sprawdza i wielkość liter, i zawijanie. „1-2!” pilnuje gałęzi <code>else</code>.', '“XYZ” checks both letter case and wrapping. “1-2!” guards the <code>else</code> branch.'), { min: 2 }),
        QZ(3, T('Który test <b>nie</b> wykryje „szyfru”, który zwraca tekst bez zmian?', 'Which test does <b>not</b> catch a “cipher” that returns the text unchanged?'), [T('odszyfruj(szyfruj(t, 3), 3) równa się t', 'odszyfruj(szyfruj(t, 3), 3) equals t'), T('szyfruj("abc", 3) to "def"', 'szyfruj("abc", 3) is "def"'), T('szyfruj("a", 1) różni się od "a"', 'szyfruj("a", 1) differs from "a"'), T('szyfruj("z", 1) to "a"', 'szyfruj("z", 1) is "a"')], T('Nic nie robiąc w obie strony, też dostaniesz <code>t</code>. Dlatego potrzebny jest test z konkretnym wynikiem.', 'Doing nothing both ways also gives <code>t</code>. That is why a test with a concrete result is needed.')),
      ],
    },
    {
      id: 'java-samogloski', title: T('Samogłoski i duplikaty znaków', 'Vowels and duplicate characters'),
      theory: T(`<p>Funkcje zliczające i filtrujące znaki mają typowe pułapki: <b>wielkość liter</b>, <b>polskie znaki</b> i <b>pusty napis</b>.</p>
${PRE(LITERY)}
${TABLE(['wywołanie', 'wynik', 'co sprawdza'], [
  ['<code>samogloski("kapibara")</code>', '4', 'zwykły przypadek'],
  ['<code>samogloski("KAPI")</code>', '2', 'wielkie litery (<code>toLowerCase</code>)'],
  ['<code>samogloski("żółw")</code>', '1', 'polskie „ó”'],
  ['<code>samogloski("rytm")</code>', '1', '„y” to w polszczyźnie samogłoska'],
  ['<code>bezDuplikatow("kapibara")</code>', '"kapibr"', 'zostaje pierwsze wystąpienie'],
  ['<code>bezDuplikatow("Aa")</code>', '"Aa"', '„A” i „a” to różne znaki'],
])}
${TIP('do sprawdzenia, że napis zawiera fragment, użyj <code>assertTrue(s.contains("…"))</code>; do początku – <code>s.startsWith(…)</code>. Komunikat będzie jednak ubogi – <code>assertEquals</code> na całym napisie jest czytelniejsze.')}`,
      `<p>Functions that count and filter characters have typical traps: <b>letter case</b>, <b>Polish characters</b> and the <b>empty string</b>.</p>
${PRE(LITERY)}
${TABLE(['call', 'result', 'what it checks'], [
  ['<code>samogloski("kapibara")</code>', '4', 'an ordinary case'],
  ['<code>samogloski("KAPI")</code>', '2', 'capitals (<code>toLowerCase</code>)'],
  ['<code>samogloski("żółw")</code>', '1', 'the Polish “ó”'],
  ['<code>samogloski("rytm")</code>', '1', '“y” is a vowel in Polish'],
  ['<code>bezDuplikatow("kapibara")</code>', '"kapibr"', 'the first occurrence stays'],
  ['<code>bezDuplikatow("Aa")</code>', '"Aa"', '“A” and “a” are different characters'],
])}
${TIP('to check that a string contains a fragment use <code>assertTrue(s.contains("…"))</code>; for the start – <code>s.startsWith(…)</code>. The message will be poor though – <code>assertEquals</code> on the whole string is clearer.')}`),
      ex: [
        EX(LI([['samogloski_kapibara_4', 'assertEquals(4, Litery.samogloski("kapibara"));'], ['samogloski_wielkie_2', 'assertEquals(2, Litery.samogloski("KAPI"));'], ['samogloski_polskie_1', 'assertEquals(1, Litery.samogloski("żółw"));'], ['bezDuplikatow_kapibara', 'assertEquals("kapibr", Litery.bezDuplikatow("kapibara"));']]), T('Zliczanie z wielkimi literami i polskimi znakami oraz usuwanie powtórzeń.', 'Counting with capitals and Polish characters, and removing repetitions.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile samogłosek ma „pomarańcza”?', 'How many vowels does “pomarańcza” have?'), ['4', '3', '5', '6'], T('o, a, a, a – „ń” i „c” to spółgłoski.', 'o, a, a, a – “ń” and “c” are consonants.')),
        QZ(1, T('Co zwróci <code>bezDuplikatow("mama")</code>?', 'What does <code>bezDuplikatow("mama")</code> return?'), ['"ma"', '"mama"', '"am"', '""'], T('Zostają pierwsze wystąpienia: m, a.', 'The first occurrences stay: m, a.')),
        QZ(1, T('Po co w <code>samogloski</code> jest <code>toLowerCase()</code>?', 'Why does <code>samogloski</code> have <code>toLowerCase()</code>?'), [T('żeby liczyć też wielkie samogłoski', 'to count capital vowels too'), T('żeby usunąć spacje', 'to remove spaces'), T('żeby przyspieszyć pętlę', 'to speed up the loop'), T('bez powodu', 'for no reason')], T('Lista samogłosek zawiera tylko małe litery.', 'The vowel list contains only lower-case letters.')),
        FILL(1, T('Wpisz liczbę samogłosek w „KAPI”.', 'Enter the number of vowels in “KAPI”.'), LI([['samogloski_KAPI', 'assertEquals(___, Litery.samogloski("KAPI"));']]), ['2'], T('A i I – po zamianie na małe litery.', 'A and I – after lower-casing.')),
        FILL(1, T('Wpisz wynik <code>bezDuplikatow("banan")</code>.', 'Enter the result of <code>bezDuplikatow("banan")</code>.'), LI([['bezDuplikatow_banan', 'assertEquals(___, Litery.bezDuplikatow("banan"));']]), [['"ban"']], T('b, a, n – kolejne „a” i „n” to powtórzenia.', 'b, a, n – the later “a” and “n” are repetitions.')),
        RES(2, LI([['pusty', 'assertEquals(0, Litery.samogloski(""));'], ['rytm', 'assertEquals(1, Litery.samogloski("rytm"));'], ['cyfry', 'assertEquals(0, Litery.samogloski("123"));'], ['zdanie', 'assertEquals(3, Litery.samogloski("Ala ma psa"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„Ala ma psa” ma 4 samogłoski (A, a, a, a), a test oczekuje 3.', '“Ala ma psa” has 4 vowels (A, a, a, a), but the test expects 3.')),
        WHICH(2, LI([['duplikaty_wielkosc', 'assertEquals("Aa", Litery.bezDuplikatow("Aaa"));'], ['duplikaty_spacje', 'assertEquals("ab", Litery.bezDuplikatow("a b b a"));'], ['duplikaty_pusty', 'assertEquals("", Litery.bezDuplikatow(""));']]), ['duplikaty_spacje()', 'duplikaty_wielkosc()', '—', 'duplikaty_pusty(), duplikaty_spacje()'], T('Spacja też jest znakiem: „a b b a” → „a b” (a, spacja, b), a test oczekuje „ab”.', 'A space is a character too: “a b b a” → “a b” (a, space, b), but the test expects “ab”.')),
        BUG(2, LI([['samogloski_wielkie', 'assertEquals(2, Litery.samogloski("OLA"));']], {}, LITERY.replace('for (char c : tekst.toLowerCase().toCharArray()) {', 'for (char c : tekst.toCharArray()) {')), 'for (char c : tekst.toCharArray()) {', 'for (char c : tekst.toLowerCase().toCharArray()) {', T('Bez <code>toLowerCase()</code> wielkie „O” i „A” nie pasują do listy małych samogłosek.', 'Without <code>toLowerCase()</code> the capital “O” and “A” do not match the list of lower-case vowels.'), { file: 'Litery.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('napisy', 'String s = "Kapibara";\nSystem.out.println(s.length() + " " + s.indexOf("a") + " " + s.lastIndexOf("a"));\nSystem.out.println(s.toUpperCase().charAt(4));') }, ['8 1 7\nB', '8 2 7\nI', '7 1 7\nB', '8 1 6\nb'], T('Długość 8, pierwsze „a” na indeksie 1, ostatnie na 7, a znak o indeksie 4 to „b” (wielkie: „B”).', 'Length 8, the first “a” at index 1, the last at 7, and the character at index 4 is “b” (upper: “B”).')),
        TESTS(2, T('Napisz testy <code>samogloski</code>: wielkie litery („OLA” → 2) i polskie „ó” („góra” → 2).', 'Write tests of <code>samogloski</code>: capitals (“OLA” → 2) and the Polish “ó” (“góra” → 2).'),
          { 'Litery.java': LITERY }, 'LiteryTest.java', JT('napisy', 'LiteryTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('napisy', 'LiteryTest', [['samogloski_wielkie', 'assertEquals(2, Litery.samogloski("OLA"));'], ['samogloski_polskie', 'assertEquals(2, Litery.samogloski("góra"));']]),
          [[T('bez toLowerCase', 'no toLowerCase'), 'for (char c : tekst.toLowerCase().toCharArray()) {', 'for (char c : tekst.toCharArray()) {'], [T('bez polskich samogłosek', 'no Polish vowels'), '"aeiouyąęó"', '"aeiouy"']],
          T('„OLA” wykrywa brak <code>toLowerCase()</code>, a „góra” – brak „ó” na liście.', '“OLA” catches a missing <code>toLowerCase()</code>, and “góra” – a missing “ó” in the list.'), { min: 2 }),
        IMPL(3, T('Napisz <code>bezDuplikatow</code>: zostaw pierwsze wystąpienie każdego znaku (wielkość liter ma znaczenie).', 'Write <code>bezDuplikatow</code>: keep the first occurrence of each character (case-sensitive).'),
          { 'LiteryTest.java': JT('napisy', 'LiteryTest', [['kapibara', 'assertEquals("kapibr", Litery.bezDuplikatow("kapibara"));'], ['wielkosc', 'assertEquals("Aa", Litery.bezDuplikatow("AaAa"));'], ['pusty', 'assertEquals("", Litery.bezDuplikatow(""));'], ['bezPowtorzen', 'assertEquals("kot", Litery.bezDuplikatow("kot"));']]) }, 'Litery.java',
          PK('napisy', 'public class Litery {\n\n    public static String bezDuplikatow(String tekst) {\n        return tekst;\n    }\n}'), PK('napisy', 'public class Litery {\n\n    public static String bezDuplikatow(String tekst) {\n        StringBuilder sb = new StringBuilder();\n        for (char c : tekst.toCharArray()) {\n            if (sb.indexOf(String.valueOf(c)) < 0) {\n                sb.append(c);\n            }\n        }\n        return sb.toString();\n    }\n}'),
          T('<code>StringBuilder</code>; dopisuj znak tylko, gdy <code>sb.indexOf(String.valueOf(c)) &lt; 0</code>.', 'A <code>StringBuilder</code>; append a character only when <code>sb.indexOf(String.valueOf(c)) &lt; 0</code>.')),
        TESTS(3, T('Napisz testy <code>bezDuplikatow</code>: „kapibara” → „kapibr” oraz „AaAa” → „Aa” (wielkość liter).', 'Write tests of <code>bezDuplikatow</code>: “kapibara” → “kapibr” and “AaAa” → “Aa” (case).'),
          { 'Litery.java': LITERY }, 'LiteryTest.java', JT('napisy', 'LiteryTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('napisy', 'LiteryTest', [['kapibara', 'assertEquals("kapibr", Litery.bezDuplikatow("kapibara"));'], ['wielkosc', 'assertEquals("Aa", Litery.bezDuplikatow("AaAa"));']]),
          [[T('ignoruje wielkość liter', 'ignores case'), 'if (sb.indexOf(String.valueOf(c)) < 0) {', 'if (sb.toString().toLowerCase().indexOf(Character.toLowerCase(c)) < 0) {'], [T('zostawia ostatnie wystąpienie', 'keeps the last occurrence'), 'for (char c : tekst.toCharArray()) {\n            if (sb.indexOf', 'for (char c : new StringBuilder(tekst).reverse().toString().toCharArray()) {\n            if (sb.indexOf'], [T('usuwa tylko sąsiednie powtórzenia', 'removes only adjacent repeats'), 'if (sb.indexOf(String.valueOf(c)) < 0) {', 'if (sb.length() == 0 || sb.charAt(sb.length() - 1) != c) {']],
          T('„kapibara” ma powtórzenia niesąsiednie i ustaloną kolejność, a „AaAa” sprawdza wielkość liter.', '“kapibara” has non-adjacent repeats and a fixed order, and “AaAa” checks letter case.'), { min: 2 }),
        OUT(3, { 'Main.java': MAIN('napisy', "System.out.println('a' + 1);\nSystem.out.println((char) ('a' + 1));\nSystem.out.println(\"a\" + 1);") }, ['98\nb\na1', 'b\nb\na1', '98\n98\na1', 'a1\nb\na1'], T('<code>char + int</code> to liczba (kod 97 + 1 = 98). Rzutowanie <code>(char)</code> zamienia ją z powrotem na znak, a <code>String + int</code> skleja tekst. Stąd w szyfrze Cezara <code>(char) (\'a\' + …)</code>.', '<code>char + int</code> is a number (code 97 + 1 = 98). The <code>(char)</code> cast turns it back into a character, and <code>String + int</code> concatenates text. That is why the Caesar cipher uses <code>(char) (\'a\' + …)</code>.')),
        QZ(3, T('Test <code>assertTrue(wynik.contains("ka"))</code> jest czerwony. Co pokaże komunikat?', 'The test <code>assertTrue(wynik.contains("ka"))</code> is red. What will the message show?'), ['expected: <true> but was: <false>', T('cały napis wynik', 'the whole result string'), T('pozycję różnicy', 'the position of the difference'), T('nic', 'nothing')], T('<code>assertTrue</code> zna tylko <code>true</code>/<code>false</code>. Dodaj komunikat: <code>assertTrue(wynik.contains("ka"), "wynik: " + wynik)</code>.', '<code>assertTrue</code> knows only <code>true</code>/<code>false</code>. Add a message: <code>assertTrue(wynik.contains("ka"), "wynik: " + wynik)</code>.')),
      ],
    },
    {
      id: 'java-palindrom', title: T('Odwracanie tekstu i palindromy', 'Reversing text and palindromes'),
      theory: T(`<p>Palindrom czyta się tak samo od przodu i od tyłu. Wersja „zdaniowa” ignoruje wielkość liter i spacje: „Kobyła ma mały bok”.</p>
${PRE(PALI)}
${TABLE(['wywołanie', 'wynik'], [
  ['<code>odwroc("kapi")</code>', '<code>"ipak"</code>'],
  ['<code>czyPalindrom("kajak")</code>', 'true'],
  ['<code>czyPalindrom("Kajak")</code>', 'true (wielkość liter)'],
  ['<code>czyPalindrom("Kobyła ma mały bok")</code>', 'true (spacje)'],
  ['<code>czyPalindrom("kapibara")</code>', 'false'],
  ['<code>czyPalindrom("")</code>, <code>czyPalindrom("a")</code>', 'true (przypadki szczególne)'],
])}
${EXAM('„sprawdź, czy wyraz jest palindromem” to klasyk. Testy: palindrom parzystej i nieparzystej długości, nie-palindrom, wielkie litery, spacje.')}`,
      `<p>A palindrome reads the same forwards and backwards. The “sentence” version ignores letter case and spaces: “Kobyła ma mały bok”.</p>
${PRE(PALI)}
${TABLE(['call', 'result'], [
  ['<code>odwroc("kapi")</code>', '<code>"ipak"</code>'],
  ['<code>czyPalindrom("kajak")</code>', 'true'],
  ['<code>czyPalindrom("Kajak")</code>', 'true (letter case)'],
  ['<code>czyPalindrom("Kobyła ma mały bok")</code>', 'true (spaces)'],
  ['<code>czyPalindrom("kapibara")</code>', 'false'],
  ['<code>czyPalindrom("")</code>, <code>czyPalindrom("a")</code>', 'true (special cases)'],
])}
${EXAM('“check whether a word is a palindrome” is a classic. Tests: even- and odd-length palindromes, a non-palindrome, capitals, spaces.')}`),
      ex: [
        EX(PA([['odwroc_kapi', 'assertEquals("ipak", Palindrom.odwroc("kapi"));'], ['palindrom_kajak', 'assertTrue(Palindrom.czyPalindrom("kajak"));'], ['palindrom_zdanie', 'assertTrue(Palindrom.czyPalindrom("Kobyła ma mały bok"));'], ['palindrom_kapibara', 'assertFalse(Palindrom.czyPalindrom("kapibara"));']]), T('Odwracanie i palindromy – także zdaniowe.', 'Reversing and palindromes – sentence ones too.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwróci <code>odwroc("abc")</code>?', 'What does <code>odwroc("abc")</code> return?'), ['"cba"', '"abc"', '"bca"', '"cab"'], T('Znaki od końca: c, b, a.', 'Characters from the end: c, b, a.')),
        QZ(1, T('Które słowo jest palindromem?', 'Which word is a palindrome?'), ['potop', 'potok', 'kotek', 'sztorm'], T('p-o-t-o-p czyta się tak samo z obu stron.', 'p-o-t-o-p reads the same both ways.')),
        QZ(1, T('Czy pusty napis jest palindromem według <code>czyPalindrom</code>?', 'Is the empty string a palindrome according to <code>czyPalindrom</code>?'), [T('tak', 'yes'), T('nie', 'no'), T('metoda rzuci wyjątek', 'the method throws'), T('zależy od wielkości liter', 'it depends on case')], T('Odwrócony pusty napis to wciąż pusty napis – <code>equals</code> daje <code>true</code>.', 'The reversed empty string is still empty – <code>equals</code> gives <code>true</code>.')),
        FILL(1, T('Wpisz wynik <code>odwroc("Kapi")</code>.', 'Enter the result of <code>odwroc("Kapi")</code>.'), PA([['odwroc_Kapi', 'assertEquals(___, Palindrom.odwroc("Kapi"));']]), [['"ipaK"']], T('Wielkie „K” trafia na koniec: „ipaK”.', 'The capital “K” goes to the end: “ipaK”.')),
        FILL(1, T('Uzupełnij asercję: „kapibara” nie jest palindromem.', 'Complete the assertion: “kapibara” is not a palindrome.'), PA([['kapibara', '___(Palindrom.czyPalindrom("kapibara"));']]), ['assertFalse'], T('<code>assertFalse(Palindrom.czyPalindrom("kapibara"));</code>', '<code>assertFalse(Palindrom.czyPalindrom("kapibara"));</code>')),
        RES(2, PA([['anna', 'assertTrue(Palindrom.czyPalindrom("Anna"));'], ['a', 'assertTrue(Palindrom.czyPalindrom("a"));'], ['ab', 'assertTrue(Palindrom.czyPalindrom("ab"));'], ['zdanie', 'assertTrue(Palindrom.czyPalindrom("A to kanapa pana Kota"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„ab” od tyłu to „ba” – nie jest palindromem. „Anna” po zamianie na małe litery jest.', '“ab” backwards is “ba” – not a palindrome. “Anna” in lower case is.')),
        WHICH(2, PA([['przecinek', 'assertTrue(Palindrom.czyPalindrom("Kajak, kajak!"));'], ['spacje', 'assertTrue(Palindrom.czyPalindrom("kaj ak"));'], ['wielkie', 'assertTrue(Palindrom.czyPalindrom("KAJAK"));']]), ['przecinek()', 'spacje()', '—', 'przecinek(), spacje()'], T('Metoda usuwa tylko spacje – „kajak,kajak!” od tyłu to „!kajak,kajak”. Wykrzyknik psuje symetrię.', 'The method removes only spaces – “kajak,kajak!” backwards is “!kajak,kajak”. The exclamation mark breaks the symmetry.')),
        BUG(2, PA([['palindrom_wielkie', 'assertTrue(Palindrom.czyPalindrom("Kajak"));']], {}, PALI.replace('String s = tekst.toLowerCase().replace(" ", "");', 'String s = tekst.replace(" ", "");')), 'String s = tekst.replace(" ", "");', 'String s = tekst.toLowerCase().replace(" ", "");', T('„Kajak” od tyłu to „kajaK” – bez <code>toLowerCase()</code> wielka litera psuje porównanie.', '“Kajak” backwards is “kajaK” – without <code>toLowerCase()</code> the capital breaks the comparison.'), { file: 'Palindrom.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('napisy', 'StringBuilder sb = new StringBuilder("kot");\nsb.append("ek");\nSystem.out.println(sb);\nSystem.out.println(sb.reverse());\nSystem.out.println(sb.length());') }, ['kotek\nketok\n5', 'kot\ntok\n3', 'kotek\nkotek\n5', 'kotek\nketok\n3'], T('<code>append</code> dokleja, <code>reverse</code> odwraca <b>ten sam</b> obiekt.', '<code>append</code> appends, <code>reverse</code> reverses <b>the same</b> object.')),
        TESTS(2, T('Napisz testy <code>czyPalindrom</code>: „Kajak” (true – wielkość liter) i „kajek” (false).', 'Write tests of <code>czyPalindrom</code>: “Kajak” (true – case) and “kajek” (false).'),
          { 'Palindrom.java': PALI }, 'PalindromTest.java', JT('napisy', 'PalindromTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('napisy', 'PalindromTest', [['wielkie_true', 'assertTrue(Palindrom.czyPalindrom("Kajak"));'], ['kajek_false', 'assertFalse(Palindrom.czyPalindrom("kajek"));']]),
          [[T('bez toLowerCase', 'no toLowerCase'), 'tekst.toLowerCase().replace(" ", "")', 'tekst.replace(" ", "")'], [T('zawsze true', 'always true'), 'return s.equals(odwroc(s));', 'return true;'], [T('porównuje tylko pierwszą i ostatnią literę', 'compares only the first and last letter'), 'return s.equals(odwroc(s));', 'return s.isEmpty() || s.charAt(0) == s.charAt(s.length() - 1);']],
          T('„Kajak” wykrywa brak <code>toLowerCase()</code>, a „kajek” (k…k, ale nie palindrom) – „zawsze true” i porównywanie tylko krańców.', '“Kajak” catches a missing <code>toLowerCase()</code>, and “kajek” (k…k, but not a palindrome) – “always true” and comparing only the ends.'), { min: 2 }),
        IMPL(3, T('Napisz <code>czyPalindrom</code> ignorujące wielkość liter i spacje.', 'Write <code>czyPalindrom</code> ignoring letter case and spaces.'),
          { 'PalindromTest.java': JT('napisy', 'PalindromTest', [['kajak', 'assertTrue(Palindrom.czyPalindrom("kajak"));'], ['wielkie', 'assertTrue(Palindrom.czyPalindrom("Kajak"));'], ['zdanie', 'assertTrue(Palindrom.czyPalindrom("Kobyła ma mały bok"));'], ['nie', 'assertFalse(Palindrom.czyPalindrom("kapibara"));'], ['parzyste', 'assertTrue(Palindrom.czyPalindrom("anna"));']]) }, 'Palindrom.java',
          PK('napisy', 'public class Palindrom {\n\n    public static boolean czyPalindrom(String tekst) {\n        return false;\n    }\n}'), PK('napisy', 'public class Palindrom {\n\n    public static boolean czyPalindrom(String tekst) {\n        String s = tekst.toLowerCase().replace(" ", "");\n        return s.equals(new StringBuilder(s).reverse().toString());\n    }\n}'),
          T('<code>String s = tekst.toLowerCase().replace(" ", "");</code> i porównanie z <code>new StringBuilder(s).reverse().toString()</code> przez <code>equals</code>.', '<code>String s = tekst.toLowerCase().replace(" ", "");</code> and comparing with <code>new StringBuilder(s).reverse().toString()</code> using <code>equals</code>.')),
        TESTS(3, T('Napisz testy palindromu zdaniowego „Kobyła ma mały bok” (true) i słowa o długości parzystej „anna” (true) oraz „anka” (false).', 'Write tests of the sentence palindrome “Kobyła ma mały bok” (true), the even-length word “anna” (true) and “anka” (false).'),
          { 'Palindrom.java': PALI }, 'PalindromTest.java', JT('napisy', 'PalindromTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('napisy', 'PalindromTest', [['zdanie_true', 'assertTrue(Palindrom.czyPalindrom("Kobyła ma mały bok"));'], ['anna_true', 'assertTrue(Palindrom.czyPalindrom("anna"));'], ['anka_false', 'assertFalse(Palindrom.czyPalindrom("anka"));']]),
          [[T('nie usuwa spacji', 'does not remove spaces'), 'tekst.toLowerCase().replace(" ", "")', 'tekst.toLowerCase()'], [T('sprawdza tylko połowę – źle dla parzystych', 'checks half – wrong for even lengths'), 'return s.equals(odwroc(s));', 'return s.length() % 2 == 1 && s.equals(odwroc(s));'], [T('porównuje pierwszą i ostatnią', 'compares first and last'), 'return s.equals(odwroc(s));', 'return s.isEmpty() || s.charAt(0) == s.charAt(s.length() - 1);']],
          T('Zdanie wykrywa brak usuwania spacji, „anna” – odrzucanie parzystych, a „anka” – porównanie tylko krańców.', 'The sentence catches not removing spaces, “anna” – rejecting even lengths, and “anka” – comparing only the ends.'), { min: 3 }),
        QZ(3, T('Dlaczego w <code>czyPalindrom</code> porównujemy <code>s.equals(odwroc(s))</code>, a nie <code>s == odwroc(s)</code>?', 'Why does <code>czyPalindrom</code> compare <code>s.equals(odwroc(s))</code> rather than <code>s == odwroc(s)</code>?'), [T('== porównuje referencje – odwrócony napis to nowy obiekt', '== compares references – the reversed string is a new object'), T('== nie działa dla napisów', '== does not work for strings'), T('equals jest szybsze', 'equals is faster'), T('bez znaczenia', 'it does not matter')], T('<code>reverse().toString()</code> tworzy nowy obiekt <code>String</code>. Z <code>==</code> wynik byłby zawsze <code>false</code>.', '<code>reverse().toString()</code> creates a new <code>String</code> object. With <code>==</code> the result would always be <code>false</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
const CZT = (tests, o) => JT('napisy', 'CezarTest', tests, o);
const LIT = (tests, o) => JT('napisy', 'LiteryTest', tests, o);
const PAT = (tests, o) => JT('napisy', 'PalindromTest', tests, o);
MORE('napisy', 0, [
  TESTS(1, T('Napisz test <code>szyfruj</code>: „kot” przesunięty o 1 to „lpu”.', 'Write a test of <code>szyfruj</code>: “kot” shifted by 1 is “lpu”.'), { 'Cezar.java': CEZAR }, 'CezarTest.java', CZT([['szyfruj_kot1', '']]),
    CZT([['szyfruj_kot1', 'assertEquals("lpu", Cezar.szyfruj("kot", 1));']]),
    [[T('przesunięcie o 1 za duże', 'the shift 1 too big'), "sb.append((char) ('a' + (c - 'a' + k) % 26));", "sb.append((char) ('a' + (c - 'a' + k + 1) % 26));"], [T('małe litery bez zmian', 'lowercase letters unchanged'), "sb.append((char) ('a' + (c - 'a' + k) % 26));", 'sb.append(c);']],
    T('<code>assertEquals("lpu", Cezar.szyfruj("kot", 1));</code>', '<code>assertEquals("lpu", Cezar.szyfruj("kot", 1));</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Cezar</code> metodę <code>public static int przesuniecie(char jawna, char zaszyfrowana)</code> – o ile przesunięto małą literę (0–25).', 'The tests are ready. Add <code>public static int przesuniecie(char jawna, char zaszyfrowana)</code> to the <code>Cezar</code> class – by how much a lowercase letter was shifted (0–25).'), { 'CezarTest.java': CZT([['przesuniecie_aD', "assertEquals(3, Cezar.przesuniecie('a', 'd'));"], ['przesuniecie_xA', "assertEquals(3, Cezar.przesuniecie('x', 'a'));"], ['przesuniecie_kK', "assertEquals(0, Cezar.przesuniecie('k', 'k'));"], ['przesuniecie_zgodneZSzyfruj', 'for (int k = 0; k < 26; k++) {\n    char s = Cezar.szyfruj("m", k).charAt(0);\n    assertEquals(k, Cezar.przesuniecie(\'m\', s), "k = " + k);\n}']]) }, 'Cezar.java', CEZAR.replace('    public static String odszyfruj', '    // TODO: public static int przesuniecie(char jawna, char zaszyfrowana)\n\n    public static String odszyfruj'), CEZAR.replace('    public static String odszyfruj', '    public static int przesuniecie(char jawna, char zaszyfrowana) {\n        return (zaszyfrowana - jawna + 26) % 26;\n    }\n\n    public static String odszyfruj'), T('Różnica znaków, a dla zawinięcia (x → a) dodaj 26 przed <code>% 26</code>: <code>(zaszyfrowana - jawna + 26) % 26</code>.', 'The difference of characters, and for wrapping (x → a) add 26 before <code>% 26</code>: <code>(zaszyfrowana - jawna + 26) % 26</code>.')),
]);
MORE('napisy', 1, [
  TESTS(1, T('Napisz testy <code>samogloski</code>: pusty napis → 0 i „xyz” → 1 (y to samogłoska).', 'Write tests of <code>samogloski</code>: an empty string → 0 and “xyz” → 1 (y is a vowel).'), { 'Litery.java': LITERY }, 'LiteryTest.java', LIT([['samogloski_pusty', ''], ['samogloski_xyz', '']]),
    LIT([['samogloski_pusty', 'assertEquals(0, Litery.samogloski(""));'], ['samogloski_xyz', 'assertEquals(1, Litery.samogloski("xyz"));']]),
    [[T('licznik od 1', 'the counter from 1'), 'int ile = 0;', 'int ile = 1;'], [T('bez y', 'without y'), '"aeiouyąęó"', '"aeiouąęó"']],
    T('Pusty napis wykryje zły start licznika, „xyz” – brak litery y na liście.', 'An empty string catches a wrong counter start, “xyz” – a missing y in the list.'), { min: 2 }),
  TESTS(3, T('Napisz testy <code>bezDuplikatow</code>, które wykryją wersję zostawiającą <b>ostatnie</b> wystąpienie: „abca” → „abc” oraz pusty napis → „”.', 'Write tests of <code>bezDuplikatow</code> that catch a version keeping the <b>last</b> occurrence: “abca” → “abc” and an empty string → “”.'), { 'Litery.java': LITERY }, 'LiteryTest.java', LIT([['bezDuplikatow_kolejnosc', ''], ['bezDuplikatow_pusty', '']]),
    LIT([['bezDuplikatow_kolejnosc', 'assertEquals("abc", Litery.bezDuplikatow("abca"));'], ['bezDuplikatow_pusty', 'assertEquals("", Litery.bezDuplikatow(""));']]),
    [[T('zostawia ostatnie wystąpienie', 'keeps the last occurrence'), '            if (sb.indexOf(String.valueOf(c)) < 0) {\n                sb.append(c);\n            }', '            int p = sb.indexOf(String.valueOf(c));\n            if (p >= 0) {\n                sb.deleteCharAt(p);\n            }\n            sb.append(c);'], [T('pusty daje spację', 'empty gives a space'), '        return sb.toString();\n    }\n}', '        return sb.length() == 0 ? " " : sb.toString();\n    }\n}']],
    T('Napis, w którym powtórzony znak jest na początku i na końcu, np. „abca”.', 'A string where the repeated character is at the start and at the end, e.g. “abca”.'), { min: 2 }),
]);
MORE('napisy', 2, [
  TESTS(2, T('Napisz testy <code>odwroc</code>: „ab c” → „c ba” i „ x” (spacja na początku) → „x ”.', 'Write tests of <code>odwroc</code>: “ab c” → “c ba” and “ x” (a leading space) → “x ”.'), { 'Palindrom.java': PALI }, 'PalindromTest.java', PAT([['odwroc_zeSpacja', ''], ['odwroc_spacjaNaPoczatku', '']]),
    PAT([['odwroc_zeSpacja', 'assertEquals("c ba", Palindrom.odwroc("ab c"));'], ['odwroc_spacjaNaPoczatku', 'assertEquals("x ", Palindrom.odwroc(" x"));']]),
    [[T('nie odwraca', 'does not reverse'), 'return new StringBuilder(tekst).reverse().toString();', 'return tekst;'], [T('obcina spacje', 'trims spaces'), 'return new StringBuilder(tekst).reverse().toString();', 'return new StringBuilder(tekst.trim()).reverse().toString();']],
    T('Spacje na krańcu wykryją <code>trim()</code>, który „zjada” znaki.', 'Spaces at the edge catch <code>trim()</code>, which “eats” characters.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Palindrom</code> metodę <code>public static boolean czyAnagram(String a, String b)</code> – te same litery w innej kolejności (bez spacji, bez rozróżniania wielkości).', 'The tests are ready. Add <code>public static boolean czyAnagram(String a, String b)</code> to the <code>Palindrom</code> class – the same letters in a different order (no spaces, case-insensitive).'), { 'PalindromTest.java': PAT([['anagram_kotTok', 'assertTrue(Palindrom.czyAnagram("kot", "tok"));'], ['anagram_wielkoscISpacje', 'assertTrue(Palindrom.czyAnagram("Ala ma", "maaal"));'], ['anagram_innaLiczba', 'assertFalse(Palindrom.czyAnagram("kot", "kott"));'], ['anagram_inneLitery', 'assertFalse(Palindrom.czyAnagram("kot", "kos"));']]) }, 'Palindrom.java', PK('napisy', PALI.slice(PALI.indexOf('public class')).trimEnd().replace(/\n}$/, '\n\n    // TODO: public static boolean czyAnagram(String a, String b)\n}'), { imports: ['java.util.Arrays'] }), PK('napisy', PALI.slice(PALI.indexOf('public class')).trimEnd().replace(/\n}$/, '\n\n    public static boolean czyAnagram(String a, String b) {\n        char[] x = a.toLowerCase().replace(" ", "").toCharArray();\n        char[] y = b.toLowerCase().replace(" ", "").toCharArray();\n        Arrays.sort(x);\n        Arrays.sort(y);\n        return Arrays.equals(x, y);\n    }\n}')), T('Usuń spacje i zmień na małe litery, zamień na <code>char[]</code>, posortuj <code>Arrays.sort</code> i porównaj <code>Arrays.equals</code>.', 'Remove spaces and lowercase, turn into <code>char[]</code>, sort with <code>Arrays.sort</code> and compare with <code>Arrays.equals</code>.')),
]);
