const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [n, w, h] of [['laptop', 1366, 690], ['phone', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => { errs.push(e.message); console.log('ERR', e.message); });
    await p.goto('file://' + __dirname + '/games.html?test=fast'); await p.waitForTimeout(600);
    for (const k of [11, 3, 8]) { await p.click(`#bar i[data-i="${k}"]`); await p.waitForTimeout(1500); console.log(n, 'bar', k, '→', (await p.textContent('#gtitle')).replace(/\s+/g, ' ').slice(0, 60)); }
    await p.screenshot({ path: `pb-${n}.png` }); await p.close();
  }
  console.log('errors', errs.length); await b.close();
})();
