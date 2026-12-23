const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1980,height:1300}});p.on('pageerror',e=>console.log(e.message));
const js='function gAt(x,y,s,h){return `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`}function tt9(t,x,y,s,c,w){return `<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${s}" font-weight="${w||700}" fill="${c}">${t}</text>`}'+(f=>f.slice(f.indexOf('  function umb9')).split('\n')[0]+'\n'+f.slice(f.indexOf('  function icecream9')).split('\n')[0]+'\n')(fs.readFileSync('../cjg/art9.js','utf8'))+['../mp/post.js','../cn/herd.js','../cr/mirror.js','../cp/camp.js','../fc/circus.js','../wm/wish.js','../mp/map.js','../tb/bike.js','../sg/snow.js','mask.js'].map(f=>fs.readFileSync(f)).join('');
await p.setContent('<style>body{margin:0;align-content:flex-start;display:flex;flex-wrap:wrap;gap:6px}body>svg{width:488px}'+['../cr/mirror.css','../cp/camp.css','../fc/circus.css','../wm/wish.css','../mp/map.css','../tb/bike.css','../sg/snow.css','mask.css'].map(f=>fs.readFileSync(f)).join('')+'</style><script>'+js+`
var at=gAt,G=296,L=["had","made","said","did","saw","took","ate","went"],S=[
ball25()+at(170,G,1.25,guest25())+at(420,G,1.25,guest25({feet:"four",arm:"up"})),
ball25({day:1})+at(150,G,1.25,guest25({word:"went"}))+at(330,250,1,name25("go"))+at(450,250,1,name25("make"))+at(560,250,1,name25("say")),
ball25()+at(150,G,1.3,coat25("lion","dog"))+at(420,G,1.2,coat25("Kim","parrot",{open:1})),
ball25()+at(110,G,1.2,verb25("go","day"))+at(290,G,1.2,verb25("went","past"))+at(480,G,1.2,verb25("took","past")),
zoo25({lion:1})+at(230,G,1.2,look25("Ben")),moon25()+at(300,G,1.2,go25("bear",{still:1})),
studio25()+at(330,G,1.3,pho25("monkey","dog")),scene20("kitchen")+at(260,G,1.3,mak25("Mia","cake")),
scene20("kitchen")+at(170,G,1.2,mak25("dog","mask"))+at(440,G,1.2,mak25("bear","pie")),
scene20("beach")+at(180,G,1.2,mak25("Kim","sand"))+at(460,G,1.2,go25("monkey",{still:1,bag:1})),
run25()+at(300,G,1.3,go25("bear",{still:1}))+at(100,60,1,cape25("went","#7A4FD0","#43208A"))+at(520,60,1,cape25("goes","#F5A623","#8A5A08")),
ball25()+at(110,G,1.2,say25("duck","Quack!"))+at(330,G,1.2,jug25("frog"))+at(500,G,1.2,dance25("bear")),
scene20("garden",{night:1})+at(200,G,1.2,scope25("cat"))+at(460,G,1.2,hold25("lion","bal")),
ball25()+at(100,G,1.2,eat25("bear","pizza"))+at(250,G,1.2,eat25("duck","corn"))+at(390,G,1.2,eat25("monkey","banana"))+at(520,G,1.2,eat25("Ben","apple")),
'<rect width="600" height="330" fill="#DDF1FF"/>'+at(170,130,1,photo25("p1",scene20("beach")+at(300,G,1.5,bath25("dog")),"The dog took a bath."))+[0,1,2].map(i=>at(380+i*95,20,.8,pot25(["went","saw","said"][i],["#F2558A","#4FA3F0","#5CC48A"][i],["#8E1F4B","#1D4F8F","#1F7A4B"][i]))).join("")+at(420,240,1,bat25())+at(520,180,1,sweets25()),
tv25(ball25()+at(300,G,1.2,guest25({feet:"four"})),"YESTERDAY 7:15"),
["pizza","cake","banana","corn","pie"].map((k,i)=>at(70+i*118,300,.9,big25(k))).join("")+at(80,90,1.2,hold25("cat","umb"))+at(220,110,1,food25("cake"))+at(300,110,1,food25("icecream"))+at(400,110,1,rock25())];
onload=()=>document.body.innerHTML=S.map(s=>'<svg viewBox="0 0 600 330">'+s+'</svg>').join('')</script>`);await p.waitForTimeout(1100);await p.screenshot({path:'sheet.png',fullPage:true});await b.close()})()
