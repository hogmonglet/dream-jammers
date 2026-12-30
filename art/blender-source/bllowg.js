
// ================= LOW GRAVITY ROUND. The dream lets go: he jumps four meters and drifts down, and they stop running and start bounding =================
const LG={on:false,k:0,g:.29,zg:5.0,first:5,every:4,force:false,m:[],P:[],N:70,leaps:0,hits:0,air:0,lastR:0,t:0,hum:0,
 walk:{sq:.42,rest:[.50,1.15],vy:[3.9,5.6],max:7.2},run:{sq:.24,rest:[.16,.45],vy:[4.4,6.4],max:10.5},hit:1.45,dmg:.85};
const lgRound=n=>BLZ.on&&n>=LG.first&&(n-LG.first)%LG.every===0;
window.LGK=1;const lgK=()=>window.LGK;
Object.assign(SFXG,{lg_on:1.3,lg_off:1.6,lg_up:.9,lg_dn:1.0,lg_jump:.8});
SFX.lg_on=t=>{[0,7,14,21,26].forEach((n,i)=>{const f=220*Math.pow(2,n/12);tn('ui',t+i*.16,2.2,'sine',f,f*1.5,.13,true);tn('ui',t+i*.16,2.2,'triangle',f*1.006,f*1.5,.05,true)});nz('ui',t,1.8,'bandpass',200,2600,1.2,.16,true)};
SFX.lg_off=t=>{tn('ui',t,.9,'sine',520,48,.5,true);nz('ui',t+.55,.35,'lowpass',500,80,.8,.8);tn('ui',t+.55,.4,'sine',85,30,1.0,true)};
SFX.lg_up=t=>{tn('weapons',t,.42,'sine',R_(120,160),R_(330,430),.42);nz('weapons',t,.30,'bandpass',300,1300,1.4,.28)};
SFX.lg_dn=t=>{tn('weapons',t,.16,'sine',R_(105,130),42,.9);nz('weapons',t,.10,'lowpass',700,160,.9,.5)};
SFX.lg_jump=t=>tn('weapons',t,.5,'sine',200,520,.22);
if(BLZ.on){// where one of them is about to land, if that is near you
 const g=new THREE.RingGeometry(.90,1,40);g.rotateX(-Math.PI/2);const d=new THREE.CircleGeometry(1,28);d.rotateX(-Math.PI/2);
 for(let i=0;i<6;i++){const r=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xff3f8e,transparent:true,depthWrite:false})),s=new THREE.Mesh(d,new THREE.MeshBasicMaterial({color:0x05040c,transparent:true,depthWrite:false}));for(const m of[r,s]){m.visible=false;m.raycast=()=>{};m.renderOrder=2;scene.add(m)}LG.m.push({r,s,o:null})}
 // small loose things that lift off the street
 const sh=new THREE.IcosahedronGeometry(1,0),im=new THREE.InstancedMesh(sh,new THREE.MeshLambertMaterial({color:0xffffff}),LG.N),C=new THREE.Color(),pc=[0x6d718c,0x8a8fb0,0x55597a,0xb9a8e8,0x7fd8c8];for(let i=0;i<LG.N;i++){im.setColorAt(i,C.setHex(pc[i%5]));LG.P.push({x:(Math.random()-.5)*44,y:Math.random()*9,z:(Math.random()-.5)*44,v:.25+Math.random()*.7,s:.035+Math.random()*Math.random()*.16,r:Math.random()*6,w:(Math.random()-.5)*1.6,q:.5+Math.random()*.6})}im.frustumCulled=false;im.raycast=()=>{};im.visible=false;scene.add(im);LG.im=im}
function lgStart(){if(LG.on||!BLZ.on)return;LG.on=true;LG.t=0;LG.air=0;sfx('lg_on');skyWave();evtToast('LOW GRAVITY','THEY LEAP NOW. SO CAN YOU')}
function lgEnd(q){if(!LG.on)return;LG.on=false;if(!q)sfx('lg_off')}
function lgReset(){LG.on=false;LG.k=0;window.LGK=1;for(const q of LG.m){q.r.visible=q.s.visible=false;q.o=null}if(LG.im)LG.im.visible=false}
const lgLeaper=o=>!(o.fl||o.pt||o.vk==='rooted'||o.type==='tendril');
const _lgr=(a)=>a[0]+Math.random()*(a[1]-a[0]);
// one zombie's bound. Returns true while it is squatting or in the air (its feet are not doing the walking)
function lgStep(o,dt,t,sx,sz,dx,dz,d){const m=o.m;if(!LG.on&&!(o.lp&&o.lp.st==='air'))return false;if(!lgLeaper(o))return false;
 const L=o.lp||(o.lp={st:'rest',t:Math.random()*.7}),R=o.run?LG.run:LG.walk;
 if(L.st==='rest'){if(o.fy>0)return false;L.t-=dt;if(L.t>0||d<2.3||o.wind>0||o.rw>0||o.pinT>0||m.staggering||m.moveMul<.35||o.beam>.2||o.gum>.3||o.well>.1||S.dead)return false;L.st='sq';L.t=R.sq;L.T=R.sq;return true}
 if(L.st==='sq'){if(m.staggering||o.pinT>0||o.fy>0||o.beam>.4){L.st='rest';L.t=.3;return false}L.t-=dt;if(L.t>0)return true;
  // straight at you if it can see you, otherwise along the way round; never into a wall
  let vy=_lgr(R.vy),want=d<R.max+1.5&&o.nL!==false?Math.max(1.2,d-.55):R.max*(.7+.3*Math.random()),ux=sx,uz=sz;if(want<R.max+1&&d<R.max+1.5&&o.nL!==false){ux=dx/d;uz=dz/d}want=Math.min(want,R.max);while(want>1.6&&!navLOS(o.x,o.z,o.x+ux*want,o.z+uz*want))want*=.72;if(want<3)vy*=.72;
  const T=2*vy/LG.zg;L.st='air';L.vx=ux*want/T;L.vz=uz*want/T;L.T=T;L.a=0;L.tx=o.x+ux*want;L.tz=o.z+uz*want;L.hit=false;L.spin=(Math.random()-.5)*.5;o.fvy=vy;o.fy=Math.max(.02,o.fy||0);LG.leaps++;const D=Math.hypot(P.x-o.x,P.z-o.z);if(D<24)sfx('lg_up',clamp(1-D/24,.12,.8),0,.1);
  for(let i=0;i<5;i++){const a=Math.random()*6.283;ppEmit(o.x,tH(o.x,o.z)+.12,o.z,Math.cos(a)*1.6,.5+Math.random()*.6,Math.sin(a)*1.6,.62,.62,.74,.5)}return true}
 // in the air
 if(!(o.fy>0))return lgLand(o,L,R,d);
 L.a+=dt;o.x+=L.vx*dt;o.z+=L.vz*dt;
 if(!L.hit&&!S.dead&&!(o.cool>0)&&Math.hypot(P.x-o.x,P.z-o.z)<1.15&&Math.abs((P.y-P.gy)-o.fy)<1.25){L.hit=true;o.cool=1.4;m.startAttack(1.6);sfx('whoosh',.8);const h=S.hp;hitPlayer(o,-dx,-dz,LG.dmg);if(S.hp<h)LG.hits++;L.vx*=.25;L.vz*=.25}
 return true}
function lgLand(o,L,R,d){L.st='rest';L.t=_lgr(R.rest);const D=Math.hypot(P.x-o.x,P.z-o.z);if(D<26)sfx('lg_dn',clamp(1-D/26,.1,.75),0,.08);for(let i=0;i<8;i++){const a=i/8*6.283;ppEmit(o.x,tH(o.x,o.z)+.1,o.z,Math.cos(a)*2.4,.35,Math.sin(a)*2.4,.66,.66,.78,.42)}
 if(!L.hit&&!S.dead&&!(o.cool>0)&&D<LG.hit&&P.y-P.gy<1.1){o.cool=1.4;const h=S.hp;o.m.startAttack(1.8);hitPlayer(o,o.x-P.x,o.z-P.z,LG.dmg);if(S.hp<h)LG.hits++}return false}
// how it holds itself: folds down, stretches out with arms ahead, then feet forward for the landing
function lgPose(o,dt){const L=o.lp,G=o.m.group;if(!L){return}if(o.gs===undefined)o.gs=G.scale.y;const pt=o.m.parts,air=L.st==='air'&&o.fy>0,sq=L.st==='sq'?Math.sin(Math.min(1,(1-L.t/L.T)*1.25)*1.5708):L.st==='rest'&&L.landT>0?L.landT/.22:0;L.landT=air?.22:Math.max(0,(L.landT||0)-dt);
 G.scale.y=o.gs*(1-.24*sq+(air?.07*Math.max(0,1-L.a/.5):0));if(sq>0){G.rotation.x=.30*sq}
 if(air){const u=clamp(L.a/L.T,0,1),e=Math.min(1,L.a/.25);G.rotation.x=e*(.62-1.05*u);G.rotation.z=L.spin*Math.sin(u*Math.PI);const w=Math.sin(L.a*3.2)*.22;if(pt.legL)pt.legL.rotation.x=e*(.75*(1-u)-.85*u+w);if(pt.legR)pt.legR.rotation.x=e*(.25*(1-u)-1.05*u-w);G.updateMatrixWorld(true)}
 else if(sq<=0&&L.wasAir){G.rotation.x=0;G.rotation.z=0}else if(sq<=0&&G.rotation.x)G.rotation.x=0;L.wasAir=air||sq>0}
function lgUpdate(dt,t){if(!BLZ.on)return;LG.t+=dt;if(LG.on&&(S.dead&&LG.t>9e9||RND.phase==='fin'))lgEnd(true);const tgt=LG.on?1:0;LG.k+=(tgt-LG.k)*Math.min(1,dt*(LG.on?1.6:3.2));if(!LG.on&&LG.k<.004)LG.k=0;window.LGK=1-(1-LG.g)*LG.k;RAGDOLL.gravity=20*(1-.80*LG.k);RAGDOLL.airDrag=.5;
 let used=0;for(const o of ZS){const y=o.fy>0?o.fy:0;if(y>0&&!o.dead&&!o.fl&&!o.pt){o.hbY=1+tH(o.x,o.z)+y;o.hbA=true}else if(o.hbA){o.hbA=false;delete o.hbY}
  const L=o.lp;if(!L||L.st!=='air'||o.dead||o.gone||used>=LG.m.length)continue;if(Math.hypot(L.tx-P.x,L.tz-P.z)>2.6)continue;const q=LG.m[used++],u=clamp(L.a/L.T,0,1),gy=tH(L.tx,L.tz)+.05;q.s.visible=q.r.visible=true;q.s.position.set(L.tx,gy,L.tz);q.s.scale.setScalar(.25+.6*u);q.s.material.opacity=.20+.38*u;q.r.position.set(L.tx,gy+.012,L.tz);q.r.scale.setScalar(1.7-.75*u);q.r.material.opacity=.08+.75*u*u}
 for(let i=used;i<LG.m.length;i++)LG.m[i].r.visible=LG.m[i].s.visible=false;
 const im=LG.im;im.visible=LG.k>.01;if(im.visible){const M4=LG.M4||(LG.M4=new THREE.Matrix4()),Q=LG.Q||(LG.Q=new THREE.Quaternion()),E=LG.E||(LG.E=new THREE.Euler()),V=LG.V||(LG.V=new THREE.Vector3()),W=LG.W||(LG.W=new THREE.Vector3());for(let i=0;i<LG.N;i++){const q=LG.P[i];if(LG.on)q.y+=q.v*dt;else q.y=Math.max(0,q.y-dt*(3+q.v*9));q.r+=q.w*dt;if(q.y>9.5&&LG.on){q.y=0;q.x=(Math.random()-.5)*44;q.z=(Math.random()-.5)*44}let x=q.x-P.x,z=q.z-P.z;x=((x+22)%44+44)%44-22;z=((z+22)%44+44)%44-22;q.x=x+P.x;q.z=z+P.z;const s=q.s*LG.k*Math.min(1,q.y*1.5+.15)*Math.min(1,(9.5-q.y)*.8);V.set(q.x+Math.sin(t*.5+i)*.2,tH(q.x,q.z)+q.y,q.z);Q.setFromEuler(E.set(q.r,q.r*.7,i));M4.compose(V,Q,W.set(Math.max(.0001,s),Math.max(.0001,s*q.q),Math.max(.0001,s)));im.setMatrixAt(i,M4)}im.instanceMatrix.needsUpdate=true}
 // the light goes a little violet while it lasts
 if(LG.k>0&&!(EVT.kind==='storm'&&EVT.ease>.02)){EVT.amb.color.setHex(0x8a6bff);EVT.amb.intensity=.30*LG.k}}
