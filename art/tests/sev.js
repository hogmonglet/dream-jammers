window.SIM=()=>{const E=window.__t,o=[];STEP(5);E("FLT.maxAlive=0;setClass('cat');RND.phase='x';ZS.length=0;0");
E("window.BAD=()=>{let b=0;scene.traverse(m=>{if(!m.isMesh||!m.userData.tube||!m.geometry.attributes.position)return;const a=m.geometry.attributes.position.array;for(let i=0;i<a.length;i+=9)if(!(Math.abs(a[i])<60))b++});return b};0");
for(const mk of['makeRooted','makeDragger'])for(const seq of[['legL'],['legR','legL'],['upperArmL'],['forearmHandL','upperArmL'],['forearmHandR'],['upperArmR'],['forearmHandR','upperArmR'],['head'],[]]){E("S.hp=100;S.dead=false;ZS.length=0;P.x=0;P.z=9;window.TT=spawnZombie();TT.paint=0;"+mk+"(TT);TT.sp=null;TT.x=0;TT.z=-3;0");STEP(50);let bad=0;
for(const n of seq){E("for(let i=0;i<25&&TT.m.hp."+n+">0&&!TT.dead;i++)TT.m.damage('"+n+"',45,new THREE.Vector3(TT.x,1,TT.z),new THREE.Vector3(.3,0,-1),{});0");for(let i=0;i<8;i++){STEP(6);bad+=E("BAD()")}}
E("if(!TT.dead)TT.m.damage('torso',9999,new THREE.Vector3(TT.x,1,TT.z),new THREE.Vector3(0,0,-1),{});0");for(let i=0;i<12;i++){STEP(16);bad+=E("BAD()")}
o.push(mk.slice(4)+' '+seq.join('+')+': bad '+bad)}
STEP(120);let k=E("(()=>{let n=0;scene.traverse(m=>{if(m.isMesh&&m.userData.tube)n++});return n})()");o.push('tubes left in the scene '+k);return o}
