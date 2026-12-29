import json,sys
t=sys.argv[1]
print(json.dumps([
{"eval":"window.dispatchEvent(new KeyboardEvent('keydown',{key:'k',bubbles:true}));GT.damage=0;__t(\"RND.phase='active';RND.spawned=99;S.zTotal=9;S.zLeft=9;S.msg='';S.sub='';let _s=7;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};window.Q=spawnPainter();Q.sp=null;for(let i=0;i<4;i++){spawnZombie();const z=ZS[ZS.length-1];z.base=.2;z.run=true;z.sp=null;z.x=[-3,-1.9,3.6,4.6][i];z.z=[0,1.2,0,-2][i]}window.FL=[0,1].map(i=>{const f=spawnFloater();f.sp=null;return f});RND.spawned=99;P.x=0;P.z=6;P.yaw=0;P.pitch=.1;0\");setInterval(()=>__t(\"PNT.annT=0;S.hp=200;Q.st='charge';Q.stT=.1;Q.chCd=99;Q.x=1.2;Q.z=-1.6;FL.forEach((f,i)=>{f.x=[-1.4,3.2][i];f.z=[-2.2,-3][i];f.fcool=9})\"),15);0","wait":1500,"shot":"/tmp/m_%s_1.png"%t},
{"eval":"document.getElementById('hud').style.display='none';__t(\"hitCamApply=function(){cam.position.set(-.4,1.6,4.4);cam.lookAt(.9,2.1,-2)};0\");0","wait":700,"shot":"/tmp/m_%s_2.png"%t},
{"eval":"__t(\"hitCamApply=function(){const f=FL[0].m.group.position;cam.position.set(f.x+.3,f.y+1.4,f.z+2.7);cam.lookAt(f.x+.1,f.y+1.65,f.z)};0\");0","wait":700,"shot":"/tmp/m_%s_3.png"%t},
{"eval":"__t(\"hitCamApply=function(){cam.position.set(P.x+1.0,1.65,P.z-1.25);cam.lookAt(P.x+.25,1.3,P.z)};0\");0","wait":600,"shot":"/tmp/m_%s_4.png"%t}]))
