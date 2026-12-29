# ================= LAWN & ORDER: a bouquet of six lawn darts, a lawn-chair tube frame, a croquet mallet for a hammer =================
exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
EN,WD,YL,FN,CR,RD=5,6,7,8,9,10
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
to=lambda m:(lambda l:l%3+m*3)
RR=.071
# ---- frame: one bent lawn-chair tube, front sight down, under the cylinder and up the back
grp('frame')
part('tube',tube([(0,.012,-.206),(0,-.050,-.206),(0,-.116,-.168),(0,-.127,-.05),(0,-.125,.07),(0,-.106,.160),(0,-.045,.200),(0,.002,.203)],[.0155]*5,64,.004),LT,(-.03,-.15,-.23),(.03,.03,.23),.0036,1500,ang=14)
part('axle',cyl(2,(0,0,.0),.0085,.210,.002),DS,(-.02,-.02,-.225),(.02,.02,.215),.0030,220)
for i,z in enumerate((-.206,.203)):part('nut%d'%i,cyl(2,(0,0,z),.0215,.0165,.005),RD,(-.03,-.03,z-.03),(.03,.03,z+.03),.0030,260)
GP=[(0,-.092,.158),(0,-.143,.182),(0,-.202,.210),(0,-.247,.232)]
gd=A(*GP[3])-A(*GP[1]);gd/=np.linalg.norm(gd);g0=A(*GP[1])
al=lambda p:(p-g0)@gd
grip=tube(GP,[.029,.031,.028,.035],26,.006,(.88,1,1))
part('grip',grip,WD,(-.05,-.29,.12),(.05,-.05,.29),.0036,1300,ang=9,fld=[(lambda p:np.abs(al(p)-.082)-.0085,to(RD),.008),(lambda p:np.abs(al(p)-.060)-.0045,to(CR),.007)])
part('ferrule',tube([(0,-.082,.152),(0,-.102,.164)],[.0335,.0345],6,.003,(.92,1,1)),RD,(-.05,-.14,.10),(.05,-.02,.21),.0032,260,ang=12)
part('guard',tube([(0,-.128,.040),(0,-.168,.062),(0,-.180,.110),(0,-.166,.165),(0,-.150,.182)],[.0070]*3,30,.003,(1.5,1,1)),RD,(-.02,-.19,.02),(.02,-.10,.20),.0030,420,ang=12)
part('trigger',tube([(0,-.122,.112),(0,-.143,.108),(0,-.160,.096)],[.0085,.0075,.0055],12,.003),DS,(-.02,-.17,.08),(.02,-.09,.13),.0028,180)
# ---- the front sight is the toy's own yellow hoop: every dart leaves through the middle of it
grp('hoop')
part('hoop',turn_ if False else (lambda p:np.hypot(np.hypot(p[:,0],p[:,1]-RR)-.0475,p[:,2]+.196)-.0098),YL,(-.07,-.01,-.225),(.07,.13,-.185),.0032,900,ang=9)
part('collar',box((0,.0190,-.206),(.013,.0085,.0150),.004),RD,(-.02,0,-.23),(.02,.04,-.18),.0028,160)
# ---- cylinder: fluted enamel drum
grp('drum')
an=np.arange(6)*np.pi/3+np.pi/2
def drum(p):
    r=np.hypot(p[:,0],p[:,1]);d=np.maximum(r-.0975,np.abs(p[:,2])-.054);d=np.where((r>.090)&(np.abs(p[:,2])>.0465),np.maximum(d,np.hypot(np.maximum(r-.090,0),np.maximum(np.abs(p[:,2])-.0465,0))-.0075),d)
    for a in an+np.pi/6:q=np.hypot(p[:,0]-.1155*np.cos(a),p[:,1]-.1155*np.sin(a));d=smin(-(-d),9*np.ones(len(p)),.001) if False else np.maximum(d,.0290-q)
    for a in an:d=np.maximum(d,0.0205-np.hypot(p[:,0]-RR*np.cos(a),p[:,1]-RR*np.sin(a)))
    return np.maximum(d,.0115-r)
part('drum',drum,EN,(-.11,-.11,-.065),(.11,.11,.065),.0036,3400,ang=9,fld=[(lambda p:np.abs(np.abs(p[:,2])-.034)-.0040+9*(np.hypot(p[:,0],p[:,1])<.084),to(CR),.008)])
# ---- one dart, nose to -z, centred in its chamber
grp('dart')
nose=lambda p:poly2([(-.158,-.02),(-.158,.0),(-.150,.0030),(-.128,.0065),(-.116,.0150),(-.098,.0182),(-.078,.0165),(-.066,.0122),(-.062,-.02)])(p[:,2],np.hypot(p[:,0],p[:,1]))
NP=[(-.176,0),(-.172,.0024),(-.140,.0052),(-.128,.0080),(-.118,.0150),(-.106,.0186),(-.092,.0190),(-.076,.0160),(-.064,.0116)]
nose=lambda p:poly2([(NP[0][0],-.02)]+NP+[(-.064,-.02)])(p[:,2],np.hypot(p[:,0],p[:,1]))
part('nose',nose,LT,(-.03,-.03,-.19),(.03,.03,-.05),.003,620,tn=turn(2,NP,18),keep=1,sf=nose)
part('shaft',cyl(2,(0,0,.035),.0118,.112,.003),FN,(-.02,-.02,-.085),(.02,.02,.155),.0028,300)
fp=poly2([(.062,.006),(.100,.0365),(.112,.0410),(.158,.0430),(.165,.0385),(.152,.006)])
def fins(p):
    d=np.full(len(p),9.)
    for a in(np.pi/2,np.pi/2+2*np.pi/3,np.pi/2+4*np.pi/3):
        u=p[:,0]*np.cos(a)+p[:,1]*np.sin(a);v=-p[:,0]*np.sin(a)+p[:,1]*np.cos(a);d=np.minimum(d,np.maximum(fp(p[:,2],u),np.abs(v)-.0034))
    return d
part('fins',fins,FN,(-.052,-.052,.05),(.052,.052,.175),.0026,1000,ang=6,fld=[(lambda p:np.abs(p[:,2]-.133)-.0060,to(CR),.006)])
part('tail',cyl(2,(0,0,.152),.0150,.0085,.004),CR,(-.02,-.02,.14),(.02,.02,.165),.0026,160)
# ---- the hammer: a tiny croquet mallet, pivot at the origin, standing up when it strikes
grp('mallet')
part('stem',tube([(0,0,0),(0,.044,.004),(0,.075,0)],[.0095,.0075,.0085],12,.003),WD,(-.02,-.02,-.02),(.02,.08,.02),.0028,220)
part('head',cyl(2,(0,.075,0),.0265,.0400,.006),WD,(-.035,.04,-.05),(.035,.11,.05),.0030,760,ang=9,fld=[(lambda p:np.abs(np.abs(p[:,2])-.024)-.0055,to(RD),.007)])
NAME='dt';HIM=(EN,WD,YL,FN,CR,RD,LT);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
