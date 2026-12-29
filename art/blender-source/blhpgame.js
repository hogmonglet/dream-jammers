
// ================= HEALTH PACK TOSS (the Tank's first ability). F: out of the belly pouch, thrown where he aims; aim at the ground and it drops at his feet =================
const HPK={heal:45,over:2.6,cd:30,life:25,grab:1.35,cdT:0,a:-1,go:false,left:0,rate:0,L:[],X:[],uses:0,took:0,who:()=>[P]};
const hpOn=()=>!!(BLZ.on&&TKH);
Object.assign(SFXG,{hp_zip:1.6,hp_toss:4,hp_land:1.8,hp_take:1.5,hp_ready:1});
SFX.hp_zip=t=>{for(let i=0;i<6;i++)nz('weapons',t+i*.016,.014,'bandpass',1500+i*330,1700+i*330,5,.55)};
SFX.hp_toss=t=>nz('weapons',t,.18,'bandpass',380,1100,1.3,.34);
SFX.hp_land=t=>{tn('weapons',t,.10,'sine',210,80,.8);nz('weapons',t,.06,'lowpass',900,240,1,.6);nz('weapons',t+.05,.04,'bandpass',2400,1900,5,.3)};
SFX.hp_take=t=>{[523,659,784,1047].forEach((f,i)=>tn('ui',t+i*.07,.26,'sine',f,f,.26,true))};
SFX.hp_ready=t=>{tn('ui',t,.14,'sine',880,880,.2);tn('ui',t+.08,.2,'sine',1175,1175,.2,true)};
if(TKH){const M=TKH.M.clone();M.emissive=new THREE.Color(0,0,0);const sh=new THREE.Shape();[[-1,-.34],[-.34,-.34],[-.34,-1],[.34,-1],[.34,-.34],[1,-.34],[1,.34],[.34,.34],[.34,1],[-.34,1],[-.34,.34],[-1,.34]].forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));
 const cg=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2});cg.translate(0,0,-.25);const cm=new THREE.MeshBasicMaterial({color:0x9dff86});HPK.cg=cg;
 for(let i=0;i<14;i++){const m=new THREE.Mesh(cg,cm);m.visible=false;m.raycast=()=>{};scene.add(m);HPK.X.push({m,t:9,L:1,p:new THREE.Vector3(),f:false,s:.06,a:0})}
 const rg=new THREE.RingGeometry(.86,1,40);rg.rotateX(-Math.PI/2);for(let i=0;i<2;i++){const m=new THREE.Mesh(TKH.Q.pack,M);m.scale.setScalar(BTK.S);m.visible=false;m.raycast=()=>{};m.frustumCulled=false;scene.add(m);const ring=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0x9dff86,transparent:true,opacity:.5,depthWrite:false}));ring.visible=false;ring.raycast=()=>{};scene.add(ring);HPK.L.push({m,ring,on:false,v:new THREE.Vector3(),t:0,down:false,sq:0,sv:0,r:0,w:0})}}
function hpCross(x,y,z,s,L,f){const o=HPK.X[HPK.xi=((HPK.xi||0)+1)%HPK.X.length];o.p.set(x,y,z);o.t=0;o.L=L;o.s=s;o.f=f;o.a=Math.random()*6.28;o.m.visible=true}
function hpTry(drop){if(!hpOn())return false;if(S.dead||HPK.a>=0||P.mT>0)return false;if(HPK.cdT>0){sfx('boxDeny',0,0,.3);return false}HPK.a=0;HPK.go=false;HPK.drop=!!drop;HPK.cdT=HPK.cd;HPK.uses++;TKH.sl.fist=0;sfx('hp_zip');TKH.bv+=1.6;return true}
function hpThrow(){const o=HPK.L[HPK.li=((HPK.li||0)+1)%2],p=HPK.drop?-.6:clamp(P.pitch,-.6,.5),k=clamp(1+p*1.5,.06,1);TKH.hp.getWorldPosition(o.m.position);const q=o.m.position;if(segHitsWall(P.x,q.y,P.z,q.x,q.y,q.z)){q.x=P.x;q.z=P.z}
 // it lands on the crosshair, which sits to the right of him, so his own back never hides it
 {const vy=Math.max(0,Math.sin(p))*8+1.6+3.4*k,g0=pH(P.x,P.z)+.17,T=(vy+Math.sqrt(vy*vy+34*Math.max(.1,q.y-g0)))/17,D=.35+(5.6+Math.max(0,p)*7)*k,R=CAMC.side*k,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),u=.55*T;
  o.v.set((P.x+fx*D-fz*R+(M.vx||0)*u-q.x)/T,vy,(P.z+fz*D+fx*R+(M.vz||0)*u-q.z)/T)}
 o.on=true;o.down=false;o.t=0;o.sq=o.sv=0;o.r=P.yaw;o.w=(Math.random()<.5?-1:1)*(4+6*k);o.n=0;o.m.visible=true;o.m.rotation.set(0,P.yaw,0);sfx('hp_toss')}
// how far the left arm has left its rest: 0..1, and whether it is still in the bag
const hpArm=()=>HPK.a<0?0:HPK.a<.12?HPK.a/.12:HPK.a<.42?1:Math.max(0,1-(HPK.a-.42)/.22);
function hpHand(out){const a=HPK.a,s=clamp((a-.17)/.14,0,1),k=s*s*(3-2*s);return out.set(-.06-.80*k,.34+.42*k-.22*Math.sin(k*Math.PI),-.70-.34*k-.10*Math.sin(k*Math.PI))}
function hpUpdate(dt){if(!hpOn())return;const c0=HPK.cdT;HPK.cdT=Math.max(0,HPK.cdT-dt);if(c0>0&&HPK.cdT<=0)sfx('hp_ready',0,0,.2);
 if(HPK.a>=0){HPK.a+=dt;TKH.hp.visible=HPK.a>.13&&!HPK.go;if(HPK.a>.29&&!HPK.go){hpThrow();HPK.go=true;TKH.hp.visible=false}if(HPK.a>.64||S.dead){HPK.a=-1;TKH.hp.visible=false}}
 for(const o of HPK.L){if(!o.on)continue;o.t+=dt;const p=o.m.position;
  if(!o.down){o.v.y-=17*dt;const nx=p.x+o.v.x*dt,nz_=p.z+o.v.z*dt;if(segHitsWall(p.x,p.y,p.z,nx,p.y,nz_)){o.v.x*=-.35;o.v.z*=-.35}else{p.x=nx;p.z=nz_}p.y+=o.v.y*dt;o.m.rotation.x+=o.w*dt;const g=pH(p.x,p.z)+.17;
   if(p.y<=g&&o.v.y<0){p.y=g;o.sv=-Math.min(9,-o.v.y*1.5);sfx('hp_land',0,0,.08);if(++o.n>1||-o.v.y<3){o.down=true;o.t=0;for(let i=0;i<4;i++)hpCross(p.x+(Math.random()-.5)*.5,p.y+.2,p.z+(Math.random()-.5)*.5,.05+Math.random()*.03,.8,false)}else{o.v.y*=-.36;o.v.x*=.5;o.v.z*=.5;o.w*=.5}}}
  else{o.m.rotation.x+=(Math.round(o.m.rotation.x/6.2832)*6.2832-.12-o.m.rotation.x)*Math.min(1,dt*12);p.y=pH(p.x,p.z)+.17+.02*Math.sin(o.t*3);if(Math.random()<dt*1.8)hpCross(p.x+(Math.random()-.5)*.5,p.y+.25,p.z+(Math.random()-.5)*.5,.035+Math.random()*.025,1.1,false)}
  o.sv+=(-260*o.sq-13*o.sv)*dt;o.sq=clamp(o.sq+o.sv*dt,-.4,.4);const S_=BTK.S*(o.down&&o.t>HPK.life-.4?Math.max(.01,(HPK.life-o.t)/.4):1);o.m.scale.set(S_*(1-o.sq*.5),S_*(1+o.sq),S_*(1-o.sq*.5));o.m.material.emissive.setRGB(.05,.06+.03*Math.sin(S.time*5),.05);
  o.ring.visible=o.down;if(o.down){const k=.80+.08*Math.sin(o.t*4);o.ring.position.set(p.x,pH(p.x,p.z)+.05,p.z);o.ring.scale.setScalar(k);o.ring.material.opacity=(o.t>HPK.life-4&&Math.sin(o.t*14)<0)?.12:.5}
  if((o.down||o.n>0)&&o.t<HPK.life)for(const w of HPK.who())if(w===P&&!S.dead&&S.hp<S.hpMax-1&&Math.hypot(w.x-p.x,w.z-p.z)<HPK.grab&&Math.abs((w.y||0)-p.y)<1.6){o.on=false;hpTake();break}
  if(!o.on||o.down&&o.t>=HPK.life||p.y<-30){o.on=false;o.m.visible=o.ring.visible=false}}
 if(HPK.left>0){if(S.dead)HPK.left=0;else{const h=Math.min(HPK.left,HPK.rate*dt);HPK.left-=h;S.hp=Math.min(S.hpMax,S.hp+h);if(Math.random()<dt*9){const a=Math.random()*6.28;hpCross(P.x+Math.cos(a)*.75,(P.y||0)+.4+Math.random()*.7,P.z+Math.sin(a)*.75,.05+Math.random()*.035,.8,true)}}}
 for(const o of HPK.X){if(!o.m.visible)continue;o.t+=dt;const k=o.t/o.L;if(k>=1){o.m.visible=false;continue}o.m.position.set(o.p.x,o.p.y+k*(o.f?1.1:.7),o.p.z);o.m.rotation.set(0,o.a+o.t*2.4,0);o.m.scale.setScalar(o.s*Math.min(1,k*6)*(1-k*k))}}
function hpTake(){HPK.took++;HPK.left=HPK.heal;HPK.rate=HPK.heal/HPK.over;sfx('hp_take');FLOATS.push({p:new THREE.Vector3(P.x,2.2+(P.y||0),P.z),s:'+'+HPK.heal+' HP',t:0});for(let i=0;i<6;i++){const a=i/6*6.28;hpCross(P.x+Math.cos(a)*.8,(P.y||0)+.5,P.z+Math.sin(a)*.8,.075,.9,true)}}
function hpReset(){if(!hpOn())return;HPK.cdT=0;HPK.a=-1;HPK.left=0;TKH.hp.visible=false;for(const o of HPK.L){o.on=false;o.m.visible=o.ring.visible=false}for(const o of HPK.X)o.m.visible=false}
{const d0=drawSinkHUD;drawSinkHUD=function(){d0();if(S.dead||!hpOn())return;const x=hx,u=VH/720,cx=VW/2-58*u,cy=VH-58*u,r=18*u,ok=HPK.cdT<=0,f=ok?1:1-HPK.cdT/HPK.cd;x.save();x.lineWidth=5*u;x.strokeStyle='rgba(0,0,0,.55)';x.beginPath();x.arc(cx,cy,r,0,6.283);x.stroke();x.strokeStyle=ok?'#8ff07a':'#7d8298';x.beginPath();x.arc(cx,cy,r,-1.5708,-1.5708+6.283*f);x.stroke();x.fillStyle=ok?'#8ff07a':'#aeb4cc';const a=9*u,b=3.2*u;x.fillRect(cx-a,cy-b,2*a,2*b);x.fillRect(cx-b,cy-a,2*b,2*a);x.font='700 '+11*u+'px sans-serif';x.textAlign='center';x.fillText(ok?'F':Math.ceil(HPK.cdT)+'',cx,cy+33*u);x.restore()}}
