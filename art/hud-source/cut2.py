# bottom-left HUD, inked from Colin's Dec 29 pencil sketch. All coordinates are pixels in his photo; S turns them into HUD art units
from PIL import Image,ImageDraw;import numpy as np,json,base64,io
from scipy import ndimage as N
S,OX,OY=.62,150,390;Q=2;SS=2   # art px per unit, supersample
BX=(0,0,1090,520)
def T(p):p=np.array(p,float);return (p-[OX,OY])*S
def curve(P,n=70,sm=0):
    P=[np.array(p,float) for p in P];o=[]
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for u in np.linspace(0,1,max(6,n//(len(P)-1)),endpoint=False):o.append(.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3))
    return np.array(o+[P[-1]])
def ell(cx,cy,rx,ry,r=0,a0=0,a1=360,n=60):
    t=np.radians(np.linspace(a0,a1,n));r=np.radians(r);x,y=rx*np.cos(t),ry*np.sin(t);return np.stack([cx+x*np.cos(r)-y*np.sin(r),cy+x*np.sin(r)+y*np.cos(r)],1)
class L:
    def __init__(s):
        s.z=Q*SS;s.sz=((BX[2]-BX[0])*s.z,(BX[3]-BX[1])*s.z);s.im=Image.new('RGB',s.sz);s.al=Image.new('L',s.sz);s.d=ImageDraw.Draw(s.im);s.a=ImageDraw.Draw(s.al)
    def fill(s,P,c):
        q=[tuple(v) for v in T(P)*s.z];s.d.polygon(q,fill=c);s.a.polygon(q,fill=255)
    def ink(s,P,w=11,seed=1,t0=.35,t1=.35,c=(8,8,12)):
        P=T(P);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=max(8,int(d[-1]*2.2));u=np.linspace(0,d[-1],n);x,y=np.interp(u,d,P[:,0]),np.interp(u,d,P[:,1]);rs=np.random.RandomState(seed);f=np.linspace(0,1,n)
        k=1+.22*np.sin(f*rs.uniform(4,8)+rs.rand()*6)+.10*np.sin(f*rs.uniform(14,22)+rs.rand()*6);k*=np.minimum(1,t0+f*7*(1-t0)+ (0 if t0<1 else 1))*np.minimum(1,t1+(1-f)*7*(1-t1)+(0 if t1<1 else 1))
        for a,b,r in zip(x*s.z,y*s.z,w*S*.5*k*s.z):
            bx=[a-r,b-r,a+r,b+r];s.d.ellipse(bx,fill=c);s.a.ellipse(bx,fill=255)
    def out(s,name,halo=5):
        rgb=np.asarray(s.im).astype(float);al=np.asarray(s.al)>127
        if halo:
            r=int(halo*s.z);dd=N.distance_transform_edt(~al);h=(dd<=r)&~al;rgb[h]=255;al=al|h
        al=al.astype(float)*255;pm=rgb*(al[...,None]/255);sh=lambda v:np.asarray(Image.fromarray(v.clip(0,255).astype(np.uint8)).resize((s.sz[0]//SS,s.sz[1]//SS),Image.BOX)).astype(float)
        A=sh(al);C=np.stack([sh(pm[...,k]) for k in range(3)],-1)/np.maximum(A[...,None]/255,1e-3)
        o=np.dstack([C.clip(0,255),A]).astype(np.uint8);ys,xs=np.nonzero(A);x0,x1,y0,y1=max(0,xs.min()-4),min(o.shape[1],xs.max()+5),max(0,ys.min()-4),min(o.shape[0],ys.max()+5)
        b=io.BytesIO();Image.fromarray(o[y0:y1,x0:x1]).save(b,'PNG',optimize=True);Image.fromarray(o).save('bl_%s.png'%name);return dict(b=[float(v)/Q for v in(x0,y0,x1,y1)],s='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
BLU,BLD,LAV,GRN,YEL,PNK,STR,GRY=(124,128,255),(92,92,222),(222,222,255),(206,255,196),(255,246,120),(255,212,207),(146,232,122),(150,150,176)
O={}
# ---- capsule: two tabs and a glass
def capsule(ins):
    x0,x1,y0,y1=802+ins,1672-ins,850+ins,1070-ins;r=(y1-y0)/2;return np.vstack([ell(x1-r,(y0+y1)/2,r,r,0,-90,90),ell(x0+r,(y0+y1)/2,r,r,0,90,270),[[x1-r,y0]]])
l=L();l.fill(capsule(0),(255,255,255));l.fill(capsule(19),(30,28,58))
C=capsule(0);l.ink(np.vstack([C[60:],C[:62]]),12,3,1,1);l.ink(capsule(19),8,5,1,1)
for x,y in((1055,785),(1484,778)):
    l.fill([(x-24,y),(x+24,y-2),(x+18,y+88),(x-22,y+90)],(255,255,255));l.fill([(x-15,y),(x+16,y),(x+10,y+80),(x-15,y+82)],(8,8,12))
O['cap']=l.out('cap')
l=L();l.ink(curve([(1580,905),(1622,925),(1634,968)]),13,8,.2,.2,(255,255,255));l.ink(curve([(1628,995),(1618,1012)]),12,9,.5,.5,(255,255,255));l.ink(curve([(905,900),(990,892),(1120,892)]),9,11,.2,.1,(255,255,255));O['glass']=l.out('glass',0)
# ---- health bar
top=lambda x:665-.047*(x-790);bot=lambda x:830-.0406*(x-810)
l=L();fr=[(740,top(740)),(1640,625),(1795,790),(740,bot(740))];l.fill(fr,(30,28,58));O['barbg']=l.out('barbg',9)
l=L();l.ink(curve([(740,top(740)),(1000,656),(1300,642),(1648,624)]),21,2,1,.8);l.ink(curve([(740,bot(740)),(1000,824),(1400,806),(1800,790)]),17,4,1,.7);l.ink(curve([(1636,612),(1720,706),(1842,828)]),22,6,.7,.3)
for a,b,sd in(((965,650),(1055,800),1),((1180,642),(1268,795),2),((1398,634),(1487,788),3)):l.ink(curve([a,((a[0]+b[0])/2-3,(a[1]+b[1])/2),b]),9,sd+20,.8,.7)
O['bar']=l.out('bar',0)
# ---- portrait: circle, body, bag, strap
l=L();ci=ell(497,790,316,256);l.fill(ci,BLU)
m=L();  # everything inside is cut to the circle
def clipfill(P,c):
    k=Image.new('L',l.sz);ImageDraw.Draw(k).polygon([tuple(v) for v in T(P)*l.z],fill=255);q=Image.new('L',l.sz);ImageDraw.Draw(q).polygon([tuple(v) for v in T(ci)*l.z],fill=255);l.im.paste(c,(0,0),Image.fromarray(np.minimum(np.asarray(k),np.asarray(q))))
clipfill([(180,860),(250,800),(330,900),(420,1000),(560,1060),(300,1080),(150,980)],BLD)
clipfill([(600,925),(792,690),(850,760),(662,962)],PNK);clipfill([(617,934),(800,712),(836,748),(646,951)],STR)
clipfill(np.vstack([curve([(318,1004),(400,938),(500,906),(585,908),(668,948),(700,1000)]),[[700,1100],[300,1100]]]),PNK)
l.ink(curve([(602,922),(700,802),(782,700)]),10,3,.6,.6);l.ink(curve([(664,960),(740,872),(812,776)]),10,4,.6,.6)
l.ink(curve([(330,992),(400,938),(500,906),(585,908),(668,948),(686,978)]),13,5,.5,.5)
l.ink(curve([(425,968),(505,945),(580,948),(632,972)]),8,6,.2,.2)
l.fill([(494,850),(530,850),(528,908),(498,908)],GRY);l.ink([(496,846),(499,908)],8,7,.8,.8);l.ink([(528,846),(526,908)],8,8,.8,.8)
for y in(868,886):l.ink([(499,y),(527,y+2)],6,y,.8,.8)
l.ink(curve([(232,850),(262,884),(272,930)]),9,12,.3,.2);l.ink(curve([(752,900),(730,930),(726,960)]),7,13,.3,.2)
l.ink(np.vstack([ci[20:],ci[1:22]]),19,9,1,1);O['port']=l.out('port',6)
# ---- head: horns, hood, ruff, face
PF=[(398,522,50,43,-35),(492,488,64,53,-15),(607,512,64,44,28),(678,566,40,38,30),(697,636,38,50,0),(686,714,50,42,-35),(592,782,60,41,-18),(480,812,64,43,3),(374,770,53,41,30),(321,690,39,53,-5),(343,604,42,54,20)]
l=L()
for H,sd in(([(286,588),(281,520),(300,450),(322,488),(362,512)],1),([(676,520),(722,504),(746,464),(750,522),(716,588)],2)):
    c=curve(H);l.fill(c,YEL);l.ink(c,8.5,sd,1,1)
l.ink(curve([(284,540),(304,546),(326,528)]),8,3,.6,.5);l.ink(curve([(288,502),(302,505),(314,494)]),7,4,.6,.5);l.ink(curve([(712,526),(730,540),(748,532)]),8,5,.6,.5);l.ink(curve([(728,498),(738,506),(748,500)]),7,6,.6,.5)
for q,sd in(([(300,585),(262,612),(238,650)],7),([(712,585),(752,612),(778,652)],8)):l.ink(curve(q),12,sd,.6,.3)
for x,y,a,b,r in PF:l.ink(ell(x,y,a,b,r),25,3,1,1)
for x,y,a,b,r in PF:l.fill(ell(x,y,a,b,r),LAV)
l.fill(ell(511,648,168,142),GRN)
face=[]
for x,y,a,b,r in PF:
    c=ell(x,y,a,b,r);face.append(c)
for x,y,a,b,r in PF:l.fill(ell(x,y,a,b,r),LAV)
# inner scallops of the ruff against the face, and light creases between tufts
fx,fy=511,648
for i,(x,y,a,b,r) in enumerate(PF):
    c=ell(x,y,a,b,r,0,360,90);d=np.hypot(c[:,0]-fx,c[:,1]-fy);D=np.hypot(x-fx,y-fy);k=d<D+4
    o=np.ones(len(c),bool)
    for j,(X,Y,A,B,Rr) in enumerate(PF):
        if j==i:continue
        t=np.radians(-Rr);u=(c[:,0]-X)*np.cos(t)-(c[:,1]-Y)*np.sin(t);v=(c[:,0]-X)*np.sin(t)+(c[:,1]-Y)*np.cos(t);o&=(u/A)**2+(v/B)**2>1.0
    k&=o
    if k.sum()<4:continue
    s0=[j for j in range(len(c)) if k[j] and not k[j-1]];st=s0[0] if s0 else 0;c=np.roll(c,-st,0);k=np.roll(k,-st);c=c[:np.argmin(k) if not k.all() else len(k)];l.ink(c,10,i+30,.6,.6)
for i in range(len(PF)):
    a,b=np.array(PF[i][:2],float),np.array(PF[(i+1)%len(PF)][:2],float);m=(a+b)/2;d=m-[fx,fy];d/=np.hypot(*d);n=np.array([-d[1],d[0]]);l.ink(curve([m+d*30+n*2,m+d*12+n*5,m-d*6]),7,i+50,.7,.2)
O['head']=l.out('head',6)
# ---- eye: white shape; R=ink, G=mask; the iris and lid are drawn live
ey=np.vstack([curve([(408,628),(450,598),(520,584),(590,594),(636,622)]),curve([(636,622),(600,684),(520,714),(445,690),(408,628)])])
l=L();l.fill(ey,(0,255,0));l.ink(ey,11,4,1,1,(255,0,0));O['eye']=l.out('eye',0)
def brush(P,w,size):
    im=Image.new('L',(size[0]*3,size[1]*3),0);dr=ImageDraw.Draw(im);rs=np.random.RandomState(4)
    for s in P:
        s=np.array(s,float);t=np.linspace(0,len(s)-1,160);from_=[np.interp(t,range(len(s)),s[:,k]) for k in(0,1)]
        q=np.stack([N.gaussian_filter1d(v,5,mode='nearest') for v in from_],1);q[0],q[-1]=s[0],s[-1]
        for j,(x,y) in enumerate(q):
            r=w*(1+.16*np.sin(j/160*5+rs.rand()*.2)-.22*j/160)*1.5;dr.ellipse([x*size[0]*3-r,y*size[1]*3-r,x*size[0]*3+r,y*size[1]*3+r],fill=255)
    return np.array(im.resize(size,3))/255.
D={'0':[[(.5,.08),(.2,.15),(.12,.5),(.22,.88),(.52,.92),(.82,.8),(.88,.45),(.78,.14),(.48,.08)]],'1':[[(.28,.28),(.55,.08)],[(.55,.08),(.53,.5),(.55,.93)]],'2':[[(.15,.28),(.35,.08),(.72,.1),(.78,.32),(.5,.6),(.12,.9)],[(.12,.9),(.5,.9),(.9,.86)]],'3':[[(.18,.14),(.5,.07),(.8,.2),(.72,.4),(.42,.47)],[(.42,.47),(.82,.55),(.86,.78),(.55,.93),(.14,.86)]],'4':[[(.4,.07),(.12,.6)],[(.12,.6),(.5,.6),(.92,.55)],[(.7,.06),(.68,.5),(.72,.94)]],'5':[[(.82,.08),(.28,.1)],[(.28,.1),(.2,.45)],[(.2,.45),(.55,.38),(.86,.55),(.8,.84),(.45,.94),(.14,.85)]],'6':[[(.72,.07),(.35,.3),(.14,.65),(.3,.92),(.68,.92),(.84,.7),(.62,.5),(.2,.62)]],'7':[[(.12,.1),(.5,.1),(.88,.08)],[(.88,.08),(.58,.5),(.42,.94)]],'8':[[(.8,.18),(.45,.06),(.2,.24),(.5,.46),(.84,.7),(.52,.94),(.14,.76),(.45,.48),(.8,.18)]],'9':[[(.78,.28),(.45,.07),(.15,.28),(.35,.52),(.74,.42),(.8,.2)],[(.8,.2),(.72,.6),(.6,.94)]]}
def dig(al):
    o=np.zeros(al.shape+(4,),np.uint8);o[...,3]=al*255;b=io.BytesIO();Image.fromarray(o).save(b,'PNG',optimize=True);return dict(w=al.shape[1],h=al.shape[0],s='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())

D['/']=[[(.80,.02),(.50,.5),(.20,.98)]]
def halo(al,r=7):
    al=np.pad(al,r+4);dd=N.distance_transform_edt(al<.5);w=np.clip(r+.5-dd,0,1);w=np.maximum(w,al);o=np.zeros(al.shape+(4,),np.uint8);o[...,0]=np.where(w>0,al/np.maximum(w,1e-6),0)*255;o[...,3]=w*255
    b=io.BytesIO();Image.fromarray(o).save(b,'PNG',optimize=True);return dict(w=al.shape[1],h=al.shape[0],s='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
O['nd']={k:halo(np.pad(brush(v,11,(76,104) if k!='/' else (50,112)),4)) for k,v in D.items()}
json.dump(O,open('art2.json','w'));print(len(json.dumps(O))//1024,'KB',{k:v['b'] for k,v in O.items() if 'b' in v})
im=Image.new('RGBA',(2180,1040),(70,72,120,255))
for k in('cap','barbg','bar','port','head','eye','glass'):q=Image.open('bl_%s.png'%k);im.alpha_composite(q)
im.convert('RGB').save('bl.png')
