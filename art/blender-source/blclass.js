
// ================= CLASSES: one rig, two bodies. setClass('tank'|'cat') swaps the meshes, the joint lengths, the camera and the speed =================
const CLASSES={tank:{name:'TANK',hp:200,spd:1,grip:1.24,head:1.14,cam:{dist:CAMC.dist,height:CAMC.height,side:CAMC.side},dim:{AX:BTK.AX,SH:BTK.SH,A1:BTK.A1,A2:BTK.A2,LX:BTK.LX,HY:0},can:[-.30,-.50,.40,.80]},
 cat:{name:'WARRIOR CAT',hp:140,spd:1.15,grip:1.0,head:1.12,cam:{dist:2.55,height:2.02,side:.86},dim:BCT.dim,can:[-.25,-.42,.20,.55]}};
if(BLZ.on&&TKH){const seen=new Set(CLS0);const grab=()=>{const o=[];CH.R.traverse(x=>{if(!seen.has(x)&&seen.has(x.parent))o.push(x)});CH.R.traverse(x=>seen.add(x));return o};CLASSES.tank.top=grab().filter(o=>o!==TANK.grp);CLASSES.tank.h=TKH;CLASSES.cat.h=blCat(CH);CLASSES.cat.top=grab();for(const o of CLASSES.cat.top)o.visible=false}
function setClass(c){if(!BLZ.on||!CLASSES[c]||!CLASSES[c].top||c===CLS)return;const a=CLASSES[CLS],b=CLASSES[c],hr=S.hp/S.hpMax;wpnReset2();for(const o of a.top){o.userData.vis=o.visible;o.visible=false}for(const o of b.top)o.visible=o.userData.vis===undefined?true:o.userData.vis;
 CLS=c;TKH=c==='tank'?b.h:null;CTH=c==='cat'?b.h:null;if(CTH)CTH.sword(false);const D=b.dim;Object.assign(BTK,{AX:D.AX,SH:D.SH,A1:D.A1,A2:D.A2,LX:D.LX});Object.assign(CAMC,b.cam);CH.ARM.forEach(q=>{q.up.position.set(q.s*D.AX,D.SH,0);q.lo.position.y=-D.A1;q.hd.position.y=-D.A2});CH.LEG.forEach(q=>{q.up.position.x=q.s*D.LX});CH.neck.position.y=NECK0+D.HY;CH.head.scale.setScalar(b.head);CH.grip.scale.setScalar(b.grip);CHA.tk=0;CHA.st=0;
 for(const k in PO)if(typeof PO[k]==='number'&&!['id','wait','last','n','lx','ly','lz','qx','qy','qz'].includes(k))PO[k]=0;PO.v={};if(TANK.grp){TANK.grp.position.set(b.can[0],b.can[1],b.can[2]);TANK.grp.scale.setScalar(b.can[3])}
 window.HP0=b.hp;RFX.recompute();S.hp=Math.max(1,S.hpMax*hr);REG.prev=S.hp;evtToast(b.name,'')}
function wpnReset2(){slReset();hpReset();btReset();dmReset();ultReset();swReset();P.mT=0}
