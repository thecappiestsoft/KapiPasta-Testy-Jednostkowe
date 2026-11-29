import java.lang.reflect.*;
import java.util.*;
import org.junit.jupiter.api.*;
import org.junit.jupiter.params.*;
import org.junit.jupiter.params.provider.*;
// Uruchamia testy (jak JUnit Jupiter) i wypisuje linie: STATUS<TAB>nazwa<TAB>komunikat – do porównania z KapiJUnit (tools/javacheck.js)
public class KapiRunner {
  public static java.io.PrintStream OUT = System.out;
  public static ClassLoader LOADER = KapiRunner.class.getClassLoader();
  static String esc(String s) { return s == null ? "" : s.replace("\\", "\\\\").replace("\n", "\\n").replace("\t", "\\t"); }
  static Object conv(String s, Class<?> t) {
    if (s == null) return null;
    if (t == int.class || t == Integer.class) return Integer.parseInt(s);
    if (t == long.class) return Long.parseLong(s);
    if (t == double.class || t == Double.class) return Double.parseDouble(s);
    if (t == boolean.class) { if (!s.equalsIgnoreCase("true") && !s.equalsIgnoreCase("false")) throw new IllegalArgumentException("Failed to convert String \"" + s + "\" to type boolean"); return Boolean.parseBoolean(s); }
    if (t == char.class) return s.charAt(0);
    if (t.isEnum()) { for (Object c : t.getEnumConstants()) if (((Enum<?>) c).name().equals(s)) return c; }
    return s;
  }
  static List<String> csv(String line, char d) {
    List<String> r = new ArrayList<>(); StringBuilder cur = new StringBuilder(); boolean q = false, quoted = false;
    for (int i = 0; i < line.length(); i++) { char c = line.charAt(i);
      if (q) { if (c == '\'') { if (i + 1 < line.length() && line.charAt(i + 1) == '\'') { cur.append('\''); i++; } else q = false; } else cur.append(c); continue; }
      if (c == '\'') { q = true; quoted = true; continue; }
      if (c == d) { String v = cur.toString(); r.add(quoted ? v : (v.trim().isEmpty() ? null : v.trim())); cur.setLength(0); quoted = false; continue; }
      cur.append(c); }
    String v = cur.toString(); r.add(quoted ? v : (v.trim().isEmpty() ? null : v.trim())); return r;
  }
  static Object widen(Object v, Class<?> t) {
    if (v instanceof String && t != String.class && t != Object.class) return conv((String) v, t);
    if (v instanceof Integer && (t == double.class || t == Double.class)) return (double) (Integer) v;
    if (v instanceof Integer && (t == long.class || t == Long.class)) return (long) (Integer) v;
    return v;
  }
  public static void main(String[] args) throws Exception {
    for (String cn : args) {
      Class<?> C = Class.forName(cn, true, LOADER);
      List<Method> ms = new ArrayList<>(Arrays.asList(C.getDeclaredMethods()));
      ms.sort(Comparator.comparing(Method::getName));
      for (Method m : ms) if (m.isAnnotationPresent(BeforeAll.class)) { m.setAccessible(true); m.invoke(null); }
      for (Method m : ms) {
        boolean pt = m.isAnnotationPresent(ParameterizedTest.class);
        if (!m.isAnnotationPresent(Test.class) && !pt) continue;
        if (Modifier.isPrivate(m.getModifiers()) || Modifier.isStatic(m.getModifiers())) continue;
        m.setAccessible(true);
        List<Object[]> rows = new ArrayList<>();
        if (!pt && m.getParameterCount() > 0) { Class<?> p0 = m.getParameterTypes()[0]; String nm0 = m.getParameters()[0].getName(); StringBuilder sig = new StringBuilder(); for (Class<?> pc : m.getParameterTypes()) sig.append(sig.length() > 0 ? "," : "").append(pc.getSimpleName()); OUT.println("error\t" + C.getSimpleName() + "." + m.getName() + "\torg.junit.jupiter.api.extension.ParameterResolutionException: No ParameterResolver registered for parameter [" + p0.getSimpleName() + " " + nm0 + "] in method [void " + C.getName() + "." + m.getName() + "(" + sig + ")]."); continue; }
        if (!pt) rows.add(new Object[0]);
        else {
          ValueSource vs = m.getAnnotation(ValueSource.class); CsvSource cs = m.getAnnotation(CsvSource.class); MethodSource mso = m.getAnnotation(MethodSource.class);
          if (vs != null) { for (int x : vs.ints()) rows.add(new Object[]{x}); for (long x : vs.longs()) rows.add(new Object[]{x}); for (double x : vs.doubles()) rows.add(new Object[]{x}); for (String x : vs.strings()) rows.add(new Object[]{x}); for (boolean x : vs.booleans()) rows.add(new Object[]{x}); for (char x : vs.chars()) rows.add(new Object[]{x}); }
          if (cs != null) for (String l : cs.value()) rows.add(csv(l, cs.delimiter()).toArray());
          if (mso != null) { String n = mso.value().length > 0 ? mso.value()[0] : m.getName(); Method f = C.getDeclaredMethod(n); f.setAccessible(true); if (!Modifier.isStatic(f.getModifiers())) { OUT.println("error\t" + C.getSimpleName() + "." + m.getName() + "\torg.junit.platform.commons.PreconditionViolationException: Method '" + n + "()' must be static: local factory methods must be static unless the PER_CLASS @TestInstance lifecycle mode is used."); continue; } Object d = f.invoke(null);
            Iterator<?> itr = d instanceof java.util.stream.Stream ? ((java.util.stream.Stream<?>) d).iterator() : ((Iterable<?>) d).iterator();
            while (itr.hasNext()) { Object o = itr.next(); rows.add(o instanceof Arguments ? ((Arguments) o).get() : new Object[]{o}); } }
        }
        if (pt && rows.isEmpty()) { OUT.println("error\t" + C.getSimpleName() + "." + m.getName() + "\torg.junit.platform.commons.PreconditionViolationException: Configuration error: You must configure at least one set of arguments for this @ParameterizedTest"); continue; }
        int idx = 0;
        for (Object[] row : rows) {
          idx++;
          String name = C.getSimpleName() + "." + m.getName() + (pt ? "[" + idx + "]" : "");
          if (m.isAnnotationPresent(Disabled.class) || C.isAnnotationPresent(Disabled.class)) { OUT.println("skip\t" + name + "\t"); continue; }
          String st = "pass", msg = "";
          try {
            Object[] a = new Object[m.getParameterCount()];
            for (int i = 0; i < a.length; i++) a[i] = widen(row[i], m.getParameterTypes()[i]);
            Constructor<?> ctor = C.getDeclaredConstructor(); ctor.setAccessible(true); Object self = ctor.newInstance();
            Throwable err = null;
            try {
              for (Method b : ms) if (b.isAnnotationPresent(BeforeEach.class)) { b.setAccessible(true); b.invoke(self); }
              m.invoke(self, a);
            } catch (InvocationTargetException e) { err = e.getCause(); }
            try { for (Method b : ms) if (b.isAnnotationPresent(AfterEach.class)) { b.setAccessible(true); b.invoke(self); } } catch (InvocationTargetException e) { if (err == null) err = e.getCause(); }
            if (err != null) throw err;
          } catch (AssertionError e) { st = "fail"; msg = e.getMessage(); }
          catch (Throwable e) { st = "error"; msg = e.getClass().getName() + (e.getMessage() == null ? "" : ": " + e.getMessage()); }
          OUT.println(st + "\t" + name + "\t" + esc(msg));
        }
      }
    }
  }
}
