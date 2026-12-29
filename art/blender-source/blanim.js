
// ================= THE TANK MOVES: whole-body throws, punches and idles. charUpdate adds PO on top of the walk cycle =================
const PO={ra:0,qx:1.02,qy:.5,qz:-.5,eo:0,pr:0,hop:0,wd:0,cr:0,fw:0,rt:0,x:0,y:0,z:0,hx:0,hy:0,hz:0,sh:0,br:0,lu:0,la:0,lx:-.86,ly:-.2,lz:-.17,rx:0,lid:0,v:{},id:-1,it:0,wait:3.2,w:0,still:0,last:-1,n:0};
const poS=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},poB=(a,b,c,d,x)=>poS(a,b,x)*(1-poS(c,d,x));
// ---- idles: each gets u 0..1 and writes into o. Left hand targets are x (his left is minus), height above the hips, z (front is minus)
const IDLE=[
 {n:'neck',d:3.0,f(u,o){const w=poB(0,.14,.86,1,u),a=poS(.08,.92,u)*Math.PI*2;o.hz=.42*Math.sin(a)*w;o.hx=(.30-.38*Math.cos(a))*w*.9;o.hy=-.16*Math.sin(a)*w;o.sh=.035*Math.sin(a*2)*w;o.z=-.05*Math.sin(a)*w;o.lid=w*.8;if(u>.30)idEv(0,'neck');if(u>.80)idEv(1,'neck2')}},
 {n:'stretch',d:3.2,f(u,o){const w=poB(0,.24,.78,1,u),q=poB(.30,.45,.62,.78,u);o.la=w;o.lx=-.72+.22*q;o.ly=1.36+.06*q;o.lz=-.02;o.z=-.20*w-.10*q;o.x=.10*w;o.hz=-.18*w;o.hx=.16*w;o.sh=.05*w;o.br=.035*q;o.cr=-.03*w;o.lid=q}},
 {n:'bubbles',d:2.8,f(u,o){const w=poB(0,.16,.84,1,u);o.la=w;o.lx=-.60;o.ly=.50+.03*Math.sin(u*30)*poB(.3,.36,.62,.7,u);o.lz=-.74;o.hy=.40*w;o.hx=-.26*w;o.hz=.10*w;o.y=.10*w;TKH.sl.fist=Math.max(TKH.sl.fist,w>.3?.4:0);if(u>.32)idEv(0,'squeak');if(u>.46)idEv(1,'squeak');if(u>.60)idEv(2,'squeak')}},
 {n:'pat',d:2.3,f(u,o){const w=poB(0,.16,.84,1,u),q=u*5.2,k=u>.2&&u<.8?Math.abs(Math.sin(q*Math.PI/1.04)):1;o.la=w;o.lx=-.14;o.ly=.12;o.lz=-.70-.12*k*w;o.hx=-.16*w;o.x=.05*w;o.z=.05*w;if(u>.30)idEv(0,'pat');if(u>.50)idEv(1,'pat');if(u>.70)idEv(2,'pat')}},
 {n:'look',d:3.6,f(u,o){const a=poB(.02,.16,.40,.54,u),b=poB(.48,.62,.84,.98,u);o.hy=.62*a-.62*b;o.hz=.06*a-.06*b;o.y=.16*a-.16*b;o.z=.05*a-.05*b}},
 {n:'sigh',d:2.8,f(u,o){const i=poB(0,.38,.44,.60,u),e=poB(.44,.60,.80,1,u);o.br=.05*i-.02*e;o.sh=.06*i-.05*e;o.hx=.14*i-.20*e;o.x=.05*i-.07*e;o.cr=-.03*i+.05*e;o.lid=.7*e;if(u>.45)idEv(0,'sigh')}}];
let idK=0;function idEv(k,s){if(idK!==k)return;idK=k+1;
 if(s==='pat'){TKH.bw+=2.2;TKH.bv+=1.2;sfx('tk_pat',0,0,.1)}else if(s==='squeak'){TKH.sl.jig(9);sfx('tk_squeak',0,0,.1)}else sfx('tk_'+s,0,0,.1)}
Object.assign(SFXG,{tk_pat:1.1,tk_squeak:.7,tk_neck:.8,tk_neck2:.8,tk_sigh:1.3});
SFX.tk_pat=t=>{tn('weapons',t,.10,'sine',150,70,.6);nz('weapons',t,.05,'lowpass',800,240,1,.4)};
SFX.tk_squeak=t=>tn('weapons',t,.09,'sine',R_(700,860),R_(1100,1300),.3);
SFX.tk_neck=t=>{for(const d of[0,.07])nz('weapons',t+d,.012,'bandpass',1300,900,6,.8)};SFX.tk_neck2=t=>{for(const d of[0,.05,.12])nz('weapons',t+d,.012,'bandpass',1000,700,6,.8)};
SFX.tk_sigh=t=>nz('weapons',t,.75,'bandpass',620,240,1.2,.4);
// ---- the throw: 0 dip and reach into the pouch, wind back, uncoil from the legs, let go, follow through
const TOSS={a:-1,k:'',go:false,drop:false,rel:.40,end:.86};
function tossTry(k,drop){if(!BLZ.on||!TKH||S.dead||TOSS.a>=0||P.mT>0)return false;TOSS.a=0;TOSS.k=k;TOSS.go=false;TOSS.drop=!!drop;TKH.sl.fist=0;PO.id=-1;if(k!=='dome'&&k!=='defib')sfx('hp_zip');TKH.bv+=1.6;return true}
function tossPose(a,o){const dip=poB(0,.10,.16,.27,a),wind=poB(.15,.28,.31,.41,a),thr=poB(.32,.42,.52,.84,a),lo=TOSS.drop||P.pitch<-.4?.55:1;
 o.cr+=.10*dip+.17*wind-.03*thr*lo;o.x+=-.14*dip+.10*wind-.30*thr;o.y+=-.16*dip+.52*wind*lo-.46*thr*lo;o.z+=-.10*dip-.22*wind+.16*thr;o.hx+=-.20*dip+.06*wind+.10*thr;o.hy+=.10*dip-.34*wind*lo+.26*thr*lo;o.lu=Math.max(o.lu,wind*.6,thr)*lo;o.sh+=.03*wind;
 // the hand: pouch, back behind the hip, then a big underhand swing up and through
 const A_=[[0,-.86,-.10,-.20],[.12,-.10,.20,-.66],[.17,-.16,.24,-.70],[.30,-1.10,.06,.30],[.36,-1.06,-.10,-.35],[.41,-.80,.42,-.95],[.50,-.62,.98,-.80],[.62,-.70,.70,-.62],[.86,-.86,-.10,-.20]];let i=0;while(i<A_.length-2&&a>A_[i+1][0])i++;const p=A_[Math.max(0,i-1)],q=A_[i],r=A_[i+1],s=A_[Math.min(A_.length-1,i+2)],u=clamp((a-q[0])/(r[0]-q[0]),0,1),c=k=>.5*(2*q[k]+(r[k]-p[k])*u+(2*p[k]-5*q[k]+4*r[k]-s[k])*u*u+(3*q[k]-p[k]-3*r[k]+s[k])*u*u*u);
 o.la=poB(0,.09,.66,.86,a);o.lx=c(1);o.ly=c(2);o.lz=c(3)}
function tossVel(q,v){const p=TOSS.drop?-.6:clamp(P.pitch,-.6,.5),k=clamp(1+p*1.5,.06,1),vy=Math.max(0,Math.sin(p))*8+1.6+3.4*k,g0=pH(P.x,P.z)+.17,T=(vy+Math.sqrt(vy*vy+34*Math.max(.1,q.y-g0)))/17,D=.35+(5.6+Math.max(0,p)*7)*k,R=CAMC.side*k,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),u=.55*T;
 if(segHitsWall(P.x,q.y,P.z,q.x,q.y,q.z)){q.x=P.x;q.z=P.z}
 // it lands on the crosshair, which sits to the right of him, so his own back never hides it
 v.set((P.x+fx*D-fz*R+(M.vx||0)*u-q.x)/T,vy,(P.z+fz*D+fx*R+(M.vz||0)*u-q.z)/T);return k}
function tossUpdate(dt){if(TOSS.k==='dome'||TOSS.k==='defib'){if(TOSS.a>=0){TOSS.a+=TOSS.k==='defib'?ultClock(dt):dt;if(TOSS.a>(TOSS.k==='dome'?1.32:UT.end)||S.dead)TOSS.a=-1}return}const it=TOSS.k==='bait'?TKH.bt.g:TKH.hp;if(TOSS.a<0)return;TOSS.a+=dt;it.visible=TOSS.a>.13&&!TOSS.go;if(TOSS.a>TOSS.rel&&!TOSS.go){TOSS.go=true;if(TOSS.k==='bait')btThrow();else hpThrow();it.visible=false}if(TOSS.a>TOSS.end||S.dead){TOSS.a=-1;TKH.hp.visible=TKH.bt.g.visible=false}}
const _po={};
function tkAnim(dt,mv,busy,pun){const o=_po;o.cr=o.x=o.y=o.z=o.hx=o.hy=o.hz=o.sh=o.br=o.lu=o.la=o.rx=o.lid=o.fw=o.rt=o.ra=o.eo=o.pr=o.hop=o.wd=0;o.lx=PO.lx;o.ly=PO.ly;o.lz=PO.lz;
 const act=busy||TOSS.a>=0||P.mT>0||mv>.12||S.hurtT>0||S.dead;PO.still=act?0:PO.still+dt;
 const near=PO.still>1.2&&ZS.some(z=>!z.dead&&!z.gone&&Math.hypot(z.x-P.x,z.z-P.z)<9);                    // no lounging with something on top of him
 if(act){PO.id=-1;PO.wait=1.4+Math.random()*1.6}
 else{o.rx=poS(1.6,2.6,PO.still)*(near?0:1);if(PO.id<0){PO.wait-=dt;if(PO.wait<=0&&PO.still>2.2&&!near){let k;do{k=Math.floor(Math.random()*IDLE.length)}while(k===PO.last);if(PO.n===0)k=0;PO.n++;PO.id=PO.last=k;PO.it=0;idK=0}}
  if(PO.id>=0){PO.it+=dt;const D=IDLE[PO.id],u=PO.it/D.d;if(u>=1||near){PO.id=-1;PO.wait=1.6+Math.random()*2.6}else D.f(u,o)}
  // standing still he shifts his weight from foot to foot
  const s=Math.sin(S.time*.62),k=poS(.2,1.4,PO.still);o.z+=.045*s*k;o.y+=.05*Math.sin(S.time*.41+1)*k;o.hz-=.03*s*k;o.cr+=.012*(1-Math.cos(S.time*1.24))*k}
 if(TOSS.a>=0)TOSS.k==='dome'?domePose(TOSS.a,o):TOSS.k==='defib'?ultPose(TOSS.a,o):tossPose(TOSS.a,o);
 if(pun){const w=Math.max(0,-pun),t=Math.max(0,pun);o.cr+=.10*w+.05*t;o.x+=.06*w-.20*t;o.y+=.30*w-.42*t;o.z+=-.10*w+.06*t;o.fw=.30*t;o.rt=.12*t;o.lu=Math.max(o.lu,t);o.hy+=.16*w-.10*t}
 // springs: quick when he acts, soft when he idles, with a little overshoot at the end of a throw
 const df=TOSS.a>=0&&TOSS.k==='defib',K=df?1500:act?420:120,C=df?52:act?27:20;for(const k of['cr','x','y','z','hx','hy','hz','sh','br','lu','fw','rt','wd'])for(let i=0;i<2;i++){const h=Math.min(dt,.05)/2;PO.v[k]=(PO.v[k]||0)+((o[k]-PO[k])*K-(PO.v[k]||0)*C)*h;PO[k]+=PO.v[k]*h}
 PO.la+=(o.la-PO.la)*Math.min(1,dt*(TOSS.a>=0?40:act?12:9));PO.rx+=(o.rx-PO.rx)*Math.min(1,dt*(act?16:3));PO.lid+=(o.lid-PO.lid)*Math.min(1,dt*8);if(o.la>0){const q=TOSS.a>=0?1:Math.min(1,dt*9);PO.lx+=(o.lx-PO.lx)*q;PO.ly+=(o.ly-PO.ly)*q;PO.lz+=(o.lz-PO.lz)*q}else if(PO.la<.02){PO.lx=-.86;PO.ly=-.2;PO.lz=-.17}
 const h=Math.min(1,dt*30);for(const k of['ra','eo','pr'])PO[k]+=(o[k]-PO[k])*h;if(o.ra>0){PO.qx=o.qx;PO.qy=o.qy;PO.qz=o.qz}
 TKH.sleepy=PO.lid}
