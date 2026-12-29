import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64,pickle
OUT={};L=A(-.45,.75,.35);L/=np.linalg.norm(L)
# one forked branch, knotted where it splits, waisted for the grip, flared at the tips
wood=U([*chain([(0,-.140,.016),(0,-.10,.008),(.001,-.05,.0),(0,.0,-.010),(0,.045,-.020)],[.025,.0215,.0195,.0215,.0265]),
 *[c for s,w in((-1,1.0),(1,.94)) for c in chain([(0,.045,-.020),(s*.040,.075,-.024),(s*.074,.112,-.030),(s*.086,.158,-.036),(s*.080*w,.212,-.040)],[.024,.0205,.0175,.0155,.0185*w])],
 ell((.020,-.004,-.004),(.012,.014,.012)),ell((0,-.150,.018),(.027,.014,.027))],.022)
wood=sub(wood,ell((0,.108,-.03),(.030,.028,.06)),.02)
tip=[A(s*.0815*w+(-.001 if s<0 else .001),.190,-.0395) for s,w in((-1,1.),(1,.95))]
for c in tip:
    wood=sub(wood,(lambda c:lambda p:np.hypot(np.hypot(p[:,0]-c[0],p[:,2]-c[2])-.0205,p[:,1]-c[1])-.0062)(c),.004)
grain=[]
def drop(pts):
    P=np.array(pts,float)
    for _ in range(40):P-=grad(wood,P)*wood(P)[:,None]
    return [tuple(x) for x in P]
for s in(-1,1):
    for z in(-.05,.02):grain.append((drop([(s*.012,.058,z),(s*.044,.083,z),(s*.074,.120,z),(s*.083,.165,z)]),.0012,.0022))
    grain.append((drop([(s*.100,.135,-.03),(s*.104,.160,-.03),(s*.100,.182,-.03)]),.0016,.0010))
for x,z in((-.02,-.05),(.012,-.06),(-.01,.04),(.02,.03)):grain.append((drop([(x,.035,z),(x*.8,.012,z),(x,-.010,z)]),.0018,.0010))
def go(n,f,lo,hi,vx,tg,ln=None,bias=.30,mx=.009,ang=13,lab=0,aow=.6,sc=.02):
    V,T=mesh(f,lo,hi,vx,tg)
    def sh(p):
        k=grad(f,p,.004);s=((k@L)*.62+(ao(f,p,k,(.006,.014,.03))-1)*aow+bias)*sc;return np.minimum(s,seglines(p,ln)) if ln else s
    V,T=refine(V,T,f,sh,mx,2);V,T,F=iso(V,T,sh);t,l=simplify(V[T],(F<0).astype(int),ang);OUT[n]=(t,l+lab);print(n,len(t))
go('wood',wood,(-.13,-.18,-.08),(.13,.25,.07),.0024,1300,grain,ang=9)
# leather wrap on the grip: overlapping turns on a slant
def wrap(p):
    core=cap((0,-.122,.012),(0,-.028,-.004),.0300,.0285)(p);a=np.arctan2(p[:,0],p[:,2])/(2*np.pi);u=(p[:,1]+.122)/.0165+a;r=.0032*np.abs((u%1)-.5)*2;return np.maximum(core+r-.0008,np.maximum(p[:,1]+.022,-.128-p[:,1]))
def seam(p):a=np.arctan2(p[:,0],p[:,2])/(2*np.pi);u=((p[:,1]+.122)/.0165+a)%1;return (np.minimum(u,1-u)*.0165-.0017)
V,T=mesh(wrap,(-.04,-.14,-.04),(.04,-.01,.05),.0022,1000);k=lambda p:np.minimum(((grad(wrap,p,.006)@L)*.62+.34)*.02,seam(p));V,T=refine(V,T,wrap,k,.007,1);V,T,F=iso(V,T,k);t,l=simplify(V[T],(F<0).astype(int),16);OUT['wrap']=(t,l+2);print('wrap',len(t))
# rubber: a wound tie at each notch, then a flat strap that sags into the pouch
P0=A(0,.13,.2);rub=[]
for c in tip:
    s=np.sign(c[0]);rub.append((lambda c:lambda p:np.max([np.hypot(np.hypot(p[:,0]-c[0],p[:,2]-c[2])-.0155,np.minimum(np.abs(np.abs(p[:,1]-c[1])-.0042),9))-.0046],axis=0))(c))
    a=c+A(0,0,.018);b=P0+A(s*.030,0,-.004);m=(a+b)/2+A(s*.004,-.008,0)
    for dy in(-.0062,-.002,.002,.0062):rub+=chain([a+A(0,dy,0),m+A(0,dy*.8,0),b+A(0,dy*.9,0)],[.0036,.0030,.0036])
go('rubber',U(rub,.004),(-.115,.10,-.07),(.115,.225,.225),.0021,1100,lab=4,mx=.02,ang=15,aow=.2)
po=ell((0,.13,.203),(.036,.0245,.016));pouch=sub(po,ell((0,.13,.186),(.027,.0195,.018)),.004)
go('pouch',pouch,(-.05,.09,.17),(.05,.17,.235),.0018,360,lab=2,ang=16)
go('shot',ell((0,.13,.190),(.0165,)*3),(-.03,.10,.16),(.03,.16,.22),.003,140,lab=6,ang=8,aow=0)
Q=60000;J={'q':Q,'m':{}}
for k_,(t,l) in OUT.items():J['m'][k_]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('/home/claude/bl/s.json','w'));pickle.dump(OUT,open('/home/claude/bl/s.pkl','wb'));print('max',max(np.abs(v[0]).max() for v in OUT.values()),'total',sum(len(v[1]) for v in OUT.values()))
