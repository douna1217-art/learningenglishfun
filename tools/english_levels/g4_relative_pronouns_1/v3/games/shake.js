// keeps only what the page really uses: node shake.js in.html out.html. Top-level functions, variables, SFX.x / ACT.x and CSS rules that nobody names are left out.
const fs = require('fs'), acorn = require('/tmp/jsd/node_modules/acorn'); let s = fs.readFileSync(process.argv[2], 'utf8');
const mark = 'var LEVEL_ID', a0 = s.lastIndexOf('<script>', s.indexOf(mark)) + 8, a1 = s.indexOf('</script>', a0), js = s.slice(a0, a1), T = acorn.parse(js, { ecmaVersion: 2017 });
const iife = T.body.find(n => n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression'), B = iife.expression.callee.body.body;
const names = new Set(), units = []; // {names, refs, root, a, b}
function refs(n, R) { if (!n || typeof n.type !== 'string') return; if (n.type === 'Identifier') { R.add(n.name); return; }
  if (n.type === 'MemberExpression') { refs(n.object, R); if (n.computed) refs(n.property, R); else if (n.object.type === 'Identifier' && n.object.name === 'SFX') R.add('SFX.' + n.property.name); if (n.computed && n.object.type === 'Identifier' && n.object.name === 'SFX') R.add('SFX[]'); return; }
  if (n.type === 'Property') { if (n.computed) refs(n.key, R); refs(n.value, R); return; }
  for (const k in n) { const v = n[k]; if (k === 'type') continue; if (Array.isArray(v)) v.forEach(x => refs(x, R)); else if (v && typeof v === 'object') refs(v, R); } }
const mem = e => e && e.type === 'AssignmentExpression' && e.left.type === 'MemberExpression' && !e.left.computed && e.left.object.type === 'Identifier' ? [e.left.object.name, e.left.property.name] : null;
for (const n of B) { const u = { n: [], r: new Set(), a: n.start, b: n.end };
  if (n.type === 'FunctionDeclaration') { u.n = [n.id.name]; n.params.forEach(p => 0); refs(n.body, u.r); units.push(u); continue; }
  if (n.type === 'VariableDeclaration') { n.declarations.forEach((d, i) => { const v = { n: [d.id.name], r: new Set(), a: d.start, b: d.end, decl: n, i }; if (d.id.name === 'SFX') d.init.properties.forEach(p => refs(p.value, v.r)); else refs(d.init, v.r); units.push(v); }); continue; }
  let e = n.type === 'ExpressionStatement' ? n.expression : n.type === 'IfStatement' && !n.alternate && n.consequent.type === 'ExpressionStatement' ? n.consequent.expression : null, m = mem(e);
  if (m && ['SFX', 'ACT', 'WHERE', 'THING', 'HATS'].includes(m[0])) { u.n = [m[0] === 'SFX' ? 'SFX.' + m[1] : m[0] + '#']; refs(e.right, u.r); u.need = m[0]; units.push(u); continue; }
  u.root = 1; refs(n, u.r); if (/^\s*(ACT|WHERE|POS|CAST)\b/.test(js.slice(n.start, n.start + 40))) { u.root = 0; u.n = [js.slice(n.start, n.start + 40).match(/\w+/)[0] + '#']; } units.push(u); }
const by = {}; units.forEach(u => u.n.forEach(k => (by[k] = by[k] || []).push(u))); const live = new Set(), Q = units.filter(u => u.root || ['WB', 'SPK', 'NS'].includes(u.n[0]));
while (Q.length) { const u = Q.pop(); if (live.has(u)) continue; live.add(u); u.r.forEach(k => { (by[k] || []).forEach(v => Q.push(v)); if (['ACT', 'WHERE', 'THING', 'HATS', 'POS'].includes(k)) (by[k + '#'] || []).forEach(v => Q.push(v)); }); if (u.r.has('SFX[]')) units.forEach(v => { if (v.n[0] && v.n[0].startsWith('SFX.')) Q.push(v); }); }
let out = '', at = iife.expression.callee.body.start + 1; const pre = js.slice(0, at); let kept = 0;
for (const n of B) { const gap = js.slice(at, n.start), src = js.slice(n.start, n.end); at = n.end;
  if (n.type === 'VariableDeclaration') { const L = units.filter(u => u.decl === n && live.has(u)); if (L.length) { kept++; out += gap.replace(/\/\*[\s\S]*?\*\//g, '') + n.kind + ' ' + L.map(u => js.slice(u.a, u.b)).join(', ') + ';'; } }
  else { const u = units.find(u => u.a === n.start && !u.decl); if (live.has(u)) { kept++; out += gap.replace(/\/\*[\s\S]*?\*\//g, '') + src; } } }
out = out.replace(/\n\s*\/\/[^\n]*(?=\n\s*\n|\n\s*\/\/)/g, '').replace(/\n\s*\n+/g, '\n'); const J = pre + out + '\n' + js.slice(iife.expression.callee.body.end - 1); acorn.parse(J, { ecmaVersion: 2017 }); s = s.slice(0, a0) + J + s.slice(a1);
// CSS
const c0 = s.indexOf('<style>') + 7, c1 = s.indexOf('</style>', c0), css = s.slice(c0, c1).replace(/\/\*[\s\S]*?\*\//g, ''), rest = s.slice(0, c0) + s.slice(c1), W = new Set(rest.match(/[A-Za-z_][\w-]*/g));
function rules(t) { const R = []; let i = 0; while (i < t.length) { const j = t.indexOf('{', i); if (j < 0) break; let d = 1, k = j + 1; while (d) { const c = t[k++]; if (c === '{') d++; else if (c === '}') d--; } R.push([t.slice(i, j).trim(), t.slice(j + 1, k - 1)]); i = k; } return R; }
const KF = {}; const okSel = q => (q.match(/[.#][A-Za-z_][\w-]*/g) || []).every(x => W.has(x.slice(1))); function filt(t) { return rules(t).map(([h, b]) => { if (/^@keyframes/.test(h)) { KF[h.split(/\s+/)[1]] = h + '{' + b + '}'; return ''; } if (h[0] === '@') { if (/^@font-face/.test(h)) return h + '{' + b + '}'; const x = filt(b); return x.trim() ? h + '{' + x + '}\n' : ''; } const S = h.split(/,(?![^(]*\))/).filter(okSel); return S.length ? S.join(',') + '{' + b + '}\n' : ''; }).join(''); }
let C = filt(css); const used = new Set((C + rest).match(/[A-Za-z_][\w-]*/g)); C += Object.keys(KF).filter(k => used.has(k)).map(k => KF[k]).join('\n'); s = s.slice(0, c0) + '\n' + C + '\n' + s.slice(c1);
fs.writeFileSync(process.argv[3], s); console.log('kept', kept, 'of', B.length, 'statements; js', js.length >> 10, '->', J.length >> 10, 'KB, css', css.length >> 10, '->', C.length >> 10, 'KB');
