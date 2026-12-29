const BCU={d:null,cache:null,scale:.95,Y:.027,Z:-.2,COL:[[0xffd22e,0xc98420,0xfff3b0],[0x2f7fe0,0x1f4796,0x86c6ff],[0xe5323f,0x981c3a,0xff8a84],[0x7b4bd0,0x4a2a86,0xb795f5],[0xff8a2e,0xb8501f,0xffc48a],[0x1fa56a,0x136049,0x84e6b4]]};
const cuS=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function cuGeo(){if(!BCU.cache){const mk=f=>[0xd2d6e0,0x8f93a6,0xf0f3f8, 0xb4b9c6,0x747890,0xd3d7e0, 0x858a9b,0x54586d,0xa9afbd, 0x4b4a5a,0x2e2d3b,0x67677a, 0x1d1c26,0x16151d,0x1d1c26, 0x9c4a33,0x5d2632,0xc9704a, 0x22a06a,0x15614f,0x4fd294, 0xf0b83c,0xa8692c,0xffe58c, 0x4a3040,0x2b1c30,0x6d4858, 0xf0c98e,0xb07f5a,0xffe6b8, 0x39a0e6,0x2560a6,0x8ad2ff, 0xfff3d6,0xc7ab9c,0xffffff, 0xe5323f,0x9a1d3a,0xff6d6c, ...f].map(c=>new THREE.Color(c)),o={};for(const n in BCU.d.m)if(n!=='ball')o[n]=bspGeo(BCU.d.m[n],BCU.d.q,mk(BCU.COL[0]));o.balls=BCU.COL.map(f=>bspGeo(BCU.d.m.ball,BCU.d.q,mk(f)));BCU.cache=o}return BCU.cache}
function blCue(g,mz){const Q=cuGeo(),M=new THREE.MeshLambertMaterial({vertexColors:true}),r=new THREE.Group();r.scale.setScalar(BCU.scale);g.add(r);for(const n of['table','rack'])r.add(new THREE.Mesh(Q[n],M));
 const cue=new THREE.Mesh(Q.cue,M),sp=new THREE.Mesh(Q.spring,M);cue.position.y=BCU.Y;sp.position.set(0,BCU.Y,.193);r.add(cue,sp);if(mz)mz.position.set(0,BCU.Y*BCU.scale,-.52*BCU.scale);
 const h=.0433,SL=[[0,0],[h,.025],[h,-.025],[2*h,0],[2*h,.05],[2*h,-.05]],B=Q.balls.map((q,i)=>{const m=new THREE.Mesh(q,M);r.add(m);return{m,x:0,y:SL[i][0],z:SL[i][1],vy:0,vz:0,s:i,on:true,w:0}});
 const H={r,cue,sp,B,M,Q,hand:new THREE.Vector3(),jab:0,ev:[],lm:6,lr:0,ft:9,rz:0,rv:0,back:.085,shot:0,
  place(b){b.m.visible=b.on;b.m.position.set(b.x,BCU.Y+b.y,BCU.Z+b.z);b.m.rotation.set(b.w,0,0)},
  tick(dt,mag,add,kick,rel){H.ev.length=0;dt=Math.min(dt,.05);mag=Math.min(6,mag);const X=(p,q)=>cuS((rel-p)/(q-p)),S=p=>H.lr<p&&rel>=p;
   if(kick){H.ft=0;H.rv+=1.5;const b=B.find(b=>b.on&&b.s===0);if(b){b.on=false;H.shot=B.indexOf(b)}H.shift=true}else H.ft+=dt;
   for(let i=0,n=Math.ceil(dt/.005);i<n;i++){const e=dt/n;H.rv+=(-300*H.rz-20*H.rv)*e;H.rz+=H.rv*e}
   // released spring throws the cue through the ball, then it is drawn back until it clicks
   const f=H.ft;let u=f<.035?1-f/.035*1.35:f<.16?-.35:f<.62?-.35+1.35*cuS((f-.16)/.46):1;if(rel>0)u=1;if(!rel&&f>=.60&&f-dt<.60)H.ev.push('cock');H.back=.085*u;cue.position.z=H.back;sp.scale.z=(.148-H.back)/.148;
   if(H.shift&&(f>.44||rel>0)){H.shift=false;for(const b of B)if(b.on&&b.s>0)b.s--;if(mag>0)H.ev.push('drop')}
   if(rel>0){if(H.lr<=0){H.m0=B.filter(b=>b.on).length;H.add=Math.min(6-H.m0,add);H.k=0;[...B].filter(b=>b.on).sort((a,b)=>a.s-b.s).forEach((b,i)=>b.s=i)}
    for(let i=0;i<H.add;i++){const p=.36+.40*i/6;if(S(p)){const b=B.find(b=>!b.on);if(b){b.on=true;b.s=H.m0+i;b.x=-.11;b.y=SL[b.s][0]+.012;b.z=SL[b.s][1];H.ev.push('load')}}}
    H.jab=X(.24,.34)*(1-X(.84,.94));H.hand.set(-.13+.05*Math.max(0,Math.sin((rel-.33)/.40*6*6.283))*(rel>.33&&rel<.76?1:0),BCU.Y+.05,BCU.Z+.01)}
   else{H.jab=0;const on=B.filter(b=>b.on).sort((a,b)=>a.s-b.s);if(!H.shift&&on.length!==mag){while(on.length>mag)on.pop().on=false;while(on.length<mag){const b=B.find(b=>!b.on);b.on=true;b.s=on.length;b.x=0;b.y=SL[b.s][0];b.z=SL[b.s][1];on.push(b)}on.forEach((b,i)=>b.s=i)}}
   for(const b of B){if(b.on){const t=SL[b.s],n=Math.ceil(dt/.006);for(let i=0;i<n;i++){const e=dt/n;b.vy+=((t[0]-b.y)*620-b.vy*24)*e;b.vz+=((t[1]-b.z)*620-b.vz*24)*e;b.y+=b.vy*e;b.z+=b.vz*e;b.w+=b.vz*e/.025}b.x+=-b.x*Math.min(1,dt*16)}H.place(b)}
   H.lr=rel;H.lm=mag;r.position.z=H.rz*.9;r.rotation.x=H.rz*1.1}};H.tick(.001,6,0,false,0);g.userData.cue=H;return H}
