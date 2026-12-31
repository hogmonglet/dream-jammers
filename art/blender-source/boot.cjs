const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,700)));p.on('console',m=>{if(m.type()==='error')console.log('C',m.text().slice(0,900))});
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({path:'/home/claude/w/vendor/node_modules/three/build/three.min.js',contentType:'application/javascript'});if(u.startsWith('http'))return r.abort();r.continue()});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);console.log(await p.evaluate(()=>typeof window.__t));await b.close()})()
