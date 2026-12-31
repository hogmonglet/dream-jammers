
// ================= THE CAT'S SWORD AND MOVEMENT. V: his left paw goes over the shoulder, draws and cuts in one move. Three swings chain: down, back, and a full spin =================
const SWD={k:0,a:-1,out:0,q:false,hit:false,cool:0,win:0,put:-1,sy:0,combo:0,hits:0,R:3.1,
 K:[null,{d:.36,at:.125,cd:.30,dmg:1.35,cone:.30,r:3.1},{d:.34,at:.085,cd:.30,dmg:1.35,cone:.25,r:3.1},{d:.56,at:.17,cd:.62,dmg:2.0,cone:-2,r:3.5}],
 B:new THREE.Vector3(0,-1,0),w:0,T:[],m:null};
const catOn=()=>!!(BLZ.on&&CTH);
Object.assign(SFXG,{sw_draw:1.2,sw_swing:4.2,sw_spin:4.0,sw_hit:2.0,sw_put:1.1,ct_lick:.8,ct_yawn:.8});
SFX.sw_draw=t=>{nz('weapons',t,.09,'bandpass',900,2600,2.5,.5);tn('weapons',t,.05,'triangle',420,700,.25)};
SFX.sw_swing=t=>nz('weapons',t,.13,'bandpass',R_(620,820),R_(1900,2400),1.5,.34);
SFX.sw_spin=t=>{nz('weapons',t,.34,'bandpass',500,1700,1.3,.34);nz('weapons',t+.10,.22,'bandpass',1500,600,1.4,.24)};
SFX.sw_hit=t=>{const p=R_(.92,1.1);tn('weapons',t,.05,'sine',980*p,760*p,1);tn('weapons',t,.09,'triangle',430*p,300*p,.8);nz('weapons',t,.02,'bandpass',2400,1500,2,.9);tn('weapons',t,.12,'sine',160,60,.8)};
SFX.sw_put=t=>{nz('weapons',t,.12,'bandpass',2200,800,2.5,.4);tn('weapons',t+.12,.05,'triangle',520,380,.5)};
SFX.ct_lick=t=>nz('weapons',t,.10,'bandpass',1500,2600,3,.4);SFX.ct_yawn=t=>{tn('weapons',t,.6,'triangle',520,330,.18);nz('weapons',t,.6,'bandpass',900,500,1.5,.2)};
// hand path (x, height above hips, z) and which way the blade points, per swing. [time, x,y,z, bx,by,bz]
const SK=[null,
 [[0,-.34,.70,.12,.2,-.95,.2],[.055,-.30,.86,.10,.1,-.70,.7],[.09,-.40,.98,-.12,-.1,.55,.80],[.115,-.28,.80,-.46,-.1,.80,-.60],[.14,-.02,.42,-.60,.25,-.10,-.95],[.18,.22,.02,-.44,.75,-.60,-.25],[.36,.24,-.02,-.36,.80,-.52,.05]],
 [[0,.24,.02,-.42,.85,-.45,-.05],[.045,.24,.14,-.46,.90,-.10,-.35],[.085,-.02,.40,-.62,.05,.15,-1],[.12,-.46,.58,-.48,-.92,.25,-.30],[.17,-.74,.66,-.14,-.80,.45,.45],[.34,-.72,.60,-.10,-.70,.55,.45]],
 [[0,-.74,.50,.05,-.55,.30,.78],[.10,-.80,.34,.10,-.60,.05,.80],[.17,-.86,.26,-.16,-1,-.04,-.10],[.38,-.86,.24,-.16,-1,-.06,-.10],[.56,-.60,.28,-.38,-.35,.45,-.82]]];
const SG=[-.52,.26,-.40,-.25,.55,-.80];                                              // on guard between swings
function skAt(K,a,o){let i=0;while(i<K.length-2&&a>K[i+1][0])i++;const p=K[Math.max(0,i-1)],q=K[i],r=K[i+1],s=K[Math.min(K.length-1,i+2)],u=clamp((a-q[0])/(r[0]-q[0]),0,1);for(let k=1;k<7;k++)o[k-1]=.5*(2*q[k]+(r[k]-p[k])*u+(2*p[k]-5*q[k]+4*r[k]-s[k])*u*u+(3*q[k]-p[k]-3*r[k]+s[k])*u*u*u);return o}
const _sk=[0,0,0,0,0,0],_cat1=new THREE.Vector3(),_cat2=new THREE.Vector3(),_cat3=new THREE.Vector3(),_catm=new THREE.Matrix4(),_catq=new THREE.Quaternion(),_catr=new THREE.Quaternion();
function swGo(){const k=SWD.k%3+1;SWD.k=k;SWD.a=SWD.out>0?0:-.0001;SWD.first=!(SWD.out>0);SWD.a=0;SWD.hit=false;SWD.put=-1;SWD.q=false;SWD.cool=SWD.K[k].cd;P.mCd=SWD.K[k].cd;if(SWD.first)sfx('sw_draw');SWD.out=1.7;CTH.sword(true);sfx(k===3?'sw_spin':'sw_swing',0,0,.02);
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),v=k===3?2.2:3.6;if(P.y<=P.gy+.05){M.vx+=fx*v;M.vz+=fz*v}}
function swHit(){const D=SWD.K[SWD.k],fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let n=0;for(const o of ZS.slice()){if(o.dead||o.gone||o.sp&&o.sp.k&&!bhOut(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz)||.01;if(d>D.r+(o.pt?.6:0)||d>.9&&(dx*fx+dz*fz)/d<D.cone)continue;if(o.fl&&(o.cy||2.5)-(P.y||0)>3)continue;
  const dir=new THREE.Vector3(dx/d,0,dz/d),y=o.fl?(o.cy||2.5):1.0+tH(o.x,o.z)+Math.random()*.3;o.m.group.updateMatrixWorld(true);o.mh=(o.mh||0)+1;o.m.damage('torso',MEL.dmg*D.dmg*melR()*GT.dmgMul*OC.dmg(),new THREE.Vector3(o.x,y,o.z),dir,{carve:true,kind:'bullet',weapon:'melee'});n++;money(10,new THREE.Vector3(o.x,1.8,o.z));o.wind=0;o.m.cancelAttack&&o.m.cancelAttack();o.cool=Math.max(o.cool,1);
  if(!o.dead){if(SWD.k===3)launch(o,dir.x,dir.z,2.8,3.4);else{const s=SWD.k===1?1:-1;knock(o,new THREE.Vector3(dir.x*.8-dir.z*s*.6,0,dir.z*.8+dir.x*s*.6),7)}}
  for(let i=0;i<7;i++)flk(o.x,y,o.z,(Math.random()-.5)*4+dir.x*2,Math.random()*3,(Math.random()-.5)*4+dir.z*2,i%3?0xffffff:0xffe95c,.018+Math.random()*.018,.30,0)}
 tgtNear(P.x+fx*1.6,1.4+(P.y||0),P.z+fz*1.6,1.6,MEL.dmg*D.dmg*melR()*OC.dmg());SWD.hits+=n;if(n){sfx('sw_hit',0,0,.02);P.shake=Math.min(1,P.shake+(SWD.k===3?.42:.24)*GT.shake);S.hitT=.12}return n}
{const m0=meleeAttack;if(BLZ.on)meleeAttack=function(){if(!catOn())return m0();if(S.dead)return;if(MW.a>=0&&MW.a<.7)return;if(SWD.a>=0||P.mCd>0||SWD.cool>0){SWD.q=true;return}swGo()}}
// the arc the blade leaves behind
if(BLZ.on){const N=44,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*2*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(N*2*3),3));const ix=[];for(let i=0;i<N-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(ix);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;m.frustumCulled=false;m.raycast=()=>{};scene.add(m);SWD.m=m;SWD.N=N}
function swTrail(dt){const m=SWD.m;if(!m||!CTH&&!PSH&&!EGH)return;for(const q of SWD.T)q.t+=dt;while(SWD.T.length&&SWD.T[0].t>.13)SWD.T.shift();const D=SWD.K[SWD.k],on=SWD.a>=0&&SWD.a>(SWD.k===3?.08:.07)&&SWD.a<(SWD.k===3?.44:.21)||DSH.a>.07&&DSH.a<.34||PSH&&PSP.tr||EGH&&ENW.tr;
 if(on&&EGH){const g=EGH.wH;g.updateWorldMatrix(true,false);SWD.T.push({a:g.localToWorld(new THREE.Vector3(0,.02,-.61)),b:g.localToWorld(new THREE.Vector3(0,.0,-.36)),t:0});if(SWD.T.length>14)SWD.T.shift()}else if(on&&PSH){const b=PSH.sp.B[6];b.updateWorldMatrix(true,false);SWD.T.push({a:b.localToWorld(new THREE.Vector3(0,.24,0)),b:b.localToWorld(new THREE.Vector3(0,-.10,0)),t:0});if(SWD.T.length>14)SWD.T.shift()}else if(on){const g=CTH.sH.g;g.updateWorldMatrix(true,false);SWD.T.push({a:g.localToWorld(new THREE.Vector3(0,.075,-.95)),b:g.localToWorld(new THREE.Vector3(0,.03,-.62)),t:0});if(SWD.T.length>14)SWD.T.shift()}
 const n=SWD.T.length;m.visible=n>1;if(n<2)return;const p=m.geometry.attributes.position,c=m.geometry.attributes.color;const cr=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u),L=SWD.T;for(let i=0;i<SWD.N;i++){const x=i/(SWD.N-1)*(n-1),k=Math.min(n-2,Math.floor(x)),u=x-k,A=L[Math.max(0,k-1)],B=L[k],C=L[k+1],E=L[Math.min(n-1,k+2)],age=B.t+(C.t-B.t)*u,h=i/(SWD.N-1),f=Math.max(0,1-age/.13)*h,w=.35+.65*h;
  const ax=cr(A.a.x,B.a.x,C.a.x,E.a.x,u),ay=cr(A.a.y,B.a.y,C.a.y,E.a.y,u),az=cr(A.a.z,B.a.z,C.a.z,E.a.z,u),bx=cr(A.b.x,B.b.x,C.b.x,E.b.x,u),by=cr(A.b.y,B.b.y,C.b.y,E.b.y,u),bz=cr(A.b.z,B.b.z,C.b.z,E.b.z,u);
  p.setXYZ(i*2,ax,ay,az);p.setXYZ(i*2+1,ax+(bx-ax)*w,ay+(by-ay)*w,az+(bz-az)*w);PSH||EGH?c.setXYZ(i*2,f*.75,f*1.2,f*.70):c.setXYZ(i*2,f*1.15,f*1.15,f*.80);c.setXYZ(i*2+1,0,0,0)}p.needsUpdate=c.needsUpdate=true}
// ---- cat idles
const CIDLE=[
 {n:'groom',d:3.6,f(u,o){const w=poB(0,.14,.86,1,u),l=Math.sin(u*Math.PI*2*5.5)*poB(.18,.24,.70,.76,u);o.la=w;o.lx=-.20;o.ly=.50+.035*l;o.lz=-.40;o.hx=(-.22+.16*l)*w;o.hy=.28*w;o.hz=.16*w;o.x=-.06*w;const n=Math.floor(u*11);if(n!==CO.ev&&n>2&&n<8){CO.ev=n;sfx('ct_lick',0,0,.1)}}},
 {n:'stretch',d:3.8,f(u,o){const w=poB(.04,.26,.66,.88,u),r=poB(.72,.84,.90,1,u);o.cr=.30*w-.04*r;o.x=-.95*w+.22*r;o.hx=.75*w+.2*r;o.la=w;o.lx=-.26;o.ly=-.10;o.lz=-.84;o.lu=.7*w;o.tail=1.1*w;o.sh=.05*r;if(u>.18&&CO.ev!==1){CO.ev=1;sfx('ct_yawn')}}},
 {n:'look',d:3.0,f(u,o){const a=poB(.02,.07,.36,.44,u),b=poB(.46,.52,.86,.96,u);o.hy=.75*a-.70*b;o.hz=.12*a-.10*b;o.y=.14*a-.14*b;o.ear=poB(.10,.12,.14,.18,u)+poB(.22,.24,.26,.30,u)+poB(.58,.60,.62,.66,u)}}];
const CO={id:-1,it:0,wait:3,still:0,last:-1,ev:-1,n:0,tail:0,ear:0};
const _co={};
function catAnim(dt,mv,busy){const o=_co;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu','la','rx','tail','ear','eo'])o[k]=0;o.lx=PO.lx;o.ly=PO.ly;o.lz=PO.lz;SWD.cool=Math.max(0,SWD.cool-dt);SWD.w=0;SWD.sy=0;
 const sw=MW.a>=0||SPT.a>=0||SWD.a>=0||SWD.out>0||SWD.put>=0,act=busy||sw||mv>.12||S.hurtT>0||S.dead;CO.still=act?0:CO.still+dt;
 if(DSH.a>=0)dshPose(o,dt);else if(MW.a>=0)mwPose(o,dt);else if(SPT.a>=0)spPose(o,dt);else if(SWD.a>=0){const D=SWD.K[SWD.k],a0=SWD.a,sp=SWD.k===1&&!SWD.first?.03:0;SWD.a+=dt;const a=SWD.a;if(!SWD.hit&&a>=D.at-sp){SWD.hit=true;swHit()}skAt(SK[SWD.k],Math.min(a+sp,D.d),_sk);o.la=1;o.lx=_sk[0];o.ly=_sk[1];o.lz=_sk[2];SWD.B.set(_sk[3],_sk[4],_sk[5]);SWD.w=1;o.eo=.6;
  if(SWD.k===1){const w=poB(0,.05,.09,.13,a+sp),c=poB(.10,.15,.24,.36,a+sp);o.y+=.42*w-.55*c;o.x+=.14*w-.30*c;o.cr+=-.03*w+.12*c;o.z+=-.10*w+.08*c;o.lu=c;o.hy+=-.25*w+.30*c}
  else if(SWD.k===2){const c=poB(.05,.12,.20,.34,a);o.y+=-.40*(1-poS(.04,.11,a))+.55*c;o.x+=-.18*c;o.cr+=.10*c;o.z+=-.10*c;o.lu=c;o.hy+=-.34*c}
  else{const u=poS(.09,.42,a);SWD.sy=u>=1?0:u*Math.PI*2;const c=poB(.03,.12,.38,.54,a);o.cr+=.17*c;o.x+=-.12*c;o.z+=.12*c;o.lu=.6*c;o.sh+=.03*c}
  if(a>=D.d*.80&&SWD.q&&SWD.cool<=0){swGo()}else if(a>=D.d){SWD.a=-1;SWD.sy=0;if(SWD.k===3){SWD.k=0}SWD.win=.75}}
 else if(SWD.out>0){SWD.out-=dt;SWD.win-=dt;if(SWD.win<=0)SWD.k=0;if(SWD.q&&SWD.cool<=0)swGo();const b=.012*Math.sin(S.time*5);o.la=1;o.lx=SG[0];o.ly=SG[1]+b;o.lz=SG[2];SWD.B.set(SG[3],SG[4],SG[5]);SWD.w=1;o.cr+=.05;o.y+=.12;if(SWD.out<=0){SWD.put=0;SWD.k=0}}
 else if(SWD.put>=0){SWD.put+=dt;const u=SWD.put/.42,h=poS(0,.55,u);o.la=1-poS(.72,1,u);o.lx=-.52+.20*h;o.ly=.26+.50*h+.10*Math.sin(Math.min(1,u/.6)*Math.PI);o.lz=-.40+.52*h;SWD.B.set(-.25+.42*h,.55-1.5*h,-.80+1.0*h);SWD.w=u<.62?1:0;o.y+=.18*poB(0,.4,.6,1,u);o.sh+=.03*h;if(u>.62&&CTH.sH.g.visible){CTH.sword(false);sfx('sw_put')}if(u>=1)SWD.put=-1}
 else if(act){CO.id=-1;CO.wait=1.2+Math.random()*1.4}
 else{const near=CO.still>1.1&&ZS.some(z=>!z.dead&&!z.gone&&Math.hypot(z.x-P.x,z.z-P.z)<9);o.rx=poS(1.4,2.2,CO.still)*(near?0:1);if(CO.id<0){CO.wait-=dt;if(CO.wait<=0&&CO.still>2&&!near){let k;do{k=Math.floor(Math.random()*CIDLE.length)}while(k===CO.last);if(CO.n===0)k=0;CO.n++;CO.id=CO.last=k;CO.it=0;CO.ev=-1}}
  if(CO.id>=0){CO.it+=dt;const D=CIDLE[CO.id],u=CO.it/D.d;if(u>=1||near){CO.id=-1;CO.wait=1.4+Math.random()*2.2}else D.f(u,o)}const k=poS(.2,1.2,CO.still);o.z+=.035*Math.sin(S.time*.8)*k;o.y+=.04*Math.sin(S.time*.5+1)*k}
 const K=DSH.a>=0||MW.a>=0||SPT.a>=0?1300:SWD.a>=0?900:act?380:130,C=DSH.a>=0||MW.a>=0||SPT.a>=0?56:SWD.a>=0?46:act?28:20;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu'])for(let i=0;i<2;i++){const h=Math.min(dt,.05)/2;PO.v[k]=(PO.v[k]||0)+((o[k]-PO[k])*K-(PO.v[k]||0)*C)*h;PO[k]+=PO.v[k]*h}
 PO.la+=(o.la-PO.la)*Math.min(1,dt*(sw?45:9));PO.eo+=(o.eo-PO.eo)*Math.min(1,dt*20);PO.rx+=(o.rx-PO.rx)*Math.min(1,dt*(act?16:3));if(o.la>0){const q=DSH.a>=0?Math.min(1,dt*32):SWD.a>=0?1:Math.min(1,dt*(sw?18:9));PO.lx+=(o.lx-PO.lx)*q;PO.ly+=(o.ly-PO.ly)*q;PO.lz+=(o.lz-PO.lz)*q}else if(PO.la<.02){PO.lx=-.6;PO.ly=-.1;PO.lz=-.2}
 CO.tail+=(o.tail-CO.tail)*Math.min(1,dt*6);CTH.tailUp=CO.tail;CTH.ear=o.ear}
// turn the paw so the blade points along SWD.B (in his own space)
function swTurn(hd){if(SWD.w<=0||!CTH.sH.g.visible)return;const R=CH.R;_cat1.copy(SWD.B).normalize().transformDirection(R.matrixWorld);hd.getWorldPosition(_cat2);hd.parent.getWorldPosition(_cat3);_cat2.sub(_cat3).normalize();const d=_cat2.dot(_cat1);_cat2.addScaledVector(_cat1,-d);if(_cat2.lengthSq()<1e-4)_cat2.set(0,-1,0).addScaledVector(_cat1,_cat1.y);_cat2.normalize().negate();_cat1.negate();_cat3.crossVectors(_cat2,_cat1).normalize();_catm.makeBasis(_cat3,_cat2,_cat1);_catq.setFromRotationMatrix(_catm);hd.parent.getWorldQuaternion(_catr).invert().multiply(_catq);hd.quaternion.slerp(_catr,SWD.w)}
function swReset(){if(PSH)psReset();enReset();dshReset();mwReset();spReset();SWD.a=-1;SWD.out=0;SWD.put=-1;SWD.k=0;SWD.q=false;SWD.cool=0;SWD.sy=0;SWD.w=0;SWD.T.length=0;if(SWD.m)SWD.m.visible=false;if(CTH)CTH.sword(false)}
