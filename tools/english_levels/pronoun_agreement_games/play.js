// Plays the Level 7 games like a child: one wrong pick, then the right one, for every question. MODE=tray|tap|drag
const { chromium } = require('playwright'); const fs = require('fs');
const SIZES = { phone: [390, 844], tablet: [820, 1180], laptop: [1366, 690], wide: [1920, 1000] };
const OUT = process.env.OUT || 'shots', MODE = process.env.MODE || 'tray'; fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const cnt = {}; function ok(c, m) { if (c) pass++; else { fail++; console.log('FAIL', m); } }
const DROP = [0, [330, 148], 0, [300, 62]];
(async () => {
  const b = await chromium.launch();
  for (const sz of (process.env.SIZE || 'phone,tablet,laptop,wide').split(',')) {
    const p0 = pass, f0 = fail, [w, h] = SIZES[sz], p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message + (e.stack || '').split('\n')[1]));
    await p.goto('file://' + __dirname + '/games.html?test=fast'); await p.waitForTimeout(1200);
    await p.screenshot({ path: `${OUT}/${sz}-hero.png` }); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), sz + ' hero sideways');
    await p.click('#go');
    for (const g of (process.env.G || '1,2,3,4').split(',').map(Number)) {
      if (process.env.IDS) await p.evaluate(([g, ids]) => window.__setR(g, ids.split(',')), [g, process.env.IDS]);
      if (g > 1 || process.env.IDS || process.env.G) await p.evaluate(g => window.__lefTest.startGame(g - 1), g);
      const R = await p.evaluate(g => window.__lefTest.run()['R' + g].map(x => [x.id, x.ans, x.opts, x.who]), g);
      const at = async (x, y) => p.evaluate(([x, y]) => { const s = document.getElementById('sv').getBoundingClientRect(), k = s.width / 600; return [s.x + x * k, s.y + y * k]; }, [x, y]);
      const pick = async v => {
        if (g === 3) { // move the light to a group, then tap it
          const i = await p.evaluate(v => [...document.querySelectorAll('.gp7')].findIndex(e => e.getAttribute('data-w') === v), v); const f = await at(304, 110), q = await at([136, 304, 474][i], 208);
          if (MODE === 'tap') { await p.mouse.click(q[0], q[1]); await p.waitForTimeout(60); return p.mouse.click(q[0], q[1]); }
          await p.mouse.move(f[0], f[1]); await p.mouse.move(q[0], q[1], { steps: 5 }); await p.waitForTimeout(60); await p.mouse.down(); return p.mouse.up();
        }
        if (g === 1 && MODE !== 'tray') {
          const hb = await p.$(`.hat7[data-w="${v}"]:not(.off6)`); if (!hb) return; const b = await hb.boundingBox(), hx = b.x + b.width / 2, hy = b.y + b.height * .6;
          if (MODE === 'tap') return p.mouse.click(hx, hy);
          const c = await at(376, 170); await p.mouse.move(c[0], c[1]); await p.mouse.down(); await p.mouse.move((c[0] + hx) / 2, (c[1] + hy) / 2, { steps: 4 }); await p.mouse.move(hx, hy, { steps: 4 }); return p.mouse.up();
        }
        if (MODE === 'tray') return p.click(`#tray [data-w="${v}"]`, { timeout: 500 }).catch(() => {});
        const q = await p.evaluate(([v, d]) => { const e = [...document.querySelectorAll('#stage .drag6')].find(x => x.getAttribute('data-w') === v && !x.classList.contains('off6')); if (!e) return null; const r = e.getBoundingClientRect(), s = document.getElementById('sv').getBoundingClientRect(), k = s.width / 600; return [r.x + r.width / 2, r.y + Math.min(r.height / 2, 34 * k), s.x + d[0] * k, s.y + d[1] * k]; }, [v, DROP[g - 1]]);
        if (!q) return; await p.mouse.move(q[0], q[1]); await p.mouse.down(); if (MODE === 'drag') { await p.mouse.move((q[0] + q[2]) / 2, (q[1] + q[3]) / 2, { steps: 4 }); await p.mouse.move(q[2], q[3], { steps: 4 }); } await p.mouse.up();
      };
      for (let r = 0; r < R.length; r++) {
        const [id, ans, opts] = R[r], wr = opts.filter(o => o !== ans), wrong = wr[r % wr.length], n = `${sz}-g${g}-${r}-${id}`;
        await p.waitForSelector(g === 3 ? '#ring3' : '#tray .card', { timeout: 20000 }); await p.waitForTimeout(450); await p.screenshot({ path: `${OUT}/${n}.png` });
        for (let i = 0; i < 60 && !(await p.$('#note .bad')); i++) { await pick(wrong); await p.waitForTimeout(350); }
        ok(await p.$('#note .bad'), n + ' wrong'); if (r < 2) await p.screenshot({ path: `${OUT}/${n}-wrong.png` });
        for (let i = 0; i < 60 && !(await p.$('#note .ok')); i++) { await pick(ans); await p.waitForTimeout(300); }
        await p.waitForSelector('#nextq', { timeout: 15000 }).catch(() => {}); ok(await p.$('#nextq'), n + ' right');
        await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/${n}-right.png` });
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), n + ' sideways');
        await p.click('#nextq');
      }
      await p.waitForSelector('#nextq', { timeout: 20000 }); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/${sz}-g${g}-bag.png` });
      if (process.env.G !== undefined && g === 4 || g === 4) { await p.click('#nextq'); await p.waitForSelector('#again', { timeout: 20000 }); await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/${sz}-end.png` }); ok(true, 'end'); }
    }
    ok(!errs.length, sz + ' errors ' + errs.slice(0, 3).join(' | ')); console.log(sz, MODE, 'pass', pass - p0, 'fail', fail - f0); await p.close();
  }
  await b.close();
})();
