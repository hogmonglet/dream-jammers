// ---- Blender-built Tendril, from the Dec 28 sketch
const BLT={d:null,g:{}};
{const C=[0x8d74cc,0x43337f, 0xb7a2ee,0x8d74cc, 0x6d5fd6,0x40359a, 0xb9b0ff,0x8478e0, 0x7667dc,0x463a9c, 0xd9a3b6,0x7d5484, 0xc06a86,0x8c4668, 0x2c2348,0x1a142e, 0x4a2140,0x33162e, 0xffffff,0xd9d4ee, 0x6d3f7c,0x6d3f7c, 0xa05a94,0xa05a94];BLT.pal=C.map(c=>new THREE.Color(c));BLT.yel=[0xfbff5c,0xa38a45,0xffffa8].map(c=>new THREE.Color(c))}
function bltGeo(n,pick){const k=n+(pick||'');if(BLT.g[k])return BLT.g[k];const d=BLT.d,m=d.m[n],b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),q=new Int16Array(b(m[0]).buffer),l=b(m[1]),P=[],C=[],yel=pick==='yel';
 const NN=[],F=enmSoft(d,n,[d.tc.map((c,i)=>['tc'+i,c]).concat([['tcs0'],['tcs1']]),d.hc.map((c,i)=>['hc'+i,c]).concat([['face']])],20,(yel?enmTwo:enmPair));for(let i=0;i<l.length;i++){const inn=l[i]===20;if(pick==='in'?!inn:pick==='out'?inn:false)continue;const[e0,e1]=((yel?enmTwo:enmPair))(l[i]),PL=yel?BLT.yel:BLT.pal,fk=yel?1:2,c0=(x=>[x.r*fk,x.g*fk,x.b*fk])(PL[e0]),c1=(x=>[x.r*fk,x.g*fk,x.b*fk])(PL[e1]||PL[e0]);for(let j=0;j<3;j++){const u=enmTone(F.S[i*3+j]);P.push(q[i*9+j*3]/d.q,q[i*9+j*3+1]/d.q,q[i*9+j*3+2]/d.q);NN.push(F.N[i*9+j*3],F.N[i*9+j*3+1],F.N[i*9+j*3+2]);for(let w=0;w<3;w++)C.push(c1[w]+(c0[w]-c1[w])*u)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));g.computeBoundingSphere();return BLT.g[k]=g}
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
 const ring=new Float32Array(R*S*3),rn=new Float32Array(R*S*3),nat=g.attributes.normal,cs=[];for(let k=0;k<S;k++)cs.push([Math.cos(k/S*6.2832),Math.sin(k/S*6.2832)]);
 // P: world points [x,y,z...] (n of them), ref: world vector the strips are lined up to, bulge(u): muscle wave
 const v=new THREE.Vector3(),inv=new THREE.Matrix4(),rf=new THREE.Vector3(),L=new Float32Array(R*3);
 function write(P,n,ref,bulge,i0=0){par.updateWorldMatrix(true,false);inv.copy(par.matrixWorld).invert();rf.copy(ref).transformDirection(inv);let cx=0,cy=0,cz=0;
  for(let i=0;i<R;i++){const x=i0+i/(R-1)*(n-1-i0),a=Math.min(n-2,Math.floor(x)),w=x-a;v.set(P[a*3]+(P[a*3+3]-P[a*3])*w,P[a*3+1]+(P[a*3+4]-P[a*3+1])*w,P[a*3+2]+(P[a*3+5]-P[a*3+2])*w).applyMatrix4(inv);L[i*3]=v.x;L[i*3+1]=v.y;L[i*3+2]=v.z;cx+=v.x;cy+=v.y;cz+=v.z}
  cx/=R;cy/=R;cz/=R;let br=0;
  for(let i=0;i<R;i++){const p=Math.max(0,i-1)*3,q=Math.min(R-1,i+1)*3;let tx=L[q]-L[p],ty=L[q+1]-L[p+1],tz=L[q+2]-L[p+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
   let d=rf.x*tx+rf.y*ty+rf.z*tz,bx=rf.x-tx*d,by=rf.y-ty*d,bz=rf.z-tz*d;l=Math.hypot(bx,by,bz);if(l<.05){bx=1-tx*tx;by=-tx*ty;bz=-tx*tz;l=Math.hypot(bx,by,bz)||1}bx/=l;by/=l;bz/=l;
   const nx=ty*bz-tz*by,ny=tz*bx-tx*bz,nz=tx*by-ty*bx,u=i/(R-1),r=rad(u)*(bulge?bulge(u):1),tw=tw0+(tw1-tw0)*u,ca=Math.cos(tw),sa=Math.sin(tw);
   for(let k=0;k<S;k++){const e=ridge?(ridge.call?ridge(k,S,u):1+ridge*Math.sin(k*2.4+u*9)):1,X=(cs[k][0]*ca-cs[k][1]*sa)*r*e,Y=(cs[k][0]*sa+cs[k][1]*ca)*r*e,o=(i*S+k)*3;ring[o]=L[i*3]+bx*X+nx*Y;ring[o+1]=L[i*3+1]+by*X+ny*Y;ring[o+2]=L[i*3+2]+bz*X+nz*Y;const qx=cs[k][0]*ca-cs[k][1]*sa,qy=cs[k][0]*sa+cs[k][1]*ca;rn[o]=bx*qx+nx*qy;rn[o+1]=by*qx+ny*qy;rn[o+2]=bz*qx+nz*qy}
   br=Math.max(br,Math.hypot(L[i*3]-cx,L[i*3+1]-cy,L[i*3+2]-cz)+r*1.2)}
  const A=pos.array,NA=nat.array;for(let i=0;i<id.length;i++){const o=id[i]*3;A[i*3]=ring[o];A[i*3+1]=ring[o+1];A[i*3+2]=ring[o+2];NA[i*3]=rn[o];NA[i*3+1]=rn[o+1];NA[i*3+2]=rn[o+2]}pos.needsUpdate=nat.needsUpdate=true;g.boundingBox=null;g.boundingSphere.center.set(cx,cy,cz);g.boundingSphere.radius=br}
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
// three roots, one per cord, each with a side rootlet, plus the dark patch they press into the road: one small mesh per braid
const CLR=13,CLB=5;
function clawMesh(par,mat,part,BK,GL){const R=CLR,S=5,Q=CLB,W=3,NM=R*S,NB=Q*W,NVR=3*(NM+NB),F=3*((R-1)*S*2+S-2+(Q-1)*W*2+1)+9,pos=new THREE.BufferAttribute(new Float32Array(F*9),3),C=new Float32Array(F*9),c=new THREE.Color(),id=new Uint16Array(F*3),ring=new Float32Array((NVR+10)*3);let f=0;
 const put=(a,b,d,h)=>{id[f*3]=a;id[f*3+1]=b;id[f*3+2]=d;c.setHex(h);for(let j=0;j<3;j++){C[f*9+j*3]=c.r*2;C[f*9+j*3+1]=c.g*2;C[f*9+j*3+2]=c.b*2}f++},tube=(o,R,S,gl)=>{for(let i=0;i<R-1;i++)for(let k=0;k<S;k++){const a=o+i*S+k,b=o+i*S+(k+1)%S,h=i>=R-gl?GL[k%2]:k===1||k===2?BK[2]:k===4?BK[1]:BK[0];put(a,b,a+S,h);put(b,b+S,a+S,h)}for(let k=1;k<S-1;k++)put(o+(R-1)*S,o+(R-1)*S+k,o+(R-1)*S+k+1,GL[0])};
 for(let t=0;t<3;t++)tube(t*(NM+NB),R,S,2);for(let t=0;t<3;t++)tube(t*(NM+NB)+NM,Q,W,2);
 for(let k=0;k<9;k++)put(NVR,NVR+1+(k+1)%9,NVR+1+k,0x12101f);
 const g=new THREE.BufferGeometry();pos.setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',pos);g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(F*9),3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1);
 const m=new THREE.Mesh(g,mat);m.userData.part=part;m.userData.key='bl';m.userData.tube=true;par.add(m);const V=THREE.Vector3,inv=new THREE.Matrix4(),v=new V(),T=new V(),N=new V(),B=new V(),U=new V(0,1,0);
 const rm=u=>u>.99?.010:(.038-.029*Math.pow(u,.70))*(1+.10*Math.sin(u*19))+.013*Math.exp(-Math.pow((u-.93)/.045,2)),rb=u=>u>.99?.006:.015-.008*u+.007*Math.exp(-Math.pow((u-.75)/.12,2));
 function skin(P,o0,R,S,rad,SC){for(let i=0;i<R;i++){const a=Math.max(0,i-1)*3,b=Math.min(R-1,i+1)*3,o=i*3;T.set(P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]).normalize();N.crossVectors(T,U);if(N.lengthSq()<.02)N.set(1,0,0).addScaledVector(T,-T.x);N.normalize();B.crossVectors(N,T);const r=rad(i/(R-1))*SC;for(let k=0;k<S;k++){const q=k/S*6.2832+.3,w=(o0+i*S+k)*3;v.set(P[o],P[o+1],P[o+2]).addScaledVector(N,Math.cos(q)*r).addScaledVector(B,Math.sin(q)*r).applyMatrix4(inv);ring[w]=v.x;ring[w+1]=v.y;ring[w+2]=v.z}}}
 // M[3], Q[3]: world points of the roots and rootlets; sh = where the dark patch lies, sr its radius
 function write(A,M,Bq,SC,sh,sr){par.updateWorldMatrix(true,false);inv.copy(par.matrixWorld).invert();for(let t=0;t<3;t++){skin(M[t],t*(NM+NB),R,S,rm,SC);skin(Bq[t],t*(NM+NB)+NM,Q,W,rb,SC)}
  for(let k=0;k<10;k++){const o=(NVR+k)*3,q=k*6.2832/9;v.copy(sh);if(k){v.x+=Math.cos(q)*sr;v.z+=Math.sin(q)*sr}v.y=tH(v.x,v.z)+.022;v.applyMatrix4(inv);ring[o]=v.x;ring[o+1]=v.y;ring[o+2]=v.z}
  const P=pos.array;for(let i=0;i<id.length;i++){const o=id[i]*3;P[i*3]=ring[o];P[i*3+1]=ring[o+1];P[i*3+2]=ring[o+2]}pos.needsUpdate=true;g.boundingBox=null;v.copy(A).applyMatrix4(inv);g.boundingSphere.center.copy(v);g.boundingSphere.radius=1.8}
 return{m,write}}
function tendrilRig(c){const PU=!!c.pup;const{group,root,hips,torso,head,upperArmL,upperArmR,forearmHandL,forearmHandR,legL,legR,M}=c,V=THREE.Vector3,TAU=6.28318;
 const mat=p=>{const m=M('half',p);m.vertexColors=true;return m},gone=g=>!!g.userData.detached,sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const BK=[0x7a69c4,0x3d3280,0xa99ee6],GR=[0x6d5fd6,0x382e8c,0xa79cff],LT=[0xb9b0ff,0x8478e0],GLW=[0xc9f4ff,0x7fd6ff];
 // three cords wound round each other: nine strips, a dark seam between every pair, and the whole section turns along the length so the seams spiral cleanly
 const cord=dp=>(k,S,u)=>{const w=1-sm((u-.86)*9);return 1+(k%3?.10:-dp)*w},CE=cord(.34),pal=(C,tip)=>(a,u,k)=>u>tip?(k%3===2?GLW[1]:GLW[0]):k%3===0?C[1]:k%3===1?C[2]:C[0];
 const bulb=(u,c,w,r)=>r*Math.exp(-Math.pow((u-c)/w,2));   // synaptic knob at the end of every root and arm
 // ---- six root tentacles: long pair at the sides (the sketch), a pair in front, a pair behind
 const NR=26,TN=(PU?[[-1,.92,1.10,0],[1,.92,1.10,1],[-1,1.68,1.20,1],[1,1.68,1.20,0],[-1,2.62,.98,0],[1,2.62,.98,1]]:[[-1,.50,.56,1.02],[1,.50,.56,1.02],[-1,1.45,.70,1.24],[1,1.45,.70,1.24],[-1,2.50,.62,1.10],[1,2.50,.62,1.10]]).map(([sd,ang,R,L],i)=>{const leg=sd<0?legL:legR,rad=PU?u=>.074-.034*sm(u*1.15):u=>(.104-.036*sm(u*3.0))*(1-Math.pow(u,1.25)*.90)+bulb(u,.955,.032,.034)*(u>.995?.25:1),t=rigTube(leg,mat(leg.name),leg.name,34,9,rad,pal(BK,PU?9:.915),CE,0,PU?26:15);
  return{i,sd,tri:L,cl:PU?clawMesh(leg,mat(leg.name),leg.name,BK,GLW):null,G:[new V(),new V(),new V()],a:sd*ang,R,L,leg,t,tip:new V(),from:new V(),to:new V(),sw:-1,st:Math.random(),land:0,ph:Math.random()*TAU,P:new Float32Array(NR*3),rope:null,ready:false}});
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
  for(const L of LM){const w=(L.g===upperArmL?26:17)*lf;for(let q=0;q<2;q++){const h=D/2;L.vx+=(-w*(L.x-.05)+HB.f*.62-5.2*L.vx)*h;L.x=clamp(L.x+L.vx*h,-1.15,1.15);L.vz+=(-w*(L.z-L.s*.05)-HB.s*.55-5.2*L.vz)*h;L.z+=L.vz*h;if(L.z*L.s<-.16){L.z=-.16*L.s;L.vz*=-.3}L.z=clamp(L.z,-.8,.8);L.vk+=(-34*(L.k-L.b)-8.0*L.vk-L.vx*5)*h;L.k+=L.vk*h;if(L.k<.04){L.k=.04;L.vk*=-.35}if(L.k>1.9){L.k=1.9;L.vk*=-.3}}}}
 const PD={x:0,vx:0,z:0,vz:0,ly:0,lv:0,y:0,vy:0,aw:0,tw:0,tt:2,low:0,rise:.64,roll:0,sx:0};rig.PD=PD;rig.lowT=0;
 if(PU)rig.pose=function(dt,x){rig.mode=x.mode;T0+=dt;const sp_=Math.min(1.4,rig.spd),at=x.atk,A=x.ATK,D=Math.min(dt,.033);kick*=Math.exp(-dt*5);
  let tw=0,tl=0;if(at){const u=at.t;tw=u<A.wind?.55*sm(u/A.wind):u<A.wind+A.swipe?.55-1.35*sm((u-A.wind)/A.swipe):-.80*(1-sm((u-A.wind-A.swipe)/A.follow));tl=u<A.wind?-.22*sm(u/A.wind):.34*(1-sm((u-A.wind-A.swipe)/A.follow))}
  rig.lowT-=dt;PD.low+=((rig.lowT>0?1:0)-PD.low)*Math.min(1,dt*3.2);const crawl=x.mode==='crawl',one=x.mode==='hop'?(gone(legL)?-1:1):0;
  // he is a weight on a string: whatever the braids do, he follows late and swings past
  dangle(D);const ax=-vel.length()*.07-tl*.5;PD.vx+=(-20*(PD.x-ax)-7.5*PD.vx)*D;PD.x+=PD.vx*D;let lean=0,np=0;for(const f of TN)if(f.sw<0&&!gone(f.leg)){lean+=f.sd;np++}lean=np?lean/np:0;PD.vz+=(-17*(PD.z-lean*.11-.03*Math.sin(T0*.9))-7*PD.vz)*D;PD.z=clamp(PD.z,-.55,.55);PD.x=clamp(PD.x,-.6,.6);PD.z+=PD.vz*D;
  const want=(crawl?-.34:PD.rise*(1-PD.low)-(one?.30:0))+.018*Math.sin(T0*1.5)-.035*kick;PD.vy+=(-52*(PD.y-want)-12.5*PD.vy)*D;PD.y+=PD.vy*D;PD.roll+=(one*.42-PD.roll)*Math.min(1,dt*4);
  PD.aw+=((at||rig.grab?1:0)-PD.aw)*Math.min(1,dt*(at||rig.grab?9:1.6));PD.tt-=dt;if(PD.tt<0){PD.tt=1.2+Math.random()*3.4;PD.tw=1}PD.tw*=Math.exp(-dt*7);const j=PD.tw*Math.sin(T0*47),W=PD.aw,sw=Math.sin(T0*1.15);
  SW+=dt*6.2832*(gm?1/cyc:.27);const am=(.60+.40*Math.min(1,sp_*1.6))*(1-.8*PD.low)*(1-.55*W),s1=l=>am*Math.sin(SW-l),s2=l=>am*Math.sin(SW*2-l),rz=.24*s1(.8),rx=.10*s2(1.1);
  if(crawl){hips.position.set(0,.17,0);torso.rotation.set(1.15,.1*sw,.08*sw);head.rotation.set(-.7,.2*sw,.3);return}
  hips.position.set(PD.z*.50+.095*s1(0)+.50*Math.sin(rz),.51+PD.y+.030*s2(.6),PD.x*-.22+.055*s2(.2)-.50*Math.sin(rx));hips.rotation.set(.04+PD.x*.6+rx,.06*Math.sin(T0*.7)-PD.z*.5+.24*s1(1.2),-PD.z*.60+PD.roll*.6+rz);
  torso.rotation.set(.20+PD.x*.5+tl*.8,.10*sw+tw*.7+PD.z*.3-.10*s1(1.2),PD.z*.35+PD.roll*.3-rz*.55+.06*s1(.1));
  head.rotation.set((.44-PD.x*1.1)*(1-W)-.12*W+.10*j+.15*s2(1.8),.20*(1-W)*Math.sin(T0*.7)-tw*.4+.12*j+.16*s1(2.2),(.34+PD.z*1.4)*(1-W)+.32*s1(1.9)+.10*W*Math.sin(T0*23)+.16*j);
  if(!gone(upperArmL)){upperArmL.rotation.set(LM[2].x-.1+W*-.25+.20*j+.22*s2(2.2),0,-.10+LM[2].z+Math.min(.04,.20*s1(1.9)));if(!gone(forearmHandL))forearmHandL.rotation.set(-LM[2].k*.9-.5*PD.tw-.14*(am+s2(3)),0,.05)}
  for(const L of LM.slice(0,2)){const l=L.g;if(gone(l))continue;const k=1-PD.low*.7;l.rotation.set((L.x-hips.rotation.x*.7)*k-.12*PD.low+.17*s2(2+L.s*.35),0,L.s*.05+L.z*k-hips.rotation.z*.7+.25*s1(1.9));l.userData.knee.rotation.x=L.k*k+.16*(am+s2(2.9+L.s*.4))+.35*PD.tw*(L.s<0?1:0);l.userData.ankle.rotation.x=(.45+clamp(L.vk*.05,-.35,.5))*k}};
 let T0=Math.random()*9,SW=Math.random()*6;const CM=[new V(),new V(),new V()],CE_=[new V(),new V(),new V()],CD=new V(),CA=new V(),C1=new V(),C2=new V(),CS=new V();
 // ---- the walk (Colin: like Doc Ock). Strong arms, not springs. Two of the six move at a time: coil up, reach over, hang for a beat, stab straight down. The other four are pillars and the body glides between them
 const GP=[0,.70,.36,.04,.67,.33];let GT_=Math.random(),cyc=1.3,gm=false;
 function gait(dt,sp_){const v=vel.length();gm=sp_>.05;cyc=clamp(2.0*group.scale.x/Math.max(.05,v),.70,1.75);const g0=GT_;if(gm)GT_=(GT_+dt/cyc)%1;for(const f of TN){const a=(g0+1-GP[f.i])%1,b=(GT_+1-GP[f.i])%1;f.due=gm&&b<a}}
 function stilt(f,dt,sp_){const SC=group.scale.x,lo=PD.low;hub(f,_a);const ca=Math.cos(group.rotation.y),sa=Math.sin(group.rotation.y),RR=f.R*1.18*(1-.66*lo)*SC,lx=Math.sin(f.a)*RR,lz=Math.cos(f.a)*RR*1.30+(.06*(1-lo))*SC;_o.set(pos.x+lx*ca+lz*sa,0,pos.z-lx*sa+lz*ca);
  if(!f.ready||Math.hypot(f.tip.x-_o.x,f.tip.z-_o.z)>2.6*SC){f.tip.copy(_o);f.tip.y=tH(_o.x,_o.z);f.ready=true;f.sw=-1}
  f.st+=dt;f.land=Math.max(0,f.land-dt*4);
  if(f.sw<0){const dev=Math.hypot(f.tip.x-_o.x,f.tip.z-_o.z);let n=0;for(const o of TN)if(o!==f&&o.sw>=0&&!gone(o.leg))n++;if(f.due||dev>1.25*SC||!gm&&dev>.40*SC&&n<2&&f.st>.15){f.sw=0;f.dur=gm?clamp(cyc*.38,.28,.62):.5;f.from.copy(f.tip);f.to.copy(_o)}}
  let lift=0,cock=0;if(f.sw>=0){f.sw+=dt/f.dur;const u=Math.min(1,f.sw);
   if(u<.74){f.to.copy(_o);if(gm)f.to.addScaledVector(vel,(1-u)*f.dur+.30*cyc);_b.copy(f.to).sub(_o);_b.y=0;_b.clampLength(0,.95*SC);f.to.copy(_o).add(_b);f.to.y=tH(f.to.x,f.to.z)}
   const e=sm((u-.15)/.60);f.tip.lerpVectors(f.from,f.to,e);lift=(u<.72?sm(u/.40):1-Math.pow((u-.72)/.28,1.9))*(1-.72*lo);cock=sm(u/.3)*(1-sm((u-.70)/.2));
   if(u>=1){f.sw=-1;f.tip.copy(f.to);f.st=0;f.land=1;lift=0;cock=0;if(gm){kick=Math.min(1,kick+.45);const d=Math.hypot(P.x-f.tip.x,P.z-f.tip.z);if(d<14&&!rig.quiet)sfx('cr_hand',clamp(1-d/14,.05,1)*.55,0,.06)}}}
  f.lf=lift;f.ck=cock;const air=f.sw>=0,tx=f.tip.x,tz=f.tip.z,ty=f.tip.y+(.185-(air?0:.065*sm(f.st/.13)+.010*Math.sin(T*2+f.ph)))*SC+lift*.90*SC,dx=tx-_a.x,dz=tz-_a.z,d=Math.hypot(dx,dz)||1e-3,ux=dx/d,uz=dz/d,h=Math.max(.1,_a.y-ty),kn=(.80-.58*lo)*SC+lift*.42*SC,nm=NR;
  // up and out of the back, a hard high elbow, then a straight pillar to the ground. In the air the end hooks over like a striking snake
  const bx=_a.x+ux*(.12*SC+d*.46),bz=_a.z+uz*(.12*SC+d*.46),by=_a.y+kn,oc=-d*.13*(1-cock)+.36*cock*SC,cx=tx+ux*oc,cz=tz+uz*oc,cy=ty+h*(.62+.10*cock)+.30*cock*SC;
  for(let i=0;i<nm;i++){const u=i/(nm-1),v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,e=u*u*u,o=i*3,en=Math.sin(Math.PI*u)*SC,w=en*(.036*Math.sin(u*7-T*2.1+f.ph)+.014*Math.sin(u*13-T*3.3+f.ph*2)),w2=en*.026*Math.sin(u*5.5-T*1.6+f.ph*1.7);f.P[o]=a*_a.x+b*bx+c*cx+e*tx-uz*w+ux*w2;f.P[o+1]=a*_a.y+b*by+c*cy+e*ty;f.P[o+2]=a*_a.z+b*bz+c*cz+e*tz+ux*w+uz*w2}
  follow(f,dt);_r.set(-uz,0,ux);const st=f.st;const pl=(T*.55+f.ph)%1.5;f.t.write(f.X,NR,_r,u=>1+(air?0:.20*Math.exp(-Math.pow((u-(1-st*2.6))/.09,2)))+.13*Math.exp(-Math.pow((u-1.2+pl)/.10,2)));claw(f,SC,ux,uz,dt)}
 // the foot: roots. Bundled and trailing while it travels, open before it strikes, then they creep out along the road and take hold. Leaving, the ankle goes first and the tips let go last
 const RP=[0,1,2].map(()=>new Float32Array(CLR*3)),RB=[0,1,2].map(()=>new Float32Array(CLB*3));
 function rootAir(f,k,open,L,P){const S0=f.rs[k],so=Math.sin(open);for(let i=0;i<CLR;i++){const u=i/(CLR-1),q=k*2.094+u*(1.5-open)*1.3+.35*Math.sin(u*5-T*2.4+S0.p),al=L*u*(1-.42*so*u),rd=(.018*SCg+L*u*(so*.80*(1-.30*u)))*(1-.0*u)+.020*SCg*Math.sin(u*7+S0.p)*u,c=Math.cos(q)*rd,s=Math.sin(q)*rd,o=i*3;P[o]=CA.x+CD.x*al+C1.x*c+C2.x*s;P[o+1]=CA.y+CD.y*al+C1.y*c+C2.y*s;P[o+2]=CA.z+CD.z*al+C1.z*c+C2.z*s}}
 let SCg=1;
 function rootlets(f,gr){const SC=SCg;for(let k=0;k<3;k++){const P=RP[k],B=RB[k],S0=f.rs[k],a=S0.b*3;_b.set(P[a+3]-P[a-3],P[a+4]-P[a-2],P[a+5]-P[a-1]).normalize();_c.set(-_b.z,0,_b.x);if(_c.lengthSq()<.05)_c.copy(C1);_c.normalize();for(let i=0;i<CLB;i++){const t=i/(CLB-1),l=S0.bl*SC*t*(f.gl||1),sd=S0.s*(.85*t-.30*t*t+.12*Math.sin(t*5+S0.p)*t),o=i*3;B[o]=P[a]+_b.x*l*.62+_c.x*sd*S0.bl*SC*(f.gl||1);B[o+2]=P[a+2]+_b.z*l*.62+_c.z*sd*S0.bl*SC*(f.gl||1);const y=P[a+1]+_b.y*l*.62,gy=tH(B[o],B[o+2])+.010*SC;B[o+1]=Math.max(gy,y+(gy-y)*gr*Math.min(1,t*2))}}}
 function seedRoots(f){if(!f.rs)f.rs=[0,1,2].map(k=>({L:[1.10,.86,1.0][(k+f.i)%3]*(.92+Math.random()*.16),p:Math.random()*6.28,s:Math.random()<.5?-1:1,w:.50+Math.random()*.25,c:1.05+Math.random()*1.0,b:4+Math.floor(Math.random()*3),bl:.16+Math.random()*.08}))}
 function claw(f,SC,ux,uz,dt){const X=f.X,n=NR*3,u=f.sw,air=u>=0;SCg=SC;seedRoots(f);CA.set(X[n-3],X[n-2],X[n-1]);CD.set(X[n-3]-X[n-12],X[n-2]-X[n-11],X[n-1]-X[n-10]).normalize();
  const yaw=Math.atan2(uz,ux),open=air?.14+.95*sm((u-.42)/.28):.95;f.gl=f.gl===undefined?1:f.gl+((air&&u<.86?.62:1)-f.gl)*(1-Math.exp(-dt*(air?9:5.5)));
  if(f.gs&&Math.hypot(f.gx-CA.x,f.gz-CA.z)>.62*SC&&!(air&&u>.2&&u<.84))f.gs=false;   // moved by the game, not by walking
  if(air&&u>.8){f.gx=f.to.x;f.gz=f.to.z;f.gy=yaw;f.gs=true}else if(!f.gs){f.gx=f.tip.x;f.gz=f.tip.z;f.gy=yaw;f.gs=true}
  C1.set(ux,0,uz).addScaledVector(CD,-(ux*CD.x+uz*CD.z)).normalize();C2.crossVectors(CD,C1);
  const gr=!air?1:u<.5?1-sm((u-.04)/.20):sm((u-.84)/.16);
  for(let k=0;k<3;k++){const P=RP[k],S0=f.rs[k],L=.60*SC*S0.L*f.gl;rootAir(f,k,open,L*.72,P);if(gr>0){let x=f.gx,z=f.gz;const ds=L/(CLR-1),al=.05*Math.sin(T*1.7+S0.p);for(let i=0;i<CLR;i++){const v=i/(CLR-1),o=i*3,g=!air?1:u<.5?1-sm((u-.03-.10*v)/.14):gr;if(i){const h=f.gy+k*2.094+S0.w*Math.sin(v*6.5+S0.p)*sm(v*3)+S0.s*S0.c*Math.pow(v,2.2)+al*v;x+=Math.cos(h)*ds;z+=Math.sin(h)*ds}
     const gh=tH(x,z)+(.020-.010*v)*SC,arch=1-sm((v-.02)/.36),y=gh+Math.max(0,CA.y-gh)*arch+.020*SC*Math.max(0,Math.sin(v*11+S0.p))*sm((v-.3)*4)*(1-v);P[o]+=(x-P[o])*g;P[o+1]+=(y-P[o+1])*g;P[o+2]+=(z-P[o+2])*g}}
   P[0]=CA.x;P[1]=CA.y;P[2]=CA.z;for(let i=1;i<CLR;i++){const o=i*3;P[o+1]=Math.max(P[o+1],tH(P[o],P[o+2])+.010*SC)}}
  rootlets(f,gr);CS.set(f.tip.x,0,f.tip.z);f.cl.write(CA,RP,RB,SC,CS,SC*(air?.27-.14*(f.lf||0):.27+.04*sm(f.st/.3)))}
 // a dead or cut braid: the roots hang loose off the end
 function clawLimp(f,X,SC){const n=NR*3;SCg=SC;seedRoots(f);CA.set(X[n-3],X[n-2],X[n-1]);CD.set(X[n-3]-X[n-9],X[n-2]-X[n-8],X[n-1]-X[n-7]);if(CD.lengthSq()<1e-6)CD.set(0,-1,0);CD.normalize();C1.set(-CD.z,.05,CD.x);C1.addScaledVector(CD,-C1.dot(CD)).normalize();C2.crossVectors(CD,C1);for(let k=0;k<3;k++){const P=RP[k];rootAir(f,k,.55,.42*SC*f.rs[k].L,P);for(let i=1;i<CLR;i++){const o=i*3,q=i/(CLR-1),gh=tH(P[o],P[o+2])+.014*SC;P[o+1]=Math.max(gh,P[o+1]-.10*SC*q*q)}}rootlets(f,0);CS.copy(CA);f.cl.write(CA,RP,RB,SC,CS,.001)}
 // muscle, not elastic: each point chases its place and stops there. The far end is a touch later than the root while it reaches, and that is all the looseness there is
 function follow(f,dt){const P=f.P,SC=group.scale.x,n=NR*3;if(!f.X){f.X=new Float32Array(P);f.V=new Float32Array(n);f.O=new Float32Array(P)}const X=f.X,air=f.sw>=0;if(Math.hypot(X[0]-P[0],X[1]-P[1],X[2]-P[2])>1.5)X.set(P);f.O.set(X);
  const strike=air?sm((f.sw-.66)/.2):1;for(let i=0;i<NR;i++){const u=i/(NR-1),k=1-Math.exp(-dt*(60-(air?42:22)*(1-strike)*u-(air?0:26*Math.sin(Math.PI*u)*Math.exp(-f.st*6)))),o=i*3;for(let c=0;c<3;c++)X[o+c]+=(P[o+c]-X[o+c])*k}
  for(let i=0;i<4;i++){const e=1-i/4;for(let c=0;c<3;c++)X[i*3+c]+=(P[i*3+c]-X[i*3+c])*e}
  if(!air)for(let i=NR-2;i<NR;i++)for(let c=0;c<3;c++)X[i*3+c]=P[i*3+c];
  for(let i=0;i<NR;i++){const o=i*3,y=tH(X[o],X[o+2])+.026*SC;if(X[o+1]<y)X[o+1]=y}
  if(dt>1e-4)for(let i=0;i<n;i++)f.V[i]=clamp((X[i]-f.O[i])/dt,-6,6)}
 // ---- shot off: whatever was cut becomes loose rope, thrashes for a second, then lies where it fell
 const freeCol=(p,i,q)=>{const y=tH(p[i],p[i+2])+.03;if(p[i+1]<y){p[i+1]=y;q[i]+=(p[i]-q[i])*.22;q[i+2]+=(p[i+2]-q[i+2])*.22;q[i+1]=y}};
 function loose(P,n,v0,v1,W0){let L=0;for(let i=1;i<n;i++)L+=Math.hypot(P[i*3]-P[i*3-3],P[i*3+1]-P[i*3-2],P[i*3+2]-P[i*3-1]);const R=rigRope(n,L),W=new Float32Array(n*3),ph=Math.random()*6,dr=Math.random()<.5?-1:1,b=Math.random()*6.28;for(let i=0;i<n;i++){const u=i/(n-1),o=i*3;for(let k=0;k<3;k++)W[o+k]=v0.getComponent(k)*(1-u)+v1.getComponent(k)*u+(W0?W0[o+k]*.6:0)}R.seed(P,W,1/60/TRG.sub);let t=0;
  R.go=dt=>{t+=dt;const a=.0085*Math.max(0,1-t/1.5)*Math.min(1,dt*60);if(a>0)for(let i=1;i<n;i++){const u=i/(n-1),s=Math.sin(i*.55-t*19*dr+ph)*a*(.3+u);R.p[i*3]+=Math.cos(b)*s;R.p[i*3+2]+=Math.sin(b)*s;R.p[i*3+1]+=Math.cos(i*.5-t*23+ph)*a*.9*(.2+u)}R.step(dt,null,null,freeCol,17)};return R}
 rig.sever=function(name,d){d.L=2.9;const v0=new V().copy(d.v).multiplyScalar(.8),v1=new V(),jobs=[],SC=group.scale.x;pos.copy(group.position);
  for(const f of TN)if(f.leg.name===name&&f.ready){const src=f.X||f.P;v1.set(Math.sin(Math.random()*6.28)*1.6,1.2+Math.random()*2,Math.cos(Math.random()*6.28)*1.6);const ya=group.rotation.y+f.a+(Math.random()-.5)*.5,sp=3.6+Math.random()*2.2;_o.set(Math.sin(ya)*sp,1.2+Math.random()*1.6,Math.cos(ya)*sp).addScaledVector(d.v,.12);v1.set(Math.sin(ya)*.9-Math.cos(ya)*f.sd*1.3,.5+Math.random(),Math.cos(ya)*.9+Math.sin(ya)*f.sd*1.3);const R=loose(src,NR,_o,v1,f.V);jobs.push(dt=>{R.go(dt);_r.set(.2,1,.1).normalize();f.t.write(R.p,NR,_r,null);if(f.cl)clawLimp(f,R.p,SC)})}
  for(const A of AM)if(A.on&&(A.u.name===name||A.f.name===name)){const cut=A.u.name===name?1:2,o0=cut===2?EL:0,n=N-o0;A.fg=cut===1&&gone(A.f);const Q=new Float32Array(A.P),R=loose(Q.slice(o0*3),n,v0,v1.set(0,2.5,0));jobs.push(dt=>{R.go(dt);Q.set(R.p,o0*3);_r.set(0,1,.3).normalize();dress(A,dt,Q,cut)})}
  if(jobs.length)d.rag=dt=>{for(const j of jobs)j(dt)};
  if(PU&&(name==='legL'||name==='legR')){const sd=name==='legL'?-1:1;PD.vz+=sd*3.2;PD.vy-=3.2;PD.vx-=1.6;kick=1;for(const L of LM){L.vx+=(Math.random()-.5)*7;L.vz+=(Math.random()-.5)*5;L.vk+=5}}};
 rig.step=function(dt,x){group.updateMatrixWorld(true);pos.copy(group.position);fwd.set(Math.sin(group.rotation.y),0,Math.cos(group.rotation.y));T+=dt;
  const SC=group.scale.x,want=x.walk?Math.max(0,x.speed):0;if(first){last.copy(pos);first=false}_a.copy(pos).sub(last);_a.y=0;last.copy(pos);const mv=_a.length(),ex=want*dt;
  if(dt>0){if(ex>1e-5&&mv<ex*.2){for(const f of TN)f.tip.addScaledVector(fwd,-ex);_b.copy(fwd).multiplyScalar(want)}else if(mv<1)_b.copy(_a).multiplyScalar(1/dt);else _b.set(0,0,0);vel.lerp(_b,Math.min(1,dt*8))}   // on a turntable the ground slides instead
  rig.spd+=((x.mode==='crawl'?0:vel.length()/SC)-rig.spd)*Math.min(1,dt*6);const sp_=Math.min(1.6,rig.spd);
  root.position.y=0;group.updateMatrixWorld(true);
  const raw=PU?.85+.35*kick:.50+1.0*kick;avg+=(raw-avg)*Math.min(1,dt*.8);rig.surge=clamp(raw/Math.max(.3,avg),.45,1.9);
  rig.planted=0;if(PU)gait(dt,sp_);for(const f of TN){if(gone(f.leg))continue;(PU?stilt:tentacle)(f,dt,sp_);if(f.sw<0)rig.planted++}for(const A of AM)arm(A,dt,x)};
 // dead: every curve becomes a rope and falls with the body
 rig.limp=function(dt){if(!group.parent)return;group.updateMatrixWorld(true);pos.copy(group.position);const SC=group.scale.x,gy=group.position.y,fl=(p,i,q)=>{const y=gy+.03;if(p[i+1]<y){p[i+1]=y;q[i]+=(p[i]-q[i])*.35;q[i+2]+=(p[i+2]-q[i+2])*.35}};
  for(const f of TN){if(gone(f.leg)||!f.ready)continue;if(!f.rope){let L=f.L*SC;const Z=f.X||f.P;if(PU){L=0;for(let i=3;i<NR*3;i+=3)L+=Math.hypot(Z[i]-Z[i-3],Z[i+1]-Z[i-2],Z[i+2]-Z[i-1])}f.rope=rigRope(NR,L);if(f.V)for(let i=0;i<NR;i++){const b=Math.sin(Math.PI*i/(NR-1))*2.4;f.V[i*3]+=(Math.random()-.5)*b;f.V[i*3+1]+=b*Math.random();f.V[i*3+2]+=(Math.random()-.5)*b}f.rope.seed(Z,f.V,1/60/TRG.sub)}if(PU)hub(f,_a);else _a.set(Math.sin(f.a)*.084,.015,Math.cos(f.a)*.076).applyMatrix4(hips.matrixWorld);f.rope.step(dt,_a,null,fl,TRG.grav);_r.set(0,1,.2).normalize();f.t.write(f.rope.p,NR,_r,null);if(f.cl)clawLimp(f,f.rope.p,SC)}
  for(const A of AM){if(!A.on||gone(A.u))continue;if(!A.limp){A.limp=rigRope(N,ds*(N-1)*SC);A.limp.seed(A.P)}_a.set(A.sd*AX[0],AX[1],AX[2]).applyMatrix4(torso.matrixWorld);A.limp.step(dt,_a,null,fl,TRG.grav);A.P.set(A.limp.p);_r.set(0,.3,1).normalize();dress(A,dt)}};
 // the solid body only: a corpse must not be propped up on its own loose vines
 rig.box=b=>{b.makeEmpty();let y=1e9;group.traverseVisible(o=>{if(!o.isMesh||o.userData.tube||!o.geometry.attributes.position)return;const p=o.geometry.attributes.position,e=o.matrixWorld.elements,A=p.array,n=A.length;for(let i=0;i<n;i+=15){const h=e[1]*A[i]+e[5]*A[i+1]+e[9]*A[i+2]+e[13];if(h<y)y=h}});b.min.set(0,y,0);b.max.set(0,y+1,0);return b};
 rig.tip=(sd,o)=>{const A=PU?AM[0]:AM[sd<0?0:1],b=A.P;return gone(A.f)||gone(A.u)||!A.on?null:o.set(b[(N-12)*3],b[(N-12)*3+1],b[(N-12)*3+2])};
 return rig}
