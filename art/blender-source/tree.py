# ================= THE CATPPLE TREE. Colin's Dec 18 notes: huge, a cat in the middle of the trunk (ears, whiskers, fangs in the bark), giant apples. Built at a tenth of its size =================
src=open('/home/claude/bl/tendril2.py').read();exec(src[:src.index('\nP={}')]);P={}
from scipy.ndimage import map_coordinates
WD,WH,LF,LH,HO,GL,NS,FG,RD,RH,ST,CR=range(0,24,2)
def lab(n,Ln,wl,seed):
    f=np.random.default_rng(seed).normal(size=(n,)*3);k=np.fft.fftfreq(n,Ln/n);K_=np.sqrt(k[:,None,None]**2+k[None,:,None]**2+np.fft.rfftfreq(n,Ln/n)[None,None,:]**2);H_=np.exp(-((K_-1/wl)/(.20/wl))**2)
    for _ in range(45):f=np.fft.irfftn(np.fft.rfftn(f)*H_,s=f.shape,axes=(0,1,2));f=np.tanh(2.2*f/f.std())
    f/=np.abs(f).max();s=n/Ln
    return lambda p:np.clip(map_coordinates(f,np.stack([p[:,0]+3,p[:,1]+3,p[:,2]+3])*s,order=1,mode='wrap')*1.6,-1,1)
rp=lambda pts,r,k=.012,n=5:U(rope(pts,r,n),k)
rng=np.random.default_rng(4)
# ---- trunk: squat and strong, twisting, with a cat's head swelling out of the middle
T=rope([(0,-.04,0),(.012,.20,-.01),(-.008,.45,-.015),(.02,.70,-.02),(.0,.98,-.02)],[.205,.150,.150,.122,.115],5)
roots=[]
for i in range(8):
    a=i/8*2*np.pi+.25+rng.uniform(-.15,.15);r=rng.uniform(.34,.46);b=a+rng.uniform(-.35,.35);c,s=np.cos(a),np.sin(a)
    roots+=rope([(c*.10,.20,s*.10),(c*.19,.075,s*.19),(c*.27,.030,s*.27),(np.cos(b)*r,-.020,np.sin(b)*r)],[.070,.058,.040,.010],4)
br=[]
for a,l,h in((.35,.55,1.28),(1.75,.42,1.34),(2.75,.58,1.24),(3.95,.46,1.36),(5.2,.50,1.30)):
    c,s=np.cos(a),np.sin(a);br+=rope([(c*.02,.80,s*.02),(c*.17,.97,s*.17),(c*.34,1.08,s*.34),(c*l,h,s*l)],[.085,.070,.052,.026],4)
head=U([ell((0,.440,.060),(.212,.178,.150)),ell((-.095,.372,.150),(.082,.066,.070)),ell((.095,.372,.150),(.082,.066,.070))],.05)
muz=U([ell((-.046,.362,.212),(.062,.046,.046)),ell((.046,.362,.212),(.062,.046,.046))],.016)
ears=U([q for s in(-1,1) for q in rope([(s*.120,.545,.045),(s*.165,.640,.055),(s*.195,.745,.050)],[.078,.046,.006],4)],.01)
brow=U([q for s in(-1,1) for q in rope([(s*.175,.545,.120),(s*.105,.520,.190),(s*.030,.478,.222)],[.018,.027,.016],4)],.01)
body=U([*T,*roots,*br],.045)
tw=lambda p:np.sin(np.arctan2(p[:,2],p[:,0])*8+p[:,1]*11+1.6*np.sin(p[:,1]*9))
fz=lambda p:np.clip(1-ell((0,.45,.10),(.24,.24,.20))(p)*-30,0,1)                                  # 0 inside the face
hd=U([head,ears],.030);hd=U([hd,muz,brow],.014)
eye=[lambda p,s=s:ell((0,0,0),(.050,.027,.040))(np.stack([(p[:,0]-s*.082)*np.cos(.32)+s*(p[:,1]-.462)*np.sin(.32),(p[:,1]-.462)*np.cos(.32)-s*(p[:,0]-s*.082)*np.sin(.32),p[:,2]-.198],1)) for s in(-1,1)]
eyes=lambda p:np.minimum(eye[0](p),eye[1](p))
grin=[(-.150,.352,.185),(-.110,.312,.215),(-.055,.302,.242),(0,.322,.252),(.055,.302,.242),(.110,.312,.215),(.150,.352,.185)]
gr=rp(grin,[.006,.017,.021,.015,.021,.017,.006],.004,5)
full=U([lambda p:body(p)+.010*(1+tw(p))*.5,hd],.035)
full=sub(full,eyes,.008);full=sub(full,gr,.008)
inear=lambda p:np.where(p[:,2]>.055,np.min([np.linalg.norm((p-A(s*.158,.632,.095))*A(1,.55,1),axis=1) for s in(-1,1)],axis=0)-.026,.05)
face=lambda p:hd(p)-.012
P['trunk']=[solid(full,A(-.72,-.05,-.72),A(.72,1.42,.72),.0125,9500,WD,paint=[
  (lambda p:np.where(face(p)>0,(.62+tw(p))*-.02+.0,.05),WD+1),(lambda p:np.where(face(p)>.01,(.80-tw(p))*.03,.05),WH),
  (lambda p:np.minimum(brow(p)-.002,np.where(p[:,1]<.40,muz(p)-.001,.05)),WH),(inear,HO),
  (lambda p:np.minimum(eyes(p)-.007,gr(p)-.006),HO)],ang=24,aow=.35,mx=.022,bias=.42)]
P['trunk']+=[solid(ell((0,.408,.252),(.026,.019,.018)),A(-.04,.37,.21),A(.04,.44,.29),.0045,120,NS,ang=20,aow=0,bias=.5)]
cone=lambda a,b,r:U(rope([a,tuple((A(*a)+A(*b))/2+A(0,0,.006)),b],[r,r*.72,.003],3),.003)
for s in(-1,1):
    c=cone((s*.066,.312,.238),(s*.060,.232,.246),.0165);P['trunk']+=[solid(c,A(s*.063,.27,.24)-A(.03,.06,.03),A(s*.063,.27,.24)+A(.03,.06,.03),.0048,90,FG,ang=24,aow=0,bias=.5)]
    for y0,y1,z1 in((.392,.450,.205),(.372,.378,.215),(.352,.305,.200)):
        w=rp([(s*.085,y0,.235),(s*.20,(y0+y1)/2+.022,.250),(s*.33,y1,z1)],[.0095,.0070,.0022],.003,4);P['trunk']+=[solid(w,A(min(s*.07,s*.36),min(y0,y1)-.03,.17),A(max(s*.07,s*.36),max(y0,y1)+.05,.28),.0062,110,WH,ang=26,aow=0,bias=.3)]
P['eyes']=[solid(lambda p:eyes(p)+.004,A(-.15,.40,.14),A(.15,.53,.26),.0055,160,GL,ang=20,aow=0,bias=9)]
# ---- crown: fat clumps of leaves; the two at the front corners rise into ears, and his own pair of curled leaves on top
bl=[((0,1.42,0),(.50,.25,.46))]
for i in range(9):
    a=i/9*2*np.pi+.2;R=.60+.06*(i%2);bl.append(((np.cos(a)*R,1.26+.07*(i%3),np.sin(a)*R),(.27,.19,.26)))
for i in range(5):
    a=i/5*2*np.pi+.7;bl.append(((np.cos(a)*.30,1.58,np.sin(a)*.30),(.27,.19,.26)))
bl.append(((0,1.70,0),(.26,.15,.25)))
def sm2(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
core_=[ell(*b) for b in bl]
big=U(core_,.06);pf=[];n=0
for i in range(74):                                   # puffs spread evenly over the whole crown, so it reads as clumps of leaves from every side
    y=1-2*(i+.5)/74;a=i*2.39996;q=np.sqrt(1-y*y);d=A(np.cos(a)*q,y,np.sin(a)*q);t=.2
    for _ in range(60):t+=float(-big((A(0,1.40,0)+d*t)[None])[0])*.8
    if t<.15:continue
    c=A(0,1.40,0)+d*(t-.045);r=rng.uniform(.115,.165);pf.append(ell(tuple(c),(r*1.12,r*.88,r*1.12)))
ear2=[q for s in(-1,1) for q in rope([(s*.36,1.52,.14),(s*.47,1.76,.15),(s*.55,1.99,.13)],[.200,.130,.010],4)]
cr0=lambda p:sm2(sm2(np.min([f(p) for f in pf],axis=0),big(p),.012),U(ear2,.01)(p),.03)
P['crown']=[solid(cr0,A(-1.1,.95,-1.1),A(1.1,2.05,1.1),.0290,6500,LF,paint=[(lambda p:(.66-(grad(cr0,p,.025)@A(-.38,.90,.22)))*.05,LH),(lambda p:np.where(p[:,2]>.12,np.min([np.linalg.norm((p-A(s*.475,1.79,.262))*A(1,.62,.8),axis=1) for s in(-1,1)],axis=0)-.048,.05),LF+1)],ang=20,aow=.35,sc=.12,mx=.060,bias=.18,e=.022)]
cu=lambda s:rp([(s*.02,1.80,0),(s*.13,1.93,0),(s*.20,2.08,.01),(s*.13,2.24,.02),(s*.03,2.27,.02)],[.052,.050,.040,.026,.004],.006,5)
P['crown']+=[solid(cu(s),A(-.30 if s<0 else -.05,1.74,-.08),A(.05 if s<0 else .30,2.34,.10),.0130,420,LH,ang=26,aow=0,bias=.35) for s in(-1,1)]
# ---- the apple: his crest, made real. Radius .1 = one metre
ap=lambda p:(lambda r,a:np.sqrt(r*r+(p[:,1]*1.06)**2)-(.100+.010*np.cos(a)))(np.hypot(p[:,0],p[:,2]),0)
apl=U([ell((0,.004,0),(.104,.092,.104)),*[ell((np.cos(a)*.026,-.050,np.sin(a)*.026),(.058,.052,.058)) for a in np.arange(5)*2*np.pi/5]],.03)
apl=sub(apl,ell((0,.110,0),(.034,.034,.034)),.03)
aear=U([q for s in(-1,1) for q in rope([(s*.050,.070,.012),(s*.068,.106,.014),(s*.080,.138,.012)],[.036,.022,.003],3)],.004)
apE=U([apl,aear],.012)
fl=lambda x,y:onto(apE,[(x,y,.2)],1)[0]
afc=[[fl(-.040+.010*np.cos(t),.012+.004*np.sin(t)) for t in np.linspace(0,6.28,7)],[fl(.040+.010*np.cos(t),.012+.004*np.sin(t)) for t in np.linspace(0,6.28,7)],[fl(x,y) for x,y in((-.034,-.018),(-.017,-.030),(0,-.016),(.017,-.030),(.034,-.018))]]
P['apple']=[solid(apE,A(-.14,-.13,-.14),A(.14,.16,.14),.0068,900,RD,paint=[(lambda p:np.linalg.norm(p-A(-.055,.052,.062),axis=1)-.026,RH),(lambda p:np.min([np.min(np.linalg.norm(p[:,None]-A(*q)[None,None],axis=2),axis=1) if 0 else np.linalg.norm(p-A(*q),axis=1) for ln in afc for q in smooth(ln,5)],axis=0)-.0068,CR)],ang=20,aow=.2,mx=.014,bias=.42)]
P['apple']+=[solid(rp([(0,.070,0),(.004,.110,0),(.018,.150,0)],[.010,.009,.012],.003,4),A(-.03,.05,-.03),A(.05,.18,.03),.0055,90,ST,ang=22,aow=0)]
f,_=leaf((.010,.120,0),(.105,.165,.02),.034,(0,.3,1));P['apple']+=[solid(lambda p:f(p)-.003,A(-.02,.08,-.06),A(.13,.21,.08),.0055,130,LH,ang=22,aow=0)]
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
