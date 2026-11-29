#include "gtest/gtest.h"
int main() {
  using namespace kapi;
  auto runOne = [](const std::string& cls, const std::string& name, std::function<void()> f) {
    Result r{ "pass", cls, name, "" };
    if (name.rfind("DISABLED_", 0) == 0 || cls.rfind("DISABLED_", 0) == 0) { r.status = "skip"; r.msg = "DISABLED"; results().push_back(r); return; }
    st().fails.clear();
    try { f(); } catch (const Skip&) { r.status = "skip"; r.msg = "Skipped"; results().push_back(r); return; }
    catch (const std::exception& e) { r.status = "error"; r.msg = std::string("C++ exception with description \"") + e.what() + "\" thrown in the test body."; }
    catch (...) { r.status = "error"; r.msg = "Unknown C++ exception thrown in the test body."; }
    if (r.status == "pass" && !st().fails.empty()) { r.status = "fail"; std::string m; for (size_t i = 0; i < st().fails.size(); i++) m += (i ? "\n\n" : "") + st().fails[i]; r.msg = m; }
    results().push_back(r);
  };
  // kolejność jak w pliku: TEST/TEST_F i TEST_P razem nie są przeplatane – KapiC++ też najpierw idzie po klasach w kolejności definicji
  for (auto& t : tests()) runOne(t.suite, t.name, t.run);
  for (auto& p : ptests()) for (auto& i : insts()) if (i.suite == p.suite) for (int k = 0; k < i.n; k++) { auto f = p.run; auto g = i.get; runOne(i.prefix + "/" + p.suite, p.name + "/" + std::to_string(k), [f, g, k] { f(k, g(k)); }); }
  emit();
}
