package org.junit.jupiter.api;
import org.opentest4j.*;
import org.junit.jupiter.api.function.*;
import java.util.*;
import java.util.function.Supplier;
// Minimalna podróbka JUnit 5 Assertions – te same komunikaty co org.junit.jupiter.api.AssertionUtils (do porównania z KapiJUnit)
public final class Assertions {
  private static String pre(Object m) { String s = m instanceof Supplier ? String.valueOf(((Supplier<?>) m).get()) : (String) m; return s == null || s.isEmpty() ? "" : s + " ==> "; }
  private static String fmt(Object e, Object a) {
    String se = String.valueOf(e), sa = String.valueOf(a);
    if (se.equals(sa) && e != null && a != null) return "expected: " + e.getClass().getName() + "@" + Integer.toHexString(System.identityHashCode(e)) + "<" + se + "> but was: " + a.getClass().getName() + "@" + Integer.toHexString(System.identityHashCode(a)) + "<" + sa + ">";
    return "expected: <" + se + "> but was: <" + sa + ">";
  }
  private static void failEq(Object e, Object a, Object m) { throw new AssertionFailedError(pre(m) + fmt(e, a)); }
  public static void fail(String m) { throw new AssertionFailedError(m); }
  public static <T> T fail() { throw new AssertionFailedError(null); }
  public static void assertEquals(int e, int a) { if (e != a) failEq(e, a, null); }
  public static void assertEquals(int e, int a, String m) { if (e != a) failEq(e, a, m); }
  public static void assertEquals(long e, long a) { if (e != a) failEq(e, a, null); }
  public static void assertEquals(long e, long a, String m) { if (e != a) failEq(e, a, m); }
  public static void assertEquals(char e, char a) { if (e != a) failEq(e, a, null); }
  public static void assertEquals(char e, char a, String m) { if (e != a) failEq(e, a, m); }
  private static boolean dd(double e, double a) { return Double.doubleToLongBits(e) != Double.doubleToLongBits(a); }
  public static void assertEquals(double e, double a) { if (dd(e, a)) failEq(e, a, null); }
  public static void assertEquals(double e, double a, String m) { if (dd(e, a)) failEq(e, a, m); }
  public static void assertEquals(double e, double a, double d) { if (dd(e, a) && Math.abs(e - a) > d) failEq(e, a, null); }
  public static void assertEquals(double e, double a, double d, String m) { if (dd(e, a) && Math.abs(e - a) > d) failEq(e, a, m); }
  public static void assertEquals(int e, Integer a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(int e, Integer a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Integer e, int a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Integer e, int a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Integer e, Integer a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Integer e, Integer a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(long e, Long a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(long e, Long a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Long e, long a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Long e, long a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Long e, Long a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Long e, Long a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(double e, Double a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(double e, Double a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Double e, double a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Double e, double a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Double e, Double a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Double e, Double a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(char e, Character a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(char e, Character a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Character e, char a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Character e, char a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Character e, Character a) { assertEquals((Object) e, (Object) a); }
  public static void assertEquals(Character e, Character a, String m) { assertEquals((Object) e, (Object) a, m); }
  public static void assertEquals(Object e, Object a) { if (!Objects.equals(e, a)) failEq(e, a, null); }
  public static void assertEquals(Object e, Object a, String m) { if (!Objects.equals(e, a)) failEq(e, a, m); }
  public static void assertEquals(Object e, Object a, Supplier<String> m) { if (!Objects.equals(e, a)) failEq(e, a, m); }
  public static void assertNotEquals(Object e, Object a) { if (Objects.equals(e, a)) throw new AssertionFailedError("expected: not equal but was: <" + a + ">"); }
  public static void assertNotEquals(Object e, Object a, String m) { if (Objects.equals(e, a)) throw new AssertionFailedError(pre(m) + "expected: not equal but was: <" + a + ">"); }
  public static void assertTrue(boolean c) { if (!c) failEq(true, false, null); }
  public static void assertTrue(boolean c, String m) { if (!c) failEq(true, false, m); }
  public static void assertTrue(boolean c, Supplier<String> m) { if (!c) failEq(true, false, m); }
  public static void assertFalse(boolean c) { if (c) failEq(false, true, null); }
  public static void assertFalse(boolean c, String m) { if (c) failEq(false, true, m); }
  public static void assertNull(Object o) { if (o != null) failEq(null, o, null); }
  public static void assertNull(Object o, String m) { if (o != null) failEq(null, o, m); }
  public static void assertNotNull(Object o) { if (o == null) throw new AssertionFailedError("expected: not <null>"); }
  public static void assertNotNull(Object o, String m) { if (o == null) throw new AssertionFailedError(pre(m) + "expected: not <null>"); }
  public static void assertSame(Object e, Object a) { if (e != a) failEq(e, a, null); }
  public static void assertSame(Object e, Object a, String m) { if (e != a) failEq(e, a, m); }
  public static void assertNotSame(Object e, Object a) { if (e == a) throw new AssertionFailedError("expected: not same but was: <" + a + ">"); }
  private static void arr(List<?> e, List<?> a, Object m, String w) {
    if (e.size() != a.size()) throw new AssertionFailedError(pre(m) + w + " lengths differ, expected: <" + e.size() + "> but was: <" + a.size() + ">");
    for (int i = 0; i < e.size(); i++) if (!Objects.equals(e.get(i), a.get(i))) throw new AssertionFailedError(pre(m) + w + " contents differ at index [" + i + "], " + fmt(e.get(i), a.get(i)));
  }
  private static List<Object> box(Object x) { List<Object> l = new ArrayList<>(); int n = java.lang.reflect.Array.getLength(x); for (int i = 0; i < n; i++) l.add(java.lang.reflect.Array.get(x, i)); return l; }
  private static void arrN(Object e, Object a, Object m) { if (e == null || a == null) { if (e != a) failEq(e == null ? null : "array", a == null ? null : "array", m); return; } arr(box(e), box(a), m, "array"); }
  public static void assertArrayEquals(int[] e, int[] a) { arrN(e, a, null); }
  public static void assertArrayEquals(int[] e, int[] a, String m) { arrN(e, a, m); }
  public static void assertArrayEquals(long[] e, long[] a) { arrN(e, a, null); }
  public static void assertArrayEquals(char[] e, char[] a) { arrN(e, a, null); }
  public static void assertArrayEquals(char[] e, char[] a, String m) { arrN(e, a, m); }
  public static void assertArrayEquals(boolean[] e, boolean[] a) { arrN(e, a, null); }
  public static void assertArrayEquals(boolean[] e, boolean[] a, String m) { arrN(e, a, m); }
  public static void assertArrayEquals(double[] e, double[] a) { arrN(e, a, null); }
  public static void assertArrayEquals(double[] e, double[] a, String m) { arrN(e, a, m); }
  public static void assertArrayEquals(double[] e, double[] a, double d) { if (e.length != a.length) arrN(e, a, null); for (int i = 0; i < e.length; i++) if (Math.abs(e[i] - a[i]) > d) throw new AssertionFailedError("array contents differ at index [" + i + "], " + fmt(e[i], a[i])); }
  public static void assertArrayEquals(Object[] e, Object[] a) { arrN(e, a, null); }
  public static void assertArrayEquals(Object[] e, Object[] a, String m) { arrN(e, a, m); }
  private static List<Object> it(Iterable<?> x) { List<Object> l = new ArrayList<>(); for (Object o : x) l.add(o); return l; }
  public static void assertIterableEquals(Iterable<?> e, Iterable<?> a) { arr(it(e), it(a), null, "iterable"); }
  public static void assertIterableEquals(Iterable<?> e, Iterable<?> a, String m) { arr(it(e), it(a), m, "iterable"); }
  public static <T extends Throwable> T assertThrows(Class<T> t, Executable x) { return thr(t, x, null, false); }
  public static <T extends Throwable> T assertThrows(Class<T> t, Executable x, String m) { return thr(t, x, m, false); }
  public static <T extends Throwable> T assertThrowsExactly(Class<T> t, Executable x) { return thr(t, x, null, true); }
  public static <T extends Throwable> T assertThrowsExactly(Class<T> t, Executable x, String m) { return thr(t, x, m, true); }
  @SuppressWarnings("unchecked")
  private static <T extends Throwable> T thr(Class<T> t, Executable x, String m, boolean exact) {
    try { x.execute(); } catch (Throwable e) {
      if (exact ? e.getClass() == t : t.isInstance(e)) return (T) e;
      throw new AssertionFailedError(pre(m) + "Unexpected exception type thrown, expected: <" + t.getName() + "> but was: <" + e.getClass().getName() + ">", e);
    }
    throw new AssertionFailedError(pre(m) + "Expected " + t.getName() + " to be thrown, but nothing was thrown.");
  }
  public static void assertDoesNotThrow(Executable x) { assertDoesNotThrow(x, (String) null); }
  public static void assertDoesNotThrow(Executable x, String m) { try { x.execute(); } catch (Throwable e) { throw new AssertionFailedError(pre(m) + "Unexpected exception thrown: " + e.getClass().getName() + (e.getMessage() == null ? "" : ": " + e.getMessage()), e); } }
  public static <T> T assertDoesNotThrow(ThrowingSupplier<T> x) { try { return x.get(); } catch (Throwable e) { throw new AssertionFailedError("Unexpected exception thrown: " + e.getClass().getName() + (e.getMessage() == null ? "" : ": " + e.getMessage()), e); } }
  @SuppressWarnings("unchecked")
  public static <T> T assertInstanceOf(Class<T> t, Object v) { if (!t.isInstance(v)) throw new AssertionFailedError("Unexpected type, expected: <" + t.getName() + "> but was: <" + (v == null ? "null" : v.getClass().getName()) + ">"); return (T) v; }
  public static void assertAll(Executable... xs) { assertAll((String) null, xs); }
  public static void assertAll(String h, Executable... xs) {
    List<Throwable> errs = new ArrayList<>();
    for (Executable x : xs) try { x.execute(); } catch (Throwable e) { errs.add(e); }
    if (errs.isEmpty()) return;
    StringBuilder sb = new StringBuilder((h == null ? "Multiple Failures" : h) + " (" + errs.size() + " failure" + (errs.size() > 1 ? "s" : "") + ")");
    for (Throwable e : errs) sb.append("\n\t").append(e.getClass().getName()).append(e.getMessage() == null ? "" : ": " + e.getMessage());
    throw new MultipleFailuresError(sb.toString());
  }
}
