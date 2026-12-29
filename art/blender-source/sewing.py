exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
TL,CM,GO,RD,GN,RB=5,6,7,8,9,10
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def at(f,c):c=A(*c);return lambda p:f(p-c)
def curve(P):     # (u,y) straight or (cu,cy,u,y) quadratic
    o=[A(*P[0])]
    for q in P[1:]:
        if len(q)==2:o.append(A(*q))
        else:
            a=o[-1];c=A(q[0],q[1]);b=A(q[2],q[3])
            for t in np.linspace(0,1,9)[1:]:o.append(a*(1-t)**2+c*2*t*(1-t)+b*t*t)
    return [tuple(x) for x in o]
# ================= MACHINE BODY: post = grip, arm = receiver, head = muzzle block =================
grp('body')
B=curve([(-.100,.020),(-.104,.088,-.050,.092),(.10,.076),(.285,.076),(.346,.076,.349,.030),(.349,-.095),(.346,-.112,.330,-.114),(.280,-.114),(.264,-.112,.262,-.095),(.262,-.030),(.258,.002,.215,.004),(.03,.006),(-.012,.002,-.022,-.045),(-.040,-.215),(-.126,-.215),(-.112,-.060)])
P2=poly2(B)
def hw(p):u=-p[:,2];return .0415-.0075*np.exp(-((u-.12)/.10)**2)*(p[:,1]>-.02)-.004*np.clip((-.05-p[:,1])/.15,0,1)
def body(p):a=P2(-p[:,2],p[:,1]);b=(np.abs(p[:,0])-hw(p))*.95;return -smin(-a,-b,.026)
exec(open('/home/claude/bl/inlay.py').read())
part('body',body,TL,(-.05,-.23,-.36),(.05,.10,.14),.0036,2600)
def vine():
    base,hi=[],[]
    def lf(p,a,L=.021,w=.0042,b=.25):x,y=leaf(p,a,L,w,b);hi.extend(x);base.extend(y)
    S=lambda u:(u,.0405+.0062*np.sin((u+.052)*31));us=np.linspace(-.058,.236,60);base.extend(ribT([S(u) for u in us],(.0021-.0009*np.linspace(0,1,60))*np.minimum(1,.15+np.linspace(0,1,60)*9)))
    ang=lambda u:np.arctan(.0062*31*np.cos((u+.052)*31))
    for u,d,L in((-.040,1,.058),(.014,-1,.056),(.066,1,.056),(.116,-1,.056),(.168,1,.052)):base.extend(curl(S(u),ang(u)+d*.18,d,L,20,360,.0018,.0008,n=34,dot=.0024))
    for u,d,L in((-.050,-1,.016),(-.016,-1,.018),(.004,1,.017),(.036,1,.018),(.058,-1,.018),(.092,-1,.018),(.108,1,.017),(.140,1,.017),(.160,-1,.017),(.186,-1,.018),(.208,-1,.016),(.212,1,.016)):lf(S(u),ang(u)+d*.80,L,L*.21,-.3*d)
    lf(S(.235),ang(.235),.019,.0042,0)
    Q=lambda t:(-.079-.017*t+.0055*np.sin(t*7.5),-.084-.106*t);ts=np.linspace(0,1,40);base.extend(ribT([Q(t) for t in ts],(.0019-.0008*ts)*np.minimum(1,.15+ts*8)))
    an=lambda t:np.arctan2(-.106,-.017+.041*np.cos(t*7.5))
    for t,d,L in((.08,1,.044),(.36,-1,.040),(.62,1,.038)):base.extend(curl(Q(t),an(t)+d*.18,d,L,24,400,.0016,.0008,n=30,dot=.0022))
    for t,d,L in((.20,-1,.015),(.30,1,.014),(.52,1,.014),(.60,-1,.014),(.80,-1,.014),(.86,1,.014)):lf(Q(t),an(t)+d*.80,L,L*.21,-.3*d)
    lf(Q(1),an(1),.015,.0036,0);return base,hi
VB,VH=vine();EXTRA['body']=[('vine %s%s'%('LR'[(s+1)//2],n),lay(T_,lambda u,v,s=s:(s*.045,v,-u),'body',(s,0,0),GO*3+h)) for s in(-1,1) for T_,h,n in((VB,0,''),(VH,2,' leaf light'))]
part('foot',box((0,-.240,.080),(.054,.017,.066),.009),CM,(-.07,-.27,0),(.07,-.21,.16),.0038,300)
part('fplate',box((0,-.018,-.3505),(.031,.076,.0055),.006),LT,(-.04,-.11,-.37),(.04,.07,-.34),.0030,360)
for i,y in enumerate((.044,-.082)):part('fs%d'%i,sub(cyl(2,(0,y,-.3575),.0072,.003,.0015),box((0,y,-.361),(.0012,.009,.002),.0003),.0003),DS,(-.012,y-.012,-.368),(.012,y+.012,-.35),.0018,110)
# presser foot: shank, ankle, two toes that kick up
foot=mn(cyl(2,(0,-.056,-.385),.0088,.050,.003),box((0,-.054,-.445),(.0155,.0095,.024),.004),*[U(chain([(s*.0165,-.056,-.462),(s*.0170,-.055,-.545),(s*.0165,-.047,-.568),(s*.0155,-.028,-.592)],[.0068,.0066,.0062,.0040],(1.25,.80,1)),.006) for s in(-1,1)])
part('pfoot',foot,LT,(-.04,-.08,-.61),(.04,-.01,-.33),.0026,900)
part('collar',cyl(2,(0,.006,-.361),.0195,.010,.003),MD,(-.03,-.03,-.38),(.03,.04,-.34),.0026,140)
# tension dial on the left cheek, stitch-length dial on the post (both sides get the post dial)
def cx(c,r,h,rd=.002):return cyl(0,c,r,h,rd)
part('tdisc',cx((-.046,-.020,-.305),.0295,.0055),LT,(-.06,-.06,-.34),(-.03,.02,-.27),.0026,200)
part('tknob',lambda p:np.maximum(np.hypot(p[:,1]+.020,p[:,2]+.305)-(.0185+.0013*np.cos(14*np.arctan2(p[:,1]+.020,p[:,2]+.305)))-(np.abs(p[:,0])-.052)*-.12,np.abs(p[:,0]+.060)-.0095),GO,(-.075,-.05,-.335),(-.045,.01,-.275),.0022,420)
part('tdiscR',cx((.046,-.020,-.305),.0220,.0050),LT,(.03,-.05,-.335),(.06,.01,-.275),.0026,160)
for s in(-1,1):
    part('sdial%d'%s,cx((s*.044,-.052,.055),.0315,.0065),CM,(min(s*.03,s*.06),-.09,.015),(max(s*.03,s*.06),-.01,.095),.0028,240)
    part('sarm%d'%s,spin(box((s*.054,-.052,.055),(.0055,.0225,.0060),.003),0,.6,(s*.054,-.052,.055)),GO,(min(s*.04,s*.07),-.085,.02),(max(s*.04,s*.07),-.02,.09),.0024,140)
# spool pin with cream ends, thread guide
part('pin',cyl(1,(0,.142,-.045),.0048,.062,.0015),LT,(-.02,.06,-.07),(.02,.21,-.02),.0024,120)
for i,y in enumerate((.094,.178)):
    V,T=turn(1,bev([(y-.006,0),(y-.006,.0365),(y+.006,.0365),(y+.006,0)],.003),24);part('sp%d'%i,cyl(1,(0,y,-.045),.0365,.006,.003),CM,(-.045,y-.012,-.09),(.045,y+.012,0),tn=(V+A(0,0,-.045),T))
part('core',cyl(1,(0,.136,-.045),.0125,.040,.001),CM,(-.02,.09,-.07),(.02,.18,-.02),.0034,90)
def tor(c,R,r,ax=2):
    c=A(*c);o=[i for i in range(3) if i!=ax];return lambda p:np.hypot(np.hypot(p[:,o[0]]-c[o[0]],p[:,o[1]]-c[o[1]])-R,p[:,ax]-c[ax])-r
part('guide',mn(tor((0,.092,-.215),.0095,.0030),cyl(1,(0,.079,-.215),.0030,.006,.001)),LT,(-.02,.06,-.225),(.02,.11,-.205),.0020,260)
# foot-pedal stock
rods=mn(*[cap((x,-.024,.115),(x,-.044,.262),.0082,.0082) for x in(-.024,.024)],box((0,-.024,.106),(.036,.015,.016),.005))
part('rods',rods,MD,(-.05,-.07,.08),(.05,.0,.28),.0032,420)
PR=R3(0,.12);pc=(0,-.045,.272)
ped=sub(box(pc,(.052,.094,.0105),.014,PR),lambda p:np.min([box(tuple(A(*pc)+PR@A(0,-.068+i*.0272,.0115)),(.043,.0060,.0040),.002,PR)(p) for i in range(6)],0),.0015)
part('pedal',ped,RB,(-.07,-.16,.23),(.07,.07,.32),.0034,900)
part('axle',cyl(2,(0,.040,.116),.0165,.022,.003),MD,(-.03,.01,.08),(.03,.07,.15),.0030,120)
part('mount',lambda p:np.maximum(np.hypot(p[:,0],p[:,2]+.168)-(.0215+np.clip(-.002-p[:,1],0,.02)*.25),np.abs(p[:,1]+.007)-.011),MD,(-.04,-.03,-.21),(.04,.01,-.13),.0026,200)
part('tguard',lambda p:np.maximum(np.hypot(np.hypot(p[:,1]+.006,p[:,2]+.052)-.036,p[:,0]*.7)-.0052,p[:,1]+.002),DS,(-.02,-.06,-.10),(.02,.01,.0),.0026,320)
part('trig',U(chain([(0,-.0,-.046),(0,-.020,-.053),(0,-.034,-.047)],[.0060,.0055,.0045],(1.4,1,1)),.004),LT,(-.02,-.05,-.07),(.02,.01,-.03),.0020,120)
# ================= NEEDLE BAR (slides) =================
grp('needle')
part('bar',cyl(2,(0,.006,-.400),.0128,.068,.003),LT,(-.02,-.02,-.48),(.02,.03,-.32),.0030,160)
part('clamp',mn(box((0,.006,-.470),(.0170,.0170,.0150),.004),sub(cyl(0,(-.024,.006,-.470),.0072,.010,.002),box((-.034,.006,-.470),(.002,.009,.0013),.0003),.0003)),MD,(-.045,-.02,-.50),(.03,.04,-.44),.0024,360)
part('needle',lambda p:np.maximum(np.hypot(p[:,0],p[:,1]-.006)-np.interp(-p[:,2],[.48,.50,.505,.585,.640],[.0070,.0070,.0050,.0046,.0004]),np.maximum(-.640-p[:,2],p[:,2]+.478)),LT,(-.012,-.01,-.645),(.012,.02,-.47),.0017,260)
# ================= TAKE-UP LEVER =================
grp('lever')
part('lever',mn(U(chain([(-.045,-.010,-.330),(-.047,.050,-.327),(-.047,.098,-.336)],[.0062,.0056,.0050],(.75,1,1)),.004),tor((-.047,.1125,-.338),.0105,.0036,0)),LT,(-.06,-.03,-.36),(-.03,.14,-.31),.0024,520)
# ================= HAND WHEEL (axis z, origin at hub) =================
grp('wheel')
def whl(p):
    r=np.hypot(p[:,0],p[:,1]);a=np.arctan2(p[:,1],p[:,0]);rim=np.hypot(np.maximum(np.abs(r-.0665)-.004,0),np.maximum(np.abs(p[:,2])-.006,0))-.0085;s=np.pi*2/3;d=np.abs((a+s/2)%s-s/2)*np.minimum(r,.05);return smin(rim,np.maximum(np.maximum(d-.0085+.04*(r-.02)*.1,np.abs(p[:,2])-.0055),r-.066),.008)
part('rim',whl,LT,(-.085,-.085,-.02),(.085,.085,.02),.0034,1100)
part('hub',lambda p:np.maximum(np.hypot(p[:,0],p[:,1])-(.0245+.0012*np.cos(16*np.arctan2(p[:,1],p[:,0]))),np.abs(p[:,2]-.004)-.016),GO,(-.03,-.03,-.02),(.03,.03,.03),.0024,420)
part('crank',mn(cyl(2,(.0665,0,.020),.0045,.014,.001),cap((.0665,0,.030),(.0665,0,.046),.0095,.0105)),CM,(.045,-.02,0),(.09,.02,.07),.0026,180)
# ================= TOMATO PINCUSHION (origin at its middle) =================
grp('tomato')
def lob(p):a=np.arctan2(p[:,2],p[:,0]);return .080*np.abs(np.cos(3*a))**7
def tom(p):
    q=p*A(1,1/.80,1);r=np.linalg.norm(q,axis=1);h=np.hypot(q[:,0],q[:,2])/np.maximum(r,1e-6);return (r-.0925*(1-lob(p)*h)+.014*np.exp(-((np.hypot(p[:,0],p[:,2]))/.022)**2))*.78
seam=[]
for i in range(6):
    a=i*np.pi/3;P=np.array([(np.cos(a)*np.cos(b)*.085,np.sin(b)*.073,np.sin(a)*np.cos(b)*.085) for b in np.linspace(-1.45,1.30,16)])
    for _ in range(20):P=P-tom(P)[:,None]*grad(tom,P)
    seam.append(([tuple(x) for x in P],.0019,.0019))
part('tom',tom,RD,(-.105,-.09,-.105),(.105,.09,.105),.0042,1500,lines=[(seam,RD*3+1,.0095)])
def star(p):
    a=np.arctan2(p[:,2],p[:,0]);r=np.hypot(p[:,0],p[:,2]);s=np.pi*2/5;t=np.abs((a+s/2)%s-s/2);w=np.interp(r,[0,.018,.030,.062,.078],[9,.62,.36,.13,.0]);return np.maximum((t-w)*np.maximum(r,.012)*.8,np.abs(tom(p)-.0012)-.0030)
part('leaf',lambda p:np.maximum(star(p),-p[:,1]+.01),GN,(-.09,.02,-.09),(.09,.09,.09),.0028,700)
part('knob',cyl(1,(0,.072,0),.0135,.012,.004),GN,(-.02,.05,-.02),(.02,.09,.02),.0026,110)
NAME='sw';HIM=(TL,RD,CM);SMO={'tomato':9}
exec(open('/home/claude/bl/wtail.py').read())
