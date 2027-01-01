// ---- Blender-built floater: same animation, new skin, and now it breaks apart too
const BLF={d:null,g:{},C:{body:[[1,1,1],[.70,.67,.80],[.55,.5,.66],[1,1,1],[1,1,1],[1.35,.95,1.55]],eye:[[1,1,1],[.95,.78,.5]],pac:[[1,1,1],[.76,.72,.84],[.45,.4,.55]],core:[[1,1,1],[.72,.66,.9]]},need:15};
function blfGeo(n,pal,pick){const k=n+pal+(pick||'');if(BLF.g[k])return BLF.g[k];const d=BLF.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[],W=BLF.C[pal];
 const NN=[],F=enmSoft(d,n,[d.org.map((c,i)=>['b'+i,c])],5,enmTwo);for(let i=0;i<l.length;i++){const inn=l[i]===5;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const[e0,e1]=(enmTwo)(l[i]),c0=W[e0]||W[0],c1=W[e1]||W[0];for(let j=0;j<3;j++){const u=enmTone(F.S[i*3+j]);P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);NN.push(F.N[i*9+j*3],F.N[i*9+j*3+1],F.N[i*9+j*3+2]);for(let w=0;w<3;w++)C.push(c1[w]+(c0[w]-c1[w])*u)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));g.computeBoundingSphere();return BLF.g[k]=g}
function blFloater(f){const{root,group,bodyG,cheeks,eyes,lids,pacG,braidG,braids,bsegs,bodyM,cheekM,eyeM,lidM,pacM,coreM}=f,V=THREE.Vector3;
 for(const m of[bodyM,cheekM,eyeM,lidM,pacM,coreM])m.vertexColors=true;for(const m of[bodyM,cheekM,eyeM,lidM,pacM])softMat(m);
 for(const o of bodyG.children.slice())if(o.isMesh&&o.material===bodyM)bodyG.remove(o);
 for(const o of pacG.children.slice())pacG.remove(o);
 const add=(par,n,pal,m,pick)=>{const o=new THREE.Mesh(blfGeo(n,pal,pick),m);par.add(o);return o};
 const parts=BLF.d.org.map((c,i)=>{const g=new THREE.Group();g.position.set(...c);bodyG.add(g);const o=add(g,'b'+i,'body',bodyM,'out'),q=add(g,'b'+i,'body',bodyM,'in');q.visible=false;return{g,q,c:new V(...c),hit:0,out:false,face:i===0}});
 const core=add(bodyG,'core','core',coreM);core.visible=false;
 cheeks.forEach((o,i)=>{o.geometry=blfGeo('cheek','body');if(i)o.rotation.y=-.5;else o.rotation.y=.5});eyes.forEach(o=>o.geometry=blfGeo('eye','eye'));lids.forEach(o=>o.geometry=blfGeo('lid','body'));
 const pm=add(pacG,'pac','pac',pacM);
 // plaited nerves: one straight braid bent along the points the old bead chain already animates
 const B=braids.map(b=>{const d=BLF.d.br[b.n>5?'long':'short'],src=d[0],n=src.length/3,g=new THREE.BufferGeometry(),C=[];for(const c of d[2])C.push(...(c?[.62,.56,.86]:[1,1,1]));
  g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));g.setIndex(d[1]);g.boundingSphere=new THREE.Sphere(new V(),2.4);
  const m=softMat(b.en.m);m.vertexColors=true;m.side=THREE.DoubleSide;const o=new THREE.Mesh(g,m);braidG.add(o);return{b,g,src,n,o,k:(b.n>5?.105:.09)}});
 for(const s of bsegs)s.visible=false;
 const p=new V(),t=new V(),l=new V(),up=new V(),Z=new V(0,0,1);
 const at=(b,u,v)=>{const N=b.n,x=u*N,i=Math.min(N-1,Math.floor(x)),fr=x-i,P=j=>j<0?_r0.set(Math.cos(b.a)*.10,Math.sin(b.a)*.10,-.02):j===0?_r1.set(Math.cos(b.a)*.32,Math.sin(b.a)*.32,-.01):b.segs[Math.min(N-1,j-1)+(j-1<N-1?0:0)].position;
   const p0=P(i-1).clone(),p1=P(i).clone(),p2=P(i+1).clone(),p3=P(Math.min(N,i+2)).clone(),f2=fr*fr,f3=f2*fr;
   return v.set(0,0,0).addScaledVector(p0,-.5*f3+f2-.5*fr).addScaledVector(p1,1.5*f3-2.5*f2+1).addScaledVector(p2,-1.5*f3+2*f2+.5*fr).addScaledVector(p3,.5*f3-.5*f2)},_r0=new V(),_r1=new V(),pa=new V(),pb=new V();
 function braid(){for(const q of B){const a=q.g.attributes.position.array,nn=q.g.attributes.normal.array,R=15,cs=[];const rings=new Map();
   for(let i=0;i<q.n;i++){const u=q.src[i*3+2];let F=rings.get(u);if(!F){at(q.b,Math.max(0,u-.03),pa);at(q.b,Math.min(1,u+.03),pb);t.subVectors(pb,pa).normalize();l.crossVectors(Z,t).normalize();up.crossVectors(t,l);at(q.b,u,p);F=[p.x,p.y,p.z,l.x,l.y,l.z,up.x,up.y,up.z];rings.set(u,F)}
    const x=q.src[i*3]*q.k*q.o.userData.s,y=q.src[i*3+1]*q.k*q.o.userData.s;a[i*3]=F[0]+F[3]*x+F[6]*y;a[i*3+1]=F[1]+F[4]*x+F[7]*y;a[i*3+2]=F[2]+F[5]*x+F[8]*y;const ql=Math.hypot(x,y)||1,X=x/ql,Y=y/ql;nn[i*3]=F[3]*X+F[6]*Y;nn[i*3+1]=F[4]*X+F[7]*Y;nn[i*3+2]=F[5]*X+F[8]*Y}
   q.g.attributes.position.needsUpdate=q.g.attributes.normal.needsUpdate=true}}
 B.forEach(q=>q.o.userData.s=1);
 const fly=[];
 function pop(c,dir,pw){if(c.out||c.face)return false;c.out=true;const sc=group.parent;if(!sc)return false;core.visible=true;for(const o of parts)o.q.visible=true;group.updateMatrixWorld(true);
  c.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true}});sc.attach(c.g);const w=root.getWorldPosition(new V()),v=c.g.position.clone().sub(w).normalize().multiplyScalar(2.2*pw).addScaledVector(dir,2.4*pw);v.y+=2.5;
  fly.push({g:c.g,v,w:new V((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),t:0});return true}
 // tears where it was shot: the closest piece soaks up damage until it lets go
 function hit(pt,amt,dir,drain){if(!pt)return false;group.updateMatrixWorld(true);const q=bodyG.worldToLocal(pt.clone());let best=null,bd=9;for(const c of parts){if(c.out||c.face)continue;const d=c.c.distanceTo(q);if(d<bd){bd=d;best=c}}
  if(!best||bd>.62)return false;best.hit+=amt*(1+drain);if(best.hit<BLF.need)return false;return pop(best,dir||new V(0,0,-1),1)}
 function step(dt){for(let i=fly.length-1;i>=0;i--){const e=fly[i];e.t+=dt;e.v.y-=16*dt;e.g.position.addScaledVector(e.v,dt);e.g.rotation.x+=e.w.x*dt;e.g.rotation.z+=e.w.z*dt;if(e.g.position.y<.12&&e.v.y<0){e.g.position.y=.12;e.v.y*=-.4;e.v.x*=.6;e.v.z*=.6;e.w.multiplyScalar(.5)}
   if(e.t>1.6){const o=Math.max(0,1-(e.t-1.6)/.7);e.g.traverse(m=>{if(m.isMesh)m.material.opacity=o})}if(e.t>2.3){e.g.parent&&e.g.parent.remove(e.g);e.g.traverse(m=>{if(m.isMesh)m.material.dispose()});fly.splice(i,1)}}}
 function clear(){for(const e of fly)e.g.parent&&e.g.parent.remove(e.g);fly.length=0}
 return{braid,hit,step,clear,all:(dir,k)=>{for(const c of parts)if(Math.random()<k)pop(c,dir,1.5)},wilt:s=>{for(const q of B)q.o.userData.s=s},left:()=>parts.filter(c=>!c.out).length,n:parts.length,pm}}
