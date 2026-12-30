
// ================= GOING BACK TO THE COLOR. Every restored house plays its own part on top of the song, touching its lamp lends him some light, and each house brought back makes the haze a little weaker =================
const HOME={v:[],out:null,n:7,rng:15,rngHaze:30,vol:1.5,near:null,carry:0,dur:24,touch:3.3,was:false,takes:0,g:null,k:0};
Object.assign(SFXG,{hm_take:1.1});
SFX.hm_take=t=>{[0,7,12,19].forEach((n,i)=>{const f=440*Math.pow(2,n/12);tn('ui',t+i*.09,1.1,'sine',f,f,.16,true);tn('ui',t+i*.09,.5,'triangle',f*2,f*2,.035,true)})};
function homeInit(){const c=AU.ctx;if(!c||!AU.lim||HOME.out)return;HOME.out=c.createGain();HOME.out.gain.value=0;HOME.out.connect(AU.lim);
 for(let i=0;i<3;i++){const g=c.createGain();g.gain.value=0;const p=c.createStereoPanner?c.createStereoPanner():null;if(p){g.connect(p);p.connect(HOME.out)}else g.connect(HOME.out);HOME.v.push({g,p,h:null,k:0})}}
// a soft note: slow or quick attack, with a little of the octave in it
function hmN(c,t,d,type,n,o,g,dst,a,h){musTn(c,t,d,type,mf(n,o),mf(n,o),g,dst,a);if(h)musTn(c,t,d*.6,'sine',mf(n,o+12),mf(n,o+12),g*h,dst,a)}
const HMV=[
 // music box
 (c,t,s,b,D)=>{const C=CHORDS[b],p=[0,1,2,1,0,2,1,2];if(s%2===0)hmN(c,t,.7,'triangle',C[p[(s>>1)]],36,.23,D,.003,.35)},
 // electric piano, off the beat
 (c,t,s,b,D)=>{if(s===3||s===10)for(const n of CHORDS[b])hmN(c,t,1.1,'sine',n,24,.17,D,.008,.30)},
 // somebody whistling
 (c,t,s,b,D)=>{const M=[[0,12,.9],[6,15,.5],[10,14,.8]],N=[[0,10,1.2],[8,7,.7]],Q=b%2?N:M;for(const q of Q)if(q[0]===s){const f=mf(q[1],24),o=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.08);v.frequency.value=5.4;vg.gain.value=f*.007;v.connect(vg);vg.connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.07);g.gain.setValueAtTime(.13,t+q[2]*.6);g.gain.linearRampToValueAtTime(0,t+q[2]);o.connect(g);g.connect(D);o.start(t);v.start(t);o.stop(t+q[2]+.05);v.stop(t+q[2]+.05)}},
 // nylon guitar
 (c,t,s,b,D)=>{const C=CHORDS[b],p={0:C[0]-12,3:C[0],6:C[1],8:C[2],11:C[1],14:C[0]+12};if(p[s]!==undefined){hmN(c,t,.55,'triangle',p[s],24,.33,D,.003,.18);musNz(c,t,.018,'bandpass',2600,1.5,.05,D)}},
 // vibraphone
 (c,t,s,b,D)=>{const C=CHORDS[b];if(s===0||s===5||s===12){const n=C[(s===0?2:s===5?1:0)];hmN(c,t,1.8,'sine',n,36,.20,D,.004,.12);musTn(c,t,.05,'triangle',mf(n,48),mf(n,48),.04,D)}},
 // humming in the next room
 (c,t,s,b,D)=>{if(s===0)for(const[n,g]of[[CHORDS[b][0],.17],[CHORDS[b][2],.12],[CHORDS[b][1],.10]]){musTn(c,t,2.2,'sine',mf(n,24)*.997,mf(n,24),g,D,.45);musTn(c,t,2.2,'triangle',mf(n,24)*1.004,mf(n,24),g*.28,D,.5)}},
 // the upright piano, slowly
 (c,t,s,b,D)=>{const Q=[{0:15,8:14},{0:12,6:10,12:7},{0:10,8:14},{0:12,10:11}][b];if(Q[s]!==undefined){hmN(c,t,1.5,'triangle',Q[s],24,.22,D,.004,.25);musTn(c,t,1.4,'triangle',mf(Q[s],24)*1.003,mf(Q[s],24)*1.003,.10,D,.004)}}];
{const s0=musStep;musStep=function(c,t,st,b,i,L){s0(c,t,st,b,i,L);for(const v of HOME.v)if(v.h&&v.k>.02)HMV[v.h.hv](c,t,st,b,v.g)};
 const u0=musUpdate;musUpdate=function(dt){u0(dt);if(!BLZ.on||!MUS.nodes)return;homeInit();if(!HOME.out)return;const T=AU.ctx.currentTime;HOME.out.gain.setTargetAtTime(MUS.mute||FIN.hush>0||RND.phase==='fin'?0:MUS.vol*AU.vol.master*HOME.vol,T,.12);
  for(const v of HOME.v){v.g.gain.setTargetAtTime(v.k,T,.15);if(v.p&&v.h){const dx=v.h.x-P.x,dz=v.h.z-P.z,d=Math.hypot(dx,dz)||1;v.p.pan.setTargetAtTime(clamp((dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d,-1,1)*.75*Math.min(1,d/5),T,.1)}}}}
if(BLZ.on){ZN.hall.forEach((h,i)=>h.hv=i%HMV.length);
 const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,250,225,1)');q.addColorStop(.18,'rgba(255,222,140,.9)');q.addColorStop(.45,'rgba(255,170,70,.28)');q.addColorStop(1,'rgba(255,150,50,0)');x.fillStyle=q;x.fillRect(0,0,64,64);const tx=new THREE.CanvasTexture(cv);
 HOME.g=[0,1,2,3].map(i=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));s.visible=false;s.raycast=()=>{};s.renderOrder=7;s.position.set(0,-20,0);scene.add(s);return s})}
function homeUpdate(dt,t){if(!BLZ.on)return;
 // who is close enough to hear
 const R=HOME.rng+(HOME.rngHaze-HOME.rng)*LO.k,c=[];for(const h of ZN.hall){if((h.s||0)<.6)continue;const l=h.lamp||h,d=Math.min(Math.hypot(h.x-P.x,h.z-P.z),Math.hypot(l.x-P.x,l.z-P.z));if(d<R)c.push({h,d,k:(h.s-.5)*2*Math.pow(1-d/R,1.3)})}c.sort((a,b)=>b.k-a.k);const top=c.slice(0,3);HOME.near=c[0]?c[0].h:null;
 for(const v of HOME.v){const e=v.h&&top.find(q=>q.h===v.h);v.tg=e?e.k:0;if(e)e.used=true}for(const e of top)if(!e.used){const v=HOME.v.find(v=>!v.h||v.tg===0&&v.k<.03);if(v){v.h=e.h;v.tg=e.k}}
 for(const v of HOME.v){v.k+=((v.tg||0)-v.k)*Math.min(1,dt*1.8);if(v.k<.01&&!v.tg){v.k=0;v.h=null}}
 // lamp light he takes with him into the haze
 let at=null;if(LO.on&&!S.dead)for(const l of ZN.lall)if((l.s||0)>=.6&&Math.hypot(l.x-P.x,l.z-P.z)<HOME.touch){at=l;break}
 if(at){if(!HOME.was&&HOME.carry<.9){HOME.takes++;sfx('hm_take')}HOME.carry=Math.min(1,HOME.carry+dt*2.2);HOME.was=true;HOME.src=at}else{HOME.was=false;HOME.carry=Math.max(0,HOME.carry-dt/HOME.dur)}if(!LO.on)HOME.carry=Math.max(0,HOME.carry-dt*.8);
 const k=HOME.carry,sh=k>0&&LO.k>.02;HOME.g.forEach((s,i)=>{s.visible=sh;if(!sh){s.position.y=-20;return}const a=t*(1.1+.25*i)+i*2.1,r=i?.30+.09*i:0,rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),bx=P.x+rx*-.62+Math.sin(P.yaw)*.1,bz=P.z+rz*-.62+Math.cos(P.yaw)*.1,x=bx+Math.cos(a)*r,y=P.y+1.95+Math.sin(t*1.7+i)*.08+(i?Math.sin(a*1.3)*.25:0),z=bz+Math.sin(a)*r,f=Math.min(1,dt*(i?7:9));if(s.position.y<-10)s.position.set(HOME.src?HOME.src.x:x,3,HOME.src?HOME.src.z:z);s.position.x+=(x-s.position.x)*f;s.position.y+=(y-s.position.y)*f;s.position.z+=(z-s.position.z)*f;const q=(i?.16:.66)*(.45+.55*k)*(1+.06*Math.sin(t*6+i));s.scale.set(q,q,1);s.material.opacity=LO.k*Math.min(1,k*3)*(i?.9:.85)})}
function homeReset(){HOME.carry=0;HOME.was=false;for(const v of HOME.v){v.k=0;v.h=null}}
