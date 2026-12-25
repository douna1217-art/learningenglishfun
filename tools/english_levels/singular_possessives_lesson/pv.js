// node pv.js out.png cols expr-file : draws expressions (one per line) as 600x330 pictures
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1980,height:1300}});p.on('pageerror',e=>console.log(e.message));
await p.goto('file://'+__dirname+'/scan.html');const L=fs.readFileSync(process.argv[4],'utf8').split('\n').filter(x=>x.trim());const c=+process.argv[3],w=Math.floor(1980/c)-6;
const H=await p.evaluate(S=>S.map(c=>{try{return window.__ev(c)}catch(e){return '<text y="60" font-size="20">'+e.message+'</text>'}}),L);
await p.evaluate(([H,w])=>{document.body.innerHTML='<div id="stage" style="display:flex;flex-wrap:wrap;gap:6px;width:1980px;max-width:none;background:#fff">'+H.map(h=>`<svg style="width:${w}px;height:${w*.55}px;max-height:none" viewBox="0 0 600 330">`+h+'</svg>').join('')+'</div>'},[H,w]);await p.waitForTimeout(900);await p.screenshot({path:process.argv[2],fullPage:true});await b.close()})()
