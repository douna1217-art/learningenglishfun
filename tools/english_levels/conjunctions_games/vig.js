// every scene once, big enough to check
const { chromium } = require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:1000}});await p.goto('file://'+__dirname+'/games.html?test=fast');await p.waitForTimeout(800);
const n=await p.evaluate(()=>window.__v9());await p.waitForTimeout(1300);await p.screenshot({path:'vig.png'});console.log(n);await b.close();})()
