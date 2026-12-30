
// ================= LIGHTS OUT ROUND. The haze closes in. All he can see far off is their eyes; the light is whatever he makes himself =================
const LO={on:false,k:0,first:7,every:4,force:false,t:0,fire:0,hope:0,safe:0,lit:0,see:12.5,kills0:0,spd:.88,N:64,W:16,w:[],g0:0,fk:0};
const loRound=n=>BLZ.on&&n>=LO.first&&(n-LO.first)%LO.every===0;
Object.assign(SFXG,{lo_on:1.5,lo_off:1.3,lo_push:.7});
SFX.lo_on=t=>{tn('ui',t,1.6,'sawtooth',180,24,.28,true);tn('ui',t,1.7,'sine',120,30,.6,true);nz('ui',t+.1,2.2,'lowpass',900,90,.8,.5,true);tn('ui',t+1.5,.12,'square',70,40,.3)};
SFX.lo_off=t=>{[0,4,7,12,16].forEach((n,i)=>{const f=262*Math.pow(2,n/12);tn('ui',t+i*.12,1.6,'sine',f,f,.14,true)});nz('ui',t,1.2,'bandpass',300,3200,1.1,.16,true)};
SFX.lo_push=t=>{tn('ui',t,.5,'sine',392,523,.12,true);nz('ui',t,.35,'bandpass',500,1500,1.2,.08,true)};
if(BLZ.on){// their eyes, seen straight through the haze (never through walls)
 const g=new THREE.BufferGeometry(),p=new Float32Array(LO.N*3),c=new Float32Array(LO.N*3);g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));
 const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.26,'rgba(255,255,255,.95)');q.addColorStop(.36,'rgba(255,255,255,.34)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);
 LO.eyes=new THREE.Points(g,new THREE.PointsMaterial({map:new THREE.CanvasTexture(cv),size:.36,vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));LO.eyes.material.fog=false;{const a=new THREE.BufferAttribute(new Float32Array(LO.N).fill(1),1);g.setAttribute('aS',a);LO.eyes.material.onBeforeCompile=s=>{s.vertexShader='attribute float aS;\n'+s.vertexShader.replace('gl_PointSize = size;','gl_PointSize = size * aS;')}}LO.eyes.frustumCulled=false;LO.eyes.raycast=()=>{};LO.eyes.visible=false;LO.eyes.renderOrder=6;scene.add(LO.eyes);
 // slow banks of haze that drift past him
 const c2=document.createElement('canvas');c2.width=c2.height=128;const y=c2.getContext('2d');for(let i=0;i<26;i++){const a=Math.random()*6.28,r=Math.random()*30,r2=16+Math.random()*24,X=64+Math.cos(a)*r,Y=64+Math.sin(a)*r*.6,G=y.createRadialGradient(X,Y,0,X,Y,r2);G.addColorStop(0,'rgba(255,255,255,.10)');G.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=G;y.fillRect(0,0,128,128)}
 const tx=new THREE.CanvasTexture(c2);for(let i=0;i<LO.W;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,color:0x6a6f86,transparent:true,opacity:0,depthWrite:false,fog:false}));s.visible=false;s.raycast=()=>{};s.renderOrder=4;scene.add(s);LO.w.push({s,x:(Math.random()-.5)*26,z:(Math.random()-.5)*26,y:.5+Math.random()*2,v:.25+Math.random()*.45,a:.5+Math.random()*.5,r:Math.random()*6,z0:5+Math.random()*4});for(const w of LO.w)w.y=w.z0*.75*.47+Math.random()*.7}
 LO.pl=new THREE.PointLight(0xffd9a0,0,15,1.6);scene.add(LO.pl)}
function loStart(){if(LO.on||!BLZ.on)return;LO.on=true;LO.t=0;LO.fire=0;LO.hope=0;LO.kills0=S.kills;EVT.toast=null;sfx('lo_on')}
function loEnd(q){if(!LO.on)return;LO.on=false;if(!q){sfx('lo_off');LO.endT=0}}
function loReset(){LO.on=false;if(LO.k>0){LO.k=0;loApply(0)}LO.fire=LO.hope=LO.safe=0;LO.kills0=0;LO.endT=99;homeReset()}
LO.ease=0;LO.easeM=11;LO.endT=99;const _loC=new THREE.Color(),_loF=new THREE.Color(),_loV=new THREE.Vector3(),_loH=new THREE.Color(0x15161e),_loW=new THREE.Color(0x5c4a3a);
function loApply(dt,t){const k=LO.k,L=LO.lit;
 // fog: base look (as the town sets it), pulled in to a few steps, pushed back out by light
 _loF.copy(WARM_FOG[0]).lerp(WARM_FOG[1],ZN.eff);if(k>0){const far=LO.see+LO.easeM*LO.ease+20*LO.fire+11*LO.hope+13*Math.max(LO.safe,.75*HOME.carry),near=-3.4+3*LO.ease+10*LO.fire+5*LO.hope+7*Math.max(LO.safe,.75*HOME.carry);_loC.copy(_loH).lerp(_loW,Math.min(1,.75*LO.fire+.16*LO.hope));scene.fog.color.copy(_loF).lerp(_loC,k);scene.fog.near+=(Math.min(near,scene.fog.near)-scene.fog.near)*k;scene.fog.far+=(Math.min(far,scene.fog.far)-scene.fog.far)*k}
 const dim=1-k*(.46-.30*LO.fire-.22*LO.hope-.25*Math.max(LO.safe,HOME.carry)-.14*LO.ease);HEMI.intensity=(.85+.2*ZN.eff)*Math.min(1,dim);moon.intensity=.9*Math.min(1,1-k*(.84-.30*LO.fire-.25*LO.hope-.3*LO.safe));if(LO.sky===undefined)LO.sky=SKY.bright;sU.uBright.value=SKY.bright*(1-.95*k*(1-.12*LO.fire));
 scene.background.setHex(0x0a0b14);if(k>0)scene.background.lerp(scene.fog.color,k);
 if(!k){scene.fog.color.copy(_loF);LO.eyes.visible=false;for(const w of LO.w)w.s.visible=false;LO.pl.intensity=0;if(AU.lp)AU.lp.frequency.value=20000}}
function loUpdate(dt,t){if(!BLZ.on)return;LO.endT+=dt;homeUpdate(dt,t);if(LO.on&&RND.phase==='fin')loEnd(true);LO.t+=dt;
 // two soft dips, then out
 let tg=LO.on?1:0;if(LO.on&&LO.t<1.5)tg=LO.t<.35?.45:LO.t<.75?.12:LO.t<1.05?.6:LO.t<1.5?.35:1;const was=LO.k;LO.k+=(tg-LO.k)*Math.min(1,dt*(LO.on?5:1.6));if(!LO.on&&LO.k<.006)LO.k=0;if(LO.k<=0){if(was>0)loApply(0,t);return}
 // light he makes: shots (quick to rise, slow to fade, so automatic fire is a steady glow and not a strobe) and kills
 const f=S.flashFire>.55&&!S.dead?1:0;LO.fk+=((f?.55+.45*Math.min(1,(S.w===1||S.w===7||S.w===9||S.w===13||S.w===16)?.45:1):0)-LO.fk)*Math.min(1,dt*(f?22:2.6));LO.fire=Math.min(1,LO.fk);
 if(S.kills>LO.kills0){const n=S.kills-LO.kills0;LO.kills0=S.kills;LO.hope=Math.min(1,LO.hope+.17*n);sfx('lo_push',0,0,.2)}LO.hope=Math.max(0,LO.hope-dt*.055*(1-.5*LO.ease));LO.ease+=(Math.pow(clamp(ZN.tot||0,0,1),.7)-LO.ease)*Math.min(1,dt*1.5);
 // lamps and houses he has given their color back hold the haze off
 let sf=0;for(const l of ZN.lall){const s=l.s||0;if(s<.5)continue;const d=Math.hypot(l.x-P.x,l.z-P.z);if(d<13)sf=Math.max(sf,s*(1-d/13))}LO.safe+=(Math.min(1,sf*1.6)-LO.safe)*Math.min(1,dt*2);LO.lit=Math.max(LO.fire,LO.hope,LO.safe,.7*HOME.carry);
 loApply(dt,t);const k=LO.k;
 LO.pl.position.set(P.x-Math.sin(P.yaw)*1.4+Math.cos(P.yaw)*.6,1.7+P.y,P.z-Math.cos(P.yaw)*1.4-Math.sin(P.yaw)*.6);LO.pl.intensity=k*(.35+2.1*LO.fire+.5*LO.hope+1.1*HOME.carry);
 if(AU.lp){const q=1300*Math.pow(14,Math.min(1,LO.fire*.75+LO.hope*.5+LO.safe*.5));AU.lp.frequency.value=20000+(Math.min(20000,q)-20000)*k}
 // eyes
 const pa=LO.eyes.geometry.attributes.position,ca=LO.eyes.geometry.attributes.color,sa=LO.eyes.geometry.attributes.aS;let n=0;for(const o of ZS){if(o.dead||o.gone||o.sp&&o.sp.k||n>LO.N-2)continue;o.bl=(o.bl===undefined?Math.random()*4:o.bl)-dt;if(o.bl<-.13)o.bl=1.6+Math.random()*4;const br=o.bl<0?.05:1,E=o.m&&o.m.eyes;const put=(v,r,g,b)=>{const d=v.distanceTo(cam.position);v.lerp(cam.position,Math.min(.5,.16/Math.max(.2,d)));const fd=clamp((d-3)/5,0,1)*br;sa.setX(n,clamp(.7+d*.085,.7,3.6)*(.6+.4*br));pa.setXYZ(n,v.x,v.y,v.z);ca.setXYZ(n,r*fd,g*fd,b*fd);n++};
  const pd=o.paint?[.35,.45,1]:o.run?[1,.62,.20]:[1,.90,.36];
  if(E&&E.eyeL&&E.eyeL.parent&&o.m.hp.head>0){E.eyeL.getWorldPosition(_loV);put(_loV,...pd);E.eyeR.getWorldPosition(_loV);put(_loV,...pd)}else if(o.fl){_loV.set(o.x,o.cy||2.4,o.z);put(_loV,.8,.55,1)}else{_loV.set(o.x,(o.hbY||1.2)+.3,o.z);put(_loV,pd[0]*.6,pd[1]*.6,pd[2]*.6)}}
 for(let i=n;i<LO.N;i++)pa.setXYZ(i,0,-50,0);pa.needsUpdate=ca.needsUpdate=sa.needsUpdate=true;LO.eyes.visible=true;LO.eyes.material.opacity=k;
 // haze banks
 for(const w of LO.w){w.x+=w.v*dt;w.z+=w.v*.35*dt;let x=w.x-P.x,z=w.z-P.z;x=((x+13)%26+26)%26-13;z=((z+13)%26+26)%26-13;w.x=x+P.x;w.z=z+P.z;const d=Math.hypot(w.x-cam.position.x,w.z-cam.position.z),e=Math.min(1,(13-Math.max(Math.abs(x),Math.abs(z)))/4)*clamp((d-3)/3.5,0,1);w.s.visible=e>.01;w.s.position.set(w.x,tH(w.x,w.z)+w.y,w.z);w.s.scale.set(w.z0*1.6,w.z0*.75,1);w.s.material.rotation=.1*Math.sin(t*.1+w.r);w.s.material.opacity=k*e*w.a*.55*(1-.65*LO.lit)}}

// Colin's line. It comes up small and slow once it is already dark, and nothing else is on screen with it
LO.line="It\u2019s happening again";
LO.line2="Clear\u2026 for now";
{const d0=drawSinkHUD;drawSinkHUD=function(){d0();if(!BLZ.on||S.dead||EVT.toast)return;const up=!LO.on&&LO.endT<6,s=LO.on?LO.line:LO.line2,a=LO.on?clamp((LO.t-1.7)/1.4,0,1)*clamp((6.6-LO.t)/1.6,0,1):up?clamp((LO.endT-.5)/1.0,0,1)*clamp((4.6-LO.endT)/1.2,0,1):0;if(a<=0)return;const x=hx,u=VH/720;x.save();x.globalAlpha=a*.92;x.font='italic 400 '+30*u+'px Georgia, "Times New Roman", serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=10*u;x.fillStyle=up?'#fff3d6':'#d9dbe6';x.fillText(s,VW/2,VH*.335);x.restore()}}
