const { chromium } = require('playwright'), http = require('http'), fs = require('fs');
(async () => { const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); fs.createReadStream(__dirname + '/bridge.html').pipe(r); }); await new Promise(r => srv.listen(8845, r));
 const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); fs.rmSync('rs', { recursive: true, force: true }); fs.mkdirSync('rs');
 // sc: scene; W: {key: [n shots, gap ms]}; pick: function(info)-> option
 const run = async (sc, W, wrongs, end, size) => { const p = await b.newPage({ viewport: size || { width: 1366, height: 690 } }); p.on('pageerror', e => console.log('ERR', sc, e.message)); await p.route(/fonts\.g/, r => r.abort()); await p.goto('http://localhost:8845/'); if (sc === 0) { await p.waitForTimeout(2500); await p.screenshot({ path: 'rs/00-hero.png' }); } await p.click('#startBtn'); if (sc) await p.click(`#dots i[data-s="${sc}"]`);
  let last = '', done = {}, t0 = Date.now();
  while (Date.now() - t0 < 150000) { const st = await p.evaluate(() => ({ k: window.__key, r: window.__q && window.__q.ready && !window.__q.done, a: window.__q && window.__q.ans, t: window.__q && window.__q.tapMode, n: getComputedStyle(document.getElementById('next')).visibility === 'visible' }));
   if (st.k !== last) { last = st.k; const w = W[last]; if (w) for (let i = 0; i < w[0]; i++) { await p.locator('#stage').screenshot({ path: `rs/${sc}-${last}-${i}.png` }); await p.waitForTimeout(w[1]); } if (last === end) break; continue; }
   if (st.n) break;
   if (st.r) { const key = last, wr = wrongs.includes(key) && !done[key]; done[key] = 1; const k = wr ? (st.a ? 0 : 1) : st.a; await p.click(st.t ? `#sent [data-opt="${k}"]` : `#choices button[data-k="${k}"]`); for (let i = 0; i < (wr || W[key + '!'] ? 9 : 0); i++) { await p.locator('#stage').screenshot({ path: `rs/${sc}-${key}-${wr ? 'w' : 'y'}${i}.png` }); await p.waitForTimeout(300); } }
   await p.waitForTimeout(120); } console.log(sc, 'end', last, Date.now() - t0); await p.close(); };
 await run(1, { b2: [13, 800] }, [], 'bq1'); await run(4, { es1s: [2, 700], es2: [1, 1500], es1r: [3, 800] }, [], 'e3'); await run(6, { gq5ok: [13, 750], k1: [3, 1200] }, [], '');
 await b.close(); srv.close(); })();
