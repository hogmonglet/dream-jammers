// Blender-built runner: swaps new skins into the same joints the old zombie uses
const BLZ={g:{},on:true};
// face labels -> colour, as a multiplier on the zombie's own skin colour, so drain, paint and per-zombie tints still work
const BLC={skin:[[1,1,1],[.775,.68,.755],[.66,.52,.64],[.40,.26,.38],[.4,.26,.38],[.50,.25,.36],[.66,.34,.45]],eye:[[1,1,1],[.96,.80,.55]],shorts:[[1,1,1],[.728,.748,.757],[1,1,1],[1,1,1],[1,1,1],[.6,.6,.6]]};
function blGeo(n,pal,pick){const k=n+pal+(pick||'');if(BLZ.g[k])return BLZ.g[k];const d=BLZ.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[],W=BLC[pal];
 const NN=[],F=enmSoft(d,n,[d.tc.map((c,i)=>['tc'+i,c]).concat([['tc_s0'],['tc_s1']]),d.hc.map((c,i)=>['hc'+i,c])],5,enmTwo);for(let i=0;i<l.length;i++){const inn=l[i]===5;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const[e0,e1]=(enmTwo)(l[i]),c0=W[e0]||W[0],c1=W[e1]||W[0];for(let j=0;j<3;j++){const u=enmTone(F.S[i*3+j]);P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);NN.push(F.N[i*9+j*3],F.N[i*9+j*3+1],F.N[i*9+j*3+2]);for(let w=0;w<3;w++)C.push(c1[w]+(c0[w]-c1[w])*u)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));g.computeBoundingSphere();return BLZ.g[k]=g}
function buildBlender(c){const{parts,chunksT,chunksH,M,tag,torso,head,shorts,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,mouth,lip}=c;
 const strip=g=>{for(const o of g.children.slice())if(o.isMesh)g.remove(o)};
 const add=(par,part,n,key,pal,pick)=>{const m=tag(new THREE.Mesh(blGeo(n,pal||'skin',pick),M(key,part)),part);m.material.vertexColors=true;m.userData.key='bl';par.add(m);return m};
 const eyes=head.children.filter(o=>o.isMesh&&o.userData.key==='eye');
 for(const g of[torso,head,shorts,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR])strip(g);
 const redo=(list,cent,tg,par)=>{while(list.length>cent.length){par.remove(list.pop().g)}list.forEach((ch,i)=>{const g=ch.g;for(const o of g.children.slice())g.remove(o);g.position.set(...cent[i]);
  ch.body=add(g,ch.part,tg+i,'skin','skin','out');ch.disc=add(g,ch.part,tg+i,'skin','skin','in');ch.body.userData.ch=ch.disc.userData.ch=ch;ch.disc.userData.key='bl'})};
 const RT=['chestL','chestL','chestR','chestR','chestL','chestL','chestR','chestR','ribsL','ribsL','ribsR','ribsR','ribsL','ribsL','ribsR','ribsR'],RH=['headTop','headTop','headBack','headBack','headL','headR','headL','headR'];
 redo(chunksT,BLZ.d.tc,'tc',torso);redo(chunksH,BLZ.d.hc,'hc',head);chunksT.forEach((q,i)=>q.region=RT[i]);chunksH.forEach((q,i)=>q.region=RH[i]);
 add(torso,'torso','tc_s0','skin');add(torso,'torso','tc_s1','skin');
 add(torso,'torso','tfl','skin');add(head,'head','hfl','skin');
 eyes.forEach((e,i)=>{const s=e.position.x<0;e.geometry=blGeo(s?'eyeL':'eyeR','eye');e.material.vertexColors=true;e.scale.setScalar(1);e.position.set(...(s?[-.112,.215,.045]:[.106,.236,.045]));head.add(e)});
 {const h=tag(new THREE.Mesh(blGeo('hair','skin'),M('hair','head')),'head');h.userData.key='bl';h.position.set(...BLZ.d.hc[0]).multiplyScalar(-1);chunksH[0].g.add(h);h.userData.ch=chunksH[0];h.material.vertexColors=true}
 for(const[u,f,s]of[[upperArmL,forearmHandL,-1],[upperArmR,forearmHandR,1]]){add(u,u.name,'upperArm','skin').scale.x=s;add(f,f.name,'forearm','skin').scale.x=s;
  const h=f.children.find(o=>o.userData.hand);strip(h);add(h,f.name,'palm','skin').scale.x=s;
  h.userData.fingers.forEach((q,i)=>{const g=q.f;strip(g);g.remove(q.tip);q.tip=null;const th=i===4;g.position.set(...(th?[s*.03,-.06,.012]:[(i-1.5)*.027,-.105-(i===1||i===2?.008:0),0]));const m=add(g,f.name,'finger','skin');const L=th?.78:(i===1||i===2?1.06:.94);m.scale.set((th?s:i<2?-1:1)*(th?.95:1),L,1)})}
 for(const[l,s]of[[legL,-1],[legR,1]]){add(l,l.name,'thigh','skin').scale.x=s;const k=l.userData.knee,a=l.userData.ankle;strip(k);strip(a);add(k,l.name,'shin','skin').scale.x=s;const ft=a.children.find(o=>o.isGroup);strip(ft);add(ft,l.name,'foot','skin').scale.x=s}
 add(shorts,'shorts','shorts','shorts','shorts');add(shorts,'shorts','cord','cord','shorts')}
const BLS={d:null};
function blSling(){const d=BLS.d,PAL=[0x9a6538,0x6a4122,0x6b4a40,0x442c28,0xdd6a58,0xa0433f,0xcfd3dd,0x8b90a4].map(c=>new THREE.Color(c)),b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),P=[],C=[],N=[],c=new THREE.Color();
 for(const n in d.m){const q=new Int16Array(b(d.m[n][0]).buffer),l=b(d.m[n][1]),p=[...q].map(x=>x/d.q),F=softSkin(p,[...l].map(x=>x>>1),[...l].map(x=>x&1));for(let i=0;i<l.length*3;i++){const k=l[(i/3)|0]&254;c.copy(PAL[k+1]).lerp(PAL[k],.15+.85*F.S[i]);P.push(p[i*3],p[i*3+1],p[i*3+2]);N.push(F.N[i*3],F.N[i*3+1],F.N[i*3+2]);C.push(c.r,c.g,c.b)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}))}
// a drained body goes fully gray, shadow shapes and mouth included
function blGray(group,k){const on=k>.5;group.traverse(o=>{if(!o.isMesh||!o.material.vertexColors||!o.geometry.attributes.color)return;const g=o.geometry,u=g.userData;if(!!u.gray===on)return;
 if(!u.tw){const h=new THREE.BufferGeometry(),c=g.attributes.color.array,q=new Float32Array(c.length);for(let i=0;i<c.length;i+=3)q[i]=q[i+1]=q[i+2]=c[i]*.3+c[i+1]*.59+c[i+2]*.11;h.setAttribute('position',g.attributes.position);h.setAttribute('normal',g.attributes.normal);h.setAttribute('color',new THREE.BufferAttribute(q,3));h.boundingSphere=g.boundingSphere;if(g.index)h.setIndex(g.index);h.userData={gray:!u.gray,tw:g};u.tw=h}
 o.geometry=u.tw})}
