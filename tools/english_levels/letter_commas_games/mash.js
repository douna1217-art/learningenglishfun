// an impatient child: taps the right thing every 170-430 ms at normal speed, also while the voice reads; the game must reach its clue
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); await Promise.all((process.env.G || '1,2,3,4').split(',').map(Number).map(async g => {
  const p = await b.newPage({ viewport: { width: 820, height: 1180 } }); const E = []; p.on('pageerror', e => E.push(e.message)); await p.goto('file://' + __dirname + '/games.html'); await p.click('#go'); await p.waitForTimeout(500); await p.evaluate(g => __lefTest.startGame(g - 1, 0), g);
  const t0 = Date.now(); let last = '', lt = Date.now(), worst = 0, end = '';
  while (Date.now() - t0 < 100000) { const s = await p.evaluate(g => { const w = window, k = w.__k && w.__k(), q = w['__' + 'abcd'[g - 1]] && w['__' + 'abcd'[g - 1]](), c = w.__q && w.__q(), sv = document.getElementById('sv'); if (!sv) return { k: 'none' }; const r = sv.getBoundingClientRect(); let t = null;
      if (c && c.can) return { end: 1 }; if (k && k.can) t = [k.X[0], k.Y];
      else if (q && q.can) { if (g === 1) { const z = ['g', 'c'].filter(x => !(q.put || {})[x])[0], s = z && q.P.find(a => a[0] === z); if (s) t = [s[1], s[2]]; } if (g === 2) { const f = (q.F || []).find(a => !a[3] && a[0] === (q.k === 'miss' ? 'c' : ['g', 'b', 'c', 'n'][q.n])) || (q.F || []).find(a => !a[3] && a[0] === 'c'), z = /ord|miss/.test(q.k) ? null : (q.K || []).find(a => (a[0] === 'g' || a[0] === 'c') && !(q.put || {})[a[0]]); t = z ? [z[1], z[2]] : f ? [f[1], f[2]] : null; } if (g === 3 && q.open) t = q.B; if (g === 4) t = [q.X, q.Y[q.w]]; }
      return { t: t && [r.x + t[0] * r.width / 600, r.y + t[1] * r.width / 600], k: JSON.stringify([q && q.r, q && q.n, q && q.put, k && k.k, q && q.seg]) }; }, g);
    if (s.end) { end = 'finished'; break; } if (s.k !== last) { worst = Math.max(worst, Date.now() - lt); last = s.k; lt = Date.now(); } if (Date.now() - lt > 20000) { end = 'STUCK ' + last; await p.screenshot({ path: 'mash' + g + '.png' }); break; }
    if (s.t) await p.mouse.click(...s.t); await p.waitForTimeout(170 + Math.random() * 260); }
  console.log('game', g, end || 'time up at ' + last, Math.round((Date.now() - t0) / 1000) + ' s', 'longest wait', worst, 'errors', E.length); await p.close(); })); await b.close(); })();
