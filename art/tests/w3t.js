window.SIM=()=>{const E=window.__t,o={};STEP(5);E("GT.damage=0;RND.phase='active';RND.spawned=99;S.zTotal=99;S.zLeft=99;S.round=5;ownAdd(8);ownAdd(10);ownAdd(7);0");STEP(60);
E("window.aim=y=>{const t=r.m.group.getWorldPosition(new THREE.Vector3());t.y+=y;if(y>1.5)headAt(r,t);cam.updateMatrixWorld();const v=t.sub(cam.position).normalize(),d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),A=q=>Math.atan2(-q.x,-q.z);P.yaw+=(A(v)-A(d))*.6;P.pitch+=(Math.asin(v.y)-Math.asin(d.y))*.6};window.sf=[];const s0=sfx;sfx=(n,...a)=>{sf.push(n);return s0(n,...a)};0");
const clr=()=>E("for(const z of ZS)z.m.dispose&&z.m.dispose();ZS.length=0;0"),sp=(x,z,hp)=>E("{spawnZombie();window.q=ZS[ZS.length-1];q.sp=null;q.base=0;q.x="+x+";q.z="+z+";q.m.scaleHp("+hp+")}0"),home=(w)=>E("P.x=0;P.z=12;P.pvx=P.pvz=0;P.kick=0;P.yaw=0;P.pitch=0;S.w="+w+";WS["+w+"].mag=WS["+w+"].magMax;WS["+w+"].reserve=WS["+w+"].reserveMax;RND.cd=0;S.reloadT=0;0"),
aim=(y,n)=>{for(let i=0;i<(n||12);i++){E("aim("+y+");0");STEP(1)}},hp="(()=>ZS.map(z=>z.dead?'x':Math.round(Object.values(z.m.hp).reduce((a,b)=>a+Math.max(0,b),0))).join())()";
o.names=[7,8,10].map(w=>E("WS["+w+"].name")).join();
// cue: headshot banks once; upgraded banks more
clr();home(8);sp(0,4,1);E("window.r=q;0");sp(2,1,1);sp(-2,-1,1);sp(1,-4,1);STEP(5);aim(2);o.b0=E(hp);E("fireWeapon();0");STEP(60);o.b1=E(hp);o.bank=E("[CUM.hits,CUM.bank]");
clr();home(8);E("INF.lvl[8]=1;0");o.up8=E("curW().name");sp(0,4,1);E("window.r=q;0");sp(2,1,1);sp(-2,-1,1);sp(1,-4,1);STEP(5);aim(1.1);E("CUM.bank=0;fireWeapon();0");STEP(70);o.b2=E(hp)+' banks '+E("CUM.bank");E("INF.lvl[8]=0;0");
const ttk=(w,d,y,hot)=>{const R=[];for(let k=0;k<4;k++){clr();home(w);sp(0,12-d,1);E("window.r=q;0");STEP(5);aim(y);if(w===10)E("TTM.h="+(hot?1:0)+";TTM.hot=true;0");let f=0,t=0;for(;t<360&&!E("r.dead");t++){E("aim("+y+");0");if(E("RND.cd<=0&&!(S.reloadT>0)")){f++;E("fireWeapon();0")}STEP(1)}R.push(f+'/'+(t/30).toFixed(1));STEP(6)}return R.join(' ')};
o.cue=ttk(8,14,1.1);o.cueH=ttk(8,14,2);for(const d of[4,9]){o['tst'+d]=ttk(10,d,1.1,0);o['tstHot'+d]=ttk(10,d,1.1,1);o['shotgun'+d]=ttk(2,d,1.1)}for(const d of[6,14]){o['gum'+d]=ttk(7,d,1.1);o['typ'+d]=ttk(9,d,1.1);o['pistol'+d]=ttk(0,d,1.1)}
// toaster heat timing
clr();home(10);E("TTM.h=0;TTM.hot=false;sf.length=0;0");let k=0;for(;k<120&&!E("TTM.hot");k++)STEP(1);o.heat=(k/30).toFixed(2)+'s '+E("sf.join()");E("fireWeapon();0");const L=[];for(let i=0;i<70;i++){if(E("RND.cd<=0&&!(S.reloadT>0)")){L.push(E("(WS[10].mag+':'+TTM.h.toFixed(2))"));if(L.length<5)E("fireWeapon();0")}STEP(1)}o.cyc=L.slice(0,8).join(' ');
// gum slow
clr();home(7);sp(0,2,60);E("window.r=q;r.base=1.5;0");STEP(5);aim(1.1);for(let i=0;i<40;i++){E("aim(1.1);if(RND.cd<=0)fireWeapon();0");STEP(1)}o.gum=E("[r.gum.toFixed(1),gumMul(r).toFixed(2),GUM.L.length,GUM.B.filter(b=>b.zo).length]");STEP(150);o.gumOff=E("(r.gum||0).toFixed(1)");
E("INF.lvl[10]=1;0");clr();home(10);sp(0,7,1);E("window.r=q;0");sp(1,7,1);STEP(4);aim(1.1);E("TTM.h=1;0");o.c0=E(hp);E("fireWeapon();0");STEP(12);o.c1=E(hp);STEP(90);o.c2=E(hp);E("INF.lvl[10]=0;0");
for(const w of[7,8,10]){home(w);E("WS["+w+"].mag=1;WS["+w+"].reserve=3;sf.length=0;startReload();0");STEP(90);o['rel'+w]=E("WS["+w+"].mag+'/'+WS["+w+"].reserve+' '+[...new Set(sf)].join()")}
E("restart();0");STEP(5);o.rst=E("[7,8,10].map(w=>WS[w].mag+'/'+WS[w].reserve).join()");return o}
