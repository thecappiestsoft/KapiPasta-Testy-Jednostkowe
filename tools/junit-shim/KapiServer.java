import javax.tools.*;
import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;

/* Prawdziwy javac + JVM do porównania z KapiJava (tools/javacheck.js). Jeden proces, kompilacja w pamięci.
   Protokół (stdin, linie):  FILE <nazwa> <base64>  …  RUN tests|main <klasa-main|-> <base64 stdin>
   Odpowiedź: COMPILE <base64 błędów>  albo  OUT <base64 wyjścia> / ERR <base64 wyjątku> / TEST <base64 linii KapiRunner>, na końcu END */
public class KapiServer {
  static final JavaCompiler JC = ToolProvider.getSystemJavaCompiler();
  static String b64(String s) { return Base64.getEncoder().encodeToString(s.getBytes(StandardCharsets.UTF_8)); }
  static String unb64(String s) { return new String(Base64.getDecoder().decode(s), StandardCharsets.UTF_8); }

  static class Src extends SimpleJavaFileObject {
    final String code;
    Src(String name, String code) { super(URI.create("string:///" + name), Kind.SOURCE); this.code = code; }
    @Override public CharSequence getCharContent(boolean b) { return code; }
  }
  static class Out extends SimpleJavaFileObject {
    final ByteArrayOutputStream bytes = new ByteArrayOutputStream();
    Out(String name) { super(URI.create("bytes:///" + name.replace('.', '/') + ".class"), Kind.CLASS); }
    @Override public OutputStream openOutputStream() { return bytes; }
  }
  static class Loader extends ClassLoader {
    final Map<String, Out> classes;
    Loader(Map<String, Out> c, ClassLoader parent) { super(parent); classes = c; }
    @Override protected Class<?> findClass(String n) throws ClassNotFoundException {
      Out o = classes.get(n); if (o == null) throw new ClassNotFoundException(n);
      byte[] b = o.bytes.toByteArray(); return defineClass(n, b, 0, b.length);
    }
  }

  public static void main(String[] args) throws Exception {
    BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
    PrintStream realOut = new PrintStream(new FileOutputStream(FileDescriptor.out), true, "UTF-8");
    InputStream realIn = System.in;
    List<String[]> files = new ArrayList<>();
    String line;
    while ((line = in.readLine()) != null) {
      if (line.startsWith("FILE ")) { String[] p = line.split(" ", 3); files.add(new String[]{p[1], unb64(p.length > 2 ? p[2] : "")}); continue; }
      if (!line.startsWith("RUN ")) continue;
      String[] p = line.split(" ", 4);
      String mode = p[1], mainCls = p[2], stdin = p.length > 3 ? unb64(p[3]) : "";
      StringBuilder resp = new StringBuilder();
      try { run(files, mode, mainCls, stdin, resp, realIn); }
      catch (Throwable t) { resp.append("ERR ").append(b64("INTERNAL " + t)).append('\n'); }
      files.clear();
      realOut.print(resp); realOut.println("END"); realOut.flush();
    }
  }
  static void run(List<String[]> files, String mode, String mainCls, String stdin, StringBuilder resp, InputStream realIn) throws Exception {
    DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
    StandardJavaFileManager std = JC.getStandardFileManager(diags, Locale.ENGLISH, StandardCharsets.UTF_8);
    Map<String, Out> outs = new HashMap<>();
    JavaFileManager fm = new ForwardingJavaFileManager<JavaFileManager>(std) {
      @Override public JavaFileObject getJavaFileForOutput(Location loc, String name, JavaFileObject.Kind k, FileObject sib) { Out o = new Out(name); outs.put(name, o); return o; }
    };
    List<JavaFileObject> srcs = new ArrayList<>();
    for (String[] f : files) srcs.add(new Src(f[0], f[1]));
    List<String> opts = Arrays.asList("-g", "-parameters", "-classpath", System.getProperty("java.class.path"), "-proc:none", "-encoding", "UTF-8", "-Xlint:none", "-nowarn");
    boolean ok = JC.getTask(null, fm, diags, opts, null, srcs).call();
    if (!ok) {
      StringBuilder e = new StringBuilder();
      for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) if (d.getKind() == Diagnostic.Kind.ERROR) e.append(d.getSource() == null ? "?" : d.getSource().getName().replaceFirst("^/", "")).append(':').append(d.getLineNumber()).append(": error: ").append(d.getMessage(Locale.ENGLISH)).append('\n');
      resp.append("COMPILE ").append(b64(e.toString())).append('\n'); return;
    }
    Loader L = new Loader(outs, KapiServer.class.getClassLoader());
    ByteArrayOutputStream buf = new ByteArrayOutputStream();
    PrintStream ps = new PrintStream(buf, true, "UTF-8"), old = System.out;
    System.setOut(ps); System.setIn(new ByteArrayInputStream(stdin.getBytes(StandardCharsets.UTF_8)));
    Thread.currentThread().setContextClassLoader(L);
    try {
      if (mode.equals("main")) {
        try { L.loadClass(mainCls).getMethod("main", String[].class).invoke(null, (Object) new String[0]); }
        catch (java.lang.reflect.InvocationTargetException ite) { Throwable c = ite.getCause(); ps.flush(); resp.append("ERR ").append(b64(c.getClass().getName() + (c.getMessage() == null ? "" : ": " + c.getMessage()))).append('\n'); }
      } else {
        List<String> tcs = new ArrayList<>();
        for (String n : outs.keySet()) { Class<?> c = L.loadClass(n); for (java.lang.reflect.Method m : c.getDeclaredMethods()) if (m.isAnnotationPresent(org.junit.jupiter.api.Test.class) || m.isAnnotationPresent(org.junit.jupiter.params.ParameterizedTest.class)) { tcs.add(n); break; } }
        Collections.sort(tcs);
        ByteArrayOutputStream tb = new ByteArrayOutputStream(); PrintStream tps = new PrintStream(tb, true, "UTF-8");
        KapiRunner.OUT = tps; KapiRunner.LOADER = L;
        KapiRunner.main(tcs.toArray(new String[0]));
        tps.flush(); resp.append("TEST ").append(b64(tb.toString(StandardCharsets.UTF_8))).append('\n');
      }
    } finally { System.setOut(old); System.setIn(realIn); }
    ps.flush(); resp.append("OUT ").append(b64(buf.toString(StandardCharsets.UTF_8))).append('\n');
  }
}
