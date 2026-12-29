# ================= THE WARRIOR CAT, from Colin's class sheet. Sculpted in metres in a bind pose, cut into the player rig's joints =================
exec(open('/home/claude/bl/whead.py').read())
YE,WH,PK,BE,GR,LG,BK,NO,IV,RD,WD=range(5,16)
S=.4
AX=.40;SY=1.46;A1=.33;A2=.30;LX=.16
K=.00197;im=lambda x,y,z=0:(-(x-398)*K,(1025-y)*K,z)
ORG=dict(pel=(0,1.02,0),sp1=(0,1.10,0),chest=(0,1.26,0),head=(0,1.42,0),leaf=(0,1.700,-.010),earR=(.205,1.665,-.010),earL=(-.205,1.665,-.010),upR=(AX,SY,0),loR=(AX,SY-A1,0),hdR=(AX,SY-A1-A2,0),upL=(-AX,SY,0),loL=(-AX,SY-A1,0),hdL=(-AX,SY-A1-A2,0),opL=(-AX,SY-A1-A2,0),thR=(LX,.98,0),thL=(-LX,.98,0),shR=(LX,.52,0),shL=(-LX,.52,0),ftR=(LX,.07,0),ftL=(-LX,.07,0),flapF=(0,.975,-.185),flapB=(0,.975,.185),tails=(0,1.015,-.225),sword=(0,0,0),tass=(0,0,0),lid=(0,1.512,-.17))
for i in range(6):ORG['tail%d'%i]=(0,0,0)
src=open('/home/claude/bl/tank.py').read();exec(src[src.index('OF=None'):src.index('# ---- jacket')])
smax_=lambda a,b,k:-smin(-a,-b,k)
def cone(a,b,r,bend=(0,0,0),tip=.003):
    a,b=A(*a),A(*b);m=(a+b)/2+A(*bend);C=crv([tuple(a),tuple(m),tuple(b)],10);return U(chain([tuple(c) for c in C],list(np.linspace(r,tip,len(C)))),.003)
lbl=lambda m,k=0:(lambda l:np.full_like(l,m*3+k))
# ---- gi top: wide shoulders, tapering hard to the belt
G('chest')
body=sm(.05,E_((0,1.395,.020),(.310,.170,.185)),E_((0,1.170,.003),(.284,.250,.172)),E_((.300,1.455,.010),(.165,.105,.150)),E_((-.300,1.455,.010),(.165,.105,.150)))
gi=lambda p:np.maximum(body(p)-.003*np.sin(p[:,0]*17+1)*np.sin(p[:,1]*13),1.045-p[:,1])
vw=lambda p:np.abs(p[:,0])-np.clip((p[:,1]-1.222)*.92,0,.17)        # the open collar
fr=lambda p:9.*(p[:,2]>-.02)
fold=[[tuple(v) for v in onto(gi,crv(q,8))] for q in([(.030,1.205,-.17),(.120,1.175,-.17),(.200,1.130,-.14)],[(-.030,1.205,-.17),(-.120,1.170,-.17),(-.205,1.115,-.14)],[(.0,1.47,.19),(.0,1.30,.20),(0,1.12,.18)],[(.16,1.10,.15),(.13,1.16,.17),(.12,1.22,.18)],[(-.18,1.10,.14),(-.15,1.17,.16),(-.14,1.23,.18)])]
P('gi',gi,WH,(-.50,1.02,-.26),(.50,1.62,.26),.0125,5200,fld=[(lambda p:vw(p)+fr(p),lambda l:l%3+YE*3,.014),(strokes(fold,.0060),lbl(WH,1),.014)],ang=6)
lp=lambda p:np.maximum(np.maximum(np.abs(vw(p)-.012)-.024,np.where(p[:,1]>1.225,-9,np.abs(p[:,0])-.022)),np.maximum(np.abs(body(p)-.006)-.012,p[:,2]+.01))
P('lapel',lambda p:np.where(p[:,1]>1.215,np.maximum(np.maximum(np.abs(vw(p)-.012)-.024,np.abs(body(p)-.006)-.012),p[:,2]-.06),np.maximum(np.maximum(np.abs(p[:,0])-.024,np.abs(body(p)-.006)-.012),p[:,2]))-.004,PK,(-.24,1.04,-.26),(.24,1.60,.10),.0078,1700,ang=9)
P('tuft',mn(*[cone((dx,1.335,-.172),(dx*2.6,1.300,-.202),.011) for dx in(-.018,0,.018)]),YE,(-.08,1.26,-.24),(.08,1.37,-.14),.0050,300,ang=12)
P('neck',tube([(0,1.36,.0),(0,1.50,-.005)],[.105,.110],8,.004),YE,(-.14,1.32,-.14),(.14,1.55,.14),.0110,260,ang=11)
# the crest on his back: an apple with cat ears
def crest(p):
    x,y=p[:,0],p[:,1]-1.335;r=np.hypot(x/1.10,y);a=np.minimum(np.hypot((np.abs(x)-.040)/1.0,y-.006)-.062,np.hypot(np.abs(x)-.026,y+.040)-.046);e=np.maximum(np.abs(np.abs(x)-.070)-.030+.52*(y-.045),.030-y);return np.minimum(a,e)
P('crest',lambda p:np.maximum(np.maximum(crest(p),np.abs(body(p)-.003)-.008),.02-p[:,2])-.003,RD,(-.15,1.20,.08),(.15,1.46,.26),.0062,1100,fld=[(lambda p:np.minimum(np.hypot(np.abs(p[:,0])-.034,(p[:,1]-1.340)*1.6)-.011,np.abs(np.hypot(np.abs(p[:,0])-.014,p[:,1]-1.318)-.014)-.004+9*(p[:,1]>1.316)),lbl(WH),.006)],ang=10)
P('cleaf',lambda p:np.maximum(np.minimum(np.hypot((p[:,0]-.022-(p[:,1]-1.425)*.5)*1.0,(p[:,1]-1.428)*.75)-.017,np.maximum(np.abs(p[:,0]-.004)-.006,np.abs(p[:,1]-1.410)-.020)),np.abs(body(p)-.004)-.009)-.002,GR,(-.05,1.37,.08),(.09,1.47,.26),.0055,260,ang=11)
P('loop',box((-.246,1.478,.236),(.052,.022,.036),.010),BE,(-.33,1.42,.16),(-.16,1.54,.30),.0072,320,ang=10)
# ---- hips, belt, flaps
G('pel')
hip=sm(.03,E_((0,1.010,.0),(.278,.115,.174)),E_((0,.900,.0),(.250,.115,.165)))
P('hips',hip,WH,(-.32,.76,-.22),(.32,1.14,.22),.0125,1100,ang=8)
bt=lambda p:(np.hypot(p[:,0]/.288,p[:,2]/.184)-1)*.225
P('belt',lambda p:np.maximum(np.abs(bt(p))-.014,np.abs(p[:,1]-1.022-.030*p[:,0])-.052)-.006,BE,(-.36,.94,-.25),(.36,1.10,.25),.0095,1500,fld=[(lambda p:np.abs(p[:,1]-1.022-.030*p[:,0])-.004,lbl(BE,1),.010)],ang=10)
P('knot',sm(.012,E_((0,1.022,-.225),(.056,.050,.034)),E_((-.034,1.046,-.228),(.034,.030,.026)),E_((.034,1.046,-.228),(.034,.030,.026)),E_((0,.985,-.225),(.030,.034,.026))),BE,(-.09,.93,-.28),(.09,1.10,-.17),.0068,520,fld=[(strokes([[(-.010,1.055,-.262),(0,1.020,-.264),(.008,.985,-.258)]],.0045),lbl(BE,1),.008)],ang=10)
G('tails')
P('tails',mn(*[tube([(s*.012,1.010,-.232),(s*.050,.930,-.240),(s*.070,.850,-.236)],[.030,.034,.038],16,.003,(1,1,.30)) if False else (lambda p,s=s:(lambda t,cx:np.maximum(np.maximum(np.abs(p[:,0]-cx)-(.024+.016*t),np.abs(p[:,2]+.236+.006*np.sin(p[:,1]*30))-.0075),np.maximum(.842+s*.010+.25*np.abs(p[:,0]-cx)*0-p[:,1],p[:,1]-1.010))-.003)(np.clip((1.01-p[:,1])/.17,0,1),s*(.018+.062*np.clip((1.01-p[:,1])/.17,0,1)))) for s in(1,-1)]),BE,(-.16,.82,-.27),(.16,1.03,-.20),.0066,700,ang=10)
# the pointed flap: a long wedge of white with pink edges. The back one is Claude's, shorter
def flap(z0,top,pt,hw,bz):
    u=lambda p:np.clip((top-p[:,1])/(top-pt),0,1.05);w=lambda p:hw*(1-u(p));zz=lambda p:z0+bz*np.sin(u(p)*1.9)-np.sign(z0)*.30*p[:,0]**2/.3
    return (lambda p:np.maximum(np.maximum((np.abs(p[:,0])-w(p))*.88,np.abs(p[:,2]-zz(p))-.0085),p[:,1]-top)-.004),(lambda p:.030-(w(p)-np.abs(p[:,0]))*.88)
G('flapF');f,e=flap(-.196,.985,.388,.268,-.030);P('flap',f,WH,(-.30,.36,-.30),(.30,1.01,-.06),.0100,1500,fld=[(lambda p:-e(p),to(PK),.012),(strokes([[(-.105,.690,-.232),(-.085,.700,-.235)],[(-.112,.672,-.232),(-.088,.684,-.235)],[(.120,.735,-.230),(.090,.745,-.232)],[(.060,.560,-.236),(.040,.572,-.237)]],.0045),lbl(PK,1),.010)],ang=8)
G('flapB');f,e2=flap(.196,.985,.520,.250,.030);P('flap',f,WH,(-.30,.48,.06),(.30,1.01,.30),.0100,1300,fld=[(lambda p:-e2(p),to(PK),.012)],ang=8)
# ---- head: an apple, with a cat's face
G('head')
HC=A(0,1.560,0)
def apple(p):
    q=p-HC;y=q[:,1];wd=1+.10*np.clip(y/.17,-1.2,1.2);r_=np.sqrt((q[:,0]/(.238*wd))**2+(y/.196)**2+(q[:,2]/(.205*(1+.06*np.clip(y/.17,-1,1))))**2+1e-9)
    d=(r_-1)*.195;rad=np.hypot(q[:,0],q[:,2]);d=smax_(d,-(np.sqrt(rad**2+((y-.215)*1.0)**2)-.075),.07)                 # the dip at the stem
    return d+.008*np.cos(5*np.arctan2(q[:,2],q[:,0]+1e-9)+.6)*np.clip((np.abs(y)-.04)/.15,0,1)*np.clip(rad/.1,0,1)
muz=[E_((s*.044,1.452,-.176),(.060,.044,.050)) for s in(1,-1)]
hd=sm(.022,apple,*muz,E_((0,1.420,-.160),(.040,.024,.040)))
fq=lambda q:[tuple(v) for v in onto(hd,crv(q,14) if len(q)>2 else q)]
face=[fq([(s*.128,1.590,-.18),(s*.098,1.558,-.19),(s*.058,1.546,-.20),(s*.040,1.545,-.20)]) for s in(1,-1)]
face+=[fq([(-.004,1.575,-.2),(.006,1.560,-.2),(.000,1.545,-.2)])]
mouth=[fq([(0,1.462,-.23),(0,1.448,-.23)]),fq([(0,1.448,-.23),(s_*.022,1.424,-.22),(s_*.055,1.420,-.22),(s_*.088,1.438,-.20)] if 0 else [(0,1.448,-.23),(.022,1.426,-.22),(.055,1.420,-.22),(.090,1.436,-.20)]),fq([(0,1.448,-.23),(-.022,1.426,-.22),(-.055,1.420,-.22),(-.090,1.436,-.20)])]
P('apple',hd,YE,(-.30,1.36,-.27),(.30,1.80,.25),.0098,5200,fld=[(strokes(face,.0068),lbl(BK),.008),(strokes(mouth,.0050),lbl(BK),.007)],ang=6)
ey=[onto(hd,[(s*.070,1.520,-.21)])[0] for s in(1,-1)]
P('eyes',lambda p:np.min([np.maximum(np.sqrt(((p[:,0]-c[0])/.030)**2+((p[:,1]-c[1])/.0140)**2)*.0140-.0140,np.abs(hd(p)-.001)-.005) for c in ey],0),BK,(-.12,1.49,-.25),(.12,1.55,-.12),.0045,420,ang=12)
nc=onto(hd,[(0,1.474,-.24)])[0]             # a soft button of a nose: two round lobes running into a small rounded point
P('nose',sm(.016,E_((nc[0]-.019,nc[1]+.007,nc[2]-.004),(.021,.0165,.018)),E_((nc[0]+.019,nc[1]+.007,nc[2]-.004),(.021,.0165,.018)),E_((nc[0],nc[1]-.010,nc[2]-.004),(.013,.0135,.014))),NO,(-.06,1.42,-.29),(.06,1.52,-.18),.0042,520,fld=[(lambda p:np.sqrt(((p[:,0]+.013)/1.7)**2+(p[:,1]-nc[1]-.014)**2)-.0045+9*(p[:,2]>nc[2]-.012),lbl(IV),.005)],ang=7)
wh=[]
for s in(1,-1):
    for y0,dy,l in((1.470,.024,.150),(1.456,-.018,.165),(1.442,-.060,.150)):a=onto(hd,[(s*.085,y0,-.19)])[0];wh.append(cone(tuple(a),(a[0]+s*l,a[1]+dy-.035,a[2]-.010),.0052,(0,.014,-.012),.0036))
P('whisk',lambda p:np.min([f(p) for f in wh],0),BK,(-.30,1.30,-.27),(.30,1.53,-.10),.0046,620,ang=16)
stem=A(0,1.715,-.010)
pt=[]
for a,l,w,dr in((-90,.190,.034,.115),(-122,.165,.033,.085),(-58,.165,.033,.085),(-168,.170,.046,.045),(-12,.170,.046,.045),(145,.140,.042,.05),(35,.140,.042,.05),(90,.150,.040,.07)):
    a=np.radians(a);d=A(np.cos(a),0,np.sin(a));C=[tuple(v) for v in onto(lambda p:hd(p)-.007,[tuple(stem+d*l*t+A(0,.02-dr*t*t,0)) for t in(.10,.40,.75,1.0)])];pt.append(tube(C,[w*.45,w,w*1.05,w*.62],16,.003))
P('calyx',lambda p:np.maximum(sm(.008,*pt)(p),np.abs(hd(p)-.006)-.014),GR,(-.22,1.50,-.25),(.22,1.80,.22),.0068,1500,ang=8)
G('leaf')
lf=[tube([(s*.004,1.690,-.010),(s*.030,1.752,-.014),(s*.100,1.800,-.020),(s*.158,1.862,-.014),(s*.152,1.930,.000),(s*.095,1.982,.012)],[.017,.017,.022,.025,.018,.003],34,.003) for s in(1,-1)]
P('leaves',mn(*lf),GR,(-.22,1.66,-.07),(.22,2.02,.06),.0066,1300,fld=[(lambda p:np.minimum(lf[0](p),lf[1](p))+.0,lambda l:l,.02),(lambda p:9*(p[:,2]>-.012)+.004*np.sin(p[:,1]*90)-.0015,lbl(LG,0),.010)],ang=9)
for s,t in((1,'R'),(-1,'L')):
    G('ear'+t);C=crv([(s*.192,1.655,-.005),(s*.246,1.700,-.026),(s*.290,1.640,-.050),(s*.306,1.520,-.066)],22);rr=np.interp(np.linspace(0,1,len(C)),[0,.25,.55,1],[.050,.062,.052,.004]);f0=U(chain([tuple(c) for c in C],list(rr)),.004)
    P('ear',lambda p,f0=f0:f0(np.stack([p[:,0],p[:,1],(p[:,2]+.018)*2.1-.018],1))*.62,YE,(min(s*.14,s*.36),1.42,-.11),(max(s*.14,s*.36),1.78,.07),.0068,1000,fld=[(lambda p,C=np.array(C):np.min(np.linalg.norm((p[:,None,:]-C[None,3:-3])*A(1,1,0),axis=2),1)-.024+9*(p[:,2]>-.03),lbl(YE,1),.010)],ang=8)
# ---- arms: torn sleeve, huge soft upper arm, long taper to the claws
def zig(p,cx,n,amp,ph=0):return amp*np.abs(((np.arctan2(p[:,2],p[:,0]-cx)/(2*np.pi)*n+ph)%1)-.5)*2
def arm(s,t):
    x=s*AX;G('up'+t)
    del_=E_((x+s*.025,SY-.020,0),(.158,.130,.150));bi=E_((x+s*.030,SY-.175,0),(.158,.185,.148));el=E_((x+s*.004,SY-A1,0),(.108,.105,.104));up=sm(.035,del_,bi,el)
    sl=lambda p:np.maximum(np.maximum(sm(.03,del_,bi)(p)-.016,-(sm(.03,del_,bi)(p)+.004)),(SY-.085-.055*zig(p,x,9,1.0,.2)-s*(p[:,0]-x)*.35)-p[:,1])
    P('arm',up,YE,(x-.24,SY-.50,-.20),(x+.24,SY+.14,.20),.0115,2400,fld=[(strokes([[tuple(v) for v in onto(up,crv(q,6))] for q in([(x-s*.06,SY-.30,-.12),(x-s*.09,SY-.27,-.10),(x-s*.105,SY-.22,-.08)],[(x-s*.03,SY-.31,-.12),(x-s*.045,SY-.28,-.13),(x-s*.05,SY-.24,-.13)])],.0060),lbl(YE,1),.014)],ang=7)
    P('sleeve',sl,WH,(x-.25,SY-.26,-.22),(x+.25,SY+.17,.22),.0098,2400,ang=8)
    tf=[]
    for a,h_,l_,w_ in((-2.0,-.175,.085,.044),(-1.1,-.205,.060,.036),(1.2,-.190,.080,.042),(2.2,-.215,.060,.036),(3.05,-.200,.070,.040),(-2.75,-.225,.050,.032)):
        q=onto(up,[(x+s*np.cos(a)*.16,SY+h_,np.sin(a)*.15)])[0];n=grad(up,q[None],.004)[0];tf.append(cone(tuple(q-n*.022-A(0,.03,0)),tuple(q+n*l_*.62+A(0,l_*.75,0)),w_,(0,-.006,0)))
    q=onto(up,[(x+s*.2,SY-.215,.01)])[0];tf+=[cone(tuple(q-A(s*.035,.02,0)),tuple(q+A(s*.085,.075,0)),.050),cone(tuple(q-A(s*.035,.07,-.01)),tuple(q+A(s*.055,-.005,.02)),.040)]
    P('tufts',lambda p:np.min([f(p) for f in tf],0),YE,(x-.27,SY-.33,-.25),(x+.31,SY-.02,.25),.0078,1500,ang=9)
    G('lo'+t);y1=SY-A1;fo=sm(.030,E_((x+s*.004,y1,0),(.108,.105,.104)),tube([(x+s*.004,y1-.02,0),(x+s*.034,y1-.13,.012),(x+s*.022,y1-.23,.006),(x,y1-.315,0)],[.102,.092,.066,.052],22,.006))
    P('fore',fo,YE,(x-.16,y1-.38,-.15),(x+.16,y1+.13,.15),.0100,1700,ang=7)
    q=onto(fo,[(x+s*.13,y1-.01,.04)])[0];P('etuft',mn(cone(tuple(q-A(s*.02,0,.01)),tuple(q+A(s*.055,.050,.035)),.030),cone(tuple(q-A(s*.02,.04,.01)),tuple(q+A(s*.040,-.010,.045)),.026)),YE,(x-.24,y1-.10,-.02),(x+.24,y1+.13,.18),.0078,360,ang=10)
arm(1,'R');arm(-1,'L')
# ---- paws. Right closes round a grip; left has a closed and an open one. Claws are long hooks
def paw(t,F,palm,n):
    G(n);o=OF;P('paw',sm(.014,*[E_(tuple(o+A(*c)),r) for c,r in palm],tube([tuple(o+A(0,.03,0)),tuple(o+A(0,-.03,0))],[.054,.056],6,.004),*[tube([tuple(o+A(*q)) for q in f],R_,16,.004) for f,R_,_ in F]),YE,tuple(o-A(.17,.22,.17)),tuple(o+A(.17,.08,.17)),.0078,1700,ang=9)
    P('claws',mn(*[tube([tuple(o+A(*q)) for q in c],[.0175,.0145,.0025],14,.002) for _,_,c in F]),IV,tuple(o-A(.19,.33,.19)),tuple(o+A(.19,.08,.19)),.0062,800,ang=9)
paw('R',[([(.050,y,.020),(.066,y-.004,-.036),(.018,y-.006,-.074)],[.030,.029,.026],[(.012,y-.006,-.074),(-.034,y-.006,-.066),(-.066,y-.012,-.020)]) for y in(-.028,-.082)]+[([(.0,-.004,.052),(-.044,.0,.036),(-.066,-.004,.0)],[.028,.026,.022],[(-.066,-.004,.002),(-.064,-.006,-.034),(-.040,-.010,-.066)])],[((.022,-.052,.034),(.056,.066,.046))],'hdR')
paw('L',[([(.026,-.080,z),(.072,-.058,z-.004),(.078,-.006,z-.008)],[.030,.029,.026],[(.078,-.010,z-.008),(.066,.034,z-.010),(.026,.060,z-.010)]) for z in(-.036,.030)]+[([(-.034,-.070,.010),(-.070,-.034,-.004),(-.070,.004,-.012)],[.028,.026,.022],[(-.070,.0,-.012),(-.058,.036,-.022),(-.028,.054,-.026)])],[((0,-.076,.0),(.060,.046,.062))],'hdL')
paw('L',[([(x,-.075,-.004),(x*1.25,-.125,.004),(x*1.2,-.160,.022)],[.030,.028,.023],[(x*1.2,-.155,.020),(x*1.05,-.225,.036),(x*.55,-.285,.092)]) for x in(-.040,.012)]+[([(.040,-.040,.0),(.078,-.080,.008),(.086,-.112,.024)],[.027,.025,.020],[(.086,-.108,.022),(.078,-.150,.040),(.048,-.180,.075)])],[((0,-.062,.0),(.062,.062,.042))],'opL')
# ---- legs: shredded shorts, thick thighs, a long taper into pointed curling feet
for s,t in((1,'R'),(-1,'L')):
    x=s*LX;G('th'+t)
    th=sm(.03,E_((x+s*.020,.800,0),(.125,.190,.130)),E_((x+s*.030,.640,-.004),(.105,.150,.110)),E_((x,.520,0),(.070,.075,.072)))
    P('thigh',th,YE,(x-.17,.42,-.17),(x+.18,1.00,.17),.0110,1700,ang=7)
    P('short',lambda p,x=x,s=s,th=th:np.maximum(np.maximum(th(p)-.022,-(th(p)-.002)),(.700+.085*zig(p,x+s*.02,7,1.0,.1)-.04)-p[:,1]),WH,(x-.19,.60,-.19),(x+.20,1.02,.19),.0105,1900,ang=8)
    tf=[]
    for k in range(9):a=k/9*2*np.pi;q=onto(th,[(x+s*.03+np.cos(a)*.12,.668-.018*(k%2),np.sin(a)*.12)])[0];n=grad(th,q[None],.004)[0];tf.append(cone(tuple(q-n*.014+A(0,.02,0)),tuple(q+n*.030-A(0,.055+.02*(k%2),0)),.026))
    P('tufts',lambda p,tf=tf:np.min([f(p) for f in tf],0),YE,(x-.20,.55,-.19),(x+.22,.74,.19),.0080,1000,ang=9)
    G('sh'+t);P('shin',sm(.02,E_((x,.520,0),(.070,.075,.072)),tube([(x,.52,0),(x+s*.034,.40,.020),(x+s*.026,.24,.016),(x,.09,0)],[.068,.074,.046,.030],24,.006)),YE,(x-.11,.02,-.11),(x+.13,.62,.11),.0095,1300,ang=8)
    G('ft'+t);P('foot',tube([(x,.120,.004),(x,.070,.0),(x,.040,-.050),(x+s*.006,.026,-.130),(x+s*.012,.030,-.205),(x+s*.016,.062,-.255)],[.031,.035,.040,.033,.019,.004],30,.006),YE,(x-.08,-.01,-.29),(x+.10,.16,.06),.0076,900,ang=8)
# ---- tail (Claude's): six pieces so it can swing
Rt=[.034,.036,.038,.042,.046,.040,.005]
for i in range(6):
    G('tail%d'%i);P('t',tube([(0,0,0),(0,0,.060),(0,0,.125)],[Rt[i],(Rt[i]+Rt[i+1])/2,Rt[i+1]],10,.003),YE,(-.07,-.07,-.06),(.07,.07,.18),.0082,220,fld=[(lambda p:.02-p[:,2]*0-(.03 if i==5 else 0),lbl(YE,0),.05)] if 0 else None,ang=9)
# ---- TRAINING SWORD (Claude's design): applewood, a cloth-wrapped grip, and a slice of apple for a guard. Blade runs along -z, edge down
G('sword')
bend_=lambda z:.075*np.clip((-z-.15)/.80,0,1.1)**2
def blade(p):
    z=p[:,2];t=np.clip((-z-.15)/.80,0,1);y=p[:,1]-bend_(z);hh=.036-.007*t;top=np.maximum(np.abs(y)-hh,np.abs(p[:,0])-(.0155-.0065*np.clip(-y/hh,-1,1)));d=np.maximum(top,np.maximum(z+.14,-z-.94+.55*np.maximum(0,y+hh)))
    for zn,yn in((-.42,-1),(-.63,-1),(-.71,1)):d=np.maximum(d,-(np.hypot(z-zn,(y-yn*hh*1.05)*1.2)-.012))
    return d-.004
P('blade',blade,WD,(-.05,-.07,-1.0),(.05,.17,-.12),.0062,2200,fld=[(lambda p:np.abs(np.sin((p[:,1]-bend_(p[:,2]))*150+2.2*np.sin(p[:,2]*9)+1.2*np.sin(p[:,2]*23)))*.012-.0030,lbl(WD,1),.009)],ang=8)
P('grip',lambda p:np.maximum(np.hypot(p[:,0]/.82,p[:,1])-.0275-.0022*np.cos((p[:,2]*60)+2*np.arctan2(p[:,1],p[:,0])),np.abs(p[:,2])-.135)-.002,WH,(-.05,-.05,-.16),(.05,.05,.16),.0060,900,fld=[(lambda p:np.abs(((p[:,2]*9+np.arctan2(p[:,1],p[:,0])/(2*np.pi))%1)-.5)*.10-.012,to(PK),.009)],ang=9)
P('pommel',E_((0,0,.145),(.031,.034,.022)),WD,(-.05,-.05,.11),(.05,.05,.18),.0062,220,ang=10)
def slic(p):x,y=np.abs(p[:,0]),p[:,1];return np.minimum(np.hypot(x-.030,y-.012)-.052,np.hypot(x-.018,y+.028)-.042)
P('guard',lambda p:np.maximum(slic(p),np.abs(p[:,2]+.146)-.0125)-.003,RD,(-.11,-.10,-.18),(.11,.10,-.11),.0062,1100,fld=[(lambda p:slic(p)+.013,lbl(IV),.007),(lambda p:np.hypot(p[:,0],p[:,1]+.002)-.016-.010*np.cos(5*np.arctan2(p[:,0],p[:,1]+.002)),lbl(WD,0),.006)],ang=10)
G('tass')
P('tass',mn(*[lambda p,s=s:np.maximum(np.maximum(np.abs(p[:,0]-s*(.004+.10*np.clip(-p[:,1],0,.3)))-(.008+.05*np.clip(-p[:,1],0,.3)),np.abs(p[:,2]-.004*np.sin(p[:,1]*40+s))-.0045),np.maximum(p[:,1],-p[:,1]-.150-.03*s))-.002 for s in(1,-1)]),PK,(-.06,-.21,-.03),(.06,.02,.03),.0056,420,ang=10)
G('chest')if False else None
NAME='ct';HIM=(YE,WH,GR);SMO={}
exec(open('/home/claude/bl/wtail.py').read().replace('else:V,T=mesh(f,lo,hi,vx,tg)','else:print("[",g_,n,"]",flush=True);V,T=mesh(f,lo,hi,vx,tg)'))
