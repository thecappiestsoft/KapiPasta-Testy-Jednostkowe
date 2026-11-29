// Dział 8: Kolekcje i listy obiektów
const BIBL = NSC('Biblioteka', c`public class Katalog
{
    private readonly List<string> ksiazki = new List<string>();

    public int Liczba => ksiazki.Count;

    public void Dodaj(string tytul)
    {
        if (!ksiazki.Contains(tytul))
        {
            ksiazki.Add(tytul);
        }
    }

    public bool Usun(string tytul)
    {
        return ksiazki.Remove(tytul);
    }

    public List<string> Wszystkie()
    {
        return new List<string>(ksiazki);
    }

    public List<string> Alfabetycznie()
    {
        var kopia = new List<string>(ksiazki);
        kopia.Sort();
        return kopia;
    }

    public List<string> NaLitere(char litera)
    {
        return ksiazki.Where(k => k[0] == litera).ToList();
    }
}`);
const KLASA = NSC('Szkola', c`public class Uczen
{
    public string Imie { get; }
    public int Ocena { get; set; }

    public Uczen(string imie, int ocena)
    {
        Imie = imie;
        Ocena = ocena;
    }
}

public class Klasa
{
    private readonly List<Uczen> uczniowie = new List<Uczen>();

    public int Liczba => uczniowie.Count;

    public void Dodaj(Uczen u)
    {
        uczniowie.Add(u);
    }

    public bool Usun(string imie)
    {
        Uczen u = Znajdz(imie);
        if (u == null)
        {
            return false;
        }
        uczniowie.Remove(u);
        return true;
    }

    public Uczen Znajdz(string imie)
    {
        foreach (Uczen u in uczniowie)
        {
            if (u.Imie == imie)
            {
                return u;
            }
        }
        return null;
    }

    public List<string> Wyroznieni()
    {
        var wynik = new List<string>();
        foreach (Uczen u in uczniowie)
        {
            if (u.Ocena >= 5)
            {
                wynik.Add(u.Imie);
            }
        }
        return wynik;
    }
}`);
const SLOWA = NSC('Teksty', c`public static class Licznik
{
    public static Dictionary<string, int> Slowa(string tekst)
    {
        var wynik = new Dictionary<string, int>();
        foreach (string s in tekst.ToLower().Split(' ', StringSplitOptions.RemoveEmptyEntries))
        {
            if (wynik.ContainsKey(s))
            {
                wynik[s]++;
            }
            else
            {
                wynik[s] = 1;
            }
        }
        return wynik;
    }

    public static HashSet<char> Litery(string tekst)
    {
        var wynik = new HashSet<char>();
        foreach (char c in tekst)
        {
            if (char.IsLetter(c))
            {
                wynik.Add(char.ToLower(c));
            }
        }
        return wynik;
    }
}`);
const KT = (tests, o) => ({ 'Katalog.cs': BIBL, 'KatalogTests.cs': MST('Biblioteka', 'KatalogTests', tests, o) });
const KT_INIT = { fields: 'private Katalog katalog;', init: 'katalog = new Katalog();\nkatalog.Dodaj("Lalka");\nkatalog.Dodaj("Dziady");\nkatalog.Dodaj("Ferdydurke");' };
const KS_ = (tests, o) => ({ 'Klasa.cs': KLASA, 'KlasaTests.cs': MST('Szkola', 'KlasaTests', tests, o) });
const KS_INIT = { fields: 'private Klasa klasa;', init: 'klasa = new Klasa();\nklasa.Dodaj(new Uczen("Ala", 5));\nklasa.Dodaj(new Uczen("Bartek", 3));\nklasa.Dodaj(new Uczen("Celina", 6));' };
const LS = (tests, o) => ({ 'Licznik.cs': SLOWA, 'LicznikTests.cs': MST('Teksty', 'LicznikTests', tests, o) });

CH({
  id: 'kolekcje',
  icon: { strazak: '🧺', fotograf: '🖼️', nauczyciel: '📚' },
  name: { neutral: T('Kolekcje i listy obiektów', 'Collections and lists of objects'), strazak: T('Ewidencja sprzętu', 'Equipment register'), fotograf: T('Album i katalog zdjęć', 'Album and photo catalogue'), nauczyciel: T('Lista klasy', 'The class list') },
  topic: T('CollectionAssert.AreEqual / AreEquivalent / Contains, liczba elementów po dodaniu i usunięciu, listy obiektów, Dictionary, HashSet', 'CollectionAssert.AreEqual / AreEquivalent / Contains, element count after adding and removing, lists of objects, Dictionary, HashSet'),
  outcomes: T('Sprawdza zawartość, kolejność i liczność kolekcji oraz zmiany listy obiektów po dodaniu i usunięciu elementów.', 'Checks the contents, order and size of collections and changes to a list of objects after adding and removing elements.'),
  lessons: [
    {
      id: 'cs-listy', title: T('Zawartość list: CollectionAssert', 'List contents: CollectionAssert'),
      theory: T(`<p>Do sprawdzania kolekcji (tablic, list) służy klasa <code>CollectionAssert</code>:</p>
${TABLE(['asercja', 'przechodzi, gdy'], [
  ['<code>CollectionAssert.AreEqual(oczek, lista)</code>', 'te same elementy <b>w tej samej kolejności</b>'],
  ['<code>CollectionAssert.AreEquivalent(oczek, lista)</code>', 'te same elementy, <b>kolejność bez znaczenia</b>'],
  ['<code>CollectionAssert.Contains(lista, x)</code>', 'lista zawiera x'],
  ['<code>CollectionAssert.DoesNotContain(lista, x)</code>', 'listy nie zawiera x'],
  ['<code>Assert.AreEqual(3, lista.Count)</code>', 'lista ma 3 elementy'],
])}
${PRE(BIBL)}
${PRE(MST('Biblioteka', 'KatalogTests', [['Alfabetycznie_TrzyTytuly_PosortowaneRosnaco', 'CollectionAssert.AreEqual(new List<string> { "Dziady", "Ferdydurke", "Lalka" }, katalog.Alfabetycznie());'], ['Wszystkie_TrzyTytuly_KolejnoscDowolna', 'CollectionAssert.AreEquivalent(new[] { "Dziady", "Lalka", "Ferdydurke" }, katalog.Wszystkie());'], ['Dodaj_Duplikat_NieDodaje', 'katalog.Dodaj("Lalka");\nAssert.AreEqual(3, katalog.Liczba);']], KT_INIT))}
${TIP('<code>Assert.AreEqual(lista1, lista2)</code> porównuje, czy to ten sam obiekt – dwie różne listy z tą samą zawartością dadzą porażkę. Do zawartości zawsze <code>CollectionAssert</code>.')}`,
      `<p>To check collections (arrays, lists) use the <code>CollectionAssert</code> class:</p>
${TABLE(['assertion', 'passes when'], [
  ['<code>CollectionAssert.AreEqual(expected, list)</code>', 'the same elements <b>in the same order</b>'],
  ['<code>CollectionAssert.AreEquivalent(expected, list)</code>', 'the same elements, <b>order ignored</b>'],
  ['<code>CollectionAssert.Contains(list, x)</code>', 'the list contains x'],
  ['<code>CollectionAssert.DoesNotContain(list, x)</code>', 'the list does not contain x'],
  ['<code>Assert.AreEqual(3, list.Count)</code>', 'the list has 3 elements'],
])}
${PRE(BIBL)}
${PRE(MST('Biblioteka', 'KatalogTests', [['Alfabetycznie_TrzyTytuly_PosortowaneRosnaco', 'CollectionAssert.AreEqual(new List<string> { "Dziady", "Ferdydurke", "Lalka" }, katalog.Alfabetycznie());'], ['Wszystkie_TrzyTytuly_KolejnoscDowolna', 'CollectionAssert.AreEquivalent(new[] { "Dziady", "Lalka", "Ferdydurke" }, katalog.Wszystkie());'], ['Dodaj_Duplikat_NieDodaje', 'katalog.Dodaj("Lalka");\nAssert.AreEqual(3, katalog.Liczba);']], KT_INIT))}
${TIP('<code>Assert.AreEqual(list1, list2)</code> checks whether they are the same object – two different lists with the same contents fail. For contents always use <code>CollectionAssert</code>.')}`),
      ex: [
        EX(KT([['Alfabetycznie_TrzyTytuly_PosortowaneRosnaco', 'CollectionAssert.AreEqual(new List<string> { "Dziady", "Ferdydurke", "Lalka" }, katalog.Alfabetycznie());'], ['Wszystkie_TrzyTytuly_KolejnoscDowolna', 'CollectionAssert.AreEquivalent(new[] { "Dziady", "Lalka", "Ferdydurke" }, katalog.Wszystkie());'], ['NaLitere_D_ZawieraDziady', 'CollectionAssert.Contains(katalog.NaLitere(\'D\'), "Dziady");'], ['Dodaj_Duplikat_NieDodaje', 'katalog.Dodaj("Lalka");\nAssert.AreEqual(3, katalog.Liczba);']], KT_INIT), T('AreEqual pilnuje kolejności, AreEquivalent – tylko zawartości.', 'AreEqual guards the order, AreEquivalent – only the contents.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Która asercja sprawdza te same elementy <b>w tej samej kolejności</b>?', 'Which assertion checks the same elements <b>in the same order</b>?'), ['CollectionAssert.AreEqual', 'CollectionAssert.AreEquivalent', 'CollectionAssert.Contains', 'Assert.IsTrue'], T('AreEqual porównuje element po elemencie.', 'AreEqual compares element by element.')),
        QZ(1, T('Kiedy przechodzi <code>CollectionAssert.AreEquivalent(new[] { 1, 2, 3 }, new[] { 3, 1, 2 })</code>?', 'When does <code>CollectionAssert.AreEquivalent(new[] { 1, 2, 3 }, new[] { 3, 1, 2 })</code> pass?'), [T('zawsze – kolejność nie ma znaczenia', 'always – order does not matter'), T('nigdy – kolejność jest inna', 'never – the order differs'), T('tylko dla posortowanych', 'only for sorted ones'), T('to błąd kompilacji', 'it is a compile error')], T('AreEquivalent = te same elementy (z tymi samymi krotnościami) w dowolnej kolejności.', 'AreEquivalent = the same elements (with the same counts) in any order.')),
        QZ(1, T('Jak sprawdzić, że lista ma dokładnie 3 elementy?', 'How do you check that a list has exactly 3 elements?'), ['Assert.AreEqual(3, lista.Count);', 'Assert.IsTrue(lista);', 'CollectionAssert.Contains(lista, 3);', 'Assert.AreEqual(lista, 3);'], T('<code>Count</code> to liczba elementów listy.', '<code>Count</code> is the number of list elements.')),
        FILL(1, T('Uzupełnij asercję – lista ma zawierać „Dziady”.', 'Complete the assertion – the list must contain “Dziady”.'), KT([['Wszystkie_ZawieraDziady', 'CollectionAssert.___(katalog.Wszystkie(), "Dziady");']], KT_INIT), ['Contains'], T('<code>CollectionAssert.Contains(lista, element)</code>.', '<code>CollectionAssert.Contains(list, element)</code>.')),
        FILL(1, T('Uzupełnij asercję – usunięta książka nie może być na liście.', 'Complete the assertion – a removed book must not be on the list.'), KT([['Usun_Lalka_NieMaJejNaLiscie', 'katalog.Usun("Lalka");\nCollectionAssert.___(katalog.Wszystkie(), "Lalka");']], KT_INIT), ['DoesNotContain'], T('<code>DoesNotContain</code> – „nie zawiera”.', '<code>DoesNotContain</code> – “does not contain”.')),
        RES(2, KT([['Liczba_Trzy', 'Assert.AreEqual(3, katalog.Liczba);'], ['Alfabetycznie_Kolejnosc', 'CollectionAssert.AreEqual(new[] { "Lalka", "Dziady", "Ferdydurke" }, katalog.Alfabetycznie());'], ['Wszystkie_Zawartosc', 'CollectionAssert.AreEquivalent(new[] { "Ferdydurke", "Dziady", "Lalka" }, katalog.Wszystkie());'], ['NaLitere_F', 'CollectionAssert.AreEqual(new[] { "Ferdydurke" }, katalog.NaLitere(\'F\'));']], KT_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Alfabetycznie to D, F, L – lista w kolejności dodania jest zła dla <code>AreEqual</code>.', 'Alphabetically it is D, F, L – the list in insertion order is wrong for <code>AreEqual</code>.')),
        WHICH(2, KT([['Porownanie_AssertAreEqual', 'Assert.AreEqual(new List<string> { "Dziady" }, katalog.NaLitere(\'D\'));'], ['Porownanie_CollectionAssert', 'CollectionAssert.AreEqual(new List<string> { "Dziady" }, katalog.NaLitere(\'D\'));'], ['Porownanie_Count', 'Assert.AreEqual(1, katalog.NaLitere(\'D\').Count);']], KT_INIT), ['Porownanie_AssertAreEqual', '—', 'Porownanie_CollectionAssert', 'Porownanie_AssertAreEqual, Porownanie_Count'], T('<code>Assert.AreEqual</code> na dwóch listach porównuje referencje – to dwa różne obiekty.', '<code>Assert.AreEqual</code> on two lists compares references – they are two different objects.')),
        BUG(2, { 'Katalog.cs': BIBL.replace('        if (!ksiazki.Contains(tytul))', '        if (ksiazki.Contains(tytul))'), 'KatalogTests.cs': MST('Biblioteka', 'KatalogTests', [['Dodaj_Nowa_Liczba1', 'var katalog = new Katalog();\nkatalog.Dodaj("Lalka");\nAssert.AreEqual(1, katalog.Liczba);'], ['Dodaj_Duplikat_Liczba1', 'var katalog = new Katalog();\nkatalog.Dodaj("Lalka");\nkatalog.Dodaj("Lalka");\nAssert.AreEqual(1, katalog.Liczba);']]) }, 'if (ksiazki.Contains(tytul))', 'if (!ksiazki.Contains(tytul))', T('Dodajemy tylko tytuły, których <b>jeszcze nie ma</b> – brakuje negacji <code>!</code>.', 'We add only titles that are <b>not there yet</b> – the negation <code>!</code> is missing.'), { file: 'Katalog.cs', noerr: true }),
        TESTS(2, T('Napisz test metody <code>Alfabetycznie</code> sprawdzający całą listę w kolejności.', 'Write a test of <code>Alfabetycznie</code> checking the whole list in order.'),
          { 'Katalog.cs': BIBL }, 'KatalogTests.cs', MST('Biblioteka', 'KatalogTests', [['Alfabetycznie_Test', '']], KT_INIT),
          MST('Biblioteka', 'KatalogTests', [['Alfabetycznie_TrzyTytuly_PosortowaneRosnaco', 'CollectionAssert.AreEqual(new List<string> { "Dziady", "Ferdydurke", "Lalka" }, katalog.Alfabetycznie());']], KT_INIT),
          [[T('nie sortuje', 'does not sort'), 'kopia.Sort();', ';'], [T('sortuje malejąco', 'sorts descending'), 'kopia.Sort();', 'kopia.Sort();\n            kopia.Reverse();'], [T('gubi ostatni tytuł', 'loses the last title'), 'return kopia;', 'kopia.RemoveAt(kopia.Count - 1);\n        return kopia;']],
          T('<code>CollectionAssert.AreEqual(new List&lt;string&gt; { "Dziady", "Ferdydurke", "Lalka" }, katalog.Alfabetycznie());</code>', '<code>CollectionAssert.AreEqual(new List&lt;string&gt; { "Dziady", "Ferdydurke", "Lalka" }, katalog.Alfabetycznie());</code>'),
          { need: [['CollectionAssert\\.AreEqual', 'Użyj CollectionAssert.AreEqual (kolejność ma znaczenie).', 'Use CollectionAssert.AreEqual (order matters).']] }),
        FILL(2, T('Uzupełnij oczekiwaną listę tytułów na literę L.', 'Complete the expected list of titles starting with L.'), KT([['NaLitere_L', 'CollectionAssert.AreEqual(new[] { ___ }, katalog.NaLitere(\'L\'));']], KT_INIT), [['"Lalka"']], T('Na L jest tylko <code>"Lalka"</code>.', 'Only <code>"Lalka"</code> starts with L.')),
        IMPL(3, T('Napisz metodę <code>NaLitere(char litera)</code> zwracającą listę tytułów zaczynających się od tej litery (w kolejności dodania).', 'Write <code>NaLitere(char litera)</code> returning the list of titles starting with that letter (in insertion order).'),
          { 'KatalogTests.cs': MST('Biblioteka', 'KatalogTests', [['NaLitere_D', 'CollectionAssert.AreEqual(new[] { "Dziady", "Dzuma" }, katalog.NaLitere(\'D\'));'], ['NaLitere_L', 'CollectionAssert.AreEqual(new[] { "Lalka" }, katalog.NaLitere(\'L\'));'], ['NaLitere_Brak', 'Assert.AreEqual(0, katalog.NaLitere(\'X\').Count);']], { fields: 'private Katalog katalog;', init: 'katalog = new Katalog();\nkatalog.Dodaj("Dziady");\nkatalog.Dodaj("Lalka");\nkatalog.Dodaj("Dzuma");' }) }, 'Katalog.cs',
          BIBL.replace('return ksiazki.Where(k => k[0] == litera).ToList();', 'return new List<string>();'),
          BIBL.replace('return ksiazki.Where(k => k[0] == litera).ToList();', 'var wynik = new List<string>();\n        foreach (string k in ksiazki)\n        {\n            if (k[0] == litera)\n            {\n                wynik.Add(k);\n            }\n        }\n        return wynik;'),
          T('Pętla po <code>ksiazki</code>; gdy <code>k[0] == litera</code>, dodaj do nowej listy. Albo LINQ: <code>ksiazki.Where(k =&gt; k[0] == litera).ToList()</code>.', 'Loop over <code>ksiazki</code>; when <code>k[0] == litera</code>, add to a new list. Or LINQ: <code>ksiazki.Where(k =&gt; k[0] == litera).ToList()</code>.')),
        TESTS(3, T('Napisz testy <code>NaLitere</code>: dwa tytuły na tę samą literę (kolejność!) i litera, na którą nic nie ma.', 'Write <code>NaLitere</code> tests: two titles with the same letter (order!) and a letter with no titles.'),
          { 'Katalog.cs': BIBL }, 'KatalogTests.cs', MST('Biblioteka', 'KatalogTests', [], { fields: 'private Katalog katalog;', init: 'katalog = new Katalog();\nkatalog.Dodaj("Dziady");\nkatalog.Dodaj("Lalka");\nkatalog.Dodaj("Dzuma");' }),
          MST('Biblioteka', 'KatalogTests', [['NaLitere_D_DwaTytuly', 'CollectionAssert.AreEqual(new[] { "Dziady", "Dzuma" }, katalog.NaLitere(\'D\'));'], ['NaLitere_X_Pusta', 'Assert.AreEqual(0, katalog.NaLitere(\'X\').Count);']], { fields: 'private Katalog katalog;', init: 'katalog = new Katalog();\nkatalog.Dodaj("Dziady");\nkatalog.Dodaj("Lalka");\nkatalog.Dodaj("Dzuma");' }),
          [[T('zwraca tylko pierwszy pasujący', 'returns only the first match'), 'return ksiazki.Where(k => k[0] == litera).ToList();', 'return ksiazki.Where(k => k[0] == litera).Take(1).ToList();'], [T('zwraca wszystkie tytuły', 'returns all titles'), 'return ksiazki.Where(k => k[0] == litera).ToList();', 'return ksiazki.ToList();'], [T('kolejność odwrócona', 'reversed order'), 'return ksiazki.Where(k => k[0] == litera).ToList();', 'return ksiazki.Where(k => k[0] == litera).Reverse().ToList();']],
          T('Litera D: <code>{ "Dziady", "Dzuma" }</code> przez <code>CollectionAssert.AreEqual</code>; litera X: pusta lista.', 'Letter D: <code>{ "Dziady", "Dzuma" }</code> with <code>CollectionAssert.AreEqual</code>; letter X: an empty list.'), { min: 2 }),
        QZ(3, T('Metoda zwraca wyniki wyszukiwania w kolejności zależnej od bazy. Której asercji użyjesz?', 'A method returns search results in an order that depends on the database. Which assertion do you use?'), ['CollectionAssert.AreEquivalent', 'CollectionAssert.AreEqual', 'Assert.AreEqual', 'Assert.AreSame'], T('Gdy kolejność nie jest częścią wymagań – AreEquivalent. Inaczej test będzie się psuł bez powodu.', 'When order is not part of the requirements – AreEquivalent. Otherwise the test breaks for no reason.')),
      ],
    },
    {
      id: 'cs-dodaj-usun', title: T('Dodawanie i usuwanie obiektów', 'Adding and removing objects'),
      theory: T(`<p>Typowe zadanie egzaminacyjne: klasa przechowuje <b>listę obiektów</b> i ma metody dodawania, usuwania i wyszukiwania. Testujesz <b>liczbę elementów</b> i <b>zawartość</b> po każdej operacji.</p>
${PRE(KLASA)}
${TABLE(['test', 'sprawdza'], [
  ['po <code>Dodaj</code> – <code>Liczba</code> rośnie o 1', 'czy obiekt trafił na listę'],
  ['po <code>Usun("Ala")</code> – <code>Liczba</code> maleje, <code>Znajdz("Ala")</code> to null', 'czy usunięto właściwy obiekt'],
  ['<code>Usun("Zenek")</code> zwraca false, liczba bez zmian', 'usuwanie nieistniejącego elementu'],
  ['<code>Wyroznieni()</code> – <code>CollectionAssert.AreEqual</code>', 'filtrowanie listy obiektów'],
])}
${PRE(MST('Szkola', 'KlasaTests', [['Usun_Istniejacy_ZmniejszaLiczbe', 'bool wynik = klasa.Usun("Bartek");\nAssert.IsTrue(wynik);\nAssert.AreEqual(2, klasa.Liczba);'], ['Usun_Nieistniejacy_ZwracaFalse', 'Assert.IsFalse(klasa.Usun("Zenek"));\nAssert.AreEqual(3, klasa.Liczba);'], ['Wyroznieni_OcenaOd5_AlaICelina', 'CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());']], KS_INIT))}`,
      `<p>A typical exam task: a class keeps a <b>list of objects</b> and has methods to add, remove and find. You test the <b>number of elements</b> and the <b>contents</b> after each operation.</p>
${PRE(KLASA)}
${TABLE(['test', 'checks'], [
  ['after <code>Dodaj</code> – <code>Liczba</code> grows by 1', 'whether the object is on the list'],
  ['after <code>Usun("Ala")</code> – <code>Liczba</code> drops, <code>Znajdz("Ala")</code> is null', 'whether the right object was removed'],
  ['<code>Usun("Zenek")</code> returns false, the count unchanged', 'removing a missing element'],
  ['<code>Wyroznieni()</code> – <code>CollectionAssert.AreEqual</code>', 'filtering a list of objects'],
])}
${PRE(MST('Szkola', 'KlasaTests', [['Usun_Istniejacy_ZmniejszaLiczbe', 'bool wynik = klasa.Usun("Bartek");\nAssert.IsTrue(wynik);\nAssert.AreEqual(2, klasa.Liczba);'], ['Usun_Nieistniejacy_ZwracaFalse', 'Assert.IsFalse(klasa.Usun("Zenek"));\nAssert.AreEqual(3, klasa.Liczba);'], ['Wyroznieni_OcenaOd5_AlaICelina', 'CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());']], KS_INIT))}`),
      ex: [
        EX(KS_([['Dodaj_Nowy_ZwiekszaLiczbe', 'klasa.Dodaj(new Uczen("Darek", 4));\nAssert.AreEqual(4, klasa.Liczba);'], ['Usun_Istniejacy_ZmniejszaLiczbe', 'Assert.IsTrue(klasa.Usun("Bartek"));\nAssert.AreEqual(2, klasa.Liczba);\nAssert.IsNull(klasa.Znajdz("Bartek"));'], ['Usun_Nieistniejacy_ZwracaFalse', 'Assert.IsFalse(klasa.Usun("Zenek"));\nAssert.AreEqual(3, klasa.Liczba);'], ['Wyroznieni_OcenaOd5_AlaICelina', 'CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());']], KS_INIT), T('Po każdej operacji sprawdzamy liczbę i zawartość.', 'After each operation we check the count and the contents.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('W klasie jest 3 uczniów. Ile wyniesie <code>Liczba</code> po <code>Dodaj(new Uczen("Darek", 4))</code>?', 'There are 3 students. What is <code>Liczba</code> after <code>Dodaj(new Uczen("Darek", 4))</code>?'), ['4', '3', '1', '5'], T('3 + 1 = 4.', '3 + 1 = 4.')),
        QZ(1, T('Co zwraca <code>Usun("Zenek")</code>, jeśli Zenka nie ma na liście?', 'What does <code>Usun("Zenek")</code> return if Zenek is not on the list?'), ['false', 'true', 'null', T('rzuca wyjątek', 'throws an exception')], T('Metoda zwraca, czy coś usunięto – tu nie.', 'The method returns whether something was removed – here it was not.')),
        QZ(1, T('Jak najlepiej sprawdzić, że po <code>Usun("Ala")</code> Ali nie ma w klasie?', 'How best to check that Ala is gone after <code>Usun("Ala")</code>?'), ['Assert.IsNull(klasa.Znajdz("Ala"));', 'Assert.IsTrue(klasa.Liczba > 0);', 'Assert.IsNotNull(klasa);', 'Assert.AreEqual("Ala", klasa.Znajdz("Ala"));'], T('Znajdz zwraca <code>null</code>, gdy nie ma ucznia.', 'Znajdz returns <code>null</code> when there is no such student.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę uczniów po usunięciu jednego z trzech.', 'Complete the expected number of students after removing one of three.'), KS_([['Usun_Bartek', 'klasa.Usun("Bartek");\nAssert.AreEqual(___, klasa.Liczba);']], KS_INIT), ['2'], T('3 − 1 = 2.', '3 − 1 = 2.')),
        FILL(1, T('Uzupełnij asercję – Bartek jest w klasie.', 'Complete the assertion – Bartek is in the class.'), KS_([['Znajdz_Bartek', 'Assert.___(klasa.Znajdz("Bartek"));']], KS_INIT), ['IsNotNull'], T('Znaleziony obiekt → <code>IsNotNull</code>.', 'A found object → <code>IsNotNull</code>.')),
        RES(2, KS_([['Liczba_Startowa', 'Assert.AreEqual(3, klasa.Liczba);'], ['Usun_DwaRazy', 'klasa.Usun("Ala");\nAssert.IsFalse(klasa.Usun("Ala"));'], ['Znajdz_Ocena', 'Assert.AreEqual(6, klasa.Znajdz("Celina").Ocena);'], ['Wyroznieni_Trzech', 'Assert.AreEqual(3, klasa.Wyroznieni().Count);']], KS_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Bartek ma 3 – wyróżnionych (ocena ≥ 5) jest tylko dwoje.', 'Bartek has a 3 – only two students are distinguished (grade ≥ 5).')),
        WHICH(2, KS_([['Znajdz_Wielkosc', 'Assert.IsNotNull(klasa.Znajdz("ala"));'], ['Znajdz_PoZmianie', 'klasa.Znajdz("Bartek").Ocena = 5;\nCollectionAssert.Contains(klasa.Wyroznieni(), "Bartek");'], ['Znajdz_Brak', 'Assert.IsNull(klasa.Znajdz("Zenek"));']], KS_INIT), ['Znajdz_Wielkosc', 'Znajdz_PoZmianie', '—', 'Znajdz_Brak, Znajdz_Wielkosc'], T('Porównanie <code>u.Imie == imie</code> rozróżnia wielkość liter – „ala” to nie „Ala”. Zmiana oceny przez znaleziony obiekt działa, bo to ten sam obiekt z listy.', 'The comparison <code>u.Imie == imie</code> is case-sensitive – “ala” is not “Ala”. Changing the grade through the found object works because it is the same object as on the list.')),
        BUG(2, { 'Klasa.cs': KLASA.replace('if (u.Ocena >= 5)', 'if (u.Ocena > 5)'), 'KlasaTests.cs': MST('Szkola', 'KlasaTests', [['Wyroznieni_AlaICelina', 'CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());']], KS_INIT) }, 'if (u.Ocena > 5)', 'if (u.Ocena >= 5)', T('Wyróżnienie jest od oceny 5 – Ala (5) też się kwalifikuje.', 'Distinction starts at grade 5 – Ala (5) qualifies too.'), { file: 'Klasa.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Usun</code>: usunięcie istniejącego ucznia (wynik, liczba, brak na liście) i nieistniejącego.', 'Write <code>Usun</code> tests: removing an existing student (result, count, gone from the list) and a missing one.'),
          { 'Klasa.cs': KLASA }, 'KlasaTests.cs', MST('Szkola', 'KlasaTests', [], KS_INIT),
          MST('Szkola', 'KlasaTests', [['Usun_Bartek_UsuwaGo', 'Assert.IsTrue(klasa.Usun("Bartek"));\nAssert.AreEqual(2, klasa.Liczba);\nAssert.IsNull(klasa.Znajdz("Bartek"));'], ['Usun_Zenek_ZwracaFalse', 'Assert.IsFalse(klasa.Usun("Zenek"));\nAssert.AreEqual(3, klasa.Liczba);']], KS_INIT),
          [[T('nie usuwa z listy', 'does not remove from the list'), 'uczniowie.Remove(u);', ';'], [T('zawsze zwraca true', 'always returns true'), 'if (u == null)', 'if (false)'], [T('usuwa pierwszego ucznia zamiast wskazanego', 'removes the first student instead of the given one'), 'uczniowie.Remove(u);', 'uczniowie.RemoveAt(0);']],
          T('Usuń kogoś, kto <b>nie jest pierwszy</b> (np. Bartka) i sprawdź wynik, liczbę i <code>Znajdz</code>. Osobno: <code>Usun("Zenek")</code> → false.', 'Remove someone who is <b>not first</b> (e.g. Bartek) and check the result, the count and <code>Znajdz</code>. Separately: <code>Usun("Zenek")</code> → false.'), { min: 2 }),
        FILL(2, T('Uzupełnij oczekiwaną listę wyróżnionych po dodaniu Darka z oceną 6.', 'Complete the expected distinguished list after adding Darek with a 6.'), KS_([['Wyroznieni_PoDodaniu', 'klasa.Dodaj(new Uczen("Darek", 6));\nCollectionAssert.AreEqual(new[] { "Ala", "Celina", ___ }, klasa.Wyroznieni());']], KS_INIT), [['"Darek"']], T('Darek trafia na koniec listy: Ala, Celina, Darek.', 'Darek goes to the end of the list: Ala, Celina, Darek.')),
        IMPL(3, T('Napisz metody <code>Usun(string imie)</code> (zwraca, czy usunięto) i <code>Znajdz(string imie)</code> (zwraca ucznia albo <code>null</code>).', 'Write <code>Usun(string imie)</code> (returns whether removed) and <code>Znajdz(string imie)</code> (returns the student or <code>null</code>).'),
          { 'KlasaTests.cs': MST('Szkola', 'KlasaTests', [['Znajdz_Bartek', 'Assert.AreEqual(3, klasa.Znajdz("Bartek").Ocena);'], ['Znajdz_Brak', 'Assert.IsNull(klasa.Znajdz("Zenek"));'], ['Usun_Bartek', 'Assert.IsTrue(klasa.Usun("Bartek"));\nAssert.AreEqual(2, klasa.Liczba);\nAssert.IsNull(klasa.Znajdz("Bartek"));'], ['Usun_Brak', 'Assert.IsFalse(klasa.Usun("Zenek"));\nAssert.AreEqual(3, klasa.Liczba);']], KS_INIT) }, 'Klasa.cs',
          KLASA.replace(KLASA.slice(KLASA.indexOf('    public bool Usun'), KLASA.indexOf('    public List<string> Wyroznieni')), '    public bool Usun(string imie)\n        {\n            return false;\n        }\n\n        public Uczen Znajdz(string imie)\n        {\n            return null;\n        }\n\n    '), KLASA,
          T('<code>Znajdz</code>: pętla <code>foreach</code>, <code>if (u.Imie == imie) return u;</code>, po pętli <code>null</code>. <code>Usun</code>: znajdź; gdy <code>null</code> – false; inaczej <code>uczniowie.Remove(u)</code> i true.', '<code>Znajdz</code>: a <code>foreach</code> loop, <code>if (u.Imie == imie) return u;</code>, <code>null</code> after the loop. <code>Usun</code>: find; if <code>null</code> – false; otherwise <code>uczniowie.Remove(u)</code> and true.')),
        TESTS(3, T('Napisz testy <code>Wyroznieni</code>: wynik dla klasy z <code>[TestInitialize]</code> oraz wynik po dodaniu ucznia z oceną dokładnie 5 i ucznia z oceną 4.', 'Write <code>Wyroznieni</code> tests: the result for the class from <code>[TestInitialize]</code> and the result after adding a student with exactly 5 and one with 4.'),
          { 'Klasa.cs': KLASA }, 'KlasaTests.cs', MST('Szkola', 'KlasaTests', [], KS_INIT),
          MST('Szkola', 'KlasaTests', [['Wyroznieni_AlaICelina', 'CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());'], ['Wyroznieni_DodaniZ5iZ4_TylkoZ5', 'klasa.Dodaj(new Uczen("Darek", 5));\nklasa.Dodaj(new Uczen("Ewa", 4));\nCollectionAssert.AreEqual(new[] { "Ala", "Celina", "Darek" }, klasa.Wyroznieni());']], KS_INIT),
          [[T('próg &gt; 5', 'threshold &gt; 5'), 'u.Ocena >= 5', 'u.Ocena > 5'], [T('próg &gt;= 4', 'threshold &gt;= 4'), 'u.Ocena >= 5', 'u.Ocena >= 4'], [T('zwraca wszystkich', 'returns everyone'), 'if (u.Ocena >= 5)', 'if (true)']],
          T('<code>CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());</code> i drugi test: dodaj ucznia z 5 i ucznia z 4 – na liście ma się pojawić tylko ten z 5.', '<code>CollectionAssert.AreEqual(new[] { "Ala", "Celina" }, klasa.Wyroznieni());</code> and a second test: add a student with 5 and one with 4 – only the one with 5 may appear.'), { min: 2 }),
        RES(3, KS_([['Obiekty_TaSamaLista', 'var a = new Uczen("Ola", 4);\nvar lista = new List<Uczen> { a };\nCollectionAssert.Contains(lista, a);'], ['Obiekty_NowyObiekt', 'var lista = new List<Uczen> { new Uczen("Ola", 4) };\nCollectionAssert.Contains(lista, new Uczen("Ola", 4));'], ['Obiekty_PoImieniu', 'var lista = new List<Uczen> { new Uczen("Ola", 4) };\nAssert.AreEqual("Ola", lista[0].Imie);']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Klasa <code>Uczen</code> nie ma własnego <code>Equals</code>, więc dwa obiekty z tymi samymi danymi są różne. Porównuj właściwości (np. <code>Imie</code>) albo ten sam obiekt.', 'The <code>Uczen</code> class has no own <code>Equals</code>, so two objects with the same data are different. Compare properties (e.g. <code>Imie</code>) or the same object.')),
      ],
    },
    {
      id: 'cs-zbiory', title: T('Słowniki i zbiory', 'Dictionaries and sets'),
      theory: T(`<p><code>Dictionary&lt;klucz, wartość&gt;</code> przechowuje pary, np. słowo → liczba wystąpień. <code>HashSet&lt;T&gt;</code> to zbiór – bez powtórzeń i bez ustalonej kolejności.</p>
${PRE(SLOWA)}
${TABLE(['co sprawdzasz', 'asercja'], [
  ['wartość dla klucza', '<code>Assert.AreEqual(2, slowa["ala"]);</code>'],
  ['czy klucz istnieje', '<code>Assert.IsTrue(slowa.ContainsKey("kot"));</code>'],
  ['liczba różnych kluczy', '<code>Assert.AreEqual(3, slowa.Count);</code>'],
  ['zbiór kluczy / elementów', '<code>CollectionAssert.AreEquivalent(new[] { "ala", "ma", "kota" }, slowa.Keys.ToList());</code>'],
  ['brak powtórzeń', '<code>CollectionAssert.AllItemsAreUnique(lista);</code>'],
])}
${TIP('kolejność w <code>Dictionary</code> i <code>HashSet</code> nie jest gwarantowana – porównuj przez <code>AreEquivalent</code>, nie <code>AreEqual</code>.')}`,
      `<p><code>Dictionary&lt;key, value&gt;</code> stores pairs, e.g. word → number of occurrences. <code>HashSet&lt;T&gt;</code> is a set – no duplicates and no fixed order.</p>
${PRE(SLOWA)}
${TABLE(['what you check', 'assertion'], [
  ['the value for a key', '<code>Assert.AreEqual(2, slowa["ala"]);</code>'],
  ['whether a key exists', '<code>Assert.IsTrue(slowa.ContainsKey("kot"));</code>'],
  ['the number of different keys', '<code>Assert.AreEqual(3, slowa.Count);</code>'],
  ['the set of keys / elements', '<code>CollectionAssert.AreEquivalent(new[] { "ala", "ma", "kota" }, slowa.Keys.ToList());</code>'],
  ['no duplicates', '<code>CollectionAssert.AllItemsAreUnique(list);</code>'],
])}
${TIP('the order in a <code>Dictionary</code> and a <code>HashSet</code> is not guaranteed – compare with <code>AreEquivalent</code>, not <code>AreEqual</code>.')}`),
      ex: [
        EX(LS([['Slowa_AlaMaKotaAla_Ala2', 'var slowa = Licznik.Slowa("Ala ma kota ala");\nAssert.AreEqual(2, slowa["ala"]);'], ['Slowa_TrzyRozne', 'var slowa = Licznik.Slowa("Ala ma kota ala");\nCollectionAssert.AreEquivalent(new[] { "ala", "ma", "kota" }, slowa.Keys.ToList());'], ['Litery_Kot_TrzyLitery', 'var litery = Licznik.Litery("Kot!");\nCollectionAssert.AreEquivalent(new[] { \'k\', \'o\', \'t\' }, litery.ToList());']]), T('„Ala” i „ala” to po <code>ToLower()</code> to samo słowo.', '“Ala” and “ala” are the same word after <code>ToLower()</code>.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Ile kluczy będzie w słowniku dla tekstu „ala ma ala”?', 'How many keys will the dictionary have for the text “ala ma ala”?'), ['2', '3', '1', '4'], T('Różne słowa: „ala” i „ma”.', 'Different words: “ala” and “ma”.')),
        QZ(1, T('Jaką cechę ma <code>HashSet&lt;int&gt;</code>?', 'What property does <code>HashSet&lt;int&gt;</code> have?'), [T('nie przechowuje powtórzeń', 'it stores no duplicates'), T('jest zawsze posortowany', 'it is always sorted'), T('ma indeksy od 0', 'it has indexes from 0'), T('przechowuje pary klucz–wartość', 'it stores key–value pairs')], T('<code>new HashSet&lt;int&gt; { 1, 2, 2 }</code> ma 2 elementy.', '<code>new HashSet&lt;int&gt; { 1, 2, 2 }</code> has 2 elements.')),
        QZ(1, T('Którą asercją porównasz klucze słownika z oczekiwanymi?', 'Which assertion compares dictionary keys with the expected ones?'), ['CollectionAssert.AreEquivalent', 'CollectionAssert.AreEqual', 'Assert.AreSame', 'StringAssert.Contains'], T('Kolejność kluczy nie jest gwarantowana – AreEquivalent.', 'The key order is not guaranteed – AreEquivalent.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę wystąpień słowa „kot”.', 'Complete the expected number of occurrences of “kot”.'), LS([['Slowa_Kot', 'var slowa = Licznik.Slowa("kot i kot i KOT");\nAssert.AreEqual(___, slowa["kot"]);']]), ['3'], T('Po <code>ToLower()</code> „KOT” to też „kot” – 3 razy.', 'After <code>ToLower()</code> “KOT” is also “kot” – 3 times.')),
        FILL(1, T('Uzupełnij metodę sprawdzającą, czy słownik ma klucz.', 'Complete the method checking whether the dictionary has a key.'), LS([['Slowa_MaKlucz', 'var slowa = Licznik.Slowa("ala ma kota");\nAssert.IsTrue(slowa.___("ma"));']]), ['ContainsKey'], T('<code>slowa.ContainsKey("ma")</code>.', '<code>slowa.ContainsKey("ma")</code>.')),
        RES(2, LS([['Slowa_Liczba', 'Assert.AreEqual(3, Licznik.Slowa("a b c").Count);'], ['Slowa_PodwojneSpacje', 'Assert.AreEqual(2, Licznik.Slowa("a  b").Count);'], ['Litery_BezPowtorzen', 'Assert.AreEqual(3, Licznik.Litery("Anna").Count);'], ['Litery_Pusty', 'Assert.AreEqual(0, Licznik.Litery("123").Count);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„Anna” po zmianie na małe to litery a i n – zbiór ma 2 elementy, nie 3.', '“Anna” in lower case has letters a and n – the set has 2 elements, not 3.')),
        WHICH(2, LS([['Klucze_AreEqual_Kolejnosc', 'var slowa = Licznik.Slowa("ma ala kota");\nCollectionAssert.AreEqual(new[] { "ala", "kota", "ma" }, slowa.Keys.ToList());'], ['Klucze_AreEquivalent', 'var slowa = Licznik.Slowa("ma ala kota");\nCollectionAssert.AreEquivalent(new[] { "ala", "kota", "ma" }, slowa.Keys.ToList());'], ['Klucze_Unikalne', 'var slowa = Licznik.Slowa("ma ala kota ma");\nCollectionAssert.AllItemsAreUnique(slowa.Keys.ToList());']]), ['Klucze_AreEqual_Kolejnosc', 'Klucze_AreEquivalent', '—', 'Klucze_AreEqual_Kolejnosc, Klucze_Unikalne'], T('Klucze są w kolejności dodania (ma, ala, kota) – <code>AreEqual</code> z posortowaną listą nie przejdzie. Klucze słownika są zawsze unikalne.', 'Keys are in insertion order (ma, ala, kota) – <code>AreEqual</code> with a sorted list fails. Dictionary keys are always unique.')),
        BUG(2, { 'Licznik.cs': SLOWA.replace('wynik[s]++;', 'wynik[s] = 1;'), 'LicznikTests.cs': MST('Teksty', 'LicznikTests', [['Slowa_Powtorzenie', 'var slowa = Licznik.Slowa("ala ma ala");\nAssert.AreEqual(2, slowa["ala"]);']]) }, 'wynik[s] = 1;', 'wynik[s]++;', T('Gdy słowo już jest w słowniku, licznik trzeba zwiększyć, a nie ustawić na 1.', 'When the word is already in the dictionary, the counter must be increased, not set to 1.'), { file: 'Licznik.cs', noerr: true }),
        TESTS(2, T('Napisz testy <code>Slowa</code>: liczba wystąpień powtórzonego słowa (różna wielkość liter!) i liczba różnych słów.', 'Write <code>Slowa</code> tests: the count of a repeated word (different letter case!) and the number of different words.'),
          { 'Licznik.cs': SLOWA }, 'LicznikTests.cs', MST('Teksty', 'LicznikTests', []),
          MST('Teksty', 'LicznikTests', [['Slowa_AlaDwaRazy', 'var slowa = Licznik.Slowa("Ala ma kota ala");\nAssert.AreEqual(2, slowa["ala"]);'], ['Slowa_TrzyRozne', 'var slowa = Licznik.Slowa("Ala ma kota ala");\nAssert.AreEqual(3, slowa.Count);']]),
          [[T('nie zwiększa licznika', 'does not increase the counter'), 'wynik[s]++;', 'wynik[s] = 1;'], [T('nie zmienia na małe litery', 'does not lower-case'), 'tekst.ToLower()', 'tekst'], [T('licznik startuje od 0', 'the counter starts at 0'), 'wynik[s] = 1;', 'wynik[s] = 0;']],
          T('Tekst np. „Ala ma kota ala”: <code>slowa["ala"] == 2</code> i <code>slowa.Count == 3</code>.', 'A text e.g. “Ala ma kota ala”: <code>slowa["ala"] == 2</code> and <code>slowa.Count == 3</code>.'), { min: 2 }),
        FILL(2, T('Uzupełnij asercję – w liście nie może być powtórzeń.', 'Complete the assertion – the list must have no duplicates.'), LS([['Litery_Unikalne', 'var litery = Licznik.Litery("Kapibara").ToList();\nCollectionAssert.___(litery);']]), ['AllItemsAreUnique'], T('<code>CollectionAssert.AllItemsAreUnique(lista)</code>.', '<code>CollectionAssert.AllItemsAreUnique(list)</code>.')),
        IMPL(3, T('Napisz <code>Litery(string tekst)</code>: zbiór liter (małymi literami) występujących w tekście; cyfry i znaki pomijamy.', 'Write <code>Litery(string tekst)</code>: the set of letters (lower case) found in the text; skip digits and symbols.'),
          { 'LicznikTests.cs': MST('Teksty', 'LicznikTests', [['Litery_Kot', 'CollectionAssert.AreEquivalent(new[] { \'k\', \'o\', \'t\' }, Licznik.Litery("Kot!").ToList());'], ['Litery_Anna', 'CollectionAssert.AreEquivalent(new[] { \'a\', \'n\' }, Licznik.Litery("Anna").ToList());'], ['Litery_Cyfry', 'Assert.AreEqual(0, Licznik.Litery("2026").Count);']]) }, 'Licznik.cs',
          NSC('Teksty', 'public static class Licznik\n{\n    public static HashSet<char> Litery(string tekst)\n    {\n        return new HashSet<char>();\n    }\n}'),
          NSC('Teksty', 'public static class Licznik\n{\n    public static HashSet<char> Litery(string tekst)\n    {\n        var wynik = new HashSet<char>();\n        foreach (char c in tekst)\n        {\n            if (char.IsLetter(c))\n            {\n                wynik.Add(char.ToLower(c));\n            }\n        }\n        return wynik;\n    }\n}'),
          T('<code>var wynik = new HashSet&lt;char&gt;();</code>, pętla po znakach, <code>if (char.IsLetter(c)) wynik.Add(char.ToLower(c));</code> – zbiór sam pomija powtórzenia.', '<code>var wynik = new HashSet&lt;char&gt;();</code>, a loop over chars, <code>if (char.IsLetter(c)) wynik.Add(char.ToLower(c));</code> – the set skips duplicates itself.')),
        TESTS(3, T('Napisz testy <code>Litery</code>, które wykryją każdą błędną wersję (wielkie litery, cyfry, znaki).', 'Write <code>Litery</code> tests that catch every buggy version (capitals, digits, symbols).'),
          { 'Licznik.cs': SLOWA }, 'LicznikTests.cs', MST('Teksty', 'LicznikTests', []),
          MST('Teksty', 'LicznikTests', [['Litery_Kot1_TrzyLitery', 'CollectionAssert.AreEquivalent(new[] { \'k\', \'o\', \'t\' }, Licznik.Litery("Kot1!").ToList());']]),
          [[T('nie zamienia na małe', 'does not lower-case'), 'wynik.Add(char.ToLower(c));', 'wynik.Add(c);'], [T('dodaje też cyfry', 'adds digits too'), 'if (char.IsLetter(c))', 'if (char.IsLetterOrDigit(c))'], [T('dodaje wszystkie znaki', 'adds all characters'), 'if (char.IsLetter(c))', 'if (c != \' \')']],
          T('Tekst z wielką literą, cyfrą i znakiem, np. „Kot1!” → { k, o, t } przez <code>AreEquivalent</code>.', 'A text with a capital, a digit and a symbol, e.g. “Kot1!” → { k, o, t } with <code>AreEquivalent</code>.')),
        QZ(3, T('Dlaczego test <code>CollectionAssert.AreEqual(new[] { \'k\', \'o\', \'t\' }, litery.ToList())</code> dla <code>HashSet</code> to zły pomysł?', 'Why is <code>CollectionAssert.AreEqual(new[] { \'k\', \'o\', \'t\' }, litery.ToList())</code> a bad idea for a <code>HashSet</code>?'), [T('kolejność elementów zbioru nie jest gwarantowana – test może być kruchy', 'the order of set elements is not guaranteed – the test may be fragile'), T('bo HashSet nie ma metody ToList', 'because HashSet has no ToList'), T('bo char nie da się porównać', 'because chars cannot be compared'), T('to dobry pomysł', 'it is a good idea')], T('Zbiór nie obiecuje kolejności – używaj <code>AreEquivalent</code>.', 'A set promises no order – use <code>AreEquivalent</code>.')),
        RES(3, LS([['Podzbior', 'CollectionAssert.IsSubsetOf(new[] { "ala" }, Licznik.Slowa("ala ma kota").Keys.ToList());'], ['NieZawiera', 'CollectionAssert.DoesNotContain(Licznik.Slowa("Ala ma kota").Keys.ToList(), "Ala");'], ['Wartosci', 'CollectionAssert.AreEquivalent(new[] { 1, 1, 2 }, Licznik.Slowa("a b a c").Values.ToList());'], ['BrakKlucza', 'var slowa = Licznik.Slowa("ala");\nAssert.AreEqual(0, slowa["kot"]);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Odczyt nieistniejącego klucza <code>slowa["kot"]</code> rzuca <code>KeyNotFoundException</code> – test kończy się błędem. Klucze są małymi literami, więc „Ala” jest nieobecne.', 'Reading a missing key <code>slowa["kot"]</code> throws <code>KeyNotFoundException</code> – the test ends with an error. Keys are lower case, so “Ala” is absent.')),
      ],
    },
  ],
});

// zadania praktyczne
const MKAT = (tests) => MST('Biblioteka', 'KatalogTests', tests, KT_INIT);
const MKLS = (tests) => MST('Szkola', 'KlasaTests', tests, KS_INIT);
const MLIC = (tests) => MST('Teksty', 'LicznikTests', tests);
MORE('kolekcje', 0, [
  TESTS(1, T('<code>[TestInitialize]</code> dodaje 3 tytuły. Napisz test: ponowne dodanie „Lalki” nie zmienia <code>Liczba</code> (dalej 3).', '<code>[TestInitialize]</code> adds 3 titles. Write a test: adding “Lalka” again does not change <code>Liczba</code> (still 3).'), { 'Katalog.cs': BIBL }, 'KatalogTests.cs', MKAT([['Dodaj_Duplikat_LiczbaBezZmian', '']]),
    MKAT([['Dodaj_Duplikat_LiczbaBezZmian', 'katalog.Dodaj("Lalka");\nAssert.AreEqual(3, katalog.Liczba);']]),
    [[T('dodaje duplikaty', 'adds duplicates'), 'if (!ksiazki.Contains(tytul))', 'if (true)'], [T('Liczba o 1 za duża', 'Liczba off by one'), 'public int Liczba => ksiazki.Count;', 'public int Liczba => ksiazki.Count + 1;']],
    T('Dodaj „Lalka” jeszcze raz i sprawdź <code>Assert.AreEqual(3, katalog.Liczba)</code>.', 'Add “Lalka” once more and check <code>Assert.AreEqual(3, katalog.Liczba)</code>.')),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Katalog</code> metodę <code>public List&lt;string&gt; Dluzsze(int dlugosc)</code> – tytuły dłuższe niż podana liczba znaków, w kolejności dodania.', 'The tests are ready. Add <code>public List&lt;string&gt; Dluzsze(int dlugosc)</code> to the <code>Katalog</code> class – titles longer than the given number of characters, in insertion order.'), { 'KatalogTests.cs': MKAT([['Dluzsze_5', 'CollectionAssert.AreEqual(new List<string> { "Dziady", "Ferdydurke" }, katalog.Dluzsze(5));'], ['Dluzsze_20_Pusta', 'Assert.AreEqual(0, katalog.Dluzsze(20).Count);'], ['Dluzsze_0_Wszystkie', 'CollectionAssert.AreEqual(katalog.Wszystkie(), katalog.Dluzsze(0));']]) }, 'Katalog.cs', CSADD(BIBL, '// TODO: public List<string> Dluzsze(int dlugosc)'), CSADD(BIBL, 'public List<string> Dluzsze(int dlugosc)\n{\n    var wynik = new List<string>();\n    foreach (string k in ksiazki)\n    {\n        if (k.Length > dlugosc)\n        {\n            wynik.Add(k);\n        }\n    }\n    return wynik;\n}'), T('Nowa lista, pętla <code>foreach</code> i warunek <code>k.Length &gt; dlugosc</code> (ściśle większe – „Lalka” ma 5 znaków i nie wchodzi).', 'A new list, a <code>foreach</code> loop and the condition <code>k.Length &gt; dlugosc</code> (strictly greater – “Lalka” has 5 characters and is left out).')),
]);
MORE('kolekcje', 1, [
  TESTS(1, T('Napisz testy <code>Znajdz</code>: „Bartek” ma ocenę 3, a „Zenka” nie ma (wynik <code>null</code>).', 'Write <code>Znajdz</code> tests: “Bartek” has grade 3, and “Zenek” is not there (result <code>null</code>).'), { 'Klasa.cs': KLASA }, 'KlasaTests.cs', MKLS([['Znajdz_Bartek', ''], ['Znajdz_Brak_Null', '']]),
    MKLS([['Znajdz_Bartek', 'Assert.AreEqual(3, klasa.Znajdz("Bartek").Ocena);'], ['Znajdz_Brak_Null', 'Assert.IsNull(klasa.Znajdz("Zenek"));']]),
    [[T('zwraca pierwszego ucznia zamiast null', 'returns the first student instead of null'), 'return null;', 'return uczniowie[0];'], [T('odwrócony warunek', 'the inverted condition'), 'if (u.Imie == imie)', 'if (u.Imie != imie)']],
    T('<code>Assert.IsNull(...)</code> sprawdza brak wyniku.', '<code>Assert.IsNull(...)</code> checks that there is no result.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Klasa</code> metodę <code>public double Srednia()</code> – średnia ocen; dla pustej klasy 0.', 'The tests are ready. Add <code>public double Srednia()</code> to the <code>Klasa</code> class – the average grade; 0 for an empty class.'), { 'KlasaTests.cs': MKLS([['Srednia_Trzech', 'Assert.AreEqual(14.0 / 3, klasa.Srednia(), 0.001);'], ['Srednia_PoUsunieciu', 'klasa.Usun("Bartek");\nAssert.AreEqual(5.5, klasa.Srednia(), 0.001);'], ['Srednia_Pusta_0', 'Assert.AreEqual(0.0, new Klasa().Srednia(), 0.001);']]) }, 'Klasa.cs', CSADD(KLASA, '// TODO: public double Srednia()'), CSADD(KLASA, 'public double Srednia()\n{\n    if (uczniowie.Count == 0)\n    {\n        return 0;\n    }\n    int suma = 0;\n    foreach (Uczen u in uczniowie)\n    {\n        suma += u.Ocena;\n    }\n    return (double)suma / uczniowie.Count;\n}'), T('Najpierw pusta klasa (dzielenie przez 0!), potem suma i <code>(double)suma / uczniowie.Count</code>.', 'First the empty class (division by 0!), then the sum and <code>(double)suma / uczniowie.Count</code>.')),
]);
MORE('kolekcje', 2, [
  TESTS(2, T('Napisz test <code>Slowa("Ala  ala ma")</code> (dwie spacje!): 2 różne słowa, a „ala” występuje 2 razy.', 'Write a test of <code>Slowa("Ala  ala ma")</code> (two spaces!): 2 different words, and “ala” appears 2 times.'), { 'Licznik.cs': SLOWA }, 'LicznikTests.cs', MLIC([['Slowa_DwieSpacje', '']]),
    MLIC([['Slowa_DwieSpacje', 'var s = Licznik.Slowa("Ala  ala ma");\nAssert.AreEqual(2, s.Count);\nAssert.AreEqual(2, s["ala"]);']]),
    [[T('liczy puste „słowa”', 'counts empty “words”'), "tekst.ToLower().Split(' ', StringSplitOptions.RemoveEmptyEntries)", "tekst.ToLower().Split(' ')"], [T('rozróżnia wielkość liter', 'is case-sensitive'), "tekst.ToLower().Split(", "tekst.Split("]],
    T('Podwójna spacja wykryje brak <code>RemoveEmptyEntries</code>, a „Ala”/„ala” – brak <code>ToLower</code>.', 'The double space catches a missing <code>RemoveEmptyEntries</code>, and “Ala”/“ala” – a missing <code>ToLower</code>.')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Licznik</code> metodę <code>public static string Najczestsze(string tekst)</code> – najczęstsze słowo (małymi literami); przy remisie pierwsze alfabetycznie; dla pustego tekstu "".', 'The tests are ready. Add <code>public static string Najczestsze(string tekst)</code> to the <code>Licznik</code> class – the most frequent word (lowercase); on a tie the first alphabetically; for an empty text "".'), { 'LicznikTests.cs': MLIC([['Najczestsze_Raz', 'Assert.AreEqual("raz", Licznik.Najczestsze("raz dwa Raz trzy raz"));'], ['Najczestsze_Remis', 'Assert.AreEqual("ala", Licznik.Najczestsze("ola ala ola ala"));'], ['Najczestsze_Pusty', 'Assert.AreEqual("", Licznik.Najczestsze(""));']]) }, 'Licznik.cs', CSADD(SLOWA, '// TODO: public static string Najczestsze(string tekst)'), CSADD(SLOWA, 'public static string Najczestsze(string tekst)\n{\n    string najlepsze = "";\n    int ile = 0;\n    foreach (var e in Slowa(tekst))\n    {\n        if (e.Value > ile || (e.Value == ile && string.Compare(e.Key, najlepsze) < 0))\n        {\n            najlepsze = e.Key;\n            ile = e.Value;\n        }\n    }\n    return najlepsze;\n}'), T('Skorzystaj z <code>Slowa(tekst)</code> i pętli po słowniku; przy remisie porównaj klucze <code>string.Compare(e.Key, najlepsze) &lt; 0</code>.', 'Use <code>Slowa(tekst)</code> and a loop over the dictionary; on a tie compare keys with <code>string.Compare(e.Key, najlepsze) &lt; 0</code>.')),
]);
