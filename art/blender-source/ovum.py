# ================= THE OVUM: a soft creature that carries an egg in its mouth (from Colin's two sketches) =================
exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
FL,LB,LP,MO,TH,HN=5,6,7,8,9,10
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
el=lambda c,r:(lambda p:(lambda q:(np.linalg.norm(q,axis=1)-1)*min(r))((p-A(*c))/A(*r)))
smax=lambda a,b,k:-smin(-a,-b,k)
sh=lambda l:l//3*3+1
to=lambda m:(lambda l:l%3+m*3)
# the mouth is a tall lens
Y0,HH,WW=-.008,.136,.068
def lens(p,g=0):
    y=(p[:,1]-Y0)/HH;w=WW*np.cos(np.clip(y,-1,1)*np.pi/2)**.72;return np.maximum((np.abs(p[:,0])-w)*.86,np.abs(p[:,1]-Y0)-HH)-g
LC=[(s*WW*np.cos(t*np.pi/2)**.72,Y0+HH*t,-.198-.030*np.cos(t*np.pi/2)) for s in(1,) for t in np.linspace(-1,1,15)]
def lipf(p):
    q=p*A(1,1,1);q=np.stack([np.abs(p[:,0]),p[:,1],p[:,2]],1);return U(chain([(x+.010,y,z) for x,y,z in LC],[.026+.007*np.cos(i/14*np.pi-np.pi/2) for i in range(15)]),.012)(q)
def lobe(s):
    return U(chain([(s*.020,.150,-.135),(s*.062,.152,-.100),(s*.112,.118,-.045),(s*.147,.044,.004),(s*.146,-.022,.026)],[.036,.060,.087,.101,.090]),.045)
def corpus(p):
    d=el((0,.004,-.060),(.146,.170,.165))(p)
    d=smin(d,el((0,.012,.070),(.140,.158,.095))(p),.030)
    for z,r,y in((.152,.140,.016),(.232,.112,.022),(.294,.074,.030)):d=smin(d,el((0,y,z),(r,r*1.06,.062))(p),.016)
    d=smin(d,el((0,-.150,-.128),(.048,.040,.052))(p),.030)       # chin the horn grows out of
    return smin(d,lipf(p),.018)
def cav(p):
    y=p[:,1]-Y0;r=.0045*np.sin(y*118+np.abs(p[:,0])*26)
    d=np.maximum(lens(p,-.002),-p[:,2]-.30);return smax(d,el((0,Y0,-.200),(.12,.155,.150))(p)+r,.02)
body=lambda p:smax(corpus(p),-cav(p),.007)
grp('body')
wr=[]
for s in(-1,1):
    for k,(a,b) in enumerate((((.128,-.060,-.030),(.030,-.150,-.075)),((.138,-.072,.020),(.034,-.158,-.040)),((.134,-.082,.066),(.044,-.150,-.004)),((.120,-.080,.112),(.050,-.134,.050)))):
        P=np.array([A(*a)*(1-t)+A(*b)*t+A(s*0,-.030*np.sin(t*np.pi),0) for t in np.linspace(0,1,10)]);P[:,0]*=s
        for _ in range(12):P=P-corpus(P)[:,None]*grad(corpus,P)*.9
        wr.append(([tuple(x) for x in P],.0036,.0012))
lobs=[lobe(-1),lobe(1)]
contact=lambda p:np.minimum(lobs[0](p),lobs[1](p))-.016+.010*(p[:,1]>.10)
lipfield=lambda p:np.maximum(lipf(p)-.010,p[:,2]+.150)
infield=lambda p:np.maximum(lens(p,.011),p[:,2]+.0)
nearf=lambda p:np.maximum(infield(p),-.190-p[:,2]+.012)
part('skin',body,FL,(-.19,-.21,-.28),(.19,.22,.39),.0044,7000,lines=[(wr,FL*3+1,.010)],fld=[(contact,sh,.012),(infield,lambda l:MO*3+(l%3),.010),(lambda p:np.maximum(infield(p),-p[:,2]-.140),lambda l:MO*3+1,.012),(lipfield,to(LP),.010)],ang=9)
teeth=[]
for s in(-1,1):
    for y,L_ in((-.092,.026),(-.047,.034),(.004,.030),(.052,.036),(.093,.024)):
        t=(y+s*.006-Y0)/HH;w=WW*np.cos(t*np.pi/2)**.72;z=-.206-.030*np.cos(t*np.pi/2)
        teeth.append(U(chain([(s*(w+.010),y,z+.006),(s*(w-L_*.55),y-.002,z-.006),(s*(w-L_),y-.004,z-.012)],[.0125,.0075,.0016],(1,1,.8)),.004))
grp('teeth')
part('teeth',mn(*teeth),TH,(-.10,-.12,-.27),(.10,.11,-.17),.0030,1000)
for g,s in(('lobeL',-1),('lobeR',1)):
    grp(g);f=lobe(s);rng=np.random.default_rng(5+s)
    # freckles: a loose cluster, big ones up on the crown and small ones running down
    C=[]
    for th,ph,r in((.55,.30,.017),(.95,-.25,.012),(.95,.70,.010),(1.30,.20,.014),(1.62,-.35,.008),(1.65,.62,.010),(1.95,.12,.007),(.25,-.45,.009),(2.15,.50,.006)):
        c=A(s*.125,.075,-.010);d=A(s*np.cos(ph)*np.sin(th),np.cos(th),np.sin(ph)*np.sin(th));p=c+d*.2
        for _ in range(16):p=p-f(p[None])[0]*grad(f,p[None])[0]
        C.append((p,r))
    part('lobe',f,LB,(min(0,s*.26)-.03,-.14,-.19),(max(0,s*.26)+.03,.23,.16),.0044,3000,fld=[(lambda p,C=C:np.min([np.linalg.norm(p-c,axis=1)*(1+.10*np.sin(7*np.arctan2(p[:,1]-c[1],p[:,2]-c[2])+i))-r for i,(c,r) in enumerate(C)],0),lambda l:np.where(l%3==1,LP*3+1,LP*3+2),.008)],ang=5)
grp('horn')
hc=[(0,-.166,-.142),(0,-.190,-.148),(0,-.235,-.140),(0,-.282,-.108),(0,-.318,-.058),(0,-.334,-.004)]
hn=U(chain(hc,[.034,.0315,.0275,.0215,.0135,.0030]),.012)
rings=lambda p:np.maximum(hn(p),p[:,1]+.170)-.0016*np.clip(np.cos((p[:,1]+.150)*190),0,1)*(p[:,1]>-.235)
part('horn',rings,HN,(-.05,-.36,-.20),(.05,-.12,.03),.0032,900,fld=[(lambda p:.300+p[:,1]+.006*np.sin(p[:,0]*160+p[:,2]*90),lambda l:HN*3+1,.008)],ang=9)
part('cuff',lambda p:np.hypot(np.hypot(p[:,0],(p[:,2]+.146)*.95)-.034,(p[:,1]+.166-.10*(p[:,2]+.146))*.8)-.0115-.0022*np.sin(6*np.arctan2(p[:,0],p[:,2]+.146)),LP,(-.07,-.20,-.21),(.07,-.13,-.08),.0032,500)
NAME='ov';HIM=(FL,LB,LP,TH,HN,MO);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
