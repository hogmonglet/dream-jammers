// ================= THE TANK: Colin's character, hung on the player's joints =================
const BTK={d:null,cache:null,S:2.5,AX:.43,A1:.42,A2:.42,LX:.145};
function tkGeo(){if(!BTK.cache){const P=[0xd2d6e0,0x8f93a6,0xf0f3f8, 0x9a9ab8,0x64648a,0xc6c6dc, 0x858a9b,0x54586d,0xa9afbd, 0x4b4a5a,0x2e2d3b,0x67677a, 0x1d1c26,0x16151d,0x1d1c26, 0x7c80ff,0x5350cc,0xa3a8ff, 0xdedcff,0xaaa4e2,0xffffff, 0xc4f7b8,0x84cd9c,0xe6ffdc, 0xfff06a,0xd8a63e,0xffffb4, 0xffd2cc,0xd99bb0,0xffece8, 0x8fe676,0x4fae62,0xb8f8a0, 0xe69678,0xac5a52,0xf6b89c, 0xf47a42,0xb8482f,0xffa470, 0xffffff,0xc6c6e4,0xffffff, 0x8a5a52,0x5e3a3c,0x8a5a52].map(c=>new THREE.Color(c)),o={};for(const n in BTK.d.m)o[n]=bspGeo(BTK.d.m[n],BTK.d.q,P);BTK.cache=o}return BTK.cache}
function blTank(C){const Q=tkGeo(),M=new THREE.MeshLambertMaterial({vertexColors:true}),H={parts:{},t:0,bl:2,lid:0,bx:0,bv:0,bz:0,bw:0,hx:0,hv:0};
 // the mannequin's own meshes step aside; guns hang from the grip and are left alone
 const hide=g=>{for(const c of g.children)if(c.isMesh)c.visible=false};[C.pel,C.sp1,C.chest,C.neck,C.head].forEach(hide);for(const l of C.LEG)[l.up,l.lo,l.ft].forEach(hide);for(const a of C.ARM)[a.up,a.lo,a.hd].forEach(hide);
 const put=(n,p,y)=>{const m=new THREE.Mesh(Q[n],M);m.scale.setScalar(BTK.S);m.frustumCulled=false;m.position.y=y||0;p.add(m);H.parts[n]=m;return m};
 C.ARM.forEach(a=>{a.up.position.x=a.s*BTK.AX;a.lo.position.y=-BTK.A1;a.hd.position.y=-BTK.A2});C.LEG.forEach(l=>{l.up.position.x=l.s*BTK.LX});
 put('pel',C.pel);put('chest',C.chest);const bag=new THREE.Group();C.sp1.add(bag);H.bag=bag;put('sp1',bag);put('head',C.head);const lid=new THREE.Group();lid.position.set(0,.055,-.165);C.head.add(lid);H.lidG=lid;put('lid',lid);
 for(const[i,t]of[[1,'R'],[0,'L']]){const a=C.ARM[i],l=C.LEG[i];put('up'+t,a.up);put('lo'+t,a.lo);put('hd'+t,a.hd);put('th'+t,l.up);put('sh'+t,l.lo);put('ft'+t,l.ft)}
 // the bag and the hood are heavy: they lag behind the body
 H.tick=(dt,yr,vy,step,hurt)=>{H.t+=dt;dt=Math.min(dt,.05);for(let i=0;i<3;i++){const h=dt/3;H.bv+=(-150*(H.bx-Math.max(-.22,Math.min(.22,-yr*.035)))-11*H.bv)*h;H.bx+=H.bv*h;H.bw+=(-170*(H.bz-Math.max(-.20,Math.min(.25,vy*.03+step*.05)))-10*H.bw)*h;H.bz+=H.bw*h}
  bag.rotation.set(-H.bz*.55,H.bx*.35,H.bx*.8);bag.position.y=H.bz*.10;H.bl-=dt;if(H.bl<0)H.bl=2+Math.random()*3.5;const b=H.bl<.2?1-Math.abs(H.bl-.1)/.1:0;H.lid+=((hurt?.95:.29+b*.7)-H.lid)*Math.min(1,dt*24);lid.rotation.x=.30-H.lid*1.0};H.tick(.01,0,0,0,false);return H}
