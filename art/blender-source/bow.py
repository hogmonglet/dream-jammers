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
# one vine: starts low, climbs one limb, crosses behind the cage, finishes on the other
def vp(u):
    y=-.43+.90*u;a=.6+u*3.5*2*np.pi;R=srad(y)*.88+.008+ .0*u;w=np.clip(1-abs(abs(y)-.155)/.10,0,1);return (np.cos(a)*(R+.030*w),y,zs(y)+np.sin(a)*(R+.004)-.012*w)
V1=[vp(u) for u in np.linspace(0,1,110)]
part('vine',U(chain(V1,list(np.interp(np.linspace(0,1,110),[0,.12,.6,1],[.006,.0165,.0160,.0045]))),.003),VN,(-.12,-.50,-.19),(.12,.52,.12),.0042,3000,ang=11)
def leafS(c,d,up,L,w):
    c,d,up=A(*c),A(*d),A(*up);d/=np.linalg.norm(d);s=np.cross(d,up);s/=np.linalg.norm(s);n=np.cross(s,d)
    def f(p):
        q=p-c;u=q@d/L;v=q@s;h=q@n;uc=np.clip(u,0,1);W=w*np.sin(np.pi*uc**.72)*(1.02-.25*uc)+.0008;e=np.abs(v)-W;m=h-(np.abs(v)*.42)-(.10*L*np.sin(uc*np.pi)-.20*L*uc*uc);return np.maximum(np.maximum(e*.8,np.abs(m)-.0052),np.maximum(-u,u-1)*L)-.0012
    return f
LV=[]
for i,L_,s in[(12,.095,1),(30,.105,-1),(78,.110,1),(93,.095,-1),(106,.080,1)]:
    p=A(*V1[i]);out=A(p[0],0,p[2]-zs(p[1]));out/=np.linalg.norm(out)+1e-9;LV.append((p,out*.9+A(s*.35,.55,.25),out*.2+A(0,.6,1),L_))
lf=[leafS(p,d,u,q,q*.36) for p,d,u,q in LV]
part('leaves',lambda p:np.min([f(p) for f in lf],0),LF,(-.24,-.60,-.26),(.24,.64,.20),.0042,2600,ang=9)
# one flower; six petals, one for each arrow. Petal lies along +y from the centre, turned into place at runtime
grp('petal')
part('petal',lambda p:np.maximum(np.maximum((np.abs(p[:,0])-(.0235*np.sin(np.pi*np.clip((p[:,1]+.004)/.075,0,1)**.80)+.0015)),np.abs(p[:,2]-(4.0*p[:,1]**2+5.*p[:,0]**2)*.9)-.0040),np.maximum(-p[:,1]-.004,p[:,1]-.071))-.0016,BD,(-.03,-.012,-.02),(.03,.08,.04),.0028,360,ang=9)
grp('eye')
part('heart',ell((0,0,.006),(.0185,.0185,.0130)),TH+1,(-.03,-.03,-.02),(.03,.03,.03),.0028,240)
part('sepal',ell((0,0,-.010),(.0260,.0260,.0110)),VN,(-.04,-.04,-.03),(.04,.04,.01),.0030,240)
# arrow: one fat bone, a big thorn, three leaves
grp('arrow')
part('shaft',lambda p:mn(cyl(2,(0,0,-.29),.0100,.27,.003),ell((0,0,-.545),(.0170,.0170,.0150)),ell((0,0,-.020),(.0150,.0150,.0130)))(p),BN,(-.03,-.03,-.60),(.03,.03,.01),.0034,700,ang=10)
part('thorn',lambda p:poly2([(-.715,-.02),(-.715,.0),(-.620,.0190),(-.572,.0330),(-.556,.0300),(-.548,.0100),(-.540,-.02)])(p[:,2],np.hypot(p[:,0],p[:,1])),TH,(-.04,-.04,-.73),(.04,.04,-.53),.0032,520,ang=9)
part('fletch',lambda p:np.min([np.maximum(poly2([(-.165,.004),(-.105,.046),(-.030,.052),(-.002,.034),(-.022,.004)])(p[:,2],p[:,0]*np.cos(a)+p[:,1]*np.sin(a)),np.abs(-p[:,0]*np.sin(a)+p[:,1]*np.cos(a))-.0040) for a in(np.pi/2,np.pi/2+2.094,np.pi/2+4.189)],0)-.0010,LF,(-.06,-.06,-.18),(.06,.06,.01),.0032,700,ang=8)
NAME='rb';HIM=(BN,VN,LF,BD,TH);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
