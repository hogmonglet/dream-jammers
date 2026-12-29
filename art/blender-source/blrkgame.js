// ================= ROCK BOTTOM: a ball glove on a stick. One throw flings the whole handful; the free hand drops in the next =================
const RKX={i:17,n:5,sp:21,g:17,pend:0,R:[],max:30,B:[],bm:3,hits:0,cd:0,sd:0};
if(BLZ.on){WEAPONS.push({id:'rock',name:'ROCK BOTTOM',magMax:1,reserveMax:40,mag:1,reserve:24,rate:.30,reload:.95,dmg:16,auto:true,pellets:1,spread:.004,kick:.05,push:0,shake:.24,knock:1.6,proj:{sp:21,g:17,r:.1}});
WNAMES.push('ROCK BOTTOM');W_INIT.push({mag:1,reserve:24});WI.rock=17;POOLIDX.push(17);ADS.spread.rock=.5;RECOIL.weapon.rock=Object.assign({},RECOIL.weapon.shotgun);VERB.rock='BOULDER';
Object.assign(SFXG,{rock:2.0,rk_ball:1.7,rk_drop:1.6,rk_hit:1.5,rk_gnd:1.1,rk_boul:1.8,rk_pull:1.3,rk_latch:1.4});
Object.defineProperty(WS[17],'name',{configurable:true,enumerable:true,get:()=>infL(17)?'LANDSLIDE':'ROCK BOTTOM'});
SFX.rock=t=>{const p=R_(.94,1.07);nz('weapons',t,.13,'bandpass',500*p,1900,1.3,.55);tn('weapons',t,.10,'triangle',150*p,330,.4);tn('weapons',t,.05,'square',95*p,60,.18)};
SFX.rk_ball=t=>{const p=R_(.95,1.05);tn('weapons',t,.11,'sine',300*p,120,.8);nz('weapons',t,.03,'bandpass',900,600,2,.5);tn('weapons',t+.01,.22,'triangle',118*p,92,.3)};
SFX.rk_pull=t=>{for(let i=0;i<6;i++){nz('weapons',t+i*.042,.022,'bandpass',620+i*120,420+i*90,7,.42);tn('weapons',t+i*.042,.03,'triangle',150+i*22,120+i*20,.14)}};
SFX.rk_latch=t=>{nz('weapons',t,.03,'bandpass',1700,1000,5,.6);tn('weapons',t,.06,'triangle',260,130,.4)};
SFX.rk_drop=t=>{nz('weapons',t,.09,'lowpass',700,240,.8,.6);for(let i=0;i<4;i++){const u=t+.01+i*.026+Math.random()*.012,f=900+Math.random()*700;tn('weapons',u,.035,'sine',f,f*.8,.32);nz('weapons',u,.016,'bandpass',f*2,f*1.5,5,.4)}};
SFX.rk_hit=t=>{const f=R_(420,640);tn('weapons',t,.06,'sine',f,f*.45,.6);nz('weapons',t,.05,'bandpass',1500,600,1.6,.55);nz('weapons',t+.01,.10,'lowpass',500,160,.8,.5)};
SFX.rk_gnd=t=>{const f=R_(1000,1900);tn('weapons',t,.03,'sine',f,f*.75,.3);nz('weapons',t,.018,'bandpass',f*1.7,f,6,.45)};
SFX.rk_boul=t=>{tn('weapons',t,.30,'sine',105,38,.9);nz('weapons',t,.22,'lowpass',420,110,.8,.7,true);nz('weapons',t,.03,'bandpass',900,500,3,.4)};
{const mk=(C,sx,sy,sz,k)=>{const g=new THREE.IcosahedronGeometry(1,3),P=g.attributes.position,c=C.map(h=>new THREE.Color(h)),L=new THREE.Vector3(-.4,.8,.35).normalize(),n=new THREE.Vector3(),v=new THREE.Vector3(),col=[];for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const w=1+.07*Math.sin(v.x*2.6+k)*Math.cos(v.y*2.2+k*2)+.05*Math.sin(v.z*3.1+k*3);P.setXYZ(i,v.x*sx*w,v.y*sy*w,v.z*sz*w)}g.computeVertexNormals();for(let i=0;i<P.count;i+=3){n.set(0,0,0);for(let j=0;j<3;j++)n.add(v.fromBufferAttribute(P,i+j));n.normalize();const d=n.dot(L),q=c[d>.86?2:d<-.30?1:0];for(let j=0;j<3;j++)col.push(q.r,q.g,q.b)}{const N=g.attributes.normal;for(let i=0;i<P.count;i++){n.fromBufferAttribute(P,i);n.set(n.x/sx/sx,n.y/sy/sy,n.z/sz/sz).normalize();N.setXYZ(i,n.x,n.y,n.z)}}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return g};
 RKX.geo=[mk([0x8296b8,0x4f5b84,0xaabfd9],1.12,.74,.96,1),mk([0xb9a48e,0x7c6470,0xdccdb2],.94,.72,1.12,2.3),mk([0x6f6a92,0x443f68,0x8f8ab4],1.14,.78,.92,4.1)];
 const m=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x1c2030});RKX.im=RKX.geo.map(g=>{const q=new THREE.InstancedMesh(g,m,RKX.max/3+1);q.frustumCulled=false;q.count=0;scene.add(q);return q});CHM[17]&&(CHM[17].rock.big.geometry=RKX.geo[0])}}
const _ra=new THREE.Vector3(),_rd=new THREE.Vector3(),_rv=new THREE.Vector3(),_rq=new THREE.Quaternion(),_rm=new THREE.Matrix4(),_rs=new THREE.Vector3(),_rx=new THREE.Vector3();
// aim so the middle of the handful comes down on whatever the crosshair is on
function rkVel(from,to,sp,g,sl){const d=_rv.copy(to).sub(from),ds=d.length();d.multiplyScalar(sp/ds);d.y+=g*Math.min(ds,26)/sp*.5;return d.clone()}
function rkThrow(W,mz,tg){if(!RKX.go){RKX.tg=tg;return}tg=RKX.tg||tg;const L=infL(17),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),dmg=W.dmg*wDmg(),ad=1-.45*ADSS.v;
 const add=(o)=>{const small=RKX.R.filter(q=>!q.b);if(!o.b&&small.length>=RKX.max){const k=RKX.R.indexOf(small.find(q=>q.rest)||small[0]);RKX.R.splice(k,1)}RKX.R.push(Object.assign({x:mz.x,y:mz.y,z:mz.z,t:0,q:new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random()*6,Math.random()*6,0)),ax:new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),w:7+Math.random()*9,hs:new Set(),bn:0,rest:0,dmg,W,L},o))};
 for(let i=0;i<RKX.n;i++){const v=rkVel(mz,tg,RKX.sp*(i?.95+.10*Math.random():1),RKX.g),a=i*2.4+Math.random()*.7,s=i?(.35+.75*Math.random())*ad:0;v.x+=rx*Math.cos(a)*s;v.z+=rz*Math.cos(a)*s;v.y+=Math.sin(a)*s*.8;
  add({x:mz.x+rx*Math.cos(a)*.09,y:mz.y+Math.sin(a)*.07,z:mz.z+rz*Math.cos(a)*.09,vx:v.x,vy:v.y,vz:v.z,k:RKX.k=((RKX.k||0)+1)%3,r:.085+.035*Math.random(),b:0})}
 if(L){const v=rkVel(mz,tg,RKX.sp*.86,RKX.g);add({vx:v.x,vy:v.y,vz:v.z,k:0,r:.24+.04*L,b:1,dmg:dmg*3,w:6});const o=RKX.R[RKX.R.length-1];o.im=new THREE.Mesh(RKX.geo[0],RKX.im[0].material);scene.add(o.im)}}
function rkHit(o,zo,h,sp){const W=o.W,f=o.b?1:o.bn?.45:o.hs.size?.6:1,n=o.b?5:4,hits=[];S.hitT=.12;if(h.object&&h.object.userData.gem)gemHit(zo,h);
 // one rock lands like a tight clump of pellets, so it knocks out a real bite
 for(let i=0;i<n;i++)hits.push(Object.assign({},h,{point:h.point.clone(),distance:4.5,weapon:o.b?'supershotgun':'shotgun',kind:'pellet'}));
 const r=zo.m.blast(hits,o.dmg*f/n);RKX.hits++;infHit(zo,W,h.point);sfx('rk_hit',0,0,.03);if(o.b)sfx('rk_boul',0,0,.12);if(r){let c=0;for(const q of r.carves||[])c+=q.chunks;if(r.killed&&h.part==='head')sfx('pop');else if(c)sfx('chunk',c,0,.05);else sfx('grunt',.8,0,.1)}knock(zo,h.dir,o.b?5:W.knock*f);
 for(let i=0;i<5;i++)ppEmit(h.point.x,h.point.y,h.point.z,(Math.random()-.5)*3-h.dir.x*1.4,.8+Math.random()*2,(Math.random()-.5)*3-h.dir.z*1.4,.72,.74,.82,.3)}
function rkWall(o,x,y,z){if(!segHitsWall(o.x,o.y,o.z,x,y,z))return false;const hx=segHitsWall(o.x,o.y,o.z,x,o.y,o.z),hz=segHitsWall(o.x,o.y,o.z,o.x,o.y,z),e=o.b?.25:.38;if(hx||!hz)o.vx*=-e;if(hz||!hx)o.vz*=-e;o.bn++;if(o.b)sfx('rk_boul',0,0,.12);else sfx('rk_gnd',0,0,.03);return true}
function rkStep(o,dt){o.t+=dt;if(o.rest){o.rest+=dt;return o.rest<(o.b?.9:2.6)}
 o.vy-=RKX.g*dt;const nx=o.x+o.vx*dt,ny=o.y+o.vy*dt,nz_=o.z+o.vz*dt,sp=Math.hypot(o.vx,o.vy,o.vz),len=sp*dt;_ra.set(o.x,o.y,o.z);_rd.set(o.vx,o.vy,o.vz).multiplyScalar(1/(sp||1));
 if(sp>(o.b?1.6:4.5)){if(TG.l.length&&!o.tg&&tgtRay(_ra,_rd,o.dmg*(o.bn?.45:1),len+.2)){o.tg=1;sfx('rk_hit',0,0,.03);if(!o.b){o.vx*=-.25;o.vz*=-.25;o.vy=2}}
  let best=null,bz=null;const off=o.b?[0,-.7,.7]:[0];for(const s of off){rc.set(s?_rx.set(_ra.x-_rd.z*s*o.r,_ra.y,_ra.z+_rd.x*s*o.r):_ra,_rd);for(const zo of ZS){if(zo.dead||zo.gone||o.hs.has(zo))continue;const cx=zo.x-o.x,cy=(zo.hbY||zo.cy||1)-o.y,cz=zo.z-o.z,al=clamp(cx*_rd.x+cy*_rd.y+cz*_rd.z,0,len),R=(zo.hbR||1.5)+o.r;if(Math.hypot(cx-_rd.x*al,cy-_rd.y*al,cz-_rd.z*al)>R)continue;zo.m.group.updateMatrixWorld(true);const h=zo.m.raycast(rc);if(h&&h.distance<=len+o.r&&(!best||h.distance<best.distance)){best=h;bz=zo}}}
  if(best){rkHit(o,bz,best,sp);o.hs.add(bz);if(o.b){o.vx*=.88;o.vz*=.88;if(o.hs.size>=4+2*o.L){o.rest=.01;return true}}else{o.x=best.point.x-_rd.x*(o.r+.02);o.y=best.point.y-_rd.y*(o.r+.02);o.z=best.point.z-_rd.z*(o.r+.02);const a=(Math.random()-.5)*2.4,c=Math.cos(a),s=Math.sin(a),e=-.20-.12*Math.random(),x=o.vx;o.vx=(x*c-o.vz*s)*e;o.vz=(x*s+o.vz*c)*e;o.vy=1.6+Math.random()*1.8;o.w*=1.4;return true}}}
 if(rkWall(o,nx,ny,nz_))return o.t<5;
 o.x=nx;o.y=ny;o.z=nz_;const g=tH(nx,nz_)+o.r*.72;
 if(o.y<g){o.y=g;const im=-o.vy;if(im>1.1){o.bn++;if(o.b){sfx('rk_boul',0,0,.12);o.vy=im*.20;for(let i=0;i<8;i++)ppEmit(o.x,g-o.r*.5,o.z,(Math.random()-.5)*4,.6+Math.random()*1.4,(Math.random()-.5)*4,.55,.56,.68,.4)}else{o.vy=im*(.34+.14*Math.random());if(im>2)sfx('rk_gnd',0,0,.03);const a=(Math.random()-.5)*.5,x=o.vx;o.vx=(x*Math.cos(a)-o.vz*Math.sin(a))*.72;o.vz=(x*Math.sin(a)+o.vz*Math.cos(a))*.72}}else{o.vy=0;const f=Math.exp(-dt*(o.b?.75:3.2));o.vx*=f;o.vz*=f}
  const hs=Math.hypot(o.vx,o.vz);if(hs>.05){o.ax.set(o.vz/hs,0,-o.vx/hs);o.w=hs/(o.r*.9)}if(o.vy===0&&hs<(o.b?.9:.35))o.rest=.01}
 return o.t<(o.b?4.5:6)}
function rkReset(){for(const o of RKX.R)if(o.im)scene.remove(o.im);RKX.R.length=0;RKX.pend=0}
function rkUpdate(dt){if(!BLZ.on)return;if(RKX.pend>0){RKX.pend-=dt;if(RKX.pend<=0&&S.w===17&&!S.dead){RKX.go=true;prjFire(WS[17]);RKX.go=false}}
 if(S.w===17&&!S.dead&&WS[17].mag<=0&&WS[17].reserve>0&&!(S.reloadT>0)&&RND.cd<=0&&RKX.pend<=0)startReload();
 const n=Math.max(1,Math.ceil(dt/.017)),h=dt/n,c=[0,0,0];for(let i=RKX.R.length-1;i>=0;i--){const o=RKX.R[i];let ok=true;for(let k=0;k<n&&ok;k++)ok=rkStep(o,h);if(!ok){if(o.im)scene.remove(o.im);RKX.R.splice(i,1)}}
 for(const o of RKX.R){if(!o.rest)o.q.premultiply(_rq.setFromAxisAngle(o.ax,o.w*dt));const L=o.b?.9:2.6,s=o.r*(o.rest?Math.min(1,(L-o.rest)/.35):Math.min(1,.55+o.t*6));if(o.im){o.im.position.set(o.x,o.y,o.z);o.im.quaternion.copy(o.q);o.im.scale.setScalar(Math.max(.001,s))}else{const m=RKX.im[o.k];if(c[o.k]>RKX.max/3)continue;m.setMatrixAt(c[o.k]++,_rm.compose(_ra.set(o.x,o.y,o.z),o.q,_rs.setScalar(Math.max(.001,s))))}}
 for(let k=0;k<3;k++){const m=RKX.im[k];m.visible=c[k]>0;if(c[k]||m.count){m.count=c[k];m.instanceMatrix.needsUpdate=true}}}
