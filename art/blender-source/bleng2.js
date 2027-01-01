
// ================= THE ENGINEER ON SKATES. He never takes a step: one foot carries him while the other pushes out and back, wheels turn at the speed of the ground, and he rolls on when you let go =================
// ph runs once round for a push with each foot
const EK={mul:1,am:0,h:0,dir:1,br:0,st:0,sx:0,by:0,sy:0,fl:0,sp:[0,0],lk:[0,0],lt:0,lift:0,open:0,free:true,last:0,F:[{x:0,y:0,z:0,yaw:0,roll:0,pit:0},{x:0,y:0,z:0,yaw:0,roll:0,pit:0}]};
const engOn=()=>!!(BLZ.on&&EGH);
Object.assign(SFXG,{sk_push:.55,sk_stop:.7,wr_swing:3.6,wr_bonk:2.6,wr_put:.9,en_eye:.5,en_whir:.5});
SFX.sk_push=t=>{nz('weapons',t,.24,'bandpass',R_(1300,1600),R_(520,640),1.4,.35);tn('weapons',t,.20,'triangle',R_(88,100),R_(130,150),.18)};
SFX.sk_stop=t=>{nz('weapons',t,.34,'bandpass',2500,1100,3.5,.5)};
SFX.wr_swing=t=>{nz('weapons',t,.20,'bandpass',R_(300,380),R_(1100,1400),1.2,.42)};
SFX.wr_bonk=t=>{const p=R_(.94,1.06);for(const[f,g,d]of[[392,1,.34],[1046,.5,.26],[1702,.34,.20],[2630,.18,.12]])tn('weapons',t,d,'triangle',f*p,f*p*.985,g);nz('weapons',t,.03,'bandpass',2200,900,1.2,.9);tn('weapons',t,.13,'sine',150,48,1.1)};
SFX.wr_put=t=>{tn('weapons',t,.06,'triangle',900,700,.4);tn('weapons',t+.05,.10,'triangle',1300,1250,.25)};
SFX.en_eye=t=>{tn('weapons',t,.10,'square',520,760,.10);tn('weapons',t+.10,.12,'square',760,610,.10)};
SFX.en_whir=t=>{tn('weapons',t,.7,'sawtooth',90,210,.08);nz('weapons',t,.7,'bandpass',900,1500,3,.12)};
const enCad=(dt,sp)=>dt*6.28318*(.50+.062*Math.min(9,sp))*(EK.am>.03||sp<.6?1:0)*(sp<.6?.35:1);
const _efk=[0,0,0,0];
// one leg through one stroke, u 0..1: [out to the side, along the travel, lift, toe-out]
function enStroke(u,o){const S3=x=>x*x*(3-2*x);if(u<.40){const q=u/.40;o[0]=.035+.045*q;o[1]=.17-.20*q;o[2]=0;o[3]=.07}else if(u<.68){const q=S3((u-.40)/.28);o[0]=.08+.34*q;o[1]=-.03-.27*q;o[2]=0;o[3]=.07+.55*q}else{const q=(u-.68)/.32,e=S3(q);o[0]=.42-.385*e;o[1]=-.30+.47*e;o[2]=.115*Math.sin(q*Math.PI);o[3]=.62-.55*e}return o}
function enFoot(i,ph){const f=EK.F[i],s=i?1:-1,am=EK.am,t=S.time,u=((ph/6.28318+(i?0:.5))%1+1)%1,o=enStroke(u,_efk),bk=EK.dir<0,ch=Math.cos(EK.h),sh=Math.sin(EK.h),st=1-am;
 // backwards he carves little C's with both feet instead
 let out=o[0]*(bk?.62:1),al=o[1]*(bk?-.7:1),lf=o[2]*(bk?.25:1),toe=o[3]*(bk?-.7:1);
 const wd=.145+.03*EK.fl;out=wd*(1-am)+(.075+out)*am;al=al*am+(EK.fl>0?(i?-.13:.13)*EK.fl:0)+(1-EK.mv)*(.028*Math.sin(t*.9+i*2.1)+(i?.05:-.07));toe=toe*am+(1-EK.mv)*.26*(1-EK.fl);lf*=am;
 // the stop: the left skate swings round behind him and drags side-on
 const b=EK.br*(1-am);let yaw=-s*toe;if(!i&&b>0){al+=(-.30-al)*b;out+=(.06-out)*b;yaw+=(1.32-yaw)*b}else if(b>0)al+=.12*b;
 if(EK.lift>0){if(!i){lf+=.30*EK.lift;al-=.22*EK.lift;out+=.06*EK.lift}else{out*=1-EK.lift*.8}}
 f.x=ch*s*out+sh*al;f.z=sh*s*out-ch*al;f.y=lf;f.yaw=-EK.h+yaw;f.roll=s*(o[0]-.1)*.75*am*(u>.40&&u<.75?1:.3);f.pit=lf>0?-Math.min(.5,lf*3.2)*Math.sin((u-.68)/.32*Math.PI):0;if(EK.lift>0&&!i)f.pit-=.5*EK.lift;return f}
// ================= THE WRENCH. V: over the top, bonk. Again: a wide backhand. It lives on his back and belongs to the long-fingered hand =================
const ENW={a:-1,k:0,q:false,hit:false,cool:0,out:0,put:-1,w:0,tr:false,hits:0,B:new THREE.Vector3(0,1,0),Y:new THREE.Vector3(0,0,-1),
 K:[null,{d:.60,at:.215,cd:.46,dmg:1.55,r:2.9,cone:.40},{d:.54,at:.185,cd:.42,dmg:1.25,r:3.1,cone:.10}],
 SK:[null,[[0,-.56,.44,-.06,-.30,.80,.30],[.07,-.46,.82,.12,-.10,.70,.70],[.13,-.38,.98,.04,.02,.62,.78],[.18,-.26,.84,-.42,.06,.86,-.45],[.225,-.16,.40,-.68,.10,-.18,-.98],[.27,-.12,.16,-.64,.12,-.66,-.74],[.36,-.14,.20,-.60,.10,-.55,-.82],[.60,-.52,.36,-.28,-.35,.62,-.60]],
  [[0,-.12,.36,-.50,.45,.20,-.80],[.07,.14,.46,-.44,.90,.22,-.10],[.12,.16,.48,-.48,.96,.12,.16],[.17,-.06,.42,-.70,.62,.02,-.78],[.21,-.42,.38,-.70,-.40,.02,-.92],[.26,-.74,.38,-.42,-.96,.06,-.28],[.34,-.82,.40,-.16,-.92,.16,.26],[.54,-.62,.38,-.22,-.55,.62,-.20]]]};
function enSwing(){const w=ENW;w.k=w.k%2+1;w.a=0;w.hit=false;w.q=false;w.put=-1;w.cool=w.K[w.k].cd;P.mCd=w.cool;w.out=1.6;EGH.wrench(true);sfx('wr_swing',0,0,.04);const v=w.k===1?3.0:2.2;if(P.y<=P.gy+.05){M.vx-=Math.sin(P.yaw)*v;M.vz-=Math.cos(P.yaw)*v}}
function enBonk(){const w=ENW,D=w.K[w.k],fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let n=0;for(const o of ZS.slice()){if(o.dead||o.gone||o.sp&&o.sp.k&&!bhOut(o))continue;const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz)||.01;if(d>D.r+(o.pt?.6:0)||d>.9&&(dx*fx+dz*fz)/d<D.cone)continue;if(o.fl&&(o.cy||2.5)-(P.y||0)>3.1)continue;
  const dir=new THREE.Vector3(dx/d,0,dz/d),y=o.fl?(o.cy||2.5):(o.slp?.4:1.15)+tH(o.x,o.z)+Math.random()*.3;o.m.group.updateMatrixWorld(true);o.mh=(o.mh||0)+1;o.m.damage('torso',MEL.dmg*D.dmg*melR()*GT.dmgMul*OC.dmg(),new THREE.Vector3(o.x,y,o.z),dir,{carve:true,kind:'bullet',weapon:'melee'});n++;money(10,new THREE.Vector3(o.x,1.8,o.z));o.wind=0;o.m.cancelAttack&&o.m.cancelAttack();o.cool=Math.max(o.cool,1);
  if(!o.dead&&!o.slp){if(w.k===1)knock(o,dir,5);else knock(o,new THREE.Vector3(dir.x*.5+dir.z*.85,0,dir.z*.5-dir.x*.85),8)}
  for(let i=0;i<8;i++)flk(o.x,y,o.z,(Math.random()-.5)*5+dir.x*2,1+Math.random()*3,(Math.random()-.5)*5+dir.z*2,i%3?0xffffff:0xb6f8a2,.018+Math.random()*.018,.32,0)}
 if((senWrench(D)|disWrench(D))&&!n){sfx('wr_bonk',.5,0,.03);EGH.wide=.5}tgtNear(P.x+fx*1.6,1.3+(P.y||0),P.z+fz*1.6,1.6,MEL.dmg*D.dmg*melR()*OC.dmg());w.hits+=n;if(n){sfx('wr_bonk',0,0,.03);P.shake=Math.min(1,P.shake+(w.k===1?.38:.26)*GT.shake);S.hitT=.12;EGH.wide=.7}return n}
if(BLZ.on){const m0=meleeAttack;meleeAttack=function(){if(!engOn())return m0();if(S.dead)return;if(ENW.a>=0||ENW.cool>0){ENW.q=true;return}enSwing()}}
const _enk=[0,0,0,0,0,0],_en1=new THREE.Vector3(),_en2=new THREE.Vector3(),_en3=new THREE.Vector3(),_enm=new THREE.Matrix4(),_enq=new THREE.Quaternion(),_enq2=new THREE.Quaternion();
function enWrench(o,dt){const w=ENW;w.cool=Math.max(0,w.cool-dt);w.w=0;w.tr=false;
 if(w.a>=0){const D=w.K[w.k];w.a+=dt;const a=w.a;if(!w.hit&&a>=D.at){w.hit=true;enBonk()}skAt(w.SK[w.k],Math.min(a,D.d),_enk);o.la=1;o.lx=_enk[0];o.ly=_enk[1];o.lz=_enk[2];w.B.set(_enk[3],_enk[4],_enk[5]);w.w=1;o.eo=.55;w.tr=w.k===1?a>.13&&a<.29:a>.11&&a<.30;
  if(w.k===1){const u=poB(0,.11,.14,.20,a),c=poB(.17,.24,.36,.58,a);o.x+=.20*u-.34*c;o.y+=.24*u-.30*c;o.cr+=-.05*u+.12*c;o.hx+=-.12*u+.18*c;o.sh+=.04*u;w.Y.set(0,.3,-1)}else{const u=poB(0,.08,.11,.17,a),c=poB(.14,.22,.34,.54,a);o.y+=-.42*u+.58*c;o.x+=-.08*c;o.cr+=.07*c;o.z+=.08*c;o.hy+=.22*u-.32*c;w.Y.set(-1,.1,0)}
  if(a>=D.cd&&w.q&&w.cool<=0)enSwing();else if(a>=D.d){w.a=-1;if(w.k===2)w.k=0}}
 else if(w.out>0){w.out-=dt;if(w.q&&w.cool<=0)enSwing();o.la=1;o.lx=-.54;o.ly=.34+.015*Math.sin(S.time*3);o.lz=-.24;w.B.lerp(_en1.set(-.38,.72,-.58),Math.min(1,dt*12));w.w=1;if(w.out<=0){w.put=0;w.k=0}}
 else if(w.put>=0){w.put+=dt;const u=w.put/.42;o.la=poB(0,.05,.55,1,u);o.lx=-.42;o.ly=.62;o.lz=.10;o.y+=.18*poB(0,.4,.6,1,u);w.B.lerp(_en1.set(.35,.70,.55),Math.min(1,dt*16));w.w=u<.55?1:0;if(u>.55&&EGH.wH.visible){EGH.wrench(false);sfx('wr_put')}if(u>=1)w.put=-1}}
// point the wrench along B from the hand he holds it in
function enTurn(hd){if(ENW.w<=0||!EGH.wH.visible)return;const w=ENW;_en1.copy(w.B).normalize();_en2.copy(w.Y).addScaledVector(_en1,-w.Y.dot(_en1));if(_en2.lengthSq()<.01)_en2.set(1,0,0).addScaledVector(_en1,-_en1.x);_en2.normalize();_en1.negate();_en3.crossVectors(_en2,_en1);_enm.makeBasis(_en3,_en2,_en1);CH.R.getWorldQuaternion(_enq);_enq.multiply(_enq2.setFromRotationMatrix(_enm));hd.parent.getWorldQuaternion(_enq2).invert();hd.quaternion.slerp(_enq2.multiply(_enq),w.w)}
// ---- idles
const EIDLE=[
 {n:'spin',d:2.6,f(u,o){const w=poB(.02,.18,.72,.90,u),q=poS(.14,.80,u);o.cr=.12*poB(0,.08,.12,.20,u)+.10*poB(.74,.84,.88,1,u);EK.sy=q>=1?0:-q*6.28318*2;EK.lift=w;o.la=w;o.lx=-.92;o.ly=.52;o.lz=-.02;o.z=-.10*w;o.x=-.05*w;o.hx=-.10*w;if(EI.ev!==1&&u>.12){EI.ev=1;sfx('sk_push')}}},
 {n:'wipe',d:4.0,f(u,o){const w=poB(.02,.14,.80,.94,u),a=u*4*6.28*1.5,m=u<.46?1:-1,g=poB(.14,.20,.42,.46,u)+poB(.50,.56,.76,.80,u);o.la=w;o.eo=.5*w;o.lx=-.10+.10*(m>0?-.9:1.1)+.035*Math.cos(a)*g;o.ly=.94+.035*Math.sin(a)*g;o.lz=-.40;o.hx=.30*w;o.hy=(m>0?-.05:.22)*w;o.hz=.10*w*m;o.x=-.06*w;if(u>.86&&EI.ev!==1){EI.ev=1;EGH.bl=1;EGH.wide=.9;sfx('en_eye')}}},
 {n:'bask',d:4.6,f(u,o){const w=poB(.03,.18,.80,.96,u);EK.open=w;o.x=.12*w;o.hx=-.30*w;o.hz=.06*Math.sin(u*14)*w;o.sh=.02*w;o.la=w;o.lx=-.66;o.ly=-.02;o.lz=.10;if(EI.ev!==1&&u>.05){EI.ev=1;sfx('en_whir')}}}];
const EI={id:-1,it:0,wait:2.6,still:0,last:-1,ev:-1,n:0};
const _engo={};
function engAnim(dt,mv,busy){const o=_engo,t=S.time,ph=CHA.ph,rk=CHA.runK;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu','la','rx','eo'])o[k]=0;o.lx=PO.lx;o.ly=PO.ly;o.lz=PO.lz;EK.sy=0;EK.lift=0;EK.open=0;EK.mv=mv;
 const sp=Math.hypot(M.vx,M.vz),gr=P.y<=P.gy+.001,sy=Math.sin(P.yaw),cy=Math.cos(P.yaw),vF=-M.vx*sy-M.vz*cy,vR=M.vx*cy-M.vz*sy,bo=OSL.a>=0,inp=keys.w||keys.a||keys.s||keys.d||EK.inp,sm=(a,b,k)=>a+(b-a)*(1-Math.exp(-k*dt));
 EK.am=sm(EK.am,gr&&inp&&!bo&&sp>.7&&!M.sliding&&M.dash<=0?1:0,bo?16:9);const was=EK.br;EK.br=sm(EK.br,gr&&!inp&&!bo&&sp>1.1?1:0,sp>1.1?11:7);if(gr&&!inp&&!bo&&sp>3.4&&!EK.scr){EK.scr=true;sfx('sk_stop',0,0,.05)}if(inp)EK.scr=false;
 // which way the skates point: along the ground he is covering, or backwards along it when he is retreating
 if(sp>.6){const a=Math.atan2(vR,vF);if(EK.dir>0&&Math.abs(a)>1.95)EK.dir=-1;else if(EK.dir<0&&Math.abs(a)<1.50)EK.dir=1;let h=EK.dir>0?a:a-Math.sign(a)*Math.PI;h=clamp(h,-1.65,1.65);EK.h=sm(EK.h,h,13)}else EK.h=sm(EK.h,0,6);
 const am=EK.am,S1=Math.sin(ph),hc=Math.max(0,Math.cos(EK.h)),bk=EK.dir<0?.45:1,k=am*bk;{const n=Math.floor(ph/Math.PI);if(n!==EK.last){EK.last=n;if(am>.5)sfx('sk_push',.35+.3*rk,0,.06)}}
 // weight goes right over the skate that is carrying him; shoulders and arms go the other way
 EK.sx=.085*S1*k*hc+.018*Math.sin(t*.8)*(1-mv);EK.by=(-.035*Math.cos(2*ph-1.2)-.045)*am;EK.hy=-EK.h*.42;
 o.z+=-.21*S1*k*hc-.05*(1-mv)*Math.sin(t*.8);o.y+=(-.30*S1)*k*hc;o.hy+=.22*S1*k*hc;o.hz+=.15*S1*k*hc+.05*Math.sin(t*.8-.6)*(1-mv);o.x+=(-.16*rk*hc-.05)*am*(EK.dir<0?-.4:1);o.hx+=.13*rk*am*hc;o.z+=clamp((CHA.yr||0)*.030,-.26,.26)*mv;
 // letting go: sits back on it
 o.x+=.16*EK.br;o.cr+=.07*EK.br;o.hx-=.10*EK.br;
 EK.fl=sm(EK.fl,bo&&OSL.a>OSL.W&&OSL.a<OSL.W+OSL.D?1:0,bo?26:12);
 const sw=ENW.a>=0||ENW.out>0||ENW.put>=0,act=OVC.a>=0||busy||sw||bo||mv>.12||S.hurtT>0||S.dead;EI.still=act?0:EI.still+dt;
 // free arm pumps across him like a speed skater's
 if(!sw&&!busy&&am>.2&&CHM[S.w]&&!CHM[S.w].bow&&!CHM[S.w].tst){const q=am*Math.min(1,shwK()*1.4);if(q>.2){o.la=q;o.lx=-.52+.16*Math.max(0,-S1)-.10*Math.max(0,S1);o.ly=.02+.16*Math.abs(S1)*(.5+.5*rk);o.lz=.04+(.42*S1)*(.55+.45*rk)}}
 if(!sw&&!busy&&mv<.3&&CHM[S.w]&&!CHM[S.w].bow&&!CHM[S.w].tst){o.la=.95;o.lx=-.66;o.ly=-.10+.02*Math.sin(t*1.3);o.lz=-.12}
 if(act){EI.id=-1;EI.wait=1.4+Math.random()*1.4}else{const near=EI.still>1.1&&ZS.some(z=>!z.dead&&!z.gone&&Math.hypot(z.x-P.x,z.z-P.z)<9);if(EI.id<0){EI.wait-=dt;if(EI.wait<=0&&EI.still>1.8&&!near){let k;do{k=Math.floor(Math.random()*EIDLE.length)}while(k===EI.last);if(EI.n===0)k=0;EI.n++;EI.id=EI.last=k;EI.it=0;EI.ev=-1}}if(EI.id>=0){EI.it+=dt;const D=EIDLE[EI.id],u=EI.it/D.d;if(u>=1||near){EI.id=-1;EI.wait=1.6+Math.random()*2.4}else D.f(u,o)}}
 enWrench(o,dt);if(bo)oilPose(o);if(OVC.a>=0)ocPose(o);
 const hot=ENW.a>=0||bo||OVC.a>=0&&OVC.a<1.1,K=hot?560:act?240:95,C=hot?34:act?22:14;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu'])for(let i=0;i<2;i++){const h=Math.min(dt,.05)/2;PO.v[k]=(PO.v[k]||0)+((o[k]-PO[k])*K-(PO.v[k]||0)*C)*h;PO[k]+=PO.v[k]*h}
 const q=sw||bo||OVC.a>=0&&OVC.a<1.1;PO.la+=(o.la-PO.la)*Math.min(1,dt*(q?26:8));PO.eo+=(o.eo-PO.eo)*Math.min(1,dt*12);PO.rx+=(0-PO.rx)*Math.min(1,dt*8);if(o.la>0){const e=Math.min(1,dt*(ENW.a>=0?60:q?22:12));PO.lx+=(o.lx-PO.lx)*e;PO.ly+=(o.ly-PO.ly)*e;PO.lz+=(o.lz-PO.lz)*e}else if(PO.la<.02){PO.lx=-.5;PO.ly=.05;PO.lz=-.10}
 // goggles: find the nearest thing worth worrying about
 EK.lt-=dt;if(EK.lt<=0){EK.lt=.35+Math.random()*.5;let b=null,bd=15;for(const z of ZS){if(z.dead||z.gone)continue;const d=Math.hypot(z.x-P.x,z.z-P.z);if(d<bd){bd=d;b=z}}EK.tg=b;if(!b&&Math.random()<.6)EK.lk=[(Math.random()-.5)*1.7,(Math.random()-.5)*1.1]}if(EK.tg&&!EK.tg.dead){const dx=EK.tg.x-P.x,dz=EK.tg.z-P.z,f=-dx*sy-dz*cy,r=dx*cy-dz*sy;EK.lk=[clamp(Math.atan2(r,f)*.9,-1,1),-.25]}
 for(const i of[0,1])EK.sp[i]=EK.F[i].y>.05?EK.sp[i]*.98:sp*EK.dir*(i===0?1-EK.br*.9:1)+OVC.od*15}
// a hand is never allowed inside his chest: slide its target out to the nearest face first. Arms may stretch to keep up
function enOut(v,m){const c=CH.chest;c.updateWorldMatrix(true,false);_en1.copy(v);c.worldToLocal(_en1);let hit=false;for(let i=0;i<5;i++){const d=EGH.tor(_en1.x,_en1.y,_en1.z);if(d>=m-.001)break;hit=true;_en1.addScaledVector(EGH.tn,m-d)}if(hit)v.copy(c.localToWorld(_en1));return v}
const enLen=(v,r)=>clamp(v.distanceTo(r)/(BTK.A1+BTK.A2-.02),1,1.55);
const _enI=new THREE.Quaternion(),_enD=new THREE.Vector3(0,-1,0);
function enHand(hd,A,dt){const sl=S.w===11&&SLG.w>0&&ENW.w<=0&&PO.la<.5,f=EK.free&&!sl?1:0;EK.hw=(EK.hw||0)+(f-(EK.hw||0))*Math.min(1,dt*12);EK.sw=(EK.sw||0)+((sl?1:0)-(EK.sw||0))*Math.min(1,dt*16);
 if(EK.sw>.01){hd.updateWorldMatrix(true,false);CH.grip.localToWorld(_en1.copy(SLG.p));_en1.sub(hd.getWorldPosition(_en2));if(_en1.lengthSq()>1e-5){hd.parent.getWorldQuaternion(_enq).invert();_en1.normalize().applyQuaternion(_enq);hd.quaternion.slerp(_enq2.setFromUnitVectors(_enD,_en1),EK.sw)}}
 if(EK.hw>.01){_ae.set(.18+.10*Math.sin(S.time*1.6),0,.10,'XYZ');hd.quaternion.slerp(_enI.setFromEuler(_ae),EK.hw)}}
function enTick(dt,mv,runK,grounded){EK.free=!(EGH.wH.visible)&&curW().id!=='akimbo'&&(PO.la>.4||shwK()>.5);EGH.look=EK.lk;EGH.open+=(EK.open-EGH.open)*Math.min(1,dt*6);EGH.tick(dt,{yr:CHA.yr||0,vy:grounded?0:P.vy,run:mv*runK,fl:EK.fl,sp:EK.sp,free:EK.free})}
const enNo=()=>{sfx('boxDeny',0,0,.3);return false};
function enReset(){oilReset();senReset();disReset();ocReset();const w=ENW;w.a=-1;w.k=0;w.q=false;w.cool=0;w.out=0;w.put=-1;w.w=0;w.tr=false;EI.id=-1;EI.still=0;EK.mul=1;EK.fl=EK.br=EK.am=0;EK.h=0;EK.dir=1;EK.tg=null;EK.sy=0;if(EGH)EGH.wrench(false)}
