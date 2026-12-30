// ---- floppy limbs (Colin, Dec 30): a shot-off arm or leg is a chain of joints, not a stick.
// Every joint is a weight on a fixed-length string; the bones are then turned to point from joint to joint.
function limbRag(d){const g=d.g,V=THREE.Vector3,N=[g],find=p=>p.children.find(o=>o.userData.hand);g.updateMatrixWorld(true);
 let tip=null;if(g.userData.knee){N.push(g.userData.knee,g.userData.ankle);tip=new V(0,-.03,.13)}
 else{let f=/^upperArm/.test(g.name)?g.children.find(o=>o.isGroup&&/^forearmHand/.test(o.name)&&!o.userData.hand&&!o.userData.detached):/^forearmHand/.test(g.name)?g:null;if(!f){if(!/^upperArm/.test(g.name))return null;tip=new V(0,-.24,0)}else{if(f!==g)N.push(f);const h=find(f);if(!h)return null;N.push(h);tip=new V(0,-.13,0)}}
 const n=N.length+1,P=[],Q=[],L=[],AX=[],wp=new V(),sc=g.getWorldScale(new V()).x;
 for(let i=0;i<n;i++){P.push(i<n-1?N[i].getWorldPosition(new V()):N[n-2].localToWorld(tip.clone()))}
 for(let i=0;i<n-1;i++){L.push(P[i].distanceTo(P[i+1]));if(L[i]<.02)return null;AX.push(N[i].worldToLocal(P[i+1].clone()).normalize())}
 const W=N.map(o=>o.getWorldQuaternion(new THREE.Quaternion())),w=d.w,h0=1/120,mid=P[0].clone().add(P[n-1]).multiplyScalar(.5),r=new V(),sp=new V(w.x,w.y*.4,w.z).multiplyScalar(.75);
 for(let i=0;i<n;i++){r.copy(P[i]).sub(mid);const v=new V().crossVectors(sp,r).add(d.v);v.x+=(Math.random()-.5)*1.6;v.z+=(Math.random()-.5)*1.6;Q.push(P[i].clone().addScaledVector(v,-h0))}
 d.chain=true;d.L=Math.max(d.L||0,2.1);let acc=0;const R=[...L.map(()=>.045*sc),.03*sc],q=new THREE.Quaternion(),qi=new THREE.Quaternion(),a=new V(),b=new V();
 // the skin's outermost points, bone by bone: fingers and toes must rest ON the road
 const HP=N.map((o,i)=>{const c=[],v=new V(),iv=new THREE.Matrix4().copy(o.matrixWorld).invert(),nx=N[i+1];o.traverse(m=>{if(!m.isMesh||!m.visible||m.userData.tube||!m.geometry.attributes.position)return;for(let p=m;p&&p!==o;p=p.parent)if(p===nx)return;const A=m.geometry.attributes.position;for(let k=0;k<A.count;k+=2)c.push(v.fromBufferAttribute(A,k).applyMatrix4(m.matrixWorld).applyMatrix4(iv).clone())});const K=new Set();for(let k=0;k<22&&c.length;k++){const y=1-2*(k+.5)/22,q0=Math.sqrt(1-y*y),t=k*2.39996;let b=0,l=-1e9;for(let j=0;j<c.length;j++){const e=c[j].x*Math.cos(t)*q0+c[j].y*y+c[j].z*Math.sin(t)*q0;if(e>l){l=e;b=j}}K.add(b)}return[...K].map(k=>c[k])});
 const sink=i=>{let m=0;for(const p of HP[i]){a.copy(p).applyMatrix4(N[i].matrixWorld);m=Math.max(m,tH(a.x,a.z)+.008-a.y)}return m};
 return dt=>{acc=Math.min(acc+dt,.05);const G=22*(window.LGK||1);while(acc>=h0){acc-=h0;
   for(let i=0;i<n;i++){const p=P[i],o=Q[i],vx=(p.x-o.x)*.997,vy=(p.y-o.y)*.997,vz=(p.z-o.z)*.997;o.copy(p);p.x+=vx;p.y+=vy-G*h0*h0;p.z+=vz}
   for(let k=0;k<5;k++){for(let i=0;i<n-1;i++){a.copy(P[i+1]).sub(P[i]);const l=a.length()||1e-5,e=(l-L[i])/l*.5;P[i].addScaledVector(a,e);P[i+1].addScaledVector(a,-e)}
    // joints fold a long way, but not flat through themselves
    for(let i=0;i<n-2;i++){a.copy(P[i+2]).sub(P[i]);const m=(L[i]+L[i+1])*(i===n-3?.72:.52),l=a.length()||1e-5;if(l<m){const e=(l-m)/l*.35;P[i].addScaledVector(a,e);P[i+2].addScaledVector(a,-e)}}}
   for(let i=0;i<n;i++){const p=P[i],o=Q[i],y=tH(p.x,p.z)+R[i];if(p.y<y){const vy=p.y-o.y;p.y=y;o.y=y+Math.min(0,vy)*.28;o.x+=(p.x-o.x)*.16;o.z+=(p.z-o.z)*.16}}}
  for(let i=0;i<n-1;i++){a.copy(AX[i]).applyQuaternion(W[i]);b.copy(P[i+1]).sub(P[i]).normalize();q.setFromUnitVectors(a,b);W[i].premultiply(q).normalize()}
  g.position.copy(P[0]);g.quaternion.copy(W[0]);for(let i=1;i<n-1;i++){qi.copy(W[i-1]).invert();N[i].quaternion.copy(qi).multiply(W[i])}g.updateMatrixWorld(true);
  let up=0;for(let i=0;i<n-1;i++){const m=sink(i);if(m>0){up=Math.max(up,m);const e=Math.min(m,.05)*.6;P[i].y+=e*.6;Q[i].y+=e*.6;P[i+1].y+=e;Q[i+1].y+=e}}if(up>0){g.position.y+=up;g.updateMatrixWorld(true)}}}
