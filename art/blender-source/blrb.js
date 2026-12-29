const BRB={d:null,cache:null,scale:.92,TIP:[.500,.019],BRACE:.105,PULL:.40,NY:.030};
const rbS=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function rbGeo(){if(!BRB.cache){const P=[0xd2d6e0,0x8f93a6,0xf0f3f8, 0xb4b9c6,0x747890,0xd3d7e0, 0x858a9b,0x54586d,0xa9afbd, 0x4b4a5a,0x2e2d3b,0x67677a, 0x1d1c26,0x16151d,0x1d1c26, 0xf1e4cb,0xb497a0,0xfffaf0, 0x3f9a4c,0x1f5a4a,0x86d864, 0x63c152,0x2c7f50,0xb6ee76, 0xc05cf0,0x7030a8,0xf0a8ff, 0x7a4a3a,0x452a34,0xa86c4c, 0xffd95e,0xe08a30,0xfff3b0].map(c=>new THREE.Color(c)),o={};for(const n in BRB.d.m)o[n]=bspGeo(BRB.d.m[n],BRB.d.q,P);BRB.cache=o}return BRB.cache}
// limb flex: the outer half of the stave bends back towards the archer as the string is drawn
const rbBend=(y,z,f)=>{const a=Math.max(0,Math.abs(y)-.17)/.35,k=a*a;return[y-Math.sign(y)*k*f*.055,z+k*f*.115]};
function rbMat(uf){const m=new THREE.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uF=uf;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uF;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float a=max(0.,abs(transformed.y)-.17)/.35,k=a*a;transformed.y-=sign(transformed.y)*k*uF*.055;transformed.z+=k*uF*.115;}')};m.customProgramCacheKey=()=>'rbflex';return m}
function blBow(g,mz){const Q=rbGeo(),M=new THREE.MeshLambertMaterial({vertexColors:true}),uf={value:0},r=new THREE.Group();r.scale.setScalar(BRB.scale);g.add(r);const bw=new THREE.Mesh(Q.bow,rbMat(uf));bw.frustumCulled=false;r.add(bw);if(mz)mz.position.set(0,BRB.NY*BRB.scale,-.40*BRB.scale);
 // string: a twisted green tendril in two halves, tip to nock
 const SG=new THREE.CylinderGeometry(.0088,.0088,1,8,1);SG.translate(0,.5,0);const SM=new THREE.MeshLambertMaterial({color:0x3f8f4a,emissive:0x12301a}),st=[1,-1].map(()=>{const m=new THREE.Mesh(SG,SM);m.frustumCulled=false;r.add(m);return m});
 // one flower on the limb above the hand: six petals, one for each arrow
 const fz=y=>-.090*Math.cos(Math.min(y/.40,1)*Math.PI/2)+.070*Math.pow(Math.max(0,(y-.16)/.36),1.7),FL=new THREE.Group();r.add(FL);FL.add(new THREE.Mesh(Q.eye,M));FL.scale.setScalar(1.32);
 const B=[0,1,2,3,4,5].map(i=>{const h=new THREE.Group(),m=new THREE.Mesh(Q.petal,M);h.rotation.z=.26-i*Math.PI/3;m.position.y=.010;h.add(m);FL.add(h);return{m,h,k:1,to:1,v:0}});
 const ar=new THREE.Mesh(Q.arrow,M);r.add(ar);const _a=new THREE.Vector3(),_b=new THREE.Vector3(),_y=new THREE.Vector3(0,1,0),_q=new THREE.Quaternion();
 const H={r,bw,uf,B,ar,M,Q,hand:new THREE.Vector3(0,.03,.2),nock:new THREE.Vector3(),jab:0,ev:[],lm:6,lr:0,d:.4,dv:0,t:0,ft:9,vib:0,vv:0,grow:1,rz:0,rv:0,
  tick(dt,mag,add,kick,rel,ads){H.ev.length=0;dt=Math.min(dt,.05);H.t+=dt;mag=Math.min(6,mag);const X=(p,q)=>rbS((rel-p)/(q-p)),S=p=>H.lr<p&&rel>=p;
   if(kick){H.ft=0;H.rel0=H.d;H.vv-=26;H.rv-=1.1;H.grow=0}else H.ft+=dt;
   for(let i=0,n=Math.ceil(dt/.004);i<n;i++){const e=dt/n;H.vv+=(-5200*H.vib-20*H.vv)*e;H.vib+=H.vv*e;H.rv+=(-260*H.rz-17*H.rv)*e;H.rz+=H.rv*e}
   // loose -> the string snaps home; a new arrow grows out of the vine; the hand takes it and draws
   const f=H.ft,has=mag>0||rel>.9;let to;if(rel>0)to=.0;else if(!has)to=0;else if(f<.22)to=0;else to=ads>.3||f<3?1:.42;
   if(f<.03)H.d=0;else H.d+=(to-H.d)*Math.min(1,dt*(to>H.d?(f<1?7.5:4):10));if(to===1&&H.d>.97&&!H.full){H.full=true;if(f<3)H.ev.push('creak')}if(H.d<.6)H.full=false;
   if(has&&rel<=0&&f>.10)H.grow=Math.min(1,H.grow+dt*5.2);if(rel>0)H.grow=rel>.80?X(.80,.96):0;
   if(rel>0){if(H.lr<=0){H.m0=mag;H.add=Math.min(6-mag,add);H.dn=0}if(S(.10))H.ev.push('wilt');for(let i=0;i<6;i++){const at=.30+.09*i;if(S(at)&&i>=H.m0&&i<H.m0+H.add)H.ev.push('bloom')}}
   uf.value=H.d;const F=H.d,nz=BRB.BRACE+F*BRB.PULL+H.vib*.05;H.nock.set(0,BRB.NY,nz);
   [1,-1].forEach((s,i)=>{const [y,z]=rbBend(s*BRB.TIP[0],BRB.TIP[1],F);_a.set(0,y,z);_b.copy(H.nock).sub(_a);const l=_b.length();st[i].position.copy(_a);st[i].quaternion.setFromUnitVectors(_y,_b.multiplyScalar(1/l));st[i].scale.set(1,l,1)});
   ar.visible=has&&H.grow>.02;ar.position.set(.004,BRB.NY,nz);const g=H.grow;ar.scale.set(.35+.65*g,.35+.65*g,Math.max(.02,g));
   B.forEach((b,i)=>{const on=rel>0?(i<H.m0||rel>.30+.09*i&&i<H.m0+H.add):i<mag;b.to=on?1:0;const n=Math.ceil(dt/.008);for(let j=0;j<n;j++){const e=dt/n;b.v+=((b.to-b.k)*260-b.v*13)*e;b.k+=b.v*e}
    const o=Math.max(.02,b.k);b.m.visible=o>.06;b.m.scale.set(o,o,o);b.m.rotation.x=.25+(1-Math.min(1,o))*1.1+.05*Math.sin(H.t*1.7+i)});{const y0=.295,[yy,zz]=rbBend(y0,fz(y0),F);FL.position.set(0,yy,zz+.046);FL.rotation.set(-.42,.30,.04*Math.sin(H.t*1.3)+H.rz*3)}
   H.jab=rel>0?X(.05,.12)*(1-X(.90,.99))*0:0;H.hand.copy(H.nock);H.hand.z+=.012;H.lr=rel;H.lm=mag;r.position.z=H.rz*.6;r.rotation.x=H.rz*-.9;r.rotation.z=.16}};H.d=1;H.tick(.001,6,0,false,0,1);g.userData.bow=H;return H}
