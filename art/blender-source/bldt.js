const BDT={d:null,cache:null,scale:.88,RR:.071,FIN:[[0xe5323f,0x9a1d3a,0xff6d6c],[0x2f8fe8,0x1f4f9e,0x7cc4ff],[0xffc928,0xc07a22,0xffe884]]};
function dtGeo(){if(!BDT.cache){const mk=f=>[0xd2d6e0,0x8f93a6,0xf0f3f8, 0xb4b9c6,0x747890,0xd3d7e0, 0x858a9b,0x54586d,0xa9afbd, 0x4b4a5a,0x2e2d3b,0x67677a, 0x1d1c26,0x16151d,0x1d1c26, 0x4fc79a,0x2a7d76,0x9af0c4, 0xd79a5c,0x935a3f,0xf3c98c, 0xffd22e,0xc98420,0xfff0a0, ...f, 0xfff3d6,0xc7ab9c,0xffffff, 0xe5323f,0x9a1d3a,0xff6d6c].map(c=>new THREE.Color(c)),o={};for(const n in BDT.d.m)if(n!=='dart')o[n]=bspGeo(BDT.d.m[n],BDT.d.q,mk(BDT.FIN[0]));o.darts=BDT.FIN.map(f=>bspGeo(BDT.d.m.dart,BDT.d.q,mk(f)));BDT.cache=o}return BDT.cache}
const dtS=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function blDart(g,mz){const Q=dtGeo(),M=new THREE.MeshLambertMaterial({vertexColors:true}),r=new THREE.Group();r.scale.setScalar(BDT.scale);g.add(r);for(const n of['frame','hoop'])r.add(new THREE.Mesh(Q[n],M));const cy=new THREE.Group();r.add(cy);cy.add(new THREE.Mesh(Q.drum,M));const D=[];for(let i=0;i<6;i++){const a=Math.PI/2+i*Math.PI/3,m=new THREE.Mesh(Q.darts[i%2],M);m.position.set(BDT.RR*Math.cos(a),BDT.RR*Math.sin(a),0);m.rotation.z=a-Math.PI/2+.38;cy.add(m);D.push(m)}
 const h=new THREE.Group();h.position.set(0,-.004,.216);h.add(new THREE.Mesh(Q.mallet,M));r.add(h);if(mz)mz.position.set(0,BDT.RR*BDT.scale,-.21*BDT.scale);const S6=Math.PI/3;
 const H={r,cy,D,h,M,Q,hand:new THREE.Vector3(),jab:0,ev:[],ro:0,rv:0,lm:6,lr:0,ft:9,ks:0,kv:0,want:0,set(t){h.rotation.x=t},
  // mag darts left; add = how many the reload brings; the empty chambers are 0..5-mag
  tick(dt,mag,add,kick,rel){H.ev.length=0;dt=Math.min(dt,.05);const X=(p,q)=>dtS((rel-p)/(q-p)),S=p=>H.lr<p&&rel>=p;
   if(kick){H.ft=0;H.kv+=16}else H.ft+=dt;for(let i=0,n=Math.ceil(dt/.005);i<n;i++){const e=dt/n;H.kv+=(-420*H.ks-24*H.kv)*e;H.ks+=H.kv*e}
   const used=6-Math.min(6,mag);let tg=-used*S6;
   if(rel>0){if(H.lr<=0){H.m0=Math.min(6,mag);H.add=Math.min(6-H.m0,add);H.r0=H.ro}const m1=H.m0+H.add,t1=-(6-m1)*S6-Math.PI*4,b=H.r0;
    if(S(.10))H.ev.push('open');if(S(.60)){H.ev.push('shove');H.kv-=5}if(S(.70))H.ev.push('spin');if(S(.94))H.ev.push('cock');
    H.ro=b+(t1-b)*(rel<.70?0:1-Math.pow(1-Math.min(1,(rel-.70)/.24),2.2));H.sp=true;
    h.rotation.x=.95+.95*X(.02,.12)*(1-X(.86,.95));
    const z=.30*(1-X(.44,.60));for(let i=0;i<6;i++){const old=i>=6-H.m0,nw=!old&&i>=6-m1,m=D[i];m.visible=old||nw&&rel>.36;const sq=nw?(rel<.60?1-.20*X(.50,.60):1+.16*Math.exp(-(rel-.60)*26)*Math.cos((rel-.60)*70)-.20*Math.max(0,1-(rel-.60)*30)):1;m.scale.set(sq,sq,1);m.position.z=nw?z:0;if(nw){const a=Math.PI/2+i*S6,k=BDT.RR*(1-.42*(1-X(.42,.52)));m.position.x=k*Math.cos(a);m.position.y=k*Math.sin(a)}}
    H.jab=X(.30,.40)*(1-X(.62,.67))+X(.66,.70)*(1-X(.80,.90));if(rel<.645)H.hand.set(-.02,.0,.17+z);else H.hand.set(-.125,.02-.10*X(.70,.80),.02)}
   else{if(H.sp){H.sp=false;H.ro=tg}H.jab=0;for(let i=0;i<6;i++){const m=D[i],a=Math.PI/2+i*S6;m.visible=i>=used;m.scale.set(1,1,1);m.position.set(BDT.RR*Math.cos(a),BDT.RR*Math.sin(a),0)}
    // mallet whacks, then the drum turns the next dart up as the mallet is pulled back
    const f=H.ft;h.rotation.x=f<.05?.95*(1-dtS(f/.035)):f<.10?-.04:.95*dtS((f-.10)/.10);if(f>.07){const d=tg-H.ro;H.rv+=(d*900-H.rv*38)*Math.min(dt,.02);H.ro+=H.rv*Math.min(dt,.02);if(Math.abs(d)>S6*1.6){H.ro=tg;H.rv=0}}else H.rv=0}
   H.lr=rel;cy.rotation.z=H.ro;r.position.z=H.ks*.050;r.rotation.x=H.ks*.30}};H.set(.95);g.userData.lawn=H;return H}
