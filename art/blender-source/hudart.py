# HUD art straight from Colin's sketch (docs/hud-sketch-2026-12-31.png): his ink, cut into pieces, with three slightly wobbled copies so the lines can jitter
import numpy as np,base64,io,json,sys
from PIL import Image;from scipy import ndimage as N
SRC=sys.argv[1] if len(sys.argv)>1 else '/mnt/user-data/uploads/b2ab8e1d-image.png'
a=np.asarray(Image.open(SRC).convert('RGBA')).astype(float);al=a[...,3]/255;rgb=a[...,:3];mx=rgb.max(2);mn=rgb.min(2);col=(mx-mn>50)&(al>.4)
hard=(al>.4)&~col&(mx<140);soft=np.clip(al*(1-np.clip((mx-40)/170,0,1)),0,1)*~col
H_,W_=hard.shape;lab,n=N.label(~hard);sz=N.sum(~hard,lab,range(1,n+1));R=lambda *i:np.isin(lab,i)
comp,nc=N.label(hard,np.ones((3,3)));cb=N.find_objects(comp);cs=N.sum(hard,comp,range(1,nc+1))
at=lambda x,y:lab[y,x]
def pick(x0,y0,x1,y1,big=None):  # ink comps wholly inside a box
    return [i+1 for i,o in enumerate(cb) if o[1].start>=x0 and o[1].stop<=x1 and o[0].start>=y0 and o[0].stop<=y1]
nine=pick(140,140,335,305);two4=pick(2220,385,2360,495)
dots=[i for i in pick(1965,0,2388,232) if cs[i-1]<2600 and i not in nine]
dl=[[float((cb[i-1][1].start+cb[i-1][1].stop)/2),float((cb[i-1][0].start+cb[i-1][0].stop)/2),float((cs[i-1]/3.14159)**.5)] for i in dots if cs[i-1]>100]
rm=np.isin(comp,nine+two4+dots);rm=N.binary_dilation(rm,iterations=3)
Z=.72
rng=np.random.RandomState(7)
def wob(k):
    f=[N.gaussian_filter(rng.randn(H_//6+2,W_//6+2),5) for _ in range(2)];f=[x/np.abs(x).max()*3.2 for x in f]
    return [np.kron(x,np.ones((6,6)))[:H_,:W_] for x in f]
WB=[None]+[wob(i) for i in range(2)]
yy,xx=np.mgrid[0:H_,0:W_]
def b64(im):b=io.BytesIO();im.save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
def rs(m):return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)).resize((round(m.shape[1]*Z),round(m.shape[0]*Z)),Image.LANCZOS))
OUT={'z':Z,'dots':dl,'p':{}}
def piece(name,box,keep,fills,halo=6):
    x0,y0,x1,y1=box;I=np.where(rm|~keep,0,soft);S=np.s_[y0:y1,x0:x1]
    body=N.binary_dilation(((I>.4)|fills),iterations=halo)
    w=N.gaussian_filter(np.where(body,1.,0),1.0)[S];fr=[]
    for W in WB:
        J=I if W is None else N.map_coordinates(I,[yy+W[0],xx+W[1]],order=1)
        A=rs(J[S]);fr.append(b64(Image.merge('LA',[Image.fromarray(np.zeros_like(A)),Image.fromarray(A)])))
    Bk=rs(w);OUT['p'][name]={'b':box,'bk':b64(Image.merge('LA',[Image.fromarray(np.full_like(Bk,255)),Image.fromarray(Bk)])),'ink':fr};print(name,[len(x)//1024 for x in fr],len(OUT['p'][name]['bk'])//1024)
def mask(name,box,m):
    x0,y0,x1,y1=box;A=rs(N.gaussian_filter(m.astype(float),.8)[y0:y1,x0:x1]);OUT['p'][name]={'b':box,'bk':b64(Image.merge('LA',[Image.fromarray(np.full_like(A,255)),Image.fromarray(A)]))}
bg=at(1200,900);hole=lambda sel:N.binary_fill_holes(sel)
ones=np.ones_like(hard);box=lambda x0,y0,x1,y1:(xx>=x0)&(xx<x1)&(yy>=y0)&(yy<y1)
cloud=R(at(40,40));cloudF=N.binary_fill_holes(cloud|N.binary_dilation(cloud,iterations=2));piece('tl',[0,0,716,640],box(0,0,720,645),cloudF|(box(0,0,400,400)&R(at(40,40))|np.isin(comp,nine)))
trb=[1600,0,2388,625];sky=at(2250,60);inn=(lab>0)&(lab!=bg)&(lab!=sky)&box(1700,0,2388,625);piece('tr',trb,box(*trb),inn|np.isin(comp,two4))
blb=[0,1165,920,1668]
ring=R(at(223,1250))|R(at(20,1445));corner=at(5,1660)
piece('bl',blb,box(*blb),(R(27,33,34,35,36,42,43,44,29,30,31,32,37,38,39,40,47,28)|(hard&box(440,1500,900,1625)&False)))
grow=lambda m,k=4:N.binary_dilation(m,iterations=k)
mask('slot',blb,grow(R(29,30,31,32)));mask('hp',blb,grow(R(37,38,39,40)));mask('tube',blb,grow(hole(R(47))));mask('face',blb,grow(R(28)))
chb=[925,1465,1525,1625];piece('ch',chb,box(*chb),R(46,48,49,50),5);mask('cell',chb,grow(R(46,48,49,50)))
D=json.load(open('/home/claude/bl/hdig.json'));OUT['bd']={k:v['s'].split(',')[1] for k,v in D['bd'].items()};OUT['sd']={k:v['s'].split(',')[1] for k,v in D['sd'].items()}
json.dump(OUT,open('/home/claude/bl/hud.json','w'));import os;print('KB',os.path.getsize('/home/claude/bl/hud.json')//1024,'dots',len(dl))
