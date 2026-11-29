// Nakładka GoogleTest dla g++ – te same komunikaty co KapiC++ (sprawdzanie treści kursu).
#pragma once
#include "../../common.h"
namespace kapi {
struct Fatal {};
struct Skip { template <class T> Skip& operator<<(const T&) { return *this; } };
// wypisywanie wartości jak w GoogleTest
template <class T> struct HasOut { template <class U> static auto t(int) -> decltype(std::declval<std::ostream&>() << std::declval<const U&>(), std::true_type()); template <class> static std::false_type t(...); static const bool value = decltype(t<T>(0))::value; };
inline std::string pv(const std::string& s) { std::string r = "\""; for (char c : s) { if (c == '"') r += "\\\""; else if (c == '\\') r += "\\\\"; else if (c == '\n') r += "\\n"; else if (c == '\t') r += "\\t"; else r += c; } return r + "\""; }
inline std::string pv(const char* s) { return s ? pv(std::string(s)) : "NULL"; }
inline std::string pv(char* s) { return pv((const char*)s); }
inline std::string pv(bool b) { return b ? "true" : "false"; }
inline std::string pv(char c) { int v = (unsigned char)c; char h[16]; std::snprintf(h, sizeof h, "%X", v); std::string sh = c == '\'' ? "\\'" : c == '\n' ? "\\n" : c == 0 ? "\\0" : std::string(1, c); if (v < 32 && c != '\n' && c != 0) return "'\\x" + std::string(h) + "' (" + std::to_string(v) + ")"; return "'" + sh + "' (" + std::to_string(v) + ", 0x" + h + ")"; }
inline std::string pv(double d) { return fmtRound(d); }
inline std::string pv(float d) { return fmtRound(d); }
inline std::string pv(std::nullptr_t) { return "(nullptr)"; }
template <class T> typename std::enable_if<std::is_integral<T>::value && !std::is_same<T, bool>::value && !std::is_same<T, char>::value, std::string>::type pv(T v) { return std::to_string(v); }
template <class T> typename std::enable_if<std::is_enum<T>::value, std::string>::type pv(T v) { return std::to_string((long long)v); }
template <class A, class B> std::string pv(const std::pair<A, B>& p);
template <class T> std::string pv(const std::vector<T>& v);
template <class T> std::string pv(const std::set<T>& v);
template <class K, class V> std::string pv(const std::map<K, V>& v);
template <class T> typename std::enable_if<std::is_class<T>::value && HasOut<T>::value, std::string>::type pv(const T& v) { std::ostringstream os; os << v; return os.str(); }
template <class T> typename std::enable_if<std::is_class<T>::value && !HasOut<T>::value, std::string>::type pv(const T& v) { const unsigned char* b = reinterpret_cast<const unsigned char*>(&v); std::string r = std::to_string(sizeof(T)) + "-byte object <"; const char* hx = "0123456789ABCDEF"; for (size_t i = 0; i < sizeof(T); i++) { if (i) r += (i % 2 ? "-" : " "); r += hx[b[i] >> 4]; r += hx[b[i] & 15]; } return r + ">"; }
template <class T> std::string seq(const T& c) { std::string r; bool f = true; for (auto& x : c) { r += f ? "{ " : ", "; r += pv(x); f = false; } return f ? "{}" : r + " }"; }
template <class A, class B> std::string pv(const std::pair<A, B>& p) { return "(" + pv(p.first) + ", " + pv(p.second) + ")"; }
template <class T> std::string pv(const std::vector<T>& v) { return seq(v); }
template <class T> std::string pv(const std::set<T>& v) { return seq(v); }
template <class K, class V> std::string pv(const std::map<K, V>& v) { std::string r; bool f = true; for (auto& x : v) { r += f ? "{ " : ", "; r += "(" + pv(x.first) + ", " + pv(x.second) + ")"; f = false; } return f ? "{}" : r + " }"; }
inline std::string which(const char* t, const std::string& p) { return p == t ? std::string("  ") + t : std::string("  ") + t + "\n    Which is: " + p; }
struct R { bool ok; std::string text; explicit operator bool() const { return ok; } };
struct Msg { std::ostringstream s; Msg() {} Msg(const Msg& o) { s << o.s.str(); } template <class T> Msg& operator<<(const T& v) { s << v; return *this; } Msg& operator<<(std::ostream& (*f)(std::ostream&)) { s << f; return *this; } };
struct TestState { std::vector<std::string> fails; };
inline TestState& st() { static TestState s; return s; }
struct Helper { R r; bool fatal; Helper(const R& r, bool f) : r(r), fatal(f) {} void operator=(const Msg& m) const { std::string u = m.s.str(); st().fails.push_back(r.text + (u.empty() ? "" : "\n" + u)); if (fatal) throw Fatal(); } };
template <class A, class B> R eq(const char* ta, const char* tb, const A& a, const B& b) { if (a == b) return { true, "" }; return { false, "Expected equality of these values:\n" + which(ta, pv(a)) + "\n" + which(tb, pv(b)) }; }
inline R eq(const char* ta, const char* tb, const char* a, const char* b) { if (std::string(a) == b) return { true, "" }; return { false, "Expected equality of these values:\n" + which(ta, pv(a)) + "\n" + which(tb, pv(b)) }; }
#define KAPI_CMP(NAME, OP) template <class A, class B> R NAME(const char* ta, const char* tb, const A& a, const B& b) { if (a OP b) return { true, "" }; return { false, std::string("Expected: (") + ta + ") " #OP " (" + tb + "), actual: " + pv(a) + " vs " + pv(b) }; }
KAPI_CMP(ne, !=) KAPI_CMP(lt, <) KAPI_CMP(le, <=) KAPI_CMP(gt, >) KAPI_CMP(ge, >=)
inline R tf(const char* t, bool v, bool want) { if (v == want) return { true, "" }; return { false, std::string("Value of: ") + t + "\n  Actual: " + (v ? "true" : "false") + "\nExpected: " + (want ? "true" : "false") }; }
inline R near(const char* ta, const char* tb, const char* tc, double a, double b, double d) { double diff = std::fabs(a - b); if (diff <= d) return { true, "" }; return { false, std::string("The difference between ") + ta + " and " + tb + " is " + fmtRound(diff) + ", which exceeds " + tc + ", where\n" + ta + " evaluates to " + fmtRound(a) + ",\n" + tb + " evaluates to " + fmtRound(b) + ", and\n" + tc + " evaluates to " + fmtRound(d) + "." }; }
inline long long ulp(double x) { long long i; std::memcpy(&i, &x, 8); return i < 0 ? (long long)(0x8000000000000000ULL - (unsigned long long)i) * -1 : i; }
inline R deq(const char* ta, const char* tb, double a, double b) { long long d = ulp(a) - ulp(b); if (d < 0) d = -d; if (a == b || d <= 4) return { true, "" }; auto w = [](const char* t, double v) { std::string p = fmtg(v, 17); return p == t ? std::string("  ") + t : std::string("  ") + t + "\n    Which is: " + p; }; return { false, "Expected equality of these values:\n" + w(ta, a) + "\n" + w(tb, b) }; }
inline std::string exdesc(const std::exception& e) { return demangle(typeid(e).name()) + " with description \"" + e.what() + "\""; }
struct TInfo { std::string suite, name; std::function<void()> run; };
inline std::vector<TInfo>& tests() { static std::vector<TInfo> t; return t; }
struct PInfo { std::string suite, name; std::function<void(int, void*)> run; };
inline std::vector<PInfo>& ptests() { static std::vector<PInfo> t; return t; }
struct IInfo { std::string prefix, suite; int n; std::function<void*(int)> get; };
inline std::vector<IInfo>& insts() { static std::vector<IInfo> t; return t; }
struct Reg { Reg(const char* s, const char* n, std::function<void()> f) { tests().push_back({ s, n, f }); } };
struct PReg { PReg(const char* s, const char* n, std::function<void(int, void*)> f) { ptests().push_back({ s, n, f }); } };
template <class T> struct ValuesT { std::vector<T> v; };
template <class... Ts> auto Values(Ts... xs) -> ValuesT<typename std::common_type<Ts...>::type> { return { { xs... } }; }
template <class T> ValuesT<T> ValuesIn(const std::vector<T>& v) { return { v }; }
template <class T> ValuesT<T> Range(T a, T b, T s = 1) { ValuesT<T> r; for (T x = a; x < b; x += s) r.v.push_back(x); return r; }
inline ValuesT<bool> Bool() { return { { false, true } }; }
template <class P, class T> ValuesT<P> conv(const ValuesT<T>& a) { ValuesT<P> r; for (const auto& x : a.v) r.v.push_back(static_cast<P>(x)); return r; }
struct IReg { template <class T> IReg(const char* p, const char* s, const ValuesT<T>& vs) { auto keep = new std::vector<T>(vs.v); insts().push_back({ p, s, (int)keep->size(), [keep](int i) { return (void*)&(*keep)[i]; } }); } };
}
namespace testing {
class Test { public: virtual ~Test() {} virtual void SetUp() {} virtual void TearDown() {} };
template <class T> class TestWithParam : public Test { public: typedef T ParamType; static const T*& cur() { static const T* p = nullptr; return p; } const T& GetParam() const { return *cur(); } };
using ::kapi::Values; using ::kapi::ValuesIn; using ::kapi::Range; using ::kapi::Bool;
}
#define KAPI_RUN(OBJ) do { OBJ->SetUp(); try { OBJ->TestBody(); } catch (const ::kapi::Fatal&) {} OBJ->TearDown(); } while (0)
#define TEST(S, N) struct S##_##N##_Test { void TestBody(); }; static ::kapi::Reg kapi_reg_##S##_##N(#S, #N, [] { S##_##N##_Test t; try { t.TestBody(); } catch (const ::kapi::Fatal&) {} }); void S##_##N##_Test::TestBody()
#define TEST_F(F, N) struct F##_##N##_Test : public F { void TestBody(); }; static ::kapi::Reg kapi_reg_##F##_##N(#F, #N, [] { F##_##N##_Test t; ::testing::Test& b = t; b.SetUp(); try { t.TestBody(); } catch (const ::kapi::Fatal&) {} b.TearDown(); }); void F##_##N##_Test::TestBody()
#define TEST_P(F, N) struct F##_##N##_Test : public F { void TestBody(); }; static ::kapi::PReg kapi_preg_##F##_##N(#F, #N, [](int, void* p) { F::cur() = (const F::ParamType*)p; F##_##N##_Test t; ::testing::Test& b = t; b.SetUp(); try { t.TestBody(); } catch (const ::kapi::Fatal&) {} b.TearDown(); }); void F##_##N##_Test::TestBody()
#define INSTANTIATE_TEST_SUITE_P(P, F, G) static ::kapi::IReg kapi_ireg_##P##_##F(#P, #F, ::kapi::conv<F::ParamType>(G))
#define INSTANTIATE_TEST_CASE_P INSTANTIATE_TEST_SUITE_P
#define KAPI_A(fatal, expr) if (::kapi::R kapi_r_ = (expr)) ; else ::kapi::Helper(kapi_r_, fatal) = ::kapi::Msg()
#define KAPI_AF(expr) if (::kapi::R kapi_r_ = (expr)) ; else return ::kapi::Helper(kapi_r_, true) = ::kapi::Msg()
#define EXPECT_EQ(a, b) KAPI_A(false, ::kapi::eq(#a, #b, a, b))
#define ASSERT_EQ(a, b) KAPI_AF(::kapi::eq(#a, #b, a, b))
#define EXPECT_NE(a, b) KAPI_A(false, ::kapi::ne(#a, #b, a, b))
#define ASSERT_NE(a, b) KAPI_AF(::kapi::ne(#a, #b, a, b))
#define EXPECT_LT(a, b) KAPI_A(false, ::kapi::lt(#a, #b, a, b))
#define ASSERT_LT(a, b) KAPI_AF(::kapi::lt(#a, #b, a, b))
#define EXPECT_LE(a, b) KAPI_A(false, ::kapi::le(#a, #b, a, b))
#define ASSERT_LE(a, b) KAPI_AF(::kapi::le(#a, #b, a, b))
#define EXPECT_GT(a, b) KAPI_A(false, ::kapi::gt(#a, #b, a, b))
#define ASSERT_GT(a, b) KAPI_AF(::kapi::gt(#a, #b, a, b))
#define EXPECT_GE(a, b) KAPI_A(false, ::kapi::ge(#a, #b, a, b))
#define ASSERT_GE(a, b) KAPI_AF(::kapi::ge(#a, #b, a, b))
#define EXPECT_TRUE(c) KAPI_A(false, ::kapi::tf(#c, (bool)(c), true))
#define ASSERT_TRUE(c) KAPI_AF(::kapi::tf(#c, (bool)(c), true))
#define EXPECT_FALSE(c) KAPI_A(false, ::kapi::tf(#c, (bool)(c), false))
#define ASSERT_FALSE(c) KAPI_AF(::kapi::tf(#c, (bool)(c), false))
#define EXPECT_NEAR(a, b, d) KAPI_A(false, ::kapi::near(#a, #b, #d, a, b, d))
#define ASSERT_NEAR(a, b, d) KAPI_AF(::kapi::near(#a, #b, #d, a, b, d))
#define EXPECT_DOUBLE_EQ(a, b) KAPI_A(false, ::kapi::deq(#a, #b, a, b))
#define ASSERT_DOUBLE_EQ(a, b) KAPI_AF(::kapi::deq(#a, #b, a, b))
#define EXPECT_STREQ(a, b) KAPI_A(false, ::kapi::eq(#a, #b, (const char*)(a), (const char*)(b)))
#define KAPI_THROW(fatal, stmt, T) if (::kapi::R kapi_r_ = [&]() -> ::kapi::R { try { stmt; } catch (const T&) { return { true, "" }; } catch (const std::exception& e) { return { false, std::string("Expected: ") + #stmt + " throws an exception of type " + #T + ".\n  Actual: it throws " + ::kapi::exdesc(e) + "." }; } catch (...) { return { false, std::string("Expected: ") + #stmt + " throws an exception of type " + #T + ".\n  Actual: it throws a different type." }; } return { false, std::string("Expected: ") + #stmt + " throws an exception of type " + #T + ".\n  Actual: it throws nothing." }; }()) ; else ::kapi::Helper(kapi_r_, fatal) = ::kapi::Msg()
#define EXPECT_THROW(stmt, T) KAPI_THROW(false, stmt, T)
#define ASSERT_THROW(stmt, T) KAPI_THROW(true, stmt, T)
#define KAPI_NOTHROW(fatal, stmt) if (::kapi::R kapi_r_ = [&]() -> ::kapi::R { try { stmt; } catch (const std::exception& e) { return { false, std::string("Expected: ") + #stmt + " doesn't throw an exception.\n  Actual: it throws " + ::kapi::exdesc(e) + "." }; } catch (...) { return { false, std::string("Expected: ") + #stmt + " doesn't throw an exception.\n  Actual: it throws an exception." }; } return { true, "" }; }()) ; else ::kapi::Helper(kapi_r_, fatal) = ::kapi::Msg()
#define EXPECT_NO_THROW(stmt) KAPI_NOTHROW(false, stmt)
#define ASSERT_NO_THROW(stmt) KAPI_NOTHROW(true, stmt)
#define KAPI_ANYTHROW(fatal, stmt) if (::kapi::R kapi_r_ = [&]() -> ::kapi::R { try { stmt; } catch (...) { return { true, "" }; } return { false, std::string("Expected: ") + #stmt + " throws an exception.\n  Actual: it doesn't." }; }()) ; else ::kapi::Helper(kapi_r_, fatal) = ::kapi::Msg()
#define EXPECT_ANY_THROW(stmt) KAPI_ANYTHROW(false, stmt)
#define ASSERT_ANY_THROW(stmt) KAPI_ANYTHROW(true, stmt)
#define FAIL() return ::kapi::Helper(::kapi::R{ false, "Failed" }, true) = ::kapi::Msg()
#define ADD_FAILURE() ::kapi::Helper(::kapi::R{ false, "Failed" }, false) = ::kapi::Msg()
#define SUCCEED() ::kapi::Msg()
#define GTEST_SKIP() throw ::kapi::Skip()
