window.SIM=()=>{const E=window.__t,o=[];STEP(5);E("FLT.maxAlive=0;GT.damage=0;setClass('eng');RND.phase='x';ZS.length=0;P.yaw=0;0");STEP(20);
E("for(let k=0;k<30;k++){P.x=0;P.z=15-k*.3;M.vx=0;M.vz=-1;oilLay()}OSL.lit=true;P.x=0;P.z=8.6;M.vz=0;for(let i=0;i<3;i++){const z=spawnZombie();z.sp=null;z.paint=0;z.base=1.5;z.run=false;z.x=-.5+i*.5;z.z=4.0-i*.3}window.qq=P.z;0");
for(let i=0;i<22;i++){STEP(5);o.push((i*5)+' '+E("ZS.map(z=>z.x.toFixed(1)+','+z.z.toFixed(1)+(z.slp?'D':'')+(z.slI>0?'i':'')+(z.sp?'S':'')).join(' | ')"))}
E("ZS.length=0;OSL.P.length=0;P.x=0;P.z=15;M.vx=M.vz=0;OSL.cdT=0;qq=P.z;oilTry();0");STEP(36);o.push('boost m '+E("(qq-P.z).toFixed(1)"));return o}
