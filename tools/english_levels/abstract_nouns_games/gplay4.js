// Plays game 4 (Kim's Feelings Theater) like a child: a wrong word first, then the right one, then the Grumpy Cloud finale.
const { chromium } = require('playwright');
const fs = require('fs');
const SIZES = { phone: [390, 844], tablet: [820, 1180], laptop: [1366, 690], wide: [1920, 1000] };
const OUT = process.env.OUT || 'shots4'; fs.mkdirSync(OUT, { recursive: true });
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
    if (process.env.IDS) await p.evaluate(ids => window.__setR4(ids.split(',')), process.env.IDS);
    await p.evaluate(() => window.__lefTest.startGame(3));
    const sx = async () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const R = await p.evaluate(() => window.__lefTest.run().R4.map(x => [x.id, x.ans, x.opts]));
    console.log(sz, R.map(x => x[0] + ':' + x[1]).join(' '));
    const STAGE = !!process.env.STAGE;
    for (let r = 0; r < R.length; r++) {
      const [id, ans, opts] = R[r];
      const wrong = opts.filter(o => o !== ans)[r % 2];
      await p.waitForSelector('#tray .card', { timeout: 30000 });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${OUT}/${sz}-r${r}-${id}.png` });
      const tap = async s => STAGE ? p.click(`.tg4[data-w="${s}"]`, { timeout: 400 }).catch(() => {}) : p.click(`#tray [data-w="${s}"]`, { timeout: 400 }).catch(() => {});
      for (let i = 0; i < 100 && !(await p.$('#note .bad')); i++) { await tap(wrong); await p.waitForTimeout(200); }
      ok(!!(await p.$('#note .bad')), sz + ' wrong ' + r);
      await p.waitForTimeout(500);
      if (r < 1) await p.screenshot({ path: `${OUT}/${sz}-r${r}-wrong.png` });
      for (let i = 0; i < 200 && !(await p.$('#nextq')); i++) { await tap(ans); await p.waitForTimeout(250); }
      ok(!!(await p.$('#nextq')), sz + ' right ' + r);
      await p.waitForTimeout(700);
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
