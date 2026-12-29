import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64,pickle
# forward = -z, right = +x (the sketch shows the gun's right side)
L=A(.42,.80,-.30);L/=np.linalg.norm(L)
def poly2(P):
    P=np.array(P,float);Q=np.roll(P,-1,0)
    def f(u,v):
        d=np.full(len(u),9.);s=np.ones(len(u))
        for a,b in zip(P,Q):
            e=b-a;wx=u-a[0];wy=v-a[1];h=np.clip((wx*e[0]+wy*e[1])/max(e@e,1e-12),0,1);d=np.minimum(d,np.hypot(wx-e[0]*h,wy-e[1]*h))
            c1=v>=a[1];c2=v<b[1];c3=e[0]*wy>e[1]*wx;s=np.where((c1&c2&c3)|(~c1&~c2&~c3),-s,s)
        return d*s
    return f
def rev(ax,prof,rd=.004,c=(0,0,0)):    # prof: [(axis position, radius)...] closed down to the axis, edges rounded by rd
    p2=poly2([(prof[0][0],-.02)]+list(prof)+[(prof[-1][0],-.02)]);c=A(*c);o=[i for i in range(3) if i!=ax]
    pp=[];return lambda p:p2(p[:,ax]-c[ax],np.hypot(p[:,o[0]]-c[o[0]],p[:,o[1]]-c[o[1]]))-0
def cyl(ax,c,r,h,rd=.006):
    o=[i for i in range(3) if i!=ax];c=A(*c)
    def f(p):
        q=p-c;x=np.hypot(q[:,o[0]],q[:,o[1]])-r+rd;y=np.abs(q[:,ax])-h+rd;return np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-rd
    return f
def ring(ax,c,R,wr,h,rd=.004):         # flat ring: mid radius, half width, half height
    o=[i for i in range(3) if i!=ax];c=A(*c)
    def f(p):
        q=p-c;x=np.abs(np.hypot(q[:,o[0]],q[:,o[1]])-R)-wr+rd;y=np.abs(q[:,ax])-h+rd;return np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-rd
    return f
def R3(ax,a):
    c,s=np.cos(a),np.sin(a);return {0:A([1,0,0],[0,c,-s],[0,s,c]),1:A([c,0,s],[0,1,0],[-s,0,c]),2:A([c,-s,0],[s,c,0],[0,0,1])}[ax]
def box(c,h,rd=.01,rot=None):
    c,h=A(*c),A(*h)
    def f(p):
        q=p-c
        if rot is not None:q=q@rot
        q=np.abs(q)-h+rd;return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)-rd
    return f
def spin(f,ax,a,c=(0,0,0)):
    M=R3(ax,a);c=A(*c);return lambda p:f((p-c)@M+c)
mn=lambda *fs:(lambda p:np.min([f(p) for f in fs],0))
def turn(ax,P,n=40,close=False,ph=0):   # exact lathe of an open (or closed) profile [(axis position, radius)]
    P=[A(*q) for q in P];m=len(P);o=[i for i in range(3) if i!=ax];a=ph+2*np.pi*np.arange(n)/n;V=np.zeros((m*n,3))
    for i,(z,q) in enumerate(P):V[i*n:(i+1)*n,ax]=z;V[i*n:(i+1)*n,o[0]]=q*np.cos(a);V[i*n:(i+1)*n,o[1]]=q*np.sin(a)
    T=[]
    for i in range(m if close else m-1):
        j=(i+1)%m
        for k in range(n):
            l=(k+1)%n;x,y,z,w=i*n+k,i*n+l,j*n+k,j*n+l
            if P[i][1]>1e-6:T.append((x,y,z))
            if P[j][1]>1e-6:T.append((y,w,z))
    return V,np.array(T)
def bev(P,b=.006):                       # clip the inner corners of a profile
    P=[A(*q) for q in P];o=[P[0]]
    for i in range(1,len(P)-1):
        u,v=P[i-1]-P[i],P[i+1]-P[i];lu,lv=np.linalg.norm(u),np.linalg.norm(v);c=min(b,lu*.45,lv*.45)
        if abs(u@v/(lu*lv))>.97:o.append(P[i])
        else:o+=[P[i]+u/lu*c,P[i]+v/lv*c]
    return o+[P[-1]]
LT,MD,DS,DK,IN=0,1,2,3,4      # light, body grey, disc grey, dark, near-black
PART=[]                       # name, sdf, material, box, voxel, triangles, extra
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):PART.append((n,f,mat,lo,hi,vx,tg,k))
# ---- hub: two thick plates on a drum
dR=.235
for s in(-1,1):part('disc%d'%s,cyl(0,(s*.168,0,0),dR,.038,.013),DS,(min(s*.12,s*.215),-.245,-.245),(max(s*.12,s*.215),.245,.245),.0042,900,tn=turn(0,bev([(s*.168-.038,.05),(s*.168-.038,dR),(s*.168+.038,dR),(s*.168+.038,.05)],.012),44))
part('drum',cyl(0,(0,0,0),.178,.145),MD,(-.15,-.19,-.19),(.15,.19,.19),.005,500,tn=turn(0,[(-.145,.178),(.145,.178)],32))
for s in(-1,1):part('oring%d'%s,ring(0,(s*.209,0,0),.146,.012,.009),LT,(min(s*.19,s*.222),-.165,-.165),(max(s*.19,s*.222),.165,.165),.003,600,tn=turn(0,bev([(s*.200,.134),(s*.218,.134),(s*.218,.158),(s*.200,.158)],.005),40))
part('dome',rev(0,[(.20,.134),(.222,.130),(.236,.112),(.246,.108),(.256,.094),(.262,.09)]),DK,(.195,-.14,-.14),(.268,.14,.14),.0035,600,tn=turn(0,bev([(.20,.134),(.222,.130),(.236,.112),(.246,.108),(.256,.094),(.262,.09),(.262,.05)],.004),32))
part('capL',rev(0,[(-.226,.10),(-.222,.112),(-.20,.118)]),DK,(-.232,-.13,-.13),(-.195,.13,.13),.0035,260,tn=turn(0,bev([(-.226,0),(-.226,.10),(-.222,.112),(-.20,.118)],.004),30))
part('nozzle',rev(0,[(.255,.080),(.268,.080),(.316,.054),(.334,.054)]),MD,(.25,-.09,-.09),(.34,.09,.09),.003,420,hole=((.296,.018,-.064),.0125,.021),tn=turn(0,bev([(.255,.080),(.268,.080),(.316,.054),(.334,.054),(.334,.03)],.004),26))
def clip(a,two):
    f=[box((.2175,.128,0),(.0085,.020,.017),.007),box((.2095,.186,0),(.007,.022,.019),.007),cap((.219,.140,0),(.210,.170,0),.0105,.0105,(1,1,1.5))]
    g=U(f,.012);sc=[cyl(0,(.2275,.128,0),.0115,.006,.003)]+([cyl(0,(.2185,.188,0),.0125,.006,.003)] if two else [])
    sl=box((.234,.128,0),(.0045,.02,.0026),.001);s2=box((.225,.188,0),(.0045,.02,.0026),.001);h=mn(g,*sc);h=sub(h,spin(sl,0,.6,(0,.128,0)),.001);h=sub(h,spin(s2,0,-.5,(0,.188,0)),.001) if two else h
    return spin(h,0,a)
for i,(a,two) in enumerate(((.10,1),(-1.62,1),(3.0,1))):part('clip%d'%i,clip(a,two),LT,(.198,-.22,-.22),(.24,.22,.22),.0024,520)
# ---- motor housing at the back
hous=U([box((0,.0,.325),(.128,.137,.205),.105),cyl(2,(0,0,.12),.125,.14,.02)],.06)
part('house',hous,MD,(-.14,-.15,-.02),(.14,.15,.55),.0055,1100)
zf,zr=.215,.455
def trap(g):
    def f(p):
        u=(p[:,2]-zf)/(zr-zf);h=.092-.040*np.clip(u,-.3,1.3)-g;return -smin(-(np.abs(p[:,1]-.004)-h),-(np.abs(p[:,2]-(zf+zr)/2)-(zr-zf)/2+g),.022)
    return f
plate=lambda p:np.maximum(np.maximum(trap(0)(p),np.abs(hous(p)-.001)-.0075),.05-p[:,0])
plate=sub(plate,lambda p:np.maximum(trap(.011)(p),.0035-hous(p)),.003)
part('vent',plate,LT,(.05,-.11,.20),(.145,.11,.47),.0028,900)
# ---- carry handle
hp=[(0,.095,.488),(0,.185,.492),(0,.268,.468),(0,.316,.405),(0,.322,.33),(0,.292,.215),(0,.252,.108)]
hand=U([*chain(hp,[.041,.034,.031,.031,.032,.034,.037],(1.18,1,1)),box((0,.187,.105),(.044,.085,.047),.022,R3(0,-.20)),box((0,.127,.30),(.064,.024,.215),.02)],.028)
part('handle',hand,LT,(-.08,.08,.02),(.08,.37,.55),.0045,1500)
def top(z):return .292+(z-.215)*(.0400/.107)
rt=R3(0,-.36)
part('togb',box((0,.3325,.232),(.021,.008,.040),.005,rt),DK,(-.03,.30,.18),(.03,.37,.29),.0026,160)
part('tog',box((0,.352,.243),(.0155,.021,.017),.005,R3(0,.12)),DS,(-.03,.31,.21),(.03,.39,.28),.0024,200)
part('btnb',box((0,.297,.137),(.022,.008,.024),.006,rt),DK,(-.03,.27,.10),(.03,.32,.175),.0024,140)
part('btn',box((0,.303,.138),(.0155,.009,.0165),.005,rt),LT,(-.03,.28,.11),(.03,.33,.17),.0022,140)
# ---- gauge: stepped plinth, bent stalk, half-moon frame
for i,(y,h,w,d) in enumerate(((.178,.032,.108,.112),(.215,.014,.078,.080),(.236,.012,.049,.050))):part('plinth%d'%i,box((0,y,-.045),(w,h,d),.013 if i else .02),LT,(-.12,y-.045,-.17),(.12,y+.045,.08),.0036,380)
G0=A(0,.375,-.045);GR=.170
part('stalk',U(chain([(0,.236,-.062),(0,.262,-.060),(0,.300,-.050),(0,.36,-.045)],[.024,.0145,.0125,.014]),.01),DS,(-.04,.22,-.1),(.04,.39,0),.003,220)
def gauge(p):
    q=p-G0;r=np.hypot(q[:,0],q[:,1]);z=np.abs(q[:,2]);a=np.arctan2(q[:,1],q[:,0])
    arc=np.maximum(np.maximum(np.abs(r-GR)-.0125,z-.017),-q[:,1]-.012)
    o=[arc,box((0,.0,0),(GR,.0068,.0115),.003)(q)]
    for k in range(1,6):
        b=k*np.pi/6;d=np.abs(-np.sin(b)*q[:,0]+np.cos(b)*q[:,1]);u=np.cos(b)*q[:,0]+np.sin(b)*q[:,1];o.append(np.max([d-.0030,z-.0060,.02-u,u-GR],0))
    hub=U([cap((0,.014,0),(0,.0145,0),.036,.036,(1,1,.55)),cap((0,-.026,0),(0,-.0265,0),.020,.020,(1,1,.8))],.03);o.append(hub(q))
    t=A(-.012,GR+.030,0);tab=np.maximum(cap((t[0],t[1]-.022,0),(t[0],t[1]+.014,0),.0165,.0165,(1,1,.62))(q),-cap((t[0],t[1]+.002,0),(t[0],t[1]+.013,0),.0065,.0065,(1,1,9))(q));o.append(tab)
    return np.min(o,0)
part('gauge',gauge,LT,(-.2,.31,-.085),(.2,.61,-.005),.0032,2100)
# ---- barrel, with the raised air scoop
part('barrel',rev(2,[(-.445,.0),(-.445,.128),(-.436,.139),(-.20,.150),(-.10,.146),(-.06,.146)]),MD,(-.16,-.16,-.46),(.16,.16,-.05),.0046,800,tn=turn(2,[(-.445,.09),(-.445,.130),(-.436,.139),(-.20,.150),(-.10,.146),(-.06,.146)],36))
sa=-.50
sc=lambda f:spin(f,2,sa)
fw=lambda p:-.432-p[:,2]
scO=inter(U([cap((0,.095,-.185),(0,.118,-.48),.030,.122),cap((0,.06,-.22),(0,.06,-.48),.03,.122)],.03),fw,.004);scI=U([cap((0,.10,-.33),(0,.118,-.52),.075,.102),cap((0,.075,-.33),(0,.075,-.52),.075,.102)],.03)
part('scoop',sc(sub(scO,scI,.004)),MD,(-.12,-.04,-.45),(.24,.28,-.13),.0042,1000)
part('lip',sc(lambda p:np.maximum(np.abs(np.minimum(scI(p),9)+-.010)-.0105,np.abs(p[:,2]+.434)-.013)),LT,(-.12,-.04,-.455),(.24,.28,-.41),.0032,700,above=(.135,))
part('grille',sc(lambda p:np.maximum(scI(p)-.004,np.abs(p[:,2]+.418)-.005)),DK,(-.12,-.04,-.43),(.24,.28,-.405),.0034,120)
part('neck',rev(2,[(-.60,.120),(-.548,.120),(-.545,.128),(-.522,.128),(-.519,.121),(-.43,.121)]),MD,(-.14,-.14,-.61),(.14,.14,-.42),.0042,520,tn=turn(2,bev([(-.60,.120),(-.548,.120),(-.545,.128),(-.522,.128),(-.519,.121),(-.43,.121)],.003),32))
part('collar',rev(2,[(-.80,.146),(-.772,.146),(-.768,.158),(-.738,.158),(-.734,.166),(-.716,.171),(-.612,.171),(-.592,.150),(-.586,.128)]),MD,(-.19,-.19,-.81),(.19,.19,-.58),.0046,900,rings=(-.7355,-.770),tn=turn(2,bev([(-.80,.146),(-.772,.146),(-.768,.158),(-.738,.158),(-.734,.166),(-.716,.171),(-.612,.171),(-.592,.150),(-.586,.128),(-.586,.09)],.004),36))
# ---- bell
bz0,bz1,br0,br1=-.795,-1.150,.140,.288
def bell(p):
    r=np.hypot(p[:,0],p[:,1]);return poly2([(bz0,br0),(bz1,br1),(bz1,br1-.024),(bz0,br0-.026)])(p[:,2],r)
part('bell',bell,MD,(-.31,-.31,-1.16),(.31,.31,-.78),.0055,1500,tn=turn(2,[(bz1,br1),(bz0,br0)],44))
def rim(p):r=np.hypot(p[:,0],p[:,1]);return np.hypot((r-(br1-.006))/1.0,(p[:,2]-bz1-.002)*1.0)-.0225
part('rim',rim,MD,(-.32,-.32,-1.18),(.32,.32,-1.12),.0045,1000,tn=turn(2,[(bz1+.002+.0225*np.sin(a),br1-.006+.0225*np.cos(a)) for a in np.arange(8)/8*2*np.pi],44,True))
# ---- strap down the right side: out of one slot, through two clamps, into the next
ca,sa_=np.cos(-.10),np.sin(-.10)
def on(z,r,dy=0):return (ca*r,sa_*r+dy,z)
sp=[on(-.285,.136),on(-.300,.158),on(-.345,.158,-.004),on(-.420,.151,-.004),on(-.470,.148,.0),on(-.515,.148,.014),on(-.555,.158,.006),on(-.592,.176,-.006),on(-.640,.185,-.004),on(-.700,.184,.0),on(-.735,.176,.0),on(-.748,.152)]
strap=U(chain(sp,[.0245]*len(sp),(.36,1,.36)),.010)
part('strap',strap,DS,(.11,-.08,-.78),(.21,.06,-.26),.0032,760)
def slot(z,r):return lambda p:np.maximum(np.abs(cap((r*ca,r*sa_-.012,z),(r*ca,r*sa_+.012,z),.0275,.0275,(1,1,.62))(p))-.0068,np.abs(p[:,0]-r*ca)-.017)
part('slot0',slot(-.292,.148),LT,(.11,-.08,-.33),(.18,.05,-.25),.0026,360)
part('slot1',slot(-.748,.160),LT,(.12,-.08,-.79),(.19,.05,-.71),.0026,360)
def clamp(z,r):
    y=sa_*r;f=U([cap((r*ca+.004,y-.022,z),(r*ca+.004,y+.022,z),.0145,.0145,(.75,1,1)),*[cap((r*ca-.012,y+s*.036,z),(r*ca-.012,y+s*.052,z),.0165,.0165,(.6,1,1)) for s in(-1,1)]],.014)
    return mn(sub(f,mn(*[cyl(0,(r*ca+.0,y+s*.046,z),.0078,.006,.001) for s in(-1,1)]),.001),*[cyl(0,(r*ca-.006,y+s*.046,z),.0048,.0045,.001) for s in(-1,1)])
part('clamp0',clamp(-.462,.152),LT,(.12,-.10,-.49),(.18,.08,-.435),.0024,520)
part('clamp1',clamp(-.622,.186),LT,(.15,-.10,-.65),(.21,.07,-.595),.0024,520)
# ---- pistol grip
part('under',U([box((0,-.135,-.170),(.062,.050,.105),.02),box((0,-.10,-.27),(.045,.03,.06),.02)],.03),MD,(-.08,-.2,-.35),(.08,-.06,-.05),.0046,320)
part('gcol',box((0,-.196,-.178),(.050,.0165,.068),.008,R3(0,-.13)),LT,(-.06,-.24,-.26),(.06,-.16,-.10),.0036,240)
part('grip',U([*chain([(0,-.200,-.178),(0,-.250,-.186),(0,-.292,-.176),(0,-.336,-.178),(0,-.380,-.160),(0,-.425,-.152)],[.054,.052,.045,.049,.042,.046],(.74,1,1))],.02),DS,(-.06,-.44,-.26),(.06,-.19,-.08),.004,700,above=(-.424,1))
part('gcap',box((0,-.432,-.150),(.043,.0125,.057),.009,R3(0,-.10)),LT,(-.06,-.46,-.22),(.06,-.41,-.08),.0034,240)
ALL=[(f,A(*lo)-.05,A(*hi)+.05) for _,f,_,lo,hi,_,_,_ in PART]
def rfn(V,T,f,fld,mx,n,k):return split_near(V,T,fld,mx,n) if 'tn' in k else refine(V,T,f,fld,mx,n)
def world(p):
    d=np.full(len(p),.2)
    for f,lo,hi in ALL:
        m=((p>lo)&(p<hi)).all(1)
        if m.any():d[m]=np.minimum(d[m],f(p[m]))
    return d
OUT=[];tot=0
for n,f,mat,lo,hi,vx,tg,k in PART:
    if 'tn' in k:
        V,T=k['tn'];q=V[T];nn=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]);T=T if (nn*grad(f,q.mean(1),.004)).sum()>0 else T[:,::-1]
    else:V,T=mesh(f,lo,hi,vx,tg)
    c=V[T].mean(1);buried=np.zeros(len(T),bool)          # drop faces that sit inside another part
    for (n2,f2,*r),(_,l2,h2) in zip(PART,ALL):
        if n2==n:continue
        m=((c>l2)&(c<h2)).all(1)
        if m.any():
            q=V[T[m]];buried[np.where(m)[0]]|=(f2(c[m])<-.004)&(f2(q[:,0])<-.002)&(f2(q[:,1])<-.002)&(f2(q[:,2])<-.002)
    T=T[~buried]
    def sh(p):
        g=grad(f,p,.003);o=0
        for h,w in((.012,1),(.028,.8),(.055,.6)):o=o+w*np.clip((h-np.minimum(world(p+g*h),f(p+g*h)))/h,0,1)
        return ((g@L)*.55+.20-(o/2.4)*.95)*.02
    hi_=lambda p:(.875-grad(f,p,.003)@L)*.02
    V,T=rfn(V,T,f,sh,max(.0165 if 'tn' in k else .015,vx*3.2),3 if 'tn' in k else 2,k);V,T,F=iso(V,T,sh);lab=(F<0).astype(int)
    if mat in(MD,DS) and len(T)>150 and n!='rim':
        def carry(V0,T0,V1,T1,l):
            from mathutils.bvhtree import BVHTree
            b=BVHTree.FromPolygons(V0.tolist(),T0.tolist());return l[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]]
        V1,T1=rfn(V,T,f,hi_,max(.016,vx*3.5),1,k);V1,T1,F1=iso(V1,T1,hi_);l1=carry(V,T,V1,T1,lab);lab=np.where((F1<0)&(l1==0),2,l1);V,T=V1,T1
    lab=lab+mat*3
    def paint(fld,newlab,mx,rounds=3):
        global V,T,lab
        from mathutils.bvhtree import BVHTree
        b=BVHTree.FromPolygons(V.tolist(),T.tolist());V1,T1=split_near(V,T,fld,mx,rounds);V1,T1,F1=iso(V1,T1,fld);l=lab[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]];lab=np.where(F1<0,newlab,l);V,T=V1,T1
    if 'hole' in k:
        c0,a1,a2=k['hole'];c0=A(*c0);paint(lambda p:(np.sqrt(((p[:,0]-c0[0])/a1)**2+((p[:,1]-c0[1])/a2)**2)-1)*.01+np.where(p[:,2]>0,.03,0),IN*3,.006)
    if 'grid' in k:
        M=R3(2,sa)
        def gr(p):q=p@M;u=(q[:,0]*.94+q[:,1]*.34)/.0265;v=(q[:,1]*.94-q[:,0]*.34)/.0265;return np.minimum(np.abs(u-np.round(u)),np.abs(v-np.round(v)))*.0265-.0026
        lab[:]=DK*3;paint(gr,IN*3,.012,3)
    if 'rings' in k:
        zz=k['rings'];paint(lambda p:np.min([np.abs(p[:,2]-z) for z in zz],0)-.0026,DK*3+1,.02,2)
    t,l=simplify(V[T],lab,3 if 'tn' in k else 19 if vx<.0033 else 13);OUT.append((n,t,l));tot+=len(t);print(n,len(t),end='; ',flush=True)
print('\ntotal',tot)
J={'q':25000,'m':{}}
enc=lambda t,l:[base64.b64encode(np.round(t.reshape(-1)*J['q']).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
J['m']['body']=enc(np.concatenate([t for n,t,_ in OUT if n!='grille']),np.concatenate([l for n,_,l in OUT if n!='grille']));J['m']['grille']=enc(*[(t,l) for n,t,l in OUT if n=='grille'][0])
# slats: crescents cut into the vent, plus the tall one at the front. lit in the game, so they stay separate
def onh(z,y):
    p=A([.13,y,z])
    for _ in range(12):p=p-(hous(p)-.0045)[:,None]*A([1,0,0])
    return tuple(p[0])
for i in range(7):
    if i==0:pts=[(.231,.062),(.2275,.03),(.2275,-.03),(.231,-.062)];r=[.003,.0085,.0085,.003]
    else:
        z=.250+(i-1)*.0305;h=.052-.0062*(i-1);pts=[(z+.021,h),(z+.004,h*.45),(z+.002,-h*.25),(z+.017,-h)];r=[.0022,.0066,.0072,.0022]
    f=U(chain([onh(*q) for q in pts],r,(.5,1,1)),.008);P=np.array([onh(*q) for q in pts]);V,T=mesh(f,P.min(0)-.012,P.max(0)+.012,.0021,110);t,l=simplify(V[T],np.zeros(len(T),int),14);J['m']['slat%d'%i]=enc(t,l);tot+=len(t)
json.dump(J,open('/home/claude/bl/sp.json','w'));pickle.dump(OUT,open('/home/claude/bl/sp.pkl','wb'));print('with slats',tot)
