// Plays game 1 like a child: GRAB, a wrong pick first, then the right one, every round, at each size.
// SIZE=phone,tablet,laptop,wide FAST=1 OUT=shots node gplay.js
const { chromium } = require('playwright');
const fs = require('fs');
const SIZES = { phone: [390, 844], tablet: [820, 1180], laptop: [1366, 690], wide: [1920, 1000] };
const OUT = process.env.OUT || 'shots'; fs.mkdirSync(OUT, { recursive: true });
const FAST = process.env.FAST !== '0';
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.log('FAIL', m); } }
(async () => {
  const b = await chromium.launch();
  for (const sz of (process.env.SIZE || 'phone,laptop').split(',')) {
    const [w, h] = SIZES[sz];
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('file://' + __dirname + '/games.html' + (FAST ? '?test=fast' : ''));
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${OUT}/${sz}-00-hero.png` });
    const sx = async () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(await sx() <= 0, sz + ' hero sideways');
    await p.click('#go');
    const R = await p.evaluate(() => window.__lefTest.run().R1.map(x => [x.w, x.k]));
    console.log(sz, R.map(x => x.join(':')).join(' '));
    for (let r = 0; r < R.length; r++) {
      const [word, k] = R[r];
      await p.waitForSelector('#grabp', { timeout: 60000 });
      if (r === 0) await p.screenshot({ path: `${OUT}/${sz}-01-start.png` });
      // GRAB (the button only works once the intro is over)
      for (let i = 0; i < 200 && !(await p.$('#tray')); i++) { await p.click('#grabp', { timeout: 400 }).catch(() => {}); await p.waitForTimeout(250); }
      ok(!!(await p.$('#tray')), sz + ' tray ' + r);
      await p.waitForTimeout(FAST ? 600 : 3000);
      if (r < 2) await p.screenshot({ path: `${OUT}/${sz}-r${r}-prize.png` });
      const wrong = k === 'c' ? 'a' : 'c';
      for (let i = 0; i < 100 && !(await p.$('#note .bad')); i++) { await p.click(`#tray [data-w="${wrong}"]`, { timeout: 400 }).catch(() => {}); await p.waitForTimeout(200); }
      ok(!!(await p.$('#note .bad')), sz + ' wrong ' + r);
      await p.waitForTimeout(FAST ? 700 : 1600);
      if (r < 2) await p.screenshot({ path: `${OUT}/${sz}-r${r}-wrong.png` });
      for (let i = 0; i < 200 && !(await p.$('#nextq')); i++) { await p.click(`#tray [data-w="${k}"]`, { timeout: 400 }).catch(() => {}); await p.waitForTimeout(250); }
      ok(!!(await p.$('#nextq')), sz + ' right ' + r);
      if (r < 2 || r === R.length - 1) await p.screenshot({ path: `${OUT}/${sz}-r${r}-right.png` });
      ok(await sx() <= 0, sz + ' sideways ' + r);
      await p.click('#nextq');
    }
    await p.waitForSelector('#nextq', { timeout: 30000 });
    await p.screenshot({ path: `${OUT}/${sz}-90-bag.png` });
    await p.click('#nextq');
    await p.waitForSelector('#tray .card', { timeout: 30000 });
    await p.screenshot({ path: `${OUT}/${sz}-99-end.png` });
    ok(await sx() <= 0, sz + ' end sideways');
    ok(errs.length === 0, sz + ' errors: ' + errs.join(' | '));
    console.log(sz, 'done');
    await p.close();
  }
  console.log('PASS', pass, 'FAIL', fail);
  await b.close();
})();
