// the grab: a live vine that grows out of the arm, snakes along and winds round the ankles
function tendrilLash(){const g=new THREE.Group(),n=34,PP=new Float32Array(n*3),GR=[0x6d5fd6,0x382e8c,0xd6f6ff],mat=new THREE.MeshBasicMaterial({color:PALETTE.half,vertexColors:true}),t=rigTube(g,mat,'lash',40,6,u=>.034*(1-Math.pow(u,2)*.72),(q,w,k,i)=>Math.cos(q*6.2832)<-.4?GR[1]:(k===1&&i%14<9)?GR[2]:GR[0],.05),A=new THREE.Vector3(),up=new THREE.Vector3(0,1,.01);let T=Math.random()*9;t.m.frustumCulled=false;t.m.raycast=()=>{};
 g.userData.write=(zo,dt)=>{T+=dt;const rg=zo.m.rig,s=rg&&(rg.tip(1,A)||rg.tip(-1,A));if(!s)A.set(zo.x,(zo.y||0)+.7,zo.z);const gr=zo.gw>0?1-zo.gw/.35:1,fy=(P.gy||0),dx=P.x-A.x,dz=P.z-A.z,d=Math.hypot(dx,dz)||.01,ux=dx/d,uz=dz/d,m=22,R=.21,y1=fy+.10;
  for(let i=0;i<n;i++){let x,y,z;if(i<m){const u=i/(m-1),w=Math.sin(Math.PI*u),v=Math.sin(u*9.5-T*8)*.16*w*(1.25-.55*gr);x=A.x+(dx-ux*R)*u-uz*v;z=A.z+(dz-uz*R)*u+ux*v;y=A.y+(y1-A.y)*u-.32*w*Math.min(1,d*.4)+.06*w*Math.sin(u*12-T*6);y=Math.max(y,fy+.04)}
   else{const c=(i-m+1)/(n-m),a=Math.atan2(-uz,-ux)+c*8.6,r=R*(1-.12*c);x=P.x+Math.cos(a)*r;z=P.z+Math.sin(a)*r;y=y1+c*.24+.012*Math.sin(T*9+c*7)}
   PP[i*3]=x;PP[i*3+1]=y;PP[i*3+2]=z}
  const e=gr*(n-1);if(e<n-1){const k=Math.max(.02,e/(n-1)),Q=PP.slice();for(let i=0;i<n;i++){const q=i*k,a=Math.min(n-2,Math.floor(q)),w=q-a;for(let j=0;j<3;j++)PP[i*3+j]=Q[a*3+j]+(Q[a*3+3+j]-Q[a*3+j])*w}}
  t.write(PP,n,up,null)};return g}
