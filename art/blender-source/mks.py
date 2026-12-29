s=open('shot.html').read()
head=s[:s.index("function gun(o)")].replace("LT=T(0xd6d5d2)","TL=T(0x3fb8b0),CM=T(0xf6ecd2),GO=T(0xe2ac3c),PK=T(0xff5f9e),GN=T(0x4e9a4a),WH=T(0xffffff),YL=T(0xffd23c),SK=T(0x57b8f0),OR=T(0xff8a3a),LT=T(0xd6d5d2)")
v=s[s.index("function view(o"):s.index("view({door:0,flag:0")]
lab=s[s.index("const L=(x,y,t"):s.index("L(60,40")]
assert 'k=.0085' in head
head=head.replace('k=.0085','k=Math.min(.0085,Math.min(s.x,s.y,s.z)*.30+.0012)').replace('new THREE.CylinderGeometry(w,w,l,5)','new THREE.CylinderGeometry(Math.min(w,Math.min(s.x,s.y,s.z)*.07+.0006),Math.min(w,Math.min(s.x,s.y,s.z)*.07+.0006),l,5)')
views='''
view({nd:0,tk:0,wh:.4,sp:1,pins:30},[1.18,.42,-1.05],[-.005,-.030,-.135],23,[0,430,1600,750]);
view({nd:0,tk:0,wh:.4,sp:.25,pins:30,drop:-.115,tr:.22},[1.25,.16,-.15],[0,-.070,-.15],29,[0,0,800,430]);
view({nd:-.03,tk:.018,wh:1.2,sp:.7,pins:14,fire:1},[1.50,.34,-.95],[0,.0,-.42],29,[800,0,800,430]);
'''
open('sew.html','w').write(head+open('sew_body.js').read()+v+views+lab+open('sew_lab.js').read()+"</script>")
