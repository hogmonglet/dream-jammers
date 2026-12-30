// ---- Blender-built Tendril, from the Dec 28 sketch
const BLT={d:null,g:{}};
{const C=[0x8d74cc,0x43337f, 0xb7a2ee,0x8d74cc, 0x6d5fd6,0x40359a, 0xb9b0ff,0x8478e0, 0x7667dc,0x463a9c, 0xd9a3b6,0x7d5484, 0xc06a86,0x8c4668, 0x2c2348,0x1a142e, 0x4a2140,0x33162e, 0xffffff,0xd9d4ee, 0x6d3f7c,0x6d3f7c, 0xa05a94,0xa05a94];BLT.pal=C.map(c=>new THREE.Color(c));BLT.yel=[0xfbff5c,0xa38a45,0xffffa8].map(c=>new THREE.Color(c))}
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
function rigTube(par,mat,part,R,S,rad,pal,ridge,tw0=0,tw1=0){const F=(R-1)*S*2+S,id=new Uint16Array(F*3),C=new Float32Array(F*9),c=new THREE.Color();let f=0;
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
   const nx=ty*bz-tz*by,ny=tz*bx-tx*bz,nz=tx*by-ty*bx,u=i/(R-1),r=rad(u)*(bulge?bulge(u):1),tw=tw0+(tw1-tw0)*u,ca=Math.cos(tw),sa=Math.sin(tw);
   for(let k=0;k<S;k++){const e=ridge?(ridge.call?ridge(k,S,u):1+ridge*Math.sin(k*2.4+u*9)):1,X=(cs[k][0]*ca-cs[k][1]*sa)*r*e,Y=(cs[k][0]*sa+cs[k][1]*ca)*r*e,o=(i*S+k)*3;ring[o]=L[i*3]+bx*X+nx*Y;ring[o+1]=L[i*3+1]+by*X+ny*Y;ring[o+2]=L[i*3+2]+bz*X+nz*Y}
   br=Math.max(br,Math.hypot(L[i*3]-cx,L[i*3+1]-cy,L[i*3+2]-cz)+r*1.2)}
  const A=pos.array;for(let i=0;i<id.length;i++){const o=id[i]*3;A[i*3]=ring[o];A[i*3+1]=ring[o+1];A[i*3+2]=ring[o+2]}pos.needsUpdate=true;g.boundingBox=null;g.boundingSphere.center.set(cx,cy,cz);g.boundingSphere.radius=br}
 return{m,write,par}}
// verlet rope in world space. pins are given every step; everything between them only knows gravity
function rigRope(n,len){const p=new Float32Array(n*3),q=new Float32Array(n*3);let init=false;
 return{p,n,len,seed(P,W,h){p.set(P);q.set(P);if(W)for(let i=0;i<n*3;i++)q[i]=p[i]-W[i]*h;init=true},on:()=>init,reset(){init=false},step(dt,A,B,col,g){const sl=len/(n-1);
  if(init&&A&&Math.hypot(p[0]-A.x,p[1]-A.y,p[2]-A.z)>1.2)init=false;
  if(!init){for(let i=0;i<n;i++){const u=i/(n-1),e=B||A;p[i*3]=q[i*3]=A.x+(e.x-A.x)*u;p[i*3+1]=q[i*3+1]=A.y+(e.y-A.y)*u-(B?Math.sin(u*3.1416)*len*.38:u*len);p[i*3+2]=q[i*3+2]=A.z+(e.z-A.z)*u+.002*i}init=true}
  const S=TRG.sub,h=Math.min(dt,1/24)/S,dm=Math.pow(.32,h);
  for(let s=0;s<S;s++){for(let i=0;i<n*3;i+=3){for(let k=0;k<3;k++){const x=p[i+k],v=(x-q[i+k])*dm;q[i+k]=x;p[i+k]=x+v-(k===1?g*h*h:0)}}
   for(let it=0;it<7;it++){if(A){p[0]=A.x;p[1]=A.y;p[2]=A.z}if(B){p[n*3-3]=B.x;p[n*3-2]=B.y;p[n*3-1]=B.z}
    for(let i=0;i<n-1;i++){const a=i*3,b=a+3,dx=p[b]-p[a],dy=p[b+1]-p[a+1],dz=p[b+2]-p[a+2],d=Math.hypot(dx,dy,dz)||1e-6,e=(d-sl)/d,wa=!A?.5:i===0?0:B&&i===n-2?1:.5,wb=!A?.5:i===0?(B&&n===2?0:1):B&&i===n-2?0:.5;p[a]+=dx*e*wa;p[a+1]+=dy*e*wa;p[a+2]+=dz*e*wa;p[b]-=dx*e*wb;p[b+1]-=dy*e*wb;p[b+2]-=dz*e*wb}
    if(!A)for(let i=0;i<n-2;i++){const a=i*3,b=a+6,dx=p[b]-p[a],dy=p[b+1]-p[a+1],dz=p[b+2]-p[a+2],d=Math.hypot(dx,dy,dz)||1e-6,m=sl*1.95;if(d<m){const e=(d-m)/d*.34;p[a]+=dx*e;p[a+1]+=dy*e;p[a+2]+=dz*e;p[b]-=dx*e;p[b+1]-=dy*e;p[b+2]-=dz*e}}}
   if(col)for(let i=3;i<n*3;i+=3)col(p,i,q)}}}}
function tendrilRig(c){const PU=!!c.pup;const{group,root,hips,torso,head,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,M}=c,V=THREE.Vector3,TAU=6.28318;
 const mat=p=>{const m=M('half',p);m.vertexColors=true;return m},gone=g=>!!g.userData.detached,sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const BK=[0x7a69c4,0x3d3280,0xa99ee6],GR=[0x6d5fd6,0x382e8c,0xa79cff],LT=[0xb9b0ff,0x8478e0],GLW=[0xc9f4ff,0x7fd6ff];
 // three cords wound round each other: nine strips, a dark seam between every pair, and the whole section turns along the length so the seams spiral cleanly
 const cord=dp=>(k,S,u)=>{const w=1-sm((u-.86)*9);return 1+(k%3?.10:-dp)*w},CE=cord(.34),pal=(C,tip)=>(a,u,k)=>u>tip?(k%3===2?GLW[1]:GLW[0]):k%3===0?C[1]:k%3===1?C[2]:C[0];
 const bulb=(u,c,w,r)=>r*Math.exp(-Math.pow((u-c)/w,2));   // synaptic knob at the end of every root and arm
 // ---- six root tentacles: long pair at the sides (the sketch), a pair in front, a pair behind
 const NR=26,TN=(PU?[[-1,.92,1.10,0],[1,.92,1.10,1],[-1,1.68,1.20,1],[1,1.68,1.20,0],[-1,2.62,.98,0],[1,2.62,.98,1]]:[[-1,.50,.56,1.02],[1,.50,.56,1.02],[-1,1.45,.70,1.24],[1,1.45,.70,1.24],[-1,2.50,.62,1.10],[1,2.50,.62,1.10]]).map(([sd,ang,R,L],i)=>{const leg=sd<0?legL:legR,rad=PU?u=>(.074-.030*sm(u*1.25))*(1-Math.pow(u,3)*.55)+bulb(u,.965,.024,.030)*(u>.995?.25:1):u=>(.104-.036*sm(u*3.0))*(1-Math.pow(u,1.25)*.90)+bulb(u,.955,.032,.034)*(u>.995?.25:1),t=rigTube(leg,mat(leg.name),leg.name,34,9,rad,pal(BK,PU?.94:.915),CE,0,PU?26:15);
  return{i,sd,tri:L,a:sd*ang,R,L,leg,t,tip:new V(),from:new V(),to:new V(),sw:-1,st:Math.random(),land:0,ph:Math.random()*TAU,P:new Float32Array(NR*3),rope:null,ready:false}});
 // ---- arms: the sketch's curve, stored as headings along its length so it can bend anywhere
 const px=[[400,688],[380,770],[352,850],[318,922],[262,950],[205,938],[172,895],[190,846],[240,828],[280,808],[262,778],[205,752],[168,705],[164,645],[196,598],[250,588],[306,606],[330,655],[312,700],[262,722],[216,708],[200,668],[222,638],[258,640],[276,664],[262,686],[246,676]].map(([x,y])=>[(509-x)*.00169,(1335-y)*.00169-.848]);
 const cv=new THREE.CatmullRomCurve3(px.map(([x,y])=>new V(x,y,0))),N=58,sp=cv.getSpacedPoints(N-1),AL=cv.getLength(),ds=AL/(N-1),TH=[];for(let i=0;i<N-1;i++){let a=Math.atan2(sp[i+1].y-sp[i].y,sp[i+1].x-sp[i].x);if(i)while(a-TH[i-1]>Math.PI)a-=TAU;if(i)while(a-TH[i-1]<-Math.PI)a+=TAU;TH.push(a)}
 const near=(x,y)=>{let b=0,d=9;const X=(509-x)*.00169,Y=(1335-y)*.00169-.848;for(let i=0;i<N*.5;i++){const e=Math.hypot(sp[i].x-X,sp[i].y-Y);if(e<d){d=e;b=i}}return b},EL=near(345,868),I2=near(246,944),I3=near(178,908),SPI=near(280,808)+1,HN=new V();
 const leafG=(()=>{const P=[],C=[],col=new THREE.Color(),pr=[[0,.10],[.22,.09],[.42,.15],[.60,.30],[.78,.34],[.94,.22],[1.02,0]],S=7;for(let i=0;i<pr.length-1;i++)for(let k=0;k<S;k++){const v=(e,m)=>{const a=m/S*TAU;return[Math.cos(a)*pr[e][1],-pr[e][0],Math.sin(a)*pr[e][1]]};for(const t of[[v(i,k),v(i,k+1),v(i+1,k)],[v(i,k+1),v(i+1,k+1),v(i+1,k)]]){for(const q of t)P.push(...q);col.setHex(i<2?(k%S<3?GR[1]:GR[0]):(k%S<2?GLW[1]:GLW[0]));for(let e=0;e<3;e++)C.push(col.r*2,col.g*2,col.b*2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();return g})();
 const leaf=(par,part,s)=>{const m=new THREE.Mesh(leafG,mat(part));m.scale.setScalar(s);m.userData.tube=true;m.userData.part=part;m.userData.key='bl';par.add(m);return m};
 const AK=PU?1.75:1,AX=PU?[.185,.315,-.01]:[.172,.235,.035],AM=[[-1,upperArmL,forearmHandL],[1,upperArmR,forearmHandR]].filter(q=>!PU||q[0]>0).map(([sd,u,f])=>{const ar=x=>AK*(.055-.013*sm(x*7))*(1-Math.pow(x,2.3)*.82)+bulb(x,.972,.018,.030/AK)*(x>.997?.25:1);
  return{sd,u,f,P:new Float32Array(N*3),T:new Float32Array(N*3),ph:sd>0?2.1:0,on:false,rch:0,coil:0,lift:0,tu:rigTube(u,mat(u.name),u.name,12,9,x=>ar(x*EL/(N-1)),pal(GR,9),CE,0,EL*.62),tf:rigTube(f,mat(f.name),f.name,84,9,x=>ar((EL+x*(N-1-EL))/(N-1)),pal(GR,.952),CE,EL*.62,(N-1)*.62),
   // the loose vines: only their ends are tied to the arm
   v:[[EL,I2,.80,13,.0150,.115],[I2,I3,.40,9,.0135,.062]].map(([a,b,len,n,r,lf])=>({a,b,len,r:null,n,t:rigTube(f,mat(f.name),f.name,n*2-1,5,()=>r,(q,w,k)=>Math.sin(q*TAU)<-.3?GR[1]:GR[2]),lf:leaf(f,f.name,lf),lr:null,ll:lf})),
   z:[0,1].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:0xd6f6ff}));m.userData.tube=true;m.raycast=()=>{};m.frustumCulled=false;f.add(m);return m}),zt:Math.random(),
   lv:[[near(280,808)+6,.080,-1],[near(280,808)+13,.065,1],[near(280,808)-9,.070,1]].map(([i,s,k])=>({i:Math.min(N-9,i),k,m:leaf(f,f.name,s)})),limp:null}});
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
  if(PU&&!at&&!rig.grab){A.rch+=(.24+.08*Math.sin(T*.8)-A.rch)*kk*.9;A.lift+=(.62+.10*Math.sin(T*1.1)-A.lift)*kk*.9;A.coil+=(-.22-A.coil)*kk*.9}const r=A.rch,yaw=(PU?-.12:.22)+1.22*r,wv=TRG.armWave,coil=1+.20*Math.sin(T*.9+A.ph)+.09*Math.sin(T*2.1+A.ph*2)+A.coil;const[X,Y,Z]=AX;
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
   if(i>8){const yy=(y-group.position.y)/SC,cx=yy>1.0&&!PU?HN.x:pos.x,cz=yy>1.0&&!PU?HN.z:pos.z,Rr=PU?SC*.24:SC*(yy>1.0?(yy<1.85?.345:0):yy>.45?.30:.2),ax=x-cx,az=z-cz,q=Math.hypot(ax,az)||1e-4;if(q<Rr){x=cx+ax*Rr/q;z=cz+az*Rr/q;const ex=x-P[o],ey=y-P[o+1],ez=z-P[o+2],l=Math.hypot(ex,ey,ez)||1e-5;x=P[o]+ex/l*sl;y=P[o+1]+ey/l*sl;z=P[o+2]+ez/l*sl}}
   P[o+3]=x;P[o+4]=Math.max(y,group.position.y+.03);P[o+5]=z}
  A.fire=at||rig.grab?1:0;A.zt+=dt*(A.fire?2.6:.42);A.on=true;
  _r.set(Math.sin(yaw)*-sd,0,Math.cos(yaw)).transformDirection(torso.matrixWorld);dress(A,dt)}
 // skin the arm, hang the vines off it, pin the leaves on
 function dress(A,dt,P=A.P,cut=0){const SC=group.scale.x;const zs=A.zt%1;if(cut?cut===1:!gone(A.u))A.tu.write(P,EL+1,_r,null);if(cut?cut===1&&A.fg:gone(A.f)||gone(A.u))return;_n.copy(_r);A.tf.write(P,N,_n,u=>1+.42*Math.exp(-Math.pow((u-zs)/.035,2)),EL);A.f.updateWorldMatrix(true,false);mI.copy(A.f.matrixWorld).invert();A.z.forEach((m,k)=>{const u=(zs-k*.055+1)%1,x=EL+u*(N-1-EL),i=Math.min(N-2,Math.floor(x)),w=x-i,o=i*3;m.position.set(P[o]+(P[o+3]-P[o])*w,P[o+1]+(P[o+4]-P[o+1])*w,P[o+2]+(P[o+5]-P[o+2])*w).applyMatrix4(mI);m.scale.setScalar((k?.030:.046)*(1-u*.35)*(A.fire>0?1.25:.95));m.visible=u>.03&&u<.95});
  for(const v of A.v){if(!v.r){v.r=rigRope(v.n,v.len*SC);v.lr=rigRope(3,v.ll*1.15*SC)}_a.set(P[v.a*3],P[v.a*3+1],P[v.a*3+2]);_b.set(P[v.b*3],P[v.b*3+1],P[v.b*3+2]);_c.copy(_b).sub(_a);const cd=_c.length(),mx=v.len*SC*.97;if(cd>mx)_b.copy(_a).addScaledVector(_c,mx/cd);v.r.step(dt,_a,_b,bodyCol,TRG.grav);
   const q=v.r.p;_c.set(q[v.n*3-3]-q[0],0,q[v.n*3-1]-q[2]);_o.set(-_c.z,0,_c.x);if(_o.lengthSq()<1e-5)_o.set(0,0,1);v.t.write(q,v.n,_o.normalize(),null);
   let lo=1;for(let i=1;i<v.n-1;i++)if(q[i*3+1]<q[lo*3+1])lo=i;v.lo=v.lo===undefined?lo:v.lo+(lo-v.lo)*Math.min(1,dt*5);const f0=Math.floor(v.lo),w=v.lo-f0,o=f0*3;_a.set(q[o]+(q[o+3]-q[o])*w,q[o+1]+(q[o+4]-q[o+1])*w,q[o+2]+(q[o+5]-q[o+2])*w);v.lr.step(dt,_a,null,bodyCol,TRG.grav*.8);const z=v.lr.p;setLeaf(v.lf,_a,_b.set(z[6]-z[0]+.0001,z[7]-z[1],z[8]-z[2]))}
  for(const l of A.lv){const o=l.i*3;_a.set(P[o],P[o+1],P[o+2]);_b.set(P[o+3]-P[o-3],P[o+4]-P[o-2],P[o+5]-P[o-1]).normalize();_c.crossVectors(_b,_n).multiplyScalar(l.k).addScaledVector(_b,.35);_c.y-=.25;setLeaf(l.m,_a,_c)}}
 // ================= the puppet: the braids carry him, he only hangs there =================
 const hub=(f,o)=>o.set(.02+Math.sin(f.a)*.10,.43+(f.i>3?.05:0),-.20+Math.cos(f.a)*.075).applyMatrix4(torso.matrixWorld);
 const HB={p:new V(),v:new V(),a:new V(),on:false,f:0,s:0},LM=[[legL,-1,.30],[legR,1,.55],[upperArmL,-1,.22]].map(([g,s,b])=>({g,s,b,x:0,vx:0,z:0,vz:0,k:b,vk:0,ph:Math.random()*6}));
 // his own limbs are dead weight: two-part pendulums thrown about by however hard the hips get yanked
 function dangle(D){hips.getWorldPosition(_a);if(HB.on&&D>0&&_a.distanceTo(HB.p)<1){_b.copy(_a).sub(HB.p).multiplyScalar(1/D);_c.copy(_b).sub(HB.v).multiplyScalar(1/D).clampLength(0,34);HB.v.copy(_b);HB.a.lerp(_c,Math.min(1,D*16))}else HB.v.set(0,0,0);HB.p.copy(_a);HB.on=true;const s=Math.sin(group.rotation.y),c0=Math.cos(group.rotation.y);HB.f=HB.a.x*s+HB.a.z*c0;HB.s=HB.a.x*c0-HB.a.z*s;const lf=clamp(1+HB.a.y/11,.25,2.2);
  for(const L of LM){const w=(L.g===upperArmL?26:17)*lf;for(let q=0;q<2;q++){const h=D/2;L.vx+=(-w*(L.x-.05)+HB.f*1.55-1.25*L.vx)*h;L.x=clamp(L.x+L.vx*h,-1.15,1.15);L.vz+=(-w*(L.z-L.s*.05)-HB.s*1.55-1.25*L.vz)*h;L.z+=L.vz*h;if(L.z*L.s<-.16){L.z=-.16*L.s;L.vz*=-.3}L.z=clamp(L.z,-.8,.8);L.vk+=(-34*(L.k-L.b)-2.0*L.vk-L.vx*7.5+Math.abs(HB.a.y)*.35)*h;L.k+=L.vk*h;if(L.k<.04){L.k=.04;L.vk*=-.35}if(L.k>1.9){L.k=1.9;L.vk*=-.3}}}}
 const PD={x:0,vx:0,z:0,vz:0,ly:0,lv:0,y:0,vy:0,aw:0,tw:0,tt:2,low:0,rise:.64,roll:0,sx:0};rig.PD=PD;rig.lowT=0;
 if(PU)rig.pose=function(dt,x){rig.mode=x.mode;T0+=dt;const sp_=Math.min(1.4,rig.spd),at=x.atk,A=x.ATK,D=Math.min(dt,.033);kick*=Math.exp(-dt*3.2);
  let tw=0,tl=0;if(at){const u=at.t;tw=u<A.wind?.55*sm(u/A.wind):u<A.wind+A.swipe?.55-1.35*sm((u-A.wind)/A.swipe):-.80*(1-sm((u-A.wind-A.swipe)/A.follow));tl=u<A.wind?-.22*sm(u/A.wind):.34*(1-sm((u-A.wind-A.swipe)/A.follow))}
  rig.lowT-=dt;PD.low+=((rig.lowT>0?1:0)-PD.low)*Math.min(1,dt*3.2);const crawl=x.mode==='crawl',one=x.mode==='hop'?(gone(legL)?-1:1):0;
  // he is a weight on a string: whatever the braids do, he follows late and swings past
  dangle(D);const ax=-vel.length()*.13*(1+kick*1.6)-tl*.5;PD.vx+=(-20*(PD.x-ax)-1.35*PD.vx)*D;PD.x+=PD.vx*D;let lean=0,np=0;for(const f of TN)if(f.sw<0&&!gone(f.leg)){lean+=f.sd;np++}lean=np?lean/np:0;PD.vz+=(-17*(PD.z-lean*.20-.09*Math.sin(T0*1.05))-1.5*PD.vz)*D;PD.z=clamp(PD.z,-.55,.55);PD.x=clamp(PD.x,-.6,.6);PD.z+=PD.vz*D;
  const want=(crawl?-.34:PD.rise*(1-PD.low)-(one?.30:0))+.045*Math.sin(T0*1.9)-.13*kick;PD.vy+=(-52*(PD.y-want)-4.2*PD.vy)*D;PD.y+=PD.vy*D;PD.roll+=(one*.42-PD.roll)*Math.min(1,dt*4);
  PD.aw+=((at||rig.grab?1:0)-PD.aw)*Math.min(1,dt*(at||rig.grab?9:1.6));PD.tt-=dt;if(PD.tt<0){PD.tt=1.2+Math.random()*3.4;PD.tw=1}PD.tw*=Math.exp(-dt*7);const j=PD.tw*Math.sin(T0*47),W=PD.aw,sw=Math.sin(T0*1.15);
  if(crawl){hips.position.set(0,.17,0);torso.rotation.set(1.15,.1*sw,.08*sw);head.rotation.set(-.7,.2*sw,.3);return}
  hips.position.set(PD.z*.50,.51+PD.y,PD.x*-.22);hips.rotation.set(.04+PD.x*.6,.16*Math.sin(T0*.83)-PD.z*.5,-PD.z*.60+PD.roll*.6);
  torso.rotation.set(.20+PD.x*.5+tl*.8,.10*sw+tw*.7+PD.z*.3,PD.z*.35+PD.roll*.3);
  head.rotation.set((.44-PD.x*1.1)*(1-W)-.12*W+.10*j,.20*(1-W)*Math.sin(T0*.7)-tw*.4+.12*j,(.34+PD.z*1.4)*(1-W)+.10*W*Math.sin(T0*23)+.16*j);
  if(!gone(upperArmL)){upperArmL.rotation.set(LM[2].x-.1+W*-.25+.20*j,0,-.10+LM[2].z);if(!gone(forearmHandL))forearmHandL.rotation.set(-LM[2].k*.9-.5*PD.tw,0,.05)}
  for(const L of LM.slice(0,2)){const l=L.g;if(gone(l))continue;const k=1-PD.low*.7;l.rotation.set((L.x-hips.rotation.x*.7)*k-.12*PD.low,0,L.s*.03+L.z*k-hips.rotation.z*.5);l.userData.knee.rotation.x=L.k*k+.35*PD.tw*(L.s<0?1:0);l.userData.ankle.rotation.x=(.45+clamp(L.vk*.05,-.35,.5))*k}};
 let T0=Math.random()*9;
 // one carrying braid: up out of his back, over a high knee, down to a tip that grips. Three hold while three move
 function stilt(f,dt,sp_){const SC=group.scale.x,gy=group.position.y,lo=PD.low;hub(f,_a);const ca=Math.cos(group.rotation.y),sa=Math.sin(group.rotation.y),RR=f.R*(1-.62*lo)*SC,lx=Math.sin(f.a)*RR,lz=Math.cos(f.a)*RR-.04*SC;_o.set(pos.x+lx*ca+lz*sa,0,pos.z-lx*sa+lz*ca);
  if(!f.ready||Math.hypot(f.tip.x-_o.x,f.tip.z-_o.z)>2.2*SC){f.tip.copy(_o);f.tip.y=tH(_o.x,_o.z);f.ready=true;f.sw=-1}
  f.st+=dt;f.land=Math.max(0,f.land-dt*3);const thr=.66*SC,mvg=sp_>.05;
  if(f.sw<0){const dev=Math.hypot(f.tip.x-_o.x,f.tip.z-_o.z);if(dev>thr*(mvg?.8:.55)){let ok=true;for(const o of TN)if(o!==f&&o.tri!==f.tri&&o.sw>=0&&!gone(o.leg))ok=false;if(ok&&f.st>.10||dev>thr*2.6){f.sw=0;f.from.copy(f.tip)}}}
  let lift=0;if(f.sw>=0){f.sw+=dt/((.50+.05*(f.i%3))/(1+.5*sp_));_b.copy(vel);_b.y=0;const vl=_b.length();if(vl>.03)_b.multiplyScalar(thr*1.05/vl);else _b.set(0,0,0);f.to.copy(_o).add(_b);f.to.y=tH(f.to.x,f.to.z);const u=Math.min(1,f.sw),e=sm((u-.12)/.80);f.tip.lerpVectors(f.from,f.to,e);lift=Math.sin(Math.PI*Math.pow(u,.85))*(1-.7*lo);{const k=lift*(1-lo)*SC;f.tip.x+=k*.50*(f.tip.x-pos.x)/SC;f.tip.z+=k*.50*(f.tip.z-pos.z)/SC}f.kn=Math.sin(Math.PI*Math.pow(u,.62))*(1-.7*lo);
   if(f.sw>=1){f.sw=-1;f.tip.copy(f.to);f.st=0;f.land=1;if(mvg){kick=Math.min(1,kick+.45);PD.vy-=.95;PD.vz+=f.sd*(.80+.35*sp_);PD.vx+=.6+.4*sp_;const d=Math.hypot(P.x-f.tip.x,P.z-f.tip.z);if(d<14&&!rig.quiet)sfx('cr_hand',clamp(1-d/14,.05,1)*.55,0,.06)}}}
  const tx=f.tip.x,tz=f.tip.z,ty=f.tip.y+.045*SC+lift*.95*SC,dx=tx-_a.x,dz=tz-_a.z,d=Math.hypot(dx,dz)||1e-3,ux=dx/d,uz=dz/d,h=Math.max(.2,_a.y-ty),kn=(.62-.42*lo)*SC+(f.sw>=0?f.kn:0)*.95*SC,nm=NR-5;
  const bx=_a.x+ux*(.20*SC+d*.18),bz=_a.z+uz*(.20*SC+d*.18),by=_a.y+kn,cx=tx+ux*(.05*SC+.10*lift),cz=tz+uz*(.05*SC+.10*lift),cy=ty+h*.78;
  for(let i=0;i<nm;i++){const u=i/(nm-1),v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,e=u*u*u,o=i*3,w=Math.sin(Math.PI*u)*(.016+.030*(f.sw>=0?1:0)+.03*f.land)*SC*Math.sin(u*9-T*6+f.ph);f.P[o]=a*_a.x+b*bx+c*cx+e*tx-uz*w;f.P[o+1]=a*_a.y+b*by+c*cy+e*ty;f.P[o+2]=a*_a.z+b*bz+c*cz+e*tz+ux*w}
  // the toe: lies flat and hooks into the road when it grips, trails when it is in the air
  let X=tx,Y=ty,Z=tz,pit=f.sw>=0?-.95:-.10,yaw=Math.atan2(uz,ux);const hk=f.sw>=0?.0:f.sd*(.22+.10*Math.sin(T*1.3+f.ph));for(let i=0;i<5;i++){pit+=f.sw>=0?-.08:.10;yaw+=hk;const s=.062*SC;X+=Math.cos(yaw)*Math.cos(pit)*s;Z+=Math.sin(yaw)*Math.cos(pit)*s;Y=Math.max(tH(X,Z)+.026*SC,Y+Math.sin(pit)*s-(f.sw<0?.012*SC:0));const o=(nm+i)*3;f.P[o]=X;f.P[o+1]=Y;f.P[o+2]=Z}
  whip(f,dt,ux,uz);
  _r.set(-uz,0,ux);const st=f.st;f.t.write(f.X,NR,_r,f.sw>=0?null:u=>1+.30*Math.exp(-Math.pow((u-(1-st*2.6))/.09,2)))}
 // every point of a braid is its own weight on its own spring. Firm where it leaves his back, slack toward the tip while it swings (so the end trails and then cracks down), pinned once it grips (so the middle keeps ringing)
 function whip(f,dt,ux,uz){const P=f.P,SC=group.scale.x,n=NR*3;if(!f.X){f.X=new Float32Array(P);f.V=new Float32Array(n);f.sl=0}const X=f.X,W=f.V;
  if(Math.hypot(X[0]-P[0],X[1]-P[1],X[2]-P[2])>1.5){X.set(P);W.fill(0)}
  const air=f.sw>=0,late=air?sm((f.sw-.74)/.24):0,grip=air?0:Math.min(1,f.st/.07),D=Math.min(dt,.04),S=2,h=D/S;
  if(f.land===1)for(let i=0;i<NR;i++){const u=i/(NR-1),b=Math.sin(Math.PI*u)*SC,o=i*3;W[o]+=ux*b*1.5;W[o+1]-=b*2.6;W[o+2]+=uz*b*1.5}else if(!air&&kick>f.k0+.2)for(let i=0;i<NR;i++){const b=Math.sin(Math.PI*i/(NR-1))*SC,o=i*3;W[o+1]-=b*.9;W[o]+=-uz*b*.7*f.sd;W[o+2]+=ux*b*.7*f.sd}
  f.k0=kick;
  for(let q=0;q<S;q++)for(let i=0;i<NR;i++){const u=i/(NR-1),rt_=Math.exp(-u*u/.012),wa=27-19*Math.pow(u,.7)+36*late*u,wg=10+48*grip*sm((u-.70)/.2),w=(air?wa:wg)*(1+PD.low)+46*rt_,z=(air?.42:.13)+.6*rt_+.5*grip*sm((u-.70)/.2),a=1/(1+2*z*w*h+w*w*h*h),o=i*3;for(let k=0;k<3;k++){W[o+k]=(W[o+k]+w*w*(P[o+k]-X[o+k])*h)*a;X[o+k]+=W[o+k]*h}}
  // length holds: pull the stretch out from the back toward the tip
  for(let i=1;i<NR;i++){const o=i*3,l=Math.hypot(P[o]-P[o-3],P[o+1]-P[o-2],P[o+2]-P[o-1])*1.12+.004,dx=X[o]-X[o-3],dy=X[o+1]-X[o-2],dz=X[o+2]-X[o-1],d=Math.hypot(dx,dy,dz)||1e-6;if(d>l){const e=(l-d)/d*(1-grip*sm((i/(NR-1)-.6)/.2))*.6;X[o]+=dx*e;X[o+1]+=dy*e;X[o+2]+=dz*e}}
  for(let i=0;i<3;i++){const e=[1,.55,.2][i];for(let k=0;k<3;k++)X[i*3+k]+=(P[i*3+k]-X[i*3+k])*e}
  if(grip)for(let i=NR-6;i<NR;i++)for(let k=0;k<3;k++)X[i*3+k]+=(P[i*3+k]-X[i*3+k])*grip*.8;
  for(let i=0;i<NR;i++){const o=i*3,y=tH(X[o],X[o+2])+.026*SC;if(X[o+1]<y){X[o+1]=y;if(W[o+1]<0)W[o+1]*=-.15}}}
 // ---- shot off: whatever was cut becomes loose rope, thrashes for a second, then lies where it fell
 const freeCol=(p,i,q)=>{const y=tH(p[i],p[i+2])+.03;if(p[i+1]<y){p[i+1]=y;q[i]+=(p[i]-q[i])*.22;q[i+2]+=(p[i+2]-q[i+2])*.22;q[i+1]=y}};
 function loose(P,n,v0,v1,W0){let L=0;for(let i=1;i<n;i++)L+=Math.hypot(P[i*3]-P[i*3-3],P[i*3+1]-P[i*3-2],P[i*3+2]-P[i*3-1]);const R=rigRope(n,L),W=new Float32Array(n*3),ph=Math.random()*6,dr=Math.random()<.5?-1:1,b=Math.random()*6.28;for(let i=0;i<n;i++){const u=i/(n-1),o=i*3;for(let k=0;k<3;k++)W[o+k]=v0.getComponent(k)*(1-u)+v1.getComponent(k)*u+(W0?W0[o+k]*.6:0)}R.seed(P,W,1/60/TRG.sub);let t=0;
  R.go=dt=>{t+=dt;const a=.0085*Math.max(0,1-t/1.5)*Math.min(1,dt*60);if(a>0)for(let i=1;i<n;i++){const u=i/(n-1),s=Math.sin(i*.55-t*19*dr+ph)*a*(.3+u);R.p[i*3]+=Math.cos(b)*s;R.p[i*3+2]+=Math.sin(b)*s;R.p[i*3+1]+=Math.cos(i*.5-t*23+ph)*a*.9*(.2+u)}R.step(dt,null,null,freeCol,17)};return R}
 rig.sever=function(name,d){d.L=2.9;const v0=new V().copy(d.v).multiplyScalar(.8),v1=new V(),jobs=[],SC=group.scale.x;pos.copy(group.position);
  for(const f of TN)if(f.leg.name===name&&f.ready){const src=f.X||f.P;v1.set(Math.sin(Math.random()*6.28)*1.6,1.2+Math.random()*2,Math.cos(Math.random()*6.28)*1.6);const ya=group.rotation.y+f.a+(Math.random()-.5)*.5,sp=3.6+Math.random()*2.2;_o.set(Math.sin(ya)*sp,1.2+Math.random()*1.6,Math.cos(ya)*sp).addScaledVector(d.v,.12);v1.set(Math.sin(ya)*.9-Math.cos(ya)*f.sd*1.3,.5+Math.random(),Math.cos(ya)*.9+Math.sin(ya)*f.sd*1.3);const R=loose(src,NR,_o,v1,f.V);jobs.push(dt=>{R.go(dt);_r.set(.2,1,.1).normalize();f.t.write(R.p,NR,_r,null)})}
  for(const A of AM)if(A.on&&(A.u.name===name||A.f.name===name)){const cut=A.u.name===name?1:2,o0=cut===2?EL:0,n=N-o0;A.fg=cut===1&&gone(A.f);const Q=new Float32Array(A.P),R=loose(Q.slice(o0*3),n,v0,v1.set(0,2.5,0));jobs.push(dt=>{R.go(dt);Q.set(R.p,o0*3);_r.set(0,1,.3).normalize();dress(A,dt,Q,cut)})}
  // his own leg folds at the knee and ankle as it tumbles
  const g=d.g,kn=g.userData.knee,an=g.userData.ankle;if(kn){let k=kn.rotation.x,vk=9+Math.random()*6,a=an.rotation.x,va=-8;jobs.push(dt=>{const D=Math.min(dt,.033);vk+=(-46*(k-.55)-2.4*vk)*D;k=clamp(k+vk*D,.02,2.1);va+=(-60*(a-.3)-2.6*va)*D;a=clamp(a+va*D,-.5,1);kn.rotation.x=k;an.rotation.x=a})}
  if(jobs.length)d.rag=dt=>{for(const j of jobs)j(dt)};
  if(PU&&(name==='legL'||name==='legR')){const sd=name==='legL'?-1:1;PD.vz+=sd*3.4;PD.vy-=2.6;PD.vx-=1.6;kick=1;for(const L of LM){L.vx+=(Math.random()-.5)*7;L.vz+=(Math.random()-.5)*5;L.vk+=5}for(const f of TN)if(f.leg.name!==name&&f.V)for(let i=0;i<NR;i++){const b=Math.sin(Math.PI*i/(NR-1))*2.6;f.V[i*3]+=(Math.random()-.5)*b;f.V[i*3+1]-=b;f.V[i*3+2]+=(Math.random()-.5)*b}}};
 rig.step=function(dt,x){group.updateMatrixWorld(true);pos.copy(group.position);fwd.set(Math.sin(group.rotation.y),0,Math.cos(group.rotation.y));T+=dt;
  const SC=group.scale.x,want=x.walk?Math.max(0,x.speed):0;if(first){last.copy(pos);first=false}_a.copy(pos).sub(last);_a.y=0;last.copy(pos);const mv=_a.length(),ex=want*dt;
  if(dt>0){if(ex>1e-5&&mv<ex*.2){for(const f of TN)f.tip.addScaledVector(fwd,-ex);_b.copy(fwd).multiplyScalar(want)}else if(mv<1)_b.copy(_a).multiplyScalar(1/dt);else _b.set(0,0,0);vel.lerp(_b,Math.min(1,dt*8))}   // on a turntable the ground slides instead
  rig.spd+=((x.mode==='crawl'?0:vel.length()/SC)-rig.spd)*Math.min(1,dt*6);const sp_=Math.min(1.6,rig.spd);
  root.position.y=0;group.updateMatrixWorld(true);
  const raw=.50+1.0*kick;avg+=(raw-avg)*Math.min(1,dt*.8);rig.surge=clamp(raw/Math.max(.3,avg),.45,1.9);
  rig.planted=0;for(const f of TN){if(gone(f.leg))continue;(PU?stilt:tentacle)(f,dt,sp_);if(f.sw<0)rig.planted++}for(const A of AM)arm(A,dt,x)};
 // dead: every curve becomes a rope and falls with the body
 rig.limp=function(dt){if(!group.parent)return;group.updateMatrixWorld(true);pos.copy(group.position);const SC=group.scale.x,gy=group.position.y,fl=(p,i,q)=>{const y=gy+.03;if(p[i+1]<y){p[i+1]=y;q[i]+=(p[i]-q[i])*.35;q[i+2]+=(p[i+2]-q[i+2])*.35}};
  for(const f of TN){if(gone(f.leg)||!f.ready)continue;if(!f.rope){let L=f.L*SC;const Z=f.X||f.P;if(PU){L=0;for(let i=3;i<NR*3;i+=3)L+=Math.hypot(Z[i]-Z[i-3],Z[i+1]-Z[i-2],Z[i+2]-Z[i-1])}f.rope=rigRope(NR,L);if(f.V)for(let i=0;i<NR;i++){const b=Math.sin(Math.PI*i/(NR-1))*2.4;f.V[i*3]+=(Math.random()-.5)*b;f.V[i*3+1]+=b*Math.random();f.V[i*3+2]+=(Math.random()-.5)*b}f.rope.seed(Z,f.V,1/60/TRG.sub)}if(PU)hub(f,_a);else _a.set(Math.sin(f.a)*.084,.015,Math.cos(f.a)*.076).applyMatrix4(hips.matrixWorld);f.rope.step(dt,_a,null,fl,TRG.grav);_r.set(0,1,.2).normalize();f.t.write(f.rope.p,NR,_r,null)}
  for(const A of AM){if(!A.on||gone(A.u))continue;if(!A.limp){A.limp=rigRope(N,ds*(N-1)*SC);A.limp.seed(A.P)}_a.set(A.sd*AX[0],AX[1],AX[2]).applyMatrix4(torso.matrixWorld);A.limp.step(dt,_a,null,fl,TRG.grav);A.P.set(A.limp.p);_r.set(0,.3,1).normalize();dress(A,dt)}};
 // the solid body only: a corpse must not be propped up on its own loose vines
 rig.box=b=>{b.makeEmpty();let y=1e9;group.traverseVisible(o=>{if(!o.isMesh||o.userData.tube||!o.geometry.attributes.position)return;const p=o.geometry.attributes.position,e=o.matrixWorld.elements,A=p.array,n=A.length;for(let i=0;i<n;i+=15){const h=e[1]*A[i]+e[5]*A[i+1]+e[9]*A[i+2]+e[13];if(h<y)y=h}});b.min.set(0,y,0);b.max.set(0,y+1,0);return b};
 rig.tip=(sd,o)=>{const A=PU?AM[0]:AM[sd<0?0:1],b=A.P;return gone(A.f)||gone(A.u)||!A.on?null:o.set(b[(N-12)*3],b[(N-12)*3+1],b[(N-12)*3+2])};
 return rig}
