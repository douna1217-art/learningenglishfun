const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:1300}});p.on('pageerror',e=>console.log(e.message));
const js='function gAt(x,y,s,h){return `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`}function tt9(t,x,y,s,c,w){return `<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${s}" font-weight="${w||700}" fill="${c}">${t}</text>`}'+['../cn/herd.js','../cr/mirror.js','../cp/camp.js','../fc/circus.js','../wm/wish.js','map.js'].map(f=>fs.readFileSync(f)).join('');
await p.setContent('<style>body{margin:0;align-content:flex-start;display:flex;flex-wrap:wrap;gap:6px}body>svg{width:490px}'+['../cr/mirror.css','../cp/camp.css','../fc/circus.css','../wm/wish.css','map.css'].map(f=>fs.readFileSync(f)).join('')+'</style><script>'+js+`
var at=gAt,W=who21,S=[
scene21("deck")+at(480,318,1,chest21("c1"))+at(480,318,1,cloth21("k1"))+at(480,222,1,parr21({}))+at(250,318,1,W("cat",1)("wave"))+at(350,318,1,W("monkey",1)("")),
scene21("deck",{storm:1})+wind21()+at(300,170,1,map21("m1",2)),
scene21("island")+at(200,316,1,chest21("c2",{open:1}))+at(330,310,1,octo21({ink:1}))+at(430,316,1,crab21({arm:"up"}))+at(300,150,1,parr21({fly:1})),
scene21("sea")+plank21("p1","The cat",120,220)+plank21("p2","catches",290,220)+plank21("p3","a fish.",450,220)+at(120,320,1,shark21())+at(300,320,1,fish21()),
scene21("sea",{rain:1})+block21("b1","In the rain",150,90,{k:"where",rope:1})+block21("b2","the ducks",330,90,{k:"who"})+block21("b3","swim.",470,90,{k:"act"})+block21("b4","today",130,180,{k:"when"})+at(300,230,1,wheel21("w"))+at(440,230,1,key21()),
scene21("rain")+at(250,290,1,duck18())+at(340,300,1,duck18())+at(440,290,1,duck18()),
scene20("park")+at(300,312,1,do21("chases",W("dog"),W("cat"))),scene21("deck")+at(330,312,1,do21("chases",W("cat"),W("dog"))),
scene21("deck")+at(250,316,1,do21("carries",W("bear"),W("monkey")))+at(440,316,1,do21("carries",W("parrot"),W("lion"))),
scene21("island")+at(300,312,1,do21("washes",W("Ben"),W("dog"))),scene21("island")+at(300,312,1,do21("pulls",W("dog"),W("Kim"))),scene21("island")+at(300,312,1,do21("catches",W("cat"),W("fish"))),
scene21("deck",{night:1})+at(300,170,1,map21("m2",3)),scene20("garden")+at(180,170,1,spy21("s",112,scene20("park")+at(300,316,1,do21("chases",W("monkey"),W("lion"))),1))+at(450,316,1,do21("hugs",W("bear"),W("cat"))),
scene20("garden")+at(120,300,1,ink21())+at(300,318,1,parr21({face:"o",hat:1}))+at(420,318,1,parr21({up:1}))+at(520,318,1,cat21({arm:"up"}))];
onload=()=>document.body.innerHTML=S.map(s=>'<svg viewBox="0 0 600 330">'+s+'</svg>').join('')</script>`);await p.waitForTimeout(900);await p.screenshot({path:'sheet.png',fullPage:true});await b.close()})()
