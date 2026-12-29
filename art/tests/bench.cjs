const { chromium } = require('playwright');
(async()=>{
 const file=process.argv[2], extra=process.argv[3]||'0';
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1280,height:720}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({path:'/home/claude/w/vendor/node_modules/three/build/three.min.js',contentType:'application/javascript'});if(u.startsWith('http'))return r.abort();r.continue()});
 await p.goto('file://'+file);await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__t=c=>eval(c)});
 await p.evaluate(()=>{__t("RND.phase='intermission';RND.t=9999;for(let i=0;i<14;i++){spawnZombie();const z=ZS[ZS.length-1];z.base=.15;z.x=(i%7-3)*2.2;z.z=-2-Math.floor(i/7)*2.5;z.m.group.position.set(z.x,0,z.z)};P.x=0;P.z=6;P.yaw=0;P.pitch=.1;0")});
 await p.evaluate(extra);
 await p.waitForTimeout(2500);
 const fps=await p.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now();function f(){n++;if(performance.now()-t0>7000)res(n/((performance.now()-t0)/1000));else requestAnimationFrame(f)}requestAnimationFrame(f)}));
 const inf=await p.evaluate(()=>__t("(()=>{renderer.info.reset();return 0})()")).then(()=>p.waitForTimeout(900)).then(()=>p.evaluate(()=>__t("(()=>{const r=renderer.info.render;return[r.calls,r.triangles]})()")));console.log(file.split('/').pop(),extra.slice(0,40),'fps',fps.toFixed(1),'calls,tris',inf.join(),errs.slice(0,2));
 await b.close();})();
