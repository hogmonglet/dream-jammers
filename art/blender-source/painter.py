import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64,pickle
L=A(-.60,.78,.10);L/=np.linalg.norm(L)
SKIN,CREAM,TAN,STEEL,MASK,BLUE,YEL,BELT,MINT,WOOD,BRIS,CUT=range(0,24,2)
def smax(a,b,k):return -smin(-a,-b,k)
def shd(f,lines=None,bias=.45,aow=.45,sc=.10,e=.022):
    def g(p):
        n=grad(f,p,e);s=((n@L)*.62+(ao(f,p,n,(.03,.07,.12))-1)*aow+bias)*sc
        return np.minimum(s,seglines(p,lines)) if lines else s
    return g
def solid(f,lo,hi,vx,tg,col,lines=None,ang=17,mx=.024,rounds=1,paint=None,**k):
    """paint: [(field, colour)] - regions drawn on, cut in crisply; later entries win"""
    V,T=mesh(f,lo,hi,vx,tg);s=shd(f,lines,**k)
    fl=[s]+[q[0] for q in(paint or[])]
    for q in fl:
        if q is s and not lines and rounds==0:pass
        else:
            if q is s and lines:V,T=refine(V,T,f,lambda p:seglines(p,lines),.013,3)
            V,T=refine(V,T,f,q,mx,rounds)
        V,T,_=iso(V,T,q)
    c=V[T].mean(1);lab=np.full(len(T),col)
    for q,cc in(paint or[]):lab=np.where(q(c)<0,cc,lab)
    lab=lab+(s(c)<0);t,l=simplify(V[T],lab,ang);return t,l
def surf(f,pts,z):
    P=np.array(pts,float)
    for _ in range(60):P[:,2]-=np.sign(z)*f(P)*.8
    return [tuple(x) for x in P]
def cyl(c,ax,r,h,rd=.008):
    c=A(*c);ax=A(*ax);ax=ax/np.linalg.norm(ax)
    def f(p):q=p-c;y=q@ax;x=np.linalg.norm(q-y[:,None]*ax,axis=1);return smax(x-r,np.abs(y)-h,rd)
    return f
def ring(c,ax,R,r):
    c=A(*c);ax=A(*ax);ax=ax/np.linalg.norm(ax)
    def f(p):q=p-c;y=q@ax;x=np.linalg.norm(q-y[:,None]*ax,axis=1);return np.hypot(x-R,y)-r
    return f
def box(c,h,rd=.01,rot=None):
    c,h=A(*c),A(*h)-rd
    def f(p):
        q=p-c
        if rot is not None:q=q@rot
        q=np.abs(q)-h;return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)-rd
    return f
def blot(cs,k=.03,z=1):   # paint splash: soft union of discs seen from the front
    def f(p):
        d=None
        for x,y,r in cs:e=np.hypot(p[:,0]-x,p[:,1]-y)-r;d=e if d is None else smin(d,e,k)
        return np.maximum(d,-z*p[:,2]+.0)
    return f
P={}   # part -> list of (tris, labels)
# ------------- torso (origin: waist) -------------
body=U([ell((0,.43,.03),(.38,.27,.30)),ell((0,.60,-.07),(.455,.20,.24)),ell((0,.70,.05),(.27,.14,.20)),
  *[ell((s*.365,.58,-.01),(.17,.16,.19)) for s in(-1,1)],
  *chain([(0,.25,.035),(0,.05,.03),(0,-.10,.01),(0,-.17,.0)],[.215,.185,.19,.17],(1.28,1,.93)),*[ell((s*.215,.33,-.03),(.10,.20,.14)) for s in(-1,1)]],.10)
flank=[(surf(body,[(s*.30,.27-i*.045,.05),(s*.27,.24-i*.045,.13),(s*.245,.235-i*.04,.18)],1),.010,.006) for s in(-1,1) for i in range(2)]
flank+=[(surf(body,[(s*.30,.45,.16),(s*.255,.40,.22),(s*.235,.33,.24)],1),.006,.010) for s in(-1,1)]
bl=[(surf(body,[(s*.09,.80,-.3),(s*.055,.74,-.3),(s*.045,.68,-.3)],-1),.005,.004) for s in(-1,1)]
LO,HI=(-.64,-.38,-.42),(.64,.92,.42)
P['torso']=[solid(body,LO,HI,.0125,1500,SKIN,flank+bl)]
def outer(y):t=np.clip((y-.28)/.46,0,1.2);return .245+.195*t**1.4
def front(p):x=np.abs(p[:,0]);y=p[:,1];return np.maximum(x-outer(y),(y-(.375+2.0*x**2+26*x**4))*.55)
def rear(p):x=np.abs(p[:,0]);y=p[:,1];return np.maximum(x-outer(y)*.98,(y-(.60+1.7*x**2+9*x**4))*.6)
def reg(p):   # front panel + back panel, meeting over the shoulders
    w=np.clip((p[:,2]+.02)/.05,0,1);return np.where(p[:,1]>.60,np.minimum(front(p),rear(p)),w*front(p)+(1-w)*rear(p))
def apron(p):d=body(p);return smax(smax(d-.036,-(d+.010),.004),np.maximum(reg(p),-.055-p[:,1]),.012)
al=[(surf(lambda p:body(p)-.036,[(-.13,.262,.3),(-.02,.278,.3),(.11,.262,.3)],1),.0065,.0065)]+[(surf(lambda p:body(p)-.036,[(s*.055,.49,-.4),(s*.075,.40,-.4),(s*.125,.31,-.4)],-1),.009,.006) for s in(-1,1)]
al+=[(surf(lambda p:body(p)-.036,[(s*.355,.735,.3),(s*.35,.69,.3),(s*.325,.64,.3)],1),.008,.006) for s in(-1,1)]
spl=blot([(-.262,.440,.022),(-.235,.375,.040),(-.215,.315,.055),(-.190,.245,.062),(-.205,.165,.052),(-.215,.10,.040),(-.232,.055,.028)],.05)
drops=blot([(-.066,.190,.031),(-.052,.226,.014),(-.044,.250,.012)],.03);dr2=blot([(-.100,.112,.016)])
P['torso'].append(solid(apron,LO,HI,.0105,1500,CREAM,al,ang=19,paint=[(spl,BLUE),(drops,BLUE),(dr2,BLUE)],aow=.25,mx=.022,bias=.50))
w0=lambda p:smax(body(p)-.048,np.abs(p[:,1]+.004)-.031,.012)
P['torso'].append(solid(lambda p:smax(w0(p),-(body(p)+.0),.004),(-.36,-.07,-.32),(.36,.07,.34),.0085,560,BELT,ang=15,aow=.1))
for x,z in((-.145,1),(0.,1),(.120,1),(-.15,-1),(.15,-1)):
    q=surf(lambda p:body(p)-.050,[(x,-.004,z*.4)],z)[0];n=grad(body,A(*q)[None])[0];X=np.cross((0,1,0),n);X/=np.linalg.norm(X);P['torso'].append(solid(box(q,(.017,.046,.011),.007,np.stack([X,A(0,1,0),n],1)),A(*q)-.07,A(*q)+.07,.005,60,CREAM,ang=20,aow=0,rounds=0))
bz=surf(lambda p:body(p)-.058,[(0,.0,-.4)],-1)[0][2]
bow=lambda s:chain([(0,.0,bz),(s*.05,.055,bz-.025),(s*.125,.115,bz-.055),(s*.165,.115,bz-.06),(s*.150,.075,bz-.05),(s*.07,.025,bz-.02),(0,.0,bz)],[.012,.013,.016,.015,.014,.013,.012],(1,1,.55))
P['torso'].append(solid(U([c for s in(-1,1) for c in bow(s)]+[ell((0,0,bz),(.026,.028,.022))]+chain([(0,0,bz),(-.035,-.07,bz-.02),(-.030,-.15,bz-.03),(-.045,-.205,bz-.03)],[.012,.015,.018,.017],(1,1,.5))+chain([(0,0,bz),(.04,-.07,bz-.02),(.055,-.14,bz-.03),(.080,-.195,bz-.03)],[.012,.015,.018,.017],(1,1,.5)),.012),(-.2,-.24,bz-.1),(.2,.15,bz+.05),.006,620,CREAM,ang=20,aow=.3,rounds=0,bias=.42))
# paint bucket hung off the belt
bc=A(.315,-.175,.20);ba=A(.32,.93,.17);ba/=np.linalg.norm(ba)
def pail(p):q=p-bc;y=q@ba;x=np.linalg.norm(q-y[:,None]*ba,axis=1);r=.083+.12*(y+.09);o=smax(x-r,np.abs(y)-.098,.008);return smax(o,-smax(x-r+.013,-(y-.055),.004),.004)
rim=ring(bc+ba*.098,ba,.105,.009)
inn=lambda p:np.where(((p-bc)@ba>.045)&(np.linalg.norm((p-bc)-((p-bc)@ba)[:,None]*ba,axis=1)<.0985),-.01,.01)
def drip(p):q=p-bc;y=q@ba;ang_=np.arctan2(q[:,0]*.9-q[:,1]*.3,q[:,2]);d=None;return np.where(y>.02,np.maximum(np.abs(ang_+.55)-.42-.0*y,(.045-.035*np.cos((ang_+.55)*13))-y)*.08,.05)
P['torso'].append(solid(lambda p:np.minimum(pail(p),rim(p)),bc-.19,bc+.19,.0065,560,STEEL,ang=18,aow=.2,paint=[(inn,BLUE),(drip,BLUE)],mx=.02))
hk=chain([(.215,.045,.24),(.235,.062,.262),(.262,.05,.272),(.280,.0,.262),(.305,-.045,.245),(.335,-.065,.235)],[.013]*6);P['torso'].append(solid(U(hk,.008),(.17,-.11,.18),(.38,.11,.32),.005,150,MASK,ang=22,aow=0,rounds=0))
# ------------- head (origin: neck joint, at torso (0,.66,.24)) -------------
P['head']=[];H=P['head']
cn=A(0,.24,-.17+.03);cn=A(0,.235,-.235);  # collar plane: slopes from the nape down to the chest
c1,c2=A(0,.235,-.30),A(0,-.225,.150);pn=np.cross(A(1,0,0),c2-c1);pn/=np.linalg.norm(pn);pn=pn if pn[2]>0 else -pn
dome=ell((0,.180,.035),(.190,.185,.185))
hb=U([ell((0,.06,.05),(.235,.20,.20)),ell((0,.02,-.02),(.330,.23,.25)),ell((0,-.09,.10),(.23,.14,.15))],.12)
hood=lambda p:smax(U([hb,ell((0,.180,.035),(.186,.181,.181))],.05)(p),-((p-c1)@pn),.010)
fold=[(surf(hood,pt,1),.004,.007) for pt in([(-.20,.02,.3),(-.235,-.04,.3),(-.22,-.11,.3)],[(.20,.02,.3),(.24,-.03,.3),(.235,-.10,.3)],[(-.06,-.19,.3),(.0,-.205,.3),(.07,-.19,.3)])]
bald=lambda p:np.where(p[:,1]>.16,p[:,2]+.055,.05)
H.append(solid(hood,(-.38,-.27,-.36),(.38,.40,.32),.0115,1100,TAN,fold,ang=16,paint=[(bald,SKIN)],aow=.3,mx=.026))
H.append(solid(lambda p:np.hypot(hood(p)-.004,(p-c1)@pn-.004)-.0095+np.maximum(0,-.10-p[:,2]),(-.40,-.30,-.40),(.40,.34,.30),.0065,620,STEEL,ang=22,aow=0,rounds=0))
# goggle frame and glass
def out2(p):
    x,y=np.abs(p[:,0]),p[:,1];q=np.zeros((len(p),3));q[:,0]=x;q[:,1]=y
    return smin(ell((0,.225,0),(.165,.115,.5))(q),ell((.135,.145,0),(.112,.092,.5))(q),.10)
def fz(p):return .325-1.15*p[:,0]**2-.55*(p[:,1]-.16)**2
def gog(p):
    nose=ell((0,.02,.3),(.060,.085,.2))(p);o=smax(out2(p),-nose,.03);d=smax(smax(o,(p[:,2]-fz(p))*.85,.022),.085-p[:,2],.01)
    return smax(d,-smax(o+.028,-(p[:,2]-fz(p)+.018)*.85,.004),.005)
glass=lambda p:np.maximum(smax(out2(p),-ell((0,.02,.3),(.060,.085,.2))(p),.03)+.0265,.16-p[:,2])
def slit(s):
    a=.42*s;c,sn=np.cos(a),np.sin(a)
    def f(p):x=p[:,0]-s*.094;y=p[:,1]-.168;u=(x*c+y*sn)*s;v=-x*sn+y*c;u=u+.004;h=.0225*np.sqrt(np.maximum(0,1-(u/.064)**2))*(1-.25*u/.064);return np.maximum(np.where(np.abs(u)<.064,np.abs(v+.10*0)-h,np.abs(u)-.064+.001),.16-p[:,2])
    return f
dot=lambda s:(lambda p:np.maximum((np.sqrt(((p[:,0]-s*.036-(p[:,1]-.208)*s*-.45)/.009)**2+((p[:,1]-.208)/.021)**2)-1)*.009,.16-p[:,2]))
g_t,g_l=solid(gog,(-.29,.0,.05),(.29,.37,.37),.0072,900,STEEL,ang=17,aow=0,mx=.016,rounds=2,paint=[(glass,MASK),(slit(-1),YEL),(slit(1),YEL),(dot(-1),BRIS),(dot(1),BRIS)],bias=.36)
g_l=np.where(g_l==YEL+1,YEL,g_l);H.append((g_t,g_l))
# muzzle, valve, filters
muz=U([ell((0,-.045,.235),(.108,.115,.110)),ell((0,.055,.262),(.050,.075,.065))],.06)
va=lambda p:np.maximum((np.sqrt((p[:,0]/.021)**2+((p[:,1]+.070)/.040)**2)-1)*.021,.2-p[:,2]);vb=lambda p:np.maximum((np.sqrt((p[:,0]/.007)**2+((p[:,1]+.070)/.016)**2)-1)*.007,.2-p[:,2]);vc=lambda p:np.maximum((np.sqrt((p[:,0]/.011)**2+((p[:,1]-.008)/.020)**2)-1)*.011,.2-p[:,2])
H.append(solid(muz,(-.15,-.19,.09),(.15,.16,.38),.0072,520,STEEL,ang=16,aow=.2,mx=.012,rounds=2,paint=[(va,YEL),(vb,BRIS),(vc,YEL)]))
for s in(-1,1):
    ax=A(s*.66,-.10,.62);ax/=np.linalg.norm(ax);b=A(s*.150,-.045,.185);e=b+ax*.088
    u=np.cross(ax,A(0,1,0));u/=np.linalg.norm(u);v=np.cross(u,ax)
    can=smax_=lambda p,ax=ax,b=b,e=e:smax(np.minimum(cyl(b+ax*.052,ax,.082,.046,.014)(p),cyl(b,ax,.058,.03,.01)(p)),-cyl(e+ax*.012,ax,.060,.022,.003)(p),.004)
    pegs=[cap(e+(u*np.cos(t)+v*np.sin(t))*.040,e+(u*np.cos(t)+v*np.sin(t))*.094+ax*.004,.0125,.0125) for t in(.5,2.6,4.7)]
    rec=lambda p,ax=ax,e=e:np.maximum(np.linalg.norm((p-e)-((p-e)@ax)[:,None]*ax,axis=1)-.0605,np.maximum(-((p-e)@ax)-.03,((p-e)@ax)+.0015))
    f=lambda p,can=can,pegs=pegs:np.minimum(can(p),np.min([g(p) for g in pegs],axis=0))
    H.append(solid(f,b-.17,b+.17,.0062,520,STEEL,ang=20,aow=.1,rounds=2,paint=[(rec,MASK)],mx=.012))
# straps and buckles
sd=U([dome],.01)
def strap(p):
    d=sd(p);top=np.maximum(np.abs(p[:,0])-.050,-(p[:,1]-.17));side=np.maximum(np.abs(p[:,1]-(.235-.12*(p[:,2]-.1)*-1*.0-.03*0+.25*np.minimum(p[:,2],.1)*.35))-.026,p[:,2]-.12);r=np.minimum(top,side);return smax(smax(d-.020,-(d+.004),.004),r,.008)
H.append(solid(strap,(-.24,.10,-.20),(.24,.41,.26),.0072,560,MASK,ang=18,aow=0,rounds=0))
for x,y,z,a in((0,.352,.130,0),(-.205,.245,.115,.75),(.205,.245,.115,-.75)):
    c,s=np.cos(a),np.sin(a);H.append(solid(box((x,y,z),(.062 if x==0 else .042,.030,.038),.014,np.array([[c,-s,0],[s,c,0],[0,0,1.]])),A(x,y,z)-.09,A(x,y,z)+.09,.0075,70,MASK,ang=20,aow=0,rounds=0))
# ------------- arms (built for the viewer-right side, mirrored for the other) -------------
up=U([ell((.02,.02,0),(.170,.205,.195)),*chain([(.03,-.10,0),(.03,-.22,0),(.01,-.36,0)],[.125,.088,.076])],.07)
P['upperArm']=[solid(up,(-.22,-.50,-.25),(.25,.28,.25),.0105,460,SKIN,[(surf(up,[(-.115,-.10,.3),(-.075,-.16,.3),(-.06,-.23,.3)],1),.005,.009)],aow=.3)]
fo=U([*chain([(0,.0,0),(.018,-.10,.008),(.026,-.20,.012),(.012,-.31,.01),(0,-.42,0)],[.074,.128,.146,.112,.083],(1,1,.92)),*chain([(.03,-.02,-.02),(.10,.005,-.05),(.125,.045,-.062)],[.055,.036,.020])],.045)
P['forearm']=[solid(fo,(-.19,-.55,-.21),(.23,.14,.21),.0105,520,SKIN,[(surf(fo,[(.02,-.30,.3),(.035,-.35,.3),(.03,-.40,.3)],1),.005,.004)],aow=.4)]
fx=[-.078,-.026,.026,.076]
fist=U([ell((0,-.070,-.012),(.128,.105,.105)),cap((0,.03,0),(0,-.04,0),.080,.09)],.05)
fing=[U(chain([(x,-.125,.02),(x*1.04,-.165,.085),(x*1.02,-.125,.150),(x*.98,-.075,.150)],[.042,.041,.038,.034]),.012) for x in fx]
thumb=U(chain([(-.105,-.02,.03),(-.140,-.055,.095),(-.095,-.050,.165),(-.045,-.045,.185)],[.045,.041,.037,.032]),.02)
hand=lambda p:smin(smin(fist(p),np.minimum.reduce([g(p) for g in fing]),.030),thumb(p),.02)
gl=[(surf(hand,[(m,-.155,.3),(m,-.115,.3),(m,-.075,.3)],1),.004,.004) for m in(-.052,0,.051)]
P['hand']=[solid(hand,(-.23,-.26,-.17),(.19,.15,.27),.0095,520,SKIN,gl,aow=.4,mx=.024,ang=20)]
# ------------- legs -------------
th=U([*chain([(0,.02,0),(.0,-.10,.02),(0,-.17,.045),(0,-.218,.06)],[.108,.080,.064,.070]),ell((0,-.205,.095),(.072,.062,.052))],.04)
P['thigh']=[solid(th,(-.17,-.34,-.17),(.17,.18,.20),.009,340,SKIN,[(surf(th,[(-.04,-.245,.3),(.0,-.262,.3),(.035,-.245,.3)],1),.005,.004)],aow=.3)]
sh=U([*chain([(0,0,0),(.012,-.055,-.028),(.008,-.12,-.045),(0,-.209,-.072)],[.062,.076,.052,.040])],.03)
P['shin']=[solid(sh,(-.13,-.30,-.18),(.13,.11,.12),.0085,280,SKIN,aow=.3)]
ft=U([ell((0,.022,-.105),(.058,.065,.058)),ell((0,-.018,-.12),(.066,.034,.062)),*chain([(0,.010,-.085),(0,-.006,.02),(0,-.018,.12)],[.056,.050,.036],(1.3,1,1)),*[ell((x,-.022,z),(r,r*.86,r*1.35)) for x,z,r in((-.072,.170,.040),(-.018,.200,.031),(.025,.192,.029),(.062,.166,.026),(.088,.132,.023))]],.018)
ft=inter(ft,lambda p:-(p[:,1]+.046),.012)
P['foot']=[solid(ft,(-.16,-.08,-.22),(.16,.12,.28),.0085,480,SKIN,aow=.4,bias=.33)]
# ------------- shorts and the apron flap (origin: hips) -------------
def so(o):return U([ell((0,.19,-.0),(.300-o,.170-o,.215-o)),*[cap((s*.150,.17,0),(s*.215,-.10,.005),.165-o,.150-o,(1,1,1.0)) for s in(-1,1)]],.08)
s0,s1=so(0),so(.016)
def hem(p):a=np.arctan2(p[:,2],np.abs(p[:,0])-.20);tr=np.abs(((a*8/(2*np.pi)+.15*np.sin(a*2+np.sign(p[:,0])))%1)*2-1);return -.045+.085*tr
archS=lambda p:np.hypot(p[:,0]/(.060+.16*np.maximum(.05-p[:,1],0)),np.maximum(p[:,1]-.05,0)/.05)*.06-.06
def shorts(p):d=np.maximum(np.maximum(s0(p),-s1(p)),-archS(p));return np.maximum(np.maximum(d,p[:,1]-.335),(hem(p)-p[:,1])*.8)
ins=lambda p:np.where(s1(p)<.005,-.01,.01)
t,l=solid(shorts,(-.44,-.16,-.30),(.44,.36,.30),.0095,900,MINT,ang=21,mx=.03,aow=0)
c=t.mean(1);l=np.where(ins(c)<0,MINT+1,l);P['shorts']=[(t,l)]
def flap(p):
    d=s0(p);x=p[:,0];y=p[:,1];w=.245-.25*np.clip(.16-y,0,1)**1.35;bot=-.03+1.5*np.abs(x)**2.2*4
    fr=np.maximum(np.abs(x)-w,(bot-y)*.6);bk=np.maximum(np.abs(x)-.9,(.205-.4*x*x-y));wgt=p[:,2]>0
    z0=np.where(y<.17,.232+(.17-y)*.05,9)     # hangs straight down past the crotch
    dd=np.where(wgt&(y<.17),np.maximum(p[:,2]-z0,z0-.022-p[:,2]),smax(d-.024,-(d-.002),.004))
    return smax(dd,np.where(wgt,np.minimum(fr,np.maximum(.255-y,-9)),bk),.01)
def flap2(p):return np.maximum(smax(s0(p)-.028,-(s0(p)-.004),.004),0*p[:,0]-9)
def sheet(p):   # cloth: over the belly, then straight down
    zf=.243-.55*p[:,0]**2-.35*np.maximum(p[:,1]-.17,0)**1.5;x=np.abs(p[:,0]);y=p[:,1]
    w=.262-.62*np.clip(.20-y,0,1)**1.6;b=np.sqrt(np.maximum(0,1-np.clip(x/.17,0,1)**2));bot=.03-.075*b
    return smax(np.abs(p[:,2]-zf)-.013,smax(x-w,smax((bot-y)*.8,y-.305,.01),.03),.010)
s2=blot([(.205,.275,.05),(.175,.215,.062),(.150,.150,.055),(.120,.085,.040),(.085,.035,.025),(.20,.13,.04)],.04);s3=blot([(.020,.225,.031),(-.016,.232,.013)],.02);s4=blot([(-.026,.185,.010)])
P['shorts'].append(solid(sheet,(-.30,-.08,.10),(.30,.37,.30),.0085,600,CREAM,ang=17,aow=0,paint=[(s2,BLUE),(s3,BLUE),(s4,BLUE)],mx=.018,rounds=1,bias=.40))
skirt=lambda p:smax(smax(s0(p)-.020,-(s0(p)+.006),.004),np.maximum(.235-.5*p[:,0]**2-p[:,1]+.0,np.maximum(p[:,1]-.36,p[:,2]-.12)),.008)
P['shorts'].append(solid(skirt,(-.36,.12,-.28),(.36,.40,.16),.0105,420,CREAM,ang=18,aow=0,rounds=0,bias=.42))
# ------------- tools: origin = grip, -y = business end -------------
y=A(0,1,0);can=lambda p:np.minimum.reduce([cyl((0,.0,0),y,.098,.150,.012)(p),ring((0,.150,0),y,.095,.0095)(p),ring((0,-.150,0),y,.095,.0095)(p),ell((0,-.150,0),(.080,.052,.080))(p)])
P['can']=[solid(can,(-.12,-.22,-.12),(.12,.18,.12),.0068,420,STEEL,ang=17,aow=0,paint=[(lambda p:np.abs(p[:,1]-.0)-.052,BLUE)],mx=.03,rounds=1)]
P['can'].append(solid(lambda p:cyl((0,-.225,0),y,.036,.030,.006)(p)+.004*np.cos(np.arctan2(p[:,0],p[:,2])*10),(-.05,-.27,-.05),(.05,-.18,.05),.0045,260,BLUE,ang=22,aow=0,rounds=0))
hdl=U(chain([(0,-.36,0),(0,-.10,0),(0,.10,0),(-.015,.21,.0),(-.055,.30,.0)],[.030,.034,.036,.042,.062],(1,1,.8)),.02)
P['brush']=[solid(hdl,(-.14,-.42,-.08),(.08,.50,.08),.0075,420,WOOD,ang=17,aow=0)]
P['brush'].append(solid(cyl((0,-.375,0),y,.055,.045,.012),(-.08,-.44,-.08),(.08,-.31,.08),.006,140,STEEL,ang=16,aow=0,rounds=0))
br=U([ell((0,-.475,0),(.074,.085,.060)),*[cap((x,-.46,z),(x*1.35,-.56,z*1.2),.026,.012) for x,z in((-.05,0),(-.02,.03),(.025,.03),(.052,0),(.0,-.03))]],.02)
P['brush'].append(solid(br,(-.12,-.60,-.10),(.12,-.36,.10),.0065,300,BRIS,[([(x,-.41,.062),(x*1.3,-.52,.062)],.005,.004) for x in(-.03,0,.03)],ang=20,aow=0))
gb=U([ell((0,-.02,0),(.080,.070,.070)),*chain([(0,-.03,0),(0,-.085,.035),(0,-.118,.090),(0,-.125,.155)],[.068,.054,.034,.005])],.03)
P['glob']=[solid(gb,(-.12,-.17,-.10),(.12,.08,.19),.0072,300,BLUE,ang=17,aow=0)]
P['drip']=[solid(U(chain([(0,.015,0),(0,-.045,0),(0,-.085,0)],[.017,.0105,.021]),.01),(-.04,-.13,-.04),(.04,.05,.04),.0045,150,BLUE,ang=22,aow=0,rounds=0)]
wc=A(-.055,.315,0)
wheel=lambda p:np.minimum.reduce([cyl(wc,(0,0,1),.098,.020,.006)(p)]+[cap(wc+A(np.cos(a),np.sin(a),0)*.092,wc+A(np.cos(a),np.sin(a),0)*.150,.024,.001,(1,1,.7))(p) for a in np.arange(8)*np.pi/4+.2])
P['brush'].append(solid(wheel,wc-.17,wc+.17,.0062,380,STEEL,ang=22,aow=0,rounds=0))
P['brush'].append(solid(lambda p:np.minimum(ring(wc+A(0,0,.036),(0,0,1),.030,.010)(p),ring(wc-A(0,0,.036),(0,0,1),.030,.010)(p)),wc-.06,wc+.06,.005,160,STEEL,ang=24,aow=0,rounds=0))
print('parts',{k:[len(a) for a,_ in v] for k,v in P.items()})
# ------------- break pieces: every layer (skin, cloth, mask) is cut as its own closed solid -------------
OUT={k:(np.concatenate([a for a,_ in v]),np.concatenate([b for _,b in v])) for k,v in P.items()}
rows=[.53,.40,.265,.13];hw=[.36,.34,.28,.25];TC=[(s*hw[i]*.5,rows[i],fz_*.16+.0) for i in range(4) for s in(-1,1) for fz_ in(1,-1)]
FT=lambda p:np.minimum(np.minimum(body(p),apron(p)),w0(p))
Q_,S_,TO,fl=organic(P['torso'],FT,TC,[((0,.605,0),(0,1,0)),((0,.058,0),(0,-1,0))],.075,.050,12,.012,.028,CUT,lo=(-.45,-.0,-.36),hi=(.45,.66,.38),flesh=520,fleshlab=(CUT+2,CUT),lip=.019)
for i in Q_:OUT['tc%d'%i]=(Q_[i][0]-A(*TO[i]),Q_[i][1])
for k in S_:OUT['tcs%d'%k]=S_[k]
OUT['tfl']=fl
HC=[(0,.31,.04),(0,.20,.27),(0,.19,-.13),(0,-.03,-.08),(-.17,.14,.12),(.17,.14,.12),(-.17,-.08,.17),(.17,-.08,.17)]
FH=lambda p:np.minimum(np.minimum(hood(p),gog(p)),muz(p))
Q_,S_,HO,fl=organic(P['head'],FH,HC,[],.062,.042,14,.012,.026,CUT,seed=4,flesh=520,fleshlab=(CUT+2,CUT),lip=.019)
for i in Q_:OUT['hc%d'%i]=(Q_[i][0]-A(*HO[i]),Q_[i][1])
OUT['hfl']=fl
FULL={k:OUT.pop(k) for k in('torso','head')}
pickle.dump((OUT,TO,HO,FULL),open('/home/claude/bl/p.pkl','wb'))
Q=20000;J={'q':Q,'tc':TO,'hc':HO,'m':{}}
for k,(t,l) in OUT.items():assert np.abs(t).max()*Q<32700 if len(t) else 1;J['m'][k]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('/home/claude/bl/p.json','w'));print('total',{k:len(v[0]) for k,v in FULL.items()},{k:len(v[0]) for k,v in OUT.items() if k[1]!='c'})
