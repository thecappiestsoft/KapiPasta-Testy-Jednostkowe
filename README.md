# KapiPasta - Testy jednostkowe 🧪🦫

Aplikacja do nauki **testów jednostkowych** z grywalizacją i kapibarą Kapi – pod egzamin zawodowy **INF.04**. Kurs dotyczy testowania **aplikacji konsolowych**. Na stronie głównej wybierasz język (osobny kurs i osobny postęp dla każdego):

| kurs | biblioteki testowe | wygląd IDE | stan |
|---|---|---|---|
| **Python** | `unittest` + `pytest` (prawdziwe, przez Pyodide) | PyCharm | ✅ 15 działów, 45 lekcji, 690 zadań |
| **C#** | MSTest (emulacja na interpreterze KapiSharp, w przeglądarce) | Visual Studio | ✅ 15 działów, 45 lekcji, 690 zadań |
| **Java** | JUnit 5 / Jupiter (emulacja na interpreterze KapiJava, w przeglądarce; zgodność sprawdzana prawdziwym javac + JVM) | IntelliJ IDEA | ✅ 15 działów, 45 lekcji, 690 zadań |
| **C++** | do wyboru: Microsoft CppUnitTest albo GoogleTest (emulacja na interpreterze KapiC++, w przeglądarce; zgodność sprawdzana prawdziwym g++) | Visual Studio | ✅ 15 działów, 46 lekcji, 690 zadań (w obu wariantach) |

Siostrzane aplikacje: **KapiPasta - Python**, **KapiPasta - C#**, **KapiPasta - Django**, **KapiPasta - React** (ta sama kapibara, ten sam system XP, odznak, ocen i panelu nauczyciela).

To statyczna strona: bez serwera, bez bazy i bez kroku budowania w przeglądarce. Wystarczy GitHub Pages.

© 2026 CappySoft.pl

---

## Co jest w środku

- **Etapy nauki:** 🌱 Odkrywca, 🚀 Praktyk, 🏆 Mistrz – uczeń widzi zadania do wybranego poziomu.
- **46 zadań w każdym dziale:** 17 podstawowych + 17 średnich + 12 zaawansowanych (pilnuje tego `tools/build.js`). Z odsetka zrobionych zadań wychodzi **ocena działu 1–6**.
- **Klimaty grywalizacji:** 🚒 Strażak, 📷 Fotograf, 🧑‍🏫 Nauczyciel – nazwy działów, poziomów, strój Kapi, dekoracje.
- **Wygląd IDE zależny od języka:** Visual Studio (C#, C++), PyCharm (Python), IntelliJ IDEA (Java); jasny/ciemny motyw (przełącznik z samymi ikonami), PL | EN.
- **Okno wyników testów jak w IDE:** w PyCharm/IntelliJ okno *Run* z drzewkiem testów („Tests passed: 4 of 5”), w Visual Studio *Eksplorator testów* – zielone ✔ i czerwone ✘ przebiegi, komunikaty asercji, plik i linia.
- **Typy zadań:**
  - quiz – pytanie, „co wypisze program”, **„co pokaże okno wyników testów”** (ile zielonych/czerwonych), **„które testy będą czerwone”**, **„ile testów znajdzie framework”** – poprawna odpowiedź jest sprawdzana przy budowaniu przez uruchomienie testów,
  - uzupełnianie luk w testach (asercje, importy, `setUp`, dekoratory…) – po uzupełnieniu testy muszą być zielone,
  - znajdź błąd (kliknięcie linii) – błąd w teście albo w kodzie; uczeń widzi wynik uruchomienia testów,
  - **napisz testy** – testy ucznia są sprawdzane **mutacyjnie**: muszą przejść na poprawnym kodzie i wykryć **każdą** podstawioną błędną wersję (mutanta), np. `>=` zamienione na `>`,
  - **napisz kod pod gotowe testy** – testy jako specyfikacja.
- **Przykłady:** każdy z animowaną sceną z Kapi (tablica testów, AAA, oś wartości brzegowych) i przyciskiem ▶ Uruchom testy.
- **Plac zabaw:** własny kod + własne testy (Python: `unittest` albo `pytest`; C#: MSTest; Java: JUnit 5; C++: CppUnitTest albo GoogleTest), uruchamianie testów i programu (z danymi dla `input()` / `Console.ReadLine()` / `Scanner` / `cin`).
- **Postęp i nauczyciel:** zakodowany plik postępu (osobny dla każdego kursu), panel nauczyciela z PIN-em, tabelą klasy, oceną działów, eksportem CSV, weryfikacją rozwiązań i odblokowywaniem działów.

### Działy (wspólne dla wszystkich kursów)

| # | dział | lekcje (Python) |
|---|---|---|
| 1 | Konfiguracja projektu testowego | projekt i plik testów, import testowanego kodu (`if __name__ == "__main__"`), uruchamianie i czytanie wyników |
| 2 | Wzorzec AAA | Arrange–Act–Assert, `setUp`/`tearDown`, jeden test – jedno zachowanie |
| 3 | Asercje równości i logiczne | `assertEqual`/`NotEqual`, `assertTrue`/`False`/`IsNone`/`In`, ułamki i `pytest` |
| 4 | Algorytmy matematyczne | NWD/NWW, liczby pierwsze, doskonałe i sito, silnia i Fibonacci |
| 5 | Sortowanie i wyszukiwanie | bąbelkowe i przez wybieranie, quicksort i testy właściwości, wyszukiwanie z wartownikiem i binarne |
| 6 | Walidacja danych | PESEL (suma kontrolna), siła hasła, format e-mail |
| 7 | Wartości brzegowe | klasy równoważności, wiele przedziałów, progi kwotowe 99.99/100.00/100.01 |
| 8 | Kolekcje i listy obiektów | zawartość list, dodawanie/usuwanie, `assertCountEqual`/`SetEqual`/`DictEqual` |
| 9 | Stan obiektów (OOP) | konstruktor, `wplac_srodki`/`zwieksz_licznik`, `zmien_haslo` i blokada konta |
| 10 | Ciągi znaków | szyfr Cezara, samogłoski i duplikaty, odwracanie i palindromy |
| 11 | Wyjątki i błędne dane | `assertRaises`, komunikat i stan po wyjątku, `pytest.raises` i `None` |
| 12 | Daty i czas | wiek z daty urodzenia (data „dziś” jako parametr), lata przestępne, dni robocze |
| 13 | Losowość | zakres i liczba wyników (kość, lotto), ziarno i wstrzykiwanie generatora, `unittest.mock.patch` |
| 14 | Testy parametryzowane | `subTest`, `@pytest.mark.parametrize` (odpowiedniki `[DataRow]` i `@ParameterizedTest`), projekt tabeli przypadków |
| 15 | Nazewnictwo i dokumentacja | `metoda_scenariusz_wynik`, zielone i czerwone przebiegi – zrzuty ekranu, zadanie egzaminacyjne od A do Z |

Kurs C# (MSTest) ma te same działy, z lekcjami dopasowanymi do Visual Studio:

| # | lekcje (C#) |
|---|---|
| 1 | projekt MSTest, odwołanie do projektu + `using` + `public` (CS0246/CS0122), Eksplorator testów |
| 2 | Arrange–Act–Assert, `[TestInitialize]`/`[TestCleanup]`/`[ClassInitialize]`, jeden test – jedno zachowanie |
| 3 | `Assert.AreEqual`/`AreNotEqual` (komunikat, `ignoreCase`), `IsTrue`/`IsFalse`/`IsNull`/`IsInstanceOfType`, delta dla `double` i `decimal` |
| 4 | NWD/NWW, liczby pierwsze, doskonałe i sito, silnia (`long`, przepełnienie) i Fibonacci |
| 5 | sortowanie w miejscu i `CollectionAssert`, quicksort i wyrocznia `Array.Sort`, wyszukiwanie z wartownikiem i binarne |
| 6 | PESEL, siła hasła, e-mail |
| 7 | klasy równoważności, progi ocen, progi kwotowe na `decimal` |
| 8 | `CollectionAssert.AreEqual`/`AreEquivalent`/`Contains`, listy obiektów, `Dictionary` i `HashSet` |
| 9 | stan po konstruktorze, `WplacSrodki`/`WyplacSrodki`/`ZwiekszLicznik`, `ZmienHaslo` i blokada konta |
| 10 | szyfr Cezara, samogłoski (polskie znaki), palindromy, `StringAssert` |
| 11 | `Assert.ThrowsException`, `[ExpectedException]`, komunikat i stan po wyjątku, typy wyjątków (`FormatException`, `ArgumentNullException`…) |
| 12 | wiek z daty urodzenia i wstrzykiwany zegar `Func<DateTime>`, lata przestępne (wyrocznia `DateTime.IsLeapYear`), dni robocze |
| 13 | zakres i własności losowania, ziarno `new Random(seed)`, interfejs + ręczny zastępnik (stub) |
| 14 | `[DataTestMethod]` + `[DataRow]`, `[DynamicData]`, projekt tabeli przypadków, `DisplayName` |
| 15 | `Metoda_Scenariusz_Wynik`, zrzuty przebiegu pozytywnego i negatywnego, zadanie egzaminacyjne (klasa `Trojkat`) od A do Z |

Kurs Java (JUnit 5) – lekcje dopasowane do IntelliJ IDEA:

| # | lekcje (Java) |
|---|---|
| 1 | projekt z JUnit 5 (`src/test/java`, Create New Test), pakiety + `import` + `public`, okno Run i komunikaty `expected: <…> but was: <…>` |
| 2 | Arrange–Act–Assert, `@BeforeEach`/`@AfterEach`/`@BeforeAll`, jeden test – jedno zachowanie (`AssertionFailedError` to `Error`) |
| 3 | `assertEquals`/`assertNotEquals` (komunikat ostatnim argumentem, `equals` vs `==`), `assertTrue`/`assertFalse`/`assertNull`/`assertInstanceOf`, delta dla `double` |
| 4 | NWD/NWW (przepełnienie `int`), liczby pierwsze, doskonałe i sito (`List.of`), silnia (`long`, literał `L`) i Fibonacci |
| 5 | `assertArrayEquals`, sortowanie kopii (`clone`) i w miejscu, quicksort i wyrocznia `Arrays.sort`, wyszukiwanie z wartownikiem i binarne |
| 6 | PESEL (`charAt(i) - '0'`, `char`), siła hasła, e-mail |
| 7 | klasy równoważności, progi ocen, progi kwotowe 99.99/100.00/100.01 z deltą |
| 8 | listy (`assertEquals`, `assertIterableEquals`, niezmienne `List.of`), obiekty z `equals`/`hashCode`, `Map` i `Set` (`TreeMap`, `Map.of`) |
| 9 | stan po konstruktorze (`assertAll`), `wplacSrodki`/`zwiekszLicznik`, `zmienHaslo` i blokada konta |
| 10 | szyfr Cezara (`char` + `int`), samogłoski (polskie znaki), `StringBuilder`, palindromy |
| 11 | `assertThrows`/`assertThrowsExactly`/`assertDoesNotThrow`, komunikat i stan po wyjątku, wyjątki standardowe (`NumberFormatException`, `IndexOutOfBoundsException`…) |
| 12 | `LocalDate`/`Period` i data „dziś” jako parametr, lata przestępne (wyrocznia `isLeapYear`), dni robocze (`DayOfWeek`) |
| 13 | własności losowania, ziarno `new Random(seed)` (ten sam ciąg co w JVM), interfejs + ręczny zastępnik (stub) |
| 14 | `@ParameterizedTest` + `@ValueSource`, `@CsvSource` (`name = "{0} -> {1}"`), `@MethodSource` i tabela przypadków |
| 15 | `metoda_scenariusz_wynik` i `@DisplayName`, `@Disabled`, zielone i czerwone przebiegi, zadanie egzaminacyjne od A do Z |

Kurs C++ – lekcje dopasowane do Visual Studio; framework (Microsoft CppUnitTest albo GoogleTest) uczeń wybiera w Ustawieniach, a teoria, przykłady i zadania pokazują kod wybranego frameworka (te same identyfikatory zadań i ten sam postęp):

| # | lekcje (C++) |
|---|---|
| 1 | rozwiązanie z projektem testów (`#include "../Kapi/…h"`, `pch.h`), budowa testu (`TEST_CLASS`/`TEST_METHOD` albo `TEST(Grupa, Nazwa)`), Eksplorator testów i komunikaty, aplikacja konsolowa a testy |
| 2 | Arrange–Act–Assert, `TEST_METHOD_INITIALIZE`/`CLEANUP` albo fixture `SetUp`/`TearDown` z `TEST_F`, jeden test – jedno zachowanie |
| 3 | `AreEqual`/`EXPECT_EQ` (`string` a literał, komunikat), `IsTrue`/`EXPECT_TRUE`, tolerancja dla `double` (`EXPECT_NEAR`) |
| 4 | NWD/NWW (Euklides), liczby pierwsze i doskonałe, sito Eratostenesa, silnia i Fibonacci (przepełnienie `int`) |
| 5 | sortowanie bąbelkowe, przez wybieranie i szybkie, testy własności (`is_sorted`, permutacja), wyszukiwanie liniowe i binarne |
| 6 | PESEL (`c - '0'`), siła hasła (`isdigit`/`isupper`), e-mail (`find`) |
| 7 | klasy równoważności i wartości brzegowe (granica, tuż przed, tuż po), progi ocen, progi kwotowe w groszach |
| 8 | `vector` – rozmiar, elementy i kolejność, wektor obiektów (`struct`), usuwanie, `map` (zliczanie), `set` (unikalne elementy) |
| 9 | stan po konstruktorze (lista inicjalizacyjna), metody zmieniające stan, stan po wyjątku, kopia a referencja, blokada konta |
| 10 | szyfr Cezara (`% 26`, ujemna reszta w C++), samogłoski (`tolower`, `npos`), `std::reverse` i palindromy |
| 11 | `ExpectException`/`EXPECT_THROW` (`EXPECT_NO_THROW`, `EXPECT_ANY_THROW`), `what()` i stan po wyjątku, hierarchia `std::exception` (`stoi`, `vector::at`) |
| 12 | lata przestępne, własna struktura `Data` z `operator==` (następny dzień, dni między datami), wiek z datą „dziś” jako parametrem |
| 13 | własności losowania, ziarno `std::mt19937` i wstrzykiwanie generatora przez referencję, klasa abstrakcyjna + ręczny zastępnik (stub) |
| 14 | CppUnitTest: tabela danych i pętla z komunikatem (`to_wstring`); GoogleTest: `TEST_P` + `INSTANTIATE_TEST_SUITE_P` + `Values`, krotki; projekt tabeli przypadków |
| 15 | `Metoda_Scenariusz_Wynik` i komunikaty, `TEST_IGNORE()` / `DISABLED_`, zielone i czerwone przebiegi, zadanie egzaminacyjne od A do Z |

## Struktura projektu

```
index.html                  ← strona startowa (GitHub Pages serwuje ją z katalogu głównego)
.nojekyll                   ← wyłącza Jekylla na GitHub Pages
icon.svg                    ← ikona
css/styles.css              ← wygląd IDE (Visual Studio / PyCharm / IntelliJ × jasny / ciemny), klimaty, okno testów, sceny
js/
  app.js                    ← aplikacja: kursy, widoki, zadania, okno wyników testów, plac zabaw, postęp, oceny, odblokowania
  check.js                  ← sprawdzanie zadań (w tym mutacyjne) – TEN SAM plik używa tools/build.js
  engine.js                 ← silniki języków w przeglądarce (Python: Pyodide w Web Workerze; tryb ?kt=local)
  engines/cs.js             ← silnik C# w przeglądarce (ENG.cs → CS.mstest / CS.script)
  engines/cs/*.js           ← KapiSharp (lexer, parser, runtime, builtins, check – z KapiPasta-CS) + mstest.js (emulacja MSTest)
  engines/java.js           ← silnik Javy w przeglądarce (ENG.java → CS.junit / CS.jscript)
  engines/java/*.js         ← KapiJava: jtrans.js (Java → drzewo KapiSharp), jruntime.js (biblioteka standardowa Javy), junit.js (emulacja JUnit 5)
  engines/cpp.js            ← silnik C++ w przeglądarce (ENG.cpp → CS.cpptest / CS.cppscript)
  engines/cpp/*.js          ← KapiC++: ctrans.js (preprocesor, struktura), cemit.js + cproject.js (C++ → KapiSharp), cruntime.js + cstd.js (semantyka i biblioteka C++), cpptest.js (CppUnitTest i GoogleTest, komunikaty MSVC)
  teacher.js                ← panel nauczyciela (osobna tabela dla każdego kursu)
  i18n.js                   ← teksty interfejsu PL/EN, klimaty (WORDS), odznaki (BADGES)
  scenes.js                 ← kapibara Kapi i animowane sceny przykładów
  seal.js                   ← plombowanie odpowiedzi (skróty + zaciemnienie)
  data/course.js            ← WYGENEROWANE kursy (nie edytuj ręcznie)
  data/engines.js           ← WYGENEROWANE pliki silników (python/kapitest.py dla Pyodide)
python/kapitest.py          ← uruchamianie programów i testów (unittest / pytest) – w przeglądarce i w buildzie
content/
  _common.js                ← wspólne funkcje treści (QZ, OUT, RES, WHICH, NUM, FILL, BUG, TESTS, IMPL, EX, PRE, TABLE, EXAM, TIP)
  py/00_helpers.js          ← pomocnicze funkcje kursu Python (UT – plik unittest, PT – plik pytest)
  py/01_konfiguracja.js … 15_dokumentacja.js
  cs/00_helpers.js          ← pomocnicze funkcje kursu C# (MST – plik testów MSTest, NSC – klasa w przestrzeni nazw)
  cs/01_konfiguracja.js … 15_dokumentacja.js
  java/00_helpers.js        ← pomocnicze funkcje kursu Java (JT – plik testów JUnit 5, PK – plik z pakietem, MAIN – klasa Main; importy dobierane automatycznie)
  java/01_konfiguracja.js … 15_dokumentacja.js
  cpp/00_helpers.js         ← pomocnicze funkcje kursu C++ (UT – plik testów dla wybranego frameworka, HDR/CPPF/MAINC – pliki .h/.cpp/main.cpp, neutralne asercje @EQ/@THROW…, F2 – tekst zależny od frameworka)
  cpp/01_konfiguracja.js … 15_dokumentacja.js
tools/
  build.js                  ← sprawdza CAŁY kurs (PL i EN) prawdziwymi testami i zapisuje js/data/*.js
  pyserver.py               ← silnik Pythona dla build.js (protokół JSON-lines)
  cs.js                     ← ładuje KapiSharp + KapiMSTest w Node (te same pliki co w przeglądarce)
  java.js                   ← ładuje KapiJava + KapiJUnit w Node
  cpp.js                    ← ładuje KapiC++ w Node
  cppcheck.js, cppcheck/    ← porównanie z prawdziwym g++ (-std=c++14 -D_GLIBCXX_ASSERTIONS) i małe nagłówki zgodne z CppUnitTest / GoogleTest
  javacheck.js, junit-shim/ ← porównanie z prawdziwą Javą: javac + JVM w jednym procesie (KapiServer) i mały runner zgodny z JUnit 5 (KapiRunner)
  devserver.py              ← serwer deweloperski: pliki + /kt/<funkcja> (tryb ?kt=local bez Pyodide)
  bundle.js                 ← wersja jednoplikowa: dist/kapipasta-testy.html
.github/workflows/verify.yml← CI: sprawdzenie kursu i aktualności js/data przy każdym pushu
```

## Uruchomienie lokalne

```bash
python3 -m http.server 8000      # → http://localhost:8000
```

Przy pierwszym uruchomieniu testów przeglądarka pobiera Pyodide 0.26.4 z CDN jsDelivr (ok. 10 MB, potem z pamięci podręcznej), a `pytest` – dopiero przy pierwszym zadaniu, które go używa. Bez internetu można uruchomić tryb deweloperski, w którym testy wykonuje lokalny python3:

```bash
python3 tools/devserver.py 8765  # → http://localhost:8765/?kt=local
```

## Publikacja na GitHub Pages

1. *Settings → Pages → Deploy from a branch → `main` / `(root)`*.
2. Po minucie strona jest pod `https://<użytkownik>.github.io/KapiPasta-Testy-Jednostkowe/`.

## Edycja treści (lekcje i zadania)

Treść kursu jest w `content/<kurs>/NN_*.js`. Po każdej zmianie (wymaga Node 22, python3 i `pip install pytest`):

```bash
node tools/build.js                    # sprawdza wszystko i zapisuje js/data/course.js oraz engines.js
node tools/build.js --only=py:asercje  # szybciej: tylko wybrany dział (bez zapisu)
node tools/build.js --pl               # tylko wersja polska
node tools/build.js --check            # tylko sprawdzenie + czy pliki w js/data są aktualne (tego używa CI)
```

**Przed każdym commitem uruchom pełny `node tools/build.js`** – CI sprawdza, czy `js/data/course.js` jest aktualny. Wynik jest powtarzalny (czasy testów są zerowane, losowość w zadaniach dobrana tak, by statusy były pewne). CI używa Pythona 3.13 i `pytest==9.1.1` – te same wersje co przy budowaniu, bo komunikaty błędów trafiają do danych kursu.

Build **uruchamia każdy przykład i każde zadanie** w obu językach i sprawdza m.in.:
- że poprawna odpowiedź quizu „wynik testów / które czerwone / ile testów / co wypisze” naprawdę wychodzi (i żadna inna opcja),
- że po uzupełnieniu luk (także każdą alternatywną odpowiedzią) testy są zielone,
- że błąd w zadaniu „znajdź błąd” występuje w podanym pliku i linii (albo – przy `noerr` – że testy są czerwone), a poprawka go usuwa,
- że rozwiązanie wzorcowe zadania „napisz testy” przechodzi na dobrym kodzie i **zabija każdego mutanta**, a kod startowy – nie przechodzi,
- że każdy dział ma dokładnie **17 / 17 / 12** zadań na poziomach 1 / 2 / 3.

### Pomocnicze funkcje (content/_common.js)

Teksty: `T('polski', 'English')` albo krótko `'«polski|English»'`. Kod w `` c`...` `` (String.raw). Pierwsza opcja quizu jest poprawna (w aplikacji opcje są mieszane). `files` to `{ 'nazwa.py': kod, … }`.

| funkcja | zadanie |
|---|---|
| `QZ(l, pytanie, opcje, why, { files })` | zwykły quiz (pliki tylko do pokazania) |
| `OUT(l, pliki, opcje, why, { main, stdin })` | „co wypisze program” |
| `RES(l, pliki, [[zal, niezal], …], why)` | „co pokaże okno wyników testów” |
| `WHICH(l, pliki, ['test_a, test_b', '—', …], why)` | „które testy będą czerwone” (nazwy alfabetycznie, `—` = żaden) |
| `NUM(l, pliki, [n, …], why)` | „ile testów znajdzie framework” |
| `FILL(l, polecenie, pliki, ans, why, { expect, main })` | luki `___` w jednym pliku; po wpisaniu testy mają być zielone |
| `BUG(l, pliki, linia \| 'tekst z linii', poprawka, why, { file, noerr, cause, stillGreen, fixcheck })` | znajdź błąd |
| `TESTS(l, polecenie, pliki, plikUcznia, start, sol, [[opis, 'tekst', 'zamiana'], …], podpowiedź, { min, need })` | napisz testy (mutanty = zamiany w testowanym kodzie) |
| `IMPL(l, polecenie, pliki_z_testami, plikUcznia, start, sol, podpowiedź)` | napisz kod pod gotowe testy |
| `EX(pliki, podpis, { main, green: false, scene })` | przykład w teorii |
| `UT(importy, Klasa, [[nazwa, ciało], …], { setup, teardown, main })` | (Python) plik testów unittest |
| `PT(importy, [[nazwa, ciało, dekorator, parametry], …])` | (Python) plik testów pytest; zadanie z pytest: `PYT` (`{ fw: 'pytest' }`) |
| `MST(nsAplikacji, Klasa, [[nazwa, ciało, atrybuty, parametry], …], { init, cleanup, fields, extra, ns, usings, noAttr })` | (C#) plik testów MSTest (`using`, `namespace …Tests`, `[TestClass]`, metody `[TestMethod]`) |
| `NSC(ns, kod, usings)` | (C#) kod klasy w `namespace ns { … }` |
| `CSADD(kod, składowa)` | (C#) dopisuje metodę na końcu (ostatniej) klasy z `NSC` – do zadań „dopisz metodę” |
| `PYADD(kod, funkcja)` / `PYMETH(kod, metoda)` | (Python) dopisuje funkcję na końcu modułu / metodę na końcu klasy |
| `MORE(idDziału, nrLekcji, [zadania])` | dopisuje zadania na końcu istniejącej lekcji (bez zmiany kolejności opublikowanych) |
| `JT(pakiet, Klasa, [[nazwa, ciało, adnotacje, parametry], …], { init, cleanup, fields, extra, imports, pkg })` | (Java) plik testów JUnit 5 (`package`, importy, `@Test`, `@BeforeEach`…) |
| `PK(pakiet, kod, { imports })` / `MAIN(pakiet, ciało)` | (Java) plik z pakietem i importami / klasa `Main` z `main` |
| `UT(Klasa, [[nazwa, ciało, przed], …], { hdrs, fields, init, cleanup, extra, inc, std })` | (C++) plik testów: CppUnitTest (`TEST_CLASS`/`TEST_METHOD` w `namespace KapiTesty`) albo GoogleTest (`TEST`, a z polami/`init` – fixture i `TEST_F`); w ciele neutralne asercje `@EQ(a, b)`, `@EQM`, `@NEAR`, `@TRUE`, `@FALSE`, `@THROW(instr, typ)`, `@NOTHROW`, `@VEQ`, `@FAIL` |
| `HDR(kod, { hdrs, inc })` / `CPPF(h, kod)` / `MAINC(ciało, { hdrs })` | (C++) nagłówek z `#pragma once` i dobranymi `#include` / plik .cpp / `main.cpp` aplikacji konsolowej |
| `F2(ms, gt)`, `GTEST`, `A.EQ`… | (C++) wartość zależna od frameworka (kurs budowany jest dwa razy: `pl`/`en` i `pl_gtest`/`en_gtest`) |

- **Nie zmieniaj kolejności opublikowanych zadań** – identyfikator zadania to `kurs:lekcja-indeks`, a postęp uczniów jest do niego przypięty. Nowe zadania dopisuj na końcu lekcji (pilnując 17/17/12 w dziale). Zadania dopisywane później trafiają na koniec pliku działu w `MORE('idDziału', nrLekcji, [ … ])` – zadania praktyczne są w blokach `// zadania praktyczne`.
- **Bez pytań o same kody błędów** – kody i komunikaty pojawiają się tylko w zadaniach „znajdź błąd” i w oknie wyników.

### Nowy kurs

1. Silnik języka w `js/engines/<kurs>.js`, rejestrowany jako `window.ENG.<kurs> = { state, onState, label, tests(files, fw), script(files, main, stdin) }` – wyniki w tym samym formacie co `python/kapitest.py`.
2. Ten sam silnik dla `tools/build.js` (wpis w `ENGINES`).
3. Treść w `content/<kurs>/` (pomocnicze funkcje plików testów jak `UT`/`PT` w `00_helpers.js`). Kurs pojawia się w aplikacji, gdy ma treść.

## Silnik C# – KapiSharp + KapiMSTest

Kod C# uruchamia się w przeglądarce (bez serwera i bez .NET) – interpreterem **KapiSharp** z KapiPasta-CS, rozszerzonym o emulację MSTest (`js/engines/cs/mstest.js`). Ten sam kod sprawdza treść w `tools/build.js`.

- **Rozwiązanie z dwóch projektów:** pliki z `using Microsoft.VisualStudio.TestTools.UnitTesting` / `[TestClass]` to projekt testów, reszta – aplikacja. Projekt testów widzi tylko typy `public` (CS0122) i tylko po `using` przestrzeni nazw aplikacji albo z przestrzeni zagnieżdżonej (CS0246); `using` nieistniejącej przestrzeni to CS0246/CS0234. `Program.cs` (instrukcje najwyższego poziomu) kompiluje się, ale podczas testów się nie wykonuje.
- **Atrybuty:** `[TestClass]`, `[TestMethod]`, `[DataTestMethod]`, `[DataRow(…, DisplayName = …)]`, `[DynamicData(nameof(…))]` (właściwość lub metoda statyczna), `[TestInitialize]`, `[TestCleanup]`, `[ClassInitialize]` (z `TestContext`), `[ClassCleanup]`, `[ExpectedException(typeof(T), AllowDerivedTypes)]`, `[Ignore]`. Nowy obiekt klasy testów dla każdego testu. Klasa niepubliczna, metoda niepubliczna/statyczna/z parametrami bez danych – test nie jest wykrywany (ostrzeżenie UTA001/UTA007).
- **Asercje:** `Assert.AreEqual`/`AreNotEqual` (z deltą, `ignoreCase`, komunikatem i formatem), `AreSame`, `IsTrue`/`IsFalse`, `IsNull`/`IsNotNull`, `IsInstanceOfType`, `Fail`, `Inconclusive`, `ThrowsException`/`ThrowsExactly`/`Throws` (zwracają wyjątek), `CollectionAssert.*` (`AreEqual`, `AreEquivalent`, `Contains`, `DoesNotContain`, `AllItemsAreUnique`, `AllItemsAreNotNull`, `IsSubsetOf`…), `StringAssert.Contains/StartsWith/EndsWith`. Komunikaty jak w Eksploratorze testów (`Assert.AreEqual failed. Expected:<5>. Actual:<4>.`). Asercje rzucają `AssertFailedException` – `catch (Exception)` w teście ją połknie, tak jak w .NET.
- **Wyniki:** test zaliczony, niezaliczony (asercja), błąd (wyjątek – „Test method … threw exception”), pominięty (`[Ignore]`, `Inconclusive`); plik i linia błędu.
- **Dopisane do KapiSharp:** atrybuty w drzewie składni, pliki i przestrzenie nazw w węzłach, `params` w konstruktorach, `DateTime` bez stref czasowych (ten sam wynik na każdym komputerze) z operatorami `<`, `==`, `-`, `AddMonths`/`AddYears` przycinające dzień jak w .NET, `Parse`/`TryParse`/`IsLeapYear`/`DaysInMonth`, `Math.Round` dla `double` liczony jak w .NET.
- **Ograniczenia:** liczby i daty formatowane są jak w kulturze niezmiennej (kropka dziesiętna); algorytm `Random(seed)` nie jest identyczny z .NET (kurs nie opiera się na konkretnych wylosowanych liczbach); brak `async`, refleksji i bibliotek NuGet (np. Moq – kurs uczy ręcznych zastępników).

## Silnik Javy – KapiJava + KapiJUnit

Kod Javy też działa w przeglądarce bez serwera. **KapiJava** tłumaczy tokeny Javy na drzewo składni KapiSharp (`js/engines/java/jtrans.js`: `package`/`import`, adnotacje, `extends`/`implements`, pętla `for (T x : …)`, lambdy `->`, varargs, `System.out`…) i uruchamia je w trybie Javy (`jruntime.js`): semantyka i biblioteka standardowa Javy – formatowanie liczb (`5.0`, `1.0E7`), `String`/`StringBuilder`, `ArrayList`/`HashMap` (kolejność jak w JDK)/`TreeMap`/`HashSet`/`List.of` (niezmienne), `Arrays`, `Collections`, `Math`, `Integer.parseInt`, `String.format`/`printf`, `Scanner(System.in)`, `java.util.Random` z identycznym algorytmem, `LocalDate`/`Period`/`DayOfWeek`, wyjątki Javy z komunikatami JDK (także „Cannot invoke … because … is null”) i ślad stosu, `switch` z fall-through, metody wirtualne bez `override`, dostęp pakietowy. Błędy kompilacji mają format javac (`Plik.java:12: error: ';' expected`).

**KapiJUnit** (`junit.js`) emuluje JUnit 5: `@Test`, `@BeforeEach`/`@AfterEach`/`@BeforeAll`/`@AfterAll`, `@DisplayName`, `@Disabled`, `@ParameterizedTest` z `@ValueSource`/`@CsvSource`/`@MethodSource`, `Assertions.*` (`assertEquals` z deltą i komunikatem, `assertArrayEquals`, `assertIterableEquals`, `assertThrows` – zwraca wyjątek, `assertAll`…) z komunikatami jak w JUnit / IntelliJ.

**Zgodność z prawdziwą Javą:** `node tools/build.js --only=java --javac` (wymaga JDK 17+) uruchamia każdy program, test, mutanta i poprawkę z kursu także prawdziwym `javac` + JVM i porównuje wyjścia, wyjątki, statusy testów i komunikaty. Cały kurs przechodzi bez różnic.

**Ograniczenia:** brak klas anonimowych, rekordów, `switch` ze strzałkami, referencji do metod (`Integer::sum`), wielokrotnego `catch (A | B e)`, strumieni poza prostymi `filter`/`map`/`sum`; porównanie napisów przez `==` działa jak `equals` (kurs tego nie testuje).

## Silnik C++ – KapiC++

Kod C++ też działa w przeglądarce bez serwera i bez kompilatora. **KapiC++** przetwarza pliki jak projekt Visual Studio: preprocesor (`#include` plików projektu i nagłówków standardowych, `#pragma once`, `#define` stałych bez parametrów), potem tłumaczy klasy, funkcje i testy na drzewo składni KapiSharp i uruchamia je w trybie C++ (`cruntime.js`, `cstd.js`):

- **Semantyka C++:** wartości (kopiowanie obiektów i kontenerów przy przypisaniu, przekazywaniu i zwracaniu, „ucinanie” do klasy bazowej), referencje `T&` i `const T&` (także pola-referencje i `T& x = y`), metody wirtualne i klasy abstrakcyjne, `const` (C3490/C3892), zmienne lokalne `static`, dzielenie całkowite i przepełnienie `int`, `char` jako liczba, niezainicjalizowane zmienne (C4700), dzielenie przez zero i indeks poza zakresem w Debug jako awaria programu (jak w Visual Studio).
- **Biblioteka standardowa:** `iostream` (`cout`/`cin` z formatowaniem `double` jak w MSVC, `setprecision`, `fixed`), `string`, `vector`, `map`, `set`, `pair`, `tuple`, `<algorithm>`, `<numeric>`, `<cmath>`, `<cctype>`, `sstream`, wyjątki `std::` z `what()`, `std::mt19937` (ten sam ciąg co w każdym kompilatorze), `uniform_int_distribution`, `random_device`, `stoi`/`to_string`/`to_wstring`.
- **Testy:** Microsoft CppUnitTest (`TEST_CLASS`, `TEST_METHOD`, `TEST_METHOD_INITIALIZE`/`CLEANUP`, `TEST_CLASS_INITIALIZE`/`CLEANUP`, `BEGIN_TEST_METHOD_ATTRIBUTE` z `TEST_IGNORE()`, `Assert::AreEqual`/`AreNotEqual` (z tolerancją i komunikatem), `IsTrue`/`IsFalse`, `ExpectException`, `Fail`, `Logger::WriteMessage`; wymóg `ToString` dla własnych typów – C2338) i GoogleTest (`TEST`, `TEST_F` z `SetUp`/`TearDown`, `TEST_P` + `INSTANTIATE_TEST_SUITE_P` + `Values`, `DISABLED_`, `GTEST_SKIP()`, `EXPECT_*`/`ASSERT_*` z `<<`, komunikaty „Expected equality of these values … Which is: …”, także bajty obiektu bez `operator<<`; przecinek w klamrach w argumencie makra to C4002).
- **Błędy kompilacji** w formacie MSVC (`Plik.cpp(12,5): error C2065: 'x': undeclared identifier`), także brak `#include`/`using namespace std;`, LNK2019 dla funkcji bez definicji i C1083 dla brakującego nagłówka.

**Zgodność z prawdziwym C++:** `node tools/build.js --only=cpp --gpp` (wymaga g++) kompiluje każdy program, test, mutanta i poprawkę z kursu prawdziwym g++ z nagłówkami zgodnymi z CppUnitTest/GoogleTest (`tools/cppcheck/`) i porównuje wyjścia, statusy testów i komunikaty. Cały kurs przechodzi bez różnic (poza świadomie różnymi przypadkami, gdzie g++ nie zgłasza błędu, który zgłasza MSVC, np. C4700).

**Ograniczenia:** brak wskaźników (`*`, `&x`, `new`/`delete`), szablonów definiowanych przez ucznia, wielokrotnego dziedziczenia, `sizeof` i C++17 (np. structured bindings); `uniform_int_distribution` może dawać inne liczby niż w MSVC (kurs nie opiera się na konkretnych wylosowanych liczbach).

## Postęp ucznia i panel nauczyciela

- Postęp zapisuje się w `localStorage` (klucz `kapitest-v1`, panel nauczyciela `kapitest-teacher-v1`) – **osobno dla każdego kursu**.
- **Mój postęp** eksportuje zakodowany plik `.txt` w formacie `KAPITEST1.<z|p>.<suma>.<dane>` (JSON → deflate → XOR → base64url + suma kontrolna) z polem `course`. Zawiera kod rozwiązań zadań programistycznych (dowód dla nauczyciela).
- **Czas na zadaniu (⏱) i wyjścia z aplikacji (👀)** są liczone dla każdego zadania (czas tylko wtedy, gdy zadanie jest na ekranie, a karta widoczna; odcinek maks. 10 min) – widoczne w profilu, w panelu nauczyciela i w CSV.
- **Oceny:** półgwiazdki = oceny 1–6 z odsetka zrobionych zadań: ½★ = 1 (poniżej 30%), ★ = 2 (od 30%), ★½ = 3 (od 50%), ★★ = 4 (od 75%), ★★½ = 5 (od 90%), ★★★ = 6 (100%) – `GRADE_MIN` w `js/app.js`. **Kapibara w birecie** 🎓 = wszystkie zadania lekcji/działu za pierwszym razem.
- **Odblokowanie działów i progi ocen – w panelu nauczyciela:** kod `KAPI-<litera kursu><maska>[-G<progi>]-<suma>` (P – Python, S – C#, J – Java, C – C++) albo link `…#unlock-kapi-…`. Uczeń wpisuje kod w Ustawieniach albo otwiera link; nowy kod zastępuje poprzedni.
- **Panel nauczyciela:** przełącznik kursu, import wielu plików/kodów (z różnych kursów), tabela klasy z ocenami działów, szczegóły ucznia, efekty kształcenia, najtrudniejsze zadania, eksport CSV, **„Sprawdź rozwiązania”** (ponowne uruchomienie testów i mutantów na kodzie ucznia) i kolumna 🛡️ **wiarygodność postępu**.
- PIN nauczyciela: min. 6 cyfr, PBKDF2-SHA256 (250 000 iteracji, losowa sól), blokada po 5 błędnych próbach.
- ⚠️ Nie zmieniaj `SALT` ani formatu `payload()` w `js/app.js` – stare pliki uczniów przestaną się wczytywać.

## Bezpieczeństwo – co chroni, a czego nie

Aplikacja to statyczna strona – wszystko, co sprawdza odpowiedzi, działa na urządzeniu ucznia, więc **zdeterminowany uczeń zawsze może to obejść**. Zabezpieczenia podnoszą koszt oszukiwania i pozwalają nauczycielowi wyłapać fałszerstwa:

| zagrożenie | co jest zrobione | co zostaje |
|---|---|---|
| podgląd odpowiedzi w kodzie strony | pola `a`, `ans`, `line`, `sol`, `fix`, `why`, `expect` są usuwane przy budowaniu; odpowiedzi sprawdzane przez skróty (`ah`, `ansh`, `lh`), teksty po odpowiedzi są zaplombowane (`x`, `js/seal.js`); opcje quizów wymieszane | klucz plomby jest w stronie – to zaciemnienie, nie szyfrowanie; mutanty zadań „napisz testy” są jawne (muszą działać w przeglądarce) |
| sfałszowany plik postępu | górna granica XP, wykrywanie nieznanych zadań i braku rozwiązań, „Sprawdź rozwiązania” uruchamia testy i mutanty na kodzie ucznia | quizy, luki i „znajdź błąd” nie mają dowodu |
| odgadnięcie PIN-u | PBKDF2 + blokada po 5 próbach | PIN chroni tylko widok na tym komputerze |
| kod odblokowania | suma kontrolna | kod nie jest tajny – działa jak hasło przekazywane klasie |

Pełna ochrona wymaga serwera (sprawdzanie przez API, podpisany postęp, konta) – to osobny etap.

## Jeden plik

```bash
node tools/build.js && node tools/bundle.js   # → dist/kapipasta-testy.html
```

## Licencja

MIT – zobacz [LICENSE](LICENSE). © 2026 CappySoft.pl
