# ================= NEURON RAIL: a spinal column carried like a staff =================
exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
BO,CU,RB=5,6,7
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def drum(r,h,w):       # vertebral body: spool with flared end plates
    def f(p):
        q=np.hypot(p[:,0]*.92,p[:,1]);R=r-w*(1-np.clip(np.abs(p[:,2])/h,0,1)**2.4);return -smin(-(q-R)*.9,-(np.abs(p[:,2])-h),.007)
    return f
def coil(r,h,w,n):      # copper wire wound round the waist
    P=[];m=n*12
    for i in range(m+1):a=i/12*2*np.pi;z=(i/m-.5)*h;P.append((r*np.cos(a)/.92,r*np.sin(a),z))
    return U(chain(P,[w]*len(P)),.0006)
arch=lambda R,y,w:lambda p:np.maximum(np.hypot(np.hypot(p[:,0],p[:,1]-y)-R,p[:,2]*.62)-w,-p[:,1]+y-.030)
def vert(n,r,h,proc,wing):
    grp(n)
    b=drum(r,h,.016);fs=[b,arch(.030,r+.020,.0095)]+proc+[f for s in(-1,1) for f in wing(s)]
    part('bone',U(fs,.012),BO,(-.17,-.08,-.10),(.17,.24,.14),.0042,1500)
    part('coil',coil(r-.0135,h*1.05,.0046,5),CU,(-.08,-.08,-.05),(.08,.08,.05),.0030,900)
# lumbar: blunt hatchet fin, heavy straight wings. thoracic: long thorn that sweeps back over the next one
hz=poly2([(-.016,.098),(-.026,.140),(-.030,.176),(-.014,.200),(.022,.206),(.052,.190),(.056,.166),(.036,.140),(.022,.098)])
hatchet=lambda p:-smin(-hz(p[:,2],p[:,1]),-(np.abs(p[:,0])-.0100-.004*np.clip((p[:,1]-.165)/.03,0,1)),.014)
vert('vl',.064,.043,[hatchet,U(chain([(0,.108,.0),(0,.150,.010)],[.016,.012],(.7,1,1)),.006)],lambda s:[U(chain([(s*.040,.045,.004),(s*.085,.060,.008),(s*.128,.052,.022)],[.017,.0125,.0155],(1,.8,1)),.010)])
vert('vt',.056,.040,[U(chain([(0,.100,.0),(0,.135,.022),(0,.163,.060),(0,.172,.102)],[.016,.0135,.0105,.0045],(.72,1,1)),.008)],lambda s:[U(chain([(s*.036,.044,.004),(s*.076,.070,.016),(s*.108,.098,.038)],[.015,.0115,.0130],(1,.85,1)),.010)])
# ================= SACRUM + PELVIS = the stock =================
grp('stock')
wing=[]
OUTL=poly2([(-.040,.030),(-.052,.082),(-.022,.132),(.040,.156),(.106,.142),(.142,.098),(.128,.052),(.090,.022),(.086,-.008),(.122,-.040),(.146,-.086),(.122,-.128),(.066,-.128),(.034,-.092),(.022,-.040),(-.010,.004)])
def side(s):
    def f(p):
        z,y=p[:,2]-.040,p[:,1];o=OUTL(z,y);h=np.hypot((z-.084)/1.1,y+.080)-.0245;d=np.maximum(o,-h);rim=.0050*np.clip(1+d/.018,0,1)
        X=.052+.62*np.clip(y-.02,0,1)-.9*np.clip(y-.09,0,1)**1.5+.16*(.05-z)*(y>-.0)-.10*np.clip(-y,0,1);return -smin(-(np.abs(p[:,0]*s-X)-.0062-rim)*.78,-d,.009)
    return f
for s in(-1,1):wing+=[side(s),lambda p,s=s:np.linalg.norm((p-A(s*.060,-.002,.082)),axis=1)-.0265]
sac=U(chain([(0,.004,-.010),(0,.002,.050),(0,-.018,.105),(0,-.050,.150),(0,-.076,.178)],[.050,.044,.034,.020,.0085],(1,.72,1)),.016)
part('pelvis',U([sac]+wing,.016),BO,(-.18,-.15,-.07),(.18,.18,.24),.0042,3400)
part('ridge',U([cap((0,.045-.018*i,.006+.036*i),(0,.049-.020*i,.020+.036*i),.0125-.0018*i,.0095-.0018*i,(.7,1,1)) for i in range(4)],.006),BO,(-.03,-.05,-.02),(.03,.08,.16),.0032,300)
# ================= THE HARNESS: dark rail under the bodies, two wrapped grips =================
grp('frame')
part('rod',U(chain([(0,-.100,.36),(0,-.112,.10),(0,-.104,-.30),(0,-.088,-.50),(0,-.030,-.560)],[.0135,.0135,.0135,.0125,.0115]),.006),MD,(-.03,-.14,-.83),(.03,-.05,.39),.0036,520)
zs=[.300,.180,.060,-.060,-.176,-.288,-.394,-.494];ys=[0,-.006,-.010,-.008,0,.009,.017,.022];ss=[1,.99,.97,.94,.95,.89,.83,.77]
part('clips',mn(*[mn(cyl(2,(0,float(np.interp(-z,[-.36,-.10,.30,.62],[-.100,-.112,-.104,-.086])),z),.0205,.0095,.003),box((0,-.082+.02*(i/7),z),(.0085,.022,.0085),.003)) for i,z in enumerate(zs)]),DS,(-.03,-.14,-.52),(.03,-.04,.33),.0034,1000)
def wrap(c0,c1,r):
    a,b=A(*c0),A(*c1);t=(b-a)/np.linalg.norm(b-a);L_=np.linalg.norm(b-a)
    def f(p):q=p-a;h=q@t;rr=np.linalg.norm((q-h[:,None]*t)*A(1.12,1,.92),axis=1);return np.maximum(rr-r-.0035*np.abs(np.sin(h*np.pi/.030))-.006*np.clip((h-L_+.03)/.03,0,1),np.abs(h-L_/2)-L_/2)*.8
    return f
part('grip',wrap((0,-.108,.012),(0,-.262,.052),.0245),RB,(-.045,-.28,-.03),(.045,-.09,.09),.0036,800)
part('fore',wrap((0,-.100,-.352),(0,-.208,-.374),.0220),RB,(-.045,-.225,-.41),(.045,-.09,-.31),.0036,600)
part('trig',U(chain([(0,-.112,-.036),(0,-.140,-.048),(0,-.160,-.040)],[.0070,.0062,.0050],(1.4,1,1)),.004),CU,(-.02,-.17,-.06),(.02,-.10,-.02),.0024,140)
part('guard',lambda p:np.maximum(np.hypot(np.hypot(p[:,1]+.118,p[:,2]+.036)-.055,p[:,0]*.75)-.0050,p[:,1]+.108),DS,(-.02,-.19,-.11),(.02,-.10,.04),.0028,340)
# ================= ATLAS: the collar the ribs hinge from =================
grp('atlas')
part('ring',U([lambda p:np.hypot(np.hypot(p[:,0],p[:,1])-.050,p[:,2]*.7)-.0150]+[lambda p,a=a:np.linalg.norm((p-A(.060*np.cos(a),.060*np.sin(a),-.008))/1,axis=1)-.0175 for a in np.arange(6)*np.pi/3+np.pi/6]+chain([(0,0,.012),(0,0,.046)],[.044,.036]),.012),BO,(-.09,-.09,-.03),(.09,.09,.09),.0040,1500)
# one rib, hinge at the origin, bowing out (+y) and closing ahead of the orb
grp('rib')
part('rib',U(chain([(0,0,0),(0,.040,-.040),(0,.062,-.100),(0,.056,-.165),(0,.028,-.222),(0,.004,-.248)],[.0125,.0115,.0105,.0095,.0075,.0030],(1.25,1,1)),.006),BO,(-.03,-.03,-.27),(.03,.09,.03),.0034,560)
NAME='nr';HIM=(BO,CU);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
