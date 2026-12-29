s=open('shot.html').read()
head=s[:s.index("function gun(o)")].replace("LT=T(0xd6d5d2)","YL=T(0xf4c02e),YD=T(0xd79c1c),RB=T(0x3f8f5a),LT=T(0xd6d5d2)")
v=s[s.index("function view(o"):s.index("view({door:0,flag:0")]
lab=s[s.index("const L=(x,y,t"):s.index("L(60,40")]
views='''
view({open:0,psi:1,kick:[0,0],chain:5},[1.42,.66,-1.60],[-.02,-.045,-.16],25,[0,430,1600,750]);
view({open:2.05,psi:0,kick:[0,0],chain:5},[.95,.62,1.35],[.06,-.05,-.02],27,[0,0,800,430]);
view({open:0,psi:.5,kick:[0,.13],chain:4,swing:1,steam:1},[1.75,.30,-.75],[.02,.015,-.38],29,[800,0,800,430]);
'''
fin=open('hyd_lab.js').read()
open('hyd.html','w').write(head+open('hyd_body.js').read()+v+views+lab+fin+"</script>")
