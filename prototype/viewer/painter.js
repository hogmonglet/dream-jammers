const DRAIN_COL={};const PNT={scale:1.6,hpMul:7,speed:1.5,charge:5.2,buffR:8,buff:1,sprayCd:7,smack:48,stepShake:1,canHP:80,aggro:5.5,lossTrig:3,pCd:13,startRound:5,arc:2.3,
 splat:0,blobs:[],annT:0,loss:0,lossT:0,doneRound:0};
Object.assign(PALETTE,{cream:0xF2E3B6,creamD:0xD6C08A,tan:0x9C7C45,maskD:0x2b2b33,steel:0xA3A7B1,steelD:0x6b6f7b,pblue:0x2740ff,brown:0x7a4a2a,ink:0x202229,brass:0xC9A24A});
DRAIN_COL.painted=[.12,.26,1];DRAIN_COL.painter=[.45,.3,1];
function buildPainter(c){
 const {THREE,parts,chunksT,chunksH,M,ell,seg,tag,torso,head,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,shorts,group,gc,refs}=c;
 const KX=2.3,KZ=2.4,KY=1.35;
 const cylM=(part,key,r0,r1,h,x,y,z,rx,rz)=>{const m=tag(new THREE.Mesh(gc('PC'+r0+','+r1+','+h,()=>new THREE.CylinderGeometry(r0,r1,h,12)),M(key,part.name)),part.name);m.userData.key=key;m.position.set(x,y,z);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;part.add(m);return m};
 const discGeo=gc('PSPL',()=>new THREE.CircleGeometry(1,10));
 // ---- head: strip the zombie face, wear a gas mask under a tan hood
 for(const o of head.children.slice()){if(!o.isMesh)continue;const k=o.userData.key;if(k==='eye'||k==='tooth'||k==='hair'||o===c.mouth||o===c.lip)head.remove(o)}
 for(const ch of chunksH){ch.body.material=M('tan','head');ch.body.userData.key='tan'}
 ell(head,.13,1.08,1.15,.62,'maskD',0,.2,.095);
 const eyeA=ell(head,.032,2.1,.6,.5,'eye',-.062,.235,.168);eyeA.rotation.z=-.45;
 const eyeB=ell(head,.032,2.1,.6,.5,'eye',.062,.235,.168);eyeB.rotation.z=.45;
 ell(head,.062,1,1.2,.9,'steel',0,.1,.19);ell(head,.022,1,1.4,.6,'ink',0,.1,.245);ell(head,.011,1,1.7,1,'eye',0,.1,.262);
 for(const s of[-1,1]){ell(head,.05,1,1,.95,'steel',s*.125,.1,.15);ell(head,.027,.9,.9,.9,'steelD',s*.125,.1,.2);ell(head,.012,1,1,1,'ink',s*.125,.1,.225)}
 {const st=tag(new THREE.Mesh(gc('PSTRAP',()=>new THREE.TorusGeometry(.125,.013,6,18)),M('ink','head')),'head');st.userData.key='ink';st.rotation.x=Math.PI/2*.92;st.position.set(0,.3,0);head.add(st)}
 head.scale.setScalar(1.25);head.position.set(0,.5,.16);
 // ---- torso: bulky barrel under a cream smock. Chunk shells are the smock, so carves open up straight through it.
 const keep=new Set([head,upperArmL,upperArmR]);
 for(const o of torso.children.slice()){if(keep.has(o))continue;
  if(o.isMesh){if(o.quaternion.w<.999){torso.remove(o);continue}o.position.x*=KX;o.position.z*=KZ;o.scale.x*=KX;o.scale.z*=KZ;o.position.y*=KY;o.scale.y*=KY}
  else if(o.userData.isChunk){o.position.x*=KX;o.position.z*=KZ;o.scale.x=KX;o.scale.z=KZ;o.position.y*=KY;o.scale.y=KY}}
 let sd=7;const rr=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 for(const ch of chunksT){for(const o of ch.g.children.slice())if(o!==ch.body&&o!==ch.disc)ch.g.remove(o);
  ch.body.material=M('cream','torso');ch.body.userData.key='cream';
  if(ch.g.position.z>0&&rr()<.6){const b=ch.body.scale,px=(rr()-.5)*b.x*.9,py=(rr()-.5)*b.y*.8,s=.04+rr()*.05;
   const d=tag(new THREE.Mesh(discGeo,M('pblue','torso')),'torso');d.userData.key='pblue';d.userData.ch=ch;
   d.position.set(px,py,b.z*Math.sqrt(Math.max(.05,1-(px/b.x)**2-(py/b.y)**2))+.004);d.scale.set(s/KX,s*1.15,1);ch.g.add(d)}}
 ell(torso,.16,2.5,.95,1.8,'skin',0,.43,-.04);                                   // trapezius hump
 ell(torso,.2,KX*.95,.95,KZ*.8,'cream',0,-.13,.02);                              // smock belly
 for(const [x,y,s] of [[-.1,-.07,.07],[.12,-.15,.09],[.02,-.2,.05],[-.2,-.17,.045]]){const z=.02+.38*Math.sqrt(Math.max(.05,1-(x/.44)**2-((y+.13)/.19)**2))+.004;
  const d=tag(new THREE.Mesh(discGeo,M('pblue','torso')),'torso');d.userData.key='pblue';d.position.set(x,y,z);d.scale.set(s,s*1.25,1);torso.add(d)}
 {const belt=tag(new THREE.Mesh(gc('PBELT',()=>new THREE.TorusGeometry(.2,.03,6,28)),M('tan','torso')),'torso');belt.userData.key='tan';belt.rotation.x=Math.PI/2;belt.scale.set(2.0,1.75,1.6);belt.position.set(0,-.045,.03);torso.add(belt);
  const bk=tag(new THREE.Mesh(gc('PBK',()=>new THREE.BoxGeometry(.07,.05,.02)),M('brass','torso')),'torso');bk.userData.key='brass';bk.position.set(0,-.045,.39);torso.add(bk);
  cylM(torso,'steelD',.012,.012,.1,.43,-.07,.12,0,Math.PI/2);                                     // hook
  const bucket=cylM(torso,'steel',.1,.085,.17,.56,-.2,.14);cylM(torso,'pblue',.088,.088,.02,.56,-.12,.14);
  const hd=tag(new THREE.Mesh(gc('PBH',()=>new THREE.TorusGeometry(.09,.008,6,14,Math.PI)),M('steelD','torso')),'torso');hd.userData.key='steelD';hd.position.set(.56,-.12,.14);hd.rotation.z=0;torso.add(hd);}
 // ---- arms: thicken the meshes only (scaling the groups would shear the elbow bend)
 const thick=(part,k)=>{for(const o of part.children){if(!o.isMesh)continue;o.scale.x*=k;o.scale.z*=k}};
 for(const [up,fo] of[[upperArmL,forearmHandL],[upperArmR,forearmHandR]]){thick(up,3.7);thick(fo,2.6);
  up.position.x*=2.1;up.position.y=.44;up.position.z=-.01;
  const hand=fo.children.find(o=>o.userData&&o.userData.hand);hand.scale.setScalar(1.9);if(hand.userData.fingers)for(const fg of hand.userData.fingers)hand.remove(fg.f);ell(hand,.1,1.05,1.15,1.0,'skin',0,-.1,0).userData.part=fo.name;ell(hand,.05,1,1,1,'skin',0,-.05,.09);
  hand.traverse(o=>{if(o.isMesh&&o.geometry.type==='ConeGeometry'&&o.parent!==hand)o.parent.remove(o)});}
 ell(upperArmL,.12,1.2,1,1.2,'skin',0,0,0);ell(upperArmR,.12,1.2,1,1.2,'skin',0,0,0);
 // ---- legs and shorts
 const widen=(part,k)=>part.traverse(o=>{if(!o.isMesh)return;if(o.geometry.type==='CylinderGeometry'){o.scale.x*=k;o.scale.z*=k}else{o.scale.x*=k;if(o.scale.z<o.scale.x*1.6/k)o.scale.z*=k;o.position.x*=k}});
 widen(legL,1.7);widen(legR,1.7);legL.position.x=-.16;legR.position.x=.16;legL.scale.y=legR.scale.y=1.5;
 shorts.scale.set(1.8,1,2.0);
 // ---- spray can (left hand) and the big brush (right hand)
 {const hand=forearmHandL.children.find(o=>o.userData&&o.userData.hand),cg=new THREE.Group();cg.scale.setScalar(1/1.9);cg.position.set(0,-.05,.05);cg.rotation.x=0;hand.add(cg);
  const P_='forearmHandL',cm=(key,r0,r1,h,y)=>{const m=cylM(cg,key,r0,r1,h,0,y,0);m.userData.part=P_;return m};
  const body=cm('steel',.075,.075,.22,0),band=cm('pblue',.0765,.0765,.07,.02),dome=cm('steelD',.05,.075,.04,.13),cap=cm('steelD',.03,.03,.05,-.135);
  [body,band,dome,cap].forEach(m=>{m.userData.can=true});
  const noz=new THREE.Object3D();noz.position.set(0,-.18,0);cg.add(noz);refs.can=cg;refs.nozzle=noz;}
 {const hand=forearmHandR.children.find(o=>o.userData&&o.userData.hand),bg=new THREE.Group();bg.scale.setScalar(1/1.9);bg.position.set(0,-.06,.02);bg.rotation.x=-1.15;hand.add(bg);
  const P_='forearmHandR',cm=(key,r0,r1,h,y,x=0,z=0,rz=0)=>{const m=cylM(bg,key,r0,r1,h,x,y,z,0,rz);m.userData.part=P_;return m};
  cm('brown',.034,.034,.95,-.3);cm('steel',.055,.055,.09,.18);
  const br=ell(bg,.09,.7,2.2,.35,'pblue',0,.31,0);br.userData.part=P_;
  cm('steelD',.1,.1,.075,-.82,0,0,Math.PI/2);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,sp=tag(new THREE.Mesh(gc('PSP',()=>new THREE.ConeGeometry(.03,.1,6)),M('steel',P_)),P_);sp.userData.key='steel';sp.position.set(Math.cos(a)*.12,-.82+Math.sin(a)*.12,0);sp.rotation.z=a-Math.PI/2;bg.add(sp)}
  refs.brush=bg;}
 // shins/ankles ship untagged in the base zombie (unhittable); tag them to their leg so they count
 for(const lg of[legL,legR])lg.traverse(o=>{if(o.isMesh&&!o.userData.part&&o.userData.key==='skin'){o.material=o.material.clone();o.userData.part=lg.name}});
 group.scale.setScalar(PNT.scale);
}
Object.assign(PALETTE,{bark:0x7d6f64,barkD:0x574c48,barkL:0x958677,hollow:0x2a2226,vine:0x74836a,leaf:0x869a76,horn:0x7f9b78,gem:0xffd23a,gemL:0xfff2a8,tface:0xC993AB,tfaceD:0x9c6480});
var GEMW={mul:3,relT:1.2,hits:0};
function buildTendril(c){
 const {THREE,chunksT,chunksH,M,ell,seg,cone,tag,torso,head,hips,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,shorts,group,gc}=c;
 const add=(part,geo,key,x,y,z)=>{const m=tag(new THREE.Mesh(geo,M(key,part.name)),part.name);m.userData.key=key;m.position.set(x||0,y||0,z||0);part.add(m);return m};
 const V=(x,y,z)=>new THREE.Vector3(x,y,z),tubeG=(id,pts,r,s)=>gc('TD'+id,()=>{const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),s||12,1,5,false);const p=g.attributes.position,cv=new THREE.CatmullRomCurve3(pts),n=(s||12)+1;   // tapered tube
   for(let i=0;i<n;i++){const u=i/(n-1),q=cv.getPointAt(u),k=typeof r==='function'?r(u):r;for(let j=0;j<=5;j++){const a=i*6+j;p.setXYZ(a,q.x+(p.getX(a)-q.x)*k,q.y+(p.getY(a)-q.y)*k,q.z+(p.getZ(a)-q.z)*k)}}g.computeVertexNormals();return g});
 // ---- strip the zombie: face, hair, shorts, arm and leg flesh
 for(const o of head.children.slice())if(o.isMesh)head.remove(o);
 for(const o of shorts.children.slice())shorts.remove(o);
 for(const o of torso.children.slice())if(o.isMesh)torso.remove(o);
 for(const p of[upperArmL,upperArmR])for(const o of p.children.slice())if(o.isMesh)p.remove(o);
 for(const p of[forearmHandL,forearmHandR])for(const o of p.children.slice()){if(o.isMesh)p.remove(o);else if(o.userData.hand){for(const q of o.children.slice())o.remove(q);o.userData.fingers=[]}}
 for(const lg of[legL,legR]){for(const o of lg.children.slice())if(o.isMesh)lg.remove(o);const k=lg.userData.knee,a=lg.userData.ankle;for(const o of k.children.slice())if(o.isMesh)k.remove(o);for(const o of a.children.slice())a.remove(o)}
 // ---- torso chunks become slabs of bark (so carves, rail holes and chunk tear-out keep working)
 for(const ch of chunksT){const g=ch.g;for(const o of g.children.slice())if(o!==ch.body&&o!==ch.disc)g.remove(o);
  g.position.x*=1.45;g.position.z=g.position.z*1.5+.02;g.scale.set(1.45,1.22,1.6);ch.body.material=M('bark','torso');ch.body.userData.key='bark';ch.disc.material=M('hollow','torso');ch.disc.userData.key='hollow'}
 ell(torso,.13,1.2,1.5,.7,'hollow',0,.15,-.02);
 // ---- robe skirt: a flared bark bell from the waist to the ground, ridged, torn into roots at the hem
 const prof=[[.2,.36],[.255,.22],[.285,.1],[.305,-.02],[.335,-.14],[.37,-.23]].map(([r,y])=>new THREE.Vector2(r,y));
 const sk=add(shorts,gc('TDSK',()=>new THREE.LatheGeometry(prof,14)),'bark');sk.scale.z=.82;
 for(let i=0;i<14;i++){const a=i/14*6.283+.2,w=.98+.03*(i%3),pts=prof.map((p,j)=>V(Math.cos(a+Math.sin(j*1.3+i)*.05)*p.x*w,p.y,Math.sin(a+Math.sin(j*1.3+i)*.05)*p.x*w*.82));add(shorts,tubeG('SR'+i,pts,.013+.006*(i%2),7),i%2?'barkD':'barkL')}
 for(let i=0;i<9;i++){const a=i/9*6.283,r=.375,l=.05+(i*37%5)*.012;cone(shorts,[Math.cos(a)*r*.97,-.2,Math.sin(a)*r*.8],[Math.cos(a)*(r+.03),-.25-l*1.2,Math.sin(a)*(r+.03)*.82],.055,i%2?'bark':'barkD')}
 seg(torso,[0,.36,-.03],[0,.58,.05],.15,.12,'bark');
 // mantle: collar of bark over the shoulders joins robe and hood
 ell(torso,.2,1.42,.75,1.0,'bark',0,.34,-.02);
 for(let i=0;i<9;i++){const a=(i/8-.5)*2.6+Math.PI*1.5,pts=[V(Math.cos(a)*.14,.44,Math.sin(a)*.13),V(Math.cos(a)*.29,.3,Math.sin(a)*.2),V(Math.cos(a)*.28,.08,Math.sin(a)*.19),V(Math.cos(a)*.25,-.1,Math.sin(a)*.2)];add(torso,tubeG('MR'+i,pts,.016,8),i%2?'barkD':'barkL')}
 // ---- belly hollow + belly gem
 {const bz=.2;const h=ell(torso,.115,1,1.25,.35,'hollow',0,.1,bz);
  for(let k=0;k<2;k++){const r=add(torso,gc('TDHR'+k,()=>new THREE.TorusGeometry(.118+.022*k,.026-.006*k,6,16)),k?'barkL':'barkD',0,.1,bz+.03-.012*k);r.scale.y=1.25}
  const g=add(torso,gc('TDGEM',()=>new THREE.OctahedronGeometry(1,1)),'gem',0,.1,bz+.07);g.scale.set(.066,.088,.055);g.userData.gem='belly';const gl=add(torso,gc('TDGL',()=>new THREE.SphereGeometry(1,6,5)),'gemL',-.02,.13,bz+.118);gl.scale.setScalar(.015);gl.userData.gem='belly'}
 // ---- head: bark hood around a pink face
 head.position.y-=.12;head.scale.setScalar(1.18);
 for(const ch of chunksH){const g=ch.g;g.position.x*=1.22;g.position.y=g.position.y*1.08;g.position.z=g.position.z*1.1-.035;g.scale.set(1.3,1.12,1.15);ch.body.material=M('bark','head');ch.body.userData.key='bark';ch.disc.material=M('hollow','head');ch.disc.userData.key='hollow'}
 cone(head,[0,.33,-.05],[.03,.6,-.16],.125,'bark');cone(head,[.03,.52,-.13],[.1,.62,-.24],.05,'barkD');            // hood peak, bent back
 for(let i=0;i<7;i++){const a=(i/6-.5)*2.4+Math.PI*1.5,pts=[V(Math.cos(a)*.05,.5,-.1+Math.sin(a)*.03),V(Math.cos(a)*.155,.34,-.03+Math.sin(a)*.11),V(Math.cos(a)*.17,.16,-.03+Math.sin(a)*.115),V(Math.cos(a)*.16,-.02,-.02+Math.sin(a)*.1)];add(head,tubeG('HR'+i,pts,.013,8),i%2?'barkD':'barkL')}
 ell(head,.15,.98,1.14,.42,'tface',0,.17,.1);                                                                       // face
 {const r=add(head,gc('TDHOOD',()=>new THREE.TorusGeometry(.158,.032,7,22)),'barkD',0,.18,.105);r.scale.set(1,1.2,.9)}  // hood rim
 for(const s of[-1,1]){const e=ell(head,.05,.92,1.5,.5,'eye',s*.062,.215,.158);e.rotation.z=-s*.12;ell(head,.012,1,1.5,.6,'hollow',s*.056,.21,.183)}
 {const m=add(head,gc('TDGRIN',()=>new THREE.CircleGeometry(.085,18,Math.PI,Math.PI)),'mouth',0,.118,.168);m.scale.y=.78;                    // wide grin
  const lp=add(head,gc('TDLIP',()=>new THREE.TorusGeometry(.086,.009,5,18,Math.PI)),'tfaceD',0,.118,.168);lp.rotation.z=Math.PI;lp.scale.y=.78;
  for(const s of[-1,1]){const t=add(head,gc('TDTOOTH',()=>new THREE.BoxGeometry(.027,.04,.014)),'tooth',s*.0148,.1,.176);t.rotation.z=s*.04}}   // buck teeth
 for(const s of[-1,1])add(head,tubeG('HN'+s,[V(s*.1,.36,-.02),V(s*.19,.45,-.02),V(s*.21,.56,-.01),V(s*.15,.66,.02)],u=>.036*(1-u)+.004,9),'horn');
 {const g=add(head,gc('TDGEM',()=>new THREE.OctahedronGeometry(1,1)),'gem',0,.345,.15);g.scale.set(.043,.056,.036);g.userData.gem='brow';const st=add(head,gc('TDGS',()=>new THREE.TorusGeometry(.05,.012,5,12)),'barkD',0,.345,.13);st.scale.y=1.25;
  const gl=add(head,gc('TDGL',()=>new THREE.SphereGeometry(1,6,5)),'gemL',-.013,.363,.182);gl.scale.setScalar(.011);gl.userData.gem='brow'}
 // ---- spiral vine arms: two vines twisted round each other, leaves, and a curl where the hand would be
 const helix=(id,len,r0,r1,turns,ph,tr)=>{const pts=[],n=Math.round(turns*7);for(let i=0;i<=n;i++){const u=i/n,a=ph+u*turns*6.283,r=r0+(r1-r0)*u;pts.push(V(Math.cos(a)*r,-len*u,Math.sin(a)*r))}return tubeG(id,pts,tr,n*2)};
 const leaf=(part,x,y,z,ry,rz,s)=>{const m=add(part,gc('TDLF',()=>{const g=new THREE.SphereGeometry(1,7,5);g.scale(.42,1,.12);g.translate(0,.95,0);return g}),'leaf',x,y,z);m.scale.setScalar(s);m.rotation.set(0,ry,rz);return m};
 for(const [up,fo,s] of[[upperArmL,forearmHandL,-1],[upperArmR,forearmHandR,1]]){up.position.x=s*.25;
  add(up,helix('U0',.32,.034,.032,1.7,0,.026),'vine');add(up,helix('U1',.32,.034,.032,1.7,3.14,.024),'barkD');ell(up,.06,1.1,1,1.1,'bark',0,0,0);
  add(fo,helix('F0',.3,.032,.04,1.8,1,.025),'vine');add(fo,helix('F1',.3,.032,.04,1.8,4.14,.022),'barkD');
  leaf(up,s*.03,-.12,0,0,-s*1.9,.06);leaf(up,0,-.24,.03,1.2,1.7,.05);leaf(fo,s*.03,-.07,0,.4,-s*1.7,.062);leaf(fo,-s*.03,-.2,.02,-.6,s*1.9,.055);
  const hand=fo.children.find(o=>o.userData&&o.userData.hand);{const pts=[];for(let i=0;i<=15;i++){const u=i/15,a=-1.57+u*8.6,r=.105*(1-u*.84);pts.push(V(s*(.0+Math.cos(a)*r)*.35,-.105-Math.sin(a)*-r*1-.0,Math.cos(a)*r))}   // spiral curl tip
   const m=add(fo,tubeG('CU'+s,pts,u=>.03*(1-u*.7),26),'vine');fo.remove(m);hand.add(m);m.userData.part=fo.name;const l2=leaf(fo,0,-.02,-.03,0,2.6,.05);fo.remove(l2);hand.add(l2)}}
 // ---- root feet
 for(const [lg,s] of[[legL,-1],[legR,1]]){const k=lg.userData.knee,a=lg.userData.ankle;
  const put=(par,geo,key)=>{const m=add(lg,geo,key);lg.remove(m);par.add(m);return m};
  add(lg,tubeG('TH',[V(0,.02,0),V(.01,-.11,.04),V(0,-.218,.06)],u=>.07-.018*u,5),'bark');put(k,tubeG('SH',[V(0,.01,0),V(-.01,-.1,-.03),V(0,-.21,-.072)],u=>.054-.008*u,5),'bark');
  for(let i=0;i<6;i++){const an=(i/5-.5)*3.6+(i%2)*.15,l=.27+.06*((i*3)%4),cs=Math.sin(an),cc=Math.cos(an);put(a,tubeG('RT'+i,[V(0,.03,0),V(cs*l*.35,-.012,cc*l*.35),V(cs*l*.72,-.035,cc*l*.8),V(cs*l*1.05+.02,-.05,cc*l*1.12)],u=>.044*(1-u*.78),7),i%2?'barkD':'bark')}}
 for(const f of[forearmHandL,forearmHandR])f.scale.setScalar(1.25);
 group.scale.setScalar(1.22);}
// ---- Blender-built Tendril, from the Dec 28 sketch
const BLT={d:null,g:{}};
{const C=[0x8f6b50,0x5a3a3a, 0xaf8f6a,0x8f6b50, 0x7f9150,0x5b6a3c, 0xa8c957,0x7f9a42, 0xa2b872,0x6f7f50, 0xe2a19b,0x8c5872, 0xcd7669,0x9b5055, 0x4b3738,0x2c1c26, 0x5b2f2d,0x41201f, 0xffffff,0xd9d4ee, 0x7d4a3c,0x7d4a3c, 0x9c6450,0x9c6450];BLT.pal=C.map(c=>new THREE.Color(c));BLT.yel=[0xfbff5c,0xa38a45,0xffffa8].map(c=>new THREE.Color(c))}
function bltGeo(n,pick){const k=n+(pick||'');if(BLT.g[k])return BLT.g[k];const d=BLT.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[],yel=pick==='yel';
 for(let i=0;i<l.length;i++){const inn=l[i]===20;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const c=yel?BLT.yel[l[i]]:BLT.pal[l[i]],f=yel?1:2;for(let j=0;j<3;j++){P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);C.push(c.r*f,c.g*f,c.b*f)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();return BLT.g[k]=g}
PALETTE.gemW=0xffffff;PALETTE.half=0x808080;
function buildTendrilBL(c){const{chunksT,chunksH,M,tag,torso,head,shorts,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,group}=c;
 const strip=g=>{for(const o of g.children.slice())if(o.isMesh)g.remove(o)};
 const add=(par,part,n,pick)=>{const m=tag(new THREE.Mesh(bltGeo(n,pick),M('half',part)),part);m.material.vertexColors=true;m.userData.key='bl';par.add(m);return m};
 // gems and eyes never take paint, and the gems are the weak points (3x damage)
 const yel=(par,part,n,p,gem)=>{const m=tag(new THREE.Mesh(bltGeo(n,'yel'),M('gemW',part+(gem?'G':'E'))),part);m.material.vertexColors=true;m.userData.key=gem?'gem':'eye';if(gem)m.userData.gem=gem;m.position.set(...p);par.add(m);return m};
 for(const g of[torso,head,shorts,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR])strip(g);
 const RT=['chestL','chestL','chestR','chestR','chestL','chestL','chestR','chestR','ribsL','ribsL','ribsR','ribsR','ribsL','ribsL','ribsR','ribsR'],RH=['headTop','headTop','headBack','headBack','headL','headR','headL','headR'];
 const redo=(list,cent,tg,R)=>list.forEach((ch,i)=>{const g=ch.g;for(const o of g.children.slice())g.remove(o);g.position.set(...cent[i]);ch.region=R[i];ch.body=add(g,ch.part,tg+i,'out');ch.disc=add(g,ch.part,tg+i,'in');ch.body.userData.ch=ch.disc.userData.ch=ch});
 redo(chunksT,BLT.d.tc,'tc',RT);redo(chunksH,BLT.d.hc,'hc',RH);for(const n of['tcs0','tcs1','tfl'])add(torso,'torso',n);add(head,'head','hfl');add(head,'head','face');
 const ps=BLT.d.pos;head.position.y-=.12;head.position.z=0;yel(torso,'torso','gemU',ps.gemU,'belly');yel(head,'head','gemB',ps.gemB,'brow');
 ps.eyes.forEach((p,i)=>{const e=yel(head,'head','eye',p);e.rotation.z=(i?-1:1)*.62;if(i)e.scale.x=-1});
 // everything soft (roots, arms, hanging vines) belongs to the rig
 for(const[u,f,s]of[[upperArmL,forearmHandL,-1],[upperArmR,forearmHandR,1]]){u.position.set(s*.175,.235,.03);f.position.set(0,-.32,0);const h=f.children.find(o=>o.userData.hand);for(const o of h.children.slice())h.remove(o);h.userData.fingers=[]}
 for(const[l,s]of[[legL,-1],[legR,1]]){l.position.x=s*.05;const k=l.userData.knee,a=l.userData.ankle;strip(k);strip(a);for(const o of a.children.slice())a.remove(o);a.rotation.y=0}
 {const sk=add(shorts,'shorts','skirt');sk.position.set(0,.085,.02);group.userData.skirt=sk};group.scale.setScalar(1.22);group.userData.rig=tendrilRig(Object.assign({root:c.parts.root,hips:c.parts.hips},c))}
// ================= TENDRIL RIG: no legs, no elbows. Everything soft is a curve that is solved every frame =================
const HY=.415,TRG={step:.25,swing:.40,surge:.75,grav:11,wave:1.42,armWave:1.12,sub:2};
// a tube whose rings follow a list of points; colours are fixed per strip so the drawn shadow shapes stay crisp
function rigTube(par,mat,part,R,S,rad,pal,ridge){const F=(R-1)*S*2+S,id=new Uint16Array(F*3),C=new Float32Array(F*9),c=new THREE.Color();let f=0;
 const put=(a,b,d,col)=>{id[f*3]=a;id[f*3+1]=b;id[f*3+2]=d;c.setHex(col);for(let j=0;j<3;j++){C[f*9+j*3]=c.r*2;C[f*9+j*3+1]=c.g*2;C[f*9+j*3+2]=c.b*2}f++};
 for(let i=0;i<R-1;i++)for(let k=0;k<S;k++){const a=i*S+k,b=i*S+(k+1)%S,col=pal(k/S,i/(R-1),k,i);put(a,b,a+S,col);put(b,b+S,a+S,col)}
 for(let k=0;k<S;k++)put((R-1)*S,(R-1)*S+k,(R-1)*S+(k+1)%S,pal(k/S,1,k,R-1));
 const g=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(new Float32Array(F*9),3);pos.setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',pos);g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(F*9),3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1);
 const m=new THREE.Mesh(g,mat);m.userData.part=part;m.userData.key='bl';m.userData.tube=true;par.add(m);
 const ring=new Float32Array(R*S*3),cs=[];for(let k=0;k<S;k++)cs.push([Math.cos(k/S*6.2832),Math.sin(k/S*6.2832)]);
 // P: world points [x,y,z...] (n of them), ref: world vector the strips are lined up to, bulge(u): muscle wave
 const v=new THREE.Vector3(),inv=new THREE.Matrix4(),rf=new THREE.Vector3(),L=new Float32Array(R*3);
 function write(P,n,ref,bulge,i0=0){par.updateWorldMatrix(true,false);inv.copy(par.matrixWorld).invert();rf.copy(ref).transformDirection(inv);let cx=0,cy=0,cz=0;
  for(let i=0;i<R;i++){const x=i0+i/(R-1)*(n-1-i0),a=Math.min(n-2,Math.floor(x)),w=x-a;v.set(P[a*3]+(P[a*3+3]-P[a*3])*w,P[a*3+1]+(P[a*3+4]-P[a*3+1])*w,P[a*3+2]+(P[a*3+5]-P[a*3+2])*w).applyMatrix4(inv);L[i*3]=v.x;L[i*3+1]=v.y;L[i*3+2]=v.z;cx+=v.x;cy+=v.y;cz+=v.z}
  cx/=R;cy/=R;cz/=R;let br=0;
  for(let i=0;i<R;i++){const p=Math.max(0,i-1)*3,q=Math.min(R-1,i+1)*3;let tx=L[q]-L[p],ty=L[q+1]-L[p+1],tz=L[q+2]-L[p+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
   let d=rf.x*tx+rf.y*ty+rf.z*tz,bx=rf.x-tx*d,by=rf.y-ty*d,bz=rf.z-tz*d;l=Math.hypot(bx,by,bz);if(l<.05){bx=1-tx*tx;by=-tx*ty;bz=-tx*tz;l=Math.hypot(bx,by,bz)||1}bx/=l;by/=l;bz/=l;
   const nx=ty*bz-tz*by,ny=tz*bx-tx*bz,nz=tx*by-ty*bx,u=i/(R-1),r=rad(u)*(bulge?bulge(u):1);
   for(let k=0;k<S;k++){const e=ridge?1+ridge*Math.sin(k*2.4+u*9):1,X=cs[k][0]*r*e,Y=cs[k][1]*r*e,o=(i*S+k)*3;ring[o]=L[i*3]+bx*X+nx*Y;ring[o+1]=L[i*3+1]+by*X+ny*Y;ring[o+2]=L[i*3+2]+bz*X+nz*Y}
   br=Math.max(br,Math.hypot(L[i*3]-cx,L[i*3+1]-cy,L[i*3+2]-cz)+r*1.2)}
  const A=pos.array;for(let i=0;i<id.length;i++){const o=id[i]*3;A[i*3]=ring[o];A[i*3+1]=ring[o+1];A[i*3+2]=ring[o+2]}pos.needsUpdate=true;g.boundingBox=null;g.boundingSphere.center.set(cx,cy,cz);g.boundingSphere.radius=br}
 return{m,write,par}}
// verlet rope in world space. pins are given every step; everything between them only knows gravity
function rigRope(n,len){const p=new Float32Array(n*3),q=new Float32Array(n*3);let init=false;
 return{p,n,len,seed(P){p.set(P);q.set(P);init=true},on:()=>init,reset(){init=false},step(dt,A,B,col,g){const sl=len/(n-1);
  if(init&&Math.hypot(p[0]-A.x,p[1]-A.y,p[2]-A.z)>1.2)init=false;
  if(!init){for(let i=0;i<n;i++){const u=i/(n-1),e=B||A;p[i*3]=q[i*3]=A.x+(e.x-A.x)*u;p[i*3+1]=q[i*3+1]=A.y+(e.y-A.y)*u-(B?Math.sin(u*3.1416)*len*.38:u*len);p[i*3+2]=q[i*3+2]=A.z+(e.z-A.z)*u+.002*i}init=true}
  const S=TRG.sub,h=Math.min(dt,1/24)/S,dm=Math.pow(.32,h);
  for(let s=0;s<S;s++){for(let i=0;i<n*3;i+=3){for(let k=0;k<3;k++){const x=p[i+k],v=(x-q[i+k])*dm;q[i+k]=x;p[i+k]=x+v-(k===1?g*h*h:0)}}
   for(let it=0;it<7;it++){p[0]=A.x;p[1]=A.y;p[2]=A.z;if(B){p[n*3-3]=B.x;p[n*3-2]=B.y;p[n*3-1]=B.z}
    for(let i=0;i<n-1;i++){const a=i*3,b=a+3,dx=p[b]-p[a],dy=p[b+1]-p[a+1],dz=p[b+2]-p[a+2],d=Math.hypot(dx,dy,dz)||1e-6,e=(d-sl)/d,wa=i===0?0:B&&i===n-2?1:.5,wb=i===0?(B&&n===2?0:1):B&&i===n-2?0:.5;p[a]+=dx*e*wa;p[a+1]+=dy*e*wa;p[a+2]+=dz*e*wa;p[b]-=dx*e*wb;p[b+1]-=dy*e*wb;p[b+2]-=dz*e*wb}}
   if(col)for(let i=3;i<n*3;i+=3)col(p,i,q)}}}}
function tendrilRig(c){const{group,root,hips,torso,head,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,M}=c,V=THREE.Vector3,TAU=6.28318;
 const mat=p=>{const m=M('half',p);m.vertexColors=true;return m},gone=g=>!!g.userData.detached,sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const BK=[0x8f6b50,0x5a3a3a,0xaf8f6a],GR=[0x7f9150,0x5b6a3c,0xaf9a62],LT=[0xa8c957,0x7f9a42];
 const barkPal=(a,u,k,i)=>{const s=Math.sin(a*TAU);return s>.45?BK[1]:((k*2+Math.floor(i/11))%7===1?BK[1]:(k*2+Math.floor((i+5)/12))%7===4&&s<.1?BK[2]:BK[0])};
 const vinePal=(a,u,k,i)=>{const s=Math.cos(a*TAU);return s<-.4?GR[1]:(k===1&&i%26<17)?GR[2]:GR[0]};
 // ---- six root tentacles: long pair at the sides (the sketch), a pair in front, a pair behind
 const NR=26,TN=[[-1,.50,.56,1.02],[1,.50,.56,1.02],[-1,1.45,.70,1.24],[1,1.45,.70,1.24],[-1,2.50,.62,1.10],[1,2.50,.62,1.10]].map(([sd,ang,R,L],i)=>{const leg=sd<0?legL:legR,rad=u=>(.098-.034*sm(u*3.0))*(1-Math.pow(u,1.25)*.965),t=rigTube(leg,mat(leg.name),leg.name,27,7,rad,barkPal,.12);
  return{i,sd,a:sd*ang,R,L,leg,t,tip:new V(),from:new V(),to:new V(),sw:-1,st:Math.random(),land:0,ph:Math.random()*TAU,P:new Float32Array(NR*3),rope:null,ready:false}});
 // ---- arms: the sketch's curve, stored as headings along its length so it can bend anywhere
 const px=[[400,688],[380,770],[352,850],[318,922],[262,950],[205,938],[172,895],[190,846],[240,828],[280,808],[262,778],[205,752],[168,705],[164,645],[196,598],[250,588],[306,606],[330,655],[312,700],[262,722],[216,708],[200,668],[222,638],[258,640],[276,664],[262,686],[246,676]].map(([x,y])=>[(509-x)*.00169,(1335-y)*.00169-.848]);
 const cv=new THREE.CatmullRomCurve3(px.map(([x,y])=>new V(x,y,0))),N=58,sp=cv.getSpacedPoints(N-1),AL=cv.getLength(),ds=AL/(N-1),TH=[];for(let i=0;i<N-1;i++){let a=Math.atan2(sp[i+1].y-sp[i].y,sp[i+1].x-sp[i].x);if(i)while(a-TH[i-1]>Math.PI)a-=TAU;if(i)while(a-TH[i-1]<-Math.PI)a+=TAU;TH.push(a)}
 const near=(x,y)=>{let b=0,d=9;const X=(509-x)*.00169,Y=(1335-y)*.00169-.848;for(let i=0;i<N*.5;i++){const e=Math.hypot(sp[i].x-X,sp[i].y-Y);if(e<d){d=e;b=i}}return b},EL=near(345,868),I2=near(246,944),I3=near(178,908),SPI=near(280,808)+1,HN=new V();
 const leafG=(()=>{const P=[],C=[],col=new THREE.Color();const w=u=>Math.sin(Math.PI*Math.pow(u,.8))*.24,z=u=>-.16*Math.sin(u*2.6);for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6;for(const s of[-1,1]){const q=[[0,-a,z(a)],[s*w(a),-a,z(a)-w(a)*.35],[0,-b,z(b)],[s*w(b),-b,z(b)-w(b)*.35]];for(const k of[0,1,2,1,3,2]){P.push(...q[k]);col.setHex(s>0?LT[0]:LT[1]);C.push(col.r*2,col.g*2,col.b*2)}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();return g})();
 const leaf=(par,part,s)=>{const m=new THREE.Mesh(leafG,mat(part));m.scale.setScalar(s);m.userData.tube=true;m.userData.part=part;m.userData.key='bl';par.add(m);return m};
 const AM=[[-1,upperArmL,forearmHandL],[1,upperArmR,forearmHandR]].map(([sd,u,f])=>{const ar=x=>(.050-.013*sm(x*7))*(1-Math.pow(x,2.3)*.87);
  return{sd,u,f,P:new Float32Array(N*3),T:new Float32Array(N*3),ph:sd>0?2.1:0,on:false,rch:0,coil:0,lift:0,tu:rigTube(u,mat(u.name),u.name,9,7,x=>ar(x*EL/(N-1)),vinePal,.05),tf:rigTube(f,mat(f.name),f.name,58,7,x=>ar((EL+x*(N-1-EL))/(N-1)),vinePal,.05),
   // the loose vines: only their ends are tied to the arm
   v:[[EL,I2,.80,13,.0150,.115],[I2,I3,.40,9,.0135,.062]].map(([a,b,len,n,r,lf])=>({a,b,len,r:null,n,t:rigTube(f,mat(f.name),f.name,n*2-1,5,()=>r,(q,w,k)=>Math.sin(q*TAU)<-.3?LT[1]:LT[0]),lf:leaf(f,f.name,lf),lr:null,ll:lf})),
   lv:[[near(280,808)+9,.075,-1],[near(280,808)+17,.055,1]].map(([i,s,k])=>({i:Math.min(N-9,i),k,m:leaf(f,f.name,s)})),limp:null}});
 const _a=new V(),_b=new V(),_c=new V(),_d=new V(),_n=new V(),_o=new V(),_r=new V(),fwd=new V(),rgt=new V(),pos=new V(),last=new V(),vel=new V(),q1=new THREE.Quaternion(),mI=new THREE.Matrix4(),DN=new V(0,-1,0);let first=true,T=Math.random()*9,bp=Math.random()*6,kick=0,avg=.6,acc=0;
 const rig={surge:1,grab:null,tent:TN,arms:AM,spd:0,mode:'normal',planted:0};
 // orient a leaf in the world: hangs from p toward dir
 function setLeaf(m,p,dir){const par=m.parent;par.updateWorldMatrix(true,false);mI.copy(par.matrixWorld).invert();m.position.copy(p).applyMatrix4(mI);par.getWorldQuaternion(q1).invert();_d.copy(dir).normalize();m.quaternion.setFromUnitVectors(DN,_d).premultiply(q1)}
 const bodyCol=(p,i,q)=>{const SC=group.scale.x,dx=p[i]-pos.x,dz=p[i+2]-pos.z,d=Math.hypot(dx,dz)||1e-4,y=(p[i+1]-group.position.y)/SC,R=SC*(y>.55&&y<1.05?.315:y>.3?.22:.12);if(d<R&&y<1.2){const k=R/d;p[i]=pos.x+dx*k;p[i+2]=pos.z+dz*k}const fl=group.position.y+.018;if(p[i+1]<fl){p[i+1]=fl;q[i]+=(p[i]-q[i])*.5;q[i+2]+=(p[i+2]-q[i+2])*.5}};
 // ---- the body: called before recoil is layered on. A slow snake sway, each joint trailing the one below
 rig.pose=function(dt,x){rig.mode=x.mode;const sk=group.userData.skirt;if(sk)sk.position.y=x.mode==='crawl'?.36:.085;const sp_=rig.spd,at=x.atk;bp+=dt*(1.25+sp_*2.1);kick*=Math.exp(-dt*3.6);
  const w=.55+.45*Math.min(1,sp_*1.6),pull=kick;let tw=0,tl=0;
  if(at){const u=at.t,A=x.ATK;tw=u<A.wind?.45*sm(u/A.wind):u<A.wind+A.swipe?.45-1.0*sm((u-A.wind)/A.swipe):-.55*(1-sm((u-A.wind-A.swipe)/A.follow));tw*=at.side||1;tl=u<A.wind?-.16*sm(u/A.wind):.22*(1-sm((u-A.wind-A.swipe)/A.follow))}
  if(x.mode==='crawl'){hips.position.set(0,.17,0);torso.rotation.set(1.12,.12*Math.sin(bp*1.4),.10*Math.sin(bp));head.rotation.set(-.8,0,.1*Math.sin(bp-1));return}
  const one=x.mode==='hop'?(gone(legL)?-1:1):0;
  hips.position.set(.062*w*Math.sin(bp),HY+.020*Math.sin(bp*2+.6)-.032*pull,-.035*pull);hips.rotation.set(0,.12*w*Math.sin(bp-.3),.055*w*Math.sin(bp-.2)+one*.12);
  torso.rotation.set(.05+.06*sp_+.13*pull+tl,.13*w*Math.sin(bp-.9)+tw,-.135*w*Math.sin(bp-.75)-one*.05);
  head.rotation.set(.03-.10*pull-tl*.5,-.10*Math.sin(bp-1.5)-tw*.45,.120*w*Math.sin(bp-1.55))};
 function tentacle(f,dt,sp_){const SC=group.scale.x,gy=group.position.y;hips.updateWorldMatrix(true,false);
  _a.set(Math.sin(f.a)*.084,.015,Math.cos(f.a)*.076).applyMatrix4(hips.matrixWorld);                             // root of the tentacle, inside the trunk
  const ca=Math.cos(group.rotation.y),sa=Math.sin(group.rotation.y),lx=Math.sin(f.a)*f.R*SC,lz=Math.cos(f.a)*f.R*SC;
  _o.set(pos.x+lx*ca+lz*sa,gy,pos.z-lx*sa+lz*ca);                                                               // where the tip wants to rest
  if(!f.ready||f.tip.distanceTo(_o)>1.6*SC){f.tip.copy(_o);f.ready=true;f.sw=-1}
  f.st+=dt;f.land=Math.max(0,f.land-dt*2.2);const thr=TRG.step*SC;
  if(f.sw<0){_b.copy(f.tip).sub(_o);_b.y=0;const dev=_b.length();if(dev>thr*(sp_>.05?1:1.15)){let n=0,ad=false;for(const o of TN)if(o!==f&&o.sw>=0&&!gone(o.leg)){n++;if(o.sd===f.sd)ad=true}if((n<2&&!ad)||dev>thr*2){f.sw=0;f.from.copy(f.tip)}}}
  let lift=0;if(f.sw>=0){f.sw+=dt/(TRG.swing/(1+.7*sp_));_b.copy(vel);_b.y=0;const vl=_b.length();if(vl>.03)_b.multiplyScalar(thr*.92/vl);else _b.set(0,0,0);f.to.copy(_o).add(_b);const e=sm(f.sw);f.tip.lerpVectors(f.from,f.to,e);lift=Math.sin(Math.PI*Math.min(1,f.sw));_c.set(f.tip.x-pos.x,0,f.tip.z-pos.z).normalize();f.tip.addScaledVector(_c,lift*.06*SC);
   if(f.sw>=1){f.sw=-1;f.tip.copy(f.to);f.st=0;f.land=1;if(sp_>.05){kick=Math.min(1,kick+TRG.surge)}}}
  // the curve: out of the trunk, down, then along the ground. Whatever length is left over folds into a travelling S
  const cl0=.27,Lw=f.L*SC,dx=f.tip.x-_a.x,dz=f.tip.z-_a.z,d=Math.hypot(dx,dz)||1e-3,ux=dx/d,uz=dz/d,h=_a.y-gy,span=Math.hypot(d,h*.7)+cl0*SC*.25,slack=Math.max(0,Lw-span),taut=f.land,amp=Math.min(.165*SC,Math.sqrt(slack*d)/(Math.PI*1.3)*.95)*TRG.wave*(1-.55*taut)+.014*SC,n=NR,swg=f.sw>=0;
  const cu=swg?1-.75*sm(f.sw*1.3-.3):sp_>.05?-.25-.75*Math.min(1,f.st*4):.55+.45*Math.sin(T*1.3+f.ph);          // tip: curled back in the air, hooked while gripping, idly curling at rest
  const nc=8,nm=n-nc,cl=.034*SC*(f.L/1.1);f.cu=f.cu===undefined?cu:f.cu+(cu-f.cu)*Math.min(1,dt*9);
  for(let i=0;i<nm;i++){const u=i/(nm-1),r=.056*SC*(1-u*.72),w=sm((u-.10)/.25)*(1-sm((u-.72)/.28)),pw=TAU*1.45*u-T*(2.6+sp_*3.6)+f.ph,s=Math.sin(pw)*amp*w,k=u*(.62+.38*u)*.25+u*.75,o=i*3;
   f.P[o]=_a.x+dx*k-uz*s;f.P[o+2]=_a.z+dz*k+ux*s;f.P[o+1]=Math.max(gy+r*.8,gy+r+h*Math.pow(1-sm(u/.33),1.15)+lift*.17*SC*Math.pow(u,1.4)+(.012+.038*(1-taut))*SC*w*Math.max(0,Math.sin(pw+.9)))}
  {let o=(nm-1)*3,hx=f.P[o]-f.P[o-6],hz=f.P[o+2]-f.P[o-4],l=Math.hypot(hx,hz)||1,yaw=Math.atan2(hz/l,hx/l),pit=0,X=f.P[o],Y=f.P[o+1],Z=f.P[o+2];const up=Math.max(0,f.cu),hk=Math.max(0,-f.cu);
   for(let i=0;i<nc;i++){const c=(i+1)/nc;pit+=up*(.22+.42*c);yaw+=hk*f.sd*(.20+.34*c)+.05*Math.sin(T*2.2+f.ph+i*.6);const st_=cl*(1-.28*c);X+=Math.cos(yaw)*Math.cos(pit)*st_;Z+=Math.sin(yaw)*Math.cos(pit)*st_;Y=Math.max(gy+.012*SC,Y+Math.sin(pit)*st_);o=(nm+i)*3;f.P[o]=X;f.P[o+1]=Y;f.P[o+2]=Z}}
  _r.set(-uz,0,ux);const st=f.st;f.t.write(f.P,NR,_r,swg?null:u=>1+.24*Math.exp(-Math.pow((u-(1-st*2.1))/.13,2))*(sp_>.05?1:0))}
 function arm(A,dt,x){const SC=group.scale.x,sd=A.sd,at=x.atk&&(x.atk.side===0||x.atk.side===sd)?x.atk:null,K=x.ATK;torso.updateWorldMatrix(true,false);
  let R=x.walk?.10+.26*Math.max(0,Math.sin(T*.55+A.ph*1.4)):0,cl=0,up=0,fast=1;
  if(at){const u=at.t;if(u<K.wind){const e=sm(u/K.wind);R=.15;up=1.0*e;cl=.35*e}else if(u<K.wind+K.swipe){R=1.05;up=0;cl=-.9;fast=5}else{const e=sm((u-K.wind-K.swipe)/K.follow);R=1.05*(1-e)+.2*e;cl=-.9*(1-e)}}
  if(rig.grab&&!at){R=.95;cl=-.75;fast=2.2}
  const kk=1-Math.exp(-dt*4.2*fast);A.rch+=(R-A.rch)*kk;A.lift+=(up-A.lift)*kk;A.coil+=(cl-A.coil)*kk;
  const r=A.rch,yaw=.22+1.22*r,wv=TRG.armWave,coil=1+.20*Math.sin(T*.9+A.ph)+.09*Math.sin(T*2.1+A.ph*2)+A.coil;let X=.172,Y=.235,Z=.035;
  if(!A.th){A.th=new Float32Array(N);A.ya=new Float32Array(N)}
  const P=A.P,sl=ds*SC,gyw=group.rotation.y;head.getWorldPosition(HN);_a.set(sd*X,Y,Z).applyMatrix4(torso.matrixWorld);P[0]=_a.x;P[1]=_a.y;P[2]=_a.z;
  if(A.gy===undefined)A.gy=gyw;let dg=gyw-A.gy;dg=Math.atan2(Math.sin(dg),Math.cos(dg));A.gy=gyw;
  for(let i=0;i<N-1;i++){const u=i/(N-1);
   let th=i>SPI?TH[SPI]+(TH[i]-TH[SPI])*Math.max(.12,coil):TH[i];
   const tr=-1.05+1.25*sm(u*3.4)-.25*sm((u-.5)*2)+(i>N*.72?(TH[i]-TH[Math.floor(N*.72)])*.42*Math.max(.2,coil):0);th+=(tr-th)*sm(r*1.05);     // reaching: the S opens out toward the player
   th+=A.lift*1.15*sm(u*3);
   const a=(.07+.34*Math.pow(u,.7))*(1-.35*sm((u-.6)*3)*(1-r))*wv;th+=a*Math.sin(TAU*1.55*u-T*(2.3+rig.spd*1.1)+A.ph)+.45*a*Math.sin(TAU*2.7*u-T*3.5+A.ph*1.9);   // two waves running down to the tip, never in step
   const ya=yaw+(.10+.38*u)*wv*Math.sin(TAU*1.1*u-T*1.75+A.ph*1.3)*(1-.5*r)+.35*sm((u-.5)*2)*(1-r),k=A.on?1-Math.exp(-dt*(26-19*Math.sqrt(u))*(fast>1?1.6:1)):1;
   A.th[i]+=(th-A.th[i])*k;A.ya[i]+=sd*dg*(.25+.75*u);A.ya[i]+=(ya-A.ya[i])*k;                                  // turning: the far end keeps pointing where it was
   const o=i*3,ch=Math.cos(A.th[i]),lx=sd*ch*Math.cos(A.ya[i]),lz=ch*Math.sin(A.ya[i]),cg=Math.cos(gyw),sg=Math.sin(gyw);
   let x=P[o]+(lx*cg+lz*sg)*sl,y=P[o+1]+Math.sin(A.th[i])*sl,z=P[o+2]+(lz*cg-lx*sg)*sl;
   if(i>8){const yy=(y-group.position.y)/SC,cx=yy>1.0?HN.x:pos.x,cz=yy>1.0?HN.z:pos.z,Rr=SC*(yy>1.0?(yy<1.85?.345:0):yy>.45?.30:.2),ax=x-cx,az=z-cz,q=Math.hypot(ax,az)||1e-4;if(q<Rr){x=cx+ax*Rr/q;z=cz+az*Rr/q;const ex=x-P[o],ey=y-P[o+1],ez=z-P[o+2],l=Math.hypot(ex,ey,ez)||1e-5;x=P[o]+ex/l*sl;y=P[o+1]+ey/l*sl;z=P[o+2]+ez/l*sl}}
   P[o+3]=x;P[o+4]=Math.max(y,group.position.y+.03);P[o+5]=z}
  A.on=true;
  _r.set(Math.sin(yaw)*-sd,0,Math.cos(yaw)).transformDirection(torso.matrixWorld);dress(A,dt)}
 // skin the arm, hang the vines off it, pin the leaves on
 function dress(A,dt){const P=A.P,SC=group.scale.x;if(!gone(A.u))A.tu.write(P,EL+1,_r,null);if(gone(A.f)||gone(A.u))return;_n.copy(_r);A.tf.write(P,N,_n,null,EL);
  for(const v of A.v){if(!v.r){v.r=rigRope(v.n,v.len*SC);v.lr=rigRope(3,v.ll*1.15*SC)}_a.set(P[v.a*3],P[v.a*3+1],P[v.a*3+2]);_b.set(P[v.b*3],P[v.b*3+1],P[v.b*3+2]);_c.copy(_b).sub(_a);const cd=_c.length(),mx=v.len*SC*.97;if(cd>mx)_b.copy(_a).addScaledVector(_c,mx/cd);v.r.step(dt,_a,_b,bodyCol,TRG.grav);
   const q=v.r.p;_c.set(q[v.n*3-3]-q[0],0,q[v.n*3-1]-q[2]);_o.set(-_c.z,0,_c.x);if(_o.lengthSq()<1e-5)_o.set(0,0,1);v.t.write(q,v.n,_o.normalize(),null);
   let lo=1;for(let i=1;i<v.n-1;i++)if(q[i*3+1]<q[lo*3+1])lo=i;v.lo=v.lo===undefined?lo:v.lo+(lo-v.lo)*Math.min(1,dt*5);const f0=Math.floor(v.lo),w=v.lo-f0,o=f0*3;_a.set(q[o]+(q[o+3]-q[o])*w,q[o+1]+(q[o+4]-q[o+1])*w,q[o+2]+(q[o+5]-q[o+2])*w);v.lr.step(dt,_a,null,bodyCol,TRG.grav*.8);const z=v.lr.p;setLeaf(v.lf,_a,_b.set(z[6]-z[0]+.0001,z[7]-z[1],z[8]-z[2]))}
  for(const l of A.lv){const o=l.i*3;_a.set(P[o],P[o+1],P[o+2]);_b.set(P[o+3]-P[o-3],P[o+4]-P[o-2],P[o+5]-P[o-1]).normalize();_c.crossVectors(_b,_n).multiplyScalar(l.k).addScaledVector(_b,.35);_c.y-=.25;setLeaf(l.m,_a,_c)}}
 rig.step=function(dt,x){group.updateMatrixWorld(true);pos.copy(group.position);fwd.set(Math.sin(group.rotation.y),0,Math.cos(group.rotation.y));T+=dt;
  const SC=group.scale.x,want=x.walk?Math.max(0,x.speed):0;if(first){last.copy(pos);first=false}_a.copy(pos).sub(last);_a.y=0;last.copy(pos);const mv=_a.length(),ex=want*dt;
  if(dt>0){if(ex>1e-5&&mv<ex*.2){for(const f of TN)f.tip.addScaledVector(fwd,-ex);_b.copy(fwd).multiplyScalar(want)}else if(mv<1)_b.copy(_a).multiplyScalar(1/dt);else _b.set(0,0,0);vel.lerp(_b,Math.min(1,dt*8))}   // on a turntable the ground slides instead
  rig.spd+=((x.mode==='crawl'?0:vel.length()/SC)-rig.spd)*Math.min(1,dt*6);const sp_=Math.min(1.6,rig.spd);
  root.position.y=0;group.updateMatrixWorld(true);
  const raw=.50+1.0*kick;avg+=(raw-avg)*Math.min(1,dt*.8);rig.surge=clamp(raw/Math.max(.3,avg),.45,1.9);
  rig.planted=0;for(const f of TN){if(gone(f.leg))continue;tentacle(f,dt,sp_);if(f.sw<0)rig.planted++}for(const A of AM)arm(A,dt,x)};
 // dead: every curve becomes a rope and falls with the body
 rig.limp=function(dt){if(!group.parent)return;group.updateMatrixWorld(true);pos.copy(group.position);const SC=group.scale.x,gy=group.position.y,fl=(p,i,q)=>{const y=gy+.03;if(p[i+1]<y){p[i+1]=y;q[i]+=(p[i]-q[i])*.35;q[i+2]+=(p[i+2]-q[i+2])*.35}};
  for(const f of TN){if(gone(f.leg)||!f.ready)continue;if(!f.rope){f.rope=rigRope(NR,f.L*SC);f.rope.seed(f.P)}_a.set(Math.sin(f.a)*.084,.015,Math.cos(f.a)*.076).applyMatrix4(hips.matrixWorld);f.rope.step(dt,_a,null,fl,TRG.grav);_r.set(0,1,.2).normalize();f.t.write(f.rope.p,NR,_r,null)}
  for(const A of AM){if(!A.on||gone(A.u))continue;if(!A.limp){A.limp=rigRope(N,ds*(N-1)*SC);A.limp.seed(A.P)}_a.set(A.sd*.172,.235,.035).applyMatrix4(torso.matrixWorld);A.limp.step(dt,_a,null,fl,TRG.grav);A.P.set(A.limp.p);_r.set(0,.3,1).normalize();dress(A,dt)}};
 // the solid body only: a corpse must not be propped up on its own loose vines
 rig.box=b=>{b.makeEmpty();let y=1e9;group.traverseVisible(o=>{if(!o.isMesh||o.userData.tube||!o.geometry.attributes.position)return;const p=o.geometry.attributes.position,e=o.matrixWorld.elements,A=p.array,n=A.length;for(let i=0;i<n;i+=15){const h=e[1]*A[i]+e[5]*A[i+1]+e[9]*A[i+2]+e[13];if(h<y)y=h}});b.min.set(0,y,0);b.max.set(0,y+1,0);return b};
 rig.tip=(sd,o)=>{const A=AM[sd<0?0:1],b=A.P;return gone(A.f)||gone(A.u)||!A.on?null:o.set(b[(N-12)*3],b[(N-12)*3+1],b[(N-12)*3+2])};
 return rig}
// ---- Blender-built Painter. Labels are absolute colours, two per material: lit, shadow
const BLP={d:null,g:{}};
{const C=[0xc7789f,0x9a5279, 0xfbecc4,0xdcc493, 0xb89552,0x8c6d38, 0xb4b6be,0x868a96, 0x47474c,0x323238, 0x3d2df0,0x2a1bb8, 0xfbe28d,0xe6c05a, 0xb8a695,0x8f7f70, 0x7dbfa8,0x578f7d, 0x7b4f33,0x553421, 0x3f342f,0x241d1b, 0x74305a,0x74305a, 0x9a4470,0x9a4470];BLP.pal=C.map(c=>new THREE.Color(c))}
function blpGeo(n,pick){const k=n+(pick||'');if(BLP.g[k])return BLP.g[k];const d=BLP.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[];
 for(let i=0;i<l.length;i++){const inn=l[i]===22;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const c=BLP.pal[l[i]];for(let j=0;j<3;j++){P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);C.push(c.r*2,c.g*2,c.b*2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();return BLP.g[k]=g}
PALETTE.half=0x808080;
function buildPainterBL(c){const{parts,chunksT,chunksH,M,tag,torso,head,shorts,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,group,refs}=c;
 const strip=g=>{for(const o of g.children.slice())if(o.isMesh)g.remove(o)};
 const add=(par,part,n,pick)=>{const m=tag(new THREE.Mesh(blpGeo(n,pick),M('half',part)),part);m.material.vertexColors=true;m.userData.key='bl';par.add(m);return m};
 for(const g of[torso,head,shorts,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR])strip(g);
 const RT=['chestL','chestL','chestR','chestR','chestL','chestL','chestR','chestR','ribsL','ribsL','ribsR','ribsR','ribsL','ribsL','ribsR','ribsR'],RH=['headTop','headTop','headBack','headBack','headL','headR','headL','headR'];
 const redo=(list,cent,tg,R)=>list.forEach((ch,i)=>{const g=ch.g;for(const o of g.children.slice())g.remove(o);g.position.set(...cent[i]);ch.region=R[i];ch.body=add(g,ch.part,tg+i,'out');ch.disc=add(g,ch.part,tg+i,'in');ch.body.userData.ch=ch.disc.userData.ch=ch});
 redo(chunksT,BLP.d.tc,'tc',RT);redo(chunksH,BLP.d.hc,'hc',RH);add(torso,'torso','tcs0');add(torso,'torso','tcs1');
 add(torso,'torso','tfl');add(head,'head','hfl');
 head.position.set(0,.66,.24);shorts.scale.set(1,1,1);
 for(const[u,f,s]of[[upperArmL,forearmHandL,-1],[upperArmR,forearmHandR,1]]){u.position.set(s*.465,.60,-.02);f.position.set(0,-.36,0);add(u,u.name,'upperArm').scale.x=s;add(f,f.name,'forearm').scale.x=s;
  const h=f.children.find(o=>o.userData.hand);for(const o of h.children.slice())h.remove(o);h.userData.fingers=[];h.position.set(0,-.42,0);add(h,f.name,'hand').scale.x=s}
 for(const[l,s]of[[legL,-1],[legR,1]]){l.position.x=s*.215;l.scale.y=1;add(l,l.name,'thigh').scale.x=s;const k=l.userData.knee,a=l.userData.ankle;strip(k);strip(a);add(k,l.name,'shin').scale.x=s;const ft=a.children.find(o=>o.isGroup);strip(ft);add(ft,l.name,'foot').scale.x=s}
 add(shorts,'shorts','shorts');
 const aim=(x,y,z)=>new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,-1,0),new THREE.Vector3(x,y,z).normalize());
 // tools sit in the hands the sheet puts them in: brush viewer-left, spray can viewer-right
 {const hand=forearmHandR.children.find(o=>o.userData.hand),g=new THREE.Group();g.position.set(0,-.125,.085);hand.add(g);add(g,'forearmHandR','can').userData.can=true;const n=new THREE.Object3D();n.position.set(0,-.27,0);g.add(n);refs.can=g;refs.nozzle=n;refs.cq=[aim(.95,.22,.20),aim(0,-1,.12)];g.quaternion.copy(refs.cq[0])}
 {const hand=forearmHandL.children.find(o=>o.userData.hand),g=new THREE.Group();g.position.set(0,-.115,.095);hand.add(g);{const y0=add(g,'forearmHandL','brush');y0.position.y=.17;const gl=new THREE.Group();gl.position.y=.17-.545;g.add(gl);add(gl,'forearmHandL','glob');refs.glob=gl;refs.drips=[[0,-.03,.045,1],[.045,-.075,.05,.7],[-.035,-.105,.115,.85]].map(([x,y,z,k])=>{const d=new THREE.Group();d.position.set(x,y,z);d.scale.setScalar(k);gl.add(d);add(d,'forearmHandL','drip');return d})}refs.brush=g;refs.bq=[aim(.90,.10,.42),aim(.1,-.42,.9)];g.quaternion.copy(refs.bq[0])}
 group.scale.setScalar(PNT.scale)}

// wet paint always sags toward the ground, however he holds the brush
const _hq=new THREE.Quaternion(),_hv=new THREE.Vector3(),_hd=new THREE.Vector3(0,-1,0);
function blpHang(R,dt){if(!R.glob)return;const g=R.glob;R.brush.updateWorldMatrix(true,false);R.brush.getWorldQuaternion(_hq).invert();_hv.set(0,-1,0).applyQuaternion(_hq);
 if(Math.hypot(_hv.x,_hv.z)>.15){let d=Math.atan2(_hv.x,_hv.z)-g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));g.rotation.y+=d*(R.hung?Math.min(1,dt*9):1)}
 g.updateWorldMatrix(false,false);g.getWorldQuaternion(_hq).invert();_hv.set(0,-1,0).applyQuaternion(_hq);_hq.setFromUnitVectors(_hd,_hv);for(const d of R.drips)d.quaternion.slerp(_hq,R.hung?Math.min(1,dt*12):1);R.hung=true}
