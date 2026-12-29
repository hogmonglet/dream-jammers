window.SIM=()=>{const E=window.__t,o={};STEP(5);E("GT.damage=0;RND.phase='active';RND.spawned=99;S.zTotal=99;S.zLeft=99;S.round=5;0");STEP(60);
E("window.sf=[];const s0=sfx;sfx=(n,...a)=>{sf.push(n);return s0(n,...a)};0");
const clr=()=>E("for(const z of ZS)z.m.dispose&&z.m.dispose();ZS.length=0;0"),sp=(x,z,hp)=>E("{spawnZombie();window.q=ZS[ZS.length-1];q.sp=null;q.base=0;q.x="+x+";q.z="+z+";q.m.scaleHp("+(hp||1)+")}0"),st="slB().map(b=>b.f.toFixed(1)).join()";
clr();E("P.x=0;P.z=12;P.yaw=0;P.pitch=0;0");
E("window.B3=slB().length;0");
E("P.mCd=0;meleeAttack();0");STEP(20);o.whiff=E(st);
sp(0,10,30);E("window.r=q;0");sp(1.6,9.6,30);sp(-2,8.6,30);sp(.5,13.4,30);sp(0,4,30);STEP(3);o.pos0=E("ZS.map(z=>z.x.toFixed(1)+' '+z.z.toFixed(1)).join('|')");
o.seq=[];for(let i=0;i<4;i++){E("r.x=0;r.z=10;r.kx=r.kz=0;P.mCd=0;meleeAttack();0");STEP(20);o.seq.push(E(st)+' b'+E("SLP.blasts"))}
STEP(20);o.pos1=E("ZS.map(z=>z.x.toFixed(1)+' '+z.z.toFixed(1)).join('|')");o.fill=[];for(let i=0;i<5;i++){STEP(24);o.fill.push(E(st))}o.sf=E("sf.join()").slice(0,700);
const ttk=hp=>{clr();E("slReset();P.x=0;P.z=12;0");sp(0,10,hp);E("window.r=q;0");let n=0;while(!E("r.dead")&&n<20){E("r.x=0;r.z=10;r.kx=r.kz=0;P.mCd=0;meleeAttack();0");STEP(20);n++}return n};o.hits1=ttk(1);
clr();sp(0,10,1);E("for(const b of slB())b.f=b.to=0;P.mCd=0;meleeAttack();0");STEP(30);o.killBlast=E("ZS[0]?ZS[0].dead:'gone'");
E("S.w=2;S.reloadT=0;P.mCd=0;meleeAttack();restart();0");STEP(20);o.rst=E(st);return o}
