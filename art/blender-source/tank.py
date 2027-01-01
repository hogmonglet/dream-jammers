# ================= THE TANK, from Colin's class sheet. Sculpted in metres in a bind pose, cut into the player rig's joints =================
exec(open('/home/claude/bl/whead.py').read())
BL,LV,SK,YL,PK,GN,SA,OR,WH,BR,BZ,FM,BN=range(5,18)
S=.4                                   # worked at weapon scale, so the shading distances suit
AX=.61;SY=1.61;A1=.50;A2=.47;LX=.125
K=.002454;im=lambda x,y,z=0:(-(x-525)*K,(905-y)*K,z)          # his drawing's pixels to metres
ORG=dict(pel=(0,1.02,0),sp1=(0,1.10,0),chest=(0,1.26,0),head=(0,1.71,0),lid=(0,1.752,-.215),pull=(0,1.600,-.372),upR=(AX,SY,0),loR=(AX,SY-A1,0),hdR=(AX,SY-A1-A2,0),upL=(-AX,SY,0),loL=(-AX,SY-A1,0),hdL=(-AX,SY-A1-A2,0),opL=(-AX,SY-A1-A2,0),fgL=(-AX,SY-A1-A2-.117,0),fsL=(-AX,SY-A1-A2,0),slap=(0,0,0),pack=(0,0,0),brain=(0,0,0),back=(0,1.26,0),armor=(0,1.10,0),slugs=(0,1.10,0),pad=(0,0,0),bkey=(0,0,0),bfoot=(0,0,0),limp=(0,0,0),thR=(LX,.98,0),thL=(-LX,.98,0),shR=(LX,.52,0),shL=(-LX,.52,0),ftR=(LX,.07,0),ftL=(-LX,.07,0))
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
    q=[(A(*l) if len(l)>12 or len(l)<3 else A(*crv(l,16))) for l in L_]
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
hood_c=(0,1.730,-.005)
chestE=E_((0,1.485,.035),(.495,.300,.325));belly=E_((.012,1.165,-.035),(.522,.300,.385))
lump=[E_((.355,1.655,.045),(.215,.165,.200)),E_((-.370,1.640,.050),(.205,.190,.205))]
CH_=A(0,1.585,-.335)                    # where the zip closes the hood
def pucker(p):                          # cloth gathering into the slider
    q=p-CH_;d=np.linalg.norm(q*A(1,1,.8),axis=1);a=np.arctan2(q[:,1],q[:,0]);return .010*np.cos(9*a+.6)*np.exp(-((d-.105)/.062)**2)*(p[:,2]<-.1)*np.clip((1.585-p[:,1])/.03,0,1)
FOLD=[[(.018,1.560,-.36),(.070,1.525,-.38),(.150,1.475,-.36)],[(-.018,1.560,-.36),(-.075,1.520,-.38),(-.160,1.485,-.36)],[(.026,1.572,-.36),(.110,1.560,-.35),(.205,1.550,-.30)],[(-.026,1.572,-.36),(-.105,1.565,-.35),(-.200,1.545,-.30)],[(.012,1.545,-.36),(.036,1.480,-.39),(.075,1.400,-.38)],[(-.012,1.545,-.36),(-.040,1.485,-.39),(-.085,1.405,-.38)]]
roll=lambda p:np.hypot(np.hypot(p[:,0]/1.16,(p[:,2]+.02)*1.05)-.225,(p[:,1]-1.575)*1.05)-.088
T00=sm(.030,chestE,belly,*lump,roll);_f=[tube([tuple(v) for v in onto(T00,q)],[.026,.031,.006],16,.004) for q in FOLD]
T0=T00
TOR=lambda p:T0(p)+pucker(p)-.010*np.sin(p[:,0]*9+1.2)*np.sin(p[:,1]*7+.4)*np.cos(p[:,2]*6)
def curve(q):return onto(TOR,[tuple(v) for v in crv(q,60)])
S1=curve([(-.20,1.34,-.38),(-.29,1.50,-.30),(-.365,1.80,-.02),(-.33,1.66,.24),(-.18,1.44,.36),(.06,1.27,.38),(.32,1.19,.28),(.52,1.22,.03),(.46,1.26,-.20),(.33,1.29,-.33)])
S2=curve([(.14,1.22,.36),(.33,1.05,.26),(.50,1.02,.0),(.46,1.01,-.18),(.33,1.00,-.33)])
dc=lambda Q:(lambda p:np.min([np.linalg.norm(p-a-np.clip(((p-a)@(b-a))/max((b-a)@(b-a),1e-9),0,1)[:,None]*(b-a),axis=1) for a,b in zip(Q[:-1],Q[1:])],0))
D1,D2=dc(S1),dc(S2);DD=lambda p:np.minimum(D1(p),D2(p))
G('chest')
seam=strokes([star(onto(TOR,[(0.13,1.38,.31)])[0],(0.1,0,1),.05)[k] for k in range(6)]+[[tuple(v) for v in onto(TOR,crv([(-.30,1.33,.16),(-.12,1.305,.30),(.12,1.305,.30),(.30,1.33,.16)],14))]]+[[tuple(v) for v in onto(TOR,crv(q,8))] for q in([(.10,1.06,.30),(.03,1.08,.30),(-.03,1.13,.30)],[(-.20,1.02,.25),(-.17,1.07,.26),(-.16,1.12,.27)],[(.27,1.40,-.17),(.24,1.36,-.21),(.17,1.34,-.25)],[(-.06,1.57,.26),(-.02,1.52,.28),(0,1.47,.29)],[(.12,1.60,.24),(.10,1.555,.27),(.09,1.51,.28)])],.0085)
P('jacket',TOR,BL,(-.62,.82,-.48),(.62,1.90,.42),.0160,9500,fld=[(seam,lambda l:np.full_like(l,sd(BL)),.02)],ang=5)
P('strap',lambda p:np.maximum(DD(p)-.060,np.abs(TOR(p)-.004)-.013)-.004,GN,(-.60,.90,-.48),(.62,1.92,.46),.0100,3000,fld=[(lambda p:.041-DD(p),to(PK),.014)],ang=11)
teeth=lambda p:np.maximum(np.abs(p[:,0])-.026,np.maximum(p[:,1]-1.60,np.abs(TOR(p))-.013)+9*(p[:,2]>0))
P('folds',lambda p:np.min([f(p) for f in _f],0),BL,(-.26,1.36,-.46),(.26,1.62,-.20),.0085,1500,ang=6)
P('zip',teeth,MD,(-.05,1.25,-.46),(.05,1.62,-.22),.0085,420,fld=[(lambda p:np.abs(((p[:,1]/.042)%1)-.5)*.042-.0058,to(IN),.012)],ang=10)
# ---- hem: two lobes at the front, one roll behind, the shirt peeking out, top of the shorts
G('pel')
hem=sm(.018,E_((.190,.880,-.045),(.225,.205,.285)),E_((-.180,.870,-.045),(.218,.210,.285)),E_((0,.915,.070),(.385,.190,.275)))
P('hem',hem,BL,(-.48,.62,-.38),(.48,1.16,.40),.0140,3000,fld=[(strokes([[tuple(v) for v in onto(hem,crv(q,8))] for q in([(.16,1.00,-.27),(.19,.95,-.28),(.21,.89,-.28)],[(-.15,1.0,-.27),(-.19,.96,-.27),(-.23,.93,-.25)],[(0,.88,.30),(.02,.93,.31),(.01,.98,.31)],[(.17,.86,.26),(.14,.91,.28),(.13,.95,.29)],[(-.2,.85,.25),(-.16,.89,.28),(-.14,.94,.29)])],.0085),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
P('hzip',lambda p:np.maximum(np.maximum(np.abs(p[:,0])-.020,np.abs(p[:,1]-.90)-.12),np.abs(p[:,2]+.250)-.020),MD,(-.04,.76,-.30),(.04,1.04,-.21),.0085,240,fld=[(lambda p:np.abs(((p[:,1]/.042)%1)-.5)*.042-.0058,to(IN),.012)],ang=10)
def tails(p):
    x=np.abs(p[:,0]);z=np.abs(x-.085)*1.25;return np.maximum(np.maximum(.620+z-p[:,1],p[:,1]-.84),np.maximum(np.abs(p[:,2]+.200)-.010,x-.18))-.004
P('shirt',tails,LV,(-.20,.59,-.23),(.20,.86,-.17),.0085,420,ang=10)
P('seat',E_((0,.830,.0),(.250,.155,.200)),SA,(-.30,.66,-.23),(.30,1.0,.23),.0130,700,ang=11)
# a group of its own on the chest joint
G('back')
RL=.43
def rl(p):                                  # distance from the roll's centre line, angle round it (0 = facing back and up), position along
    x=np.clip(p[:,0],-.6,.6);cy=1.335-.30*x*x;cz=.462-.42*x*x;y=p[:,1]-cy;z=p[:,2]-cz;return np.hypot(y,z),np.arctan2(y,z)-.42,p[:,0]
Rr=lambda x:.128-.020*np.exp(-((np.abs(x)-.245)/.026)**2)+.004*np.cos(x*26)
def rollf(p):
    q,a,x=rl(p);e1=(q-Rr(x))*.93+.022;e2=np.abs(x)-RL+.022;return np.hypot(np.maximum(e1,0),np.maximum(e2,0))+np.minimum(np.maximum(e1,e2),0)-.022
def spir(p):
    q,a,x=rl(p);return np.where(np.abs(x)>RL-.020,(np.abs(((q/.036-a/(2*np.pi))%1)-.5)-.13)*.036,.05)
P('roll',rollf,PK,(-.48,1.12,.24),(.48,1.50,.64),.0100,3000,fld=[(lambda p:np.abs(np.abs(p[:,0])-.345)-.034,to(SA),.014),(spir,to(BR),.007)],ang=8)
def rcr(p):q,a,x=rl(p);v=a*.128;return np.minimum(np.maximum(np.abs(x)-.100,np.abs(v)-.036),np.maximum(np.abs(x)-.036,np.abs(v)-.100))
P('rcross',lambda p:np.maximum(rcr(p),np.abs(rollf(p)-.004)-.011)-.004,GN,(-.14,1.18,.42),(.14,1.52,.66),.0072,1100,fld=[(lambda p:-.009-rcr(p),lambda l:np.full_like(l,GN*3+2),.008)],ang=9)
def rst(p):q,a,x=rl(p);return np.maximum(np.abs(q-.113)-.013,np.abs(np.abs(x)-.245)-.024)-.003
P('rstrap',rst,GN,(-.30,1.12,.24),(.30,1.50,.64),.0085,1100,ang=10)
# the straps go from the roll over the shoulders and down to the plate in front, so front and back are one vest
for s_ in(1,):                              # (his own cross-body strap already does this job on the other side)
    C_=[tuple(v) for v in onto(lambda p:TOR(p)-.008,crv([(s_*.245,1.40,.40),(s_*.250,1.52,.34),(s_*.262,1.66,.22),(s_*.285,1.78,.02),(s_*.275,1.66,-.20),(s_*.245,1.50,-.30),(s_*.225,1.38,-.38)],40))]
    P('yoke%s'%('R' if s_>0 else 'L'),tube(C_,[.027]*4,44,.003),GN,(min(0,s_*.40)-.04,1.28,-.46),(max(0,s_*.40)+.04,1.90,.50),.0085,1100,ang=9)
    bk=onto(lambda p:TOR(p)-.024,[(s_*.236,1.445,-.335)])[0]
    P('buckle%s'%('R' if s_>0 else 'L'),lambda p,b=bk:np.maximum(np.maximum(np.maximum(np.abs(p[:,0]-b[0])-.046,np.abs(p[:,1]-b[1])-.034),-np.maximum(np.abs(p[:,0]-b[0])-.026,np.abs(p[:,1]-b[1])-.014)),np.abs(TOR(p)-.030)-.014)-.003,MD,(s_*.236-.08,1.38,-.46),(s_*.236+.08,1.52,-.24),.0066,420,ang=10)
# ---- ARMOR: the pouch is the padded front of a vest. A steel plate wraps his belly behind it; what hit him is still stuck in it
G('armor')
AC=A(0,1.125,0)
def aout(p):x,y=p[:,0]-AC[0],p[:,1]-AC[1];return ((np.abs(x/.455)**3.2+np.abs(y/.372)**3.2+1e-9)**(1/3.2)-1)*.40
ash=lambda p:TOR(p)-.032
DN=[(-.345,1.330,.034),(.398,1.010,.040),(.372,1.300,.026),(-.360,1.010,.020)]          # dents in the rim
DP=[onto(lambda p:TOR(p)-.050,[(x,y,-.30)])[0] for x,y,_ in DN]
dent=lambda p:np.min([np.linalg.norm(p-c,axis=1)-d[2] for c,d in zip(DP,DN)],0)
def plate(p):
    e1=aout(p)+.014;e2=np.abs(ash(p))-.020+.014;d=np.hypot(np.maximum(e1,0),np.maximum(e2,0))+np.minimum(np.maximum(e1,e2),0)-.014
    return smax_(np.maximum(d,p[:,2]+.02),-dent(p),.010)
smax_=lambda a,b,k:-smin(-a,-b,k)
P('steel',plate,MD,(-.52,.72,-.52),(.58,1.52,.0),.0100,4200,fld=[(lambda p:np.abs(aout(p)+.026)-.007,to(DS),.010),(lambda p:dent(p)-.004,to(DS),.008)],ang=8)
rv=[]
for k in range(14):
    a_=k/14*2*np.pi+.18;x_=AC[0]+.408*np.sign(np.cos(a_))*np.abs(np.cos(a_))**.72;y_=AC[1]+.325*np.sign(np.sin(a_))*np.abs(np.sin(a_))**.72
    if min(np.hypot(x_-d[0],y_-d[1]) for d in DN)<.07:continue
    q=onto(lambda p:TOR(p)-.052,[(x_,y_,-.30)])[0];rv.append(E_(tuple(q),(.017,.017,.017)))
P('rivets',lambda p:np.min([f(p) for f in rv],0),LT,(-.50,.74,-.54),(.56,1.50,-.02),.0070,900,ang=12)
def slug(c,n,r_):                            # a bullet squashed flat, petals and all
    c,n=A(*c),A(*n);n/=np.linalg.norm(n);u=np.cross(A(0,1,0),n);u/=np.linalg.norm(u);v=np.cross(n,u)
    def f(p):
        q=p-c;x,y,h=q@u,q@v,q@n;a=np.arctan2(y,x);R_=r_*(1+.22*np.cos(5*a+1));rr=np.hypot(x,y);return np.minimum(np.maximum(rr-R_,np.abs(h-.25*rr)-.0055),np.maximum(rr-r_*.52,np.abs(h-.012)-.012))-.0015
    return f
SL=[slug(c-grad(TOR,c[None],.004)[0]*.004,grad(TOR,c[None],.004)[0],d[2]*.80) for c,d in zip(DP[:3],DN[:3])]
G('slugs')
P('slugs',lambda p:np.min([f(p) for f in SL],0),BZ,(-.46,.92,-.54),(.52,1.42,-.04),.0050,1500,ang=10)
# ---- bag
G('sp1')
BC=A(0,1.080,-.440);W=lambda p:(p-BC)
def bagf(p):
    q=W(p);t=np.clip((q[:,1]+.31)/.62,0,1);w=.275+.105*np.sin(.25+t*2.0);h=.305;d=.118
    r=(np.abs(q[:,0]/w)**3.0+np.abs(q[:,1]/h)**3.0+np.abs(q[:,2]/d)**2.3+1e-9)**(1/3.);return (r-1)*.105-.006*np.sin(q[:,0]*13+.5)*np.sin(q[:,1]*11)
def zipc(p):q=W(p);x=q[:,0];return q[:,1]-(.178+.062*np.cos(np.clip(x/.30,-1,1)*1.5)-.13*x)
ZW=.232                                 # half width of the opening
lens=lambda p:np.maximum(np.abs(zipc(p))-.050*np.sqrt(np.clip(1-(W(p)[:,0]/(ZW+.002))**2,0,1)),np.abs(W(p)[:,0])-ZW)
ca,sa_=np.cos(.07),np.sin(.07);CX,CY=0,-.092
def crl(p):q=W(p);x=-(q[:,0]-CX);y=q[:,1]-CY;return x*ca+y*sa_,-x*sa_+y*ca
def cr(p):u,v=crl(p);return np.minimum(np.maximum(np.abs(u)-.190,np.abs(v)-.088),np.maximum(np.abs(u)-.092,np.abs(v)-.178))
rim=lambda f:(lambda p:np.maximum(f(p),p[:,2]+.40))
# two bullet holes: real openings, cloth torn outwards into curling points
HLN=[(-.086,-.070,.030,8,3),(.066,.058,.026,7,9)];HO=[]
for cx,cy,r0,n,sdn in HLN:
    x,y=cx*ca-cy*sa_,cx*sa_+cy*ca;c=onto(bagf,[tuple(BC+A(CX-x,CY+y,-.13))])[0];nn=grad(bagf,c[None],.004)[0];nn/=np.linalg.norm(nn);u=np.cross(A(0,1,0),nn);u/=np.linalg.norm(u);HO.append((c+nn*.027,nn,u,np.cross(nn,u),r0,n,np.random.RandomState(sdn)))
def shaft(p,g=0):return np.min([np.maximum(np.hypot((p-c)@u,(p-c)@v)-r0-g,np.abs((p-c)@nn+.035)-.066) for c,nn,u,v,r0,_,_ in HO],0)
def flaps():
    F=[]
    for c,nn,u,v,r0,n,rs in HO:
        a=0
        for k in range(n):
            a+=2*np.pi/n*(.78+.44*rs.rand());L_=r0*rs.uniform(1.45,2.45);w0=r0*np.pi/n*rs.uniform(1.25,1.55);hi=r0*rs.uniform(.95,1.45);cu=rs.uniform(1.9,2.7);tw=rs.uniform(-.25,.25)
            def f(p,c=c,nn=nn,u=u,v=v,a=a,L_=L_,w0=w0,hi=hi,cu=cu,r0=r0,tw=tw):
                q=p-c;x,y,h=q@u,q@v,q@nn;s=x*np.cos(a)+y*np.sin(a)-r0*.90;w=-x*np.sin(a)+y*np.cos(a)-tw*np.clip(s,0,1);t=np.clip(s/L_,0,1);h0=hi*np.sin(t*cu)+.10*np.abs(w);return np.maximum(np.maximum(np.abs(w)-w0*(1-t)**.85-.0006,np.abs(h-h0+.003)-.0062)*.75,np.maximum(-s,s-L_))-.0012
            F.append(f)
    return F
FP=flaps()
deep=lambda p:shaft(p,.004)
P('bag',lambda p:smax_(bagf(p),-shaft(p),.004),PK,(-.40,.74,-.62),(.48,1.42,-.30),.0110,3600,fld=[(lambda p:np.full(len(p),-1.),lambda l:np.full_like(l,PK*3),9.),(lambda p:p[:,1]-.915-.35*np.abs(p[:,0]-.04)**1.6-.010*np.sin(p[:,0]*17),lambda l:np.full_like(l,sd(PK)),.016),(deep,to(IN),.010)],ang=7)
crW=lambda p:np.maximum(np.maximum(cr(p),np.abs(bagf(p)-.005)-.013),p[:,2]+.40)-.004
P('cross',lambda p:np.maximum(crW(p),-shaft(p)),GN,(-.25,.76,-.63),(.25,1.22,-.44),.0075,2600,fld=[(lambda p:np.full(len(p),-1.),lambda l:np.full_like(l,GN*3),9.),(lambda p:-.0045-cr(p),lambda l:np.full_like(l,sd(GN)),.008),(deep,to(IN),.008)],ang=8)
_q=[(-.190,-.088),(-.092,-.088),(-.092,-.178),(.092,-.178),(.092,-.088),(.190,-.088),(.190,.088),(.092,.088),(.092,.178),(-.092,.178),(-.092,.088),(-.190,.088)];_st=[]
for k_ in range(12):                    # thread round the edge of the patch
    a_,b_=A(*_q[k_]),A(*_q[(k_+1)%12]);n_=int(round(np.linalg.norm(b_-a_)/.036));e_=(b_-a_)/max(n_,1);w_=A(-e_[1],e_[0]);w_=w_/np.linalg.norm(w_)*.017
    for i_ in range(n_):
        g=[]
        for t_ in(.25,.75):q_=a_+e_*(i_+t_)+w_;x_,y_=q_[0]*ca-q_[1]*sa_,q_[0]*sa_+q_[1]*ca;v_=onto(bagf,[tuple(BC+A(CX-x_,CY+y_,-.13))])[0];g.append(tuple(v_+A(0,0,-.0335)))
        if min(np.linalg.norm(A(*g[0])-h_[0]) for h_ in HO)<.075:continue
        _st.append(cap(g[0],g[1],.0052,.0052))
P('stitch',lambda p:np.min([f(p) for f in _st],0),PK,(-.25,.76,-.64),(.25,1.22,-.44),.0056,2200,ang=16)
P('torn',lambda p:np.min([f(p) for f in FP],0),GN,(-.27,.74,-.70),(.27,1.22,-.46),.0050,5200,ang=9)
HS=[slug(c+nn*-.012,nn,r0*.86) for c,nn,u,v,r0,_,_ in HO]
P('caught',lambda p:np.min([f(p) for f in HS],0),BZ,(-.22,.82,-.64),(.22,1.18,-.42),.0045,900,ang=10)
zy=lambda x:.178+.062*np.cos(np.clip(x/.30,-1,1)*1.5)-.13*x
def onbag(x,y):v=onto(bagf,[tuple(BC+A(x,y,-.13))])[0];n=grad(bagf,v[None],.004)[0];return v,n/np.linalg.norm(n)
P('mouth',lambda p:np.maximum(np.maximum(lens(p)-.010,np.abs(bagf(p)-.002)-.012),p[:,2]+.34)-.002,MD,(-.30,1.14,-.62),(.40,1.40,-.33),.0080,1500,fld=[(lambda p:.004+lens(p),to(IN),.009)],ang=8)
# teeth sit on both lips, bite towards the middle, and close up as they get to the slider
_zt=[]
for k,x in enumerate(np.linspace(-ZW+.012,ZW-.016,21)):
    up_=k%2==0;hh=.050*np.sqrt(max(0,1-(x/(ZW+.002))**2));y=zy(x)+(1 if up_ else -1)*(hh-.006);v,n=onbag(x,y);d_=(zy(x+.004)-zy(x-.004))/.008;tx=A(1,d_,0);tx-=n*(tx@n);tx/=np.linalg.norm(tx);_zt.append((v+n*.022,tx,np.cross(n,tx)*(1 if np.cross(n,tx)[1]>0 else -1)*(-1 if up_ else 1),n))
for x in(-ZW-.052,-ZW-.066,-ZW-.080):v,n=onbag(x,zy(x));tx=A(1,-.13,0);tx/=np.linalg.norm(tx);_zt.append((v+n*.012,tx*.62,np.cross(n,tx),n))
def zteeth(p):
    d=np.full(len(p),9.)
    for c,t,b,n in _zt:q=p-c;d=np.minimum(d,np.maximum(np.maximum(np.abs(q@t)-.0088,np.abs(q@b-.005)-.0175),np.abs(q@n)-.0140))
    return d-.0022
P('teeth',zteeth,LT,(-.36,1.12,-.62),(.36,1.42,-.33),.0058,2600,ang=9)
# the slider straddles the end of the opening; the loop on top of it carries the tab
sv,sn=onbag(-ZW-.012,zy(-ZW-.012));st_=A(-1,-(zy(-ZW+.03)-zy(-ZW-.03))/.06,0);st_=st_-sn*(st_@sn);st_/=np.linalg.norm(st_);sb=np.cross(sn,st_)
def slid(p):
    q=p-sv-sn*.016;a,b,h=q@st_,q@sb,q@sn;w=.034-.24*a                         # wide where the lips come in, narrow where they leave
    body=np.maximum(np.maximum(np.abs(a)-.040,np.abs(b)-w),np.abs(h)-.016)-.006;loop=np.maximum(np.hypot(np.hypot(a,h-.018)-.022,b)-.0085,-(h+.002));return np.minimum(body,loop)
P('slid',slid,MD,(-.34,1.18,-.62),(-.12,1.42,-.36),.0060,1300,fld=[(lambda p:np.maximum(np.abs((p-sv)@sb)-.005,-((p-sv)@sn-.018))+9*(((p-sv)@sn)>.045),to(DS),.007)],ang=9)
v,n=onbag(ZW+.006,zy(ZW+.006));P('stop',box(tuple(v+n*.010),(.012,.024,.012),.005),MD,tuple(v-.06),tuple(v+.06),.0065,160,ang=10)
ZP=sv+sn*.052;print('ZTAB pivot',[round(float(x),4) for x in ZP-A(*ORG['sp1'])]);ORG['ztab']=tuple(ZP)
G('ztab')                                  # hangs from the loop and swings
def ztab(p):
    q=p-ZP;x,y,z=q[:,0],q[:,1],q[:,2]+.004;ring=np.maximum(np.abs(np.hypot(x,y+.018)-.021)-.0075,np.abs(z)-.0075);w=.022+.022*np.clip((-y-.03)/.13,0,1)
    bl=np.maximum(np.maximum(np.minimum(np.hypot(x,y+.150)-.047,np.maximum(np.abs(x)-w,np.abs(y+.092)-.056)),.021-np.hypot(x*1.2,y+.154)),np.abs(z)-.0105)-.004;return np.minimum(ring,bl)
P('tab',ztab,MD,tuple(ZP-A(.08,.24,.05)),tuple(ZP+A(.08,.04,.05)),.0062,1100,ang=9)
# ---- head: hood, tufts, face, horns
G('head')
hood=E_(hood_c,(.305,.236,.290))
fc=A(0,1.752,-.155)
smax_=lambda a,b,k:-smin(-a,-b,k)
hollow=E_((0,1.762,-.300),(.268,.172,.150))
_im0=im
def im(x,y,z=0):                       # from here on his face drawing is opened out round the eye
    X,Y,Z_=_im0(x,y,z);k=np.clip((Y-1.600)/.06,0,1);return (X*(1+.10*k),1.752+(Y-1.752)*(1+.16*k),Z_)
hd_=lambda p:smax_(hood(p)-.006*np.sin(p[:,0]*11+.6)*np.sin(p[:,2]*9+1),-hollow(p),.03)
P('hood',hd_,BL,(-.36,1.44,-.36),(.36,2.02,.34),.0140,3200,fld=[(strokes([[tuple(v) for v in onto(hood,crv(q,10))] for q in([(0,1.965,-.05),(.006,1.93,.13),(-.004,1.84,.25),(.004,1.73,.285)],[(-.16,1.66,.24),(-.12,1.63,.255),(-.06,1.62,.265)],[(.17,1.68,.24),(.14,1.65,.25),(.08,1.63,.265)],[(.20,1.90,.06),(.23,1.87,.10),(.24,1.82,.13)])],.0060),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
# the fur follows his swoops: two big curls meeting in a peak, round cheeks, and two long sweeps that run down into the zip
zf=lambda x:-.268+.62*x*x
def lobe(cx,cy,rx,ry,rot=0,dz=0):
    x,y,_=im(cx,cy);t=np.radians(rot);c_=A(x,y,zf(x)+dz);R=A([np.cos(t),-np.sin(t),0],[np.sin(t),np.cos(t),0],[0,0,1])
    e=E_((0,0,0),(rx*K,ry*K,.062));return lambda p:e((p-c_)@R)
def sweep(Q,R_):
    C=[(im(x,y)[0],im(x,y)[1],zf(im(x,y)[0])+dz) for x,y,dz in Q];return tube(C,[v*K for v in R_],30,.012)
FR=[lobe(462,141,58,31,14),lobe(560,139,58,31,-14,.004),lobe(415,176,31,39,-8),lobe(613,176,30,41,8),lobe(438,143,30,26,20,.010),lobe(588,143,30,26,-20,.008),
    sweep([(402,205,0),(428,228,-.004),(460,243,-.020),(497,256,-.056)],[25,25,21,13]),sweep([(624,204,0),(600,227,-.004),(568,243,-.020),(533,256,-.056)],[25,25,21,13])]
FURF=sm(.010,*FR)
P('fur',lambda p:FURF(p)-.0045*np.sin(p[:,0]*46+p[:,1]*31)*np.sin(p[:,1]*52-p[:,2]*20),LV,(-.36,1.52,-.40),(.36,1.98,-.12),.0095,3400,fld=[(strokes([[tuple(v) for v in onto(FURF,[(im(x,y)[0],im(x,y)[1],-.36) for x,y in q])] for q in([(430,232),(455,234),(480,240)],[(418,216),(440,224),(460,229)],[(600,231),(575,234),(550,240)],[(610,215),(588,224),(568,229)],[(440,128),(455,134),(464,146)],[(585,126),(570,133),(562,145)])],.0045),lambda l:np.full_like(l,sd(LV)),.014)],ang=8)
P('face',E_((0,1.758,-.170),(.258,.170,.100)),SK,(-.28,1.58,-.29),(.28,1.94,-.05),.0110,700,ang=9)
EY=lambda g=0:E_((0,1.752,-.218),(.152+g,.110+g,.066+g))
P('eyeball',EY(),WH,(-.18,1.62,-.31),(.18,1.89,-.13),.0075,1100,fld=[(lambda p:np.hypot(p[:,0],p[:,1]-1.740)-.066+9*(p[:,2]>-.22),to(BR),.010),(lambda p:np.hypot(p[:,0],p[:,1]-1.740)-.034+9*(p[:,2]>-.22),to(IN),.008),(lambda p:np.hypot(p[:,0]-.026,p[:,1]-1.768)-.013+9*(p[:,2]>-.22),to(WH),.006)],ang=8)
P('under',lambda p:np.maximum(np.maximum(np.abs(EY(.004)(p))-.0070,p[:,1]-1.690-1.1*p[:,0]**2),p[:,2]+.18),SK,(-.18,1.61,-.32),(.18,1.80,-.15),.0068,360,ang=9)
# the hood's two edges come together under the chin and are held by the slider
for s_,n in((1,'lipR'),(-1,'lipL')):
    P(n,tube([(s_*.265,1.655,-.175),(s_*.190,1.600,-.258),(s_*.100,1.572,-.312),(s_*.036,1.566,-.340),(s_*.014,1.530,-.348)],[.028,.038,.036,.028,.020],30,.008),BL,(min(0,s_*.34)-.03,1.47,-.42),(max(0,s_*.34)+.03,1.72,-.12),.0095,900,fld=[(strokes([[(s_*.05,1.625,-.365),(s_*.10,1.622,-.352)],[(s_*.045,1.590,-.375),(s_*.10,1.585,-.355)]],.0045),lambda l:np.full_like(l,sd(BL)),.014)],ang=6)
P('slider',mn(box((0,1.600,-.358),(.044,.026,.028),.010),box((0,1.566,-.352),(.030,.024,.022),.008),box((0,1.606,-.388),(.013,.017,.012),.005)),MD,(-.08,1.51,-.43),(.08,1.65,-.29),.0065,600,fld=[(lambda p:np.maximum(np.abs(p[:,1]-1.600)-.005,p[:,2]+.375),to(DS),.008)],ang=9)
def horn(b,t,r,bend=(0,0,0)):
    b,t=A(*b),A(*t);m=(b+t)/2+A(*bend);C=crv([tuple(b),tuple(m),tuple(t)],14);f=U(chain([tuple(c) for c in C],list(np.linspace(r,.006,len(C)))),.003);ax=(t-b);l=np.linalg.norm(ax);ax/=l
    return f,(lambda p:np.min([np.abs((p-b)@ax-l*k-.010*np.sin(6*np.arctan2(p[:,2]-b[2],p[:,0]-b[0])))-.0055 for k in(.28,.52,.74)],0))
for s,n in((1,'hornR'),(-1,'hornL')):
    f,ln=horn((s*.205,1.875,-.115),(s*(.300 if s>0 else .285),(2.000 if s>0 else 2.025),-.150),.050,(s*.006,.010,0));P(n,f,YL,(min(s*.12,s*.35),1.79,-.22),(max(s*.12,s*.35),2.08,-.03),.0065,420,fld=[(ln,lambda l:np.full_like(l,sd(YL)),.012)],ang=9)
for k,(b,t_,r_) in enumerate([((0,1.950,.045),(0,2.085,.095),.052),((0,1.885,.185),(0,1.985,.285),.048),((0,1.770,.262),(0,1.815,.385),.042)]):   # spines down the back of the hood
    f,ln=horn(b,t_,r_,(0,.012,0));lo,hi=np.minimum(b,t_)-A(.06,.06,.06),np.maximum(b,t_)+A(.06,.06,.06);P('spine%d'%k,f,YL,tuple(lo),tuple(hi),.0065,360,fld=[(ln,lambda l:np.full_like(l,sd(YL)),.012)],ang=9)
G('lid')                               # hinged at the middle of the eye
P('lid',lambda p:np.maximum(np.maximum(np.abs(EY(.008)(p))-.0075,1.752-p[:,1]),p[:,2]+.18),SK,(-.19,1.73,-.33),(.19,1.90,-.15),.0070,560,fld=[(lambda p:p[:,1]-1.7625,to(IN),.012)],ang=8)
OF0=A(*ORG['pull']);G('pull')                              # hangs from the slider and swings
zp=poly2([(-.044,-.022),(.044,-.022),(.090,-.172),(-.090,-.172)])
P('pull',lambda p:(lambda q:np.minimum(np.maximum(np.maximum(zp(q[:,0],q[:,1]),-np.maximum(np.abs(q[:,0])-.038,np.abs(q[:,1]+.105)-.024)),np.abs(q[:,2]+.014)-.012)-.008,np.maximum(np.maximum(np.abs(np.maximum(np.abs(q[:,0])-.016,np.abs(q[:,1]+.006)-.018))-.009,np.abs(q[:,2]+.010)-.010),-9)-.003))(p-OF0),MD,(-.12,1.40,-.42),(.12,1.65,-.34),.0075,900,ang=9)
# ---- arms: three pads each
def arm(s,t):
    x=s*AX;G('up'+t)
    sh=E_((x+s*.012,SY+(.005 if s>0 else -.020),.005),((.292,.300,.285) if s>0 else (.285,.285,.280)));el=E_((x,SY-A1,.0),(.188,.160,.186));mid=E_((x+s*(.018 if s>0 else .004),SY-(.345 if s>0 else .330),.004),((.222,.158,.215) if s>0 else (.230,.170,.222)))
    up=sm(.018,sh,mid,el);C=[star(onto(up,[(x+s*.05,SY-.34,.21)])[0],(0,0,1),.045)[k] for k in range(6)]+[star(onto(up,[(x+s*.05,SY-.33,-.21)])[0],(0,0,-1),.045)[k] for k in range(6)]
    th=[]
    if s>0:
        rs=np.random.RandomState(5);cen=A(x+.06,SY+.12,.02)
        for k in range(38):   # ripped, spiky fabric
            a=k*2.399;r=.050+.036*np.sqrt(k);d=A(np.cos(a)*r,0,np.sin(a)*r);q=onto(sh,[tuple(cen+d+A(.03*np.sin(k),0,0))])[0];n=grad(sh,q[None],.004)[0];n=n+rs.normal(size=3)*.35;n/=np.linalg.norm(n);th.append(cap(tuple(q-n*.012),tuple(q+n*(.036+.038*rs.rand())),.026,.003))
    F=(lambda p:np.minimum(up(p),U(th,.006)(p))) if th else up
    P('sleeve',F,BL,(x-.34,SY-.70,-.34),(x+.38,SY+.40,.34),.0125 if th else .0130,4200 if th else 2400,fld=[(strokes(C,.0075),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
    if s>0:
        for k,(b,t_,r) in enumerate([((-.030,.270,-.040),(-.085,.455,-.075),.060),((.085,.255,.060),(.110,.415,.090),.060),((.185,.205,-.060),(.275,.330,-.105),.045),((.030,.235,.155),(.030,.375,.235),.048),((.250,.110,.040),(.375,.175,.060),.044),((.165,.120,-.205),(.225,.185,-.310),.042),((.150,.090,.215),(.200,.140,.320),.040)]):
            f,ln=horn((x+b[0],SY+b[1],b[2]),(x+t_[0],SY+t_[1],t_[2]),r);lo,hi=np.minimum(b,t_)-A(.06,.06,.06),np.maximum(b,t_)+A(.06,.06,.06);P('spike%d'%k,f,YL,tuple(A(x,SY,0)+lo),tuple(A(x,SY,0)+hi),.0070,330,fld=[(ln,lambda l:np.full_like(l,sd(YL)),.012)],ang=9)
    if s>0:
        fl=[];rs=np.random.RandomState(3)
        for (b,n_,r0) in[((-.030,.272,-.040),7,.066),((.085,.262,.060),7,.066),((.185,.205,-.060),6,.050),((.030,.235,.155),6,.054)]:
            c0=onto(sh,[(x+b[0],SY+b[1],b[2])])[0];nn=grad(sh,c0[None],.004)[0];nn/=np.linalg.norm(nn);u_=np.cross(nn,A(0,0,1));u_/=np.linalg.norm(u_);v_=np.cross(nn,u_)
            for k in range(n_):a_=k/n_*6.283+rs.rand()*.5;q=c0+(u_*np.cos(a_)+v_*np.sin(a_))*r0*rs.uniform(.85,1.15)+nn*.012;q_r=rs.uniform(.026,.040);fl.append(E_(tuple(q),(q_r,q_r,q_r)))
        P('fluff',sm(.010,*fl),LV,(x-.16,SY+.10,-.20),(x+.32,SY+.36,.28),.0085,1700,ang=9)
    G('lo'+t);y1=SY-A1;fo=sm(.018,E_((x,y1,0),(.188,.160,.186)),E_((x+s*.006,y1-.212,.004),(.206,.190,.202)))
    P('fore',fo,BL,(x-.25,y1-.45,-.25),(x+.25,y1+.20,.25),.0130,2000,fld=[(strokes([[tuple(v) for v in onto(fo,crv(q,8))] for q in([(x+.05,y1-.08,.18),(x+.02,y1-.11,.18),(x+.01,y1-.16,.18)],[(x-.07,y1-.12,-.17),(x-.03,y1-.11,-.18),(x+.02,y1-.12,-.18)])],.0085),lambda l:np.full_like(l,sd(BL)),.02)],ang=6)
    def cuff(p):
        a=np.arctan2(p[:,2],p[:,0]-x);r=np.hypot(p[:,0]-x,p[:,2]);h=np.clip((p[:,1]-(y1-.475))/.165,0,1);R=.070+.116*h**1.3+.008*np.cos(12*a);top=y1-.310+(.024+.010*np.sin(3*a+s))*np.cos(12*a);return np.maximum(np.abs(r-R)-.014,np.maximum(p[:,1]-top,(y1-.475)-p[:,1]))-.003
    P('cuff',cuff,SA,(x-.25,y1-.51,-.25),(x+.25,y1-.25,.25),.0095,2400,fld=[(lambda p:np.cos(6*np.arctan2(p[:,2],p[:,0]-x))*.012,to(PK),.014)],ang=10)
    P('wrist',tube([(x,y1-.36,0),(x,y1-.48,0)],[.056,.052],8,.004),SK,(x-.09,y1-.56,-.09),(x+.09,y1-.28,.09),.0100,260,ang=11)
arm(1,'R');arm(-1,'L')
# ---- hands, closed round a grip that runs through the joint. Right wraps a handle, left cradles from below
def hand(t,palm,F):
    G('hd'+t);o=OF;a=lambda q:tuple(o+A(*q)*1.45)
    pf=[E_(a(c),tuple(A(*r)*1.45)) for c,r in palm];fs=[tube([a(q) for q in f],[r*1.45 for r in R_],22,.004) for f,R_,_ in F]
    P('hand',sm(.012,*pf,*fs),SK,tuple(o-.20),tuple(o+.20),.0090,2400,ang=10)
    P('claws',mn(*[tube([a(q) for q in c],[.0135*1.45,.0105*1.45,.002],10,.002) for _,_,c in F]),OR,tuple(o-.21),tuple(o+.21),.0072,700,ang=9)
hand('R',[((.022,-.045,.026),(.042,.058,.042)),((.0,.0,.01),(.036,.040,.036))],[([(.045,y,.012),(.050,y-.004,-.030),(.018,y-.006,-.056),(-.026,y-.004,-.046)],[.021,.019,.017,.015],[(-.022,y-.004,-.048),(-.050,y-.002,-.026),(-.058,y,.006)]) for y in(-.012,-.050,-.088)]+[([(.010,.000,.040),(-.030,.012,.030),(-.046,.010,-.012)],[.021,.019,.015],[(-.044,.010,-.008),(-.050,.008,-.036),(-.042,.004,-.062)])])
hand('L',[((0,-.056,.004),(.046,.036,.056)),((-.012,-.040,.030),(.036,.036,.036))],[([(.018,-.062,z),(.052,-.046,z-.004),(.058,-.006,z-.008),(.044,.028,z-.010)],[.021,.019,.017,.015],[(.046,.024,z-.010),(.030,.048,z-.010),(.006,.058,z-.008)]) for z in(-.044,-.006,.032)]+[([(-.026,-.052,.016),(-.054,-.026,-.004),(-.054,.012,-.018)],[.022,.019,.015],[(-.054,.008,-.016),(-.046,.034,-.022),(-.026,.050,-.026)])])
# ---- his free left hand: open and relaxed, kept small. Palm and thumb, then the fingers on their own hinge
HWD,HLN=.86,.60                                   # width and length against the drawing (Colin: full size was far too big)
hq=lambda q:A(q[0]*HWD,q[1]*HLN,-q[2]*.8)          # curls towards the palm (+z); the back of the hand is -z
def fing(o,Q,R_):return tube([tuple(o+hq(q)) for q in Q],[r*.86 for r in R_],30,.004)
G('opL');o=OF
P('palm',sm(.022,E_(tuple(o+hq((-.002,-.142,-.003))),(.080*HWD,.128*HLN,.042)),tube([tuple(o+A(0,.02,0)),tuple(o+A(0,-.05,0))],[.050,.046],8,.004),fing(o,[(.030,-.055,-.002),(.098,-.085,-.016),(.136,-.128,-.034),(.146,-.172,-.052)],[.038,.032,.030,.024])),SK,tuple(o+A(-.11,-.22,-.09)),tuple(o+A(.16,.08,.10)),.0072,1300,ang=8)
P('claw',fing(o,[(.146,-.164,-.050),(.147,-.194,-.062),(.136,-.226,-.074)],[.0205,.0165,.002]),OR,tuple(o+A(.06,-.18,-.04)),tuple(o+A(.18,-.05,.12)),.0052,240,ang=9)
G('fgL');o=OF
FQ=[([(-.044,.020,.002),(-.066,-.080,-.012),(-.062,-.180,-.040),(-.040,-.272,-.074)],1.0),([(-.002,.020,-.002),(-.010,-.090,-.020),(-.010,-.205,-.052),(-.004,-.318,-.094)],1.05),([(.040,.022,.002),(.044,-.075,-.012),(.034,-.170,-.038),(.024,-.250,-.066)],.96)]
P('fing',lambda p,o=o:np.min([f(p) for f in[U(chain([tuple(o+hq(q)) for q in crv(Q,24)],[.88*k*(.0300+.0045*np.cos(t*2*np.pi*2.0)-.006*t)*min(1,.62+t*2.6) for t in np.linspace(0,1,len(crv(Q,24)))]),.004) for Q,k in FQ]],0),SK,tuple(o+A(-.12,-.24,-.07)),tuple(o+A(.10,.06,.13)),.0066,2000,ang=8)
P('claws',mn(*[fing(o,[A(*Q[-1])*1.0+A(0,.012,.004),A(*Q[-1])+A(.002,-.034,-.018),A(*Q[-1])+A(.010,-.078,-.020)],[.0215*k,.0175*k,.002]) for Q,k in FQ]),OR,tuple(o+A(-.10,-.29,-.03)),tuple(o+A(.09,-.10,.14)),.0054,700,ang=9)
# a real fist for the slappers: knuckles lead (-y), fingers curl under to the palm side (+z), thumb across them
G('fsL');o=OF
FF=[[(x*.92,-.085,-.030),(x,-.140,-.024),(x*1.02,-.162,.020),(x*1.0,-.142,.070),(x*.95,-.100,.080),(x*.92,-.078,.052)] for x in(-.057,0,.057)]
fz_=lambda q:tube([tuple(o+A(*p_)) for p_ in q],[.031,.035,.034,.031,.028,.024],26,.004)
P('hand',sm(.012,E_(tuple(o+A(0,-.075,.002)),(.084,.070,.046)),tube([tuple(o+A(0,.02,0)),tuple(o+A(0,-.05,0))],[.050,.052],8,.004),*[fz_(q) for q in FF]),SK,tuple(o+A(-.12,-.21,-.08)),tuple(o+A(.12,.08,.13)),.0078,2600,ang=9)
P('thumb',tube([tuple(o+A(*q)) for q in[(.066,-.035,.010),(.098,-.075,.050),(.066,-.112,.104),(.012,-.118,.116)]],[.032,.031,.028,.024],24,.004),SK,tuple(o+A(-.03,-.16,-.04)),tuple(o+A(.15,.01,.16)),.0072,700,ang=9)
P('claw',tube([tuple(o+A(*q)) for q in[(.022,-.118,.117),(-.012,-.119,.120),(-.044,-.114,.112)]],[.0195,.0155,.002],12,.002),OR,tuple(o+A(-.07,-.15,.08)),tuple(o+A(.05,-.08,.15)),.0055,240,ang=9)
# ---- THE BUBBLE SLAP. Started from Colin's sketch (brass, one long finger slot, bubbles on the knuckles); he asked for three bubbles
# and gave Claude a free hand to improve on it: arched over the knuckles, a flared cup holding each bigger bubble, a fat rounded palm bar.
# x along the knuckles, y towards the bubbles, z through the band
BK=.00040;SBC=[(-212,212,110,-.36),(0,286,124,0),(212,212,110,.36)]
G('slap')
def band(p):
    q=p/BK;u,v,w=q[:,0],q[:,1]+.00062*q[:,0]**2,q[:,2]
    hz=50+16*np.clip((-v-40)/90,0,1)                                        # thicker towards the palm
    sx=np.maximum(np.abs(u)-150,0);o=np.hypot(sx,v+10)-152;s2=np.hypot(sx,v+4)-80
    e=np.maximum(o,-s2)+20;h=np.abs(w)-hz+20
    d=np.hypot(np.maximum(e,0),np.maximum(h,0))+np.minimum(np.maximum(e,h),0)-20
    bar=np.hypot(np.hypot(np.maximum(np.abs(u)-120,0),v+122),w)-62           # the bar he squeezes
    d=smin(d,bar,22)
    U0,V0=q[:,0],q[:,1]
    for x,y,r,t in SBC:
        a=(U0-x)*np.sin(t)+(V0-y)*np.cos(t);b=np.hypot((U0-x)*np.cos(t)-(V0-y)*np.sin(t),w)   # along the cup, and out from it
        k=np.clip((a+r*1.45)/(r*.80),0,1);R=48+(r*.757+19-48)*k**1.5
        e1=(b-R)*.85+7;e2=np.maximum(a+r*.63,-(a+r*1.6))+7;c=np.hypot(np.maximum(e1,0),np.maximum(e2,0))+np.minimum(np.maximum(e1,e2),0)-7+5
        d=smin(d,c-5,16)
    for x,y,r,t in SBC:d=np.maximum(d,-(np.sqrt((U0-x)**2+(V0-y)**2+w**2)-r-2))
    return np.maximum(d,-s2-0*u)*BK
def lipb(p):                                                                  # a bright edge on each cup
    q=p/BK;return np.min([np.abs((q[:,0]-x)*np.sin(t)+(q[:,1]-y)*np.cos(t)+r*.66)-10 for x,y,r,t in SBC],0)*BK+9*(q[:,1]<70)
P('band',band,BZ,(-.18,-.12,-.06),(.18,.13,.06),.0036,6200,fld=[(lipb,lambda l:np.full_like(l,BZ*3+2),.006)],ang=9)
# a popped bubble: a limp torn skirt of film left in the cup (unit = one bubble radius of 100 px)
G('limp')
def limp(p):
    q=p/BK;a=np.arctan2(q[:,2],q[:,0]);r=np.linalg.norm(q,axis=1);top=-46+15*np.cos(3*a+.6)+11*np.cos(7*a);R=95+5*np.cos(9*a)
    return np.maximum(np.abs(r-R)-5,q[:,1]-top)*BK
P('limp',limp,FM,(-.05,-.05,-.05),(.05,.01,.05),.0032,700,ang=12)
# ---- BAIT: a wind-up toy brain on tin feet
G('brain')
BNc=A(0,.215,0)
def lobes(p):
    q=p-BNc;x=np.abs(q[:,0]);a=np.stack([x-.050,q[:,1],q[:,2]],1);r_=np.linalg.norm(a/A(.112,.118,.172),axis=1);return (r_-1)*.105
GVR=[]                                      # grooves: long wiggles round each half, with a few short branches
def onb(s_,th,ph):th,ph=np.radians(th),np.radians(ph);return tuple(BNc+A(s_*(.050+.112*np.cos(ph)*np.cos(th)),.118*np.sin(ph),.172*np.cos(ph)*np.sin(th)))
for s_ in(1,-1):
    o_=0 if s_>0 else 1.3
    for p0,am,w_,t0,t1 in((-20,9,6.0,-112,112),(9,11,5.6,-114,22),(12,11,5.6,40,114),(37,11,5.2,-116,-8),(35,11,5.2,8,116),(63,9,4.4,-120,120)):
        GVR.append([onb(s_,t,p0+am*np.sin(np.radians(t)*w_+o_+p0)) for t in np.linspace(t0,t1,40)])
    for a,b in(((-40,20),(-48,36)),((20,-8),(12,8)),((58,36),(66,20)),((0,50),(8,62)),((-62,-8),(-56,4))):GVR.append([onb(s_,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u) for u in np.linspace(0,1,8)])
gd=strokes(GVR,0.)
brn=lambda p:np.maximum(smax_(lobes(p),.0135-gd(p),.008),-(np.abs(p[:,0])-.006+9*(p[:,1]<.19)))
P('lobes',brn,BN,(-.20,.07,-.21),(.20,.36,.21),.0050,7000,fld=[(lambda p:np.minimum(gd(p)-.0150,np.abs(p[:,0])-.010+9*(p[:,1]<.19)),lambda l:np.full_like(l,sd(BN)),.009)],ang=6)
P('stem',E_((0,.115,.090),(.045,.055,.055)),BN,(-.06,.05,.02),(.06,.18,.16),.0070,260,ang=10)
P('plate',lambda p:np.maximum(np.hypot(p[:,0]/1.05,p[:,2]/1.25)-.088,np.abs(p[:,1]-.088)-.014)-.004,BZ,(-.12,.06,-.14),(.12,.12,.14),.0065,520,ang=10)
G('bkey')                                   # turns about z
P('key',mn(tube([(0,0,-.03),(0,0,.105)],[.013,.013],8,.002),*[lambda p,s_=s_:np.hypot(np.hypot((p[:,0]-s_*.052)/1.0,p[:,1]/.86)-.036,p[:,2]-.110)-.0135 for s_ in(1,-1)]),BZ,(-.12,-.06,-.04),(.12,.06,.14),.0055,900,ang=10)
G('bfoot')
P('foot',lambda p:np.maximum(smin(E_((0,.026,-.026),(.040,.036,.066))(p),tube([(0,.03,.0),(0,.085,.0)],[.017,.015],6,.002)(p),.012),.002-p[:,1]),OR,(-.06,-.01,-.11),(.06,.10,.06),.0060,520,ang=10)
# ---- DEFIBRILLATOR PADDLE: sits in a fist, plate ahead of the knuckles (-y)
G('pad')
P('shell',box((0,-.196,0),(.102,.024,.084),.020),GN,(-.14,-.25,-.12),(.14,-.14,.12),.0062,900,fld=[(lambda p:np.abs(p[:,1]+.204)-.0065,to(YL),.008)],ang=9)
P('plate',box((0,-.226,0),(.086,.012,.068),.008),LT,(-.12,-.26,-.10),(.12,-.19,.10),.0062,420,ang=10)
P('grip',mn(tube([(-.076,-.17,0),(-.080,-.115,0),(-.055,-.092,0),(.055,-.092,0),(.080,-.115,0),(.076,-.17,0)],[.017]*6,26,.003)),DK,(-.12,-.20,-.04),(.12,-.05,.04),.0062,520,ang=10)
P('btn',E_((.062,-.176,-.050),(.017,.014,.017)),OR,(.03,-.20,-.09),(.10,-.14,-.02),.0055,130,ang=12)
# ---- HEALTH PACK: a little copy of his belly pouch, with the same grin, stitches and cross
G('pack')
def pk(p):
    w=.200+.022*np.sin(2.2*(p[:,1]+.16)/.32);r=(np.abs(p[:,0]/w)**3+np.abs(p[:,1]/.160)**3+np.abs(p[:,2]/.088)**2.3+1e-9)**(1/3.);return (r-1)*.085-.003*np.sin(p[:,0]*26+.5)*np.sin(p[:,1]*22)
pzip=lambda p:p[:,1]-(.082+.034*np.cos(np.clip(p[:,0]/.16,-1,1)*1.5)-.10*p[:,0])
plens=lambda p:np.maximum(np.abs(pzip(p))-.026*np.sqrt(np.clip(1-(p[:,0]/.145)**2,0,1)),np.abs(p[:,0])-.143)
def pcr(p,s_=1):
    x=p[:,0]*s_;y=p[:,1]+.040;x,y=x*.985+y*.17,-x*.17+y*.985;return np.minimum(np.maximum(np.abs(x)-.086,np.abs(y)-.034),np.maximum(np.abs(x)-.034,np.abs(y)-.086))
P('pouch',pk,PK,(-.25,-.19,-.12),(.25,.19,.12),.0085,1900,fld=[(lambda p:p[:,1]+.085-.008*np.sin(p[:,0]*30),lambda l:np.full_like(l,sd(PK)),.012)],ang=8)
P('crs',lambda p:np.maximum(np.minimum(np.maximum(pcr(p),p[:,2]),np.maximum(pcr(p,-1),-p[:,2])),np.abs(pk(p)-.004)-.011)-.003,GN,(-.12,-.15,-.13),(.12,.07,.13),.0058,1500,fld=[(lambda p:-.007-np.minimum(pcr(p)+9*(p[:,2]>0),pcr(p,-1)+9*(p[:,2]<=0)),lambda l:np.full_like(l,GN*3+2),.006)],ang=9)
P('mouth',lambda p:np.maximum(np.maximum(plens(p),np.abs(pk(p)-.002)-.009),p[:,2])-.004,MD,(-.17,.02,-.13),(.17,.17,.0),.0056,800,fld=[(lambda p:.001+plens(p),to(IN),.007)],ang=9)
P('teeth',lambda p:np.min([np.maximum(np.maximum(np.abs(p[:,0]-x)-.0095,np.abs(pzip(p)-(1 if k_%2 else -1)*(.026*np.sqrt(max(0,1-(x/.145)**2))-.004))-.0105),np.maximum(np.abs(pk(p)-.013)-.010,p[:,2])) for k_,x in enumerate(np.linspace(-.118,.118,13))],0)-.0018,LT,(-.14,.02,-.13),(.14,.17,.0),.0048,700,ang=10)
P('strap',tube([(-.120,.130,0),(-.095,.205,0),(0,.232,0),(.095,.205,0),(.120,.130,0)],[.020,.020,.022,.020,.020],26,.004),GN,(-.16,.09,-.04),(.16,.27,.04),.0068,420,ang=10)
# ---- legs: wide shorts, thin green shins with a knob at the knee and calf, flip-flops
for s,t in((1,'R'),(-1,'L')):
    x=s*LX;G('th'+t)
    def shorts(p,x=x):
        r=np.hypot((p[:,0]-x)*1.0,p[:,2]*.94);R=.114+.022*np.clip((.86-p[:,1])/.36,0,1)+.004*np.cos(5*np.arctan2(p[:,2],p[:,0]-x));o=np.maximum(np.maximum(r-R,.485-p[:,1]),p[:,1]-.97);return np.maximum(o,-np.maximum(r-R+.016,p[:,1]-.56))-.003
    st=[]
    if s<0:st=[(lambda p,x=x:np.min([np.abs((np.arctan2(p[:,2],-(p[:,0]-x))-b)*.125-.014*np.sin(p[:,1]*52))-.0085 for b in(-.75,-.42,-.09)],0)+9*(p[:,1]>.80),to(PK),.013)]
    P('shorts',shorts,SA,(x-.18,.46,-.18),(x+.18,1.0,.18),.0105,1900,fld=st,ang=10)
    P('knee',tube([(x,.62,0),(x,.50,0)],[.060,.058],8,.004),SK,(x-.09,.40,-.09),(x+.09,.70,.09),.0110,260,ang=11)
    G('sh'+t);P('shin',sm(.02,E_((x,.505,-.004),(.066,.070,.070)),E_((x,.335,.012),(.064,.105,.072)),tube([(x,.50,0),(x,.40,.004),(x,.20,0),(x,.075,.0)],[.050,.050,.042,.038],20,.01)),SK,(x-.10,.02,-.10),(x+.10,.60,.11),.0105,1100,fld=[(strokes([[(x-.03,.435,-.066),(x,.425,-.069),(x+.03,.433,-.066)]],.0055),lambda l:np.full_like(l,sd(SK)),.016)],ang=10)
    G('ft'+t);so=poly2([(-.052,.110),(-.046,-.02),(-.066,-.13),(-.050,-.205),(0,-.232),(.050,-.205),(.066,-.13),(.046,-.02),(.052,.110),(0,.128)])
    P('sole',lambda p,x=x:np.maximum(so(p[:,0]-x,p[:,2]),np.abs(p[:,1]-.000)-.012)-.007,OR,(x-.09,-.03,-.26),(x+.09,.03,.15),.0085,600,ang=9)
    P('foot',sm(.016,E_((x,.058,.045),(.046,.052,.058)),E_((x,.042,-.060),(.050,.034,.105)),*[E_((x+dx,.032,-.165+abs(dx-s*.012)*.55),(.0155,.017,.028)) for dx in(-.040,-.013,.013,.040)]),SK,(x-.08,-.0,-.24),(x+.08,.13,.13),.0085,1300,ang=9)
    P('thong',mn(tube([(x-.056,.030,-.040),(x-.036,.078,-.080),(x-.004,.070,-.125),(x-.002,.030,-.150)],[.011]*4,20,.003),tube([(x+.056,.030,-.040),(x+.036,.078,-.080),(x+.004,.070,-.125),(x-.002,.030,-.150)],[.011]*4,20,.003)),LV,(x-.09,.0,-.19),(x+.09,.12,.0),.0070,420,ang=10)
NAME='tk';SMOOTH={'*':(.95,.7)};FINE=1.0;ROUNDS=4
exec(open('/home/claude/bl/wsmooth.py').read())
