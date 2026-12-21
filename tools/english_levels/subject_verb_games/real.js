const { chromium } = require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
await Promise.all([1,2,3,4].map(async g=>{const p=await b.newPage({viewport:{width:820,height:760}});p.on('pageerror',x=>console.log('ERR',g,x.message));
await p.goto('file://'+__dirname+'/games.html');await p.click('#go');await p.evaluate(g=>window.__lefTest.startGame(g-1,2),g);await p.waitForSelector('#tray .card');
const [a,o]=await p.evaluate(g=>{const x=window.__lefTest.run()['R'+g][2];return [x.ans,x.opts]},g),w=o.find(x=>x!==a);const t0=Date.now();
await p.click(`#tray [data-w="${w}"]`,{timeout:1000}).catch(()=>{});await p.waitForTimeout(400);console.log(g,'pick during the sentence is ignored:',!(await p.$('#tray .gone')));
while(!(await p.$('#tray .gone'))){await p.click(`#tray [data-w="${w}"]`,{timeout:500}).catch(()=>{});await p.waitForTimeout(100);}
console.log(g,'ready after',Date.now()-t0);for(let i=0;i<6;i++){await p.screenshot({path:`real/${g}-a${i}.png`});await p.waitForTimeout(500);}
while(!(await p.$('#note .ok'))){await p.click(`#tray [data-w="${a}"]`,{timeout:500}).catch(()=>{});await p.waitForTimeout(100);}
const t1=Date.now();for(let i=0;i<8;i++){await p.screenshot({path:`real/${g}-b${i}.png`});await p.waitForTimeout(400);}await p.waitForSelector('#nextq');console.log(g,'next after',Date.now()-t1);}));await b.close();})()
