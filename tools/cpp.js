// Ładuje KapiC++ (KapiSharp w trybie C++) + KapiCppTest w Node (te same pliki co w przeglądarce).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js', 'engines');
const FILES = ['cs/lexer.js', 'cs/parser.js', 'cs/runtime.js', 'cs/builtins.js', 'cs/check.js', 'cs/mstest.js', 'cpp/ctrans.js', 'cpp/cemit.js', 'cpp/cproject.js', 'cpp/cruntime.js', 'cpp/cstd.js', 'cpp/cpptest.js'];
if (!globalThis.CS || !globalThis.CS.cpptest) for (const f of FILES) { const p = path.join(root, f); if (f.startsWith('cs/') && globalThis.CS && globalThis.CS.mstest) continue; vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: p }); }
// build: random_device daje powtarzalne liczby (dane kursu muszą być takie same przy każdym budowaniu)
globalThis.CS.cppDet = true;
module.exports = globalThis.CS;
module.exports.FILES = FILES;
