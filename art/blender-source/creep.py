exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
RE,WD,CR,CH,PE,FA,BR=5,6,7,8,9,10,11
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def mv(VT,c):return VT[0]+A(*c),VT[1]
# ================= OVEN BODY: thick door frame in front, vented motor hump behind =================
grp('body')
W=.150
cav=box((0,.004,-.315),(.113,.088,.157),.016)
front=sub(box((0,.005,-.335),(W,.122,.088),.020),cav,.004)
part('front',front,RE,(-.17,-.14,-.44),(.17,.14,-.23),.0046,1500,lab=lambda c,l:np.where((np.abs(c[:,0])<.1155)&(np.abs(c[:,1]-.004)<.0905)&(c[:,2]>-.410),IN*3,l))
part('trim',lambda p:np.maximum(np.maximum(np.abs(box((0,.004,0),(.1175,.0925,9),.020)(p*A(1,1,0)))-.0042,np.abs(p[:,2]+.4225)-.0045),-9),LT,(-.13,-.10,-.432),(.13,.11,-.413),.0030,700)
# side profile (z,y) read off the drawing: slopes back, dips at the bulb, steps down, rounds off
prof=[(-.262,-.112),(-.262,.120),(-.200,.117),(-.150,.110),(-.132,.094),(-.098,.092),(-.080,.106),(-.058,.100),(-.052,.052),(-.030,.036),(.008,.028),(.014,.010),(.012,-.085),(-.006,-.108),(-.030,-.113)]
P2=poly2(prof)
def hump(p,g=0,x0=.140):
    a=P2(p[:,2],p[:,1])+g;b=np.abs(p[:,0])-x0;return -smin(-a,-b,.018)
def vent(p):   # inset panel on both cheeks that follows the outline
    a=P2(p[:,2],p[:,1]);return -smin(-(a+.021),-(p[:,2]*-1-.235),.012)
rear=lambda p:np.maximum(hump(p),-np.maximum(vent(p),.1325-np.abs(p[:,0])))
SL=[-.078,-.050,-.022,.006,.034,.062]
def slots(p):return np.min([np.hypot(np.maximum(np.abs(p[:,2]+.125)-.105,0),p[:,1]-y)-.0068 for y in SL],0)
rear2=lambda p:np.maximum(np.maximum(rear(p),-np.maximum(np.maximum(slots(p),vent(p)+.010),.1235-np.abs(p[:,0]))),-(cav(p)-.001))
part('rear',rear2,RE,(-.15,-.13,-.28),(.15,.14,.03),.0040,3000,lab=lambda c,l:np.where(cav(c)<.004,IN*3,np.where((np.abs(c[:,0])<.1300)&(np.abs(c[:,0])>.10)&(vent(c)<.004),IN*3,np.where((np.abs(c[:,0])<.1355)&(vent(c)<.0015),LT*3+(c[:,1]<-.04),l))))
part('seam',lambda p:np.maximum(-(cav(p)-.002),np.maximum(np.maximum(np.abs(p[:,0])-.1445,np.abs(p[:,1]-.004)-.1195),np.abs(p[:,2]+.2475)-.0050)),LT,(-.15,-.12,-.256),(.15,.13,-.238),.0032,300)
# hinge
part('hinge',cap((-.105,-.108,-.428),(.105,-.108,-.428),.0095,.0095),LT,(-.125,-.125,-.445),(.125,-.09,-.41),.0030,220)
# fork sight on its dome
part('dome',ell((0,.121,-.315),(.040,.024,.040)),LT,(-.05,.115,-.36),(.05,.15,-.27),.0032,260)
F0=A(0,.150,-.315);q=lambda x,y,z=0:(x,.150+y,-.315+z)
fork=U([cap(q(0,-.012),q(0,.022),.0085,.0085),*chain([q(-.040,.098),q(-.049,.068),q(-.040,.036),q(-.018,.022),q(0,.020),q(.018,.022),q(.040,.036),q(.049,.068),q(.040,.098)],[.0035,.0105,.0115,.0105,.0100,.0105,.0115,.0105,.0035],(1,1,.62)),
 cap(q(0,.022),q(0,.058),.0095,.0062,(1,1,.62)),cap(q(-.019,.024),q(-.0185,.047),.0070,.0045,(1,1,.62)),cap(q(.019,.024),q(.0185,.047),.0070,.0045,(1,1,.62))],.007)
part('fork',fork,LT,(-.07,.13,-.335),(.07,.26,-.295),.0026,900)
# bulb socket on a little jointed arm
part('arm',U([ell((0,.098,-.113),(.017,.015,.017)),cap((0,.100,-.113),(0,.150,-.113),.0075,.0075)],.006),DS,(-.03,.08,-.14),(.03,.16,-.09),.0028,220)
def screw(p):r=np.hypot(p[:,0],p[:,2]+.113);y=p[:,1];return np.maximum(r-(.0150+.0018*np.cos((y-.150)*2*np.pi/.0085)),np.abs(y-.166)-.018)
part('socket',screw,BR,(-.03,.14,-.14),(.03,.19,-.085),.0022,620)
# two rods into the rolling pin
ta=-.24;TR=R3(0,ta);PC=A(0,-.006,.178)
pin=lambda o:tuple(PC+TR@A(*o))
for i,(y,z1) in enumerate(((.010,.0),(-.070,.0))):
    pass
zy=lambda y:PC[2]+(y-PC[1])*np.tan(ta)*-1*-1
for i,y in enumerate((.012,-.066)):
    ze=float(PC[2]+np.sin(ta)*(y-PC[1]));part('rod%d'%i,cyl(2,(0,y,(ze+.030)/2),.0125,(ze+.030)/2+.006,.004),LT,(-.02,y-.02,-.02),(.02,y+.02,ze+.05),.0030,220)
def pinf(p):
    v=(p-PC)@TR;r=np.hypot(v[:,0],v[:,2]);y=np.abs(v[:,1]);b=np.hypot(np.maximum(r-.030,0),np.maximum(y-.088,0))-.009;n=np.maximum(r-.0115,y-.125);k=np.linalg.norm(np.stack([v[:,0],(y-.133)*.82,v[:,2]],1),axis=1)-.0205;return smin(smin(b,n,.006),k,.010)
part('pin',pinf,WD,(-.05,-.18,.09),(.05,.17,.27),.0040,1100,lines=[([([pin((.0395*np.sin(a),y0,.0395*np.cos(a))),pin((.0395*np.sin(a+.05),(y0+y1)/2,.0395*np.cos(a+.05))),pin((.0395*np.sin(a),y1,.0395*np.cos(a)))],.0019,.0022) for a,y0,y1 in((.4,-.07,.02),(1.3,-.02,.075),(1.75,-.075,-.02),(2.6,-.05,.05),(4.0,-.03,.07),(4.7,-.075,.0),(5.5,.0,.075))],WD*3+1,.012)])
# the swoop underneath: guard band, trigger tab, flared grip
fl=(3.6,1,1)
band=U(chain([(0,-.108,-.372),(0,-.150,-.350),(0,-.180,-.305),(0,-.182,-.262),(0,-.158,-.222),(0,-.122,-.186),(0,-.104,-.160)],[.0070,.0078,.0082,.0082,.0080,.0078,.0075],(3.4,1,1)),.008)
part('band',band,DK,(-.05,-.20,-.40),(.05,-.09,-.14),.0030,1100)
part('trig',U(chain([(0,-.105,-.138),(0,-.134,-.146),(0,-.158,-.134)],[.0080,.0075,.0060],(1.7,1,1)),.004),LT,(-.03,-.17,-.16),(.03,-.10,-.12),.0026,200)
gr=U(chain([(0,-.095,-.082),(0,-.135,-.074),(0,-.180,-.050),(0,-.232,-.016)],[.030,.030,.034,.045],(.84,1,1)),.02)
gn=A(0,-.86,.50);gn/=np.linalg.norm(gn)
grip=-1 and (lambda p:-smin(-gr(p),-((p-A(0,-.232,-.016))@gn),.008))
part('grip',grip,DK,(-.06,-.30,-.14),(.06,-.08,.05),.0038,620)
part('butt',lambda p:np.maximum(gr(p)-.0035,np.abs((p-A(0,-.2285,-.0140))@gn)-.0055),LT,(-.06,-.30,-.08),(.06,-.18,.05),.0032,420)
# ================= DOOR (pivot on the hinge, standing up when shut) =================
grp('door')
dz=-.016
win=box((0,.092,dz),(.094,.052,.05),.010)
part('door',sub(box((0,.121,dz),(.140,.119,.0155),.011),win,.003),RE,(-.16,-.01,-.04),(.16,.25,.01),.0044,1300)
part('wtrim',lambda p:np.maximum(np.abs(box((0,.092,0),(.0965,.0545,9),.012)(p*A(1,1,0)))-.0040,np.abs(p[:,2]-dz)-.0185),LT,(-.11,.03,-.04),(.11,.16,.01),.0030,520)
for s in(-1,1):part('post%d'%s,U([cyl(2,(s*.086,.196,dz-.018),.0165,.005,.003),cap((s*.086,.196,dz-.016),(s*.078,.186,-.076),.0085,.0085)],.004),LT,(s*.086-.03,.16,-.10),(s*.086+.03,.22,-.02),.0028,260)
part('bar',cap((-.100,.186,-.078),(.100,.186,-.078),.0115,.0115),LT,(-.12,.17,-.10),(.12,.21,-.06),.0030,300)
# ================= PEEL =================
grp('peel')
blade=lambda p:np.maximum(box((0,0,.0),(.100,9,.092),.045)(p*A(1,0,1)),np.abs(p[:,1])-.0045)
part('blade',U([blade,cap((0,0,-.080),(0,.002,-.330),.0125,.0105,(1,.75,1)),cap((0,.002,-.330),(0,.002,-.352),.0150,.0150,(1,.75,1))],.014),WD,(-.12,-.02,-.38),(.12,.02,.11),.0036,700,lines=[([([(x,y,z0),(x+.004,y,(z0+z1)/2),(x,y,z1)],.0020,.0022) for y in(-.0045,.0045) for x,z0,z1 in((-.06,-.05,.05),(-.02,-.02,.08),(.03,-.07,.03),(.07,-.03,.05))],WD*3+1,.012)])
# ================= THE PIZZA =================
grp('pizza')
rng=np.random.RandomState(4)
def polar(p):return np.hypot(p[:,0],p[:,2]),np.arctan2(p[:,2],p[:,0])
def crust(p):
    r,a=polar(p);R=.385+.008*np.sin(a*5+1)+.006*np.sin(a*11+2);t=.040+.006*np.sin(a*7)+.004*np.sin(a*13+1);rim=np.hypot(r-R,(p[:,1]-.006)*1.08)-t;base=np.maximum(np.abs(p[:,1]+.012)-.010,r-R);return smin(rim,base,.02)
part('crust',crust,CR,(-.45,-.05,-.45),(.45,.07,.45),.0075,2600)
def cheese(p):
    r,a=polar(p);R=.352+.010*np.sin(a*9+.5)+.007*np.sin(a*16+2);h=.020+.004*np.sin(p[:,0]*31+1)*np.cos(p[:,2]*27);return np.maximum((r-R)*.9,np.maximum(p[:,1]-h-.010*np.clip(1-((r-R)/.03)**2,0,1)*0,-.002-p[:,1]))
cut=[]
for k in range(4):
    a=k*np.pi/4+.35;cut.append(([(np.cos(a)*u,.0195,np.sin(a)*u) for u in np.linspace(-.345,.345,9)],.0088,.0088))
part('cheese',cheese,CH,(-.38,-.01,-.38),(.38,.045,.38),.0070,1300,lines=[(cut,CR*3+1,.022)])
# pepperoni laid out like the drawing
PEP=[(.0,.0,.030),(-.075,-.150,.058),(.110,-.125,.060),(.215,-.225,.036),(.255,-.030,.048),(-.265,-.085,.040),(-.175,.085,.062),(-.010,.165,.055),(.190,.130,.060),(-.115,.270,.050),(.100,.285,.034)]
for i,(x,z,r) in enumerate(PEP):
    part('pep%d'%i,(lambda x,z,r:lambda p:(lambda d,w:np.maximum(d-r*(1+.05*np.sin(w*3+x*40)),np.abs(p[:,1]-.026-.0055*np.clip(d/r,0,1)**3)-.0065))(np.hypot(p[:,0]-x,p[:,2]-z),np.arctan2(p[:,2]-z,p[:,0]-x)))(x,z,r),PE,(x-r-.01,.012,z-r-.01),(x+r+.01,.045,z+r+.01),.0046,150)
# fangs, all raked the same way so it saws
NF=11
for i in range(NF):
    a=i/NF*2*np.pi+.12+rng.uniform(-.05,.05);k=1+rng.uniform(-.10,.14);e=A(np.cos(a),0,np.sin(a));t=A(-np.sin(a),0,np.cos(a))
    pt=[e*.385+t*-.030,e*(.385+.050*k)+t*-.022,e*(.385+.098*k)+t*.006*k,e*(.385+.128*k)+t*.056*k,e*(.385+.130*k)+t*.112*k];pt=[tuple(q_+A(0,.012,0)) for q_ in pt]
    f=U(chain(pt,[.040*k,.037*k,.0275*k,.0150*k,.0022],(1,.80,1)),.014);P=np.array(pt);part('fang%d'%i,f,FA,tuple(P.min(0)-.05),tuple(P.max(0)+.05),.0048,300)
OUT=[];J={'q':25000,'m':{}};tot=0
def world(p):
    d=np.full(len(p),.2)
    for f,lo,hi in ALL:
        m=((p>lo)&(p<hi)).all(1)
        if m.any():d[m]=np.minimum(d[m],f(p[m]))
    return d
enc=lambda t,l:[base64.b64encode(np.round(t.reshape(-1)*J['q']).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
def carry(V0,T0,V1,T1,l):b=BVHTree.FromPolygons(V0.tolist(),T0.tolist());return l[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]]
for g_,PART in GRP.items():
    ALL=[(f,A(*lo)-.05,A(*hi)+.05) for _,f,_,lo,hi,_,_,_ in PART];acc=[]
    for n,f,mat,lo,hi,vx,tg,k in PART:
        
        if 'tn' in k:
            V,T=k['tn'];q=V[T];nn=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]);T=T if (nn*grad(f,q.mean(1),.003)).sum()>0 else T[:,::-1]
            if 'inward' in k:cc=q.mean(1);w=(nn*np.stack([-cc[:,0],-cc[:,1],np.full(len(cc),.02)],1)).sum();T=k['tn'][1] if w>0 else k['tn'][1][:,::-1]
        else:V,T=mesh(f,lo,hi,vx,tg)
        c=V[T].mean(1);bur=np.zeros(len(T),bool)
        for (n2,f2,*r),(_,l2,h2) in zip(PART,ALL):
            if n2==n:continue
            m=((c>l2)&(c<h2)).all(1)
            if m.any():q=V[T[m]];bur[np.where(m)[0]]|=(f2(c[m])<-.004)&(f2(q[:,0])<-.002)&(f2(q[:,1])<-.002)&(f2(q[:,2])<-.002)
        T=T if 'keep' in k else T[~bur];d3=.0022 if vx<.003 else .003
        def sh(p):
            g=grad(f,p,d3);o=0
            for h,w in((.012,1),(.028,.8),(.055,.6)):o=o+w*np.clip((h-(f(p+g*h) if 'keep' in k else np.minimum(world(p+g*h),f(p+g*h))))/h,0,1)
            if 'sf' in k:g=grad(k['sf'],p,d3);o=0
            return ((g@L)*.55+.20-(o/2.4)*.95)*.02
        V,T=(split_near(V,T,sh,.022,2) if 'tn' in k else refine(V,T,f,sh,max(.019,vx*4),2));V,T,F=iso(V,T,sh);lab=(F<0).astype(int)
        if mat in(RE,WD,CH) and len(T)>150 and 'sf' not in k:
            hf=lambda p:(.875-grad(f,p,d3)@L)*.02
            V1,T1=(split_near(V,T,hf,.024,2) if 'tn' in k else refine(V,T,f,hf,max(.016,vx*3.5),1));V1,T1,F1=iso(V1,T1,hf);l1=carry(V,T,V1,T1,lab);lab=np.where((F1<0)&(l1==0),2,l1);V,T=V1,T1
        lab=lab+mat*3
        def paint(fld,new,mx,rounds=3,only=None):
            global V,T,lab
            V1,T1=split_near(V,T,fld,mx,rounds);V1,T1,F1=iso(V1,T1,fld);l=carry(V,T,V1,T1,lab);m=F1<0
            if only is not None:m&=only(V1[T1].mean(1))
            lab=np.where(m,new,l) if not callable(new) else np.where(m,new(l),l);V,T=V1,T1
        if 'chips' in k:paint(lambda p:np.min([np.linalg.norm((p-A(*c0))*A(*sq),axis=1)-r0+.003*wob(p,90,3) for c0,r0,sq in k['chips']],0),DS*3+2,.009,3)
        for ln,m_,mx in k.get('lines',[]):paint((lambda p,ln=ln:seglines(p,ln)),m_,mx,3)
        if 'lab' in k:lab=k['lab'](V[T].mean(1),lab)
        t,l=simplify(V[T],lab,4 if 'tn' in k else 26 if vx<.0033 else 9 if g_=='pizza' else 17);acc.append((t,l));OUT.append((g_,n,t,l));tot+=len(t);print(g_,n,len(t),end='; ',flush=True)
    J['m'][g_]=enc(np.concatenate([a for a,_ in acc]),np.concatenate([b for _,b in acc]))
print('\ntotal',tot);json.dump(J,open('/home/claude/bl/cr.json','w'));pickle.dump(OUT,open('/home/claude/bl/cr.pkl','wb'))
