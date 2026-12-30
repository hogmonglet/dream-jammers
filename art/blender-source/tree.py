# ================= THE CATPPLE TREE. Colin's Dec 18 notes: huge, a cat in the middle of the trunk (ears, whiskers, fangs in the bark), giant apples. Built at a tenth of its size =================
src=open('/home/claude/bl/tendril2.py').read();exec(src[:src.index('\nP={}')]);P={}
from scipy.ndimage import map_coordinates
WD,WH,LF,LH,HO,GL,NS,FG,RD,RH,ST,CR,LV=range(0,26,2)
def lab(n,Ln,wl,seed):
    f=np.random.default_rng(seed).normal(size=(n,)*3);k=np.fft.fftfreq(n,Ln/n);K_=np.sqrt(k[:,None,None]**2+k[None,:,None]**2+np.fft.rfftfreq(n,Ln/n)[None,None,:]**2);H_=np.exp(-((K_-1/wl)/(.20/wl))**2)
    for _ in range(45):f=np.fft.irfftn(np.fft.rfftn(f)*H_,s=f.shape,axes=(0,1,2));f=np.tanh(2.2*f/f.std())
    f/=np.abs(f).max();s=n/Ln
    return lambda p:np.clip(map_coordinates(f,np.stack([p[:,0]+3,p[:,1]+3,p[:,2]+3])*s,order=1,mode='wrap')*1.6,-1,1)
rp=lambda pts,r,k=.012,n=5:U(rope(pts,r,n),k)
rng=np.random.default_rng(4)
# ---- second version, off Colin's own sketch: a short fat trunk that is mostly cheeks, legs with paws for roots, a wide low cloud for a crown
column=rope([(0,.02,0),(0,.20,-.01),(0,.38,-.01),(0,.60,-.01)],[.150,.158,.150,.150],5)
legs=[];paws=[];claw=[]
for a,l in((1.02,.245),(2.12,.245),(-.18,.215),(3.32,.215),(4.20,.22),(5.22,.22)):          # two in front, one each side, two behind
    c,s_=np.cos(a),np.sin(a);t=A(-s_,0,c)
    legs+=rope([(c*.085,.235,s_*.085),(c*.150,.135,s_*.150),(c*(l-.03),.052,s_*(l-.03))],[.082,.070,.056],4)
    paws+=[ell((c*(l+.012),.034,s_*(l+.012)),(.066,.044,.066))]
    for k in(-1,0,1):
        e=A(c,0,s_)*(l+.055)+t*k*.036;paws.append(ell((e[0],.026,e[2]),(.026,.026,.026)))
        b=e+A(c,0,s_)*.016;tp=b+A(c,0,s_)*.040;claw.append(((b[0],.026,b[2]),(tp[0],.006,tp[2])))
cheek=[ell((s*.118,.262,.108),(.142,.112,.124)) for s in(-1,1)]
chin=ell((0,.196,.150),(.062,.044,.060))
ears=[q for s in(-1,1) for q in rope([(s*.105,.455,.020),(s*.168,.510,.024),(s*.232,.585,.020)],[.074,.050,.007],4)]
earF=lambda p:np.maximum(U(ears,.004)(p),np.abs(p[:,2]-.022)-.036)
body=U([U([*column,*legs],.045),U(paws,.012)],.022)
hd=U([*cheek,chin],.012)
full=U([body,hd],.020);full=U([full,earF],.024)
def onF(x,y,f=None):return onto(f or full,[(x,y,.4)],1)[0]
W=lambda pts,r:[(tuple(q),r) for q in smooth([onF(x,y) for x,y in pts],7)]
ln=[]                                                                    # drawn lines, like the pencil: the muzzle, two sleepy eyes, short brows, a few strokes of grain
for s in(-1,1):
    ln+=W([(0,.292),(s*.004,.262),(s*.020,.232),(s*.055,.196),(s*.100,.172),(s*.150,.172)],.0085)
    ln+=W([(s*.034,.408),(s*.060,.400),(s*.088,.404),(s*.112,.418)],.0080)
    ln+=W([(s*.028,.452),(s*.060,.470),(s*.098,.482)],.0125)
for x,y0,y1 in((-.02,.525,.60),(.045,.505,.60)):ln+=W([(x,y0),(x+.006,(y0+y1)/2),(x,y1)],.0060)
LP=np.array([q for q,_ in ln]);LR=np.array([r for _,r in ln])
draw=lambda p:np.min(np.stack([np.linalg.norm(p-q,axis=1)-r for q,r in zip(LP,LR)]),axis=0)
inear=lambda p:np.where(p[:,2]>.03,np.min([np.linalg.norm((p-A(s*.172,.520,.06))*A(1,.75,.6),axis=1) for s in(-1,1)],axis=0)-.026,.05)
P['trunk']=[solid(full,A(-.42,-.03,-.42),A(.42,.64,.42),.0100,9000,WD,paint=[(lambda p:np.maximum(hd(p)-.004,-(grad(full,p,.02)@A(-.25,.90,.36))*.05+.034),WH),(inear,NS),(draw,HO)],ang=17,aow=.12,mx=.016,bias=.42,e=.02)]
P['trunk']+=[solid(U([ell((0,.312,.232),(.030,.017,.020)),ell((0,.298,.232),(.015,.016,.018))],.012),A(-.05,.26,.19),A(.05,.35,.27),.0045,200,NS,ang=17,aow=0,bias=.5)]
cone=lambda a,b,r:U(rope([a,tuple((A(*a)+A(*b))/2),b],[r,r*.72,.004],3),.003)
for a,b in claw:
    c=cone(a,b,.0115);P['trunk']+=[solid(c,np.minimum(A(*a),A(*b))-.018,np.maximum(A(*a),A(*b))+.018,.0050,44,FG,ang=26,aow=0,bias=.5)]
for s in(-1,1):
    f0=onF(s*.128,.180);c=cone((f0[0],.186,f0[2]-.012),(f0[0]+s*.004,.112,f0[2]+.006),.0215);P['trunk']+=[solid(c,A(f0[0]-.035,.10,f0[2]-.05),A(f0[0]+.035,.215,f0[2]+.04),.0052,110,FG,ang=22,aow=0,bias=.5)]
    for y0,y1,l in((.305,.345,.150),(.268,.268,.165),(.231,.192,.150)):
        a=onF(s*.200,y0);w=rp([(a[0]-s*.02,y0,a[2]-.005),(a[0]+s*l*.5,(y0+y1)/2+.004,a[2]+.012),(a[0]+s*l,y1,a[2]+.004)],[.0105,.0095,.0050],.003,4)
        P['trunk']+=[solid(w,A(min(a[0]-s*.03,a[0]+s*(l+.02)),min(y0,y1)-.02,a[2]-.03),A(max(a[0]-s*.03,a[0]+s*(l+.02)),max(y0,y1)+.03,a[2]+.04),.0060,90,HO,ang=26,aow=0,bias=.4)]
# the eyes sit over the sleepy lines and open upward from them; pupils are loose so he can glance about
EY=[A(*onF(s*.074,.414)) for s in(-1,1)]
P['eyes']=[solid(ell(tuple(e+A(0,.004,-.006)),(.046,.041,.020)),e-.06,e+.06,.0060,190,GL,ang=16,aow=0,bias=9) for e in EY]
P['pupil']=[solid(ell(tuple(e+A(-np.sign(e[0])*.006,.002,.0105)),(.0115,.029,.0075)),e-.05,e+.05,.0042,90,HO,ang=20,aow=0,bias=9) for e in EY]
# ---- the crown: a wide low cloud with clean seams, ears, his curled pair on top, and loose leaves
bl=[((0,.72,0),(.56,.22,.54))]
for i in range(11):
    a=i/11*2*np.pi+.14;R=.63+.045*(i%2);bl.append(((np.cos(a)*R,.625+.045*((i*2)%3),np.sin(a)*R),(.225,.135,.215)))
for i in range(7):
    a=i/7*2*np.pi+.45;bl.append(((np.cos(a)*.42,.79,np.sin(a)*.42),(.250,.165,.240)))
for i in range(3):
    a=i/3*2*np.pi+.5;bl.append(((np.cos(a)*.17,.90,np.sin(a)*.17),(.235,.150,.225)))
cl=U([ell(*b) for b in bl],.007)
flat=lambda p:np.maximum(cl(p),(.545+.02*np.sin(p[:,0]*13)*np.sin(p[:,2]*12)-p[:,1])*.9)
ear2=U([q for s in(-1,1) for q in rope([(s*.33,.86,.13),(s*.42,1.06,.14),(s*.505,1.26,.12)],[.190,.122,.012],5)],.01)
crn=U([flat,ear2],.012)
P['crown']=[solid(crn,A(-.98,.46,-.98),A(.98,1.32,.98),.0200,9500,LF,paint=[(lambda p:(.60-(grad(crn,p,.022)@A(-.36,.90,.26)))*.05,LH),(lambda p:np.where(p[:,2]>.12,np.min([np.linalg.norm((p-A(s*.428,1.075,.258))*A(1,.62,.8),axis=1) for s in(-1,1)],axis=0)-.046,.05),LF+1)],ang=13,aow=.10,sc=.12,mx=.034,bias=.20,e=.022)]
cu=lambda s:rp([(s*.02,.98,0),(s*.13,1.10,0),(s*.20,1.25,.01),(s*.13,1.41,.02),(s*.03,1.44,.02)],[.052,.050,.040,.026,.004],.006,6)
P['crown']+=[solid(cu(s),A(-.30 if s<0 else -.05,.92,-.08),A(.05 if s<0 else .30,1.52,.10),.0110,700,LH,ang=16,aow=0,bias=.35) for s in(-1,1)]
def leafy(c,u,n,L_,w,col):
    f,_=leaf(tuple(c-u*L_/2),tuple(c+u*L_/2),w,tuple(n),.18);P['crown'].append(solid(lambda p:f(p)-.0050,c-L_*.75,c+L_*.75,.0085,70,col,ang=22,aow=0,bias=.45))
for i in range(30):                                                       # scattered on top, like the sketch
    y=.10+.86*rng.random();a=i*2.39996+rng.uniform(-.2,.2);d=A(np.cos(a)*np.sqrt(1-y*y),y*.55,np.sin(a)*np.sqrt(1-y*y));t=.15
    for _ in range(80):t+=float(-crn((A(0,.70,0)+d*t)[None])[0])*.7
    c=A(0,.70,0)+d*t;n=grad(crn,c[None],.02)[0];n/=np.linalg.norm(n)+1e-9;r=rng.normal(size=3);u=r-n*(r@n);u/=np.linalg.norm(u);leafy(c+n*.012,u,n,rng.uniform(.095,.130),.030,LV)
for i in range(20):                                                       # and hanging off the rim in twos and threes
    a=i/20*2*np.pi+rng.uniform(-.12,.12);R=rng.uniform(.56,.80);c=A(np.cos(a)*R,.515,np.sin(a)*R);u=A(rng.uniform(-.35,.35),-1,rng.uniform(-.35,.35));u/=np.linalg.norm(u);leafy(c,u,A(np.cos(a),.1,np.sin(a)),rng.uniform(.10,.13),.027,LF)
# ---- the apple: squat, two shoulders, a lumpy bottom, a jagged leaf cap and a fat stem. Still has his crest's ears and face. Radius .1 = one metre
apl=U([ell((0,-.002,0),(.100,.080,.100)),*[ell((np.cos(a)*.040,.012,np.sin(a)*.040),(.072,.072,.072)) for a in np.arange(5)*2*np.pi/5+.31],*[ell((np.cos(a)*.040,-.044,np.sin(a)*.040),(.050,.046,.050)) for a in np.arange(5)*2*np.pi/5+.31]],.016)
apl=sub(apl,ell((0,.098,0),(.036,.030,.036)),.022)
aear=U([q for s in(-1,1) for q in rope([(s*.056,.062,.010),(s*.074,.094,.012),(s*.088,.126,.010)],[.036,.023,.004],3)],.004)
apE=U([apl,aear],.012)
fl=lambda x,y:onto(apE,[(x,y,.2)],1)[0]
afc=[[fl(s*.040+.0085*np.cos(t),.014+.0085*np.sin(t)) for t in np.linspace(0,6.28,8)] for s in(-1,1)]+[[fl(x,y) for x,y in((-.036,-.018),(-.018,-.031),(0,-.016),(.018,-.031),(.036,-.018))]]
AF=np.array([q for l in afc for q in smooth(l,5)]);EC=[A(*fl(k*.040,.014)) for k in(-1,1)];adr=lambda p:np.minimum(np.min(np.stack([np.linalg.norm(p-q,axis=1) for q in AF]),axis=0)-.0062,np.min(np.stack([np.linalg.norm(p-q,axis=1) for q in EC]),axis=0)-.0145)
P['apple']=[solid(apE,A(-.14,-.12,-.14),A(.14,.15,.14),.0062,1500,RD,paint=[(lambda p:np.linalg.norm((p-A(-.066,.046,.058))*A(1,.8,1),axis=1)-.020,RH),(adr,CR)],ang=14,aow=.10,mx=.011,bias=.44)]
P['apple']+=[solid(rp([(0,.060,0),(.002,.095,0),(.012,.128,0)],[.016,.0145,.019],.003,4),A(-.03,.04,-.03),A(.05,.155,.03),.0055,120,ST,ang=20,aow=0)]
cap=[]
for i in range(6):
    a=i/6*2*np.pi+.26;f,_=leaf((np.cos(a)*.004,.079,np.sin(a)*.004),(np.cos(a)*.066,.076,np.sin(a)*.066),.021,(0,1,0),.30);cap.append(f)
P['apple']+=[solid(lambda p:np.min([f(p) for f in cap],axis=0)-.0040,A(-.08,.05,-.08),A(.08,.11,.08),.0056,320,LF,ang=20,aow=0,bias=.45)]
# ---- what is left of it: a wedge, red outside, cream inside, a seed or two (the pieces on the ground in the sketch)
wp=lambda p:np.maximum(np.maximum(apl(p),-(p[:,2]*.94+p[:,0]*.34)),-(p[:,2]*.94-p[:,0]*.34))
sdf=lambda p:np.minimum(np.linalg.norm((p-A(.026,-.004,.010))*A(1.5,.8,1),axis=1),np.linalg.norm((p-A(-.024,.014,.010))*A(1.5,.8,1),axis=1))-.0150
P['wedge']=[solid(lambda p:wp(p)-.003,A(-.13,-.12,-.03),A(.13,.12,.13),.0068,420,CR,paint=[(lambda p:-(apl(p)+.0085),RD),(lambda p:np.where(p[:,2]<.06,sdf(p),.05),HO)],ang=17,aow=0,mx=.014,bias=.45)]
# ---- a sprout: seed split open, one curling vine, two leaves. Height 1 = one metre, built at a tenth
sp=rp([(0,-.01,0),(.012,.03,.004),(-.010,.065,.010),(.014,.098,.004),(.034,.112,-.006),(.040,.096,-.012),(.028,.090,-.012)],[.012,.010,.009,.007,.006,.005,.003],.003,5)
P['sprout']=[solid(sp,A(-.04,-.02,-.04),A(.07,.13,.04),.0050,240,LF,ang=26,aow=0,bias=.35)]
for a,b in(((-.004,.050,.008),(-.075,.082,.030)),((.006,.075,.006),(.030,.105,.075))):
    f,_=leaf(a,b,.026,(0,1,.2));P['sprout']+=[solid(lambda p,f=f:f(p)-.0028,A(-.10,.02,-.03),A(.06,.14,.10),.0050,110,LH,ang=24,aow=0,bias=.35)]
OUT={k:(np.concatenate([a for a,_ in v]),np.concatenate([b for _,b in v])) for k,v in P.items()}
pickle.dump(OUT,open('tr.pkl','wb'));Q=14000;J={'q':Q,'m':{}}
for k,(t,l) in OUT.items():
    l=(l//2)*3+l%2   # three shades per colour, like the rest of his models
    assert np.abs(t).max()*Q<32700,(k,np.abs(t).max());J['m'][k]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('tr.json','w'));print({k:len(v[0]) for k,v in OUT.items()})
