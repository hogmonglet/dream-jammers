// ---- Blender-built Painter. Labels are absolute colours, two per material: lit, shadow
const BLP={d:null,g:{}};
{const C=[0xc7789f,0x9a5279, 0xfbecc4,0xdcc493, 0xb89552,0x8c6d38, 0xb4b6be,0x868a96, 0x47474c,0x323238, 0x3d2df0,0x2a1bb8, 0xfbe28d,0xe6c05a, 0xb8a695,0x8f7f70, 0x7dbfa8,0x578f7d, 0x7b4f33,0x553421, 0x3f342f,0x241d1b, 0x74305a,0x74305a, 0x9a4470,0x9a4470];BLP.pal=C.map(c=>new THREE.Color(c))}
function blpGeo(n,pick){const k=n+(pick||'');if(BLP.g[k])return BLP.g[k];const d=BLP.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[];
 const NN=[],F=enmSoft(d,n,[d.tc.map((c,i)=>['tc'+i,c]).concat([['tcs0'],['tcs1']]),d.hc.map((c,i)=>['hc'+i,c])],22,enmPair);for(let i=0;i<l.length;i++){const inn=l[i]===22;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const[e0,e1]=(enmPair)(l[i]),c0=(x=>[x.r*2,x.g*2,x.b*2])(BLP.pal[e0]),c1=(x=>[x.r*2,x.g*2,x.b*2])(BLP.pal[e1]||BLP.pal[e0]);for(let j=0;j<3;j++){const u=enmTone(F.S[i*3+j]);P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);NN.push(F.N[i*9+j*3],F.N[i*9+j*3+1],F.N[i*9+j*3+2]);for(let w=0;w<3;w++)C.push(c1[w]+(c0[w]-c1[w])*u)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));g.computeBoundingSphere();return BLP.g[k]=g}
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
  const h=f.children.find(o=>o.userData.hand);for(const o of h.children.slice())h.remove(o);h.userData.fingers=[];h.position.set(0,-.42,0);add(h,f.name,s>0?'handcan':'hand').scale.x=s}
 for(const[l,s]of[[legL,-1],[legR,1]]){l.position.x=s*.215;l.scale.y=1;add(l,l.name,'thigh').scale.x=s;const k=l.userData.knee,a=l.userData.ankle;strip(k);strip(a);add(k,l.name,'shin').scale.x=s;const ft=a.children.find(o=>o.isGroup);strip(ft);add(ft,l.name,'foot').scale.x=s}
 add(shorts,'shorts','shorts');
 const aim=(x,y,z)=>new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,-1,0),new THREE.Vector3(x,y,z).normalize());
 // tools sit in the hands the sheet puts them in: brush viewer-left, spray can viewer-right
 {const hand=forearmHandR.children.find(o=>o.userData.hand),g=new THREE.Group();g.position.set(-.055,-.165,-.110);hand.add(g);add(g,'forearmHandR','can').userData.can=true;const n=new THREE.Object3D();n.position.set(0,-.27,0);g.add(n);refs.can=g;refs.nozzle=n;refs.cq=[aim(0,0,1),aim(0,0,1)];refs.chand=hand;g.quaternion.copy(refs.cq[0])}
 {const hand=forearmHandL.children.find(o=>o.userData.hand),g=new THREE.Group();g.position.set(0,-.115,.095);hand.add(g);{const y0=add(g,'forearmHandL','brush');y0.position.y=.17;const gl=new THREE.Group();gl.position.y=.17-.545;g.add(gl);add(gl,'forearmHandL','glob');refs.glob=gl;refs.drips=[[0,-.03,.045,1],[.045,-.075,.05,.7],[-.035,-.105,.115,.85]].map(([x,y,z,k])=>{const d=new THREE.Group();d.position.set(x,y,z);d.scale.setScalar(k);gl.add(d);add(d,'forearmHandL','drip');return d})}refs.brush=g;refs.bq=[aim(.90,.10,.42),aim(.1,-.42,.9)];g.quaternion.copy(refs.bq[0])}
 group.scale.setScalar(PNT.scale)}

// wet paint always sags toward the ground, however he holds the brush
const _hq=new THREE.Quaternion(),_hv=new THREE.Vector3(),_hd=new THREE.Vector3(0,-1,0);
function blpHang(R,dt){if(!R.glob)return;const g=R.glob;R.brush.updateWorldMatrix(true,false);R.brush.getWorldQuaternion(_hq).invert();_hv.set(0,-1,0).applyQuaternion(_hq);
 if(Math.hypot(_hv.x,_hv.z)>.15){let d=Math.atan2(_hv.x,_hv.z)-g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));g.rotation.y+=d*(R.hung?Math.min(1,dt*9):1)}
 g.updateWorldMatrix(false,false);g.getWorldQuaternion(_hq).invert();_hv.set(0,-1,0).applyQuaternion(_hq);_hq.setFromUnitVectors(_hd,_hv);for(const d of R.drips)d.quaternion.slerp(_hq,R.hung?Math.min(1,dt*12):1);R.hung=true}
