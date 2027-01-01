# glyph 10 is the Q
# Colin's hand-drawn numbers (docs/hud-numbers-2027-01-01.png) into hud.json: nd = plain ink, bd = the same shapes heavier for the cloud, ob/of = outline and fill for numbers that sit on the game itself
import numpy as np,base64,io,json
from PIL import Image;from scipy import ndimage as N
a=np.asarray(Image.open('/home/claude/dream-jammers/docs/hud-numbers-2027-01-01.png').convert('RGBA')).astype(float)
al=a[...,3]/255*(1-np.clip((a[...,:3].max(2)-40)/170,0,1));l,n=N.label(al>.4,np.ones((3,3)));ob=[(o[1].start,o,i+1) for i,o in enumerate(N.find_objects(l)) if (l[o]==i+1).sum()>40];ob.sort(key=lambda t:t[0]);assert len(ob)==11
U=3;PAD=16;D=json.load(open('hud.json'))
def enc(m,v):
    A=Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8));A=A.resize((round(A.width*.62),round(A.height*.62)),Image.LANCZOS);b=io.BytesIO();Image.merge('LA',[Image.fromarray(np.full((A.height,A.width),v,np.uint8)),A]).save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
def enc2(ink,halo):
    f=lambda m:np.asarray((lambda A:A.resize((round(A.width*.62),round(A.height*.62)),Image.LANCZOS))(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)))).astype(float)/255
    i,h=f(ink),f(halo);al_=np.maximum(i,h);L=np.where(al_>0,255*(1-np.clip(i/np.maximum(al_,1e-3),0,1)),0);b=io.BytesIO();Image.merge('LA',[Image.fromarray(L.astype(np.uint8)),Image.fromarray((al_*255).astype(np.uint8))]).save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
for k in('nd','bd','ob','of','sd'):D[k]={}
for d,(_,o,i) in enumerate(ob):
    m=np.pad(np.where(N.binary_dilation(l[o]==i,iterations=2),al[o],0),PAD);m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((m.shape[1]*U,m.shape[0]*U),Image.LANCZOS)).astype(float)/255
    dist=N.distance_transform_edt(m<.5)/U;g=lambda r:np.clip((r-dist)*U+.5,0,1)
    cut=lambda M,p:M[(PAD-p)*U:M.shape[0]-(PAD-p)*U,(PAD-p)*U:M.shape[1]-(PAD-p)*U]
    D['nd'][d]=enc(cut(m,0),0);D['bd'][d]=enc(cut(np.maximum(m,g(4.2)),5),0);D['of'][d]=enc(cut(np.maximum(m,g(2.2)),14),255);D['ob'][d]=enc2(cut(g(9),14),cut(g(12.5),14))
del D['sd'];json.dump(D,open('hud.json','w'));print('ok',sum(len(v) for k in('nd','bd','ob','of') for v in D[k].values())//1024,'KB')
