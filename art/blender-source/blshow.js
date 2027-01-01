
// ================= SHOW THE GUN: between shots the weapon rides upright beside his shoulder, side on to the camera. Aiming brings the camera in beside it =================
const SHW={k:0,on:true,w:-1,sw:9,scale:{tank:1.52,cat:1.32,psy:1.32,eng:1.34},fire:{tank:[1.10,.50,-.62],cat:[.70,.20,-.62],psy:[.62,.40,-.74],eng:[.66,.34,-.62]},hand:{tank:[1.16,.50,-.46],cat:[.68,.30,-.38],psy:[.70,.40,-.52],eng:[.70,.32,-.40]},cam:{tank:{dist:2.65,height:2.30,side:1.55,ad:1.55,ah:2.02,as:1.62},cat:{dist:2.45,height:1.98,side:1.34,ad:1.40,ah:1.66,as:1.42},psy:{dist:2.50,height:2.04,side:1.36,ad:1.45,ah:1.80,as:1.40},eng:{dist:2.60,height:2.16,side:1.42,ad:1.50,ah:1.90,as:1.46}},pitch:1.12,roll:1.25,q:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ')};
function shwUpdate(dt,busy){if(S.w!==SHW.w){SHW.w=S.w;SHW.sw=0}SHW.sw+=dt;const gm=CHM[S.w],ok=SHW.on&&BLZ.on&&gm&&!gm.bow&&+S.w!==4&&!busy&&!S.dead;SHW.k+=((ok?1:0)-SHW.k)*Math.min(1,dt*(ok?7:26));if(SHW.k<.002)SHW.k=0}
const shwK=()=>SHW.k*(1-(TKH?PO.ra||0:0));
function shwAim(q){const k=shwK();if(k<=0)return;const u=Math.min(1,SHW.sw/.55),sp=(1-u)*(1-u)*6.283;if(+S.w===10)SHW.e.set(.38+.03*Math.sin(S.time*1.7),P.yaw-.95+sp,.10,'YXZ');else if(+S.w===6&&OVR[CLS])SHW.e.set(OVR.e[0]+.04*Math.sin(S.time*1.7),P.yaw+OVR.e[1],OVR.e[2]-sp,'YXZ');else if(+S.w===7&&ARR[CLS])SHW.e.set(ARR.e[0]+.03*Math.sin(S.time*1.7),P.yaw+ARR.e[1],ARR.e[2]-sp,'YXZ');else if(+S.w===11)SHW.e.set(-.10+.03*Math.sin(S.time*1.7)-sp,P.yaw+.32,-.16,'YXZ');else SHW.e.set(SHW.pitch+.03*Math.sin(S.time*1.7),P.yaw-.12,SHW.roll+sp,'YXZ');SHW.q.setFromEuler(SHW.e);q.slerp(SHW.q,k)}
// ---- the slingshot's band is alive: hangs slack at rest, drawn by the other hand before a shot, snaps forward on release
const SLR={tank:null,cat:[.52,.10,-.40],psy:null,eng:[.54,.06,-.42]};
// The Ovum is as wide as it is long: it sits up on his fist, out past his shoulder, looking ahead
const OVR={e:[.30,.12,-.20],eng:[.86,.10,-.50]};
// The gumball machine is top heavy: it rides level on his grip, globe up, muzzle lifted a little and turned out
const ARR={e:[.42,.55,-.10],eng:[.64,.10,-.52],psy:[.74,.22,-.58],tank:[1.14,.36,-.50],cat:[.68,.16,-.44]};
const SLF={eng:[.40,.40,-.60]};
const SLG={w:0,d:0,v:0,lm:-1,n:null,p:new THREE.Vector3(0,.17,.20),snap:0,ph:0};
function slgUpdate(dt,busy,A){const g=CHM[11];if(!g||S.w!==11)return;if(!SLG.n){let m=null;g.g.traverse(o=>{if(o.isMesh&&!m)m=o});if(!m)return;m.updateMatrix();const a=m.geometry.attributes.position,L=[],Q=new THREE.Vector3(),I=m.matrix.clone().invert();let zm=0,yt=-9;for(let i=0;i<a.count;i++){Q.fromBufferAttribute(a,i).applyMatrix4(m.matrix);zm=Math.max(zm,Q.z)}let ys=0,k=0;for(let i=0;i<a.count;i++){Q.fromBufferAttribute(a,i).applyMatrix4(m.matrix);if(Q.z>zm-.03){ys+=Q.y;k++}}for(let i=0;i<a.count;i++){Q.fromBufferAttribute(a,i).applyMatrix4(m.matrix);if(Q.z>SLG.z0&&Q.y>ys/k-.075)L.push(i,Q.x,Q.y,Q.z)}SLG.n={m,a,L,I,zm,yp:ys/k};SLG.t=S.shots}
 const n=SLG.n,c=S.shots;if(P.recT!==undefined);const fired=SLG.fl;SLG.fl=false;if(fired)SLG.snap=1;SLG.snap=Math.max(0,SLG.snap-dt*9);const want=busy?1:0,to=SLG.snap>0?-.25:want;const h=Math.min(dt,.05)/2;for(let i=0;i<2;i++){SLG.v+=((to-SLG.d)*(SLG.snap>0?2600:want?420:150)-(SLG.snap>0?60:want?36:9)*SLG.v)*h;SLG.d+=SLG.v*h}SLG.d=Math.max(-.3,Math.min(1.06,SLG.d));
 // swing every band vertex about the line between the fork tips
 const d=SLG.d,th=(1-Math.max(0,Math.min(1,d)))*-1.32+.10*Math.sin(S.time*3)*(1-Math.max(0,d)),k=d<0?.45+.5*d:.62+.38*d,sg=d<0?-1:1,cs=Math.cos(th),sn=Math.sin(th),Y=n.yp,V=_b3,T=(y,z,o)=>{const w=Math.min(1,z/.05),y0=y-Y,zz=z*k*(d<0?-1*Math.min(1,-d*3)+(1-Math.min(1,-d*3)):1);o.y=Y+y0*(cs*w+1-w)+zz*sn*w;o.z=zz*(cs*w+1-w)-y0*sn*w};for(let i=0;i<n.L.length;i+=4){T(n.L[i+2],n.L[i+3],V);V.x=n.L[i+1];V.applyMatrix4(n.I);n.a.setXYZ(n.L[i],V.x,V.y,V.z)}n.a.needsUpdate=true;T(Y,n.zm-.015,V);SLG.p.set(0,V.y,V.z);
 {const q=Math.max(.45,Math.min(1,d));SLG.w=want;SLG.h=(SLG.h===undefined?1:SLG.h)+(q-(SLG.h||0))*Math.min(1,dt*22);if(EGH){SLG.p.set(0,Y-.01,n.zm*SLG.h);g.fore.set(-.115,Y-.03,n.zm*SLG.h+.045)}else g.fore.set(-.035,V.y-.012,V.z+.105)}}
SLG.z0=.035;
function shwCam(){const c=SHW.cam[CLS]||SHW.cam.tank,a=ADSS.v*(curW().id==='sniper'?0:1);return a}
if(BLZ.on){Object.assign(WS[2],{dmg:13,spread:.032});Object.assign(WS[3],{dmg:13,spread:.052})}

// ---- a toaster in each hand. The left one belongs to the left hand: it goes wherever that hand goes, pointing the mirror image of the right
const TLH={q:new THREE.Quaternion(),y:new THREE.Quaternion(),a:new THREE.Matrix4(),b:new THREE.Matrix4(),m:new THREE.Matrix4(),p:new THREE.Vector3(),s:new THREE.Vector3()};
const ttLH=gm=>!!(BLZ.on&&gm&&gm.tst&&!PSH);
function ttAim(hd,q){const T=TLH;T.y.setFromAxisAngle(_en0,P.yaw);T.q.copy(T.y).invert().multiply(q);T.q.set(T.q.x,-T.q.y,-T.q.z,T.q.w).premultiply(T.y);_ae.set(-.25,0,0,'XYZ');_aq.copy(T.q).multiply(_enq.setFromEuler(_ae));chOrient(hd,_aq)}
function ttHold(gm,hd,hide){const T=TLH,o=gm.tst.T[1].o,g=CH.grip,r=gm.tst.r;o.visible=!hide;if(hide)return;gm.g.updateWorldMatrix(true,false);r.updateMatrixWorld();hd.updateWorldMatrix(true,false);T.p.copy(g.position);T.p.x*=-1;hd.localToWorld(T.p);g.getWorldScale(T.s);T.m.compose(T.p,T.q,T.s).multiply(T.a.copy(g.matrixWorld).invert()).multiply(r.matrixWorld).premultiply(T.b.copy(r.matrixWorld).invert());o.position.x+=BTT.gap;o.position.applyMatrix4(T.m);T.m.decompose(T.p,T.y,T.s);o.quaternion.premultiply(T.y)}
const _en0=new THREE.Vector3(0,1,0);
