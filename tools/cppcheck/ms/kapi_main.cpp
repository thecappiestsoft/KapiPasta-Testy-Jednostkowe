#include "CppUnitTest.h"
int main() {
  using namespace kapi;
  for (auto& c : classes()) {
    { std::vector<MInfo> l; curList() = &l; void* o = c.make(); curList() = nullptr; c.del(o); c.ms = l; }
    for (auto& m : c.ms) if (m.kind == 3) m.call(nullptr);
    for (auto& m : c.ms) {
      if (m.kind != 0) continue;
      Result r{ "pass", c.name, m.name, "" };
      bool ign = false; for (auto& x : c.ms) if (x.kind == 10 && x.name == m.name) ign = true;
      if (ign) { r.status = "skip"; r.msg = "Ignored"; results().push_back(r); continue; }
      void* o = c.make();
      try {
        for (auto& x : c.ms) if (x.kind == 1) x.call(o);
        m.call(o);
      } catch (const AssertFail& f) { r.status = "fail"; r.msg = f.msg; }
      catch (const std::exception& e) { r.status = "error"; r.msg = "Unhandled C++ Exception: " + demangle(typeid(e).name()) + " – what(): \"" + e.what() + "\""; }
      catch (...) { r.status = "error"; r.msg = "Unhandled C++ Exception"; }
      try { for (auto& x : c.ms) if (x.kind == 2) x.call(o); } catch (const AssertFail& f) { if (r.status == "pass") { r.status = "fail"; r.msg = f.msg; } }
      c.del(o);
      results().push_back(r);
    }
    for (auto& m : c.ms) if (m.kind == 4) m.call(nullptr);
  }
  emit();
}
