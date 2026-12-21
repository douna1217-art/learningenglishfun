const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 690 } });
  await p.goto('file://' + __dirname + '/games.html?test=fast'); await p.waitForTimeout(500); await p.click('#go');
  const ids = await p.evaluate(() => window.__lefTest.D.G2.map(z => z.id));
  await p.evaluate(ids => { window.__setR2(ids); window.__lefTest.startGame(1, 0); }, ids);
  for (let r = 0; r < ids.length; r++) {
    await p.waitForTimeout(1200);
    const el = await p.$('#stage'); await el.screenshot({ path: `gal-${r}.png` });
    if (r < ids.length - 1) await p.evaluate(r => window.__lefTest.startGame(1, r), r + 1);
  }
  await b.close();
})();
