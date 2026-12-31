# ================= THE PSYCHIC, from Colin's class sheet. One melted body with no joints (the game bends it over the rig), plus the loose pieces that swing =================
exec(open('/home/claude/bl/whead.py').read())
PK,LP,GN,DG,RD,BK,SV,GW=range(5,13)          # body pink, braid pink, green, green stripe shade, bead red, black, spoon silver, spoon glow edge
S=.4
K=.00206;im=lambda x,y,z=0:(-(x-268)*K,(1018-y)*K,z)         # sheet pixels to metres
AX=.105;SY=1.125;AD=A(.80,-.60,0)                          # arms are sculpted held out, along AD, and bound that way
LOOPR=(.205,1.500,0);LOOPL=(-.225,1.500,0)
ORG=dict(body=(0,1.0,0),eyes=(0,1.530,-.17),pod=(0,1.70,-.02),teye=(0,1.70,-.02),tpup=(0,1.70,-.02),spr=(0,1.905,-.03),loopR=LOOPR,loopL=LOOPL,curlR=(.10,1.235,.02),curlL=(-.10,1.235,.02),dropR=(.31,1.385,.01),dropL=(-.305,1.385,.01),spoon=(0,0,0),bead=(0,0,0))
src=open('/home/claude/bl/tank.py').read();exec(src[src.index('OF=None'):src.index('# ---- jacket')])
lbl=lambda m,k=0:(lambda l:np.full_like(l,m*3+k))
# ---- the body: a bowling pin that melted. Radii read off the sheet: height, half width, depth, sideways drift
PR=np.array([(.085,.03,.03,.0),(.10,.115,.108,.0),(.14,.168,.156,.0),(.20,.182,.168,.0),(.27,.160,.150,.0),(.38,.134,.128,-.002),(.50,.170,.155,-.004),(.64,.222,.195,-.004),(.74,.232,.202,.0),(.86,.212,.184,.004),(.98,.160,.146,.006),(1.10,.112,.110,.004),(1.20,.098,.100,.0),(1.30,.112,.114,.0),(1.40,.148,.146,.0),(1.50,.180,.174,.0),(1.60,.186,.180,.0),(1.68,.158,.154,.0),(1.74,.095,.095,.0),(1.765,.02,.02,.0)])
from scipy.interpolate import PchipInterpolator
_w,_d,_x=[PchipInterpolator(PR[:,0],PR[:,k],extrapolate=False) for k in(1,2,3)]
FEET=[(-50,.335),(-130,.335),(50,.345),(130,.345)]                                  # four stubby nubs, a leg at each corner
def pin(p):
    y=np.clip(p[:,1],.085,1.765);w,d,x0=_w(y),_d(y),_x(y);x,z=p[:,0]-x0,p[:,2];r=np.sqrt((x/w)**2+(z/d)**2+1e-9);q=(r-1)*np.minimum(w,d)
    sl=np.where(y<.14,.45,np.where(y<.26,.8,.90));return np.maximum(q*sl,np.maximum(p[:,1]-1.765,.085-p[:,1]))
def nub(a,l):                                        # a stub like his mittens: thin where it leaves him, fat and round at the end
    c,s_=np.cos(np.radians(a)),np.sin(np.radians(a));f=tube([(c*.09,.235,s_*.085),(c*.19,.190,s_*.18),(c*(l-.085),.110,s_*(l-.085)),(c*(l-.045),.078,s_*(l-.045))],[.088,.076,.070,.080],18,.004);b=E_((c*(l-.045),.068,s_*(l-.045)),(.090,.070,.090))
    return lambda p:np.maximum(smin(f(p),b(p),.02),.004-p[:,1])
lob=[nub(*f) for f in FEET]
hem=lambda p:sm(.030,pin,lambda p:np.min([f(p) for f in lob],0))(p)
A1,A2,AH=.30,.26,.20
def arm(s):
    d=A(s*AD[0],AD[1],0);o=A(s*AX,SY,0);n=A(s*.60,.80,0);at=lambda t,u=0,z=0:tuple(o+d*t+n*u+A(0,0,z))
    a=tube([tuple(o-d*.04),at(.10),at(.30),at(.50),at(.56)],[.050,.036,.029,.034,.040],26,.004);h=tube([at(.54),at(.62,0),at(.70,0),at(.765,0)],[.037,.052,.064,.050],18,.004)
    t=tube([at(.585,-.02,-.01),at(.605,-.075,-.03),at(.645,-.115,-.045)],[.024,.022,.027],14,.003);return a,h,t
ar=[f for s in(1,-1) for f in arm(s)]
cup=[E_((s*.190,1.505,.0),(.046,.078,.078)) for s in(1,-1)]
base=sm(.035,hem,*ar)
# braids: they wind round him like a wrap, two of them chasing each other up from the hem, with forks that curl the same way (Colin, Dec 30)
def wind(a0,y0,turns,y1,R,wob=.0,ph=0,n=None):
    n=n or max(5,int(abs(turns)*14));t=np.linspace(0,1,n);a=np.radians(a0)+turns*2*np.pi*t;y=y0+(y1-y0)*t+wob*np.sin(t*turns*2*np.pi*1.5+ph)
    q=[(np.cos(k)*float(_w(v))*1.05+float(_x(v)),v,np.sin(k)*float(_d(v))*1.05) for k,v in zip(a,y)];return q,list(np.interp(t,np.linspace(0,1,len(R)),R))
B_=[wind(-150,.17,1.75,1.235,[.010,.023,.027,.028,.027,.025,.022,.018,.005],.018),
 wind(35,.20,1.55,1.13,[.008,.020,.024,.026,.025,.023,.020,.016,.004],.016,1.4),
 *[wind(a0+tn*360*t,y0+(y1-y0)*t,dt,y0+(y1-y0)*t+dy,[.018*k,.018*k,.016*k,.012*k,.003]) for a0,y0,tn,y1,t,dt,dy,k in((-150,.17,1.75,1.235,.30,.30,.015,1),(-150,.17,1.75,1.235,.62,.26,.300,1),(35,.20,1.55,1.13,.42,.24,.265,1),(35,.20,1.55,1.13,.70,.30,.030,.95),(-150,.17,1.75,1.235,.80,.22,-.02,.85))]]
br=[]
for q,r in B_:
    C=crv([tuple(v) for v in onto(hem,q)],max(40,len(q)*4));C=onto(hem,C);R=np.interp(np.linspace(0,1,len(C)),np.linspace(0,1,len(r)),r);N=grad(hem,C,.004);br.append(U(chain([tuple(c) for c in C+N*R[:,None]*.10],list(R)),.004))
braid=lambda p:np.min([f(p) for f in br],0)
# green windows into him, each with a lip
SP=[((212,610),.026,.036,.3),((206,682),.030,.066,.45),((252,730),.016,.024,.5),((356,722),.026,.062,-.3),((313,796),.019,.036,-.4),((201,850),.024,.036,.35)]
sp=[(onto(hem,[im(*c,-.3)])[0],a,b,t) for c,a,b,t in SP]+[(onto(hem,[c])[0],a,b,t) for c,a,b,t in(((.05,.62,.3),.028,.052,.4),((-.17,.58,.3),.022,.036,-.3),((-.06,.44,.3),.018,.028,.2),((.12,.90,.3),.022,.034,-.4),((.24,.66,.05),.024,.045,.2),((-.25,.74,.08),.022,.040,-.2))]
def spot(p):
    o=np.full(len(p),9.)
    for c,a,b,t in sp:
        n=grad(hem,c[None],.004)[0];u=np.cross(A(0,1,0),n);u/=np.linalg.norm(u);v=np.cross(n,u);q=p-c;x,y,z=q@u,q@v,q@n;X=x*np.cos(t)+y*np.sin(t);Y=-x*np.sin(t)+y*np.cos(t);o=np.minimum(o,np.sqrt(((np.sqrt((X/a)**2+(Y/b)**2+1e-9)-1)*min(a,b))**2*np.sign((X/a)**2+(Y/b)**2-1).clip(0,1)+np.maximum(np.abs(z)-.05,0)**2)*1.0+np.where((X/a)**2+(Y/b)**2<1,(np.sqrt((X/a)**2+(Y/b)**2)-1)*min(a,b),0))
    return o
skin=lambda p:base(p)+.012*np.exp(-((spot(p)+.006)/.009)**2)*-1+.013*np.clip(-(spot(p)+.006)/.010,0,1)
full=lambda p:np.minimum(sm(.010,skin,braid)(p),np.min([f(p) for f in cup],0))
fq=lambda q,n=14:[tuple(v) for v in onto(base,crv(q,n))]
smile=[im(203,308,-.2),im(222,334,-.2),im(262,350,-.2),im(303,335,-.2),im(330,309,-.2)]
sml=onto(base,crv(smile,24));smr=np.interp(np.linspace(0,1,len(sml)),[0,.12,.5,.88,1],[.003,.010,.0165,.010,.003])
def grin(p):return np.min(np.linalg.norm(p[:,None]-sml[None],axis=2)-smr[None],1)
# the striped fringe: out of the eye pod, across his left eye, behind the ear cup
FG=onto(base,crv([im(268,215,-.2),im(292,240,-.2),im(325,262,-.2),im(350,292,-.15),im(356,325,-.12)],30));fgr=np.interp(np.linspace(0,1,len(FG)),[0,.25,.6,1],[.028,.055,.050,.008])
fringe=lambda p:U(chain([tuple(c) for c in FG],list(fgr)),.004)(p)
def fcoord(p):                                    # how far across the fringe, for its stripes
    d=np.linalg.norm(p[:,None]-FG[None],axis=2);i=np.argmin(d,1);T_=np.gradient(FG,axis=0);T_/=np.linalg.norm(T_,axis=1)[:,None];N_=grad(base,FG,.004);B=np.cross(T_,N_);return ((p-FG[i])*B[i]).sum(1)
fr_=lambda p:np.maximum(np.maximum(fringe(p),np.abs(base(p)-.004)-.013),9*(p[:,2]>.05))
full2=lambda p:np.minimum(full(p),fr_(p)-.002)
G('body')
P('body',full2,PK,(-.78,-.02,-.60),(.78,1.80,.60),.0125,11500,fld=[
 (lambda p:np.maximum(np.minimum(braid(p)-.004,9.),-(sm(.010,skin,braid)(p)+.02)),lbl(LP),.012),
 (lambda p:np.min([np.min([f(p) for f in ar],0)-.010+9*(np.abs(p[:,0])<.155),np.full(len(p),9.)],0),lbl(LP),.014),
 (lambda p:spot(p)+.007,lbl(GN),.010),(grin,lbl(GN),.009),
 (lambda p:np.min([f(p) for f in cup],0)-.004,lbl(RD),.012),
 (lambda p:fr_(p)-.004,lbl(PK,2),.010),(lambda p:np.maximum(fr_(p)-.004,np.abs(np.abs(fcoord(p))-.026)-.011),lbl(GN),.008)],ang=9)
G('eyes')
ey=[(onto(base,[im(238,271,-.2)])[0],.0190,.066),(onto(base,[im(289,280,-.2)])[0],.0200,.050)]
P('eyes',lambda p:np.min([np.maximum((np.sqrt(((p[:,0]-c[0])/a)**2+((p[:,1]-c[1])/b)**2+1e-9)-1)*a,np.abs(base(p)-.002)-.007) for c,a,b in ey],0),GN,(-.13,1.42,-.24),(.13,1.64,-.08),.0052,420,ang=11)
# ---- the third eye: an upright almond on top of his head
G('pod')
PC=A(im(272,166)[0],im(272,166)[1],-.128)
def alm(p,h,w,dp,c=PC):
    q=p-c;q[:,2]-=.26*q[:,1]      # it leans back off his forehead
    y=np.clip(q[:,1]/h,-1,1);k=np.sqrt(np.clip(1-np.abs(y)**1.7,0,1))+1e-3;return np.maximum((np.sqrt((q[:,0]/(w*k))**2+(q[:,2]/(dp*k))**2+1e-9)-1)*np.minimum(w,dp)*k*.8,(np.abs(q[:,1])-h)*.8)
pod=lambda p:alm(p,.172,.074,.078)
sock=lambda p:np.maximum(alm(p,.128,.047,9.),p[:,2]-PC[2]-.26*(p[:,1]-PC[1]))
P('pod',lambda p:np.maximum(pod(p),-np.maximum(sock(p),pod(p)*-1-.012)),PK,(-.11,1.55,-.28),(.10,1.96,.06),.0070,1100,fld=[(lambda p:sock(p)-.002,lbl(BK),.007)],ang=8)
P('knob',mn(*[E_((PC[0]+s*.068,im(0,118)[1],-.100),(.026,.032,.026)) for s in(1,-1)]),RD,(-.13,1.79,-.15),(.12,1.90,-.05),.0068,260,ang=11)
G('teye');P('teye',lambda p:np.maximum(alm(p,.112,.036,.082),p[:,2]-PC[2]-.26*(p[:,1]-PC[1])+.020),GN,(-.07,1.62,-.26),(.06,1.89,-.10),.0056,360,ang=9)
G('tpup');P('tpup',lambda p:alm(p,.070,.0125,.088),BK,(-.04,1.66,-.26),(.03,1.84,-.16),.0044,240,ang=11)
G('spr');P('spr',mn(tube([im(271,92,-.078),im(262,66,-.078),im(255,42,-.078),im(258,24,-.078)],[.012,.021,.026,.010],16,.003),tube([im(276,92,-.078),im(291,76,-.078),im(306,62,-.078),im(312,44,-.078)],[.012,.016,.021,.010],16,.003)),GN,(-.14,1.88,-.13),(.07,2.09,-.02),.0060,420,ang=10)
# ---- the bead chain, one loop each side: this is the Synapse wire
LP_={'R':([(172,292),(125,280),(117,245),(140,212),(170,196),(166,150),(182,112),(215,97),(248,112)],[((123,222),.056),((162,142),.040)]),'L':([(374,291),(426,276),(424,235),(408,212),(388,196),(378,160),(352,128),(330,120),(300,124)],[((375,157),.054),((407,212),.034)])}
for t,(q,b) in LP_.items():
    G('loop'+t);pts=[im(x,y,0) for x,y in q];pts=[(x,y,-.095*np.clip((y-1.50)/.36,0,1)) for x,y,z in pts];P('cord',tube(pts,[.0135]*len(pts),70,.003),GN,(-.40,1.44,-.15),(.40,1.95,.05),.0074,760,ang=10)
    P('beads',mn(*[E_((im(*c)[0],im(*c)[1],-.095*np.clip((im(*c)[1]-1.50)/.36,0,1)),(r,r*.96,r)) for c,r in b]),RD,(-.42,1.44,-.19),(.42,1.95,.10),.0100,520,fld=[(lambda p,b=b:np.min([np.linalg.norm(p-A(im(*c)[0]+r*.42,im(*c)[1]+r*.45,-.75*r-.02-.095*np.clip((im(*c)[1]-1.50)/.36,0,1)),axis=1)-r*.34 for c,r in b],0),lbl(RD,2),.010)],ang=9)
# ---- the two curls at his neck, striped, with red tips, and a drop that floats off each
for s,t,q in((1,'R',[(214,400),(204,440),(180,462),(150,455),(132,425)]),(-1,'L',[(322,400),(330,440),(352,462),(378,455),(394,428)])):
    G('curl'+t);C=[(im(x,y)[0],im(x,y)[1],z) for (x,y),z in zip(q,(.055,.050,.030,.005,-.005))];CC=np.array(crv(C,30));c=tube(C,[.040,.046,.042,.030,.016],30,.004)
    TT=np.gradient(CC,axis=0);TT/=np.linalg.norm(TT,axis=1)[:,None]
    def ac(p,CC=CC,TT=TT):i=np.argmin(np.linalg.norm(p[:,None]-CC[None],axis=2),1);n=np.cross(TT[i],A(0,0,1));return ((p-CC[i])*n).sum(1)
    P('curl',c,PK,(-.36,1.08,-.08),(.36,1.36,.13),.0088,620,fld=[(lambda p,ac=ac:np.abs(np.abs(ac(p)-.004)-.018)-.0075,lbl(GN),.009)],ang=14)
    e=im(*((124,396) if s>0 else (399,396)));P('tip',E_((e[0],e[1],-.005),(.0225,.052,.0225)),RD,(e[0]-.05,e[1]-.07,-.05),(e[0]+.05,e[1]+.07,.04),.0068,240,ang=10)
    G('drop'+t);e=im(*((115,346) if s>0 else (414,348)));P('drop',E_((e[0],e[1],-.005),(.0165,.024,.0165)),RD,(e[0]-.03,e[1]-.04,-.03),(e[0]+.03,e[1]+.04,.03),.0056,150,ang=11)
G('bead');P('bead',E_((0,0,0),(.05,.05,.05)),RD,(-.07,-.07,-.07),(.07,.07,.07),.0100,240,ang=10)
# ---- the spoon: long as his arm twice over, bowl up
G('spoon')
def spoon(p):
    x,y,z=p[:,0],p[:,1],p[:,2];t=np.clip(y/.78,0,1);w=.021-.010*np.sin(np.clip(t*1.15,0,1)*3.14)**.8+.022*np.exp(-((y-.03)/.075)**2);h=np.maximum(np.sqrt((x/w)**2+(z/(.0125))**2+1e-9)-1,0)*.0125+np.minimum(np.sqrt((x/w)**2+(z/.0125)**2+1e-9)-1,0)*.0125
    h=np.maximum(h,np.maximum(-y-.0,y-.80));c=A(0,.925,0);q=p-c;ro=np.where(q[:,1]>0,.165,.185);e=(np.sqrt((q[:,0]/.118)**2+(q[:,1]/ro)**2+(q[:,2]/.062)**2+1e-9)-1)*.062;ei=(np.sqrt((q[:,0]/.101)**2+(q[:,1]/(ro-.018))**2+((q[:,2]+.016)/.060)**2+1e-9)-1)*.060
    bw=np.maximum(np.maximum(e,-ei),-(q[:,2]+.004)-.0*q[:,1]);return smin(h,bw,.018)
P('spoon',spoon,SV,(-.14,-.02,-.08),(.14,1.11,.08),.0082,1500,fld=[(lambda p:9*(np.abs(p[:,2])<.003)+np.abs(np.sqrt((p[:,0]/.012)**2+((p[:,1]-.035)/.022)**2+1e-9)-1)*.012-.003,lbl(SV,1),.007)],ang=13)
NAME='ps';HIM=(PK,LP,GN,SV);SMO={}
exec(open('/home/claude/bl/wtail.py').read().replace('else:V,T=mesh(f,lo,hi,vx,tg)','else:print("[",g_,n,"]",flush=True);V,T=mesh(f,lo,hi,vx,tg)'))
