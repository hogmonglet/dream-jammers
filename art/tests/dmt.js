window.SIM=()=>{const E=window.__t,o={};STEP(5);E("RND.phase='active';RND.spawned=99;S.zTotal=99;S.zLeft=99;S.round=5;P.x=0;P.z=8;P.yaw=0;P.pitch=0;S.hp=200;0");STEP(60);
E("for(const z of ZS)z.m.dispose&&z.m.dispose();ZS.length=0;"+[[-.6,6.4],[1.4,6.8],[-1.5,7.6],[.4,9.6],[4,4],[-4.5,11]].map(([x,z])=>"{spawnZombie();const r=ZS[ZS.length-1];r.sp=null;r.base=1.8;r.x="+x+";r.z="+z+";r.m.scaleHp(3)}").join('')+"spawnFloater();ZS[ZS.length-1].sp=null;ZS[ZS.length-1].x=6;ZS[ZS.length-1].z=3;0");
E("dmTry();0");o.log=[];const st=()=>E("'r '+DOM.r.toFixed(1)+' t '+DOM.t.toFixed(1)+' on '+DOM.on+' | d '+ZS.map(z=>z.dead?'x':Math.hypot(z.x-P.x,z.z-P.z).toFixed(1)+(z.fy>0?'^'+z.fy.toFixed(1):'')).join(' ')+' hp '+Math.round(S.hp)");
for(const n of[12,10,10,10,60,60,60]){STEP(n);o.log.push(st())}STEP(15);for(let i=0;i<9;i++){STEP(5);o.log.push(st())}STEP(40);o.log.push(st());o.maxUp=0;
// walk out and see they get round it
E("DOM.cdT=0;S.hp=200;TOSS.a=-1;dmTry();0");STEP(60);E("P.z+=7;0");for(let i=0;i<4;i++){STEP(40);o.log.push('out '+st())}
E("restart();0");STEP(5);o.rst=E("DOM.on+' '+DOM.cdT+' '+TKH.swell+' '+TOSS.a");return o}
