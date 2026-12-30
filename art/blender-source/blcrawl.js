
// ================= CRAWLING. Hands are planted in the world and stay put while the body is dragged past them; elbows, knees, spine and head follow from that =================
const CR={stride:.86,st:.60,A:DIMS_A(),v0:{arm:new THREE.Vector3(0,-1,0),th:new THREE.Vector3(0,-.218,.06).normalize(),sh:new THREE.Vector3(0,-.209,-.072).normalize(),ft:new THREE.Vector3(0,0,1)},LT:Math.hypot(.218,.06),LS:Math.hypot(.209,.072)};
function DIMS_A(){return{u:DIMS.upperArm,f:DIMS.forearm}}
const _crX=new THREE.Vector3(1,0,0),_crv=[...Array(14)].map(()=>new THREE.Vector3()),_crq=[...Array(8)].map(()=>new THREE.Quaternion()),_crm=new THREE.Matrix4(),_cre=new THREE.Euler();
const crS=(x,a,b)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},crL=(a,b,w)=>a+(b-a)*w;
const crK=(K,u)=>{let i=0;while(i<K.length-2&&u>K[i+1][0])i++;return crL(K[i][1],K[i+1][1],crS(u,K[i][0],K[i+1][0]))};
function crBasis(d,x,q){const n=_crv[12].crossVectors(d,x).normalize(),X=_crv[13].crossVectors(n,d).normalize();_crm.makeBasis(X,n,d);return q.setFromRotationMatrix(_crm)}
const _crb={};function crAim(v0,key,d,x,q){let b=_crb[key];if(!b)b=_crb[key]=crBasis(v0,_crX,new THREE.Quaternion()).invert();return crBasis(d,x,q).multiply(b)}
const crHand=o=>o.userData.crh||(o.userData.crh=o.children.find(c=>c.userData.hand));
// the joints the walk code never clears
function crClean(zo){const p=zo.m.parts;for(const[f,l,s]of[[p.forearmHandL,p.legL,-1],[p.forearmHandR,p.legR,1]]){const h=crHand(f);if(h)h.rotation.set(0,0,0);f.rotation.y=0;l.userData.knee.rotation.set(0,0,0);l.userData.ankle.rotation.set(0,s*.6,0);l.rotation.set(0,0,s*.08)}}
function crNew(zo,ph){return{ph:ph===undefined?Math.random():ph,H:[0,1].map(()=>({w:new THREE.Vector3(),a:new THREE.Vector3(),b:new THREE.Vector3(),on:-1,k:0})),F:[0,1].map(()=>({w:new THREE.Vector3(),a:new THREE.Vector3(),on:0})),dip:0,dv:0,o:Math.random()*9,hy:0,st:0}}
// how hard the body is moving right now: it surges as each hand pulls and nearly stops while he reaches
const crSurge=(C,one)=>one===undefined?1+.85*Math.sin(12.566*C.ph-.25):Math.max(.12,1+1.1*Math.sin(6.283*(C.ph+one*.5)+.2));
// o: rot, gy (ground under him), v (average speed), hy/sy hip and shoulder height, head (0 tucked .. 1 up), tuck (elbows in), legs 0 none 1 knees, drag 0..1 legs trail behind, G(world point)=height to plant on, st 0..1 getting up
function crPose(zo,C,dt,o){const m=zo.m,p=m.parts,g=m.group,S_=g.scale.x,hp=m.hp,X=g.position.x,Z=g.position.z,s=Math.sin(o.rot),c=Math.cos(o.rot),u=o.st||0,hips=p.hips,torso=p.torso,root=p.root;
 const T=S.time+C.o,loc=(w,v)=>{const a=(w.x-X),b=(w.z-Z);return v.set((a*c-b*s)/S_,(w.y-g.position.y)/S_,(a*s+b*c)/S_)},wor=(x,z,v)=>v.set(X+(x*c+z*s)*S_,0,Z+(-x*s+z*c)*S_);
 const cy=6.2832*C.ph,sw=Math.cos(cy),alive=1-crS(u,0,.25);
 // where the game would have put him, to blend into at the end
 const wB=o.base!==undefined?o.base:crS(u,.80,1),J=wB>0?[hips,torso,p.head,p.upperArmL,p.upperArmR,p.forearmHandL,p.forearmHandR,p.legL,p.legR,p.legL.userData.knee,p.legR.userData.knee,p.legL.userData.ankle,p.legR.userData.ankle,crHand(p.forearmHandL),crHand(p.forearmHandR)]:null,B=J&&J.map((q,i)=>(C.bq||(C.bq=J.map(()=>new THREE.Quaternion())))[i].copy(q.quaternion)),by=root.position.y+hips.position.y;
 // shoulders drop when a hand takes the weight, then spring back
 C.dv+=(-190*C.dip-17*C.dv)*dt;C.dip+=C.dv*dt;
 const hy=(u>0?crK([[0,o.hy],[.16,o.hy-.015],[.36,.36],[.60,.455],[.78,.515],[1,.50]],u):o.hy)+.018*Math.sin(cy*2+.6)*alive,sy=o.sy+C.dip+.022*Math.sin(cy*2-.4),P0=Math.acos(clamp((sy-hy)/.70,-.6,1));
 const pit=q=>u>0?crK([[0,P0],[.30,1.62],[.50,1.45],[.74,.62],[.90,.02],[1,.07]],q):P0;
 const pH=clamp(pit(u>0?Math.min(1,u+.05):0)-.10*alive*(o.legs?1:.2),0,o.dive?2.3:1.75),pT=pit(Math.max(0,u-.05))+.10*alive*(o.legs?1:.2);
 hips.position.set(.018*Math.sin(cy)*alive,hy,0);root.position.y=0;
 const qH=_crq[0].setFromEuler(_cre.set(pH,.10*Math.sin(cy+1.1)*alive,(.15+(o.legs?0:.16))*sw*alive));hips.quaternion.copy(qH);
 const qT=_crq[1].setFromEuler(_cre.set(pT,.15*Math.cos(cy-5.03)*alive+.05*Math.sin(T*2.1)*(1-alive),-.21*sw*alive));torso.quaternion.copy(_crq[2].copy(qH).invert().multiply(qT));
 const pT0=_crv[0].copy(torso.position).applyQuaternion(qH).add(hips.position);
 // head: hangs while he heaves himself up, then snaps onto you
 const hdP=u>0?crK([[0,.18],[.34,1.25],[.62,1.35],[.80,.75],[.90,-.16],[1,.10]],u):crL(pT-.05,.16,o.head),look=o.look||0,qHd=_crq[3].setFromEuler(_cre.set(hdP+.06*Math.sin(cy*2-1.2)*alive,0,0)).premultiply(_crq[4].setFromAxisAngle(_crv[1].set(0,1,0),clamp(look,-.8,.8)*(u>0?crS(u,.8,.95)*.5:o.head)+.10*sw*alive*o.head));
 qHd.multiply(_crq[4].setFromAxisAngle(_crv[1].set(0,0,1),(.20*Math.sin(T*1.7)+.12*Math.sin(T*4.3))*(u>0?1-crS(u,.85,1):1)));p.head.quaternion.copy(_crq[4].copy(qT).invert().multiply(qHd));
 // ---- arms
 for(let i=0;i<2;i++){const sd=i?1:-1,up=i?p.upperArmR:p.upperArmL,fo=i?p.forearmHandR:p.forearmHandL,H=C.H[i];if(!(hp[up.name]>0))continue;const ha=crHand(fo);
  const sh=_crv[2].copy(up.position).applyQuaternion(qT).add(pT0),ph=(((C.ph+i*.5)%1)+1)%1,wide=crL(.36,.25,o.tuck||0);let sg=0,cl=.35,flat=1,rel=0;
  if(H.on<0){wor(sh.x*.6+sd*.10,sh.z+(ph<CR.st?.33-.52*ph/CR.st:.05),H.w);if(o.lim)o.lim(H.w);H.w.y=o.G(H.w)+.035*S_;H.on=ph<CR.st?1:0;H.a.copy(H.w)}
  const free=u>0?crS(u,i?.40:.48,i?.62:.68):0;
  if(u>0){// getting up: whatever was in the air slaps down and both push, then let go
   if(H.on===0){H.k=Math.min(1,(H.k||0)+dt*7);wor(sd*.30,sh.z+.16,H.b);H.b.y=o.G(H.b)+.035*S_;H.w.lerp(H.b,Math.min(1,dt*16));H.w.y=Math.max(H.w.y,o.G(H.w)+.035*S_);if(H.k>=1)H.on=1}}
  else if(ph<CR.st){if(H.on===0){H.on=1;C.dv-=.55;H.w.copy(H.b);if(o.slap)o.slap(H.w)}cl=.30+.55*crS(ph,.05,.35)}
  else{const q=(ph-CR.st)/(1-CR.st);if(H.on===1){H.on=0;H.a.copy(H.w)}
   if(q<.72){const ahead=(1-q)*(1-CR.st)*o.v/Math.max(.05,o.v)*(o.stride||CR.stride)*.9;wor(sd*wide,sh.z+(o.reach||.33)+ahead/S_,H.b);if(o.lim)o.lim(H.b);H.b.y=o.G(H.b)+.035*S_}
   // peel off slowly, swing out and over, slap down fast
   const e=Math.pow(q,1.5)*(1+.5*(1-q)),lift=Math.sin(Math.PI*Math.pow(q,.8))*(.17+.10*(o.lift||0));H.w.lerpVectors(H.a,H.b,Math.min(1,e));H.w.y=Math.max(crL(H.a.y,H.b.y,crS(q,.25,1)),0)+lift*S_;const out=Math.sin(Math.PI*q)*.12*sd*(1-(o.tuck||0))*(o.lim?0:1);H.w.x+=out*c*S_;H.w.z-=out*s*S_;sg=Math.sin(Math.PI*q);cl=-.25*sg+.2;flat=1-.85*Math.sin(Math.PI*Math.min(1,q*1.15))}
  const t=loc(H.w,_crv[3]);if(free>0){t.lerp(_crv[4].set(sh.x+sd*.10,sh.y-(CR.A.u+CR.A.f)*.95+.02*Math.sin(T*3+i),sh.z+.10),free);flat=1-free;cl=crL(cl,.25,free)}
  const a=CR.A.u,b=CR.A.f,d=_crv[5].copy(t).sub(sh);let L=d.length();const mx=(a+b)*.995;if(L>mx){t.copy(sh).addScaledVector(d,mx/L);L=mx}L=Math.max(L,Math.abs(a-b)+.03);d.normalize();
  const ca=clamp((a*a+L*L-b*b)/(2*a*L),-1,1),pole=_crv[6].set(sd*crL(1,.45,o.tuck||0),crL(.62,.95,o.tuck||0),-.45).lerp(_crv[7].set(sd*.35,-.1,-1),free);pole.addScaledVector(d,-pole.dot(d)).normalize();
  const el=_crv[7].copy(sh).addScaledVector(d,a*ca).addScaledVector(pole,a*Math.sqrt(1-ca*ca)),ud=_crv[8].copy(el).sub(sh).normalize(),fd=_crv[9].copy(t).sub(el).normalize(),ax=_crv[10].crossVectors(fd,ud);if(ax.lengthSq()<1e-5)ax.set(1,0,0);ax.normalize();
  const qU=crAim(CR.v0.arm,'arm',ud,ax,_crq[4]);up.quaternion.copy(_crq[5].copy(qT).invert().multiply(qU));
  if(!(hp[fo.name]>0))continue;const qF=crAim(CR.v0.arm,'arm',fd,ax,_crq[6]);fo.quaternion.copy(_crq[5].copy(qU).invert().multiply(qF));
  if(ha){_crm.makeBasis(_crv[10].set(-1,0,0),_crv[11].set(0,0,-1),_crv[4].set(0,-1,0));const qP=_crq[5].setFromRotationMatrix(_crm).premultiply(_crq[7].setFromAxisAngle(_crv[4].set(0,1,0),-sd*-.30));qP.premultiply(_crq[7].copy(qF).invert());ha.quaternion.setFromEuler(_cre.set(-.55*sg-.25*free,0,0)).slerp(qP,clamp(flat,0,1));for(const f of ha.userData.fingers||[]){f.f.rotation.x=-.10-.62*cl;f.f.rotation.z=f.ang*(1+.35*flat)}}}
 // ---- legs
 for(let i=0;i<2;i++){const sd=i?1:-1,lg=i?p.legR:p.legL,F=C.F[i];if(!(hp[lg.name]>0))continue;const kn=lg.userData.knee,an=lg.userData.ankle,hj=_crv[2].copy(lg.position).applyQuaternion(qH).add(hips.position),th=_crv[3],sn=_crv[4],ft=_crv[5];
  // on his knees: each knee slides up under him opposite the reaching hand, shin and the top of the foot dragging behind
  const q=(((C.ph+(i?0:.5)+.06)%1)+1)%1,kz=q<.62?crL(.13,-.13,q/.62):crL(-.13,.13,crS(q,.62,1)),li=q<.62?0:Math.sin(Math.PI*(q-.62)/.38)*.035,gk=(o.G(wor(hj.x,hj.z+kz,_crv[6]))-g.position.y)/S_+.036+li,dy=clamp(hj.y-gk,.02,CR.LT*.995),dz=Math.sqrt(Math.max(0,CR.LT*CR.LT-dy*dy))*(kz<-.03?-1:1)*(Math.abs(kz)>.02?1:.3);
  th.set(sd*.10,-dy,crL(kz,dz,.35)).normalize();const kp=_crv[7].copy(hj).addScaledVector(th,CR.LT);sn.set(-sd*.05,clamp((gk+.02-kp.y)/CR.LS,-.7,.5)-.02+li*1.5,-1).normalize();ft.set(sd*.12,-.22,-1).normalize();
  const D=o.drag||0;if(D>0){const k=Math.sin(cy*2+i*3.14);const U=o.lu||0;th.lerp(_crv[8].set(sd*(o.lim?.06:.16),(-.20+.22*k)*(1-Math.min(1,U*3))+U+.10*k*U,-1).normalize(),D).normalize();sn.lerp(_crv[8].set(sd*.05,-.10*(1-Math.min(1,U*3))+U+.42*Math.max(0,-k),-1).normalize(),D).normalize();ft.lerp(_crv[8].set(sd*.1,-.5,-1).normalize(),D).normalize()}
  // getting up: this foot comes through and takes the floor
  if(u>0){const a0=i?.04:.30,a1=i?.28:.54,w=crS(u,a0,a1);if(!F.on){F.on=1;wor(sd*.13,(i?.17:.11)+.18,F.w);F.w.y=o.G(F.w)}if(w>0){const tg=loc(F.w,_crv[8]);tg.y+=.093+.10*Math.sin(Math.PI*w);const kp0=_crv[9].copy(hj).addScaledVector(th,CR.LT).addScaledVector(sn,CR.LS);tg.lerpVectors(kp0,_crv[10].copy(tg),w);
    const d=_crv[11].copy(tg).sub(hj);let L=clamp(d.length(),.06,(CR.LT+CR.LS)*.998);d.normalize();const ca=clamp((CR.LT*CR.LT+L*L-CR.LS*CR.LS)/(2*CR.LT*L),-1,1),pl=_crv[10].set(sd*.35,.25,1);pl.addScaledVector(d,-pl.dot(d)).normalize();
    const kk=_crv[6].copy(hj).addScaledVector(d,CR.LT*ca).addScaledVector(pl,CR.LT*Math.sqrt(1-ca*ca));th.copy(kk).sub(hj).normalize();sn.copy(hj).addScaledVector(d,L).sub(kk).normalize();ft.lerp(_crv[8].set(sd*.45,-.45*Math.sin(Math.PI*w),1).normalize(),crS(w,.15,.8));if(ft.lengthSq()<.05)ft.set(0,-1,.1);ft.normalize()}}
  const qA=crAim(CR.v0.th,'th',th,_crX,_crq[4]);lg.quaternion.copy(_crq[5].copy(qH).invert().multiply(qA));const qB=crAim(CR.v0.sh,'sh',sn,_crX,_crq[6]);kn.quaternion.copy(_crq[5].copy(qA).invert().multiply(qB));
  const fx=ft.z<0?_crv[8].set(1,0,0):_crX,qC=crAim(CR.v0.ft,'ft',ft,fx,_crq[7]);an.quaternion.copy(_crq[5].copy(qB).invert().multiply(qC))}
 if(J){J.forEach((q,i)=>q.quaternion.slerp(B[i],wB));hips.position.y=crL(hips.position.y,by,wB);hips.position.x*=1-wB}}
Object.assign(SFXG,{cr_hand:.8});SFX.cr_hand=t=>{nz('zombie',t,.05,'lowpass',R_(500,900),180,1,.8);tn('zombie',t,.07,'sine',R_(90,130),55,.4);nz('zombie',t+.03,.16,'bandpass',R_(1400,2200),900,1.2,.10)};
function crSlap(w){const d=Math.hypot(P.x-w.x,P.z-w.z);if(d<18)sfx('cr_hand',clamp(1-d/18,.05,1)*.8,0,.05);if(d<26)for(let i=0;i<2;i++){const a=Math.random()*6.28;ppEmit(w.x,w.y+.02,w.z,Math.cos(a)*.7,.35+Math.random()*.5,Math.sin(a)*.7,.24,.25,.33,.28)}}
// both legs shot off: he keeps coming on his arms
function crStep(zo){const C=zo.cr;if(!C)return 1;const h=zo.m.hp,L=h.upperArmL>0&&h.forearmHandL>0,R=h.upperArmR>0&&h.forearmHandR>0;return L&&R?crSurge(C):crSurge(C,L?0:1)}
function crLegless(zo,dt){const m=zo.m,C=zo.cr||(zo.cr=crNew(zo)),vx=zo.x-(C.lx===undefined?zo.x:C.lx),vz=zo.z-(C.lz===undefined?zo.z:C.lz);C.lx=zo.x;C.lz=zo.z;const spd=zo.base*GT.speed*m.speedMul,go=Math.hypot(vx,vz)>1e-4&&m.moveMul>0;C.ph+=dt*(go?Math.max(.55,spd/.62):.12);C.at=(C.at||0)+(((zo.wind>0||zo.rw>0||zo.cool>1)?1:0)-(C.at||0))*Math.min(1,dt*9);C.sk=(C.sk||0)+(1-(C.sk||0))*Math.min(1,dt*4);
 for(const H of C.H)if(H.on===1&&Math.hypot(H.w.x-zo.x,H.w.z-zo.z)>1.7)H.on=-1;
 crPose(zo,C,dt,{rot:zo.rot,v:spd,stride:.62,reach:.30,hy:.15,sy:.36+.03*Math.sin(S.time*1.3),head:1,legs:0,G:w=>tH(w.x,w.z),base:Math.max(C.at,1-C.sk),slap:crSlap,look:0})}
// one leg from hip to a planted foot. tg: ankle, ft: where the toes point (both in his own space)
function crLeg(p,i,qH,tg,ft){const sd=i?1:-1,lg=i?p.legR:p.legL,kn=lg.userData.knee,an=lg.userData.ankle,hj=_crv[2].copy(lg.position).applyQuaternion(qH).add(p.hips.position),d=_crv[3].copy(tg).sub(hj);const L=clamp(d.length(),.07,(CR.LT+CR.LS)*.999);d.normalize();const ca=clamp((CR.LT*CR.LT+L*L-CR.LS*CR.LS)/(2*CR.LT*L),-1,1),pl=_crv[4].set(sd*.30,.1,1);pl.addScaledVector(d,-pl.dot(d)).normalize();
 const kk=_crv[5].copy(hj).addScaledVector(d,CR.LT*ca).addScaledVector(pl,CR.LT*Math.sqrt(1-ca*ca)),th=_crv[6].copy(kk).sub(hj).normalize(),sn=_crv[7].copy(hj).addScaledVector(d,L).sub(kk).normalize();
 const qA=crAim(CR.v0.th,'th',th,_crX,_crq[4]);lg.quaternion.copy(_crq[5].copy(qH).invert().multiply(qA));const qB=crAim(CR.v0.sh,'sh',sn,_crX,_crq[6]);kn.quaternion.copy(_crq[5].copy(qA).invert().multiply(qB));const qC=crAim(CR.v0.ft,'ft',ft,_crX,_crq[7]);an.quaternion.copy(_crq[5].copy(qB).invert().multiply(qC))}
// shouldering the door and stumbling down the steps: one foot per tread, dropping his weight on each
const CRF=[[-.95,0],[-.55,0],[-.15,0],[.28,0],[.68,0],[1.06,0],[1.40,1],[1.70,2],[2.0,3],[2.3,4],[2.6,5],[2.9,6],[3.28,7],[3.72,7],[4.1,7]].map(([z,n])=>[z,1.3*(1-n/7)]),crFy=y=>y;
function crDoor(zo,s,dt,t){const m=zo.m,p=m.parts,g=m.group,S_=g.scale.x,F=s.O.foot||CRF,k=m.moveMul<.2?.12:1;if(s.n===undefined){s.n=1;s.f=0;s.dv=0;s.dp=0;s.lead=Math.random()<.5?1:0}
 const st=F[s.n+1][1]!==F[s.n][1]&&F[s.n+1][1]>0,T=(st?.235:.20)*(s.n===2?1.5:1)/(s.v||(s.v=.9+Math.random()*.25));s.f+=dt*k/T;while(s.f>=1&&s.n<F.length-2){s.f-=1;s.n++;s.dv-=st?1.5:.7;if(s.D){_bhv.set(s.O.x,crFy(F[s.n][1]),s.O.z+F[s.n][0]);s.D.g.localToWorld(_bhv);const d=Math.hypot(P.x-_bhv.x,P.z-_bhv.z);if(d<16)sfx('cr_hand',clamp(1-d/16,.05,1)*.7,0,.05)}}
 const f=Math.min(1,s.f),a=F[s.n-1],b=F[s.n],c=F[s.n+1],e=f*f*(3-2*f);s.dv+=(-210*s.dp-17*s.dv)*dt;s.dp+=s.dv*dt;
 // hips sit over the planted foot, then tip past it and fall onto the next one
 const hz=crL((a[0]+b[0])/2,(b[0]+c[0])/2,crL(f,f*f,st?.45:.15)),h0=crFy(Math.min(a[1],b[1])),h1=crFy(Math.min(b[1],c[1])),hy=crL(h0,h1,Math.pow(f,st?2.2:1))+.455+s.dp*.5+.02*Math.sin(Math.PI*f);
 crClean(zo);_bhv.set(s.O.x+s.jx,0,s.O.z+hz);s.D.g.localToWorld(_bhv);g.position.set(_bhv.x,s.D.g.position.y,_bhv.z);zo.x=_bhv.x;zo.z=_bhv.z;zo.rot=s.D.rot;g.rotation.set(0,zo.rot,0);m.setFrantic(1);m.setSpeed(0);m.update(t,dt,'walk');
 p.root.position.y=0;const pl=(s.n+s.lead)%2,sd=pl?1:-1,bash=crS(hz,-.8,-.25)*(1-crS(hz,.05,.5)),lean=(st?.30:.12)+.18*Math.sin(Math.PI*f)-s.dp*1.6;
 const qH=_crq[0].setFromEuler(_cre.set(.10+lean*.3,-sd*.16*Math.cos(Math.PI*f),sd*.09*Math.sin(Math.PI*f)));p.hips.quaternion.copy(qH);p.hips.position.set(sd*.035*Math.sin(Math.PI*f),hy/S_,0);
 p.torso.rotation.x+=lean*.7+bash*.35;p.torso.rotation.y+=sd*.20*Math.cos(Math.PI*f)-bash*.75;p.torso.rotation.z+=-sd*.10*Math.sin(Math.PI*f);p.head.rotation.x-=lean*.55-s.dp*1.2;p.head.rotation.y+=bash*.6;
 if(bash>0)for(const n of['upperArmL','upperArmR'])if(m.hp[n]>0)p[n].rotation.x+=bash*(n==='upperArmR'?.9:-.1);
 const pt=_crv[8].set(sd*.11,(crFy(b[1])+.093)/S_,(b[0]-hz)/S_),roll=crS(f,.62,1);pt.y+=roll*.05;crLeg(p,pl,qH,pt,_crv[9].set(sd*.35,-.55*roll,1).normalize());
 const sw=crS(f,.08,.94),y0=crFy(a[1]),y1=crFy(c[1]),ft=_crv[8].set(-sd*.11,(crL(y0,y1,crS(f,.35,1))+.093+.13*Math.sin(Math.PI*Math.pow(f,.8)))/S_,(crL(a[0],c[0],sw)-hz)/S_);crLeg(p,1-pl,qH,ft,_crv[9].set(-sd*.35,-.6*(1-crS(f,.1,.6))+.18*crS(f,.5,.8)*(1-crS(f,.9,1)),1).normalize());
 if(s.n>=F.length-2&&f>=.98){crClean(zo);g.position.y=tH(zo.x,zo.z);zo.sp=null;return false}return true}
