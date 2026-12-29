window.SIM=()=>{const E=window.__t,o={};STEP(5);E("GT.damage=0;RND.phase='active';RND.spawned=99;S.zTotal=9;S.zLeft=9;P.x=0;P.z=5;P.yaw=0;P.pitch=0;ownAdd(16);S.w=16;WS[16].mag=36;WS[16].reserve=20;window.EVS=[];0");STEP(60);
const ev=()=>E("EVS.push(...CHM[16].kx.ev);0"),aim="(()=>{cam.updateMatrixWorld();const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),k=(1.5-cam.position.z)/d.z;r.x=cam.position.x+d.x*k;r.z=1.5})();0";
E("spawnZombie();window.r=ZS[ZS.length-1];r.sp=null;r.base=0;r.m.scaleHp(300);0");E(aim);STEP(3);o.kind=E("curW().id+' '+curW().name");
E("mouseDown=true;0");const seq=[];let mb=0,cl=0;for(let i=0;i<150;i++){E(aim);STEP(1);ev();const m=E("WS[16].mag");if(seq[seq.length-1]!==m)seq.push(m);mb=Math.max(mb,E("CHM[16].kx.bl.length"));cl=Math.max(cl,E("KX.C.length"))}o.seq=seq.join();o.bul=mb;o.cloud=cl;E("mouseDown=false;0");
STEP(20);E("WS[16].mag=1;RND.cd=0;S.reloadT=0;fireWeapon();0");STEP(10);o.last=E("[WS[16].mag,KX.q]");E("startReload();0");for(let i=0;i<80;i++){STEP(1);ev()}o.rel=E("[WS[16].mag,WS[16].reserve]");o.ev=E("EVS.join()");
E("RND.cd=0;WS[16].mag=30;fireWeapon();S.w=11;0");STEP(5);o.swap=E("[WS[16].mag,KX.q]");
// cloud damage to bystander
E("S.w=16;for(const z of ZS)z.m.dispose();ZS.length=0;KX.C.length=0;spawnZombie();window.a=ZS[0];spawnZombie();window.b=ZS[1];for(const z of[a,b]){z.sp=null;z.base=0;z.m.scaleHp(50)}a.x=0;a.z=0;b.x=1;b.z=0;const HP=z=>Object.values(z.m.hp).reduce((p,q)=>p+Math.max(0,q),0);window.HP=HP;window.h0=[HP(a),HP(b)];kxCloud(a);0");STEP(70);o.gas=E("[h0[0]-HP(a),h0[1]-HP(b),KX.C.length]");
E("INF.lvl[16]=1;0");o.up=E("WS[16].name");E("INF.lvl[16]=0;0");
// rail
E("ownAdd(5);S.w=5;CB.amt=CB.cap;0");STEP(20);E("mouseDown=true;0");STEP(15);o.half=[E("RAIL.charge.toFixed(2)"),E("CHM[5].rail.op.toFixed(2)")];STEP(40);o.full=[E("RAIL.charge"),E("CHM[5].rail.op.toFixed(2)")];const am=E("CB.amt");E("mouseDown=false;0");STEP(1);let mo=0;for(let i=0;i<20;i++){STEP(1);mo=Math.max(mo,E("CHM[5].rail.op"))}o.fired=[am-E("CB.amt"),+mo.toFixed(2)];o.mz=E("(()=>{const v=muzzleWorld(new THREE.Vector3());return [v.x,v.y,v.z].map(q=>+q.toFixed(2))})()");
E("restart();0");STEP(20);o.reset=E("[S.ownL.join(),POOLIDX.join(),KX.C.length]");return o}
