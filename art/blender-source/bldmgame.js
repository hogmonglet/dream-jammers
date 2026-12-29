
// ================= BUBBLE DOME (the Tank's third ability). B: the pouch puffs up like a cheek and blows a bubble out through its zipper grin until it swallows him =================
const DOM={R:3.3,h:.85,dur:7,cd:45,cdT:0,on:false,held:false,t:0,r:0,c:new THREE.Vector3(),uses:0,pops:0,dent:[],di:0,sw:0,sv:0,want:0,wob:0,wv:0,reach:3.4,dmg:30,f:new THREE.Vector3(),m:null};
Object.assign(SFXG,{dm_in:1.3,dm_blow:1.5,dm_set:1.3,dm_paw:1.0,dm_warn:.8,dm_pop:1.6});
SFX.dm_in=t=>{nz('weapons',t,.34,'bandpass',380,1500,1.6,.5);tn('weapons',t,.34,'sine',120,240,.3)};
SFX.dm_blow=t=>{tn('weapons',t,.60,'sine',170,620,.45);tn('weapons',t+.02,.58,'triangle',340,1180,.10);nz('weapons',t,.58,'bandpass',500,1500,1.1,.5);for(let i=0;i<7;i++)tn('weapons',t+.06+i*.075,.05,'sine',480+i*70,640+i*90,.16)};
SFX.dm_set=t=>{tn('weapons',t,.35,'sine',420,300,.4,true);tn('weapons',t+.05,.4,'sine',640,520,.22,true)};
SFX.dm_paw=t=>tn('weapons',t,.12,'sine',R_(260,340),R_(170,210),.4);
SFX.dm_warn=t=>tn('weapons',t,.10,'sine',760,980,.3);
SFX.dm_pop=t=>{nz('weapons',t,.03,'highpass',2200,5000,.8,1.1);tn('weapons',t,.7,'sine',210,28,1.3,true);nz('weapons',t,.45,'lowpass',3000,150,.8,1,true);for(let i=0;i<9;i++)tn('weapons',t+.08+i*.04,.06,'sine',R_(700,1500),R_(240,420),.24)};
if(BLZ.on&&TKH){const mt=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{a:{value:1},t:{value:0},w:{value:.02},hot:{value:0},D:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector4(0,1,0,0))}},
 vertexShader:'uniform float t;uniform float w;uniform vec4 D[6];varying vec3 n;varying vec3 v;varying vec3 o;varying float de;void main(){vec3 p=normalize(position);o=p;float s=1.+w*(sin(p.y*6.+t*5.)*cos(p.x*5.-t*3.7)+.6*sin(p.z*7.+t*4.3));de=0.;for(int i=0;i<6;i++){float k=D[i].w*exp(-pow(acos(clamp(dot(p,D[i].xyz),-1.,1.))/.20,2.));s-=k;de+=abs(k);}vec4 q=modelViewMatrix*vec4(p*s,1.);n=normalize(normalMatrix*p);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
 fragmentShader:'uniform float a;uniform float t;uniform float hot;varying vec3 n;varying vec3 v;varying vec3 o;varying float de;void main(){vec3 m=normalize(n);float f=1.-abs(dot(m,normalize(v)));float sw=sin(o.y*9.+2.2*sin(o.x*4.+t*.7)+1.7*sin(o.z*5.-t*.5)+t*.6);vec3 c=mix(vec3(1.,.62,.90),vec3(.55,1.,.92),.5+.5*sw);c=mix(c,vec3(.70,.88,1.),.35);float rim=smoothstep(.45,.96,f);float band=smoothstep(.55,.95,sw)*.16+.035;float al=mix(band,.70,rim*rim);if(gl_FrontFacing){float r=length(m.xy);float g=atan(m.y,m.x);float ar=smoothstep(.62,.64,r)*(1.-smoothstep(.75,.77,r));float w=ar*max(1.-smoothstep(.45,.50,abs(g-2.35)),.8*(1.-smoothstep(.22,.27,abs(g+.75))));al=mix(al,.70,w);c=mix(c,vec3(1.),w);}float d=smoothstep(.02,.10,de);al+=d*.30;c=mix(c,vec3(1.),d*.5);c=mix(c,vec3(1.,.55,.80),hot*.6);al+=hot*.12;gl_FragColor=vec4(c,al*a);}'});
 const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,5),mt);m.visible=false;m.frustumCulled=false;m.raycast=()=>{};m.renderOrder=3;scene.add(m);DOM.m=m;
 const rg=new THREE.RingGeometry(.965,1,64);rg.rotateX(-Math.PI/2);const r=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xbfeaff,transparent:true,opacity:.6,depthWrite:false}));r.visible=false;r.raycast=()=>{};scene.add(r);DOM.ring=r;for(let i=0;i<6;i++)DOM.dent.push({k:0,v:0,w:0,u:mt.uniforms.D.value[i]})}
function dmTry(){if(!BLZ.on||!TKH)return false;if(DOM.cdT>0||DOM.on){sfx('boxDeny',0,0,.3);return false}if(!tossTry('dome'))return false;DOM.cdT=DOM.cd;DOM.uses++;DOM.go=0;sfx('dm_in');return true}
// ---- the pose: hand up high while the pouch fills, then he leans his weight on top of it and squeezes the bubble out in two big pushes
const dmPush=a=>Math.max(.72*poB(.38,.56,.60,.70,a),.30*poB(.62,.70,.72,.80,a),1*poB(.68,.92,1.08,1.24,a));
const dmGrow=a=>.40*poS(.38,.58,a)+.60*poS(.69,1.02,a);
function domePose(a,o){const up=poB(0,.24,.30,.40,a),p=dmPush(a),tw=poB(0,.24,1.02,1.30,a);o.cr+=-.06*up+.20*p;o.x+=.20*up-.34*p;o.y+=-.50*tw;o.z+=-.10*up+.12*p;o.hx+=.16*up-.18*p;o.hy+=.26*tw;o.sh+=.07*up-.03*p;o.br+=.05*up;o.lu=Math.max(o.lu,.6*tw);o.lid=.75*p;
 o.la=poB(0,.14,1.12,1.30,a);o.lx=-.42;o.ly=1.05;o.lz=-.55;o.pr=poB(.24,.38,1.12,1.28,a);o.eo=o.pr}
// the palm rides on top of the pouch, wherever the squeeze has got it to
function dmPalm(out){const h=-.055+.46*(1-poS(.26,.38,TOSS.a))*(TOSS.a<.5?1:0);TKH.bag.updateWorldMatrix(true,false);TKH.bag.localToWorld(out.set(-.20,.285,-.40));out.y+=h+.05;return out}
const _pm=new THREE.Matrix4().makeBasis(new THREE.Vector3(0,0,1),new THREE.Vector3(-1,0,0),new THREE.Vector3(0,-1,0)),_pq=new THREE.Quaternion().setFromRotationMatrix(_pm),_pc=new THREE.Quaternion(),_pd=new THREE.Quaternion();
function tkPalmTurn(hd,w){CH.sp1.getWorldQuaternion(_pc).multiply(_pq);hd.parent.getWorldQuaternion(_pd).invert().multiply(_pc);hd.quaternion.slerp(_pd,w)}
const _dm=new THREE.Vector3(),_dc=new THREE.Vector3();
function dmMouth(out){TKH.bag.updateWorldMatrix(true,false);return TKH.bag.localToWorld(out.set(0,.235,-.585))}
function launch(o,dx,dz,dist,up){if(o.fl||o.pt||o.sp&&o.sp.k||o.vk==='rooted'){knock(o,new THREE.Vector3(dx,0,dz),dist*(o.pt?2:5));return}const v=dist*2.6;o.kx=dx*v;o.kz=dz*v;o.fvy=up;o.fy=Math.max(o.fy||0,.02);o.ftw=(Math.random()<.5?-1:1)*(1+Math.random());o.wind=0;o.rw=0;o.m.cancelAttack&&o.m.cancelAttack();o.cool=Math.max(o.cool,1.4)}
function airUpdate(dt){for(const o of ZS){if(!(o.fy>0))continue;o.fvy-=17*dt;o.fy+=o.fvy*dt;const G=o.m.group;if(o.gone){o.fy=0;continue}if(o.fy<=0){o.fy=0;G.rotation.x=0;if(!o.dead){sfx('thud',.5,0,.05);o.pinT=Math.max(o.pinT||0,.35)}}else if(!o.dead)G.rotation.x=-.9*Math.sin(Math.min(1,o.fy/1.2)*1.57);G.position.y=tH(o.x,o.z)+o.fy}}
function dmPop(quiet){if(!DOM.on)return;DOM.on=DOM.held=false;DOM.m.visible=DOM.ring.visible=false;const c=DOM.c,R=DOM.r;if(quiet)return;DOM.pops++;sfx('dm_pop');P.shake=Math.min(1,P.shake+.6*GT.shake);
 for(const o of ZS.slice()){if(o.dead||o.gone)continue;const dx=o.x-c.x,dz=o.z-c.z,d=Math.hypot(dx,dz)||.01;if(d>R+DOM.reach)continue;const f=1-.55*Math.max(0,d-R)/DOM.reach,dir=new THREE.Vector3(dx/d,0,dz/d);o.m.group.updateMatrixWorld(true);o.m.damage('torso',DOM.dmg*f*melR()*GT.dmgMul*OC.dmg(),new THREE.Vector3(o.x,o.cy||1.1,o.z),dir,{carve:true,kind:'bullet',weapon:'melee'});if(!o.dead)launch(o,dir.x,dir.z,6.2*f,6.6*f+1)}
 for(let i=0;i<70;i++){const a=Math.random()*6.28,e=Math.random()*1.15-.15,q=Math.sqrt(Math.max(0,1-e*e)),s=3+Math.random()*3;flk(c.x+Math.cos(a)*q*R,Math.max(tH(c.x,c.z)+.05,c.y+e*R),c.z+Math.sin(a)*q*R,Math.cos(a)*q*s,e*s+1.5,Math.sin(a)*q*s,[0xe6f6ff,0x9fd8ff,0xffb4ea,0xa8ffe6][i%4],.04+Math.random()*.05,.7,0)}
 {const q=SLP.R[SLP.ri=((SLP.ri||0)+1)%2];q.t=.06;q.m.position.copy(c);q.m.visible=true}}
function dmDent(x,y,z,k){const e=DOM.dent[DOM.di=(DOM.di+1)%6];_dm.set(x-DOM.c.x,y-DOM.c.y,z-DOM.c.z).normalize();e.u.set(_dm.x,_dm.y,_dm.z,0);e.v=k}
const dmIn=(x,z,y)=>DOM.on&&Math.hypot(x-DOM.c.x,z-DOM.c.z,((y===undefined?DOM.c.y:y)-DOM.c.y))<DOM.r;
function dmUpdate(dt){airUpdate(dt);if(!BLZ.on||!TKH)return;const c0=DOM.cdT;DOM.cdT=Math.max(0,DOM.cdT-dt);if(c0>0&&DOM.cdT<=0)sfx('hp_ready',0,0,.2);
 // the pouch: swells, empties into the bubble, springs back
 let want=0;TKH.press=0;if(TOSS.a>=0&&TOSS.k==='dome'){const a=TOSS.a;want=a<.38?.46*poS(0,.34,a):.46-.60*dmGrow(a);TKH.press=dmPush(a);if(DOM.go===0&&a>.38){DOM.go=1;DOM.on=true;DOM.held=true;DOM.t=0;DOM.r=.05;DOM.sv-=3;DOM.m.visible=true;DOM.wv=1.2;sfx('dm_blow');TKH.bw+=2}}
 DOM.sv+=((want-DOM.sw)*300-DOM.sv*15)*Math.min(dt,.04);DOM.sw+=DOM.sv*Math.min(dt,.04);TKH.swell=clamp(DOM.sw,-.3,.65);
 if(!DOM.on)return;if(S.dead){dmPop();return}
 const u=DOM.m.material.uniforms;u.t.value+=dt;
 if(DOM.held){const k=TOSS.a<0?1:clamp((TOSS.a-.38)/.64,0,1),r=DOM.r=.06+(DOM.R-.06)*Math.pow(TOSS.a<0?1:dmGrow(TOSS.a),1.35);if(k>.46&&DOM.go===1){DOM.go=2;DOM.wv+=1.4;sfx('dm_blow');TKH.bw+=1.6}dmMouth(_dm);DOM.f.set(0,.25,-1).transformDirection(CH.chest.matrixWorld);                                // it hangs off the grin like bubblegum, then rolls back over him
  const w=poS(.60,1,k);_dc.copy(_dm).addScaledVector(DOM.f,r*.93);const gx=P.x,gz=P.z,gy=pH(gx,gz)+(P.y-P.gy)*.6+DOM.h;DOM.c.set(_dc.x+(gx-_dc.x)*w,_dc.y+(gy-_dc.y)*w,_dc.z+(gz-_dc.z)*w);
  if(k<.9&&Math.random()<dt*40)flk(_dm.x,_dm.y,_dm.z,DOM.f.x*2.5+(Math.random()-.5),DOM.f.y*2+(Math.random()-.5),DOM.f.z*2.5+(Math.random()-.5),[0xe6f6ff,0x9fd8ff,0xffb4ea][Math.floor(Math.random()*3)],.02,.35,0);
  if(k>=1){DOM.held=false;DOM.t=0;DOM.wv=2.6;sfx('dm_set');DOM.sv+=4;P.shake=Math.min(1,P.shake+.12*GT.shake)}}
 else{DOM.t+=dt;if(DOM.t>=DOM.dur){dmPop();return}}
 const left=DOM.held?9:DOM.dur-DOM.t,hot=left<1.3?.5+.5*Math.sin(DOM.t*26):0;if(left<1.3&&Math.floor(left*5)!==DOM.lw){DOM.lw=Math.floor(left*5);sfx('dm_warn');DOM.wv+=.8}
 DOM.wv+=(-150*DOM.wob-7*DOM.wv)*dt;DOM.wob+=DOM.wv*dt;u.w.value=.012+Math.min(.09,Math.abs(DOM.wob)*.6)+(DOM.held?.03:0);u.hot.value=hot;u.a.value=1;
 for(const e of DOM.dent){e.v+=(-190*e.w-9*e.v)*dt;e.w+=e.v*dt;e.u.w=clamp(e.w,-.10,.22)}
 const s=DOM.r*(1+(left<1.3?.02*Math.sin(DOM.t*40):0));DOM.m.position.copy(DOM.c);DOM.m.scale.set(s*(1+DOM.wob*.35),s*(1-DOM.wob*.5),s*(1+DOM.wob*.35));
 const g=pH(DOM.c.x,DOM.c.z),q=s*s-(DOM.c.y-g)*(DOM.c.y-g);DOM.ring.visible=q>.1&&DOM.r>1;if(DOM.ring.visible){DOM.ring.position.set(DOM.c.x,g+.05,DOM.c.z);DOM.ring.scale.setScalar(Math.sqrt(q));DOM.ring.material.opacity=.45+.3*hot}
 if(DOM.r<.9)return;
 // inside it nothing touches him; outside it nothing gets in
 if(dmIn(P.x,P.z,(P.y||0)+.9))M.iT=Math.max(M.iT,.07);
 for(const o of ZS){if(o.dead||o.gone||o.sp&&o.sp.k||o.fy>.1)continue;const y=o.fl?(o.cy||2.5):.9+tH(o.x,o.z),vy=y-DOM.c.y,rr=DOM.r*DOM.r-vy*vy;if(rr<=0)continue;const lim=Math.sqrt(rr)+(o.pt?.55:.34);let dx=o.x-DOM.c.x,dz=o.z-DOM.c.z,d=Math.hypot(dx,dz);if(d>=lim)continue;if(d<.05){dx=1;dz=0;d=1}dx/=d;dz/=d;
  const mv=Math.min(lim-d,dt*14);o.x+=dx*mv;o.z+=dz*mv;if(!dmIn(P.x,P.z)){const s_=((P.x-DOM.c.x)*-dz+(P.z-DOM.c.z)*dx)>0?1:-1;o.x+=-dz*s_*1.3*dt;o.z+=dx*s_*1.3*dt}                              // he walked out: they slide round it
  o.m.group.position.x=o.x;o.m.group.position.z=o.z;if(o.fl||o.vk==='rooted')continue;
  o.dmT=(o.dmT===undefined?Math.random()*.6:o.dmT)-dt;if(o.dmT<=0&&!DOM.held){o.dmT=1+Math.random()*.9;o.wind=0;o.cool=Math.max(o.cool,.5);o.m.startAttack&&o.m.startAttack();dmDent(o.x,y+.35,o.z,o.pt?6:3.4);DOM.wv+=o.pt?1.2:.35;sfx('dm_paw',0,0,.09)}}
 for(const b of BOLTS){const p=b.g.position,d=p.distanceTo(DOM.c);if(d<DOM.r+.1&&b.life<4){b.life=9;dmDent(p.x,p.y,p.z,4.5);DOM.wv+=.6;for(let i=0;i<6;i++)flk(p.x,p.y,p.z,(Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3,0x9fd8ff,.03,.4,0)}}}
function dmReset(){DOM.cdT=0;DOM.on=DOM.held=false;DOM.sw=DOM.sv=0;if(TKH)TKH.swell=0;if(DOM.m)DOM.m.visible=DOM.ring.visible=false;for(const o of ZS)o.fy=0}
{const d0=drawSinkHUD;drawSinkHUD=function(){d0();if(S.dead||!DOM.m)return;const x=hx,u=VH/720,cx=VW/2-158*u,cy=VH-58*u,r=18*u,act=DOM.on&&!DOM.held,ok=DOM.cdT<=0,f=act?1-DOM.t/DOM.dur:ok?1:1-DOM.cdT/DOM.cd,c=act||ok?'#9fe4ff':'#aeb4cc';x.save();x.lineWidth=5*u;x.strokeStyle='rgba(0,0,0,.55)';x.beginPath();x.arc(cx,cy,r,0,6.283);x.stroke();x.strokeStyle=act?'#ffb4ea':ok?'#9fe4ff':'#7d8298';x.beginPath();x.arc(cx,cy,r,-1.5708,-1.5708+6.283*f);x.stroke();x.strokeStyle=c;x.lineWidth=2.4*u;x.beginPath();x.arc(cx,cy,8.6*u,0,6.283);x.stroke();x.lineWidth=2*u;x.beginPath();x.arc(cx,cy,5.2*u,3.4,4.5);x.stroke();x.fillStyle=c;x.font='700 '+11*u+'px sans-serif';x.textAlign='center';x.fillText(act?Math.ceil(DOM.dur-DOM.t)+'':ok?'B':Math.ceil(DOM.cdT)+'',cx,cy+33*u);x.restore()}}
