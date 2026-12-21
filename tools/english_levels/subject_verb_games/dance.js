const { chromium } = require('playwright'), fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
 const src = fs.readFileSync(__dirname + '/g4.js', 'utf8'), i = src.indexOf('  var PB = 0.5'), j = src.indexOf('  // the beats go through');
 const q = await b.newPage(); await q.goto('about:blank');
 console.log('offline', JSON.stringify(await q.evaluate(async code => {
  const f = new Function(`function noise(c, dur) { var b = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; var s = c.createBufferSource(); s.buffer = b; return s; }
  function env(c, g, t, a, peak, rel) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + rel); }` + code + '; return beat4;');
  const beat = f(), c = new OfflineAudioContext(1, 24000 * 16.5, 24000), o = c.createGain(); o.gain.value = .95; o.connect(c.destination); for (let n = 0; n < 32; n++) beat(c, o, n * .5 + .05, n);
  const d = (await c.startRendering()).getChannelData(0); let pk = 0, sum = 0; for (const x of d) { pk = Math.max(pk, Math.abs(x)); sum += x * x; } return { peak: +pk.toFixed(2), rms: +Math.sqrt(sum / d.length).toFixed(3) }; }, src.slice(i, j))));
 const p = await b.newPage({ viewport: { width: 1366, height: 690 } }), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.route(/fonts\.g|learning-english/, r => r.abort());
 await p.goto('file://' + __dirname + '/games.html?play=1&test=fast'); await p.waitForTimeout(800);
 await p.click('#go'); await p.waitForTimeout(300); await p.evaluate(() => { window.__setR(4, ['dogrun']); window.__lefTest.startGame(3); });
 for (let k = 0; k < 60 && !(await p.$('#nextq')); k++) { await p.click('#tray [data-w="runs"]', { timeout: 400 }).catch(() => {}); await p.waitForTimeout(250); }
 const st = () => p.evaluate(() => [window.__beats, (document.getElementById('party4') || { getAttribute() {} }).getAttribute('class')]);
 await p.waitForFunction(() => window.__beats >= 1, null, { timeout: 15000 });
 const t0 = Date.now(), b0 = (await st())[0]; await p.waitForTimeout(2300); await p.screenshot({ path: 'dance1.png' });
 await p.waitForTimeout(3200); await p.screenshot({ path: 'dance2.png' }); await p.waitForTimeout(4300); await p.screenshot({ path: 'dance3.png' });
 const s1 = await st(); console.log('beats/s', ((s1[0] - b0) / ((Date.now() - t0) / 1000)).toFixed(2), s1);
 await p.evaluate(() => document.getElementById('pause').click()); await p.waitForTimeout(400); const a = await st(); await p.waitForTimeout(1500); console.log('paused', a, await st());
 await p.evaluate(() => document.getElementById('pause').click()); await p.waitForTimeout(1600); console.log('resumed', await st());
 await p.waitForFunction(() => window.__beats === 64, null, { timeout: 40000 }); await p.waitForTimeout(700); console.log('end', await st());
 await p.click('#nextq'); await p.waitForTimeout(600); console.log('next ok', !(await p.$('#party4')), 'errors', errs); await b.close(); })();
