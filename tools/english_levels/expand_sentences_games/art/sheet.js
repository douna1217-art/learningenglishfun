const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:1300}});p.on('pageerror',e=>console.log(e.message));
const js='function gAt(x,y,s,h){return `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`}function tt9(t,x,y,s,c,w){return `<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${s}" font-weight="${w||700}" fill="${c}">${t}</text>`}'+['../cn/herd.js','../cr/mirror.js','../cp/camp.js','../fc/circus.js','wish.js'].map(f=>fs.readFileSync(f)).join('');
await p.setContent('<style>body{margin:0;align-content:flex-start;display:flex;flex-wrap:wrap;gap:6px}body>svg{width:490px}'+['../cr/mirror.css','../cp/camp.css','../fc/circus.css','wish.css'].map(f=>fs.readFileSync(f)).join('')+'</style><script>'+js+`
var at=gAt,S=[
scene20("garden")+[{},{c:"B"},{c:"K"},{c:"P"},{fluffy:1},{stripes:1},{spots:1},{mud:1}].map((o,i)=>at(42+i*74,318,1,pup20(o))).join(""),
scene20("party")+at(120,318,1,mach20("m"))+at(300,318,1,wbox20("b",{paw:1}))+at(420,318,1,drag20({arm:"wave"}))+at(530,318,.6,drag20({fire:1})),
scene20("party",{night:1})+at(80,300,1.2,frog20())+at(190,300,1,frog20({arm:"up",hat:1}))+at(320,310,1.3,drag20({fire:1,hat:1}))+at(500,310,1,cake20(1)),
scene20("pond")+at(330,276,1,frog20({arm:"up"})),scene20("pond",{night:1})+at(300,296,1,pup20({c:"B",stripes:1})),
scene20("park")+at(330,310,1,pup20({c:"Y",fluffy:1})),scene20("park",{night:1}),scene20("beach")+at(330,310,1,pup20({c:"U",spots:1})),scene20("beach",{night:1}),
scene20("kitchen")+at(300,310,1,cake20(0)),scene20("bed",{night:1})+at(450,264,1,who17("Ben",{}))+at(470,300,1,bedF20())+at(448,226,.9,book20()),scene20("bed"),
scene20("garden")+word20("w1","The",70,120)+word20("w2","green",170,120,{k:"kind"})+word20("w3","frog",290,120)+word20("w4","jumps",410,120,{face:"o"})+bub20("u","striped",80,240,52,24)+at(300,320,1,door20("d",110,150,"Where?","where"))+cream20("c",470,250,120)+at(420,310,1,moon20())+at(490,300,1,pin20())+at(550,300,1,brush20())+poof20(200,250,.8)];
onload=()=>document.body.innerHTML=S.map(s=>'<svg viewBox="0 0 600 330">'+s+'</svg>').join('')</script>`);await p.waitForTimeout(420);await p.screenshot({path:'sheet.png',fullPage:true});await b.close()})()
