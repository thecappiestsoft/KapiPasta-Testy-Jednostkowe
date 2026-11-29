// Nakładka Microsoft CppUnitTest dla g++ – te same komunikaty co KapiC++ (sprawdzanie treści kursu).
#pragma once
#include "../common.h"
namespace kapi {
struct AssertFail { std::string msg; };
struct MInfo { std::string name; int kind; std::function<void(void*)> call; };
struct CInfo { std::string name; std::function<void*()> make; std::function<void(void*)> del; std::vector<MInfo> ms; bool scanned = false; };
inline std::vector<CInfo>& classes() { static std::vector<CInfo> c; return c; }
template <class T> struct ClassReg { ClassReg(const char* n) { classes().push_back({ n, [] { return (void*)new T(); }, [](void* p) { delete (T*)p; }, {} }); } };
struct MReg { int x; };
inline std::vector<MInfo>*& curList() { static std::vector<MInfo>* l = nullptr; return l; }
template <class T> struct TestClassBase {
  using Self = T;
  static MReg kapi_reg(const char* n, int kind, std::function<void(void*)> f) { if (curList()) curList()->push_back({ n, kind, f }); return { 0 }; }
};
}
namespace Microsoft { namespace VisualStudio { namespace CppUnitTestFramework {
template <class T> std::string ToStr(const T& v) { std::ostringstream os; os << v; return os.str(); }
inline std::string ToStr(const bool& v) { return v ? "true" : "false"; }
inline std::string ToStr(const double& v) { return kapi::fmtg(v, 6); }
inline std::string ToStr(const float& v) { return kapi::fmtg(v, 6); }
inline std::string ToStr(const char& v) { return std::string(1, v); }
inline std::string ToStr(const std::string& v) { return v; }
inline std::string ToStr(const char* const& v) { return v ? v : "(null)"; }
inline std::string ToStr(const long long& v) { return std::to_string(v); }
inline std::string ToStr(const unsigned long long& v) { return std::to_string(v); }
inline std::string ToStr(const unsigned long& v) { return std::to_string(v); }
class Assert {
  static void fail(const std::string& text, const wchar_t* m) { std::string msg = "Assert failed"; if (!text.empty()) msg += ". " + text; if (m) msg += (text.empty() ? ". " : " - ") + kapi::utf8(m); throw kapi::AssertFail{ msg }; }
public:
  template <class T> static void AreEqual(const T& e, const T& a, const wchar_t* m = nullptr) { static_assert(std::is_arithmetic<T>::value || std::is_same<T, std::string>::value || std::is_same<T, const char*>::value || std::is_same<T, char*>::value, "Test writer must define specialization of ToString<const Q& q> for your class"); if (!(e == a)) fail("Expected:<" + ToStr(e) + "> Actual:<" + ToStr(a) + ">", m); }
  static void AreEqual(const char* e, const char* a, bool ic = false, const wchar_t* m = nullptr) { std::string x = e, y = a; if (ic) { for (auto& c : x) c = (char)std::tolower(c); for (auto& c : y) c = (char)std::tolower(c); } if (x != y) fail("Expected:<" + x + "> Actual:<" + y + ">", m); }
  static void AreEqual(double e, double a, double tol, const wchar_t* m = nullptr) { if (!(std::fabs(e - a) <= tol)) fail("Expected:<" + ToStr(e) + "> Actual:<" + ToStr(a) + ">", m); }
  static void AreEqual(float e, float a, float tol, const wchar_t* m = nullptr) { if (!(std::fabs(e - a) <= tol)) fail("Expected:<" + ToStr((double)e) + "> Actual:<" + ToStr((double)a) + ">", m); }
  template <class T> static void AreNotEqual(const T& e, const T& a, const wchar_t* m = nullptr) { if (e == a) fail("Not Expected:<" + ToStr(e) + "> Actual:<" + ToStr(a) + ">", m); }
  static void AreNotEqual(double e, double a, double tol, const wchar_t* m = nullptr) { if (std::fabs(e - a) <= tol) fail("Not Expected:<" + ToStr(e) + "> Actual:<" + ToStr(a) + ">", m); }
  static void IsTrue(bool c, const wchar_t* m = nullptr) { if (!c) fail("", m); }
  static void IsFalse(bool c, const wchar_t* m = nullptr) { if (c) fail("", m); }
  static void Fail(const wchar_t* m = nullptr) { fail("", m); }
  template <class E, class F> static void ExpectException(F f, const wchar_t* m = nullptr) { try { f(); } catch (const E&) { return; } fail(std::string("Expected exception of type '") + (std::is_base_of<std::exception, E>::value && kapi::demangle(typeid(E).name()).rfind("std::", 0) == 0 ? "class " + kapi::demangle(typeid(E).name()) : "class " + kapi::demangle(typeid(E).name())) + "' was not thrown", m); }
};
struct Logger { static void WriteMessage(const char* m) { std::printf("%s\n", m); } static void WriteMessage(const wchar_t* m) { std::printf("%s\n", kapi::utf8(m).c_str()); } };
}}}
#define TEST_CLASS(name) class name; static ::kapi::ClassReg<name> kapi_creg_##name(#name); class name : public ::kapi::TestClassBase<name>
#define TEST_METHOD(m) ::kapi::MReg kapi_m_##m = kapi_reg(#m, 0, [](void* o) { static_cast<Self*>(o)->m(); }); void m()
#define TEST_METHOD_INITIALIZE(m) ::kapi::MReg kapi_m_##m = kapi_reg(#m, 1, [](void* o) { static_cast<Self*>(o)->m(); }); void m()
#define TEST_METHOD_CLEANUP(m) ::kapi::MReg kapi_m_##m = kapi_reg(#m, 2, [](void* o) { static_cast<Self*>(o)->m(); }); void m()
#define TEST_CLASS_INITIALIZE(m) ::kapi::MReg kapi_m_##m = kapi_reg(#m, 3, [](void*) { Self::m(); }); static void m()
#define BEGIN_TEST_METHOD_ATTRIBUTE(m) ::kapi::MReg kapi_a_##m = kapi_reg(#m, 9 + (0
#define TEST_IGNORE() | 1
#define TEST_DESCRIPTION(x) | 0
#define TEST_OWNER(x) | 0
#define TEST_PRIORITY(x) | 0
#define END_TEST_METHOD_ATTRIBUTE() ), [](void*) {});
#define TEST_CLASS_CLEANUP(m) ::kapi::MReg kapi_m_##m = kapi_reg(#m, 4, [](void*) { Self::m(); }); static void m()
