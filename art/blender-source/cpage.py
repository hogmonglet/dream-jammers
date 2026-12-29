s=open('mb.html').read();b=open('blsp.js').read()
i=b.index('function bspGeo');j=b.index('function blSiph');k=s.index('const R=new THREE.WebGLRenderer')
drv="""
function oldCreep(g){const L=c=>new THREE.MeshLambertMaterial({color:c}),br=L(0xa85a45),stl=L(0x8f97a6),dk=L(0x2e313c),gl=new THREE.MeshBasicMaterial({color:0xffa03a}),do_=L(0xd9b27a),box=(m,x,y,z,a,b,c)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(x,y,z),m);o.position.set(a,b,c);g.add(o);return o},cy=(m,r,l,x,y,z)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,10),m);o.rotation.x=Math.PI/2;o.position.set(x,y,z);g.add(o)};box(br,.24,.2,.34,0,.02,-.12);const a=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.34,12,1,false,0,Math.PI),br);a.rotation.set(Math.PI/2,0,Math.PI/2);a.position.set(0,.12,-.12);g.add(a);box(gl,.19,.1,.02,0,.05,-.3);box(stl,.2,.015,.17,0,.24,-.22).rotation.x=-.75;cy(do_,.045,.3,0,-.02,.22);for(const s of[.05,.4])cy(dk,.018,.07,0,-.02,s)}
function crState(T,N=3,R=.95){const u=T-1;if(u<0)return{n:N,rel:0,i:-1,rd:u>-.6};if(u<N*R){const i=Math.floor(u/R),q=u-i*R;return{n:N-1-i,rel:0,i,rd:q>.7&&i<N-1}}const q=(u-N*R-.1)/2.2;return q<=0?{n:0,rel:0,i:-1,rd:false}:q<1?{n:0,rel:q,i:-1,rd:false}:{n:N,rel:0,i:-1,rd:true}}
function driveCreep(H,T,dt){const s=crState(T%7.4),k=s.i>=0&&s.i!==H.li;H.li=s.i;H.tick(dt,s.n,3,k,s.rd,s.rel);if(!H.fp){H.fp=new THREE.Mesh(crGeo().pizza,new THREE.MeshBasicMaterial({vertexColors:true}));H.r.parent.add(H.fp);H.ft=9}if(k){H.kz=1;H.ft=0}H.ft+=dt;H.fp.visible=H.ft<.5;H.fp.position.set(0,.02,-.42-6*H.ft);H.fp.rotation.set(0,-22*H.ft,0);H.fp.scale.setScalar(Math.min(.8,.2+4*H.ft));H.kz=(H.kz||0)*Math.exp(-dt*9);H.r.position.z=.07*H.kz;H.r.rotation.x=.08*H.kz;H.r.rotation.y=0}
"""
open('cr.html','w').write('''<body style="margin:0;background:#fff"><script src="https://x/three.min.js"></script><script>'''+b[i:j]+open('blcr.js').read()+'BCR.d='+open('cr.json').read()+';\n'+drv+s[k:s.index("function pose(")].replace('blMail(','blCreep(')+'''
function pose(n,rdy,rel,k){for(let i=0;i<150;i++)H.tick(1/60,n,5,k!==undefined&&i===150-k,rdy,rel)}
'''+s[s.index("function shot("):])
open('crdrv.js','w').write(drv)
