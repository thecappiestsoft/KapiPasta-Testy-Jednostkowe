// Kurs Python: unittest (domyślnie) i pytest (o.fw: 'pytest').
/* eslint-disable no-unused-vars */
const ind = (s, n) => String(s).split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');
// plik testów unittest: UT('from nwd import nwd', 'TestNwd', [['test_nazwa', 'ciało'], …], { setup, main: false, extra })
function UT(imports, cls, tests, o = {}) {
  let s = 'import unittest\n' + (imports ? imports + '\n' : '') + (o.extra ? '\n' + o.extra + '\n' : '') + `\n\nclass ${cls}(unittest.TestCase):\n`;
  const parts = [];
  if (o.setup) parts.push('    def setUp(self):\n' + ind(o.setup, 8) + '\n');
  if (o.teardown) parts.push('    def tearDown(self):\n' + ind(o.teardown, 8) + '\n');
  for (const [name, body] of tests) parts.push(`    def ${name}(self):\n` + ind(body, 8) + '\n');
  s += parts.join('\n');
  if (o.main !== false) s += "\n\nif __name__ == '__main__':\n    unittest.main()\n";
  return s;
}
// plik testów pytest: PT('from nwd import nwd', [['test_nazwa', 'ciało', 'dekorator (opcjonalnie)', 'parametry']])
function PT(imports, tests) {
  let s = (imports ? imports + '\n' : '') + '\n';
  s += tests.map(([name, body, deco, params]) => `\n${deco ? deco + '\n' : ''}def ${name}(${params || ''}):\n` + ind(body, 4) + '\n').join('');
  return s;
}
const PYT = { fw: 'pytest' };
// dopisanie funkcji na końcu modułu / metody na końcu (ostatniej) klasy
const PYADD = (src, code) => src.replace(/\n*$/, '\n') + '\n\n' + code.replace(/\n*$/, '\n');
const PYMETH = (src, code) => src.replace(/\n*$/, '\n') + '\n' + ind(code.replace(/\n*$/, ''), 4) + '\n';
