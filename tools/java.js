// Ładuje KapiJava (KapiSharp w trybie Javy) + KapiJUnit w Node (te same pliki co w przeglądarce).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js', 'engines');
const FILES = ['cs/lexer.js', 'cs/parser.js', 'cs/runtime.js', 'cs/builtins.js', 'cs/check.js', 'cs/mstest.js', 'java/jtrans.js', 'java/jruntime.js', 'java/junit.js'];
if (!globalThis.CS || !globalThis.CS.junit) for (const f of FILES) { const p = path.join(root, f); if (f.startsWith('cs/') && globalThis.CS && globalThis.CS.mstest) continue; vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: p }); }
module.exports = globalThis.CS;
module.exports.FILES = FILES;
