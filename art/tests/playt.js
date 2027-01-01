window.SIM=()=>{const E=window.__t,o=[];STEP(5);E("setClass('eng');FLT.maxAlive=0;RND.phase='x';ZS.length=0;0");STEP(5);
// 1 dispenser heals: pluses must never be big, and must all go away
E("CB.amt=900;S.hp=20;P.x=0;P.z=10;0");o.push('dis '+E("(()=>{try{return typeof disTry+' '+disTry()}catch(e){return String(e)}})()"));let mx=0,seen=0;for(let i=0;i<300;i++){STEP(1);const r=E("HPK.X.filter(o=>o.m.visible).map(o=>o.m.scale.x)");for(const v of r){mx=Math.max(mx,v);seen++}}o.push('plus biggest '+mx.toFixed(3)+' seen '+seen+' hp '+E("S.hp").toFixed(0));E("disReset();0");STEP(60);o.push('left '+E("HPK.X.filter(o=>o.m.visible).length"));
// 2 overclock speed
const run=()=>{E("P.x=0;P.z=-14;P.yaw=Math.PI;M.vx=M.vz=0;keys.w=true;0");STEP(25);const v=E("Math.hypot(M.vx,M.vz)");E("keys.w=false;0");STEP(20);return v};const a=run();E("OVC.on=true;OVC.a=1;0");const b=run();E("ocReset();0");o.push('speed '+a.toFixed(2)+' -> '+b.toFixed(2));
// 3 walk through the graveyard gate
E("CDS.gateOpen=true;CDS.lt=1;BAR.visible=false;BOXB.hw=BOXB.hd=0;{const w=z2w(-13,52);P.x=w.x;P.z=w.z;P.yaw=-GATE.a}0");STEP(5);E("keys.w=true;0");STEP(90);o.push('shut, stops at '+E("z2l(P.x,P.z).d").toFixed(1));E("for(const b of Z2.houses){b.s=1;b.sd=1}0");STEP(150);E("keys.w=false;0");o.push('open, reaches '+E("z2l(P.x,P.z).d").toFixed(1)+' bar '+E("Z2.bar.visible")+' zone '+E("ZN.cur.name"));
// 4 over a mound
let hi=0;E("{const w=z2w(-8,88.5);P.x=w.x;P.z=w.z;P.yaw=-GATE.a}0");STEP(5);const g0=E("P.y");E("keys.w=true;0");let worst=0;for(let i=0;i<40;i++){STEP(1);hi=Math.max(hi,E("P.y"));worst=Math.max(worst,Math.abs(E("P.y-tH(P.x,P.z)")))}E("keys.w=false;0");o.push('mound start '+g0.toFixed(2)+' top '+hi.toFixed(2)+' off ground max '+worst.toFixed(2));
// 5 text: lamp prompt beside an egg
E("(()=>{const l=ZN.lamps.find(l=>l.egg);P.x=l.x+1.2;P.z=l.z;window.__l=l;CB.amt=200;S.time=50;0})()");STEP(20);o.push('hud '+E("(()=>{const L=[];const f0=hx.fillText;hx.fillText=function(s,x,y){L.push(s);return f0.apply(this,arguments)};try{evtToast('TEST','x');TXO.b.length=0;say(1,drawZoneHUD);say(2,drawReflexHUD);say(5,drawWallHUD);say(6,drawSigHUD)}finally{hx.fillText=f0}TXO.o=0;return L.slice(-7).join(' / ')+' near '+!!ZN.nearLamp+' egg '+!!RFX.near})()"));
return o}
