// follow the truck every frame: it may never move down while it can be seen
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([[1366,690],[390,844]].map(async([w,h])=>{const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('PERR',e.message));await p.goto('file://'+__dirname+'/games.html');await p.waitForTimeout(800);await p.click('#go');
const id=await p.evaluate(()=>{const z=__lefTest.D.G2.filter(x=>x.a.pre&&x.a.st)[0];__setR(2,[z.id]);__lefTest.startGame(1,0);return z.id});
await p.evaluate(()=>{window.Q=[];(function f(){const e=document.getElementById('trk');if(e){const m=new DOMMatrix(getComputedStyle(e).transform);Q.push([Math.round(m.e),Math.round(m.f)])}requestAnimationFrame(f)})()});
const can=async()=>{for(let i=0;i<400;i++){if(await p.evaluate(()=>window.__b&&__b().can))return 1;await p.waitForTimeout(100)}console.log('never can')};
const tap=(x,y)=>p.evaluate(([x,y])=>{const s=document.getElementById('sv').getBoundingClientRect(),k=s.width/600;return[s.x+x*k,s.y+y*k]},[x,y]).then(q=>p.mouse.click(...q));
await can();let B=await p.evaluate(()=>__b());const N=B.cm.map((c,i)=>c?i:-1).filter(i=>i>=0);
await tap(B.G[N[0]].x,B.G[N[0]].y);await p.waitForTimeout(500);await tap(480,278); // the second comma is missing: the truck comes home from the lower road
await p.waitForFunction(()=>{const q=Q[Q.length-1];return q[0]>555&&q[1]===100},null,{timeout:20000,polling:'raf'});await p.locator('#sv').screenshot({path:`tk-${w}-in.png`});
await p.waitForFunction(()=>{const q=Q[Q.length-1];return q[0]>25&&q[1]===210},null,{timeout:20000,polling:'raf'});await p.locator('#sv').screenshot({path:`tk-${w}-out.png`});await can();
await tap(B.G[N[1]].x,B.G[N[1]].y);await p.waitForTimeout(500);await tap(480,278);await p.waitForSelector('#nextq',{timeout:40000});
const r=await p.evaluate(()=>{let mid=0,seen=0,ch=0;Q.forEach((q,i)=>{if(q[1]!==100&&q[1]!==210)mid++;if(i&&q[1]!==Q[i-1][1]){ch++;if(!(q[0]<-30&&Q[i-1][0]>635))seen++}});return{frames:Q.length,between:mid,roadChanges:ch,visibleChanges:seen}});console.log(id,w,JSON.stringify(r));}));await b.close()})()
