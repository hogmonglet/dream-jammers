window.SIM=()=>{const E=window.__t,o={};STEP(5);E("GT.damage=0;RND.phase='intermission';RND.t=9999;P.x=0;P.z=8;P.yaw=0;P.pitch=0;S.hp=80;S.hpMax=200;0");STEP(30);
const st=()=>E("(()=>{const q=HPK.L.find(l=>l.on);return (q?'pack '+q.m.position.x.toFixed(1)+','+q.m.position.y.toFixed(1)+','+q.m.position.z.toFixed(1)+' down '+q.down:'none')+' hp '+S.hp.toFixed(0)+' cd '+HPK.cdT.toFixed(0)})()");
o.a=E("hpTry()");STEP(6);o.arm=E("TKH.hp.visible");STEP(70);o.level=st();E("P.z=HPK.L.find(l=>l.on).m.position.z;P.x=HPK.L.find(l=>l.on).m.position.x;0");STEP(3);o.grab=st();STEP(90);o.healed=st();o.again=E("hpTry()");
E("HPK.cdT=0;P.pitch=-.6;S.hp=60;hpTry();0");STEP(45);o.drop=st();STEP(90);o.drop2=st();
E("HPK.cdT=0;S.hp=S.hpMax;hpTry();0");STEP(60);o.full=st();STEP(30*26);o.expired=st();
E("HPK.cdT=0;P.pitch=.3;P.x=0;P.z=8;hpTry();0");STEP(100);o.up=st();E("restart();0");STEP(3);o.rst=st();return o}
