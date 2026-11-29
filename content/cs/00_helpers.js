// Kurs C#: MSTest (Microsoft.VisualStudio.TestTools.UnitTesting) w Visual Studio, .NET 8.
// Rozwiązanie = projekt aplikacji konsolowej (np. Kalkulator.cs, Program.cs) + projekt testów MSTest (np. KalkulatorTests.cs).
// Implicit usings są włączone (jak w szablonach .NET 8), więc System, System.Collections.Generic i System.Linq nie wymagają using.
/* eslint-disable no-unused-vars */
const ind = (s, n) => String(s).split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');
// plik aplikacji: klasa (lub kilka) w przestrzeni nazw
const NSC = (ns, body, usings) => (usings ? usings + '\n\n' : '') + `namespace ${ns}\n{\n` + ind(body, 4) + '\n}\n';
// metoda testowa: [nazwa, ciało, atrybuty (domyślnie [TestMethod]), parametry]
const tm = ([name, body, attrs, params]) => (attrs ? (/TestMethod/.test(attrs) ? '' : '[TestMethod]\n') + attrs + '\n' : '[TestMethod]\n') + `public void ${name}(${params || ''})\n{\n` + ind(body, 4) + '\n}';
// plik testów MSTest: MST('Sklep', 'KoszykTests', [['Suma_PustyKoszyk_ZwracaZero', 'ciało'], …], { init, cleanup, fields, extra, ns, usings, noAttr, access })
function MST(appNs, cls, tests, o = {}) {
  const us = ['using Microsoft.VisualStudio.TestTools.UnitTesting;'].concat(o.noUsing ? [] : appNs ? [`using ${appNs};`] : []).concat(o.usings || []);
  const ns = o.ns || (appNs ? appNs + '.Tests' : 'Testy');
  const parts = [];
  if (o.fields) parts.push(o.fields);
  if (o.init) parts.push('[TestInitialize]\npublic void Init()\n{\n' + ind(o.init, 4) + '\n}');
  if (o.cleanup) parts.push('[TestCleanup]\npublic void Cleanup()\n{\n' + ind(o.cleanup, 4) + '\n}');
  for (const t of tests) parts.push(typeof t === 'string' ? t : tm(t));
  if (o.extra) parts.push(o.extra);
  const head = (o.noAttr ? '' : '[TestClass]\n') + `${o.access === undefined ? 'public ' : o.access}class ${cls}`;
  return us.join('\n') + `\n\nnamespace ${ns}\n{\n` + ind(head + '\n{\n' + ind(parts.join('\n\n'), 4) + '\n}', 4) + '\n}\n';
}
// dopisuje składową na końcu (jedynej / ostatniej) klasy pliku NSC: member bez wcięcia
const CSADD = (src, member) => { if (!/\n    }\n}\n$/.test(src)) throw new Error('CSADD: unexpected file end'); return src.replace(/\n    }\n}\n$/, '\n\n' + ind(member, 8) + '\n    }\n}\n'); };
