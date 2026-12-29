// ================= THE HYDRANT (super shotgun): two outlets, each on its own screen-door closer =================
// the gauge is the magazine, the caps show which barrel is loaded, and nothing moves unless the gun really did it
const BHY={d:null,cache:null,scale:.66};
function blHyd(g,mz){const V=THREE.Vector3,PI=Math.PI;if(!BHY.cache){const PAL=[0xccd0da,0x8c8fa3,0xdfe2ea, 0xb4b9c6,0x747890,0xd3d7e0, 0x858a9b,0x54586d,0xa9afbd, 0x595c6b,0x3c3e4d,0x6a6d7c, 0x1d1c26,0x16151d,0x1d1c26, 0xf6bd22,0xb87a1c,0xffd84e, 0xf23a48,0xa31d3c,0xff6470, 0x3f9f62,0x256548,0x63bd7f].map(c=>new THREE.Color(c)),o={};for(const n in BHY.d.m)o[n]=bspGeo(BHY.d.m[n],BHY.d.q,PAL);BHY.cache=o}
 const Q=BHY.cache,M=new THREE.MeshLambertMaterial({vertexColors:true}),r=new THREE.Group(),at=(p,q,n)=>{const h=new THREE.Group();h.position.set(...q);p.add(h);if(n)h.add(new THREE.Mesh(Q[n],M));return h};r.scale.setScalar(BHY.scale);g.add(r);r.add(new THREE.Mesh(Q.body,M));
 const bon=at(r,[-.153,0,.0905],'bonnet'),can=[-1,1].map(s=>at(r,[s*.0510,0,.016],'can')),bar=[-1,1].map(s=>at(r,[s*.074,-.006,-.690],'barrel')),cap=[-1,1].map(s=>at(r,[0,0,0],'cap'));
 // gauge face, turned back toward whoever is holding it
 const Gn=new V(.60,.22,.77).normalize(),fc=new THREE.Group();fc.position.set(.166,.045,-.060).addScaledVector(Gn,.0112);fc.lookAt(fc.position.clone().add(Gn));r.add(fc);
 const B=c=>new THREE.MeshBasicMaterial({color:c}),ad=(geo,c,z)=>{const m=new THREE.Mesh(geo,B(c));m.position.z=z;fc.add(m);return m};ad(new THREE.CircleGeometry(.0575,28),0xf4f0e4,0);ad(new THREE.RingGeometry(.034,.052,16,1,-.75,1.30),0xff3348,.0006);
 for(let i=0;i<9;i++){const a=-.75+i*(PI+1.5)/8,m=ad(new THREE.PlaneGeometry(.013,.0042),0x23222c,.0012);m.position.x=Math.cos(a)*.0455;m.position.y=Math.sin(a)*.0455;m.rotation.z=a}
 const nd=new THREE.Group();nd.position.z=.0022;fc.add(nd);{const m=new THREE.Mesh(new THREE.PlaneGeometry(.058,.0085),B(0x23222c));m.position.x=.018;nd.add(m);const h=new THREE.Mesh(new THREE.CircleGeometry(.0105,14),B(0x23222c));h.position.z=.0004;nd.add(h)}
 // chains
 const NL=8,lk=new THREE.InstancedMesh(new THREE.TorusGeometry(.0112,.0036,5,10).scale(.72,1.12,1),new THREE.MeshLambertMaterial({color:0xccd0da}),NL*2);lk.frustumCulled=false;r.add(lk);
 const pf=[];for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0xeef2ff,transparent:true,opacity:0,depthWrite:false}));m.visible=false;r.add(m);pf.push({m,t:9,v:new V(),L:1,s:.03})}let pi=0;
 const puff=(x,y,z,vx,vy,vz,s,L)=>{const p=pf[pi++%12];p.m.position.set(x,y,z);p.v.set(vx,vy,vz);p.t=0;p.L=L;p.s=s},rnd=a=>(Math.random()-.5)*a;
 const S=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},dn=new V(),q=new THREE.Quaternion(),a_=new V(),b_=new V(),c_=new V(),e_=new V(),m4=new THREE.Matrix4(),qa=new THREE.Quaternion(),one=new V(1,1,1),Z=new V(0,0,1),NZ=new V(0,0,-1),LN=.150;
 const st=[-1,1].map(s=>({s,t:9,k:0,e:1,p:new V(s*.03,-LN,0),v:new V(),home:true}));mz.position.set(.074*BHY.scale,-.004,-.80*BHY.scale);
 const H={r,st,psi:1,pv:0,o:0,ov:0,ev:[],jab:0,pk:1,n0:2,
  tick(dt,n,max,kick,rel){dt=Math.min(dt,1/20);H.ev.length=0;
   if(kick){const b=st[n>0?1:0];b.t=0;b.home=false;b.e=0;b.v.set(b.s*(1.5+rnd(.6)),1.7+rnd(.5),-1.5);st[b.s>0?0:1].v.add(a_.set(rnd(.8),.5,1));H.pv-=5;H.ev.push('slam');const x=b.s*.078;for(let i=0;i<3;i++)puff(x+rnd(.03),.165,-.53,rnd(.3),.45+rnd(.2),.1+rnd(.3),.026+rnd(.014),.55);for(let i=0;i<4;i++)puff(b.s*.074+rnd(.05),rnd(.05),-.80,rnd(.5),rnd(.4),-.9-Math.random()*.7,.045+rnd(.02),.4)}
   const w=H.want===undefined?max-n:H.want,on=rel>0,ld=j=>{const c=j===0?1:2;return n>=c||(on&&n+w>=c)},had=j=>n>=(j===0?1:2);            // left barrel is the last round
   // reload: bonnet, empties out, fresh canisters in, bonnet, pressure, caps
   const td=on?S(.08,.18,rel)*(1-S(.64,.71,rel)):0,o0=H.o;H.ov+=((td-H.o)*(td<H.o?620:240)-H.ov*(td<H.o?22:15))*dt;H.o+=H.ov*dt;if(H.o<0){H.o=0;H.ov*=-.2}bon.rotation.y=-2.05*H.o;if(on&&o0>.06&&H.o<=.06&&td<.3)H.ev.push('clank');if(on&&o0<.05&&H.o>=.05&&td>o0)H.ev.push('hiss');
   can.forEach((c,j)=>{const T=j===0?.36:.50,fresh=on&&!had(j)&&ld(j),out=fresh?S(.17,.27,rel):0,inn=fresh?S(T-.07,T,rel):1,vis=H.o>.03&&(!fresh||rel<.28||rel>T-.07);c.visible=vis;c.position.z=.016+(fresh?(rel<.28?.48*out:.23*(1-inn)):0);c.position.y=fresh&&rel<.28?-.34*Math.max(0,out-.35)*out:0;c.rotation.x=fresh&&rel<.28?2.4*Math.max(0,out-.35):0;if(fresh&&H.lr<T&&rel>=T)H.ev.push('can')});
   const tp=on?(n/max*(1-S(.08,.14,rel))+(n+w)/max*S(.73,.88,rel)):n/max;for(let i=0;i<3;i++){const h=dt/3;H.pv+=((tp-H.psi)*150-H.pv*8)*h;H.psi+=H.pv*h}H.psi=Math.max(-.02,Math.min(1.06,H.psi));nd.rotation.z=PI+.75-(H.psi+(H.psi>.1?.006*Math.sin(H.lt*47):0))*(PI+1.5);H.lt=(H.lt||0)+dt;
   H.jab=on?S(.22,.30,rel)*(1-S(.58,.66,rel)):0;H.pk=Math.min(1,Math.min(Math.abs(rel-.36),Math.abs(rel-.50))/.07);
   r.updateWorldMatrix(true,false);r.getWorldQuaternion(q).invert();dn.set(0,-1,0).applyQuaternion(q);
   st.forEach((b,j)=>{b.t+=dt;b.k=b.t<.045?b.t/.045:1-S(.16,.80,b.t);if(!b.home&&b.t>.80){b.home=true;H.ev.push('home');puff(b.s*.078,.165,-.52,rnd(.2),.35,.15,.020,.45)}bar[j].position.z=-.690+.100*b.k;
    const full=on?ld(j)&&rel>(j?.84:.91)||had(j):had(j),e0=b.e;b.e+=((full?1:0)-b.e)*Math.min(1,dt*(full?22:60));if(full&&e0<.5&&b.e>=.5)H.ev.push('cap');
    const ax=b.s*.150,ay=-.016,az=bar[j].position.z+.022,az0=b.az===undefined?az:b.az;b.az=az;
    for(let i=0;i<3;i++){const h=dt/3;b.v.addScaledVector(dn,9.5*h).multiplyScalar(Math.exp(-1.5*h));b.v.z-=(az-az0)*3;b.p.addScaledVector(b.v,h);const l=b.p.length()||1;if(l>LN){b.p.multiplyScalar(LN/l);const d=b.v.dot(b.p)/(LN*LN);if(d>0)b.v.addScaledVector(b.p,-d)}if(b.p.x*b.s<.004){b.p.x=.004*b.s;b.v.x*=-.3}}
    a_.set(ax,ay,az).add(b.p);c_.copy(b.p).multiplyScalar(-1).normalize();qa.setFromUnitVectors(NZ,c_);b_.set(b.s*.074,-.006,bar[j].position.z-.068);e_.copy(a_).addScaledVector(c_,-.066);cap[j].position.copy(e_).lerp(b_,b.e);cap[j].quaternion.copy(qa).slerp(q.clone().identity(),b.e);
    // chain from the lug to the nut, sagging by whatever length is spare
    b_.set(0,0,-.060).applyQuaternion(cap[j].quaternion).add(cap[j].position);a_.set(ax-b.s*.066,ay,az);a_.x=b.s*.146;const D=a_.distanceTo(b_),sg=Math.sqrt(Math.max(0,.185*.185-D*D))*.5;c_.copy(a_).add(b_).multiplyScalar(.5).addScaledVector(dn,sg);c_.x+=b.s*.05*b.e;
    for(let i=0;i<NL;i++){const u=(i+.5)/NL,v=1-u,P=e_.set(0,0,0).addScaledVector(a_,v*v).addScaledVector(c_,2*u*v).addScaledVector(b_,u*u),t=new V().addScaledVector(a_,-2*v).addScaledVector(c_,2*v-2*u).addScaledVector(b_,2*u).normalize();qa.setFromUnitVectors(new V(0,1,0),t).multiply(new THREE.Quaternion().setFromAxisAngle(new V(0,1,0),i%2?PI/2:0));m4.compose(P,qa,one);lk.setMatrixAt(j*NL+i,m4)}});
   lk.instanceMatrix.needsUpdate=true;for(const p of pf){p.t+=dt;const u=p.t/p.L;p.m.visible=u<1;if(u<1){p.m.position.addScaledVector(p.v,dt);p.v.multiplyScalar(Math.exp(-3*dt));p.m.scale.setScalar(p.s*(.45+1.5*Math.sqrt(u)));p.m.material.opacity=.85*(1-u*u)}}
   mz.position.x=(n>1?1:-1)*.074*BHY.scale;H.lr=rel}};
 g.userData.hyd=H;return H}
