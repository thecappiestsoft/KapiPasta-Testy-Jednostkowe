// Dział 8: Kolekcje – zawartość wektorów, dodawanie i usuwanie obiektów, map i set
const FILTR = HDR(c`class Filtr
{
public:
    static std::vector<int> parzyste(const std::vector<int>& v)
    {
        std::vector<int> wynik;
        for (int x : v)
        {
            if (x % 2 == 0)
            {
                wynik.push_back(x);
            }
        }
        return wynik;
    }

    static std::vector<int> bezPowtorzen(const std::vector<int>& v)
    {
        std::vector<int> wynik;
        for (int x : v)
        {
            if (std::find(wynik.begin(), wynik.end(), x) == wynik.end())
            {
                wynik.push_back(x);
            }
        }
        return wynik;
    }

    static int suma(const std::vector<int>& v)
    {
        int s = 0;
        for (int x : v)
        {
            s += x;
        }
        return s;
    }
};`);
const FT = (tests, o) => ({ 'Filtr.h': FILTR, 'FiltrTest.cpp': UT('FiltrTest', tests, Object.assign({ hdrs: ['Filtr.h'], std: true }, o)) });
const BIBL = HDR(c`struct Ksiazka
{
    std::string tytul;
    std::string autor;
    int rok;
};

class Biblioteka
{
    std::vector<Ksiazka> ksiazki;

public:
    void dodaj(const Ksiazka& k)
    {
        ksiazki.push_back(k);
    }

    // usuwa pierwszą książkę o tym tytule; false, gdy jej nie ma
    bool usun(const std::string& tytul)
    {
        for (int i = 0; i < (int)ksiazki.size(); i++)
        {
            if (ksiazki[i].tytul == tytul)
            {
                ksiazki.erase(ksiazki.begin() + i);
                return true;
            }
        }
        return false;
    }

    int liczba() const
    {
        return (int)ksiazki.size();
    }

    std::vector<std::string> tytulyAutora(const std::string& autor) const
    {
        std::vector<std::string> wynik;
        for (const Ksiazka& k : ksiazki)
        {
            if (k.autor == autor)
            {
                wynik.push_back(k.tytul);
            }
        }
        return wynik;
    }
};`);
const BB = (tests, o) => ({ 'Biblioteka.h': BIBL, 'BibliotekaTest.cpp': UT('BibliotekaTest', tests, Object.assign({ hdrs: ['Biblioteka.h'], std: true }, o)) });
const BFIX = { fields: 'Biblioteka b;', init: 'b.dodaj({ "Lalka", "Prus", 1890 });\nb.dodaj({ "Faraon", "Prus", 1897 });\nb.dodaj({ "Quo vadis", "Sienkiewicz", 1896 });' };
const SLOWA = HDR(c`class Tekst
{
public:
    // ile razy występuje każde słowo (słowa oddzielone spacjami)
    static std::map<std::string, int> czestosc(const std::string& tekst)
    {
        std::map<std::string, int> wynik;
        std::istringstream in(tekst);
        std::string slowo;
        while (in >> slowo)
        {
            wynik[slowo]++;
        }
        return wynik;
    }

    static std::set<char> litery(const std::string& tekst)
    {
        std::set<char> wynik;
        for (char c : tekst)
        {
            if (c != ' ')
            {
                wynik.insert(c);
            }
        }
        return wynik;
    }
};`);
const TX = (tests, o) => ({ 'Tekst.h': SLOWA, 'TekstTest.cpp': UT('TekstTest', tests, Object.assign({ hdrs: ['Tekst.h'], std: true }, o)) });

CH({
  id: 'kolekcje',
  icon: { strazak: '🧯', fotograf: '🖼️', nauczyciel: '📋' },
  name: { neutral: T('Kolekcje', 'Collections'), strazak: T('Magazyn sprzętu', 'Equipment store'), fotograf: T('Album zdjęć', 'Photo album'), nauczyciel: T('Dziennik ocen', 'The grade book') },
  topic: T('vector – rozmiar, elementy i kolejność, wektor obiektów (struct), usuwanie, map (zliczanie), set (unikalne elementy)', 'vector – size, elements and order, a vector of objects (struct), removing, map (counting), set (unique elements)'),
  outcomes: T('Sprawdza zawartość kolekcji po operacji: liczbę elementów, ich wartości i kolejność, obecność kluczy w map i elementów w set.', 'Checks a collection\'s content after an operation: the number of elements, their values and order, the presence of keys in a map and of elements in a set.'),
  lessons: [
    {
      id: 'cpp-listy', title: T('Zawartość wektora', 'The content of a vector'),
      theory: T(`<p>Gdy funkcja zwraca <code>vector</code>, test może sprawdzić:</p>
${TABLE(['co', 'jak'], [['rozmiar', `<code>${A.EQ}(3, (int)wynik.size())</code>`], ['pojedyncze elementy', `<code>${A.EQ}(4, wynik[1])</code>`], ['całość (wartości i kolejność)', `<code>${F2('Assert::IsTrue(oczekiwane == wynik)', 'EXPECT_EQ(oczekiwane, wynik)')}</code>`], ['pustość', `<code>${A.TRUE}(wynik.empty())</code>`]])}
${PRE(UT('FiltrTest', [['Parzyste_Mieszane_ZwracaParzysteWKolejnosci', 'vector<int> wejscie = { 3, 8, 5, 2, 6 };\nvector<int> oczekiwane = { 8, 2, 6 };\n@VEQ(oczekiwane, Filtr::parzyste(wejscie));']], { hdrs: ['Filtr.h'] }))}
${TIP('Porównanie całego wektora jest najmocniejsze – wykrywa zły element, złą kolejność i zły rozmiar naraz. Samo <code>size()</code> nie wykryje złych wartości.')}`,
      `<p>When a function returns a <code>vector</code>, a test can check:</p>
${TABLE(['what', 'how'], [['the size', `<code>${A.EQ}(3, (int)result.size())</code>`], ['single elements', `<code>${A.EQ}(4, result[1])</code>`], ['the whole (values and order)', `<code>${F2('Assert::IsTrue(expected == result)', 'EXPECT_EQ(expected, result)')}</code>`], ['emptiness', `<code>${A.TRUE}(result.empty())</code>`]])}
${PRE(UT('FiltrTest', [['Parzyste_Mieszane_ZwracaParzysteWKolejnosci', 'vector<int> wejscie = { 3, 8, 5, 2, 6 };\nvector<int> oczekiwane = { 8, 2, 6 };\n@VEQ(oczekiwane, Filtr::parzyste(wejscie));']], { hdrs: ['Filtr.h'] }))}
${TIP('Comparing the whole vector is the strongest – it catches a wrong element, a wrong order and a wrong size at once. <code>size()</code> alone does not catch wrong values.')}`),
      ex: [EX(FT([['Parzyste_Mieszane', 'vector<int> wejscie = { 3, 8, 5, 2, 6 };\nvector<int> oczekiwane = { 8, 2, 6 };\n@VEQ(oczekiwane, Filtr::parzyste(wejscie));'], ['BezPowtorzen_Kolejnosc', 'vector<int> wejscie = { 4, 1, 4, 2, 1 };\nvector<int> oczekiwane = { 4, 1, 2 };\n@VEQ(oczekiwane, Filtr::bezPowtorzen(wejscie));']]), T('Porównanie całych wektorów – wartości i kolejność.', 'Comparing whole vectors – values and order.'))],
      tasks: [
        QZ(1, T('Którym wywołaniem sprawdzisz, że wektor jest pusty?', 'Which call checks that a vector is empty?'), ['v.empty()', 'v.clear()', 'v.size() == 1', 'v.front()'], T('<code>empty()</code> zwraca true dla pustego wektora; <code>clear()</code> go czyści.', '<code>empty()</code> returns true for an empty vector; <code>clear()</code> empties it.')),
        QZ(1, T('Która asercja wykryje zarówno złą wartość, jak i złą kolejność elementów?', 'Which assertion catches both a wrong value and a wrong order of elements?'), [T('Porównanie całego wektora z oczekiwanym', 'Comparing the whole vector with the expected one'), T('Porównanie rozmiarów', 'Comparing the sizes'), T('Sprawdzenie, że nie jest pusty', 'Checking it is not empty'), T('Porównanie pierwszego elementu', 'Comparing the first element')], T('Operator == dla vector porównuje rozmiar i każdy element po kolei.', 'operator== for vector compares the size and every element in order.')),
        RES(1, FT([['Parzyste_Puste', 'vector<int> v = { 1, 3, 5 };\n@TRUE(Filtr::parzyste(v).empty());'], ['Parzyste_Ile', 'vector<int> v = { 2, 4, 5 };\n@EQ(2, (int)Filtr::parzyste(v).size());'], ['Suma', 'vector<int> v = { 2, 4, 5 };\n@EQ(10, Filtr::suma(v));']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('2 + 4 + 5 = 11, a nie 10.', '2 + 4 + 5 = 11, not 10.')),
        FILL(1, T('Uzupełnij oczekiwaną zawartość.', 'Complete the expected content.'), FT([['BezPowtorzen', 'vector<int> v = { 7, 7, 3, 7 };\nvector<int> oczekiwane = { ___ };\n@VEQ(oczekiwane, Filtr::bezPowtorzen(v));']]), [['7, 3', '7,3']], T('Zostaje pierwsze wystąpienie każdej liczby w kolejności pojawienia się: 7, 3.', 'The first occurrence of each number stays, in order of appearance: 7, 3.')),
        OUT(1, { 'Filtr.h': FILTR, 'main.cpp': MAINC('vector<int> v = { 5, 6, 7, 8 };\nvector<int> p = Filtr::parzyste(v);\ncout << p.size() << " " << p[0] << " " << v.size() << endl;', { hdrs: ['Filtr.h'] }) }, ['2 6 4', '2 5 4', '4 6 2', '2 6 2'], T('Dwie liczby parzyste (6, 8); wektor v się nie zmienił (4 elementy).', 'Two even numbers (6, 8); the vector v did not change (4 elements).'), { main: 'main.cpp' }),
        BUG(2, { 'Filtr.h': FILTR.replace('if (x % 2 == 0)', 'if (x % 2 == 1)'), 'FiltrTest.cpp': UT('FiltrTest', [['Parzyste', 'vector<int> v = { 1, 2, 3, 4 };\nvector<int> o = { 2, 4 };\n@VEQ(o, Filtr::parzyste(v));']], { hdrs: ['Filtr.h'] }) }, 'if (x % 2 == 1)', 'if (x % 2 == 0)', T('Liczba parzysta ma resztę 0 z dzielenia przez 2.', 'An even number has remainder 0 when divided by 2.'), { noerr: true, file: 'Filtr.h' }),
        TESTS(2, T('Napisz test <code>parzyste</code>, który sprawdzi <b>cały</b> wynik dla {1, 2, 3, 4, -6} (w tym liczbę ujemną).', 'Write a test of <code>parzyste</code> that checks the <b>whole</b> result for {1, 2, 3, 4, -6} (including a negative number).'), { 'Filtr.h': FILTR }, 'FiltrTest.cpp', UT('FiltrTest', [['Parzyste_ZUjemna', '\n']], { hdrs: ['Filtr.h'], std: true, inc: ['vector'] }),
          UT('FiltrTest', [['Parzyste_ZUjemna', 'vector<int> v = { 1, 2, 3, 4, -6 };\nvector<int> o = { 2, 4, -6 };\n@VEQ(o, Filtr::parzyste(v));']], { hdrs: ['Filtr.h'] }),
          [[T('reszta == 1 (nieparzyste)', 'remainder == 1 (odd)'), 'if (x % 2 == 0)', 'if (x % 2 == 1)'], [T('gubi liczby ujemne', 'loses negative numbers'), 'if (x % 2 == 0)', 'if (x % 2 == 0 && x > 0)'], [T('dodaje na początek (odwraca kolejność)', 'inserts at the front (reverses the order)'), 'wynik.push_back(x);\n            }\n        }\n        return wynik;\n    }\n\n    static std::vector<int> bezPowtorzen', 'wynik.insert(wynik.begin(), x);\n            }\n        }\n        return wynik;\n    }\n\n    static std::vector<int> bezPowtorzen']],
          T('Liczba ujemna parzysta (−6) i porównanie całego wektora wykrywają wszystkie trzy błędy.', 'A negative even number (−6) and comparing the whole vector catch all three bugs.')),
        WHICH(2, FT([['A_Rozmiar', 'vector<int> v = { 1, 1, 2 };\n@EQ(2, (int)Filtr::bezPowtorzen(v).size());'], ['B_Pierwszy', 'vector<int> v = { 3, 1, 3 };\n@EQ(1, Filtr::bezPowtorzen(v)[0]);'], ['C_Pusty', 'vector<int> v;\n@TRUE(Filtr::bezPowtorzen(v).empty());']]), ['B_Pierwszy', '—', 'C_Pusty', 'A_Rozmiar, B_Pierwszy'], T('Kolejność pierwszych wystąpień: 3, 1 – pierwszy element to 3.', 'The order of first occurrences: 3, 1 – the first element is 3.')),
        FILL(2, T('Uzupełnij warunek: dodajemy x, gdy jeszcze go nie ma w wyniku.', 'Complete the condition: we add x when it is not in the result yet.'), { 'Filtr.h': FILTR.replace('if (std::find(wynik.begin(), wynik.end(), x) == wynik.end())', 'if (std::find(wynik.begin(), wynik.end(), x) == ___)'), 'FiltrTest.cpp': UT('FiltrTest', [['BezPowtorzen', 'vector<int> v = { 4, 1, 4 };\nvector<int> o = { 4, 1 };\n@VEQ(o, Filtr::bezPowtorzen(v));']], { hdrs: ['Filtr.h'] }) }, [['wynik.end()', 'end(wynik)']], T('<code>find</code> zwraca <code>end()</code>, gdy elementu nie znalazł.', '<code>find</code> returns <code>end()</code> when it did not find the element.')),
        QZ(2, T('Funkcja <code>parzyste</code> przyjmuje <code>const std::vector&lt;int&gt;&amp; v</code>. Co to daje?', 'The <code>parzyste</code> function takes <code>const std::vector&lt;int&gt;&amp; v</code>. What does it give?'), [T('Brak kopiowania wektora i gwarancję, że funkcja go nie zmieni', 'No copying of the vector and a guarantee the function will not change it'), T('Funkcja może zmienić wektor', 'The function can change the vector'), T('Wektor zostanie skopiowany', 'The vector gets copied'), T('Nic – to tylko ozdoba', 'Nothing – it is just decoration')], T('const &amp; = szybko (bez kopii) i bezpiecznie (bez zmian). Test może więc sprawdzić, że wejście zostało nietknięte.', 'const &amp; = fast (no copy) and safe (no changes). So a test can check the input stayed untouched.')),
        TESTS(3, T('Napisz test <code>bezPowtorzen</code>, który wykryje wersję sortującą wynik (np. przez std::set). Dobierz dane tak, żeby kolejność pierwszych wystąpień nie była rosnąca.', 'Write a test of <code>bezPowtorzen</code> that catches a version that sorts the result (e.g. via std::set). Choose data where the order of first occurrences is not ascending.'), { 'Filtr.h': FILTR }, 'FiltrTest.cpp', UT('FiltrTest', [['BezPowtorzen_ZachowujeKolejnosc', '\n']], { hdrs: ['Filtr.h'], std: true, inc: ['vector'] }),
          UT('FiltrTest', [['BezPowtorzen_ZachowujeKolejnosc', 'vector<int> v = { 5, 2, 5, 9, 2 };\nvector<int> o = { 5, 2, 9 };\n@VEQ(o, Filtr::bezPowtorzen(v));']], { hdrs: ['Filtr.h'] }),
          [[T('wynik posortowany', 'a sorted result'), 'wynik.push_back(x);\n            }\n        }\n        return wynik;\n    }\n\n    static int suma', 'wynik.push_back(x);\n            }\n        }\n        std::sort(wynik.begin(), wynik.end());\n        return wynik;\n    }\n\n    static int suma'], [T('nie usuwa powtórzeń', 'does not remove repeats'), 'if (std::find(wynik.begin(), wynik.end(), x) == wynik.end())', 'if (true)']],
          T('Dla {5, 2, 5, 9, 2} poprawny wynik to {5, 2, 9}; wersja sortująca da {2, 5, 9}.', 'For {5, 2, 5, 9, 2} the correct result is {5, 2, 9}; the sorting version gives {2, 5, 9}.')),
        QZ(3, T('Co jest nie tak z testem <code>' + F2('Assert::AreEqual(2, (int)Filtr::parzyste(v).size());', 'EXPECT_EQ(2, Filtr::parzyste(v).size());') + '</code> jako jedynym testem funkcji?', 'What is wrong with <code>' + F2('Assert::AreEqual(2, (int)Filtr::parzyste(v).size());', 'EXPECT_EQ(2, Filtr::parzyste(v).size());') + '</code> as the only test of the function?'), [T('Przepuści funkcję zwracającą dwie złe liczby', 'It lets through a function returning two wrong numbers'), T('Nic', 'Nothing'), T('Nie skompiluje się', 'It does not compile'), T('Jest za wolny', 'It is too slow')], T('Rozmiar to tylko jedna cecha wyniku – zawartość może być zupełnie inna.', 'The size is only one feature of the result – the content may be entirely different.')),
        RES(3, FT([['Suma_Pusty', 'vector<int> v;\n@EQ(0, Filtr::suma(v));'], ['Suma_Ujemne', 'vector<int> v = { -5, 5, -1 };\n@EQ(-1, Filtr::suma(v));'], ['Parzyste_Zero', 'vector<int> v = { 0 };\n@EQ(1, (int)Filtr::parzyste(v).size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('Suma pustego to 0; −5 + 5 − 1 = −1; 0 jest parzyste.', 'The sum of an empty vector is 0; −5 + 5 − 1 = −1; 0 is even.')),
        IMPL(3, T('Testy są gotowe. Dopisz <code>static std::vector&lt;int&gt; odwrocony(const std::vector&lt;int&gt;&amp; v)</code> w klasie <code>Filtr</code>.', 'The tests are ready. Add <code>static std::vector&lt;int&gt; odwrocony(const std::vector&lt;int&gt;&amp; v)</code> to the <code>Filtr</code> class.'), { 'FiltrTest.cpp': UT('FiltrTest', [['Odwrocony', 'vector<int> v = { 1, 2, 3 };\nvector<int> o = { 3, 2, 1 };\n@VEQ(o, Filtr::odwrocony(v));'], ['Odwrocony_Pusty', 'vector<int> v;\n@TRUE(Filtr::odwrocony(v).empty());']], { hdrs: ['Filtr.h'] }) }, 'Filtr.h', HDR('class Filtr\n{\npublic:\n};', { inc: ['vector'] }), HDR('class Filtr\n{\npublic:\n    static std::vector<int> odwrocony(const std::vector<int>& v)\n    {\n        std::vector<int> wynik;\n        for (int i = (int)v.size() - 1; i >= 0; i--)\n        {\n            wynik.push_back(v[i]);\n        }\n        return wynik;\n    }\n};'), T('Pętla od końca: <code>for (int i = (int)v.size() - 1; i &gt;= 0; i--)</code>. Rzutowanie na int jest ważne – dla pustego wektora size() − 1 w size_t to ogromna liczba!', 'A loop from the end: <code>for (int i = (int)v.size() - 1; i &gt;= 0; i--)</code>. The cast to int matters – for an empty vector size() − 1 in size_t is a huge number!')),
      ],
    },
    {
      id: 'cpp-dodaj-usun', title: T('Dodawanie i usuwanie obiektów', 'Adding and removing objects'),
      theory: T(`<p>Klasa <code>Biblioteka</code> przechowuje <code>vector&lt;Ksiazka&gt;</code>. Struktura <code>Ksiazka</code> nie ma konstruktora, więc obiekt tworzymy listą <code>{ "Lalka", "Prus", 1890 }</code> (pola w kolejności deklaracji).</p>
${PRE(BIBL)}
<p>Po każdej operacji sprawdzamy <b>stan</b>: liczbę książek i to, które zostały. Usuwanie testujemy dla elementu istniejącego (true, liczba maleje) i nieistniejącego (false, nic się nie zmienia).</p>`,
      `<p>The <code>Biblioteka</code> class keeps a <code>vector&lt;Ksiazka&gt;</code>. The <code>Ksiazka</code> struct has no constructor, so we create an object with a list <code>{ "Lalka", "Prus", 1890 }</code> (the fields in declaration order).</p>
${PRE(BIBL)}
<p>After each operation we check the <b>state</b>: the number of books and which ones remain. Removing is tested for an existing element (true, the count drops) and a missing one (false, nothing changes).</p>`),
      ex: [EX(BB([['Usun_Istniejaca_ZmniejszaLiczbe', '@TRUE(b.usun("Lalka"));\n@EQ(2, b.liczba());'], ['Usun_Brak_False', '@FALSE(b.usun("Potop"));\n@EQ(3, b.liczba());']], BFIX), T('Usuwanie istniejącej i nieistniejącej książki.', 'Removing an existing and a missing book.'))],
      tasks: [
        QZ(1, T('Jak utworzyć obiekt struktury <code>Ksiazka</code> bez konstruktora?', 'How do you create an object of the <code>Ksiazka</code> struct without a constructor?'), ['Ksiazka k{ "Lalka", "Prus", 1890 };', 'Ksiazka k("Lalka");', 'Ksiazka k = new Ksiazka();', 'Ksiazka.tytul = "Lalka";'], T('Inicjalizacja listą przypisuje pola po kolei: tytul, autor, rok.', 'List initialisation assigns the fields in order: tytul, autor, rok.')),
        RES(1, BB([['Liczba_PoPrzygotowaniu', '@EQ(3, b.liczba());'], ['Dodaj_Kolejna', 'b.dodaj({ "Potop", "Sienkiewicz", 1886 });\n@EQ(4, b.liczba());'], ['Usun_Faraon', 'b.usun("Faraon");\n@EQ(3, b.liczba());']], BFIX), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Po usunięciu Faraona zostają 2 książki, a nie 3.', 'After removing Faraon 2 books remain, not 3.')),
        FILL(1, T('Uzupełnij oczekiwany wynik usuwania książki, której nie ma.', 'Complete the expected result of removing a missing book.'), BB([['Usun_Brak', F2('Assert::___(b.usun("Potop"));', '___(b.usun("Potop"));')]], BFIX), [F2('IsFalse', 'EXPECT_FALSE')], T('usun zwraca false, gdy nie znalazł tytułu.', 'usun returns false when it did not find the title.')),
        QZ(1, T('Co zwraca <code>b.usun("Lalka")</code>, gdy Lalka jest w bibliotece?', 'What does <code>b.usun("Lalka")</code> return when Lalka is in the library?'), ['true', 'false', '1890', T('nowy rozmiar', 'the new size')], T('true – książka została znaleziona i usunięta.', 'true – the book was found and removed.')),
        OUT(1, { 'Biblioteka.h': BIBL, 'main.cpp': MAINC('Biblioteka b;\nb.dodaj({ "Lalka", "Prus", 1890 });\nb.dodaj({ "Lalka", "Prus", 1890 });\ncout << b.usun("Lalka") << b.liczba() << b.usun("Lalka") << b.liczba() << b.usun("Lalka") << endl;', { hdrs: ['Biblioteka.h'] }) }, ['11100', '10100', '11110', '00000'], T('Dwie takie same książki: dwa udane usunięcia (1, liczba 1, 1, liczba 0) i trzecie nieudane (0).', 'Two identical books: two successful removals (1, count 1, 1, count 0) and a failed third (0).'), { main: 'main.cpp' }),
        BUG(2, { 'Biblioteka.h': BIBL.replace('ksiazki.erase(ksiazki.begin() + i);\n                return true;', 'ksiazki.erase(ksiazki.begin() + i);'), 'BibliotekaTest.cpp': UT('BibliotekaTest', [['Usun_Lalka_True', '@TRUE(b.usun("Lalka"));'], ['Usun_Lalka_Liczba2', 'b.usun("Lalka");\n@EQ(2, b.liczba());']], Object.assign({ hdrs: ['Biblioteka.h'] }, BFIX)) }, '                ksiazki.erase(ksiazki.begin() + i);', '                ksiazki.erase(ksiazki.begin() + i); return true;', T('Po usunięciu funkcja nie kończy się – pętla idzie dalej i na końcu zwraca false.', 'After removing, the function does not return – the loop continues and returns false at the end.'), { noerr: true, file: 'Biblioteka.h' }),
        TESTS(2, T('Napisz testy <code>usun</code>: istniejący tytuł (true, zostają 2) i nieistniejący (false, zostają 3). Użyj przygotowania z trzema książkami.', 'Write tests of <code>usun</code>: an existing title (true, 2 remain) and a missing one (false, 3 remain). Use a setup with three books.'), { 'Biblioteka.h': BIBL }, 'BibliotekaTest.cpp', UT('BibliotekaTest', [['Usun_Istniejaca', '\n'], ['Usun_Brak', '\n']], Object.assign({ hdrs: ['Biblioteka.h'] }, BFIX)),
          UT('BibliotekaTest', [['Usun_Istniejaca', '@TRUE(b.usun("Lalka"));\n@EQ(2, b.liczba());'], ['Usun_Brak', '@FALSE(b.usun("Potop"));\n@EQ(3, b.liczba());']], Object.assign({ hdrs: ['Biblioteka.h'] }, BFIX)),
          [[T('usun niczego nie usuwa', 'usun removes nothing'), 'ksiazki.erase(ksiazki.begin() + i);', ';'], [T('usun zawsze zwraca true', 'usun always returns true'), '        return false;\n    }\n\n    int liczba', '        return true;\n    }\n\n    int liczba']],
          T('Sprawdź wynik bool i liczbę książek po operacji – oba w każdym teście.', 'Check the bool result and the book count after the operation – both in each test.'), { min: 2 }),
        WHICH(2, BB([['A_Prus', 'vector<string> o = { "Lalka", "Faraon" };\n@VEQ(o, b.tytulyAutora("Prus"));'], ['B_Brak', '@TRUE(b.tytulyAutora("Mickiewicz").empty());'], ['C_Sienk', '@EQ(2, (int)b.tytulyAutora("Sienkiewicz").size());']], BFIX), ['C_Sienk', '—', 'B_Brak', 'A_Prus, C_Sienk'], T('Sienkiewicz ma w przygotowaniu tylko jedną książkę.', 'Sienkiewicz has only one book in the setup.')),
        FILL(2, T('Uzupełnij usuwanie elementu o indeksie i.', 'Complete removing the element at index i.'), { 'Biblioteka.h': BIBL.replace('ksiazki.erase(ksiazki.begin() + i);', 'ksiazki.erase(___);'), 'BibliotekaTest.cpp': UT('BibliotekaTest', [['Usun_Faraon', 'b.usun("Faraon");\nvector<string> o = { "Lalka" };\n@VEQ(o, b.tytulyAutora("Prus"));']], Object.assign({ hdrs: ['Biblioteka.h'] }, BFIX)) }, [['ksiazki.begin() + i', 'begin(ksiazki) + i']], T('<code>erase</code> przyjmuje iterator: początek + indeks.', '<code>erase</code> takes an iterator: the beginning + the index.')),
        QZ(2, T('Test usuwa „Lalkę” i sprawdza tylko <code>liczba() == 2</code>. Jakiego błędu nie wykryje?', 'A test removes “Lalka” and checks only <code>liczba() == 2</code>. Which bug will it miss?'), [T('Usunięcia innej książki niż Lalka', 'Removing a different book than Lalka'), T('Braku usuwania', 'Not removing at all'), T('Usunięcia dwóch książek', 'Removing two books'), T('Żadnego', 'None')], T('Liczba się zgadza także wtedy, gdy zniknęła zła książka – sprawdź też, co zostało.', 'The count matches also when the wrong book disappeared – check what remains too.')),
        TESTS(3, T('Napisz test, który wykryje <code>usun</code> usuwające ostatnią książkę zamiast wskazanej: usuń „Lalka” i sprawdź tytuły Prusa.', 'Write a test that catches <code>usun</code> removing the last book instead of the given one: remove “Lalka” and check Prus\'s titles.'), { 'Biblioteka.h': BIBL }, 'BibliotekaTest.cpp', UT('BibliotekaTest', [['Usun_Lalka_ZostajeFaraon', '\n']], Object.assign({ hdrs: ['Biblioteka.h'] }, BFIX)),
          UT('BibliotekaTest', [['Usun_Lalka_ZostajeFaraon', 'b.usun("Lalka");\nvector<string> o = { "Faraon" };\n@VEQ(o, b.tytulyAutora("Prus"));']], Object.assign({ hdrs: ['Biblioteka.h'] }, BFIX)),
          [[T('usuwa ostatnią', 'removes the last one'), 'ksiazki.erase(ksiazki.begin() + i);', 'ksiazki.pop_back();'], [T('usuwa pierwszą', 'removes the first one'), 'ksiazki.erase(ksiazki.begin() + i);', 'ksiazki.erase(ksiazki.begin() + (i > 0 ? 0 : 1));']],
          T('Po usunięciu Lalki Prus ma tylko Faraona; usunięcie złej książki zmieni tę listę.', 'After removing Lalka Prus has only Faraon; removing the wrong book changes this list.')),
        QZ(3, T('W <code>usun</code> po <code>erase</code> nie ma <code>return</code>, a pętla idzie dalej z <code>i++</code>. Co się stanie przy dwóch takich samych tytułach obok siebie?', 'In <code>usun</code> there is no <code>return</code> after <code>erase</code>, and the loop continues with <code>i++</code>. What happens with two identical titles next to each other?'), [T('Drugi zostanie pominięty – po erase elementy przesuwają się w lewo', 'The second is skipped – after erase the elements shift left'), T('Oba zostaną usunięte', 'Both are removed'), T('Program się wysypie', 'The program crashes'), T('Nic nie zostanie usunięte', 'Nothing is removed')], T('erase przesuwa resztę o jedno miejsce; i++ przeskakuje element, który wskoczył na pozycję i.', 'erase shifts the rest by one; i++ jumps over the element that moved into position i.')),
        RES(3, BB([['Pusta', 'Biblioteka pusta;\n@FALSE(pusta.usun("Lalka"));\n@EQ(0, pusta.liczba());'], ['Wszystkie', '@TRUE(b.usun("Lalka"));\n@TRUE(b.usun("Faraon"));\n@TRUE(b.usun("Quo vadis"));\n@EQ(0, b.liczba());']], BFIX), [[2, 0], [1, 1], [0, 2], [0, 0]], T('Z pustej nic się nie usunie; trzy usunięcia opróżniają bibliotekę.', 'Nothing is removed from an empty one; three removals empty the library.')),
      ],
    },
    {
      id: 'cpp-zbiory', title: T('map i set', 'map and set'),
      theory: T(`<p><code>std::map&lt;K, V&gt;</code> przechowuje pary klucz–wartość <b>posortowane po kluczu</b>; <code>m[k]</code> tworzy brakujący klucz z wartością domyślną (dla int – 0), a <code>m.at(k)</code> rzuca <code>out_of_range</code>. <code>std::set&lt;T&gt;</code> przechowuje elementy <b>bez powtórzeń</b>, też posortowane.</p>
${PRE(SLOWA)}
${TABLE(['sprawdzenie', 'jak'], [['liczba różnych kluczy', `<code>${A.EQ}(3, (int)m.size())</code>`], ['wartość dla klucza', `<code>${A.EQ}(2, m.at("ala"))</code>`], ['klucza nie ma', `<code>${A.EQ}(0, (int)m.count("kot"))</code>`], ['element w zbiorze', `<code>${A.TRUE}(s.count(\'a\') == 1)</code>`]])}
${TIP('W teście używaj <code>at</code> albo <code>count</code>, nie <code>[]</code> – operator [] po cichu dopisze brakujący klucz i zmieni rozmiar mapy.')}`,
      `<p><code>std::map&lt;K, V&gt;</code> keeps key–value pairs <b>sorted by key</b>; <code>m[k]</code> creates a missing key with the default value (0 for int), and <code>m.at(k)</code> throws <code>out_of_range</code>. <code>std::set&lt;T&gt;</code> keeps elements <b>without repeats</b>, also sorted.</p>
${PRE(SLOWA)}
${TABLE(['check', 'how'], [['number of distinct keys', `<code>${A.EQ}(3, (int)m.size())</code>`], ['the value for a key', `<code>${A.EQ}(2, m.at("ala"))</code>`], ['a key is missing', `<code>${A.EQ}(0, (int)m.count("kot"))</code>`], ['an element in the set', `<code>${A.TRUE}(s.count(\'a\') == 1)</code>`]])}
${TIP('In a test use <code>at</code> or <code>count</code>, not <code>[]</code> – operator [] silently adds the missing key and changes the map size.')}`),
      ex: [EX(TX([['Czestosc_AlaMaKota', 'map<string, int> m = Tekst::czestosc("ala ma kota ala");\n@EQ(3, (int)m.size());\n@EQ(2, m.at("ala"));\n@EQ(0, (int)m.count("pies"));']]), T('Liczba kluczy, wartość dla klucza i brak klucza.', 'The number of keys, the value for a key and a missing key.'))],
      tasks: [
        QZ(1, T('Co zrobi <code>m["kot"]</code>, jeśli w mapie <code>map&lt;string, int&gt;</code> nie ma klucza "kot"?', 'What does <code>m["kot"]</code> do if the <code>map&lt;string, int&gt;</code> has no "kot" key?'), [T('Doda klucz "kot" z wartością 0', 'Adds the key "kot" with the value 0'), T('Rzuci out_of_range', 'Throws out_of_range'), T('Zwróci −1', 'Returns −1'), T('Nie skompiluje się', 'Does not compile')], T('operator[] tworzy brakujący element; at() rzuca wyjątek.', 'operator[] creates the missing element; at() throws an exception.')),
        QZ(1, T('Ile elementów ma <code>set&lt;int&gt; s = {3, 1, 3, 2, 1};</code>?', 'How many elements does <code>set&lt;int&gt; s = {3, 1, 3, 2, 1};</code> have?'), ['3', '5', '2', '4'], T('Zbiór pamięta każdą wartość raz: {1, 2, 3}.', 'A set keeps each value once: {1, 2, 3}.')),
        RES(1, TX([['Czestosc_Rozmiar', '@EQ(2, (int)Tekst::czestosc("tak tak nie").size());'], ['Czestosc_Tak', '@EQ(2, Tekst::czestosc("tak tak nie").at("tak"));'], ['Czestosc_Pusty', '@EQ(1, (int)Tekst::czestosc("").size());']]), [[2, 1], [3, 0], [1, 2], [0, 3]], T('Pusty tekst nie ma słów – mapa jest pusta (rozmiar 0).', 'An empty text has no words – the map is empty (size 0).')),
        FILL(1, T('Uzupełnij liczbę wystąpień słowa "a".', 'Complete the number of occurrences of the word "a".'), TX([['Czestosc_A', '@EQ(___, Tekst::czestosc("a b a c a").at("a"));']]), ['3'], T('"a" występuje trzy razy.', '"a" occurs three times.')),
        OUT(1, { 'Tekst.h': SLOWA, 'main.cpp': MAINC('for (char c : Tekst::litery("kapibara"))\n{\n    cout << c;\n}\ncout << endl;', { hdrs: ['Tekst.h'] }) }, ['abikpr', 'kapibr', 'kapibara', 'abiikpr'], T('set przechowuje litery bez powtórzeń, posortowane: a b i k p r.', 'A set keeps the letters without repeats, sorted: a b i k p r.'), { main: 'main.cpp' }),
        BUG(2, TX([['Czestosc_BrakKlucza', 'map<string, int> m = Tekst::czestosc("ala ma kota");\n@EQ(0, m["pies"]);\n@EQ(3, (int)m.size());']]), '@EQ(0, m["pies"]);'.replace('@EQ', F2('Assert::AreEqual', 'EXPECT_EQ')), F2('Assert::AreEqual(0, (int)m.count("pies"));', 'EXPECT_EQ(0, (int)m.count("pies"));'), T('<code>m["pies"]</code> dopisał do mapy klucz "pies" – rozmiar zrobił się 4. Brak klucza sprawdzaj przez <code>count</code>.', '<code>m["pies"]</code> added the key "pies" to the map – the size became 4. Check a missing key with <code>count</code>.'), { noerr: true }),
        TESTS(2, T('Napisz test <code>czestosc("raz dwa raz trzy raz")</code>: 3 różne słowa, "raz" 3 razy, "dwa" 1 raz.', 'Write a test of <code>czestosc("raz dwa raz trzy raz")</code>: 3 distinct words, "raz" 3 times, "dwa" once.'), { 'Tekst.h': SLOWA }, 'TekstTest.cpp', UT('TekstTest', [['Czestosc_RazDwaTrzy', '\n']], { hdrs: ['Tekst.h'], std: true, inc: ['map', 'string'] }),
          UT('TekstTest', [['Czestosc_RazDwaTrzy', 'map<string, int> m = Tekst::czestosc("raz dwa raz trzy raz");\n@EQ(3, (int)m.size());\n@EQ(3, m.at("raz"));\n@EQ(1, m.at("dwa"));']], { hdrs: ['Tekst.h'] }),
          [[T('każde słowo liczone jako 1', 'every word counted as 1'), 'wynik[slowo]++;', 'wynik[slowo] = 1;'], [T('liczy od 2', 'counts from 2'), 'wynik[slowo]++;', 'wynik[slowo] += 2;']],
          T('Sprawdź rozmiar mapy i wartości przez <code>at</code>.', 'Check the map size and the values with <code>at</code>.')),
        WHICH(2, TX([['A_Litery', '@EQ(4, (int)Tekst::litery("ala ma kota").size());'], ['B_Spacja', '@EQ(0, (int)Tekst::litery("a b").count(\' \'));'], ['C_K', '@TRUE(Tekst::litery("kot").count(\'k\') == 1);']]), ['A_Litery', '—', 'B_Spacja', 'A_Litery, C_K'], T('"ala ma kota" ma litery a, l, m, k, o, t – 6, a nie 4.', '"ala ma kota" has the letters a, l, m, k, o, t – 6, not 4.')),
        FILL(2, T('Uzupełnij dodawanie litery do zbioru.', 'Complete adding a letter to the set.'), { 'Tekst.h': SLOWA.replace('wynik.insert(c);', 'wynik.___(c);'), 'TekstTest.cpp': UT('TekstTest', [['Litery_Kot', '@EQ(3, (int)Tekst::litery("kot").size());']], { hdrs: ['Tekst.h'] }) }, [['insert', 'emplace']], T('Do set dodajemy metodą <code>insert</code> – duplikat zostanie zignorowany.', 'We add to a set with <code>insert</code> – a duplicate is ignored.')),
        QZ(2, T(`Co zrobi <code>m.at("pies")</code>, gdy klucza nie ma?`, 'What does <code>m.at("pies")</code> do when the key is missing?'), [T('Rzuci std::out_of_range', 'Throws std::out_of_range'), T('Doda klucz z wartością 0', 'Adds the key with value 0'), T('Zwróci 0', 'Returns 0'), T('Zwróci npos', 'Returns npos')], T(`W teście ${A.THROW} może sprawdzić ten wyjątek.`, `In a test ${A.THROW} can check this exception.`)),
        TESTS(3, T('Napisz test, który sprawdzi, że <code>at</code> dla brakującego słowa rzuca <code>out_of_range</code>, a mapa ma nadal 2 klucze ("ala ma").', 'Write a test checking that <code>at</code> for a missing word throws <code>out_of_range</code>, and the map still has 2 keys ("ala ma").'), { 'Tekst.h': SLOWA }, 'TekstTest.cpp', UT('TekstTest', [['Czestosc_At_BrakSlowa_Rzuca', '\n']], { hdrs: ['Tekst.h'], std: true, inc: ['map', 'string', 'stdexcept'] }),
          UT('TekstTest', [['Czestosc_At_BrakSlowa_Rzuca', 'map<string, int> m = Tekst::czestosc("ala ma");\n@THROW(m.at("kot"), out_of_range);\n@EQ(2, (int)m.size());']], { hdrs: ['Tekst.h'], inc: ['stdexcept'] }),
          [[T('dodaje puste słowo', 'adds an empty word'), 'return wynik;\n    }\n\n    static std::set<char>', 'wynik[""] = 0;\n        return wynik;\n    }\n\n    static std::set<char>']],
          T(`<code>${A.THROW}</code> z typem <code>out_of_range</code>, potem rozmiar mapy.`, `<code>${A.THROW}</code> with the <code>out_of_range</code> type, then the map size.`)),
        RES(3, TX([['Kolejnosc', 'map<string, int> m = Tekst::czestosc("zebra ala kot");\n@EQ("ala", m.begin()->first);'], ['WielkieLitery', '@EQ(2, (int)Tekst::czestosc("Ala ala").size());'], ['WieleSpacji', '@EQ(2, (int)Tekst::czestosc("  a   b ").size());']]), [[3, 0], [2, 1], [1, 2], [0, 3]], T('map jest posortowana (ala pierwsza); "Ala" i "ala" to różne klucze; >> pomija wiele spacji.', 'A map is sorted (ala first); "Ala" and "ala" are different keys; >> skips multiple spaces.')),
        IMPL(3, T('Testy są gotowe. Dopisz <code>static int ileRoznych(const std::vector&lt;int&gt;&amp; v)</code> w klasie <code>Tekst</code> – liczba różnych wartości (użyj set).', 'The tests are ready. Add <code>static int ileRoznych(const std::vector&lt;int&gt;&amp; v)</code> to the <code>Tekst</code> class – the number of distinct values (use a set).'), { 'TekstTest.cpp': UT('TekstTest', [['IleRoznych_Powtorzenia', 'vector<int> v = { 1, 2, 2, 3, 1 };\n@EQ(3, Tekst::ileRoznych(v));'], ['IleRoznych_Pusty', 'vector<int> v;\n@EQ(0, Tekst::ileRoznych(v));']], { hdrs: ['Tekst.h'] }) }, 'Tekst.h', HDR('class Tekst\n{\npublic:\n};', { inc: ['vector', 'set'] }), HDR('class Tekst\n{\npublic:\n    static int ileRoznych(const std::vector<int>& v)\n    {\n        std::set<int> s(v.begin(), v.end());\n        return (int)s.size();\n    }\n};'), T('<code>std::set&lt;int&gt; s(v.begin(), v.end()); return (int)s.size();</code>', '<code>std::set&lt;int&gt; s(v.begin(), v.end()); return (int)s.size();</code>')),
      ],
    },
  ],
});

// zadania praktyczne
MORE('kolekcje', 0, [
  TESTS(1, T('Napisz testy <code>suma</code>: {1, 2, 3} → 6 i pusty wektor → 0.', 'Write tests of <code>suma</code>: {1, 2, 3} → 6 and an empty vector → 0.'), { 'Filtr.h': FILTR }, 'FiltrTest.cpp', UT('FiltrTest', [['Suma_123', '\n'], ['Suma_Pusty', '\n']], { hdrs: ['Filtr.h'], std: true }),
    UT('FiltrTest', [['Suma_123', 'vector<int> v = { 1, 2, 3 };\n@EQ(6, Filtr::suma(v));'], ['Suma_Pusty', 'vector<int> v;\n@EQ(0, Filtr::suma(v));']], { hdrs: ['Filtr.h'], std: true }),
    [[T('suma od 1', 'the sum from 1'), 'int s = 0;', 'int s = 1;'], [T('ostatni element zamiast sumy', 'the last element instead of the sum'), 's += x;', 's = x;']],
    T('Zwykły wektor i pusty – pusty wykrywa złą wartość startową.', 'An ordinary vector and an empty one – the empty one catches a wrong starting value.'), { min: 2 }),
  TESTS(2, T('Napisz testy <code>parzyste</code>: wektor bez liczb parzystych {1, 3, 5} daje pusty wynik, a {4, 2, 8} zostaje bez zmian (ta sama kolejność).', 'Write tests of <code>parzyste</code>: a vector with no even numbers {1, 3, 5} gives an empty result, and {4, 2, 8} stays unchanged (the same order).'), { 'Filtr.h': FILTR }, 'FiltrTest.cpp', UT('FiltrTest', [['Parzyste_BrakParzystych', '\n'], ['Parzyste_ZachowujeKolejnosc', '\n']], { hdrs: ['Filtr.h'], std: true }),
    UT('FiltrTest', [['Parzyste_BrakParzystych', 'vector<int> v = { 1, 3, 5 };\n@TRUE(Filtr::parzyste(v).empty());'], ['Parzyste_ZachowujeKolejnosc', 'vector<int> v = { 4, 2, 8 };\n@VEQ(v, Filtr::parzyste(v));']], { hdrs: ['Filtr.h'], std: true }),
    [[T('wybiera nieparzyste', 'picks odd numbers'), 'if (x % 2 == 0)', 'if (x % 2 != 0)'], [T('sortuje wynik', 'sorts the result'), '        return wynik;\n    }\n\n    static std::vector<int> bezPowtorzen', '        std::sort(wynik.begin(), wynik.end());\n        return wynik;\n    }\n\n    static std::vector<int> bezPowtorzen'], [T('zawsze zwraca wejście', 'always returns the input'), '        std::vector<int> wynik;\n        for (int x : v)\n        {\n            if (x % 2 == 0)', '        return v;\n        std::vector<int> wynik;\n        for (int x : v)\n        {\n            if (x % 2 == 0)']],
    T('Dane nieposortowane ({4, 2, 8}) wykryją sortowanie wyniku, a same nieparzyste – zwracanie wejścia.', 'Unsorted data ({4, 2, 8}) catches sorting the result, and only odd numbers – returning the input.'), { min: 2 }),
]);
MORE('kolekcje', 1, [
  TESTS(1, T('Przygotowanie dodaje 3 książki. Napisz testy: na starcie <code>liczba()</code> to 3, a po dodaniu „Potopu” – 4.', 'The set-up adds 3 books. Write tests: at the start <code>liczba()</code> is 3, and after adding “Potop” – 4.'), { 'Biblioteka.h': BIBL }, 'BibliotekaTest.cpp', UT('BibliotekaTest', [['Liczba_NaStarcie_3', '\n'], ['Liczba_PoDodaniu_4', '\n']], Object.assign({ hdrs: ['Biblioteka.h'], std: true }, BFIX)),
    UT('BibliotekaTest', [['Liczba_NaStarcie_3', '@EQ(3, b.liczba());'], ['Liczba_PoDodaniu_4', 'b.dodaj({ "Potop", "Sienkiewicz", 1886 });\n@EQ(4, b.liczba());']], Object.assign({ hdrs: ['Biblioteka.h'], std: true }, BFIX)),
    [[T('dodaj nic nie zapisuje', 'dodaj stores nothing'), 'ksiazki.push_back(k);', ';'], [T('liczba zawsze 3', 'liczba always 3'), 'return (int)ksiazki.size();', 'return 3;']],
    T('Obiekt <code>b</code> jest gotowy po przygotowaniu – sprawdź liczbę, dodaj książkę i sprawdź jeszcze raz.', 'The <code>b</code> object is ready after the set-up – check the count, add a book and check again.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Biblioteka</code> metodę <code>bool zmienRok(const std::string&amp; tytul, int rok)</code> – zmienia rok wydania książki o tym tytule (false, gdy jej nie ma). Uwaga: pętla musi zmieniać element wektora, a nie jego kopię.', 'The tests are ready. Add <code>bool zmienRok(const std::string&amp; tytul, int rok)</code> to the <code>Biblioteka</code> class – it changes the publication year of the book with this title (false when there is none). Careful: the loop must change the vector element, not its copy.'), { 'BibliotekaTest.cpp': UT('BibliotekaTest', [['ZmienRok_Istniejaca', '@TRUE(b.zmienRok("Lalka", 1887));\n@EQ(1887, b.rokWydania("Lalka"));\n@EQ(1897, b.rokWydania("Faraon"));'], ['ZmienRok_Brak', '@FALSE(b.zmienRok("Potop", 1886));\n@EQ(3, b.liczba());']], Object.assign({ hdrs: ['Biblioteka.h'], std: true }, BFIX)) }, 'Biblioteka.h', BIBL.replace('    int liczba() const', '    // rok wydania książki o tym tytule (0, gdy jej nie ma)\n    int rokWydania(const std::string& tytul) const\n    {\n        for (const Ksiazka& k : ksiazki)\n        {\n            if (k.tytul == tytul)\n            {\n                return k.rok;\n            }\n        }\n        return 0;\n    }\n\n    // TODO: bool zmienRok(const std::string& tytul, int rok)\n\n    int liczba() const'), BIBL.replace('    int liczba() const', '    // rok wydania książki o tym tytule (0, gdy jej nie ma)\n    int rokWydania(const std::string& tytul) const\n    {\n        for (const Ksiazka& k : ksiazki)\n        {\n            if (k.tytul == tytul)\n            {\n                return k.rok;\n            }\n        }\n        return 0;\n    }\n\n    bool zmienRok(const std::string& tytul, int rok)\n    {\n        for (Ksiazka& k : ksiazki)\n        {\n            if (k.tytul == tytul)\n            {\n                k.rok = rok;\n                return true;\n            }\n        }\n        return false;\n    }\n\n    int liczba() const'), T('Pętla po referencjach: <code>for (Ksiazka&amp; k : ksiazki)</code> – bez &amp; zmienisz kopię i rok w bibliotece się nie zmieni.', 'A loop over references: <code>for (Ksiazka&amp; k : ksiazki)</code> – without &amp; you change a copy and the year in the library stays the same.')),
]);
MORE('kolekcje', 2, [
  TESTS(2, T('Napisz test <code>litery("ala kot")</code>: zbiór ma 5 liter (a, l, k, o, t), a spacja nie jest liczona.', 'Write a test of <code>litery("ala kot")</code>: the set has 5 letters (a, l, k, o, t), and the space is not counted.'), { 'Tekst.h': SLOWA }, 'TekstTest.cpp', UT('TekstTest', [['Litery_AlaKot', '\n']], { hdrs: ['Tekst.h'], std: true }),
    UT('TekstTest', [['Litery_AlaKot', 'set<char> s = Tekst::litery("ala kot");\n@EQ(5, (int)s.size());\n@EQ(0, (int)s.count(\' \'));\n@EQ(1, (int)s.count(\'t\'));']], { hdrs: ['Tekst.h'], std: true }),
    [[T('liczy spację', 'counts the space'), "if (c != ' ')", 'if (true)'], [T('pomija ostatni znak', 'skips the last character'), 'for (char c : tekst)\n        {\n            if (c != \' \')', 'for (char c : tekst.substr(0, tekst.size() - 1))\n        {\n            if (c != \' \')']],
    T('<code>size()</code> zbioru i <code>count(znak)</code> – 0 dla spacji, 1 dla \'t\' (ostatnia litera).', 'The set <code>size()</code> and <code>count(char)</code> – 0 for the space, 1 for \'t\' (the last letter).')),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Tekst</code> funkcję <code>static std::string najczestsze(const std::string&amp; tekst)</code> – słowo występujące najczęściej; przy remisie pierwsze alfabetycznie, dla pustego tekstu "".', 'The tests are ready. Add <code>static std::string najczestsze(const std::string&amp; tekst)</code> to the <code>Tekst</code> class – the most frequent word; on a tie the first alphabetically, for an empty text "".'), { 'TekstTest.cpp': UT('TekstTest', [['Najczestsze_Raz', '@EQ("raz", Tekst::najczestsze("raz dwa raz trzy raz"));'], ['Najczestsze_Remis', '@EQ("ala", Tekst::najczestsze("ola ala ola ala"));'], ['Najczestsze_Pusty', '@EQ("", Tekst::najczestsze(""));']], { hdrs: ['Tekst.h'], std: true }) }, 'Tekst.h', SLOWA.replace('\n};', '\n\n    // TODO: static std::string najczestsze(const std::string& tekst)\n};'), SLOWA.replace('\n};', '\n\n    static std::string najczestsze(const std::string& tekst)\n    {\n        std::string najlepsze;\n        int ile = 0;\n        for (const auto& p : czestosc(tekst))\n        {\n            if (p.second > ile)\n            {\n                najlepsze = p.first;\n                ile = p.second;\n            }\n        }\n        return najlepsze;\n    }\n};'), T('Skorzystaj z <code>czestosc(tekst)</code>: mapa jest posortowana alfabetycznie, więc porównanie <code>&gt;</code> (a nie <code>&gt;=</code>) przy remisie zostawi pierwsze słowo.', 'Use <code>czestosc(tekst)</code>: the map is sorted alphabetically, so comparing with <code>&gt;</code> (not <code>&gt;=</code>) keeps the first word on a tie.')),
]);
