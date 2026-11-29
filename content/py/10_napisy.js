// Dział 10: Testowanie metod operujących na ciągach znaków
const CEZAR = c`ALFABET = 'abcdefghijklmnopqrstuvwxyz'


def szyfruj(tekst, klucz=3):
    wynik = ''
    for znak in tekst:
        if znak.lower() in ALFABET:
            i = (ALFABET.index(znak.lower()) + klucz) % 26
            nowy = ALFABET[i]
            wynik += nowy.upper() if znak.isupper() else nowy
        else:
            wynik += znak
    return wynik


def odszyfruj(tekst, klucz=3):
    return szyfruj(tekst, -klucz)
`;
const ZNAKI = c`SAMOGLOSKI = 'aąeęiouóy'


def policz_samogloski(tekst):
    return sum(1 for z in tekst.lower() if z in SAMOGLOSKI)


def usun_duplikaty_znakow(tekst):
    wynik = ''
    for z in tekst:
        if z not in wynik:
            wynik += z
    return wynik
`;
const PALI = c`def odwroc(tekst):
    return tekst[::-1]


def czy_palindrom(tekst):
    oczyszczony = ''.join(z.lower() for z in tekst if z.isalnum())
    return oczyszczony == oczyszczony[::-1]
`;
const NT = (imp, cls, tests, o) => UT(imp, cls, tests, o);

CH({
  id: 'napisy',
  icon: { strazak: '📻', fotograf: '🏷️', nauczyciel: '🔤' },
  name: { neutral: T('Ciągi znaków (napisy)', 'Strings'), strazak: T('Szyfrowana łączność radiowa', 'Encrypted radio messages'), fotograf: T('Podpisy i opisy zdjęć', 'Photo captions and labels'), nauczyciel: T('Dyktando i szyfry', 'Dictation and ciphers') },
  topic: T('szyfr Cezara, zliczanie samogłosek, usuwanie duplikatów znaków, odwracanie tekstu, palindromy', 'the Caesar cipher, counting vowels, removing duplicate characters, reversing text, palindromes'),
  outcomes: T('Testuje metody przetwarzające napisy: przypadki typowe, puste napisy, wielkość liter, polskie znaki, znaki niebędące literami i zawijanie alfabetu.', 'Tests string-processing methods: typical cases, empty strings, letter case, Polish letters, non-letters and wrapping the alphabet.'),
  lessons: [
    {
      id: 'py-cezar', title: T('Szyfr Cezara', 'The Caesar cipher'),
      theory: T(`<p>Szyfr Cezara przesuwa każdą literę o <b>klucz</b> pozycji w alfabecie: przy kluczu 3 <code>a → d</code>, <code>b → e</code>… a na końcu alfabetu „zawija”: <code>x → a</code>, <code>y → b</code>, <code>z → c</code>. Przypadki testowe:</p>
${TABLE(['przypadek', 'przykład (klucz 3)'], [
  ['typowy', '<code>"abc"</code> → <code>"def"</code>'],
  ['zawijanie alfabetu', '<code>"xyz"</code> → <code>"abc"</code>'],
  ['wielkie litery zostają wielkie', '<code>"Kapi"</code> → <code>"Ndsl"</code>'],
  ['spacje, cyfry, znaki przestankowe bez zmian', '<code>"a b!"</code> → <code>"d e!"</code>'],
  ['pusty napis', '<code>""</code> → <code>""</code>'],
  ['inny klucz / klucz 0', '<code>szyfruj("abc", 1) == "bcd"</code>, klucz 0 nic nie zmienia'],
  ['odszyfrowanie odwraca szyfrowanie', '<code>odszyfruj(szyfruj(t)) == t</code>'],
])}
${PRE(CEZAR)}
${TIP('Ostatni przypadek to <b>test właściwości</b> („w obie strony”, ang. round-trip) – bardzo silny, bo sprawdza dwie funkcje naraz dla dowolnego tekstu.')}`,
      `<p>The Caesar cipher shifts every letter by <b>key</b> positions in the alphabet: with key 3 <code>a → d</code>, <code>b → e</code>… and at the end of the alphabet it “wraps around”: <code>x → a</code>, <code>y → b</code>, <code>z → c</code>. Test cases:</p>
${TABLE(['case', 'example (key 3)'], [
  ['typical', '<code>"abc"</code> → <code>"def"</code>'],
  ['wrapping the alphabet', '<code>"xyz"</code> → <code>"abc"</code>'],
  ['upper-case letters stay upper-case', '<code>"Kapi"</code> → <code>"Ndsl"</code>'],
  ['spaces, digits, punctuation unchanged', '<code>"a b!"</code> → <code>"d e!"</code>'],
  ['empty string', '<code>""</code> → <code>""</code>'],
  ['another key / key 0', '<code>szyfruj("abc", 1) == "bcd"</code>, key 0 changes nothing'],
  ['decrypting undoes encrypting', '<code>odszyfruj(szyfruj(t)) == t</code>'],
])}
${PRE(CEZAR)}
${TIP('The last case is a <b>property test</b> (a round-trip) – very strong, because it checks two functions at once for any text.')}`),
      ex: [
        EX({ 'cezar.py': CEZAR, 'test_cezar.py': NT('from cezar import szyfruj, odszyfruj', 'TestCezar', [['test_typowy', "self.assertEqual(szyfruj('abc'), 'def')"], ['test_zawijanie', "self.assertEqual(szyfruj('xyz'), 'abc')"], ['test_wielkie_litery', "self.assertEqual(szyfruj('Kapi'), 'Ndsl')"], ['test_inne_znaki_bez_zmian', "self.assertEqual(szyfruj('a b!'), 'd e!')"], ['test_w_obie_strony', "tekst = 'Kapibara lubi pomarańcze!'\nself.assertEqual(odszyfruj(szyfruj(tekst)), tekst)"]]) }, T('Typowy, zawijanie, wielkie litery, inne znaki i test w obie strony.', 'Typical, wrapping, upper case, other characters and the round-trip test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Szyfr Cezara z kluczem 3: co da <code>szyfruj("z")</code>?', 'Caesar cipher with key 3: what does <code>szyfruj("z")</code> give?'), ['c', 'z', 'w', '}'], T('z → (25 + 3) % 26 = 2 → „c”. Alfabet się zawija.', 'z → (25 + 3) % 26 = 2 → “c”. The alphabet wraps around.')),
        FILL(1, T('Uzupełnij oczekiwane szyfrogramy (klucz 3).', 'Complete the expected ciphertexts (key 3).'), { 'cezar.py': CEZAR, 'test_cezar.py': NT('from cezar import szyfruj', 'TestCezar', [['test_kot', "self.assertEqual(szyfruj('kot'), '___')"], ['test_zawijanie', "self.assertEqual(szyfruj('xy'), '___')"]]) }, ['nrw', 'ab'], T('k→n, o→r, t→w; x→a, y→b.', 'k→n, o→r, t→w; x→a, y→b.')),
        RES(1, { 'cezar.py': CEZAR, 'test_cezar.py': NT('from cezar import szyfruj', 'TestCezar', [['test_a', "self.assertEqual(szyfruj('ala'), 'dod')"], ['test_b', "self.assertEqual(szyfruj('Ala'), 'dod')"], ['test_c', "self.assertEqual(szyfruj(''), '')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Wielka litera zostaje wielka: „Ala” → „Dod”, nie „dod”.', 'An upper-case letter stays upper-case: “Ala” → “Dod”, not “dod”.')),
        QZ(1, T('Który przypadek testuje <b>zawijanie</b> alfabetu?', 'Which case tests <b>wrapping</b> the alphabet?'), ['szyfruj("xyz") == "abc"', 'szyfruj("abc") == "def"', 'szyfruj("") == ""', 'szyfruj("a!") == "d!"'], T('Litery z końca alfabetu muszą przejść na początek.', 'Letters at the end of the alphabet must move to the beginning.')),
        BUG(1, { 'cezar.py': CEZAR, 'test_cezar.py': NT('from cezar import szyfruj', 'TestCezar', [['test_spacja', "self.assertEqual(szyfruj('a b'), 'ded')"]]) }, "'ded'", "        self.assertEqual(szyfruj('a b'), 'd e')", T('Spacja nie jest szyfrowana – „a b” → „d e”.', 'The space is not encrypted – “a b” → “d e”.'), { noerr: true }),
        WHICH(2, { 'cezar.py': CEZAR.replace(' % 26', ''), 'test_cezar.py': NT('from cezar import szyfruj', 'TestCezar', [['test_abc', "self.assertEqual(szyfruj('abc'), 'def')"], ['test_xyz', "self.assertEqual(szyfruj('xyz'), 'abc')"], ['test_kapi', "self.assertEqual(szyfruj('kapi'), 'ndsl')"]]) }, ['test_xyz', 'test_abc', 'test_kapi', '—'], T('Bez <code>% 26</code> indeks dla x, y, z wychodzi poza alfabet (<code>IndexError</code>) – tylko test zawijania to wykrywa.', 'Without <code>% 26</code> the index for x, y, z goes past the alphabet (<code>IndexError</code>) – only the wrapping test catches it.')),
        QZ(2, T('Dlaczego test <code>odszyfruj(szyfruj(t)) == t</code> jest tak przydatny?', 'Why is the test <code>odszyfruj(szyfruj(t)) == t</code> so useful?'), [T('Sprawdza obie funkcje naraz i działa dla dowolnego tekstu – nie trzeba liczyć szyfrogramu ręcznie', 'It checks both functions at once and works for any text – no need to compute the ciphertext by hand'), T('Bo zastępuje wszystkie inne testy', 'Because it replaces all other tests'), T('Bo szyfruj() zwraca zawsze to samo', 'Because szyfruj() always returns the same'), T('Nie jest przydatny', 'It is not useful')], T('Uwaga: przejdzie też, gdy obie funkcje NIC nie robią! Dlatego łączymy go z testami konkretnych wyników.', 'Note: it also passes when both functions do NOTHING! That is why we combine it with tests of concrete results.')),
        FILL(2, T('Uzupełnij test „w obie strony” z kluczem 7.', 'Complete the round-trip test with key 7.'), { 'cezar.py': CEZAR, 'test_cezar.py': NT('from cezar import szyfruj, odszyfruj', 'TestCezar', [['test_w_obie_strony', "tekst = 'Strażak Kapi gasi pożar!'\nself.assertEqual(___(szyfruj(tekst, 7), 7), ___)"]]) }, ['odszyfruj', 'tekst'], T('<code>odszyfruj(szyfruj(tekst, 7), 7) == tekst</code>.', '<code>odszyfruj(szyfruj(tekst, 7), 7) == tekst</code>.')),
        TESTS(2, T('Napisz testy funkcji <code>szyfruj</code>: typowy, zawijanie, wielkie litery i znaki niebędące literami.', 'Write tests of <code>szyfruj</code>: typical, wrapping, upper case and non-letters.'),
          { 'cezar.py': CEZAR }, 'test_cezar.py', 'import unittest\nfrom cezar import szyfruj\n',
          NT('from cezar import szyfruj', 'TestSzyfruj', [['test_typowy', "self.assertEqual(szyfruj('abc'), 'def')"], ['test_zawijanie', "self.assertEqual(szyfruj('xyz'), 'abc')"], ['test_wielkie', "self.assertEqual(szyfruj('Kapi'), 'Ndsl')"], ['test_inne_znaki', "self.assertEqual(szyfruj('a b, 7!'), 'd e, 7!')"]], { main: false }),
          [[T('bez zawijania', 'no wrapping'), ' % 26', ''], [T('gubi wielkie litery', 'loses upper case'), "nowy.upper() if znak.isupper() else nowy", 'nowy'], [T('usuwa inne znaki', 'drops other characters'), '        else:\n            wynik += znak\n', ''], [T('klucz o 1 za duży', 'key one too big'), '+ klucz) % 26', '+ klucz + 1) % 26']],
          T('Cztery przypadki z tabeli w teorii.', 'Four cases from the table in the theory.'), { min: 4 }),
        TESTS(2, T('Napisz testy <code>odszyfruj</code>: konkretny przypadek (np. „def” → „abc”) i test w obie strony dla zdania z wielkimi literami i znakami przestankowymi.', 'Write tests of <code>odszyfruj</code>: a concrete case (e.g. “def” → “abc”) and a round-trip test for a sentence with capitals and punctuation.'),
          { 'cezar.py': CEZAR }, 'test_cezar.py', 'import unittest\nfrom cezar import szyfruj, odszyfruj\n',
          NT('from cezar import szyfruj, odszyfruj', 'TestOdszyfruj', [['test_konkretny', "self.assertEqual(odszyfruj('def'), 'abc')"], ['test_zawijanie_wstecz', "self.assertEqual(odszyfruj('abc'), 'xyz')"], ['test_w_obie_strony', "t = 'Ala ma kota, a Kapi pomarańcze!'\nself.assertEqual(odszyfruj(szyfruj(t)), t)"]], { main: false }),
          [[T('odszyfruj szyfruje (ten sam kierunek)', 'odszyfruj encrypts (same direction)'), 'return szyfruj(tekst, -klucz)', 'return szyfruj(tekst, klucz)'], [T('odszyfruj nic nie robi', 'odszyfruj does nothing'), 'return szyfruj(tekst, -klucz)', 'return tekst'], [T('zły klucz odszyfrowania', 'wrong decryption key'), 'return szyfruj(tekst, -klucz)', 'return szyfruj(tekst, -klucz + 1)']],
          T('Konkretny wynik (np. „def” → „abc”) i zawijanie wstecz: „abc” → „xyz”.', 'A concrete result (e.g. “def” → “abc”) and wrapping backwards: “abc” → “xyz”.'), { min: 2 }),
        QZ(3, T('Funkcja <code>szyfruj</code> zawiera błąd: zamiast przesuwać litery, zwraca tekst bez zmian. Które testy to wykryją?', '<code>szyfruj</code> has a bug: instead of shifting letters it returns the text unchanged. Which tests catch it?'), [T('Testy konkretnych wyników, np. szyfruj("abc") == "def"', 'Tests of concrete results, e.g. szyfruj("abc") == "def"'), T('Tylko test w obie strony', 'Only the round-trip test'), T('Tylko test pustego napisu', 'Only the empty-string test'), T('Żaden', 'None')], T('Test w obie strony przejdzie (tożsamość w obie strony to tożsamość), pusty napis też – potrzebny konkretny szyfrogram.', 'The round-trip passes (identity both ways is identity), the empty string too – you need a concrete ciphertext.')),
        RES(3, { 'cezar.py': CEZAR, 'test_cezar.py': NT('from cezar import szyfruj', 'TestCezar', [['test_klucz_26', "self.assertEqual(szyfruj('kapi', 26), 'kapi')"], ['test_klucz_ujemny', "self.assertEqual(szyfruj('abc', -1), 'zab')"], ['test_polskie_litery', "self.assertEqual(szyfruj('ą'), 'd')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('Klucz 26 to pełny obrót, −1 cofa (a → z). „ą” nie jest w ALFABET, więc zostaje bez zmian – test oczekujący „d” jest czerwony.', 'Key 26 is a full turn, −1 goes back (a → z). “ą” is not in ALFABET, so it stays unchanged – the test expecting “d” is red.')),
        IMPL(3, T('Testy opisują funkcję <code>szyfruj_atbasz(tekst)</code>: a↔z, b↔y, c↔x…, wielkość liter zachowana, inne znaki bez zmian. Napisz ją.', 'The tests describe <code>szyfruj_atbasz(tekst)</code>: a↔z, b↔y, c↔x…, case kept, other characters unchanged. Write it.'),
          { 'test_atbasz.py': NT('from atbasz import szyfruj_atbasz', 'TestAtbasz', [['test_abc', "self.assertEqual(szyfruj_atbasz('abc'), 'zyx')"], ['test_wielkie', "self.assertEqual(szyfruj_atbasz('Kapi'), 'Pzkr')"], ['test_inne', "self.assertEqual(szyfruj_atbasz('a-b 1'), 'z-y 1')"], ['test_dwa_razy', "self.assertEqual(szyfruj_atbasz(szyfruj_atbasz('Kapibara!')), 'Kapibara!')"]]) }, 'atbasz.py', 'def szyfruj_atbasz(tekst):\n    return tekst\n', "ALFABET = 'abcdefghijklmnopqrstuvwxyz'\n\n\ndef szyfruj_atbasz(tekst):\n    wynik = ''\n    for z in tekst:\n        if z.lower() in ALFABET:\n            nowy = ALFABET[25 - ALFABET.index(z.lower())]\n            wynik += nowy.upper() if z.isupper() else nowy\n        else:\n            wynik += z\n    return wynik\n",
          T('Litera o indeksie i → litera o indeksie 25 − i.', 'The letter at index i → the letter at index 25 − i.')),
      ],
    },
    {
      id: 'py-samogloski', title: T('Samogłoski i duplikaty znaków', 'Vowels and duplicate characters'),
      theory: T(`<p>Funkcje „liczące” coś w napisie testujemy na napisach dobranych tak, żeby sprawdzić <b>każdą regułę</b>:</p>
${TABLE(['reguła', 'przypadek testowy'], [
  ['zwykłe samogłoski', '<code>"kapibara"</code> → 4'],
  ['wielkie litery też się liczą', '<code>"ALA"</code> → 2'],
  ['polskie samogłoski <code>ą ę ó</code> i <code>y</code>', '<code>"żółw ęą"</code> → 3'],
  ['brak samogłosek', '<code>"brr"</code> → 0'],
  ['pusty napis', '<code>""</code> → 0'],
])}
${PRE(ZNAKI)}
<p><code>usun_duplikaty_znakow</code> zostawia <b>pierwsze</b> wystąpienie każdego znaku: <code>"kapibara"</code> → <code>"kapibr"</code>. Ważne pytania do specyfikacji: czy „A” i „a” to ten sam znak? Czy spacje też są usuwane?</p>`,
      `<p>Functions that “count” something in a string are tested on strings chosen to check <b>every rule</b>:</p>
${TABLE(['rule', 'test case'], [
  ['ordinary vowels', '<code>"kapibara"</code> → 4'],
  ['upper-case letters count too', '<code>"ALA"</code> → 2'],
  ['Polish vowels <code>ą ę ó</code> and <code>y</code>', '<code>"żółw ęą"</code> → 3'],
  ['no vowels', '<code>"brr"</code> → 0'],
  ['empty string', '<code>""</code> → 0'],
])}
${PRE(ZNAKI)}
<p><code>usun_duplikaty_znakow</code> keeps the <b>first</b> occurrence of each character: <code>"kapibara"</code> → <code>"kapibr"</code>. Important questions for the spec: are “A” and “a” the same character? Are spaces removed too?</p>`),
      ex: [
        EX({ 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import policz_samogloski, usun_duplikaty_znakow', 'TestZnaki', [['test_kapibara', "self.assertEqual(policz_samogloski('kapibara'), 4)"], ['test_wielkie', "self.assertEqual(policz_samogloski('ALA'), 2)"], ['test_polskie', "self.assertEqual(policz_samogloski('żółw ęą'), 3)"], ['test_bez_samoglosek', "self.assertEqual(policz_samogloski('brr'), 0)"], ['test_duplikaty', "self.assertEqual(usun_duplikaty_znakow('kapibara'), 'kapibr')"]]) }, T('Każda reguła z tabeli ma swój test.', 'Every rule from the table has its own test.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile samogłosek (wg funkcji z teorii) ma słowo „Strażak”?', 'How many vowels (by the theory’s function) does “Strażak” have?'), ['2', '1', '3', '7'], T('a, a – dwie.', 'a, a – two.')),
        FILL(1, T('Uzupełnij oczekiwane liczby samogłosek.', 'Complete the expected vowel counts.'), { 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_pomarancza', "self.assertEqual(policz_samogloski('pomarańcza'), ___)"], ['test_pusty', "self.assertEqual(policz_samogloski(''), ___)"]]) }, ['4', '0'], T('o, a, a, a – 4; pusty napis – 0.', 'o, a, a, a – 4; empty string – 0.')),
        RES(1, { 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import usun_duplikaty_znakow', 'TestDuplikaty', [['test_a', "self.assertEqual(usun_duplikaty_znakow('aaa'), 'a')"], ['test_b', "self.assertEqual(usun_duplikaty_znakow('abba'), 'ab')"], ['test_c', "self.assertEqual(usun_duplikaty_znakow('Aa'), 'A')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('„A” i „a” to różne znaki – wynik to „Aa”.', '“A” and “a” are different characters – the result is “Aa”.')),
        QZ(1, T('Który napis sprawdza, czy funkcja liczy też <b>wielkie</b> samogłoski?', 'Which string checks that the function also counts <b>upper-case</b> vowels?'), ['"KAPI"', '"kapi"', '"brr"', '""'], T('W „KAPI” samogłoski są wielkie – funkcja bez <code>lower()</code> zwróci 0 zamiast 2.', 'In “KAPI” the vowels are upper-case – a function without <code>lower()</code> returns 0 instead of 2.')),
        BUG(1, { 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_samogloski', "self.assertEqual(policz_samogloski('kapibara'), 3)"]]) }, "'kapibara'), 3", "        self.assertEqual(policz_samogloski('kapibara'), 4)", T('k-<b>a</b>-p-<b>i</b>-b-<b>a</b>-r-<b>a</b>: 4 samogłoski.', 'k-<b>a</b>-p-<b>i</b>-b-<b>a</b>-r-<b>a</b>: 4 vowels.'), { noerr: true }),
        WHICH(2, { 'znaki.py': ZNAKI.replace("SAMOGLOSKI = 'aąeęiouóy'", "SAMOGLOSKI = 'aeiou'"), 'test_znaki.py': NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_ala', "self.assertEqual(policz_samogloski('ala'), 2)"], ['test_zolw', "self.assertEqual(policz_samogloski('żółw'), 1)"], ['test_ryba', "self.assertEqual(policz_samogloski('ryba'), 2)"]]) }, ['test_ryba, test_zolw', 'test_zolw', 'test_ryba', '—'], T('Brakuje „ó” i „y” – testy z polskimi samogłoskami (i z „y”) to wykrywają.', '“ó” and “y” are missing – the tests with Polish vowels (and with “y”) catch it.')),
        QZ(2, T('Specyfikacja nie mówi, czy „y” jest samogłoską. Co robisz jako tester?', 'The spec does not say whether “y” is a vowel. What do you do as a tester?'), [T('Pytam i dopisuję test, który utrwala ustaloną odpowiedź', 'I ask and add a test that fixes the agreed answer'), T('Pomijam ten przypadek', 'I skip this case'), T('Zakładam, że nie jest', 'I assume it is not'), T('Usuwam „y” z tekstu przed testem', 'I remove “y” from the text before the test')], T('Test, który opisuje ustalone zachowanie, chroni przed przypadkową zmianą w przyszłości.', 'A test describing the agreed behaviour protects against an accidental change in the future.')),
        FILL(2, T('Uzupełnij wynik usuwania duplikatów (zostaje pierwsze wystąpienie).', 'Complete the result of removing duplicates (the first occurrence stays).'), { 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import usun_duplikaty_znakow', 'TestDuplikaty', [['test_pomarancza', "self.assertEqual(usun_duplikaty_znakow('pomarańcza'), '___')"]]) }, ['pomarńcz'], T('p, o, m, a, r, ń, c, z – kolejne „a” są pomijane.', 'p, o, m, a, r, ń, c, z – the next “a”s are skipped.')),
        TESTS(2, T('Napisz testy <code>policz_samogloski</code>: zwykłe słowo, wielkie litery, polskie samogłoski, słowo bez samogłosek.', 'Write tests of <code>policz_samogloski</code>: an ordinary word, upper case, Polish vowels, a word without vowels.'),
          { 'znaki.py': ZNAKI }, 'test_znaki.py', 'import unittest\nfrom znaki import policz_samogloski\n',
          NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_zwykle', "self.assertEqual(policz_samogloski('kapibara'), 4)"], ['test_wielkie', "self.assertEqual(policz_samogloski('ALA'), 2)"], ['test_polskie', "self.assertEqual(policz_samogloski('żółw ęą'), 3)"], ['test_y', "self.assertEqual(policz_samogloski('ryby'), 2)"], ['test_brak', "self.assertEqual(policz_samogloski('brr'), 0)"]], { main: false }),
          [[T('nie liczy wielkich', 'does not count upper case'), 'tekst.lower()', 'tekst'], [T('bez polskich samogłosek', 'no Polish vowels'), "SAMOGLOSKI = 'aąeęiouóy'", "SAMOGLOSKI = 'aeiouy'"], [T('bez y', 'no y'), "SAMOGLOSKI = 'aąeęiouóy'", "SAMOGLOSKI = 'aąeęiouó'"], [T('liczy spółgłoski', 'counts consonants'), 'if z in SAMOGLOSKI', 'if z not in SAMOGLOSKI']],
          T('Pamiętaj o „y” i o polskich „ą ę ó”.', 'Remember “y” and the Polish “ą ę ó”.'), { min: 4 }),
        TESTS(2, T('Napisz testy <code>usun_duplikaty_znakow</code>: kolejność pierwszych wystąpień, wielkość liter („A” ≠ „a”) i pusty napis.', 'Write tests of <code>usun_duplikaty_znakow</code>: the order of first occurrences, letter case (“A” ≠ “a”) and an empty string.'),
          { 'znaki.py': ZNAKI }, 'test_znaki.py', 'import unittest\nfrom znaki import usun_duplikaty_znakow\n',
          NT('from znaki import usun_duplikaty_znakow', 'TestDuplikaty', [['test_kolejnosc', "self.assertEqual(usun_duplikaty_znakow('kapibara'), 'kapibr')"], ['test_wielkosc_liter', "self.assertEqual(usun_duplikaty_znakow('Aa'), 'Aa')"], ['test_pusty', "self.assertEqual(usun_duplikaty_znakow(''), '')"]], { main: false }),
          [[T('sortuje znaki', 'sorts the characters'), '    return wynik', "    return ''.join(sorted(wynik))"], [T('ignoruje wielkość liter', 'ignores case'), 'if z not in wynik:', 'if z.lower() not in wynik.lower():'], [T('zostawia ostatnie wystąpienia', 'keeps last occurrences'), '    for z in tekst:\n        if z not in wynik:\n            wynik += z\n    return wynik', '    for z in tekst[::-1]:\n        if z not in wynik:\n            wynik = z + wynik\n    return wynik']],
          T('„kapibara” → „kapibr” wykryje sortowanie i zmianę kolejności; „Aa” → „Aa” – mieszanie wielkości liter.', '“kapibara” → “kapibr” catches sorting and reordering; “Aa” → “Aa” – mixing case.'), { min: 3 }),
        QZ(3, T('<code>policz_samogloski("ÓWCA")</code> – czy wielkie „Ó” zostanie policzone?', '<code>policz_samogloski("ÓWCA")</code> – will the upper-case “Ó” be counted?'), [T('Tak – "Ó".lower() to "ó"', 'Yes – "Ó".lower() is "ó"'), T('Nie – lower() nie działa na polskich literach', 'No – lower() does not work on Polish letters'), T('Błąd UnicodeError', 'A UnicodeError'), T('Zależy od systemu', 'It depends on the system')], T('Python 3 obsługuje Unicode – polskie litery mają poprawne wielkie/małe odpowiedniki. Warto to jednak mieć w teście.', 'Python 3 handles Unicode – Polish letters have proper upper/lower forms. It is still worth having in a test.')),
        RES(3, { 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_owca', "self.assertEqual(policz_samogloski('ÓWCA'), 2)"], ['test_cyfry', "self.assertEqual(policz_samogloski('a1e2'), 2)"], ['test_e_z_kreska', "self.assertEqual(policz_samogloski('café'), 2)"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('„é” (z francuskim akcentem) nie jest na liście – policzone zostanie tylko „a”. Polskie „Ó” po lower() działa.', '“é” (with a French accent) is not on the list – only “a” is counted. The Polish “Ó” works after lower().')),
        BUG(3, { 'znaki.py': ZNAKI, 'test_znaki.py': NT('from znaki import usun_duplikaty_znakow', 'TestDuplikaty', [['test_zdanie', "self.assertEqual(usun_duplikaty_znakow('Ala ma'), 'Al m')"]]) }, "'Al m'", "        self.assertEqual(usun_duplikaty_znakow('Ala ma'), 'Ala m')", T('Autor testu założył, że „A” i „a” to ten sam znak. Funkcja rozróżnia wielkość liter: A, l, a, spacja, m → „Ala m”.', 'The test author assumed “A” and “a” are the same character. The function is case-sensitive: A, l, a, space, m → “Ala m”.'), { noerr: true }),
        IMPL(3, T('Testy opisują funkcję <code>najczestszy_znak(tekst)</code>: zwraca najczęstszą literę (bez spacji, bez rozróżniania wielkości liter); przy remisie – tę, która pojawiła się wcześniej; dla tekstu bez liter – <code>None</code>. Napisz ją.', 'The tests describe <code>najczestszy_znak(tekst)</code>: it returns the most frequent letter (no spaces, case-insensitive); on a tie – the one that appeared first; for text without letters – <code>None</code>. Write it.'),
          { 'test_znak.py': NT('from znak import najczestszy_znak', 'TestNajczestszy', [['test_kapibara', "self.assertEqual(najczestszy_znak('kapibara'), 'a')"], ['test_wielkosc', "self.assertEqual(najczestszy_znak('B b a'), 'b')"], ['test_remis', "self.assertEqual(najczestszy_znak('xyyx'), 'x')"], ['test_bez_liter', "self.assertIsNone(najczestszy_znak('12 !'))"]]) }, 'znak.py', 'def najczestszy_znak(tekst):\n    pass\n', "def najczestszy_znak(tekst):\n    litery = [z.lower() for z in tekst if z.isalpha()]\n    if not litery:\n        return None\n    return max(litery, key=litery.count)\n",
          T('Zbierz małe litery (<code>isalpha</code>), a potem <code>max(litery, key=litery.count)</code> – przy remisie <code>max</code> zwraca pierwszy element.', 'Collect lower-case letters (<code>isalpha</code>), then <code>max(litery, key=litery.count)</code> – on a tie <code>max</code> returns the first element.')),
      ],
    },
    {
      id: 'py-palindrom', title: T('Odwracanie tekstu i palindromy', 'Reversing text and palindromes'),
      theory: T(`<p>Palindrom czyta się tak samo od przodu i od tyłu: „kajak”, „Kobyła ma mały bok”. Funkcja z teorii <b>ignoruje wielkość liter, spacje i znaki przestankowe</b>. Przypadki testowe:</p>
${TABLE(['przypadek', 'oczekiwane'], [
  ['<code>"kajak"</code>', '<code>True</code>'],
  ['<code>"Kobyła ma mały bok"</code> (spacje, wielka litera, polskie znaki)', '<code>True</code>'],
  ['<code>"kapibara"</code>', '<code>False</code>'],
  ['<code>"ab"</code> / <code>"abca"</code> (prawie palindrom)', '<code>False</code>'],
  ['<code>"a"</code>, <code>""</code>', '<code>True</code> (z definicji)'],
  ['<code>"Kajak!"</code>', '<code>True</code>'],
])}
${PRE(PALI)}
${TIP('Testy „prawie palindromów” (różnica tylko w środku albo na jednym końcu) wykrywają błędy w pętlach porównujących znaki z dwóch stron.')}`,
      `<p>A palindrome reads the same forwards and backwards: “kajak”, “Kobyła ma mały bok”. The function from the theory <b>ignores letter case, spaces and punctuation</b>. Test cases:</p>
${TABLE(['case', 'expected'], [
  ['<code>"kajak"</code>', '<code>True</code>'],
  ['<code>"Kobyła ma mały bok"</code> (spaces, a capital, Polish letters)', '<code>True</code>'],
  ['<code>"kapibara"</code>', '<code>False</code>'],
  ['<code>"ab"</code> / <code>"abca"</code> (almost a palindrome)', '<code>False</code>'],
  ['<code>"a"</code>, <code>""</code>', '<code>True</code> (by definition)'],
  ['<code>"Kajak!"</code>', '<code>True</code>'],
])}
${PRE(PALI)}
${TIP('Tests with “almost palindromes” (differing only in the middle or at one end) catch bugs in loops comparing characters from both sides.')}`),
      ex: [
        EX({ 'teksty.py': PALI, 'test_teksty.py': NT('from teksty import czy_palindrom, odwroc', 'TestPalindrom', [['test_kajak', "self.assertTrue(czy_palindrom('kajak'))"], ['test_zdanie', "self.assertTrue(czy_palindrom('Kobyła ma mały bok'))"], ['test_nie_palindrom', "self.assertFalse(czy_palindrom('kapibara'))"], ['test_prawie_palindrom', "self.assertFalse(czy_palindrom('abca'))"], ['test_odwroc', "self.assertEqual(odwroc('Kapi'), 'ipaK')"]]) }, T('Palindromy, prawie palindrom i odwracanie.', 'Palindromes, an almost-palindrome and reversing.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Które słowo jest palindromem?', 'Which word is a palindrome?'), ['kajak', 'kapibara', 'strażak', 'aparat'], T('„kajak” od tyłu to też „kajak”.', '“kajak” backwards is also “kajak”.')),
        FILL(1, T('Uzupełnij asercje.', 'Complete the assertions.'), { 'teksty.py': PALI, 'test_teksty.py': NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_radar', "self.___(czy_palindrom('radar'))"], ['test_kot', "self.___(czy_palindrom('kot'))"]]) }, ['assertTrue', 'assertFalse'], T('radar – tak, kot – nie.', 'radar – yes, kot – no.')),
        RES(1, { 'teksty.py': PALI, 'test_teksty.py': NT('from teksty import odwroc', 'TestOdwroc', [['test_a', "self.assertEqual(odwroc('abc'), 'cba')"], ['test_b', "self.assertEqual(odwroc('Ala'), 'Ala')"], ['test_c', "self.assertEqual(odwroc(''), '')"]]) }, [[2, 1], [3, 0], [1, 2], [0, 3]], T('„Ala” od tyłu to „alA” – wielkość liter się nie zamienia.', '“Ala” backwards is “alA” – the case does not swap.')),
        QZ(1, T('Funkcja ignoruje wielkość liter i spacje. Czy „Kobyła ma mały bok” to palindrom?', 'The function ignores case and spaces. Is “Kobyła ma mały bok” a palindrome?'), [T('Tak', 'Yes'), T('Nie', 'No'), T('Tylko bez polskich liter', 'Only without Polish letters'), T('Błąd', 'An error')], T('„kobyłamamałybok” od tyłu jest taki sam.', '“kobyłamamałybok” is the same backwards.')),
        BUG(1, { 'teksty.py': PALI, 'test_teksty.py': NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_zdanie', "self.assertFalse(czy_palindrom('Kobyła ma mały bok'))"]]) }, 'assertFalse', "        self.assertTrue(czy_palindrom('Kobyła ma mały bok'))", T('Funkcja ignoruje spacje i wielkość liter, więc to palindrom – test musi użyć <code>assertTrue</code>.', 'The function ignores spaces and case, so it is a palindrome – the test must use <code>assertTrue</code>.'), { noerr: true }),
        WHICH(2, { 'teksty.py': PALI.replace("''.join(z.lower() for z in tekst if z.isalnum())", "tekst.lower()"), 'test_teksty.py': NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_kajak', "self.assertTrue(czy_palindrom('Kajak'))"], ['test_zdanie', "self.assertTrue(czy_palindrom('Kobyła ma mały bok'))"], ['test_wykrzyknik', "self.assertTrue(czy_palindrom('kajak!'))"]]) }, ['test_wykrzyknik, test_zdanie', 'test_zdanie', 'test_wykrzyknik', '—'], T('Bez usuwania spacji i znaków przestankowych zdanie i „kajak!” przestają być palindromami.', 'Without removing spaces and punctuation the sentence and “kajak!” stop being palindromes.')),
        QZ(2, T('Który przypadek najlepiej wykryje funkcję porównującą tylko PIERWSZY i OSTATNI znak?', 'Which case best catches a function comparing only the FIRST and LAST character?'), ['"abca"', '"kajak"', '"a"', '"ab"'], T('„abca” ma zgodne krańce (a…a), ale środek się różni – to nie palindrom.', '“abca” has matching ends (a…a) but the middle differs – not a palindrome.')),
        FILL(2, T('Uzupełnij test „prawie palindromu” – różnica tylko w środku.', 'Complete the “almost palindrome” test – a difference only in the middle.'), { 'teksty.py': PALI, 'test_teksty.py': NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_prawie', "self.___(czy_palindrom('kaj___k'))"]]) }, ['assertFalse', 'bcdefghijklmnoprstuwxyz'.split('')], T('Np. „kajbk” – wszystko się zgadza poza środkiem, więc nie jest palindromem.', 'E.g. “kajbk” – everything matches except the middle, so it is not a palindrome.'), { run: false }),
        TESTS(2, T('Napisz testy <code>czy_palindrom</code>: proste słowo, zdanie ze spacjami i wielką literą, nie-palindrom i „prawie palindrom”.', 'Write tests of <code>czy_palindrom</code>: a simple word, a sentence with spaces and a capital, a non-palindrome and an “almost palindrome”.'),
          { 'teksty.py': PALI }, 'test_teksty.py', 'import unittest\nfrom teksty import czy_palindrom\n',
          NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_slowo', "self.assertTrue(czy_palindrom('kajak'))"], ['test_zdanie', "self.assertTrue(czy_palindrom('Kobyła ma mały bok'))"], ['test_nie_palindrom', "self.assertFalse(czy_palindrom('kapibara'))"], ['test_prawie', "self.assertFalse(czy_palindrom('abca'))"]], { main: false }),
          [[T('nie ignoruje spacji', 'does not ignore spaces'), 'if z.isalnum()', ''], [T('nie ignoruje wielkości liter', 'does not ignore case'), 'z.lower() for z', 'z for z'], [T('porównuje tylko krańce', 'compares only the ends'), 'return oczyszczony == oczyszczony[::-1]', 'return oczyszczony[:1] == oczyszczony[-1:]'], [T('zawsze True', 'always True'), 'return oczyszczony == oczyszczony[::-1]', 'return True']],
          T('Zdanie „Kobyła ma mały bok” sprawdzi i spacje, i wielką literę; „abca” – porównywanie środka.', 'The sentence “Kobyła ma mały bok” checks spaces and the capital; “abca” – comparing the middle.'), { min: 4 }),
        TESTS(2, T('Napisz testy funkcji <code>odwroc</code>: zwykły napis, napis z polskimi znakami i spacjami oraz pusty napis.', 'Write tests of <code>odwroc</code>: an ordinary string, a string with Polish letters and spaces and an empty string.'),
          { 'teksty.py': PALI }, 'test_teksty.py', 'import unittest\nfrom teksty import odwroc\n',
          NT('from teksty import odwroc', 'TestOdwroc', [['test_zwykly', "self.assertEqual(odwroc('Kapi'), 'ipaK')"], ['test_polskie_i_spacje', "self.assertEqual(odwroc('żółw ma'), 'am włóż')"], ['test_pusty', "self.assertEqual(odwroc(''), '')"]], { main: false }),
          [[T('zamienia na małe litery', 'converts to lower case'), 'return tekst[::-1]', 'return tekst[::-1].lower()'], [T('usuwa spacje', 'removes spaces'), 'return tekst[::-1]', "return tekst[::-1].replace(' ', '')"], [T('gubi pierwszy znak', 'loses the first character'), 'return tekst[::-1]', 'return tekst[:0:-1]']],
          T('Wielka litera w słowie, spacja i polskie litery – każdy przypadek wykryje inny błąd.', 'A capital letter, a space and Polish letters – each case catches a different bug.'), { min: 3 }),
        QZ(3, T('Funkcja <code>czy_palindrom("")</code> zwraca <code>True</code>. Czy test powinien to sprawdzać?', '<code>czy_palindrom("")</code> returns <code>True</code>. Should a test check it?'), [T('Tak – przypadek szczególny; specyfikacja powinna go rozstrzygać, a test utrwalić', 'Yes – a special case; the spec should decide it and a test should lock it in'), T('Nie – pustych napisów się nie testuje', 'No – empty strings are not tested'), T('Nie – zawsze będzie błąd', 'No – it always errors'), T('Tylko w pytest', 'Only in pytest')], T('Puste dane wejściowe to klasyczny przypadek brzegowy dla napisów i list.', 'Empty input is a classic edge case for strings and lists.')),
        RES(3, { 'teksty.py': PALI, 'test_teksty.py': NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_liczba', "self.assertTrue(czy_palindrom('12321'))"], ['test_same_znaki', "self.assertTrue(czy_palindrom('!!!'))"], ['test_wielkie', "self.assertTrue(czy_palindrom('ABba'))"]]) }, [[3, 0], [2, 1], [1, 2], [0, 3]], T('Cyfry to znaki alfanumeryczne (12321 – palindrom). Po usunięciu „!!!” zostaje pusty napis – a pusty napis jest palindromem. ABba po lower() to abba.', 'Digits are alphanumeric (12321 – a palindrome). After removing “!!!” an empty string remains – and an empty string is a palindrome. ABba after lower() is abba.')),
        IMPL(3, T('Testy opisują funkcję <code>odwroc_slowa(zdanie)</code>: odwraca kolejność słów, a nie liter; wiele spacji traktuje jak jedną. Napisz ją.', 'The tests describe <code>odwroc_slowa(zdanie)</code>: it reverses the order of words, not letters; several spaces count as one. Write it.'),
          { 'test_slowa.py': NT('from slowa import odwroc_slowa', 'TestOdwrocSlowa', [['test_trzy', "self.assertEqual(odwroc_slowa('Kapi lubi pomarańcze'), 'pomarańcze lubi Kapi')"], ['test_jedno', "self.assertEqual(odwroc_slowa('Kapi'), 'Kapi')"], ['test_spacje', "self.assertEqual(odwroc_slowa('  ala   ma  kota '), 'kota ma ala')"], ['test_pusty', "self.assertEqual(odwroc_slowa(''), '')"]]) }, 'slowa.py', 'def odwroc_slowa(zdanie):\n    return zdanie[::-1]\n', "def odwroc_slowa(zdanie):\n    return ' '.join(zdanie.split()[::-1])\n",
          T('<code>split()</code> bez argumentu dzieli po dowolnej liczbie spacji; potem <code>[::-1]</code> i <code>" ".join</code>.', '<code>split()</code> with no argument splits on any number of spaces; then <code>[::-1]</code> and <code>" ".join</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('napisy', 0, [
  TESTS(1, T('Napisz test: <code>szyfruj(\'abc\', 1)</code> zwraca <code>\'bcd\'</code>.', 'Write a test: <code>szyfruj(\'abc\', 1)</code> returns <code>\'bcd\'</code>.'), { 'cezar.py': CEZAR }, 'test_cezar.py', NT('from cezar import szyfruj', 'TestCezar', [['test_abc_1', 'pass']], { main: false }),
    NT('from cezar import szyfruj', 'TestCezar', [['test_abc_1', "self.assertEqual(szyfruj('abc', 1), 'bcd')"]], { main: false }),
    [[T('przesuwa o 1 za dużo', 'shifts one too far'), '+ klucz) % 26', '+ klucz + 1) % 26'], [T('zwraca tekst bez zmian', 'returns the text unchanged'), '    return wynik', '    return tekst']],
    T('<code>self.assertEqual(szyfruj(\'abc\', 1), \'bcd\')</code>', '<code>self.assertEqual(szyfruj(\'abc\', 1), \'bcd\')</code>')),
  IMPL(2, T('Testy są gotowe. Dopisz w <code>cezar.py</code> funkcję <code>przesuniecie(jawny, zaszyfrowany)</code> – o ile (0–25) przesunięto małą literę.', 'The tests are ready. Add <code>przesuniecie(jawny, zaszyfrowany)</code> to <code>cezar.py</code> – by how much (0–25) a lowercase letter was shifted.'), { 'test_cezar.py': NT('from cezar import przesuniecie', 'TestPrzesuniecie', [['test_a_d', "self.assertEqual(przesuniecie('a', 'd'), 3)"], ['test_x_a', "self.assertEqual(przesuniecie('x', 'a'), 3)"], ['test_k_k', "self.assertEqual(przesuniecie('k', 'k'), 0)"]]) }, 'cezar.py', PYADD(CEZAR, '# TODO: def przesuniecie(jawny, zaszyfrowany):'), PYADD(CEZAR, 'def przesuniecie(jawny, zaszyfrowany):\n    return (ALFABET.index(zaszyfrowany) - ALFABET.index(jawny)) % 26'), T('Różnica pozycji w <code>ALFABET</code>; <code>% 26</code> w Pythonie zamienia ujemną różnicę (x → a) na dodatnią.', 'The difference of positions in <code>ALFABET</code>; in Python <code>% 26</code> turns a negative difference (x → a) into a positive one.')),
]);
MORE('napisy', 1, [
  TESTS(1, T('Napisz test: <code>policz_samogloski(\'Ola\')</code> zwraca 2 (wielka litera O też się liczy).', 'Write a test: <code>policz_samogloski(\'Ola\')</code> returns 2 (the capital O counts too).'), { 'znaki.py': ZNAKI }, 'test_znaki.py', NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_ola', 'pass']], { main: false }),
    NT('from znaki import policz_samogloski', 'TestSamogloski', [['test_ola', "self.assertEqual(policz_samogloski('Ola'), 2)"]], { main: false }),
    [[T('pomija wielkie litery', 'skips capital letters'), 'tekst.lower()', 'tekst'], [T('liczy podwójnie', 'counts twice'), 'sum(1 for', 'sum(2 for']],
    T('Wielka litera na początku wykryje brak <code>lower()</code>.', 'A capital letter at the start catches a missing <code>lower()</code>.')),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>znaki.py</code> funkcję <code>bez_samoglosek(tekst)</code> – usuwa samogłoski (małe i wielkie), resztę znaków zostawia.', 'The tests are ready. Add <code>bez_samoglosek(tekst)</code> to <code>znaki.py</code> – it removes vowels (lowercase and capital) and keeps the other characters.'), { 'test_znaki.py': NT('from znaki import bez_samoglosek', 'TestBez', [['test_kapibara', "self.assertEqual(bez_samoglosek('Kapibara'), 'Kpbr')"], ['test_wielkie', "self.assertEqual(bez_samoglosek('ALA ma kota!'), 'L m kt!')"], ['test_ogonki', "self.assertEqual(bez_samoglosek('Ąśę'), 'ś')"], ['test_pusty', "self.assertEqual(bez_samoglosek(''), '')"]]) }, 'znaki.py', PYADD(ZNAKI, '# TODO: def bez_samoglosek(tekst):'), PYADD(ZNAKI, "def bez_samoglosek(tekst):\n    return ''.join(z for z in tekst if z.lower() not in SAMOGLOSKI)"), T('Sprawdzaj <code>z.lower() not in SAMOGLOSKI</code>, ale zostawiaj oryginalny znak; złącz przez <code>\'\'.join(…)</code>.', 'Check <code>z.lower() not in SAMOGLOSKI</code>, but keep the original character; join with <code>\'\'.join(…)</code>.')),
]);
MORE('napisy', 2, [
  TESTS(2, T('Napisz testy <code>czy_palindrom</code>: „Kobyła ma mały bok” – <code>True</code>, „kot” – <code>False</code>.', 'Write <code>czy_palindrom</code> tests: “Kobyła ma mały bok” – <code>True</code>, “kot” – <code>False</code>.'), { 'teksty.py': PALI }, 'test_teksty.py', 'import unittest\nfrom teksty import czy_palindrom\n',
    NT('from teksty import czy_palindrom', 'TestPalindrom', [['test_kobyla', "self.assertTrue(czy_palindrom('Kobyła ma mały bok'))"], ['test_kot', "self.assertFalse(czy_palindrom('kot'))"]], { main: false }),
    [[T('rozróżnia wielkość liter', 'is case-sensitive'), 'z.lower() for z', 'z for z'], [T('nie pomija spacji', 'keeps spaces'), ' if z.isalnum())', ')'], [T('zawsze True', 'always True'), 'return oczyszczony == oczyszczony[::-1]', 'return True']],
    T('Zdanie z wielką literą i spacjami wykryje dwa błędy, a „kot” – stałe <code>True</code>.', 'A sentence with a capital letter and spaces catches two bugs, and “kot” – a constant <code>True</code>.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w <code>teksty.py</code> funkcję <code>czy_anagram(a, b)</code> – czy napisy mają te same litery w tych samych ilościach (bez względu na wielkość liter i spacje).', 'The tests are ready. Add <code>czy_anagram(a, b)</code> to <code>teksty.py</code> – whether the strings have the same letters in the same amounts (ignoring letter case and spaces).'), { 'test_teksty.py': NT('from teksty import czy_anagram', 'TestAnagram', [['test_kasa_saka', "self.assertTrue(czy_anagram('Kasa', 'saka'))"], ['test_spacje', "self.assertTrue(czy_anagram('ala ma', 'maala'))"], ['test_rozna_dlugosc', "self.assertFalse(czy_anagram('kot', 'kota'))"], ['test_inne_ilosci', "self.assertFalse(czy_anagram('ab', 'bb'))"]]) }, 'teksty.py', PYADD(PALI, '# TODO: def czy_anagram(a, b):'), PYADD(PALI, "def czy_anagram(a, b):\n    def litery(t):\n        return sorted(t.lower().replace(' ', ''))\n    return litery(a) == litery(b)"), T('Małe litery, bez spacji, <code>sorted(…)</code> – anagramy dają tę samą posortowaną listę.', 'Lowercase, no spaces, <code>sorted(…)</code> – anagrams give the same sorted list.')),
]);
