# ================= THE SENTRY, from Colin's Dec 18 pencil sketch: two pyramids nose to tail on a coil spring, matchstick tripod, barrel out of the A-frame =================
exec(open('/home/claude/bl/whead.py').read())
MT,DG,GY,LV,WH,RD,PK,BK,NV,TL=range(5,15)
S=.4
ORG=dict(sbase=(0,0,0),sleg=(0,0,0),stop=(0,0,0),sgun=(0,0,0),spend=(0,0,0))
src=open('/home/claude/bl/tank.py').read();exec(src[src.index('OF=None'):src.index('# ---- jacket')])
lbl=lambda m,k=0:(lambda l:np.full_like(l,m*3+k))
def planes(PL,r=.0,k=.012):
    N_=[(A(*n)/np.linalg.norm(n),A(*q)) for n,q in PL]
    def f(p):
        d=[(p-q)@n for n,q in N_];o=d[0]
        for e in d[1:]:o=-smin(-o,-e,k)
        return o-r
    return f
sq=lambda p:np.maximum(np.abs(p[:,0]),np.abs(p[:,2]))
def frame(h,y,r): return [(h,y,h),(h,y,-h),(-h,y,-h),(-h,y,h)]
ringsq=lambda h,y,r:mn(*[tube([frame(h,y,r)[i],frame(h,y,r)[(i+1)%4]],[r,r],12,.002) for i in range(4)])
slash=lambda ax,cx,cy,w=.0055:(lambda p:np.min([np.maximum(np.abs((p[:,ax]-cx-dx)-.45*(p[:,1]-cy-dy))-w,np.abs(p[:,1]-cy-dy)-hh) for dx,dy,hh in((0,0,.026),(.030,.006,.020))],0))
# ---- base: a tray on an upside-down pyramid. y=0 is the tray's rim, tip at -.33
G('sbase')
HB=.255
low=lambda p:-smin(-(sq(p)-HB*np.clip((p[:,1]+.335)/.335,0,2)**.92)*.70,-(p[:,1]+.004),.010)-.004
well=lambda p:np.maximum(sq(p)-(HB-.036),-(p[:,1]+.036))
base=lambda p:-smin(-low(p),well(p),.006)
P('pyr',base,MT,(-.31,-.37,-.31),(.31,.03,.31),.0098,2600,fld=[(lambda p:np.maximum(slash(0,.070,-.115)(p),p[:,2]+.02),lbl(DG),.008),(lambda p:np.maximum(slash(0,-.09,-.115)(p),-p[:,2]+.02),lbl(DG),.008),(lambda p:p[:,1]+.262,lbl(TL),.010)],ang=9)
P('lip',ringsq(HB,-.006,.0185),WH,(-.31,-.05,-.31),(.31,.04,.31),.0086,1300,ang=10)
for i in range(3):
    a=i*2*np.pi/3+np.pi;c=(np.sin(a)*.135,-.190,np.cos(a)*.135);P('knob%d'%i,E_(c,(.040,.040,.040)),TL,tuple(A(*c)-.06),tuple(A(*c)+.06),.0085,240,ang=13)
# ---- a leg, hung from its hip and pointing down: matchstick with a fat capped foot
G('sleg')
LL=.46
P('stick',tube([(0,0,0),(0,-LL*.5,0),(0,-LL+.05,0)],[.026,.0285,.030],14,.002),GY,(-.06,-.5,-.06),(.06,.05,.06),.0088,420,ang=12)
P('foot',lambda p:np.maximum(np.maximum(np.hypot(p[:,0],p[:,2])-(.040+.17*np.clip(-(p[:,1]+LL-.080),0,.10)),p[:,1]+LL-.085),-(p[:,1]+LL+.018))-.010,RD,(-.10,-.52,-.10),(.10,-.34,.10),.0088,620,fld=[(lambda p:-(p[:,1]+LL-.066),lbl(WH),.010)],ang=11)
# ---- top: open-fronted pyramid tent. y=0 is its bottom edge, apex at .50
G('stop')
HT,AP=.245,.500
slab=lambda p,o:(sq(p)-(HT-o)*np.clip((AP-o*2.1-p[:,1])/(AP),0,1.2))*.90
def tent(p):
    out=-smin(-slab(p,0),p[:,1]-.0,.006);ins=np.maximum(slab(p,.030),-p[:,1]-.2)
    d=-smin(-out,ins,.004)
    # the A cut out of the front
    y=p[:,1];w=.150*np.clip((.345-y)/.345,0,1.5);return -smin(-d,np.maximum(np.maximum((np.abs(p[:,0])-w)*.9,y-.345),p[:,2]+.02),.004)-.003
P('tent',tent,MT,(-.30,-.03,-.30),(.30,.54,.30),.0098,3200,fld=[(lambda p:np.maximum(slash(2,.02,.110)(p),np.abs(p[:,0])*-1+.10),lbl(DG),.008),(lambda p:np.maximum(np.maximum(slab(p,.022)*-1,-9+0*p[:,0]),9*0+slab(p,.012)) if 0 else -(slab(p,.016)+.0)*-1,lbl(TL),.010)],ang=9)
lp=[(-.158,.004,-HT),(-HT,.004,-HT),(-HT,.004,HT),(HT,.004,HT),(HT,.004,-HT),(.158,.004,-HT)]
P('lip',mn(*[tube([lp[i],lp[i+1]],[.0175,.0175],12,.002) for i in range(5)]),WH,(-.29,-.03,-.29),(.29,.04,.29),.0086,1500,ang=10)
P('knob',E_((0,AP+.010,0),(.046,.046,.046)),TL,(-.07,AP-.06,-.07),(.07,AP+.08,.07),.0082,360,ang=11)
# ---- gun: pivots inside the tent, points down -z. Thin barrel, stepped collar, fat muzzle
G('sgun')
cyl=lambda p,a,b,ra,rb:np.maximum(np.hypot(p[:,0],p[:,1])-(ra+(rb-ra)*np.clip((p[:,2]-a)/(b-a),0,1)),np.abs(p[:,2]-(a+b)/2)-abs(b-a)/2)
P('breech',lambda p:np.maximum(np.maximum(np.abs(p[:,0])-.070,np.abs(p[:,1])-.066),np.abs(p[:,2]+.015)-.040)-.012,LV,(-.11,-.11,-.10),(.11,.11,.06),.0092,420,ang=11)
P('barrel',lambda p:cyl(p,-.36,.0,.052,.044)-.003,GY,(-.09,-.09,-.42),(.09,.09,.04),.0088,520,fld=[(lambda p:np.abs(p[:,2]+.215)-.008,lbl(TL),.010)],ang=10)
P('col',lambda p:cyl(p,-.425,-.335,.074,.066)-.006,WH,(-.11,-.11,-.46),(.11,.11,-.30),.0088,420,ang=10)
def muz(p):
    o=cyl(p,-.535,-.418,.094,.090)-.012;return -smin(-o,cyl(p,-.60,-.440,.064,.050),.008)
P('muzzle',muz,TL,(-.14,-.14,-.58),(.14,.14,-.38),.0086,1300,fld=[(lambda p:np.maximum(np.hypot(p[:,0],p[:,1])-.066,p[:,2]+.425),lbl(BK),.008),(lambda p:p[:,2]+.538,lbl(WH),.008)],ang=9)
G('spend');P('beads',mn(E_((0,-.040,0),(.036,.034,.036)),E_((0,-.096,0),(.0235,.0235,.0235))),WH,(-.06,-.14,-.06),(.06,.02,.06),.0070,380,ang=12)
NAME='se';SMOOTH={'*':(.9,1.0)};FINE=1.0;ROUNDS=4;CREASE=.90
exec(open('/home/claude/bl/wsmooth.py').read())
