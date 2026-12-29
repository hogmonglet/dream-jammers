s=open('mb.html').read();b=open('blsp.js').read()
i=b.index('function bspGeo');j=b.index('function blSiph');k=s.index('const R=new THREE.WebGLRenderer')
drv="""
function oldSmg(g){const L=c=>new THREE.MeshLambertMaterial({color:c}),dk=L(0x2e313c),md=L(0x5a5f70),box=(m,x,y,z,a,b,c)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(x,y,z),m);o.position.set(a,b,c);g.add(o);return o};box(dk,.06,.09,.36,0,.02,-.12);box(md,.04,.17,.06,0,-.11,-.1);box(md,.045,.12,.06,0,-.05,.02).rotation.x=.2;box(dk,.05,.07,.2,0,0,.17);box(md,.03,.03,.14,0,.07,-.3)}
function swState(T){const u=T-.8,R=.075;if(u<0)return{n:30,rel:0,i:-1};const b=u<1.2?u:u<1.6?1.2-1e-6:u-.4;if(b<30*R){const i=Math.floor(b/R);return{n:29-i,rel:0,i}}const q=(u-.4-30*R-.15)/1.9;return q<=0?{n:0,rel:0,i:-1}:q<1?{n:0,rel:q,i:-1}:{n:30,rel:0,i:-1}}
function driveSew(H,T,dt){const s=swState(T%6.6),k=s.i>=0&&s.i!==H.li;H.li=s.i;H.want=30;H.tick(dt,s.n,30,k,s.rel);if(k)H.kz=1;H.kz=(H.kz||0)*Math.exp(-dt*16);H.r.position.z=.022*H.kz;H.r.rotation.x=.02*H.kz}
"""
open('sw.html','w').write('''<body style="margin:0;background:#fff"><script src="https://x/three.min.js"></script><script>'''+b[i:j]+open('blsw.js').read()+'BSW.d='+open('sw.json').read()+';\n'+drv+s[k:s.index("function pose(")].replace('blMail(','blSew(')+'''
function pose(n,rel,k){H.want=30-n;for(let i=0;i<120;i++)H.tick(1/60,n,30,k!==undefined&&i>=120-k&&(120-i)%4===0,rel)}
'''+s[s.index("function shot("):])
open('swdrv.js','w').write(drv)
