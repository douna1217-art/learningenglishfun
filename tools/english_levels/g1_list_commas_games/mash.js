// an impatient child: taps the right thing every 170-430 ms at normal speed, also while the voice reads; the game must reach its clue
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); await Promise.all((process.env.G || '1,2,3,4').split(',').map(Number).map(async g => {
  const p = await b.newPage({ viewport: { width: 820, height: 1180 } }); await p.addInitScript(require('./nx.js')); const E = []; p.on('pageerror', e => E.push(e.message)); await p.goto('file://' + __dirname + '/games.html'); await p.click('#go'); await p.waitForTimeout(500); await p.evaluate(g => __lefTest.startGame(g - 1, 0), g);
  const t0 = Date.now(); let last = '', lt = Date.now(), worst = 0, end = '';
  while (Date.now() - t0 < 230000) { const s = await p.evaluate(g => { const w = window, k = w.__k && w.__k(), q = w['__' + 'abcd'[g - 1]] && w['__' + 'abcd'[g - 1]](), c = w.__q && w.__q(), sv = document.getElementById('sv'); if (!sv) return { k: 'none' }; const r = sv.getBoundingClientRect(); let t = null;
      if (/Look and listen!/.test((document.querySelector('.task') || {}).textContent) && !w.__o || w.__p) return { end: 1 }; if (k && k.can) t = [k.X[0], k.Y];
      else if (q && q.can) t = w.__nx(q); return { t: t && [r.x + t[0] * r.width / 600, r.y + t[1] * r.width / 600], k: JSON.stringify([q && q.r, q && q.over, k && k.k, q && q.id, q && q.st, q && q.W && q.W.length, q && q.F && q.F.length]) }; }, g);
    if (s.end) { end = 'finished'; break; } if (s.k !== last) { worst = Math.max(worst, Date.now() - lt); last = s.k; lt = Date.now(); } if (Date.now() - lt > 32000) { end = 'STUCK ' + last; await p.screenshot({ path: 'mash' + g + '.png' }); break; }
    if (s.t) await p.mouse.click(...s.t); await p.waitForTimeout(170 + Math.random() * 260); }
  console.log('game', g, end || 'time up at ' + last, Math.round((Date.now() - t0) / 1000) + ' s', 'longest wait', worst, 'errors', E.length); await p.close(); })); await b.close(); })();
