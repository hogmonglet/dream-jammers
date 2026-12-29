window.SIM=()=>{const E=window.__t,o={};STEP(5);E("RND.phase='active';RND.spawned=99;S.zTotal=99;S.zLeft=99;P.x=0;P.z=11;P.yaw=0;P.pitch=0;S.hp=200;0");STEP(60);
E("for(const z of ZS)z.m.dispose&&z.m.dispose();ZS.length=0;"+[[-.6,1],[1.8,0],[-3,0],[.4,-2.5],[3.4,-2],[4.5,3]].map(([x,z])=>"{spawnZombie();const r=ZS[ZS.length-1];r.sp=null;r.base=1.5;r.x="+x+";r.z="+z+"}").join('')+"0");
E("btTry();0");o.log=[];for(let i=0;i<13;i++){STEP(30);o.log.push(E("(()=>{const p=BAI.p;return (BAI.on?'on':'off')+' bait '+p.x.toFixed(1)+','+p.z.toFixed(1)+' bites '+BAI.b+' | toBait '+ZS.map(z=>Math.hypot(z.x-p.x,z.z-p.z).toFixed(1)).join(' ')+' | toMe '+ZS.map(z=>Math.hypot(z.x-P.x,z.z-P.z).toFixed(1)).join(' ')+' hp '+Math.round(S.hp)})()"))}
o.cd=E("BAI.cdT.toFixed(0)");
// idle runs by itself, stops when something comes
E("for(const z of ZS)z.m.dispose&&z.m.dispose();ZS.length=0;S.hp=200;PO.still=0;0");const seen=new Set();for(let i=0;i<1200;i++){STEP(1);const k=E("PO.id");if(k>=0)seen.add(k)}o.idles=[...seen].join();E("spawnZombie();ZS[0].sp=null;ZS[0].x=P.x;ZS[0].z=P.z-6;0");STEP(3);o.stop=E("PO.id");
o.nan=E("[PO.x,PO.y,PO.z,PO.la,CH.head.rotation.x].some(v=>!(Math.abs(v)<9))");E("btTry();restart();0");STEP(5);o.rst=E("TOSS.a+' '+BAI.cdT+' '+BAI.on");return o}
