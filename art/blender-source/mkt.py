s=open('shot.html').read()
head=s[:s.index("function gun(o)")].replace("LT=T(0xd6d5d2)","TL=T(0x3fb8b0),CM=T(0xf6ecd2),GO=T(0xe2ac3c),PK=T(0xff5f9e),GN=T(0x4e9a4a),WH=T(0xffffff),YL=T(0xffd23c),SK=T(0x57b8f0),OR=T(0xff8a3a),LT=T(0xd6d5d2)")
v=s[s.index("function view(o"):s.index("view({door:0,flag:0")]
lab=s[s.index("const L=(x,y,t"):s.index("L(60,40")]
assert 'k=.0085' in head
head=head.replace('k=.0085','k=Math.min(.0085,Math.min(s.x,s.y,s.z)*.30+.0012)').replace('new THREE.CylinderGeometry(w,w,l,5)','new THREE.CylinderGeometry(Math.min(w,Math.min(s.x,s.y,s.z)*.07+.0006),Math.min(w,Math.min(s.x,s.y,s.z)*.07+.0006),l,5)')
views='''
view({ln:3,car:.55,bar:9},[1.12,.62,.60],[.01,.030,-.175],31,[0,430,1600,750]);
view({ln:-1,car:0,ret:1,dy:-.135},[1.15,.50,.55],[0,-.07,-.12],35,[0,0,800,430]);
view({ln:4,car:.9,bar:4,fire:1,keys:['H','E','L'],ding:1},[1.45,.50,.15],[0,.05,-.50],36,[800,0,800,430]);
'''
open('typ.html','w').write(head+open('typ_body.js').read()+v+views+lab+open('typ_lab.js').read()+"</script>")
