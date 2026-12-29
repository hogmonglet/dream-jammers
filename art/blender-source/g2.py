import json,sys
t=sys.argv[1]
print(json.dumps([
{"eval":"window.dispatchEvent(new KeyboardEvent('keydown',{key:'k',bubbles:true}));GT.damage=0;__t(\"RND.phase='active';RND.spawned=99;S.zTotal=9;S.zLeft=9;S.msg='';S.sub='';let _s=7;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};window.Q=spawnPainter();Q.sp=null;Q.x=1.2;Q.z=-1;for(let i=0;i<5;i++){spawnZombie();const z=ZS[ZS.length-1];z.base=.2;z.run=true;z.sp=null;z.x=[-3,-1.9,-.6,3.6,4.6][i];z.z=[0,1.2,-2.4,0,-2][i];}RND.spawned=99;P.x=0;P.z=6;P.yaw=0;P.pitch=.06;PNT.annT=0;window.fz=(st,k)=>{Q.st=st;Q.stT=k;Q.did=true;Q.chCd=99;Q.sprayT=99;Q.raidCd=99;Q.x=1.2;Q.z=-1;Q.aim=0};0\");setInterval(()=>__t(\"PNT.annT=0;S.hp=200;if(window.hs)fz(...hs)\"),15);window.hs=['buff',0];0","wait":1800,"shot":"/tmp/k_%s_1.png"%t},
{"eval":"document.getElementById('hud').style.display='none';__t(\"hitCamApply=function(){cam.position.set(1.9,1.9,3.6);cam.lookAt(1.2,1.65,-1)};0\");0","wait":700,"shot":"/tmp/k_%s_2.png"%t},
{"eval":"window.hs=['spray',.5];__t(\"hitCamApply=function(){cam.position.set(4.8,2.0,3.2);cam.lookAt(1.7,1.7,-.4)};0\");0","wait":900,"shot":"/tmp/k_%s_3.png"%t},
{"eval":"window.hs=['wind',.9];__t(\"hitCamApply=function(){cam.position.set(-.8,1.2,4.2);cam.lookAt(1.2,2.1,-1)};0\");0","wait":1100,"shot":"/tmp/k_%s_4.png"%t}]))
