const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1980,height:1300}});p.on('pageerror',e=>console.log(e.message));
const js='function gAt(x,y,s,h){return `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`}function tt9(t,x,y,s,c,w){return `<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${s}" font-weight="${w||700}" fill="${c}">${t}</text>`}'+['../cn/herd.js','../cr/mirror.js','../cp/camp.js','../fc/circus.js','../wm/wish.js','../mp/map.js','../tb/bike.js','snow.js'].map(f=>fs.readFileSync(f)).join('');
await p.setContent('<style>body{margin:0;align-content:flex-start;display:flex;flex-wrap:wrap;gap:6px}body>svg{width:488px}'+['../cr/mirror.css','../cp/camp.css','../fc/circus.css','../wm/wish.css','../mp/map.css','../tb/bike.css','snow.css'].map(f=>fs.readFileSync(f)).join('')+'</style><script>'+js+`
var at=gAt,n={night:1},G=296,S=[
snow23(n)+at(150,G,1.2,sit23("cat","drum"))+at(420,G,1.2,sit23(["bird","bird"],"fence")),
snow23(n)+at(150,G,1.2,sit23("lion","log"))+at(420,G,1.2,sit23(["bear","bear"],"bench")),
snow23(n)+at(150,G,1.1,give23("Kim","dog","cookie"))+at(440,G,1.1,give23("Ben","Mia","scarf")),
snow23(n)+at(130,G,1.2,hid23("monkey","bed"))+at(320,G,1.2,hid23(["crab","crab"],"pot"))+at(490,G,1.1,hid23("Mia","tree")),
snow23(n)+at(300,G,1.3,meet23("Ben","frog")),snow23(n)+at(270,G,1.2,meet23("Kim",["crab","crab"])),
snow23(n)+at(130,G,1.2,find23("dog","bone"))+at(330,G,1.2,find23("Mia","key"))+at(500,G,1.2,find23("bear","boots")),
snow23(n)+at(170,G,1.1,tell23("bear",["cat","Kim"],"story"))+at(470,G,1.1,tell23("parrot",["Ben"],"joke")),
snow23(n)+at(300,G,1.2,ride23("Ben","bike",{still:1}))+at(110,G,1.1,ride23("Kim","scooter",{still:1}))+at(490,G,1,ride23("bear","fish",{still:1})),
snow23()+at(150,G,1.2,ride23(["Kim","Ben"],"sled",{still:1}))+at(430,G,1.2,ride23("duck","sled",{still:1})),
snow23(n)+at(120,G,1.2,write23("Mia","card"))+at(300,G,1.2,write23("monkey","letter"))+at(480,G,1.2,ride23("monkey","letter",{still:1})),
snow23({lake:1})+at(90,300,1,bucket23("tell"))+at(230,250,1,wfish23("told"))+at(400,250,1,wfish23("found","#FFB38A","#A8480A"))+at(300,300,1,wfish23("sat","#B8E08A","#3E7A1C")),
'<rect width="600" height="330" fill="#DDF1FF"/>'+at(300,322,1.08,globe23("gg",snow23(n)+at(300,G,1.5,ride23("Kim","sled",{still:1})))),
snow23({grass:1})+at(120,G,1.2,man23({melt:1}))+at(300,G,1.2,man23())+word23("w1",["s","i","t"],120,60,{k:"day"})+word23("w2",["s","a","t"],300,60,{k:"night"})+word23("w3",["r","","de"],470,150,{gap:1}),
snow23(n)+at(90,G,1.2,shad23(sled23([duck18()+at(0,-96,1,ears23())])))+at(300,G,1.2,who22("Kim")("out","")+ice23("i1",130,136))+[["wrote",380],["told",470],["rides",555]].map(a=>at(a[1],0,1,icic23(a[0]))).join(""),
snow23()+at(120,G,1.3,sit23("bear","cake"))+at(300,G,1.2,sit23("cat","ball"))+[0,1,2,3].map(i=>print23(380+i*48,300-(i%2)*18,1)).join("")+at(420,240,1.1,boots23())+at(520,240,1.2,hid23("frog","box"))];
onload=()=>document.body.innerHTML=S.map(s=>'<svg viewBox="0 0 600 330">'+s+'</svg>').join('')</script>`);await p.waitForTimeout(1100);await p.screenshot({path:'sheet.png',fullPage:true});await b.close()})()
