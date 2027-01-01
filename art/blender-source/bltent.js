// ================= THE BIG TOP (Colin, Jan 1 2027; docs/circus-tent-sketch-2027-01-01.png) =================
// Ground to tip: pegged skirt, jagged yellow crown, hot-air balloon with a burner in it, mint ruff, hollow ball leaking warm smoke, long striped tail.
// One number runs it all: how full the lamp on the ground is. Empty it slumps, gray; full it stands up, glows and floats.
const TNT={SA:.43,S0:5.7,S1:9.3,k:0,inf:.08,iv:0,tgt:0,x:0,z:0,vx:0,vz:0,full:false,gust:0,gT:3,burn:0,bT:4,rise:0,t:0,lean:1,YC:13.6,wind:1,force:undefined};
function tentBuild(par,outer,x,z,b){const V=THREE.Vector3,T=new THREE.Group(),O=new THREE.Group();for(const g of[T,O]){g.position.set(x,0,z);g.rotation.y=Math.PI}const W=new THREE.Group();W.matrixAutoUpdate=false;par.updateMatrixWorld(true);W.matrix.copy(par.matrixWorld);scene.add(W);W.add(T,O);
 const U={uT:{value:0},uF:{value:-5},uG:{value:0},uL:{value:1},uR:{value:0},uJ:{value:0},uH:{value:.62},uW:{value:0}},YC=TNT.YC,PI=Math.PI;
 const mat=(o)=>{const m=new THREE.ShaderMaterial(Object.assign({fog:true,uniforms:THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
  vertexShader:'attribute vec3 color;attribute vec2 q;uniform float uT,uR,uJ;varying vec3 vC,vN,vW,vE,vP;varying vec2 vq;\n#include <fog_pars_vertex>\nvoid main(){vec3 p=position,n=normal;vC=color;vq=q;vP=position;'+(o.v||'')+'vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);vE=normalize(cameraPosition-w.xyz);vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
  fragmentShader:'uniform float uT,uF,uG,uL,uH,uW;varying vec3 vC,vN,vW,vE,vP;varying vec2 vq;\n#include <fog_pars_fragment>\nvoid main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 c=vC;float al=1.,own=0.;'+(o.f||'')+
   'float sq='+(o.s||'vW.y*.0276')+';float wv=uF+.009*sin(vW.x*1.3+vW.z*1.1)+.005*sin(vW.x*3.1-vW.z*2.3);float fk=smoothstep(-.003,.003,wv-sq);float lu=dot(c,vec3(.30,.55,.15));vec3 g=vec3(.50,.53,.63)*(lu*.95+.06);'+
   'float l=.60+.25*(n.y*.5+.5)+.34*max(0.,dot(n,normalize(vec3(-.42,.80,.34))));vec3 L=vec3(.93,.94,1.04)*l*uL;vec3 k=mix(g*L*1.0,c*(L*.86+.05+.08*uG),fk);k=mix(k,c,own);'+
   'k+=vec3(.9,1.,.95)*smoothstep(.008,0.,abs(wv-sq))*step(uF,1.5)*step(.012,uF);'+(o.g||'')+'gl_FragColor=vec4(k,al);float ff=smoothstep(fogNear,fogFar,fogDepth)*(1.-uH*fk*min(1.,uG*1.4));gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff);}'},o.m||{}));for(const k in U)m.uniforms[k]=U[k];return m};
 const C=new THREE.Color(),geo=()=>({p:[],c:[],q:[],i:[]}),fin=(a)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(a.c,3));g.setAttribute('q',new THREE.Float32BufferAttribute(a.q,2));g.setIndex(a.i);g.computeVertexNormals();return g};
 // grid of (u,v) -> point, colour, q; wrap welds the seam for smooth normals
 const grid=(a,nu,nv,f,wrap)=>{const o=a.p.length/3,N=wrap?nu:nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<N;i++){const r=f(i/nu,j/nv);a.p.push(r[0],r[1],r[2]);C.set(r[3]);a.c.push(C.r,C.g,C.b);a.q.push(r[4]===undefined?i/nu:r[4],r[5]===undefined?j/nv:r[5])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=o+j*N+i,B=o+j*N+(i+1)%N,D=A+N,E=B+N;a.i.push(A,B,E,A,E,D)}return a};
 const mesh=(a,m,p)=>{const o=new THREE.Mesh(a.isBufferGeometry?a:fin(a),m);o.frustumCulled=false;(p||T).add(o);return o};
 const mix=(a,b,k)=>{const q=new THREE.Color(a).lerp(new THREE.Color(b),clamp(k,0,1));return q.getHex()},ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
 // ---- skirt: 12 pegs, fabric pulled to a point at each one and arching up between them
 const NP=12,pf=th=>{const f=((th*NP/(2*PI)+.5)%1+1)%1;return f},skR=(th,v)=>{const f=pf(th),a=Math.sin(PI*f),base=9.95+1.25*Math.pow(1-a,1.6),fold=.10*Math.cos(f*PI*6)*(1-v*.6);return base+(4.15-base)*Math.pow(v,.94)+fold*Math.min(1,v*6)},skY=(th,v)=>{const h=1.25*Math.pow(Math.sin(PI*pf(th)),.62);return h+(YC-h)*v};
 const sk=geo();grid(sk,216,18,(u,v)=>{const th=(u-.5)*2*PI,f=pf(th),r=skR(th,v),d=ss(.30,.62,.5-.5*Math.cos(f*PI*4))*(1-.35*v);return[Math.sin(th)*r,skY(th,v),Math.cos(th)*r,mix(0xffa8fb,0xd87cd6,d),th,v]},false);
 const gap='float gp=mix(.262,.125,vq.y);float tw=min(abs(vq.x),3.14159-abs(vq.x));if(tw<gp)discard;',lift='p.y+=uR*q.y*q.y;p.xz*=1.+.006*sin(uT*1.3+q.x*5.)*(1.-q.y)*q.y*4.;';
 const skG=fin(sk);mesh(skG,mat({v:lift,f:gap}),O);mesh(skG,mat({v:lift,f:gap+'c=mix(vec3(1.,.76,.985),c,.35);',g:'k*=.86;k+=vec3(1.,.55,.22)*uG*fk*(.05+.30*vq.y*vq.y);',m:{side:THREE.BackSide}}));
 // red curtains, tied back to the pegs on both sides of both doors
 const cu=geo();for(const d of[0,PI])for(const s of[1,-1])grid(cu,12,34,(u,v)=>{const g0=.262+(.125-.262)*v,w=(.150-.06*v)*(1+.24*Math.sin(v*24+.6)*ss(0,.2,v)),pin=Math.pow(clamp(1-v/.10,0,1),1.6);let th=g0+u*w;th=th+(.262-th)*pin;const r=skR(th,v)+(11.28-skR(th,v))*pin+.27+.16*Math.sin(u*PI)*(1-pin)+.07*Math.cos(u*9)*(1-pin),y=skY(th,v)*(1-pin);const t=d+s*th;return[Math.sin(t)*r,y,Math.cos(t)*r,mix(0xff617f,0xd8405f,.5+.5*Math.cos(u*9+2.6)),u*s,v]});
 mesh(cu,mat({v:'p.y+=uR*q.y*q.y;float fl=sin(q.y*PI_*3.-uT*2.1+q.x*2.)*.10*abs(q.x)*smoothstep(0.,.25,q.y)*smoothstep(1.,.6,q.y);p.xz*=1.+fl*.16;'.replace('PI_','3.14159'),m:{side:THREE.DoubleSide}}));
 // sand floor and the big nails
 const sd=geo();grid(sd,48,2,(u,v)=>[Math.sin(u*2*PI)*10.2*v,.035,Math.cos(u*2*PI)*10.2*v,0xe9bb78],true);mesh(sd,mat({m:{side:THREE.DoubleSide}}));
 const na=geo();for(let k=0;k<NP;k++){const th=(k+.5)/NP*2*PI,q=new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),new V(Math.sin(th)*.72,1,Math.cos(th)*.72).normalize()),o=new V(Math.sin(th)*11.15,-.12,Math.cos(th)*11.15),pr=[[0,0],[.10,.28],[.115,1.05],[.16,1.12],[.43,1.14],[.455,1.19],[.43,1.25],[.20,1.29],[0,1.295]];
  grid(na,14,pr.length-1,(u,v)=>{const r=pr[Math.round(v*(pr.length-1))],p=new V(Math.sin(u*2*PI)*r[0],r[1],Math.cos(u*2*PI)*r[0]).applyQuaternion(q).add(o);return[p.x,p.y,p.z,mix(0x8e929c,0xc2c5cd,r[1]>1.1?1:0)]},true)}mesh(na,mat({g:'k+=vec3(.20)*pow(max(0.,dot(reflect(-normalize(vec3(-.42,.8,.34)),n),vE)),14.);',m:{side:THREE.DoubleSide}}));
 // ---- seating: two curved banks following the floor, open from door to door through the middle
 const SA=TNT.SA,S0=TNT.S0,S1=TNT.S1,NT=4,SH=.42,se=geo(),quad=(p,c)=>{grid(se,1,1,(u,v)=>{const a=p[0],b=p[1],d=p[2],e=p[3],l=(i)=>(a[i]*(1-u)+b[i]*u)*(1-v)+(e[i]*(1-u)+d[i]*u)*v;return[l(0),l(1),l(2),c]})};
 for(const sd_ of[1,-1]){const th=u=>sd_*(SA+(PI-2*SA)*u),at=(u,r,y)=>[Math.sin(th(u))*r,y,Math.cos(th(u))*r];
  for(let i=0;i<NT;i++){const r0=S0+(S1-S0)*i/NT,r1=S0+(S1-S0)*(i+1)/NT,y0=i*SH,y1=y0+SH;
   grid(se,40,1,(u,v)=>[...at(u,r0+.07,y0+(SH-.07)*v),i%2?0xff8fc0:0xe8506e]);
   const pr=[[r0+.07,y1-.10],[r0-.05,y1-.10],[r0-.085,y1-.05],[r0-.05,y1]];grid(se,40,3,(u,v)=>{const q=pr[Math.round(v*3)];return[...at(u,q[0],q[1]),0xffd83a]});
   grid(se,40,1,(u,v)=>[...at(u,r0-.05+(r1-r0+.05)*v,y1),v?0xe2c693:0xf0dcb2]);
   for(const e of[0,1]){quad([at(e,r0,0),at(e,r1,0),at(e,r1,y1),at(e,r0,y1)],0x7383ee)}}
  // rounded rail along the back, posts on the ends
  grid(se,40,8,(u,v)=>{const g=v*2*PI;return[...at(u,S1-.02+.06*Math.cos(g),NT*SH+.42+.06*Math.sin(g)),0xffd83a]});for(let k=0;k<=8;k++)grid(se,8,1,(u,v)=>{const q=at(k/8,S1-.02,0),g=u*2*PI;return[q[0]+.045*Math.sin(g),NT*SH+.42*v,q[2]+.045*Math.cos(g),0xffd83a]},true)}
 mesh(se,mat({m:{side:THREE.DoubleSide}}));
 // ---- everything from the crown up rides on the hot air
 const top=new THREE.Group();T.add(top);const cr=geo();
 grid(cr,200,10,(u,v)=>{const th=u*2*PI,s=Math.pow(Math.abs(2*(((u*10)%1+1)%1)-1),2.5),w=1-v,y=.85-w*(1.0+2.35*s*w),r=4.12+.50*Math.sin(Math.min(1,w*1.6)*PI/2)+w*w*(.15+.95*s);return[Math.sin(th)*r,y,Math.cos(th)*r,mix(0xffd83a,0xeeb92a,w*.5)]},true);
 grid(cr,60,10,(u,v)=>{const th=u*2*PI,a=v*2*PI,r=4.05+.26*Math.cos(a);return[Math.sin(th)*r,.88+.26*Math.sin(a),Math.cos(th)*r,0xffd83a]},true);mesh(cr,mat({m:{side:THREE.DoubleSide}}),top);
 // burner dish
 const di=geo();grid(di,36,8,(u,v)=>{const pr=[[0,.52],[1.35,.50],[1.55,.56],[1.62,.72],[1.50,.80],[1.38,.70],[1.30,.62],[.6,.60],[0,.60]][Math.round(v*8)];return[Math.sin(u*2*PI)*pr[0],pr[1]+.5,Math.cos(u*2*PI)*pr[0],0xf5b92e]},true);
 for(let k=0;k<4;k++){const a=(k+.5)*PI/2,s=new V(Math.sin(a),0,Math.cos(a)),q=new V(s.z,0,-s.x);grid(di,8,1,(u,v)=>{const g=u*2*PI,r=.09,w=1.5+v*2.55;return[s.x*w+q.x*Math.cos(g)*r,1.12+Math.sin(g)*r-.15*v,s.z*w+q.z*Math.cos(g)*r,0xc98f2a]},true)}mesh(di,mat({m:{side:THREE.DoubleSide}}),top);
 // balloon, rebuilt every frame: blue panels, and lens-shaped windows you can see the fire through
 const BU=132,BV=22,bl=geo();grid(bl,BU,BV,(u,v)=>{const f=((u*18)%1+1)%1;return[0,v,0,mix(0x7383ee,0x5a69d4,ss(.55,1,Math.abs(2*f-1))),u*2*PI,v]},true);const bg=fin(bl);{const a=[];for(let j=0;j<=BV;j++)for(let i=0;i<BU;i++)a.push(Math.sin(i/BU*2*PI),Math.cos(i/BU*2*PI));bg.setAttribute('sc',new THREE.Float32BufferAttribute(a,2))}
 // q.x must be continuous inside a cell, so the window test uses position angle instead
 const win='float an=atan(vS.x,vS.y);float cell=mod(an+.5236,1.0472)-.5236;float wd=(.335*uW)*pow(max(0.,sin(3.14159*clamp(vq.y*1.03-.01,0.,1.))),.80);float ed=abs(cell)-wd;if(uW<.03)ed=1.;';
 const bulbM=(o)=>{const m=mat(Object.assign({s:'(.40+.20*vq.y)'},o));m.vertexShader=m.vertexShader.replace('attribute vec2 q;','attribute vec2 q,sc;varying vec2 vS;').replace('vq=q;','vq=q;vS=sc;');m.fragmentShader=m.fragmentShader.replace('varying vec2 vq;','varying vec2 vq,vS;');return m};
 const bm=(o)=>{const m=mat(o);m.vertexShader=m.vertexShader.replace('varying vec2 vq;','varying vec2 vq;varying vec3 vL;').replace('vq=q;','vq=q;vL=position;');m.fragmentShader=m.fragmentShader.replace('varying vec2 vq;','varying vec2 vq;varying vec3 vL;');return m};
 const blue=mesh(bg,bulbM({f:win+'if(ed<0.)discard;c*=mix(.72,1.,smoothstep(0.,.045,ed));',g:'if(!gl_FrontFacing)k=mix(k*.55,vec3(.80,.42,.36),.42*uG*fk*(1.-vq.y*.6));else k+=vec3(.10,.05,.16)*uG*fk;',m:{side:THREE.DoubleSide}}),top);
 const pane=mesh(bg,bulbM({f:win+'if(ed>0.)discard;c=vec3(.74,.55,.52);',g:'float gl=uG*fk;k=mix(k,vec3(.93,.52,.36),gl*(.18+.34*smoothstep(.8,.05,vq.y)));al=mix(.84,.56,gl);',m:{transparent:true,depthWrite:false}}),top);pane.renderOrder=3;
 // flame: one big tongue and three small ones, yellow heart and orange skin
 const fl=geo(),tong=(ox,oz,h,w,ph)=>grid(fl,20,16,(u,v)=>{const r=w*Math.pow(Math.sin(PI*Math.pow(v,.58)),.9)*(1-.25*v)*(1+.10*Math.cos(u*6*PI+ph));return[ox*(1-v*.4)+Math.sin(u*2*PI)*r,h*v,oz*(1-v*.4)+Math.cos(u*2*PI)*r,0xffffff,ph,v]},true);tong(0,0,5.4,1.35,0);tong(.85,.30,3.3,.68,2.1);tong(-.88,.22,2.9,.64,4.2);tong(.05,-.80,3.1,.68,5.3);
 const FU={uS:{value:1},uB:{value:new THREE.Vector2()}},flame=mesh(fl,new THREE.ShaderMaterial({uniforms:{uT:U.uT,uS:FU.uS,uB:FU.uB},vertexShader:'attribute vec2 q;uniform float uT,uS;uniform vec2 uB;varying vec3 n,e;varying float v;void main(){vec3 p=position;v=q.y;float a=q.y*q.y;p.x+=a*(.34*sin(uT*6.1+q.x-q.y*5.)+.16*sin(uT*13.+q.x*2.-q.y*9.));p.z+=a*.26*sin(uT*7.3+q.x*1.7-q.y*6.);p.y*=1.+.10*sin(uT*9.+q.x)+.05*sin(uT*17.+q.x*3.);p*=uS;p.xz+=uB*a;vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying vec3 n,e;varying float v;void main(){float f=max(0.,dot(normalize(n),normalize(e)));vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.62,.16),smoothstep(.25,.42,f));c=mix(c,vec3(1.,.80,.36),smoothstep(.62,.74,f)*smoothstep(.85,.45,v));gl_FragColor=vec4(c,1.);}'}),top);flame.position.y=1.10;
 const spr=(col,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GTEX,color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));T.add(s);return s},glow=spr(0xff9a3c,0);glow.renderOrder=4;
 const pool=new THREE.Mesh(new THREE.PlaneGeometry(26,26),new THREE.MeshBasicMaterial({map:GTEX,color:0xff9a4a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));pool.rotation.x=-PI/2;pool.position.y=.07;T.add(pool);
 // ---- the head: ruff, ring, hollow ball, bellows
 const hd=new THREE.Group();top.add(hd);const ru=geo();for(let k=0;k<24;k++){const a=k/24*2*PI+(k%2?.05:-.03),len=2.0+.28*Math.sin(k*2.3),dr=.34+(k%2?.13:0),q=new THREE.Quaternion().setFromAxisAngle(_AY,a),dq=new THREE.Quaternion().setFromAxisAngle(new V(1,0,0),dr);
  grid(ru,8,9,(u,v)=>{const s=Math.sin(PI*Math.pow(clamp(v,0,1),.62)),g=u*2*PI;const p=new V(Math.sin(g)*.45*Math.max(s,v<.3?.55*(v>0?1:0):0),Math.cos(g)*.13*s-.62*v*v,v*len).applyQuaternion(dq);p.z+=1.90;p.applyQuaternion(q);return[p.x,p.y+.12,p.z,mix(0xb2ffd8,0x7fe0b4,ss(.5,0,v))]},true)}
 mesh(ru,mat({s:'.595',v:'p.y+=.10*sin(uT*2.4+p.x*1.7+p.z*1.3)*length(p.xz)*.35;',m:{side:THREE.DoubleSide}}),hd);
 const rg=geo();grid(rg,48,10,(u,v)=>{const a=u*2*PI,g=v*2*PI,r=2.12+.30*Math.cos(g);return[Math.sin(a)*r,.22+.34*Math.sin(g),Math.cos(a)*r,0xffd83a]},true);mesh(rg,mat({s:'(.60+.18*clamp(vP.y/6.5,0.,1.))',m:{side:THREE.DoubleSide}}),hd);
 const R=2.75,by=2.42,ba=geo();grid(ba,56,32,(u,v)=>{const p=v*PI,a=u*2*PI;return[Math.sin(a)*Math.sin(p)*R,by-Math.cos(p)*R,Math.cos(a)*Math.sin(p)*R,0xb1bbff]},true);const baG=fin(ba);
 const holes='vec3 hd_=normalize(vL-vec3(0.,2.42,0.));float s_=hd_.z<0.?-1.:1.;vec2 h1=vec2(hd_.x+.02,hd_.y-.10)/vec2(.285,.375),h2=vec2(hd_.x*s_-.06,hd_.y+.50)/vec2(.105,.105);float H_=min(length(h1),length(h2));';
 mesh(baG,bm({s:'(.60+.18*clamp(vP.y/6.5,0.,1.))',f:holes+'if(H_<1.)discard;c*=mix(.62,1.,smoothstep(1.,1.16,H_));'}),hd);const inn=mesh(baG,mat({s:'(.60+.18*clamp(vP.y/6.5,0.,1.))',f:'c=vec3(.40,.41,.56);',g:'k=mix(k*.8,vec3(.95,.60,.38),.42*uG*fk);',m:{side:THREE.BackSide}}),hd);inn.scale.setScalar(.985);inn.position.y=.03;
 const be=geo(),bp=[[1.30,4.95],[1.52,5.10],[1.50,5.30],[1.26,5.40],[1.36,5.55],[1.34,5.78],[1.16,5.88],[1.24,6.05],[1.18,6.35],[1.06,6.45]];grid(be,30,bp.length-1,(u,v)=>{const r=bp[Math.round(v*(bp.length-1))];return[Math.sin(u*2*PI)*r[0],r[1],Math.cos(u*2*PI)*r[0],0xb1bbff]},true);mesh(be,mat({s:'(.60+.18*clamp(vP.y/6.5,0.,1.))',m:{side:THREE.DoubleSide}}),hd);
 // ---- tail: a loose chain with the hose wrapped round it
 const TN=20,TL=15.5,SG=TL/(TN-1),nd=[];for(let i=0;i<TN;i++)nd.push({p:new V(0,20+i*SG,0),o:new V(0,20+i*SG,0)});const TR=64,TS=14,ta=geo(),band=s=>{let k=0;for(const [a,w]of[[.035,.022],[.145,.018],[.235,.020],[.325,.018]])if(Math.abs(s-a)<w)k=1;return k};
 grid(ta,TS,TR,(u,v)=>[u,v,0,band(v)?0x808cd9:0xb1bbff],true);const taG=fin(ta),tail=mesh(taG,mat({s:'(.78+.15*vq.y)',m:{side:THREE.DoubleSide}}),T);
 // ---- warm smoke out of the holes, pulled sideways by the same wind
 const SM=[[new V(-.05,2.70,2.66),8.2,.50,.0],[new V(.18,1.05,2.34),5.6,.34,1.9]].map(q=>{const a=geo();grid(a,10,40,(u,v)=>[u,v,0,0xffc98e],true);const g=fin(a),m=mesh(g,mat({s:'.0',f:'own=.85;',g:'al=.80*smoothstep(0.,.05,vq.y);',m:{transparent:true,depthWrite:false,side:THREE.DoubleSide}}),T);m.renderOrder=5;return{g,m,h:q[0],L:q[1],r:q[2],ph:q[3]}});
 // ---- stars, where he drew them
 const sc=document.createElement('canvas');sc.width=sc.height=128;{const x=sc.getContext('2d');x.translate(64,66);x.beginPath();for(let i=0;i<10;i++){const a=i/10*2*PI-PI/2+.12,r=(i%2?23:50)*(1+.07*Math.sin(i*2.7));x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.lineJoin='round';x.fillStyle=x.strokeStyle='#ffec7a';x.shadowColor='#ffd95e';x.shadowBlur=12;x.lineWidth=7;x.fill();x.stroke();x.shadowBlur=0;x.fill()}
 const st=new THREE.CanvasTexture(sc),ST=[[-1.1,15.5,0],[-7.2,12.6,1],[.9,12.5,-1.5],[3.4,10.1,1],[-5.5,8.4,-1],[-8.7,7.5,0],[3.6,7.8,.5],[6.0,13.2,-3],[-3.2,10.6,-4],[7.2,5.2,-2],[-9.6,15.0,-2]].map((q,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false,fog:false,opacity:0}));s.position.set(q[0],24.6+q[1],q[2]);T.add(s);return{s,i}});
 const P_=new V(),Q_=new V(),X_=new V(),Y_=new V(),W_=new V(),EU=new THREE.Euler();
 // wrap a tube of changing radius round a list of points
 const tube=(g,pts,nr,ns,rf)=>{const p=g.attributes.position.array;X_.set(0,0,1);let o=0;for(let j=0;j<=nr;j++){const c=pts[j],a=pts[Math.max(0,j-1)],b=pts[Math.min(nr,j+1)];W_.subVectors(b,a).normalize();X_.addScaledVector(W_,-X_.dot(W_));if(X_.lengthSq()<1e-5)X_.set(1,0,0);X_.normalize();Y_.crossVectors(W_,X_);const r=rf(j/nr);for(let i=0;i<ns;i++){const g=i/ns*6.28318,s=Math.sin(g)*r,k=Math.cos(g)*r;p[o++]=c.x+X_.x*k+Y_.x*s;p[o++]=c.y+X_.y*k+Y_.y*s;p[o++]=c.z+X_.z*k+Y_.z*s}}g.attributes.position.needsUpdate=true;g.computeVertexNormals()};
 const ring=[];for(let j=0;j<=TR;j++)ring.push(new V());const sp=SM.map(()=>{const a=[];for(let j=0;j<=40;j++)a.push(new V());return a});let warm=0;
 return{T,O,W,b,U,top,hd,bg,BU,BV,flame,FU,glow,pool,nd,TN,SG,TR,TS,taG,tail,SM,sp,ST,ring,tube,P_,Q_,EU,G:par}}
function tentUpdate(dt,t){const Z=TNT,A=Z.A;if(!A)return;const b=A.b;Z.lit=(b.sd||0)*(1-Math.min(1,(b.rd||0)*1.6))>.97;A.W.visible=A.G.visible||Z.lit;if(!A.W.visible)return;A.O.visible=Z2.room!==b;if(!A.G.visible&&(Z.sk=!Z.sk)){Z.dd=dt;return}if(Z.dd){dt+=Z.dd;Z.dd=0}const far=Math.hypot(cam.position.x-Z.wx,cam.position.z-Z.wz);if(far>230){return}
 let k=Z.force!==undefined?Z.force:(b.sd||0)*(1-Math.min(1,(b.rd||0)*1.6));Z.k+=(k-Z.k)*Math.min(1,dt*2.2);k=Z.k;const U=A.U;dt=Math.min(dt,.04);
 if(k>.985&&!Z.full){Z.full=true;Z.iv+=1.5;Z.burn=1.6;if(Z.seen)sfx('tentUp')}else if(k<.9)Z.full=false;Z.seen=true;
 // the burner coughs a blast now and then; the whole top takes a slow breath with it
 Z.bT-=dt;if(Z.bT<=0){Z.bT=6+Math.random()*6;if(k>.7){Z.burn=1;if(far<45)sfx('tentBurn',clamp(1-far/50,.1,1)*k)}}Z.burn=Math.max(0,Z.burn-dt*.75);
 Z.gT-=dt;if(Z.gT<=0){Z.gT=2.5+Math.random()*4;Z.gust=.5+Math.random()*.9}Z.gust*=Math.exp(-dt*.55);const wd=(.55+.25*Math.sin(t*.37)+Z.gust*.8);Z.wind+=(wd-Z.wind)*Math.min(1,dt*1.5);
 // nothing stirs until the colour reaches the crown; then the fire comes back and the sack fills behind it
 const fire=_smf(clamp((k-.34)/.60,0,1)),tg=.80*_smf(clamp((k-.42)/.52,0,1))+(Z.full?.20:0)+.05*Z.burn*fire+.05*clamp((k-.3)/.1,0,1)*Math.max(0,Math.sin(t*2.1));Z.iv+=((tg-Z.inf)*7-Z.iv*2.3)*dt;Z.inf=clamp(Z.inf+Z.iv*dt,0,1.25);const I=Z.inf,air=_smf(clamp(I*1.15,0,1));
 const stg=_smf(clamp((I-.16)/.52,0,1));Z.sv=(Z.sv||0)+((stg-(Z.st||0))*9-(Z.sv||0)*2.6)*dt;Z.st=clamp((Z.st||0)+Z.sv*dt,-.06,1.10);const st=Z.st;
 U.uT.value=t;U.uF.value=k>.985?9:k<.004?-1:k;U.uW.value=_smf(clamp((I-.22)/.42,0,1));U.uH.value=.66*(1-.8*((typeof LO!=='undefined'&&LO.k)||0));U.uG.value=(.12*Math.min(1,k*3)+.88*fire)*(.85+.10*Math.sin(t*11)*Math.sin(t*6.3)+.35*Z.burn);U.uL.value=HEMI.intensity/.85;
 // slow, heavy-light drift: weak springs, little damping
 Z.vx+=((-.55*Z.wind*(.3+.7*air)-Z.x)*.95-Z.vx*.55)*dt;Z.vz+=((.45*Math.sin(t*.41)*air-Z.z)*.85-Z.vz*.55)*dt;Z.x+=Z.vx*dt;Z.z+=Z.vz*dt;
 const bob=air*(.30*Math.sin(t*.83)+.14*Math.sin(t*1.37+1)),jit=Z.full?.018:.008*k,rise=air*.25+bob*.35;U.uR.value=rise;A.top.position.y=Z.YC+rise;A.top.rotation.set(Z.z*.010,0,-Z.x*.012);
 // the head: flopped over the lip of the crown when empty, upright and afloat when full
 const H=2.6+6.1*I+bob*.8,hd=A.hd,u1=clamp(st,0,1),arc=Math.sin(Math.PI*u1),fx=-3.05*(1-st)+Z.x*1.25*u1,fy=(3.72-.0)*(1-u1)+(1.07+H)*u1+arc*.9,fz=.75*(1-st)+Z.z*1.25*u1;
 hd.position.set(fx,fy,fz);A.EU.set(.34*(1-st)+Z.z*.10*u1+Math.sin(t*.6)*.03*air,0,1.72*(1-st)-Z.x*.13*u1+Math.sin(t*.71)*.03*air+(1-air)*.02*Math.sin(t*.9));hd.quaternion.setFromEuler(A.EU);
 // bulb: cloth strung between the crown and the head, along a curve that leaves one and arrives at the other
 const q0=Z.q0||(Z.q0=new THREE.Quaternion()),qs=Z.qs||(Z.qs=new THREE.Quaternion()),UPv=A.P_.set(0,1,0).applyQuaternion(hd.quaternion),ux=UPv.x,uy=UPv.y,uz=UPv.z,Lg=Math.hypot(fx,fy-.95,fz),a1=.42*Lg,a2=.36*Lg,lf=1-air,p=A.bg.attributes.position.array,N=A.BU,vv=A.Q_;let o=0;q0.set(0,0,0,1);
 for(let j=0;j<=A.BV;j++){const v=j/A.BV,w=1-v,b0=w*w*w,b1=3*w*w*v,b2=3*w*v*v,b3=v*v*v,cx=b2*(fx-ux*a2)+b3*fx,cy=b0*.95+b1*(.95+a1)+b2*(fy-.12-uy*a2)+b3*(fy-.12),cz=b2*(fz-uz*a2)+b3*fz;qs.copy(q0).slerp(hd.quaternion,_smf(v));
  const sn=Math.pow(Math.sin(Math.PI*v),.78),Iv=clamp(I*2.0-v*.95,0,1.22),lv=1-Math.min(1,Iv),bu=-1.15+(3.15)*Iv-.10*Math.max(0,I-1);
  for(let i=0;i<N;i++){const a=i/N*6.28318,f=Math.cos(a*18),cr_=Math.sin(a*5+v*9)*.5+Math.sin(a*11-v*14)*.3,r=3.86+(2.02-3.86)*v+bu*sn+sn*(f*(.05+.15*lv)+lv*(.30*cr_+.20*Math.sin(v*26+a*2))+jit*2.2*Math.sin(t*31+a*7+v*11)+.07*air*Math.sin(t*1.9+a*2-v*4)+.05*lv*Math.sin(t*1.3+a*3));
   vv.set(Math.sin(a)*r,0,Math.cos(a)*r).applyQuaternion(qs);/* slack cloth sinks */const sg=sn*lv*(.55+.35*Math.sin(a*3+v*7));let X=vv.x+cx,Y=vv.y+cy-sg,Q=vv.z+cz;const rr=Math.hypot(X,Q);if(Y<1.05&&v>.04&&rr<4.5)Y=1.05+.1*v;p[o++]=X;p[o++]=Y;p[o++]=Q}}
 A.bg.attributes.position.needsUpdate=true;A.bg.computeVertexNormals();
 // flame
 const fs=Math.min((.10+.90*fire)*(1+.30*Z.burn*fire),.10+.16*I+1.15*I*I);A.FU.uS.value=fs;A.FU.uB.value.set(fx*.42*Math.min(1,fs),fz*.42*Math.min(1,fs));A.glow.position.set(0,Z.YC+rise+1.4+2.0*fs,0);const gs=(3+17*fire)*(1+.25*Z.burn)*(1+.03*Math.sin(t*13));A.glow.scale.set(gs,gs,1);A.glow.material.opacity=.03+.17*fire+.12*Z.burn*fire;A.glow.material.opacity*=1-.5*LO.k;A.pool.material.opacity=(.02+.11*fire)*(1+.35*Z.burn+.06*Math.sin(t*12));
 // tail chain: floats up and streams with the wind when hot, hangs off the side when cold
 A.T.updateMatrixWorld(true);const nd=A.nd,inv=Z.inv||(Z.inv=new THREE.Matrix4());inv.copy(A.T.matrixWorld).invert();const M4=Z.m4||(Z.m4=new THREE.Matrix4());M4.multiplyMatrices(inv,hd.matrixWorld);const r0=A.P_.set(0,6.3,0).applyMatrix4(M4),r1=A.Q_.set(0,7.3,0).applyMatrix4(M4);
 if(!Z.init||Math.abs(nd[0].p.y-r0.y)>6){Z.init=true;nd.forEach((n,i)=>{n.p.set(r0.x-i*.3,r0.y+i*A.SG*(k>.5?.9:-.3),r0.z);n.o.copy(n.p)})}
 const sub=2,h=dt/sub;for(let s=0;s<sub;s++){for(let i=0;i<A.TN;i++){const n=nd[i],u=i/(A.TN-1),x=n.p.x,y=n.p.y,z=n.p.z,dr=Math.exp(-h*(1.5+1.2*(1-air)));const wv=Math.sin(t*2.9-i*.95),wv2=Math.sin(t*1.9-i*.55+2);
   const fx=-(8.5*Z.wind*(.12+1.5*u*u))*(.35+.65*air)+wv*1.2*u*air,fy=air*(21*Math.pow(1-u,1.3)+3.6+(wv*9+7*Math.sin(t*1.25-i*.85))*Math.min(1,u*1.6)*(.5+.5*Z.wind))-(1-air)*9,fz=(wv2*3.6*u)*air;n.p.x+=(x-n.o.x)*dr+fx*h*h;n.p.y+=(y-n.o.y)*dr+fy*h*h;n.p.z+=(z-n.o.z)*dr+fz*h*h;n.o.set(x,y,z)}
  for(let it=0;it<7;it++){nd[0].p.copy(r0);nd[1].p.lerp(r1,.8);for(let i=1;i<A.TN;i++){const a=nd[i-1].p,c=nd[i].p;let dx=c.x-a.x,dy=c.y-a.y,dz=c.z-a.z;const d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1,e=(d-A.SG)/d,w=i===1?1:.5;c.x-=dx*e*w;c.y-=dy*e*w;c.z-=dz*e*w;if(i>1){a.x+=dx*e*.5;a.y+=dy*e*.5;a.z+=dz*e*.5}}
   if(air<.9)for(let i=2;i<A.TN;i++){/* lie on the skin and the skirt instead of passing through */const c=nd[i].p,rr=Math.hypot(c.x,c.z),lim=c.y>Z.YC+1?0:c.y>Z.YC-3?5.6:4.9+(Z.YC-c.y)*.47;if(rr<lim+.3&&c.y<Z.YC+1){const q=(lim+.3)/(rr||1);c.x*=q;c.z*=q}}}}
 const cr=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u);for(let j=0;j<=A.TR;j++){const q=j/A.TR*(A.TN-1),i=Math.min(A.TN-2,q|0),u=q-i,a=nd[Math.max(0,i-1)].p,c=nd[i].p,d=nd[i+1].p,e=nd[Math.min(A.TN-1,i+2)].p;A.ring[j].set(cr(a.x,c.x,d.x,e.x,u),cr(a.y,c.y,d.y,e.y,u),cr(a.z,c.z,d.z,e.z,u))}
 A.tube(A.taG,A.ring,A.TR,A.TS,s=>.02+1.04*Math.pow(1-s,1.25)*(1-.12*Math.sin(Math.min(1,s*2.2)*Math.PI)));
 // smoke
 const sk=clamp((k-.80)/.18,0,1);A.SM.forEach((S,si)=>{S.m.visible=sk>.01;if(sk<=.01)return;const pts=A.sp[si],s0=A.P_.copy(S.h).applyMatrix4(M4),L=S.L*sk*(.85+.25*Z.wind);for(let j=0;j<=40;j++){const u=j/40,ph=u*12.5-t*2.3+S.ph,am=1.15*Math.pow(u,.75);pts[j].set(s0.x-L*Math.pow(u,1.15)*.92+Math.sin(ph*.7)*am*.35,s0.y+L*.34*u+Math.sin(ph)*am*(si?.55:.8),s0.z-.35+1.25*Math.sin(Math.min(1,u*3.2)*1.57)+.45*Math.cos(ph*.8)*u)}
  A.tube(S.g,pts,40,10,u=>S.r*(.55+.45*Math.sin(u*9.5*1.0-t*2.3+S.ph+1.2)*Math.min(1,u*3)+.35*Math.min(1,u*4))*Math.pow(1-u,.85)+.012)});
 for(const q of A.ST){const on=clamp((k-.80)*9-q.i*.06,0,1),tw=.72+.28*Math.sin(t*(1.7+q.i*.23)+q.i*2.1);q.s.material.opacity=on*(1-.85*LO.k);const s=(1.6+.5*(q.i%3===0?1:0))*on*tw+.001;q.s.scale.set(s,s,1);q.s.material.rotation=.18*Math.sin(t*.9+q.i)}}
