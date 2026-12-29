s=open('sp.html').read() if 0 else None
b=open('blsp.js').read()
i=b.index('function bspGeo');j=b.index('function blSiph')
open('mb.html','w').write('''<body style="margin:0;background:#fff"><script src="https://x/three.min.js"></script><script>'''+b[i:j]+open('blmb.js').read()+'BMB.d='+open('mb.json').read()+''';
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(innerWidth,innerHeight);document.body.appendChild(R.domElement);
const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xffffff,0xb8b8c8,1.0));const dl=new THREE.DirectionalLight(0xffffff,.25);dl.position.set(3,5,-3);scene.add(dl);const G=new THREE.Group(),H=blMail(G,new THREE.Object3D());H.r.scale.setScalar(1);scene.add(G);
function pose(n,cy,rel){for(let i=0;i<120;i++)H.tick(1/60,n,6,cy,rel,0)}
function shot(eye,at,fov,bg,vp){const c=new THREE.PerspectiveCamera(fov,vp[2]/vp[3],.02,50);c.position.set(...eye);c.lookAt(...at);R.autoClear=false;R.setScissorTest(true);R.setViewport(...vp);R.setScissor(...vp);R.setClearColor(bg,1);R.clear();R.render(scene,c)}
</script>''')
