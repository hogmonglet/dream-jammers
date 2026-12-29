const { chromium } = require('playwright');
(async()=>{
 const file=process.argv[2]; const steps=JSON.parse(process.argv[3]);   // [{eval, wait, shot}]
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:+(process.argv[4]||1280),height:+(process.argv[5]||720)}});
 const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,500)));
 await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({path:'/home/claude/w/vendor/node_modules/three/build/three.min.js',contentType:'application/javascript'});if(u.startsWith('http'))return r.abort();r.continue()});
 await p.goto('file://'+file); await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__t=c=>eval(c)});
 for(const s of steps){ if(s.eval){const r=await p.evaluate(s.eval);if(r!==undefined)console.log('->',JSON.stringify(r))} if(s.wait)await p.waitForTimeout(s.wait); if(s.shot)await p.screenshot({path:s.shot}) }
 console.log('errors:',errs.slice(0,6)); await b.close();
})();
