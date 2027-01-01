const{chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:480,height:270}});
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({path:'/home/claude/w/vendor/node_modules/three/build/three.min.js',contentType:'application/javascript'});if(u.startsWith('http'))return r.abort();r.continue()});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///home/claude/branch/branch22.html');await p.waitForTimeout(4000);
console.log(JSON.stringify(await p.evaluate(require('fs').readFileSync(process.argv[2],'utf8')),null,0));await b.close()})()
