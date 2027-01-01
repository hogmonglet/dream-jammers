# ================= THE AMMO DISPENSER, from Colin's lined-paper sketch: a goblet of elixir under a domed lid, two fat hoses, and a corner-on crate below with a roller in one trough and bullets in the other =================
exec(open('/home/claude/bl/whead.py').read())
MT,DG,GY,LV,WH,RD,PK,BK,NV,TL,AM=range(5,16)
S=.4
ORG=dict(dbox=(0,0,0),dtrA=(0,0,0),dtrB=(0,0,0),droll=(0,0,0),dbul=(0,0,0),dves=(0,0,0),dlid=(0,0,0))
src=open('/home/claude/bl/tank.py').read();exec(src[src.index('OF=None'):src.index('# ---- jacket')])
lbl=lambda m,k=0:(lambda l:np.full_like(l,m*3+k))
sq=lambda p:np.maximum(np.abs(p[:,0]),np.abs(p[:,2]))
def ringsq(h,y,r):
    c=[(h,y,h),(h,y,-h),(-h,y,-h),(-h,y,h)];return mn(*[tube([c[i],c[(i+1)%4]],[r,r],12,.002) for i in range(4)])
# ---- crate. Built square, turned 45 degrees in the game so a corner faces you
G('dbox')
H0,H1,Y0,Y1=.185,.262,.085,.560
hw=lambda y:H0+(H1-H0)*np.clip((y-Y0)/(Y1-Y0),0,1)**1.5
def crate(p):
    o=np.maximum(np.maximum((sq(p)-hw(p[:,1]))*.95,p[:,1]-Y1),Y0-p[:,1])-.006
    return -smin(-o,np.maximum(sq(p)-(hw(p[:,1])-.030),Y1-.05-p[:,1]),.005)
tri=lambda a,cy,sx:(lambda p:np.maximum(np.abs(p[:,a]-sx)-.62*(p[:,1]-cy+.040),p[:,1]-cy-.035))
P('crate',crate,MT,(-.31,.05,-.31),(.31,.60,.31),.0100,2600,fld=[(lambda p:p[:,1]-.140,lbl(TL),.010),(lambda p:np.maximum(np.min([np.maximum(np.abs(p[:,0]-.05)-.085,np.abs(p[:,1]-y)-.009) for y in(.330,.375,.420)],0),-p[:,2]),lbl(NV),.008),(lambda p:np.maximum(tri(0,.395,-.075)(p),p[:,2]),lbl(DG),.008)],ang=9)
P('lip',ringsq(H1+.002,Y1-.002,.0195),WH,(-.31,.52,-.31),(.31,.60,.31),.0088,1200,ang=10)
P('foot',ringsq(H0+.012,Y0-.030,.030),TL,(-.26,.0,-.26),(.26,.12,.26),.0100,900,ang=11)
P('socket',lambda p:np.maximum(np.hypot(p[:,0],p[:,2])-.165,np.abs(p[:,1]-.545)-.040)-.004,LV,(-.2,.48,-.2),(.2,.61,.2),.0092,420,ang=11)
for s,t in((1,'R'),(-1,'L')):   # hose sockets on the two side corners (they face left and right once it is turned)
    c=A(s*.222,.330,-s*.222);n=A(s*.707,.0,-s*.707)
    P('port'+t,lambda p,c=c,n=n:(lambda h,q:np.maximum(np.linalg.norm(q-h[:,None]*n,axis=1)-.066,np.abs(h+.005)-.038)-.005)((p-c)@n,p-c),TL,tuple(c-.11),tuple(c+.11),.0088,420,ang=11)
# ---- troughs: half pipes along the two front faces, hinged at the crate. x runs along, z=0 is the hinge, y=0 the trough's bottom
def trough(p,L=.285,r=.098):
    x,y,z=p[:,0],p[:,1]-r,p[:,2]+r;d=np.hypot(y,z);o=np.maximum(np.maximum(d-r,np.abs(x)-L),y-.012);return -smin(-o,np.maximum(d-(r-.021),np.abs(x)-(L-.020)),.004)-.003
for nm in('dtrA','dtrB'):
    G(nm);P('tr',trough,GY,(-.32,-.03,-.24),(.32,.15,.04),.0084,1500,fld=[(lambda p:np.maximum(np.abs(p[:,1]-.108)-.013,-9+0*p[:,0]),lbl(WH),.008)],ang=10)
    if nm=='dtrB':   # the spout his bullets hop out of
        q0=A(-.300,.110,-.098);n=A(-.80,.60,0)
        def fun(p,q0=q0,n=n):
            q=p-q0;h=q@n;r=np.linalg.norm(q-h[:,None]*n,axis=1);R=.050+.42*np.clip(h-.02,0,.1);return np.maximum(np.maximum(r-R,np.abs(h-.045)-.075),-np.maximum(r-R+.018,.0-h))*.9-.003
        P('spout',fun,TL,(-.50,-.02,-.24),(-.20,.28,.04),.0078,1000,ang=10)
G('droll')
P('drum',lambda p:np.maximum(np.hypot(p[:,1],p[:,2])-(.083-.006*(np.abs(np.abs(p[:,0])-.13)<.016)),np.abs(p[:,0])-.235)-.006,LV,(-.27,-.11,-.11),(.27,.11,.11),.0082,1100,fld=[(lambda p:.224-np.abs(p[:,0]),lbl(WH),.008),(lambda p:np.maximum(np.minimum(np.hypot(p[:,1],p[:,2])-.017,np.hypot(p[:,1]-.050,p[:,2])-.013),.224-np.abs(p[:,0])),lbl(NV),.006),(lambda p:np.maximum(np.abs(((np.arctan2(p[:,1],p[:,2])/np.pi*3)%1)-.5)*.09-.012,np.abs(p[:,0])-.110),lbl(TL),.008)],ang=10)
G('dbul')   # one fat bullet, nose along -x
def bul(p):
    x=p[:,0];r=np.hypot(p[:,1],p[:,2]);R=np.where(x>-.018,.046,.046*np.sqrt(np.clip(1-((-x-.018)/.075)**2,0,1)));return np.maximum(r-R,x-.070)*.7-.003
P('bul',bul,AM,(-.12,-.07,-.07),(.10,.07,.07),.0064,520,fld=[(lambda p:-.010-p[:,0]*-1 if 0 else p[:,0]+.016,lbl(RD),.007),(lambda p:np.abs(p[:,0]-.048)-.006,lbl(AM,1),.007)],ang=12)
# ---- goblet: pinched waist, wide shoulder, three windows. y=0 is where it sits in its socket
G('dves')
prof=lambda y:.148+.018*np.cos(np.clip(y/.10,0,1)*np.pi)*1.0+.118*np.clip((y-.10)/.32,0,1)**1.9
def ves(p,win=True):
    y=p[:,1];r=np.hypot(p[:,0],p[:,2]);R=prof(y);o=np.maximum(np.maximum((r-R)*.9,y-.420),-y)-.003;d=-smin(-o,np.maximum((r-R+.024)*.9,.022-y),.003)
    a=np.arctan2(p[:,0],-p[:,2]);a=(a+np.pi/3)%(2*np.pi/3)-np.pi/3;q=np.stack([a*(R),y-.205],1);w=.098+.10*(y-.205);b=np.hypot(np.maximum(np.abs(q[:,0])-w+.040,0),np.maximum(np.abs(q[:,1])-.118+.040,0))-.040
    return -smin(-d,np.maximum(b,.06-r),.004)
def frame_(p):
    y=p[:,1];r=np.hypot(p[:,0],p[:,2]);R=prof(y);a=np.arctan2(p[:,0],-p[:,2]);a=(a+np.pi/3)%(2*np.pi/3)-np.pi/3;w=.098+.10*(y-.205);b=np.hypot(np.maximum(np.abs(a*R)-w+.040,0),np.maximum(np.abs(y-.205)-.118+.040,0))-.040
    return np.hypot(b,(r-R)*.9)-.0115
P('gob',ves,MT,(-.32,-.02,-.32),(.32,.45,.32),.0092,3000,ang=9)
P('frm',frame_,WH,(-.32,.05,-.32),(.32,.37,.32),.0082,2200,ang=11)
P('base',lambda p:np.sqrt((np.hypot(p[:,0],p[:,2])-.163)**2+(p[:,1]-.018)**2+1e-9)-.022,TL,(-.21,-.02,-.21),(.21,.06,.21),.0088,700,ang=11)
# ---- lid: a dome with a blowhole. y=0 is its rim
G('dlid')
rr=lambda p:np.hypot(p[:,0],p[:,2])
dome=lambda p:np.maximum((np.sqrt((rr(p)/.296)**2+(np.clip(p[:,1],-.05,1)/.182)**2+1e-9)-1)*.17,-p[:,1])-.004
P('dome',lambda p:-smin(-dome(p),np.maximum(rr(p)-.066,.09-p[:,1]),.010),MT,(-.33,-.02,-.33),(.33,.22,.33),.0098,1700,fld=[(lambda p:np.maximum(np.min([np.abs((np.arctan2(p[:,0],p[:,2])-k*np.pi/3+np.pi)%(2*np.pi)-np.pi)*rr(p)-.011 for k in range(6)],0),np.abs(rr(p)-.19)-.052),lbl(DG),.009)],ang=9)
GRP['dlid'][-1][-1]['lab']=lambda c,l:np.where((l==MT*3+2)&(np.hypot(c[:,0]-.09,c[:,2]+.06)>.115),MT*3,l)
P('rim',lambda p:np.sqrt((rr(p)-.290)**2+(p[:,1]-.004)**2+1e-9)-.0225,WH,(-.34,-.03,-.34),(.34,.04,.34),.0092,1100,ang=11)
P('hole',lambda p:np.sqrt((rr(p)-.074)**2+(p[:,1]-.178)**2+1e-9)-.0195,TL,(-.12,.13,-.12),(.12,.22,.12),.0078,620,ang=11)
P('plug',lambda p:np.maximum(rr(p)-.070,np.abs(p[:,1]-.110)-.012),BK,(-.09,.08,-.09),(.09,.14,.09),.0085,160,ang=14)
NAME='di';SMOOTH={'*':(.9,.9)};FINE=1.0;ROUNDS=4;CREASE=.90
exec(open('/home/claude/bl/wsmooth.py').read())
