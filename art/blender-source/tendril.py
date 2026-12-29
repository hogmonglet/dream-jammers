import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64,pickle
# measured off the Dec 28 sketch: 1 px = .00169, floor y 1335, centre x 509
K=.00169;X=lambda x:(x-509)*K;H=lambda y:(1335-y)*K
L=A(-.50,.82,.28);L/=np.linalg.norm(L)
BARK,BHI,VINE,LITE,HORN,FACE,LIP,HOL,MOUTH,TOOTH,CUT=range(0,22,2)
def shd(f,lines=None,bias=.36,aow=.55,sc=.09,e=.014):
    def g(p):n=grad(f,p,e);s=((n@L)*.62+(ao(f,p,n,(.02,.05,.09))-1)*aow+bias)*sc;return np.minimum(s,seglines(p,lines)) if lines else s
    return g
def crease(rs,z0=-9,w=.0125):
    def g(p):d=np.min([q(p) for q in rs],axis=0);return np.where((d>.0035)&(p[:,2]>z0),d-w,.05)
    return g
def crown(f,rs,t=.80):return lambda p:np.where(np.min([q(p) for q in rs],axis=0)<.006,(t-grad(f,p,.010)@L)*.05,.05)
def solid(f,lo,hi,vx,tg,col,lines=None,ang=17,mx=.022,rounds=1,paint=None,**k):
    V,T=mesh(f,lo,hi,vx,tg);s=shd(f,lines,**k)
    if lines:V,T=refine(V,T,f,lambda p:seglines(p,lines),.013,3)
    fl=[s]+[q[0] for q in(paint or[])]
    for q in fl:V,T=refine(V,T,f,q,mx,rounds);V,T,_=iso(V,T,q)
    c=V[T].mean(1);lab=np.full(len(T),col)
    for q,cc in(paint or[]):lab=np.where(q(c)<0,cc,lab)
    lab=lab+(s(c)<0);return simplify(V[T],lab,ang)
def onto(f,pts,zs=None):
    P=np.array(pts,float)
    for _ in range(60):
        if zs:P[:,2]-=zs*f(P)*.8
        else:P-=grad(f,P)*f(P)[:,None]*.8
    return [tuple(x) for x in P]
def smooth(pts,n=5):
    P=np.array(pts,float);o=[]
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for t in np.arange(n)/n:o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return [tuple(x) for x in o]+[tuple(P[-1])]
def rope(pts,r,n=5,flat=None):
    P=smooth(pts,n);R=np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(r)),r);return chain(P,R,flat)
def leaf(base,tip,w,nrm=(0,0,1),bend=.15):
    a,b=A(*base),A(*tip);u=b-a;Ln=np.linalg.norm(u);u=u/Ln;n=A(*nrm);n=n-u*(n@u);n/=np.linalg.norm(n);v=np.cross(n,u)
    def f(p):
        q=p-a;t=np.clip(q@u/Ln,0,1);x=q@v;z=q@n-bend*Ln*np.sin(t*np.pi)*.35;hw=w*np.sin(np.pi*np.clip(t,0,1)**.8)**.9+.001;d=np.maximum(np.abs(x)-hw,np.abs(z+np.abs(x)*.35)-.0075);return np.maximum(d,np.maximum(-(q@u),(q@u)-Ln))*.7
    return f,(a,b)
P={}
# ---------------- robe (origin: waist, height .848) ----------------
Y=lambda y:H(y)-.848
sec=[(.235,.185,.150),(.17,.225,.170),(.08,.262,.190),(-.03,.285,.200),(-.12,.265,.190),(-.22,.205,.165),(-.32,.155,.140),(-.42,.130,.125)]
SY=np.array([q[0] for q in sec])[::-1];SX=np.array([q[1] for q in sec])[::-1];SZ=np.array([q[2] for q in sec])[::-1]
def robe0(p):
    y=np.clip(p[:,1],-.42,.235);rx=np.interp(y,SY,SX);rz=np.interp(y,SY,SZ);a=np.arctan2(p[:,0]/rx,p[:,2]/rz)
    k=np.hypot(p[:,0]/rx,p[:,2]/rz);d=(k-1)*np.minimum(rx,rz);return np.maximum(d,np.abs(p[:,1]+.0925)-.3275)
# bark grain: ridges that run down the robe and drift sideways like the drawing
def grain(p,ox=0,k=7.,w=5.):a=np.arctan2(p[:,0],p[:,2]+.02);return np.sin(a*k+1.5*np.sin(p[:,1]*w+a*1.3+ox)+.7*np.sin(p[:,1]*w*2.3+a*2+ox))
base=U([robe0,ell((0,.20,-.01),(.215,.13,.165)),ell((0,-.05,-.03),(.27,.24,.20))],.10)
half=[(.035,Y(700)),(.052,Y(738)),(.108,Y(790)),(.137,Y(850)),(.122,Y(915)),(.080,Y(965)),(.030,Y(1005)),(.017,Y(1055))]
hollow=lambda p:(np.hypot(p[:,0]/.112,(p[:,1]-Y(862)-0*.01)/np.where(p[:,1]>Y(862),.185,.200))**1.0-1)*.10+np.maximum(0,.02-p[:,2])
rims=[]
for s in(-1,1):
    pts=onto(base,[(s*x,y,.3) for x,y in half],1);pts=[(a,b,c+.012) for a,b,c in pts];rims+=rope(pts,[.030,.032,.036,.038,.036,.032,.028,.020],4)
    pts=onto(base,[(s*x,y,.3) for x,y in[(.135,Y(690)),(.165,Y(740)),(.150,Y(790)),(.185,Y(860)),(.172,Y(940)),(.118,Y(1000))]],1);rims+=rope(pts,[.006,.020,.024,.024,.020,.006],3)
robe=U([sub(base,ell((0,Y(868),.215),(.105,.180,.105)),.02),U(rims,.012)],.022)
robeG=lambda p:robe(p)+.0055*(1-grain(p))*np.clip((np.abs(p[:,0])-.12)/.06+(p[:,2]<0),0,1)
hf=lambda p:np.maximum(np.maximum(ell((0,Y(868),.215),(.105,.180,.110))(p)-.006,-(np.min([g(p) for g in rims],axis=0)-.003)),.05-p[:,2])
gm=lambda p:np.where((np.abs(p[:,0])>.14)|(p[:,2]<0),(grain(p)+.80)*.030,.05)
hi_=lambda p:np.where((np.abs(p[:,0])>.13)|(p[:,2]<0),(.90-grain(p))*.028+.0,.05)
LO,HI=(-.36,-.46,-.27),(.36,.30,.33)
P['torso']=[solid(robeG,LO,HI,.0105,950,BARK,paint=[(hi_,BHI),(gm,BARK+1),(crease(rims,.0),BARK+1),(hf,HOL)],ang=25,aow=.35,mx=.040)]

# ---------------- hood and face (origin: neck joint, height 1.357) ----------------
Z=lambda y:H(y)-1.357
hoodo=U([ell((0,Z(450),-.045),(.318,.345,.265)),ell((0,Z(300),-.035),(.235,.27,.225)),cap((0,Z(250),-.03),(0,Z(140),-.01),.13,.040),cap((0,Z(560),-.05),(0,Z(720),-.03),.225,.150)],.12)
opening=lambda p:np.maximum((np.hypot(p[:,0]/.268,(p[:,1]-Z(470))/np.where(p[:,1]>Z(470),.300,.365))-1)*.24,.0-p[:,2])
side=[(.030,Z(715)),(.105,Z(655)),(.200,Z(590)),(.258,Z(520)),(.283,Z(440)),(.270,Z(360)),(.215,Z(300)),(.145,Z(280)),(.085,Z(303)),(.040,Z(355)),(.0,Z(392))]
hr=[]
for s in(-1,1):
    pts=onto(hoodo,[(s*x,y,.35) for x,y in side],1);pts=[(a,b,c+.030) for a,b,c in pts];hr+=rope(pts,[.032,.036,.042,.047,.050,.048,.044,.040,.034,.026,.020],4)
    hr+=rope([(0,Z(118),.035),(s*.052,Z(158),.105),(s*.094,Z(222),.180),(s*.086,Z(290),.225),(s*.040,Z(350),.255),(0,Z(392),.268)],[.020,.030,.034,.032,.027,.020],4)     # crest round the brow gem
    hr+=rope(onto(hoodo,[(s*x,y,.0) for x,y in[(.215,Z(268)),(.245,Z(330)),(.300,Z(410)),(.310,Z(500)),(.265,Z(590)),(.215,Z(650))]]),[.010,.022,.026,.026,.022,.010],3)
crest=ell((0,Z(243),.235),(.064,.150,.085))
hood=U([sub(hoodo,lambda p:opening(p),.02),U(hr,.014)],.024);hood=sub(hood,crest,.012)
hoodG=lambda p:hood(p)+.0055*(1-grain(p,2.1,7.,4.4))*np.clip((.04-p[:,2])/.06,0,1)
inside=lambda p:np.maximum(np.maximum(opening(p)-.010,-(np.min([g(p) for g in hr],axis=0)-.004)),-.02-p[:,2])
cr=lambda p:np.maximum(crest(p)-.004,-(np.min([g(p) for g in hr],axis=0)-.002))
gmh=lambda p:np.where(p[:,2]<.05,(grain(p,2.1,7.,4.4)+.80)*.030,.05);hih=lambda p:np.where(p[:,2]<.05,(.90-grain(p,2.1,7.,4.4))*.028,.05)
P['head']=[solid(hoodG,(-.40,-.36,-.35),(.40,.74,.38),.0115,900,BARK,paint=[(hih,BHI),(gmh,BARK+1),(crease(hr,.0),BARK+1),(inside,HOL+1),(cr,HOL+1)],ang=25,aow=.35,mx=.042)]
P['horn']=[]
for s in(-1,1):
    hp=[(X(395)*-s*-1*1.0 if s<0 else -X(395),Z(262),-.01),(s*.262,Z(228),.0),(s*.292,Z(178),.012),(s*.272,Z(130),.030),(s*.232,Z(100),.05)];hp[0]=(s*.185,Z(262),-.01)
    P['horn'].append(solid(U(rope(hp,[.052,.050,.040,.024,.003],5),.01),(-.36,Z(262)-.08,-.09),(.36,Z(100)+.03,.12),.0072,260,HORN,ang=18,bias=.17,aow=0,paint=[(lambda p,s=s:(p[:,1]-Z(238)-.25*np.abs(np.abs(p[:,0])-.20))*1.0,HOL)]))
P['head']+=P.pop('horn')
face=U([ell((0,Z(440),.030),(.236,.270,.165)),ell((0,Z(585),.050),(.165,.130,.140)),cap((0,Z(640),.045),(0,Z(715),.055),.075,.045)],.09)
EY=[(-1,X(448),Z(450)),(1,X(570),Z(450))]
for s,ex_,ey_ in EY:face=sub(face,ell((ex_,ey_,.215),(.080,.092,.045)),.03)
lipc=[(X(x),Z(y)) for x,y in[(424,552),(450,543),(509,553),(568,543),(594,552),(600,572),(585,603),(552,628),(509,636),(466,628),(433,603),(418,572),(424,552)]]
lp=onto(face,[(x,y,.4) for x,y in lipc],1);lips=U(rope([(a,b,c+.006) for a,b,c in lp],[.0215]*13,3),.006)
mo2=lambda p:np.maximum((np.abs(p[:,0])/.126)**2.6+((Z(583)-p[:,1])/.062)**2*np.where(p[:,1]<Z(583),1,2.6)-1,0*p[:,0]-9)*.04+np.maximum(0,.05-p[:,2])*2
face=sub(face,lambda p:np.maximum(mo2(p),.115-p[:,2]),.012)
no=lambda s:(lambda p:np.maximum((np.sqrt(((p[:,0]-s*.039+(p[:,1]-Z(418))*s*-.42)/.0085)**2+((p[:,1]-Z(418))/.030)**2)-1)*.0085,.12-p[:,2]))
top=lambda p:np.where(p[:,2]>0,(Z(345)-.10*np.abs(np.abs(p[:,0])-.10)*2.2-p[:,1])*.7,.05)       # the hood's shadow across the brow
P['face']=[solid(face,(-.27,-.40,-.16),(.27,.36,.26),.0095,620,FACE,ang=22,aow=.45,bias=.42,mx=.022,rounds=1,paint=[(top,FACE+1),(lambda p:mo2(p)-.002,MOUTH),(no(-1),HOL+1),(no(1),HOL+1)]),
  solid(lips,(-.22,-.24,.05),(.22,.06,.29),.0072,300,LIP,ang=24,aow=.2,rounds=1,bias=.36)]
tz=onto(face,[(0,Z(552),.4)],1)[0][2]
P['face'].append(solid(sub(box_:=(lambda p:np.max(np.abs((p-A(.0,Z(574),tz-.012))/A(.037,.021,.016))-1,axis=1)*.016),lambda p:np.hypot((p[:,0]-.0)/.006,(p[:,1]-Z(589))/.010)*.006-.006,.002),(-.06,Z(574)-.04,tz-.05),(.06,Z(574)+.04,tz+.03),.0042,90,TOOTH,ang=20,aow=0,rounds=0))
# yellow parts keep their own material, so paint and the weak-point flash treat them separately. labels: 0 mid, 1 bronze crescent, 2 highlight
def yel(r,hl,dk):
    f=ell((0,0,0),r);V,T=mesh(f,A(*r)*-1.15,A(*r)*1.15,min(r)*.2,150);a=lambda p:np.maximum(np.hypot((p[:,0]-hl[0])/hl[2],(p[:,1]-hl[1])/hl[3])-1,-p[:,2]*50)*.02;b=lambda p:np.maximum(-(np.hypot(p[:,0]/dk[0],(p[:,1]-dk[1])/dk[2])-1),(p[:,1]+r[1]*.12)*20)*.02
    for q in(b,a):V,T=refine(V,T,f,q,.022,1);V,T,_=iso(V,T,q)
    c=V[T].mean(1);l=np.where(a(c)<0,2,np.where(b(c)<0,1,0));return simplify(V[T],l,18)
P['gemB']=[yel((.066,.128,.045),(.0,.045,.030,.045),(.052,.012,.095))];P['gemU']=[yel((.064,.082,.050),(.0,.030,.030,.030),(.050,.012,.062))]
ez=[onto(face,[(x,y,.4)],1)[0][2] for _,x,y in EY]
P['eye']=[yel((.051,.098,.040),(-.008,.035,.020,.042),(.044,.018,.078))]
# ---------------- vine arms ----------------
sh=[(0,.02,0),(0,-.06,.004),(0,-.16,.004),(0,-.25,.002),(0,-.32,0)]
def lf(cs):
    o=[]
    for b,t,w,n in cs:
        f,(a,e)=leaf(b,t,w,n);mid=[(tuple(a+(e-a)*.08),tuple(a+(e-a)*.5+A(*n)*.02),tuple(e-(e-a)*.1))]
        o.append(solid(f,np.minimum(a,e)-.06,np.maximum(a,e)+.06,.006,70,LITE,[(onto(f,[mid[0][0],mid[0][1],mid[0][2]]),.0035,.002)],ang=22,aow=0,rounds=0,bias=.17))
    return o
uv=U(rope(sh,[.046,.044,.038,.034,.034],4),.01)
gv=lambda p:(np.sin(np.arctan2(p[:,0],p[:,2])*2+p[:,1]*16)-.80)*-.014
P['upperArm']=[solid(uv,(-.07,-.38,-.07),(.07,.09,.07),.0065,240,VINE,ang=18,aow=0,bias=.17,paint=[(gv,BHI+0)],mx=.02)]
# forearm frame = elbow; the arm rests swung out .35 rad, so un-rotate the drawing by that much
ca,sa=np.cos(.35),np.sin(.35)
def el(px,py,z=0):x=(345-px)*K;y=(875-py)*K;return (x*ca+y*sa,-x*sa+y*ca,z)
f1=[el(345,875),el(318,922,.004),el(262,950,.012),el(205,938,.022),(el(172,895,.032)),(el(190,846,.040)),(el(240,828,.046)),(el(280,808,.05))]
HP=el(280,808,.05)
fv=U(rope(f1,[.034,.034,.034,.033,.032,.031,.030,.030],5),.012)
P['forearm']=[solid(fv,A(-.10,-.24,-.06),A(.42,.26,.11),.0072,280,VINE,ang=24,aow=.15,bias=.17,paint=[(lambda p:(np.sin(p[:,0]*30+p[:,1]*22)-.86)*-.014,BHI)],mx=.02)]
dr=[[el(350,862,.03),el(342,985,.034),el(322,1135,.030),el(296,1110,.026),el(276,985,.032),el(246,932,.046)],[el(246,932,.046),el(236,965,.050),el(230,1040,.046),el(212,1045,.044),el(204,985,.050),el(182,925,.060)]]
P['forearm'].append(solid(U([c for d in dr for c in rope(d,[.0155]*6,6)]+[cap(el(346,872,.03),el(350,850,.02),.020,.016)],.008),A(-.16,-.50,-.02),A(.40,.12,.12),.0066,340,LITE,ang=28,aow=0,rounds=0,bias=.17))
P['forearm']+=lf([(el(303,1140,.03),el(190,1204,.05),.034,(0,.25,1)),(el(214,1044,.045),el(166,1074,.06),.015,(0,.2,1))])
hv=lambda px,py,z=0:tuple(A(*el(px,py,z))-A(*HP))
sp=[hv(280,808,.05),hv(262,778,.055),hv(205,752,.062),hv(168,705,.072),hv(164,645,.082),hv(196,598,.090),hv(250,588,.096),hv(306,606,.100),hv(330,655,.100),hv(312,700,.098),hv(262,722,.094),hv(216,708,.090),hv(200,668,.090),hv(222,638,.094),hv(258,640,.098),hv(276,664,.100),hv(262,686,.102),hv(246,676,.104)]
P['curl']=[solid(U(rope(sp,[.030,.029,.029,.028,.027,.026,.025,.024,.023,.021,.019,.017,.015,.013,.011,.009,.007,.006],4),.006),A(*np.min(sp,0))-.05,A(*np.max(sp,0))+.05,.0066,460,VINE,ang=26,aow=0,bias=.17,rounds=1,mx=.024)]
P['curl']+=lf([(hv(152,695,.075),hv(92,648,.085),.018,(0,.2,1)),(hv(274,590,.096),hv(288,548,.10),.014,(.6,0,1))])
# ---------------- split trunk and root feet ----------------
gl=lambda p:np.sin(np.arctan2(p[:,0],p[:,2])*4+2*np.sin(p[:,1]*7))
def bk(f,lo,hi,vx,tg,**k):return solid(f,lo,hi,vx,tg,BARK,ang=28,paint=[(lambda p:(.86-gl(p))*.03,BHI),(lambda p:(gl(p)+.84)*.03,BARK+1)],mx=.04,**k)
P['thigh']=[bk(U(rope([(.0,.06,0),(-.002,-.06,.018),(-.012,-.15,.045),(0,-.218,.06)],[.088,.074,.064,.060],4),.02),(-.13,-.31,-.12),(.13,.18,.16),.0085,300)]
P['shin']=[bk(U(rope([(0,.0,0),(.004,-.08,-.03),(.002,-.16,-.055),(0,-.215,-.072)],[.060,.058,.066,.076],4),.02),(-.12,-.31,-.18),(.12,.10,.10),.0085,300)]
root=lambda a,pts,r:rope([(np.sin(a)*d,y-.074,np.cos(a)*d) for d,y in pts],r,4)
long_=[(0,.085),(.09,.080),(.170,.050),(.235,.125),(.310,.100),(.370,.028),(.430,.022),(.475,.060),(.490,.125)]
P['foot']=[bk(U([ell((0,.0,0),(.080,.075,.080)),*root(1.45,long_,[.078,.070,.060,.050,.044,.038,.031,.020,.004]),*root(.42,[(0,.07),(.09,.06),(.17,.035),(.225,.065),(.275,.022),(.318,.050)],[.066,.056,.044,.032,.022,.004]),
  *root(2.55,[(0,.07),(.09,.06),(.16,.030),(.215,.060),(.262,.024),(.300,.06)],[.066,.054,.042,.031,.021,.004]),*root(-.75,[(0,.06),(.07,.045),(.13,.025),(.18,.035)],[.055,.042,.026,.004])],.030),(-.24,-.12,-.36),(.56,.14,.36),.0095,560,aow=.35)]
lfc,_=leaf((0,H(1160)-.5015+.02,.125),(0,H(1306)-.5015,.165),.041,(0,.2,1),.3)
P['skirt']=[solid(lfc,(-.07,-.50,.05),(.07,-.18,.25),.0055,140,LITE,[(onto(lfc,[(0,H(1175)-.5015,.16),(0,H(1230)-.5015,.18),(0,H(1290)-.5015,.18)]),.004,.002)],ang=22,aow=0,rounds=0,bias=.26)]
P['skirt'].append(bk(U([ell((0,-.03,-.01),(.140,.16,.118))],.02),(-.18,-.22,-.15),(.18,.16,.13),.011,200))
# ---------------- breakup ----------------
OUT={k:(np.concatenate([a for a,_ in v]),np.concatenate([b for _,b in v])) for k,v in P.items()}
rows=[.14,.02,-.10,-.225];hw=[.21,.27,.25,.17];TC=[(s*hw[i]*.62,rows[i],z*.12) for i in range(4) for s in(-1,1) for z in(1,-1)]
Q_,S_,TO,fl=organic(P['torso'],robe,TC,[((0,.205,0),(0,1,0)),((0,-.300,0),(0,-1,0))],.052,.042,15,.0115,.045,CUT,lo=(-.32,-.32,-.24),hi=(.32,.22,.27),flesh=320,fleshlab=(CUT+2,CUT),lip=.013,ang=26)
for i in Q_:OUT['tc%d'%i]=(Q_[i][0]-A(*TO[i]),Q_[i][1])
for k in S_:OUT['tcs%d'%k]=S_[k]
OUT['tfl']=fl
HC=[(0,.52,-.05),(0,.40,.18),(0,.28,-.27),(0,-.06,-.25),(-.27,.22,.03),(.27,.22,.03),(-.20,-.10,.10),(.20,-.10,.10)]
Q_,S_,HO,fl=organic(P['head'],hood,HC,[],.045,.040,15,.012,.050,CUT,seed=4,flesh=320,fleshlab=(CUT+2,CUT),lip=.013,ang=26)
for i in Q_:OUT['hc%d'%i]=(Q_[i][0]-A(*HO[i]),Q_[i][1])
OUT['hfl']=fl
FULL={k:OUT.pop(k) for k in('torso','head')}
pos={'gemB':(0,Z(243),.170),'gemU':(0,Y(885),.182),'eyes':[(x,y,z+.004) for (_,x,y),z in zip(EY,ez)],'hand':HP}
pickle.dump((OUT,TO,HO,FULL,pos),open('t.pkl','wb'))
Q=20000;J={'q':Q,'tc':TO,'hc':HO,'pos':pos,'m':{}}
for k,(t,l) in OUT.items():assert len(t)==0 or np.abs(t).max()*Q<32700,k;J['m'][k]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('t.json','w'),default=float);print({k:len(v[0]) for k,v in FULL.items()},{k:len(v[0]) for k,v in OUT.items() if k[:2] not in('tc','hc')},pos)
