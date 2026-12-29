import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64,pickle
L=A(-.55,.80,.20);L/=np.linalg.norm(L)
# labels: 0 lit, 1 shadow, 2 deep line, 5 cut face
def shd(f,lines=None,bias=.30,aow=.5,sc=.12,e=.016):
    def g(p):n=grad(f,p,e);s=((n@L)*.62+(ao(f,p,n,(.02,.05,.10))-1)*aow+bias)*sc;return np.minimum(s,seglines(p,lines)) if lines else s
    return g
def solid(f,lo,hi,vx,tg,lines=None,ang=14,mx=.022,extra=None,**k):
    V,T=mesh(f,lo,hi,vx,tg);s=shd(f,lines,**k)
    if lines:V,T=refine(V,T,f,lambda p:seglines(p,lines),.012,3)
    V,T=refine(V,T,f,s,mx,2);V,T,_=iso(V,T,s)
    if extra:V,T=refine(V,T,f,extra,mx,2);V,T,_=iso(V,T,extra)
    c=V[T].mean(1);lab=(s(c)<0).astype(int)
    if extra:lab=np.where(extra(c)<0,2,lab)
    return simplify(V[T],lab,ang)
def onto(f,pts):
    P=np.array(pts,float)
    for _ in range(60):P-=grad(f,P)*f(P)[:,None]*.8
    return [tuple(x) for x in P]
BR=[(1.35,.46),(1.8,.42),(.3,.38),(2.85,.36),(4.0,.34),(5.3,.34)]     # the six braid directions already in the game
def d2(a,r,z):return (np.cos(a)*r,np.sin(a)*r,z)
# the cell body: a lumpy soma that pulls out into a root under every braid
roots=[];
for a,k in BR:roots+=chain([d2(a,.26,-.12),d2(a,.44,-.24),d2(a,.60,-.285)],[.20*k/.4,.125*k/.4,.080*k/.4])
fray=[]                                                                 # little frayed nubs between the roots
for a,l in((.85,.12),(2.32,.13),(3.45,.12),(4.65,.13),(5.85,.11)):fray+=chain([d2(a,.40,-.12),d2(a+.05,.50,-.17),d2(a+.16,.50+l,-.19)],[.060,.036,.004])
body=U([ell((0,-.01,0),(.485,.465,.47)),ell((-.03,.17,.10),(.38,.30,.36)),ell((0,-.20,.10),(.40,.27,.36)),*roots,*fray],.13)
EY=[(.2,.28,.4,.12,.17,-.15),(-.22,.2,.42,.085,.12,.2)]
for x,y,z,rx,ry,rt in EY:
    c,s=np.cos(rt),np.sin(rt);M=np.array([[c,-s,0],[s,c,0],[0,0,1.]])
    body=U([body,ell((x,y+.015,z-.085),(rx*1.45,ry*1.30,.155),M)],.09)      # puffy socket
    body=sub(body,ell((x,y,z+.050),(rx*1.04,ry*1.04,.080),M),.02)
pucker=lambda p:np.hypot(np.hypot(p[:,0]/1.22,(p[:,1]+.1))-.105,p[:,2]-.425)-.030
body=U([body,pucker],.05)
ln=[(onto(body,q),.007,.004) for q in([(-.07,.44,.30),(.02,.455,.30),(.10,.44,.28)],[(-.05,.385,.36),(.01,.395,.36),(.06,.385,.36)])]
ln+=[(onto(body,[(x*.155,-.10+y*.13,.46),(x*.235,-.10+y*.20,.44)]),.008,.004) for x,y in((-.5,-1.),(0.05,-1.1),(.55,-1.))]
ln+=[(onto(body,q),.009,.005) for q in([(-.44,.10,.10),(-.40,.02,.20),(-.40,-.06,.22)],[(.45,.06,.08),(.42,-.02,.18),(.41,-.10,.2)],[(-.2,.30,-.4),(-.05,.22,-.45),(-.12,.08,-.46)],[(.22,.22,-.42),(.12,.08,-.46),(.2,-.08,-.44)],[(-.18,-.2,-.42),(.0,-.14,-.46),(.12,-.26,-.4)])]
B=solid(body,(-.72,-.72,-.46),(.72,.76,.56),.0135,1500,ln,ang=20)
OUT={}
# breakable: the face stays, everything round it tears off
CE=[(0,-.02,.42),(-.02,.46,.10),(0,-.45,.12),(-.45,.05,.02),(.45,.05,.02),(-.24,.26,-.28),(.24,.26,-.28),(-.22,-.22,-.30),(.22,-.22,-.30)]
Q_,S_,OR,_=organic([B],body,CE,[],.075,.055,11,.0125,.026,5,static=(0,),flesh=0,ang=20,lip=.021)
OR[0]=(0,0,0)
for i in Q_:OUT['b%d'%i]=(Q_[i][0]-A(*OR[i]),Q_[i][1])
# unit pieces the animation scales
ch=U([ell((0,0,0),(1,.95,.98)),ell((.1,-.25,.12),(.86,.78,.84))],.3);OUT['cheek']=solid(ch,(-1.2,)*3,(1.2,)*3,.06,180,[(onto(ch,[(-.62,.30,.75),(-.75,-.05,.65),(-.62,-.40,.65)]),.045,.02)],mx=.2,sc=.5,e=.06,aow=0,ang=20)
OUT['eye']=solid(ell((0,0,0),(1,1,1)),(-1.1,)*3,(1.1,)*3,.08,150,mx=.35,sc=.5,e=.05,aow=0,bias=.34,ang=13)
OUT['lid']=solid(ell((0,0,0),(1.09,1.03,1.25)),(-1.35,)*3,(1.35,)*3,.09,110,mx=.4,sc=.5,e=.05,aow=0,bias=.36,ang=12)
# pacifier: butterfly guard with vent holes, stem, knob and a swinging ring handle
def ex(p):
    x,y=np.abs(p[:,0]),p[:,1];d=smin(np.hypot(x-.105,(y-.012)*.92)-.098,np.hypot(x,(y)*1.0)-.085,.06);zc=p[:,2]+.35*p[:,0]**2
    return -smin(-d,-(np.abs(zc)-.016),.012)
guard=sub(lambda p:ex(p),lambda p:np.hypot(np.abs(p[:,0])-.128,(p[:,1]-.004)*.8)-.024,.010)
knob=U([cap((0,0,.0),(0,0,.075),.052,.046),ell((0,0,.092),(.082,.080,.050))],.03)
hr=lambda p:(lambda q:np.hypot(np.hypot(q[:,0],q[:,1])-.108,q[:,2])-.0185)((p-A(-.022,-.115,.122))@np.array([[1,0,0],[0,.966,-.259],[0,.259,.966]]))
pac=lambda p:np.minimum(U([guard,knob],.02)(p),hr(p))
OUT['pac']=solid(pac,(-.26,-.28,-.10),(.26,.13,.20),.0072,700,ang=22,mx=.016,aow=.3,bias=.36,sc=.06,e=.008,
  extra=lambda p:np.where((np.hypot(np.abs(p[:,0])-.128,(p[:,1]-.004)*.8)<.0255)&(np.abs(p[:,2]+.35*p[:,0]**2)<.0145),-.01,.01))
# glowing core seen through the holes: a knot of nerve
core=U([ell((0,0,-.02),(.27,.26,.26)),*[c for a in np.arange(7)*.9 for c in chain([(0,0,0),(np.cos(a)*.26,np.sin(a)*.26,.08*np.cos(a*3)),(np.cos(a+.25)*.36,np.sin(a+.25)*.36,.12*np.sin(a*2))],[.10,.055,.012])]],.07)
OUT['core']=solid(core,(-.42,)*3,(.42,)*3,.0145,420,ang=20,mx=.05,aow=.6)
# one braid, straight along z (0..1): three nerve strands plaited, splitting apart into forked tips
def braid(fork):
    P=[];I=[];C=[];N=15 if fork else 11;S=5
    for j in range(3):
        for i in range(N):
            u=i/(N-1);ph=2*np.pi*(1.65*u+j/3);w=.62*(1-.55*u);g=max(0,(u-(.70 if fork else .80)))/(.30 if fork else .20)
            x,y=np.cos(ph)*w,np.sin(ph)*w*.8
            if g>0:x+=(j-1)*(2.6 if fork else 1.25)*g**1.3;y*=1-g;x=x*(1-.3*g)
            r=(.60*(1-.50*u))*(1-g**2*.93)
            for k in range(S):a=2*np.pi*k/S;P.append((x+np.cos(a)*r,y+np.sin(a)*r,u));C.append(1 if j==2 else 0)
        o=j*N*S
        for i in range(N-1):
            for k in range(S):a=o+i*S+k;b=o+i*S+(k+1)%S;I+=[(a,b,a+S),(b,b+S,a+S)]
    return np.array(P),np.array(I),np.array(C)
Q=16000;J={'q':Q,'org':OR,'m':{},'br':{}}
for k,(t,l) in OUT.items():J['m'][k]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
BRD={}
for n,f in(('long',True),('short',False)):
    P,I,C=braid(f);BRD[n]=(P,I,C);J['br'][n]=[np.round(P,3).reshape(-1).tolist(),I.reshape(-1).tolist(),C.tolist()]
json.dump(J,open('f.json','w'));pickle.dump((OUT,OR,BRD,BR,EY),open('f.pkl','wb'));print({k:len(v[0]) for k,v in OUT.items()},len(BRD['long'][1]),len(BRD['short'][1]))
