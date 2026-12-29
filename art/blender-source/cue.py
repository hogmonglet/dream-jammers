# ================= CORNER POCKET: a strip of pool table, a spring-driven cue, a triangle rack of six; the muzzle is the pocket =================
exec(open('/home/claude/bl/whead.py').read())
WD,FE,BR,LE,MP,CH,CR,RD,BC=5,6,7,8,9,10,11,12,13
Y0=.027;Z0=-.200;BR_=.025
grp('table')
sd=poly2([(-.490,.036),(-.490,-.018),(-.455,-.033),(-.300,-.036),(-.060,-.050),(.060,-.058),(.170,-.056),(.232,-.034),(.240,.036)])
def slab(p):
    d=sd(p[:,2],p[:,1]);x=np.abs(p[:,0])-.047+.010*np.clip((-.2-p[:,2])/.3,0,1)*0
    d=-smin(-d,-x,.012);ch=np.maximum(np.abs(p[:,0])-.0285,.0015-p[:,1])
    return -smin(-d,ch,.003)
dia=lambda p:np.min([ (np.abs(p[:,2]-z)/.0125+np.abs(p[:,1]-.008)/.0085-1)*.006 for z in(-.43,-.35,-.27,-.11,-.03,.05)],0)+9*(np.abs(p[:,0])<.040)
felt=lambda p:np.maximum(np.abs(p[:,0])-.0292,-.0015-p[:,1])
part('slab',slab,WD,(-.055,-.07,-.50),(.055,.045,.25),.0042,4200,ang=8,dense=1,fld=[(felt,to(FE),.008),(dia,to(CR),.006)])
part('leather',lambda p:np.maximum(cyl(2,(0,Y0,-.492),.0540,.0130,.006)(p),.0300-np.hypot(p[:,0],p[:,1]-Y0)),LE,(-.07,-.04,-.515),(.07,.09,-.47),.0036,900,ang=9)
part('pocket',lambda p:np.hypot(np.hypot(p[:,0],p[:,1]-Y0)-.0405,p[:,2]+.508)-.0100,BR,(-.06,-.03,-.525),(.06,.085,-.49),.0032,900,ang=9)
for n,z in(('guide',-.030),('stop',.205)):part(n,lambda p,z=z:np.maximum(box((0,Y0+.002,z),(.0275,.0290,.0105),.006)(p),.0165-np.hypot(p[:,0],p[:,1]-Y0)),BR,(-.035,-.01,z-.02),(.035,.065,z+.02),.0030,520,ang=9)
part('chalk',lambda p:np.maximum(box((0,.074,-.030),(.0175,.0170,.0175),.0035)(p),.0150-np.linalg.norm(p-A(0,.1025,-.030),axis=1)),CH,(-.025,.05,-.055),(.025,.10,-.005),.0028,520,ang=9)
GP=[(0,-.040,.140),(0,-.095,.162),(0,-.155,.188),(0,-.196,.204)];gd=A(*GP[3])-A(*GP[1]);gd/=np.linalg.norm(gd);g0=A(*GP[1]);al=lambda p:(p-g0)@gd
part('grip',tube(GP,[.028,.0275,.026,.030],26,.006,(.86,1,1)),LE,(-.05,-.24,.10),(.05,-.02,.25),.0036,1200,ang=9,fld=[(lambda p:np.abs(np.abs(al(p)-.030)-.036)-.0042,to(CR),.007)])
part('cap',tube([(0,-.199,.205),(0,-.211,.210)],[.0305,.0275],6,.003,(.88,1,1)),BR,(-.04,-.25,.16),(.04,-.17,.25),.0032,260,ang=10)
part('guard',tube([(0,-.052,.020),(0,-.098,.036),(0,-.114,.080),(0,-.104,.130),(0,-.090,.152)],[.0066]*3,30,.003,(1.5,1,1)),BR,(-.02,-.13,.0),(.02,-.04,.17),.0030,420,ang=12)
part('trigger',tube([(0,-.050,.086),(0,-.074,.082),(0,-.092,.070)],[.0085,.0072,.0052],12,.003),DS,(-.02,-.11,.05),(.02,-.03,.11),.0028,180)
# the rack stands on the rails, point down, so the bottom ball is always the one on the felt in front of the cue
grp('rack')
s3=np.sqrt(3)*BR_;tri=poly2([(Z0,Y0),(Z0+2*BR_,Y0+2*s3),(Z0-2*BR_,Y0+2*s3)])
def rack(p):
    d=tri(p[:,2],p[:,1]);e=np.abs(d-.0355)-.0062;return -smin(-smax_(e,np.abs(p[:,0])-.0310),-(.0355-p[:,1]),.003)
smax_=lambda a,b:-smin(-a,-b,.005)
part('rack',rack,WD,(-.04,.025,-.33),(.04,.19,-.07),.0036,2200,ang=9,fld=[(lambda p:np.abs(np.abs(p[:,0])-.0215)-.0028+9*(np.abs(tri(p[:,2],p[:,1])-.0355)<.0052),to(CR),.005)])
grp('cue')
CP=[(-.1735,0),(-.1735,.0052),(-.170,.0072),(-.161,.0080),(-.136,.0083),(.235,.0135),(.240,.0155),(.405,.0185),(.410,.0170),(.424,.0165),(.427,.0140),(.427,0)]
cf=lambda p:poly2([(-.1735,-.02)]+CP[1:-1]+[(.427,-.02)])(p[:,2],np.hypot(p[:,0],p[:,1]))
import itertools
ZP=[];
for a,b in zip(CP[:-1],CP[1:]):
    n=max(1,int(abs(b[0]-a[0])/.018));ZP+=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(n)]
ZP.append(CP[-1])
zb=lambda a,b,m:(lambda p:np.maximum(a-p[:,2],p[:,2]-b),to(m),.006)
spk=lambda p:np.maximum(p[:,2]-(.300-.052*np.abs(((np.arctan2(p[:,1],p[:,0])/(np.pi/2))%1)*2-1)),.244-p[:,2])
part('cue',cf,MP,(-.03,-.03,-.19),(.03,.03,.44),.0036,1500,tn=turn(2,ZP,16),keep=1,sf=cf,fld=[zb(-.2,-.1605,CH),zb(-.1605,-.136,CR),zb(.232,.412,LE),(spk,to(RD),.008),zb(.236,.243,CR),zb(.318,.323,CR),zb(.392,.398,CR),zb(.411,.5,DK)])
part('ring',cyl(2,(0,0,.036),.0235,.0085,.003),BR,(-.03,-.03,.02),(.03,.03,.05),.0028,260)
grp('spring')
H=[(.0205*np.cos(t),.0205*np.sin(t),-.148+.148*t/(2*np.pi*7)) for t in np.linspace(0,2*np.pi*7,150)]
part('spring',U(chain(H,[.0040]*150),.001),RD,(-.03,-.03,-.16),(.03,.03,.01),.0026,2200,ang=12)
grp('ball')
part('ball',ell((0,0,0),(BR_,)*3),BC,(-.03,)*3,(.03,)*3,.0030,700,ang=5,fld=[(lambda p:np.hypot(p[:,1],p[:,2])-.0125+9*(p[:,0]<0),to(CR),.004),(lambda p:np.abs(np.hypot(p[:,1]*.8,p[:,2])-.0052)-.0016+9*(p[:,0]<0),to(DK),.0026)])
NAME='cu';HIM=(WD,FE,BR,LE,MP,CH,CR,RD,BC,LT);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
