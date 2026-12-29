exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
WD,PP,RD,BR=5,6,7,8           # wood, newsprint, red, brass
GRP={};cur=None
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def arch(w,y0,h,z0,z1,rd=.006,g=0):          # the mailbox outline, run along z
    r=w/2-g;yc=y0+h-w/2
    def f(p):
        a=np.where(p[:,1]>yc,np.hypot(p[:,0],p[:,1]-yc)-r,np.abs(p[:,0])-r);b=np.maximum(z0-p[:,2],p[:,2]-z1);return -smin(-(-smin(-a,-(y0+g-p[:,1]),rd*2)),-b,rd*2)
    return f
def rotx(c,a,o):return tuple(A(*c)+R3(0,a)@A(*o))
# ================= BODY =================
grp('body')
tin=arch(.215,-.060,.275,-.302,.142,.004)
hollow=arch(.215,-.060,.275,.012,.30,.003,.012)
for c,r in (((.128,.075,-.215),(.034,.050,.062)),((.060,.232,-.130),(.050,.030,.045)),((-.126,.010,-.06),(.031,.055,.070)),((-.075,.215,-.235),(.045,.034,.050)),((.127,-.035,-.045),(.028,.026,.034))):tin=sub(tin,ell(c,r),.022)
part('tin',sub(tin,hollow,.002),MD,(-.13,-.08,-.32),(.13,.24,.16),.0046,1700,inside=(.014,.0125))
for i,z in enumerate((-.299,.130)):
    part('hoop%d'%i,sub(arch(.234,-.0655,.2855,z-.012,z+.012,.0035),arch(.234,-.0655,.2855,z-.05,z+.05,.002,.020),.002),LT,(-.13,-.08,z-.02),(.13,.24,z+.02),.0032,520)
for i,z in enumerate((-.196,-.092,.012)):
    part('rib%d'%i,inter(lambda p:np.abs(tin(p))-.0055,lambda p,z=z:np.abs(p[:,2]-z)-.0062,.003),DS,(-.13,-.08,z-.014),(.13,.24,z+.014),.0030,420)
part('hinge',U([cyl(0,(0,-.063,.146),.0075,.080,.002)],.01),DS,(-.09,-.08,.13),(.09,-.05,.16),.0026,160)
# downspout barrel: fluted, strapped, flared
sp=box((0,.045,-.555),(.075,.0525,.255),.011)
for x in(-.045,-.015,.015,.045):
    for y in(.1005,-.0105):sp=sub(sp,cap((x,y,-.9),(x,y,-.2),.0095,.0095),.004)
for y in(.018,.045,.072):
    for s in(-1,1):sp=sub(sp,cap((s*.0785,y,-.9),(s*.0785,y,-.2),.0085,.0085),.004)
part('spout',sp,MD,(-.09,-.02,-.82),(.09,.11,-.29),.0042,900,sf=box((0,.045,-.555),(.075,.0525,.255),.011),flute=1)
part('cuff',box((0,.045,-.318),(.089,.066,.014),.007),LT,(-.11,-.04,-.34),(.11,.13,-.29),.0036,220)
for i,z in enumerate((-.425,-.695)):
    f=box((0,.045,z),(.0845,.0615,.0165),.009);f=mn(f,U([box((.088,.045,z),(.010,.017,.0125),.004)],.01),box((.0995,.045,z),(.0035,.0095,.0095),.002))
    part('band%d'%i,f,LT,(-.10,-.03,z-.03),(.115,.12,z+.03),.0030,460)
def flare(p,g=0):
    u=(-.785-p[:,2])/.170;hw=.080+.070*u-g;hh=.0585+.0395*u-g;cy=.045-.010*u;return np.maximum(np.abs(p[:,0])-hw,np.abs(p[:,1]-cy)-hh)*.90
def bell(p):
    o=-smin(-flare(p),-np.maximum(-.955-p[:,2],p[:,2]+.780),.008);return np.maximum(o,-np.maximum(flare(p,.0135),p[:,2]+.802))
def lipf(p):
    q=np.abs(flare(p,.004))-.0115;z=np.abs(p[:,2]+.953)-.010;return -smin(-q,-z,.008)
part('bell',bell,MD,(-.17,-.09,-.97),(.17,.16,-.77),.0050,700,mouth=1)
part('lip',lipf,LT,(-.18,-.09,-.98),(.18,.16,-.93),.0036,800)
# slide tube for the pump
part('tube',cyl(2,(0,-.072,-.545),.0165,.245,.004),DK,(-.03,-.10,-.80),(.03,-.04,-.29),.0032,240)
part('tubecap',mn(cyl(2,(0,-.072,-.775),.0225,.016,.005),box((0,-.040,-.775),(.012,.030,.012),.004)),LT,(-.04,-.11,-.80),(.04,.0,-.75),.0028,240)
# fence-post furniture
part('bed',box((0,-.092,-.02),(.0425,.030,.122),.007),WD,(-.06,-.14,-.16),(.06,-.05,.12),.0036,340,grain=[([(.043,-.082,-.12),(.043,-.086,-.03),(.043,-.081,.08)],.0022,.0026),([(.043,-.104,-.09),(.043,-.101,.02)],.0020,.0024)])
sa=.34;sc=(0,-.115,.06);SR=R3(0,sa);S_=lambda *o:rotx(sc,sa,o)
stock=sub(box(S_(0,-.012,.225),(.0385,.0435,.232),.009,SR),ell(S_(.045,.030,.33),(.018,.020,.045)),.006)
part('stock',stock,WD,(-.06,-.36,-.02),(.06,-.04,.54),.0042,700,grain=[([S_(s*.0385,a,z0),S_(s*.0385,a+.004,(z0+z1)/2),S_(s*.0385,a-.002,z1)],.0024,.0029) for s in(-1,1) for a,z0,z1 in((.014,.06,.27),(-.006,.15,.41),(-.027,.05,.22),(-.036,.27,.42),(.018,.31,.42))]+[([S_(x,.0315,z0),S_(x+.004,.0315,z1)],.0024,.0028) for x,z0,z1 in((-.014,.06,.26),(.012,.18,.40))],knot=S_(.0385,-.016,.115))
part('butt',box(S_(0,-.012,.462),(.0445,.0505,.0125),.006,SR),DS,(-.06,-.36,.40),(.06,-.17,.56),.0032,300)
gc=(0,-.13,.03);GR=R3(0,-.32);G_=lambda *o:rotx(gc,-.32,o)
part('grip',sub(box(G_(0,-.075,0),(.0295,.086,.0345),.009,GR),mn(ell(G_(0,-.055,-.040),(.05,.020,.012)),ell(G_(0,-.105,-.040),(.05,.020,.012))),.010),WD,(-.05,-.33,-.03),(.05,-.09,.15),.0036,520,grain=[([G_(s*.0295,a,z),G_(s*.0295,(a+b)/2,z+.003),G_(s*.0295,b,z)],.0020,.0024) for s in(-1,1) for a,b,z in((-.04,-.12,.012),(-.07,-.145,-.008))])
def guard(p):
    q=p-A(0,-.122,-.052);r=np.hypot(q[:,1],q[:,2]);d=np.hypot(r-.042,q[:,0]*.75)-.0062;return np.maximum(d,q[:,1]-.004)
part('guard',guard,DS,(-.02,-.18,-.11),(.02,-.11,.01),.0026,360)
part('trigger',U(chain([(0,-.118,-.040),(0,-.136,-.046),(0,-.150,-.040)],[.0055,.0052,.0042]),.004),DK,(-.01,-.16,-.06),(.01,-.11,-.03),.0020,120)
for i,z in enumerate((-.10,.055)):part('bolt%d'%i,cyl(0,(.0445,-.092,z),.0105,.0055,.003),LT,(.03,-.11,z-.02),(.06,-.07,z+.02),.0020,150)
# flag boss
part('boss',cyl(0,(.1105,.055,-.02),.0225,.008,.003),DS,(.095,.02,-.05),(.125,.09,.01),.0024,160)
# ================= DOOR (hinge at the bottom edge) =================
grp('door')
part('door',mn(arch(.216,-.002,.274,-.001,.0085,.003),inter(arch(.170,.022,.224,0,.0135,.004),lambda p:.0-p[:,2],.001)),LT,(-.12,-.01,-.01),(.12,.28,.02),.0034,620)
part('pull',U([box((0,.232,.0145),(.024,.013,.007),.004),box((0,.245,.026),(.024,.0055,.014),.004)],.008),DS,(-.04,.21,0),(.04,.26,.05),.0026,240)
# ================= FLAG (pivot at its rivet) =================
grp('flag')
part('arm',U([box((.0035,.098,0),(.0042,.100,.0095),.003),cyl(0,(.0035,0,0),.0165,.0045,.003)],.012),RD,(-.01,-.03,-.03),(.02,.21,.03),.0026,260)
part('flag',lambda p:np.maximum(box((.0035,.193,-.050),(.0045,.0375,.062),.0035)(p),-1)+0*p[:,0],RD,(-.01,.14,-.13),(.02,.25,.03),.0028,260)
part('rivet',cyl(0,(.0095,0,0),.0105,.0045,.003),LT,(0,-.02,-.02),(.02,.02,.02),.0018,120)
# ================= NEWSPAPER PUMP =================
grp('pump')
def roll(p):
    a=np.arctan2(p[:,0],p[:,1])/(2*np.pi);a=(a+.62)%1.;r=np.hypot(p[:,0],p[:,1]);R=.0485+.0050*np.minimum(a,(1-a)*22)-.0022*np.exp(-((p[:,2]+.026)/.012)**2)
    return np.maximum(-smin(-(r-R)*.93,-(np.abs(p[:,2])-.1175),.007),.0165-r+.0)
spiral=lambda p:(lambda r,a:np.where((np.abs(p[:,2])>.108)&(r<.0475),np.abs(((r/.0088+a)%1)-.5)*.0088-.0013,.01))(np.hypot(p[:,0],p[:,1]),np.arctan2(p[:,0],p[:,1])/(2*np.pi))
def txt_(p):
    a=np.degrees(np.arctan2(p[:,1],p[:,0]));r=.052;d=np.full(len(p),.02)
    def bar(a0,z0,z1,h):return np.maximum(np.abs(((a-a0+180)%360)-180)*np.pi/180*r-h,np.maximum(z0-p[:,2],p[:,2]-z1))
    d=np.minimum(d,bar(20,.0,.095,.0048))                                               # headline
    for i,w in enumerate((.040,.036,.041,.030)):
        d=np.minimum(d,bar(2-i*9.5,.054,.054+w,.0015));d=np.minimum(d,bar(2-i*9.5,.003,.003+[.040,.041,.034,.040][i],.0015))
    d=np.minimum(d,np.maximum(bar(-4,-.098,-.052,.013),-1))                              # picture box
    for i in range(3):d=np.minimum(d,bar(-24-i*9.5,-.100,-.052-[0,.004,.016][i],.0015))
    for i in range(6):
        for z0 in(-.1,-.05+.012,.012,.056):d=np.minimum(d,bar(150-i*10,z0,z0+.034-.006*((i*3+int(z0*100))%3),.0015))
    return np.maximum(d,.046-np.hypot(p[:,0],p[:,1]))
part('roll',roll,PP,(-.06,-.06,-.125),(.06,.06,.125),.0034,800,ink=1)
part('elastic',lambda p:np.hypot((np.hypot(p[:,0],p[:,1])-.0508),np.maximum(np.abs(p[:,2]+.026)-.005,0))-.0036,RD,(-.06,-.06,-.045),(.06,.06,-.005),.0026,520)
# ================= SHELL =================
grp('shell')
part('hull',cyl(2,(0,0,-.012),.0285,.040,.004),RD,(-.035,-.035,-.06),(.035,.035,.04),.0030,220)
part('brass',mn(cyl(2,(0,0,.034),.0300,.0095,.003),cyl(2,(0,0,.042),.0318,.0028,.0015)),BR,(-.035,-.035,.02),(.035,.035,.05),.0024,340,primer=1)
def world(p):
    d=np.full(len(p),.2)
    for f,lo,hi in ALL:
        m=((p>lo)&(p<hi)).all(1)
        if m.any():d[m]=np.minimum(d[m],f(p[m]))
    return d
OUT=[];J={'q':25000,'m':{}};tot=0
enc=lambda t,l:[base64.b64encode(np.round(t.reshape(-1)*J['q']).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
def carry(V0,T0,V1,T1,l):b=BVHTree.FromPolygons(V0.tolist(),T0.tolist());return l[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]]
for g_,PART in GRP.items():
    ALL=[(f,A(*lo)-.05,A(*hi)+.05) for _,f,_,lo,hi,_,_,_ in PART];acc=[]
    for n,f,mat,lo,hi,vx,tg,k in PART:
        V,T=mesh(f,lo,hi,vx,tg);c=V[T].mean(1);bur=np.zeros(len(T),bool)
        for (n2,f2,*r),(_,l2,h2) in zip(PART,ALL):
            if n2==n:continue
            m=((c>l2)&(c<h2)).all(1)
            if m.any():q=V[T[m]];bur[np.where(m)[0]]|=(f2(c[m])<-.004)&(f2(q[:,0])<-.002)&(f2(q[:,1])<-.002)&(f2(q[:,2])<-.002)
        T=T[~bur];d3=.0022 if vx<.003 else .003
        def sh(p):
            g=grad(f,p,d3);o=0
            for h,w in((.012,1),(.028,.8),(.055,.6)):o=o+w*np.clip((h-np.minimum(world(p+g*h),f(p+g*h)))/h,0,1)
            if 'sf' in k:g=grad(k['sf'],p,d3);o=0
            return ((g@L)*.55+.20-(o/2.4)*.95)*.02
        V,T=refine(V,T,f,sh,max(.019,vx*4),2);V,T,F=iso(V,T,sh);lab=(F<0).astype(int)
        if mat in(MD,WD) and len(T)>150 and 'sf' not in k:
            hf=lambda p:(.875-grad(f,p,d3)@L)*.02
            V1,T1=refine(V,T,f,hf,max(.016,vx*3.5),1);V1,T1,F1=iso(V1,T1,hf);l1=carry(V,T,V1,T1,lab);lab=np.where((F1<0)&(l1==0),2,l1);V,T=V1,T1
        lab=lab+mat*3
        def paint(fld,new,mx,rounds=3,only=None):
            global V,T,lab
            V1,T1=split_near(V,T,fld,mx,rounds);V1,T1,F1=iso(V1,T1,fld);l=carry(V,T,V1,T1,lab);m=F1<0
            if only is not None:m&=only(V1[T1].mean(1))
            lab=np.where(m,new,l) if not callable(new) else np.where(m,new(l),l);V,T=V1,T1
        if 'grain' in k:paint(lambda p:seglines(p,k['grain']),WD*3+1,.010,3)
        if 'flute' in k:paint(lambda p:(k['sf'](p)+.0026),lambda l:np.where(l==MD*3,DS*3,DS*3+1),.020,2)
        if 'knot' in k:
            kc=A(*k['knot']);paint(lambda p:np.abs(np.linalg.norm((p-kc)*A(1,1.5,.9),axis=1)-.0125)-.0021,WD*3+1,.006,3);paint(lambda p:np.linalg.norm((p-kc)*A(1,1.5,.9),axis=1)-.0050,WD*3+1,.004,2)
        if 'inside' in k:
            c=V[T].mean(1);g=grad(f,c);m=(hollow(c)<.0030)&(c[:,2]>.008)&(c[:,2]<.139);lab=np.where(m,IN*3,lab)
        if 'mouth' in k:
            c=V[T].mean(1);m=(np.maximum(flare(c,.0135),-.95-c[:,2])<.0022);lab=np.where(m&(lab%3==1),DK*3+1,np.where(m,DK*3,lab));paint(lambda p:np.maximum(np.maximum(flare(p,.0105),-.812-p[:,2]),p[:,2]+.795),IN*3,.02,2)
        if 'ink' in k:paint(spiral,DK*3+1,.0062,3);paint(txt_,DK*3+2,.0105,3)
        if 'primer' in k:paint(lambda p:np.where(p[:,2]>.040,np.hypot(p[:,0],p[:,1])-.0095,.01),BR*3+1,.006,3)
        t,l=simplify(V[T],lab,26 if vx<.0033 else 17);acc.append((t,l));OUT.append((g_,n,t,l));tot+=len(t);print(g_,n,len(t),end='; ',flush=True)
    J['m'][g_]=enc(np.concatenate([a for a,_ in acc]),np.concatenate([b for _,b in acc]))
print('\ntotal',tot);json.dump(J,open('/home/claude/bl/mb.json','w'));pickle.dump(OUT,open('/home/claude/bl/mb.pkl','wb'))
