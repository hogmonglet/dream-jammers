
// ================= THE BUBBLE SLAP in play (the Tank's melee). Rules live here, looks in slMake =================
// Every punch that lands pops one bubble. With all three popped the next punch that lands is the blast; then they refill one by one.
const SLP={wind:.09,dur:.44,pend:-1,rad:5.2,push:30,bdmg:2.2,wait:.9,step:.9,pops:0,blasts:0,rf:-1,R:[],big:false,fy:0,tx:.66,tz:-1.24};
const slOn=()=>!!(BLZ.on&&TKH);
Object.assign(SFXG,{sl_pop:2.2,sl_ready:1.3,sl_blast:1.5,sl_fill:.9,sl_hit:1.6,sl_swing:5});
SFX.sl_swing=t=>nz('weapons',t,.16,'bandpass',420,1300,1.3,.32);
SFX.sl_pop=t=>{const p=R_(.9,1.15);nz('weapons',t,.014,'highpass',2600,5200,.8,1);tn('weapons',t,.06,'sine',900*p,210,.8);tn('weapons',t+.004,.03,'triangle',1800*p,700,.3)};
SFX.sl_hit=t=>{tn('weapons',t,.13,'sine',170,52,1);nz('weapons',t,.05,'lowpass',1500,300,1,.7);tn('weapons',t,.22,'triangle',1240,1180,.10,true)};
SFX.sl_ready=t=>{[784,1047,1319].forEach((f,i)=>tn('ui',t+i*.06,.22,'sine',f,f*1.01,.24,true))};
SFX.sl_fill=t=>tn('weapons',t,.20,'sine',R_(260,300),R_(620,760),.35);
SFX.sl_blast=t=>{tn('weapons',t,.55,'sine',190,30,1.2,true);nz('weapons',t,.32,'lowpass',2600,160,.8,1,true);nz('weapons',t,.02,'highpass',2400,5000,.8,1);tn('weapons',t,.16,'triangle',1100,160,.5);for(let i=0;i<5;i++)tn('weapons',t+.10+i*.045,.05,'sine',R_(700,1300),R_(240,380),.28)};
const slB=()=>TKH.sl.B;
function slPop(i){const b=slB()[i];b.to=0;b.f=0;SLP.pops++;b.s.getWorldPosition(_b1);sfx('sl_pop');for(let k=0;k<9;k++){const a=Math.random()*6.28,e=Math.random()*2-1,q=Math.sqrt(1-e*e),v=1.6+Math.random()*1.6;flk(_b1.x,_b1.y,_b1.z,Math.cos(a)*q*v,e*v+1,Math.sin(a)*q*v,[0xe6f6ff,0x9fd8ff,0xffb4ea][k%3],.014+Math.random()*.014,.36,0)}TKH.sl.jig(7)}
// the shockwave is one giant bubble that swells and bursts
{const g=new THREE.SphereGeometry(1,28,18);for(let i=0;i<2;i++){const m=new THREE.Mesh(g,slFilm(1));m.visible=false;m.raycast=()=>{};m.frustumCulled=false;scene.add(m);SLP.R.push({m,t:9})}}
function slBlast(){SLP.blasts++;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),x=P.x+fx*1.3,z=P.z+fz*1.3,y=(P.y||0)+1.15;let n=0;
 for(const o of ZS.slice()){if(o.dead||o.gone)continue;const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz)||.01;if(d>SLP.rad||(dx*fx+dz*fz)/d<-.35&&d>2.2)continue;const f=1-.45*d/SLP.rad,dir=new THREE.Vector3(dx/d*.8+fx*.35,0,dz/d*.8+fz*.35).normalize();o.m.group.updateMatrixWorld(true);
  o.m.damage('torso',MEL.dmg*SLP.bdmg*f*melR()*GT.dmgMul*OC.dmg(),new THREE.Vector3(o.x,o.cy||1.1,o.z),dir,{carve:true,kind:'bullet',weapon:'shotgun'});if(!o.dead){if(typeof launch==='function'&&!o.pt&&!o.fl)launch(o,dir.x,dir.z,4.6*f,4.6*f+.6);else knock(o,dir,SLP.push*f*(o.pt?.3:1));o.cool=Math.max(o.cool,1.6);o.wind=0;o.m.cancelAttack&&o.m.cancelAttack()}n++;money(10,new THREE.Vector3(o.x,1.8,o.z))}
 tgtNear(x,y,z,SLP.rad*.6,MEL.dmg*SLP.bdmg*melR()*OC.dmg());
 const R=SLP.R[SLP.ri=((SLP.ri||0)+1)%2];R.t=0;R.m.position.set(x,y,z);R.m.visible=true;P.shake=Math.min(1,P.shake+.55*GT.shake);sfx('sl_blast');SLP.rf=SLP.wait;return n}
function slLand(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),B=slB(),full=B.every(b=>b.to===0),near=ZS.some(o=>{if(o.dead||o.gone)return false;const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz);return d<MEL.range+.5&&(dx*fx+dz*fz)/(d||1)>.4});
 if(full&&SLP.rf<0&&near){slBlast();return}
 const c=P.mCd,m=P.mT,h=()=>ZS.reduce((a,o)=>a+(o.mh||0),0),h0=h();P.mCd=0;slBase();P.mCd=c;P.mT=m;if(h()>h0){sfx('sl_hit',0,0,.03);const i=[1,0,2].find(i=>B[i].to===1&&B[i].f>.9);ultCharge(1);if(i!==undefined){slPop(i);if(B.every(b=>b.to===0)&&SLP.rf<0)sfx('sl_ready',0,0,.12)}else TKH.sl.jig(5)}}
const slBase=meleeAttack;
if(BLZ.on)meleeAttack=function(){if(!slOn())return slBase();if(S.dead||P.mCd>0)return;P.mCd=MEL.cd;P.mT=SLP.dur;SLP.pend=SLP.wind;SLP.big=slB().every(b=>b.to===0)&&SLP.rf<0;TKH.sl.fist=1.15;sfx('sl_swing')};
// 0 rest, -1 wound up, 1 fully thrown
function slCurve(){if(!slOn()||!(P.mT>0))return 0;const t=SLP.dur-P.mT,s=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};return t<.07?-s(t/.07):t<.13?-1+2*s((t-.07)/.06):t<.21?1:1-s((t-.21)/.23)}
function slUpdate(dt){if(!slOn())return;if(SLP.pend>=0){SLP.pend-=dt;if(SLP.pend<0&&!S.dead)slLand()}
 if(SLP.rf>=0){SLP.rf-=dt;if(SLP.rf<0){const b=[1,0,2].map(i=>slB()[i]).find(b=>b.to===0);if(b){b.to=1;sfx('sl_fill');if(slB().some(b=>b.to===0))SLP.rf=SLP.step}}}
 for(const R of SLP.R)if(R.m.visible){R.t+=dt;const k=R.t/.30;if(k>=1){R.m.visible=false;const p=R.m.position;for(let i=0;i<26;i++){const a=Math.random()*6.28,e=Math.random()*1.3-.3,q=Math.sqrt(Math.max(0,1-e*e)),r=2.9;flk(p.x+Math.cos(a)*q*r,Math.max(.1,p.y+e*r),p.z+Math.sin(a)*q*r,Math.cos(a)*q*3,e*3+1,Math.sin(a)*q*3,[0xe6f6ff,0x9fd8ff,0xffb4ea][i%3],.035+Math.random()*.04,.5,0)}continue}const s=.3+2.7*(1-Math.pow(1-k,3));R.m.scale.set(s,s*.8,s);R.m.material.uniforms.a.value=1-k*k*.7}}
function slReset(){if(!slOn())return;for(const b of slB())b.f=b.to=1;SLP.pend=SLP.rf=-1;TKH.sl.fist=0;for(const R of SLP.R)R.m.visible=false}
