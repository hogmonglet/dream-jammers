(()=>{const E=window.__t;return E(`(()=>{const o={};gateLift();for(const Z of [Z2,Z3,Z4]){Z.gateOpen=true;if(Z.box)Z.box.hw=Z.box.hd=0}navBake();const c=z2w(-60,17),f=z2w(-60,18),a0=Math.atan2(f.x-c.x,f.z-c.z);
// walk a player from outside each door to the fountain, and into the seats from the ring, in small steps
const walk=(a,r0,r1)=>{const q={x:c.x+Math.sin(a0+a)*r0,z:c.z+Math.cos(a0+a)*r0};const tx=c.x+Math.sin(a0+a)*r1,tz=c.z+Math.cos(a0+a)*r1;for(let i=0;i<400;i++){const dx=tx-q.x,dz=tz-q.z,d=Math.hypot(dx,dz);if(d<.06)break;q.x+=dx/d*.05;q.z+=dz/d*.05;pushBoxes(q,200)}return +Math.hypot(q.x-c.x,q.z-c.z).toFixed(2)};
o.doorIn=[0,.15,-.15].map(a=>walk(a,13,3));o.backIn=[3.14,3.0,-3.0].map(a=>walk(a,13,3));o.intoSeats=[];for(let k=-7;k<=7;k++)for(const s of[1]){const a=k*.2+1.571*1;o.intoSeats.push(walk(a,4.2,9))}o.intoSeatsL=[];for(let k=-5;k<=5;k++)o.intoSeatsL.push(walk(-1.571+k*.2,4.2,9));
// widest clear aisle at each radius
o.aisle=[5.7,7.5,9].map(r=>{let w=0;for(let x=-4;x<=4;x+=.05){const q={x:c.x+Math.sin(a0)*r+Math.cos(a0)*x,z:c.z+Math.cos(a0)*r-Math.sin(a0)*x},p={x:q.x,z:q.z};pushBoxes(p,200);if(Math.hypot(p.x-q.x,p.z-q.z)<1e-3)w+=.05}return w.toFixed(1)});
let n=0,m=0;for(let k=0;k<40;k++){const a=k/40*6.283,i=navI(c.x+Math.sin(a)*4.5,c.z+Math.cos(a)*4.5);n++;m+=NAV.free[i]}o.ringNav=m+'/'+n;o.use=[3.1,3.3].map(r=>r<3.4);return o})()`)})()
