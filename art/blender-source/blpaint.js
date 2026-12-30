// ---------- the Painter's weight ----------
// everything he does goes through springs: hips first, then the chest, then the arms, then the wrists, so force travels out through him and comes back.
const PA_K=['hx','hy','hz','hp','hw','hr','tp','tw','tr','np','nw','nr','ax','ay','az','ae','bx','by','bz','be','wr','cw'],_paq=[0,1,2,3].map(()=>new THREE.Quaternion()),_paw=[0,1,2,3,4,5].map(()=>new THREE.Vector3()),_paX=new THREE.Vector3(1,0,0);
function paNew(){const Z={s:{},T:{},F:{},st:'',W:0,frz:0,ev:0,side:1,feet:[0,1].map(()=>({on:false,w:new THREE.Vector3(),a:new THREE.Vector3(),b:new THREE.Vector3(),yaw:0,ya:0,yb:0,t:1,T:.24,big:.5})),rel:9};for(const k of PA_K){Z.s[k]={x:0,v:0};Z.T[k]=0;Z.F[k]=0}Z.ini=false;return Z}
function paHit(zo,res){const Z=zo.pa;if(!Z||zo.dead||!res)return;const k=Math.min(1,(res.amount||0)/70),dx=zo.x-P.x,dz=zo.z-P.z,d=Math.hypot(dx,dz)||1,c=Math.cos(zo.rot),s=Math.sin(zo.rot),lx=(dx*c-dz*s)/d,lz=(dx*s+dz*c)/d,S_=Z.s,n=res.object&&res.object.userData.part||res.part||'';
 S_.tp.v+=lz*k*4.2;S_.tr.v-=lx*k*3.4;S_.tw.v+=(Math.random()-.5)*k*5;S_.hz.v+=lz*k*.75;S_.hx.v+=lx*k*.6;S_.hy.v-=k*.7;S_.np.v+=lz*k*(n==='head'?9:4);S_.nr.v-=lx*k*(n==='head'?7:3);S_.ax.v+=k*2.5;S_.bx.v+=k*2.5;S_.az.v+=k*2;S_.bz.v-=k*2}
// the walk only rewrites some of these each frame; anything it left alone goes back to where it was before last frame's layer went on
function paUndo(Z,p){const u=Z.u;if(u)for(const e of u){if(e.o[e.k]===e.x)e.o[e.k]=e.b}}
function paBase(Z,p){Z.u=[];for(const o of[p.hips.position,p.hips.rotation,p.torso.rotation,p.head.rotation])for(const k of['x','y','z'])Z.u.push({o,k,b:o[k],x:0})}
function paDone(Z){for(const e of Z.u)e.x=e.o[e.k]}
function paintAnim(zo,dt,t,o){const m=zo.m,p=m.parts,R=zo.R,Z=zo.pa||(zo.pa=paNew()),S_=Z.s,T=Z.T,F=Z.F,st=zo.st,q=zo.stT,cl=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},ok=n=>m.hp[n]>0,kick=(k,v)=>{S_[k].v+=v},U=zo.pw;
 if(Z.st!==st){Z.old=Z.st;Z.st=st;Z.ev=0;if((Z.old==='spray'||Z.old==='pspray'||Z.old==='raid')&&st!=='stagger'){Z.rel=0;kick('tp',2.2);kick('ax',5);kick('np',2)}}
 Z.rel+=dt;const mv=o.moving,ev=n=>Z.ev<n?(Z.ev=n,true):false;
 for(const k of PA_K){T[k]=0;F[k]=2.6}F.hx=F.hz=2.2;F.hy=3.2;F.np=F.nw=F.nr=2.4;F.ax=F.ay=F.az=F.bx=F.by=F.bz=Z.rel<.9?1.9:3.0;F.ae=F.be=Z.rel<.9?2.3:3.4;
 let wA=0,wB=0,stance=[[.235,.05],[.235,-.05]],quick=false,noArm=0;const br=Math.sin(t*1.7+zo.m.group.id);
 // ---- what the body wants, state by state
 if(mv){T.hx=Z.side*(o.run?.030:.045);T.hr=-Z.side*.05;T.tr=Z.side*(o.run?.05:.075);T.hw=-Z.side*.06;T.tp=o.run?.16:.05;T.np=o.run?-.22:-.05;T.hy=o.run?-.035:-.012;
  if(st==='charge'){wB=.92;T.bx=.62+.24*Z.side;T.bz=-.62;T.be=-.62;T.by=-.2;T.tw=-.16-.10*Z.side}
  if(st==='raid'){wA=.8;T.ax=-.75;T.ae=-1.05;T.az=.25}}
 else{const sw=Math.sin(t*.62+zo.m.group.id*2.1);T.hx=.055*sw;T.hr=-.055*sw;T.tr=.06*sw;T.tw=.05*Math.sin(t*.41);T.hy=-.020+.012*br;T.tp=.075+.035*br;T.np=-.05-.03*br;T.nw=.14*Math.sin(t*.47+1)}
 const shake=(k)=>{const w=Math.sin(q*37);T.ax=-1.02+.30*w*k;T.ae=-1.62-.34*w*k;T.az=.42;T.ay=.1;F.ax=F.ae=7;F.az=4;T.hy=-.075+.012*w*k;T.tp=-.06;T.tw=.46;T.hw=.16;T.hz=-.055;T.hx=.05;T.np=.05;T.nw=-.36;T.nr=.10+.05*w*k;F.hy=5;T.cw=.35*w*k;F.cw=8;wA=1;stance=[[.27,.17],[.29,-.20]];T.bx=-.35;T.bz=-.55;T.be=-.8;wB=.7};
 const spray=(k,g)=>{const j=Math.sin(q*71)*.5+Math.sin(q*113+1)*.5;if(ev(1)){kick('tp',-5.2*k);kick('hz',-1.15*k);kick('ax',-6.5*k);kick('ae',-7*k);kick('np',4.5*k);kick('tr',-1.2*k);kick('hy',-.8*k);kick('bz',-4*k);kick('bx',3*k)}
  T.ax=-1.46+.05*j*k;T.ae=-.16+.07*j*k;T.az=.10;T.ay=0;F.ax=F.ae=5;T.tw=-.34+g*.30;T.hw=-.10+g*.16;T.tp=.20+.018*j*k;T.tr=-g*.26;T.hx=g*.10;T.hz=.075;T.hy=-.095+.006*j*k;T.np=-.16;T.nw=.30;wA=1;F.tp=3.4;stance=[[.27,.14],[.28,-.18]];T.bx=.30;T.bz=-.85;T.be=-.55;wB=.8;T.cw=.10*j*k;F.cw=9};
 if(!mv){
  if(st==='tele'||st==='ptele'){shake(st==='tele'?1-cl(.62,.80,q):1-cl(.36,.48,q));const c=st==='tele'?cl(.62,.88,q):cl(.34,.53,q);T.tw+=.26*c;T.ax+=.45*c;T.ae-=.25*c;T.hy-=.035*c;T.hz-=.035*c;T.tp-=.08*c}
  else if(st==='spray')spray(1,(clamp(q/1.1,0,1)-.5)*2);
  else if(st==='pspray'){spray(1.35,0);T.hz=.13;T.tp=.27}
  else if(st==='raid'){if(q<=0||RAID.warn>0){const c=(t*1.0)%1.5;const k=c<1?1:0,q0=q;shake(k*(.6+.4*Math.sin(t*5)));if(k){const w=Math.sin(t*37);T.ax=-1.02+.30*w;T.ae=-1.62-.34*w;T.cw=.35*w}Z.ev=0}else spray(.8,Math.sin(q*1.9))}
  else if(st==='wind'){wB=1;const a=cl(0,.20,q),b=cl(.26,.60,q),c=cl(.62,.95,q),w=Math.sin(q*52)*.025*c;   // sink and swing the brush down behind him, heave it up over his head, hang there
   T.bx=.95*a*(1-b)+(-2.75-.22*c)*b+w;T.bz=-.55*(1-b)-.22*b;T.be=-.25*(1-b)+(-.72-.62*c)*b;F.bx=F.bz=3.1;F.be=2.9;T.wr=.35*c;
   T.hy=-.150*a*(1-b)+.012*b-.050*c;T.hx=-.085*a*(1-b)-.06*b;T.hz=.02*a-.115*b-.03*c;T.tp=.34*a*(1-b)-.27*b-.13*c+w*.5;T.tw=-.42*a-.22*b;T.hw=-.14*a-.14*b;T.tr=.12*a*(1-b)-.10*b;T.np=-.22*a+.36*b+.06*c;T.nw=.30*b;F.tp=F.tw=2.9;F.hy=3.4;
   T.ax=-.55*a-.45*b;T.az=.35+.35*b;T.ae=-.7;wA=.85;stance=[[.30,-.30],[.26,.14]];{const u=cl(.84,.95,q);T.hz+=.13*u;T.hy-=.05*u;T.hw+=.20*u;T.tw+=.14*u}if(ev(1)){kick('hy',-.9);kick('np',1.5)}if(q>.30&&ev(2)){kick('hy',1.1);kick('tp',-2.2)}}
  else if(st==='smack'){wB=1;const a=cl(.0,.05,q),b=cl(.02,.06,q);quick=true;   // hips go first, the chest follows, the arm comes over last
   T.hz=.11;T.hy=-.150;F.hz=F.hy=5;T.hw=.24;F.hw=4.4;T.tw=.42;T.tp=.84;F.tp=F.tw=4.1;T.wr=b?.42:-.2;F.wr=5;T.bx=b?-1.42:-3.05;T.be=b?-.06:-1.30;T.bz=-.22;F.bx=4.6;F.be=5;T.np=-.18;T.ax=.75;T.az=.75;T.ae=-.5;F.ax=5;wA=1;stance=[[.26,-.22],[.26,.36]];
   if(ev(1)){kick('hz',.9);kick('hy',.5);kick('hw',2.5)}
   if(q>.11&&ev(2)){Z.frz=.055;kick('hy',-1.5);kick('tp',4);kick('np',8.5);kick('bx',-6);kick('be',-7.5);kick('ax',-6);kick('az',4);kick('tr',1.6);kick('nr',-2);kick('wr',-5);paSplat(zo)}}
  else if(st==='recover'){wB=1-cl(1.05,1.45,q);const g1=cl(.42,.50,q)*(1-cl(.56,.66,q)),g2=cl(.74,.84,q),e=cl(.95,1.45,q);   // the brush is stuck to the road: he hangs off it, tugs once, tugs again, and it comes away with a jerk
   T.tp=.86-.20*g1-.52*g2-.20*e+.04*Math.sin(q*9)*(1-g2);T.hy=-.155+.035*g1+.10*g2+.02*e;T.hz=.11-.09*g1-.16*g2+.03*e;T.tw=.40-.12*g1-.52*g2+.12*e;T.hw=.22-.30*g2+.08*e;T.np=-.20+.14*g1+.20*g2-.1*e;T.nw=-.1*g1;
   T.wr=.42*(1-g2);F.wr=4;T.bx=-1.44+.20*g1+.62*g2-.2*e;T.be=-.06-.12*g1-.62*g2;T.bz=-.22-.10*g2;F.bx=g2>0?2.4:4.2;F.be=g2>0?2.2:4.2;T.ax=.35-.75*g1-.1*g2;T.az=.55;T.ae=-.7;wA=.8*(1-e);stance=q<.78?[[.26,-.22],[.26,.36]]:q<1.1?[[.26,-.22],[.26,.05]]:[[.235,.05],[.235,-.05]];
   if(q>.42&&ev(1)){kick('tp',-1.6);kick('hz',-.5);kick('np',-2)}if(q>.80&&ev(2)){kick('tp',-4.6);kick('bx',-7);kick('be',-5);kick('hz',-.9);kick('np',4);kick('wr',-8);kick('tr',-1.2)}}
  else if(st==='stagger'){wA=1;wB=1;const a=cl(.38,.80,q),b=cl(2.05,2.6,q),d1=1-a,sw=Math.sin(q*3.3),daze=a*(1-b);if(ev(1)){Z.frz=.05;kick('tp',-9);kick('tw',7);kick('tr',-3.5);kick('hz',-2.2);kick('hy',-1.6);kick('np',-7);kick('nr',5);kick('az',11);kick('ax',-7);kick('bz',-9)}   // the can goes off in his fist
   T.tp=-.34*d1+.56*daze+.10*b;T.tw=.55*d1+.10*sw*daze;T.tr=-.18*d1+.17*sw*daze;T.hx=.06*d1-.085*sw*daze;T.hr=.06*sw*daze;T.hz=-.13*d1+.03*daze;T.hy=-.07*d1-.170*daze-.03*b;T.np=-.30*d1+.26*daze;T.nr=.16*Math.sin(q*3.3-.8)*daze;T.nw=.30*Math.sin(q*2.1)*daze+(q>2.05?.55*Math.sin((q-2.05)*24)*(1-cl(2.2,2.65,q)):0);if(q>2.05)F.nw=7;
   T.ax=-1.0*d1-.55*daze;T.az=1.25*d1+.05;T.ae=-.3*d1-1.75*daze-.3*b;T.ay=-.5*daze;T.bx=-.3*d1-.30*daze+.12*sw*daze;T.bz=-1.15*d1-.22;T.be=-.4;stance=q<.10?[[.27,.10],[.27,-.06]]:q<.40?[[.27,.02],[.29,-.32]]:q<.62?[[.30,-.32],[.29,-.32]]:[[.30,.05],[.29,-.16]];if(q>2.45&&ev(2)){kick('hy',1.0);kick('tp',-2.2)}wA*=1-.8*b;wB*=1-.8*b}}
 // the head hangs off the chest, the wrists hang off the arms
 T.np-=.45*T.tp+.030*S_.tp.v;T.nw-=.35*T.tw+.030*S_.tw.v;T.nr-=.025*S_.tr.v;T.wr-=(st==='smack'||st==='recover'&&q<.7?.25:1)*clamp(.045*(S_.bx.v+S_.be.v+S_.tp.v),-.75,.75);F.wr=2.6;
 // arms: the walk is one more target
 const g=(n,a)=>p[n].rotation[a],mixT=(k,n,a,w)=>{T[k]=g(n,a)+(T[k]-g(n,a))*w};mixT('ax','upperArmR','x',wA);mixT('ay','upperArmR','y',wA);mixT('az','upperArmR','z',wA);mixT('ae','forearmHandR','x',wA);mixT('bx','upperArmL','x',wB);mixT('by','upperArmL','y',wB);mixT('bz','upperArmL','z',wB);mixT('be','forearmHandL','x',wB);
 if(!Z.ini){Z.ini=true;for(const k of PA_K)S_[k].x=T[k]}
 if(Z.frz>0)Z.frz-=dt;else{const n=Math.max(1,Math.ceil(dt/.0085)),h=dt/n;for(const k of PA_K){const s=S_[k],w=6.2832*F[k],c=2*(k[0]==='h'?.42:k[0]==='t'?.40:k[0]==='n'?.34:k==='wr'?.26:.46)*w;for(let i=0;i<n;i++){s.v+=(w*w*(T[k]-s.x)-c*s.v)*h;s.x+=s.v*h}}}
 const L=(k,a,b)=>S_[k].x=clamp(S_[k].x,a,b);L('hy',-.24,.05);L('hx',-.16,.16);L('hz',-.24,.24);L('tp',-.75,1.0);L('tw',-1,1);L('tr',-.5,.5);L('np',-.7,.7);L('nw',-.8,.8);L('nr',-.5,.5);L('ae',-2.2,.05);L('be',-2.2,.05);L('ax',-3.3,1.4);L('bx',-3.5,1.4);L('az',-.35,1.6);L('bz',-1.6,.35);L('wr',-1.1,1.1);if(Z.ev<3&&(st==='smack'||st==='recover'&&q<.74)){L('tp',-.75,.90);if(S_.bx.x>-1.34){S_.bx.x=-1.34;if(S_.bx.v>0)S_.bx.v*=-.25}L('wr',-1.1,.46)}   // the road stops the brush
 
 // ---- put it on the body
 paUndo(Z,p);paBase(Z,p);
 if(ok('upperArmR'))p.upperArmR.rotation.set(S_.ax.x,S_.ay.x,S_.az.x);if(ok('forearmHandR'))p.forearmHandR.rotation.x=S_.ae.x;if(ok('upperArmL'))p.upperArmL.rotation.set(S_.bx.x,S_.by.x,S_.bz.x);if(ok('forearmHandL'))p.forearmHandL.rotation.x=S_.be.x;
 if(R.chand)R.chand.rotation.set(clamp(R.chand.rotation.x*.35+S_.cw.x-.06,-.9,.7),0,R.chand.rotation.z*.4);if(R.bq)R.brush.quaternion.premultiply(_paq[0].setFromAxisAngle(_paX,S_.wr.x));
 p.torso.rotation.x+=S_.tp.x;p.torso.rotation.y+=S_.tw.x;p.torso.rotation.z+=S_.tr.x;p.head.rotation.x+=S_.np.x;p.head.rotation.y+=S_.nw.x;p.head.rotation.z+=S_.nr.x;
 if(m.mode!=='normal'||!ok('legL')||!ok('legR')){for(const f of Z.feet)f.on=false;paDone(Z);return}
 // ---- legs: where the walk put each ankle, before the hips move
 const an=[_paw[0],_paw[1]],ft=[_paw[2],_paw[3]],hp=p.hips,sc=m.group.scale.x,gy=m.group.position.y,c=Math.cos(zo.rot),s=Math.sin(zo.rot);hp.updateMatrix();
 for(let i=0;i<2;i++){const lg=i?p.legR:p.legL,k=lg.userData.knee,a=lg.userData.ankle;an[i].copy(a.position).applyQuaternion(k.quaternion).add(k.position).applyQuaternion(lg.quaternion).add(lg.position).applyQuaternion(hp.quaternion).add(hp.position);ft[i].set(0,0,1).applyQuaternion(a.quaternion).applyQuaternion(k.quaternion).applyQuaternion(lg.quaternion).applyQuaternion(hp.quaternion)}
 Z.W+=((mv?0:1)-Z.W)*Math.min(1,dt*(mv?9:16));let mz=0;
 for(let i=0;i<2;i++){const f=Z.feet[i],sd=i?1:-1;if(mv){f.on=false;continue}
  if(!f.on){f.on=true;f.t=1;f.w.set(zo.x+(an[i].x*c+an[i].z*s)*sc,0,zo.z+(-an[i].x*s+an[i].z*c)*sc);f.yaw=zo.rot+sd*.16}
  const wx=sd*stance[i][0]*sc,wz=stance[i][1]*sc,X=zo.x+wx*c+wz*s,Y=zo.z-wx*s+wz*c,yw=zo.rot+sd*.20,oth=Z.feet[1-i];let dy=yw-f.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
  if(f.t>=1&&(oth.t>=1||quick)&&(Math.hypot(X-f.w.x,Y-f.w.z)>(quick?.12:.20)||Math.abs(dy)>.42)){f.a.copy(f.w);f.t=0;f.ya=f.yaw;f.T=quick?.10:st==='stagger'?.19:st==='wind'||st==='recover'?.22:st==='spray'?.16:.27;f.big=quick?1.5:st==='stagger'?1.1:.55;f.dy=dy}
  if(f.t<1){f.t=Math.min(1,f.t+dt/f.T);const e=f.t*f.t*(3-2*f.t);f.w.set(f.a.x+(X-f.a.x)*e,0,f.a.z+(Y-f.a.z)*e);f.yaw=f.ya+dy_(yw,f.ya)*e;if(f.t>=1){kick('hy',-.85*f.big);kick('tp',1.3*f.big);kick('np',1.8*f.big);kick('tr',-sd*.8*f.big);kick('bz',-1.4*f.big);kick('az',1.4*f.big);paStep(zo,f.w.x,f.w.z,f.big*.6,i)}}
  // back into his own space
  const dx=(f.w.x-zo.x)/sc,dz=(f.w.z-zo.z)/sc,lx=dx*c-dz*s,lz=dx*s+dz*c,ly=(tH(f.w.x,f.w.z)-gy)/sc+.082+(f.t<1?Math.sin(Math.PI*f.t)*(f.big>1.2?.16:.10):0);an[i].lerp(_paw[4].set(lx,ly,lz),Z.W);const y=f.yaw-zo.rot;ft[i].lerp(_paw[4].set(Math.sin(y),f.t<1?-.35*Math.sin(Math.PI*2*f.t):0,Math.cos(y)),Z.W).normalize();mz+=lz*.5*Z.W}
 hp.position.x+=S_.hx.x;hp.position.z+=S_.hz.x+mz*.55;hp.position.y+=S_.hy.x;hp.rotation.x+=S_.hp.x;hp.rotation.y+=S_.hw.x;hp.rotation.z+=S_.hr.x;
 // never farther than his legs can reach, and never higher
 if(!mv)for(let k=0;k<3;k++)for(let i=0;i<2;i++){const lg=i?p.legR:p.legL,h=_paw[4].copy(lg.position).applyQuaternion(hp.quaternion).add(hp.position),ex=an[i].x-h.x,ez=an[i].z-h.z,e=Math.hypot(ex,ez);if(e>.335){const f=(e-.335)/e*(k<2?.6:1);hp.position.x+=ex*f;hp.position.z+=ez*f}}
 for(let k=0;k<2;k++)for(let i=0;i<2;i++){const lg=i?p.legR:p.legL,h=_paw[4].copy(lg.position).applyQuaternion(hp.quaternion).add(hp.position),d2=(h.x-an[i].x)**2+(h.z-an[i].z)**2,l=(CR.LT+CR.LS)*.992,mx=an[i].y+Math.sqrt(Math.max(.02,l*l-d2));if(h.y>mx)hp.position.y-=h.y-mx}
 for(let i=0;i<2;i++)crLeg(p,i,hp.quaternion,an[i],ft[i]);
 paDone(Z)
}
function dy_(a,b){const d=a-b;return Math.atan2(Math.sin(d),Math.cos(d))}
function paStep(zo,x,z,big,i){const d=Math.hypot(P.x-zo.x,P.z-zo.z);thump(zo,big);sfx('pStep',clamp(1-d/24,.1,1)*Math.min(1.3,big+.15));gsAdd(x+Math.sin(zo.rot)*.25,z+Math.cos(zo.rot)*.25,.2,.42,zo.rot,11,0x2038ff,.7);for(let j=0;j<(big>.6?3:1);j++)dustAdd(x+(Math.random()-.5)*.5,z+(Math.random()-.5)*.5,.8+big*.4,(Math.random()-.5)*1.6,(Math.random()-.5)*1.6)}
// walking footfalls: his weight arrives
function paFall(zo,i,run){const Z=zo.pa;if(!Z)return;const b=run?1.55:1,sd=i?1:-1,k=(n,v)=>{Z.s[n].v+=v*b};Z.side=sd;k('hy',-.62);k('tp',1.0);k('np',1.7);k('tr',sd*.55);k('nr',-sd*.8);k('bz',-1.0);k('az',1.0);k('be',-1.6);k('ae',-1.6)}
// wet paint thrown off the brush when it lands
function paSplat(zo){const g=zo.R.glob;if(!g)return;const v=g.getWorldPosition(_paw[5]);for(let i=0;i<34;i++){const a=Math.random()*6.283,sp=1.5+Math.random()*5;ppEmit(v.x,Math.max(.15,v.y),v.z,Math.cos(a)*sp,2+Math.random()*4.5,Math.sin(a)*sp,.1+.1*Math.random(),.22+.14*Math.random(),1,1.1)}for(let i=0;i<5;i++){const a=Math.random()*6.283,r=.5+Math.random()*1.3,q=.12+Math.random()*.22;gsAdd(v.x+Math.cos(a)*r,v.z+Math.sin(a)*r,q,q*(1+Math.random()*.6),a,12,0x2038ff,.9)}}
