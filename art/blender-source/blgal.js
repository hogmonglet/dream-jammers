// ================= FERRIS WHEEL GALLERY + THE BEAR (Colin's picks, Jan 1 2027; the numbers are Claude's) =================
// Ride up, shoot the targets that pop up on the town's buildings. Each hit sets off what that building does, free. All six wins the bear.
SGX.fer.cost=150;SGX.fer.sub='HIT ALL SIX TARGETS, WIN THE BEAR';RIDE.T=30;
const GAL={on:false,l:[],t:0,hits:0,stay:7.5,lab:null,k:0,fw:0,shots:0,rides:0,wins:0},
 BEAR={on:false,k:0,v:0,rnd:-1,fly:null,g:null,saves:0,at:{tank:[.02,.33,.43,.52],cat:[.02,.02,.25,.50],psy:[.07,-.08,.22,.50],eng:[-.13,-.20,.31,.50]}};
(function(){const RED=0xd8302a,mB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c,fog:false},o||{})),mr=mB(RED),mw=mB(0xffffff),ms=mB(0x2c3fc0),ml=mB(0xa68dd5),my=mB(0xffe27a),mk=mB(0x1a1220);
 const disc=(r)=>new THREE.CircleGeometry(r,40),st=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*6.2832,r=i%2?.235:.56;st[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
 const sg=new THREE.ShapeGeometry(st),rim=new THREE.CylinderGeometry(1.04,1.04,.16,40,1,true);rim.rotateX(Math.PI/2);const g0=disc(1),g1=disc(.80),gk=disc(1.07),bb=new THREE.SphereGeometry(.065,8,6),pole=new THREE.CylinderGeometry(.09,.09,1,10);
 GAL.bm=my;
 // id, where (u,d), roof height, when it pops, what it says
 for(const[id,u,d,y,t0,nm]of[['fwk',-93,16,6.4,4,'ROCKETS'],['fount',-36,86,3.0,7.5,'FULL AMMO'],['creep',-7,31,12.2,11,'PIZZA DROP'],['church',-1,84,9.6,14.5,'BELL TOLLS'],['hosp',28.4,33,11.4,17.5,'FULL HEALTH'],['tent',-71,27,5.0,20.5,'HOT AIR']]){
  const w=z2w(u,d),g=new THREE.Group(),f=new THREE.Group(),gy=tH(w.x,w.z),D=Math.hypot(w.x-103.5,w.z-60),R=Math.max(1.0,D*.033);
  for(const[a,m,z]of[[gk,mk,-.02],[g0,mr,0],[g1,mw,.02],[sg,ms,.04]]){const o=new THREE.Mesh(a,m);o.position.z=z;f.add(o)}{const o=new THREE.Mesh(rim,ml);o.position.z=-.09;f.add(o);const q=new THREE.Mesh(gk,ml);q.rotation.y=Math.PI;q.position.z=-.17;f.add(q)}
  const bu=new THREE.InstancedMesh(bb,my,14),M=new THREE.Matrix4();for(let i=0;i<14;i++){const a=i/14*6.2832;M.makeTranslation(Math.sin(a)*.90,Math.cos(a)*.90,.05);bu.setMatrixAt(i,M)}bu.frustumCulled=false;f.add(bu);
  const pl=new THREE.Mesh(pole,mr);pl.scale.set(1,y/R+1,1);pl.position.set(0,-.7-(y/R+1)/2,-.12);g.add(f,pl);g.scale.setScalar(R);g.visible=false;scene.add(g);
  GAL.l.push({id,g,f,x:w.x,z:w.z,y0:gy+y,R,t0,nm,st:'idle',k:0,v:0,a:0,p:new THREE.Vector3(),open:false})}})();
const galOpen=id=>{if(id==='tent')return Z4.tent.sd>=.98;const s=Z2.sig(id);return!!s&&s.st!=='locked'};
function galStart(){GAL.on=true;GAL.t=0;GAL.hits=0;GAL.lab=null;GAL.rides++;let n=0;for(const q of GAL.l){q.open=galOpen(q.id);q.st=q.open?'wait':'shut';q.k=q.v=q.a=0;q.g.visible=false;if(q.open)n++}
 if(n<GAL.l.length)evtToast(n+' OF 6 TARGETS','RESTORE THE WHOLE TOWN TO PLAY FOR THE BEAR')}
function galStop(){GAL.on=false;for(const q of GAL.l)if(q.st==='up')q.st='miss'}
// what each building does when its target goes down
function galFx(q){const id=q.id;
 if(id==='church'){sfx('bell');P.shake=.5;for(const o of ZS)if(!o.dead&&!o.gone&&!o.fl){o.pinT=o.pt?2:5;if(o.paint)stripPaint(o);for(let k=0;k<4;k++)ppEmit(o.x,1.2+tH(o.x,o.z),o.z,(Math.random()-.5)*2,2,(Math.random()-.5)*2,1,.9,.5,.8)}}
 else if(id==='fwk'){BRG.n+=10;BRG.t=.2;sfx('fwUp')}
 else if(id==='fount'){for(const i of S.ownL){const W=WS[i];W.mag=W.magMax;W.reserve=Math.max(W.reserve,W.reserveMax)}S.reloadT=0;sfx('zmile')}
 else if(id==='hosp'){S.hp=S.hpMax;sfx('zmile')}
 else if(id==='creep'){const e=ZS.filter(z=>!z.dead&&!z.gone).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));for(let i=0;i<6;i++){const z=e[i];if(!z)break;BRG.l.push({z,x:z.x+(Math.random()-.5)*6,y:20+i*5,g:z.z+(Math.random()-.5)*6,c:0xffcb42})}sfx('fwUp')}
 else if(id==='tent'){TNT.burn=1.6;sfx('tentBurn',1);P.shake=.35;for(const o of ZS)if(!o.dead&&!o.gone){const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz);if(d<30){knock(o,new THREE.Vector3(dx/(d||1),0,dz/(d||1)),45);for(let k=0;k<3;k++)ppEmit(o.x,.6+tH(o.x,o.z),o.z,dx/(d||1)*5,1.5,dz/(d||1)*5,1,.6,.25,.6)}}}}
function galHit(q){q.st='hit';q.v=9;GAL.hits++;S.hitT=.16;sfx('thud');sfx('zchime');GAL.lab={s:q.nm,t:1.7};const C=[[1,.35,.45],[1,.83,.37],[.37,.82,.91],[1,1,1]];for(let k=0;k<46;k++){const c=C[k%4],s=q.R*2.2;ppEmit(q.p.x,q.p.y,q.p.z,(Math.random()-.5)*s*2,Math.random()*s*1.6,(Math.random()-.5)*s*2,c[0],c[1],c[2],1.1)}
 galFx(q);if(GAL.hits===GAL.l.length)galWin()}
function galWin(){GAL.wins++;if(BEAR.on){evtToast('PERFECT','YOU ALREADY HAVE A BEAR');return}if(BEAR.rnd===S.round){evtToast('PERFECT','ONE BEAR A ROUND');return}BEAR.rnd=S.round;bearGive();evtToast('YOU WON THE BEAR','IT TAKES ONE KILLING HIT FOR YOU')}
function galRay(){if(!GAL.on)return;GAL.shots++;cam.updateMatrixWorld();rc.setFromCamera(new THREE.Vector2(0,0),cam);const o=rc.ray.origin,d=rc.ray.direction;let b=null,bd=1e9;for(const q of GAL.l){if(q.st!=='up'||q.k<.35)continue;const dx=q.p.x-o.x,dy=q.p.y-o.y,dz=q.p.z-o.z,al=dx*d.x+dy*d.y+dz*d.z;if(al<0||al>bd)continue;if(Math.hypot(dx-d.x*al,dy-d.y*al,dz-d.z*al)<q.R*1.15){b=q;bd=al}}if(b)galHit(b)}
{const f0=fireWeapon;fireWeapon=function(){const W=curW(),c0=RND.cd,m0=W.mag;f0();if(GAL.on&&RND.cd>c0+.001&&(W.free||m0>0))galRay()};
 const u0=sgxUse;sgxUse=function(s){if(s.id==='fer'&&SGX.fer.t<=0&&!GAL.l.some(q=>galOpen(q.id))){sfx('boxDeny');evtToast('NO TARGETS YET','RESTORE MORE OF THE TOWN');return true}const r=u0(s);if(s.id==='fer'&&PERCH.ride&&!GAL.on){galStart();const q=GAL.l[2];P.yaw=Math.atan2(-(q.x-103),-(q.z-60));P.pitch=-.08};return r};
 const o0=rideOff;rideOff=function(){galStop();o0()};
 const x0=sgxReset;sgxReset=function(){x0();galStop();for(const q of GAL.l){q.st='idle';q.g.visible=false}BEAR.rnd=-1;bearDrop()};
 const z0=z34Update;z34Update=function(dt,t){z0(dt,t);GAL.fw+=((PERCH.ride?1:0)-GAL.fw)*Math.min(1,dt*1.6);if(GAL.fw>.02){STRIP.visible=true;if(Z2.gateOpen)Z3.G.visible=true;if(Z3.gateOpen)Z4.G.visible=true;scene.fog.near=lerp(scene.fog.near,34,GAL.fw);scene.fog.far=lerp(scene.fog.far,235,GAL.fw)}fillUpdate(dt);pieUpdate(dt,t);galUpdate(dt,t);bearUpdate(dt,t)}}
// out in front of the wheel, and the camera rides with you instead of looking at the ground
perchClamp=(c0=>function(){if(!PERCH.ride)return c0();const a=(1-PERCH.t/RIDE.T)*6.2832,w=z2w(-95+5.0,38+Math.sin(a)*7);P.x=w.x;P.z=w.z;PERCH.y=9-Math.cos(a)*7-.9;P.y=PERCH.y;P.vy=0})(perchClamp);
finCam=(c0=>function(){c0();if(!PERCH.ride||S.dead)return;const pit=clamp(P.pitch+P.kick,-.6,1.05),sy=Math.sin(P.yaw),cy=Math.cos(P.yaw);cam.position.y=P.y+CAMC.height;cam.lookAt(P.x-sy*20+cy*CAMC.side,P.y+1.0+Math.tan(pit)*20,P.z-cy*20-sy*CAMC.side)})(finCam);
function galUpdate(dt,t){const C=CARN.car;if(C){C.visible=!!PERCH.ride;if(PERCH.ride){C.position.set(P.x,P.y-.05,P.z);const a=z2w(-95,38),b=z2w(-90,38);C.rotation.set(.03*Math.sin(t*1.7),Math.atan2(b.x-a.x,b.z-a.z),.025*Math.sin(t*1.3))}}
 if(GAL.on){GAL.t+=dt;if(!PERCH.ride||S.dead)galStop()}if(GAL.lab&&(GAL.lab.t-=dt)<=0)GAL.lab=null;GAL.bm.color.setHex(Math.floor(t*5)%2?0xffe27a:0xfff8dc);
 for(const q of GAL.l){if(q.st==='wait'&&GAL.t>=q.t0){q.st='up';q.g.visible=true;sfx('boxTake')}if(q.st==='up'&&GAL.t>q.t0+GAL.stay)q.st='miss';if(!q.g.visible)continue;
  if(q.st==='up'){q.v+=((1-q.k)*70-q.v*9)*dt;q.k+=q.v*dt;if(q.v>40)q.v=40}else{if(q.st==='hit')q.a+=dt*17;q.k-=dt*(q.st==='hit'?.95:2.2);if(q.k<-.15)q.g.visible=false}
  const k=q.k,s=Math.sin(GAL.t*1.25+q.t0)*.55*q.R,dx=103.6-q.x,dz=60-q.z,l=Math.hypot(dx,dz);q.p.set(q.x-dz/l*s,q.y0+(k*2.6-1.3)*q.R,q.z+dx/l*s);q.g.position.copy(q.p);q.g.rotation.y=Math.atan2(dx,dz);q.f.rotation.x=q.a}}
// ---- the bear: strapped on back to back, looking out behind you
function bearMesh(){if(!BEAR.g){const g=BEAR.g=new THREE.Group(),m=new THREE.Mesh(CARN.bearGeo,CARN.bearMat);m.frustumCulled=false;g.add(m);BEAR.m=m;g.visible=false}return BEAR.g}
function bearGive(){const g=bearMesh();if(BEAR.fly){scene.remove(g);BEAR.fly=null}CH.chest.add(g);BEAR.on=true;BEAR.k=.02;BEAR.v=0;g.visible=true;sfx('bearSq',1);const b=g.getWorldPosition(new THREE.Vector3());for(let k=0;k<26;k++)ppEmit(P.x,P.y+1.4,P.z,(Math.random()-.5)*5,1+Math.random()*3,(Math.random()-.5)*5,1,.55,.75,.8)}
function bearDrop(){BEAR.on=false;BEAR.fly=null;if(BEAR.g){BEAR.g.visible=false;if(BEAR.g.parent)BEAR.g.parent.remove(BEAR.g)}}
SFXG.bearSq=1;SFX.bearSq=(t,p)=>{const f=p?620:880;tn('ui',t,.10,'triangle',f,f*1.55,.26);tn('ui',t+.11,.16,'triangle',f*1.5,f*(p?1.9:.55),.22);nz('ui',t,.14,'bandpass',900,500,1.2,.10)};
function bearSave(){const g=BEAR.g;BEAR.on=false;BEAR.saves++;S.hp=Math.round(S.hpMax*.4);M.iT=Math.max(M.iT||0,2);S.msg='';sfx('bearSq',0);P.shake=.6;
 g.updateWorldMatrix(true,false);const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();g.matrixWorld.decompose(p,q,s);if(g.parent)g.parent.remove(g);scene.add(g);g.position.copy(p);g.quaternion.copy(q);g.scale.copy(s);
 const a=Math.random()*6.283;BEAR.fly={t:0,v:new THREE.Vector3(Math.sin(a)*3.2,5.6,Math.cos(a)*3.2),w:new THREE.Vector3(5+Math.random()*4,(Math.random()-.5)*8,(Math.random()-.5)*6),s:s.x};
 for(let k=0;k<40;k++)ppEmit(p.x,p.y,p.z,(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,1,.97,.93,1.1);for(const o of ZS)if(!o.dead&&!o.gone){const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz);if(d<6)knock(o,new THREE.Vector3(dx/(d||1),0,dz/(d||1)),8)}evtToast('THE BEAR TOOK IT','')}
// every way to die goes through S.dead, so the bear stands there
{let dead=!!S.dead;Object.defineProperty(S,'dead',{configurable:true,enumerable:true,get(){return dead},set(v){if(v&&!dead&&BEAR.on){bearSave();return}dead=!!v}})}
function bearUpdate(dt,t){const g=BEAR.g;if(!g)return;if(BEAR.on){if(g.parent!==CH.chest)CH.chest.add(g);BEAR.v+=((1-BEAR.k)*130-BEAR.v*11)*dt;BEAR.k+=BEAR.v*dt;const A=BEAR.at[CLS]||BEAR.at.psy,sp=Math.min(1,Math.hypot(M.vx||0,M.vz||0)/6);g.position.set(A[0],A[1]+.012*Math.abs(Math.sin(t*9))*sp,A[2]);g.scale.setScalar(A[3]*Math.max(.02,BEAR.k));g.rotation.set(-.05+.05*Math.sin(t*9)*sp,0,.06*Math.sin(t*4.5)*sp+.03*Math.sin(t*1.3));g.visible=true}
 else if(BEAR.fly){const f=BEAR.fly;f.t+=dt;f.v.y-=13*dt;g.position.addScaledVector(f.v,dt);g.rotation.x+=f.w.x*dt;g.rotation.y+=f.w.y*dt;g.rotation.z+=f.w.z*dt;const y=tH(g.position.x,g.position.z)+.16;if(g.position.y<y){g.position.y=y;f.v.y=Math.abs(f.v.y)*.35;f.v.x*=.5;f.v.z*=.5;f.w.multiplyScalar(.45)}
  if(Math.random()<dt*22&&f.t<1.4)ppEmit(g.position.x,g.position.y+.1,g.position.z,(Math.random()-.5)*1.5,1+Math.random(),(Math.random()-.5)*1.5,1,.97,.93,.8);g.scale.setScalar(f.s*clamp((2.9-f.t)/.5,0,1));if(f.t>2.9)bearDrop()}}
// ---- HUD: six small targets along the top, arrows to the ones off screen
{const d0=drawSigHUD,_v=new THREE.Vector3();const star=(x,X,Y,r,c)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<10;i++){const a=i/10*6.2832,q=i%2?r*.42:r;x[i?'lineTo':'moveTo'](X+Math.sin(a)*q,Y-Math.cos(a)*q)}x.closePath();x.fill()};
 const pip=(x,X,Y,r,st)=>{const up=st==='up',dim=st==='wait'||st==='shut',miss=st==='miss';x.globalAlpha=st==='shut'?.28:dim?.55:miss?.5:1;x.fillStyle='#140f1e';x.beginPath();x.arc(X,Y,r*1.14,0,7);x.fill();x.fillStyle=miss||dim?'#8a86a0':'#d8302a';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle=miss||dim?'#4a4660':'#ffffff';x.beginPath();x.arc(X,Y,r*.76,0,7);x.fill();if(st==='hit')star(x,X,Y,r*.62,'#2c3fc0');else if(miss){x.strokeStyle='#c8c4dc';x.lineWidth=r*.2;x.beginPath();x.moveTo(X-r*.36,Y-r*.36);x.lineTo(X+r*.36,Y+r*.36);x.moveTo(X+r*.36,Y-r*.36);x.lineTo(X-r*.36,Y+r*.36);x.stroke()}else if(up){star(x,X,Y,r*.62,'#ff5a73')}x.globalAlpha=1};
 drawSigHUD=function(){d0();if(!GAL.on&&!(GAL.lab))return;const x=hx,u=VH/720;x.save();if(GAL.on)GAL.l.forEach((q,i)=>pip(x,VW/2+(i-2.5)*44*u,VH*.185,(q.st==='up'?18+2*Math.sin(S.time*9):15)*u,q.st));
  if(GAL.on)for(const q of GAL.l){if(q.st!=='up')continue;_v.copy(q.p).project(cam);const bh=_v.z>1,sx=(bh?-1:1)*_v.x,sy=(bh?-1:1)*_v.y;if(!bh&&Math.abs(sx)<.9&&Math.abs(sy)<.86)continue;let ax=sx,ay=-sy;if(bh)ax=ax>=0?Math.max(ax,1):Math.min(ax,-1);const m=Math.max(Math.abs(ax)/.86,Math.abs(ay)/.70,1e-3),X=VW/2+ax/m*VW/2,Y=VH/2+ay/m*VH/2,a=Math.atan2(Y-VH/2,X-VW/2);pip(x,X,Y,17*u,'up');x.fillStyle='#ffe27a';x.beginPath();x.moveTo(X+Math.cos(a)*36*u,Y+Math.sin(a)*36*u);x.lineTo(X+Math.cos(a+.42)*23*u,Y+Math.sin(a+.42)*23*u);x.lineTo(X+Math.cos(a-.42)*23*u,Y+Math.sin(a-.42)*23*u);x.fill()}
  x.restore();if(GAL.lab){hx.save();hx.globalAlpha=Math.min(1,GAL.lab.t/.4);txt(GAL.lab.s,VW/2,VH*.185+58*u,30*u,YEL,'center',0,520*u);hx.restore()}}}
