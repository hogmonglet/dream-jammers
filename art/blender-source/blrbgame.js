// ================= ROOT BOW: arrows puncture, vines crawl out along the ground and climb whoever is near =================
const VNE={C:[],G:[],A:[],S:[],slow:.35,life:4,n:0,spread:0,hits:0,WM:null};
{const col=(o,c)=>o.push(c.r,c.g,c.b);
 // a vine along a path, with leaves, indexed root to tip so it can be grown with setDrawRange
 VNE.geo=(path,N,rad,every,leaf,seed)=>{const P=[],nn=[],C=[],I=[],L=[],T=new THREE.Vector3(),n1=new THREE.Vector3(.3,.9,.1),n2=new THREE.Vector3(),v=new THREE.Vector3(),pts=[];for(let i=0;i<=N;i++)pts.push(path(i/N));const c0=new THREE.Color(0x1f6a4a),c1=new THREE.Color(0x4fae50),c2=new THREE.Color(0x8fe066),c3=new THREE.Color(0x3f9a4c);let s=seed;const rnd=()=>(s=(s*9301+49297)%233280)/233280;const RS=6,ring=[];
  for(let i=0;i<=N;i++){T.copy(pts[Math.min(N,i+1)]).sub(pts[Math.max(0,i-1)]).normalize();n1.addScaledVector(T,-n1.dot(T)).normalize();n2.crossVectors(T,n1);const r=rad*(1-.72*Math.pow(i/N,1.6));ring.push(P.length/3);for(let k=0;k<RS;k++){const a=k/RS*6.283;v.copy(n1).multiplyScalar(Math.cos(a)).addScaledVector(n2,Math.sin(a));P.push(pts[i].x+v.x*r,pts[i].y+v.y*r,pts[i].z+v.z*r);nn.push(v.x,v.y,v.z);col(C,v.y>.35?c1:v.y<-.3?c0:c3)}
   if(i){const a=ring[i-1],b=ring[i];for(let k=0;k<RS;k++){const q=(k+1)%RS;I.push(a+k,a+q,b+k,a+q,b+q,b+k)}}
   if(i>1&&i%every===0){const o=v.copy(n1).multiplyScalar(rnd()*2-1).addScaledVector(n2,rnd()*2-1);o.y=Math.abs(o.y)+.35;if(!leaf.flat){o.x+=pts[i].x*1.6;o.z+=pts[i].z*1.6}o.addScaledVector(T,.6).normalize();const w=new THREE.Vector3().crossVectors(o,T).normalize(),up=new THREE.Vector3().crossVectors(w,o),l=leaf.s*(.75+.6*rnd()),b0=P.length/3,p=pts[i],put=(a,b,h,c)=>{P.push(p.x+o.x*a*l+w.x*b*l+up.x*h*l,p.y+o.y*a*l+w.y*b*l+up.y*h*l,p.z+o.z*a*l+w.z*b*l+up.z*h*l);nn.push(up.x,up.y,up.z);col(C,c)};
     put(0,0,0,c0);put(.45,0,-.05,c1);put(1,0,-.22,c1);put(.36,.30,.10,c2);put(.72,.20,.0,c2);put(.36,-.30,.10,c3);put(.72,-.20,.0,c3);for(const t of[[0,1,3],[1,4,3],[1,2,4],[0,5,1],[1,5,6],[1,6,2]])I.push(b0+t[0],b0+t[1],b0+t[2])}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g};
 const share=g=>{const q=new THREE.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);return q};
 if(BLZ.on){const M=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,emissive:0x123018}),off=g=>{const m=new THREE.Mesh(share(g),M);m.visible=false;m.frustumCulled=false;m.raycast=()=>{};scene.add(m);return m};VNE.M=M;
  const coil=(ph,tn,dir,top,sd)=>VNE.geo(u=>{const y=top*Math.pow(u,1.05),a=ph+dir*u*tn*6.283,r=.47-.20*Math.min(1,u*5)+.05*Math.sin(y*4.2)+(y>.95?-.06*(y-.95)/.4:0);return new THREE.Vector3(Math.cos(a)*r,.03+y,Math.sin(a)*r)},72,.060,11,{s:.30},sd);
  const CG=[coil(0,2.1,1,1.34,3),coil(3.1,1.9,-1,1.24,8),coil(1.4,2.2,1,1.28,21)];for(let i=0;i<22;i++){const g=new THREE.Group();g.matrixAutoUpdate=false;const ms=[off(CG[i%3])];ms.forEach(m=>{m.visible=true;g.add(m)});g.visible=false;scene.add(g);VNE.C.push({g,ms,zo:null,t:0,L:0,d:0})}
  const run=(sd,k)=>VNE.geo(u=>new THREE.Vector3(Math.sin(u*6+k)*.16*Math.sin(u*Math.PI),.035+.05*Math.abs(Math.sin(u*12+k)),u),26,.058,8,{s:.26,flat:true},sd);const RG=[run(5,0),run(9,2),run(14,4)];for(let i=0;i<44;i++)VNE.G.push({m:off(RG[i%3]),t:0,L:0,v:12,d:1})}}
if(BLZ.on){WNAMES[12]='ROOT BOW';VERB.rootbow='VINES SPREAD';WS[12].proj.sp=60;WS[12].rate=.38;
Object.defineProperty(WS[12],'name',{configurable:true,enumerable:true,get:()=>infL(12)?'ROOT CANAL':'ROOT BOW'});
{const mk=(v,G,t)=>{const g=rbArrowGeo(v,G,t);g.rotateY(Math.PI);g.translate(0,0,-.50);g.scale(1.2,1.2,1.2);return g},q=[0,1,2];VNE.FG=q.map(v=>mk(v,1.24,true));VNE.FS=q.map(v=>mk(v,1.24,false));VNE.TG=q.map(v=>mk(v,.44,false));PGEO.rootbow=VNE.FG[0];PMAT.rootbow=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,emissive:0x2a2a24})}
Object.assign(SFXG,{rb_creak:.9,rb_wilt:1.1,rb_wrap:1.2,rb_bloom:1.4,rb_stick:1.7,rb_vine:1.3,rb_snap:1.1});
SFX.rootbow=t=>{const p=R_(.96,1.05);tn('weapons',t,.42,'triangle',165*p,118*p,.85);tn('weapons',t,.24,'sawtooth',330*p,236*p,.14);tn('weapons',t,.12,'sine',150,48,1.0);nz('weapons',t,.03,'bandpass',2200,1200,2,.8);nz('weapons',t+.02,.22,'bandpass',900,3200,1.4,.45,true)};
SFX.rb_creak=t=>{for(let i=0;i<6;i++)nz('weapons',t+i*.022+Math.random()*.008,.016,'bandpass',500+i*70,420+i*60,9,.5)};
SFX.rb_wrap=t=>{for(let i=0;i<5;i++)nz('weapons',t+i*.024,.03,'bandpass',700+i*220,500+i*180,3.5,.42);tn('weapons',t+.10,.05,'triangle',420,250,.4);nz('weapons',t+.11,.025,'bandpass',1900,1100,4,.6)};
SFX.rb_wilt=t=>{nz('weapons',t,.22,'bandpass',1500,600,1.2,.35,true);tn('weapons',t,.12,'triangle',240,140,.25)};
SFX.rb_bloom=t=>{const f=R_(620,760);tn('weapons',t,.10,'sine',f,f*1.6,.4);nz('weapons',t,.03,'highpass',2600,4200,.8,.3)};
SFX.rb_stick=t=>{nz('weapons',t,.05,'lowpass',1600,300,1.2,.9);tn('weapons',t,.09,'triangle',210,80,.8);nz('weapons',t+.02,.02,'highpass',2500,4200,.8,.4)};
SFX.rb_vine=t=>{for(let i=0;i<7;i++){const u=t+i*.04+Math.random()*.02;nz('weapons',u,.05,'bandpass',R_(700,1500),R_(400,900),3,.5);tn('weapons',u,.04,'triangle',R_(130,220),R_(80,120),.25)}};
SFX.rb_snap=t=>{for(let i=0;i<3;i++)nz('weapons',t+i*.03,.02,'bandpass',R_(900,1800),700,5,.6)}}
const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_v3=new THREE.Vector3();
function vnRun(x,z,x2,z2,L,delay){const q=VNE.G[VNE.gi=((VNE.gi||0)+1)%VNE.G.length],d=Math.hypot(x2-x,z2-z)||.1;q.t=-(delay||0);q.L=L;q.d=d;const y=tH(x,z),y2=tH(x2,z2);q.m.position.set(x,y,z);q.m.rotation.order='YXZ';q.m.rotation.set(-Math.atan2(y2-y,d),Math.atan2(x2-x,z2-z),0);q.m.scale.set(1.25,1.25,d);q.m.visible=true;q.m.geometry.setDrawRange(0,0);return d/14}
function vnWrap(zo,L,delay){const o=VNE.C.find(c=>c.zo===zo&&c.t<c.L-.4);if(o){o.L=Math.max(o.L,o.t+L);o.end=0}else{let c=VNE.C.find(c=>!c.zo);if(!c)c=VNE.C.reduce((a,b)=>b.L-b.t<a.L-a.t?b:a);c.zo=zo;c.t=-(delay||0);c.L=L;c.d=0;c.w=(c.w||0)+1;c.g.visible=true;c.ms.forEach(m=>m.geometry.setDrawRange(0,0));zo.vnD=delay||0;VNE.n++}zo.vnT=Math.max(zo.vnT||0,L+(delay||0))}
function vnAt(x,z,r,life,skip){const L=infL(12);VNE.hits++;if(L&&skip&&skip.dead)r+=1.4;sfx('rb_vine',0,0,.08);let n=0;const D=VNE.life+.8*L;
 for(const o of ZS){if(o.dead||o.gone||o.fl)continue;const d=Math.hypot(o.x-x,o.z-z);if(d>=r)continue;n++;if(o.pt){o.pinT=Math.max(o.pinT||0,1.2);vnWrap(o,1.4,0);continue}if(o===skip){o.pinT=Math.max(o.pinT||0,life);vnWrap(o,Math.max(D,life),0)}else vnWrap(o,D,vnRun(x,z,o.x,o.z,D*.8,0))}
 // a few loose runners so the reach of the patch can be read, longer and hungrier when the arrow hits the ground
 const k=skip?2:5,a0=Math.random()*6.28;for(let i=0;i<k;i++){const a=a0+i/k*6.283+(Math.random()-.5)*.4,l=r*(skip?.5:.78+.2*Math.random());vnRun(x,z,x+Math.cos(a)*l,z+Math.sin(a)*l,skip?1.6:life,Math.random()*.08)}
 if(!skip)VNE.S.push({x,z,r,t:life,k:0});for(let i=0;i<9;i++){const a=Math.random()*6.28;flk(x,tH(x,z)+.15,z,Math.cos(a)*2.4,2+Math.random()*2.4,Math.sin(a)*2.4,i%3?0x63c152:0xc05cf0,.03+Math.random()*.03,.6,0)}return n}
function vnArrow(p,d,ho,o){const m=new THREE.Mesh((o&&o.full===false?VNE.TG:VNE.FS)[o&&o.vi||0],PMAT.rootbow);m.raycast=()=>{};m.userData.stamp=true;m.quaternion.setFromUnitVectors(_AZ,d);m.position.copy(p);scene.add(m);if(ho){ho.updateWorldMatrix(true,false);ho.attach(m)}VNE.A.push({m,t:0,L:ho?9:4.5});if(VNE.A.length>9){const o=VNE.A.shift().m;o.parent&&o.parent.remove(o)}}
function vnStick(p,zo,h){sfx('rb_stick',0,0,.03);const pr=zo.m.parts,ob=h.object,ho=ob&&ob.userData.ch?ob.userData.ch.g:pr&&pr[h.part]||ob;if(!ho)return;const d=_v1.copy(p.v).normalize().clone();vnArrow(_v2.copy(h.point).addScaledVector(d,-.02),d,ho,p)}
function vnGround(p,a){const d=_v1.copy(p.v).normalize().clone();sfx('rb_stick',0,0,.03);vnArrow(_v2.copy(a).addScaledVector(d,.02),d,null,p)}
const vnMul=zo=>(zo.vnT>0&&!(zo.vnD>0)?VNE.slow:1)*(zo.pinT>0?.4:1);

function vnUpdate(dt){for(const p of PRJ)if(p.W.id==='rootbow'){p.m.rotateZ(-p.t*17);p.m.scale.setScalar(Math.min(1,.45+p.t*5))}
 if(S.w===12&&PRJ.length)for(const p of PRJ)if(p.W.id==='rootbow'&&Math.random()<dt*40)flk(p.m.position.x,p.m.position.y,p.m.position.z,(Math.random()-.5)*.6,.2,(Math.random()-.5)*.6,Math.random()<.7?0x63c152:0xc05cf0,.028,.4,0);
 for(const z of ZS)if(z.vnT>0){z.vnT-=dt;if(z.vnD>0)z.vnD-=dt}
 for(const c of VNE.C){if(!c.zo)continue;const zo=c.zo;c.t+=dt;const dead=zo.dead||zo.gone;if(dead&&!c.dd){c.dd=true;c.L=Math.min(c.L,Math.max(0,c.t)+.55);
   // upgrade: when a wrapped one drops, its vines go looking for the next
   if(infL(12)&&!zo.gone){const N=ZS.filter(o=>!o.dead&&!o.gone&&!o.fl&&!o.pt&&!(o.vnT>0)).map(o=>[Math.hypot(o.x-zo.x,o.z-zo.z),o]).filter(q=>q[0]<4.5).sort((a,b)=>a[0]-b[0]).slice(0,1+infL(12));for(const [,o] of N){VNE.spread++;vnWrap(o,VNE.life,vnRun(zo.x,zo.z,o.x,o.z,2.5,0));sfx('rb_vine',0,0,.12)}}}
  if(c.t>=c.L){c.zo=null;c.dd=false;c.g.visible=false;if(!dead){zo.vnT=0;sfx('rb_snap',0,0,.2);for(let i=0;i<8;i++)flk(zo.x+(Math.random()-.5)*.6,.3+Math.random()*1.1+tH(zo.x,zo.z),zo.z+(Math.random()-.5)*.6,(Math.random()-.5)*2,1+Math.random()*1.5,(Math.random()-.5)*2,i%2?0x3f9a4c:0x8fe066,.04,.6,0)}continue}
  const u=Math.max(0,c.t),g=1-Math.pow(1-Math.min(1,u/.55),2),out=Math.min(1,(c.L-c.t)/.3);c.ms.forEach((m,i)=>{const n=m.geometry.index.count;m.geometry.setDrawRange(0,Math.floor(n*Math.min(1,g*(i?.93:1))/3)*3)});
  if(!dead){c.x=zo.x;c.z=zo.z;const k=zo.pt?1.45:1,cy=zo.cy||1.1;c.h=Math.max(.35,Math.min(1.5,cy/1.1))*(zo.pt?1.1:1);c.k=k*(1+(1-c.h)*.35*(c.h<1?1:0));const T=zo.m.parts&&zo.m.parts.torso;if(T&&!zo.pt){T.getWorldPosition(_v1);c.sx=Math.max(-.6,Math.min(.6,(_v1.x-zo.x)/Math.max(.5,_v1.y-tH(zo.x,zo.z))));c.sz=Math.max(-.6,Math.min(.6,(_v1.z-zo.z)/Math.max(.5,_v1.y-tH(zo.x,zo.z))))}else c.sx=c.sz=0}
  // squeeze: tight, with a slow pulse, and a shear so the coil leans with the body
  const sq=c.k*(1.18-.18*g+.025*Math.sin(c.t*7)),h=c.h*(dead?out:1),y=tH(c.x,c.z)-(1-out)*.5;c.g.matrix.set(sq,c.sx*h,0,c.x, 0,h,0,y, 0,c.sz*h,sq,c.z, 0,0,0,1);c.g.matrixWorldNeedsUpdate=true}
 for(const q of VNE.G){if(!q.m.visible)continue;q.t+=dt;if(q.t<0)continue;if(q.t>=q.L){q.m.visible=false;continue}const n=q.m.geometry.index.count;q.m.geometry.setDrawRange(0,Math.floor(n*Math.min(1,q.t*14/q.d)/3)*3);const out=Math.min(1,(q.L-q.t)/.5);q.m.scale.y=1.25*out;q.m.scale.x=1.25*(.3+.7*out)}
 for(let i=VNE.S.length-1;i>=0;i--){const s=VNE.S[i];s.t-=dt;s.k-=dt;if(s.t<=0){VNE.S.splice(i,1);continue}if(s.k<=0){s.k=.12;for(const o of ZS)if(!o.dead&&!o.gone&&!o.fl&&!(o.vnT>0)&&!(o.pt&&o.vnP)&&Math.hypot(o.x-s.x,o.z-s.z)<s.r){if(o.pt){o.vnP=true;o.pinT=1.2;vnWrap(o,1.4,0)}else vnWrap(o,VNE.life*.8,0);sfx('rb_vine',0,0,.15)}}}
 for(let i=VNE.A.length-1;i>=0;i--){const a=VNE.A[i];a.t+=dt;if(a.t>a.L||!a.m.parent){a.m.parent&&a.m.parent.remove(a.m);VNE.A.splice(i,1)}}}
function vnReset(){for(const c of VNE.C){c.zo=null;c.dd=false;c.g.visible=false}for(const q of VNE.G)q.m.visible=false;for(const a of VNE.A)a.m.parent&&a.m.parent.remove(a.m);VNE.A.length=0;VNE.S.length=0}

// tap or draw. Hold to pull, let go to loose. A quick tap is a light arrow that tangles the one it hits; a full draw brings the whole tangle
const BOW={st:0,p:0,T:.66,min:.17,dmg:[21,92],sp:[38,62],shots:[0,0]};
function bowLoose(){const W=WS[12],k=Math.min(1,BOW.p),full=k>=.97,d0=W.dmg,s0=W.proj.sp,g0=W.proj.g,n=PRJ.length,H=CHM[12].bow;W.dmg=full?BOW.dmg[1]:BOW.dmg[0]+(BOW.dmg[1]-BOW.dmg[0])*.75*k;W.proj.sp=BOW.sp[0]+(BOW.sp[1]-BOW.sp[0])*k;W.proj.g=full?4:8-3*k;BOW.k=k;const vi=H.vi||0;fireWeapon();W.dmg=d0;W.proj.sp=s0;W.proj.g=g0;for(let i=n;i<PRJ.length;i++){const p=PRJ[i];p.full=full;p.vi=vi;p.m.geometry=(full?VNE.FG:VNE.TG)[vi]}if(PRJ.length>n)BOW.shots[full?1:0]++;BOW.st=0;BOW.p=0}
// returns true when the bow has taken the trigger
function bowInput(dt){if(!BLZ.on||S.w!==12){BOW.st=0;BOW.p=0;return false}const W=WS[12];if(S.dead||S.reloadT>0){BOW.st=0;BOW.p=0;return true}
 if(!BOW.st){if((wantFire||mouseDown)&&W.mag<=0){if(wantFire)fireWeapon();return true}if(wantFire)BOW.buf=.35;else BOW.buf=Math.max(0,(BOW.buf||0)-dt);if((BOW.buf>0||mouseDown)&&RND.cd<=0){BOW.st=1;BOW.p=0;BOW.buf=0;sfx('rb_creak')}return true}
 BOW.p=Math.min(1,BOW.p+dt/BOW.T);if(!mouseDown&&BOW.p>=BOW.min)bowLoose();return true}
function vnTap(zo){if(zo.fl)return;if(zo.pt){zo.pinT=Math.max(zo.pinT||0,.4);return}zo.pinT=Math.max(zo.pinT||0,.7);vnWrap(zo,2.6,0);VNE.taps=(VNE.taps||0)+1}
