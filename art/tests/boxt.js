(()=>{const E=window.__t;return E(`(()=>{const o={moves:0,buys:0,stay:[],spots:{},bad:[]};CDS.gateOpen=true;Z2.gateOpen=true;Z3.gateOpen=true;navBake();const full=()=>{const a=NAV.free.slice();navBake();let d=0;for(let i=0;i<a.length;i++)if(a[i]!==NAV.free[i])d++;return d};
let t=100,n=0,last=MBX.leaves,per=0;const dt=1/30;
for(let k=0;k<260;k++){let g=0;while(BX.st!=='idle'&&g++<2000){t+=dt;boxUpdate(dt,t);if([MBX.cy,MBX.sq,MBX.y,MB.g.position.x].some(v=>!isFinite(v))){o.bad.push('nan '+BX.st);break}}if(g>=2000){o.bad.push('stuck '+BX.st);break}
 if(MBX.leaves!==last){last=MBX.leaves;o.moves++;o.stay.push(per);per=0;o.spots[MBX.spot]=(o.spots[MBX.spot]||0)+1;if(o.moves%6===0){const d=full();if(d)o.bad.push('nav '+d)}}
 if(k===120){CB.amt=950;P.x=BOXC.x+2.5;P.z=BOXC.z;boxInteract();for(let j=0;j<60;j++)boxUpdate(dt,t+=dt);arsenalReset();if(MBX.spot!==0||BX.st!=='idle'||BXO.hw<1)o.bad.push('reset');boxUpdate(dt,t);last=MBX.leaves;per=0}
 P.x=BOXC.x+2.5;P.z=BOXC.z+1;CB.amt=950;boxInteract();if(BX.st!=='cycling'){o.bad.push('no buy');break}o.buys++;per++;g=0;while(BX.st!=='offer'&&g++<999){t+=dt;boxUpdate(dt,t)}if(k%2)boxInteract();else{BX.t=99}t+=dt;boxUpdate(dt,t)}
const c={};o.stay.forEach(v=>c[v]=(c[v]||0)+1);o.stay=c;CB.amt=10;let g=0;while(BX.st!=='idle'&&g++<2000)boxUpdate(dt,t+=dt);P.x=BOXC.x+2.5;P.z=BOXC.z;boxInteract();o.deny=BX.st+MBX.deny;o.err=MBX.err;
// landing on top of somebody must push them out, not trap them
const q={x:BOXC.x+.1,z:BOXC.z+.1};for(let i=0;i<4;i++)pushBoxes(q,90);o.push=Math.hypot(q.x-BOXC.x,q.z-BOXC.z).toFixed(2);return o})()`)})()
