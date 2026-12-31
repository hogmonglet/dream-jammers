
// ================= SHOW THE GUN: between shots the weapon rides upright beside his shoulder, side on to the camera. Aiming brings the camera in beside it =================
const SHW={k:0,on:true,w:-1,sw:9,scale:{tank:1.52,cat:1.32,psy:1.32,eng:1.34},fire:{tank:[1.10,.50,-.62],cat:[.70,.20,-.62],psy:[.62,.40,-.74],eng:[.66,.34,-.62]},hand:{tank:[1.16,.50,-.46],cat:[.68,.30,-.38],psy:[.70,.40,-.52],eng:[.70,.32,-.40]},cam:{tank:{dist:2.65,height:2.30,side:1.55,ad:1.55,ah:2.02,as:1.62},cat:{dist:2.45,height:1.98,side:1.34,ad:1.40,ah:1.66,as:1.42},psy:{dist:2.50,height:2.04,side:1.36,ad:1.45,ah:1.80,as:1.40},eng:{dist:2.60,height:2.16,side:1.42,ad:1.50,ah:1.90,as:1.46}},pitch:1.12,roll:1.25,q:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ')};
function shwUpdate(dt,busy){if(S.w!==SHW.w){SHW.w=S.w;SHW.sw=0}SHW.sw+=dt;const gm=CHM[S.w],ok=SHW.on&&BLZ.on&&gm&&!gm.bow&&+S.w!==4&&!busy&&!S.dead;SHW.k+=((ok?1:0)-SHW.k)*Math.min(1,dt*(ok?7:26));if(SHW.k<.002)SHW.k=0}
const shwK=()=>SHW.k*(1-(TKH?PO.ra||0:0));
function shwAim(q){const k=shwK();if(k<=0)return;const u=Math.min(1,SHW.sw/.55),sp=(1-u)*(1-u)*6.283;if(+S.w===10)SHW.e.set(.38+.03*Math.sin(S.time*1.7),P.yaw-.95+sp,.10,'YXZ');else SHW.e.set(SHW.pitch+.03*Math.sin(S.time*1.7),P.yaw-.12,SHW.roll+sp,'YXZ');SHW.q.setFromEuler(SHW.e);q.slerp(SHW.q,k)}
function shwCam(){const c=SHW.cam[CLS]||SHW.cam.tank,a=ADSS.v*(curW().id==='sniper'?0:1);return a}
if(BLZ.on){Object.assign(WS[2],{dmg:13,spread:.032});Object.assign(WS[3],{dmg:13,spread:.052})}
