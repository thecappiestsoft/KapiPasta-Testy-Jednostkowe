// Dział 8: Kolekcje – listy, dodawanie i usuwanie obiektów, mapy i zbiory
const LISTY = PK('kolekcje', c`public class Listy {

    public static List<Integer> parzyste(List<Integer> liczby) {
        List<Integer> wynik = new ArrayList<>();
        for (int x : liczby) {
            if (x % 2 == 0) {
                wynik.add(x);
            }
        }
        return wynik;
    }

    public static List<Integer> bezDuplikatow(List<Integer> liczby) {
        List<Integer> wynik = new ArrayList<>();
        for (int x : liczby) {
            if (!wynik.contains(x)) {
                wynik.add(x);
            }
        }
        return wynik;
    }

    public static List<String> odwroc(List<String> slowa) {
        List<String> wynik = new ArrayList<>(slowa);
        Collections.reverse(wynik);
        return wynik;
    }
}`);
const PRODUKT = c`public class Produkt {

    private final String nazwa;
    private final int cena;

    public Produkt(String nazwa, int cena) {
        this.nazwa = nazwa;
        this.cena = cena;
    }

    public String getNazwa() {
        return nazwa;
    }

    public int getCena() {
        return cena;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Produkt)) {
            return false;
        }
        Produkt p = (Produkt) o;
        return nazwa.equals(p.nazwa) && cena == p.cena;
    }

    @Override
    public int hashCode() {
        return Objects.hash(nazwa, cena);
    }

    @Override
    public String toString() {
        return nazwa + " (" + cena + " zł)";
    }
}`;
const MAGAZYN = PK('kolekcje', c`public class Magazyn {

    private final List<Produkt> produkty = new ArrayList<>();

    public void dodaj(Produkt p) {
        produkty.add(p);
    }

    public boolean usun(String nazwa) {
        for (int i = 0; i < produkty.size(); i++) {
            if (produkty.get(i).getNazwa().equals(nazwa)) {
                produkty.remove(i);
                return true;
            }
        }
        return false;
    }

    public int liczba() {
        return produkty.size();
    }

    public List<Produkt> tanszeNiz(int cena) {
        List<Produkt> wynik = new ArrayList<>();
        for (Produkt p : produkty) {
            if (p.getCena() < cena) {
                wynik.add(p);
            }
        }
        return wynik;
    }
}`);
const SLOWNIK = PK('kolekcje', c`public class Teksty {

    // ile razy występuje każde słowo (małe litery)
    public static Map<String, Integer> licz(String tekst) {
        Map<String, Integer> wynik = new TreeMap<>();
        for (String s : tekst.toLowerCase().split(" ")) {
            if (!s.isEmpty()) {
                wynik.put(s, wynik.getOrDefault(s, 0) + 1);
            }
        }
        return wynik;
    }

    // litery występujące w obu słowach
    public static Set<Character> wspolne(String a, String b) {
        Set<Character> wynik = new TreeSet<>();
        for (char c : a.toCharArray()) {
            if (b.indexOf(c) >= 0) {
                wynik.add(c);
            }
        }
        return wynik;
    }
}`);
const PROD = PK('kolekcje', PRODUKT, { imports: ['java.util.Objects'], noAuto: true });
const LT = (tests, o) => ({ 'Listy.java': LISTY, 'ListyTest.java': JT('kolekcje', 'ListyTest', tests, o) });
const MG = (tests, o, src) => ({ 'Produkt.java': PROD, 'Magazyn.java': src || MAGAZYN, 'MagazynTest.java': JT('kolekcje', 'MagazynTest', tests, o) });
const MG_INIT = { fields: 'private Magazyn m;', init: 'm = new Magazyn();\nm.dodaj(new Produkt("mleko", 4));\nm.dodaj(new Produkt("ser", 12));\nm.dodaj(new Produkt("chleb", 5));' };
const TX = (tests, o) => ({ 'Teksty.java': SLOWNIK, 'TekstyTest.java': JT('kolekcje', 'TekstyTest', tests, o) });

CH({
  id: 'kolekcje',
  icon: { strazak: '🧺', fotograf: '🗂️', nauczyciel: '📚' },
  name: { neutral: T('Kolekcje', 'Collections'), strazak: T('Wyposażenie wozu', 'Equipment of the truck'), fotograf: T('Album i katalog', 'Album and catalogue'), nauczyciel: T('Lista klasy i katalog ocen', 'Class list and grade book') },
  topic: T('assertEquals i assertIterableEquals na listach, size/contains, dodawanie i usuwanie obiektów (equals), Map i Set', 'assertEquals and assertIterableEquals on lists, size/contains, adding and removing objects (equals), Map and Set'),
  outcomes: T('Sprawdza zawartość kolekcji po operacjach: liczbę elementów, kolejność, obecność obiektów, wartości w mapie.', 'Checks collection contents after operations: element count, order, presence of objects, values in a map.'),
  lessons: [
    {
      id: 'java-listy', title: T('Zawartość list', 'List contents'),
      theory: T(`<p>Listy porównujesz <b>w całości</b>. Dwie listy są równe (<code>equals</code>), gdy mają te same elementy w tej samej kolejności – typ listy (<code>ArrayList</code>, <code>List.of</code>) nie ma znaczenia:</p>
${PRE(JT('kolekcje', 'ListyTest', [['parzyste_mieszane_zwracaParzysteWKolejnosci', 'List<Integer> wynik = Listy.parzyste(List.of(1, 2, 3, 4, 6));\nassertEquals(List.of(2, 4, 6), wynik);']]))}
${TABLE(['asercja', 'sprawdza', 'komunikat przy porażce'], [
  ['<code>assertEquals(List.of(2, 4), wynik)</code>', 'elementy i kolejność', '<code>expected: &lt;[2, 4]&gt; but was: &lt;[4, 2]&gt;</code>'],
  ['<code>assertIterableEquals(oczekiwana, wynik)</code>', 'to samo, z numerem pozycji', '<code>iterable contents differ at index [0], expected: &lt;2&gt; but was: &lt;4&gt;</code>'],
  ['<code>assertEquals(3, wynik.size())</code>', 'tylko liczbę elementów', '<code>expected: &lt;3&gt; but was: &lt;2&gt;</code>'],
  ['<code>assertTrue(wynik.contains(4))</code>', 'obecność jednego elementu', '<code>expected: &lt;true&gt; but was: &lt;false&gt;</code>'],
])}
<p>Gdy kolejność nie ma znaczenia, porównaj <b>zbiory</b>: <code>assertEquals(Set.of(2, 4), new HashSet&lt;&gt;(wynik))</code>.</p>
${EXAM('lista wynikowa to częsty element zadań („zwróć liczby parzyste”, „usuń duplikaty”). Jedna asercja na całą listę jest czytelniejsza niż osobne sprawdzanie każdego elementu.')}`,
      `<p>Compare lists <b>as a whole</b>. Two lists are equal (<code>equals</code>) when they have the same elements in the same order – the list type (<code>ArrayList</code>, <code>List.of</code>) does not matter:</p>
${PRE(JT('kolekcje', 'ListyTest', [['parzyste_mieszane_zwracaParzysteWKolejnosci', 'List<Integer> wynik = Listy.parzyste(List.of(1, 2, 3, 4, 6));\nassertEquals(List.of(2, 4, 6), wynik);']]))}
${TABLE(['assertion', 'checks', 'failure message'], [
  ['<code>assertEquals(List.of(2, 4), result)</code>', 'elements and order', '<code>expected: &lt;[2, 4]&gt; but was: &lt;[4, 2]&gt;</code>'],
  ['<code>assertIterableEquals(expected, result)</code>', 'the same, with the position', '<code>iterable contents differ at index [0], expected: &lt;2&gt; but was: &lt;4&gt;</code>'],
  ['<code>assertEquals(3, result.size())</code>', 'only the element count', '<code>expected: &lt;3&gt; but was: &lt;2&gt;</code>'],
  ['<code>assertTrue(result.contains(4))</code>', 'presence of one element', '<code>expected: &lt;true&gt; but was: &lt;false&gt;</code>'],
])}
<p>When the order does not matter, compare <b>sets</b>: <code>assertEquals(Set.of(2, 4), new HashSet&lt;&gt;(result))</code>.</p>
${EXAM('a result list is a common part of tasks (“return the even numbers”, “remove duplicates”). One assertion for the whole list is clearer than checking each element separately.')}`),
      ex: [
        EX(LT([['parzyste_mieszane', 'assertEquals(List.of(2, 4, 6), Listy.parzyste(List.of(1, 2, 3, 4, 6)));'], ['bezDuplikatow_zachowujeKolejnosc', 'assertIterableEquals(List.of(3, 1, 2), Listy.bezDuplikatow(List.of(3, 1, 3, 2, 1)));'], ['odwroc_trzySlowa', 'assertEquals(List.of("c", "b", "a"), Listy.odwroc(List.of("a", "b", "c")));'], ['parzyste_brak_pustaLista', 'assertTrue(Listy.parzyste(List.of(1, 3)).isEmpty());']]), T('Całe listy porównane jedną asercją.', 'Whole lists compared with one assertion.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy <code>assertEquals(List.of(1, 2), wynik)</code> przejdzie?', 'When does <code>assertEquals(List.of(1, 2), wynik)</code> pass?'), [T('gdy wynik ma elementy 1, 2 w tej kolejności', 'when the result has elements 1, 2 in this order'), T('gdy wynik zawiera 1 i 2 w dowolnej kolejności', 'when the result contains 1 and 2 in any order'), T('gdy wynik ma 2 elementy', 'when the result has 2 elements'), T('tylko gdy wynik to ta sama lista', 'only when the result is the same list')], T('Równość list = te same elementy na tych samych pozycjach.', 'List equality = the same elements in the same positions.')),
        QZ(1, T('Którą metodą sprawdzisz liczbę elementów listy?', 'Which method gives the number of list elements?'), ['size()', 'length()', 'length', 'count()'], T('Listy: <code>size()</code>; tablice: <code>length</code>; napisy: <code>length()</code>.', 'Lists: <code>size()</code>; arrays: <code>length</code>; strings: <code>length()</code>.')),
        QZ(1, T('Jak porównać zawartość dwóch list bez względu na kolejność?', 'How do you compare two lists ignoring the order?'), [T('zamienić obie na zbiory (Set) i porównać', 'turn both into sets and compare'), 'assertEquals(a, b)', 'assertSame(a, b)', 'assertIterableEquals(a, b)'], T('Zbiór nie pamięta kolejności. Uwaga: gubi też duplikaty – wtedy lepiej posortować obie listy.', 'A set does not remember order. Note: it also drops duplicates – then sorting both lists is better.')),
        FILL(1, T('Uzupełnij oczekiwaną listę liczb parzystych.', 'Complete the expected list of even numbers.'), LT([['parzyste', 'assertEquals(List.of(___), Listy.parzyste(List.of(5, 8, 2, 7)));']]), [['8, 2', '8,2']], T('Parzyste w kolejności z wejścia: 8, potem 2.', 'Even numbers in input order: 8, then 2.')),
        FILL(1, T('Uzupełnij asercję, że wynik nie zawiera duplikatu liczby 3 (lista ma 2 elementy).', 'Complete the assertion that the result has no duplicate 3 (the list has 2 elements).'), LT([['bezDuplikatow_rozmiar', 'assertEquals(2, Listy.bezDuplikatow(List.of(3, 3, 5)).___());']]), ['size'], T('<code>.size()</code> – liczba elementów listy.', '<code>.size()</code> – the number of list elements.')),
        RES(2, LT([['odwroc', 'assertEquals(List.of("b", "a"), Listy.odwroc(List.of("a", "b")));'], ['parzyste_kolejnosc', 'assertEquals(List.of(4, 2), Listy.parzyste(List.of(2, 4)));'], ['parzyste_zero', 'assertEquals(List.of(0), Listy.parzyste(List.of(0, 1)));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('<code>parzyste</code> zachowuje kolejność wejścia: [2, 4], a test oczekuje [4, 2]. Zero jest parzyste.', '<code>parzyste</code> keeps the input order: [2, 4], but the test expects [4, 2]. Zero is even.')),
        WHICH(2, LT([['bezDup_pusta', 'assertEquals(List.of(), Listy.bezDuplikatow(List.of()));'], ['bezDup_kolejnosc', 'assertEquals(List.of(1, 2), Listy.bezDuplikatow(List.of(2, 1, 2)));'], ['bezDup_zbiory', 'assertEquals(Set.of(1, 2), new HashSet<>(Listy.bezDuplikatow(List.of(2, 1, 2))));']]), ['bezDup_kolejnosc()', 'bezDup_zbiory()', '—', 'bezDup_pusta(), bezDup_kolejnosc()'], T('Wynik to [2, 1] – lista z inną kolejnością nie jest równa [1, 2]. Porównanie zbiorów kolejność ignoruje.', 'The result is [2, 1] – a list in a different order does not equal [1, 2]. Comparing sets ignores order.')),
        BUG(2, { 'Listy.java': LISTY.replace('if (x % 2 == 0) {', 'if (x % 2 == 1) {'), 'ListyTest.java': JT('kolekcje', 'ListyTest', [['parzyste', 'assertEquals(List.of(2, 4), Listy.parzyste(List.of(1, 2, 3, 4)));']]) }, 'if (x % 2 == 1) {', 'if (x % 2 == 0) {', T('Parzyste mają resztę z dzielenia przez 2 równą 0.', 'Even numbers have a remainder of 0 when divided by 2.'), { file: 'Listy.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('kolekcje', 'List<Integer> a = new ArrayList<>(List.of(1, 2, 3));\nList<Integer> b = List.of(1, 2, 3);\nSystem.out.println(a.equals(b));\nSystem.out.println(a == b);\nSystem.out.println(a);') }, ['true\nfalse\n[1, 2, 3]', 'false\nfalse\n[1, 2, 3]', 'true\ntrue\n[1, 2, 3]', 'true\nfalse\n{1, 2, 3}'], T('<code>equals</code> porównuje zawartość (równa), <code>==</code> referencje (dwa obiekty). Lista wypisuje się w nawiasach kwadratowych.', '<code>equals</code> compares contents (equal), <code>==</code> references (two objects). A list prints in square brackets.')),
        TESTS(2, T('Napisz test <code>bezDuplikatow</code>: z [4, 1, 4, 1, 9] ma powstać [4, 1, 9] (kolejność pierwszych wystąpień).', 'Write a test of <code>bezDuplikatow</code>: [4, 1, 4, 1, 9] must become [4, 1, 9] (order of first occurrences).'),
          { 'Listy.java': LISTY }, 'ListyTest.java', JT('kolekcje', 'ListyTest', [['bezDuplikatow_zachowujeKolejnosc', '']], { imports: ['java.util.List'] }),
          JT('kolekcje', 'ListyTest', [['bezDuplikatow_zachowujeKolejnosc', 'assertEquals(List.of(4, 1, 9), Listy.bezDuplikatow(List.of(4, 1, 4, 1, 9)));']]),
          [[T('nie usuwa duplikatów', 'does not remove duplicates'), 'if (!wynik.contains(x)) {', 'if (true) {'], [T('sortuje wynik', 'sorts the result'), '        return wynik;\n    }\n\n    public static List<String>', '        Collections.sort(wynik);\n        return wynik;\n    }\n\n    public static List<String>'], [T('gubi ostatni element', 'loses the last element'), 'for (int x : liczby) {\n            if (!wynik.contains(x)) {', 'for (int x : liczby.subList(0, liczby.size() - 1)) {\n            if (!wynik.contains(x)) {']],
          T('Jedna asercja na całą listę wykrywa i duplikaty, i zmienioną kolejność, i zgubiony element.', 'One assertion on the whole list catches duplicates, a changed order and a lost element.')),
        IMPL(3, T('Napisz <code>parzyste</code>: nowa lista liczb parzystych w kolejności z wejścia.', 'Write <code>parzyste</code>: a new list of even numbers in input order.'),
          { 'ListyTest.java': JT('kolekcje', 'ListyTest', [['parzyste_mieszane', 'assertEquals(List.of(2, 4, 6), Listy.parzyste(List.of(1, 2, 3, 4, 6)));'], ['parzyste_ujemne', 'assertEquals(List.of(-2, 0), Listy.parzyste(List.of(-3, -2, 0)));'], ['parzyste_brak', 'assertEquals(List.of(), Listy.parzyste(List.of(1, 3, 5)));']]) }, 'Listy.java',
          PK('kolekcje', 'public class Listy {\n\n    public static List<Integer> parzyste(List<Integer> liczby) {\n        return new ArrayList<>();\n    }\n}'), PK('kolekcje', 'public class Listy {\n\n    public static List<Integer> parzyste(List<Integer> liczby) {\n        List<Integer> wynik = new ArrayList<>();\n        for (int x : liczby) {\n            if (x % 2 == 0) {\n                wynik.add(x);\n            }\n        }\n        return wynik;\n    }\n}'),
          T('Pętla po liczbach i <code>if (x % 2 == 0) wynik.add(x);</code>. Uwaga: <code>-3 % 2</code> w Javie to −1, więc warunek <code>x % 2 == 1</code> nie zadziałałby dla ujemnych nieparzystych.', 'Loop over the numbers and <code>if (x % 2 == 0) wynik.add(x);</code>. Note: <code>-3 % 2</code> in Java is −1, so <code>x % 2 == 1</code> would fail for negative odd numbers.')),
        TESTS(3, T('Napisz testy <code>odwroc</code>: trzy słowa odwrócone oraz test, że lista wejściowa się <b>nie</b> zmienia.', 'Write tests of <code>odwroc</code>: three words reversed and a test that the input list does <b>not</b> change.'),
          { 'Listy.java': LISTY }, 'ListyTest.java', JT('kolekcje', 'ListyTest', [], { imports: ['org.junit.jupiter.api.Test', 'java.util.ArrayList', 'java.util.List'] }),
          JT('kolekcje', 'ListyTest', [['odwroc_trzySlowa', 'assertEquals(List.of("c", "b", "a"), Listy.odwroc(List.of("a", "b", "c")));'], ['odwroc_nieZmieniaWejscia', 'List<String> dane = new ArrayList<>(List.of("x", "y"));\nListy.odwroc(dane);\nassertEquals(List.of("x", "y"), dane);']]),
          [[T('odwraca oryginał', 'reverses the original'), 'List<String> wynik = new ArrayList<>(slowa);', 'List<String> wynik = slowa;'], [T('nie odwraca', 'does not reverse'), 'Collections.reverse(wynik);', ';'], [T('sortuje zamiast odwracać', 'sorts instead of reversing'), 'Collections.reverse(wynik);', 'Collections.sort(wynik);']],
          T('[a, b, c] → [c, b, a]: brak odwrócenia i sortowanie dadzą [a, b, c]. Test listy wejściowej (zmiennej <code>ArrayList</code>) wykrywa brak kopii.', 'The input [a, b, c] → [c, b, a]: sorting gives [a, b, c], so it is caught. The input test catches the missing copy.'), { min: 2 }),
        QZ(3, T('Test <code>assertEquals(3, Listy.bezDuplikatow(dane).size())</code> jest zielony. Czego <b>nie</b> sprawdza?', 'The test <code>assertEquals(3, Listy.bezDuplikatow(dane).size())</code> is green. What does it <b>not</b> check?'), [T('jakie elementy są w liście i w jakiej kolejności', 'which elements are in the list and in what order'), T('liczby elementów', 'the number of elements'), T('czy lista nie jest null', 'that the list is not null'), T('czy metoda się nie wysypała', 'that the method did not crash')], T('Lista [7, 7, 7] też ma rozmiar 3. Lepiej porównać całą listę.', 'The list [7, 7, 7] also has size 3. Better compare the whole list.')),
      ],
    },
    {
      id: 'java-dodaj-usun', title: T('Dodawanie i usuwanie obiektów', 'Adding and removing objects'),
      theory: T(`<p>Gdy lista przechowuje <b>obiekty</b>, sprawdzasz jej stan po operacjach: liczbę elementów i zawartość. Metody <code>contains</code>, <code>indexOf</code>, <code>remove(Object)</code> i <code>assertEquals</code> na listach używają <code>equals</code> – dlatego klasa <code>Produkt</code> go nadpisuje:</p>
${PRE(PRODUKT)}
${PRE(JT('kolekcje', 'MagazynTest', [['usun_istniejacy_zmniejszaLiczbe', 'assertTrue(m.usun("ser"));\nassertEquals(2, m.liczba());'], ['usun_brak_zwracaFalse', 'assertFalse(m.usun("masło"));\nassertEquals(3, m.liczba());'], ['tanszeNiz_6', 'assertEquals(List.of(new Produkt("mleko", 4), new Produkt("chleb", 5)), m.tanszeNiz(6));']], MG_INIT))}
${TIP('bez <code>equals</code> dwa produkty „mleko, 4 zł” utworzone przez <code>new</code> są różne – <code>assertEquals</code> list z nowymi obiektami byłby czerwony. Pamiętaj też o <code>hashCode</code> (potrzebny w <code>HashSet</code> i <code>HashMap</code>).')}`,
      `<p>When a list stores <b>objects</b>, you check its state after operations: the element count and the contents. <code>contains</code>, <code>indexOf</code>, <code>remove(Object)</code> and <code>assertEquals</code> on lists use <code>equals</code> – that is why <code>Produkt</code> overrides it:</p>
${PRE(PRODUKT)}
${PRE(JT('kolekcje', 'MagazynTest', [['usun_istniejacy_zmniejszaLiczbe', 'assertTrue(m.usun("ser"));\nassertEquals(2, m.liczba());'], ['usun_brak_zwracaFalse', 'assertFalse(m.usun("masło"));\nassertEquals(3, m.liczba());'], ['tanszeNiz_6', 'assertEquals(List.of(new Produkt("mleko", 4), new Produkt("chleb", 5)), m.tanszeNiz(6));']], MG_INIT))}
${TIP('without <code>equals</code> two “mleko, 4 zł” products created with <code>new</code> are different – <code>assertEquals</code> of lists with new objects would be red. Remember <code>hashCode</code> too (needed by <code>HashSet</code> and <code>HashMap</code>).')}`),
      ex: [
        EX(MG([['liczba_poDodaniuTrzech_3', 'assertEquals(3, m.liczba());'], ['usun_istniejacy_zmniejszaLiczbe', 'assertTrue(m.usun("ser"));\nassertEquals(2, m.liczba());'], ['usun_brak_zwracaFalse', 'assertFalse(m.usun("masło"));\nassertEquals(3, m.liczba());'], ['tanszeNiz_6', 'assertEquals(List.of(new Produkt("mleko", 4), new Produkt("chleb", 5)), m.tanszeNiz(6));']], MG_INIT), T('Stan magazynu po dodaniu i usuwaniu oraz lista wynikowa obiektów.', 'The warehouse state after adding and removing, and a result list of objects.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Z jakiej metody korzysta <code>lista.contains(new Produkt("ser", 12))</code>?', 'Which method does <code>lista.contains(new Produkt("ser", 12))</code> use?'), ['equals', 'toString', 'compareTo', 'hashCode'], T('<code>contains</code> porównuje elementy przez <code>equals</code>.', '<code>contains</code> compares elements with <code>equals</code>.')),
        QZ(1, T('Magazyn ma 3 produkty. Usuwamy istniejący. Ile powinno zostać?', 'The warehouse has 3 products. We remove an existing one. How many should remain?'), ['2', '3', '1', '0'], T('Jeden mniej: 2.', 'One fewer: 2.')),
        QZ(1, T('Co powinna zwrócić <code>usun("masło")</code>, gdy masła nie ma w magazynie?', 'What should <code>usun("masło")</code> return when there is no butter?'), ['false', 'true', 'null', T('wyjątek', 'an exception')], T('Metoda sygnalizuje wynikiem <code>boolean</code>, czy coś usunęła.', 'The method reports with a <code>boolean</code> whether it removed something.')),
        FILL(1, T('Uzupełnij oczekiwaną liczbę produktów po usunięciu chleba.', 'Complete the expected number of products after removing the bread.'), MG([['usun_chleb', 'm.usun("chleb");\nassertEquals(___, m.liczba());']], MG_INIT), ['2'], T('3 − 1 = 2.', '3 − 1 = 2.')),
        FILL(1, T('Uzupełnij asercję: usunięcie nieistniejącego produktu zwraca <code>false</code>.', 'Complete the assertion: removing a missing product returns <code>false</code>.'), MG([['usun_brak', '___(m.usun("kawa"));']], MG_INIT), ['assertFalse'], T('<code>assertFalse(m.usun("kawa"));</code>', '<code>assertFalse(m.usun("kawa"));</code>')),
        RES(2, MG([['tanszeNiz_5', 'assertEquals(List.of(new Produkt("mleko", 4)), m.tanszeNiz(5));'], ['tanszeNiz_100', 'assertEquals(3, m.tanszeNiz(100).size());'], ['tanszeNiz_1', 'assertEquals(List.of(), m.tanszeNiz(1));'], ['tanszeNiz_12', 'assertEquals(3, m.tanszeNiz(12).size());']], MG_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„Tańsze niż 12” to ostro mniej – ser za 12 zł się nie łapie, zostają 2 produkty.', '“Cheaper than 12” means strictly less – the 12 zł cheese does not count, 2 products remain.')),
        WHICH(2, { 'Produkt.java': PK('kolekcje', PRODUKT.slice(0, PRODUKT.indexOf('    @Override\n    public boolean equals')) + '}', { noAuto: true }), 'ProduktTest.java': JT('kolekcje', 'ProduktTest', [['takieSame_equals', 'assertEquals(new Produkt("ser", 12), new Produkt("ser", 12));'], ['tenSam_equals', 'Produkt p = new Produkt("ser", 12);\nassertEquals(p, p);'], ['lista_contains', 'List<Produkt> l = List.of(new Produkt("ser", 12));\nassertTrue(l.contains(new Produkt("ser", 12)));']]) }, ['lista_contains(), takieSame_equals()', 'takieSame_equals()', 'tenSam_equals()', '—'], T('Ta wersja <code>Produkt</code> <b>nie ma</b> <code>equals</code> – porównywane są referencje. Przechodzi tylko porównanie obiektu z samym sobą.', 'This version of <code>Produkt</code> has <b>no</b> <code>equals</code> – references are compared. Only comparing an object with itself passes.')),
        BUG(2, MG([['usun_ser_zostajaMlekoIChleb', 'm.usun("ser");\nassertEquals(List.of(new Produkt("mleko", 4), new Produkt("chleb", 5)), m.tanszeNiz(100));']], MG_INIT, MAGAZYN.replace('produkty.remove(i);', 'produkty.remove(0);')), 'produkty.remove(0);', 'produkty.remove(i);', T('Metoda znajduje właściwy indeks <code>i</code>, ale usuwa zawsze pierwszy produkt. Liczba się zgadza, zawartość – nie.', 'The method finds the right index <code>i</code> but always removes the first product. The count is right, the contents are not.'), { file: 'Magazyn.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('kolekcje', 'List<Produkt> l = new ArrayList<>();\nl.add(new Produkt("ser", 12));\nl.add(new Produkt("mleko", 4));\nl.remove(new Produkt("ser", 12));\nSystem.out.println(l);'), 'Produkt.java': PROD }, ['[mleko (4 zł)]', '[ser (12 zł), mleko (4 zł)]', '[]', '[mleko]'], T('<code>remove(Object)</code> szuka przez <code>equals</code> – nowy „ser, 12” jest równy temu z listy. Lista wypisuje się przez <code>toString</code> produktów.', '<code>remove(Object)</code> searches with <code>equals</code> – the new “ser, 12” equals the one in the list. The list prints using the products\' <code>toString</code>.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz testy <code>usun</code>: usunięcie istniejącego (true, liczba 2) i nieistniejącego (false, liczba 3).', 'Write tests of <code>usun</code>: removing an existing one (true, count 2) and a missing one (false, count 3).'),
          { 'Produkt.java': PROD, 'Magazyn.java': MAGAZYN }, 'MagazynTest.java', JT('kolekcje', 'MagazynTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test'] }, MG_INIT)),
          JT('kolekcje', 'MagazynTest', [['usun_istniejacy', 'assertTrue(m.usun("ser"));\nassertEquals(2, m.liczba());'], ['usun_brak', 'assertFalse(m.usun("masło"));\nassertEquals(3, m.liczba());']], MG_INIT),
          [[T('nie usuwa, ale zwraca true', 'does not remove but returns true'), 'produkty.remove(i);', ';', 'Magazyn.java'], [T('zwraca true dla braku', 'returns true when missing'), '        return false;\n    }\n\n    public int liczba', '        return true;\n    }\n\n    public int liczba', 'Magazyn.java'], [T('usuwa wszystko', 'removes everything'), 'produkty.remove(i);', 'produkty.clear();', 'Magazyn.java']],
          T('Sprawdź i wynik <code>usun</code>, i <code>liczba()</code> po operacji – mutanty psują albo jedno, albo drugie.', 'Check both the result of <code>usun</code> and <code>liczba()</code> after the operation – the mutants break one or the other.'), { min: 2 }),
        IMPL(3, T('Napisz metodę <code>equals</code> w klasie <code>Produkt</code>: produkty są równe, gdy mają tę samą nazwę i cenę.', 'Write <code>equals</code> in <code>Produkt</code>: products are equal when they have the same name and price.'),
          { 'ProduktTest.java': JT('kolekcje', 'ProduktTest', [['takieSame', 'assertEquals(new Produkt("ser", 12), new Produkt("ser", 12));'], ['innaCena', 'assertNotEquals(new Produkt("ser", 12), new Produkt("ser", 13));'], ['innaNazwa', 'assertNotEquals(new Produkt("ser", 12), new Produkt("sok", 12));'], ['innyTyp', 'assertNotEquals(new Produkt("ser", 12), "ser");'], ['wLiscie', 'assertTrue(List.of(new Produkt("ser", 12)).contains(new Produkt("ser", 12)));']]) }, 'Produkt.java',
          PK('kolekcje', PRODUKT.replace(PRODUKT.slice(PRODUKT.indexOf('        if (!(o instanceof Produkt))'), PRODUKT.indexOf('    @Override\n    public int hashCode')), '        return false;\n    }\n\n'), { imports: ['java.util.Objects'], noAuto: true }), PROD,
          T('<code>if (!(o instanceof Produkt)) return false;</code>, rzutowanie <code>Produkt p = (Produkt) o;</code> i <code>nazwa.equals(p.nazwa) &amp;&amp; cena == p.cena</code>.', '<code>if (!(o instanceof Produkt)) return false;</code>, the cast <code>Produkt p = (Produkt) o;</code> and <code>nazwa.equals(p.nazwa) &amp;&amp; cena == p.cena</code>.')),
        TESTS(3, T('Napisz test <code>tanszeNiz(6)</code> porównujący całą listę wynikową (mleko 4 zł, chleb 5 zł) oraz test granicy: <code>tanszeNiz(12)</code> nie zawiera sera za 12 zł.', 'Write a test of <code>tanszeNiz(6)</code> comparing the whole result list (mleko 4, chleb 5) and a boundary test: <code>tanszeNiz(12)</code> does not contain the 12 zł cheese.'),
          { 'Produkt.java': PROD, 'Magazyn.java': MAGAZYN }, 'MagazynTest.java', JT('kolekcje', 'MagazynTest', [], Object.assign({ imports: ['org.junit.jupiter.api.Test', 'java.util.List'] }, MG_INIT)),
          JT('kolekcje', 'MagazynTest', [['tanszeNiz_6', 'assertEquals(List.of(new Produkt("mleko", 4), new Produkt("chleb", 5)), m.tanszeNiz(6));'], ['tanszeNiz_12_bezSera', 'assertFalse(m.tanszeNiz(12).contains(new Produkt("ser", 12)));']], MG_INIT),
          [[T('<= zamiast <', '<= instead of <'), 'if (p.getCena() < cena) {', 'if (p.getCena() <= cena) {', 'Magazyn.java'], [T('droższe zamiast tańszych', 'more expensive instead of cheaper'), 'if (p.getCena() < cena) {', 'if (p.getCena() > cena) {', 'Magazyn.java'], [T('tylko pierwszy pasujący', 'only the first match'), '                wynik.add(p);\n            }\n        }\n        return wynik;', '                wynik.add(p);\n                break;\n            }\n        }\n        return wynik;', 'Magazyn.java']],
          T('Porównanie całej listy wykrywa „tylko pierwszy”, a test z ceną 12 – pomyłkę <code>&lt;=</code>.', 'Comparing the whole list catches “only the first”, and the 12 test – the <code>&lt;=</code> mistake.'), { min: 2 }),
        QZ(3, T('Klasa nadpisuje <code>equals</code>, ale nie <code>hashCode</code>. Co może się zepsuć?', 'A class overrides <code>equals</code> but not <code>hashCode</code>. What may break?'), [T('HashSet i HashMap mogą nie znaleźć równego obiektu', 'HashSet and HashMap may not find an equal object'), T('assertEquals przestanie działać', 'assertEquals stops working'), T('lista.contains przestanie działać', 'list.contains stops working'), T('nic', 'nothing')], T('Kolekcje haszujące najpierw szukają kubełka po <code>hashCode</code>. Równe obiekty muszą mieć równe <code>hashCode</code>.', 'Hashing collections first find a bucket by <code>hashCode</code>. Equal objects must have equal <code>hashCode</code>.')),
      ],
    },
    {
      id: 'java-zbiory', title: T('Mapy i zbiory', 'Maps and sets'),
      theory: T(`<p><b>Mapa</b> (<code>Map</code>) trzyma pary klucz → wartość, <b>zbiór</b> (<code>Set</code>) – elementy bez powtórzeń. <code>TreeMap</code> i <code>TreeSet</code> trzymają elementy posortowane, więc ich wypisanie zawsze wygląda tak samo:</p>
${PRE(SLOWNIK)}
${TABLE(['asercja', 'co sprawdza'], [
  ['<code>assertEquals(2, mapa.get("kot"))</code>', 'wartość dla klucza'],
  ['<code>assertNull(mapa.get("pies"))</code>', 'brak klucza – <code>get</code> zwraca <code>null</code>'],
  ['<code>assertTrue(mapa.containsKey("kot"))</code>', 'obecność klucza'],
  ['<code>assertEquals(Map.of("a", 1, "b", 2), mapa)</code>', 'cała mapa (kolejność nie ma znaczenia)'],
  ['<code>assertEquals(Set.of(\'a\', \'k\'), zbior)</code>', 'cały zbiór (kolejność nie ma znaczenia)'],
])}
${TIP('<code>HashMap</code> nie gwarantuje kolejności przy wypisywaniu. Nie testuj <code>toString()</code> takiej mapy – porównuj ją z <code>Map.of(…)</code>.')}`,
      `<p>A <b>map</b> (<code>Map</code>) holds key → value pairs, a <b>set</b> (<code>Set</code>) – elements without repetition. <code>TreeMap</code> and <code>TreeSet</code> keep elements sorted, so printing them always looks the same:</p>
${PRE(SLOWNIK)}
${TABLE(['assertion', 'checks'], [
  ['<code>assertEquals(2, map.get("kot"))</code>', 'the value for a key'],
  ['<code>assertNull(map.get("pies"))</code>', 'a missing key – <code>get</code> returns <code>null</code>'],
  ['<code>assertTrue(map.containsKey("kot"))</code>', 'presence of a key'],
  ['<code>assertEquals(Map.of("a", 1, "b", 2), map)</code>', 'the whole map (order does not matter)'],
  ['<code>assertEquals(Set.of(\'a\', \'k\'), set)</code>', 'the whole set (order does not matter)'],
])}
${TIP('<code>HashMap</code> does not guarantee the printing order. Do not test the <code>toString()</code> of such a map – compare it with <code>Map.of(…)</code>.')}`),
      ex: [
        EX(TX([['licz_kotKot', 'assertEquals(2, Teksty.licz("Kot ma kot").get("kot"));'], ['licz_brakSlowa_null', 'assertNull(Teksty.licz("Kot ma kot").get("pies"));'], ['licz_calaMapa', 'assertEquals(Map.of("ala", 1, "ma", 1, "kota", 1), Teksty.licz("Ala ma kota"));'], ['wspolne_kotLot', "assertEquals(Set.of('o', 't'), Teksty.wspolne(\"kot\", \"lot\"));"]]), T('Wartości w mapie, brak klucza, cała mapa i zbiór.', 'Map values, a missing key, the whole map and a set.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Co zwraca <code>mapa.get("pies")</code>, gdy klucza „pies” nie ma?', 'What does <code>map.get("pies")</code> return when there is no “pies” key?'), ['null', '0', T('wyjątek', 'an exception'), '""'], T('<code>get</code> zwraca <code>null</code>. <code>getOrDefault("pies", 0)</code> dałoby 0.', '<code>get</code> returns <code>null</code>. <code>getOrDefault("pies", 0)</code> would give 0.')),
        QZ(1, T('Co wypisze <code>Set.of(3, 1, 2)</code> wstawione do <code>TreeSet</code>?', 'What does <code>Set.of(3, 1, 2)</code> put into a <code>TreeSet</code> print?'), ['[1, 2, 3]', '[3, 1, 2]', '{1, 2, 3}', T('kolejność losowa', 'a random order')], T('<code>TreeSet</code> sortuje elementy.', '<code>TreeSet</code> sorts the elements.')),
        QZ(1, T('Czy <code>assertEquals(Map.of("a", 1, "b", 2), Map.of("b", 2, "a", 1))</code> przejdzie?', 'Does <code>assertEquals(Map.of("a", 1, "b", 2), Map.of("b", 2, "a", 1))</code> pass?'), [T('tak – mapy są równe, gdy mają te same pary', 'yes – maps are equal when they have the same pairs'), T('nie – kolejność się różni', 'no – the order differs'), T('tylko dla TreeMap', 'only for TreeMap'), T('błąd kompilacji', 'a compile error')], T('Równość map nie zależy od kolejności par.', 'Map equality does not depend on the pair order.')),
        FILL(1, T('Uzupełnij liczbę wystąpień słowa „ma”.', 'Complete the count of the word “ma”.'), TX([['licz_ma', 'assertEquals(___, Teksty.licz("ma ma ma kot").get("ma"));']]), ['3'], T('„ma” występuje 3 razy.', '“ma” occurs 3 times.')),
        FILL(1, T('Uzupełnij asercję sprawdzającą obecność klucza „kot”.', 'Complete the assertion checking that the “kot” key is present.'), TX([['licz_maKlucz', 'assertTrue(Teksty.licz("kot i pies").___("kot"));']]), ['containsKey'], T('<code>containsKey("kot")</code> zwraca <code>true</code>, gdy klucz jest w mapie.', '<code>containsKey("kot")</code> returns <code>true</code> when the key is in the map.')),
        RES(2, TX([['licz_wielkieLitery', 'assertEquals(2, Teksty.licz("Kot KOT").get("kot"));'], ['licz_podwojnaSpacja', 'assertEquals(2, Teksty.licz("a  b").size());'], ['licz_pusty', 'assertEquals(0, Teksty.licz("").size());'], ['licz_kropka', 'assertEquals(2, Teksty.licz("kot kot.").get("kot"));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('„kot.” z kropką to inne słowo niż „kot” – licznik „kot” wynosi 1. Wielkie litery i puste fragmenty są obsłużone.', '“kot.” with a dot is a different word than “kot” – the “kot” count is 1. Capitals and empty pieces are handled.')),
        WHICH(2, TX([['wspolne_brak', 'assertEquals(Set.of(), Teksty.wspolne("abc", "xyz"));'], ['wspolne_powtorzenia', "assertEquals(Set.of('a'), Teksty.wspolne(\"aaa\", \"a\"));"], ['wspolne_wielkosc', "assertEquals(Set.of('a'), Teksty.wspolne(\"A\", \"a\"));"]]), ['wspolne_wielkosc()', 'wspolne_powtorzenia()', '—', 'wspolne_brak(), wspolne_wielkosc()'], T('„A” i „a” to różne znaki – zbiór wspólnych jest pusty. Zbiór sam usuwa powtórzenia.', '“A” and “a” are different characters – the common set is empty. A set removes repetitions itself.')),
        BUG(2, { 'Teksty.java': SLOWNIK.replace('wynik.put(s, wynik.getOrDefault(s, 0) + 1);', 'wynik.put(s, 1);'), 'TekstyTest.java': JT('kolekcje', 'TekstyTest', [['licz_dwaRazy', 'assertEquals(2, Teksty.licz("kot kot").get("kot"));']]) }, 'wynik.put(s, 1);', 'wynik.put(s, wynik.getOrDefault(s, 0) + 1);', T('Każde wystąpienie nadpisuje licznik jedynką. Trzeba dodać 1 do dotychczasowej wartości: <code>getOrDefault(s, 0) + 1</code>.', 'Each occurrence overwrites the counter with 1. You must add 1 to the current value: <code>getOrDefault(s, 0) + 1</code>.'), { file: 'Teksty.java', noerr: true }),
        OUT(2, { 'Main.java': MAIN('kolekcje', 'System.out.println(Teksty.licz("Ala ma kota a kot ma Ale"));'), 'Teksty.java': SLOWNIK }, ['{a=1, ala=1, ale=1, kot=1, kota=1, ma=2}', '{ala=1, ma=2, kota=1, a=1, kot=1, ale=1}', '{Ala=1, Ale=1, a=1, kot=1, kota=1, ma=2}', '{a=1, ala=1, ale=1, kot=2, ma=2}'], T('<code>TreeMap</code> wypisuje klucze alfabetycznie, a wszystkie słowa są zamienione na małe litery.', '<code>TreeMap</code> prints keys alphabetically, and all words are lower-cased.'), { main: 'Main.java' }),
        TESTS(2, T('Napisz testy <code>licz</code>: słowo występujące 2 razy (z różną wielkością liter) i brak słowa (<code>null</code>).', 'Write tests of <code>licz</code>: a word occurring twice (with different case) and a missing word (<code>null</code>).'),
          { 'Teksty.java': SLOWNIK }, 'TekstyTest.java', JT('kolekcje', 'TekstyTest', [], { imports: ['org.junit.jupiter.api.Test'] }),
          JT('kolekcje', 'TekstyTest', [['licz_kotKOT_2', 'assertEquals(2, Teksty.licz("kot KOT").get("kot"));'], ['licz_brak_null', 'assertNull(Teksty.licz("kot").get("pies"));']]),
          [[T('nie zamienia na małe litery', 'does not lower-case'), 'tekst.toLowerCase().split(" ")', 'tekst.split(" ")'], [T('zawsze 1', 'always 1'), 'wynik.put(s, wynik.getOrDefault(s, 0) + 1);', 'wynik.put(s, 1);'], [T('brak słowa daje 0', 'a missing word gives 0'), '        return wynik;\n    }\n\n    // litery', '        wynik.put("pies", 0);\n        return wynik;\n    }\n\n    // litery']],
          T('„kot KOT” → 2 sprawdza i liczenie, i małe litery. <code>assertNull(…get("pies"))</code> pilnuje braku klucza.', '“kot KOT” → 2 checks both counting and lower-casing. <code>assertNull(…get("pies"))</code> guards the missing key.'), { min: 2 }),
        IMPL(3, T('Napisz <code>wspolne(a, b)</code>: zbiór znaków występujących w obu słowach (posortowany – <code>TreeSet</code>).', 'Write <code>wspolne(a, b)</code>: the set of characters occurring in both words (sorted – <code>TreeSet</code>).'),
          { 'TekstyTest.java': JT('kolekcje', 'TekstyTest', [['wspolne_kotLot', "assertEquals(Set.of('o', 't'), Teksty.wspolne(\"kot\", \"lot\"));"], ['wspolne_brak', 'assertTrue(Teksty.wspolne("abc", "xyz").isEmpty());'], ['wspolne_powtorzenia', "assertEquals(Set.of('a'), Teksty.wspolne(\"aaa\", \"bab\"));"], ['wspolne_kolejnosc', 'assertEquals("[a, k]", Teksty.wspolne("kapa", "ak").toString());']]) }, 'Teksty.java',
          PK('kolekcje', 'public class Teksty {\n\n    public static Set<Character> wspolne(String a, String b) {\n        return new TreeSet<>();\n    }\n}'), PK('kolekcje', 'public class Teksty {\n\n    public static Set<Character> wspolne(String a, String b) {\n        Set<Character> wynik = new TreeSet<>();\n        for (char c : a.toCharArray()) {\n            if (b.indexOf(c) >= 0) {\n                wynik.add(c);\n            }\n        }\n        return wynik;\n    }\n}'),
          T('Pętla po znakach <code>a</code>; jeśli <code>b.indexOf(c) &gt;= 0</code>, dodaj do <code>TreeSet</code>. Zbiór sam pominie powtórzenia i posortuje znaki.', 'Loop over the characters of <code>a</code>; if <code>b.indexOf(c) &gt;= 0</code>, add to a <code>TreeSet</code>. The set skips repetitions and sorts the characters itself.')),
        TESTS(3, T('Napisz test porównujący <b>całą</b> mapę dla tekstu „Ala ma kota ma” z <code>Map.of(…)</code>.', 'Write a test comparing the <b>whole</b> map for the text “Ala ma kota ma” with <code>Map.of(…)</code>.'),
          { 'Teksty.java': SLOWNIK }, 'TekstyTest.java', JT('kolekcje', 'TekstyTest', [['licz_calaMapa', '']], { imports: ['java.util.Map'] }),
          JT('kolekcje', 'TekstyTest', [['licz_calaMapa', 'assertEquals(Map.of("ala", 1, "ma", 2, "kota", 1), Teksty.licz("Ala ma kota ma"));']]),
          [[T('pomija słowo „ma”', 'skips the word “ma”'), 'if (!s.isEmpty()) {', 'if (!s.isEmpty() && !s.equals("ma")) {'], [T('zawsze 1', 'always 1'), 'wynik.put(s, wynik.getOrDefault(s, 0) + 1);', 'wynik.put(s, 1);'], [T('nie zamienia na małe', 'does not lower-case'), 'tekst.toLowerCase().split(" ")', 'tekst.split(" ")']],
          T('<code>assertEquals(Map.of("ala", 1, "ma", 2, "kota", 1), Teksty.licz("Ala ma kota ma"));</code> – jedna asercja pilnuje wszystkich kluczy i wartości.', '<code>assertEquals(Map.of("ala", 1, "ma", 2, "kota", 1), Teksty.licz("Ala ma kota ma"));</code> – one assertion guards all keys and values.')),
        OUT(3, { 'Main.java': MAIN('kolekcje', 'List<String> l = List.of("a", "b");\ntry {\n    l.add("c");\n} catch (UnsupportedOperationException e) {\n    System.out.println("niezmienna");\n}\nList<String> k = new ArrayList<>(l);\nk.add("c");\nSystem.out.println(k);') }, ['niezmienna\n[a, b, c]', '[a, b, c]\n[a, b, c]', 'niezmienna\n[a, b]', '[a, b, c]'], T('<code>List.of</code> tworzy listę <b>niezmienną</b> – <code>add</code> rzuca <code>UnsupportedOperationException</code>. Kopia <code>new ArrayList&lt;&gt;(l)</code> jest już zwykłą, zmienną listą. Uwaga w testach: metoda, która modyfikuje przekazaną listę, wysypie się na <code>List.of</code>.', '<code>List.of</code> creates an <b>immutable</b> list – <code>add</code> throws <code>UnsupportedOperationException</code>. The copy <code>new ArrayList&lt;&gt;(l)</code> is an ordinary, mutable list. In tests: a method that modifies the list passed in will crash on <code>List.of</code>.')),
        QZ(3, T('Dlaczego test <code>assertEquals("{ala=1, ma=2}", mapa.toString())</code> jest ryzykowny dla <code>HashMap</code>?', 'Why is the test <code>assertEquals("{ala=1, ma=2}", map.toString())</code> risky for a <code>HashMap</code>?'), [T('kolejność wypisywania HashMap nie jest gwarantowana', 'the printing order of a HashMap is not guaranteed'), T('toString nie działa dla map', 'toString does not work for maps'), T('mapy nie mają metody toString', 'maps have no toString method'), T('nie jest ryzykowny', 'it is not risky')], T('Kolejność zależy od kodów haszujących i pojemności – może się zmienić po dodaniu elementu albo w innej wersji Javy. Porównuj z <code>Map.of</code> albo użyj <code>TreeMap</code>.', 'The order depends on hash codes and capacity – it may change after adding an element or in another Java version. Compare with <code>Map.of</code> or use <code>TreeMap</code>.')),
      ],
    },
  ],
});

// zadania praktyczne
const LTT = (tests, o) => JT('kolekcje', 'ListyTest', tests, o);
const MGT = (tests, o) => JT('kolekcje', 'MagazynTest', tests, o);
const TXT = (tests, o) => JT('kolekcje', 'TekstyTest', tests, o);
MORE('kolekcje', 0, [
  TESTS(1, T('Napisz test <code>parzyste</code>: z [1, 2, 3, 4] ma powstać [2, 4].', 'Write a test of <code>parzyste</code>: [1, 2, 3, 4] must give [2, 4].'), { 'Listy.java': LISTY }, 'ListyTest.java', LTT([['parzyste_1234', '']]),
    LTT([['parzyste_1234', 'assertEquals(List.of(2, 4), Listy.parzyste(List.of(1, 2, 3, 4)));']]),
    [[T('wybiera nieparzyste', 'picks odd numbers'), 'if (x % 2 == 0) {', 'if (x % 2 != 0) {'], [T('zwraca wejście', 'returns the input'), '        List<Integer> wynik = new ArrayList<>();\n        for (int x : liczby) {\n            if (x % 2 == 0) {', '        if (true) return liczby;\n        List<Integer> wynik = new ArrayList<>();\n        for (int x : liczby) {\n            if (x % 2 == 0) {']],
    T('Listy porównujesz przez <code>assertEquals(List.of(2, 4), wynik)</code> – <code>equals</code> list sprawdza elementy i kolejność.', 'You compare lists with <code>assertEquals(List.of(2, 4), result)</code> – list <code>equals</code> checks the elements and the order.')),
  TESTS(2, T('Napisz test <code>parzyste</code> dla nieposortowanych danych z liczbą ujemną: [4, -2, 8, 3] → [4, -2, 8] (ta sama kolejność).', 'Write a test of <code>parzyste</code> for unsorted data with a negative number: [4, -2, 8, 3] → [4, -2, 8] (the same order).'), { 'Listy.java': LISTY }, 'ListyTest.java', LTT([['parzyste_kolejnoscIUjemne', '']]),
    LTT([['parzyste_kolejnoscIUjemne', 'assertEquals(List.of(4, -2, 8), Listy.parzyste(List.of(4, -2, 8, 3)));']]),
    [[T('sortuje wynik', 'sorts the result'), '        return wynik;\n    }\n\n    public static List<Integer> bezDuplikatow', '        Collections.sort(wynik);\n        return wynik;\n    }\n\n    public static List<Integer> bezDuplikatow'], [T('pomija ujemne', 'skips negatives'), 'if (x % 2 == 0) {', 'if (x % 2 == 0 && x > 0) {']],
    T('Nieposortowane dane wykryją sortowanie wyniku, a −2 – pomijanie liczb ujemnych.', 'Unsorted data catches sorting the result, and −2 – skipping negative numbers.')),
]);
MORE('kolekcje', 1, [
  TESTS(1, T('<code>@BeforeEach</code> dodaje 3 produkty. Napisz testy: na starcie <code>liczba()</code> to 3, a po dodaniu masła – 4.', '<code>@BeforeEach</code> adds 3 products. Write tests: at the start <code>liczba()</code> is 3, and after adding butter – 4.'), { 'Produkt.java': PROD, 'Magazyn.java': MAGAZYN }, 'MagazynTest.java', MGT([['liczba_naStarcie_3', ''], ['liczba_poDodaniu_4', '']], MG_INIT),
    MGT([['liczba_naStarcie_3', 'assertEquals(3, m.liczba());'], ['liczba_poDodaniu_4', 'm.dodaj(new Produkt("masło", 9));\nassertEquals(4, m.liczba());']], MG_INIT),
    [[T('dodaj nic nie zapisuje', 'dodaj stores nothing'), 'produkty.add(p);', ';', 'Magazyn.java'], [T('liczba zawsze 3', 'liczba always 3'), 'return produkty.size();', 'return 3;', 'Magazyn.java']],
    T('Pole <code>m</code> jest gotowe po <code>@BeforeEach</code> – sprawdź liczbę, dodaj produkt i sprawdź ponownie.', 'The <code>m</code> field is ready after <code>@BeforeEach</code> – check the count, add a product and check again.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Magazyn</code> metodę <code>public boolean zmienCene(String nazwa, int nowaCena)</code>. Pola <code>Produkt</code> są <code>final</code>, więc trzeba podmienić element listy na nowy obiekt (<code>produkty.set(i, …)</code>).', 'The tests are ready. Add <code>public boolean zmienCene(String nazwa, int nowaCena)</code> to the <code>Magazyn</code> class. <code>Produkt</code> fields are <code>final</code>, so you must replace the list element with a new object (<code>produkty.set(i, …)</code>).'), { 'Produkt.java': PROD, 'MagazynTest.java': MGT([['zmienCene_istniejacy', 'assertTrue(m.zmienCene("ser", 3));\nassertEquals(List.of(new Produkt("ser", 3)), m.tanszeNiz(4));'], ['zmienCene_kolejnoscBezZmian', 'm.zmienCene("mleko", 6);\nassertEquals(List.of(new Produkt("mleko", 6), new Produkt("chleb", 5)), m.tanszeNiz(10));'], ['zmienCene_brak', 'assertFalse(m.zmienCene("kawa", 1));\nassertEquals(3, m.liczba());']], MG_INIT) }, 'Magazyn.java', MAGAZYN.replace('    public int liczba() {', '    // TODO: public boolean zmienCene(String nazwa, int nowaCena)\n\n    public int liczba() {'), MAGAZYN.replace('    public int liczba() {', '    public boolean zmienCene(String nazwa, int nowaCena) {\n        for (int i = 0; i < produkty.size(); i++) {\n            if (produkty.get(i).getNazwa().equals(nazwa)) {\n                produkty.set(i, new Produkt(nazwa, nowaCena));\n                return true;\n            }\n        }\n        return false;\n    }\n\n    public int liczba() {'), T('Pętla z indeksem jak w <code>usun</code>, ale zamiast <code>remove(i)</code> – <code>produkty.set(i, new Produkt(nazwa, nowaCena))</code>; kolejność listy zostaje.', 'An indexed loop like in <code>usun</code>, but instead of <code>remove(i)</code> – <code>produkty.set(i, new Produkt(nazwa, nowaCena))</code>; the list order stays.')),
]);
MORE('kolekcje', 2, [
  TESTS(2, T('Napisz testy <code>wspolne</code>: dla „kot” i „tok” zbiór {k, o, t}, a dla „abc” i „xyz” – pusty zbiór.', 'Write tests of <code>wspolne</code>: for “kot” and “tok” the set {k, o, t}, and for “abc” and “xyz” – an empty set.'), { 'Teksty.java': SLOWNIK }, 'TekstyTest.java', TXT([['wspolne_kotTok', ''], ['wspolne_brak', '']]),
    TXT([['wspolne_kotTok', 'assertEquals(Set.of(\'k\', \'o\', \'t\'), Teksty.wspolne("kot", "tok"));'], ['wspolne_brak', 'assertTrue(Teksty.wspolne("abc", "xyz").isEmpty());']]),
    [[T('&gt; 0 zamiast &gt;= 0', '&gt; 0 instead of &gt;= 0'), 'if (b.indexOf(c) >= 0) {', 'if (b.indexOf(c) > 0) {'], [T('dodaje wszystkie litery a', 'adds all letters of a'), 'if (b.indexOf(c) >= 0) {', 'if (true) {']],
    T('W „tok” litera t jest na pozycji 0 – to wykryje warunek <code>&gt; 0</code>. Zbiory porównujesz z <code>Set.of(…)</code> (kolejność nie ma znaczenia).', 'In “tok” the letter t is at position 0 – this catches the <code>&gt; 0</code> condition. You compare sets with <code>Set.of(…)</code> (order does not matter).'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Teksty</code> metodę <code>public static String najczestsze(String tekst)</code> – słowo występujące najczęściej (małymi literami); przy remisie pierwsze alfabetycznie; dla pustego tekstu "".', 'The tests are ready. Add <code>public static String najczestsze(String tekst)</code> to the <code>Teksty</code> class – the most frequent word (lowercase); on a tie the first alphabetically; for an empty text "".'), { 'TekstyTest.java': TXT([['najczestsze_raz', 'assertEquals("raz", Teksty.najczestsze("raz dwa Raz trzy raz"));'], ['najczestsze_remis', 'assertEquals("ala", Teksty.najczestsze("ola ala ola ala"));'], ['najczestsze_pusty', 'assertEquals("", Teksty.najczestsze(""));']]) }, 'Teksty.java', SLOWNIK.replace('\n}\n', '\n\n    // TODO: public static String najczestsze(String tekst)\n}\n'), SLOWNIK.replace('\n}\n', '\n\n    public static String najczestsze(String tekst) {\n        String najlepsze = "";\n        int ile = 0;\n        for (Map.Entry<String, Integer> e : licz(tekst).entrySet()) {\n            if (e.getValue() > ile) {\n                najlepsze = e.getKey();\n                ile = e.getValue();\n            }\n        }\n        return najlepsze;\n    }\n}\n'), T('Skorzystaj z <code>licz(tekst)</code> (TreeMap – klucze alfabetycznie) i pętli po <code>entrySet()</code>; porównanie <code>&gt;</code> zostawi przy remisie pierwsze słowo.', 'Use <code>licz(tekst)</code> (a TreeMap – keys alphabetically) and a loop over <code>entrySet()</code>; comparing with <code>&gt;</code> keeps the first word on a tie.')),
]);
