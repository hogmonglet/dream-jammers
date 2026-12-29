window.SIM=()=>{const E=window.__t,o={};STEP(5);E("GT.damage=0;RND.phase='active';RND.spawned=99;S.zTotal=9;S.zLeft=9;P.x=0;P.z=5;P.yaw=0;P.pitch=0;ownAdd(15);S.w=15;WS[15].mag=5;WS[15].reserve=3;window.EVS=[];0");STEP(60);
const ev=()=>E("(()=>{const h=CHM[15].creep;if(h)EVS.push(...h.ev)})();0"),W=[];o.vis=E("CHM[15].g.visible");
E("for(let i=0;i<4;i++){spawnZombie();const r=ZS[ZS.length-1];r.sp=null;r.base=0;r.x=P.x+.55+i*.02;r.z=P.z-3-i*1.6;}0");STEP(8);
o.aim=E("(()=>{cam.updateMatrixWorld();const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion);ZS.forEach((r,i)=>{const z=P.z-3-i*1.6,k=(z-cam.position.z)/d.z;r.x=cam.position.x+d.x*k;r.z=z});return 1})()");STEP(1);
const lim=()=>E("ZS.map(r=>r.dead?'dead':Object.entries(r.m.hp).filter(e=>e[1]<=0).map(e=>e[0]).join('+')||'whole')");
E("fireWeapon();0");let mx=0,tr=0,bn=0;for(let k=0;k<70;k++){STEP(1);ev();tr=Math.max(tr,E("CRT.l.filter(t=>t.m.visible).length"));bn=Math.max(bn,E("Math.max(0,...PRJ.map(p=>p.bn||0))"))}o.sawed=lim();o.trails=tr;o.bounce1=bn;
E("P.yaw=.55;P.pitch=.03;0");for(let i=0;i<4;i++){E("fireWeapon();0");for(let k=0;k<50;k++){STEP(1);ev();bn=Math.max(bn,E("Math.max(0,...PRJ.map(p=>p.bn||0))"))}}o.bounce=bn;o.mag=E("WS[15].mag");for(let k=0;k<160;k++){STEP(1);ev()}o.reload=E("[WS[15].mag,WS[15].reserve,PRJ.length,CRT.l.filter(t=>t.m.visible).length,+CHM[15].creep.o.toFixed(2),CHM[15].creep.lit>.9]");o.ev=E("EVS.join()");
E("INF.lvl[15]=1;WS[15].mag=5;0");STEP(50);E("fireWeapon();0");o.dbl=E("PRJ.length");E("INF.lvl[15]=0;0");o.verb=E("VERB.creepdish");return o}
