// Every page uses the site's own fonts: Google Fonts is blocked in mainland China.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', 'site'), bad = [];
let pages = 0;
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(html|css|js)$/.test(f.name)) {
      pages++;
      const s = fs.readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      if (/fonts\.(googleapis|gstatic)\.com/.test(s)) bad.push(path.relative(root, p));
    }
  }
})(root);
const css = fs.readFileSync(path.join(root, 'fonts', 'fonts.css'), 'utf8');
for (const m of css.matchAll(/url\(([^)]+)\)/g)) if (!fs.existsSync(path.join(root, 'fonts', m[1].replace(/['"]/g, '')))) bad.push('missing font file ' + m[1]);
if (bad.length) { console.log('FAIL Google Fonts or a missing font: ' + bad.join(', ')); process.exit(1); }
console.log(pages + ' files, no Google Fonts');
