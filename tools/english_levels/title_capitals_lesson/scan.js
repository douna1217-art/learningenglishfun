// read every spoken line out of the page itself
const { chromium } = require('playwright'), fs = require('fs'); const lv = 'train', D = __dirname + '/';
(async () => { const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.stack)); await p.route(/fonts\.g|learning-english/, r => r.abort()); await p.goto('file://' + D + 'scan.html');
  const [S, SP] = await p.evaluate(() => { const [S, SP] = window.__S(), o = []; S.forEach(sc => sc.steps.forEach(s => { o.push([s[0], s[1], s[2]]); const q = s[4]; if (q) { if (q.oks) q.oks.forEach(x => o.push(x)); if (q.ok) o.push(q.ok); if (q.no) o.push(q.no); if (q.nos) q.nos.forEach(x => x && o.push(x)); } })); return [o, SP]; });
  const seen = {}, out = [], zh = []; for (const [k, t, z] of S) { if (seen[k]) { if (seen[k] !== t) console.log('DUP', k); continue; } seen[k] = t; if (!z || !/[\u4e00-\u9fff]/.test(z)) console.log('no zh', k);
    let x = t.replace(/<[^>]+>/g, '').replace(/ … /g, ' ').replace(/ ____\./g, ' ____ .').replace(/ ____ /g, ' ... ').replace(/____/g, '...').replace(/\s+/g, ' ').trim(); out.push(k + '|' + (SP[k] || 't') + '|' + x); zh.push(k + ' | ' + x + ' | ' + z); }
  fs.writeFileSync(D + 'voice/lines.txt', out.join('\n') + '\n'); fs.writeFileSync(D + 'voice/zh.txt', zh.join('\n') + '\n'); console.log(lv, out.length); await b.close(); })();
