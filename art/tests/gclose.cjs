const { chromium } = require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:540}});const E=[];p.on('pageerror',e=>E.push(e.stack.slice(0,300)));
 await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1}});
 await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({path:'/home/claude/w/vendor/node_modules/three/build/three.min.js',contentType:'application/javascript'});if(u.startsWith('http'))return r.abort();r.continue()});
 await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);
 await p.evaluate(()=>{const E=window.__t;E("window.__dt=1/30;clock.getDelta=()=>window.__dt;window.RR=renderer.render;renderer.render=function(){};0");window.STEP=n=>{for(let i=0;i<n;i++)window.__raf()}});
 await p.evaluate(fs.readFileSync(process.argv[4],'utf8'));const out=process.argv[3],n=+process.argv[5];fs.mkdirSync(out,{recursive:true});
 await p.evaluate(()=>window.__t("window.FC=new THREE.PerspectiveCamera(52,16/9,.05,600);renderer.render=function(s,c){if(c===cam){const y=P.yaw,fx=-Math.sin(y),fz=-Math.cos(y),rx=-fz,rz=fx,o=window.FO||[1.05,1.72,-1.15,.18];FC.position.set(P.x+rx*o[0]+fx*o[2],(P.y||0)+o[1],P.z+rz*o[0]+fz*o[2]);FC.lookAt(P.x+rx*o[3]+fx*6,(P.y||0)+1.05+Math.sin(P.pitch)*2,P.z+rz*o[3]+fz*6);FC.updateMatrixWorld();return window.RR.call(renderer,s,FC)}return window.RR.call(renderer,s,c)};0"));
 for(let i=0;i<n;i++){await p.evaluate(i=>window.GFR(i),i);fs.writeFileSync(out+'/'+String(i).padStart(4,'0')+'.jpg',await p.screenshot({type:'jpeg',quality:92}))}
 console.log('errors',E.slice(0,3));await b.close()})();
