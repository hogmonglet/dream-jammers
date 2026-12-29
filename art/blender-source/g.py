import json,sys
t=sys.argv[1]
print(json.dumps([
{"eval":"window.dispatchEvent(new KeyboardEvent('keydown',{key:'k',bubbles:true}));GT.damage=0;__t(\"RND.phase='intermission';RND.t=9999;S.msg='';S.sub='';let _s=7;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};for(let i=0;i<7;i++){spawnZombie();const z=ZS[ZS.length-1];z.base=.25;z.run=true;z.sp=null;z.x=[-3,-1.7,-.5,.9,2.1,3.3,0.2][i];z.z=[0,.8,-1,.4,-.6,.9,-3][i];z.m.group.position.set(z.x,0,z.z)}P.x=0;P.z=5.2;P.yaw=0;P.pitch=.06;0\");0","wait":1500},
{"eval":"document.getElementById('hud').style.opacity=1;0","wait":300,"shot":"/tmp/g_%s_play.png"%t},
{"eval":"__t(\"window.shk=hitCamApply;hitCamApply=function(){const z=ZS[3];cam.position.set(z.x-.5,1.35,z.z+1.9);cam.lookAt(z.x,1.15,z.z)};document.getElementById('hud').style.display='none';0\");0","wait":500,"shot":"/tmp/g_%s_close.png"%t},
{"eval":"__t(\"hitCamApply=function(){cam.position.set(P.x+1.0,1.65,P.z-1.25);cam.lookAt(P.x+.25,1.3,P.z)};0\");0","wait":500,"shot":"/tmp/g_%s_hand.png"%t},
{"eval":"__t(\"for(const z of ZS)z.m.setDrain(1);hitCamApply=function(){const z=ZS[1];cam.position.set(z.x-.4,1.1,z.z+2.4);cam.lookAt(z.x,.95,z.z)};0\");0","wait":500,"shot":"/tmp/g_%s_gray.png"%t}]))
