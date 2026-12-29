# ================= ROOT BOW v2: two big bones for limbs, a short fat ribcage round the hand, one thick vine =================
exec(open('/home/claude/bl/whead.py').read())
BN,VN,LF,BD,TH=5,6,7,8,9
def zs(y):
    a=abs(y);return -.090*np.cos(min(a/.40,1)*np.pi/2)+.070*max(0,(a-.16)/.36)**1.7-.075*max(0,(a-.38)/.16)**1.8
YS=np.linspace(-.54,.54,70);ST=[(0,y,zs(y)) for y in YS]
def srad(y):return np.interp(abs(y),[0,.10,.17,.21,.27,.40,.54],[.026,.030,.034,.040,.034,.024,.0050])
grp('bow')
core=U(chain(ST,[srad(y) for y in YS]),.012)
def rib(y,w,dp,x,r):
    z0=zs(y);P=[(0,y,z0+.004),(x*w*.62,y+.012,z0-.002),(x*w,y+.002,z0+dp*.40),(x*w*.90,y-.016,z0+dp*.80),(x*w*.46,y-.026,z0+dp*1.06)]
    C=crv(P,26);R=np.interp(np.linspace(0,1,len(C)),[0,.35,.75,1],[r,r*1.02,r*.94,r*.80]);c=U(chain([tuple(a) for a in C],list(R)),.004)
    return lambda p:c(np.stack([p[:,0],y+(p[:,1]-y)*.80,p[:,2]],1))
RP=[(.200,.098,.120,.0185),(.105,.124,.158,.0205),(-.105,.124,.158,.0205),(-.200,.098,.120,.0185)]
RB=[rib(y,w,d,x,r) for y,w,d,r in RP for x in(-1,1)]
bone=lambda p:smin(core(p),np.min([r(p) for r in RB],0),.014)
part('bone',bone,BN,(-.17,-.58,-.17),(.17,.58,.14),.0050,7600,ang=11,dense=1)
part('grip',tube([(0,-.066,zs(-.066)),(0,0,zs(0)),(0,.066,zs(.066))],[.0350,.0370,.0350],14,.004),TH,(-.05,-.09,-.14),(.05,.09,-.03),.0040,420,ang=10)
# one vine: winds up the lower limb, runs up the front of the spine clear of the ribs, winds once round the upper limb,
# then leaves the bow altogether as a stem that carries the flower out in the open
FLW=A(.150,.405,.012)
def ang_(y):
    if y<-.25:return -90-540*((-.25-y)/.19)**1.35
    if y>.25:return -90+450*min(1,(y-.25)/.115)**1.35
    return -90+38*np.sin(np.pi*(abs(y)-.110)/.095)*min(1,(.25-abs(y))/.05)
def vp(y):
    k=np.clip((.29-abs(y))/.05,0,1);R=max(srad(y),np.interp(abs(y),[0,.066,.085],[.0365,.0345,0]))+.007+.017*k*np.interp(abs(y),[.05,.09],[.2,1]);a=np.radians(ang_(y));return (np.cos(a)*R,y,zs(y)+np.sin(a)*R)
V0=[vp(y) for y in np.linspace(-.44,.365,96)];e=A(*V0[-1])
V1=V0+[tuple(q) for q in crv([V0[-2],V0[-1],e+A(.030,.022,.004),FLW+A(-.040,-.030,-.040),FLW+A(-.004,-.004,-.018)],26)[8:]]
NV=len(V1)
part('vine',U(chain(V1,list(np.interp(np.linspace(0,1,NV),[0,.12,.70,.85,1],[.006,.0160,.0155,.0105,.0085]))),.003),VN,(-.12,-.50,-.19),(.20,.52,.12),.0042,3000,ang=11)
part('rest',tube([(.026,-.026,-.104),(.054,-.008,-.094),(.083,.018,-.092),(.083,.048,-.090),(.058,.064,-.087),(.044,.054,-.085)],[.0110,.0100,.0088,.0072,.0045],30,.002),VN,(-.0,-.06,-.14),(.12,.10,-.05),.0036,380,ang=11)
def leafS(c,d,up,L,w):
    c,d,up=A(*c),A(*d),A(*up);d/=np.linalg.norm(d);s=np.cross(d,up);s/=np.linalg.norm(s);n=np.cross(s,d)
    def f(p):
        q=p-c;u=q@d/L;v=q@s;h=q@n;uc=np.clip(u,0,1);W=w*np.sin(np.pi*uc**.72)*(1.02-.25*uc)+.0008;e=np.abs(v)-W;m=h-(np.abs(v)*.42)-(.10*L*np.sin(uc*np.pi)-.20*L*uc*uc);return np.maximum(np.maximum(e*.8,np.abs(m)-.0052),np.maximum(-u,u-1)*L)-.0012
    return f
LV=[]
def at(y,L_,d,up=(0,.4,1)):
    k=int(np.argmin([abs(q[1]-y) for q in V0]));p=A(*V0[k]);out=A(p[0],0,p[2]-zs(p[1]));out/=np.linalg.norm(out)+1e-9;LV.append((p+out*.004,out*.8+A(*d),A(*up)+out*.2,L_))
at(-.405,.090,(.5,-.25,.15));at(-.315,.100,(-.6,-.20,.10));at(.300,.100,(-.9,-.15,.35))
q=A(*V1[len(V0)+7]);LV.append((q,A(.55,-.75,.15),A(0,.3,1),.080))
lf=[leafS(p,d,u,q,q*.36) for p,d,u,q in LV]
part('leaves',lambda p:np.min([f(p) for f in lf],0),LF,(-.24,-.60,-.26),(.24,.64,.20),.0042,2600,ang=9)

# clearance report: nothing should sit inside anything it is not growing from
rg=np.random.RandomState(1);vine=U(chain(V1,list(np.interp(np.linspace(0,1,NV),[0,.12,.70,.85,1],[.006,.0160,.0155,.0105,.0085]))),.003)
Cg=A(*[(0,y,z) for y in np.linspace(-.24,.24,2) for z in(0,)])
vm=np.array([q for q in V0 if abs(q[1])<.24]);print('vine axis to ribs, min',np.min([r(vm).min() for r in RB]).round(4),'(vine radius .016)')
for n_,(f,L0) in enumerate(zip(lf,LV)):
    p=np.asarray(L0[0])+rg.uniform(-.13,.13,(60000,3));p=p[f(p)<0];p=p[np.linalg.norm(p-L0[0],axis=1)>.024];print('leaf',n_,'in bone',int((bone(p)<0).sum()),'in vine',int((vine(p)<0).sum()),'of',len(p))
a=rg.uniform(0,2*np.pi,20000);rr=np.sqrt(rg.uniform(0,1,20000))*.095;zz=rg.uniform(-.004,.045,20000);p=np.stack([np.cos(a)*rr,np.sin(a)*rr,zz],1)
cx,sx,cy,sy=np.cos(-.42),np.sin(-.42),np.cos(.30),np.sin(.30);Rx=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]);Ry=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]);p=p@(Rx@Ry).T+FLW
print('flower disc in bone',int((bone(p)<0).sum()),'in leaves',int(sum((f(p)<0).sum() for f in lf)),'in vine',int((vine(p)<0).sum()),'nearest string x',p[:,0].min().round(3))
# one flower; six petals, one for each arrow. Petal lies along +y from the centre, turned into place at runtime
grp('petal')
part('petal',lambda p:np.maximum(np.maximum((np.abs(p[:,0])-(.0235*np.sin(np.pi*np.clip((p[:,1]+.004)/.075,0,1)**.80)+.0015)),np.abs(p[:,2]-(4.0*p[:,1]**2+5.*p[:,0]**2)*.9)-.0040),np.maximum(-p[:,1]-.004,p[:,1]-.071))-.0016,BD,(-.03,-.012,-.02),(.03,.08,.04),.0028,360,ang=9)
grp('eye')
part('heart',ell((0,0,.006),(.0185,.0185,.0130)),TH+1,(-.03,-.03,-.02),(.03,.03,.03),.0028,240)
part('sepal',ell((0,0,-.010),(.0260,.0260,.0110)),VN,(-.04,-.04,-.03),(.04,.04,.01),.0030,240)
# arrow: one fat bone, a big thorn, three leaves
grp('arrow')
part('shaft',lambda p:mn(cyl(2,(0,0,-.315),.0100,.295,.003),ell((0,0,-.595),(.0170,.0170,.0150)),ell((0,0,-.020),(.0150,.0150,.0130)))(p),BN,(-.03,-.03,-.65),(.03,.03,.01),.0034,700,ang=10)
part('thorn',lambda p:poly2([(-.765,-.02),(-.765,.0),(-.670,.0190),(-.622,.0330),(-.606,.0300),(-.598,.0100),(-.590,-.02)])(p[:,2],np.hypot(p[:,0],p[:,1])),TH,(-.04,-.04,-.78),(.04,.04,-.58),.0032,520,ang=9)
part('fletch',lambda p:np.min([np.maximum(poly2([(-.165,.004),(-.105,.046),(-.030,.052),(-.002,.034),(-.022,.004)])(p[:,2],p[:,0]*np.cos(a)+p[:,1]*np.sin(a)),np.abs(-p[:,0]*np.sin(a)+p[:,1]*np.cos(a))-.0040) for a in(np.pi/2,np.pi/2+2.094,np.pi/2+4.189)],0)-.0010,LF,(-.06,-.06,-.18),(.06,.06,.01),.0032,700,ang=8)
NAME='rb';HIM=(BN,VN,LF,BD,TH);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
