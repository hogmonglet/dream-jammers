# ================= THE TANK, from Colin's class sheet. Sculpted in metres in a bind pose, cut into the player rig's joints =================
exec(open('/home/claude/bl/whead.py').read())
BL,LV,SK,YL,PK,GN,SA,OR,WH,BR=range(5,15)
S=.4                                   # worked at weapon scale, so the shading distances suit
AX=.43;SY=1.53;A1=.42;A2=.42;LX=.145
ORG=dict(pel=(0,1.02,0),sp1=(0,1.10,0),chest=(0,1.26,0),head=(0,1.71,0),lid=(0,1.765,-.165),upR=(AX,SY,0),loR=(AX,SY-A1,0),hdR=(AX,SY-A1-A2,0),upL=(-AX,SY,0),loL=(-AX,SY-A1,0),hdL=(-AX,SY-A1-A2,0),thR=(LX,.98,0),thL=(-LX,.98,0),shR=(LX,.52,0),shL=(-LX,.52,0),ftR=(LX,.07,0),ftL=(-LX,.07,0))
OF=None
def G(n):
    global OF;grp(n);OF=A(*ORG[n])
def P(n,f,mat,lo,hi,vx=.012,tg=900,fld=None,**k):
    o=OF;w=lambda g:(lambda p:g(p/S+o)*S)
    if fld:k['fld']=[(w(a),b,c*S) for a,b,c in fld]
    part(n,w(f),mat,tuple((A(*lo)-o)*S),tuple((A(*hi)-o)*S),vx*S,tg,**k)
sm=lambda k,*F:(lambda p:__import__('functools').reduce(lambda a,b:smin(a,b,k),[f(p) for f in F]))
E_=lambda c,r,rot=None:ell(c,r,rot)
sd=lambda m:m*3+1
def strokes(L_,w=.006):
    q=[(A(*crv(l,16)) if len(l)>2 else A(*l)) for l in L_]
    def f(p):
        d=np.full(len(p),9.)
        for c in q:
            for a,b in zip(c[:-1],c[1:]):
                e=b-a;h=np.clip(((p-a)@e)/max(e@e,1e-9),0,1);d=np.minimum(d,np.linalg.norm(p-a-h[:,None]*e,axis=1))
        return d-w
    return f
def star(c,n,r,up=(0,1,0)):            # the little pinch marks on the padding
    c,n,up=A(*c),A(*n),A(*up);n/=np.linalg.norm(n);u=np.cross(up,n);u/=np.linalg.norm(u);v=np.cross(n,u);o=[]
    for a,l in((.1,1),(1.0,.7),(2.0,.8),(3.1,1),(4.1,.75),(5.2,.7)):d=u*np.cos(a)+v*np.sin(a);o.append([tuple(c+d*r*.28),tuple(c+d*r*l)])
    return o
def onto(f,q):                         # push points onto a surface
    q=np.array(q,float)
    for _ in range(30):q=q-grad(f,q,.004)*f(q)[:,None]*.8
    return q
# ---- jacket
hood_c=(0,1.775,.015)
chestE=E_((0,1.43,.03),(.355,.250,.265));belly=E_((0,1.165,-.02),(.375,.275,.300))
lump=[E_((s*.265,1.590,.035),(.150,.120,.165)) for s in(-1,1)]
roll=lambda p:np.hypot(np.hypot(p[:,0]/1.10,(p[:,2]-.0))-.190,(p[:,1]-1.605)*1.05)-.078
TOR=sm(.022,chestE,belly,*lump,roll)
def curve(q):return onto(TOR,[tuple(v) for v in crv(q,60)])
S1=curve([(-.17,1.32,-.30),(-.235,1.50,-.22),(-.262,1.70,-.03),(-.235,1.62,.18),(-.13,1.42,.28),(.05,1.25,.30),(.24,1.17,.22),(.37,1.20,.03),(.32,1.24,-.16),(.24,1.27,-.28)])
S2=curve([(.10,1.205,.29),(.23,1.03,.21),(.36,1.03,.0),(.33,1.03,-.15),(.24,1.02,-.27)])
dc=lambda Q:(lambda p:np.min([np.linalg.norm(p-a-np.clip(((p-a)@(b-a))/max((b-a)@(b-a),1e-9),0,1)[:,None]*(b-a),axis=1) for a,b in zip(Q[:-1],Q[1:])],0))
D1,D2=dc(S1),dc(S2);DD=lambda p:np.minimum(D1(p),D2(p))
G('chest')
seam=strokes([star(onto(TOR,[(0.13,1.38,.31)])[0],(0.1,0,1),.05)[k] for k in range(6)]+[[tuple(v) for v in onto(TOR,crv([(-.30,1.33,.16),(-.12,1.305,.30),(.12,1.305,.30),(.30,1.33,.16)],14))]]+[[tuple(v) for v in onto(TOR,crv(q,8))] for q in([(.10,1.06,.30),(.03,1.08,.30),(-.03,1.13,.30)],[(-.20,1.02,.25),(-.17,1.07,.26),(-.16,1.12,.27)],[(.27,1.40,-.17),(.24,1.36,-.21),(.17,1.34,-.25)],[(-.06,1.57,.26),(-.02,1.52,.28),(0,1.47,.29)],[(.12,1.60,.24),(.10,1.555,.27),(.09,1.51,.28)])],.0055)
P('jacket',TOR,BL,(-.46,.86,-.36),(.46,1.76,.36),.0135,9000,fld=[(seam,lambda l:np.full_like(l,sd(BL)),.02)],ang=5)
P('strap',lambda p:np.maximum(DD(p)-.050,np.abs(TOR(p)-.004)-.013)-.004,GN,(-.46,.92,-.38),(.46,1.80,.38),.0085,2600,fld=[(lambda p:.0335-DD(p),to(PK),.014)],ang=11)
teeth=lambda p:np.maximum(np.abs(p[:,0])-.022,np.maximum(p[:,1]-1.62,np.abs(TOR(p))-.012)+9*(p[:,2]>0))
P('zip',teeth,MD,(-.05,1.02,-.36),(.05,1.62,-.12),.0085,420,fld=[(lambda p:np.abs(((p[:,1]/.042)%1)-.5)*.042-.0058,to(IN),.012)],ang=10)
zp=poly2([(-.030,.075),(.030,.075),(.062,-.075),(-.062,-.075)])
zt=lambda p:((p-A(0,1.475,-.262))@R3(0,-.30))
P('pull',lambda p:(lambda q:np.minimum(np.maximum(np.maximum(zp(q[:,0],q[:,1]),-np.maximum(np.abs(q[:,0])-.027,np.abs(q[:,1]+.012)-.017)),np.abs(q[:,2])-.012)-.006,np.maximum(np.maximum(np.abs(q[:,0])-.024,np.abs(q[:,1]-.085)-.026),np.abs(q[:,2]-.004)-.018)-.004))(zt(p)),MD,(-.09,1.34,-.36),(.09,1.62,-.16),.0070,900,ang=9)
# ---- hem: two lobes at the front, one roll behind, the shirt peeking out, top of the shorts
G('pel')
hem=sm(.018,E_((.165,.905,-.035),(.205,.185,.245)),E_((-.165,.905,-.035),(.205,.185,.245)),E_((0,.930,.075),(.335,.175,.225)))
P('hem',hem,BL,(-.42,.68,-.33),(.42,1.14,.34),.0130,2600,fld=[(strokes([[tuple(v) for v in onto(hem,crv(q,8))] for q in([(.16,1.00,-.27),(.19,.95,-.28),(.21,.89,-.28)],[(-.15,1.0,-.27),(-.19,.96,-.27),(-.23,.93,-.25)],[(0,.88,.30),(.02,.93,.31),(.01,.98,.31)],[(.17,.86,.26),(.14,.91,.28),(.13,.95,.29)],[(-.2,.85,.25),(-.16,.89,.28),(-.14,.94,.29)])],.0055),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
P('hzip',lambda p:np.maximum(np.maximum(np.abs(p[:,0])-.020,np.abs(p[:,1]-.90)-.12),np.abs(p[:,2]+.215)-.020),MD,(-.04,.76,-.26),(.04,1.04,-.18),.0085,240,fld=[(lambda p:np.abs(((p[:,1]/.042)%1)-.5)*.042-.0058,to(IN),.012)],ang=10)
def tails(p):
    x=np.abs(p[:,0]);z=np.abs(x-.085)*1.25;return np.maximum(np.maximum(.655+z-p[:,1],p[:,1]-.84),np.maximum(np.abs(p[:,2]+.185)-.010,x-.18))-.004
P('shirt',tails,LV,(-.20,.63,-.21),(.20,.86,-.15),.0085,420,ang=10)
P('seat',E_((0,.830,.0),(.265,.155,.200)),SA,(-.30,.66,-.23),(.30,1.0,.23),.0130,700,ang=11)
# ---- bag
G('sp1')
BC=A(.030,1.095,-.335);W=lambda p:(p-BC)
def bagf(p):
    q=W(p);t=np.clip((q[:,1]+.27)/.54,0,1);w=.205+.075*np.sin(t*2.2);h=.268;d=.092
    r=(np.abs(q[:,0]/w)**3.2+np.abs(q[:,1]/h)**3.2+np.abs(q[:,2]/d)**2.4+1e-9)**(1/3.);return (r-1)*.085
def zipc(p):q=W(p);x=q[:,0]-.0;return q[:,1]-(.165+.050*np.cos(np.clip(x/.20,-1,1)*1.5)-.10*x)     # curved mouth of the bag, dropping toward his right
lens=lambda p:np.maximum(np.abs(zipc(p))-.034*np.sqrt(np.clip(1-(W(p)[:,0]/.215)**2,0,1)),np.abs(W(p)[:,0])-.213)
ca,sa_=np.cos(.17),np.sin(.17)
def cr(p):
    q=W(p);x=-(q[:,0]+.045);y=q[:,1]+.055;u=x*ca+y*sa_;v=-x*sa_+y*ca;return np.minimum(np.maximum(np.abs(u)-.128,np.abs(v)-.058),np.maximum(np.abs(u)-.062,np.abs(v)-.122))
def hole(cx,cy,k):
    def f(p):
        q=W(p);x=-(q[:,0]+.045)-cx;y=q[:,1]+.055-cy;r=np.hypot(x,y);a=np.arctan2(y,x);R=.036+.013*np.cos(8*a+k);return np.minimum(r-.0165,np.abs(r-R)-.0042)
    return f
fr=lambda f:(lambda p:np.maximum(f(p),p[:,2]+.36))
bz_=lambda x,y:float(onto(bagf,[(x,y,-.47)])[0][2])
crW=lambda p:np.maximum(np.maximum(cr(p),np.abs(bagf(p)-.004)-.012),p[:,2]+.34)-.003
P('bag',bagf,PK,(-.32,.78,-.46),(.36,1.40,-.22),.0100,2600,fld=[(fr(lambda p:np.abs(cr(p)-.022)-.0045),lambda l:np.full_like(l,sd(PK)),.012),(strokes([[tuple(v) for v in onto(bagf,crv(q,10))] for q in([(.262,1.27,-.36),(.245,1.15,-.40),(.235,1.02,-.40),(.215,.90,-.38)],)],.006),lambda l:np.full_like(l,sd(PK)),.02)],ang=8)
P('cross',crW,GN,(-.20,.85,-.47),(.20,1.24,-.33),.0075,1500,fld=[(lambda p:-.007-cr(p),to(IN),.012)],ang=8)
def sth(cx,cy,k,f0):       # the two ragged holes: a black pip and a spiky rim
    def f(p):
        q=W(p);x=-(q[:,0]+.045)-cx;y=q[:,1]+.055-cy;r=np.hypot(x,y);a=np.arctan2(y,x)
        d=r-.0150 if f0 else np.abs(r-(.034+.013*np.abs(np.cos(4*a+k))**1.5))-.0050
        return np.maximum(np.maximum(d,np.abs(bagf(p)-.012)-.010),p[:,2]+.34)
    return f
P('holes',lambda p:np.min([sth(-.040,-.042,0,1)(p),sth(-.040,-.042,0,0)(p),sth(.045,.040,.7,1)(p),sth(.045,.040,.7,0)(p)],0),IN,(-.15,.94,-.48),(.08,1.14,-.36),.0040,2200,ang=9)
P('mouth',lambda p:np.maximum(np.maximum(lens(p),np.abs(bagf(p)-.002)-.012),p[:,2]+.30)-.002,MD,(-.22,1.16,-.47),(.28,1.36,-.29),.0075,1100,fld=[(lambda p:-.006-lens(p),to(IN),.010)],ang=8)
P('teeth',lambda p:np.min([np.maximum(np.maximum(np.abs(W(p)[:,0]-x)-.0075,np.abs(zipc(p)-(.010 if k%2 else -.010))-.012),np.abs(bagf(p)-.010)-.012) for k,x in enumerate(np.linspace(-.165,.165,16))],0)-.002,LT,(-.18,1.18,-.48),(.24,1.36,-.30),.0055,900,ang=9)
tb=lambda p:((p-A(-.255,1.275,-.378))@R3(2,-.75))
P('tab',lambda p:(lambda q:np.maximum(np.maximum(np.minimum(np.hypot(q[:,0],q[:,1]+.050)-.036,np.maximum(np.abs(q[:,0])-(.018+.010*np.clip((.05-q[:,1])/.1,0,1)),np.abs(q[:,1]-.010)-.060)),.016-np.hypot(q[:,0],q[:,1]+.054)),np.abs(q[:,2])-.011)-.004)(tb(p)),MD,(-.38,1.16,-.42),(-.17,1.38,-.33),.0070,600,ang=9)
# ---- head: hood, tufts, face, horns
G('head')
hood=E_(hood_c,(.262,.250,.252))
fc=A(0,1.752,-.155)
hollow=E_((0,1.752,-.235),(.172,.150,.110))
hd_=lambda p:smax_(hood(p),-hollow(p),.02)
smax_=lambda a,b,k:-smin(-a,-b,k)
P('hood',hd_,BL,(-.30,1.49,-.27),(.30,2.06,.30),.0120,2600,fld=[(strokes([[tuple(v) for v in onto(hood,crv(q,10))] for q in([(0,2.02,-.05),(0,2.00,.12),(0,1.90,.23),(0,1.78,.265)],[(-.13,1.70,.23),(-.10,1.67,.245),(-.05,1.66,.255)],[(.14,1.72,.23),(.12,1.69,.24),(.07,1.67,.25)])],.0055),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
TF=[(0,.150,.070,.052),(.092,.128,.062,.050),(.158,.062,.052,.060),(.166,-.030,.050,.060),(.112,-.104,.064,.048),(.036,-.132,.058,.040)];TF+=[(-x,y,a,b) for x,y,a,b in TF[1:]]
P('fur',lambda p:np.min([E_((x,1.752+y,-.185-.012*(k%2)),(a,b,.055))(p) for k,(x,y,a,b) in enumerate(TF)],0),LV,(-.25,1.54,-.28),(.25,1.98,-.10),.0085,2600,ang=9)
P('face',E_((0,1.750,-.120),(.165,.145,.078)),SK,(-.19,1.58,-.22),(.19,1.92,-.03),.0100,600,ang=10)
P('eyeball',E_((0,1.757,-.178),(.080,.064,.046)),WH,(-.10,1.66,-.24),(.10,1.84,-.12),.0065,900,fld=[(lambda p:np.hypot(p[:,0],p[:,1]-1.748)-.034+9*(p[:,2]>-.18),to(BR),.010),(lambda p:np.hypot(p[:,0],p[:,1]-1.748)-.016+9*(p[:,2]>-.18),to(IN),.008)],ang=9)
def horn(b,t,r,bend=(0,0,0)):
    b,t=A(*b),A(*t);m=(b+t)/2+A(*bend);C=crv([tuple(b),tuple(m),tuple(t)],14);f=U(chain([tuple(c) for c in C],list(np.linspace(r,.006,len(C)))),.003);ax=(t-b);l=np.linalg.norm(ax);ax/=l
    return f,(lambda p:np.min([np.abs((p-b)@ax-l*k-.010*np.sin(6*np.arctan2(p[:,2]-b[2],p[:,0]-b[0])))-.0055 for k in(.28,.52,.74)],0))
for s,n in((1,'hornR'),(-1,'hornL')):
    f,ln=horn((s*.150,1.945,-.055),(s*.235,2.075,-.075),.046,(s*.0,.0,0));P(n,f,YL,(min(s*.08,s*.27),1.87,-.14),(max(s*.08,s*.27),2.11,.01),.0065,420,fld=[(ln,lambda l:np.full_like(l,sd(YL)),.012)],ang=9)
G('lid')                               # hinged at the middle of the eye
P('lid',lambda p:np.maximum(np.maximum(np.abs(E_((0,1.757,-.178),(.087,.071,.053))(p))-.0065,1.757-p[:,1]),p[:,2]+.150),SK,(-.11,1.74,-.25),(.11,1.85,-.13),.0062,520,fld=[(lambda p:p[:,1]-1.7655,to(IN),.012)],ang=9)
# ---- arms: three pads each
def arm(s,t):
    x=s*AX;G('up'+t)
    sh=E_((x+s*.022,SY-.045,.0),(.200,.235,.205));el=E_((x,SY-A1,.0),(.158,.150,.158));mid=E_((x+s*.008,SY-.285,.0),(.172,.150,.172))
    up=sm(.018,sh,mid,el);C=[star(onto(up,[(x+s*.05,SY-.28,.17)])[0],(0,0,1),.045)[k] for k in range(6)]+[star(onto(up,[(x+s*.05,SY-.27,-.17)])[0],(0,0,-1),.045)[k] for k in range(6)]
    th=[]
    if s>0:
        rs=np.random.RandomState(5);cen=A(x+.05,SY+.10,.02)
        for k in range(26):   # ripped, spiky fabric
            a=k*2.399;r=.045+.030*np.sqrt(k);d=A(np.cos(a)*r,0,np.sin(a)*r);q=onto(sh,[tuple(cen+d+A(.03*np.sin(k),0,0))])[0];n=grad(sh,q[None],.004)[0];n=n+rs.normal(size=3)*.35;n/=np.linalg.norm(n);th.append(cap(tuple(q-n*.012),tuple(q+n*(.030+.030*rs.rand())),.020,.003))
    F=(lambda p:np.minimum(up(p),U(th,.006)(p))) if th else up
    P('sleeve',F,BL,(x-.24,SY-.60,-.25),(x+.28,SY+.29,.25),.0110 if th else .0130,4200 if th else 2400,fld=[(strokes(C,.0055),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
    if s>0:
        for k,(b,t_,r) in enumerate([((.005,.175,-.035),(-.035,.330,-.060),.047),((.105,.150,.055),(.150,.300,.085),.050),((.150,.105,-.060),(.235,.205,-.100),.036),((.030,.165,.105),(.035,.285,.165),.040),((.185,.030,.030),(.285,.075,.040),.034),((.120,.045,-.150),(.165,.095,-.230),.032)]):
            f,ln=horn((x+b[0],SY+b[1],b[2]),(x+t_[0],SY+t_[1],t_[2]),r);lo,hi=np.minimum(b,t_)-A(.06,.06,.06),np.maximum(b,t_)+A(.06,.06,.06);P('spike%d'%k,f,YL,tuple(A(x,SY,0)+lo),tuple(A(x,SY,0)+hi),.0070,330,fld=[(ln,lambda l:np.full_like(l,sd(YL)),.012)],ang=9)
    G('lo'+t);y1=SY-A1;fo=sm(.016,E_((x,y1,0),(.158,.150,.158)),E_((x,y1-.200,0),(.150,.155,.152)))
    P('fore',fo,BL,(x-.19,y1-.38,-.19),(x+.19,y1+.18,.19),.0125,1700,fld=[(strokes([[tuple(v) for v in onto(fo,crv(q,8))] for q in([(x+.05,y1-.06,.15),(x+.02,y1-.09,.15),(x+.01,y1-.14,.15)],[(x-.07,y1-.10,-.14),(x-.03,y1-.09,-.15),(x+.02,y1-.10,-.15)])],.0055),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
    def cuff(p):
        a=np.arctan2(p[:,2],p[:,0]-x);r=np.hypot(p[:,0]-x,p[:,2]);h=np.clip((p[:,1]-(y1-.415))/.125,0,1);R=.066+.085*h**1.3+.007*np.cos(12*a);top=y1-.290+.018*np.cos(12*a);return np.maximum(np.abs(r-R)-.013,np.maximum(p[:,1]-top,(y1-.415)-p[:,1]))-.003
    P('cuff',cuff,SA,(x-.19,y1-.44,-.19),(x+.19,y1-.25,.19),.0085,2200,fld=[(lambda p:np.cos(6*np.arctan2(p[:,2],p[:,0]-x))*.012,to(PK),.014)],ang=10)
    P('wrist',tube([(x,y1-.33,0),(x,y1-.43,0)],[.052,.046],8,.004),SK,(x-.08,y1-.50,-.08),(x+.08,y1-.26,.08),.0100,260,ang=11)
arm(1,'R');arm(-1,'L')
# ---- hands, closed round a grip that runs through the joint. Right wraps a handle, left cradles from below
def hand(t,palm,F):
    G('hd'+t);o=OF;a=lambda q:tuple(o+A(*q)*1.22)
    pf=[E_(a(c),tuple(A(*r)*1.22)) for c,r in palm];fs=[tube([a(q) for q in f],[r*1.22 for r in R_],22,.004) for f,R_,_ in F]
    P('hand',sm(.012,*pf,*fs),SK,tuple(o-.17),tuple(o+.17),.0080,2400,ang=10)
    P('claws',mn(*[tube([a(q) for q in c],[.0135*1.22,.0105*1.22,.002],10,.002) for _,_,c in F]),OR,tuple(o-.19),tuple(o+.19),.0065,700,ang=9)
hand('R',[((.022,-.045,.026),(.042,.058,.042)),((.0,.0,.01),(.036,.040,.036))],[([(.045,y,.012),(.050,y-.004,-.030),(.018,y-.006,-.056),(-.026,y-.004,-.046)],[.021,.019,.017,.015],[(-.022,y-.004,-.048),(-.050,y-.002,-.026),(-.058,y,.006)]) for y in(-.012,-.050,-.088)]+[([(.010,.000,.040),(-.030,.012,.030),(-.046,.010,-.012)],[.021,.019,.015],[(-.044,.010,-.008),(-.050,.008,-.036),(-.042,.004,-.062)])])
hand('L',[((0,-.056,.004),(.046,.036,.056)),((-.012,-.040,.030),(.036,.036,.036))],[([(.018,-.062,z),(.052,-.046,z-.004),(.058,-.006,z-.008),(.044,.028,z-.010)],[.021,.019,.017,.015],[(.046,.024,z-.010),(.030,.048,z-.010),(.006,.058,z-.008)]) for z in(-.044,-.006,.032)]+[([(-.026,-.052,.016),(-.054,-.026,-.004),(-.054,.012,-.018)],[.022,.019,.015],[(-.054,.008,-.016),(-.046,.034,-.022),(-.026,.050,-.026)])])
# ---- legs: wide shorts, thin green shins with a knob at the knee and calf, flip-flops
for s,t in((1,'R'),(-1,'L')):
    x=s*LX;G('th'+t)
    def shorts(p,x=x):
        r=np.hypot((p[:,0]-x)*1.0,p[:,2]*.94);R=.128+.026*np.clip((.86-p[:,1])/.36,0,1)+.004*np.cos(5*np.arctan2(p[:,2],p[:,0]-x));o=np.maximum(np.maximum(r-R,.485-p[:,1]),p[:,1]-.97);return np.maximum(o,-np.maximum(r-R+.016,p[:,1]-.56))-.003
    st=[]
    if s<0:st=[(lambda p,x=x:np.min([np.abs((np.arctan2(p[:,2],-(p[:,0]-x))-b)*.14-.014*np.sin(p[:,1]*52))-.0085 for b in(-.75,-.42,-.09)],0)+9*(p[:,1]>.80),to(PK),.013)]
    P('shorts',shorts,SA,(x-.18,.46,-.18),(x+.18,1.0,.18),.0105,1900,fld=st,ang=10)
    P('knee',tube([(x,.62,0),(x,.50,0)],[.060,.058],8,.004),SK,(x-.09,.40,-.09),(x+.09,.70,.09),.0110,260,ang=11)
    G('sh'+t);P('shin',sm(.02,E_((x,.505,-.004),(.066,.070,.070)),E_((x,.335,.012),(.064,.105,.072)),tube([(x,.50,0),(x,.40,.004),(x,.20,0),(x,.075,.0)],[.050,.050,.042,.038],20,.01)),SK,(x-.10,.02,-.10),(x+.10,.60,.11),.0105,1100,fld=[(strokes([[(x-.03,.435,-.066),(x,.425,-.069),(x+.03,.433,-.066)]],.0055),lambda l:np.full_like(l,sd(SK)),.016)],ang=10)
    G('ft'+t);so=poly2([(-.052,.110),(-.046,-.02),(-.066,-.13),(-.050,-.205),(0,-.232),(.050,-.205),(.066,-.13),(.046,-.02),(.052,.110),(0,.128)])
    P('sole',lambda p,x=x:np.maximum(so(p[:,0]-x,p[:,2]),np.abs(p[:,1]-.000)-.012)-.007,OR,(x-.09,-.03,-.26),(x+.09,.03,.15),.0085,600,ang=9)
    P('foot',sm(.016,E_((x,.058,.045),(.046,.052,.058)),E_((x,.042,-.060),(.050,.034,.105)),*[E_((x+dx,.032,-.165+abs(dx-s*.012)*.55),(.0155,.017,.028)) for dx in(-.040,-.013,.013,.040)]),SK,(x-.08,-.0,-.24),(x+.08,.13,.13),.0085,1300,ang=9)
    P('thong',mn(tube([(x-.056,.030,-.040),(x-.036,.078,-.080),(x-.004,.070,-.125),(x-.002,.030,-.150)],[.011]*4,20,.003),tube([(x+.056,.030,-.040),(x+.036,.078,-.080),(x+.004,.070,-.125),(x-.002,.030,-.150)],[.011]*4,20,.003)),LV,(x-.09,.0,-.19),(x+.09,.12,.0),.0070,420,ang=10)
NAME='tk';HIM=(LV,YL);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
