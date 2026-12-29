s=open('mb.html').read();b=open('blsp.js').read();i=b.index('function bspGeo');j=b.index('function blSiph');G_=s[s.index('const R=new THREE.WebGLRenderer'):s.index("function pose(")];SH=s[s.index("function shot("):]
hd='<body style="margin:0;background:#fff"><script src="https://x/three.min.js"></script><script>'+b[i:j]
kd="""
function kxState(T){const u=T-.7;if(u<0)return{n:36,rel:0};let q=u%.40,b=Math.floor(u/.40);if(b<12)return{n:36-b*3-Math.min(3,1+Math.floor(q/.055)),rel:0};const w=(u-12*.40-.2)/2.1;return w<=0?{n:0,rel:0}:w<1?{n:0,rel:w}:{n:36,rel:0}}
function driveKx(H,T,dt){const s=kxState(T%8.4),k=s.n<H.ln&&!s.rel;H.ln=s.n;H.tick(dt,s.n,36,k,s.rel);if(k)H.kr=Math.min(1.4,(H.kr||0)+.6);H.kr=(H.kr||0)*Math.exp(-dt*13);H.r.position.z=.022*H.kr;H.r.rotation.x=.03*H.kr}
"""
rd="""
const railCol_=c=>new THREE.Color(0xff3fd8).lerp(new THREE.Color(0x48e8ff),c);
function mkRailM(g){const m=()=>new THREE.MeshBasicMaterial({color:0x7a3a8e});const R={g,rings:[...Array(8)].map(m),beads:[...Array(7)].map(m),tipM:m(),mz:new THREE.Object3D(),N:8};g.add(R.mz);return R}
function railLight(R,c,t){const N=8,tint=railCol_(c),dk=new THREE.Color(0x7a3a8e),pu=c>=1?.88+.12*Math.sin(t*30):1,cl=x=>Math.max(0,Math.min(1,x));for(let i=0;i<N;i++){R.rings[i].color.copy(dk).lerp(tint,cl(c*(N+1.2)-i)*pu);if(i<7)R.beads[i].color.copy(dk).lerp(tint,cl(c*(N+1.2)-i-.5)*pu)}R.tipM.color.copy(dk).lerp(tint,cl(c*(N+1.2)-N)*pu)}
function driveRail(R,H,T,dt){const u=T%4.2;let c=u<.6?0:u<2.0?(u-.6)/1.4:u<2.5?1:0;const fl=u>=2.5?Math.max(0,1-(u-2.5)*4):0;railLight(R,c,T);H.tick(dt,c,fl);if(fl>.9&&!(H.kf)){H.kv=(H.kv||0)+15}H.kf=fl>.9;H.kv=(H.kv||0)+(-95*(H.ks||0)-9*(H.kv||0))*dt;H.ks=(H.ks||0)+H.kv*dt;H.r.position.z=H.ks*.07;H.r.rotation.x=-H.ks*-.12;return{c,fl}}
"""
open('kxdrv.js','w').write(kd);open('nrdrv.js','w').write(rd)
K=open('blkx.js').read()+'BKX.d='+open('kx.json').read()+';\n';N=open('blnr.js').read()+'BNR.d='+open('nr.json').read()+';\n'
print(G_[-500:])
open('kx.html','w').write(hd+K+kd+G_.replace('blMail(','blKillX(')+"function pose(n,rel,k){for(let i=0;i<150;i++)H.tick(1/60,n,36,!!k&&i>=140&&(i-140)%3===0,rel)}\n"+SH)
import re
g2=re.sub(r"(const|let|var)?\s*H=blMail\([^;]*\);?","",G_)
open('nr.html','w').write(hd+N+rd+G_.replace('blMail(','((g,mz)=>{window.RM=mkRailM(g);return blRail(RM)})(')+"function pose(c,n){for(let i=0;i<150;i++){H.tick(1/60,c,0)}railLight(RM,c,1);if(n){H.tick(1/60,0,1);for(let i=0;i<n;i++)H.tick(1/60,0,1)}}\n"+SH)
O=open('blov.js').read()+'BOV.d='+open('ov.json').read()+';\n';od=open('ovdrv.js').read()
open('ov.html','w').write(hd+O+od+G_.replace('blMail(','((g,mz)=>{window.RM=mkOvM(g);return blOvum(RM)})(')+"function pose(e,o,n,s){H.e=e;if(s)H.spit();for(let i=0;i<n;i++)H.tick(1/60,!!o,e>=0,0,0,0)}\n"+SH)
Y=open('blty.js').read()+'BTY.d='+open('ty.json').read()+';\n';yd=open('tydrv.js').read()
open('ty.html','w').write(hd+Y+yd+G_.replace('blMail(','blType(')+"function pose(n,rel,k){if(H.pn===undefined||n>H.pn){H.pn=75}while(H.pn>n){H.pn--;H.tick(.03,H.pn,75,true,0);H.tick(.03,H.pn,75,false,0)}for(let i=0;i<(k?3:60);i++)H.tick(1/60,n,75,false,rel||0)}\n"+SH)
RK=open('blrk.js').read()+'BRK.d='+open('rk.json').read()+';\n'
open('rk.html','w').write(hd+RK+G_.replace('blMail(','blRock(')+"\n"+SH)

DT=open('bldt.js').read()+'BDT.d='+open('dt.json').read()+';\n'
open('dt.html','w').write(hd+DT+G_.replace('blMail(','blDart(')+"\n"+SH)

for a,b,f,fn in (('cu','BCU','blcu','blCue('),('tt','BTT','bltt','blToast('),('gu','BGU','blgu','blGum('),('rb','BRB','blrb','blBow('),('fw','BFW','blfw','blFire(')):
    open(a+'.html','w').write(hd+open(f+'.js').read()+b+'.d='+open(a+'.json').read()+';\n'+G_.replace('blMail(',fn)+"\n"+SH)
