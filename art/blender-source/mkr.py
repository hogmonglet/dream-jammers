s=open('shot.html').read()
head=s[:s.index("function gun(o)")].replace("LT=T(0xd6d5d2)","TL=T(0x3fb8b0),CM=T(0xf6ecd2),GO=T(0xe2ac3c),PK=T(0xff5f9e),GN=T(0x4e9a4a),WH=T(0xffffff),YL=T(0xffd23c),SK=T(0x57b8f0),OR=T(0xff8a3a),LT=T(0xd6d5d2)")
v=s[s.index("function view(o"):s.index("view({door:0,flag:0")]
lab=s[s.index("const L=(x,y,t"):s.index("L(60,40")]
assert 'k=.0085' in head
head=head.replace('k=.0085','k=Math.min(.0085,Math.min(s.x,s.y,s.z)*.30+.0012)').replace('new THREE.CylinderGeometry(w,w,l,5)','new THREE.CylinderGeometry(Math.min(w,Math.min(s.x,s.y,s.z)*.07+.0006),Math.min(w,Math.min(s.x,s.y,s.z)*.07+.0006),l,5)')
views='''
view({wh:.5,arm:.30},[1.12,.50,-.62],[0,.075,.005],29,[0,430,1600,750]);
view({wh:.5,arm:.30,man:1},[2.2,.60,-1.55],[-.16,.16,.08],29,[0,0,800,430]);
view({wh:.9,fire:1,arm:-1.88,load:0},[2.10,.40,-.85],[0,.13,-.78],42,[800,0,800,430]);
'''
open('rock.html','w').write(head+open('rock_body.js').read()+v+views+lab+open('rock_lab.js').read()+"</script>")
