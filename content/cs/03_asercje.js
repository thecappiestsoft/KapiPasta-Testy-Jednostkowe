// Dział 3: Asercje równości i logiczne
const DZIENNIK = NSC('Szkola', c`public class Dziennik
{
    private readonly List<string> uczniowie = new List<string>();

    public void Dopisz(string nazwisko)
    {
        uczniowie.Add(nazwisko);
    }

    public int Liczba()
    {
        return uczniowie.Count;
    }

    public string Znajdz(string poczatek)
    {
        foreach (string u in uczniowie)
        {
            if (u.StartsWith(poczatek))
            {
                return u;
            }
        }
        return null;
    }

    public static bool CzyZdal(int punkty)
    {
        return punkty >= 50;
    }

    public static string Inicjaly(string imie, string nazwisko)
    {
        return imie[0] + "." + nazwisko[0] + ".";
    }
}`);
const SREDNIA = NSC('Szkola', c`public class Oceny
{
    public static double Srednia(int[] oceny)
    {
        int suma = 0;
        foreach (int o in oceny)
        {
            suma += o;
        }
        return (double)suma / oceny.Length;
    }

    public static decimal CenaBrutto(decimal netto)
    {
        return Math.Round(netto * 1.23m, 2);
    }
}`);
const DZ = (tests, o) => ({ 'Dziennik.cs': DZIENNIK, 'DziennikTests.cs': MST('Szkola', 'DziennikTests', tests, o) });
const OC = (tests, o) => ({ 'Oceny.cs': SREDNIA, 'OcenyTests.cs': MST('Szkola', 'OcenyTests', tests, o) });
const DZ_INIT = { fields: 'private Dziennik dziennik;', init: 'dziennik = new Dziennik();\ndziennik.Dopisz("Kowalski");\ndziennik.Dopisz("Nowak");\ndziennik.Dopisz("Nowicka");' };

CH({
  id: 'asercje',
  icon: { strazak: '🧯', fotograf: '🔍', nauczyciel: '✅' },
  name: { neutral: T('Asercje równości i logiczne', 'Equality and logical assertions'), strazak: T('Kontrola sprzętu: zgodne czy nie', 'Gear check: matching or not'), fotograf: T('Ostrość: zgadza się czy nie', 'Focus: sharp or not'), nauczyciel: T('Klucz odpowiedzi', 'The answer key') },
  topic: T('Assert.AreEqual, AreNotEqual, IsTrue, IsFalse, IsNull, IsNotNull, IsInstanceOfType, delta dla double, decimal', 'Assert.AreEqual, AreNotEqual, IsTrue, IsFalse, IsNull, IsNotNull, IsInstanceOfType, delta for double, decimal'),
  outcomes: T('Dobiera właściwą asercję do sprawdzanej wartości i poprawnie porównuje liczby zmiennoprzecinkowe.', 'Picks the right assertion for the checked value and compares floating-point numbers correctly.'),
  lessons: [
    {
      id: 'cs-equal', title: T('AreEqual i AreNotEqual', 'AreEqual and AreNotEqual'),
      theory: T(`<p>Klasa <code>Assert</code> ma wiele metod. Najczęściej używasz porównania wartości:</p>
${TABLE(['asercja', 'przechodzi, gdy', 'komunikat przy porażce'], [
  ['<code>Assert.AreEqual(oczekiwana, rzeczywista)</code>', 'wartości są równe', '<code>Expected:&lt;5&gt;. Actual:&lt;4&gt;.</code>'],
  ['<code>Assert.AreNotEqual(niechciana, rzeczywista)</code>', 'wartości są różne', '<code>Expected any value except:&lt;5&gt;. Actual:&lt;5&gt;.</code>'],
  ['<code>Assert.AreEqual("Nowak", s, true)</code>', 'napisy równe <b>bez względu na wielkość liter</b>', ''],
])}
<p>Każda asercja ma też wersję z <b>komunikatem</b> – ostatni argument typu <code>string</code> pojawi się w raporcie przy porażce:</p>
${PRE('Assert.AreEqual(3, dziennik.Liczba(), "Liczba uczniów po dopisaniu trzech");')}
${PRE(MST('Szkola', 'DziennikTests', [['Znajdz_PoczatekNow_ZwracaNowak', 'string wynik = dziennik.Znajdz("Now");\nAssert.AreEqual("Nowak", wynik);'], ['Inicjaly_JanKowalski_ZwracaJK', 'Assert.AreEqual("J.K.", Dziennik.Inicjaly("Jan", "Kowalski"));'], ['Liczba_TrzechUczniow_NieZero', 'Assert.AreNotEqual(0, dziennik.Liczba());']], DZ_INIT))}
${TIP('napisy w C# porównuje się z uwzględnieniem wielkości liter: <code>"Nowak"</code> ≠ <code>"nowak"</code>.')}`,
      `<p>The <code>Assert</code> class has many methods. Most often you compare values:</p>
${TABLE(['assertion', 'passes when', 'message on failure'], [
  ['<code>Assert.AreEqual(expected, actual)</code>', 'the values are equal', '<code>Expected:&lt;5&gt;. Actual:&lt;4&gt;.</code>'],
  ['<code>Assert.AreNotEqual(notExpected, actual)</code>', 'the values differ', '<code>Expected any value except:&lt;5&gt;. Actual:&lt;5&gt;.</code>'],
  ['<code>Assert.AreEqual("Nowak", s, true)</code>', 'strings equal <b>ignoring letter case</b>', ''],
])}
<p>Every assertion also has a version with a <b>message</b> – the last <code>string</code> argument appears in the report on failure:</p>
${PRE('Assert.AreEqual(3, dziennik.Liczba(), "Liczba uczniów po dopisaniu trzech");')}
${PRE(MST('Szkola', 'DziennikTests', [['Znajdz_PoczatekNow_ZwracaNowak', 'string wynik = dziennik.Znajdz("Now");\nAssert.AreEqual("Nowak", wynik);'], ['Inicjaly_JanKowalski_ZwracaJK', 'Assert.AreEqual("J.K.", Dziennik.Inicjaly("Jan", "Kowalski"));'], ['Liczba_TrzechUczniow_NieZero', 'Assert.AreNotEqual(0, dziennik.Liczba());']], DZ_INIT))}
${TIP('C# compares strings case-sensitively: <code>"Nowak"</code> ≠ <code>"nowak"</code>.')}`),
      ex: [
        EX(DZ([['Znajdz_PoczatekNow_ZwracaNowak', 'string wynik = dziennik.Znajdz("Now");\nAssert.AreEqual("Nowak", wynik);'], ['Inicjaly_JanKowalski_ZwracaJK', 'Assert.AreEqual("J.K.", Dziennik.Inicjaly("Jan", "Kowalski"));'], ['Liczba_TrzechUczniow_NieZero', 'Assert.AreNotEqual(0, dziennik.Liczba());']], DZ_INIT), T('<code>Znajdz("Now")</code> zwraca pierwszego pasującego – Nowaka, nie Nowicką.', '<code>Znajdz("Now")</code> returns the first match – Nowak, not Nowicka.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Kiedy przechodzi <code>Assert.AreNotEqual(0, wynik)</code>?', 'When does <code>Assert.AreNotEqual(0, wynik)</code> pass?'), [T('gdy wynik jest różny od 0', 'when wynik is not 0'), T('gdy wynik jest równy 0', 'when wynik equals 0'), T('gdy wynik jest ujemny', 'when wynik is negative'), T('zawsze', 'always')], T('AreNotEqual = „nie równa się”.', 'AreNotEqual = “is not equal”.')),
        QZ(1, T('Do czego służy ostatni argument w <code>Assert.AreEqual(3, n, "Liczba uczniów")</code>?', 'What is the last argument in <code>Assert.AreEqual(3, n, "Liczba uczniów")</code> for?'), [T('to komunikat pokazywany, gdy test nie przejdzie', 'it is a message shown when the test fails'), T('to nazwa testu', 'it is the test name'), T('to dopuszczalna różnica', 'it is the allowed difference'), T('to wartość oczekiwana', 'it is the expected value')], T('Komunikat ułatwia zrozumienie porażki w raporcie.', 'The message helps understand the failure in the report.')),
        QZ(1, T('Czy przejdzie <code>Assert.AreEqual("Nowak", "nowak");</code>?', 'Does <code>Assert.AreEqual("Nowak", "nowak");</code> pass?'), [T('nie – wielkość liter ma znaczenie', 'no – letter case matters'), T('tak – to te same litery', 'yes – the same letters'), T('tak, ale z ostrzeżeniem', 'yes, but with a warning'), T('to błąd kompilacji', 'it is a compile error')], T('Domyślne porównanie napisów rozróżnia wielkie i małe litery. Pomaga trzeci argument <code>true</code>.', 'The default string comparison is case-sensitive. A third argument <code>true</code> helps.')),
        FILL(1, T('Uzupełnij asercję: liczba uczniów ma być <b>różna</b> od zera.', 'Complete the assertion: the number of students must be <b>different</b> from zero.'), DZ([['Liczba_PoDopisaniu_NieZero', 'Assert.___(0, dziennik.Liczba());']], DZ_INIT), ['AreNotEqual'], T('<code>Assert.AreNotEqual(0, dziennik.Liczba());</code>', '<code>Assert.AreNotEqual(0, dziennik.Liczba());</code>')),
        FILL(1, T('Napis z programu ma inną wielkość liter. Uzupełnij trzeci argument, żeby porównanie ignorowało wielkość liter.', 'The string from the program has different letter case. Complete the third argument so the comparison ignores case.'), DZ([['Znajdz_MaleLitery', 'string wynik = dziennik.Znajdz("Kow");\nAssert.AreEqual("KOWALSKI", wynik, ___);']], DZ_INIT), ['true'], T('<code>Assert.AreEqual("KOWALSKI", wynik, true);</code> – trzeci argument <code>ignoreCase</code>.', '<code>Assert.AreEqual("KOWALSKI", wynik, true);</code> – the third argument is <code>ignoreCase</code>.')),
        RES(2, DZ([['Liczba_Trzech_Zwraca3', 'Assert.AreEqual(3, dziennik.Liczba());'], ['Znajdz_No_ZwracaNowicka', 'Assert.AreEqual("Nowicka", dziennik.Znajdz("No"));'], ['Inicjaly_AnnaNowak', 'Assert.AreEqual("A.N.", Dziennik.Inicjaly("Anna", "Nowak"));'], ['Liczba_NieDwa', 'Assert.AreNotEqual(2, dziennik.Liczba());']], DZ_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('<code>Znajdz("No")</code> zwraca pierwszego pasującego – <code>"Nowak"</code>, więc test oczekujący Nowickiej jest czerwony.', '<code>Znajdz("No")</code> returns the first match – <code>"Nowak"</code>, so the test expecting Nowicka is red.')),
        WHICH(2, DZ([['Inicjaly_MaleLitery', 'Assert.AreEqual("j.k.", Dziennik.Inicjaly("Jan", "Kowalski"));'], ['Inicjaly_IgnorujWielkosc', 'Assert.AreEqual("j.k.", Dziennik.Inicjaly("Jan", "Kowalski"), true);'], ['Inicjaly_Ewa', 'Assert.AreEqual("E.Z.", Dziennik.Inicjaly("Ewa", "Zając"));']]), ['Inicjaly_MaleLitery', 'Inicjaly_IgnorujWielkosc', '—', 'Inicjaly_Ewa, Inicjaly_MaleLitery'], T('Tylko pierwszy test porównuje z uwzględnieniem wielkości liter: "j.k." ≠ "J.K.".', 'Only the first test compares case-sensitively: "j.k." ≠ "J.K.".')),
        BUG(2, { 'Dziennik.cs': DZIENNIK.replace('return punkty >= 50;', 'return punkty > 50;'), 'DziennikTests.cs': MST('Szkola', 'DziennikTests', [['CzyZdal_50_ZwracaTrue', 'Assert.AreEqual(true, Dziennik.CzyZdal(50));'], ['CzyZdal_49_ZwracaFalse', 'Assert.AreEqual(false, Dziennik.CzyZdal(49));']]) }, 'return punkty > 50;', 'return punkty >= 50;', T('Próg zaliczenia to 50 punktów włącznie, więc potrzebny jest <code>&gt;=</code>.', 'The pass threshold is 50 points inclusive, so <code>&gt;=</code> is needed.'), { file: 'Dziennik.cs', noerr: true }),
        TESTS(2, T('Napisz test metody <code>Znajdz</code>: w dzienniku są Kowalski, Nowak i Nowicka. Wybierz początek tak, żeby test wykrył błędne wersje.', 'Write a test of <code>Znajdz</code>: the register has Kowalski, Nowak and Nowicka. Pick the prefix so that the test catches the buggy versions.'),
          { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', MST('Szkola', 'DziennikTests', [['Znajdz_Test', '']], DZ_INIT),
          MST('Szkola', 'DziennikTests', [['Znajdz_PoczatekNow_ZwracaNowak', 'Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));']], DZ_INIT),
          [[T('zwraca zawsze pierwszego ucznia', 'always returns the first student'), 'if (u.StartsWith(poczatek))', 'if (true)'], [T('szuka końcówki zamiast początku', 'looks for the ending instead of the beginning'), 'u.StartsWith(poczatek)', 'u.EndsWith(poczatek)'], [T('zwraca szukany tekst', 'returns the searched text'), 'return u;', 'return poczatek;']],
          T('Np. <code>Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));</code> – początek nie może pasować do pierwszego ucznia.', 'E.g. <code>Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));</code> – the prefix must not match the first student.')),
        FILL(2, T('Uzupełnij oczekiwane inicjały.', 'Complete the expected initials.'), DZ([['Inicjaly_MariaSklodowska', 'Assert.AreEqual(___, Dziennik.Inicjaly("Maria", "Skłodowska"));']]), [['"M.S."']], T('Pierwsza litera imienia i nazwiska, każda z kropką: <code>"M.S."</code> (w cudzysłowie, bo to napis).', 'The first letter of the first name and surname, each with a dot: <code>"M.S."</code> (in quotes, it is a string).')),
        IMPL(3, T('Napisz metodę <code>Inicjaly(string imie, string nazwisko)</code>, która zwraca np. <code>"J.K."</code>.', 'Write <code>Inicjaly(string imie, string nazwisko)</code> returning e.g. <code>"J.K."</code>.'),
          { 'DziennikTests.cs': MST('Szkola', 'DziennikTests', [['Inicjaly_JanKowalski', 'Assert.AreEqual("J.K.", Dziennik.Inicjaly("Jan", "Kowalski"));'], ['Inicjaly_EwaZajac', 'Assert.AreEqual("E.Z.", Dziennik.Inicjaly("Ewa", "Zając"));'], ['Inicjaly_MaleLitery_ZwracaWielkie', 'Assert.AreEqual("A.N.", Dziennik.Inicjaly("anna", "nowak"));']]) }, 'Dziennik.cs',
          NSC('Szkola', 'public class Dziennik\n{\n    public static string Inicjaly(string imie, string nazwisko)\n    {\n        return "";\n    }\n}'),
          NSC('Szkola', 'public class Dziennik\n{\n    public static string Inicjaly(string imie, string nazwisko)\n    {\n        return char.ToUpper(imie[0]) + "." + char.ToUpper(nazwisko[0]) + ".";\n    }\n}'),
          T('<code>imie[0]</code> to pierwsza litera. <code>char.ToUpper(…)</code> zamienia na wielką. Sklej: litera + "." + litera + ".".', '<code>imie[0]</code> is the first letter. <code>char.ToUpper(…)</code> makes it upper case. Join: letter + "." + letter + ".".')),
        TESTS(3, T('Napisz <b>dwa</b> testy metody <code>Liczba()</code>: po utworzeniu dziennika (bez dopisywania) i po dopisaniu dwóch uczniów. W jednym użyj komunikatu (trzeci argument).', 'Write <b>two</b> tests of <code>Liczba()</code>: after creating the register (no students) and after adding two students. Use a message (third argument) in one of them.'),
          { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', MST('Szkola', 'DziennikTests', []),
          MST('Szkola', 'DziennikTests', [['Liczba_NowyDziennik_Zwraca0', 'var dziennik = new Dziennik();\nAssert.AreEqual(0, dziennik.Liczba());'], ['Liczba_DwochUczniow_Zwraca2', 'var dziennik = new Dziennik();\ndziennik.Dopisz("Kowalski");\ndziennik.Dopisz("Nowak");\nAssert.AreEqual(2, dziennik.Liczba(), "Liczba uczniów po dopisaniu dwóch");']]),
          [[T('Dopisz niczego nie zapisuje', 'Dopisz stores nothing'), 'uczniowie.Add(nazwisko);', ';'], [T('Liczba zawsze 2', 'Liczba always 2'), 'return uczniowie.Count;', 'return 2;'], [T('Liczba o jeden za dużo', 'Liczba one too many'), 'return uczniowie.Count;', 'return uczniowie.Count + 1;']],
          T('Komunikat to ostatni argument: <code>Assert.AreEqual(2, dziennik.Liczba(), "Liczba uczniów po dopisaniu dwóch");</code>', 'The message is the last argument: <code>Assert.AreEqual(2, dziennik.Liczba(), "Liczba uczniów po dopisaniu dwóch");</code>'),
          { min: 2, need: [['AreEqual\\([^;]*,[^;]*,\\s*"', 'Dodaj komunikat (trzeci argument – napis) w jednej z asercji.', 'Add a message (third argument – a string) to one of the assertions.']] }),
        QZ(3, T('Co pokaże raport dla <code>Assert.AreEqual(5, 4, "suma koszyka");</code>?', 'What does the report show for <code>Assert.AreEqual(5, 4, "suma koszyka");</code>?'), ['Assert.AreEqual failed. Expected:<5>. Actual:<4>. suma koszyka', 'Assert.AreEqual failed. Expected:<4>. Actual:<5>. suma koszyka', 'suma koszyka', 'Assert.IsTrue failed. suma koszyka'], T('Najpierw Expected (pierwszy argument), potem Actual, na końcu Twój komunikat.', 'First Expected (first argument), then Actual, and your message at the end.')),
      ],
    },
    {
      id: 'cs-bool', title: T('IsTrue, IsFalse, IsNull i IsInstanceOfType', 'IsTrue, IsFalse, IsNull and IsInstanceOfType'),
      theory: T(`<p>Gdy metoda zwraca <code>bool</code> albo może zwrócić <code>null</code>, użyj asercji logicznych:</p>
${TABLE(['asercja', 'przechodzi, gdy'], [
  ['<code>Assert.IsTrue(warunek)</code>', 'warunek jest <code>true</code>'],
  ['<code>Assert.IsFalse(warunek)</code>', 'warunek jest <code>false</code>'],
  ['<code>Assert.IsNull(obiekt)</code>', 'wartość to <code>null</code> (np. „nie znaleziono”)'],
  ['<code>Assert.IsNotNull(obiekt)</code>', 'wartość nie jest <code>null</code>'],
  ['<code>Assert.IsInstanceOfType(obiekt, typeof(Typ))</code>', 'obiekt jest danego typu'],
])}
${PRE(MST('Szkola', 'DziennikTests', [['CzyZdal_50Punktow_ZwracaTrue', 'Assert.IsTrue(Dziennik.CzyZdal(50));'], ['CzyZdal_49Punktow_ZwracaFalse', 'Assert.IsFalse(Dziennik.CzyZdal(49));'], ['Znajdz_BrakUcznia_ZwracaNull', 'var dziennik = new Dziennik();\ndziennik.Dopisz("Kowalski");\nAssert.IsNull(dziennik.Znajdz("Zi"));']]))}
<p>Uwaga: <code>Assert.IsTrue(wynik == 5)</code> działa, ale przy porażce pokazuje tylko <code>Assert.IsTrue failed.</code> – bez wartości. <code>Assert.AreEqual(5, wynik)</code> powie, co dokładnie wyszło.</p>`,
      `<p>When a method returns <code>bool</code> or may return <code>null</code>, use logical assertions:</p>
${TABLE(['assertion', 'passes when'], [
  ['<code>Assert.IsTrue(condition)</code>', 'the condition is <code>true</code>'],
  ['<code>Assert.IsFalse(condition)</code>', 'the condition is <code>false</code>'],
  ['<code>Assert.IsNull(obj)</code>', 'the value is <code>null</code> (e.g. “not found”)'],
  ['<code>Assert.IsNotNull(obj)</code>', 'the value is not <code>null</code>'],
  ['<code>Assert.IsInstanceOfType(obj, typeof(Type))</code>', 'the object is of the given type'],
])}
${PRE(MST('Szkola', 'DziennikTests', [['CzyZdal_50Punktow_ZwracaTrue', 'Assert.IsTrue(Dziennik.CzyZdal(50));'], ['CzyZdal_49Punktow_ZwracaFalse', 'Assert.IsFalse(Dziennik.CzyZdal(49));'], ['Znajdz_BrakUcznia_ZwracaNull', 'var dziennik = new Dziennik();\ndziennik.Dopisz("Kowalski");\nAssert.IsNull(dziennik.Znajdz("Zi"));']]))}
<p>Note: <code>Assert.IsTrue(wynik == 5)</code> works, but on failure shows only <code>Assert.IsTrue failed.</code> – no values. <code>Assert.AreEqual(5, wynik)</code> tells you exactly what came out.</p>`),
      ex: [
        EX(DZ([['CzyZdal_50Punktow_ZwracaTrue', 'Assert.IsTrue(Dziennik.CzyZdal(50));'], ['CzyZdal_49Punktow_ZwracaFalse', 'Assert.IsFalse(Dziennik.CzyZdal(49));'], ['Znajdz_BrakUcznia_ZwracaNull', 'Assert.IsNull(dziennik.Znajdz("Zi"));'], ['Znajdz_Kowalski_NieNull', 'Assert.IsNotNull(dziennik.Znajdz("Kow"));']], DZ_INIT), T('50 punktów to już zaliczenie, 49 – jeszcze nie. Brak ucznia na „Zi” → <code>null</code>.', '50 points is already a pass, 49 – not yet. No student starting with “Zi” → <code>null</code>.'), { scene: { s: 'tests' } }),
      ],
      tasks: [
        QZ(1, T('Metoda <code>CzyZdal(70)</code> ma zwrócić <code>true</code>. Której asercji użyjesz?', '<code>CzyZdal(70)</code> should return <code>true</code>. Which assertion do you use?'), ['Assert.IsTrue', 'Assert.IsNull', 'Assert.IsFalse', 'Assert.AreNotEqual'], T('<code>Assert.IsTrue(Dziennik.CzyZdal(70));</code>', '<code>Assert.IsTrue(Dziennik.CzyZdal(70));</code>')),
        QZ(1, T('<code>Znajdz</code> zwraca <code>null</code>, gdy nie ma ucznia. Jak to sprawdzić?', '<code>Znajdz</code> returns <code>null</code> when there is no student. How do you check it?'), ['Assert.IsNull(wynik)', 'Assert.IsFalse(wynik)', 'Assert.AreEqual(0, wynik)', 'Assert.IsTrue(wynik)'], T('<code>null</code> sprawdza <code>IsNull</code>. <code>IsFalse</code> działa tylko dla <code>bool</code>.', '<code>null</code> is checked by <code>IsNull</code>. <code>IsFalse</code> works only for <code>bool</code>.')),
        FILL(1, T('Uzupełnij asercję – 70 punktów to zaliczenie.', 'Complete the assertion – 70 points is a pass.'), DZ([['CzyZdal_70_ZwracaTrue', 'Assert.___(Dziennik.CzyZdal(70));']]), ['IsTrue'], T('<code>Assert.IsTrue(Dziennik.CzyZdal(70));</code>', '<code>Assert.IsTrue(Dziennik.CzyZdal(70));</code>')),
        FILL(1, T('Uzupełnij asercję – 10 punktów to brak zaliczenia.', 'Complete the assertion – 10 points is a fail.'), DZ([['CzyZdal_10_ZwracaFalse', 'Assert.___(Dziennik.CzyZdal(10));']]), ['IsFalse'], T('<code>Assert.IsFalse(Dziennik.CzyZdal(10));</code>', '<code>Assert.IsFalse(Dziennik.CzyZdal(10));</code>')),
        QZ(1, T('Czym różni się komunikat porażki <code>Assert.IsTrue(wynik == 5)</code> od <code>Assert.AreEqual(5, wynik)</code>?', 'How does the failure message of <code>Assert.IsTrue(wynik == 5)</code> differ from <code>Assert.AreEqual(5, wynik)</code>?'), [T('IsTrue nie pokazuje wartości oczekiwanej i rzeczywistej', 'IsTrue does not show the expected and actual values'), T('niczym', 'not at all'), T('IsTrue pokazuje więcej szczegółów', 'IsTrue shows more details'), T('AreEqual nie pokazuje komunikatu', 'AreEqual shows no message')], T('<code>Assert.IsTrue failed.</code> kontra <code>Assert.AreEqual failed. Expected:&lt;5&gt;. Actual:&lt;4&gt;.</code>', '<code>Assert.IsTrue failed.</code> versus <code>Assert.AreEqual failed. Expected:&lt;5&gt;. Actual:&lt;4&gt;.</code>')),
        RES(2, DZ([['CzyZdal_0', 'Assert.IsFalse(Dziennik.CzyZdal(0));'], ['CzyZdal_100', 'Assert.IsTrue(Dziennik.CzyZdal(100));'], ['Znajdz_Kow', 'Assert.IsNull(dziennik.Znajdz("Kow"));'], ['Znajdz_Zi', 'Assert.IsNull(dziennik.Znajdz("Zi"));']], DZ_INIT), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Kowalski jest w dzienniku – <code>Znajdz("Kow")</code> nie zwraca <code>null</code>.', 'Kowalski is in the register – <code>Znajdz("Kow")</code> does not return <code>null</code>.')),
        WHICH(2, DZ([['Znajdz_Pusty', 'Assert.IsNull(new Dziennik().Znajdz("A"));'], ['Znajdz_PustyPoczatek', 'Assert.IsNull(dziennik.Znajdz(""));'], ['Znajdz_Wielkie', 'Assert.IsNull(dziennik.Znajdz("NOW"));']], DZ_INIT), ['Znajdz_PustyPoczatek', 'Znajdz_Wielkie', '—', 'Znajdz_Pusty, Znajdz_PustyPoczatek'], T('Każdy napis zaczyna się od pustego napisu – <code>Znajdz("")</code> zwraca pierwszego ucznia. "NOW" nie pasuje do "Nowak" (wielkość liter).', 'Every string starts with the empty string – <code>Znajdz("")</code> returns the first student. "NOW" does not match "Nowak" (letter case).')),
        BUG(2, DZ([['CzyZdal_70_ZwracaTrue', 'Assert.IsTrue(Dziennik.CzyZdal(70));'], ['CzyZdal_30_ZwracaFalse', 'Assert.IsTrue(Dziennik.CzyZdal(30));']]), 'Assert.IsTrue(Dziennik.CzyZdal(30));', 'Assert.IsFalse(Dziennik.CzyZdal(30));', T('Nazwa mówi „ZwracaFalse”, a test używa <code>IsTrue</code>. Kod aplikacji jest dobry – błąd jest w teście.', 'The name says “ZwracaFalse” but the test uses <code>IsTrue</code>. The app code is fine – the bug is in the test.'), { noerr: true }),
        TESTS(2, T('Napisz <b>dwa</b> testy metody <code>CzyZdal</code>: jeden z <code>IsTrue</code>, drugi z <code>IsFalse</code>. Wybierz liczby tuż przy progu 50.', 'Write <b>two</b> tests of <code>CzyZdal</code>: one with <code>IsTrue</code>, one with <code>IsFalse</code>. Pick numbers right at the 50 threshold.'),
          { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', MST('Szkola', 'DziennikTests', []),
          MST('Szkola', 'DziennikTests', [['CzyZdal_50_ZwracaTrue', 'Assert.IsTrue(Dziennik.CzyZdal(50));'], ['CzyZdal_49_ZwracaFalse', 'Assert.IsFalse(Dziennik.CzyZdal(49));']]),
          [[T('próg bez równości (&gt; 50)', 'threshold without equality (&gt; 50)'), 'return punkty >= 50;', 'return punkty > 50;'], [T('próg 40', 'threshold 40'), 'return punkty >= 50;', 'return punkty >= 40;'], [T('zawsze true', 'always true'), 'return punkty >= 50;', 'return true;']],
          T('<code>Assert.IsTrue(Dziennik.CzyZdal(50));</code> i <code>Assert.IsFalse(Dziennik.CzyZdal(49));</code> – liczby przy samym progu wykrywają najwięcej błędów.', '<code>Assert.IsTrue(Dziennik.CzyZdal(50));</code> and <code>Assert.IsFalse(Dziennik.CzyZdal(49));</code> – numbers right at the threshold catch the most bugs.'), { min: 2 }),
        FILL(2, T('Uzupełnij asercje: uczeń na „Kow” istnieje, a na „Zi” – nie.', 'Complete the assertions: a student starting with “Kow” exists, with “Zi” – does not.'), DZ([['Znajdz_Istnieje', 'Assert.___(dziennik.Znajdz("Kow"));'], ['Znajdz_NieIstnieje', 'Assert.___(dziennik.Znajdz("Zi"));']], DZ_INIT), ['IsNotNull', 'IsNull'], T('Znaleziony uczeń → <code>IsNotNull</code>, brak → <code>IsNull</code>.', 'Found student → <code>IsNotNull</code>, none → <code>IsNull</code>.')),
        IMPL(3, T('Dokończ metodę <code>Znajdz</code>: ma zwracać pierwszego ucznia, którego nazwisko zaczyna się od podanego tekstu, a gdy takiego nie ma – <code>null</code>.', 'Finish <code>Znajdz</code>: it returns the first student whose surname starts with the given text, or <code>null</code> if there is none.'),
          { 'DziennikTests.cs': MST('Szkola', 'DziennikTests', [['Znajdz_Now_ZwracaNowak', 'Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));'], ['Znajdz_Kow_ZwracaKowalski', 'Assert.AreEqual("Kowalski", dziennik.Znajdz("Kow"));'], ['Znajdz_Zi_ZwracaNull', 'Assert.IsNull(dziennik.Znajdz("Zi"));']], DZ_INIT) }, 'Dziennik.cs',
          DZIENNIK.replace(DZIENNIK.slice(DZIENNIK.indexOf('foreach (string u in uczniowie)'), DZIENNIK.indexOf('return null;') + 12), 'return "";'), DZIENNIK,
          T('Pętla <code>foreach</code> po uczniach, <code>if (u.StartsWith(poczatek)) return u;</code>, a po pętli <code>return null;</code>.', 'A <code>foreach</code> loop over the students, <code>if (u.StartsWith(poczatek)) return u;</code>, and after the loop <code>return null;</code>.')),
        TESTS(3, T('Napisz <b>dwa</b> testy <code>Znajdz</code>: uczeń znaleziony (sprawdź nazwisko) i brak ucznia (<code>IsNull</code>).', 'Write <b>two</b> tests of <code>Znajdz</code>: student found (check the surname) and no student (<code>IsNull</code>).'),
          { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', MST('Szkola', 'DziennikTests', [], DZ_INIT),
          MST('Szkola', 'DziennikTests', [['Znajdz_Now_ZwracaNowak', 'Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));'], ['Znajdz_Zi_ZwracaNull', 'Assert.IsNull(dziennik.Znajdz("Zi"));']], DZ_INIT),
          [[T('zwraca pusty napis zamiast null', 'returns an empty string instead of null'), 'return null;', 'return "";'], [T('zwraca zawsze pierwszego', 'always returns the first'), 'if (u.StartsWith(poczatek))', 'if (true)'], [T('zwraca ostatniego ucznia, gdy brak', 'returns the last student when not found'), 'return null;', 'return uczniowie[uczniowie.Count - 1];']],
          T('Znaleziony: <code>Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));</code>. Brak: <code>Assert.IsNull(dziennik.Znajdz("Zi"));</code>.', 'Found: <code>Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));</code>. None: <code>Assert.IsNull(dziennik.Znajdz("Zi"));</code>.'), { min: 2 }),
        RES(3, DZ([['Typ_Napis', 'object wynik = dziennik.Znajdz("Now");\nAssert.IsInstanceOfType(wynik, typeof(string));'], ['Typ_Null', 'object wynik = dziennik.Znajdz("Zi");\nAssert.IsInstanceOfType(wynik, typeof(string));'], ['Typ_Liczba', 'object wynik = dziennik.Liczba();\nAssert.IsInstanceOfType(wynik, typeof(int));']], DZ_INIT), [[2, 1], [3, 0], [1, 2], [0, 3]], T('<code>null</code> nie jest żadnego typu – <code>IsInstanceOfType(null, …)</code> nie przechodzi.', '<code>null</code> is of no type – <code>IsInstanceOfType(null, …)</code> fails.')),
      ],
    },
    {
      id: 'cs-float', title: T('Ułamki: delta i decimal', 'Fractions: delta and decimal'),
      theory: T(`<p>Typ <code>double</code> zapisuje liczby w systemie dwójkowym, więc niektóre ułamki są przybliżone:</p>
${PRE('Console.WriteLine(0.1 + 0.2);          // 0.30000000000000004\nConsole.WriteLine(0.1 + 0.2 == 0.3);   // False')}
<p>Dlatego wyniki typu <code>double</code> porównujesz z <b>dopuszczalną różnicą</b> (delta) – trzeci argument:</p>
${PRE(MST('Szkola', 'OcenyTests', [['Srednia_ZTrzechOcen_Zwraca3i67', 'double wynik = Oceny.Srednia(new[] { 3, 4, 4 });\nAssert.AreEqual(3.67, wynik, 0.01);'], ['CenaBrutto_10_Zwraca12_30', 'Assert.AreEqual(12.30m, Oceny.CenaBrutto(10m));']]))}
${TABLE(['typ', 'do czego', 'jak porównać'], [
  ['<code>double</code>', 'pomiary, średnie, fizyka', '<code>Assert.AreEqual(3.67, wynik, 0.01)</code>'],
  ['<code>decimal</code> (<code>12.30m</code>)', 'pieniądze – liczy dokładnie w systemie dziesiętnym', '<code>Assert.AreEqual(12.30m, wynik)</code>'],
])}
${EXAM('przy średniej, procentach i dzieleniu zawsze dodaj deltę. Typowo <code>0.01</code> (do setnych) albo <code>0.001</code>.')}`,
      `<p>The <code>double</code> type stores numbers in binary, so some fractions are approximate:</p>
${PRE('Console.WriteLine(0.1 + 0.2);          // 0.30000000000000004\nConsole.WriteLine(0.1 + 0.2 == 0.3);   // False')}
<p>That is why you compare <code>double</code> results with an <b>allowed difference</b> (delta) – the third argument:</p>
${PRE(MST('Szkola', 'OcenyTests', [['Srednia_ZTrzechOcen_Zwraca3i67', 'double wynik = Oceny.Srednia(new[] { 3, 4, 4 });\nAssert.AreEqual(3.67, wynik, 0.01);'], ['CenaBrutto_10_Zwraca12_30', 'Assert.AreEqual(12.30m, Oceny.CenaBrutto(10m));']]))}
${TABLE(['type', 'for', 'how to compare'], [
  ['<code>double</code>', 'measurements, averages, physics', '<code>Assert.AreEqual(3.67, wynik, 0.01)</code>'],
  ['<code>decimal</code> (<code>12.30m</code>)', 'money – exact decimal arithmetic', '<code>Assert.AreEqual(12.30m, wynik)</code>'],
])}
${EXAM('for averages, percentages and division always add a delta. Typically <code>0.01</code> (to hundredths) or <code>0.001</code>.')}`),
      ex: [
        EX(OC([['Srednia_ZTrzechOcen_Zwraca3i67', 'double wynik = Oceny.Srednia(new[] { 3, 4, 4 });\nAssert.AreEqual(3.67, wynik, 0.01);'], ['Srednia_BezDelty', 'double wynik = Oceny.Srednia(new[] { 3, 4, 4 });\nAssert.AreEqual(3.67, wynik);'], ['CenaBrutto_10_Zwraca12_30', 'Assert.AreEqual(12.30m, Oceny.CenaBrutto(10m));']]), T('Bez delty 3.67 ≠ 3.6666666666666665 – test czerwony. Z deltą 0.01 – zielony.', 'Without a delta 3.67 ≠ 3.6666666666666665 – red. With delta 0.01 – green.'), { green: false, scene: { s: 'tests' } }),
        EX({ 'Program.cs': 'Console.WriteLine(0.1 + 0.2);\nConsole.WriteLine(0.1 + 0.2 == 0.3);\nConsole.WriteLine(0.1m + 0.2m);\nConsole.WriteLine(0.1m + 0.2m == 0.3m);\n' }, T('<code>double</code> się myli o odrobinę, <code>decimal</code> liczy dokładnie.', '<code>double</code> is off by a tiny bit, <code>decimal</code> is exact.'), { main: 'Program.cs' }),
      ],
      tasks: [
        QZ(1, T('Co wypisze <code>Console.WriteLine(0.1 + 0.2 == 0.3);</code> dla liczb typu <code>double</code>?', 'What does <code>Console.WriteLine(0.1 + 0.2 == 0.3);</code> print for <code>double</code> numbers?'), ['False', 'True', '0.3', T('błąd kompilacji', 'compile error')], T('0.1 + 0.2 to w double 0.30000000000000004 – nie dokładnie 0.3.', '0.1 + 0.2 in double is 0.30000000000000004 – not exactly 0.3.')),
        QZ(1, T('Co oznacza trzeci argument w <code>Assert.AreEqual(3.67, wynik, 0.01)</code>?', 'What does the third argument in <code>Assert.AreEqual(3.67, wynik, 0.01)</code> mean?'), [T('dopuszczalną różnicę (deltę)', 'the allowed difference (delta)'), T('komunikat błędu', 'the error message'), T('liczbę miejsc po przecinku', 'the number of decimal places'), T('procent błędu', 'the error percentage')], T('Test przejdzie, jeśli |3.67 − wynik| ≤ 0.01.', 'The test passes if |3.67 − wynik| ≤ 0.01.')),
        FILL(1, T('Uzupełnij deltę, żeby porównanie <code>double</code> było odporne na zaokrąglenia (np. do tysięcznych).', 'Complete the delta so the <code>double</code> comparison tolerates rounding (e.g. to thousandths).'), OC([['Srednia_DwieOceny', 'double wynik = Oceny.Srednia(new[] { 1, 2 });\nAssert.AreEqual(1.5, wynik, ___);']]), [['0.001', '0.01', '0.0001', '0.00001', '0.000001', '1e-6', '1e-9', '0.1']], T('Mała liczba, np. <code>0.001</code>.', 'A small number, e.g. <code>0.001</code>.')),
        QZ(1, T('Jakiego typu użyć do cen w złotych, żeby obliczenia były dokładne?', 'Which type should you use for prices so the calculations are exact?'), ['decimal', 'double', 'float', 'int'], T('<code>decimal</code> liczy w systemie dziesiętnym – 0.1m + 0.2m to dokładnie 0.3m.', '<code>decimal</code> computes in base ten – 0.1m + 0.2m is exactly 0.3m.')),
        FILL(1, T('Uzupełnij przyrostek liczby typu <code>decimal</code>.', 'Complete the suffix of a <code>decimal</code> number.'), OC([['CenaBrutto_10', 'Assert.AreEqual(12.30___, Oceny.CenaBrutto(10m));']]), [['m', 'M']], T('<code>12.30m</code> – litera <code>m</code> oznacza <code>decimal</code>.', '<code>12.30m</code> – the letter <code>m</code> means <code>decimal</code>.')),
        RES(2, OC([['Suma_BezDelty', 'Assert.AreEqual(0.3, 0.1 + 0.2);'], ['Suma_ZDelta', 'Assert.AreEqual(0.3, 0.1 + 0.2, 0.0001);'], ['Suma_Decimal', 'Assert.AreEqual(0.3m, 0.1m + 0.2m);'], ['Srednia_CalaLiczba', 'Assert.AreEqual(4.0, Oceny.Srednia(new[] { 3, 5 }));']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Tylko porównanie <code>double</code> bez delty jest czerwone. Średnia z 3 i 5 to dokładnie 4.0.', 'Only the <code>double</code> comparison without a delta is red. The average of 3 and 5 is exactly 4.0.')),
        WHICH(2, OC([['Srednia_Delta01', 'Assert.AreEqual(4.3, Oceny.Srednia(new[] { 4, 4, 5 }), 0.1);'], ['Srednia_Delta001', 'Assert.AreEqual(4.3, Oceny.Srednia(new[] { 4, 4, 5 }), 0.001);'], ['Srednia_Delta0001', 'Assert.AreEqual(4.333, Oceny.Srednia(new[] { 4, 4, 5 }), 0.001);']]), ['Srednia_Delta001', '—', 'Srednia_Delta0001', 'Srednia_Delta001, Srednia_Delta0001'], T('Średnia to 4.333…; od 4.3 różni się o 0.033 – to więcej niż 0.001, ale mniej niż 0.1.', 'The average is 4.333…; it differs from 4.3 by 0.033 – more than 0.001 but less than 0.1.')),
        BUG(2, OC([['Srednia_TrzyOceny', 'double wynik = Oceny.Srednia(new[] { 3, 4, 4 });\nAssert.AreEqual(3.67, wynik);']]), 'Assert.AreEqual(3.67, wynik);', 'Assert.AreEqual(3.67, wynik, 0.01);', T('Średnia to 3.6666…, a test porównuje dokładnie z 3.67. Brakuje delty, np. <code>0.01</code>.', 'The average is 3.6666…, but the test compares exactly with 3.67. A delta is missing, e.g. <code>0.01</code>.'), { noerr: true }),
        TESTS(2, T('Napisz test metody <code>Srednia</code> dla ocen, których średnia <b>nie jest liczbą całkowitą</b>. Użyj delty.', 'Write a test of <code>Srednia</code> for grades whose average is <b>not a whole number</b>. Use a delta.'),
          { 'Oceny.cs': SREDNIA }, 'OcenyTests.cs', MST('Szkola', 'OcenyTests', [['Srednia_Test', '']]),
          MST('Szkola', 'OcenyTests', [['Srednia_4i5_Zwraca4i5', 'double wynik = Oceny.Srednia(new[] { 4, 5 });\nAssert.AreEqual(4.5, wynik, 0.001);']]),
          [[T('dzielenie całkowite (gubi ułamek)', 'integer division (loses the fraction)'), '(double)suma / oceny.Length', 'suma / oceny.Length'], [T('dzieli przez o jeden za dużo', 'divides by one too many'), '(double)suma / oceny.Length', '(double)suma / (oceny.Length + 1)'], [T('zwraca sumę', 'returns the sum'), '(double)suma / oceny.Length', '(double)suma']],
          T('Np. oceny 4 i 5: <code>Assert.AreEqual(4.5, Oceny.Srednia(new[] { 4, 5 }), 0.001);</code> – dzielenie całkowite dałoby 4.', 'E.g. grades 4 and 5: <code>Assert.AreEqual(4.5, Oceny.Srednia(new[] { 4, 5 }), 0.001);</code> – integer division would give 4.'),
          { need: [['AreEqual\\([^;]*,[^;]*,\\s*[0-9.eE-]+\\s*\\)', 'Dodaj deltę jako trzeci argument AreEqual.', 'Add a delta as the third argument of AreEqual.']] }),
        FILL(2, T('Uzupełnij oczekiwaną cenę brutto dla 100 zł netto (VAT 23%) jako <code>decimal</code>.', 'Complete the expected gross price for 100 net (23% VAT) as a <code>decimal</code>.'), OC([['CenaBrutto_100', 'Assert.AreEqual(___, Oceny.CenaBrutto(100m));']]), [['123m', '123.00m', '123.0m', '123M']], T('100 · 1,23 = 123 → <code>123m</code>.', '100 · 1.23 = 123 → <code>123m</code>.')),
        IMPL(3, T('Napisz metodę <code>Srednia(int[] oceny)</code>, która zwraca średnią jako <code>double</code> (bez utraty części ułamkowej).', 'Write <code>Srednia(int[] oceny)</code> returning the average as a <code>double</code> (without losing the fraction).'),
          { 'OcenyTests.cs': MST('Szkola', 'OcenyTests', [['Srednia_3i4i4', 'Assert.AreEqual(3.667, Oceny.Srednia(new[] { 3, 4, 4 }), 0.001);'], ['Srednia_JednaOcena', 'Assert.AreEqual(5.0, Oceny.Srednia(new[] { 5 }), 0.001);'], ['Srednia_2i3', 'Assert.AreEqual(2.5, Oceny.Srednia(new[] { 2, 3 }), 0.001);']]) }, 'Oceny.cs',
          NSC('Szkola', 'public class Oceny\n{\n    public static double Srednia(int[] oceny)\n    {\n        return 0;\n    }\n}'),
          NSC('Szkola', 'public class Oceny\n{\n    public static double Srednia(int[] oceny)\n    {\n        int suma = 0;\n        foreach (int o in oceny)\n        {\n            suma += o;\n        }\n        return (double)suma / oceny.Length;\n    }\n}'),
          T('Zsumuj oceny w pętli i podziel: <code>(double)suma / oceny.Length</code> – rzutowanie na <code>double</code> zapobiega dzieleniu całkowitemu.', 'Sum the grades in a loop and divide: <code>(double)suma / oceny.Length</code> – the cast to <code>double</code> prevents integer division.')),
        TESTS(3, T('<code>CenaBrutto</code> dolicza 23% VAT i zaokrągla do groszy. Napisz test z ceną, przy której <b>widać zaokrąglenie</b>.', '<code>CenaBrutto</code> adds 23% VAT and rounds to cents. Write a test with a price where <b>rounding is visible</b>.'),
          { 'Oceny.cs': SREDNIA }, 'OcenyTests.cs', MST('Szkola', 'OcenyTests', [['CenaBrutto_Test', '']]),
          MST('Szkola', 'OcenyTests', [['CenaBrutto_0_99_Zwraca1_22', 'Assert.AreEqual(1.22m, Oceny.CenaBrutto(0.99m));']]),
          [[T('brak zaokrąglenia', 'no rounding'), 'Math.Round(netto * 1.23m, 2)', 'netto * 1.23m'], [T('zaokrąglenie do złotych', 'rounding to whole units'), 'Math.Round(netto * 1.23m, 2)', 'Math.Round(netto * 1.23m, 0)'], [T('VAT 22%', '22% VAT'), 'Math.Round(netto * 1.23m, 2)', 'Math.Round(netto * 1.22m, 2)']],
          T('Np. 0,99 zł: 0,99 · 1,23 = 1,2177 → 1,22. <code>Assert.AreEqual(1.22m, Oceny.CenaBrutto(0.99m));</code>', 'E.g. 0.99: 0.99 · 1.23 = 1.2177 → 1.22. <code>Assert.AreEqual(1.22m, Oceny.CenaBrutto(0.99m));</code>')),
        QZ(3, T('Czy przejdzie <code>Assert.AreEqual(2.5, 2.509, 0.01);</code>?', 'Does <code>Assert.AreEqual(2.5, 2.509, 0.01);</code> pass?'), [T('tak – różnica 0.009 ≤ 0.01', 'yes – the difference 0.009 ≤ 0.01'), T('nie – liczby są różne', 'no – the numbers differ'), T('nie – delta musi być mniejsza', 'no – the delta must be smaller'), T('to błąd kompilacji', 'it is a compile error')], T('|2.5 − 2.509| = 0.009, a to mieści się w delcie 0.01.', '|2.5 − 2.509| = 0.009, which fits in the 0.01 delta.')),
        RES(3, OC([['Delta_Ujemna', 'Assert.AreEqual(10.0, 9.995, 0.01);'], ['Delta_Duza', 'Assert.AreEqual(10.0, 11.0, 0.5);'], ['Decimal_Zera', 'Assert.AreEqual(12.3m, 12.30m);'], ['Double_Dzielenie', 'Assert.AreEqual(0.33, 1.0 / 3, 0.01);']]), [[3, 1], [4, 0], [2, 2], [1, 3]], T('Różnica 10 i 11 to 1 – więcej niż delta 0.5. 12.3m i 12.30m to ta sama wartość <code>decimal</code>.', 'The difference between 10 and 11 is 1 – more than the 0.5 delta. 12.3m and 12.30m are the same <code>decimal</code> value.')),
      ],
    },
  ],
});

// zadania praktyczne
const DZM = (tests, o) => MST('Szkola', 'DziennikTests', tests, o);
const OCM = (tests, o) => MST('Szkola', 'OcenyTests', tests, o);
MORE('asercje', 0, [
  TESTS(1, T('Dziennik z <code>[TestInitialize]</code> ma 3 uczniów. Napisz testy: na starcie <code>Liczba()</code> to 3, a po dopisaniu „Zieliński” – 4.', 'The diary from <code>[TestInitialize]</code> has 3 students. Write tests: at the start <code>Liczba()</code> is 3, and after adding “Zieliński” – 4.'), { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', DZM([['Liczba_NaStarcie_3', ''], ['Liczba_PoDopisaniu_4', '']], DZ_INIT),
    DZM([['Liczba_NaStarcie_3', 'Assert.AreEqual(3, dziennik.Liczba());'], ['Liczba_PoDopisaniu_4', 'dziennik.Dopisz("Zieliński");\nAssert.AreEqual(4, dziennik.Liczba());']], DZ_INIT),
    [[T('Dopisz nic nie zapisuje', 'Dopisz stores nothing'), 'uczniowie.Add(nazwisko);', ';'], [T('Liczba zawsze 3', 'Liczba always 3'), 'return uczniowie.Count;', 'return 3;']],
    T('Najpierw oczekiwana wartość, potem wynik: <code>Assert.AreEqual(3, dziennik.Liczba());</code>', 'The expected value first, then the result: <code>Assert.AreEqual(3, dziennik.Liczba());</code>'), { min: 2 }),
  IMPL(2, T('Testy są gotowe. Dopisz w klasie <code>Dziennik</code> metodę <code>public int IleNa(string poczatek)</code> – ilu uczniów ma nazwisko zaczynające się od podanego tekstu.', 'The tests are ready. Add <code>public int IleNa(string poczatek)</code> to the <code>Dziennik</code> class – how many students have a surname starting with the given text.'), { 'DziennikTests.cs': DZM([['IleNa_Now_2', 'Assert.AreEqual(2, dziennik.IleNa("Now"));'], ['IleNa_Kow_1', 'Assert.AreEqual(1, dziennik.IleNa("Kow"));'], ['IleNa_Zie_0', 'Assert.AreEqual(0, dziennik.IleNa("Zie"));'], ['IleNa_Pusty_Wszyscy', 'Assert.AreEqual(3, dziennik.IleNa(""));']], DZ_INIT) }, 'Dziennik.cs', CSADD(DZIENNIK, '// TODO: public int IleNa(string poczatek)'), CSADD(DZIENNIK, 'public int IleNa(string poczatek)\n{\n    int n = 0;\n    foreach (string u in uczniowie)\n    {\n        if (u.StartsWith(poczatek))\n        {\n            n++;\n        }\n    }\n    return n;\n}'), T('Pętla jak w <code>Znajdz</code>, ale zamiast zwracać – licz. Można też krócej: <code>uczniowie.Count(u =&gt; u.StartsWith(poczatek))</code>.', 'A loop like in <code>Znajdz</code>, but instead of returning – count. Or shorter: <code>uczniowie.Count(u =&gt; u.StartsWith(poczatek))</code>.')),
]);
MORE('asercje', 1, [
  TESTS(1, T('Napisz test <code>CzyZdal</code> z dwiema asercjami: 100 punktów zalicza, 0 punktów nie zalicza.', 'Write a test of <code>CzyZdal</code> with two assertions: 100 points pass, 0 points fail.'), { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', DZM([['CzyZdal_100i0', '']]),
    DZM([['CzyZdal_100i0', 'Assert.IsTrue(Dziennik.CzyZdal(100));\nAssert.IsFalse(Dziennik.CzyZdal(0));']]),
    [[T('zawsze true', 'always true'), 'return punkty >= 50;', 'return true;'], [T('zawsze false', 'always false'), 'return punkty >= 50;', 'return false;'], [T('odwrócony warunek', 'the inverted condition'), 'return punkty >= 50;', 'return punkty <= 50;']],
    T('<code>Assert.IsTrue(Dziennik.CzyZdal(100));</code> i <code>Assert.IsFalse(Dziennik.CzyZdal(0));</code>', '<code>Assert.IsTrue(Dziennik.CzyZdal(100));</code> and <code>Assert.IsFalse(Dziennik.CzyZdal(0));</code>')),
  TESTS(3, T('Napisz test <code>Znajdz</code> (dziennik z <code>[TestInitialize]</code>): dla „Now” zwraca <b>pierwszego</b> pasującego (Nowak), a dla „wak” – <code>null</code> (nazwisko ma się <b>zaczynać</b> od tekstu).', 'Write a test of <code>Znajdz</code> (the diary from <code>[TestInitialize]</code>): for “Now” it returns the <b>first</b> match (Nowak), and for “wak” – <code>null</code> (the surname must <b>start</b> with the text).'), { 'Dziennik.cs': DZIENNIK }, 'DziennikTests.cs', DZM([['Znajdz_PierwszyIPoczatek', '']], DZ_INIT),
    DZM([['Znajdz_PierwszyIPoczatek', 'Assert.AreEqual("Nowak", dziennik.Znajdz("Now"));\nAssert.IsNull(dziennik.Znajdz("wak"));']], DZ_INIT),
    [[T('zwraca ostatni pasujący', 'returns the last match'), '            foreach (string u in uczniowie)\n            {\n                if (u.StartsWith(poczatek))\n                {\n                    return u;\n                }\n            }\n            return null;', '            return uczniowie.LastOrDefault(u => u.StartsWith(poczatek));'], [T('Contains zamiast StartsWith', 'Contains instead of StartsWith'), 'if (u.StartsWith(poczatek))', 'if (u.Contains(poczatek))']],
    T('„Now” pasuje do dwóch nazwisk – sprawdzisz, że wynik to pierwsze; „wak” jest w środku nazwiska – wykryje <code>Contains</code>.', '“Now” matches two surnames – you check the result is the first; “wak” is inside a surname – it catches <code>Contains</code>.')),
]);
MORE('asercje', 2, [
  TESTS(2, T('Napisz testy <code>Srednia</code>: oceny {2, 3} → 2.5 i jedna ocena {6} → 6.0 (delta 0.001).', 'Write tests of <code>Srednia</code>: grades {2, 3} → 2.5 and one grade {6} → 6.0 (delta 0.001).'), { 'Oceny.cs': SREDNIA }, 'OcenyTests.cs', OCM([['Srednia_2i3', ''], ['Srednia_JednaOcena', '']]),
    OCM([['Srednia_2i3', 'Assert.AreEqual(2.5, Oceny.Srednia(new[] { 2, 3 }), 0.001);'], ['Srednia_JednaOcena', 'Assert.AreEqual(6.0, Oceny.Srednia(new[] { 6 }), 0.001);']]),
    [[T('dzielenie całkowite', 'integer division'), 'return (double)suma / oceny.Length;', 'return suma / oceny.Length;'], [T('dzieli przez 2', 'divides by 2'), 'return (double)suma / oceny.Length;', 'return (double)suma / 2;']],
    T('Średnia 2.5 wykryje dzielenie całkowite (wyszłoby 2.0), a jedna ocena – dzielenie przez stałą.', 'An average of 2.5 catches integer division (it would be 2.0), and one grade – dividing by a constant.'), { min: 2 }),
  IMPL(3, T('Testy są gotowe. Dopisz w klasie <code>Oceny</code> metodę <code>public static int OcenaKoncowa(double srednia)</code> – zaokrąglenie średniej do całości (od .5 w górę), ale wynik zawsze w zakresie 1–6. Uwaga: <code>Math.Round</code> domyślnie zaokrągla „do parzystej”!', 'The tests are ready. Add <code>public static int OcenaKoncowa(double srednia)</code> to the <code>Oceny</code> class – the average rounded to a whole number (from .5 up), but the result always in the range 1–6. Careful: <code>Math.Round</code> rounds “to even” by default!'), { 'OcenyTests.cs': OCM([['OcenaKoncowa_4i5_5', 'Assert.AreEqual(5, Oceny.OcenaKoncowa(4.5));'], ['OcenaKoncowa_3i5_4', 'Assert.AreEqual(4, Oceny.OcenaKoncowa(3.5));'], ['OcenaKoncowa_4i49_4', 'Assert.AreEqual(4, Oceny.OcenaKoncowa(4.49));'], ['OcenaKoncowa_6i8_6', 'Assert.AreEqual(6, Oceny.OcenaKoncowa(6.8));'], ['OcenaKoncowa_0i2_1', 'Assert.AreEqual(1, Oceny.OcenaKoncowa(0.2));']]) }, 'Oceny.cs', CSADD(SREDNIA, '// TODO: public static int OcenaKoncowa(double srednia)'), CSADD(SREDNIA, 'public static int OcenaKoncowa(double srednia)\n{\n    int o = (int)Math.Round(srednia, MidpointRounding.AwayFromZero);\n    return Math.Clamp(o, 1, 6);\n}'), T('<code>Math.Round(srednia)</code> zamieni 4.5 na 4 (zaokrąglenie bankierskie) – użyj <code>Math.Round(srednia, MidpointRounding.AwayFromZero)</code>, a potem <code>Math.Clamp(o, 1, 6)</code>.', '<code>Math.Round(srednia)</code> turns 4.5 into 4 (banker\'s rounding) – use <code>Math.Round(srednia, MidpointRounding.AwayFromZero)</code>, then <code>Math.Clamp(o, 1, 6)</code>.')),
]);
