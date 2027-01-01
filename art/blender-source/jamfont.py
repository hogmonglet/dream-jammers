# Colin's alphabet and numbers -> jamhand.ttf (docs/hud-alphabet-2027-01-01.png, docs/hud-numbers-2027-01-01.png). Caps only; lowercase points at the same shapes
import numpy as np,base64,os
from PIL import Image;from scipy import ndimage as N
from skimage import measure
from fontTools.fontBuilder import FontBuilder;from fontTools.pens.ttGlyphPen import TTGlyphPen
R='/home/claude/dream-jammers/docs/';CAP=700;WT=100   # WT = pen width in units; both sheets are brought to the same weight
def load(f):
    a=np.asarray(Image.open(R+f).convert('RGBA')).astype(float);m=a[...,3]/255*(1-np.clip((a[...,:3].max(2)-40)/170,0,1));l,n=N.label(m>.4,np.ones((3,3)));o=N.find_objects(l);return m,l,[(q[1].start,q[0].start,q[1].stop,q[0].stop,i+1) for i,q in enumerate(o) if (l[q]==i+1).sum()>60]
A,AL,AC=load('hud-alphabet-2027-01-01.png');D,DL,DC=load('hud-numbers-2027-01-01.png')
rows=[[],[],[],[],[]]
for c in AC:
    y=(c[1]+c[3])/2;rows[0 if y<330 else 1 if y<700 else 2 if y<1100 else 3 if y<1550 else 4].append(c)
for r in rows:r.sort()
G={}
q=rows[2];assert len(q)==10,len(q);G['?']=('A',q[6:8]);G['!']=('A',q[8:10]);del q[6:]
for g_ in '?!':   # thickening eats the gap above the dot, so the dot is lowered by as much as the pen grows
    b_,d_=sorted(G[g_][1],key=lambda c:c[1]);DY=17;x0,y0,x1,y1,n=d_;s_=AL[y0:y1,x0:x1]==n;v=np.where(s_,A[y0:y1,x0:x1],0);A[y0-2:y1+2,x0-2:x1+2]=0;AL[y0-2:y1+2,x0-2:x1+2]=0
    A[y0+DY:y1+DY,x0:x1]=v;AL[y0+DY:y1+DY,x0:x1]=np.where(s_,n,0);G[g_]=('A',[b_,(x0,y0+DY,x1,y1+DY,n)])
for r,t in zip(rows[:4],('ABCDEF','GHIJKL','MNOPQR','STUVW')):
    assert len(r)==len(t),(t,len(r))
    for c,ch in zip(r,t):G[ch]=('A',[c])
r=rows[4];assert len(r)==17,len(r)
for ch,q in(('%',[0,1,2]),('/',[3]),('-',[4]),('+',[5]),('X',[6]),('Y',[7]),('Z',[8]),('.',[9]),(',',[10]),(':',[11,12]),("'",[13]),('&',[14]),('[',[15]),(']',[16])):G[ch]=('A',[r[k] for k in q])
DC.sort();assert len(DC)==11
for c,ch in zip(DC,'0123456789'):G[ch]=('D',[c])
def pen_width(m):   # ink area over centre-line length
    from skimage.morphology import skeletonize
    b=m>.5;return b.sum()/skeletonize(b).sum()
SIDE={k:58 for k in 'BDEFHIKLMNPRU'};SIDE.update({k:30 for k in 'AVWYTXJ/'})
U=4
def outline(ch):
    sh,cs=G[ch];M,L=(A,AL) if sh=='A' else (D,DL);x0=min(c[0] for c in cs);y0=min(c[1] for c in cs);x1=max(c[2] for c in cs);y1=max(c[3] for c in cs);P=18
    sel=np.isin(L[y0-P:y1+P,x0-P:x1+P],[c[4] for c in cs]);m=np.where(N.binary_dilation(sel,iterations=2),M[y0-P:y1+P,x0-P:x1+P],0)
    alnum=ch.isalnum() or ch=='&';h=y1-y0;ref=h if alnum else 268.
    if not alnum and ch in '%/[]?!':ref=h
    grow=max(0,(WT*ref/CAP-PW[sh])/2)
    k=(CAP-0.)/(ref+2*grow) if (alnum or ch in '%/[]?!') else CAP/ref
    big=np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((m.shape[1]*U,m.shape[0]*U),Image.BICUBIC)).astype(float)/255;big=N.gaussian_filter(big,U*.55)
    ins=N.distance_transform_edt(big>.5);out=N.distance_transform_edt(big<=.5);sd=np.where(big>.5,-(ins-.5),out-.5)/U;f=N.gaussian_filter(grow-sd,U*.35)
    base={'.':y1+grow,',':r[10][1]+31+grow,':':r[12][3]+grow}.get(ch,y1+grow if (alnum or ch in '%/[]?!') else 1980.)
    C=[]
    for c in measure.find_contours(f,0):
        if len(c)<20:continue
        c=measure.approximate_polygon(c,U*.10);xs=c[:-1,1]/U-P+.5/U;ys=c[:-1,0]/U-P+.5/U+y0
        C.append([((x+grow)*k,(base-y)*k) for x,y in zip(xs,ys)])
    w=(x1-x0+2*grow)*k;return C,w
PW={'A':np.median([pen_width(np.where(AL[c[1]-3:c[3]+3,c[0]-3:c[2]+3]==c[4],A[c[1]-3:c[3]+3,c[0]-3:c[2]+3],0)) for r_ in rows[:4] for c in r_]),'D':np.median([pen_width(np.where(DL[c[1]-3:c[3]+3,c[0]-3:c[2]+3]==c[4],D[c[1]-3:c[3]+3,c[0]-3:c[2]+3],0)) for c in DC])};print('pen',PW)
area=lambda p:sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))/2
glyphs={};adv={};cm={}
def put(name,C,w,sb,code):
    p=TTGlyphPen(None)
    for c in C:
        pts=[(round(x+sb),round(y)) for x,y in c];p.moveTo(pts[0]);[p.lineTo(q) for q in pts[1:]];p.closePath()
    glyphs[name]=p.glyph();adv[name]=round(w+2*sb)
    for q in code:cm[q]=name
def fix(C):  # outer shapes clockwise, holes the other way, whatever the tracer gave
    from matplotlib.path import Path
    o=[]
    for i,c in enumerate(C):
        d=sum(Path(q).contains_point(c[0]) for j,q in enumerate(C) if j!=i);a=area(c);o.append(c if (a<0)==(d%2==0) else c[::-1])
    return o
put('.notdef',[],300,0,[]);put('space',[],300,0,[32,160])
for ch in G:
    C,w=outline(ch);C=fix(C);nm='u%04X'%ord(ch);put(nm,C,w,SIDE.get(ch,42),[ord(ch)]+([ord(ch.lower())] if ch.isalpha() else []))
    if ch=='-':
        S=lambda t:[[(x*t,y) for x,y in c] for c in C];put('endash',S(1.5),w*1.5,42,[0x2013]);put('emdash',S(2.2),w*2.2,42,[0x2014,0x2212][:1]);cm[0x2212]=nm
    if ch=='.':put('middot',[[(x,y+290) for x,y in c] for c in C],w,60,[0xB7,0x2022])
    if ch=="'":
        put('quotedbl',C+[[(x+w*1.35,y) for x,y in c] for c in C],w*2.35,42,[0x22,0x201C,0x201D]);cm[0x2019]=cm[0x2018]=nm
fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(list(glyphs));fb.setupCharacterMap(cm);fb.setupGlyf(glyphs);g=fb.font['glyf'];fb.setupHorizontalMetrics({n:(adv[n],getattr(g[n],'xMin',0) or 0) for n in glyphs});fb.setupHorizontalHeader(ascent=850,descent=-200);fb.setupNameTable({'familyName':'JamHand','styleName':'Regular'});fb.setupOS2(sTypoAscender=850,sTypoDescender=-200,usWinAscent=950,usWinDescent=250);fb.setupPost();fb.save('jamhand.ttf');print('font KB',os.path.getsize('jamhand.ttf')//1024,len(glyphs))
