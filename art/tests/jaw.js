window.SIM=()=>{const E=window.__t,o=[];STEP(5);E("FLT.maxAlive=0;setClass('cat');RND.phase='x';ZS.length=0;0");
for(const zz of [-6,-20]){E("S.hp=100;S.dead=false;window.TT=spawnZombie();TT.paint=0;makeDragger(TT);TT.sp=null;TT.x=0;TT.z="+zz+";TT.rot=0;TT.gcd=2;P.x=0;P.z="+(zz+9)+";0");
E("window.LOWEST=()=>{const h=TT.m.parts.head,v=new THREE.Vector3();let l=9;h.updateWorldMatrix(true,true);h.traverse(q=>{if(!q.isMesh||q.userData.tube)return;const a=q.geometry.attributes.position;for(let i=0;i<a.count;i+=2){v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld);l=Math.min(l,v.y-tH(v.x,v.z))}});return l};0");
STEP(3);let w=9,b=9,bad=0,mx=0;for(let i=0;i<420;i++){E("S.hp=100;S.dead=false;0");STEP(1);const l=E("LOWEST()"),a=E("Math.hypot(P.x-TT.x,P.z-TT.z)<2.6");if(a)b=Math.min(b,l);else w=Math.min(w,l);if(l<0)bad++;mx=Math.max(mx,l)}
E("TT.m.damage('torso',9999,new THREE.Vector3(TT.x,1,TT.z),new THREE.Vector3(0,0,-1),{});0");let c=9;for(let i=0;i<40;i++){STEP(1);c=Math.min(c,E("LOWEST()"))}
o.push(['z'+zz,'walk '+w.toFixed(3),'bite '+b.toFixed(3),'corpse '+c.toFixed(3),'framesUnder '+bad,'max '+mx.toFixed(2)].join(' | '))}return o}
