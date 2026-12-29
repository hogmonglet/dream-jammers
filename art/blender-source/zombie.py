import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64
OUT={}
L=A(-.60,.78,.10);L/=np.linalg.norm(L)
def shade(f,lines=None,bias=.36,aow=.8,extra=None,sc=.06):
    def g(p):
        n=grad(f,p,.011);s=(n@L)*.62+(ao(f,p,n)-1)*aow+bias;s=s*sc            # to roughly metres so strokes and light mix
        if lines:s=np.minimum(s,seglines(p,lines))
        if extra:s=extra(p,n,s)
        return s
    return g
def build(name,f,lo,hi,vx,target,lines=None,mx=.012,rounds=2,cuts=None,label=None,**k):
    V,T=mesh(f,lo,hi,vx,target);sh=shade(f,lines,**k);V,T=refine(V,T,f,sh,mx,rounds);V,T,F=iso(V,T,sh);lab=(F<0).astype(int)
    for cf,fn in(cuts or[]):
        V,T=refine(V,T,f,cf,mx,2);V2,T2,F2=iso(V,T,cf)
        # carry the old labels over by nearest parent centroid sign re-test
        lab=(sh(V2[T2].mean(1))<0).astype(int);V,T=V2,T2
    if label:lab=label(V[T].mean(1),lab)
    OUT[name]=soup(V,T,lab);print(name,len(T));return OUT[name]
# ---------------- torso (origin: waist) ----------------
torso=U([ell((0,.205,-.02),(.155,.165,.118)),ell((0,.275,-.02),(.165,.085,.1)),
  *chain([(0,.10,-.01),(0,-.005,.0),(0,-.125,.004),(0,-.20,-.002)],[.050,.040,.066,.058],(1.16,1,.95)),
  cap((-.20,.352,-.075),(.20,.352,-.075),.034,.034),ell((-.213,.358,-.075),(.048,.046,.046)),ell((.213,.358,-.075),(.048,.046,.046)),
  *chain([(0,.345,-.045),(0,.44,-.02),(0,.585,.02)],[.055,.031,.030])],.055)
# hollow under the rib arch, and the grooves between ribs
torso=sub(torso,ell((0,.045,.105),(.062,.07,.045)),.035)
ribs=[];
for s in(-1,1):
    for i in range(3):
        y=.195-i*.036;ribs.append(([(s*(.150-.012*i),y,.03),(s*(.105-.012*i),y-.045,.09),(s*(.052-.004*i),y-.066+.006*i,.108)],.0075,.0045))
    for i in range(2):
        y=.165-i*.04;ribs.append(([(s*(.142-.015*i),y,-.05),(s*(.10-.01*i),y-.035,-.105),(s*(.06-.01*i),y-.03,-.125)],.0055,.0035))
rb=ribs[:]
def grooved(f):
    def g(p):
        d=f(p);q=seglines(p,rb)+.005;return d+.006*np.exp(-(np.maximum(q,0)/.010)**2)
    return g
torso=grooved(torso)
def surf(f,pts,z):   # drop stroke points onto the skin
    P=np.array(pts,float)
    for _ in range(40):P[:,2]-=np.sign(z)*f(P)*.8
    return [tuple(x) for x in P]
ln=[(surf(torso,[(s*.130,.350,.12),(s*.075,.347,.12),(s*.030,.335,.12),(0,.292,.12)],1),.006,.011) for s in(-1,1)]
ln+=[(surf(torso,pt,1 if pt[0][2]>-.02 else -1),a,b) for pt,a,b in rb]
ln+=[(surf(torso,[(s*.118,.345,-.2),(s*.062,.318,-.2),(s*.045,.265,-.2),(s*.055,.205,-.2),(s*.098,.17,-.2)],-1),.0055,.0085) for s in(-1,1)]
ln+=[(surf(torso,[(0,.245,-.2),(0,.17,-.2),(0,.085,-.2)],-1),.0025,.010),(surf(torso,[(-.0,-.01,-.2),(0,-.09,-.2)],-1),.006,.002),(surf(torso,[(-.006,-.115,.2),(.006,-.117,.2)],1),.006,.006)]
build('torso',torso,(-.29,-.38,-.2),(.29,.66,.16),.0055,1500,ln,mx=.014,sc=.11,bias=.40)
# ---------------- head (origin: neck joint) ----------------
skull=ell((0,.165,-.075),(.122,.12,.118));brow=ell((0,.142,.022),(.158,.062,.118))
nose=ell((0,.115,.135),(.034,.022,.034))
cheek=[cap((s*.128,.105,.03),(s*.112,.01,.035),.042,.031) for s in(-1,1)]+[cap((s*.112,.01,.035),(s*.130,-.085,.05),.031,.034) for s in(-1,1)]
jaw=[*chain([(-.132,-.092,.05),(-.112,-.100,.118),(-.03,-.10,.145),(.05,-.102,.142),(.116,-.096,.112),(.132,-.088,.05)],[.036,.034,.029,.028,.035,.036])]
back=ell((0,.0,-.025),(.118,.125,.075))
floor=ell((0,-.098,.05),(.138,.044,.092))
hd=U([skull,brow,nose,back,*cheek,*jaw,floor],.034)
cav=U([ell((-.004,.040,.10),(.104,.080,.135)),ell((.006,-.022,.105),(.103,.064,.112))],.03)
hd=sub(hd,cav,.012)
for s,(ex,ey,ez,er) in((-1,(-.112,.215,.045,.074)),(1,(.106,.236,.045,.092))):hd=sub(hd,ell((ex,ey,ez),(er*1.03,)*3),.02)
tooth=U([cap((.033,-.095,.138),(.036,-.034,.131),.029,.0235,(1,1,.72)),ell((.033,-.088,.138),(.050,.024,.030))],.03);hd=U([hd,tooth],.022)
_lt=U([*jaw,tooth],.03);lipt=lambda p:np.maximum(_lt(p),.100-p[:,2])     # lip and tooth are one shape: same skin, no seam      # the one tooth
hd=sub(hd,ell((.042,-.009,.132),(.012,.011,.05)),.004)
def mo(p):q=(p-A(.003,.016,0))/A(.107,.096,1);return np.maximum(((np.abs(q[:,0])**2.8+np.abs(q[:,1])**2.8)**(1/2.8)-1)*.09,np.maximum(cav(p)-.030,-.06-p[:,2]))
def hl(c,l):
    n=grad(cav,c);d=np.abs(cav(c));dep=c[:,2];o=l.copy();m=(mo(c)<0)&(lipt(c)>.0055);o[m]=2;o[m&(th(c)<0)]=3;return o
def th(p):q=(p-A(.004,.012,0))/A(.066,.066,1);return (np.hypot(q[:,0],q[:,1])-1)*.06+np.maximum(0,p[:,2]-.06)
build('head',hd,(-.2,-.17,-.23),(.2,.33,.2),.0048,1700,[(surf(hd,[(0,.02,-.3),(-.0,-.02,-.3)],-1),.0,.0)],mx=.013,sc=.09,cuts=[(lambda p:lipt(p)-.0055,None),(mo,None),(th,None)],label=hl,aow=.35,
  extra=lambda p,n,s:np.minimum(np.minimum(s,np.where(p[:,2]<-.05,(p[:,1]-.052+.25*np.abs(p[:,0])**1.5),9)),np.minimum(np.linalg.norm(p-A(-.106,.196,.05),axis=1)-.092,np.linalg.norm(p-A(.104,.214,.05),axis=1)-.112)))
for nm,r in(('eyeL',.070),('eyeR',.088)):
    f=ell((0,0,0),(r,r*1.02,r*.95));build(nm,f,(-.11,)*3,(.11,)*3,.009,240,mx=.03,bias=.36,aow=0)
hair=lambda p:np.min([g(p) for q in([(-.004,.27,-.09),(-.014,.34,-.092),(-.036,.40,-.10),(-.058,.432,-.11)],[(0,.27,-.09),(.0,.36,-.09),(.008,.44,-.105),(.024,.505,-.125)],[(.006,.27,-.09),(.022,.345,-.095),(.05,.41,-.11),(.086,.45,-.13)]) for g in chain(q,[.0085,.0075,.0055,.0015])],axis=0)
V,T=mesh(hair,(-.08,.255,-.15),(.11,.53,-.06),.003,170);OUT['hair']=soup(V,T,np.zeros(len(T)))
# ---------------- arms ----------------
up=U([ell((0,.0,0),(.036,.04,.036)),*chain([(0,0,0),(0,-.12,.0),(0,-.25,0),(0,-.32,0)],[.029,.0225,.021,.027]),ell((.0,-.315,-.012),(.031,.03,.032))],.03)
build('upperArm',up,(-.07,-.38,-.07),(.07,.06,.07),.006,240,rounds=1,mx=.02,sc=.04)
fo=U([*chain([(0,0,0),(0,-.065,.006),(0,-.13,.004),(0,-.21,0),(0,-.295,0)],[.027,.054,.045,.029,.0215],(1.04,1,.92)),ell((.0,-.0,-.014),(.032,.03,.03)),ell((.026,-.02,-.004),(.02,.018,.02))],.026)
build('forearm',fo,(-.09,-.35,-.09),(.09,.06,.09),.006,300,None,rounds=1,mx=.02,sc=.05)
palm=U([*chain([(0,.02,0),(0,-.03,0),(0,-.085,.0)],[.023,.034,.047],(1.25,1,.62)),ell((-.035,-.098,0),(.026,.026,.021)),ell((.035,-.098,0),(.026,.026,.021)),ell((0,-.108,0),(.03,.026,.022))],.03)
palm=sub(palm,ell((0,-.07,.045),(.032,.04,.022)),.02)
build('palm',palm,(-.09,-.16,-.06),(.09,.06,.06),.006,240,rounds=1,mx=.02,aow=1.2)
fg=U([*chain([(0,.012,0),(.004,-.045,.002),(.018,-.09,.004),(.022,-.125,.010),(.016,-.16,.02)],[.024,.0195,.0225,.0165,.0185]),*chain([(.016,-.16,.02),(.022,-.198,.030),(-.004,-.232,.042),(-.034,-.226,.046)],[.0195,.0135,.0075,.001])],.016)
build('finger',fg,(-.06,-.25,-.04),(.06,.05,.08),.0045,200,rounds=1,mx=.02,bias=.34,sc=.03)
# ---------------- legs ----------------
leg=U([*chain([(0,0,0),(.012,-.10,.026),(.010,-.17,.048),(0,-.218,.06)],[.052,.036,.028,.034]),ell((.006,-.205,.078),(.037,.034,.032))],.03)
build('thigh',leg,(-.09,-.28,-.09),(.09,.08,.14),.006,240,[(surf(leg,[(-.018,-.228,.2),(.012,-.236,.2)],1),.005,.004)],rounds=1,mx=.018)
shin=U([*chain([(0,0,0),(.012,-.065,-.032),(.006,-.13,-.046),(0,-.209,-.072)],[.031,.040,.025,.021]),ell((0,-.0,.012),(.032,.03,.028))],.026)
build('shin',shin,(-.07,-.27,-.13),(.07,.06,.07),.006,220,rounds=1,mx=.02)
ft=U([ell((0,.015,-.105),(.034,.05,.04)),ell((0,-.018,-.115),(.041,.030,.045)),*chain([(0,.005,-.085),(0,-.012,.0),(0,-.022,.09)],[.036,.034,.026],(1.25,1,1)),*[ell((x,-.026,z),(r,r*.86,r*1.45)) for x,z,r in((-.050,.130,.030),(-.014,.156,.0235),(.016,.150,.022),(.043,.132,.020),(.062,.108,.018))]],.012)
ft=inter(ft,lambda p:-(p[:,1]+.046),.012)
build('foot',ft,(-.1,-.07,-.18),(.1,.08,.21),.0055,420,rounds=1,mx=.018,bias=.33)
# ---------------- shorts (origin: hips) ----------------
def hem(p):a=np.arctan2(p[:,2],np.abs(p[:,0])-.095);tr=np.abs(((a*9/(2*np.pi)+.17*np.sin(a*2+np.sign(p[:,0])))%1)*2-1);return -.075+.062*tr+.018*np.sin(a*3+np.sign(p[:,0])*1.3)
def sh_out(o):return U([ell((0,.120,-.002),(.202-o,.108-o,.122-o)),cap((0,.12,0),(0,.24,0),.112-o,.094-o,(1.16,1,.92)),*[cap((s*.085,.11,0),(s*.112,-.14,.004),.098-o,.100-o,(1,1,1.0)) for s in(-1,1)]],.05)
o_,i_=sh_out(0),sh_out(.011)
crotch=cap((0,-.2,-.3),(0,-.2,.3),.0,.0)
arch=lambda p:np.hypot(p[:,0]/(.040+.25*np.maximum(.03-p[:,1],0)),np.maximum(p[:,1]-.03,0)/.045)*.04-.04
def shorts(p):
    d=np.maximum(o_(p),-i_(p));d=np.maximum(d,-arch(p));d=np.maximum(d,p[:,1]-.232);return np.maximum(d,hem(p)-p[:,1])
band=lambda p:np.maximum(np.maximum(sh_out(-.007)(p),-i_(p)),np.abs(p[:,1]-.218)-.0125)
sF=lambda p:np.minimum(shorts(p),band(p))
def sline(p,n,s):
    inside=(i_(p)<.0035);s=np.where(inside,-.02,s);return s
slo=lambda p:o_(p)
fold=[([(s*.10,.200,z),(s*.150,.165,z*.9),(s*.168,.135,z*.7)],.002,.008) for s in(-1,1) for z in(.085,)]
fold+=[([(s*.045,.085,.105),(s*.062,.02,.11),(s*.045,-.05,.1)],.003,.011) for s in(-1,1)]+[([(s*.03,.075,-.11),(s*.075,.055,-.115),(s*.12,.06,-.11)],.002,.006) for s in(-1,1)]
fold=[(surf(slo,pt,pt[0][2]),a,b) for pt,a,b in fold]+[(surf(slo,[(x,.200,.1*z) for x in np.linspace(-.12,.12,9)],z),.0035,.0035) for z in(1,-1)]
V,T=mesh(sF,(-.24,-.2,-.15),(.24,.26,.15),.0045,1500)
def shf(p):n=grad(slo,p,.003);s=((n@L)*.62+.36)*.06;s=np.minimum(s,seglines(p,fold));return np.where(i_(p)<.004,-.01,s)
V,T=refine(V,T,sF,lambda p:np.minimum(shf(p)*3,seglines(p,fold)),.017,1);V,T,F=iso(V,T,shf);OUT['shorts']=soup(V,T,F<0);print('shorts',len(T))
cord=lambda p:np.min([g(p) for q in([(-.020,.215,.105),(-.026,.13,.132),(-.026,.02,.136),(-.029,-.06,.13)],[(.022,.215,.105),(.034,.13,.132),(.036,.03,.136),(.034,-.035,.13)]) for g in chain(q,[.0055]*4)+[cap(q[-1],(q[-1][0],q[-1][1]-.035,q[-1][2]),.0075,.0115)]],axis=0)
V,T=mesh(cord,(-.06,-.13,.08),(.07,.24,.16),.0035,220);OUT['cord']=soup(V,T,np.zeros(len(T)))
for k in list(OUT):OUT[k]=simplify(*OUT[k],{'torso':16,'head':17,'finger':30,'hair':5,'cord':8,'shorts':19,'foot':18,'upperArm':18,'thigh':17}.get(k,14))
print('simplified',{k:len(v[0]) for k,v in OUT.items()})
FULL={k:OUT[k] for k in('torso','head')}
# ---------------- breakable pieces: shallow torn scoops over a layer of flesh ----------------
IN=5
rows=[.272,.205,.138,.072];hw=[.19,.155,.13,.075];zc=[.045,.05,.045,.035];TC=[(s*hw[i]*.5,rows[i],fz*zc[i]-.02) for i in range(4) for s in(-1,1) for fz in(1,-1)]
P,S_,TC,fl=organic([OUT['torso']],torso,TC,[((0,.315,0),(0,1,0)),((0,.038,0),(0,-1,0))],.040,.026,26,.0062,.014,IN,lo=(-.2,-.02,-.16),hi=(.2,.36,.14),flesh=420,fleshlab=(6,5))
for i in P:OUT['tc%d'%i]=(P[i][0]-A(*TC[i]),P[i][1])
for k in S_:OUT['tc_s%d'%k]=S_[k]
OUT['tfl']=fl
HC=[(0,.25,-.05),(0,.165,.085),(0,.17,-.15),(0,.02,-.075),(-.12,.115,.0),(.12,.115,.0),(-.075,-.075,.06),(.075,-.075,.06)]
P,S_,HC,fl=organic([OUT['head']],hd,HC,[],.034,.024,28,.0062,.014,IN,seed=4,flesh=460,fleshlab=(6,5))
for i in P:OUT['hc%d'%i]=(P[i][0]-A(*HC[i]),P[i][1])
OUT['hfl']=fl
del OUT['torso'],OUT['head']
import pickle;pickle.dump((OUT,TC,HC,FULL),open('/home/claude/bl/z.pkl','wb'))
Q=6000;J={'q':Q,'tc':TC,'hc':HC,'m':{}}
for k,(t,l) in OUT.items():J['m'][k]=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('/home/claude/bl/z.json','w'));import os;print('KB',os.path.getsize('/home/claude/bl/z.json')//1024,'tris',{k:len(v[0]) for k,v in OUT.items()})
