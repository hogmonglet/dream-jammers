const PIE={k:0,rv:0,t:0,near:0,bl:4,f:0,force:undefined};
function pieUpdate(dt,t){const b=PIE.b;if(!b||!STRIP.visible)return;const k=PIE.force!==undefined?PIE.force:(b.sd||0)*(1-Math.min(1,(b.rd||0)*1.6));PIE.k+=(k-PIE.k)*Math.min(1,dt*2.4);const q=PIE.k,U=PIE.U;U.uF.value=q>.985?9:q<.004?-1:q;U.uG.value=q*.8;U.uR.value+=((1-clamp(q*1.15,0,1))-U.uR.value)*Math.min(1,dt*2);const lit=q>.9;
 // the eyes squint now and then
 PIE.bl-=dt;if(PIE.bl<-.22)PIE.bl=2.5+Math.random()*4;const bk=PIE.bl<0?Math.sin(-PIE.bl/.22*Math.PI):0;for(const e of PIE.eyes){e.g.scale.set(1,lit?1-.72*bk:.9,1);e.g.rotation.z=e.s*(.46+(lit?.05*Math.sin(t*.9):-.10))}
 // smoke
 PIE.sm.forEach((o,i)=>{const a=((t*.16+i/6)%1);o.visible=lit;if(lit){const s=(.26+.62*a)*Math.min(1,a*7)*Math.min(1,(1-a)*3.2);o.position.set(PIE.ch[0]+.45*Math.sin(a*5+i*.4)*a+.5*a,PIE.ch[1]+a*4.4,PIE.ch[2]+.25*Math.cos(a*4+i)*a);o.scale.setScalar(Math.max(.001,s));o.rotation.set(a*1.3,i+a,0)}});
 // the cook: sways, throws the dough, catches it
 {const g=PIE.gh,w=g.g.getWorldPosition(PIE._v||(PIE._v=new THREE.Vector3())),d=Math.hypot(P.x-w.x,P.z-w.z),tg=(lit?1:.34)*clamp((d-.9)/1.5,.12,1);g.U.uW.value+=(tg-g.U.uW.value)*Math.min(1,dt*5);const c=(t*.42)%1,up=c<.62?Math.sin(c/.62*Math.PI):0,hold=c<.62?0:Math.sin((c-.62)/.38*Math.PI);g.g.position.x=g.x+.16*Math.sin(t*.5);g.g.position.y=.14+.05*Math.sin(t*1.4);g.g.rotation.set(.03*Math.sin(t*1.1),.16*Math.sin(t*.5+1),.04*Math.sin(t*.8));const y=1.30-.16*hold+.95*up;g.dough.position.set(0,y,.46);g.dough.rotation.set(.16*Math.sin(t*3),t*(7),.10*Math.cos(t*2.6));g.ar.forEach((o,i)=>{o.rotation.set(-.22-.38*up+.34*hold,0,0)});g.g.visible=true}
 if(lit)PIE.f=(t*9)%12;PIE.gr.m.uniforms.uW.value=Math.floor(PIE.f)}
