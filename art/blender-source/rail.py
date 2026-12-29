# ================= NEURON RAIL: a spinal column carried like a staff =================
exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
BO,CU=5,6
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
# ================= UNDERSIDE: one long twisted muscle, tied to every vertebra with tendon =================
MU,TE=7,8
grp('frame')
zs=[.300,.180,.060,-.060,-.176,-.288,-.394,-.494];ys=[0,-.006,-.010,-.008,0,.009,.017,.022];ss=[1,.99,.97,.94,.95,.89,.83,.77]
PZ=[.430,.360,.260,.060,-.140,-.300,-.440,-.530,-.572];PY=[-.040,-.080,-.103,-.116,-.114,-.106,-.090,-.056,-.020]
cen=lambda z:np.interp(-np.asarray(z),-A(*PZ),PY)
swell=lambda z:.0105+.0085*np.clip(np.sin(np.pi*np.clip((.36-np.asarray(z))/.86,0,1)),0,1)**.8+.0028*np.sin(np.asarray(z)*52)
def strand(k):
    zz=np.linspace(.425,-.565,46);P=[];R=[]
    for z in zz:
        s=float(swell(z));a=z*9.5+k*2*np.pi/3;o=s*.92;P.append((o*np.cos(a),float(cen(z))+o*np.sin(a)*.85,z));R.append(s*.98)
    return U(chain(P,R),.004)
mus=[strand(k) for k in range(3)]
muscle=lambda p:np.min([smin(mus[0](p),mus[1](p),.0035),mus[2](p)],0)
ends=lambda p:np.maximum(.335-p[:,2]+.012*np.sin(np.arctan2(p[:,1]+.09,p[:,0])*5),-9)
ende=lambda p:p[:,2]+.470+.012*np.sin(np.arctan2(p[:,1]+.09,p[:,0])*5)
part('muscle',muscle,MU,(-.05,-.17,-.60),(.05,.01,.46),.0040,3600,fld=[(ends,lambda l:TE*3+l%3,.012),(ende,lambda l:TE*3+l%3,.012)],ang=12)
# tendon slings: a strap under the muscle that splits and grabs both sides of the bone above
sl=[]
for z,y,s in zip(zs,ys,ss):
    c=float(cen(z));w=float(swell(z))*2+.0035;top=y-.030*s;xx=.052*s
    for e in(-1,1):sl.append(U(chain([(0,c-w,z),(e*w*.80,c-w*.62,z+.002),(e*w*1.02,c+w*.15,z+.001),(e*xx*.82,(c+top)/2+.012,z-.002),(e*xx,top+.012,z)],[.0062,.0060,.0052,.0044,.0072],(1,1,1.7)),.004))
part('tendons',mn(*sl),TE,(-.08,-.18,-.53),(.08,.02,.34),.0036,2600,ang=14)
def fist(c0,c1,r,n):      # a grip grown out of the muscle: knuckled flesh with a bone end
    a,b=A(*c0),A(*c1);return U(chain([tuple(a+(b-a)*t) for t in np.linspace(0,1,n)],[r*(1.0+.13*(i%2)-.10*abs(i/(n-1)-.45)) for i in range(n)]),.006)
for n_,c0,c1,r_ in(('grip',(0,-.118,.014),(0,-.248,.050),.0255),('fore',(0,-.112,-.352),(0,-.198,-.372),.0225)):
    lo=tuple(np.minimum(c0,c1)-.045);hi=tuple(np.maximum(c0,c1)+.045)
    part(n_,fist(c0,c1,r_,9),MU,lo,hi,.0036,900,ang=14)
    d=A(*c1)-A(*c0);d/=np.linalg.norm(d);e=A(*c1)+d*.012
    part(n_+' bone',U([cap(tuple(e-d*.014),tuple(e+d*.012),r_*.80,r_*.62)]+[cap(tuple(e+d*.012+A(s*.010,0,0)),tuple(e+d*.016+A(s*.011,0,0)),r_*.52,r_*.46) for s in(-1,1)],.008),BO,tuple(A(*lo)-.02),tuple(A(*hi)+.02),.0034,260)
part('trig',U(chain([(0,-.122,-.036),(0,-.146,-.049),(0,-.168,-.043),(0,-.180,-.030)],[.0085,.0072,.0055,.0018],(1.2,1,1)),.004),BO,(-.02,-.19,-.07),(.02,-.10,-.01),.0024,200)
part('guard',lambda p:np.maximum(np.hypot(np.hypot(p[:,1]+.124,(p[:,2]+.036))-.058-.003*np.sin(p[:,2]*90),p[:,0]*.75)-.0052,p[:,1]+.114),TE,(-.02,-.20,-.11),(.02,-.105,.04),.0028,340)
# ================= ATLAS: the collar the ribs hinge from =================
grp('atlas')
part('ring',U([lambda p:np.hypot(np.hypot(p[:,0],p[:,1])-.050,p[:,2]*.7)-.0150]+[lambda p,a=a:np.linalg.norm((p-A(.060*np.cos(a),.060*np.sin(a),-.008))/1,axis=1)-.0175 for a in np.arange(6)*np.pi/3+np.pi/6]+chain([(0,0,.012),(0,0,.046)],[.044,.036]),.012),BO,(-.09,-.09,-.03),(.09,.09,.09),.0040,1500)
# one rib, hinge at the origin, bowing out (+y) and closing ahead of the orb
grp('rib')
part('rib',U(chain([(0,0,0),(0,.040,-.040),(0,.062,-.100),(0,.056,-.165),(0,.028,-.222),(0,.004,-.248)],[.0125,.0115,.0105,.0095,.0075,.0030],(1.25,1,1)),.006),BO,(-.03,-.03,-.27),(.03,.09,.03),.0034,560)
NAME='nr';HIM=(BO,CU,MU);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
