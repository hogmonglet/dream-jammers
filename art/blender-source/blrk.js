const BRK={d:null,cache:null,scale:.80};
function rkGeo(){if(!BRK.cache){const PAL=[0xd2d6e0,0x8f93a6,0xe6e9f0, 0xb4b9c6,0x747890,0xd3d7e0, 0x858a9b,0x54586d,0xa9afbd, 0x4b4a5a,0x2e2d3b,0x67677a, 0x1d1c26,0x16151d,0x1d1c26, 0xe3b27a,0xa06a4c,0xf6d5a0, 0x7d4b39,0x4b2a30,0x9c6549, 0xbd6f3a,0x73382f,0xe0a062, 0x7c352c,0x4f1f28,0xa04a36, 0xf6e6c0,0xbf9f8d,0xffffff, 0xe8334a,0x961c40,0xff6a74, 0xcdeb33,0x86a53a,0xf0ff9a, 0x8296b8,0x4f5b84,0xaabfd9, 0xb9a48e,0x7c6470,0xdccdb2, 0x6f6a92,0x443f68,0xe9e6f2].map(c=>new THREE.Color(c)),o={};for(const n in BRK.d.m)o[n]=bspGeo(BRK.d.m[n],BRK.d.q,PAL);BRK.cache=o}return BRK.cache}
// the ball is cut out of the stock so it can squash when the arm hits it
function rkSplit(g,c,r){const P=g.attributes.position.array,o=[{},{}],nm=Object.keys(g.attributes);for(const k of o)for(const n of nm)k[n]=[];for(let i=0;i<P.length;i+=9){let x=0,y=0,z=0;for(let j=0;j<9;j+=3){x+=P[i+j]/3;y+=P[i+j+1]/3;z+=P[i+j+2]/3}const w=Math.hypot(x-c[0],y-c[1],z-c[2])<r?1:0;for(const n of nm){const a=g.attributes[n].array;for(let j=0;j<9;j++)o[w][n].push(a[i+j]-(w&&n==='position'?c[j%3]:0))}}
 return o.map(k=>{const q=new THREE.BufferGeometry();for(const n of nm)q.setAttribute(n,new THREE.Float32BufferAttribute(k[n],3));return q})}
const rkS=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function blRock(g,mz){const Q=rkGeo(),M=new THREE.MeshLambertMaterial({vertexColors:true}),r=new THREE.Group(),SP=[0,.034,-.115],BC=[0,.164,-.258],TOP=-1.72;r.scale.setScalar(BRK.scale);g.add(r);
 if(!Q.bat)[Q.wood,Q.bat]=rkSplit(Q.stock,BC,.0505);r.add(new THREE.Mesh(Q.wood,M));const ball=new THREE.Mesh(Q.bat,M);ball.position.set(...BC);r.add(ball);
 const sp=new THREE.Group();sp.position.set(...SP);sp.add(new THREE.Mesh(Q.spring,M));r.add(sp);const a=new THREE.Group();a.position.copy(sp.position);r.add(a);a.add(new THREE.Mesh(Q.arm,M));const k=new THREE.Mesh(Q.rocks,M);r.add(k);const big=new THREE.Mesh(BRK.bg||Q.rocks,M);big.visible=false;big.position.set(-.005,.250,.268);big.scale.set(.135,.130,.135);k.add(big);
 mz.position.set(0,.40*BRK.scale,-.16*BRK.scale);
 const H={r,a,k,sp,ball,big,hand:new THREE.Vector3(-.1,.1,.2),jab:0,ev:[],an:0,av:0,sq:0,sv:0,dp:0,dv:0,lz:0,lv:0,lm:1,lr:0,full:true,scale:BRK.scale,
  set(t){a.rotation.x=t;sp.rotation.x=t*.5;const w=1-.10*Math.min(1,-t/1.72);sp.scale.set(1,w,w)},
  tick(dt,mag,kick,rel){H.ev.length=0;dt=Math.min(dt,.05);if(kick){H.fly=true;H.av=-10;H.full=false;H.lv-=1.1}
   const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;for(let i=0;i<n;i++){H.sv+=(-900*H.sq-15*H.sv)*h;H.sq+=H.sv*h;H.dv+=(-700*H.dp-22*H.dv)*h;H.dp+=H.dv*h;H.lv+=(-170*H.lz-15*H.lv)*h;H.lz+=H.lv*h;
    if(H.fly){H.av-=900*h*(H.an>TOP?1:0);H.an+=H.av*h;if(H.an<TOP-.06){H.an=TOP-.06;if(H.av<-3){H.sv+=Math.min(9,-H.av*.24);H.lv+=1.0;if(!H.bk)H.ev.push('ball');H.bk=1}H.av*=-.30}}}
   const X=(p,q)=>rkS((rel-p)/(q-p));
   if(rel>0){if(H.lr<=0){H.a0=H.an;H.fly=false;H.av=0}const S=(p)=>H.lr<p&&rel>=p;H.an=H.a0*(1-X(.13,.42));if(S(.13))H.ev.push('pull');if(S(.42)){H.ev.push('latch');H.dv-=1.6;H.lv+=.5}if(S(.80)){H.full=true;H.ev.push('drop');H.dv+=2.6;H.lv+=.35}
    H.jab=X(.02,.12)*(1-X(.44,.54))+X(.64,.74)*(1-X(.84,.95));
    if(rel<.6){const t=H.an+H.dp,y=.10,z=.36;H.hand.set(-.17,SP[1]+y*Math.cos(t)-z*Math.sin(t),SP[2]+y*Math.sin(t)+z*Math.cos(t))}else H.hand.set(-.06,.36,.16)}
   else{H.jab=0;if(H.lr>0&&mag>0){H.fly=false;H.an=0;H.full=true;H.bk=0}else if(H.lr>0&&mag<=0){H.fly=true;H.av=0}if(mag>0&&!kick&&mag>=H.lm){if(H.an!==0&&!H.fly)H.an=0;if(!H.full||H.fly){H.fly=false;H.an=0;H.av=0;H.full=true}H.bk=0}if(mag<=0&&H.full){H.full=false;H.an=TOP;H.fly=true}}
   H.lr=rel;H.lm=mag;const an=H.an+H.dp;H.set(an);
   ball.scale.set(1+H.sq*.6,1+H.sq*.6,Math.max(.45,1-H.sq*1.3));r.position.z=H.lz*.9;r.rotation.x=H.lz*1.5;
   const hv=rel>.62&&rel<.80;k.visible=H.full||hv;if(hv){const u=X(.64,.74),v=Math.max(0,(rel-.74)/.06);k.scale.setScalar(.62+.38*v);const c=1-k.scale.x;k.position.set(-.05*(1-v)*1-.12*(1-u),SP[1]+.17*(1-v*v)+c*.13-.42*(1-u),SP[2]+c*.26-.04*(1-v));k.rotation.set(0,0,0)}else{k.scale.setScalar(1);k.position.set(0,SP[1],SP[2]);k.rotation.set(an,0,0);if(k.visible){const j=Math.max(0,H.dp)*.35;k.position.y+=j}}
  }};H.set(0);g.userData.rk=H;return H}
