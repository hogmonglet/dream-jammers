window.SIM=()=>{const E=window.__t,o=[],L=(n,v)=>o.push(n+': '+v);STEP(5);E("FLT.maxAlive=0;GT.damage=0;S.god=true;setClass('tank');RND.phase='x';ZS.length=0;gateLift();for(const Z of [Z2,Z3]){Z.gateOpen=true;if(Z.box)Z.box.hw=Z.box.hd=0}navBake();0");
for(const side of[1.57,-1.57,1.0]){E("for(const z of ZS)z.gone=true;ZS.length=0;{const a=TNT.fa+("+side+");P.x=TNT.wx+Math.sin(a)*8.8;P.z=TNT.wz+Math.cos(a)*8.8;P.y=tH(P.x,P.z);M.vx=M.vz=0;window.SP=[P.x,P.z]}0");STEP(3);
E("for(let i=0;i<6;i++){const z=spawnZombie();z.sp=null;z.paint=0;z.run=i%2==0;z.base=2.6;z.x=TNT.wx+Math.sin(TNT.fa)*(13+i*1.3)+(i%2?.8:-.8);z.z=TNT.wz+Math.cos(TNT.fa)*(13+i*1.3)}0");
let best=99;for(let s=0;s<14;s++){STEP(30);E("P.x=SP[0];P.z=SP[1];P.pvx=P.pvz=0;0")}
L('side '+side,E("ZS.filter(z=>!z.dead).map(z=>Math.hypot(z.x-P.x,z.z-P.z).toFixed(1)+'m y'+z.m.group.position.y.toFixed(2)).join(' | ')+'  player y '+P.y.toFixed(2)"))}
// run off the front of the rows and off the end
E("for(const z of ZS)z.gone=true;ZS.length=0;P.yaw=Math.atan2(P.x-TNT.wx,P.z-TNT.wz);keys.w=true;0");STEP(45);E("keys.w=false;0");L('ran down',E("Math.hypot(P.x-TNT.wx,P.z-TNT.wz).toFixed(1)+' y '+P.y.toFixed(2)"));return o.join('\n')};
