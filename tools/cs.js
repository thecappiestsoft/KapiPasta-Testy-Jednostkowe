// Ładuje KapiSharp + KapiMSTest w Node (te same pliki co w przeglądarce).
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'js', 'engines', 'cs');
const FILES = ['lexer.js', 'parser.js', 'runtime.js', 'builtins.js', 'check.js', 'mstest.js'];
for (const f of FILES) { const p = path.join(dir, f); vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: p }); }
module.exports = globalThis.CS;
module.exports.FILES = FILES;
