from PIL import Image,ImageFilter,ImageDraw;import numpy as np,json,base64,io
from scipy import ndimage as N
a=np.array(Image.open('src.png').convert('RGBA')).astype(float)/255
I=a[...,3]*(1-a[...,:3].mean(2));H,W=I.shape;ink=I>.5;lab,n=N.label(I>.12,np.ones((3,3)));ref,_=N.label(ink,np.ones((3,3)))
def at(x0,x1,y0,y1):   # component by its known box
    for i,s in enumerate(N.find_objects(ref)):
        if abs(s[1].start-x0)<2 and abs(s[1].stop-x1)<2 and abs(s[0].start-y0)<2:return ref==i+1
    raise Exception((x0,y0))
gr=lambda m:N.binary_dilation(m,np.ones((3,3)),iterations=2)
Y,X=np.mgrid[:H,:W]
cl=at(0,703,0,626);big=at(1615,2388,0,681)
A_,B_=(2153,255),(2126,277);side=(B_[0]-A_[0])*(Y-A_[1])-(B_[1]-A_[1])*(X-A_[0])   # >0 : LEFT side of the neck
lf=big&(side>0)&(Y<277)|at(2058,2099,262,305);zo=big&~lf
boxes=[(s[1].start,s[1].stop,s[0].start,s[0].stop,i+1)for i,s in enumerate(N.find_objects(ref))]
num=[at(2214,2280,449,534),at(2283,2341,438,529)];nine=at(150,325,154,300)
txt=np.zeros_like(ink);dots=[];z2=zo.copy()
for x0,x1,y0,y1,i in boxes:
    m=ref==i;c=m[y0:y1,x0:x1].sum()
    if c<21:continue
    if x1<420 and not(x0==150):txt|=m if x0>0 else False
    elif x0>1900 and y1<236 and c<2200:dots.append((x0,y0,x1,y1))
for b in[(2156,2388,134),(2244,2382,221),(2120,2230,269),(2374,2388,329),(2277,2373,345),(2151,2224,378)]:z2|=at(b[0],b[1],b[2],0)
print(len(dots))
disk=lambda r:(np.hypot(*np.mgrid[-r:r+1,-r:r+1])<=r)
soft=lambda m,s=.8:np.clip(N.gaussian_filter(m.astype(float),s),0,1)
def layer(m,fill,halo,box,eye=None):
    x0,y0,x1,y1=box;i=np.where(gr(m),I,0);w=fill|m
    if halo:w=N.binary_dilation(w,disk(halo))
    w=soft(w)*(1-0);al=i+w*(1-i);g=np.where(al>0,w*(1-i)/np.maximum(al,1e-6),0)
    o=np.zeros((y1-y0,x1-x0,4),np.uint8);o[...,0]=(g*255)[y0:y1,x0:x1];o[...,3]=(al*255)[y0:y1,x0:x1]
    if eye is not None:o[...,1]=(soft(eye)*255)[y0:y1,x0:x1]
    b=io.BytesIO();Image.fromarray(o).save(b,'PNG',optimize=True);open('l_%d_%d.png'%(x0,m.sum()%997),'wb').write(b.getvalue());return dict(b=[x0,y0,x1,y1],s='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
O={}
f,_=N.label(~cl);O['cloud']=layer(cl,f==f[180,130],0,(0,0,760,680))
O['text']=layer(txt,np.zeros_like(ink),0,(0,0,420,400))
O['left']=layer(lf,N.binary_fill_holes(lf),6,(1580,0,2160,330))
p=np.pad(z2,((0,0),(0,1)));p[221:672,-1]=True;cz=N.binary_closing(np.pad(p,12),disk(7))[12:-12,12:-12];fz=N.binary_fill_holes(cz)[:,:-1]
e1,e2=[N.binary_fill_holes(at(*b,0))&~at(*b,0)for b in[(2120,2230,269),(2244,2382,221)]]
for e in(e1,e2):y,x=np.nonzero(e);print('eye',x.min(),x.max(),y.min(),y.max())
O['zom']=layer(z2,fz,7,(2040,100,2388,720),e1|e2)
d=np.zeros_like(ink)
for x0,y0,x1,y1 in dots:d[y0:y1,x0:x1]|=ink[y0:y1,x0:x1]
O['dots']=layer(d,np.zeros_like(ink),4,(1960,0,2388,240));O['dl']=dots
# digits: his 9, 2 and 4; the rest are brush-stroke stand-ins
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
def his(m,h,pad=10):
    y,x=np.nonzero(m);return np.pad(np.where(gr(m),I,0)[y.min():y.max()+1,x.min():x.max()+1],pad)
O['bd']={k:dig(np.pad(brush(v,20,(112,140)),10)) for k,v in D.items()};O['sd']={k:dig(np.pad(brush(v,8.8,(62,86)),10)) for k,v in D.items()}
O['bd']['9']=dig(his(nine,0));O['sd']['2']=dig(his(num[0],0));O['sd']['4']=dig(his(num[1],0))
json.dump(O,open('art.json','w'));print(len(json.dumps(O))//1024,'KB')
