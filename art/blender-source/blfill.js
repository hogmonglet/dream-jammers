// ================= TOWN FILLER BLOCKS: the 13 plain boxes round the town's edge. Gray and dark when drained; painted, with windows coming on, as the town is restored =================
const FILL={k:0,m:null,l:[[-28,10,9,9],[-28,21,9,7],[-28,32,9,11],[-28,43,9,8],[-28,55,9,10],[39.5,12,10,8],[39.5,58,10,9],[-13,6,8,6],[13,7,9,5.5],[23,8,9,7],[4,68,20,8],[19,68,14,10],[-25,68,9,7]]};
function fillBuild(){const{mat,geo,fin,grid}=TNT.K,a=geo(),SU=TNT.A.U,COL=[0xd98f7c,0x86b8a6,0xe2b264,0xb296cf,0x7ba4cb,0xd87f9e,0xcdbf92,0xe59a62],TR=[0xf3e6cc,0xf3e6cc,0x9c4a3c,0xf1dcef,0xe9eef5,0x6d4470,0x7d8f6a,0xf6e2c0],AW=[0xe8506e,0x4fc4b4,0xffd83a,0x7383ee];
 const quad=(p0,p1,y0,y1,c,nc,nf,bi)=>grid(a,1,1,(u,v)=>[p0[0]+(p1[0]-p0[0])*u,y0+(y1-y0)*v,p0[1]+(p1[1]-p0[1])*u,c,bi*64+.001+u*(nc-.002),nf<0?-1:v*(nf-.001)]);
 const box=(x,z,w,d,y0,y1,c,bi,nf)=>{const X=w/2,Z=d/2,k=q=>Math.max(1,Math.round(q/1.75)),n=nf===undefined?-1:nf;quad([x-X,z+Z],[x+X,z+Z],y0,y1,c,k(w),n,bi);quad([x+X,z+Z],[x+X,z-Z],y0,y1,c,k(d),n,bi);quad([x+X,z-Z],[x-X,z-Z],y0,y1,c,k(w),n,bi);quad([x-X,z-Z],[x-X,z+Z],y0,y1,c,k(d),n,bi);grid(a,1,1,(u,v)=>[x-X+w*u,y1,z+Z-d*v,c,bi*64+1,-1])};
 const cyl=(x,z,r,r2,y0,y1,c,bi)=>grid(a,14,1,(u,v)=>{const g=u*6.28318,R=v?r2:r;return[x+Math.sin(g)*R,y0+(y1-y0)*v,z+Math.cos(g)*R,c,bi*64+1,-1]});
 FILL.l.forEach(([x,d,w,h],i)=>{const z=-d,c=COL[(i*5+2)%8],t=TR[(i*5+2)%8],D=10,nf=Math.max(2,Math.round(h/2.35)),rf=0x5d6377;
  box(x,z,w,D,0,h,c,i,nf);grid(a,1,1,(u,v)=>[x-w/2+w*u,h+.01,z+D/2-D*v,rf,i*64+1,-1]);
  // cornice: a thick lip, a thin one under it, and a parapet with a taller middle
  for(const[o,y0,y1]of[[.30,h-.30,h-.02],[.16,h-.52,h-.30]]){box(x,z,w+o*2,D+o*2,y0,y1,t,i);grid(a,1,1,(u,v)=>[x-w/2-o+(w+2*o)*u,y0,z-D/2-o+(D+2*o)*v,t,i*64+1,-1])}
  for(const s of[-1,1]){box(x,z+s*(D/2-.12),w,.24,h-.02,h+.55,c,i);box(x+s*(w/2-.12),z,.24,D,h-.02,h+.55,c,i);if(i%3!==1)box(x,z+s*(D/2-.11),w*.36,.30,h+.5,h+1.15,t,i)}
  // belt course over the shopfronts, and striped awnings
  box(x,z,w+.22,D+.22,h/nf-.14,h/nf+.05,t,i);
  const ac=AW[i%4],sd=Math.abs(x)>24?[[x<0?1:-1,0]]:[[0,1],[0,-1]];for(const[sx,sz]of sd){const L=sx?D:w,n=Math.round(L/1.0);for(let k=0;k<n;k++){const q0=-L*.42+L*.84*k/n,q1=-L*.42+L*.84*(k+1)/n,y=h/nf-.18,cc=k%2?0xf6ecd8:ac;grid(a,1,2,(u,v)=>{const q=q0+(q1-q0)*u,o=v<.4?0:.95,Y=v<.4?y:v<.9?y-.42:y-.66;return sx?[x+sx*(w/2+o),Y,z+q,cc,i*64+1,-1]:[x+q,Y,z+sz*(D/2+o),cc,i*64+1,-1]})}}
  // rooftop: stair hut, and on some a water tank or a pair of chimneys
  box(x-w*.22,z+1.6,2.2,2.4,h,h+1.7,c,i);box(x-w*.22,z+1.6,2.5,2.7,h+1.7,h+1.85,t,i);
  if(i%3===0){const X=x+w*.22,Z=z-1.4;for(const[p,q]of[[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]])box(X+p,Z+q,.12,.12,h,h+1.15,0x6b5a58,i);cyl(X,Z,.98,1.0,h+1.1,h+2.5,0xa8674f,i);cyl(X,Z,1.14,.05,h+2.5,h+3.2,t,i)}
  else if(i%3===1)for(const q of[-1.6,.2]){box(x+w*.28,z+q,.7,.7,h,h+1.5,0xa8584f,i);box(x+w*.28,z+q,.88,.88,h+1.5,h+1.68,t,i)}});
 FILL.U={uT:SU.uT,uL:SU.uL,uF:{value:-1},uG:{value:0},uR:{value:0},uJ:{value:0},uH:{value:.3},uW:{value:0}};
 const m=FILL.m=new THREE.Mesh(fin(a),mat({U:FILL.U,m:{side:THREE.DoubleSide},s:'.04+.66*fract(sin(floor(vq.x/64.)*12.9+3.1)*437.5)+vP.y*.022',
  f:'float bi=floor(vq.x/64.),glw=0.;if(vq.y>=0.){vec2 ce=vec2(vq.x-bi*64.,vq.y),id=floor(ce),f=fract(ce);float fc=abs(n.x)>.5?7.:0.;vec3 h3=fract(sin(vec3(dot(vec3(id,bi+fc),vec3(12.99,78.23,37.7)),dot(vec3(id,bi+fc),vec3(39.35,11.13,83.1)),dot(vec3(id,bi+fc),vec3(73.1,52.2,9.15))))*43758.5);'+
   // painted wall: soft courses, grime at the foot
   'c*=.94+.06*step(.07,fract(vP.y*2.6));c*=.86+.14*smoothstep(0.,1.6,vP.y);'+
   'bool shop=id.y<.5;vec2 lo=shop?vec2(.10,.10):vec2(.24,.24),hi=shop?vec2(.90,.66):vec2(.76,.80);vec2 w=max(fwidth(ce),vec2(1e-4));vec2 e0=smoothstep(lo-w,lo+w,f)*(1.-smoothstep(hi-w,hi+w,f));float win=e0.x*e0.y;vec2 b=vec2(.055,.05);vec2 e1=smoothstep(lo-b-w,lo-b+w,f)*(1.-smoothstep(hi+b-w,hi+b+w,f));float fr=e1.x*e1.y;'+
   'float mdv=shop?min(abs(f.x-.5),9.):min(abs(f.x-.5),abs(f.y-.52)*1.35);float bar=1.-smoothstep(.014,.014+max(w.x,w.y),mdv);'+
   // some rooms are out, and now and then one switches
   'float on=step(shop?.18:.36,fract(h3.x+.31*floor(uT*.035+h3.y*9.)));vec3 wc=h3.z<.62?vec3(1.,.83,.43):h3.z<.80?vec3(1.,.62,.40):h3.z<.92?vec3(.62,.90,.95):vec3(1.,.60,.82);float cur=(!shop&&h3.y>.55)?smoothstep(.10,.16,abs(f.x-.5)):0.;wc*=mix(1.,.72,cur)*(.80+.30*smoothstep(lo.y,hi.y,f.y));'+
   'vec3 fcol=mix(c*1.25,vec3(.97,.93,.86),.72);c=mix(c,fcol,fr);vec3 gc=mix(vec3(.13,.16,.27),wc,on);c=mix(c,mix(gc,fcol*.55,bar*.85),win);glw=win*on*(1.-bar*.85);own=glw;}',g:'k=mix(k*(1.-.66*glw),k,fk);'}));
 m.frustumCulled=false;STRIP.add(m)}
function fillUpdate(dt){if(!FILL.m||!STRIP.visible)return;const e=clamp(Math.max(Z2.eff||0,FILL.force||0),0,1);FILL.k+=(e-FILL.k)*Math.min(1,dt*2);FILL.U.uF.value=FILL.k>.985?9:FILL.k<.01?-1:FILL.k}
