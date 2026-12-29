# ================= KILL-X: garden bug sprayer on a plank (from Colin's sketch) =================
exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
WD,LM,BR,OR,INK,CRM,HOT=5,6,7,8,9,10,11
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def ext(P,hw,rd):     # (u,y) outline pulled out along x
    q=poly2(P);return lambda p:-smin(-(q(-p[:,2],p[:,1])),-(np.abs(p[:,0])-hw),rd)
grp('body')
pl=ext([(-.352,-.022),(-.362,.056),(.292,.056),(.292,.014),(.225,.008),(.070,-.046),(-.215,-.048),(-.232,-.024)],.0215,.007)
def grain(p,lab):     # a few long knife-cut grain lines down the sides and top
    u=-p[:,2];y=p[:,1];g=np.zeros(len(p),bool)
    return lab
gr=[([(s*.0215,y0+.004*np.sin(u*17+k),-u) for u in np.linspace(a,b,9)],.0016,.0010) for s in(-1,1) for k,(y0,a,b) in enumerate(((.040,-.33,-.05),(.022,-.20,.10),(.038,.02,.21),(-.002,-.33,-.16),(.028,.13,.27),(-.020,-.05,.08)))]
part('plank',pl,WD,(-.03,-.06,-.31),(.03,.07,.37),.0036,1700,lines=[(gr,WD*3+1,.0075)])
part('butt',ext([(-.366,-.026),(-.377,.061),(-.357,.061),(-.346,-.026)],.0265,.006),DK,(-.04,-.04,.33),(.04,.075,.39),.0032,260)
# forward-swept grip, squared off like the sketch
gc=[(.008,-.030),(.010,-.092),(.026,-.152),(.058,-.206),(.104,-.250)]
def swept(C,hw,hx,rd):
    C=[A(*q) for q in C]
    def f(p):
        q=np.stack([-p[:,2],p[:,1]],1);d=np.full(len(p),9.);n=len(C)-1
        for i in range(n):
            a,b=C[i],C[i+1];ab=b-a;l=np.linalg.norm(ab);t=ab/l;nr=A(-t[1],t[0]);x=(q-a)@t;y=(q-a)@nr
            d=np.minimum(d,np.maximum(np.maximum(-x-(0 if i==0 else .012),x-l-(0 if i==n-1 else .012)),np.abs(y)-np.interp((i+np.clip(x/l,0,1))/n,np.linspace(0,1,len(hw)),hw)))
        return -smin(-d,-(np.abs(p[:,0])-hx),rd)
    return f
gC=[];cp=[A(*q) for q in gc]
for t in np.linspace(0,1,17):
    x=t*4;i=min(3,int(x));u=x-i;p0,p1,p2,p3=cp[max(0,i-1)],cp[i],cp[i+1],cp[min(4,i+2)];gC.append(tuple(.5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u**3)))
part('grip',swept(gC,(.036,.031,.030,.032,.035),.0225,.009),OR,(-.035,-.30,-.16),(.035,-.02,.05),.0034,1500,ang=7)
tC=[(.052,-.030),(.044,-.052),(.047,-.076),(.066,-.092),(.092,-.094),(.106,-.093)]
grp('trig')
part('trig',mn(swept(tC,(.014,.012,.010,.0085,.0075,.0068),.0105,.004),box((0,-.0935,-.110),(.0085,.0062,.011),.002)),DK,(-.02,-.115,-.135),(.02,-.015,-.02),.0024,700,ang=12)
grp('body2')
# front bracket: a hook that cradles the lance
def cradle(p):
    r=np.hypot(p[:,0],p[:,1]-.090);a=np.maximum(np.abs(r-.0275)-.0048,p[:,1]-.108);return np.maximum(np.minimum(a,np.maximum(np.maximum(np.abs(p[:,0])-.014,p[:,1]-.068),-p[:,1]+.040)),np.abs(p[:,2]+.262)-.016)-.0015
part('cradle',cradle,MD,(-.045,.03,-.29),(.045,.125,-.235),.0028,520)
part('screw',mn(*[sub(cyl(0,(s*.0225,.044,-.262),.0062,.0028,.0012),box((s*.0250,.044,-.262),(.0014,.0075,.0010),.0003),.0003) for s in(-1,1)]),DS,(-.03,.03,-.28),(.03,.06,-.245),.0018,200)
strap=lambda z:lambda p:np.maximum(np.maximum(np.max(np.abs(p[:,:2]-A(0,.004))-A(.0262,.0565),1),-np.max(np.abs(p[:,:2]-A(0,.004))-A(.020,.050),1)),np.abs(p[:,2]-z)-.011)-.001
part('strapA',strap(.066),DS,(-.035,-.06,.045),(.035,.07,.085),.0032,360);part('strapB',strap(.178),DS,(-.035,-.06,.16),(.035,.07,.20),.0032,360)
# ================= TANK (origin at its middle; sucks in as it empties) =================
grp('tank')
H_=A(.055,.132,.114)
def se(p):      # soft box
    q=np.abs(p)/H_;return (np.power(np.power(q[:,0],3.4)+np.power(q[:,1],4.6)+np.power(q[:,2],4.6),1/4.4)-1)*.055
def tank(p):
    b=np.maximum(se(p),-1);sl=box((0,-.012,.112),(.0135,.078,.020),.010)(p);return smax(b,-sl,.004)
smax=lambda a,b,k:-smin(-a,-b,k)
part('tank',tank,LM,(-.07,-.145,-.13),(.07,.145,.13),.0050,2600,dense=.0210)
part('slot',mn(box((0,-.012,.092),(.017,.082,.004),.003)),IN,(-.03,-.11,.08),(.03,.09,.10),.0034,120)
fr=lambda p:np.maximum(np.maximum(box((0,-.012,.106),(.0205,.085,.011),.007)(p),-box((0,-.012,.110),(.0130,.0775,.030),.009)(p)),-p[:,2]+.098)
part('sight',fr,BR,(-.03,-.11,.09),(.03,.085,.125),.0030,420)
AX=A(0,.80,-.60);AX/=np.linalg.norm(AX);CO=A(0,.106,-.084)
RM=np.stack([A(1,0,0),np.cross(AX,A(1,0,0)),AX],1)      # local z -> cap axis
def onax(prof,n,kn=0):
    V,T=turn(2,bev(prof,.003),n)
    return V@RM.T+CO,T
rf=lambda P:lambda p:(lambda q:np.maximum(np.hypot(q[:,0],q[:,1])-np.interp(q[:,2],[x for x,_ in P],[y for _,y in P]),np.abs(q[:,2]-(P[0][0]+P[-1][0])/2)-(P[-1][0]-P[0][0])/2)*.9)((p-CO)@RM)
P1=[(-.030,.040),(.004,.036),(.012,.030)];P2_=[(.010,.0385),(.032,.0385)];P3=[(.030,.0285),(.046,.0265)]
for n,P in(('neck',P1),('cap',P2_),('ferrule',P3)):part(n,rf(P),BR,(-.06,.03,-.18),(.06,.19,-.02),tn=onax([(P[0][0],0)]+P+[(P[-1][0],0)],22))
part('ridges',mn(*[(lambda c:lambda p:np.linalg.norm(np.stack([(p-c)@RM[:,0],(p-c)@RM[:,1],np.maximum(np.abs((p-c)@AX)-.0065,0)],1),axis=1)-.0042)(CO+AX*.021+.0375*(np.cos(a)*RM[:,0]+np.sin(a)*RM[:,1])) for a in np.arange(12)*np.pi/6]),BR,(-.06,.03,-.18),(.06,.19,-.02),.0026,700)
# his own lettering, traced stroke for stroke from the sketch
LET=[[(590,763),(600,761),(607,746),(609,785),(612,799),(628,752),(636,738),(643,739),(637,775),(634,806),(645,830),(650,843),(645,854),(632,848),(621,830),(624,862),(612,866),(600,869),(594,862),(592,810)],
[(660,765),(671,763),(679,777),(674,797),(664,818),(656,818),(659,790)],
[(685,736),(696,731),(706,732),(704,773),(721,758),(723,761),(713,780),(701,790),(693,795),(687,780)],
[(724,703),(733,700),(752,706),(744,748),(773,734),(765,752),(750,770),(739,771),(734,776),(728,765),(727,725)],
[(620,905),(652,881),(665,887),(660,900),(636,920),(630,929),(624,921)],
[(661,842),(678,828),(692,836),(704,848),(711,817),(750,804),(742,830),(729,862),(736,880),(767,928),(748,940),(716,921),(706,908),(697,967),(680,973),(665,970),(676,920),(684,888),(674,868)]]
sc=.00074
P3D=lambda P,dx=0,dy=0:[((x-681)*sc+dx,-(y-836)*sc+.002+dy) for x,y in P]
rs=np.random.default_rng(11)
# a wet splat behind the name, the X in red, drips off the letters, and one very dead bug
spl=[]
def blob(P):global spl;spl+=polyT(P)
E_=lambda cx,cy,a,b,n=22,k=0,ph=0:[(cx+a*(1+k*np.sin(5*q+ph))*np.cos(q),cy+b*(1+k*np.sin(5*q+ph))*np.sin(q)) for q in np.arange(n)*2*np.pi/n]
blob(E_(.004,-.030,.066,.074,26,.018,.4))                                  # abdomen
blob([(-.050,.030),(-.058,.056),(-.044,.078),(.000,.086),(.050,.080),(.062,.058),(.054,.030),(.002,.022)])    # shoulders, square like his strokes
blob([(-.030,.074),(-.034,.092),(-.018,.104),(.020,.105),(.038,.093),(.034,.074)])                # head, tucked into the shoulders
def limb(P,w0,w1):global spl;spl+=ribT(P,np.linspace(w0,w1,len(P)))
def leg(s_,a,k,t,w=.0092):
    limb([a,k],w,w*.80);limb([(k[0],k[1]+.004*(1 if t[1]<k[1] else -1)),t],w*.80,w*.32)
for s_ in(-1,1):
    leg(s_,(s_*.040,.056),(s_*.082,.078),(s_*.090,.044));leg(s_,(s_*.050,.004),(s_*.084,.020),(s_*.091,-.018));leg(s_,(s_*.046,-.064),(s_*.082,-.052),(s_*.087,-.094))
    limb([(s_*.016,.098),(s_*.038,.112),(s_*.060,.104)],.0052,.0020)
for c,r in(((-.082,-.112+.004),.0045),((.074,-.108),.0060),((-.088,.104),.0042)):spl+=disT(c,r,8)
drip=lambda x,y,w,L:polyT([(x-w,y+.006),(x+w,y+.006),(x+w*.72,y-L*.55),(x+w*1.05,y-L*.86),(x+w*.55,y-L),(x-w*.55,y-L),(x-w*1.05,y-L*.86),(x-w*.72,y-L*.55)])
ink=[q for P in LET[:5] for q in polyT(P3D(P))]
def at_(n,x,y):X=(x-681)*sc;return X,-(y-836)*sc+.002
for (x,y),w,Lg in(((603,866),.0036,.018),((697,791),.0030,.014),((742,771),.0032,.020)):X,Y=at_(0,x,y);ink+=drip(X,Y,w,Lg)
Xs=polyT(P3D(LET[5],.0042,-.0048));Xr=polyT(P3D(LET[5]))
X_,Y_=at_(0,684,968);Xr+=drip(X_-.002,Y_+.001,.0036,.013)
J_=lambda T_,m,e,mx=.013:lay(T_,lambda u,v:(.055,v,-u),'tank',(1,0,0),m,e,mx)
EXTRA['tank']=[('label splat',J_(spl,CRM*3,.0014)),('X shadow',J_(Xs,INK*3,.0022)),('KILL',J_(ink,INK*3,.0022)),('X',J_(Xr,HOT*3,.0031))]
# ================= LANCE HEAD (origin on the lance axis, recoils) =================
grp('head')
def lath(P,n=26):
    V,T=turn(2,bev([(P[0][0],0)]+P+[(P[-1][0],0)],.0035),n);z0,z1=P[0][0],P[-1][0]
    return dict(tn=(V,T))
sd=lambda P:lambda p:np.maximum(np.hypot(p[:,0],p[:,1])-np.interp(p[:,2],[x for x,_ in P],[y for _,y in P]),np.abs(p[:,2]-(P[0][0]+P[-1][0])/2)-(P[-1][0]-P[0][0])/2)*.9
for n,P in(('clamp',[(.253,.0300),(.271,.0300)]),('collar',[(-.013,.0320),(.013,.0320)])):part(n,sd(P),BR,(-.04,-.04,P[0][0]-.01),(.04,.04,P[-1][0]+.01),**lath(P))
part('knurl',mn(*[cap((.0318*np.cos(a),.0318*np.sin(a),-.007),(.0318*np.cos(a),.0318*np.sin(a),.007),.0038,.0038) for a in np.arange(12)*np.pi/6]),BR,(-.04,-.04,-.02),(.04,.04,.02),.0024,600)
V,T=turn(2,bev([(.004,0),(.004,.026),(-.018,.027),(-.106,.0530),(-.122,.0530),(-.122,.0455),(-.112,.0455),(-.108,0)],.004),32);nz=lambda p:np.maximum(np.hypot(p[:,0],p[:,1])-np.interp(-p[:,2],[-.004,.018,.106,.122],[.026,.027,.053,.053]),np.abs(p[:,2]+.059)-.063)
part('nozzle',nz,LT,(-.06,-.06,-.13),(.06,.06,.01),tn=(V,T),keep=1)
hol=[(0,0)]+[(.0275*np.cos(a),.0275*np.sin(a)) for a in np.arange(5)*2*np.pi/5+.3]
part('holes',mn(*[cyl(2,(x,y,-.1095),.0062,.0030,.001) for x,y in hol]),IN,(-.04,-.04,-.115),(.04,.04,-.105),.0022,360,keep=1)
NAME='kx';HIM=(WD,LM,OR,BR);SMO={'tank':12}
exec(open('/home/claude/bl/wtail.py').read())
