// Plays game 3 (Word Smoothie Bar) like a child: a wrong button first, then the right one; for y words, y first, then i.
const { chromium } = require('playwright');
const fs = require('fs');
const SIZES = { phone: [390, 844], tablet: [820, 1180], laptop: [1366, 690], wide: [1920, 1000] };
const OUT = process.env.OUT || 'shots3'; fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.log('FAIL', m); } }
(async () => {
  const b = await chromium.launch();
  for (const sz of (process.env.SIZE || 'phone,laptop').split(',')) {
    const [w, h] = SIZES[sz];
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('file://' + __dirname + '/games.html?test=fast');
    await p.waitForTimeout(600);
    await p.click('#go');
    if (process.env.IDS) await p.evaluate(ids => window.__setR3(ids.split(',')), process.env.IDS);
    await p.evaluate(() => window.__lefTest.startGame(2));
    const sx = async () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const R = await p.evaluate(() => window.__lefTest.run().R3.map(x => [x.id, x.suf, x.g]));
    console.log(sz, R.map(x => x.join(':')).join(' '));
    const STAGE = !!process.env.STAGE; // press the buttons on the blender instead of the tray
    for (let r = 0; r < R.length; r++) {
      const [id, suf, g] = R[r];
      const wrong = ['ness', 'ship', 'hood'].filter(s => s !== suf)[r % 2];
      await p.waitForSelector('#tray .card', { timeout: 30000 });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${OUT}/${sz}-r${r}-${id}.png` });
      const tap = async s => STAGE ? p.click(`#b3_${s}`, { timeout: 400 }).catch(() => {}) : p.click(`#tray [data-w="${s}"]`, { timeout: 400 }).catch(() => {});
      for (let i = 0; i < 100 && !(await p.$('#note .bad')); i++) { await tap(wrong); await p.waitForTimeout(200); }
      ok(!!(await p.$('#note .bad')), sz + ' wrong ' + r);
      await p.waitForTimeout(500);
      if (r < 1) await p.screenshot({ path: `${OUT}/${sz}-r${r}-wrong.png` });
      if (g === 'y') {
        for (let i = 0; i < 200 && !(await p.$('#tray [data-w="i"]')); i++) { await tap(suf); await p.waitForTimeout(250); }
        ok(!!(await p.$('#tray [data-w="i"]')), sz + ' y step ' + r);
        await p.waitForTimeout(300);
        await p.screenshot({ path: `${OUT}/${sz}-r${r}-gap.png` });
        const n0 = await p.$$eval('#note .bad', x => x.length);
        for (let i = 0; i < 100; i++) { const t = await p.$eval('#note', e => e.textContent).catch(() => ''); if (/ends in y/.test(t)) break; if (STAGE) await p.click('.lt3[data-w="y"]', { timeout: 400 }).catch(() => {}); else await p.click('#tray [data-w="y"]', { timeout: 400 }).catch(() => {}); await p.waitForTimeout(200); }
        ok(/ends in y/.test(await p.$eval('#note', e => e.textContent)), sz + ' y wrong ' + r);
        await p.waitForTimeout(400);
        if (r === 4) await p.screenshot({ path: `${OUT}/${sz}-r${r}-ywrong.png` });
        for (let i = 0; i < 200 && !(await p.$('#nextq')); i++) { if (STAGE) await p.click('.lt3[data-w="i"]', { timeout: 400 }).catch(() => {}); else await p.click('#tray [data-w="i"]', { timeout: 400 }).catch(() => {}); await p.waitForTimeout(250); }
      } else {
        for (let i = 0; i < 200 && !(await p.$('#nextq')); i++) { await tap(suf); await p.waitForTimeout(250); }
      }
      ok(!!(await p.$('#nextq')), sz + ' right ' + r);
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${OUT}/${sz}-r${r}-right.png` });
      ok(await sx() <= 0, sz + ' sideways ' + r);
      await p.click('#nextq');
    }
    await p.waitForSelector('#nextq', { timeout: 30000 });
    await p.screenshot({ path: `${OUT}/${sz}-90-bag.png` });
    ok(errs.length === 0, sz + ' errors: ' + errs.join(' | '));
    console.log(sz, 'done'); await p.close();
  }
  console.log('PASS', pass, 'FAIL', fail); await b.close();
})();
