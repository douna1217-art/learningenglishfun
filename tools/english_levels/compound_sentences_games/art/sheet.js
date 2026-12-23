const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:1300}});p.on('pageerror',e=>console.log(e.message));
const js='function gAt(x,y,s,h){return `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`}function tt9(t,x,y,s,c,w){return `<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${s}" font-weight="${w||700}" fill="${c}">${t}</text>`}'+['../cn/herd.js','../cr/mirror.js','../cp/camp.js','../fc/circus.js','../wm/wish.js','../mp/map.js','bike.js'].map(f=>fs.readFileSync(f)).join('');
await p.setContent('<style>body{margin:0;align-content:flex-start;display:flex;flex-wrap:wrap;gap:6px}body>svg{width:490px}'+['../cr/mirror.css','../cp/camp.css','../fc/circus.css','../wm/wish.css','../mp/map.css','bike.css'].map(f=>fs.readFileSync(f)).join('')+'</style><script>'+js+`
var at=gAt,W=do22,S=[
stre22()+pass22()+sen22("Kim draws,","and","Mia reads.",300,36,{col:1})+tan22("t1",300,308,1.2,W("Kim","draw"),W("Mia","read"),"and",{k:"and"}),
stre22()+sen22("The bear sleeps,","but","Ben plays the drum.",300,36,{})+tan22("t2",300,308,1.2,W("bear","sleep"),W("Ben","drum"),"but",{k:"but"}),
stre22({flags:1})+tan22("t3",300,308,1.2,W("lion",""),"","and"),
stre22()+half22("h1","A",150,308,W("dog","sad")).replace('"tip22"','"tip22 fall22"')+half22("h2","B",430,308,"").replace('tip22 b22','tip22 b22 fall22'),
stre22({p:"park"})+at(300,314,1,hide22("hh"))+at(80,314,1,bun22({arm:"wave",cap:1}))+at(545,314,1,bun22({face:"o"})),
stre22({flags:1})+at(300,308,.92,long22(["Kim","Ben","dog","cat","bear","monkey"].map(w=>who22(w)("wave")).concat(who22("bunny")("up")))),
stre22({night:1})+at(100,310,1,bus22())+at(290,310,1,trai22())+at(480,310,1,drag20()),
scene20("garden")+["bus","train","dragon","bike"].map((k,i)=>at(90+i*140,160,1,'<rect x="-60" y="-50" width="120" height="110" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'+sus22(k))).join(""),
scene20("park")+at(100,280,1.6,bell22("bb"))+at(230,280,1.2,motor22())+at(330,280,1.3,carr22())+at(430,310,1.6,flow22())+at(530,310,1.4,cup22()),
stre22()+at(80,308,1,W("frog","jump"))+at(200,308,1,W("cat","sing"))+at(320,308,1,W("duck","dance"))+at(440,308,1,W("monkey","pie"))+at(540,308,1,W("bunny","draw")),
stre22()+tan22("t4",300,308,1.2,W("lion",""),W("duck",""),"but",{k:"but"}),
stre22()+tan22("t5",300,308,1.2,W("bunny","sing"),W("crab","dance"),"and",{k:"and"})];
onload=()=>document.body.innerHTML=S.map(s=>'<svg viewBox="0 0 600 330">'+s+'</svg>').join('')</script>`);await p.waitForTimeout(900);await p.screenshot({path:'sheet.png',fullPage:true});await b.close()})()
