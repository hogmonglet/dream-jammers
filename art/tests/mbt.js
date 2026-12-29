window.SIM=()=>{const E=window.__t,o={};STEP(5);E("GT.damage=0;RND.phase='active';RND.spawned=99;S.zTotal=9;S.zLeft=9;P.x=0;P.z=5;P.yaw=0;P.pitch=0;if(!S.ownL.includes(2))ownAdd(2);S.w=2;WS[2].mag=6;WS[2].reserve=4;0");STEP(60);
const f=()=>E("CHM[2].mail?+CHM[2].mail.f.toFixed(2):null");o.flag=[f()];o.pump=[];
for(let i=0;i<6;i++){E("fireWeapon();0");let mx=0;for(let k=0;k<54;k++){STEP(1);mx=Math.max(mx,E("CHM[2].mail?CHM[2].mail.p:0"))}o.pump.push(+mx.toFixed(2));o.flag.push([E("WS[2].mag"),f()])}
let d=0,v=0;for(let k=0;k<200;k++){STEP(1);d=Math.max(d,E("CHM[2].mail?CHM[2].mail.d:0"));v=Math.max(v,E("CHM[2].mail?CHM[2].mail.sh.filter(s=>s.visible).length:0"))}o.reload={door:+d.toFixed(2),shells:v,mag:E("WS[2].mag"),res:E("WS[2].reserve"),flag:f(),doorEnd:E("CHM[2].mail?+CHM[2].mail.d.toFixed(3):0")};
E("WS[2].reserve=20;WS[2].mag=2;startReload();0");STEP(50);E("S.w=0;S.reloadT=0;0");STEP(30);E("S.w=2;0");STEP(60);o.interrupt=[E("WS[2].mag"),f(),E("CHM[2].mail?+CHM[2].mail.d.toFixed(2):0")];
o.dmg=[1.6,3,6].map(z=>{let s=0;for(let r=0;r<8;r++){E("spawnZombie();window.r=ZS[ZS.length-1];r.sp=null;r.base=0;r.x=0;r.z=P.z-"+z+";r.m.scaleHp(50);WS[2].mag=6;0");STEP(6);const a=E("r.m.hp.torso+r.m.hp.head");E("P.yaw=0;RND.cd=0;r.x=.55;0");STEP(1);E("fireWeapon();0");STEP(3);s+=a-E("r.m.hp.torso+r.m.hp.head");E("r.m.dispose();ZS.pop();0");STEP(50)}return Math.round(s/8)});
return o}
