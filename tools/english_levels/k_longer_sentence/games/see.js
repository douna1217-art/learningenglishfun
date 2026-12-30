// node see.js list.txt out.png [height]: draws expressions with the functions of the built games page
const { chromium } = require('playwright'), fs = require('fs'); (async () => {
  const L = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n'), S = fs.readFileSync(__dirname + '/games.html', 'utf8'), k = '  window.__party = function', j = S.indexOf(k); if (j < 0) throw 'no hook';
  const f = __dirname + '/_see_' + process.argv[3] + '.html'; fs.writeFileSync(f, S.slice(0, j) + '  window.__ev = function (c) { return eval(c); };\n' + S.slice(j));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1860, height: +(process.argv[4] || 1000) } }); p.on('pageerror', e => console.log('ERR', String(e), e.stack.slice(0, 300))); await p.goto('file://' + f); await p.waitForTimeout(500);
  await p.evaluate(L => { const h = L.map(c => { try { return '<svg viewBox="0 0 600 330" width="612" height="337" style="background:#fff;border:1px solid #888">' + window.__ev(c) + '</svg>'; } catch (e) { return '<pre>' + e + c.slice(0, 200) + '</pre>'; } }).join(''); document.body.innerHTML = '<div style="position:fixed;inset:0;background:#fff;z-index:99999;line-height:0">' + h + '</div>'; }, L);
  await p.waitForTimeout(500); await p.screenshot({ path: process.argv[3] }); await b.close();
})();
