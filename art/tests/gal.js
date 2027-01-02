// Ferris wheel gallery and the bear: cost, six hits with real guns, each effect, the save, one bear a round, restart
window.SIM=()=>{const E=window.__t,o={};STEP(5);
E(`window.setup=()=>{CDS.gateOpen=true;Z2.gateOpen=true;Z3.gateOpen=true;for(const h of ZN.hall){h.hr=1;h.sd=1}ZN.dirty=true;restoreApply();RND.phase='x';Z4.eff=1;TNT.force=1;FLT.maxAlive=0;GT.damage=0;const s=Z2.sig('fer');P.x=s.x;P.z=s.z};
window.aimAt=q=>{for(let i=0;i<40;i++){cam.updateMatrixWorld();finCam();cam.updateMatrixWorld();const sy=Math.sin(P.yaw),cy=Math.cos(P.yaw);cam.position.set(P.x+sy*CAMC.dist+cy*CAMC.side,cam.position.y,P.z+cy*CAMC.dist-sy*CAMC.side);finCam();cam.updateMatrixWorld();const v=q.p.clone().project(cam),b=v.z>1;P.yaw-=b?.5:v.x*.6;if(!b)P.pitch=clamp(P.pitch+v.y*.35,-.6,1)}};setup();0`);STEP(400);E('for(const s of Z2.sigs)s.st="ready";0');
const ride=(cls,w,max)=>{E(`setClass("${cls}");giveWeapon(${w});SGX.fer.t=0;CB.amt=1000;S.hp=20;0`);const c0=E('CB.amt');E('sgxUse(Z2.sig("fer"));0');const cost=c0-E('CB.amt');let n=0,log=[];
 for(let i=0;i<1000&&E('PERCH.ride');i++){const q=E('(()=>{const q=GAL.l.find(q=>q.st==="up"&&q.k>.6);if(!q||GAL.hits>='+(max||6)+')return"";aimAt(q);wantFire=true;if(curW().mag===0){curW().mag=5}return q.id})()');const h=E('GAL.hits');STEP(1);if(E('GAL.hits')>h)log.push(q+(E('GAL.lab')?':'+E('GAL.lab.s'):''))}
 return{cls,gun:E('curW().id'),cost,hits:E('GAL.hits'),log:log.length===6?'all':log.join(),hp:E('S.hp')+'/'+E('S.hpMax'),bear:E('BEAR.on'),cd:Math.round(E('SGX.fer.t'))}};
const sp=()=>{E('ZS.length=0;for(let i=0;i<6;i++){const z=spawnZombie();z.x=P.x+6+i;z.z=P.z+6}0')};
sp();o.a=ride('cat',0);o.killsAfter=E('ZS.filter(z=>z.dead).length');
o.save=E('(()=>{S.hp=0;S.dead=true;return[S.dead,S.hp,BEAR.on,!!BEAR.fly,M.iT]})()');STEP(120);o.gone=E('[BEAR.on,!!BEAR.fly,BEAR.g.visible]');
o.same=ride('psy',3);o.round=E('S.round++;BEAR.rnd');o.b=ride('tank',7);o.again=E('(()=>{S.round++;return BEAR.on})()');
o.miss=ride('eng',1,4);o.hitBear=E('(()=>{S.hp=0;S.dead=true;const a=[S.dead,S.hp];S.hp=0;S.dead=true;return[a,S.dead]})()');
E('S.dead=false;S.hp=50;bearGive();SGX.fer.t=0;CB.amt=1000;sgxUse(Z2.sig("fer"));0');STEP(200);E('restart();0');STEP(30);o.restart=E('[GAL.on,BEAR.on,PERCH.on,S.dead,GAL.l.filter(q=>q.g.visible).length,CARN.car.visible]');
E('CDS.gateOpen=true;Z2.gateOpen=true;Z3.gateOpen=true;CB.amt=100;SGX.fer.t=0;0');o.poor=E('(()=>{sgxUse(Z2.sig("fer"));return[GAL.on,CB.amt]})()');
E('CB.amt=500;sgxUse(Z2.sig("fer"));0');o.drained=E('GAL.l.map(q=>q.st).join()+" | "+(EVT.toast?EVT.toast.a:"")');return o};
