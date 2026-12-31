# ================= THE CATPPLE TREE. Colin's Dec 18 notes: huge, a cat in the middle of the trunk (ears, whiskers, fangs in the bark), giant apples. Built at a tenth of its size =================
src=open('/home/claude/bl/tendril2.py').read();exec(src[:src.index('\nP={}')]);P={}
from scipy.ndimage import map_coordinates
WD,WH,LF,LH,HO,GL,NS,FG,RD,RH,ST,CR,LV,TH=range(0,28,2)
def lab(n,Ln,wl,seed):
    f=np.random.default_rng(seed).normal(size=(n,)*3);k=np.fft.fftfreq(n,Ln/n);K_=np.sqrt(k[:,None,None]**2+k[None,:,None]**2+np.fft.rfftfreq(n,Ln/n)[None,None,:]**2);H_=np.exp(-((K_-1/wl)/(.20/wl))**2)
    for _ in range(45):f=np.fft.irfftn(np.fft.rfftn(f)*H_,s=f.shape,axes=(0,1,2));f=np.tanh(2.2*f/f.std())
    f/=np.abs(f).max();s=n/Ln
    return lambda p:np.clip(map_coordinates(f,np.stack([p[:,0]+3,p[:,1]+3,p[:,2]+3])*s,order=1,mode='wrap')*1.6,-1,1)
rp=lambda pts,r,k=.012,n=5:U(rope(pts,r,n),k)
rng=np.random.default_rng(4)
import os
# expressions: brow = five (x,y,z) points + widths, eye = half width/height/tilt (outer corner up), lid = (edge height, slope outward, curve), mouth = y at centre/mid/corner
B0=dict(brow=[(.026,.492,.222),(.080,.512,.216),(.140,.522,.160),(.164,.604,.090),(.128,.720,.042)],bw=[.019,.031,.033,.025,.010],ew=.0440,eh=.0245,et=.07,ey=.460,lid=(.0095,-.10,2.7),mouth=(.324,.321,.323,.322),pupil=0)
FACES=dict(bored=B0,
 watch=dict(B0,brow=[(.026,.508,.220),(.082,.536,.212),(.142,.540,.158),(.166,.610,.090),(.128,.720,.042)],bw=[.018,.026,.029,.024,.010],ew=.0470,eh=.0350,et=.10,lid=(.0290,.06,6.5)),
 wise=dict(B0,brow=[(.024,.524,.216),(.076,.556,.206),(.134,.550,.162),(.172,.518,.112),(.184,.478,.092)],bw=[.018,.026,.028,.022,.008],ew=.0460,eh=.0330,et=-.04,lid=(.0255,-.10,6.0),mouth=(.316,.318,.326,.340)),
 proud=dict(B0,brow=[(.024,.492,.226),(.076,.522,.216),(.136,.556,.160),(.172,.634,.090),(.140,.740,.042)],bw=[.022,.029,.029,.024,.010],ew=.0480,eh=.0310,et=.30,lid=(.0235,.24,5.0),mouth=(.327,.324,.320,.312)))
FACES['pupil']=dict(FACES['watch'],pupil=1)
FC=FACES[os.environ.get('FACE','bored')];LID=lambda q,s:FC['lid'][0]+s*q[:,0]*FC['lid'][1]-q[:,0]**2*FC['lid'][2]
# ---- third version: the first one's carved face and twisting bark, on the second one's low crown and paws. No ears on the trunk, no round cheeks (Colin: "a giant bum tree")
UPY=.055                                                                  # how far the first face moves up
up_=lambda q:[(x,y+UPY,z) for x,y,z in q]
T=rope([(0,-.03,0),(.014,.18,-.010),(-.010,.42,-.018),(.016,.62,-.020),(.0,.84,-.02)],[.170,.150,.152,.132,.120],6)
br=[]
for a,l,h in((.55,.50,.90),(1.95,.40,.96),(2.75,.52,.88),(4.05,.44,.94),(5.25,.48,.90)):
    c,s_=np.cos(a),np.sin(a);br+=rope([(c*.03,.60,s_*.03),(c*.115,.715,s_*.115),(c*.26,.80,s_*.26),(c*l,h,s_*l)],[.088,.072,.054,.028],5)
# roots that end in paws: each leg leaves the trunk as a buttress, twists, and splits into three knuckled toes that taper to a thorn
legs=[];toes=[];thorn=[];AX_=[]
for n,(a,l,tw_) in enumerate(((1.05,.27,.16),(2.10,.27,-.16),(-.12,.25,-.2),(3.26,.25,.2),(4.22,.25,.15),(5.20,.25,-.15))):
    P0=[A(np.cos(a+tw_*k)*r,y,np.sin(a+tw_*k)*r) for r,y,k in((.050,.300,0),(.125,.185,.5),(.195,.095,1),(l,.045,.6))]
    legs+=rope([tuple(q) for q in P0],[.092,.080,.062,.050],6);AX_.append(np.array(smooth([tuple(q) for q in P0],6)))
    b=P0[-1];f=np.array([np.cos(a+tw_*.3),0,np.sin(a+tw_*.3)]);t=np.array([-f[2],0,f[0]])
    for k in(-1,0,1):
        g=f*np.cos(k*.52)+t*np.sin(k*.52);r0=b+t*k*.026;K1=r0+g*.042+A(0,.012,0);K2=r0+g*.078-A(0,.018,0);K3=r0+g*(.112+.010*(k==0))-A(0,.036,0)
        toes+=rope([tuple(r0),tuple(K1),tuple(K2)],[.030,.033,.021],4);thorn+=rope([tuple(K2-g*.006),tuple((K2+K3)/2+A(0,.004,0)),tuple(K3)],[.0185,.012,.0025],3)
head=U([ell(up_([(0,.440,.050)])[0],(.200,.172,.146)),ell((-.098,.378+UPY,.128),(.074,.062,.070)),ell((.098,.378+UPY,.128),(.074,.062,.070))],.06)
muz=U([ell((0,.366+UPY,.196),(.088,.044,.050)),ell((-.048,.360+UPY,.214),(.050,.038,.040)),ell((.048,.360+UPY,.214),(.050,.038,.040))],.030)
# brows are ridges of wood that run on up the trunk and become branches
# stoic (Colin, Dec 30): heavy, level, matching brows that lean out over deep eyes, tied into one strong nose bridge
brow=U([U([q for s in(-1,1) for q in rope(up_([(s*x,y,z) for x,y,z in FC['brow']]),FC['bw'],7)],.012),*rope(up_([(0,.520,.196),(0,.470,.222),(0,.424,.240)]),[.017,.0195,.019],5)],.018)
cheekb=U([q for s in(-1,1) for q in rope(up_([(s*.062,.424,.208),(s*.112,.412,.190),(s*.152,.378,.150),(s*.160,.318,.128)]),[.007,.0155,.0165,.006],6)],.010)
chin_=ell(up_([(0,.266,.140)])[0],(.070,.046,.050))
bags=cheekb
body=U([*T,*br],.045);lg=U(legs,.030);tb=U([U(toes,.006),U(thorn,.003)],.005)
ang_=lambda p:np.arctan2(p[:,2],p[:,0])
tw=lambda p:np.sin(ang_(p)*8+p[:,1]*11+1.6*np.sin(p[:,1]*9))              # the first tree's twisting bark
def rootg(p):                                                             # the same grain, turned to run down each root
    d=np.stack([np.min(np.linalg.norm(p[:,None]-X[None],axis=2),axis=1) for X in AX_]);k=np.argmin(d,axis=0);o=np.zeros(len(p))
    for n,X in enumerate(AX_):
        m=k==n
        if not m.any():continue
        q=p[m];i=np.argmin(np.linalg.norm(q[:,None]-X[None],axis=2),axis=1);T_=X[np.minimum(i+1,len(X)-1)]-X[np.maximum(i-1,0)];T_/=np.linalg.norm(T_,axis=1)[:,None];N_=np.cross(T_,A(0,1,0));N_/=np.linalg.norm(N_,axis=1)[:,None]+1e-9;B_=np.cross(N_,T_);v=q-X[i];o[m]=np.sin(np.arctan2((v*B_).sum(1),(v*N_).sum(1))*6+i*.22+n)
    return o
mixr=lambda p:np.clip((np.hypot(p[:,0],p[:,2])-.135)/.05,0,1)*np.clip((.26-p[:,1])/.08,0,1)
def bark(p):m=mixr(p);b=tw(p);return np.where(m>0,b*(1-m)+rootg(p)*m,b)
hd=U([U([U([head,chin_],.050),muz],.026),brow,bags],.012)
eye=[lambda p,s=s,t=FC['et']:ell((0,0,0),(FC['ew'],FC['eh'],.038))(np.stack([(p[:,0]-s*.083)*np.cos(t)+s*(p[:,1]-FC['ey']-UPY)*np.sin(t),(p[:,1]-FC['ey']-UPY)*np.cos(t)-s*(p[:,0]-s*.083)*np.sin(t),p[:,2]-.188],1)) for s in(-1,1)]
eyes=lambda p:np.minimum(eye[0](p),eye[1](p))
grin=up_([(s_x,FC['mouth'][k],z) for s_x,k,z in((-.146,3,.170),(-.104,2,.208),(-.052,1,.236),(0,0,.246),(.052,1,.236),(.104,2,.208),(.146,3,.170))])
gr=rp(grin,[.005,.0095,.0115,.0105,.0115,.0095,.005],.004,6)
facew=lambda p:np.clip(.5+(head(p)-.004)/.02,0,1)                        # 0 on the face, 1 on plain bark
wood=U([U([body,lg],.050),tb],.014)
base=lambda p:wood(p)+.0125*(1+np.clip(bark(p)*1.5,-1,1))*.5*facew(p)
# creases cut in, not drawn on: forehead, the bridge of the nose, the split under it, and lines that run off the corners of the mouth
cz=lambda pts,r,k=5:rope([onto(U([base,hd],.035),[(x,y+UPY,.4)],1)[0] for x,y in pts],r,k)
cr_=[]
for q,r in(([(-.080,.566),(-.030,.556),(.030,.556),(.080,.566)],[.003,.0070,.0070,.003]),([(-.072,.596),(-.024,.586),(.024,.586),(.072,.596)],[.003,.0065,.0065,.003]),([(-.056,.624),(0,.615),(.056,.624)],[.003,.0060,.003]),([(0,.386),(0,.340)],[.0055,.0055])):cr_+=cz(q,r)
for s in(-1,1):
    for q in([(s*.150,.395),(s*.172,.365),(s*.176,.325)],[(s*.112,.300),(s*.104,.270),(s*.086,.244)],[(s*.165,.480),(s*.182,.455),(s*.186,.425)]):cr_+=cz(q,[.003,.0068,.003])
crs=U(cr_,.002)
full=U([base,hd],.035);full=sub(full,eyes,.008);full=sub(full,gr,.008);full=sub(full,crs,.005)
# a hollow knot low on one side, ringed like a real one
kn=onto(base,[(-.135,.250,.10)])[0];kd=lambda p:np.linalg.norm((p-A(*kn))*A(1,.72,1),axis=1)
F3=lambda p:sub(full,lambda q:kd(q)-.021,.008)(p)-.007*np.exp(-((kd(p)-.034)/.009)**2)
face=lambda p:hd(p)-.010
P['trunk']=[solid(F3,A(-.56,-.03,-.56),A(.56,1.0,.56),.0108,13500,WD,paint=[
  (lambda p:np.where((face(p)>.004)&(tb(p)>.004),(.52+bark(p))*.03,.05),WD+1),(lambda p:np.where((face(p)>.010)&(tb(p)>.004),(.82-bark(p))*.03,.05),WH),
  (lambda p:np.minimum(np.minimum(brow(p)-.0035,bags(p)-.003),np.where(p[:,1]<.40+UPY,muz(p)-.0025,.05)),WH),
  (lambda p:U(thorn,.003)(p)-.0025,LV+2),(lambda p:crs(p)-.0035,WD+1),
  (lambda p:np.minimum(np.minimum(eyes(p)-.007,gr(p)-.006),kd(p)-.022),HO)],ang=20,aow=.35,mx=.019,bias=.40)]
# heavy upper lids, sculpted on their own at a finer grain: solid wood over the top third of each eye, one held a touch higher. The eye blinks behind them
for s in(-1,1):
    ec=A(s*.083,FC['ey']+UPY,.188)
    def ld(p,s=s,ec=ec):
        q=p-ec;edge=LID(q,s)
        b=ell((0,.002,-.004),(FC['ew']+.012,FC['eh']+.0125,.0500))(q);rim=np.abs(q[:,1]-edge-.004)-.0045                       # a rolled edge along the bottom
        return np.minimum(np.maximum(b,edge+.004-q[:,1]),np.maximum(np.maximum(b-.0045,rim),-q[:,2]))
    P['trunk']+=[solid(ld,ec-A(.080,.02,.075),ec+A(.080,.075,.075),.0046,620,WD,paint=[(lambda p,s=s,ec=ec:np.maximum(ld(p)-.004,np.abs((p-ec)[:,1]-LID(p-ec,s)-.004)-.0055),WH)],ang=15,aow=.15,mx=.010,bias=.40)]
nz_=up_([(0,.404,.244)])[0]
P['trunk']+=[solid(U([ell(nz_,(.029,.016,.018)),ell((0,nz_[1]-.013,nz_[2]),(.015,.014,.016))],.010),A(-.05,nz_[1]-.05,.20),A(.05,nz_[1]+.04,.29),.0045,170,NS,ang=18,aow=0,bias=.5)]
cone=lambda a,b,r:U(rope([a,tuple((A(*a)+A(*b))/2+A(0,0,.006)),b],[r,r*.72,.003],3),.003)
for s in(-1,1):
    a=(s*.070,.318+UPY,.232);b=(s*.064,.258+UPY,.240);P['trunk']+=[solid(cone(a,b,.0170),A(s*.066,.277+UPY,.236)-A(.03,.06,.03),A(s*.066,.277+UPY,.236)+A(.03,.06,.03),.0048,110,FG,ang=22,aow=0,bias=.5)]
    for y0,y1,z1 in((.392,.452,.200),(.372,.380,.212),(.352,.306,.196)):   # whiskers are twigs
        w=rp(up_([(s*.080,y0,.228),(s*.150,(y0*2+y1)/3+.020,.248),(s*.230,(y0+y1*2)/3+.010,.236),(s*.325,y1,z1)]),[.0105,.0085,.0070,.0024],.003,5);P['trunk']+=[solid(w,A(min(s*.06,s*.35),min(y0,y1)+UPY-.03,.16),A(max(s*.06,s*.35),max(y0,y1)+UPY+.05,.28),.0060,130,WH,ang=24,aow=0,bias=.25)]
P['eyes']=[solid(lambda p:eyes(p)+.004,A(-.16,.40+UPY,.14),A(.16,.53+UPY,.26),.0050,260,GL,ang=16,aow=0,bias=9)]
if FC['pupil']:
    for s in(-1,1):    # a cut slit, its own thin piece so the edge stays clean
        pc=A(s*.081,FC['ey']+UPY-.001,.188);P['eyes']+=[solid(lambda p,s=s,pc=pc:np.maximum(np.abs(eye[(s+1)//2](p)+.0025)-.0032,np.maximum((np.linalg.norm((p[:,:2]-pc[:2])/A(.0088,.0285),axis=1)-1)*.0088,pc[2]-p[:,2])),pc-A(.016,.036,.004),pc+A(.016,.036,.055),.0019,150,HO,ang=20,aow=0,bias=.5)]
# ---- the crown: a wide low cloud with clean seams, ears, his curled pair on top, and loose leaves

OUT={k:(np.concatenate([a for a,_ in v]),np.concatenate([b for _,b in v])) for k,v in P.items()}
Q=14000;J=json.load(open('tr.json'))
for k,(t,l) in OUT.items():
    l=(l//2)*3+l%2;J['m'][k]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('/tmp/tr_'+os.environ['FACE']+'.json','w'));print(os.environ['FACE'],{k:len(v[0]) for k,v in OUT.items()})
