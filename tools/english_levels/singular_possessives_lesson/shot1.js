const { chromium } = require('playwright'); (async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const p = await b.newPage({ viewport: { width: 1366, height: 690 } }); await p.route(/^https/, r => r.abort()); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('file://' + __dirname + '/lesson.html'); await p.click('#startBtn');
await p.evaluate(() => { const S = window.__S()[0]; S[3].steps = S[3].steps.filter(x => x[0] === 'd1'); }); await p.click('#dots i[data-s="3"]');
for (let i = 0; i < 9; i++) { await p.waitForTimeout(1300); await p.screenshot({ path: 'shots/d1-' + i + '.png' }); } await b.close(); })();
