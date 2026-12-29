# ================= ROOT BOW: a spine for the stave, ribs swept back round the hand, vines wound through it =================
exec(open('/home/claude/bl/whead.py').read())
BN,VN,LF,BD,TH=5,6,7,8,9
# stave: S-curved spine in the y-z plane, forward is -z; recurved tips
def zs(y):
    a=abs(y);return -.075*np.cos(min(a/.42,1)*np.pi/2)+ .055*max(0,(a-.16)/.34)**1.6 -.050*max(0,(a-.40)/.12)**2
YS=np.linspace(-.52,.52,60);ST=[(0,y,zs(y)) for y in YS]
def srad(y):a=abs(y);return np.interp(a,[0,.06,.30,.44,.52],[.0165,.0170,.0150,.0105,.0045])
grp('bow')
core=U(chain(ST,[srad(y) for y in YS]),.006)
# vertebrae: a bead with a spinous knob facing forward and two little wings
vt=[]
vy=[];y=.062
while y<.45:
    vy.append(y);y+=np.interp(y,[.06,.45],[.052,.034])
for s in(1,-1):
    for y0 in vy:
        y=y0*s;k=np.interp(y0,[.06,.30,.45],[1,.85,.48]);c=A(0,y,zs(y));sl=(zs(y+.01)-zs(y-.01))/.02;T=A(0,1,sl);T/=np.linalg.norm(T);Nf=A(0,sl,-1);Nf/=np.linalg.norm(Nf)
        vt.append(cap(tuple(c-T*.010*k),tuple(c+T*.010*k),.0245*k,.0245*k))
        vt.append(cap(tuple(c+Nf*.016*k),tuple(c+Nf*.052*k-T*s*.014*k),.0115*k,.0065*k))
        for x in(-1,1):vt.append(cap(tuple(c),tuple(c+A(x*.036*k,0,.006)),.0100*k,.0070*k))
VT=U(vt,.007)
ribs=[]
RP=[(.340,.074,.085),(.262,.104,.125),(.180,.124,.150),(.098,.132,.160),(-.098,.128,.155),(-.180,.110,.132),(-.262,.086,.098)]
def rib(y,w,dp,x):
    z0=zs(y);P=[(0,y,z0),(x*w*.55,y+.020,z0-.006),(x*w*.98,y+.004,z0+dp*.34),(x*w*.96,y-.026,z0+dp*.72),(x*w*.62,y-.050,z0+dp*1.02),(x*w*.36,y-.058,z0+dp*1.08)]
    C=crv(P,30);R=np.interp(np.linspace(0,1,len(C)),[0,.2,.6,1],[.0110,.0098,.0092,.0066]);return U(chain([tuple(c) for c in C],list(R)),.003)
RB=[rib(y,w,d,x) for y,w,d in RP for x in(-1,1)]
bone=lambda p:smin(np.min([smin(core(p),VT(p),.006)],0),np.min([r(p) for r in RB],0),.008)
part('bone',bone,BN,(-.16,-.56,-.17),(.16,.56,.16),.0044,9000,ang=11,dense=1)
part('wrap',tube([(0,-.050,zs(-.05)),(0,0,zs(0)),(0,.050,zs(.05))],[.0245,.0265,.0245],12,.003),TH,(-.04,-.07,-.12),(.04,.07,-.03),.0034,700,ang=9,fld=[(lambda p:np.abs(((p[:,1]+p[:,0]*.6)/.0150)%1-.5)*.015-.0014,to(DK),.004)])
# vines wind up the stave and weave through the ribs
def vine(ph,t0,t1,n,R0,seed):
    o=[]
    for u in np.linspace(0,1,90):
        y=t0+(t1-t0)*u;a=ph+u*n*2*np.pi;r=R0*np.interp(abs(y),[0,.07,.30,.50],[1.05,1.0,.78,.38])*(1+.18*np.sin(u*17+seed));o.append((r*np.cos(a),y,zs(y)+r*np.sin(a)*.95))
    return o
V1=vine(.4,-.47,.50,6.2,.036,1);V2=vine(3.3,-.50,.44,-4.6,.041,5)
# a loose runner that hangs from rib to rib on each side
V3=[(.030,-.300,zs(-.3)+.010),(.095,-.262,-.005),(.118,-.200,.030),(.122,-.120,.050),(.140,-.060,.020),(.139,.030,.045),(.146,.098,.035),(.132,.170,.020),(.116,.250,.030),(.070,.320,.015),(.025,.385,zs(.385))]
V4=[(-.028,.250,zs(.25)),(-.110,.262,-.010),(-.134,.180,.010),(-.140,.110,.040),(-.136,.020,.030),(-.138,-.080,.050),(-.122,-.170,.020),(-.090,-.255,.022),(-.030,-.330,zs(-.33))]
part('vineA',U(chain(V1,list(np.interp(np.linspace(0,1,90),[0,.1,.85,1],[.004,.0088,.0080,.0030]))),.002),VN,(-.08,-.52,-.14),(.08,.55,.08),.0034,2600,ang=11)
part('vineB',U(chain(V2,list(np.interp(np.linspace(0,1,90),[0,.1,.85,1],[.003,.0072,.0066,.0028]))),.002),VN,(-.08,-.54,-.14),(.08,.50,.08),.0034,2200,ang=11)
part('vineC',tube(V3,[.0045,.0070,.0070,.0040],60,.002),VN,(-.02,-.34,-.10),(.17,.42,.08),.0034,1300,ang=11)
part('vineD',tube(V4,[.0045,.0066,.0066,.0036],56,.002),VN,(-.17,-.36,-.10),(.02,.29,.08),.0034,1200,ang=11)
# leaves: folded almonds
def leafS(c,d,up,L,w):
    c,d,up=A(*c),A(*d),A(*up);d/=np.linalg.norm(d);s=np.cross(d,up);s/=np.linalg.norm(s);n=np.cross(s,d)
    def f(p):
        q=p-c;u=q@d/L;v=q@s;h=q@n;uc=np.clip(u,0,1);W=w*np.sin(np.pi*uc**.75)*(1.02-.25*uc)+.0008;e=np.abs(v)-W;m=h-(np.abs(v)*.55-.10*L*uc*uc*0)-(-.18*L*uc*uc);return np.maximum(np.maximum(e*.8,np.abs(m)-.0030),np.maximum(-u,u-1)*L)
    return f
rs=np.random.RandomState(11);LV=[]
def putl(V,idx,L):
    for k,i in enumerate(idx):
        p=A(*V[i]);q=A(*V[min(i+1,len(V)-1)]);t=q-p;t/=np.linalg.norm(t);out=A(p[0],0,p[2]-zs(p[1]));out/=np.linalg.norm(out)+1e-9;d=out*.75+t*(.55 if k%2 else -.35)+A(0,.18,0)+rs.normal(size=3)*.12;LV.append((p,d,t+out*.3,L*(.85+.35*rs.rand())))
c3=crv(V3,60);c4=crv(V4,56)
putl(V1,[9,20,31,60,70,80,87],.054);putl(V2,[8,18,30,62,74,85],.048);putl(c3,[8,18,27,36,45,54],.056);putl(c4,[8,18,28,37,46],.056)
lf=[leafS(p,d,u,L,L*.30) for p,d,u,L in LV]
part('leaves',lambda p:np.min([f(p) for f in lf],0),LF,(-.22,-.58,-.20),(.22,.60,.14),.0036,5200,ang=9)
# six flower buds, one per arrow: built at the origin, opened and closed at runtime
grp('bud')
def petal(a):
    d=A(np.cos(a)*.62,.95,np.sin(a)*.62);d/=np.linalg.norm(d);c=A(np.cos(a)*.0070,.010,np.sin(a)*.0070);return ell(tuple(c+d*.0105),(.0074,.0150,.0052),None)
part('sepal',ell((0,.002,0),(.0100,.0085,.0100)),VN,(-.02,-.02,-.02),(.02,.02,.02),.0024,140)
part('petals',U([cap((np.cos(a)*.005,.006,np.sin(a)*.005),(np.cos(a)*.0150,.0270,np.sin(a)*.0150),.0080,.0042) for a in np.arange(5)*2*np.pi/5],.0015),BD,(-.03,-.01,-.03),(.03,.04,.03),.0022,700,ang=9)
part('heart',ell((0,.0185,0),(.0062,.0085,.0062)),TH+1,(-.02,0,-.02),(.02,.04,.02),.0022,120)
# arrow: a thin spine with a thorn head and a leaf fletching; tip at -z, nock at the origin
grp('arrow')
AL=.60
part('shaft',cyl(2,(0,0,-AL*.47),.0062,AL*.47,.002),BN,(-.02,-.02,-.60),(.02,.02,.01),.0032,240)
part('beads',mn(*[rev(2,[(-.012,.0040),(-.006,.0112),(.004,.0118),(.011,.0040)],c=(0,0,z)) for z in np.linspace(-.47,-.17,7)]),BN,(-.02,-.02,-.50),(.02,.02,-.14),.0026,900,ang=10)
part('thorn',lambda p:poly2([(-.682,-.02),(-.682,.0),(-.600,.0140),(-.560,.0230),(-.548,.0215),(-.545,.0080),(-.535,-.02)])(p[:,2],np.hypot(p[:,0],p[:,1])*(1+.22*np.cos(3*np.arctan2(p[:,1],p[:,0])))),TH,(-.03,-.03,-.70),(.03,.03,-.53),.0028,520,ang=9)
part('curl',tube([(.0085*np.cos(t),.0085*np.sin(t),-.13-.40*t/(2*np.pi*3.2)) for t in np.linspace(0,2*np.pi*3.2,46)],[.0036,.0036,.0024],92,.001),VN,(-.02,-.02,-.56),(.02,.02,-.11),.0024,900,ang=12)
part('fletch',lambda p:np.min([leafS((np.cos(a)*.004,np.sin(a)*.004,-.128),(np.cos(a)*.30,np.sin(a)*.30,1),(np.cos(a),np.sin(a),0),.125,.0010)(p) for a in(np.pi/2,np.pi/2+2.094,np.pi/2+4.189)]+[np.maximum(np.maximum(poly2([(-.128,.004),(-.085,.034),(-.030,.040),(-.004,.026),(-.018,.004)])(p[:,2],p[:,0]*np.cos(a)+p[:,1]*np.sin(a)),np.abs(-p[:,0]*np.sin(a)+p[:,1]*np.cos(a))-.0026),-9) for a in(np.pi/2,np.pi/2+2.094,np.pi/2+4.189)],0),LF,(-.05,-.05,-.14),(.05,.05,.01),.0028,900,ang=7)
NAME='rb';HIM=(BN,VN,LF,BD,TH);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
