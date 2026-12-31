
// ================= NOTHING IS HELD. The weapon hangs beside him on its own spring; the right nub points it, the left nub mimes what a hand would be doing =================
// _tw comes in as where a hand would hold the gun, and goes out as where the right nub is
const PS_X={4:.46,12:.30,10:.26};          // big or two-handed things float further out, clear of his head
function psHold(x,y,z,dt,mv,runK){const W=PSW,h=Math.min(dt,.05)/2,t=S.time,sy=Math.sin(P.yaw),cy=Math.cos(P.yaw),vF=-M.vx*sy-M.vz*cy,vR=M.vx*cy-M.vz*sy;W.on=CHA.hold>0||mouseDown||ADSS.v>.05||S.reloadT>0;W.act+=((W.on?1:0)-W.act)*Math.min(1,dt*10);const q=1-W.act*.75;x+=PS_X[S.w]||0;
 x+=.020*Math.sin(t*1.25)*q-clamp(vR*.012,-.10,.10)-clamp((CHA.yr||0)*-.022,-.14,.14);y+=(.038*Math.sin(t*1.9)+.012*Math.sin(t*3.1))*q-clamp(P.vy*.016,-.16,.16);z+=clamp(vF*.013,-.05,.12);
 const l=W.l,v=W.v;if(Math.hypot(l.x-x,l.y-y,l.z-z)>1.5)l.set(x,y,z);for(let i=0;i<2;i++){v.x+=(170*(x-l.x)-17*v.x)*h;v.y+=(150*(y-l.y)-14*v.y)*h;v.z+=(170*(z-l.z)-15*v.z)*h;l.addScaledVector(v,h)}
 chWorld(l.x,l.y,l.z,W.w);
 // the nub stays close to him, open toward the gun, and jerks when it fires
 const a=W.act,rk=-CHA.rk;_tw.set(.105+(l.x-.105)*(.50+.08*a),l.y-.20+.06*a+.03*rk+.015*Math.sin(t*1.9+.6),l.z*(.48+.10*a)+.05*rk);CH.R.localToWorld(_tw)}
function psGrip(){const g=CH.grip,h=CH.ARM[1].hd;h.updateMatrixWorld(true);g.position.copy(h.worldToLocal(_ps1.copy(PSW.w)));g.updateMatrixWorld(true)}
// the left nub: from where a hand would be on the gun, keep the motion and drop the reach
function psLeft(dt,pelWY,ph,mv,runK,rel){const W=PSW,R=CH.R,a=Math.max(W.act,rel>0?1:0);R.worldToLocal(_ps1.copy(_tw));_ps1.sub(W.l);const k=rel>0?.85:.45,t=S.time,sw=.10*Math.cos(ph)*runK*mv;
 _ps2.set(-.36-.04*runK*mv,pelWY-.10+.10*runK*mv+.015*Math.sin(t*1.6),-.10+.16*runK*mv+sw);_ps3.set(-.24+clamp(_ps1.x*k,-.18,.24),pelWY+.24+clamp(_ps1.y*k,-.25,.25),-.40+clamp(_ps1.z*k,-.10,.20));_ps2.lerp(_ps3,a);if(PO.la>.002)_ps2.lerp(_ps3.set(PO.lx,pelWY+PO.ly,PO.lz),PO.la);_tw.copy(R.localToWorld(_ps2))}
// soft wrists: the mitten carries on from the arm toward what it is working, thumb on the inside and up, and the twist is spread along the whole arm
const _pf=new THREE.Vector3(),_pt=new THREE.Vector3(),_pu=new THREE.Vector3(),_pl=new THREE.Vector3(),_pw=new THREE.Vector3(),_ptw=[0,0],_ptm=[0,0],_pqu=new THREE.Quaternion(),_pql=new THREE.Quaternion(),_pqh=new THREE.Quaternion(),_pqr=new THREE.Quaternion(),_pqs=new THREE.Quaternion(),_PDN=new THREE.Vector3(0,-1,0);
function psWrist(h,s){const R=CH.R,lo=h.parent,up=lo.parent,i=s>0?1:0,a=s>0?Math.max(.45,PSW.act):Math.max(PO.la,PSW.act*.9);up.updateMatrixWorld(true);
 R.worldToLocal(_ps1.setFromMatrixPosition(h.matrixWorld));R.worldToLocal(_ps2.setFromMatrixPosition(lo.matrixWorld));R.worldToLocal(_ps3.setFromMatrixPosition(up.matrixWorld));_pu.subVectors(_ps2,_ps3).normalize();_pl.subVectors(_ps1,_ps2).normalize();_pf.copy(_pl);
 if(s>0){_ps3.copy(PSW.l).sub(_ps1);_ps3.y+=.10-.5*CHA.rk;_ps3.normalize();_pf.lerp(_ps3,.38+.12*a).normalize()}else _pf.lerp(_ps3.set(-.10,.62,-.70).normalize(),.45*a).normalize();
 _pf.x+=.10*Math.sin(S.time*2.3+s)*(1-a*.5);_pf.normalize();
 // each part of the arm carries straight on from the one before it, starting from the pose he was sculpted in
 _pw.set(s*BPS.AD[0],BPS.AD[1],0);_pqs.setFromUnitVectors(_PDN,_pw);_pqu.setFromUnitVectors(_pw,_pu).multiply(_pqs);_pql.setFromUnitVectors(_pu,_pl).multiply(_pqu);_pqh.setFromUnitVectors(_pl,_pf).multiply(_pql);
 // then a little roll brings the thumb to the inside and up, most of it taken by the forearm
 _pt.set(-s,.35+.45*Math.max(0,_pf.y+.35),-.30);_pt.addScaledVector(_pf,-_pt.dot(_pf));if(_pt.lengthSq()<.02)_pt.set(0,1,0).addScaledVector(_pf,-_pf.y);_pt.normalize();_ps1.set(-s,0,0).applyQuaternion(_pqh);_ps2.crossVectors(_ps1,_pt);let t=Math.atan2(-_ps2.dot(_pf),_ps1.dot(_pt));while(t-_ptw[i]>Math.PI)t-=6.28318;while(t-_ptw[i]<-Math.PI)t+=6.28318;t=clamp(t,-1.9,1.9);const d=clamp(S.time-_ptm[i],0,.05);_ptm[i]=S.time;t=_ptw[i]+=(t-_ptw[i])*(1-Math.exp(-d*14));
 R.getWorldQuaternion(_pqr);const ro=v=>_pqs.set(0,Math.sin(v/2),0,Math.cos(v/2));_pqu.multiply(ro(t*.30)).premultiply(_pqr);_pql.multiply(ro(t*.74)).premultiply(_pqr);_pqh.multiply(ro(t)).premultiply(_pqr);
 up.parent.getWorldQuaternion(_pqs).invert();up.quaternion.copy(_pqs.multiply(_pqu));lo.quaternion.copy(_pqu.invert().multiply(_pql));h.quaternion.copy(_pql.invert().multiply(_pqh));up.updateMatrixWorld(true)}
function psBeads(dt){const H=PSH,W=PSW;if(!H)return;const gm=CHM[S.w],on=gm&&!S.dead?1:0;H.bk=(H.bk||0)+(on-(H.bk||0))*Math.min(1,dt*8);W.kick=Math.max(0,W.kick-dt*3);if(S.flashFire>.9)W.kick=1;H.ba=(H.ba||0)+dt*(1.5+3.2*W.act+7*W.kick);const r=.30-.05*W.act+.08*W.kick;
 _psq.setFromEuler(_pse.set(-.5+.3*Math.sin(S.time*.7),0,.35));H.bd.forEach((o,i)=>{const a=H.ba+i*2.0944;_ps1.set(Math.cos(a)*r,.03*Math.sin(a*2+i),Math.sin(a)*r).applyQuaternion(_psq);o.position.set(W.l.x+_ps1.x,W.l.y+.06+_ps1.y,W.l.z-.10+_ps1.z);o.scale.setScalar((.78-.14*i)*H.bk);o.visible=H.bk>.02})}
// ================= THE BENT SPOON. V: it whips across in front of him, bends back as it goes and snaps over. Press V again right at the snap and the next one hits much harder =================
const PSP={a:-1,k:0,q:false,hit:false,cool:0,out:0,hot:false,next:false,win:0,hits:0,sweet:0,gl:0,home:0,tr:false,w:0,p:new THREE.Vector3(-.4,1.5,.2),d:new THREE.Vector3(0,1,0),z:new THREE.Vector3(0,0,1),
 K:[null,{d:.44,at:.17,cd:.36,dmg:1.25,r:3.2},{d:.44,at:.17,cd:.36,dmg:1.25,r:3.2}],
 SK:[null,[[0,-.62,.46,-.10,-.70,.60,.30],[.08,-.86,.44,-.18,-.95,.20,.22],[.14,-.50,.32,-.72,-.62,.10,-.78],[.19,.10,.26,-.86,.25,.06,-.97],[.25,.62,.32,-.62,.92,.12,-.38],[.44,.70,.46,-.34,.88,.42,-.20]],
  [[0,.70,.46,-.34,.88,.42,-.20],[.08,.82,.56,-.24,.94,.34,.05],[.14,.50,.44,-.68,.66,.20,-.72],[.19,-.10,.34,-.88,-.22,.10,-.97],[.25,-.64,.30,-.62,-.93,.08,-.36],[.44,-.66,.42,-.24,-.76,.55,-.10]]]};
const psyOn=()=>!!(BLZ.on&&PSH);
Object.assign(SFXG,{ps_whip:3.4,ps_snap:1.6,ps_hit:2.4,ps_sweet:2.0,ps_hum:.7});
SFX.ps_whip=t=>{nz('weapons',t,.16,'bandpass',R_(420,560),R_(1500,1900),1.6,.34);tn('weapons',t,.20,'sine',R_(300,340),R_(620,700),.22)};
SFX.ps_snap=t=>tn('weapons',t,.16,'triangle',1240,1660,.30);
SFX.ps_hit=t=>{const p=R_(.94,1.08);for(const[f,g,d]of[[740,.9,.34],[1190,.5,.26],[1985,.32,.18]])tn('weapons',t,d,'sine',f*p,f*p*.985,g);nz('weapons',t,.025,'bandpass',2600,1500,1.8,.8);tn('weapons',t,.12,'sine',170,64,.9)};
SFX.ps_sweet=t=>{[660,990,1320].forEach((f,i)=>tn('weapons',t+i*.035,.28,'sine',f,f*1.01,.5));tn('weapons',t,.24,'sine',120,40,1.2,true)};
function psGo(){const P_=PSP;P_.k=P_.k%2+1;P_.a=0;P_.hit=false;P_.snap=false;P_.q=false;P_.hot=P_.next;P_.next=false;P_.cool=P_.K[1].cd;P.mCd=P_.cool;P_.out=1.5;sfx('ps_whip',0,0,.04);if(P_.hot){P_.sweet++;sfx('ps_sweet')}const v=1.8;if(P.y<=P.gy+.05){M.vx-=Math.sin(P.yaw)*v;M.vz-=Math.cos(P.yaw)*v}}
function psHit(){const P_=PSP,D=P_.K[P_.k],hot=P_.hot,R=D.r+(hot?.5:0),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),s=P_.k===1?1:-1;let n=0;for(const o of ZS.slice()){if(o.dead||o.gone||o.sp&&o.sp.k&&!bhOut(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz)||.01;if(d>R+(o.pt?.6:0)||d>.9&&(dx*fx+dz*fz)/d<.18)continue;if(o.fl&&(o.cy||2.5)-(P.y||0)>3.2)continue;
  const dir=new THREE.Vector3(dx/d,0,dz/d),y=o.fl?(o.cy||2.5):1.1+tH(o.x,o.z)+Math.random()*.3;o.m.group.updateMatrixWorld(true);o.mh=(o.mh||0)+1;o.m.damage('torso',MEL.dmg*D.dmg*(hot?1.75:1)*melR()*GT.dmgMul*OC.dmg(),new THREE.Vector3(o.x,y,o.z),dir,{carve:true,kind:'bullet',weapon:'melee'});n++;money(10,new THREE.Vector3(o.x,1.8,o.z));o.wind=0;o.m.cancelAttack&&o.m.cancelAttack();o.cool=Math.max(o.cool,1);
  if(!o.dead){const X=dir.x*.55-dir.z*s*.85,Z=dir.z*.55+dir.x*s*.85;if(hot)launch(o,X,Z,3.2,4.4);else knock(o,new THREE.Vector3(X,0,Z),8)}
  for(let i=0;i<(hot?12:6);i++)flk(o.x,y,o.z,(Math.random()-.5)*4-dir.z*s*3,Math.random()*3,(Math.random()-.5)*4+dir.x*s*3,i%3?0xb4f79c:0xe8503f,.018+Math.random()*.02,.34,0)}
 tgtNear(P.x+fx*1.6,1.4+(P.y||0),P.z+fz*1.6,1.6,MEL.dmg*D.dmg*(hot?1.75:1)*melR()*OC.dmg());P_.hits+=n;if(n){sfx('ps_hit',0,0,.03);P.shake=Math.min(1,P.shake+(hot?.5:.22)*GT.shake);S.hitT=.12}return n}
{const m0=meleeAttack;if(BLZ.on)meleeAttack=function(){if(!psyOn())return m0();if(S.dead)return;const P_=PSP;if(P_.a>=0||P_.cool>0){if(P_.a>=.20&&P_.a<=.36&&!P_.next&&!P_.miss)P_.next=true;else if(P_.a>.05&&P_.a<.20)P_.miss=true;P_.q=true;return}P_.miss=false;psGo()}}
const _pk=[0,0,0,0,0,0];
function psSpoon(o,dt){const P_=PSP,H=PSH,sp=H.sp,t=S.time;P_.cool=Math.max(0,P_.cool-dt);P_.w=0;P_.tr=false;let px,py,pz,dx,dy,dz,bend=0,K=9,vx=0,vy=0,vz=1;const pY=CH.pel.position.y||1.02;
 if(P_.a>=0){const D=P_.K[P_.k],s=P_.k===1?1:-1;P_.a+=dt;const a=P_.a;if(!P_.hit&&a>=D.at){P_.hit=true;psHit()}if(!P_.snap&&a>=.20){P_.snap=true;sfx('ps_snap')}
  const A=Math.min(a,D.d);skAt(P_.SK[P_.k],Math.max(0,A-.012),_pk);const x0=_pk[0]+_pk[3]*.6,y0=_pk[1]+_pk[4]*.6,z0=_pk[2]+_pk[5]*.6;skAt(P_.SK[P_.k],A,_pk);[px,py,pz,dx,dy,dz]=_pk;if(a<.27){vx=px+dx*.6-x0;vy=py+dy*.6-y0;vz=pz+dz*.6-z0;if(Math.hypot(vx,vy,vz)<.004){vx=s;vy=0;vz=0}}else{vx=P_.z.x;vy=P_.z.y;vz=P_.z.z}
  // drags behind at first, then whips past the straight line right as it lands
  bend=-1.25*poB(.02,.10,.12,.19,a)+1.55*poB(.15,.22,.30,.44,a);K=60;P_.tr=a>.09&&a<.27;P_.w=1;
  const w=poB(0,.06,.09,.14,a),c=poB(.10,.17,.26,.42,a);o.y+=s*(.40*w-.50*c);o.x+=.05*w-.16*c;o.z+=s*(-.10*w+.12*c);o.hy+=s*(-.18*w+.22*c);o.hz+=-s*.14*c;o.cr+=.05*c;o.la=1;o.lx=s>0?-.44*w+.02*c-.18:-.02*w-.44*c-.12;o.ly=.30+.10*w-.06*c;o.lz=-.40-.05*c;
  if(a>=D.cd&&P_.q&&P_.cool<=0){P_.miss=false;psGo()}else if(a>=D.d){P_.a=-1;P_.k=P_.k===1?1:0;P_.next=false;P_.miss=false}}
 else if(P_.out>0){P_.out-=dt;if(P_.q&&P_.cool<=0){P_.miss=false;psGo()}const s=P_.k===1?1:-1;px=s*.66;py=.44+.02*Math.sin(t*3);pz=-.36;dx=s*.62;dy=.75;dz=-.16;K=10;vx=-s;vy=0;vz=-.4;bend=.18*Math.sin(t*2.2);o.la=.8;o.lx=-.30+.10*s;o.ly=.24;o.lz=-.38;if(P_.out<=0)P_.k=0}
 else{const f=Math.sin(t*.9);px=-.44;py=.36+.03*Math.sin(t*1.5);pz=.24;dx=-.20+.05*f;dy=.97;dz=.10;vx=Math.sin(t*.55)*.9;vz=Math.cos(t*.55);K=6;bend=(P_.home||0)*1.9+.10*Math.sin(t*1.1);K=P_.home?7:6}
 const k=P_.a>=0?1:1-Math.exp(-dt*K);if(P_.a>=0){P_.p.set(px,pY+py,pz);P_.d.set(dx,dy,dz)}else{P_.p.lerp(_ps1.set(px,pY+py,pz),k);P_.d.lerp(_ps1.set(dx,dy,dz),k)}P_.z.lerp(_ps1.set(vx,vy,vz).normalize(),P_.a>=0?1:k);
 _ps1.copy(P_.d).normalize();_ps2.copy(P_.z).addScaledVector(_ps1,-P_.z.dot(_ps1));if(_ps2.lengthSq()<1e-5)_ps2.set(0,0,1);_ps2.normalize();_ps3.crossVectors(_ps1,_ps2);_psm.makeBasis(_ps3,_ps1,_ps2);sp.g.position.copy(P_.p);sp.g.quaternion.setFromRotationMatrix(_psm);
 for(let i=0;i<2;i++){const h=Math.min(dt,.05)/2;sp.bv+=(900*(bend-sp.b)-38*sp.bv)*h;sp.b+=sp.bv*h}const n=sp.B.length-1;for(let i=1;i<=n;i++)sp.B[i].rotation.x=sp.b/n*(1.35-.7*i/n);
 const sw=P_.a>=.20&&P_.a<=.36?1:0,g=Math.min(1,Math.abs(sp.b)*.55)+(P_.a>=0&&P_.hot?.6:0)+sw*.35;P_.gl+=(g-P_.gl)*Math.min(1,dt*22);H.SM.emissive.setRGB(.30*P_.gl,.62*P_.gl,.20*P_.gl)}
// ---- idles
const PIDLE=[
 {n:'listen',d:4.4,f(u,o){const w=poB(0,.10,.90,1,u),b=u*4.4*Math.PI*2*1.7,q=Math.max(0,Math.sin(b));o.la=w;o.lx=-.31;o.ly=.42+.02*q;o.lz=-.05;o.hx=(.16*q-.05)*w;o.hz=.10*w*Math.sin(b*.5);o.z=.10*w*Math.sin(b*.5+.4);o.y=.10*w*Math.sin(b*.5);o.cr=.035*q*w;o.eo=.8*w}},
 {n:'spoon',d:4.6,f(u,o){const w=poB(.02,.16,.84,.98,u),v=poB(.24,.52,.66,.80,u);o.hy=.62*w;o.y=.24*w;o.hx=.10*v*w-.06*w;o.hz=.12*w;o.la=w;o.lx=-.42;o.ly=.12+.06*v;o.lz=-.18;PSP.home=v;if(u>.24&&PI_.ev!==1){PI_.ev=1;sfx('ps_hum')}if(u>.66&&PI_.ev!==2){PI_.ev=2;sfx('ps_snap')}}},
 {n:'melt',d:4.2,f(u,o){const w=poB(.03,.42,.60,.78,u),r=poB(.74,.84,.88,1,u);o.cr=.30*w-.08*r;o.x=.12*w;o.hx=.22*w-.20*r;o.hz=.10*w;o.sh=-.03*w+.04*r;o.z=.05*Math.sin(u*9)*w}}];
SFX.ps_hum=t=>{tn('weapons',t,1.2,'sine',220,330,.5);tn('weapons',t,1.2,'sine',223,336,.4)};
const PI_={id:-1,it:0,wait:2.6,still:0,last:-1,ev:-1,n:0};
const _psyo={};
function psyAnim(dt,mv,busy){const o=_psyo,t=S.time,ph=CHA.ph,rk=CHA.runK;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu','la','rx','eo'])o[k]=0;o.lx=PO.lx;o.ly=PO.ly;o.lz=PO.lz;PSP.home=0;
 const sw=PSP.a>=0||PSP.out>0||SYN.a>=0||MND.a>=0,act=busy||sw||mv>.12||S.hurtT>0||S.dead;PI_.still=act?0:PI_.still+dt;
 // he trots with attitude: hips swing out over the feet that are down, chest and chin go the other way
 {const H=PSH,sp=Math.hypot(M.vx,M.vz),gr=P.y<=P.gy+.001,tu=Math.min(1,Math.abs(CHA.yr||0)*.22)*(1-mv);H.gm=gr&&!M.sliding?Math.max(mv,tu*.55):0;H.g=(H.g||0)+dt*(sp*6.28318/PSGAIT.L+tu*11);const g=H.g,q=Math.sin(g),w=Math.sin(g*.5),slow=1-.45*Math.min(1,rk),m=H.gm,c=6.28318*PSGAIT.s;
  {const cp=Math.sin(t*.62);H.ck=(H.ck||0)+(Math.sign(cp)*Math.min(1,Math.abs(cp)*3)-(H.ck||0))*Math.min(1,dt*7)}H.sx=(.085*slow*q+.150*w)*m+.085*H.ck*(1-m)*(act&&mv<.12?.45:1);H.by=(-.026*Math.cos(2*g-c))*m*(.6+.5*rk);H.rl=(-.20*slow*q-.26*w)*m-.13*H.ck*(1-m);H.ty=(.30*slow*q+.24*w)*m+.16*H.ck*(1-m);
  o.z+=(-.26*slow*q-.62*w)*m-.20*H.ck*(1-m);o.y+=(.20*slow*q+.46*w)*m-.16*H.ck*(1-m);o.hz+=(.46*w+.09*slow*q)*m+.17*H.ck*(1-m);o.hy+=-(.34*w+.08*q*slow)*m+.10*H.ck*(1-m);o.sh+=.022*Math.cos(2*g-c)*m;o.hx+=.035*Math.cos(2*g-c)*m;o.x+=(.045*Math.sin(2*g-c)-.13)*m*rk;o.hx+=.08*m*rk}
 o.z+=.035*Math.sin(t*1.05)*(1-mv);o.hz-=.045*Math.sin(t*1.05-.7)*(1-mv);o.x+=.02*Math.sin(t*.8)*(1-mv);
 if(PSW.act>.05){o.y+=-.10*PSW.act;o.x+=.05*-CHA.rk}
 if(act){PI_.id=-1;PI_.wait=1.4+Math.random()*1.4}else{const near=PI_.still>1.1&&ZS.some(z=>!z.dead&&!z.gone&&Math.hypot(z.x-P.x,z.z-P.z)<9);if(PI_.id<0){PI_.wait-=dt;if(PI_.wait<=0&&PI_.still>1.8&&!near){let k;do{k=Math.floor(Math.random()*PIDLE.length)}while(k===PI_.last);if(PI_.n===0)k=1;PI_.n++;PI_.id=PI_.last=k;PI_.it=0;PI_.ev=-1}}if(PI_.id>=0){PI_.it+=dt;const D=PIDLE[PI_.id],u=PI_.it/D.d;if(u>=1||near){PI_.id=-1;PI_.wait=1.6+Math.random()*2.4}else D.f(u,o)}}
 psSpoon(o,dt);if(SYN.a>=0)synPose(o);else if(MND.a>=0)mndPose(o);
 const K=PSP.a>=0?620:act?240:95,C=PSP.a>=0?36:act?22:14;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu'])for(let i=0;i<2;i++){const h=Math.min(dt,.05)/2;PO.v[k]=(PO.v[k]||0)+((o[k]-PO[k])*(SYN.a>=0||MND.a>=0?700:K)-(PO.v[k]||0)*(SYN.a>=0||MND.a>=0?34:C))*h;PO[k]+=PO.v[k]*h}
 PO.la+=(o.la-PO.la)*Math.min(1,dt*(sw?30:7));PO.eo+=(o.eo-PO.eo)*Math.min(1,dt*12);PO.rx+=(0-PO.rx)*Math.min(1,dt*8);if(o.la>0){const q=Math.min(1,dt*(sw?22:8));PO.lx+=(o.lx-PO.lx)*q;PO.ly+=(o.ly-PO.ly)*q;PO.lz+=(o.lz-PO.lz)*q}else if(PO.la<.02){PO.lx=-.36;PO.ly=-.05;PO.lz=-.15}}
function psReset(){synReset();mndReset();const P_=PSP;P_.a=-1;P_.k=0;P_.q=P_.next=P_.hot=P_.miss=false;P_.cool=0;P_.out=0;P_.tr=false;PSW.v.set(0,0,0);PSW.act=0;PI_.id=-1;PI_.still=0}
