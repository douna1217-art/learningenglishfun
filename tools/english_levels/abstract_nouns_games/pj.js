const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [n, w, h] of [['laptop', 1366, 690], ['phone', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => { errs.push(e.message); console.log('ERR', e.message); });
    await p.goto('file://' + __dirname + '/games.html?test=fast'); await p.waitForTimeout(600);
    await p.screenshot({ path: `pj-${n}-hero.png` });
    await p.click('.hstop >> nth=1'); await p.waitForTimeout(1500);
    console.log(n, 'card 2 →', (await p.textContent('#gtitle')).slice(0, 20));
    await p.goto('file://' + __dirname + '/games.html?test=fast&game=2'); await p.waitForTimeout(1500);
    console.log(n, '?game=2 →', (await p.textContent('#gtitle')).slice(0, 20));
    await p.close();
  }
  console.log('errors', errs.length); await b.close();
})();
