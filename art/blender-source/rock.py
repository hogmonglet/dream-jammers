# ================= ROCK BOTTOM, third pass: a huge ball glove on a stick, one spring, one bumper =================
exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
WD,BK,LE,LN,LC,SP,TB,R1,R2,R3_=5,6,7,8,9,10,11,12,13,14
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def crv(P,n=30):
    P=[A(*p) for p in P];o=[]
    for i in range(len(P)-1):
        p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for u in np.linspace(0,1,max(3,n//(len(P)-1)+1))[:-1]:o.append(.5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u**3))
    return o+[P[-1]]
def tube(P,R,n=30,k=.006,flat=None):
    C=crv(P,n);r=np.interp(np.linspace(0,1,len(C)),np.linspace(0,1,len(R)),R);return U(chain([tuple(c) for c in C],list(r),flat),k)
smax=lambda a,b,k:-smin(-a,-b,k)
to=lambda m:(lambda l:l%3+m*3)
# ---- one swoop of driftwood: butt, dip for the hand, long back, and a prow that curls up to catch the arm
grp('stock')
SW=[(0,-.070,.365),(0,-.022,.270),(0,-.018,.160),(0,-.030,.040),(0,-.030,-.090),(0,-.022,-.190),(0,.012,-.272),(0,.078,-.302),(0,.134,-.276)]
st=tube(SW,[.050,.040,.032,.034,.038,.036,.031,.026,.022],56,.010,(.86,1,1))
hdl=tube([(0,-.030,.150),(0,-.090,.172),(0,-.160,.205)],[.030,.026,.030],12,.008,(.82,1,1));fgr=tube([(0,-.035,-.130),(0,-.085,-.138),(0,-.140,-.128)],[.029,.024,.027],12,.008,(.82,1,1))
wood=U([st,hdl,fgr],.030)
kn=[]      # long whittling cuts
for x,y0,za,zb in((.030,.004,.25,.05),(.031,-.026,.10,-.10),(.032,-.004,-.06,-.20),(-.030,.0,.22,.02),(-.031,-.030,.06,-.14),(.026,-.045,.22,.12),(-.028,-.012,-.10,-.22)):
    P=np.array([(x,y0+.006*np.sin(z*22),z) for z in np.linspace(za,zb,12)])
    for _ in range(12):P=P-wood(P)[:,None]*grad(wood,P)*.9
    kn.append(([tuple(p) for p in P],.0022,.0010))
bark=lambda p:np.minimum(np.minimum(.292-p[:,2]+.010*np.sin(np.arctan2(p[:,0],p[:,1]+.04)*4),.012-p[:,1]+9*(p[:,2]>-.21)+.012*np.sin(np.arctan2(p[:,0],p[:,2]+.30)*3)),np.minimum(p[:,1]+.128+.006*np.sin(p[:,0]*150),9))
part('wood',wood,WD,(-.06,-.21,-.37),(.06,.25,.43),.0042,5200,lines=[(kn,WD*3+1,.010)],fld=[(bark,to(BK),.012)],ang=8)
part('ball',lambda p:np.linalg.norm(p-A(0,.164,-.258),axis=1)-.047,TB,(-.06,.10,-.32),(.06,.23,-.20),.0040,900,lines=[([([(.047*np.cos(t)*.72*s,.164+.047*np.sin(t),-.258+.047*np.cos(t)*.70+.0) for t in np.linspace(-1.5,1.5,14)],.0024,.0024) for s in(1,)],TB*3+2,.006)],ang=6)
for i in range(4):part('rope%d'%i,lambda p,i=i:np.hypot(np.hypot(p[:,0]/.86,p[:,1]+.0275)-.0405,p[:,2]+.030+i*.0098)-.0056,LC,(-.055,-.09,-.08),(.055,.035,-.01),.0032,260)
HG=A(0,.034,-.115)
for s in(-1,1):part('ear%d'%s,U(chain([(s*.044,-.020,-.115),(s*.050,.034,-.115)],[.0165,.0190],(.55,1,1)),.008),MD,(min(s*.02,s*.07),-.05,-.15),(max(s*.02,s*.07),.065,-.08),.0034,260)
part('axle',cyl(0,tuple(HG),.0085,.064,.002),DS,(-.075,.02,-.135),(.075,.05,-.095),.0030,140)
# ---- one fat mousetrap spring round the hinge
grp('spring')
P=[];N=5
for i in range(N*14+1):a=i/14*2*np.pi;P.append((-.036+.072*i/(N*14),.027*np.cos(a),.027*np.sin(a)))
part('coil',U(chain(P,[.0064]*len(P)),.001),SP,(-.05,-.04,-.04),(.05,.04,.04),.0028,2200,ang=18)
# ---- arm and glove, hinge at the origin, arm running back along +z
grp('arm')
AR=[(0,0,0),(0,.016,.075),(0,.030,.150)];part('stick',tube(AR,[.0235,.0195,.0205],12,.006),WD,(-.03,-.03,-.03),(.03,.06,.18),.0036,420,ang=8)
MC=A(0,.062,.255);RT=R3(0,-.16);loc=lambda p:(p-MC)@RT
el=lambda c,r:(lambda p:(np.linalg.norm((p-A(*c))/A(*r),axis=1)-1)*min(r))
FX=[(.012,.075,-.012,.150),(.058,.070,.052,.150),(.099,.052,.106,.126),(.128,.016,.150,.074)]     # finger roots and tips
fing=[tube([(x0,.004,z0),((x0*1.0+x1)*.5,.030,(z0+z1)*.5+.018),(x1,.082,z1+.010)],[.037,.0385,.0315],10,.008) for x0,z0,x1,z1 in FX]
thumb=tube([(-.080,.004,-.030),(-.134,.024,.018),(-.140,.078,.078)],[.042,.042,.033],10,.008)
palm=U([el((.018,.0,.005),(.130,.050,.105)),el((.070,.010,-.062),(.072,.044,.052)),el((-.052,.010,-.066),(.066,.044,.050))],.030)
pocket=el((.004,.078,.022),(.096,.082,.104))
gl=U([U([palm,fing[0]],.022)]+[thumb],.020)
def glove(p):
    q=loc(p);d=palm(q);f=np.stack([g(q) for g in fing],1);e=f[:,0]
    for i in range(1,4):e=smin(e,f[:,i],.007)
    d=smin(d,e,.018);d=smin(d,thumb(q),.018);return smax(d,-pocket(q),.014)
cuffo=lambda q:np.hypot(q[:,0]/1.12,(q[:,1]-.006)*1.18)
def cuff(p):q=loc(p);r=np.interp(q[:,2],[-.150,-.120,-.080],[.0560,.0500,.0600]);return np.maximum(np.abs(cuffo(q)-r)-.0085,np.abs(q[:,2]+.112)-.034)
lin=lambda p:pocket(loc(p))-.0035
L3=lambda P:[tuple(MC+RT@A(*c)) for c in P]
def onto(P,f,n=14):
    P=np.array(P)
    for _ in range(n):P=P-f(P)[:,None]*grad(f,P)*.9
    return [tuple(x) for x in P]
seams=[]
for i in range(3):
    a,b=FX[i],FX[i+1];seams.append((onto(L3(crv([((a[0]+b[0])/2,-.040,.030),((a[0]+b[0])/2,-.030,(a[1]+b[1])/2+.01),((a[2]+b[2])/2,.040,(a[3]+b[3])/2+.024)],12)),glove),.0034,.0024))
seams.append((onto(L3(crv([(-.095,-.030,-.075),(-.03,-.050,-.040),(.050,-.048,-.030),(.120,-.022,-.050)],16)),glove),.0030,.0030))
part('glove',glove,LE,(-.24,-.03,.09),(.24,.24,.48),.0050,7200,lines=[(seams,LE*3+1,.009)],fld=[(lin,to(LN),.011)],ang=8)
part('cuff',cuff,LE,(-.09,-.03,.08),(.09,.13,.21),.0040,1200,ang=10)
part('strap',lambda p:(lambda q:np.maximum(np.abs(cuffo(q)-.0615)-.0052,np.abs(q[:,2]+.118)-.0125))(loc(p)),LC,(-.09,-.03,.10),(.09,.14,.18),.0034,600)
# web: fat laces crossed between thumb and first finger
wb=[]
for t in(.16,.40,.64,.88):
    a=np.array(crv([(-.080,.004,-.030),(-.134,.024,.018),(-.140,.078,.078)],20));b=np.array(crv([(.012,.004,.075),(0,.030,.130),(-.012,.082,.160)],20));i=int(4+t*(len(a)-5));p,q=a[min(i,len(a)-1)],b[min(i,len(b)-1)];wb.append((p,(p+q)/2+A(-.022,-.010,.030),q))
web=[tube(L3(w),[.0085,.0085,.0085],8,.002) for w in wb]+[tube(L3([wb[0][1]+A(o,0,0),(wb[1][1]+wb[2][1])/2+A(o*1.2,-.003,.004),wb[3][1]+A(o,0,0)]),[.0085,.0085],10,.002) for o in(-.026,.026)]
part('web',lambda p:np.min([w(p) for w in web],0),LC,(-.20,-.01,.18),(.06,.24,.48),.0038,1700,ang=14)
# ---- smooth river stones
grp('rocks')
rs=np.random.default_rng(4)
def stone(c,r,rot,m,n,vein):
    c=MC+RT@A(*c);M=R3(1,rot)@R3(0,rot*.6)
    f=lambda p:(lambda q:(np.power(np.sum(np.power(np.abs(q/A(*r)),2.35),axis=1),1/2.35)-1)*min(r)+.0016*wob(q,26,rot))((p-c)@M)
    ln=[]
    if vein:
        P=np.array([c+M@A(r[0]*1.1*np.cos(t),r[1]*1.1*np.sin(t),r[2]*.25*np.sin(t*2)) for t in np.linspace(.2,3.0,14)]);ln=[([(onto(P,f),.0034,.0026)],R3_*3+2,.008)]
    b=max(r)+.012;part(n,f,m,tuple(c-b),tuple(c+b),.0040,900,lines=ln,ang=6,keep=1)
stone((-.030,.060,-.020),(.052,.036,.044),.5,R1,'stone A',1);stone((.055,.058,-.012),(.044,.034,.050),1.9,R2,'stone B',0);stone((.012,.062,.070),(.054,.038,.044),2.8,R3_,'stone C',0);stone((-.066,.074,.046),(.034,.026,.038),.9,R2,'stone D',0);stone((.004,.112,.018),(.060,.043,.052),3.6,R1,'stone E',1)
NAME='rk';HIM=(WD,LE,TB,R1,R2,R3_,SP);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
