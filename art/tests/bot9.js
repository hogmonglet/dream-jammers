window.SIM=function(A){return window.__t('('+BOT.toString()+')('+JSON.stringify(A)+')')};
function BOT(A){
 const SK={novice:{dodge:.3,kdt:.5,fov:.75,ear:1.5,mem:1.2,sig:3.4,turn:4,react:.38,head:.1,melee:.6,dash:.3,plan:1.2,kite:2.6},average:{dodge:.55,kdt:.32,fov:.9,ear:2.2,mem:2.2,sig:2.1,turn:6.5,react:.25,head:.25,melee:.8,dash:.6,plan:.7,kite:3.4},good:{dodge:.8,kdt:.18,fov:1.05,ear:3,mem:3.5,sig:1.1,turn:9.5,react:.16,head:.45,melee:.95,dash:.9,plan:.4,kite:4.2}}[A.skill||'average'];
 let sd=(A.seed||1)*7919+17;Math.random=function(){sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 if(A.patch)(0,eval)?0:0;if(A.patch)eval(A.patch);
 if(A.cls)setClass(A.cls);restart();RND.t=3;if(A.at){for(const h of ZN.hall)h.hr=1;ZN.dirty=true;for(let q=0;q<150;q++){S.hp=200;STEP(1)}ZS.forEach(z=>{z.m.dispose();z.gone=true});RND.phase='intermission';RND.t=3;RND.next=A.r||12;S.round=(A.r||12)-1;CB.amt=900;giveWeapon(7);giveWeapon(A.gun2||2);INF.lvl[7]=1;if(A.at==='ink'){P.x=-6;P.z=-52}else{Z5.st.forEach(s=>s.done=true);Z5.done=true;FIN.st='tunnel';CB.amt=1500;finEnter()}}
 const dt=1/30;window.__dt=dt;const L={skill:A.skill,seed:A.seed,rounds:[],dmg:{},buys:[],houses:[],stuckP:[],stuckZ:[],gate1:null,gate2:null,all7:null,all4:null,raids:0,raidsDone:0,regen:0,spend:{},earn:0,shots:0,overcap:0,minHp:200};
 let T=0,src='?';const G=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
 MED.used=0;OC.n=0;const _zd=onZDeath;onZDeath=function(z,s){if(z.mh&&!z.vk&&!z.paint&&P.mCd>MEL.cd-.02&&!z._sh){const r=S.round;(L.mk=L.mk||{});(L.mk[r]=L.mk[r]||[]).push(z.mh)}_zd(z,s)};const _hp=hitPlayer;hitPlayer=function(z,a,b,c){src=z.vk==='rooted'?'tendril':z.vk||(z.paint?'painted':z.run?'runner':'walker');_hp(z,a,b,c)};
 const _ps=painterStrike;painterStrike=function(z){src='painter';_ps(z)};const _ub=updateBolts;updateBolts=function(a,b){const h=S.hp;_ub(a,b);if(S.hp<h)src='bolt'};
 const _cs=cbSpend;let sink='pour';cbSpend=function(v){const r=_cs(v);L.spend[sink]=(L.spend[sink]||0)+r;return r};const _ca=cbAdd;cbAdd=function(v,k){const r=_ca(v,k);L.earn+=r;L.overcap+=Math.max(0,v-r);return r};
 const D=new Uint16Array(NAV.w*NAV.h);let dk=-1;const nd={x:0,z:0};
 const pathDir=(x,z)=>{const d=Math.hypot(x-P.x,z-P.z);if(d<.25)return null;if(navLOS(P.x,P.z,x,z))return{x:(x-P.x)/d,z:(z-P.z)/d,d};const k=navFree(x,z);if(k<0)return null;if(k!==dk||T-(D.t||0)>2){dk=k;D.t=T;navFlood(k,D)}return navStep(D,P.x,P.z,nd)?{x:nd.x,z:nd.z,d}:{x:(x-P.x)/d,z:(z-P.z)/d,d}};
 let tgt=null,tT=0,nx=0,ny=0,goal=null,gT=0,fT=0,lastP=[P.x,P.z],stT=0,want=0,kt=0,kd=null,hpLast=S.hp,rs=null,cam0=0,poi=0,boxT=0,rT=0;
 const newRound=()=>{rs={r:S.round,t0:T,hp0:Math.round(S.hp),earn0:L.earn,z2:[ZN].concat(typeof ZL==='undefined'?[Z2]:ZL).indexOf(zCur()),sp0:Object.assign({},L.spend)}};
 const endRound=()=>{if(!rs)return;L.rounds.push([rs.r,+(T-rs.t0).toFixed(0),rs.hp0,Math.round(S.hp),Math.round(L.earn-rs.earn0),housesRestored(),z2Count(),rs.z2]);rs=null};
 const dist=z=>Math.hypot(z.x-P.x,z.z-P.z);
 const wOK=i=>{const W=WS[i];if(W.free)return true;return i<4||i>=7?W.mag+W.reserve>0:false};
 const HW=typeof WSTART!=="undefined",PREF=[9,12,14,7,13,3,10,2,1,8,0,11];
 const plan=()=>{ // where to go / what to spend on
  const amt=CB.amt,own=S.ownL;goal=null;
  if(boxT>0||BX.st==='offer'){goal={k:'box',x:BOXC.x,z:BOXC.z,r:2.2};return}
  if(FIN.st==='tunnel'){goal={k:'tun',x:FIN.tun.x,z:FIN.tun.z,r:2.6};return}
  if(FIN.st==='fight'){const wi=own.find(i=>!WS[i].free&&(i<4||i>6)&&WS[i].reserve<WS[i].magMax),B=CRATES.find(q=>q.Z===Z6);if(wi!==undefined&&amt>=B.ammo&&BOS.br.k===0){goal={k:'crate',B,wi,x:B.x,z:B.z,r:2};return}goal={k:'boss',x:AR.x+(Math.floor(T/5)%2?3:-3),z:AR.z+2,r:2};return}
  if(FIN.st!=='off'&&FIN.st!=='done'){goal=null;return}
  if(Z4.gateOpen&&!Z5.done&&(RND.phase!=='active'||S.hp>70)){const wi=own.find(i=>!WS[i].free&&(i<4||i>6)),lowG=wi!==undefined&&WS[wi].reserve<WS[wi].magMax*2&&amt>=300&&zCur()!==Z5&&zCur()!==ZN;if(!lowG){const s=Z5.st.filter(q=>!q.done).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];const k=navFree(s.x,s.z);goal={k:'ink',s,x:NAV.x0+((k%NAV.w)+.5)*NAV.c,z:NAV.z0+(Math.floor(k/NAV.w)+.5)*NAV.c,r:1.2};return}}
  if(zCur()===Z5){goal={k:'idle',x:-6+(Math.floor(T/4)%2?6:-6),z:-91,r:1};return}
  const ZO=[ZN].concat(typeof ZL==='undefined'?[Z2]:ZL),gOpen=Z=>Z===ZN?CDS.gateOpen:Z.gateOpen,bon=Z=>Z===ZN?CDS.bonus:Z.bonus,cur=zCur();
  let tz=ZO.find(Z=>!gOpen(Z));if(!tz){const near=ZO.filter(Z=>!bon(Z)&&!Z._skip);tz=near.includes(cur)?cur:near[near.length-1]||cur}
  if(A.stay7&&!CDS.bonus)tz=ZN;const ENT={culdesac:[0,-34],strip:[0,14],grave:[-13,80],carnival:[-48,50]};
  const hall=cur===tz?tz.houses:[];
    if(RND.phase==='active'&&S.zLeft<=2&&RND.spawned>=S.zTotal){const e=ZS.filter(z=>!z.dead&&!z.gone).sort((a,b)=>dist(a)-dist(b))[0];if(e&&(dist(e)>9||!navLOS(P.x,P.z,e.x,e.z))){goal={k:'hunt',x:e.x,z:e.z,r:e.fl?5:3};return}}
  const gun=own.some(i=>i>0&&i!==11&&wOK(i));
  if(typeof ultTry==='function'&&ULT.chg>=100&&!S.dead&&ZS.filter(z=>!z.dead&&!z.gone&&Math.hypot(z.x-P.x,z.z-P.z)<5).length>=3)ultTry();
  if(typeof mwTry==="function"&&CLS==="cat"&&MW.cdT<=0&&MW.a<0&&!S.dead&&ZS.filter(z=>!z.dead&&!z.gone&&!z.fl&&Math.hypot(z.x-P.x,z.z-P.z)<5&&(z.x-P.x)*-Math.sin(P.yaw)+(z.z-P.z)*-Math.cos(P.yaw)>0).length>=3)mwTry();
  if(typeof dshTry==='function'&&CLS==='cat'&&DSH.cdT<=0&&!S.dead&&P.pitch<.3){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);if(ZS.filter(z=>{if(z.dead||z.gone||z.fl)return false;const dx=z.x-P.x,dz=z.z-P.z,al=dx*fx+dz*fz;return al>.5&&al<9&&Math.abs(dx*fz-dz*fx)<1.4}).length>=2)dshTry()}
  if(typeof dmTry==='function'&&DOM.cdT<=0&&!S.dead&&S.hp<110&&ZS.filter(z=>!z.dead&&!z.gone&&Math.hypot(z.x-P.x,z.z-P.z)<5).length>=3)dmTry();
  if(typeof btTry==='function'&&BAI.cdT<=0&&!S.dead&&ZS.filter(z=>!z.dead&&!z.gone&&!z.fl&&!z.pt&&Math.hypot(z.x-P.x,z.z-P.z)<7).length>=4)btTry();
  if(typeof hpTry==='function'&&S.hp<S.hpMax-50&&HPK.cdT<=0&&!S.dead)hpTry(true);
  if(cur!==ZN&&S.hp<S.hpMax*.5&&0){}
  if(cur===ZN&&!gun&&amt>=WALLS[S.round>=4?0:1].price&&S.round>=2){const B=WALLS[amt>=600?0:1];goal={k:'wall',B,x:B.x,z:B.z,r:2};return}
  if(cur===ZN){for(const B of WALLS)if(own.includes(B.w)&&WS[B.w].reserve+WS[B.w].mag<WS[B.w].magMax*1.5&&amt>=B.ammo){goal={k:'wall',B,x:B.x,z:B.z,r:2};return}}
  else if(Z2.in){const s=Z2.sig('stock');const wi=own.find(i=>i>0&&i!==11&&(i<4||i>6));if(wi&&WS[wi].reserve<WS[wi].magMax&&amt>=ammoPrice(s)){goal={k:'stock',wi,x:s.x,z:s.z,r:2.2};return}for(const q of Z2.sigs)if(q.st==='ready'&&q.id==='creep'){const f=z2w(q.b.f.x,-q.b.f.z),o=z2w(0,0);goal={k:'sig',s:q,x:q.x+(q.id==='creep'?0:(f.x-o.x)*1.2),z:q.z+(q.id==='creep'?0:(f.z-o.z)*1.1),r:q.id==='creep'?1.9:.7};return}}
  if(HW&&CRATES.length){const B=CRATES.find(q=>q.Z===cur&&q.g.visible),wi=own.find(i=>!WS[i].free&&(i<4||i>6)&&WS[i].reserve<WS[i].magMax);if(B&&wi!==undefined&&amt>=B.ammo){goal={k:'crate',B,wi,x:B.x,z:B.z,r:2};return}}
  if(HW&&cur===ZL[1]){const s=Z2.sig('rootbow');if(s&&s.st==='ready'&&!own.includes(12)){const k=navFree(s.x,s.z);goal={k:'sig',s,x:NAV.x0+((k%NAV.w)+.5)*.8,z:NAV.z0+(Math.floor(k/NAV.w)+.5)*.8,r:.9};return}}
  if(Z2.in){const front=(q,m)=>{const f=z2w(q.b.f.x,-q.b.f.z),o=z2w(0,0);return{x:q.x+(f.x-o.x)*m,z:q.z+(f.z-o.z)*m}};
   const hs=Z2.sig('hosp');if(hs.st!=='locked'){const hurtN=S.hp<S.hpMax*.62&&amt>=MED.healC,wd=!MED.wind&&S.hp>=S.hpMax-1&&amt>=MED.windP();if(hurtN||wd){const c=front(hs,1.1);goal={k:'med',s:hs,x:c.x,z:c.z,r:.7};return}}
   if(RFX.held.length<4&&S.round>4)for(const E of EGGS)if(E.it.z2&&E.st==='ready'&&(E.it.sd||0)>=.999&&!RFX.has(E.id)&&amt>=E.def.cost&&S.hp>90){goal={k:'egg',E,x:E.cx,z:E.cz,r:3};return}
   const iw=own.filter(i=>i>0&&i!==11&&wOK(i)&&infL(i)<(INF.max||3))[0];if(iw!==undefined&&(Z2.bonus||amt>1250)&&amt>=300){const q=INF.sites?INF.sites[0]:INF;goal={k:'inf',iw,x:q.x,z:q.z,r:3.1};return}}
  if(cur.id==='carnival'&&INF.sites&&Z4.tent.s>=.6){const iw=own.filter(i=>i>0&&infL(i)<3)[0],q=INF.sites[1];if(iw!==undefined&&amt>=500&&(Z4.gateOpen||amt>1300)){goal={k:'inf',iw,x:q.x,z:q.z,r:3.1};return}}
  if(cur===ZN&&A.box&&amt>=BOXC.cost+50&&BX.st==='idle'&&S.round>=3){goal={k:'box',x:BOXC.x,z:BOXC.z,r:2.2};return}
  if(cur===ZN&&(S.hp<120||RFX.held.length<1))for(const E of EGGS)if(!E.it.z2&&E.st==='ready'&&(E.it.sd||0)>=.999&&!RFX.has(E.id)&&amt>=E.def.cost&&E.id!=='eyes'){goal={k:'egg',E,x:E.cx,z:E.cz,r:3};return}
  if(amt>=60){let b=null,bd=1e9;for(const h of hall){if(h.hr>=.9999&&h.rd<=0)continue;const l=h.lamp,d=Math.hypot(l.x-P.x,l.z-P.z)-(h.hr>0?14*h.hr:0)-(h.lock?20:0);if(d<bd){bd=d;b=l}}if(b){goal={k:'pour',l:b,x:b.x,z:b.z,r:2.6};return}}
  if(cur!==tz){const e=ENT[tz.id]||tz.ent,w=tz===ZN?{x:0,z:6}:z2w(...e);goal={k:'go',x:w.x,z:w.z,r:3};return}
  let far=null;for(const z of ZS)if(!z.dead&&!z.gone&&(!far||dist(z)<dist(far)))far=z;if(far&&dist(far)>16){goal={k:'hunt',x:far.x,z:far.z,r:9};return}const w4=[[-3,4],[4,5],[-5,-5],[0,-7]][Math.floor(T/3)%4],ct={strip:[0,41],grave:[-22,92],carnival:[-58,36]}[cur.id]||cur.ctr,c=cur!==ZN?z2w(ct[0]+w4[0],ct[1]+w4[1]*.4):{x:w4[0],z:w4[1]};goal={k:'idle',x:c.x,z:c.z,r:1}};
 const N=Math.round((A.min||30)*60/dt);let i=0;
 for(;i<N&&FIN.st!=='credits'&&(!S.dead||FIN.st==='fight'&&(L.tries=(L.tries||1)+1)<=(A.tries||4)&&(L.bd=(L.bd||[]),L.bd.push(FIN.why||'hp'),bossRetry(),true));i++){T=i*dt;src='?';const hpb=S.hp;
  if(RND.phase==='active'&&!rs)newRound();if(RND.phase==='clear'&&rs)endRound();
  // ---- perceive
  const zs=[];for(const z of ZS)if(!z.dead&&!z.gone){z._d=dist(z);const a=Math.atan2(-(z.x-cam.position.x),-(z.z-cam.position.z))-P.yaw;if(Math.cos(a)>Math.cos(SK.fov)||z._d<SK.ear)z._sn=T;if(T-(z._sn===undefined?-9:z._sn)<SK.mem)zs.push(z)}zs.sort((a,b)=>a._d-b._d);
  const ground=zs.filter(z=>!z.fl),near=ground.length?ground[0]._d:99,c6=ground.filter(z=>z._d<6).length;
  // ---- target with reaction delay
  for(const z of ZS)if(!z._sh&&!z.dead&&z.m.hp&&!z.mh&&z._h0!==undefined&&z.m.hp.torso<z._h0-.5)z._sh=1;else if(z._h0===undefined&&!z.fl)z._h0=z.m.hp.torso;
  tT-=dt;if(!tgt||tgt.dead||tgt.gone||tT<=0){let b=null,bs=1e9;for(const z of zs){if(z.sp&&z.sp.k==='pipe')continue;if(z._d>34)break;const los=!segHitsWall(cam.position.x,cam.position.y,cam.position.z,z.x,z.hbY||z.cy||1,z.z);if(!los)continue;const s=z._d*(z.run?.7:1)*(z.fl?1.25:1)*(z.pt?1.5:1);if(s<bs){bs=s;b=z}}if(b!==tgt){tgt=b;fT=SK.react;tgt&&(tgt._h=Math.random()<SK.head)}tT=.3}
  if(FIN.st==='fight'&&(!tgt||tgt.eyeT||near>5.5)){let b=null,bs=1e9;for(const q of TG.l){if(!q.on())continue;const a=Math.atan2(-(q.p.x-P.x),-(q.p.z-P.z))-P.yaw,sc=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))*8+Math.hypot(q.p.x-P.x,q.p.z-P.z)*.5-(tgt&&tgt.eyeT===q?6:0);if(sc<bs){bs=sc;b=q}}if(b){if(!tgt||tgt.eyeT!==b){tgt={eyeT:b,x:b.p.x,z:b.p.z,hbY:b.p.y,dead:false};fT=SK.react}tgt._d=Math.hypot(b.p.x-P.x,b.p.z-P.z);tT=.3}else if(tgt&&tgt.eyeT)tgt=null}else if(tgt&&tgt.eyeT){tgt=null;tT=0}
  // ---- aim
  const s=Math.exp(-dt/.35),q=Math.sqrt(1-s*s);nx=nx*s+G()*q*SK.sig*.01745;ny=ny*s+G()*q*SK.sig*.01745*.7;let aimed=false;
  if(tgt){const ty=tgt.eyeT?tgt.hbY:tgt.pt?2.2:tgt.fl?(tgt.cy||2.5):tgt.vk==='rooted'?1.28:tgt._h?1.5:1.1,dx=tgt.x-cam.position.x,dz=tgt.z-cam.position.z,h=Math.hypot(dx,dz)||1;const yw=Math.atan2(-dx,-dz)+nx;let dy=Math.atan2(Math.sin(yw-P.yaw),Math.cos(yw-P.yaw));const st=Math.max(-SK.turn*dt,Math.min(SK.turn*dt,dy));P.yaw+=st;const tp=((ty-cam.position.y)*23.5/h+.85)/20+Math.tan(ny);P.pitch+=Math.max(-4*dt,Math.min(4*dt,Math.atan(tp)-P.kick*.8-P.pitch));aimed=Math.abs(dy)<.035+.25/h}
  else if(goal){const yw=Math.atan2(-(goal.x-P.x),-(goal.z-P.z));let dy=Math.atan2(Math.sin(yw-P.yaw),Math.cos(yw-P.yaw));P.yaw+=Math.max(-SK.turn*.5*dt,Math.min(SK.turn*.5*dt,dy))}
  // ---- weapon + fire
  let bw=0;for(const w of PREF)if(S.ownL.includes(w)&&wOK(w)){if(w===8&&near<8)continue;bw=w;break}if(tgt&&tgt._d>16&&bw!==0&&(bw===2||bw===3||bw===10)&&wOK(0))bw=0;if(S.w!==bw&&S.reloadT<=0&&!(goal&&goal.k==='inf'&&goal.r&&Math.hypot(goal.x-P.x,goal.z-P.z)<goal.r&&near>5))switchW(S.ownL.indexOf(bw));
  fT-=dt;const W=curW();mouseDown=false;const rng=tgt&&tgt.eyeT?40:W.pellets>1?11:W.id==="sniper"?34:W.proj?14:17,dry=!S.ownL.some(i=>!WS[i].free&&wOK(i))&&!HW;if(tgt&&W.mag>0)L._hp0=0;
  if(tgt&&aimed&&fT<=0&&tgt._d<rng&&W.mag>0&&S.reloadT<=0){if(W.id==="rootbow"&&typeof BOW!=="undefined"&&BLZ.on){if(!BOW.st){if(RND.cd<=0){wantFire=true;mouseDown=true;L.shots++;BOW.bt=tgt._d<4?.2:1}}else mouseDown=BOW.p<BOW.bt}else if(W.auto)mouseDown=true;else if(RND.cd<=0&&(rT-=dt)<=0){wantFire=true;L.shots++;rT=.05+Math.random()*.1}}
  if(!W.free&&W.mag<W.magMax*.35&&near>7&&S.reloadT<=0&&W.reserve>0)startReload();
  if(near<2.7&&P.mCd<=0&&ground[0]&&Math.cos(Math.atan2(-(ground[0].x-P.x),-(ground[0].z-P.z))-P.yaw)>.6&&Math.random()<dt/(SK.react*.6)){meleeAttack();L.melee=(L.melee||0)+1}
  if(!BLZ.on&&OC.t<=0&&OC.cdT<=0&&CB.amt>=OC.price()+(Z2.bonus?0:700)&&(c6>=4||(near<9&&ZS.some(z=>z.pt&&!z.dead&&z._d<14))||zs.length>=8&&Z2.bonus)&&Math.random()<dt*2){sink='overcharge';ocTry()}
  // ---- move
  gT-=dt;if(gT<=0||!goal){gT=SK.plan;plan()}
  for(const kk of['w','a','s','d','shift',' ','e','c'])keys[kk]=false;
  let mv=null,busy=false;const atGoal=goal&&Math.hypot(goal.x-P.x,goal.z-P.z)<goal.r;
  const g0=ground[0],lowAmmo=dry||((bw===0&&W.mag+W.reserve<26)||bw===11&&near<4),wantM=g0&&(!g0.pt||dry)&&near<(dry?60:lowAmmo?9:3.6)&&(lowAmmo||S.reloadT>0||W.mag===0||(g0._m===undefined?(g0._m=Math.random()<SK.melee*.6):g0._m));
  const cap=S.hp>110?5:S.hp>60?3:1,brawl=wantM&&c6<=cap;const danger=!brawl&&(near<SK.kite||c6>=3||(S.hp<70&&near<6));
  if(danger){kt-=dt;if(kt<=0||!kd){kt=SK.kdt;let bs=-1e9;for(let a=0;a<16;a++){const ax=Math.cos(a/16*6.283),az=Math.sin(a/16*6.283);let sc=0;const px=P.x+ax*3,pz=P.z+az*3;if(!navLOS(P.x,P.z,px,pz)||navI(px,pz)<0||!NAV.free[navI(px,pz)])sc-=9;const p2=navI(P.x+ax*6.5,P.z+az*6.5);if(p2<0||!NAV.free[p2])sc-=2.2;for(const z of ground){if(z._d>12)break;const d=Math.hypot(z.x-px,z.z-pz),m=Math.hypot(z.x-(P.x+ax*1.4),z.z-(P.z+az*1.4));sc-=5/(d*d+.4)+7/(m*m+.3)}if(goal){const gd=Math.hypot(goal.x-P.x,goal.z-P.z)||1;sc+=.35*((goal.x-P.x)*ax+(goal.z-P.z)*az)/gd}if(kd)sc+=.5*(kd.x*ax+kd.z*az);if(sc>bs){bs=sc;kd={x:ax,z:az}}}if(A.dbg)0;kd=Object.assign({},kd)}mv=kd;keys.shift=true;
   if(near<1.7&&M.dcd<=0&&Math.random()<SK.dash*.2)dashReq('dtap')}
  else if(brawl){kd=null;tgt=g0;const ready=P.mCd<=.12;if(near>(ready?2.45:3))mv=pathDir(g0.x,g0.z);else if(near<(ready?1.9:2.7)){const q={x:(P.x-g0.x)/near,z:(P.z-g0.z)/near},k=navI(P.x+q.x*2,P.z+q.z*2);mv=k>=0&&NAV.free[k]?q:{x:-q.z,z:q.x}}keys.shift=near>4||near<2}
  else{kd=null;if(goal){
   if(atGoal){busy=true;
    if(goal.k==='ink'){keys.e=true;if(goal.s.done){gT=0;keys.e=false}else{L.hold=(L.hold||0)+dt}}
    else if(goal.k==='tun'){if(FIN.near&&!FIN.fd){sink='tunnel';wallInteract();L.tunT=+(T/60).toFixed(1)}}
    else if(goal.k==='boss'){}
    else if(goal.k==='pour'||goal.k==='egg'){sink=goal.k;if(goal.k==='egg')ZN.eBlock=false;keys.e=CB.amt>1;if(goal.k==='pour'&&goal.l.house.hr>=.9999&&goal.l.house.rd<=0||CB.amt<=1||goal.k==='egg'&&goal.E.st!=='ready')gT=0}
    else if(goal.k==='crate'){sink='ammo';S.w=goal.wi;S.wi=S.ownL.indexOf(goal.wi);if(crateNear()===goal.B)wallInteract();else mv=pathDir(goal.x,goal.z);gT=0}
    else if(goal.k==='wall'){sink='wall';const n0=S.ownL.length,a0=CB.amt;if(wallNear()===goal.B){wallInteract();if(CB.amt<a0)L.buys.push([WNAMES[goal.B.w],Math.round(a0-CB.amt),S.round])}else{const d=pathDir(goal.x,goal.z);mv=d}gT=0}
    else if(goal.k==='stock'){sink='ammo';S.w=goal.wi;if(Z2.near===Z2.sig('stock')){sigInteract()}gT=0}
    else if(goal.k==='med'){sink=S.hp<S.hpMax-1?'heal':'wind';if(Z2.near===goal.s){const h0=S.hp;sigInteract();if(S.hp>h0)L.heals=(L.heals||0)+1}else mv=pathDir(goal.s.x,goal.s.z);gT=.15}
    else if(goal.k==='inf'){sink='infuse';if(S.w!==goal.iw)switchW(S.ownL.indexOf(goal.iw));keys.e=CB.amt>1&&S.w===goal.iw;if(CB.amt<=1||infL(goal.iw)>=(INF.max||3))gT=0}
    else if(goal.k==='sig'){if(Z2.near===goal.s)sigInteract();else mv=pathDir(goal.s.x,goal.s.z);gT=.1}
    else if(goal.k==='box'){sink='box';if(BX.st==='idle'&&boxT<=0&&CB.amt>=BOXC.cost){boxInteract();boxT=1;L.buys.push(['box',950,S.round])}else if(BX.st==='offer'&&BX.t>.6){const it=BX.item;if(it>=4&&it<=6)L.buys.push(['got '+WNAMES[it]+' (declined)',0,S.round]);else{boxInteract();L.buys.push(['got '+WNAMES[it],0,S.round])}if(it>=4&&it<=6)BX.t=99;boxT=0;gT=0}else if(BX.st==='closing')boxT=0}
   }else{mv=pathDir(goal.x,goal.z);keys.shift=near>5}}
   // pick up nearby motes on the way
   if(!busy||goal.k==='idle'){let b=null,bd=12;if(CB.amt<CB.cap-40)for(const m of MM.d){if(!m.on||m.st!==1||!NAV.free[navI(m.x,m.z)])continue;const d=Math.hypot(m.x-P.x,m.z-P.z);if(d<bd&&d>1&&navLOS(P.x,P.z,m.x,m.z)){bd=d;b=m}}if(b)mv={x:(b.x-P.x)/bd,z:(b.z-P.z)/bd};}
  }
  if(FIN.st==='fight'){const B=BOS.br,ex=P.x-AR.x,ez=P.z-AR.z;if((B.k||B.w)&&(B.mode?ez<2:ez>-3)){mv={x:-Math.sign(ex)*(Math.abs(ex)>3?.5:0),z:B.mode?1:-1};keys.shift=true}
   else if(Math.hypot(ex,ez)>11){mv={x:-ex/12,z:-ez/12};keys.shift=true}
   if(PSY.st===2&&PSY.t<.1)PSY._e=Math.random()<SK.dodge;if(PSY._e&&(PSY.st===3||PSY.st===2&&PSY.t>.5)){const bx=PSY.end.x-PSY.o.x,bz=PSY.end.z-PSY.o.z,bl=Math.hypot(bx,bz)||1;let g=((P.x-PSY.end.x)*bz-(P.z-PSY.end.z)*bx)>=0?1:-1;if(Math.hypot(ex+bz/bl*g*3,ez-bx/bl*g*3)>13)g=-g;mv={x:bz/bl*g,z:-bx/bl*g};keys.shift=true}
   for(const s of BOS.slams)if(s.st===1){if(s.t<.1)s._e=Math.random()<SK.dodge;if(!s._e)continue;const qx=ex-s.x,qz=ez-s.z,lat=qx*Math.cos(s.a)-qz*Math.sin(s.a);if(Math.abs(lat)<2.3&&s.t>.35){const g=(lat>=0?1:-1)*((Math.hypot(ex+Math.cos(s.a)*lat,ez-Math.sin(s.a)*lat)>12)?-1:1);mv={x:Math.cos(s.a)*g,z:-Math.sin(s.a)*g};keys.shift=true;if(s.t>1.15)keys[' ']=true}}}
  if(mv){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),f=mv.x*fx+mv.z*fz,r=mv.x*rx+mv.z*rz;if(f>.38)keys.w=true;if(f<-.38)keys.s=true;if(r>.38)keys.d=true;if(r<-.38)keys.a=true}
  for(const bo of BOLTS){if(bo._j===undefined){const d=Math.hypot(bo.g.position.x-P.x,bo.g.position.z-P.z);if(d<5.2){bo._j=Math.random()<SK.dodge;if(bo._j)keys[' ']=true}}}
  {const pt=ZS.find(z=>z.pt&&!z.dead&&!z.gone&&z._d<7.5);if(pt&&(pt.st==='wind'||pt.st==='smack')){if(pt._e===undefined)pt._e=Math.random()<SK.dodge;if(pt._e){const d=pt._d||1,ax=(P.x-pt.x)/d,az=(P.z-pt.z)/d;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),f=ax*fx+az*fz,r=ax*Math.cos(P.yaw)-az*Math.sin(P.yaw);keys.w=f>.38;keys.s=f<-.38;keys.d=r>.38;keys.a=r<-.38;keys.shift=true;if(M.dcd<=0&&pt.stT>.45)dashReq('dtap')}}else if(pt)pt._e=undefined}
  if(A.trace&&i%(30*A.trace)===0)(L.tr=L.tr||[]).push([Math.round(T),S.round,RND.phase,RND.spawned,S.zTotal,RAID.tgt&&(RAID.tgt.nm||RAID.tgt.kind+RAID.tgt.i),ZS.filter(z=>z.pt&&!z.dead).map(z=>z.st+':'+z.raidCd.toFixed(1)+':'+z.chCd.toFixed(1)+':'+(z.rwT||0).toFixed(1)).join(),S.zLeft,S.w,curW().mag,curW().reserve,Math.round(CB.amt),goal&&goal.k,[+P.x.toFixed(1),+P.z.toFixed(1)],ZS.filter(z=>!z.dead&&!z.gone).map(z=>[+z.x.toFixed(1),+z.z.toFixed(1),z.sp&&z.sp.k||'',z.m.mode,+z.m.moveMul.toFixed(2),z.fl?'fl':''].join(' '))]);const k0=S.kills,mc0=P.mCd;STEP(1);if(S.kills>k0){const w=P.mCd>MEL.cd-.12?'melee':curW().id;L.kw=L.kw||{};L.kw[w]=(L.kw[w]||0)+S.kills-k0}if(S.hitT>.11&&!L._ht)L.hits=(L.hits||0)+1;L._ht=S.hitT>.11;
  // ---- log
  if(Z5.st.some(q=>q.done)&&!L.ink1)L.ink1=[+(T/60).toFixed(1),S.round];if(Z5.done&&!L.ink5)L.ink5=[+(T/60).toFixed(1),S.round];if(FIN.st==='fight'){L.ft=(L.ft||0)+dt;L.eyes=BOS.eyes.filter(e=>!e.dead).length;L.mouth=BOS.hp|0;L.drop=FIN.drop||0;L.psy=[PSY.casts,PSY.hits];L.chk=BOS.shell.pa.filter(p=>p.n&&p.hp<=0).length+BOS.tent.reduce((a,T)=>a+T.hp.filter(v=>v<=0).length,0);if(!L.f1)L.f1=[+(T/60).toFixed(1),S.round]}L.lost=Math.max(L.lost||0,ZN.houses.filter(h=>h.rd>.3).length);if(L.h7&&ZN.houses.some(h=>h.sd>.99&&h.s<.6))L.below=1;L.h7=1;
  if(RND.phase==='active'){L.act=(L.act||0)+dt;if(dry)L.dry=(L.dry||0)+dt;if(HW&&!S.ownL.some(i=>!WS[i].free&&wOK(i)))L.sl=(L.sl||0)+dt;if(S.hp<60)L.low=(L.low||0)+dt;if(CB.amt>=CB.cap-1)L.full=(L.full||0)+dt}

  if(S.hp<hpb-.01){const k=src==='?'?'other':src;L.dmg[k]=(L.dmg[k]||0)+(hpb-S.hp);L.last=k}else if(S.hp>hpb&&S.hp-hpb<1)L.regen+=S.hp-hpb;L.minHp=Math.min(L.minHp,S.hp);
  if(mv&&!(M.vt>0)){stT+=dt;if(stT>1.6){const d=Math.hypot(P.x-lastP[0],P.z-lastP[1]);if(d<.5&&EVT.pMul>.8)L.stuckP.push([+P.x.toFixed(1),+P.z.toFixed(1),danger?'kite':goal&&goal.k,Z2.in?2:1]);lastP=[P.x,P.z];stT=0}}else{stT=0;lastP=[P.x,P.z]}
  if(i%90===0)for(const z of ZS){if(z.dead||z.gone||z.fl||z.gt>0||z.wind>0)continue;if(z.sp&&z.sp.k)continue;const mvd=z._lx!==undefined?Math.hypot(z.x-z._lx,z.z-z._lz):9;if(mvd<.35&&dist(z)>3.2&&!z.pt&&!z.fl&&!(z.beam>0)&&z._lt>T-3.1&&z.m.moveMul>.15){L.stuckZ.push([+z.x.toFixed(1),+z.z.toFixed(1),z.vk||'z',Z2.in?2:1,!!z.nL,z.nx===undefined?0:1,+(z.base).toFixed(2),+(z.well||0).toFixed(1)])}z._lx=z.x;z._lz=z.z;z._lt=T}
  const h1=housesRestored(),h2=z2Count();if(h1+h2>L.houses.length)L.houses.push([+(T/60).toFixed(1),S.round,h1,h2]);
  if(CDS.gateOpen&&!L.gate1)L.gate1=[+(T/60).toFixed(1),S.round];if(Z2.gateOpen&&!L.gate2)L.gate2=[+(T/60).toFixed(1),S.round];if(typeof Z3!=='undefined'){if(Z3.gateOpen&&!L.gate3)L.gate3=[+(T/60).toFixed(1),S.round];if(Z4.gateOpen&&!L.gate4)L.gate4=[+(T/60).toFixed(1),S.round];L.eff=ZL.map(z=>+z.prog.toFixed(2))}if(CDS.bonus&&!L.all7)L.all7=[+(T/60).toFixed(1),S.round];if(Z2.bonus&&!L.all4)L.all4=[+(T/60).toFixed(1),S.round];
  if(RAID.active&&!L._ra)L.raids++;L._ra=RAID.active;
 }
 L.fin=FIN.st;L.zz=ZS.filter(z=>!z.dead&&!z.gone).map(z=>[z.type,z.x,z.z,z.spk,z.sp?[z.sp.k,z.sp.O&&z.sp.O.n,z.sp.z,z.sp.vy,z.sp.dy,z.sp.fl,z.sp.u,z.sp.sp,z.sp.D&&BHD.indexOf(z.sp.D)]:0,z.m.mode,z.kx,z.kz]);L.stn=Z5.st.filter(q=>q.done).length;L.sg=Object.assign({},SGX.used);L.win=FIN.st==='credits'?+(T/60).toFixed(1):0;L.end=ZS.filter(z=>!z.dead&&!z.gone&&isFinite(z.x)&&isFinite(z.z)).map(z=>[z.pt?'painter:'+z.st:z.fl?'floater':z.vk||'z',+z.x.toFixed(1),+z.z.toFixed(1),+(z.hy||0).toFixed(1),z.sp&&z.sp.k||0,z.m.hp.torso|0,+(z._d||0).toFixed(1)]);L.g=goal&&goal.k;L.zl=[S.zLeft,S.zTotal,RND.spawned,RND.phase];L.w=[S.w,curW().mag,curW().reserve];L.wind=MED.used||0;L.oc=OC.n;L.inf=Object.fromEntries(Object.entries(INF.lvl).map(([k,v])=>[WS[k].id,v]));L.dead=S.dead;L.t=+(T/60).toFixed(1);L.round=S.round;L.kills=S.kills;L.pos=[+P.x.toFixed(0),+P.z.toFixed(0),zCur().id];L.amt=Math.round(CB.amt);L.gems=GEMW.hits;L.recycled=Z2.recycled||0;L.earn=Math.round(L.earn);L.overcap=Math.round(L.overcap);L.regen=Math.round(L.regen);for(const k in L.dmg)L.dmg[k]=Math.round(L.dmg[k]);for(const k in L.spend)L.spend[k]=Math.round(L.spend[k]);L.disp=window.__t('[DIS.gave,DIS.uses,DIS.bitN,SEN.kills,SEN.uses,Math.round(DIS.healed),OVC.uses]');endRound();return L}
