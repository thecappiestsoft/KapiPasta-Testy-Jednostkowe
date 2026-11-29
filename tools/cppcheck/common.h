// Wspólne dla nakładek CppUnitTest i GoogleTest (tylko do sprawdzania treści kursu prawdziwym g++).
#pragma once
#include <string>
#include <vector>
#include <map>
#include <set>
#include <utility>
#include <tuple>
#include <sstream>
#include <cstdio>
#include <cmath>
#include <cstring>
#include <exception>
#include <typeinfo>
#include <cxxabi.h>
#include <functional>
#include <type_traits>
namespace kapi {
inline std::string demangle(const char* n) { int st = 0; char* r = abi::__cxa_demangle(n, 0, 0, &st); std::string s = st == 0 && r ? r : n; std::free(r); return s; }
inline std::string fmtg(double x, int p) { if (std::isnan(x)) return "nan"; if (std::isinf(x)) return x > 0 ? "inf" : "-inf"; char b[64]; std::snprintf(b, sizeof b, "%.*g", p, x); return b; }
inline std::string fmtRound(double x) { for (int p = 1; p <= 17; p++) { std::string s = fmtg(x, p); if (std::strtod(s.c_str(), 0) == x) return s; } return fmtg(x, 17); }
inline std::string utf8(const wchar_t* w) { std::string s; if (!w) return s; for (; *w; ++w) { unsigned c = (unsigned)*w; if (c < 0x80) s += (char)c; else if (c < 0x800) { s += (char)(0xC0 | (c >> 6)); s += (char)(0x80 | (c & 0x3F)); } else { s += (char)(0xE0 | (c >> 12)); s += (char)(0x80 | ((c >> 6) & 0x3F)); s += (char)(0x80 | (c & 0x3F)); } } return s; }
inline std::string esc(const std::string& s) { std::string r; for (char c : s) { if (c == '\n') r += "\\n"; else if (c == '\t') r += "\\t"; else if (c == '\\') r += "\\\\"; else r += c; } return r; }
struct Result { std::string status, cls, name, msg; };
inline std::vector<Result>& results() { static std::vector<Result> r; return r; }
inline void emit() { for (auto& r : results()) std::printf("%s\t%s\t%s\t%s\n", r.status.c_str(), esc(r.cls).c_str(), esc(r.name).c_str(), esc(r.msg).c_str()); }
}
