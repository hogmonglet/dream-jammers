const { chromium } = require('playwright');
// usage: node sim.cjs file.html script.js [jsonArgs] ; script is evaluated in page, must define window.SIM(args) returning JSON-able
(async()=>{const [,,file,script,args]=process.argv;const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1}});
 await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({path:'/home/claude/w/vendor/node_modules/three/build/three.min.js',contentType:'application/javascript'});if(u.startsWith('http'))return r.abort();r.continue()});
 await p.goto('file://'+file);await p.waitForTimeout(800);
 await p.evaluate(()=>{const E=c=>window.__t(c);E("renderer.render=function(){};drawHUD=drawFloats=drawMusicToast=drawDashHUD=drawColorTank=drawZoneHUD=drawReflexHUD=drawEvtHUD=drawWallHUD=drawSigHUD=drawGateHUD=drawHBHUD=function(){};window.__dt=1/30;clock.getDelta=function(){return window.__dt};hurt=hurt;0");window.STEP=n=>{for(let i=0;i<n;i++)window.__raf()}});
 await p.evaluate(require('fs').readFileSync(script,'utf8'));
 const t0=Date.now();const r=await p.evaluate(a=>window.SIM(a),args?JSON.parse(args):{});
 console.log(typeof r==='string'?r:JSON.stringify(r));console.log('wall',((Date.now()-t0)/1000).toFixed(1)+'s','errors',errs.slice(0,4));await b.close()})();
