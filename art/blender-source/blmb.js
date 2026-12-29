// ================= THE MAILBOX (shotgun): tin mailbox, downspout barrel, newspaper pump, fence-post stock =================
// moving parts report the real state: the flag is the magazine, the pump follows each shot, the door is the reload
const BMB={d:null,cache:null,scale:.68};
function blMail(g,mz){if(!BMB.cache){const PAL=[0xccd0da,0x8c8fa3,0xdfe2ea, 0xa9aebc,0x6d7188,0xc9cdd8, 0x858a9b,0x54586d,0x9ea3b2, 0x595c6b,0x3c3e4d,0x6a6d7c, 0x1d1c26,0x16151d,0x1d1c26, 0xa9713f,0x6f4526,0xbf8850, 0xe9e4d6,0xada7a6,0xf3efe4, 0xff3348,0xb01c3c,0xff5a68, 0xe3b04c,0x9c6f2e,0xf2cb74].map(c=>new THREE.Color(c)),o={};for(const n in BMB.d.m)o[n]=bspGeo(BMB.d.m[n],BMB.d.q,PAL);BMB.cache=o}
 const Q=BMB.cache,M=new THREE.MeshLambertMaterial({vertexColors:true}),r=new THREE.Group(),at=(p,q,n)=>{const h=new THREE.Group();h.position.set(...q);p.add(h);if(n)h.add(new THREE.Mesh(Q[n],M));return h};r.scale.setScalar(BMB.scale);g.add(r);r.add(new THREE.Mesh(Q.body,M));
 const door=at(r,[0,-.063,.144],'door'),flag=at(r,[.117,.055,-.02],'flag'),pump=at(r,[0,-.072,-.545],'pump'),sh=[];for(let i=0;i<6;i++){const s=at(r,[(i%2-.5)*.079,-.012+(i>>1)*.069,.084],'shell');sh.push(s)}
 flag.children[0].material=new THREE.MeshBasicMaterial({vertexColors:true});
 mz.position.set(0,.035*BMB.scale,-.98*BMB.scale);
 const H={r,door,flag,pump,sh,hand:null,f:1,fv:0,d:0,dv:0,p:0,shown:6,jab:0,pk:0,
  // k: shells 0..1, cy: 0..1 through the pump stroke after a shot (1 = at rest), rel: reload progress or 0, kick: 1 on the frame of a shot
  tick(dt,n,max,cy,rel,kick){dt=Math.min(dt,1/20);const S=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};if(kick){H.fv-=7;H.dv+=4}
   const load=rel>0?S(.34,.70,rel):0,k=(n+(H.want===undefined?max-n:H.want)*load)/max,tf=k,td=rel>0?S(.10,.22,rel)*(1-S(.76,.86,rel)):0;
   for(let s=0;s<3;s++){const h=dt/3;H.fv+=((tf-H.f)*170-H.fv*9)*h;H.f+=H.fv*h;H.dv+=((td-H.d)*(td<H.d?520:260)-H.dv*(td<H.d?16:12))*h;H.d+=H.dv*h;if(H.d<0){H.d=0;H.dv*=-.25}if(H.f<-.04){H.f=-.04;H.fv*=-.3}}
   flag.rotation.x=(1-H.f)*1.60;door.rotation.x=H.d*1.95;
   H.p=cy<1?S(.28,.46,cy)*(1-S(.52,.72,cy)):0;pump.position.z=-.545+.115*H.p;pump.rotation.z=H.p*.25;
   const vis=Math.round(k*max);H.shown=vis;const open=H.d>.05;sh.forEach((s,i)=>{s.visible=open&&i<vis;s.position.z=.084+(i===vis-1&&rel>0?.045*Math.max(0,1-((k*max+.5)%1)*2.2):0)});
   H.jab=rel>0?S(.28,.36,rel)*(1-S(.70,.76,rel)):0;H.pk=Math.abs(Math.sin(k*max*Math.PI))}};
 g.userData.mail=H;return H}
