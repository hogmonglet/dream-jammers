// ================= THE MYSTERY BOX (Colin, Jan 1 2027): an old console TV with a cloud for a lid. Sketches: docs/mystery-box-*.png =================
const MBX={spot:0,buys:0,stay:[3,6],max:95,cy:1.40,cv:0,flood:0,face:'',turn:0,ry:-.55,y:0,deny:0,dial:0,dialT:0,fan:0,beam:0,tv:0,bl:2,arm:0,sq:1,sqv:0,pics:{},picT:2,leaves:0,
 rest:1.40,up:3.02,RC:[0xdccb86,0x9fc6c4,0xa5bf95,0xc79ab8,0xd08f86,0x8c93c2],
 // every spot has his back to a wall and open ground in front, so you meet him face to face (Colin, Jan 1)
 spots:[{x:-20.21,z:-.13,ry:1.646,on:()=>true},{x:-2.47,z:24.51,ry:4.564,on:()=>true},{x:-23.79,z:4.47,ry:.076,on:()=>true},{x:-18.97,z:-18.01,ry:-.598,on:()=>true},
  {x:17.84,z:46.01,ry:6.132,on:()=>CDS.gateOpen},{x:-17.34,z:53.44,ry:6.132,on:()=>CDS.gateOpen},
  {x:24.53,z:120.48,ry:7.702,on:()=>Z2.gateOpen},{x:40.02,z:140.36,ry:2.99,on:()=>Z2.gateOpen},{x:54.83,z:46.05,ry:4.864,on:()=>Z3.gateOpen},{x:79.32,z:48.75,ry:1.199,on:()=>Z3.gateOpen}]};
const MBB=(function(){if(!BLZ.on)return null;
 for(const o of MB.g.children)o.visible=false;const V=THREE.Vector3,N=new THREE.Group();MB.g.add(N);
 // ---- body: every part carries two colours, the real one and the drained one; the shader floods from one to the other
 const PX=[],NX=[],CA=[],CB_=[],c=new THREE.Color();
 const SEA={body:0x74c4ae,trim:0xe6cd98,foot:0xc98f3c,cream:0xf6e8c6,dark:0x16302e,slat:0x3f7268},GRY={body:0x6d738c,trim:0x9097ae,foot:0x5f647d,cream:0xa9aebf,dark:0x20233a,slat:0x484d66};
 const put=(g,k,f)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal,v=new V(),a=new V(),b=new V(),q=new V(),w=new V();const e=.002;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);w.fromBufferAttribute(n,i);if(f){/* bend position, carry the normal through the same bend */
    q.copy(Math.abs(w.y)<.9?_AY:_AZ).cross(w).normalize();const r=w.clone().cross(q);a.copy(v).addScaledVector(q,e);b.copy(v).addScaledVector(r,e);f(v);f(a);f(b);a.sub(v);b.sub(v);w.crossVectors(a,b).normalize()}
   PX.push(v.x,v.y,v.z);NX.push(w.x,w.y,w.z);c.set(SEA[k]);CA.push(c.r,c.g,c.b);c.set(GRY[k]);CB_.push(c.r,c.g,c.b)}};
 const rb=(w,h,d,r,sx,sy,sz)=>{const g=new THREE.BoxGeometry(w,h,d,sx||6,sy||6,sz||6),p=g.attributes.position,n=g.attributes.normal,v=new V(),q=new V(),H=[w/2,h/2,d/2];r=Math.min(r,...H);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);['x','y','z'].forEach((k,j)=>{const t=v[k]/H[j];/* crowd the grid toward the corners */v[k]=Math.sign(t)*Math.pow(Math.abs(t),.35)*H[j]});
   q.set(clamp(v.x,-H[0]+r,H[0]-r),clamp(v.y,-H[1]+r,H[1]-r),clamp(v.z,-H[2]+r,H[2]-r));v.sub(q);if(v.lengthSq()<1e-9)v.fromBufferAttribute(n,i);v.normalize();n.setXYZ(i,v.x,v.y,v.z);q.addScaledVector(v,r);p.setXYZ(i,q.x,q.y,q.z)}return g};
 const Y0=.26,Y1=1.0,tp=y=>{const t=(y-Y0)/(Y1-Y0);return.80+.20*t},W=.86,D=.53;          // the box leans outward to the top
 const at=(x,y,z)=>v=>{v.x+=x;v.y+=y;v.z+=z};
 for(const s of[1,-1]){put(rb(W*2,Y1-Y0,.07,.02,8,4,2),'body',v=>{v.y+=(Y0+Y1)/2;const k=tp(v.y);v.x*=k;v.z=s*D*k+v.z});put(rb(.07,Y1-Y0,D*2,.02,2,4,8),'body',v=>{v.y+=(Y0+Y1)/2;const k=tp(v.y);v.z*=k;v.x=s*W*k+v.x})}
 put(rb(W*1.64,.05,D*1.64,.02),'dark',at(0,.34,0));
 const RW=1.02,RD=.67,rim=.15;for(const s of[1,-1]){put(rb(RW*2,.13,rim,.04,10,4,4),'trim',at(0,1.045,s*(RD-rim/2)));put(rb(rim,.13,RD*2,.04,4,4,10),'trim',at(s*(RW-rim/2),1.045,0))}
 // arched fascia under the rim, as drawn: deep at the corners, thin in the middle
 const fascia=(w)=>{const s=new THREE.Shape(),h=.25,t=.07,k=.21;s.moveTo(-w,0);s.lineTo(w,0);s.lineTo(w-.055,-h);s.lineTo(w-k,-h);s.bezierCurveTo(w-k-.01,-t-.05,w-k-.06,-t,w-k-.17,-t);s.lineTo(-w+k+.17,-t);s.bezierCurveTo(-w+k+.06,-t,-w+k+.01,-t-.05,-w+k,-h);s.lineTo(-w+.055,-h);s.closePath();
  return new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:10})};
 for(const s of[1,-1]){const Q=new THREE.Quaternion().setFromAxisAngle(_AY,s>0?0:Math.PI),Q2=new THREE.Quaternion().setFromAxisAngle(_AY,s*Math.PI/2);
  put(fascia(RW-.035),'trim',v=>{v.z+=RD-.085+.13*v.y;v.y+=.995;v.applyQuaternion(Q)});put(fascia(RD-.035),'trim',v=>{v.z+=RW-.085+.17*v.y;v.y+=.995;v.applyQuaternion(Q2)})}
 for(const a of[1,-1])for(const b of[1,-1]){put(rb(.125,.78,.125,.025,4,4,4),'trim',v=>{v.y+=.56;const t=(v.y-.15)/.8;v.x=a*(.755+.17*t)+v.x*(.85+.2*t);v.z=b*(.475+.105*t)+v.z*(.85+.2*t)});
  put(rb(.20,.15,.20,.03,5,5,5),'foot',v=>{const t=(v.y+.075)/.15;v.x*=.86+.14*(1-Math.abs(t-.45));v.z*=.86+.14*(1-Math.abs(t-.45));v.x+=a*.745;v.z+=b*.468;v.y+=.085})}
 for(const s of[1,-1]){put(rb(W*1.62,.055,.055,.018),'trim',at(0,.275,s*D*.815));put(rb(.055,.055,D*1.62,.018),'trim',at(s*W*.815,.275,0))}
 // the face of the set: everything here sits on the leaning front panel
 const fr=(s)=>v=>{const y=.60+v.y,k=tp(y);v.z=s*(D*k+.035+v.z);v.x*=s;v.y=y};
 const rrect=(S,x,y,w,h,r)=>{S.moveTo(x-w+r,y-h);S.lineTo(x+w-r,y-h);S.quadraticCurveTo(x+w,y-h,x+w,y-h+r);S.lineTo(x+w,y+h-r);S.quadraticCurveTo(x+w,y+h,x+w-r,y+h);S.lineTo(x-w+r,y+h);S.quadraticCurveTo(x-w,y+h,x-w,y+h-r);S.lineTo(x-w,y-h+r);S.quadraticCurveTo(x-w,y-h,x-w+r,y-h);return S};
 const sh=rrect(new THREE.Shape(),-.19,-.005,.405,.245,.10);sh.holes.push(rrect(new THREE.Path(),-.19,-.005,.345,.188,.075));
 put(new THREE.ExtrudeGeometry(sh,{depth:.025,bevelEnabled:true,bevelThickness:.018,bevelSize:.014,bevelSegments:4,curveSegments:10}),'cream',fr(1));
 for(let i=0;i<4;i++)put(rb(.25,.018,.02,.008,4,2,2),'dark',v=>{v.x+=.43;v.y+=-.135-i*.042;fr(1)(v)});
 for(let i=0;i<6;i++)put(rb(.9,.022,.02,.008,4,2,2),'dark',v=>{v.y+=.16-i*.07;fr(-1)(v)});
 const rv=new THREE.SphereGeometry(.014,8,6);for(const q of[[-.66,.02],[-.66,-.18],[.245,.20],[.245,-.24],[.60,.03],[.60,-.20]])put(rv.clone(),'trim',v=>{v.x+=q[0];v.y+=q[1];fr(1)(v)});
 for(const s of[1,-1])for(const q of[[-.33,.12],[.33,.12],[-.3,-.2],[.3,-.2]])put(rv.clone(),'trim',v=>{v.z+=q[0];v.y+=.6+q[1];v.x=s*(W*tp(v.y)+.035+v.x*s)});
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(PX,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(NX,3));G.setAttribute('cA',new THREE.Float32BufferAttribute(CA,3));G.setAttribute('cB',new THREE.Float32BufferAttribute(CB_,3));
 const U={uF:{value:2}},bm=new THREE.MeshPhongMaterial({color:0xffffff,specular:0x30343c,shininess:38,emissive:0x161826});
 bm.onBeforeCompile=s=>{s.uniforms.uF=U.uF;s.vertexShader='attribute vec3 cA,cB;varying vec3 vA,vB,vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA=cA;vB=cB;vL=position;');
  s.fragmentShader='uniform float uF;varying vec3 vA,vB,vL;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat wv=uF+.028*sin(vL.x*11.+vL.z*9.)+.018*sin(vL.x*23.-vL.z*17.);float fk=smoothstep(-.006,.006,vL.y-wv);diffuseColor.rgb=mix(vB,vA,fk);float ins=step(abs(vL.x),.86*(.80+.20*(vL.y-.26)/.74)-.030)*step(abs(vL.z),.53*(.80+.20*(vL.y-.26)/.74)-.030)*step(vL.y,1.0);diffuseColor.rgb*=1.-.72*ins;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vA*fk*vec3(.34,.30,.20);totalEmissiveRadiance+=vec3(.75,1.,.92)*smoothstep(.022,.0,abs(vL.y-wv))*step(wv,1.2);')};
 const body=new THREE.Mesh(G,bm);N.add(body);
 const ft=G=>{const p=G.attributes.position,v=new V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);fr(1)(v);p.setXYZ(i,v.x,v.y,v.z)}G.computeVertexNormals();return G};
 // screen
 const tc=document.createElement('canvas');tc.width=192;tc.height=108;const tx=tc.getContext('2d'),tt=new THREE.CanvasTexture(tc);const sg=new THREE.PlaneGeometry(.72,.40,14,10);{const p=sg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/.36,y=p.getY(i)/.2;p.setXYZ(i,p.getX(i)-.19,p.getY(i)-.005,.004+.022*(1-x*x)*(1-y*y))}}
 const scr=new THREE.Mesh(ft(sg),new THREE.MeshBasicMaterial({map:tt}));N.add(scr);
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:GTEX,color:0x7fb0d8,transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(1.7,1.2,1);glow.position.set(-.19,.60,.60);N.add(glow);
 // dials
 const dm=new THREE.MeshPhongMaterial({color:0xf1e7cf,specular:0x404040,shininess:40,emissive:0x1a1a1e}),dk=new THREE.MeshBasicMaterial({color:0x1d1b2a}),dials=[[.43,.135,.098],[.43,-.045,.064]].map(q=>{const g=new THREE.Group(),y=.6+q[1],r=q[2];g.position.set(q[0],y,D*tp(y)+.04);g.rotation.x=.14;
  const a=new THREE.Mesh(new THREE.CylinderGeometry(r*.92,r,.03,28),dm),b=new THREE.Mesh(new THREE.CylinderGeometry(r*.50,r*.58,.045,24),dm),k=new THREE.Group(),e=new THREE.Mesh(new THREE.TorusGeometry(r*.60,.006,6,28),dk),n=new THREE.Mesh(rb(.016,r*.80,.014,.006,2,2,2),dk);
  a.rotation.x=b.rotation.x=Math.PI/2;a.position.z=.012;b.position.z=.034;e.position.z=.029;n.position.z=.060;k.add(b,n);g.add(a,e,k);N.add(g);return k});
 // fans in the corner brackets
 const fm=new THREE.MeshBasicMaterial({color:0x4c5169});for(const s of[1,-1])for(const a of[1,-1])for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.030+i*.030,.0065,5,10,Math.PI*.42),fm);t.position.set(a*(RW-.075),.962,s*(RD-.012-.13*.05));t.rotation.z=a>0?Math.PI*1.04:Math.PI*1.54;t.rotation.x=s*.13;N.add(t)}
 // ---- rainbow: six ribbons out of the box, up behind the gun, into the cloud
 const UR={uTop:{value:0},uT:{value:0}},rp=[[.36,.40],[.30,.70],[.14,.98],[-.10,1.22],[-.28,1.55],[-.36,2.0],[-.38,2.5],[-.38,3.1]].map(q=>new V(0,q[1],q[0])),rc=new THREE.CatmullRomCurve3(rp),RP=[],RCL=[],RU=[];
 for(let b=0;b<6;b++){const w=.222,x0=-.666+b*w;c.set(MBX.RC[b]);for(let i=0;i<40;i++){const p=rc.getPoint(i/40),q=rc.getPoint((i+1)/40),x1=x0+w*.965;for(const v of[[x0,p],[x1,p],[x1,q],[x0,p],[x1,q],[x0,q]]){RP.push(v[0],v[1].y,v[1].z);RCL.push(c.r,c.g,c.b);RU.push((v[0]-x0)/w)}}}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(RP,3));rg.setAttribute('col',new THREE.Float32BufferAttribute(RCL,3));rg.setAttribute('ux',new THREE.Float32BufferAttribute(RU,1));
 const rain=new THREE.Mesh(rg,new THREE.ShaderMaterial({uniforms:UR,side:THREE.DoubleSide,vertexShader:'attribute vec3 col;attribute float ux;varying vec3 c,p;varying float u;void main(){c=col;p=position;u=ux;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uTop,uT;varying vec3 c,p;varying float u;void main(){if(p.y>uTop)discard;float s=.60+.34*smoothstep(.45,1.5,p.y);s*=.93+.07*smoothstep(0.,.12,u)*smoothstep(1.,.88,u);s+=.05*smoothstep(.93,1.,sin(p.y*3.2-uT*2.2));gl_FragColor=vec4(c*s*.92,1.);}'}));N.add(rain);
 // light leaking under the sleeping cloud
 const lk=rb(RW*2+.03,.035,RD*2+.03,.015,24,2,6),lc=[];for(let i=0;i<lk.attributes.position.count;i++){c.set(MBX.RC[clamp(Math.floor((lk.attributes.position.getX(i)/RW*.5+.5)*6),0,5)]);lc.push(c.r,c.g,c.b)}lk.setAttribute('color',new THREE.Float32BufferAttribute(lc,3));const leak=new THREE.Mesh(lk,new THREE.MeshBasicMaterial({vertexColors:true}));leak.position.y=1.118;N.add(leak);
 // ---- the cloud
 const CM=new THREE.ShaderMaterial({fog:true,uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{uB:{value:1}}]),vertexShader:'#include <fog_pars_vertex>\nvarying vec3 n,e;void main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-mvPosition.xyz);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
  fragmentShader:'#include <fog_pars_fragment>\nuniform float uB;varying vec3 n,e;void main(){vec3 m=normalize(n);float l=dot(m,normalize(vec3(-.34,.72,.60)));float k=smoothstep(-.02,.30,l);vec3 c=mix(vec3(.66,.60,.83),vec3(.955,.935,.985),k);c=mix(c,vec3(.60,.54,.78),smoothstep(.42,.10,dot(m,normalize(e)))*.55);gl_FragColor=vec4(c*uB,1.);\n#include <fog_fragment>\n}'});
 const CL=new THREE.Group();N.add(CL);const sp=new THREE.SphereGeometry(1,30,22);
 const L=[[-.25,-.10,.40,.55,.43,.44],[.62,-.20,.32,.45,.36,.40],[-1.00,-.13,.12,.37,.36,.36],[-.46,.24,-.12,.50,.35,.42],[.42,.20,-.12,.52,.39,.44],[1.08,.00,-.04,.30,.30,.30],[0,-.04,-.44,.60,.42,.40],[-.66,-.10,-.36,.44,.35,.38],[.70,-.10,-.36,.46,.36,.38],[0,-.14,0,.98,.30,.56]].map((q,i)=>{const m=new THREE.Mesh(sp,CM);m.position.set(q[0],q[1],q[2]);m.scale.set(q[3],q[4],q[5]);CL.add(m);return{m,q,ph:i*1.9}});
 // three little knuckles on each arm, only there while he carries the box
 const KN=[];for(const s of[-1,1])for(let i=0;i<3;i++){const m=new THREE.Mesh(sp,CM);m.visible=false;CL.add(m);KN.push({m,s,i})}
 const PF=[[-.60,1.22,.18,.045],[-.80,1.52,.20,.085],[-1.00,1.96,.14,.135],[.34,1.22,.42,.050],[.72,1.52,.36,.095],[1.04,2.02,.22,.175]].map((q,i)=>{const m=new THREE.Mesh(sp,CM);N.add(m);return{m,q,ph:i*1.3}});
 // ---- the face: Colin's drawings, measured against the front lobe (-1..1 across it)
 const fc=document.createElement('canvas');fc.width=fc.height=384;const fx=fc.getContext('2d'),ftx=new THREE.CanvasTexture(fc),fg=new THREE.SphereGeometry(1.012,40,30,0,Math.PI,0,Math.PI);{const p=fg.attributes.position,u=fg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)*.5+.5,p.getY(i)*.5+.5)}
 const fmesh=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({map:ftx,transparent:true,depthWrite:false}));L[0].m.add(fmesh);
 const X=v=>(v+1)*192,K='#14121f';
 const brush=(pts,w,taper)=>{const q=[];for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],d=pts[i+1],e=pts[Math.min(pts.length-1,i+2)];for(let k=0;k<14;k++){const t=k/14,t2=t*t,t3=t2*t;q.push([0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t2+(3*b[j]-a[j]-3*d[j]+e[j])*t3)))}}q.push(pts[pts.length-1]);
  fx.fillStyle=K;q.forEach((p,i)=>{const t=i/(q.length-1),r=w*(taper?.35+.65*Math.sin(Math.PI*Math.min(1,Math.max(0,.06+t*.88))):1);fx.beginPath();fx.arc(X(p[0]),X(p[1]),r,0,6.3);fx.fill()})};
 const el=(x,y,rx,ry,f,w)=>{fx.beginPath();fx.ellipse(X(x),X(y),rx*192,ry*192,0,0,6.3);if(f){fx.fillStyle=f;fx.fill()}if(w){fx.strokeStyle=K;fx.lineWidth=w;fx.stroke()}};
 const lens=(pts)=>{fx.beginPath();fx.moveTo(X(pts[0][0]),X(pts[0][1]));fx.quadraticCurveTo(X(pts[1][0]),X(pts[1][1]),X(pts[2][0]),X(pts[2][1]));fx.quadraticCurveTo(X(pts[3][0]),X(pts[3][1]),X(pts[0][0]),X(pts[0][1]));fx.fillStyle=K;fx.fill();fx.lineWidth=5;fx.lineJoin='round';fx.strokeStyle=K;fx.stroke()};
 const grinM=()=>brush([[-.775,.085],[-.705,.25],[-.53,.35],[-.45,.475],[-.355,.525],[-.20,.485],[-.105,.525],[-.015,.575],[.09,.54],[.186,.46],[.34,.475],[.457,.40],[.554,.315],[.67,.25],[.70,.15]],4.6);
 const eyeL=()=>lens([[-.49,-.06],[-.40,-.02],[-.25,.075],[-.40,.10]]),eyeR=()=>lens([[.14,.075],[.27,.05],[.37,0],[.33,.10]]);
 const FACES={
  sleep(){brush([[-.479,-.05],[-.475,.10],[-.42,.21],[-.355,.13],[-.317,0]],6.2,1);brush([[.215,-.01],[.222,.18],[.283,.30],[.345,.21],[.366,.045]],6.2,1);brush([[-.41,.39],[-.25,.53],[-.068,.59],[.09,.53],[.216,.415]],7,1)},
  money(k){el(-.352,.057,.187,.236,'#fbf9ff',7);el(.258,.082,.206,.25,'#fbf9ff',7);const s=k||0;el(-.347+s*.05,.17,.084,.11,K);el(.218+s*.05,.189,.088,.116,K);el(-.328+s*.05,.189,.036,.048,'#fff');el(.215+s*.05,.21,.038,.052,'#fff');
   fx.beginPath();fx.moveTo(X(-.388),X(.54));fx.bezierCurveTo(X(-.24),X(.50),X(-.17),X(.333),X(-.08),X(.333));fx.bezierCurveTo(X(.03),X(.333),X(.10),X(.52),X(.275),X(.572));fx.bezierCurveTo(X(.10),X(.60),X(.06),X(.70),X(-.065),X(.70));fx.bezierCurveTo(X(-.22),X(.70),X(-.26),X(.56),X(-.388),X(.54));fx.fillStyle=K;fx.fill();
   fx.beginPath();fx.moveTo(X(-.19),X(.44));fx.bezierCurveTo(X(-.13),X(.35),X(-.02),X(.35),X(.035),X(.44));fx.bezierCurveTo(X(-.04),X(.475),X(-.13),X(.475),X(-.19),X(.44));fx.fillStyle='#fbf9ff';fx.fill()},
  grin(){eyeL();eyeR();grinM()},
  blink(){brush([[-.49,.03],[-.37,.07],[-.25,.05]],4.5,1);brush([[.14,.05],[.26,.07],[.37,.03]],4.5,1);grinM()},
  wink(){eyeL();brush([[.12,.03],[.19,.13],[.27,.15],[.37,.05]],6.2,1);grinM()},
  yawn(k){const o=clamp(k,0,1);brush([[-.52,.02-.1*o],[-.42,.11-.05*o],[-.30,.10-.05*o],[-.22,.0-.05*o]],6,1);brush([[.12,.0-.05*o],[.20,.10-.05*o],[.32,.11-.05*o],[.42,.02-.1*o]],6,1);el(-.05,.42,.13+.16*o,.05+.33*o,K);if(o>.35)el(-.05,.42+.20*o,.13*o+.02,.12*o,'#c9808f')}};
 const face=(n,k)=>{fx.clearRect(0,0,384,384);FACES[n](k);ftx.needsUpdate=true};
 // ---- gun preview
 const gun=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,opacity:0}));gun.position.set(0,1.80,.16);N.add(gun);
 // ---- the beam: the same six bands, straight down out of the sky
 const BU={uA:{value:0},uT:{value:0}};BU.cs={value:MBX.RC.map(h=>new THREE.Color(h))};const bg=new THREE.PlaneGeometry(1,1,1,1);bg.translate(0,.5,0);
 const beam=new THREE.Mesh(bg,new THREE.ShaderMaterial({uniforms:BU,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uA,uT;uniform vec3 cs[6];varying vec2 u;void main(){float x=u.x*6.;vec3 c=vec3(0.);for(int i=0;i<6;i++){float f=float(i);c+=cs[i]*smoothstep(-.12,.12,x-f)*smoothstep(-.12,.12,f+1.-x);}float e=smoothstep(0.,.10,u.x)*smoothstep(1.,.90,u.x);float a=uA*e*smoothstep(0.,.012,u.y)*(1.-smoothstep(.55,1.,u.y))*(.88+.12*sin(u.y*60.-uT*1.6+u.x*3.));float l=dot(c,vec3(.33));c=clamp(mix(vec3(l),c,2.3),0.,1.);gl_FragColor=vec4(c,a);}'}));beam.frustumCulled=false;beam.renderOrder=101;scene.add(beam);
 return{N,U,UR,rain,leak,CL,L,KN,PF,face,gun,beam,BU,tx,tt,dials,dm,fm,glow,CM,body}})();
// a picture of the real gun from the side, with a white outline cut around it
function boxPic(i){if(MBX.pics[i])return MBX.pics[i];const M_=CHM[i];if(!M_)return null;const g=M_.g,W_=640,H_=320,R_=renderer,on=[],vis=[],V=THREE.Vector3;let t=null;
 try{for(let o=g;o;o=o.parent){vis.push([o,o.visible]);o.visible=true}scene.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),bb=new THREE.Box3(),v=new V();
  g.traverse(o=>{let a=o,sh=true;while(a!==g){if(!a.visible)sh=false;a=a.parent}if(!sh)return;const mt=o.material,ad=mt&&!Array.isArray(mt)&&(mt.blending===THREE.AdditiveBlending||(mt.transparent&&mt.opacity<.06));if(!o.isMesh||ad)return;if(o.isInstancedMesh){o.layers.enable(7);on.push(o);return}const p=o.geometry&&o.geometry.attributes.position;if(!p||!p.count)return;o.layers.enable(7);on.push(o);
   const mm=inv.clone().multiply(o.matrixWorld),st=Math.max(1,Math.floor(p.count/900));for(let k=0;k<p.count;k+=st){v.fromBufferAttribute(p,k).applyMatrix4(mm);if(isFinite(v.x))bb.expandByPoint(v)}});
  scene.traverse(o=>{if(o.isLight){o.layers.enable(7);on.push(o)}});const c=bb.getCenter(new V()),s=bb.getSize(new V()),hw=Math.max(s.z/2,s.y)*1.0+.02,ww=Math.max(s.z/2*1.10,s.y/2*1.10*2)+.01;
  const cam_=new THREE.OrthographicCamera(-ww,ww,ww/2,-ww/2,.01,20);cam_.layers.set(7);const wp=q=>g.localToWorld(q),d=new V(1,.22,-.16).normalize().multiplyScalar(3),C0=wp(c.clone()),CP=wp(c.clone().add(d));cam_.up.copy(new V(0,1,0).transformDirection(g.matrixWorld));const sc=g.getWorldScale(new V()).x;cam_.left*=sc;cam_.right*=sc;cam_.top*=sc;cam_.bottom*=sc;cam_.updateProjectionMatrix();cam_.position.copy(CP);cam_.lookAt(C0);cam_.updateMatrixWorld();
  const rt=MBX.rt||(MBX.rt=new THREE.WebGLRenderTarget(W_,H_)),bg=scene.background,fg=scene.fog,cc=new THREE.Color(),ca=R_.getClearAlpha();R_.getClearColor(cc);const old=R_.getRenderTarget();scene.background=null;scene.fog=null;R_.setRenderTarget(rt);R_.setClearColor(0,0);R_.clear();(window.RR||R_.render).call(R_,scene,cam_);const px=new Uint8Array(W_*H_*4);R_.readRenderTargetPixels(rt,0,0,W_,H_,px);R_.setRenderTarget(old);R_.setClearColor(cc,ca);scene.background=bg;scene.fog=fg;
  const a=document.createElement('canvas');a.width=W_;a.height=H_;const x=a.getContext('2d'),im=x.createImageData(W_,H_);for(let y=0;y<H_;y++)for(let k=0;k<W_;k++){const s=((H_-1-y)*W_+k)*4,d=(y*W_+k)*4;for(let j=0;j<3;j++)im.data[d+j]=Math.min(255,255*Math.pow(px[s+j]/255,.80)*1.08);im.data[d+3]=px[s+3]>0?255:0}x.putImageData(im,0,0);
  const w=document.createElement('canvas');w.width=W_;w.height=H_;const q=w.getContext('2d');q.drawImage(a,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,W_,H_);
  const o=document.createElement('canvas');o.width=W_;o.height=H_;const z=o.getContext('2d');let x0=W_,x1=0,y0=H_,y1=0;for(let y=0;y<H_;y+=2)for(let k=0;k<W_;k+=2)if(im.data[(y*W_+k)*4+3]){if(k<x0)x0=k;if(k>x1)x1=k;if(y<y0)y0=y;if(y>y1)y1=y}const fz=Math.min(W_*.92/(x1-x0+2),H_*.90/(y1-y0+2),2.6);z.imageSmoothingQuality='high';z.translate(W_/2,H_/2);z.scale(fz,fz);z.translate(-(x0+x1)/2,-(y0+y1)/2);for(let k=0;k<28;k++)z.drawImage(w,Math.cos(k/28*6.283)*8.5/fz,Math.sin(k/28*6.283)*8.5/fz);z.drawImage(a,0,0);t=new THREE.CanvasTexture(o);t.userData={cv:o}}catch(e){t=null;MBX.err=String(e)}
 for(const o of on)o.layers.disable(7);for(const [o,b] of vis)o.visible=b;MBX.pics[i]=t;return t}
function boxAt(k){const s=MBX.spots[k];if(s.u!==undefined){const w=z2w(s.u,s.d);return{x:w.x,z:w.z,ry:s.ry}}return s}
const BXO=BOX.find(b=>b.x===BOXC.x&&b.z===BOXC.z&&b.low);
function boxSolid(on){const o=BXO;o.x=BOXC.x;o.z=BOXC.z;o.c=Math.cos(MBX.ry);o.s=-Math.sin(MBX.ry);o.by=tH(o.x,o.z);o.hw=on?1.40:0;o.hd=on?1.08:0;navBake(o.x,o.z,10)}
function boxPut(k){const q=boxAt(k);MBX.spot=k;BOXC.x=q.x;BOXC.z=q.z;MBX.ry=q.ry===undefined?Math.atan2(P.x-q.x,P.z-q.z):q.ry}
function boxNext(){const L=[];MBX.spots.forEach((s,i)=>{if(i===MBX.spot||!s.on())return;const q=boxAt(i),d=Math.hypot(q.x-P.x,q.z-P.z);if(d>6&&d<MBX.max)L.push(i)});return L.length?L[Math.random()*L.length|0]:-1}
function boxTV(t){const B=MBB,x=B.tx,w=192,h=108;const busy=BX.st==='cycling'&&BX.t>.8;const g=x.createRadialGradient(w/2,h/2,6,w/2,h/2,120);g.addColorStop(0,busy?'#f4fbff':'#dfeefb');g.addColorStop(1,busy?'#9cc4de':'#7ea6c6');x.fillStyle=g;x.fillRect(0,0,w,h);
 if(MBX.deny>0){x.fillStyle='#22283e';x.fillRect(0,0,w,h);if(Math.sin(t*16)>-.5){x.fillStyle='#ff6b7a';x.font='34px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText('NO SIGNAL',w/2,h/2+2)}}
 else{for(let i=0;i<26;i++){const y=Math.random()*h,l=10+Math.random()*46;x.fillStyle=Math.random()<.5?'rgba(40,52,84,.34)':'rgba(255,255,255,.5)';x.fillRect(Math.random()*w-10,y,l,1.6)}
  const o=BX.st==='offer',s=busy?'?':o?'!':'?';x.fillStyle='#14121f';x.font='84px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2+(busy?(Math.random()-.5)*12:0),h/2+5);const r=((t*.35)%1.3)*h;x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,r-9,w,9)}B.tt.needsUpdate=true}
if(MBB){BOXC.near=3.5;
Object.assign(SFX,{bxPop(t){tn('ui',t,.20,'sine',180,760,.4,true);nz('ui',t+.02,.28,'bandpass',500,2400,.8,.25)},
 bxYawn(t){tn('ui',t,.75,'sine',210,430,.26,true);tn('ui',t+.72,.85,'sine',430,120,.26,true);tn('ui',t,.75,'triangle',212,436,.10,true);tn('ui',t+.72,.85,'triangle',436,122,.10,true);nz('ui',t+.1,1.3,'bandpass',500,900,1.4,.16)},
 bxWink(t){tn('ui',t,.10,'triangle',1180,1580,.22,true);tn('ui',t+.07,.35,'sine',2100,2120,.12,true)},
 bxGrab(t){nz('ui',t,.18,'lowpass',900,260,1,.45);tn('ui',t,.16,'sine',170,90,.4)},
 bxUp(t){nz('ui',t,1.9,'bandpass',260,1900,.9,.30,true);tn('ui',t,1.5,'sine',140,620,.16,true)},
 bxDown(t){nz('ui',t,1.5,'bandpass',1700,240,.9,.25,true);tn('ui',t,1.5,'sine',640,150,.13,true)}});Object.assign(SFXG,{tentUp:1.4,tentBurn:1.2,bxPop:1.3,bxYawn:1.6,bxWink:1.2,bxGrab:1.5,bxUp:1.3,bxDown:1.2});
boxInteract=function(){if(S.dead||boxDist()>BOXC.near)return;
 if(BX.st==='idle'){if(CB.amt<BOXC.cost){BX.deny=.8;MBX.deny=1.3;sfx('boxDeny');return}cbSpend(BOXC.cost);
  BX.st='cycling';BX.t=0;BX.tickT=0;BX.show=-1;BX.item=POOLIDX[Math.random()*POOLIDX.length|0];MBX.buys++;{const h=MBX.spots[MBX.spot].ry,a=Math.atan2(P.x-BOXC.x,P.z-BOXC.z)-h;MBX.want=h+clamp(Math.atan2(Math.sin(a),Math.cos(a)),-.22,.22)}MBX.sqv=-5;sfx('bxPop');sfx('boxOpen')}
 else if(BX.st==='offer'){giveWeapon(BX.item);BX.st='closing';BX.t=0;sfx('boxTake')}};
const _arR=arsenalReset;arsenalReset=function(){_arR();MBX.buys=0;MBX.flood=0;MBX.cy=MBX.rest;MBX.cv=0;MBX.y=0;MBX.arm=0;MBX.want=undefined;boxPut(0);boxSolid(true);MB.g.rotation.set(0,MBX.ry,0)};
const boxGo=()=>{const a=MBX.stay[0],b=MBX.stay[1];return MBX.buys>=b||(MBX.buys>=a&&Math.random()<.4)};
boxUpdate=function(dt,t){const B=MBB,X=MBX,d=boxDist(),st0=BX.st;BX.t+=dt;let fc='sleep',fk=0,open=0,tgt=X.rest,jig=1,puff=0;
 if(BX.st==='idle')BX.t=0;
 if(BX.st==='cycling'){open=1;tgt=X.up;const t0=1.0,u=clamp((BX.t-t0)/(BOXC.cycle-t0),0,1);BX.u=u;fc=BX.t<1.25?'money':'grin';fk=BX.t>.55?Math.sin((BX.t-.55)*9)*.6:0;
  if(BX.t>t0){BX.tickT-=dt;if(BX.tickT<=0){let k;do{k=POOLIDX[Math.random()*POOLIDX.length|0]}while(k===BX.show&&POOLIDX.length>1);BX.show=BX.t>=BOXC.cycle-.05?BX.item:k;BX.tickT=.08+.34*u*u*u;BX.bump=1;X.dialT+=Math.PI/4;X.fan=1;sfx('boxTick',u)}}
  if(BX.t>=BOXC.cycle){BX.st='offer';BX.t=0;BX.show=BX.item;BX.bump=1.6;X.fan=1.5;sfx('boxSettle')}}
 else if(BX.st==='offer'){open=1;tgt=X.up;fc='grin';if(BX.t>=BOXC.offer){BX.st='closing';BX.t=0;sfx('boxClose')}}
 else if(BX.st==='closing'){if(X.nx===undefined)X.nx=boxGo()?boxNext():-1;const go=X.nx>=0;tgt=go?1.95:X.rest;fc=go?'grin':BX.t<.45?'grin':'sleep';if(BX.t>.9){BX.show=-1;if(go){BX.st='leave';BX.t=0}else{BX.st='idle';X.nx=undefined}}}
 // the exit: a big yawn, a wink, he grabs the box and floats off
 else if(BX.st==='leave'){const q=BX.t,at=(s,n)=>{if(q>=s&&q-dt<s)sfx(n)};at(.05,'bxYawn');at(1.95,'bxWink');at(2.72,'bxGrab');at(3.35,'bxUp');
  if(q<1.8){const k=q<.8?_smf(q/.8):q<1.25?1:1-_smf((q-1.25)/.5);fc='yawn';fk=k;tgt=1.95+.22*k;puff=k}else if(q<2.55){fc=q<1.95||q>2.35?'grin':'wink';tgt=1.95;if(q>=1.95&&q<2.3)puff=.25}else{fc='grin';tgt=X.rest+.02;X.arm=Math.min(1,X.arm+dt*5)}
  if(q>3.0&&q<3.35)X.sq+=(.88-X.sq)*Math.min(1,dt*16);
  if(q>3.35){if(q-dt<=3.35){boxSolid(false);X.sqv=7;for(let i=0;i<9;i++)dustAdd(BOXC.x+(Math.random()-.5)*2,BOXC.z+(Math.random()-.5)*2,.8+Math.random()*.7,(Math.random()-.5)*3,(Math.random()-.5)*3)}const w=q-3.35;X.y=.55*w*w+.9*w+.13*w*w*w;jig=2}
  if(q>8.2){BX.st='gone';BX.t=0;X.leaves++}}
 else if(BX.st==='gone'){MB.g.visible=false;if(BX.t>1.6){if(!X.spots[X.nx].on())X.nx=0;boxPut(X.nx);X.nx=undefined;X.buys=0;X.y=46;MB.g.visible=true;BX.st='land';BX.t=0;X.dn=0}}
 else if(BX.st==='land'){const u=clamp(BX.t/3.4,0,1);X.y=46*Math.pow(1-u,2.2);fc=u<.9?'grin':'blink';X.arm=1;if(BX.t>1.9&&BX.t-dt<=1.9)sfx('bxDown');
  if(u>=1){X.y=0;BX.st='idle';BX.t=0;X.sqv=-6;boxSolid(true);sfx('thud');for(let i=0;i<12;i++)dustAdd(BOXC.x+(Math.random()-.5)*2.4,BOXC.z+(Math.random()-.5)*2.4,.8+Math.random()*.8,(Math.random()-.5)*4,(Math.random()-.5)*4)}}
 if(BX.st==='idle'||BX.st==='closing')X.arm=Math.max(0,X.arm-dt*2.2);
 BX.bump=Math.max(0,BX.bump-dt*5);BX.deny=Math.max(0,BX.deny-dt);X.deny=Math.max(0,X.deny-dt);X.fan=Math.max(0,X.fan-dt*3.2);
 // springs: the lid and the squash of the whole thing
 X.cv+=((tgt-X.cy)*(open?70:46)-X.cv*(open?11.5:9))*dt;X.cy+=X.cv*dt;X.sqv+=((1-X.sq)*240-X.sqv*13)*dt;X.sq=clamp(X.sq+X.sqv*dt,.7,1.25);BX.lid+=((open?1:0)-BX.lid)*Math.min(1,dt*6);
 X.flood=clamp(X.flood+(open?dt*(BX.t>.18||BX.st!=='cycling'?1.25:0):-dt*1.3),0,1);B.U.uF.value=1.32-1.5*X.flood;
 // he turns the set to face whoever paid
 if(X.want!==undefined){let a=X.want-X.ry;a=Math.atan2(Math.sin(a),Math.cos(a));const s=a*Math.min(1,dt*7);X.ry+=s;if(Math.abs(a)<.02){X.want=undefined;boxSolid(true)}}
 const fly=X.y>.02,gy=tH(BOXC.x,BOXC.z);/* swing out from the wall before climbing, so he clears the eaves */const ow=fly?Math.min(2.6,X.y*1.5):0;MB.g.position.set(BOXC.x+(fly?Math.sin(t*1.1)*Math.min(.5,X.y*.06):0)+Math.sin(MBX.spots[X.spot].ry)*ow,gy+X.y,BOXC.z+Math.cos(MBX.spots[X.spot].ry)*ow);MB.g.rotation.set(fly?Math.sin(t*1.7)*.07:0,X.ry,fly?Math.sin(t*1.3)*.10:0);
 const far=Math.hypot(cam.position.x-BOXC.x,cam.position.z-BOXC.z);
 B.N.scale.set(1/Math.sqrt(X.sq),X.sq,1/Math.sqrt(X.sq));
 const slp=fc==='sleep'?1:0;X.slp=(X.slp===undefined?1:X.slp)+(slp-(X.slp===undefined?1:X.slp))*Math.min(1,dt*5);const br=Math.sin(t*1.5)*X.slp;
 B.CL.position.set(0,X.cy+(1-X.slp)*Math.sin(t*2.3)*.03,0);const ps=1+puff*.16,vs=clamp(X.cv*.035,-.16,.16);B.CL.scale.set((1-vs*.5+.012*br)*ps*(1+.03*X.slp),(1+vs-.10*X.slp+.030*br)*ps,(1-vs*.5+.012*br)*ps*(1+.03*X.slp));B.CL.rotation.z=(1-X.slp)*Math.sin(t*1.9)*.03;
 const ar=_smf(X.arm);B.L.forEach((l,i)=>{const q=l.q,w=.012*jig*Math.sin(t*(2.2+i*.13)+l.ph),isL=i===2,isR=i===5,a=isL||isR?ar:0;l.m.position.set(q[0]+(isL?-.10:isR?.02:0)*a,q[1]-(isL?.27:isR?.40:0)*a+w*.6,q[2]+(isR?.10:0)*a);l.m.scale.set(q[3]*(1+w)*(1-.14*a*(isL?1:0)),q[4]*(1-w)*(1+.10*a),q[5]*(1+w))});
 for(const k of B.KN){k.m.visible=ar>.05;if(k.m.visible){k.m.position.set(k.s*(1.13),-.56-.02*Math.abs(k.i-1),.11+(k.i-1)*.19);k.m.scale.set(.10*ar,.135*ar,.10*ar)}}
 const up=clamp((X.cy-1.9)/.9,0,1);B.PF.forEach((p,i)=>{const s=clamp(up*3-(i%3)*.7,0,1)*(open||BX.st==='closing'?1:0);p.m.visible=s>.01;p.m.position.set(p.q[0],p.q[1]+Math.sin(t*2+p.ph)*.03,p.q[2]);const r=p.q[3]*s*(1+.06*Math.sin(t*3+p.ph));p.m.scale.set(r*1.35,r,r*1.1)});
 B.UR.uT.value=t;B.UR.uTop.value=X.cy-.22;B.rain.visible=X.cy>1.62;B.leak.visible=X.cy<1.75&&BX.st!=='leave';const lp=1.02+.16*Math.sin(t*1.5);B.leak.material.color.setScalar(lp);
 // face: blink now and then while he's awake
 X.bl-=dt;if(X.bl<-.12)X.bl=1.6+Math.random()*2.6;if(fc==='grin'&&X.bl<0)fc='blink';const key=fc+(fc==='yawn'||fc==='money'?(fk*12|0):'');if(key!==X.face){X.face=key;B.face(fc,fk)}
 // gun in front of the rainbow
 const sh=BX.show>=0&&(BX.st==='cycling'||BX.st==='offer'||BX.st==='closing');if(sh&&X.shown!==BX.show){X.shown=BX.show;const p=boxPic(BX.show)||MTEX[BX.show]||(MTEX[BX.show]=wLabel(BX.show));B.gun.material.map=p;B.gun.material.needsUpdate=true}
 const so=sh?(BX.st==='closing'?clamp(1-BX.t*4,0,1):1):0;B.gun.visible=so>.01;B.gun.material.opacity=so;const gs=(1+.16*BX.bump)*(BX.st==='offer'?1.12:1);B.gun.scale.set(1.9*gs,.95*gs,1);B.gun.position.y=1.80+Math.sin(t*2.4)*.04;
 // the set itself
 X.dial+=(X.dialT-X.dial)*Math.min(1,dt*18);B.dials[0].rotation.z=-X.dial;B.dials[1].rotation.z=X.dial*.5+.6;const fl=X.flood;B.dm.color.setRGB(.66+.28*fl,.68+.22*fl,.75+.06*fl);B.fm.color.setRGB(.30+.45*fl+X.fan*.3,.32+.24*fl+X.fan*.34,.41-.14*fl+X.fan*.25);B.glow.material.opacity=.26+.06*Math.sin(t*11)*Math.sin(t*3.7)+.16*X.fan;
 X.tv-=dt;if(X.tv<=0&&far<34){X.tv=open||X.deny>0?.05:.11;boxTV(t)}
 B.CM.uniforms.uB.value=.97;
 // beam: faint beside the box, strong from across town, off while someone is buying
 const bo=BX.st==='idle'||BX.st==='land'||(BX.st==='closing'&&X.nx===-1)?1:0;X.beam+=(bo-X.beam)*Math.min(1,dt*(bo?1.4:5));const bk=B.beam;bk.visible=X.beam>.01;if(bk.visible){bk.position.set(BOXC.x,gy+1.55,BOXC.z);bk.rotation.y=Math.atan2(cam.position.x-BOXC.x,cam.position.z-BOXC.z);const w=1.35+far*.022;bk.scale.set(w,95,1);B.BU.uT.value=t;B.BU.uA.value=X.beam*(.26+.56*_smf(clamp((far-5)/26,0,1)))}
 // take the gun pictures one at a time while nothing is happening
 if(BX.st==='idle'&&d<16&&(X.picT-=dt)<=0){X.picT=.35;const k=POOLIDX.find(i=>!(i in X.pics));if(k!==undefined)boxPic(k)}};
}
