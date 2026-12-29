const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---- Blender-built floater: same animation, new skin, and now it breaks apart too
const BLF={d:null,g:{},C:{body:[[1,1,1],[.70,.67,.80],[.55,.5,.66],[1,1,1],[1,1,1],[1.35,.95,1.55]],eye:[[1,1,1],[.95,.78,.5]],pac:[[1,1,1],[.76,.72,.84],[.45,.4,.55]],core:[[1,1,1],[.72,.66,.9]]},need:15};
function blfGeo(n,pal,pick){const k=n+pal+(pick||'');if(BLF.g[k])return BLF.g[k];const d=BLF.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[],W=BLF.C[pal];
 for(let i=0;i<l.length;i++){const inn=l[i]===5;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const c=W[l[i]]||W[0];for(let j=0;j<3;j++){P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);C.push(...c)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();return BLF.g[k]=g}
function blFloater(f){const{root,group,bodyG,cheeks,eyes,lids,pacG,braidG,braids,bsegs,bodyM,cheekM,eyeM,lidM,pacM,coreM}=f,V=THREE.Vector3;
 for(const m of[bodyM,cheekM,eyeM,lidM,pacM,coreM])m.vertexColors=true;
 for(const o of bodyG.children.slice())if(o.isMesh&&o.material===bodyM)bodyG.remove(o);
 for(const o of pacG.children.slice())pacG.remove(o);
 const add=(par,n,pal,m,pick)=>{const o=new THREE.Mesh(blfGeo(n,pal,pick),m);par.add(o);return o};
 const parts=BLF.d.org.map((c,i)=>{const g=new THREE.Group();g.position.set(...c);bodyG.add(g);const o=add(g,'b'+i,'body',bodyM,'out'),q=add(g,'b'+i,'body',bodyM,'in');q.visible=false;return{g,q,c:new V(...c),hit:0,out:false,face:i===0}});
 const core=add(bodyG,'core','core',coreM);core.visible=false;
 cheeks.forEach((o,i)=>{o.geometry=blfGeo('cheek','body');if(i)o.rotation.y=-.5;else o.rotation.y=.5});eyes.forEach(o=>o.geometry=blfGeo('eye','eye'));lids.forEach(o=>o.geometry=blfGeo('lid','body'));
 const pm=add(pacG,'pac','pac',pacM);
 // plaited nerves: one straight braid bent along the points the old bead chain already animates
 const B=braids.map(b=>{const d=BLF.d.br[b.n>5?'long':'short'],src=d[0],n=src.length/3,g=new THREE.BufferGeometry(),C=[];for(const c of d[2])C.push(...(c?[.62,.56,.86]:[1,1,1]));
  g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));g.setIndex(d[1]);g.boundingSphere=new THREE.Sphere(new V(),2.4);
  const m=b.en.m;m.vertexColors=true;m.side=THREE.DoubleSide;const o=new THREE.Mesh(g,m);braidG.add(o);return{b,g,src,n,o,k:(b.n>5?.105:.09)}});
 for(const s of bsegs)s.visible=false;
 const p=new V(),t=new V(),l=new V(),up=new V(),Z=new V(0,0,1);
 const at=(b,u,v)=>{const N=b.n,x=u*N,i=Math.min(N-1,Math.floor(x)),fr=x-i,P=j=>j<0?_r0.set(Math.cos(b.a)*.10,Math.sin(b.a)*.10,-.02):j===0?_r1.set(Math.cos(b.a)*.32,Math.sin(b.a)*.32,-.01):b.segs[Math.min(N-1,j-1)+(j-1<N-1?0:0)].position;
   const p0=P(i-1).clone(),p1=P(i).clone(),p2=P(i+1).clone(),p3=P(Math.min(N,i+2)).clone(),f2=fr*fr,f3=f2*fr;
   return v.set(0,0,0).addScaledVector(p0,-.5*f3+f2-.5*fr).addScaledVector(p1,1.5*f3-2.5*f2+1).addScaledVector(p2,-1.5*f3+2*f2+.5*fr).addScaledVector(p3,.5*f3-.5*f2)},_r0=new V(),_r1=new V(),pa=new V(),pb=new V();
 function braid(){for(const q of B){const a=q.g.attributes.position.array,R=15,cs=[];const rings=new Map();
   for(let i=0;i<q.n;i++){const u=q.src[i*3+2];let F=rings.get(u);if(!F){at(q.b,Math.max(0,u-.03),pa);at(q.b,Math.min(1,u+.03),pb);t.subVectors(pb,pa).normalize();l.crossVectors(Z,t).normalize();up.crossVectors(t,l);at(q.b,u,p);F=[p.x,p.y,p.z,l.x,l.y,l.z,up.x,up.y,up.z];rings.set(u,F)}
    const x=q.src[i*3]*q.k*q.o.userData.s,y=q.src[i*3+1]*q.k*q.o.userData.s;a[i*3]=F[0]+F[3]*x+F[6]*y;a[i*3+1]=F[1]+F[4]*x+F[7]*y;a[i*3+2]=F[2]+F[5]*x+F[8]*y}
   q.g.attributes.position.needsUpdate=true}}
 B.forEach(q=>q.o.userData.s=1);
 const fly=[];
 function pop(c,dir,pw){if(c.out||c.face)return false;c.out=true;const sc=group.parent;if(!sc)return false;core.visible=true;for(const o of parts)o.q.visible=true;group.updateMatrixWorld(true);
  c.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true}});sc.attach(c.g);const w=root.getWorldPosition(new V()),v=c.g.position.clone().sub(w).normalize().multiplyScalar(2.2*pw).addScaledVector(dir,2.4*pw);v.y+=2.5;
  fly.push({g:c.g,v,w:new V((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),t:0});return true}
 // tears where it was shot: the closest piece soaks up damage until it lets go
 function hit(pt,amt,dir,drain){if(!pt)return false;group.updateMatrixWorld(true);const q=bodyG.worldToLocal(pt.clone());let best=null,bd=9;for(const c of parts){if(c.out||c.face)continue;const d=c.c.distanceTo(q);if(d<bd){bd=d;best=c}}
  if(!best||bd>.62)return false;best.hit+=amt*(1+drain);if(best.hit<BLF.need)return false;return pop(best,dir||new V(0,0,-1),1)}
 function step(dt){for(let i=fly.length-1;i>=0;i--){const e=fly[i];e.t+=dt;e.v.y-=16*dt;e.g.position.addScaledVector(e.v,dt);e.g.rotation.x+=e.w.x*dt;e.g.rotation.z+=e.w.z*dt;if(e.g.position.y<.12&&e.v.y<0){e.g.position.y=.12;e.v.y*=-.4;e.v.x*=.6;e.v.z*=.6;e.w.multiplyScalar(.5)}
   if(e.t>1.6){const o=Math.max(0,1-(e.t-1.6)/.7);e.g.traverse(m=>{if(m.isMesh)m.material.opacity=o})}if(e.t>2.3){e.g.parent&&e.g.parent.remove(e.g);e.g.traverse(m=>{if(m.isMesh)m.material.dispose()});fly.splice(i,1)}}}
 function clear(){for(const e of fly)e.g.parent&&e.g.parent.remove(e.g);fly.length=0}
 return{braid,hit,step,clear,all:(dir,k)=>{for(const c of parts)if(Math.random()<k)pop(c,dir,1.5)},wilt:s=>{for(const q of B)q.o.userData.s=s},left:()=>parts.filter(c=>!c.out).length,n:parts.length,pm}}
const P=window.P||{x:0,z:9,y:0},sfx=()=>{};const FLT={speed:.55,range:11,telegraph:.8,cool:2.3,hover:1.7,bob:.35,drift:1.6,dart:.35,dartSpd:9,boltSpeed:15,boltDmg:14,home:.6,startRound:6,maxAlive:3,hp:70,suckT:1.2,crownSpin:10,flinch:15};
const FBR=1.5;   // brittle multiplier when siphon-drained
const FOLL={}; // shared geometry cache
function fGeo(k){if(FOLL[k])return FOLL[k];
 if(k==='sph')return FOLL[k]=new THREE.SphereGeometry(1,16,11);
 if(k==='tor')return FOLL[k]=new THREE.TorusGeometry(1,.2,8,16);
 const star=(n,R,r)=>{const sh=new THREE.Shape();for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,rr=i%2?r:R;i?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}sh.closePath();return new THREE.ShapeGeometry(sh)};
 if(k==='crownO')return FOLL[k]=star(16,1,.7);
 if(k==='crownI')return FOLL[k]=star(12,1,.62);
 if(k==='spark')return FOLL[k]=star(4,1,.22);
 if(k==='bolt')return FOLL[k]=star(7,1,.45);
}
function createFloater(opts){
 const Y0=1.55,R=.5,V3=THREE.Vector3,WHITE=new THREE.Color(1,1,1);
 const group=new THREE.Group(),root=new THREE.Group();root.position.y=Y0;group.add(root);
 const solid=[],glow=[];   // {m,base}
 const sm=c=>{const m=new THREE.MeshBasicMaterial({color:c});solid.push({m,base:new THREE.Color(c)});return m};
 const gm=(c,o)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false});glow.push({m,base:new THREE.Color(c),o});return m};
 const mesh=(g,m,par,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(fGeo(g),m);o.position.set(x,y,z);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);par.add(o);return o};
 const BODY=0x5a5585,CHEEK=0x7d789b,PAC=0xb9b3ec,NIP=0xa391e8,AXON=0x4d4878,JOINT=0x80b0ff,EYE=0xffe94a;
 // body + cheeks + eyes + lids
 const bodyG=new THREE.Group();root.add(bodyG);
 const bodyM=sm(BODY);mesh('sph',bodyM,bodyG,0,0,0,R,R*.96,R);
 const cheekM=sm(CHEEK),cheeks=[mesh('sph',cheekM,bodyG,.27,-.1,.3,.21),mesh('sph',cheekM,bodyG,-.27,-.1,.3,.21)];
 const eyeM=sm(EYE),_ek=(solid[solid.length-1].keep=1),eyeS=[[.2,.28,.4,.12,.17,.06,-.15],[-.22,.2,.42,.085,.12,.05,.2]];
 const eyes=eyeS.map(e=>{const o=mesh('sph',eyeM,bodyG,e[0],e[1],e[2],e[3],e[4],e[5]);o.rotation.z=e[6];return o});
 const lidM=sm(BODY),lids=eyeS.map(e=>{const o=mesh('sph',lidM,bodyG,e[0],e[1]+e[4],e[2]+.012,e[3]*1.12,.001,e[5]*1.1);o.rotation.z=e[6];return o});
 // pacifier
 const pacG=new THREE.Group();pacG.position.set(0,-.1,.47);bodyG.add(pacG);
 const pacM=sm(PAC),nipM=sm(NIP);
 mesh('sph',pacM,pacG,0,0,0,.17,.12,.03);const nip=mesh('sph',nipM,pacG,0,0,.1,.13);
 mesh('sph',sm(0xe8e4ff),pacG,-.04,.04,.2,.035);
 const ring=mesh('tor',pacM,pacG,0,-.1,.04,.1);ring.scale.z=.5;
 // electro-shine crown behind the body (saturated: it is dream-tech) + sparkles
 const crownG=new THREE.Group();crownG.position.z=-.3;root.add(crownG);
 const cO=mesh('crownO',gm(0x78aaff,.95),crownG,0,0,0,1.3),cI=mesh('crownI',gm(0xffee70,.95),crownG,0,0,.02,1.02);
 cO.renderOrder=-2;cI.renderOrder=-1;
 const sparks=[];for(let i=0;i<6;i++){const o=mesh('spark',gm(0xfff08a,.95),crownG,0,0,.05,.2);sparks.push({o,a:i/6*6.283+.4,r:1.55+(i%2)*.25,s:.12+(i%3)*.05})}
 // ---- Phase 6: neuron braids replace the starry mane. ~6 wavy blue-purple braids radiate from the central mass; the top two are longest and fork at the tips.
 cO.visible=false;cI.visible=false;sparks.forEach(p=>p.o.visible=false);
 const braids=[],bsegs=[],braidG=new THREE.Group();braidG.position.z=-.26;root.add(braidG);
 for(const[ba,bn,bt]of[[1.35,6,.46],[1.8,6,.42],[.3,4,.38],[2.85,4,.36],[4.0,4,.34],[5.3,4,.34]]){
  const m=sm(0x6a5cff),en=solid[solid.length-1],B={a:ba,n:bn,en,orig:en.base.clone(),ph:Math.random()*6,jolt:0,jt:Math.random()*2,segs:[],forks:[[],[]]};
  for(let i=0;i<bn;i++){const r=(.13-.075*i/bn)*bt/.4,o=mesh('sph',m,braidG,0,0,0,r*.9,r*.8,r*1.7);B.segs.push(o);bsegs.push(o)}
  if(bn>5)for(let f=0;f<2;f++)for(let i=0;i<2;i++){const o=mesh('sph',m,braidG,0,0,0,.045,.04,.09);B.forks[f].push(o);bsegs.push(o)}
  braids.push(B)}
 const BF=BLZ.on?blFloater({root,group,bodyG,cheeks,eyes,lids,pacG,braidG,braids,bsegs,bodyM,cheekM,eyeM,lidM,pacM,coreM:sm(0x8a76ff)}):null;
 const _bp=new V3(),_bq=new V3();
 function braidUpdate(T,dt,ch){for(const B of braids){B.jt-=dt;if(B.jt<=0){B.jolt=1;B.jt=.7+Math.random()*2.4/(1+2.5*ch)}B.jolt=Math.max(0,B.jolt-dt*3.2);
   B.en.base.copy(B.orig).lerp(WHITE,.18*B.jolt+.3*ch);
   const ca=Math.cos(B.a),sa=Math.sin(B.a),px=-sa,py=ca;let d=R*.74,pp=null;
   for(let i=0;i<B.n;i++){const u=i/(B.n-1);d+=.2-.03*u;const wv=T*(2.4+2*ch)-i*.85+B.ph,off=Math.sin(wv)*(.025+.085*u)*(1+1.2*B.jolt)+B.jolt*Math.sin(i*2.3+T*38)*.035*u,zz=-.02-.08*u+Math.cos(wv*.8)*.03*u;
    const sg=B.segs[i];sg.position.set(ca*d+px*off,sa*d+py*off,zz);
    if(pp){_bq.copy(sg.position).sub(pp).normalize();sg.quaternion.setFromUnitVectors(ZZ,_bq)}else{_bq.set(ca,sa,0);sg.quaternion.setFromUnitVectors(ZZ,_bq)}
    if(i===B.n-1&&B.forks[0].length){const tip=sg.position,tq=_bq.clone();for(let f=0;f<2;f++){const sgn=f?-1:1,fa=B.a+sgn*(.5+.12*Math.sin(T*3+f));for(let k=0;k<2;k++){const o=B.forks[f][k],dd=.1*(k+1);o.position.set(tip.x+Math.cos(fa)*dd+Math.sin(T*4+k)*.015,tip.y+Math.sin(fa)*dd,tip.z-.01*k);_bp.set(Math.cos(fa),Math.sin(fa),0);o.quaternion.setFromUnitVectors(ZZ,_bp)}}}
    pp=sg.position}}if(BF)BF.braid()}
 // axon braid: segments lag the one before; a sine travels down it with growing amplitude
 const NS=7,segs=[],joints=[],segM=sm(AXON),jM=sm(JOINT),bp=[];
 for(let i=0;i<NS;i++){const r=.13-.012*i;bp.push(new V3(0,-.12,-.5-.2*i));segs.push(mesh('sph',segM,root,0,0,0,r*.9,r*.8,r*1.5));segs[i].visible=false;if(i){joints.push(mesh('sph',jM,root,0,0,0,.034));joints[i-1].visible=false}}
 const _a=new V3(),_b=new V3(),_q=new THREE.Quaternion(),ZZ=new V3(0,0,1);
 // ---- state
 let alive=true,hp=FLT.hp,drain=0,paint=0,t0=Math.random()*20,flash=0,hitAcc=0,hitDecay=0,stagger=0,speedNow=0,charge=0;
 let sp=Math.random(),prevSuckPhase=0,blinkT=1+Math.random()*3,blinkP=-1,ang1=Math.random()*6,ang2=Math.random()*6;
 const S1={x:0,v:0},PAC1={x:0,v:0},BS={x:0,vx:0,z:0,vz:0},RC={x:0,v:0},TILT={x:0,v:0,z:0,vz:0};   // suck amount, pacifier pop, body squash, recoil squash
 const spr=(o,k,c,dt,key='x',vk='v',tg=0)=>{o[vk]+=(-k*(o[key]-tg)-c*o[vk])*dt;o[key]+=o[vk]*dt};
 const vol=()=>clamp(1-Math.hypot(P.x-group.position.x,P.z-group.position.z)/28,.12,1);
 // death
 let dead=null;const debris=[];
 function colors(){
  for(const s of solid){s.m.color.copy(s.base);if(paint>0&&!s.keep)s.m.color.lerp(_pb,paint*.75);if(drain>0){const l=s.base.r*.3+s.base.g*.5+s.base.b*.2;s.m.color.lerp(_gr.setRGB(l,l,l),drain)}if(flash>0)s.m.color.lerp(WHITE,flash/.14)}
  glow.forEach((s,gi)=>{s.m.color.copy(s.base);if(paint>0&&gi>1)s.m.color.lerp(_pb,paint*.6);if(gi<2&&charge>0)s.m.color.lerp(WHITE,.35*charge);if(drain>0){const l=s.base.r*.3+s.base.g*.5+s.base.b*.2;s.m.color.lerp(_gr.setRGB(l*.7,l*.7,l*.7),drain)}});if(BF)blGray(group,drain)}
 const _gr=new THREE.Color(),_pb=new THREE.Color(.1,.22,1);
 function die(style,shatter){if(!alive)return;alive=false;charge=0;dead={t:0,style,vy:0,roll:(Math.random()-.5)*2,shatter};
  group.updateMatrixWorld(true);
  // pacifier pops out
  const p=new V3();pacG.getWorldPosition(p);group.worldToLocal(p);const pg=new THREE.Group();pg.position.copy(p);group.add(pg);
  pg.add(pacG);pacG.position.set(0,0,0);debris.push({o:pg,v:new V3((Math.random()-.5)*2.5,4+Math.random()*2,2.5+Math.random()*1.5),w:new V3(Math.random()*8,Math.random()*8,Math.random()*8),life:0,keep:true});
  if(shatter){if(BF)BF.all(new V3(0,0,1),.9);bodyG.visible=false;for(let i=0;i<10;i++){const c=mesh('sph',i%3?bodyM:cheekM,group,0,0,0,.07+Math.random()*.08);c.position.set((Math.random()-.5)*.5,Y0+(Math.random()-.5)*.4,(Math.random()-.5)*.5);debris.push({o:c,v:new V3((Math.random()-.5)*5,2+Math.random()*4,(Math.random()-.5)*5),w:new V3(0,0,0),life:0})}}
  sfx('wail',vol());opts.onDeath&&opts.onDeath(style)}
 function dmgMul(part){return (part==='head'?2:part==='tail'?.4:1)*(1+FBR*drain)}
 function damage(part,amount,point,dir,hit){if(!alive)return null;part=part==='head'||part==='tail'?part:'torso';
  const a=amount*dmgMul(part);hp-=a;flash=.14;hitAcc+=a;hitDecay=.5;stagger=.25;
  const d=dir||new V3(0,0,-1);BS.vz+=-Math.min(8,a*.35);BS.vx+=d.x*Math.min(4,a*.1);PAC1.v+=Math.min(14,a*.6);TILT.v+=Math.min(6,a*.2)*(Math.random()<.5?-1:1);RC.v-=Math.min(5,a*.2);
  const tore=!!BF&&part!=='tail'&&BF.hit(point,a,d,drain);
  let killed=false;if(hp<=0){killed=true;die(part==='head'?'headshot':'ragdoll',false)}
  return{killed,part,knocked:tore||a>12}}
 function blast(hits,dmg){let killed=false;for(const h of hits){const f=1-clamp(((h.distance||0)-4)/16,0,.7);const r=damage(h.part,dmg*f,h.point,h.dir,h);if(r&&r.killed)killed=true}return{carves:[],killed}}
 function raycast(rc){const sph=new THREE.Sphere(),pt=new V3();let best=null;
  const tryS=(c,r,part)=>{sph.center.copy(c);sph.radius=r;if(rc.ray.intersectSphere(sph,pt)){const d=rc.ray.origin.distanceTo(pt);if(!best||d<best.distance)best={distance:d,point:pt.clone(),part,dir:rc.ray.direction.clone(),normal:pt.clone().sub(c).normalize()}}};
  root.getWorldPosition(_a);tryS(_a,R*1.1,'torso');pacG.getWorldPosition(_b);tryS(_b,.19,'head');
  for(const s of bsegs){s.getWorldPosition(_a);tryS(_a,.1,'tail')}
  return best}
 function update(t,dt,state){
  if(BF)BF.step(dt);if(flash>0)flash=Math.max(0,flash-dt);if(hitDecay>0){hitDecay-=dt;if(hitDecay<=0)hitAcc=0}if(stagger>0)stagger-=dt;
  if(!alive){dead.t+=dt;updateDead(dt);colors();return}
  t0+=dt;const T=t0;
  // ---- sucking cycle (frozen while holding breath)
  const hold=charge>0;
  if(!hold){sp+=dt/FLT.suckT;if(sp>=1)sp-=1;
   if(prevSuckPhase>sp){sfx('suck',vol()*.7,0,.3)}                                    // new suck starts
   if(prevSuckPhase<.55&&sp>=.55){PAC1.v+=18;BS.vz+=3;if(Math.random()<.3)sfx('fpop',vol()*.8,0,.4)}   // release: pacifier pops back out and wobbles
   prevSuckPhase=sp}
  const tgt=hold?0:sp<.55?Math.sin(sp/.55*Math.PI*.5):0;
  spr(S1,150,10,dt,'x','v',tgt);spr(PAC1,170,7,dt);spr(BS,140,9,dt,'z','vz');spr(BS,140,9,dt,'x','vx');spr(RC,160,10,dt);spr(TILT,80,8,dt,'x','v');spr(TILT,80,8,dt,'z','vz');
  const s=S1.x,inf=1+.12*charge,puff=1+.25*charge;
  const q=RC.x;   // recoil squash after firing
  bodyG.scale.set(inf*(1-.06*s)*(1+.12*q)+BS.x*.2,inf*(1-.08*s)*(1+.12*q)-BS.z*.02,inf*(1-.06*s)*(1-.2*q)+BS.z*.03);
  bodyG.position.z=BS.z*.03;bodyG.rotation.x=TILT.x*.05+(speedNow>0?.08:0);bodyG.rotation.z=TILT.z*.05;
  cheeks.forEach(c=>c.scale.setScalar(.21*(1+.18*s)*puff));
  if(BF){const pk=clamp(PAC1.x,-1.2,1.6),sk=clamp(s,-.2,1.25);cheeks.forEach((c,i)=>{const sd=i?-1:1,g=.21*(1+.18*s)*puff-.21;c.position.set(sd*(.275+g*.95+.012*sk),-.1,.285-g*.9)});
   pacG.position.z=.545-.012*sk+Math.max(-.012,pk*.02)-.008*charge;pacG.rotation.x=clamp(-.05*sk+pk*.06,-.07,.12);pacG.rotation.z=pk*.1}
  else{pacG.position.z=.47-.02*s+PAC1.x*.02-.02*charge;pacG.rotation.x=.25*s*-1+PAC1.x*.15;pacG.rotation.z=PAC1.x*.1}
  // ---- eyes: slow blink, lids droop mid-cycle
  blinkT-=dt;if(blinkT<=0&&blinkP<0&&!hold){blinkP=0;blinkT=2.5+Math.random()*3.5}if(blinkP>=0){blinkP+=dt/.45;if(blinkP>=1)blinkP=-1}
  const bl=blinkP<0?0:Math.sin(blinkP*Math.PI),cover=hold?0:clamp(.1+.3*s+bl*.9,0,1);
  lids.forEach((l,i)=>{const e=eyeS[i],h=e[4]*2*cover;l.scale.y=Math.max(.001,h*.5);l.position.y=e[1]+e[4]-h*.5})
  // ---- hover + lean
  root.position.y=Y0+Math.sin(T*1.6)*.08;root.rotation.x=speedNow>0?.1:0;
  // ---- crown: counter-rotating layers, faster and brighter while charging
  const w=Math.PI*2/FLT.crownSpin*(1+5*charge);ang1+=dt*w;ang2-=dt*w*1.2;cO.rotation.z=ang2;cI.rotation.z=ang1;
  crownG.scale.setScalar(1+.12*charge+Math.sin(T*3)*.02);
  sparks.forEach((p,i)=>{p.a+=dt*(.5+3*charge);const rr=p.r*(1-.7*charge),tw=.6+.4*Math.sin(T*5+i*2);p.o.position.set(Math.cos(p.a)*rr,Math.sin(p.a)*rr,.05);p.o.scale.setScalar((p.s+.1*charge)*tw*1.5);p.o.rotation.z=T+i});
  // ---- braid: each segment follows the one before with lag; a sine travels down, amplitude grows toward the tip
  let prev=_a.set(0,-.12,-.42);
  for(let i=0;i<NS;i++){const wv=T*3.2-i*.75,amp=.03+.075*i,tx=prev.x+Math.sin(wv)*amp*.5,ty=prev.y+Math.cos(wv*.9+1)*amp*.3-.02,tz=prev.z-.2;
   const k=Math.min(1,dt*(16-i*1.4)),p=bp[i];p.x+=(tx-p.x+Math.sin(wv)*amp*.5*0)*k;p.y+=(ty-p.y)*k;p.z+=(tz-p.z)*k;
   p.x+=Math.sin(wv)*amp*dt*3;   // travelling wave
   const dx=p.x-prev.x,dy=p.y-prev.y,dz=p.z-prev.z,l=Math.hypot(dx,dy,dz)||1;const L=.2;if(l>L*1.2){const f=L*1.2/l;p.x=prev.x+dx*f;p.y=prev.y+dy*f;p.z=prev.z+dz*f}
   segs[i].position.copy(p);_b.set(p.x-prev.x,p.y-prev.y,p.z-prev.z).normalize();_q.setFromUnitVectors(ZZ,_b);segs[i].quaternion.copy(_q);
   if(i)joints[i-1].position.set((p.x+bp[i-1].x)/2,(p.y+bp[i-1].y)/2,(p.z+bp[i-1].z)/2);
   prev=bp[i]}
  braidUpdate(T,dt,charge);colors()}
 function updateDead(dt){const d=dead;
  // body deflates and ragdolls to the ground
  d.vy-=14*dt;let y=root.position.y+d.vy*dt;const fl=R*.35;if(y<fl){y=fl;d.vy=Math.abs(d.vy)>1.5?-d.vy*.3:0}root.position.y=y;
  const k=Math.min(1,d.t/.6);bodyG.scale.set(1+.25*k,1-.65*k,1+.25*k);root.rotation.z=d.roll*Math.min(1,d.t*2.2);root.rotation.x=.3*k;
  for(const s of bsegs){s.position.y+=(-.5-s.position.y)*Math.min(1,dt*3);s.scale.multiplyScalar(1-dt*.25)}if(BF)BF.braid();crownG.scale.multiplyScalar(1-dt*.5);glow.forEach(g=>{g.m.opacity=Math.max(0,g.o*(1-d.t/.7))});
  for(let i=0;i<NS;i++){const p=bp[i];p.y+=(-Y0+.12-p.y)*Math.min(1,dt*3);segs[i].position.copy(p);if(i)joints[i-1].position.set((p.x+bp[i-1].x)/2,(p.y+bp[i-1].y)/2,(p.z+bp[i-1].z)/2)}
  for(const e of debris){e.life+=dt;e.v.y-=14*dt;e.o.position.addScaledVector(e.v,dt);e.o.rotation.x+=e.w.x*dt;e.o.rotation.y+=e.w.y*dt;if(e.o.position.y<.1){e.o.position.y=.1;e.v.y=Math.abs(e.v.y)>1?-e.v.y*.4:0;e.v.x*=.8;e.v.z*=.8}}
  if(d.t>4){const o=clamp(1-(d.t-4)/2.5,0,1);for(const s of solid){s.m.transparent=true;s.m.opacity=o}if(o<=0&&!d.gone){d.gone=true;opts.onCorpseGone&&opts.onCorpseGone()}}}
 function dispose(){if(BF)BF.clear();group.parent&&group.parent.remove(group);for(const s of solid)s.m.dispose();for(const g of glow)g.m.dispose()}
 update(0,0,'idle');
 return{group,update,damage,blast,raycast,dispose,hp:{torso:70,head:70},
  get alive(){return alive},get moveMul(){return stagger>0?.3:1},get staggering(){return false},get frozen(){return false},get drain(){return drain},
  setDrain:k=>{drain=k},setPaint:k=>{paint=k},scaleHp:f=>{hp=Math.max(1,hp*f)},setHold:()=>{},recoil:(part,dir,weapon)=>{BS.vz-=5;PAC1.v+=8;flash=.14;stagger=.3},shatter:dir=>{if(alive){hp=0;die('ragdoll',true)}},
  setFrantic:()=>{},setSpeed:v=>{speedNow=v},startAttack:()=>{},cancelAttack:()=>{},setGait:()=>{},
  setCharge:k=>{if(k>0&&charge===0)sfx('fcharge',vol(),0,.5);charge=k},fire:()=>{RC.v+=-14;BS.vz-=10;sp=0;prevSuckPhase=0},
  takeHit:()=>{const a=hitAcc;return a},isFloater:true,get pieces(){return BF?[BF.left(),BF.n]:null},get pacWorld(){return pacG.getWorldPosition(new V3())}}
}
