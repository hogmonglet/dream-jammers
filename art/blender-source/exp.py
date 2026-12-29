import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import pickle
OUT,TC,HC,FULL=pickle.load(open('z.pkl','rb'));S=pickle.load(open('s.pkl','rb'))
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(n,h):
    m=bpy.data.materials.new(n);c=[((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4)]+[1];m.diffuse_color=c;m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=.8;return m
SK=[mat(*q) for q in(('skin','C480A7'),('skin shadow','98577E'),('mouth','81436B'),('throat','4E213F'),('spare','4E213F'),('cut face','622646'))];EY=[mat('eye','FBE28D'),mat('eye shadow','F1C84D')];SH=[mat('shorts','88BAA8'),mat('shorts shadow','638B7F')];CO=[mat('cord','D3E8E0')];HA=[mat('hair','4A2440')]
SL=[mat(*q) for q in(('wood','9A6538'),('wood shadow','6A4122'),('leather','6B4A40'),('leather shadow','442C28'),('rubber','DD6A58'),('rubber shadow','A0433F'),('pebble','CFD3DD'),('pebble shadow','8B90A4'))]
def Z(v):return np.stack([v[...,0],-v[...,2],v[...,1]],-1)
def ob(n,t,l,ms,col,M=None,flip=False):
    t=np.array(t)
    if flip:t=(t*A(-1,1,1))[:,::-1]
    if M:t=M(t)
    bm,Ly=to_bm(Z(t),l);me=bpy.data.meshes.new(n)
    for m in ms:me.materials.append(m)
    for f in bm.faces:f.material_index=min(len(ms)-1,f[Ly]);f.smooth=True
    bm.to_mesh(me);o=bpy.data.objects.new(n,me);col.objects.link(o)
def C(n):c=bpy.data.collections.new(n);bpy.context.scene.collection.children.link(c);return c
def rz(a):c,s=np.cos(a),np.sin(a);return lambda p:np.stack([p[...,0]*c-p[...,1]*s,p[...,0]*s+p[...,1]*c,p[...,2]],-1)
def ry(a):c,s=np.cos(a),np.sin(a);return lambda p:np.stack([p[...,0]*c+p[...,2]*s,p[...,1],-p[...,0]*s+p[...,2]*c],-1)
def T(*v):return lambda p:p+A(*v)
def seq(*f):
    def g(p):
        for q in f:p=q(p)
        return p
    return g
c=C('Runner');hip=T(0,.5015,0);to=T(0,.848,0);he=T(0,1.4775,.09)
ob('torso',*FULL['torso'],SK,c,to);ob('head',*FULL['head'],SK,c,he);ob('hair',*OUT['hair'],HA,c,he)
ob('eye L',*OUT['eyeL'],EY,c,seq(T(-.112,.215,.045),he));ob('eye R',*OUT['eyeR'],EY,c,seq(T(.106,.236,.045),he));ob('shorts',*OUT['shorts'],SH,c,hip);ob('cord',*OUT['cord'],CO,c,hip)
for s,n in((-1,'L'),(1,'R')):
    sh=seq(rz(s*.24),T(s*.19,1.209,-.07));el=seq(T(0,-.32,0),sh);wr=seq(T(0,-.29,0),el);f=s<0
    ob('upper arm '+n,*OUT['upperArm'],SK,c,sh,f);ob('forearm '+n,*OUT['forearm'],SK,c,el,f);ob('palm '+n,*OUT['palm'],SK,c,wr,f)
    for i,a in enumerate((-.58,-.2,.2,.58,s*1.)):
        th=i==4;k=.78 if th else 1.06 if i in(1,2) else .94;p=(s*.03,-.06,.012) if th else((i-1.5)*.027,-.105-(.008 if i in(1,2) else 0),0)
        ob('finger %s%d'%(n,i+1),*OUT['finger'],SK,c,seq(lambda q,k=k:q*A(1,k,1),rz(a),T(*p),wr),(f if th else i<2))
    lg=seq(rz(s*.06),T(s*.105,.5015,0));kn=seq(T(0,-.218,.06),lg);an=seq(ry(s*.6),T(0,-.209,-.072),kn)
    ob('thigh '+n,*OUT['thigh'],SK,c,lg,f);ob('shin '+n,*OUT['shin'],SK,c,kn,f);ob('foot '+n,*OUT['foot'],SK,c,seq(T(0,-.033,.105),an),f)
c=C('Runner break pieces')
for tg,ce,b in(('tc',TC,to),('hc',HC,he)):
    for i,q in enumerate(ce):ob('R '+('torso' if tg=='tc' else 'head')+' piece %d'%(i+1),*OUT['%s%d'%(tg,i)],SK,c,seq(T(*(A(*q)*1.6+A(1.6,0,0))),b))
c=C('Slingshot')
for k,v in S.items():ob(k,*v,SL,c,T(-1.0,1.,0))
O2,TC2,HC2,F2=pickle.load(open('p.pkl','rb'))
PC=[mat(*q) for q in zip(('skin P','skin shadow P','cloth','cloth shadow','hood','hood shadow','steel','steel shadow','rubber dark','rubber darker','paint','paint shadow','lens yellow','lens shadow','belt','belt shadow','shorts P','shorts shadow P','handle','handle shadow','bristle','bristle shadow','cut face P','cut face P2'),'C7789F 9A5279 FBECC4 DCC493 B89552 8C6D38 B4B6BE 868A96 47474C 323238 3D2DF0 2A1BB8 FBE28D E6C05A B8A695 8F7F70 7DBFA8 578F7D 7B4F33 553421 3F342F 241D1B 6F2F55 6F2F55'.split())]
c=C('Painter');K=1.6;off=lambda p:p*K+A(4.2,0,0);w=lambda *f:seq(*f,off);to=T(0,.848,0)
ob('P torso',*F2['torso'],PC,c,w(to));ob('P head',*F2['head'],PC,c,w(T(0,1.508,.24)));ob('P shorts',*O2['shorts'],PC,c,w(T(0,.5015,0)))
def toward(d):
    a=A(0,-1,0);d=A(*d);d=d/np.linalg.norm(d);v=np.cross(a,d);k=a@d;V=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);R=np.eye(3)+V+V@V/(1+k);return lambda p:p@R.T
for s,n in((-1,'L'),(1,'R')):
    f=s<0;sh=seq(rz(s*.24),T(s*.465,1.448,-.02));el=seq(T(0,-.36,0),sh);ha=seq(T(0,-.42,0),el)
    ob('P upper arm '+n,*O2['upperArm'],PC,c,w(sh),f);ob('P forearm '+n,*O2['forearm'],PC,c,w(el),f);ob('P hand '+n,*O2['hand'],PC,c,w(ha),f)
    lg=T(s*.215,.5015,0);kn=seq(T(0,-.218,.06),lg);an=seq(ry(s*.6),T(0,-.209,-.072),kn)
    ob('P thigh '+n,*O2['thigh'],PC,c,w(lg),f);ob('P shin '+n,*O2['shin'],PC,c,w(kn),f);ob('P foot '+n,*O2['foot'],PC,c,w(T(0,-.033,.105),an),f)
    if s<0:
        ob('P brush paint',*O2['glob'],PC,c,w(ry(-.5),T(0,.17-.545,0),toward((.90,.10,.42)),T(0,-.115,.095),ha))
    if s<0:ob('P brush',*O2['brush'],PC,c,w(T(0,.17,0),toward((.90,.10,.42)),T(0,-.115,.095),ha))
    else:ob('P spray can',*O2['can'],PC,c,w(toward((.95,.22,.20)),T(0,-.125,.085),ha))
c=C('Painter break pieces')
for tg,ce,b in(('tc',TC2,to),('hc',HC2,T(0,1.508,.24))):
    for i,q in enumerate(ce):ob('P '+('torso' if tg=='tc' else 'head')+' piece %d'%(i+1),*O2['%s%d'%(tg,i)],PC,c,w(T(*(A(*q)*1.6+A(2.2,0,0))),b))
O3,OR3,BRD,BR3,EY3=pickle.load(open('f.pkl','rb'))
FB=[mat(*q) for q in(('nerve body','5A5585'),('nerve shadow','3F396A'),('nerve line','322A58'),('sp1','322A58'),('sp2','322A58'),('nerve cut','7A51CE'))];FK=[mat('cheek','7D789B'),mat('cheek shadow','58517C')];FE=[mat('floater eye','FFE94A'),mat('floater eye shadow','F2B625')];FP=[mat('pacifier','B9B3EC'),mat('pacifier shadow','8D81C6'),mat('pacifier hole','534882')];FN=[mat('braid','6A5CFF'),mat('braid shadow','4233DB')]
c=C('Floater');at_=T(11.4,1.7,0)
for i,q in enumerate(OR3):ob('F body %d'%i,*O3['b%d'%i],FB,c,seq(T(*q),at_))
for s in(-1,1):ob('F cheek '+'LR'[s>0],*O3['cheek'],FK,c,seq(ry(s*.5),lambda p:p*.21,T(s*.27,-.1,.3),at_))
for i,(x,y,z,rx,ry_,rt) in enumerate(EY3):ob('F eye %d'%(i+1),*O3['eye'],FE,c,seq(lambda p,q=(rx,ry_,.06):p*A(*q),rz(rt),T(x,y,z),at_))
ob('F pacifier',*O3['pac'],FP,c,seq(T(0,-.1,.47),at_))
for i,(a_,k) in enumerate(BR3):
    P_,I_,C_=BRD['long' if i<2 else 'short'];L_=1.25 if i<2 else .78;kk=.105 if i<2 else .09
    d=np.array([np.cos(a_),np.sin(a_),0]);n_=np.array([-np.sin(a_),np.cos(a_),0]);V_=d*(.32+P_[:,2:3]*L_)+n_*P_[:,0:1]*kk+A(0,0,1)*P_[:,1:2]*kk+A(0,0,-.28)
    ob('F braid %d'%(i+1),V_[I_],C_[I_[:,0]],FN,c,at_)
O4,TO4,HO4,F4,PS4=pickle.load(open('t.pkl','rb'))
TM=[mat('T '+n,h) for n,h in zip('bark,bark dark,bark light,bark light dark,vine,vine dark,leaf,leaf dark,horn,horn dark,face,face shadow,lip,lip dark,hollow,hollow dark,mouth,mouth dark,tooth,tooth dark,split wood,split wood 2,split wood 3,split wood 4'.split(','),'8F6B50 5A3A3A AF8F6A 8F6B50 7F9150 5B6A3C A8C957 7F9A42 A2B872 6F7F50 E2A19B 8C5872 CD7669 9B5055 4B3738 2C1C26 5B2F2D 41201F FFFFFF D9D4EE 7D4A3C 7D4A3C 9C6450 9C6450'.split())]
TY=[mat('T yellow','FBFF5C'),mat('T bronze','A38A45'),mat('T glint','FFFFA8')]
c=C('Tendril');w4=lambda *f:seq(*f,lambda p:p*1.22+A(14.6,0,0));to=T(0,.848,0);he=T(0,1.3575,0)
ob('T robe',*F4['torso'],TM,c,w4(to));ob('T hood',*F4['head'],TM,c,w4(he));ob('T face',*O4['face'],TM,c,w4(he));ob('T skirt',*O4['skirt'],TM,c,w4(T(0,.5015,0)))
ob('T brow gem',*O4['gemB'],TY,c,w4(T(*PS4['gemB']),he));ob('T belly gem',*O4['gemU'],TY,c,w4(T(*PS4['gemU']),to))
for i,p_ in enumerate(PS4['eyes']):ob('T eye %d'%(i+1),*O4['eye'],TY,c,w4(rz(-.62 if i else .62),T(*p_),he),i==1)
for s,n in((-1,'L'),(1,'R')):
    f=s<0;sh=seq(rz(s*.35),T(s*.175,1.083,.03));el=seq(T(0,-.32,0),sh);h_=PS4['hand']
    ob('T upper vine '+n,*O4['upperArm'],TM,c,w4(sh),f);ob('T lower vine '+n,*O4['forearm'],TM,c,w4(el),f);ob('T curl '+n,*O4['curl'],TM,c,w4(T(s*h_[0],h_[1],h_[2]),el),f)
    lg=T(s*.068,.5015,0);kn=seq(T(0,-.218,.06),lg);an=seq(T(0,-.209,-.072),kn)
    ob('T trunk '+n,*O4['thigh'],TM,c,w4(lg),f);ob('T ankle '+n,*O4['shin'],TM,c,w4(kn),f);ob('T roots '+n,*O4['foot'],TM,c,w4(an),f)
SM=[mat('S '+n,h) for n,h in zip('light,light shadow,light hi,body,body shadow,body hi,disc,disc shadow,disc hi,dark,dark shadow,dark hi,ink,ink 2,ink 3'.split(','),'CBCACF 918D9F DDDCE0 B1B0B7 77748A CDCCD3 8C8B93 5B5869 A4A3AC 6C6B74 464353 7E7D88 24222D 1B1A22 24222D'.split())]
c=C('Color Siphon');so=T(18.6,1.0,0)
for n,t,l in pickle.load(open('sp.pkl','rb')):ob('S '+n,t,l,SM,c,so)
def lathe(ax,P,n=32):
    P=[A(*q) for q in P];o=[i for i in range(3) if i!=ax];a=2*np.pi*np.arange(n)/n;V=np.zeros((len(P),n,3))
    for i,(z,q) in enumerate(P):V[i,:,ax]=z;V[i,:,o[0]]=q*np.cos(a);V[i,:,o[1]]=q*np.sin(a)
    t=[]
    for i in range(len(P)-1):
        for k in range(n):
            j=(k+1)%n;t+=[(V[i,k],V[i,j],V[i+1,k]),(V[i,j],V[i+1,j],V[i+1,k])]
    return np.array(t),np.zeros(len(t),int)
gl=mat('S glass','E8ECF8');gl.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=1;gl.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.02
R_=.112;ob('S reservoir glass',*lathe(0,[(.306,.05),(.332,.05),(.348,.06)]+[(.326+.112+np.sin(x)*R_,np.cos(x)*R_) for x in np.linspace(-.9,0,6)]+[(.326+.348+np.sin(x)*R_,max(1e-4,np.cos(x)*R_)) for x in np.linspace(0,np.pi/2,9)]),[gl],c,so)
ob('S nose cone',*lathe(2,[(-.815-y,r) for r,y in((0,0),(.055,.004),(.088,.022),(.101,.052),(.097,.088),(.074,.150),(.046,.216),(.018,.280),(.006,.302),(1e-4,.306))]),[mat('S cone','FAADFA')],c,so)
ob('S bell lining',*lathe(2,[(-.80,.106),(-1.15,.2585)]),[mat('S glow','EE00D2')],c,so)
import json as _j,base64 as _b
D=_j.load(open('sp.json'));mg=mat('S vent glow','FF20D0')
for i in range(7):
    q=np.frombuffer(_b.b64decode(D['m']['slat%d'%i][0]),'<i2').reshape(-1,3,3)/D['q'];ob('S vent %d'%i,q,np.zeros(len(q),int),[mg],c,so)
MM=[mat('M '+n+x,h) for (n,x),h in zip([(n,x) for n in('light tin','tin','strap','dark','inside','wood','newsprint','red','brass') for x in('',' shadow',' hi')],'CCD0DA 8C8FA3 DFE2EA A9AEBC 6D7188 C9CDD8 858A9B 54586D 9EA3B2 595C6B 3C3E4D 6A6D7C 1D1C26 16151D 1D1C26 A9713F 6F4526 BF8850 E9E4D6 ADA7A6 F3EFE4 FF3348 B01C3C FF5A68 E3B04C 9C6F2E F2CB74'.split())]
c=C('Mailbox shotgun');PV={'body':(0,0,0),'door':(0,-.063,.144),'flag':(.117,.055,-.02),'pump':(0,-.072,-.545)}
for g_,n,t,l in pickle.load(open('mb.pkl','rb')):
    for j in range(6 if g_=='shell' else 1):
        q=PV.get(g_) or((j%2-.5)*.079,-.012+(j//2)*.069,.084);ob('M %s %s%s'%(g_,n,' %d'%(j+1) if g_=='shell' else ''),t,l,MM,c,T(*(A(*q)+A(20.6,1.0,0))))
HM=[mat('H '+n+x,h) for (n,x),h in zip([(n,x) for n in('galvanized','steel','piston','dark','inside','yellow','red','green') for x in('',' shadow',' hi')],'CCD0DA 8C8FA3 DFE2EA B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 595C6B 3C3E4D 6A6D7C 1D1C26 16151D 1D1C26 F6BD22 B87A1C FFD84E F23A48 A31D3C FF6470 3F9F62 256548 63BD7F'.split())]
c=C('Hydrant super shotgun');HV={'body':[(0,0,0)],'bonnet':[(-.153,0,.0905)],'can':[(-.051,0,.016),(.051,0,.016)],'barrel':[(-.074,-.006,-.69),(.074,-.006,-.69)],'cap':[(-.074,-.006,-.758),(.074,-.006,-.758)]}
for g_,n,t,l in pickle.load(open('hy.pkl','rb')):
    for j,q in enumerate(HV[g_]):ob('H %s %s%s'%(g_,n,' '+'LR'[j] if len(HV[g_])>1 else ''),t,l,HM,c,T(*(A(*q)+A(22.6,1.0,0))))
KM=[mat('K '+n+x,h) for (n,x),h in zip([(n,x) for n in('chrome','steel','piston','bakelite','inside','red enamel','wood','crust','cheese','pepperoni','fang','brass') for x in('',' shadow',' hi')],'D2D6E0 8F93A6 E6E9F0 B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 4B4A5A 2E2D3B 67677A 1D1C26 16151D 1D1C26 D8323A 8F1C38 F2525A C98A4E 8A5730 DFA869 D9984E A9622F EAB56E FFC83E E59A2C FFDC6A C8352C 8E1F2C DD4F40 F6EEDA C9B79D FFFAF0 D6A044 96682C ECC070'.split())]
c=C('Creep Dish');KV={'body':(0,0,0),'door':(0,-.108,-.428),'peel':(.6,-.1,-.1),'pizza':(0,.95,0)};bg=mat('K bulb','FFE48A')
dq=lambda p:np.stack([p[...,0],p[...,1]*np.cos(-.38)-p[...,2]*np.sin(-.38),p[...,1]*np.sin(-.38)+p[...,2]*np.cos(-.38)],-1)
for g_,n,t,l in pickle.load(open('cr.pkl','rb')):ob('K %s %s'%(g_,n),t,l,KM,c,(seq(dq,T(*(A(*KV[g_])+A(25.0,1.0,0)))) if g_=='door' else T(*(A(*KV[g_])+A(25.0,1.0,0)))))
bt,bl_=lathe(1,[(y,max(1e-4,x)) for x,y in((.014,0),(.0155,.008),(.025,.024),(.034,.042),(.0365,.060),(.031,.078),(.018,.090),(0,.094))],20);ob('K bulb glass',bt,bl_,[bg],c,T(25.0,1.184,-.113))
WM=[mat('W '+n+x,h) for (n,x),h in zip([(n,x) for n in('chrome','steel','dark steel','rubber','inside','teal enamel','cream','gold','tomato','leaf','pedal') for x in('',' shadow',' hi')],'D2D6E0 8F93A6 E6E9F0 B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 4B4A5A 2E2D3B 67677A 1D1C26 16151D 1D1C26 2FB3AB 1C6D7C 58D2C6 F3E8CD B7A694 FDF6E4 E6B03E A2702C F6CF6C E23A40 9C1F3A F25F5C 4F9D4B 2F6A44 76BD63 565566 33323F 72718A'.split())]
c=C('Pins and Needles SMG');WV={'body':(0,0,0),'needle':(0,0,0),'lever':(0,0,0),'wheel':(0,.040,.144),'tomato':(0,-.092,-.168)};WO=A(27.4,1.0,0)
for g_,n,t,l in pickle.load(open('sw.pkl','rb')):ob('W %s %s'%(g_,n),t,l,WM,c,T(*(A(*WV[g_])+WO)))
th=mat('W thread','FF5F9E');lt,ll=lathe(1,[(-.037,1e-4)]+[(-.037+i/18*.074,.0335 if i%2 else .0312) for i in range(19)]+[(.037,1e-4)],20);ob('W thread spool',lt,ll,[th],c,T(*(A(0,.136,-.045)+WO)))
PB=[mat('W pin '+n,h) for n,h in(('white','FFFFFF'),('yellow','FFD23C'),('pink','FF5F9E'),('blue','57B8F0'),('orange','FF8A3A'))]
for j in range(30):
    y=.52-1.42*(j+.5)/30;a=j*2.39996+.4;w=np.sqrt(1-y*y);d=A(np.cos(a)*w,y,np.sin(a)*w);e0=d*A(.087,.071,.087)
    M=np.eye(3);u=A(0,1,0);vv=np.cross(u,d);cc=u@d;K=np.array([[0,-vv[2],vv[1]],[vv[2],0,-vv[0]],[-vv[1],vv[0],0]]);M=np.eye(3)+K+K@K/(1+cc)
    f=lambda p,M=M,e0=e0:np.asarray(p)@M.T+e0+A(0,-.092,-.168)+WO
    s1,l1=lathe(1,[(-.004,1e-4),(-.004,.0021),(.030,.0021),(.030,1e-4)],6);ob('W pin %02d shaft'%(j+1),s1,l1,WM[:3],c,f)
    s2,l2=lathe(1,[(.034-.0098*np.cos(q),max(1e-4,.0098*np.sin(q))) for q in np.linspace(0,np.pi,9)],12);ob('W pin %02d ball'%(j+1),s2,l2,[PB[j%5]],c,f)
def tri3(n): return [(n+x) for x in('',' shadow',' hi')]
XM=[mat('X '+n,h) for n,h in zip([m for n in('chrome','steel','dark steel','rubber','inside','pine','can green','brass','orange grip','ink','label cream','label red') for m in tri3(n)],'D2D6E0 8F93A6 E6E9F0 B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 4B4A5A 2E2D3B 67677A 1D1C26 16151D 1D1C26 D9A566 9A6644 ECC48A 9ED336 4F8A3A C6EC5C E0AA42 9A692F F4CD74 FF7A35 B03F3A FFA15E 17161F 17161F 17161F FFF3B0 FFF3B0 FFF3B0 F0323C F0323C F0323C'.split())]
c=C('KILL-X');XV={'body':(0,0,0),'body2':(0,0,0),'trig':(0,0,0),'tank':(.0825,-.085,.128),'head':(0,.088,-.385)};XO=A(29.6,1.0,0)
for g_,n,t,l in pickle.load(open('kx.pkl','rb')):ob('X %s %s'%(g_,n),t,l,XM,c,T(*(A(*XV[g_])+XO)))
hp_=[A(*q) for q in[(.0825,.052,.022),(.083,.092,-.006),(.080,.128,-.034),(.071,.116,-.082),(.063,.070,-.086),(.057,.030,-.052),(.051,.029,-.012),(.043,.060,.010),(.027,.094,-.010),(.010,.098,-.048),(0,.0885,-.094),(0,.088,-.170),(0,.088,-.262),(0,.088,-.385)]]
sm=[]
for i in range(len(hp_)-1):
    p0,p1,p2,p3=hp_[max(0,i-1)],hp_[i],hp_[i+1],hp_[min(len(hp_)-1,i+2)]
    for u in np.linspace(0,1,6)[:-1]:sm.append(.5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u**3))
sm.append(hp_[-1]);N_=A(1,0,0);R_=[]
for i,p in enumerate(sm):
    t_=sm[min(i+1,len(sm)-1)]-sm[max(0,i-1)];t_/=np.linalg.norm(t_);N_=N_-t_*(N_@t_);N_/=np.linalg.norm(N_);B_=np.cross(t_,N_);R_.append([p+.019*(np.cos(a)*N_+np.sin(a)*B_) for a in np.arange(12)*np.pi/6])
ht=[];hl=[]
for i in range(len(R_)-1):
    for k in range(12):q=(k+1)%12;ht+=[[R_[i][k],R_[i][q],R_[i+1][q]],[R_[i][k],R_[i+1][q],R_[i+1][k]]];hl+=[0,0]
ob('X hose',np.array(ht),np.array(hl),[mat('X hose','CC4038')],c,T(*XO))
NM=[mat('N '+n,h) for n,h in zip([m for n in('chrome','steel','dark steel','rubber','inside','bone','copper','muscle','tendon') for m in tri3(n)],'D2D6E0 8F93A6 E6E9F0 6D7086 3F4056 8D90A4 585A70 343548 787B90 4B4A5A 2E2D3B 67677A 2A1F3C 1D162B 2A1F3C EFE6D6 A694A8 FFFAF0 E08A4C 94503F FFB877 D9476E 8A2450 F47F97 F2D3BE B98A92 FFEBDD'.split())]
c=C('Neuron Rail');NO=A(32.0,1.0,0);zs=[.300,.180,.060,-.060,-.176,-.288,-.394,-.494];ys=[0,-.006,-.010,-.008,0,.009,.017,.022];ss=[1,.99,.97,.94,.95,.89,.83,.77]
cy=mat('N nerve glow','48E8FF')
def sc_(s,o):return lambda p:np.asarray(p)*s+o+NO
for g_,n,t,l in pickle.load(open('nr.pkl','rb')):
    if g_ in('vl','vt'):
        for i in(range(4) if g_=='vl' else range(4,8)):ob('N vertebra %d %s'%(i+1,n),t,l,NM,c,sc_(ss[i],A(0,ys[i],zs[i])))
    elif g_=='rib':
        for i in range(6):
            a=i*np.pi/3-np.pi/3;w=-.10;Rx=A([1,0,0],[0,np.cos(w),-np.sin(w)],[0,np.sin(w),np.cos(w)]);Rz=A([np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1]);s=.9 if i%2 else 1
            ob('N rib %d'%(i+1),t,l,NM,c,lambda p,Rx=Rx,Rz=Rz,s=s:((np.asarray(p)*s)@Rx.T+A(0,.060,-.010))@Rz.T+A(0,.026,-.580)+NO)
    else:ob('N %s %s'%(g_,n),t,l,NM,c,T(*(A(*{'frame':(0,0,0),'stock':(0,.002,.360),'atlas':(0,.026,-.580)}[g_])+NO)))
def ball(r,n=10):return lathe(2,[(-r*np.cos(q),max(1e-4,r*np.sin(q))) for q in np.linspace(0,np.pi,n)],16)
for i in range(7):
    t,l=ball(1);s=(ss[i]+ss[i+1])/2;b=.056 if i<3 else .050;ob('N disc %d'%(i+1),t*A(b*s,b*s*.95,.020),l,[cy],c,T(*(A(0,(ys[i]+ys[i+1])/2,(zs[i]+zs[i+1])/2)+NO)))
t,l=ball(.038);ob('N neuron',t,l,[cy],c,T(*(A(0,.026,-.700)+NO)))
VM=[mat('V '+n,h) for n,h in zip([m for n in('chrome','steel','dark steel','rubber','inside','skin','lobe','lip','mouth','tooth','horn') for m in tri3(n)],'D2D6E0 8F93A6 E6E9F0 B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 4B4A5A 2E2D3B 67677A 1D1C26 16151D 1D1C26 8A4FD8 4F2C94 AB78EE E0509C 9A2F82 F583BD FF7F8C B8456F FFAEB0 7C1F4C 4A1238 9C3258 FFF3DC C9A9A4 FFFFFF F0C98E 8D5A52 FFE9BD'.split())]
c=C('The Ovum');VO=A(34.4,1.0,0)
for g_,n,t,l in pickle.load(open('ov.pkl','rb')):ob('V %s %s'%(g_,n),t,l,VM,c,T(*VO))
t,l=ball(1,14);ob('V egg',t*A(.098,.131,.088),l,[mat('V egg','A8EEFF')],c,T(*(A(0,-.008,-.201)+VO)))
YM=[mat('Y '+n,h) for n,h in zip([m for n in('chrome','steel','dark steel','rubber','black','orange','cream','brass','wood','red') for m in tri3(n)],'D8DCE6 8F93A6 ECEFF5 AEB3C2 6D7187 CED2DD 858A9B 54586D A9AFBD 474655 2A2936 64637A 1B1A24 141319 1B1A24 FF7A3C B8434A FFA567 FFF0D0 BFA79A FFFFFF EEB23C A5702C FFD878 C98A50 855037 E6AE74 E8334A 9A1C3C FF6474'.split())]
c=C('Hard Copy');YO=A(36.8,1.0,0);YV={'body':(0,0,0),'barrel':(0,0,0),'space':(0,-.027,.258),'carr':(0,0,0),'roll':(0,.158,-.130),'bell':(.150,.050,-.142),'tin':(.012,-.190,-.066)}
Rk=A([1,0,0],[0,np.cos(.207),-np.sin(.207)],[0,np.sin(.207),np.cos(.207)])
for g_,n,t,l in pickle.load(open('ty.pkl','rb')):
    if g_=='key':
        for j in range(3):
            for i in range(10):
                z=.074+j*.043;ob('Y key %s %s'%('QWERTYUIOPASDFGHJKL;ZXCVBNM,.!'[j*10+i],n),t,l,YM,c,lambda p,o=A((i-4.5)*.0252+(j-1)*.005,.036-(z-.120)*np.tan(.345),z):np.asarray(p)@Rk.T+o+YO)
    elif g_=='tbar':
        for i in range(17):
            a=(i/16-.5)*2.15;Ry=A([np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]);ob('Y type bar %02d %s'%(i+1,n),t,l,YM,c,lambda p,Ry=Ry,o=A(np.sin(a)*.020,.092,-.076+np.cos(a)*.008):np.asarray(p)@Ry.T+o+YO)
    elif g_=='slug':
        for i,(x,y,r) in enumerate(((.110,-.106,0),(.160,-.100,.35),(.200,-.072,1.1),(.211,-.036,1.6),(.190,.000,2.4))):
            Rz=A([np.cos(r),-np.sin(r),0],[np.sin(r),np.cos(r),0],[0,0,1]);R9=A([0,0,-1],[0,1,0],[1,0,0]);ob('Y belt %d %s'%(i+1,n),t,l,YM,c,lambda p,Rz=Rz,o=A(x,y,-.066):(np.asarray(p)@R9.T*A(1,-1,1))@Rz.T+o+YO)
    else:ob('Y %s %s'%(g_,n),t,l,YM,c,T(*(A(*YV[g_])+YO)))
R3_z=lambda a:A([np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1])
RM=[mat('R '+n,h) for n,h in zip([m for n in('chrome','metal','dark steel','rubber','black','driftwood','bark','leather','lining','lace','spring','tennis ball','stone blue','stone tan','stone plum') for m in tri3(n)],'D2D6E0 8F93A6 E6E9F0 B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 4B4A5A 2E2D3B 67677A 1D1C26 16151D 1D1C26 E3B27A A06A4C F6D5A0 7D4B39 4B2A30 9C6549 BD6F3A 73382F E0A062 7C352C 4F1F28 A04A36 F6E6C0 BF9F8D FFFFFF E8334A 961C40 FF6A74 CDEB33 86A53A F0FF9A 8296B8 4F5B84 AABFD9 B9A48E 7C6470 DCCDB2 6F6A92 443F68 E9E6F2'.split())]
c=C('Rock Bottom');RO=A(39.4,1.0,0)
for g_,n,t,l in pickle.load(open('rk.pkl','rb')):ob('R %s %s'%(g_,n),t,l,RM,c,T(*((A(0,.034,-.115) if g_!='stock' else A(0,0,0))+RO)))
DM=[mat('L '+n,h) for n,h in zip([m for n in('chrome','metal','dark steel','rubber','black','mint enamel','croquet wood','yellow','fin red','cream','red') for m in tri3(n)],'D2D6E0 8F93A6 F0F3F8 B4B9C6 747890 D3D7E0 858A9B 54586D A9AFBD 4B4A5A 2E2D3B 67677A 1D1C26 16151D 1D1C26 4FC79A 2A7D76 9AF0C4 D79A5C 935A3F F3C98C FFD22E C98420 FFF0A0 E5323F 9A1D3A FF6D6C FFF3D6 C7AB9C FFFFFF E5323F 9A1D3A FF6D6C'.split())]
DB=DM[:24]+[mat('L '+n,h) for n,h in zip(tri3('fin blue'),'2F8FE8 1F4F9E 7CC4FF'.split())]+DM[27:]
c=C('Lawn and Order');LO=A(41.8,1.0,0)
for g_,n,t,l in pickle.load(open('dt.pkl','rb')):
    if g_=='dart':
        for i in range(6):a=np.pi/2+i*np.pi/3;ob('L dart %d %s'%(i+1,n),t,l,DB if i%2 else DM,c,lambda p,a=a:np.asarray(p)@R3_z(a-np.pi/2+.38).T+A(.071*np.cos(a),.071*np.sin(a),0)+LO)
    elif g_=='mallet':ob('L mallet '+n,t,l,DM,c,lambda p:np.asarray(p)@A([1,0,0],[0,np.cos(.95),-np.sin(.95)],[0,np.sin(.95),np.cos(.95)]).T+A(0,-.004,.216)+LO)
    else:ob('L %s %s'%(g_,n),t,l,DM,c,T(*LO))

QM=lambda t,L:[mat('%s %d'%(t,i),h) for i,h in enumerate(L)]
c=C('Corner Pocket');CO=A(44.4,1.0,0);CM=QM('Cue',['d2d6e0', '8f93a6', 'f0f3f8', 'b4b9c6', '747890', 'd3d7e0', '858a9b', '54586d', 'a9afbd', '4b4a5a', '2e2d3b', '67677a', '1d1c26', '16151d', '1d1c26', '9c4a33', '5d2632', 'c9704a', '22a06a', '15614f', '4fd294', 'f0b83c', 'a8692c', 'ffe58c', '4a3040', '2b1c30', '6d4858', 'f0c98e', 'b07f5a', 'ffe6b8', '39a0e6', '2560a6', '8ad2ff', 'fff3d6', 'c7ab9c', 'ffffff', 'e5323f', '9a1d3a', 'ff6d6c']);CB=[QM('Cue ball%d'%k,b) for k,b in enumerate([['ffd22e', 'c98420', 'fff3b0'], ['2f7fe0', '1f4796', '86c6ff'], ['e5323f', '981c3a', 'ff8a84'], ['7b4bd0', '4a2a86', 'b795f5'], ['ff8a2e', 'b8501f', 'ffc48a'], ['1fa56a', '136049', '84e6b4']])]
for g_,n,t,l in pickle.load(open('cu.pkl','rb')):
    if g_=='ball':
        for i,(y,z) in enumerate([(0,0),(.0433,.025),(.0433,-.025),(.0866,0),(.0866,.05),(.0866,-.05)]):ob('Cue ball %d'%(i+1),t,l,CM+CB[i],c,T(*(A(0,.027+y,-.2+z)+CO)))
    else:ob('Cue %s %s'%(g_,n),t,l,CM,c,T(*({'cue':A(0,.027,.085),'spring':A(0,.027,.193)}.get(g_,A(0,0,0))+CO)))
c=C('Breakfast in Bed');TM_=QM('Toaster',['dfe3ec', '9497ac', 'ffffff', 'b4b9c6', '747890', 'd3d7e0', '858a9b', '54586d', 'a9afbd', '4b4a5a', '2e2d3b', '67677a', '1d1c26', '16151d', '1d1c26', '5cc6e8', '2f7fb8', 'b4ecfb', '2c2a3a', '1a1826', '55526c', 'e9b46a', 'b87a42', 'ffd99a', '8a4a2c', '552a2a', 'b06a3c', 'fff3d6', 'c7ab9c', 'ffffff', 'e5323f', '9a1d3a', 'ff6d6c'])
for sx,ox in((1,46.8),(-1,46.35)):
    for g_,n,t,l in pickle.load(open('tt.pkl','rb')):
        for k in((-1,1) if g_=='toast' else (0,)):
            o_=A(k*.0205,.05,-.166) if g_=='toast' else A(0,.068,-.078) if g_=='lever' else A(0,0,0)
            tt_=np.asarray(t)[:,::-1] if sx<0 else t
            ob('Toaster%d %s %s %d'%(sx,g_,n,k),tt_,l,TM_,c,lambda p,o_=(A(0,-.10,.09) if g_=='plug' else o_),sx=sx,ox=ox:(np.asarray(p)+o_)*A(sx,1,1)+A(ox,1,0))
for sx,ox in((1,46.8),(-1,46.35)):
    P_=[(0,.078,-.02),(0,.076,.03),(0,.04,.065),(0,-.03,.075),(0,-.10,.075)] if False else [(0,.078,.0),(0,.074,.05),(0,.03,.085),(0,-.03,.09),(0,-.10,.09)]
    cu_=bpy.data.curves.new('Toaster%d cord'%sx,'CURVE');cu_.dimensions='3D';cu_.bevel_depth=.0064;s_=cu_.splines.new('NURBS');s_.points.add(4);s_.use_endpoint_u=True
    for k_,q_ in enumerate(P_):s_.points[k_].co=(q_[0]*sx+ox,-q_[2],q_[1]+1,1)
    b_=bpy.data.objects.new('Toaster%d cord'%sx,cu_);cu_.materials.append(TM_[9]);c.objects.link(b_)
c=C('Loose Change');GO=A(48.9,1.0,0);GM_=QM('Gumball',['d2d6e0', '8f93a6', 'f0f3f8', 'b4b9c6', '747890', 'd3d7e0', '858a9b', '54586d', 'a9afbd', '4b4a5a', '2e2d3b', '67677a', '1d1c26', '16151d', '1d1c26', '3f6be0', '283f96', '86aaff', 'e5323f', '9a1d3a', 'ff6d6c', 'd79a5c', '935a3f', 'f3c98c', 'fff3d6', 'c7ab9c', 'ffffff', 'ffd22e', 'c98420', 'fff0a0']);GB_=[mat('Gum '+h,h) for h in 'FF4A5A FFD22E 3AA8F0 49D08A FF8A2E B06CF0 FF7FC0 FFFFFF'.split()]
for g_,n,t,l in pickle.load(open('gu.pkl','rb')):ob('Gumball %s %s'%(g_,n),t,l,GM_,c,T(*({'lid':A(0,.172,-.040),'crank':A(.062,.002,-.040)}.get(g_,A(0,0,0))+GO)))
BPAL=['d2d6e0','8f93a6','f0f3f8','b4b9c6','747890','d3d7e0','858a9b','54586d','a9afbd','4b4a5a','2e2d3b','67677a','1d1c26','16151d','1d1c26']
c=C('Root Bow');BO_=A(51.6,1.0,0);BM_=QM('Bow',BPAL+['f1e4cb','b497a0','fffaf0','3f9a4c','1f5a4a','86d864','63c152','2c7f50','b6ee76','c05cf0','7030a8','f0a8ff','7a4a3a','452a34','a86c4c','ffd95e','e08a30','fff3b0'])
FP_=A(.150,.405,.012)
def rz_(p,a):
    p=np.asarray(p);c_,s_=np.cos(a),np.sin(a);return np.stack([p[:,0]*c_-p[:,1]*s_,p[:,0]*s_+p[:,1]*c_,p[:,2]],1)
for g_,n,t,l in pickle.load(open('rb.pkl','rb')):
    if g_=='petal':
        for i in range(6):ob('Bow petal %d'%(i+1),t,l,BM_,c,lambda p,i=i:rz_(np.asarray(p)+A(0,.01,0),.26-i*np.pi/3)*1.15+FP_+BO_)
    elif g_=='eye':ob('Bow flower %s'%n,t,l,BM_,c,lambda p:np.asarray(p)*1.15+FP_+BO_)
    else:ob('Bow %s %s'%(g_,n),t,l,BM_,c,T(*((A(0,.03,.105) if g_=='arrow' else A(0,0,0))+BO_)))
c=C('Short Fuse');FO_=A(54.4,1.0,0);FB_=BPAL+['f4f1ea','b9b4c6','ffffff','e5323f','9a1d3a','ff6d6c','fff0d2','c7a48f','ffffff','f0b83c','a8692c','ffe58c'];FM_=[QM('Fuse%d'%k,FB_+x) for k,x in enumerate([['2f8fe8','2458b0','8ccdff'],['ffc62e','d08a1c','ffeb9a'],['3ec46a','1f7f58','a4ee9e']])]
for g_,n,t,l in pickle.load(open('fw.pkl','rb')):
    if g_=='rocket':
        for i in range(3):a_=np.pi/2+i*2.0944;ob('Rocket %d %s'%(i+1,n),t,l,FM_[i],c,T(*(A(np.cos(a_)*.0345,np.sin(a_)*.0345,-.412)+FO_)))
    else:ob('Launcher %s'%n,t,l,FM_[0],c,T(*FO_))
cu_=bpy.data.curves.new('Fuse cord','CURVE');cu_.dimensions='3D';cu_.bevel_depth=.0105;s_=cu_.splines.new('NURBS');s_.points.add(4);s_.use_endpoint_u=True
for k_,q_ in enumerate([(0,-.10,-.312),(0,-.16,-.30),(0,-.24,-.24),(0,-.28,-.15),(0,-.25,-.06)]):s_.points[k_].co=(q_[0]+54.4,-q_[2],q_[1]+1,1)
b_=bpy.data.objects.new('Fuse cord',cu_);cu_.materials.append(FM_[0][21]);c.objects.link(b_)
rs_=np.random.RandomState(3);pt_=[]
while len(pt_)<30:
    q_=rs_.uniform(-.082,.082,3);q_[1]=rs_.uniform(-.062,.030)
    if np.linalg.norm(q_)<.081 and all(np.linalg.norm(q_-w)>.030 for w in pt_):pt_.append(q_)
for i,q_ in enumerate(pt_):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,radius=.0222,location=(0,0,0));b_=bpy.context.object;v_=q_+GO+A(0,.172,-.040);b_.location=(v_[0],-v_[2],v_[1]);b_.name='Gumball ball %d'%(i+1);b_.data.materials.append(GB_[i%8]);bpy.ops.object.shade_smooth()
    for cc in list(b_.users_collection):cc.objects.unlink(b_)
    c.objects.link(b_)
c=C('Warrior Cat');CTM=QM('Cat',['d2d6e0', '8f93a6', 'f0f3f8', '9a9ab8', '64648a', 'c6c6dc', '858a9b', '54586d', 'a9afbd', '4b4a5a', '2e2d3b', '67677a', '1d1c26', '16151d', '1d1c26', 'ffe95c', 'd9a93a', 'fff7a8', 'f6f5ff', 'b4b3dc', 'ffffff', 'ffb9bf', 'd98a9c', 'ffd9dc', '8a5654', '5a3440', 'a97370', '7fd07c', '3f9160', 'b4efa0', 'b9f0a0', '7fd07c', 'd8ffc4', '1d1c26', '16151d', '3a3850', 'ff8f8f', 'c85a6a', 'ffc0c0', 'fffaf0', 'c9c3d8', 'ffffff', 'e85a5a', 'a8324a', 'ff8f86', 'c98452', '8a4f34', 'e6ae78'])
AX=.40;SY=1.46;A1=.33;A2=.30;LX=.16
ORG=dict(pel=(0,1.02,0),sp1=(0,1.10,0),chest=(0,1.26,0),head=(0,1.42,0),leaf=(0,1.700,-.010),earR=(.205,1.665,-.010),earL=(-.205,1.665,-.010),upR=(AX,SY,0),loR=(AX,SY-A1,0),hdR=(AX,SY-A1-A2,0),upL=(-AX,SY,0),loL=(-AX,SY-A1,0),hdL=(-AX,SY-A1-A2,0),opL=(-AX,SY-A1-A2,0),thR=(LX,.98,0),thL=(-LX,.98,0),shR=(LX,.52,0),shL=(-LX,.52,0),ftR=(LX,.07,0),ftL=(-LX,.07,0),flapF=(0,.975,-.185),flapB=(0,.975,.185),tails=(0,1.015,-.225),sword=(.85,1.0,0),tass=(.85,1.0,.155),lid=(0,1.512,-.17))
for i in range(6):ORG['tail%d'%i]=(0,.93+i*.05,.17+i*.11)
for g_,n,t,l in pickle.load(open('ct.pkl','rb')):
    if g_!='hdL':ob('Cat %s %s'%(g_,n),t,l,CTM,c,lambda p,g_=g_:np.asarray(p)*2.5+A(*ORG[g_])+A(-7.0,0.03,0))
c=C('The Tank');TKM=QM('Tank',['d2d6e0','8f93a6','f0f3f8','9a9ab8','64648a','c6c6dc','858a9b','54586d','a9afbd','4b4a5a','2e2d3b','67677a','1d1c26','16151d','1d1c26','7c80ff','5350cc','a3a8ff','dedcff','aaa4e2','ffffff','c4f7b8','84cd9c','e6ffdc','fff06a','d8a63e','ffffb4','ffd2cc','d99bb0','ffece8','8fe676','4fae62','b8f8a0','e69678','ac5a52','f6b89c','f47a42','b8482f','ffa470','ffffff','c6c6e4','ffffff','8a5a52','5e3a3c','8a5a52','f2b63a','a8662a','ffe48a','cfeaff','8fb4e6','ffffff','ff8fae','c64f78','ffc4d2'])
TKO=dict(pel=(0,1.02,0),sp1=(0,1.10,0),chest=(0,1.26,0),head=(0,1.71,0),lid=(0,1.752,-.215),pull=(0,1.6,-.372),upR=(.61,1.61,0),loR=(.61,1.11,0),hdR=(.61,.64,0),upL=(-.61,1.61,0),loL=(-.61,1.11,0),hdL=(-.61,.64,0),opL=(-.61,.64,0),fgL=(-.61,.523,0),slap=(-1.35,.95,0),limp=(-1.35,.70,0),pack=(-1.35,.35,0),back=(0,1.26,0),armor=(0,1.10,0),ztab=(-.2465,1.3148,-.56),slugs=(0,1.10,0),pad=(-1.95,-.30,0),brain=(-1.95,.10,0),bkey=(-1.95,.30,.165),bfoot=(-1.884,.10,0),thR=(.125,.98,0),thL=(-.125,.98,0),shR=(.125,.52,0),shL=(-.125,.52,0),ftR=(.125,.07,0),ftL=(-.125,.07,0))
for g_,n,t,l in pickle.load(open('tk.pkl','rb')):
    if g_ not in('hdL','fsL'):ob('Tank %s %s'%(g_,n),t,l,TKM,c,lambda p,g_=g_:np.asarray(p)*2.5+A(*TKO[g_])+A(-3.2,0.03,0))
fmm=bpy.data.materials.new('Bubble film');fmm.use_nodes=True;fb=fmm.node_tree.nodes['Principled BSDF'];fb.inputs['Base Color'].default_value=(.62,.86,1,1);fb.inputs['Alpha'].default_value=.35;fb.inputs['Roughness'].default_value=.05
for bx,by,br in((-212,212,110),(0,286,124),(212,212,110)):
    q_=np.array([-1.35-3.2+bx*.0004,.95+.03+by*.0004,0]);bpy.ops.mesh.primitive_uv_sphere_add(radius=br*.0004,location=(q_[0],-q_[2],q_[1]));bo=bpy.context.object;bo.name='Bubble Slap bubble';bo.data.materials.append(fmm)
    for cc in list(bo.users_collection):cc.objects.unlink(bo)
    c.objects.link(bo)
bpy.context.scene.render.engine='CYCLES'
bpy.ops.wm.save_as_mainfile(filepath='/mnt/user-data/outputs/blender-test/dream-jammers-models.blend',compress=True)
bpy.ops.export_scene.gltf(filepath='/tmp/chk.glb');print('objects',len(bpy.data.objects))
sc=bpy.context.scene;cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=66;co=bpy.data.objects.new('c',cd);sc.collection.objects.link(co);co.location=(26.0,-10,1.6);co.rotation_euler=(np.pi/2,0,0);sc.camera=co
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);sc.cycles.samples=8;sc.render.resolution_x=1200;sc.render.resolution_y=640;sc.view_settings.view_transform='Standard';sc.render.filepath='/tmp/blend.png';bpy.ops.render.render(write_still=True)
