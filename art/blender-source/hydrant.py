exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
YL,RD,GN=5,6,7
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def lz(n,mat,P,seg=30,b=.005,**k):       # a turned part along z, exact edges
    Q=bev(P,b);r=max(q[1] for q in P)+.012;z=[q[0] for q in P];part(n,rev(2,P),mat,(-r,-r,min(z)-.01),(r,r,max(z)+.01),tn=turn(2,Q,seg),**k)
def bolts(n,z,h,R,m=8,mat=LT,only=None):
    for i in range(m):
        a=(i+.5)/m*2*np.pi;x,y=np.cos(a)*R,np.sin(a)*R
        V,T=turn(2,bev([(z-h,0),(z-h,.0135),(z+h,.0135),(z+h,0)],.003),6,ph=.3+i);V=V+A(x,y,0);part('%s%d'%(n,i),cyl(2,(x,y,z),.0128,h,.002),mat,(x-.02,y-.02,z-h-.005),(x+.02,y+.02,z+h+.005),tn=(V,T))
# ================= HYDRANT =================
grp('body')
def ch(a,r,z,s=1.):return ((np.cos(a)*r,np.sin(a)*r,z),.014*s,(1,1,.8))
lz('shell',YL,[(-.195,.05),(-.195,.108),(.062,.108),(.062,.102)],34,chips=[ch(.5,.108,-.01),ch(2.3,.108,-.13,1.2),ch(1.3,.108,.02,.8)])
lz('front',YL,[(-.332,.05),(-.332,.132),(-.214,.132),(-.190,.110),(-.190,.05)],34,chips=[ch(.9,.132,-.25,1.1),ch(3.4,.132,-.30),ch(1.9,.132,-.225,.7)])
for i,z in enumerate((-.020,-.172)):lz('ring%d'%i,DS,[(z-.006,.10),(z-.006,.1135),(z+.006,.1135),(z+.006,.10)],34,.003)
lz('flF',YL,[(-.362,0),(-.362,.150),(-.328,.150),(-.328,.09)],36,.006,chips=[ch(.35,.150,-.345),ch(1.75,.150,-.350,.8),ch(4.4,.150,-.340,1.2)])
bolts('bf',-.345,.030,.131)
lz('flR',YL,[(.058,.09),(.058,.146),(.090,.146),(.090,.099),(.066,.099)],36,.006,chips=[ch(.7,.146,.075),ch(2.6,.146,.080,1.1)])
for i in range(8):
    a=(i+.5)/8*2*np.pi;x,y=np.cos(a)*.127,np.sin(a)*.127;V,T=turn(2,bev([(.045,0),(.045,.0135),(.060,.0135),(.060,.005)],.003),6,ph=i);part('br%d'%i,cyl(2,(x,y,.052),.0128,.008,.002),LT,(x-.02,y-.02,.04),(x+.02,y+.02,.065),tn=(V+A(x,y,0),T))
CX,CR=.0510,.0435                # breech block: two bored chambers side by side, each with its own raised lip
def breech(p):
    d=np.min([np.hypot(p[:,0]-s*CX,p[:,1]) for s in(-1,1)],0);r=np.hypot(p[:,0],p[:,1]);z=p[:,2]
    body=np.maximum(r-.0985,np.maximum(z-.071,-.090-z));lip=-smin(-np.maximum(np.abs(d-CR-.0045)-.0047,np.maximum(z-.0800,.06-z)),-(r-.0980),.001)
    bore=np.maximum(d-(CR+np.clip(z-.074,0,.006)*.5),-.080-z);return np.maximum(np.minimum(body,lip),-bore)
part('breech',breech,DS,(-.105,-.105,-.092),(.105,.105,.088),.0027,2600,keep=1,lab=lambda c,l:(lambda d:np.where((d<CR+.0012)&(c[:,2]<.030),IN*3,np.where((d<CR+.0012)&(c[:,2]<.074),DK*3+1,np.where((d<CR+.0100)&(c[:,2]>.0722),LT*3+2*(c[:,2]>.0790),np.where(c[:,2]>.066,DS*3,l)))))(np.min([np.hypot(c[:,0]-s*CX,c[:,1]) for s in(-1,1)],0)))
part('hinge',U([cap((-.153,-.045,.090),(-.153,.045,.090),.012,.012),box((-.143,0,.076),(.014,.030,.016),.004)],.006),DS,(-.18,-.07,.05),(-.12,.07,.11),.0032,240)
# gauge elbow: comes off the right-hand outlet and turns back toward the shooter
part('outlet',U([cap((.09,.015,-.095),(.128,.015,-.095),.050,.046)],.01),YL,(.06,-.05,-.16),(.19,.08,-.03),.0042,420)
Gc=A(.166,.045,-.060);Gn=A(.60,.22,.77);Gn/=np.linalg.norm(Gn)
part('nipple',cap((.128,.015,-.095),tuple(Gc-Gn*.012),.024,.024),LT,(.08,-.04,-.14),(.22,.10,.0),.0036,200)
def plate(r0,r1,h0,h1):
    def f(p):q=p-Gc;h=q@Gn;r=np.linalg.norm(q-h[:,None]*Gn,axis=1);return np.maximum(np.maximum(r-r1,r0-r),np.maximum(h0-h,h-h1))
    return f
part('gcase',lambda p:np.minimum(-smin(-plate(0,.066,-.014,.010)(p),.02+0*p[:,0],.004),plate(.056,.068,-.004,.017)(p)),LT,(.08,-.04,-.14),(.25,.13,.02),.0032,700)
# door-closer tubes, bolted over the top
for s in(-1,1):
    x=s*.078;y=.158
    lz('tube%d'%s,DS,[(-.500,0),(-.500,.026),(-.250,.026),(-.250,0)],20);n,f,m,lo,hi,vx,tg,k=GRP['body'].pop();V,T=k['tn'];part(n,cyl(2,(x,y,-.375),.026,.125,.004),DS,(x-.035,y-.035,-.52),(x+.035,y+.035,-.23),tn=(V+A(x,y,0),T))
    for j,z in enumerate((-.248,-.502)):V,T=turn(2,bev([(z-.012,0),(z-.012,.0305),(z+.012,.0305),(z+.012,0)],.004),20);part('tc%d%d'%(s,j),cyl(2,(x,y,z),.0305,.012,.003),DK,(x-.04,y-.04,z-.02),(x+.04,y+.04,z+.02),tn=(V+A(x,y,0),T))
    part('mount%d'%s,U([box((x,.140,-.290),(.019,.022,.020),.004),box((x,.134,-.345),(.017,.018,.016),.004)],.008),LT,(x-.03,.10,-.38),(x+.03,.17,-.25),.0032,200)
# under rail and valve wheel
part('rail',U([box((0,-.098,-.440),(.020,.013,.115),.005),box((0,-.105,-.520),(.028,.018,.026),.005)],.01),LT,(-.04,-.13,-.57),(.04,-.07,-.30),.0036,260)
part('stem',cyl(1,(0,-.135,-.520),.013,.022,.003),MD,(-.02,-.17,-.54),(.02,-.10,-.50),.0030,100)
def wheel(p):
    q=p-A(0,-.150,-.520);r=np.hypot(q[:,0],q[:,2]);a=np.arctan2(q[:,2],q[:,0]);R=.058+.0035*np.cos(a*6);t=np.hypot(r-R,q[:,1])-.0115
    sp=[np.maximum(np.hypot(np.abs(-np.sin(b)*q[:,0]+np.cos(b)*q[:,2]),q[:,1]*.9)-.0062,r-.058) for b in(0,np.pi/3,2*np.pi/3)];return smin(np.min([t]+sp,0),np.maximum(r-.017,np.abs(q[:,1])-.011),.006)
part('wheel',wheel,RD,(-.08,-.17,-.60),(.08,-.13,-.44),.0034,900)
# garden-sprayer grip
gc=(0,-.118,.0);ga=-.30;GR=R3(0,ga);G_=lambda *o:tuple(A(*gc)+GR@A(*o))
part('neck',U([box((0,-.118,-.030),(.026,.020,.066),.007),box((0,-.105,-.02),(.034,.014,.05),.006)],.01),DK,(-.05,-.15,-.11),(.05,-.08,.05),.0036,260)
grip=box(G_(0,-.085,0),(.0255,.094,.031),.012,GR)
for d in(-.050,-.085,-.120):grip=sub(grip,ell(G_(0,d,-.036),(.05,.0145,.011)),.008)
part('grip',grip,GN,(-.05,-.32,-.05),(.05,-.09,.10),.0036,560)
part('gcap',box(G_(0,-.172,0),(.0285,.009,.034),.005,GR),DK,(-.05,-.33,-.02),(.05,-.25,.11),.0032,160)
part('trig',U(chain([(0,-.130,-.075),(0,-.165,-.070),(0,-.205,-.052),(0,-.232,-.030)],[.0085,.0085,.0080,.0085],(1.5,1,1)),.006),LT,(-.03,-.25,-.10),(.03,-.12,-.01),.0030,220)
# bent galvanised pipe and the coiled hose
st=[(0,-.122,.02),(0,-.134,.12),(0,-.160,.235),(0,-.170,.330),(0,-.158,.395),(0,-.118,.430),(0,-.05,.436),(0,.03,.436)]
part('pipe',U(chain(st,[.0205]*8),.012),LT,(-.04,-.21,-.01),(.04,.06,.47),.0040,520)
part('coup',cap((0,-.127,.066),(0,-.132,.104),.0275,.0275),DS,(-.05,-.17,.03),(.05,-.09,.14),.0036,180)
def coil(p):
    a=np.arctan2(p[:,2]-.436,p[:,0]);r=np.hypot(p[:,0],p[:,2]-.436);pt=.0255;u=(p[:,1]+.125)/pt-a/(2*np.pi);u=u-np.clip(np.round(u),0,6);return np.hypot(r-.036,u*pt)-.0134
part('hose',coil,GN,(-.06,-.16,.38),(.06,.07,.50),.0038,1300)
# ================= BONNET (hinge on the left) =================
grp('bonnet')
HX=-.153;off=lambda V:V-A(HX,0,0)
def bz(n,mat,P,seg=34,b=.005,**k):
    Q=bev(P,b);r=max(q[1] for q in P)+.012;z=[q[0] for q in P];f=rev(2,P);V,T=turn(2,Q,seg);part(n,lambda p,f=f:f(p+A(HX,0,0)),mat,(-HX-r,-r,min(z)-.01),(-HX+r,r,max(z)+.01),tn=(off(V),T),**k)
cH=lambda a,r,z,s=1.:((np.cos(a)*r-HX,np.sin(a)*r,z),.014*s,(1,1,.8))
bz('fl',YL,[(.0,0),(.0,.146),(.030,.146),(.030,.09)],36,.006,chips=[cH(1.2,.146,.015),cH(5.6,.146,.012,1.2)])
bz('dome',YL,[(.026,.118),(.052,.1165),(.080,.108),(.105,.093),(.126,.071),(.140,.046),(.144,.036),(.158,.034),(.158,0)],34,.004,chips=[cH(.9,.105,.085,1.1),cH(2.6,.09,.108)])
for i in range(8):
    a=(i+.5)/8*2*np.pi;x,y=np.cos(a)*.127-HX,np.sin(a)*.127;V,T=turn(2,bev([(.028,.005),(.028,.0135),(.043,.0135),(.043,0)],.003),6,ph=i);part('b%d'%i,cyl(2,(x,y,.036),.0128,.008,.002),LT,(x-.02,y-.02,.02),(x+.02,y+.02,.05),tn=(V+A(x,y,0),T))
def ribs(p):
    q=p+A(HX,0,0);r=np.hypot(q[:,0],q[:,1]);a=np.arctan2(q[:,1],q[:,0]);s=np.pi/3;d=np.abs((a+s/2)%s-s/2)*r;prof=np.interp(q[:,2],[.03,.055,.082,.107,.128,.142],[.127,.1255,.1165,.101,.078,.052]);return np.maximum(np.maximum(d-.0075,(r-prof)*.85),np.maximum(.034-q[:,2],np.maximum(q[:,2]-.140,.05-r)))
part('ribs',ribs,YL,(-HX-.14,-.14,.02),(-HX+.14,.14,.15),.0038,620)
V,T=turn(2,bev([(.156,.01),(.156,.030),(.200,.0245),(.200,0)],.004),5,ph=.3);part('nut',lambda p:cyl(2,(-HX,0,.178),.025,.022,.003)(p),RD,(-HX-.04,-.04,.15),(-HX+.04,.04,.21),tn=(off(V),T))
# ================= BARREL: slides with its closer rod. origin on the bore axis, at the muzzle collar =================
grp('barrel')
lz('sleeve',MD,[(.360,0),(.360,.0485),(-.035,.0485),(-.035,.03)],28,.004)
lz('band',LT,[(.196,.04),(.196,.0565),(.224,.0565),(.224,.04)],28,.004)
lz('coupling',YL,[(.030,.04),(.030,.061),(.010,.068),(-.050,.068),(-.050,.05)],30,.005,chips=[((.040,.055,-.02),.013,(1,1,.8)),((-.066,.012,.0),.012,(1,1,.8))])
def lug(p):
    r=np.hypot(p[:,0],p[:,1]);a=np.arctan2(p[:,1],p[:,0])-np.pi/4;s=np.pi/2;d=np.abs((a+s/2)%s-s/2)*r;return np.maximum(np.maximum(d-.011,r-.080),np.maximum(.06-r,np.abs(p[:,2]+.018)-.024))
part('lugs',lug,DS,(-.09,-.09,-.05),(.09,.09,.02),.0034,420)
lz('mouth',LT,[(-.046,.044),(-.046,.0705),(-.070,.0705),(-.070,.0500),(-.030,.0480),(-.030,0)],30,.004,lab=lambda c,l:np.where((np.hypot(c[:,0],c[:,1])<.0496)&(c[:,2]>-.068),IN*3,l))
part('arm',U([box((0,.126,.0),(.0125,.052,.0095),.004),box((0,.164,.0),(.0165,.017,.013),.005)],.006),MD,(-.03,.06,-.02),(.03,.20,.02),.0032,260)
V,T=turn(2,[(.200,.0095),(.0,.0095)],12);part('rod',cyl(2,(0,.164,.10),.0095,.10,.001),LT,(-.02,.14,-.01),(.02,.19,.21),tn=(V+A(0,.164,0),T))
# ================= CAP, CANISTER =================
grp('cap')
lz('cup',RD,[(-.040,0),(-.040,.050),(-.032,.056),(.004,.056),(.004,.0),],28,.004)
part('grips',lambda p:np.maximum(np.abs(np.hypot(p[:,0],p[:,1])-.056)-.0045,np.maximum((np.abs((np.arctan2(p[:,1],p[:,0])+np.pi/12)%(np.pi/6)-np.pi/12)*.056)-.0052,np.abs(p[:,2]+.013)-.014)),RD,(-.07,-.07,-.035),(.07,.07,.01),.0032,700)
V,T=turn(2,bev([(-.036,.01),(-.036,.021),(-.066,.0165),(-.066,0)],.003),5);part('nut',cyl(2,(0,0,-.05),.0175,.015,.002),RD,(-.03,-.03,-.075),(.03,.03,-.03),tn=(V,T))
grp('can')
lz('can',GN,[(-.080,0),(-.080,.041),(.030,.041),(.050,.030),(.058,.018),(.058,0)],22,.004)
lz('cband',LT,[(-.024,.03),(-.024,.0425),(-.006,.0425),(-.006,.03)],22,.002)
lz('valve',LT,[(.054,0),(.054,.0125),(.082,.0125),(.082,0)],12,.003)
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
        if mat in(MD,YL) and len(T)>150 and 'sf' not in k:
            hf=lambda p:(.875-grad(f,p,d3)@L)*.02
            V1,T1=(split_near(V,T,hf,.024,2) if 'tn' in k else refine(V,T,f,hf,max(.016,vx*3.5),1));V1,T1,F1=iso(V1,T1,hf);l1=carry(V,T,V1,T1,lab);lab=np.where((F1<0)&(l1==0),2,l1);V,T=V1,T1
        lab=lab+mat*3
        def paint(fld,new,mx,rounds=3,only=None):
            global V,T,lab
            V1,T1=split_near(V,T,fld,mx,rounds);V1,T1,F1=iso(V1,T1,fld);l=carry(V,T,V1,T1,lab);m=F1<0
            if only is not None:m&=only(V1[T1].mean(1))
            lab=np.where(m,new,l) if not callable(new) else np.where(m,new(l),l);V,T=V1,T1
        if 'chips' in k:paint(lambda p:np.min([np.linalg.norm((p-A(*c0))*A(*sq),axis=1)-r0+.003*wob(p,90,3) for c0,r0,sq in k['chips']],0),DS*3+2,.009,3)
        if 'lab' in k:lab=k['lab'](V[T].mean(1),lab)
        t,l=simplify(V[T],lab,4 if 'tn' in k else 26 if vx<.0033 else 17);acc.append((t,l));OUT.append((g_,n,t,l));tot+=len(t);print(g_,n,len(t),end='; ',flush=True)
    J['m'][g_]=enc(np.concatenate([a for a,_ in acc]),np.concatenate([b for _,b in acc]))
print('\ntotal',tot);json.dump(J,open('/home/claude/bl/hy.json','w'));pickle.dump(OUT,open('/home/claude/bl/hy.pkl','wb'))
