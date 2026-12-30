
// ================= REAL HOUSES (Colin, Dec 30): typical suburban homes at people scale. House 0 is the split-level with the TV =================
// a small builder: flat faces collected per material, textured in meters so boards and bricks are the same size on every wall
function bhKit(){const K={};const add=(k,pts,uv)=>{const b=K[k]||(K[k]={p:[],n:[],u:[]});const a=pts[0];const V=(q,r)=>[r[0]-q[0],r[1]-q[1],r[2]-q[2]];const e1=V(pts[0],pts[1]),e2=V(pts[0],pts[2]);let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
   let U=uv;if(!U){let t;if(Math.abs(n[1])>.97)t=[1,0,0];else{t=[n[2],0,-n[0]];const m=Math.hypot(t[0],t[2]);t=[t[0]/m,0,t[2]/m]}const s=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];U=pts.map(q=>[q[0]*t[0]+q[1]*t[1]+q[2]*t[2],q[0]*s[0]+q[1]*s[1]+q[2]*s[2]])}
   for(let i=1;i<pts.length-1;i++)for(const j of[0,i,i+1]){b.p.push(...pts[j]);b.n.push(...n);b.u.push(...U[j])}};
 const box=(k,w,h,d,x,y,z)=>{const X=w/2,Y=h/2,Z=d/2,P=(a,b,c)=>[x+a*X,y+b*Y,z+c*Z];add(k,[P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)]);add(k,[P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1)]);add(k,[P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1)]);add(k,[P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1)]);add(k,[P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1)]);add(k,[P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1)])};
 // a slab between two edges (roof planes): a,b along the low edge, c,d along the high edge
 const slab=(k,e,a,b,c,d,t)=>{const dn=q=>[q[0],q[1]-t,q[2]];add(k,[a,b,c,d]);add(e,[dn(b),dn(a),dn(d),dn(c)]);add(e,[dn(a),dn(b),b,a]);add(e,[dn(b),dn(c),c,b]);add(e,[dn(c),dn(d),d,c]);add(e,[dn(d),dn(a),a,d])};
 const geo=k=>{const b=K[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));return g};
 // window on a wall that faces +z (f=1), -z (-1), +x (2) or -x (-2): frame, sill, bars, glass
 const win=(x,y,z,w,h,f,o)=>{o=o||{};const at=(a,b,c)=>f===1?[x+a,y+b,z+c]:f===-1?[x-a,y+b,z-c]:f===2?[z+c,y+b,x-a]:[z-c,y+b,x+a];const bar=(k,a,b,c,ww,hh,dd)=>{const q=at(a,b,c);Math.abs(f)===1?box(k,ww,hh,dd,q[0],q[1],q[2]):box(k,dd,hh,ww,q[0],q[1],q[2])};
  if(!o.noglass)add(o.gl||'glass',[at(-w/2,-h/2,.05),at(w/2,-h/2,.05),at(w/2,h/2,.05),at(-w/2,h/2,.05)],[[0,0],[1,0],[1,1],[0,1]]);const t=o.t||.13;bar('trim',0,h/2+t/2,.06,w+t*2+.06,t,.14);bar('trim',0,-h/2-t/2,.09,w+t*2+.16,t,.22);bar('trim',-w/2-t/2,0,.06,t,h,.14);bar('trim',w/2+t/2,0,.06,t,h,.14);
  for(let i=1;i<=(o.mx===undefined?1:o.mx);i++)bar('trim',-w/2+w*i/((o.mx===undefined?1:o.mx)+1),0,.06,.055,h,.07);for(let i=1;i<=(o.my===undefined?1:o.my);i++)bar('trim',0,-h/2+h*i/((o.my===undefined?1:o.my)+1),.06,w,.055,.07);
  if(o.sh)for(const s of[-1,1]){bar('shut',s*(w/2+t+.26),0,.05,.44,h+.1,.07)}};
 return{K,add,box,slab,geo,win}}
function bhMats(C,it,def){const M={};for(const k in def){const[a,b,o]=def[k];const m=new THREE.MeshLambertMaterial(Object.assign({color:a},o||{}));M[k]=m;if(b!==null)it.mats.push([m,m.color.clone(),new THREE.Color(b)])}return M}
function bhTex(C){if(window.BHT)return window.BHT;const g8=C.g8,rn=C.rn,R=v=>v*(.5+.5*0);const T={};
 T.side=C.tex(256,256,(x,w,h)=>{const n=8,b=h/n;for(let i=0;i<n;i++){const v=236+(rn()-.5)*12;x.fillStyle=g8(v);x.fillRect(0,i*b,w,b);const g=x.createLinearGradient(0,i*b,0,(i+1)*b);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.2,'rgba(255,255,255,0)');g.addColorStop(.82,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,14,40,.42)');x.fillStyle=g;x.fillRect(0,i*b,w,b);x.fillStyle=g8(v-46);x.fillRect(rn()*w,i*b+2,2,b-4)}},.5,.5);     // 8 boards in 2 m
 T.brick=C.tex(256,256,(x,w,h)=>{x.fillStyle=g8(150);x.fillRect(0,0,w,h);const n=16,b=h/n;for(let i=0;i<n;i++)for(let k=-1;k<6;k++){const v=196+rn()*56;x.fillStyle=g8(v);x.fillRect(k*w/5+(i%2)*w/10+1.5,i*b+1.5,w/5-3,b-3);x.fillStyle='rgba(20,14,40,.22)';x.fillRect(k*w/5+(i%2)*w/10+1.5,(i+1)*b-4,w/5-3,2.4)}},.75,.75);
 T.shing=C.tex(256,256,(x,w,h)=>{x.fillStyle=g8(128);x.fillRect(0,0,w,h);const n=8,b=h/n;for(let i=0;i<n;i++)for(let k=-1;k<7;k++){const v=200+rn()*52;x.fillStyle=g8(v);x.fillRect(k*w/6+(i%2)*w/12+1,i*b,w/6-2,b-2);x.fillStyle='rgba(20,14,40,.34)';x.fillRect(k*w/6+(i%2)*w/12+1,(i+1)*b-7,w/6-2,5)}},.42,.42);
 T.conc=C.tex(128,128,(x,w,h)=>{x.fillStyle=g8(236);x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=g8(212+rn()*40);x.fillRect(rn()*w,rn()*h,2,2)}},.6,.6);
 return window.BHT=T}
function bhSplit(i,C){const{g,u,it,grp}=C,T=bhTex(C),S=bhSpec(i);for(const c of g.children)if(c!==grp)c.visible=false;g.rotation.order='YXZ';
 u.bm.map=T.side;u.rm.map=T.shing;u.bm.needsUpdate=u.rm.needsUpdate=true;u.rm.side=THREE.DoubleSide;const M=bhMats(C,it,{brick:[0x5e6272,0xc4745c,{map:T.brick}],trim:[0x9398aa,0xfff3e0],conc:[0x7d8290,0xd6cbbd,{map:T.conc}],gdoor:[0x82879a,0xf0a184],door:[0x5a5f72,0x2f9298],shut:[0x5a5f72,0x2f9298],iron:[0x2a2c38,0x33303c],gut:[0x6d7284,0xd9cfc2],dark:[0x090912,null],flA:[0x6a6e7c,0xff6fb4],flB:[0x747888,0xffd95e],leaf:[0x3c4150,0x2f8a45,{map:C.grassT}]});
 M.wall=u.bm;M.roof=u.rm;M.glass=u.wm[1];const it0=it;it0.mats[0][2].set(0xffd68a);it0.mats[1][2].set(0xd9574a);for(const m of[u.bm,u.rm])C.lift(m,1.10);
 const k=bhKit(),{add,box,slab,win}=k,H=(window.BHD=window.BHD||[]),D={i,g,it,ops:[]};H[i]=D;const F=4.2;
 // ---- main block: x -1.05..6.3, brick to 1.3, siding to the eaves, gable to the street
 const x0=-1.05,x1=6.3,zF=F,zB=-F,yb=1.3,ye=5.1,rx=2.62,yr=7.15;
 const wal=(key,ax,az,bx,bz,y0,y1)=>add(key,[[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az]]);
 wal('brick',x0,zF,x1,zF,-.6,yb);wal('brick',x1,zF,x1,zB,-.6,yb);wal('brick',x1,zB,x0,zB,-.6,yb);wal('brick',x0,zB,x0,zF,-.6,yb);
 add('wall',[[x0,yb,zF],[x1,yb,zF],[x1,ye,zF],[rx,yr,zF],[x0,ye,zF]]);add('wall',[[x1,yb,zB],[x0,yb,zB],[x0,ye,zB],[rx,yr,zB],[x1,ye,zB]]);wal('wall',x1,zF,x1,zB,yb,ye);wal('wall',x0,zB,x0,zF,yb,ye);
 box('trim',x1-x0+.10,.16,.10,(x0+x1)/2,yb+.03,zF+.02);box('trim',.10,.16,zF-zB+.1,x1+.02,yb+.03,0);for(const x of[x0+.06,x1-.06])box('trim',.18,ye-yb,.12,x,(yb+ye)/2,zF+.03);box('trim',.12,ye-yb,.18,x1+.03,(yb+ye)/2,zF-.06);box('trim',.12,ye-yb,.18,x1+.03,(yb+ye)/2,zB+.06);
 // roof: ridge runs front to back
 const oh=.75,s1=(yr-ye)/(x1-rx),s0=(yr-ye)/(rx-x0),zo=.65,yt=yr+.24;slab('roof','trim',[x1+oh,ye-oh*s1+.24,zF+zo],[x1+oh,ye-oh*s1+.24,zB-zo],[rx,yt,zB-zo],[rx,yt,zF+zo],.20);slab('roof','trim',[x0-oh,ye-oh*s0+.24,zB-zo],[x0-oh,ye-oh*s0+.24,zF+zo],[rx,yt,zF+zo],[rx,yt,zB-zo],.20);
 {const n=Math.hypot(x1+oh-rx,yr-ye+oh*s1);for(const[xa,ya]of[[x1+oh,ye-oh*s1+.12],[x0-oh,ye-oh*s0+.12]]){const st=(q,h)=>[xa+(rx-xa)*q,ya+(yt-.12-ya)*q+h,0];add('trim',xa>rx?[[xa,ya-.16,zF+zo+.03],[rx,yt-.12-.16,zF+zo+.03],[rx,yt+.02,zF+zo+.03],[xa,ya+.14,zF+zo+.03]].reverse().reverse():[[xa,ya-.16,zF+zo+.03],[rx,yt-.28,zF+zo+.03],[rx,yt+.02,zF+zo+.03],[xa,ya+.14,zF+zo+.03]])}}
 box('roof',.36,.10,zF-zB+zo*2,rx,yt+.03,0);
 box('gut',.14,.13,zF-zB+zo*2,x1+oh+.05,ye-oh*s1+.10,0);box('gut',.10,ye-.4,.10,x1+.12,(ye-.4)/2,zF-.35);
 // louvred vent in the gable
 box('trim',1.05,.72,.10,rx,6.12,zF+.04);for(let q=0;q<4;q++)box('shut',.84,.10,.06,rx,5.88+q*.16,zF+.10);
 // ---- garage wing: lower, set back, single slope that leans on the house
 const gx0=-6.3,gz=3.55,gy0=3.35,gy1=4.55,gs=(gy1-gy0)/(x0-gx0);const ox0=-5.62,ox1=-2.08,oh1=2.62;
 add('wall',[[gx0,0,gz],[ox0,0,gz],[ox0,gy0+gs*(ox0-gx0),gz],[gx0,gy0,gz]]);add('wall',[[ox1,0,gz],[x0,0,gz],[x0,gy1,gz],[ox1,gy0+gs*(ox1-gx0),gz]]);add('wall',[[ox0,oh1,gz],[ox1,oh1,gz],[ox1,gy0+gs*(ox1-gx0),gz],[ox0,gy0+gs*(ox0-gx0),gz]]);
 add('wall',[[x0,0,zB+.6],[gx0,0,zB+.6],[gx0,gy0,zB+.6],[x0,gy1,zB+.6]]);wal('wall',gx0,zB+.6,gx0,gz,0,gy0);box('conc',x0-gx0+.06,.7,gz-zB-.5,(gx0+x0)/2,-.30,(gz+zB+.6)/2);
 slab('roof','trim',[gx0-.7,gy0-.7*gs+.22,zB+.1],[gx0-.7,gy0-.7*gs+.22,gz+.65],[x0,gy1+.22,gz+.65],[x0,gy1+.22,zB+.1],.20);box('gut',.14,.13,gz-zB+.5,gx0-.76,gy0-.7*gs+.10,(gz+zB+.75)/2);box('gut',.10,gy0-.4,.10,gx0-.10,(gy0-.4)/2,gz-.3);box('trim',.18,gy0,.12,gx0+.07,gy0/2,gz+.03);
 box('trim',.20,oh1,.16,ox0-.08,oh1/2,gz+.04);box('trim',.20,oh1,.16,ox1+.08,oh1/2,gz+.04);box('trim',ox1-ox0+.52,.24,.18,(ox0+ox1)/2,oh1+.11,gz+.05);
 // inside of the garage: dark, with the color still glowing at the back
 const gcx=(ox0+ox1)/2,gw=ox1-ox0;add('dark',[[ox0,0,gz-2.6],[ox0,0,gz],[ox0,oh1,gz],[ox0,oh1,gz-2.6]].reverse());add('dark',[[ox1,0,gz],[ox1,0,gz-2.6],[ox1,oh1,gz-2.6],[ox1,oh1,gz]].reverse());add('dark',[[ox0,.02,gz],[ox1,.02,gz],[ox1,.02,gz-2.6],[ox0,.02,gz-2.6]]);add('dark',[[ox0,oh1-.02,gz-2.6],[ox1,oh1-.02,gz-2.6],[ox1,oh1-.02,gz],[ox0,oh1-.02,gz]]);add('glow',[[ox0,0,gz-2.6],[ox1,0,gz-2.6],[ox1,oh1,gz-2.6],[ox0,oh1,gz-2.6]]);
 // ---- front room window: the television is behind it (memory module hangs its picture here)
 const wx=3.72,wy=3.42,ww=3.7,wh=2.1;win(wx,wy,zF,ww,wh,1,{mx:0,my:0,t:.17,gl:'room'});for(const s of[-1,1])box('trim',.07,wh,.09,wx+s*ww*.27,wy,zF+.10);
 box('trim',ww+.5,.34,.42,wx,wy-wh/2-.34,zF+.22);{const c=document.createElement('canvas');c.width=282;c.height=160;const x=c.getContext('2d'),gr=x.createRadialGradient(215,50,6,190,70,190);gr.addColorStop(0,'#fff0b0');gr.addColorStop(.35,'#d9b45e');gr.addColorStop(1,'#5a4630');x.fillStyle=gr;x.fillRect(0,0,282,160);x.fillStyle='rgba(60,44,40,.55)';x.fillRect(52,24,30,24);x.fillStyle='#2a2028';x.fillRect(101,25,84,62);x.fillRect(111,87,8,20);x.fillRect(167,87,8,20);x.fillStyle='#3d3440';x.fillRect(108,31,56,48);x.strokeStyle='#2a2028';x.lineWidth=3;x.beginPath();x.moveTo(120,3);x.lineTo(141,26);x.lineTo(163,3);x.stroke();x.fillRect(60,118,162,42);x.fillStyle='#4a3a3c';for(const s of[0,1]){x.save();if(s){x.translate(282,0);x.scale(-1,1)}x.beginPath();x.moveTo(0,0);x.lineTo(62,0);x.quadraticCurveTo(56,90,40,160);x.lineTo(0,160);x.fill();x.fillStyle='rgba(16,10,20,.4)';for(let i=0;i<4;i++)x.fillRect(5+i*13,0,4,160);x.restore();x.fillStyle='#4a3a3c'}M.room=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)});it.mats.push([M.room,M.room.color.clone().multiplyScalar(.85),new THREE.Color(0xffffff)])}D.tv={x:wx,y:wy,z:zF+.085,w:ww,h:wh};
 // basement windows; the left one is smashed until the house is restored
 for(const x of[2.35,5.05])win(x,.60,zF,1.15,.62,1,{mx:x<3?0:1,my:0,t:.10,noglass:x<3,gl:'glass'});const bw={x:2.35,y:.60,w:1.15,h:.62};add('dark',[[bw.x-bw.w/2,.30,zF+.012],[bw.x+bw.w/2,.30,zF+.012],[bw.x+bw.w/2,.90,zF+.012],[bw.x-bw.w/2,.90,zF+.012]]);
 // ---- front door, stoop, steps, rails, little hood
 const dx=.24,dw=1.12,dh=2.36;box('conc',2.05,yb+.5,1.25,dx,yb/2-.25,zF+.62);const n=6,tr=.30;for(let q=0;q<n;q++){const y=yb-(q+1)*yb/(n+1);box('conc',1.65,y+.5,tr,dx,y/2-.25,zF+1.25+tr*(q+.5))}
 box('trim',.16,dh+.1,.15,dx-dw/2-.08,yb+dh/2,zF+.05);box('trim',.16,dh+.1,.15,dx+dw/2+.08,yb+dh/2,zF+.05);box('trim',dw+.5,.20,.18,dx,yb+dh+.12,zF+.06);add('glow',[[dx-dw/2,yb,zF+.015],[dx+dw/2,yb,zF+.015],[dx+dw/2,yb+dh,zF+.015],[dx-dw/2,yb+dh,zF+.015]]);
 slab('roof','trim',[dx-1.15,yb+dh+.42,zF+1.15],[dx+1.15,yb+dh+.42,zF+1.15],[dx+1.15,yb+dh+.86,zF],[dx-1.15,yb+dh+.86,zF],.13);for(const s of[-1,1])add('trim',[[dx+s*.95,yb+dh-.35,zF+.02],[dx+s*.95+.08,yb+dh-.35,zF+.02],[dx+s*.95+.08,yb+dh+.34,zF+1.0],[dx+s*.95,yb+dh+.34,zF+1.0]]),add('trim',[[dx+s*.95+.08,yb+dh-.35,zF+.02],[dx+s*.95,yb+dh-.35,zF+.02],[dx+s*.95,yb+dh+.34,zF+1.0],[dx+s*.95+.08,yb+dh+.34,zF+1.0]]);
 for(const s of[-1,1]){const X=dx+s*.94;box('iron',.05,.95,.05,X,yb+.47,zF+1.18);box('iron',.05,.05,1.18,X,yb+.93,zF+.6);for(let q=0;q<5;q++)box('iron',.03,.86,.03,X,yb+.45,zF+.14+q*.21);const zt=zF+1.2+tr*n;box('iron',.05,.95,.05,X-s*.12,.52,zt-.1);add('iron',[[X-s*.12-.03,yb+.88,zF+1.2],[X-s*.12+.03,yb+.88,zF+1.2],[X-s*.12+.03,.94,zt],[X-s*.12-.03,.94,zt]].reverse());add('iron',[[X-s*.12-.03,yb+.94,zF+1.2],[X-s*.12+.03,yb+.94,zF+1.2],[X-s*.12+.03,1.0,zt],[X-s*.12-.03,1.0,zt]]);for(let q=1;q<5;q++){const f=q/5,y=yb*(1-f);box('iron',.03,.86,.03,X-s*.12,y+.45,zF+1.2+tr*n*f)}}
 // sides and back
 for(const z of[-2.1,1.6])win(-z,3.35,x1,1.05,1.35,2,{});win(1.2,3.35,zB,1.1,1.35,-1,{});win(4.6,3.35,zB,1.1,1.35,-1,{});win(-3.6,1.7,zB+.6,1.1,1.0,-1,{});win(-.2,1.75,gx0,1.1,.95,-2,{});
 // chimney, meter, house light
 box('brick',1.15,9.0,.85,5.05,4.0,-1.4);box('conc',1.35,.18,1.05,5.05,8.55,-1.4);for(const q of[-.25,.25])box('iron',.26,.35,.26,5.05+q,8.78,-1.4);box('iron',.15,.30,.16,dx+dw/2+.42,yb+1.75,zF+.10);box('glow2',.11,.19,.13,dx+dw/2+.42,yb+1.73,zF+.13);
 const GW=u.wm[0],GL=u.wm[2];M.glow=GW;M.glow2=GL;for(const key in k.K){const m=new THREE.Mesh(k.geo(key),M[key]);m.raycast=m.raycast;grp.add(m)}
 // ---- moving parts
 const gd=new THREE.Group(),dk=bhKit();for(let q=0;q<4;q++){dk.box('gdoor',gw-.04,oh1/4-.03,.07,0,oh1/4*(q+.5),0);if(q<3)for(let p=0;p<4;p++)dk.box('trim',gw/4-.26,.03,.02,(p-1.5)*gw/4,oh1/4*(q+.5)+.19,.06),dk.box('trim',gw/4-.26,.03,.02,(p-1.5)*gw/4,oh1/4*(q+.5)-.19,.06)}for(let p=0;p<4;p++)dk.box('glass',gw/4-.24,.34,.03,(p-1.5)*gw/4,oh1*.875,.06);dk.box('iron',.4,.05,.07,0,.35,.06);for(const key in dk.K)gd.add(new THREE.Mesh(dk.geo(key),M[key]));gd.position.set(gcx,0,gz-.16);grp.add(gd);D.gd=gd;D.gy=1.02;
 const fd=new THREE.Group(),fk=bhKit();fk.box('door',dw-.04,dh-.02,.08,dw/2,dh/2,0);fk.box('glass',.52,.62,.15,dw/2,dh*.74,0);fk.box('trim',.62,.05,.18,dw/2,dh*.74+.33,0);fk.box('trim',.62,.05,.18,dw/2,dh*.74-.33,0);for(const s of[-1,1])fk.box('shut',.34,.72,.13,dw/2+s*.24,dh*.28,.004);fk.box('glow2',.07,.07,.16,dw-.14,dh*.45,.05);for(const key in fk.K)fd.add(new THREE.Mesh(fk.geo(key),M[key]));fd.position.set(dx-dw/2,yb,zF+.06);grp.add(fd);D.fd=fd;D.fa=.42;D.fv=0;
 const pn=bhKit();pn.add('glass',[[-bw.w/2,-bw.h/2,0],[bw.w/2,-bw.h/2,0],[bw.w/2,bw.h/2,0],[-bw.w/2,bw.h/2,0]]);const pane=new THREE.Mesh(pn.geo('glass'),M.glass);pane.position.set(bw.x,bw.y,zF+.06);grp.add(pane);D.pane=pane;{const b2=bhKit();b2.box('trim',.055,bw.h,.07,0,0,.01);pane.add(new THREE.Mesh(b2.geo('trim'),M.trim))}const sk=bhKit();for(const[a,b,c]of[[[-.57,-.31],[-.30,-.31],[-.50,-.02]],[[.57,.31],[.22,.31],[.46,.02]],[[.57,-.31],[.57,-.06],[.34,-.31]],[[-.57,.31],[-.57,.10],[-.36,.31]],[[-.1,-.31],[.10,-.31],[.02,-.14]]])sk.add('glass',[[...a,0],[...b,0],[...c,0]]),sk.add('glass',[[...a,0],[...c,0],[...b,0]]);const sh=new THREE.Mesh(sk.geo('glass'),M.glass);sh.position.set(bw.x,bw.y,zF+.06);grp.add(sh);D.shard=sh;
 // ---- planting: window box, beds, hedge
 const P=[],A=[],B=[],ico=(l,s,x,y,z,a,b,c)=>{const q=new THREE.IcosahedronGeometry(s,1);q.scale(a||1,b||1,c||1);q.translate(x,y,z);l.push(q)};for(let q=0;q<13;q++){const X=wx-ww/2+.05+q*(ww-.1)/12;ico(P,.15+C.rn()*.04,X,wy-wh/2-.13,zF+.24);if(q%2)ico(A,.085,X+.05,wy-wh/2+.01,zF+.33);else ico(B,.085,X-.04,wy-wh/2-.02,zF+.36)}
 for(let q=0;q<3;q++)ico(P,.44+C.rn()*.10,3.62+q*.36,.24,zF+.62,1.15,.95,.9);for(let q=0;q<2;q++)ico(P,.50+C.rn()*.1,6.0+q*.1,.30,zF+.55-q*.8,1,1.1,1);for(let q=0;q<7;q++)ico(P,.52+C.rn()*.14,x1+.62,.32,2.6-q*.85,.9,1.05,1.05);for(let q=0;q<4;q++)ico(P,.40+C.rn()*.1,gx0-.5,.24,2.8-q*.8);for(let q=0;q<9;q++)ico(q%2?A:B,.10,2.9+C.rn()*3.3,.16,zF+1.0+C.rn()*.35);
 for(const[l,m]of[[P,M.leaf],[A,M.flA],[B,M.flB]])grp.add(new THREE.Mesh(C.merge(l),m));
 // ---- where they come out. Points are in the house's own space; the walk starts at the last key
 // [time 0..1, forward from the opening, hip height above the ground there, lean]
 D.ops=[{n:'garage',cr:1,x:gcx+.75,z:gz,jx:.55,z0:-1.75,z1:1.05,sp:1.05,up:.98,s:'bh_gar'},
  {n:'window',cr:1,x:bw.x,z:zF,jx:.03,yb:.31,w:bw.w,h:bw.h,z0:-1.10,z1:1.08,sp:.88,up:.98,s:'bh_win'},
  {n:'door',x:dx,z:zF,jx:.12,dur:2.2,K:[[0,-.75,yb+.95,.05],[.22,.10,yb+.95,.22],[.42,1.15,yb+.95,.05],[.62,1.9,yb*.62+.93,-.06],[1,3.45,.95,.05]],s:'bh_door'}];
 const f=g.rotation.y;D.rot=f;D.close=0}
// ---- they come out of the house
let BHF=-1;const bhOut=o=>o.sp.k==='bh'&&(o.sp.O.cr?o.sp.z>-.35&&!(o.sp.dy>1.3):o.sp.n!==undefined?o.sp.n>2:o.sp.t>o.sp.dur*.4);const BH={n:{},last:-1};
Object.assign(SFXG,{bh_gar:1.0,bh_win:1.1,bh_door:1.3,bh_shut:1.0});
SFX.bh_gar=t=>{for(let i=0;i<7;i++){nz('zombie',t+i*.09+Math.random()*.03,.05,'bandpass',R_(900,1700),600,3,.35);tn('zombie',t+i*.09,.04,'square',R_(150,240),120,.10)}nz('zombie',t+.2,1.0,'lowpass',500,200,1,.25)};
SFX.bh_win=t=>{for(let i=0;i<6;i++){tn('zombie',t+i*.035+Math.random()*.03,.16,'triangle',R_(1900,4200),R_(1500,2600),.14)}nz('zombie',t,.12,'highpass',3200,2400,.8,.5);nz('zombie',t+.5,.7,'bandpass',600,300,1.2,.25)};
SFX.bh_door=t=>{tn('zombie',t,.18,'sine',150,46,1.0);nz('zombie',t,.08,'lowpass',1600,300,1,1.0);tn('zombie',t+.12,.32,'sawtooth',210,330,.06)};
SFX.bh_shut=t=>{for(let i=0;i<9;i++)nz('ui',t+i*.07,.04,'bandpass',R_(900,1500),700,3,.28);tn('ui',t+.68,.2,'sine',140,55,.8)};
function bhInit(zo,sp){const D=(window.BHD||[])[sp.bh];if(!D)return false;let q;do{q=Math.floor(Math.random()*D.ops.length)}while(q===BH.last&&Math.random()<.7);if(BHF>=0)q=BHF;BH.last=q;const O=D.ops[q];BH.n[O.n]=(BH.n[O.n]||0)+1;const jx=(Math.random()-.5)*2*O.jx;zo.sp={k:'bh',D,O,t:0,dur:(O.dur||2.4)*(.92+Math.random()*.2),jx,did:false};if(O.cr){const s=zo.sp;s.C=crNew(zo,.62);s.z=O.z0;s.u=0;s.dy=O.n==='sill'?O.y:0;s.vy=0;s.fl=0;s.sp=O.sp*(.9+Math.random()*.25);s.dur=((O.z1||1)-O.z0)/s.sp+O.up;bhAt(zo)}else bhPlace(zo,0);return true}
const _bhv=new THREE.Vector3();
function bhPlace(zo,u){const s=zo.sp,K=s.O.K||(s.O.K=[[0,-.75,s.O.foot[0][1]+.95,.05],[.42,1.0,s.O.foot[0][1]+.95,.05],[1,s.O.foot[s.O.foot.length-1][0],.95,.05]]),G=zo.m.group;let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const a=K[i],b=K[i+1],w=clamp((u-a[0])/(b[0]-a[0]),0,1),L=j=>a[j]+(b[j]-a[j])*w,p=L(3);_bhv.set(s.O.x+s.jx,0,s.O.z+L(1));s.D.g.localToWorld(_bhv);const fx=Math.sin(s.D.rot),fz=Math.cos(s.D.rot);
 const hl=.95*G.scale.y;G.position.set(_bhv.x-fx*Math.sin(p)*hl,s.D.g.position.y+L(2)-Math.cos(p)*hl,_bhv.z-fz*Math.sin(p)*hl);G.rotation.set(p,s.D.rot,0);zo.x=_bhv.x;zo.z=_bhv.z;zo.rot=s.D.rot;return p}
// crawling out: the hips' distance from the opening decides everything else
function bhAt(zo){const s=zo.sp,G=zo.m.group;_bhv.set(s.O.x+s.jx,0,s.O.z+s.z);s.D.g.localToWorld(_bhv);const gy=s.O.n==='sill'?(s.fl===2?tH(_bhv.x,_bhv.z):s.D.g.position.y+s.dy):s.z<.2?s.D.g.position.y:tH(_bhv.x,_bhv.z);G.position.set(_bhv.x,gy,_bhv.z);zo.rot=s.D.rot+(s.tw||0);G.rotation.set(0,zo.rot,0);zo.x=_bhv.x;zo.z=_bhv.z}
function bhCrawl(zo,dt,t){const s=zo.sp,m=zo.m,O=s.O,C=s.C,sill=O.n==='sill',win=O.n==='window'||sill,ht=O.n==='hatch',D=s.D;const k=m.moveMul<.2?.12:1,h=dt*k,LP=O.lip||.22;s.zr=LP+.42;s.t+=h;
 const stuck=win?.55+.45*Math.abs(crS(s.z,-.5,-.1)-crS(s.z,.05,.35)):1;    // his hips catch on the frame
 if(sill&&s.fl===1){   // nothing under him any more: slide if there is roof, then drop
  s.at=(s.at||0)+h;const R=O.roof;if(R&&s.z<R.z){s.vz=Math.min(5,(s.vz||.8)+7*h);s.z+=s.vz*h;s.dy=O.y-R.s*s.z;s.vy=R.s*s.vz*.8}else{s.vy+=17*(window.LGK||1)*h;s.z+=(s.vz||1.0)*h;s.dy-=s.vy*h;const g0=tH(zo.x,zo.z)-D.g.position.y;if(s.dy<=g0){s.dy=g0;s.fl=2;bhLand(zo)}}}
 else if(sill&&s.fl===2&&s.ld>0){s.ld-=h}
 else if(s.u<=0){C.ph+=h*s.sp/CR.stride;s.z+=h*s.sp*crSurge(C)*stuck;if(sill){if(O.roof&&s.fl===0)s.dy=O.y-O.roof.s*Math.max(0,s.z);if(s.fl===0&&s.z>=(O.roof?.42:s.zr)){s.fl=1;s.vz=O.roof?.9:1.25;s.vy=O.roof?0:.7}else if(s.fl===2)s.u=1e-4}else if(s.z>=O.z1)s.u=1e-4}else{s.u=Math.min(1,s.u+h/O.up);s.z+=h*.24/O.up*(s.u>.15&&s.u<.8?1.5:.1)}
 crClean(zo);bhAt(zo);m.setFrantic(1);m.setSpeed(0);m.update(t,dt,'idle');
 const fy=D.g.position.y,z=s.z,sh_=z+.58,G=w=>{const x=w.x-D.g.position.x,q=w.z-D.g.position.z,lz=x*Math.sin(D.rot)+q*Math.cos(D.rot)-O.z;if(sill&&s.fl<2){if(lz<LP)return fy+O.y+.06;const R=O.roof;return R&&lz<R.z?fy+R.y-R.s*lz+.02:tH(w.x,w.z)}if(ht&&lz<.05)return fy+.24+Math.max(0,-lz)*.25;const g0=lz<.2?fy+.02:tH(w.x,w.z);return O.n==='window'&&lz<.24?fy+O.yb+.05:g0};
 // hands only ever go on the lip of the sill, or on open ground past it once his shoulders are through
 const lim=win&&s.fl<2?w=>{_bhv.copy(w);D.g.worldToLocal(_bhv);const out=O.roof?sh_>.12:O.n==='window'?sh_>.30:sh_>LP+.62,g=O.n==='window'?.44:O.roof?.24:LP+.30;let lz=_bhv.z-O.z;if(out)lz=Math.max(lz,g);else lz=clamp(lz,.03,LP-.10);const hw=O.w/2-.13;_bhv.x=O.x+clamp(_bhv.x-O.x,-hw,hw);_bhv.z=O.z+lz;D.g.localToWorld(_bhv);w.x=_bhv.x;w.z=_bhv.z}:null;
 const sz=z+.66;let hy,sy,drag=0,head,lu=0,dive=0;
 if(ht){hy=crL(-1.0,.255,crS(z,-.62,.36));sy=crL(-.32,.44,crS(z,-.70,.02));drag=1-crS(z,.2,.5);head=1}
 else if(O.n==='window'){hy=crL(.55,.255,crS(z,.46,.94));sy=crL(.58,.42,crS(sz,.35,.95));drag=1-crS(z,.84,1.05);head=crS(sz,.10,.50);lu=.55*crS(z,.10,.46)*(1-crS(z,.80,1.0))}
 else if(sill){drag=1;head=1;const R=O.roof;
  if(R){hy=.33;sy=.40-Math.max(0,z+.50)+Math.max(0,z);sy=Math.max(sy,hy-R.s*.46+.04);lu=1.25*crS(z,-.04,.30);dive=1;if(s.fl===1&&z>=R.z){const a=crS(s.at2=(s.at2||0)+h,0,.3);hy=crL(.33,.42,a);sy=crL(hy-.42,.12,a)}}
  else{const e=crS(z,.02,s.zr),dn=O.y;dive=1;lu=.80*crS(z,LP*.4,s.zr);hy=crL(.27,-.06,crS(z,LP-.02,s.zr));sy=hy+.70*crL(.34,-.56,e);
   if(s.fl===1){const p=clamp(1-s.dy/dn,0,1);hy=crL(-.06,.42,p);sy=hy+.70*crL(-.56,-.40,p)}}
  if(s.fl===2){const f=clamp(s.ld/.3,0,1)*(s.hit||0);hy=crL(.255,.17,f);sy=crL(.42,.20,f);drag=f;head=1-.7*f;lu=.6*f;dive=0}}
 else{hy=.255+.02*Math.sin(s.t*2);sy=crL(.38,.44,crS(z,-.6,.3));head=crL(.55,1,crS(sz,-.2,.5))}
 let lk=Math.atan2(P.x-zo.x,P.z-zo.z)-zo.rot;lk=Math.atan2(Math.sin(lk),Math.cos(lk));
 if(sill&&s.fl===1)for(const H of C.H)if(H.on===1)H.on=0;
 crPose(zo,C,h,{rot:zo.rot,v:s.sp,hy,sy,head,tuck:win&&!s.fl?1-crS(s.z,.15,.5):0,legs:1,drag,lim,lu,dive,G,st:s.u,look:lk,slap:crSlap,reach:win&&s.z<-.45?.30:.33});
 if(sill&&s.fl===1){const f=Math.sin(s.t*19)*.5;for(const[n,e]of[['upperArmL',1],['upperArmR',-1]])if(m.hp[n]>0)m.parts[n].rotation.z+=e*(.35+.3*f*e)}
 if(s.u>=1){crClean(zo);zo.sp=null;return false}return true}
function bhAnim(zo,dt,t){const s=zo.sp,m=zo.m;if(s.O.cr&&m.rig){s.O=s.D.ops.find(o=>o.n==='door');s.dur=s.O.dur||2.4;s.jx=0;s.t=0}const O=s.O;if(!s.did){s.did=true;const d=Math.hypot(P.x-zo.x,P.z-zo.z);if(d<40)sfx(O.s,clamp(1-d/40,.15,1),0,.08);if(O.n==='door')s.D.kick=1.4;if(O.n==='window'||O.n==='sill')for(let i=0;i<7;i++){_bhv.set(O.x,0,O.z);s.D.g.localToWorld(_bhv);flk(_bhv.x,s.D.g.position.y+(O.y||0)+.6,_bhv.z,Math.sin(s.D.rot)*(1+Math.random()*2)+(Math.random()-.5)*1.4,.6+Math.random()*1.4,Math.cos(s.D.rot)*(1+Math.random()*2)+(Math.random()-.5)*1.4,0xdfefff,.02+Math.random()*.02,.6,0)}}
 if(O.cr)return bhCrawl(zo,dt,t);if(!m.rig)return crDoor(zo,s,dt,t);s.t+=m.moveMul<.2?dt*.15:dt;const u=Math.min(1,s.t/s.dur);
 m.setFrantic(1);m.setSpeed(1.3);m.update(t,dt,'walk');bhPlace(zo,u);if(u>=1){m.group.rotation.x=0;m.group.position.y=tH(zo.x,zo.z);zo.sp=null;return false}return true}
function bhDead(zo){const G=zo.m.group,q=zo.sp;if(q.O.cr){const h=q.O.n==='sill'&&q.fl<2?Math.max(0,q.dy-(tH(zo.x,zo.z)-q.D.g.position.y)):0,o=Math.max(0,(q.O.roof&&h>.3?q.O.roof.z+.5:.95)-q.z);if(h>.05||q.z<.6)zo.bdy={h,v:Math.max(0,q.vy||0),o,r:q.D.rot};G.position.y=tH(zo.x,zo.z)+h}if(G.rotation.x){G.position.y=Math.max(tH(zo.x,zo.z),G.position.y+Math.cos(G.rotation.x)*.95-.5);G.position.x=zo.x;G.position.z=zo.z;G.rotation.x=0}zo.sp=null}
function bhUpdate(dt){for(const D of window.BHD||[]){if(!D)continue;const shut=D.it.s>=SPW.stop?1:0;if(shut&&D.was===0&&D.close<.2)sfx('bh_shut',.7);D.was=shut;D.close+=(shut-D.close)*Math.min(1,dt*2.4);const e=D.close;if(D.gd){D.gd.position.y=D.gy*(1-e)+Math.sin(S.time*1.3)*.012*(1-e);D.gd.rotation.z=.035*(1-e)}if(D.ht)for(const q of D.ht)q.g.rotation.z=-q.s*(2.15+.03*Math.sin(S.time*1.1+q.s))*(1-e);
 D.kick=Math.max(0,(D.kick||0)-dt);const ta=shut?0:D.kick>0?1.9:.42+.05*Math.sin(S.time*.9);D.fv+=((ta-D.fa)*(D.kick>0?160:36)-D.fv*(D.kick>0?11:7))*Math.min(dt,.033);D.fa=clamp(D.fa+D.fv*Math.min(dt,.033),0,2.1);D.fd.rotation.y=-D.fa;if(D.pane){D.pane.visible=e>.5;D.shard.visible=e<=.5}}}

// yards: the color seeps outward. Solid by the house, ragged and see-through at the edge
function bhLawn(g,m,i){const Bh=bhSpec(i),R=Bh?13.2:9.4,X=g.position.x,Z=g.position.z,p=[],n=[],u=[],c=[];const N=a=>.5+.22*Math.sin(a*3+i*1.7)+.16*Math.sin(a*7+i*2.9)+.12*Math.sin(a*13+i*4.1),up=Bh?.030:.022;
 // laid on the ground's own triangles, so the ground can never poke through
 const al=(x,z)=>{const dx=x-X,dz=z-Z,q=Math.hypot(dx,dz)/(R*(.86+.22*N(Math.atan2(dz,dx)))),s=(q-.55)/.45,rad=Math.hypot(x,z);let f=s<=0?1:s>=1?0:1-s*s*(3-2*s);if(s>0)f*=.88+.12*Math.sin(x*2.3+z*1.9);if(rad<16.4)f*=Math.max(0,rad-15.4);return Math.max(0,f)};
 const P0=lawn.geometry.attributes.position.array,I=lawn.geometry.index.array,K=3,v=[[0,0,0],[0,0,0],[0,0,0]];for(let t=0;t<I.length;t+=3){for(let e=0;e<3;e++)for(let k=0;k<3;k++)v[e][k]=P0[I[t+e]*3+k];if(Math.hypot((v[0][0]+v[1][0]+v[2][0])/3-X,(v[0][2]+v[1][2]+v[2][2])/3-Z)>R*1.12+1)continue;
  const at=(a,b)=>[0,1,2].map(k=>v[0][k]+(v[1][k]-v[0][k])*a/K+(v[2][k]-v[0][k])*b/K),tri=(...q)=>{const f=q.map(w=>al(w[0],w[2]));if(f[0]+f[1]+f[2]<.004)return;q.forEach((w,e)=>{p.push(w[0],w[1]+up+i*.0004,w[2]);n.push(0,1,0);u.push(w[0]*.3,w[2]*.3);c.push(1,1,1,f[e])})};for(let a=0;a<K;a++)for(let b=0;b<K-a;b++){tri(at(a,b),at(a+1,b),at(a,b+1));if(a+b<K-1)tri(at(a+1,b),at(a+1,b+1),at(a,b+1))}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));G.setAttribute('color',new THREE.Float32BufferAttribute(c,4));m.vertexColors=true;m.transparent=true;m.depthWrite=false;return new THREE.Mesh(G,m)}

// a wood-panel wagon: long, low, boxy, big glass at the back. Front points at the garage (+z)
function bhWagon(g,bm){const k=bhKit(),{add,box}=k,W=.93;
 const prof=[[-2.52,.42],[2.50,.42],[2.55,.62],[2.52,.92],[1.05,1.06],[-2.48,1.06],[-2.56,.86]],n=prof.length;       // side profile z,y
 const L=(pts,x,key,inn)=>{const f=pts.map(([z,y])=>[x,y,z]);add(key,x>0?f.slice().reverse():f)};L(prof,W,'body');L(prof,-W,'body');for(let i=0;i<n;i++){const a=prof[i],c=prof[(i+1)%n];add('body',[[-W,a[1],a[0]],[W,a[1],a[0]],[W,c[1],c[0]],[-W,c[1],c[0]]])}
 // cabin: glass box leaning in, body-colored pillars and roof
 const zb=-2.40,zt=-2.12,zf=1.02,zu=.34,yb=1.05,yt=1.60,Wt=.76;const c=[[-W+.05,yb,zb],[W-.05,yb,zb],[W-.05,yb,zf],[-W+.05,yb,zf]],u=[[-Wt,yt,zt],[Wt,yt,zt],[Wt,yt,zu],[-Wt,yt,zu]];const mix=(a,d,t)=>a.map((v,i)=>v+(d[i]-v)*t);
 add('win',[c[3],c[2],u[2],u[3]]);add('win',[c[1],c[0],u[0],u[1]]);add('win',[c[2],c[1],u[1],u[2]]);add('win',[c[0],c[3],u[3],u[0]]);box('body',Wt*2+.10,.09,zu-zt+.16,0,yt+.03,(zu+zt)/2);
 const beam=(key,a,d,w,dx)=>{const ax=a[0]+dx,bx=d[0]+dx,h=w/2;for(const[s,t]of[[1,0],[-1,0],[0,1],[0,-1]]){const o=s?[0,h]:[h,0],m=s?[s*h,0]:[0,t*h],A=(p,x,e)=>[x+m[0]+o[0]*e,p[1],p[2]+m[1]+o[1]*e],f=[A(a,ax,1),A(a,ax,-1),A(d,bx,-1),A(d,bx,1)];add(key,f);add(key,f.slice().reverse())}};
 for(const s of[0,1]){const A=s?1:0,F=s?2:3,sx=s?.015:-.015;beam('body',c[F],u[F],.09,sx);beam('body',c[A],u[A],.10,sx);for(const t of[.36,.69])beam('body',mix(c[F],c[A],t),mix(u[F],u[A],t),.08,sx)}
 // wood along the sides and the tailgate, light frame around it
 for(const s of[-1,1]){box('wood',.03,.30,3.55,s*(W+.012),.80,-.62);box('frame',.045,.045,3.62,s*(W+.018),.965,-.62);box('frame',.045,.045,3.62,s*(W+.018),.635,-.62);for(const z of[-2.42,-1.0,.10,1.17])box('frame',.045,.33,.045,s*(W+.018),.80,z);for(const z of[-.62,.52])box('chrome',.05,.03,.16,s*(W+.03),.99,z);box('chrome',.09,.08,.13,s*(W+.10),1.12,.80)}
 box('wood',1.5,.28,.03,0,.80,-2.555);box('frame',1.56,.04,.05,0,.955,-2.56);box('frame',1.56,.04,.05,0,.645,-2.56);
 // nose and tail
 box('chrome',1.96,.13,.14,0,.50,2.58);box('chrome',1.96,.13,.14,0,.50,-2.60);box('chrome',1.02,.20,.05,0,.75,2.545);for(let i=0;i<4;i++)box('tire',.96,.02,.06,0,.69+i*.045,2.55);for(const s of[-1,1]){box('chrome',.30,.24,.05,s*.70,.75,2.545);box('lamp',.21,.17,.06,s*.70,.75,2.555);box('tail',.13,.26,.06,s*.84,.80,-2.565)}box('frame',.34,.13,.03,0,.60,-2.68);
 // roof rack, and a cooler and a sleeping bag strapped to it
 for(const s of[-1,1]){box('chrome',.035,.035,1.9,s*.60,1.755,-1.0);for(const z of[-1.9,-1.0,-.1])box('chrome',.03,.10,.03,s*.60,1.70,z)}for(const z of[-1.9,-1.45,-1.0,-.55,-.1])box('chrome',1.2,.025,.035,0,1.74,z);
 const M={body:bm,wood:cMat(0x5a5e6c),frame:cMat(0x82879a),chrome:cMat(0x9aa0b2),win:cMat(0x252b40),tire:cMat(0x14161d),lamp:cMat(0x9a9eae),tail:cMat(0x5a5866),wall:cMat(0xb9bccb)};
 const put=(key,q)=>{q=q.toNonIndexed();const t=k.K[key]||(k.K[key]={p:[],n:[],u:[]});t.p.push(...q.attributes.position.array);t.n.push(...q.attributes.normal.array);t.u.push(...q.attributes.uv.array)};
 for(const s of[-1,1])for(const z of[-1.62,1.66]){for(const[r,d,key]of[[.36,.24,'tire'],[.27,.25,'wall'],[.21,.26,'tire'],[.17,.275,'chrome']]){const q=new THREE.CylinderGeometry(r,r,d,16);q.rotateZ(Math.PI/2);q.translate(s*.86,.36,z);put(key,q)}const a=new THREE.CylinderGeometry(.43,.43,.02,16);a.rotateZ(Math.PI/2);a.translate(s*(W+.004),.40,z);put('tire',a)}
 for(const key in k.K)g.add(new THREE.Mesh(k.geo(key),M[key]));
 const it=ZN.houses[0];for(const[m,to]of[[M.wood,0xa8683e],[M.frame,0xe9c892],[M.chrome,0xdfe6ee],[M.lamp,0xfff2c4],[M.tail,0xd8413a],[M.wall,0xf6f1e6],[bm,0xf0cd72]])it.mats.push([m,m.color.clone(),new THREE.Color(to)]);bhPack(g,it,[])}

