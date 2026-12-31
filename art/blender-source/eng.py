# ================= THE ENGINEER, from Colin's class sheet. Rigid shells only: arms, legs, neck, waist and antenna are live hoses in bleng1.js =================
exec(open('/home/claude/bl/whead.py').read())
MT,DG,GY,LV,WH,RD,PK,BK,NV,TL=range(5,15)
S=.4
AX=.36;SY=1.43;A1=.32;A2=.30;LX=.13
ORG=dict(pel=(0,1.02,0),chest=(0,1.26,0),head=(0,1.86,0),pend=(0,.722,0),gore=(0,0,0),hdR=(AX,SY-A1-A2,0),hdL=(-AX,SY-A1-A2,0),opL=(-AX,SY-A1-A2,0),ftR=(LX,.17,0),ftL=(-LX,.17,0),wheel=(0,0,0),wrench=(0,0,0))
src=open('/home/claude/bl/tank.py').read();exec(src[src.index('OF=None'):src.index('# ---- jacket')])
lbl=lambda m,k=0:(lambda l:np.full_like(l,m*3+k))
def planes(PL,r=.0,k=.012):
    N_=[(A(*n)/np.linalg.norm(n),A(*q)) for n,q in PL]
    def f(p):
        d=[(p-q)@n for n,q in N_];o=d[0]
        for e in d[1:]:o=-smin(-o,-e,k)
        return o-r
    return f
# ---- torso: a crate turned corner-on. Prow edge down the front, the top folds down into a V to meet it
G('chest')
W0,W1,YT,YB=.385,.232,1.600,1.185
def face(s):   # a front face: runs from the prow back to the side corner, leaning in toward the bottom
    a,b,c=A(0,YB,-.178),A(s*W1,YB,.010),A(s*W0,YT,.000);n=np.cross(b-a,c-a);n=n if n[2]<0 else -n;return (tuple(n),tuple(a))
def side(s):
    a,b,c=A(s*W1,YB,.010),A(s*W0,YT,.0),A(s*W1*.93,YB,.150);n=np.cross(b-a,c-a);n=n if n[0]*s>0 else -n;return (tuple(n),tuple(a))
hull=planes([face(1),face(-1),side(1),side(-1),((0,-.10,1),(0,YB,.165)),((0,-1,0),(0,YB,0)),((0,1,0),(0,YT,0))],.010,.016)
def top(p):
    x=np.clip(np.abs(p[:,0])/W0,0,1);zf=-.255*(1-x)-.004;f=np.clip(p[:,2]/zf,0,1.25)*(p[:,2]<0);return YT+.012-.255*f**1.35*(1-x)**2.25
tor=lambda p:-smin(-hull(p),-(p[:,1]-top(p))*.62,.012)
tri=[(.262,1.478),(.112,1.424),(.182,1.388)]
def poly(P_):
    P_=A(*P_);c=P_.mean(0)
    def f(p):
        q=p[:,:2];o=np.full(len(q),-9.)
        for i in range(len(P_)):
            a,b=P_[i],P_[(i+1)%len(P_)];n=A(b[1]-a[1],a[0]-b[0]);n=n/np.linalg.norm(n);n=n if n@(c-a)<0 else -n;o=np.maximum(o,(q-a)@n)
        return np.maximum(o,(p[:,2]+.0)*9)
    return f
mk=[poly(tri),poly([(.242,1.382),(.106,1.325),(.106,1.302),(.242,1.356)]),poly([(.200,1.326),(.102,1.284),(.102,1.260),(.200,1.299)])]
P('crate',tor,MT,(-.44,1.12,-.32),(.44,1.68,.24),.0110,4200,fld=[(lambda p:np.maximum(np.abs(p[:,0])-.0042,np.maximum(p[:,2],p[:,1]-1.36)),lbl(TL),.008),(lambda p:p[:,1]-1.222,lbl(TL),.012),(lambda p:np.min([m(p) for m in mk],0),to(DG),.007)],ang=6)
def ptop(x):   # a point on the folded front lip
    k=abs(x)/W0;z=-.250*(1-k)-.004;return (x,YT+.004-.240*(1-k)**2.25,z*.985)
rimF=[ptop(x) for x in np.r_[np.linspace(-W0+.004,-.03,9),0,np.linspace(.03,W0-.004,9)]]
P('lip',mn(tube(rimF,[.0165]*len(rimF),60,.003),tube([(W0-.006,YT-.002,.0),(W0*.955,YT-.002,.10),(W0*.90,YT-.002,.196)],[.0165]*3,14,.002),tube([(-W0+.006,YT-.002,.0),(-W0*.955,YT-.002,.10),(-W0*.90,YT-.002,.196)],[.0165]*3,14,.002),tube([(-W0*.90,YT-.002,.196),(0,YT-.002,.204),(W0*.90,YT-.002,.196)],[.0165]*3,20,.002)),WH,(-.43,1.30,-.30),(.43,1.65,.25),.0085,2600,ang=8)
for s,t in((1,'R'),(-1,'L')):
    ax=A(s*1.,-.05,-.22);ax/=np.linalg.norm(ax);c0=A(s*.322,SY,.016);u_=np.cross(ax,A(0,1,0));u_/=np.linalg.norm(u_);v_=np.cross(ax,u_)
    def hexa(p,c0=c0,ax=ax,u_=u_,v_=v_):
        q=p-c0;a=q@u_;b=q@v_;h=q@ax;r=np.max([np.abs(a*np.cos(k*np.pi/3)+b*np.sin(k*np.pi/3)) for k in range(3)],0);return np.maximum(r-(.082-.25*np.clip(h-.028,0,1)),np.abs(h)-.055)-.004
    P('hex'+t,hexa,GY,tuple(c0-.12),tuple(c0+.12),.0085,520,ang=9);P('nut'+t,lambda p,c0=c0,ax=ax:(lambda h,q:np.maximum(np.linalg.norm(q-h[:,None]*ax,axis=1)-.050,np.abs(h-.056)-.016)-.004)((p-c0)@ax,p-c0),TL,tuple(c0-.13),tuple(c0+.13),.0078,360,ang=9)
P('collar',lambda p:np.maximum(np.hypot(p[:,0],p[:,2]-.02)-.128,np.abs(p[:,1]-1.608)-.014)-.004,GY,(-.15,1.57,-.13),(.15,1.65,.17),.0085,420,ang=9)
P('vent',lambda p:np.maximum(np.maximum(np.abs(p[:,0])-.17,np.abs(p[:,1]-1.40)-.10),np.abs(p[:,2]-.178-.10*(p[:,1]-1.40))-.016)-.006,LV,(-.20,1.27,.14),(.20,1.53,.21),.0090,520,fld=[(lambda p:np.abs(((p[:,1]-1.32)/.048)%1-.5)*.048-.0075+9*(np.abs(p[:,0])>.145)+9*(np.abs(p[:,1]-1.40)>.088),lbl(NV),.010)],ang=9)
# ---- pelvis: an upside-down pyramid, corner forward, with a stepped lid
G('pel')
dia=lambda p:np.abs(p[:,0])+np.abs(p[:,2])*1.12
pyr=lambda p:-smin(-(dia(p)-.222*np.clip((p[:,1]-.722)/.272,0,2))*.62,-np.maximum((dia(p)-.105-(1.046-p[:,1])*2.35)*.42,p[:,1]-1.046),.008)-.004
P('pyr',pyr,MT,(-.27,.69,-.24),(.27,1.08,.24),.0088,1700,ang=7)
sq=[(.226,1.000,0),(0,1.000,.202),(-.226,1.000,0),(0,1.000,-.202)]
P('lip',mn(*[tube([sq[i],sq[(i+1)%4]],[.0145,.0145],10,.002) for i in range(4)]),WH,(-.27,.96,-.24),(.27,1.04,.24),.0078,1100,ang=9)
P('step',lambda p:np.maximum((dia(p)-.128)*.7,np.abs(p[:,1]-1.040)-.014)-.004,MT,(-.16,1.01,-.15),(.16,1.08,.15),.0075,360,fld=[(lambda p:1.034-p[:,1]*0-1.0+9*(p[:,1]>1.036)+0*p[:,0],lbl(MT,1),.02)] if 0 else None,ang=9)
for s,t in((1,'R'),(-1,'L')):P('hip'+t,E_((s*LX,.925,0),(.042,.042,.042)),TL,(s*LX-.07,.86,-.07),(s*LX+.07,.99,.07),.0080,240,ang=11)
G('pend');P('beads',mn(E_((0,.684,0),(.030,.040,.030)),E_((0,.628,0),(.019,.027,.019))),WH,(-.05,.58,-.05),(.05,.74,.05),.0062,420,ang=12)
# ---- head: a wide tapered bowl with pointed corners, dome cap behind the goggles
G('head')
def bowl(p):
    x,y,z=p[:,0],p[:,1],p[:,2];t=np.clip((y-1.870)/.262,-.2,1.2);w=.208+.120*t+.034*t*t*t;zf=.128+.040*t-.10*x*x*2.2;zb=.112+.038*t-.10*x*x;yb=1.870+.20*x*x*1.0
    d=-smin(-(np.abs(x)-w)*.94,-(-z-zf)*.96,.030);d=-smin(-d,-(z-zb)*.96,.030);yt=2.112+.46*np.clip(np.abs(x)-.20,0,1)**1.12;d=-smin(-d,-(yb-y),.020);return -smin(-d,-(y-yt)*.97,.012)-.006
mc=(-.004,1.962);mw,mh=.110,.036
mou=lambda p,g=0:np.hypot(np.maximum(np.abs(p[:,0]-mc[0])-(mw-mh),0),p[:,1]-mc[1])-mh-g
P('bowl',bowl,MT,(-.44,1.83,-.24),(.44,2.24,.21),.0098,3800,fld=[(lambda p:np.maximum(1.905+.10*p[:,0]**2-p[:,1],-9+0*p[:,0])*-1 if 0 else p[:,1]-1.898-.20*p[:,0]**2,lbl(TL),.010),(lambda p:np.maximum(mou(p,.0125),p[:,2]+.02),lbl(BK),.007)],ang=6)
P('teeth',lambda p:np.maximum(mou(p),np.abs(bowl(p)-.000)-.0075)-.002,PK,(-.14,1.91,-.24),(.13,2.03,-.08),.0052,1300,fld=[(lambda p:np.min([np.abs(p[:,0]-mc[0]-dx)-.0022 for dx in(-.078,-.052,-.028,.028,.052,.078)],0),lbl(PK,1),.007),(lambda p:np.abs(p[:,0]-mc[0]+.002)-.0085,lbl(BK),.007)],ang=9)
P('cap',E_((0,2.130,.0),(.096,.112,.096)),GY,(-.13,2.06,-.13),(.13,2.27,.13),.0090,700,fld=[(lambda p:np.abs(p[:,0])-.0045+9*(p[:,1]<2.13),lbl(LV),.008)],ang=8)
P('stub',lambda p:np.maximum(np.hypot(p[:,0],p[:,2])-.022,np.abs(p[:,1]-2.248)-.014)-.003,LV,(-.05,2.21,-.05),(.05,2.29,.05),.0065,200,ang=11)
GX,GYY,GZ_=.152,2.150,-.200
for s,t in((1,'R'),(-1,'L')):
    c=A(s*GX,GYY,GZ_);n=A(s*.10,.02,-1.);n/=np.linalg.norm(n)
    def rim(p,c=c,n=n):
        q=p-c;h=q@n;r=np.linalg.norm(q-h[:,None]*n,axis=1);o=np.maximum(r-(.128-.14*np.clip(-h,0,.2)),np.maximum(h-.022,-h-.060));return np.maximum(o,-np.maximum(r-.1060,-(h-.002)))-.003
    P('rim'+t,rim,BK,tuple(c-.155),tuple(c+.155),.0072,1700,ang=7)
    pass
P('bridge',mn(tube([(-.044,2.170,-.205),(0,2.182,-.214),(.044,2.170,-.205)],[.0105,.0095,.0105],8,.002),tube([(-.044,2.142,-.203),(0,2.150,-.212),(.044,2.142,-.203)],[.0062,.0055,.0062],8,.002)),BK,(-.08,2.10,-.24),(.08,2.19,-.17),.0055,420,ang=11)
# ---- the collar: one scalloped gore of a standing fan, built upright. The game hangs seven round the back of his head
G('gore')
HL=.40;gw=lambda v:.050+.096*np.clip(v/HL,-.2,1.6)
cup=lambda u,v:.9*u*u+.10*np.clip(v,0,1)**2
vt=lambda u:HL+.052*np.sqrt(np.clip(1-(u/.146)**2,0,1))-.012
def gor(p):
    u,v=p[:,0],p[:,1];w=p[:,2]-cup(u,v);return np.maximum(np.max([(np.abs(u)-gw(v))*.93,(v-vt(u))*.8,.058-v],0),np.abs(w)-.0065)-.002
def cells(p):
    u,v=p[:,0],p[:,1];q=np.abs(u)/gw(v);ln=np.min([np.abs(q-.36)*gw(v)-.0034]+[np.abs(v-c-.10*q*q*.5)-.0036 for c in(.150,.235,.318)],0);return np.maximum(ln,.0)*0+ln
P('sheet',gor,LV,(-.18,.03,-.04),(.18,.48,.10),.0085,900,fld=[(cells,lbl(NV),.0085)],ang=11)
ed=[(sg*gw(v)*1.0,v,float(cup(np.array([gw(v)]),np.array([v]))[0])) for sg in(-1,) for v in np.linspace(.050,HL-.01,6)]
tp=[(u,float(vt(np.array([u]))[0]),float(cup(np.array([u]),np.array([HL+.03]))[0])) for u in np.linspace(-.143,.143,13)]
er=[(-x,y,z) for x,y,z in ed[::-1]]
P('rim',mn(tube(ed+tp+er,[.0092]*25,80,.002),tube([ed[0],(0,.044,.004),er[-1]],[.0105]*3,12,.002),tube([(0,.05,.0),(0,-.02,-.004),(0,-.085,-.002)],[.0115,.0115,.0135],10,.002)),WH,(-.19,-.12,-.05),(.19,.49,.12),.0098,800,ang=22)
P('bead',E_((0,HL+.066,.022),(.0235,.0270,.0235)),RD,(-.05,HL+.02,-.03),(.05,HL+.12,.07),.0066,260,ang=10)

# ---- hands: a fat cartoon glove on the right, long thin red-tipped fingers on the left
def cuff(o,s):
    return lambda p:np.maximum(np.maximum(np.hypot(p[:,0]-o[0],p[:,2]-o[2])-.056-.42*np.clip(o[1]+.030-p[:,1],0,.06),np.abs(p[:,1]-o[1]-.012)-.026),-(np.hypot(p[:,0]-o[0],p[:,2]-o[2])-.036)-9*(p[:,1]<o[1]+.024))-.004
bd=lambda o,r:(tuple(o-A(r,.36,r)),tuple(o+A(r,.10,r)))
G('hdR');o=OF
fst=[E_(tuple(o+A(.006,-.058,.006)),(.088,.078,.082))]+[tube([tuple(o+A(*q)) for q in f],[.041,.040,.034],16,.004) for f in[[(.058,y,.030),(.082,y-.002,-.044),(.012,y-.004,-.088)] for y in(-.012,-.062,-.108)]]+[tube([tuple(o+A(*q)) for q in[(-.010,-.018,.060),(-.072,-.014,.036),(-.088,-.022,-.026),(-.052,-.030,-.070)]],[.036,.036,.033,.028],16,.004)]
P('glove',sm(.011,*fst),WH,*bd(o,.18),.0082,2300,ang=7)
P('pad',E_(tuple(o+A(-.046,-.031,-.082)),(.027,.024,.022)),RD,tuple(o-A(.10,.08,.13)),tuple(o+A(.02,.02,-.03)),.0062,260,ang=10)
P('cuff',cuff(o,1),TL,tuple(o-A(.12,.06,.12)),tuple(o+A(.12,.08,.12)),.0076,620,ang=9)
def spider(nm,FN,pads,palm):
    G(nm);o=OF
    P('palm',sm(.012,*[E_(tuple(o+A(*c)),r) for c,r in palm],*[tube([tuple(o+A(*q)) for q in f],[.020,.0145,.0125,.0120],22,.003) for f in FN]),WH,*bd(o,.24),.0068,1900,ang=8)
    P('pads',mn(*[E_(tuple(o+A(*c)),r) for c,r in pads]),RD,*bd(o,.24),.0066,900,ang=9)
    P('cuff',cuff(o,-1),TL,tuple(o-A(.12,.06,.12)),tuple(o+A(.12,.08,.12)),.0076,620,ang=9)
F=[[(.030,-.045,-.010),(.078,-.105,-.030),(.090,-.170,-.036),(.078,-.225,-.030)],[(.010,-.055,-.020),(.028,-.130,-.050),(.024,-.210,-.052),(.004,-.275,-.040)],[(-.014,-.055,-.012),(-.050,-.125,-.036),(-.082,-.190,-.036),(-.100,-.245,-.022)],[(-.030,-.040,.004),(-.086,-.090,-.012),(-.138,-.130,-.014),(-.182,-.158,-.004)]]
spider('opL',F,[((f[-1][0],f[-1][1]-.014,f[-1][2]),(.024,.031,.021)) for f in F],[((0,-.030,-.004),(.046,.042,.034))])
F=[[(.018,-.030,z),(.074,-.044,z-.004),(.092,-.092,z-.002),(.052,-.140,z)] for z in(-.052,-.012,.030)]+[[(-.020,-.026,-.008),(-.066,-.052,-.016),(-.074,-.096,-.020),(-.046,-.128,-.022)]]
spider('hdL',F,[((f[-1][0]-(.012 if i<3 else -.010),f[-1][1]-.004,f[-1][2]),(.025,.021,.020)) for i,f in enumerate(F)],[((0,-.030,-.010),(.050,.036,.056))])
# ---- skates: a wedge boot with a bumper toe, a stripe, and two rocket bells in the heel
for s,t in((1,'R'),(-1,'L')):
    G('ft'+t);x=s*LX
    body=planes([((0,1,-.16),(x,.176,.02)),((0,-1,0),(x,.080,0)),((1,-.16,-.05),(x+.112,.12,0)),((-1,-.16,-.05),(x-.112,.12,0)),((0,.22,1),(x,.12,.178)),((0,.5,-1),(x,.10,-.262))],.012,.022)
    P('boot',body,WH,(x-.18,.04,-.36),(x+.18,.24,.23),.0092,1700,fld=[(lambda p:np.abs(p[:,1]-.124+.10*(p[:,2]+.05))-.0110,lbl(TL),.009)],ang=7)
    toe=lambda p,x=x:np.maximum(np.maximum((np.sqrt(((p[:,0]-x)/.128)**2+((p[:,2]+.205)/.130)**2+1e-9)-1)*.12,p[:,2]+.196),np.abs(p[:,1]-.118)-.034+.10*np.clip(-p[:,2]-.24,0,1))-.008
    P('toe',toe,MT,(x-.17,.05,-.37),(x+.17,.20,-.16),.0086,900,ang=8)
    P('ring',lambda p,x=x:(np.sqrt((np.hypot(p[:,0]-x,p[:,2])-.088)**2+(p[:,1]-.188)**2+1e-9)-.0155),TL,(x-.13,.15,-.13),(x+.13,.23,.13),.0080,620,ang=9)
    B=[(lambda p,cx=x+q:(lambda r,z:np.maximum(np.maximum(r-(.027+.30*np.clip(z-.185,0,.09)),np.abs(z-.220)-.046),-np.maximum(r-(.016+.31*np.clip(z-.185,0,.09)),.205-z))*.93)(np.hypot(p[:,0]-cx,p[:,1]-.128),p[:,2])-.0025) for q in(-.056,.056)]
    P('noz',mn(*B),GY,(x-.13,.05,.15),(x+.13,.20,.29),.0064,1300,fld=[(lambda p,x=x:np.maximum(np.minimum(np.hypot(p[:,0]-x-.056,p[:,1]-.128),np.hypot(p[:,0]-x+.056,p[:,1]-.128))-(.0205+.30*np.clip(p[:,2]-.185,0,.09)),.195-p[:,2]),lbl(RD,1),.007)],ang=9)
G('wheel')
P('wheel',lambda p:(np.sqrt((p[:,1]/.052)**2+(p[:,2]/.052)**2+(p[:,0]/.040)**4+1e-9)-1)*.040,RD,(-.06,-.07,-.07),(.06,.07,.07),.0072,340,fld=[(lambda p:np.hypot(p[:,1],p[:,2])-.0165+9*(np.abs(p[:,0])<.02),lbl(WH),.007),(lambda p:np.min([np.maximum(np.abs(p[:,1]*np.cos(a)+p[:,2]*np.sin(a))-.0052,.026-np.hypot(p[:,1],p[:,2])) for a in(0,1.571)],0)+9*(np.abs(p[:,0])<.02)*0,lbl(RD,1),.012)],ang=26)
# ---- the wrench. Open jaw forward (-z), ring behind, held at the origin
G('wrench')
ja=np.radians(17);jc=A(0,.012,-.500)
def wr(p):
    x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];bar=np.maximum(np.maximum(np.abs(y)-(.024+.006*np.cos(z*9)),x-.0135),np.maximum(z-.23,-z-.45))
    q=p-jc;a=q[:,2]*np.cos(ja)+q[:,1]*np.sin(ja);b=-q[:,2]*np.sin(ja)+q[:,1]*np.cos(ja)
    jw=np.maximum(np.sqrt((a/1.06)**2+(b/.96)**2)-.108,x-.0225);slot=np.maximum(np.abs(b)-.040,a-.012);slot=np.maximum(slot,-a*0-1)
    rg=np.maximum(np.hypot(y,z-.262)-.066,x-.0205);f=smin(smin(bar,jw,.022),rg,.018);f=-smin(-f,slot,.006);f=-smin(-f,np.hypot(y,z-.262)-.030,.006);return f-.004
P('steel',wr,WH,(-.05,-.14,-.66),(.05,.16,.36),.0070,2600,fld=[(lambda p:np.maximum(np.maximum(np.abs(p[:,1])-.0085,np.abs(p[:,2]+.215)-.150),.012-np.abs(p[:,0])),lbl(TL),.008)],ang=7)
NAME='en';HIM=(MT,GY,WH);SMO={}
exec(open('/home/claude/bl/wtail.py').read().replace('else:V,T=mesh(f,lo,hi,vx,tg)','else:print("[",g_,n,"]",flush=True);V,T=mesh(f,lo,hi,vx,tg)'))
