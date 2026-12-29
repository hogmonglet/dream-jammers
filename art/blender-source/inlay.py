
# ---- crisp inlays: flat shapes laid on a surface. to3(u,v) lifts 2D art to 3D, then it settles onto the skin
from mathutils.geometry import tessellate_polygon
EXTRA={};SMO={};HIM=()
def lay(tris2,to3,part,side,lab,eps=.0010,mx=.009):
    T=np.array(tris2,float).reshape(-1,3,2);side=A(*side)
    while True:
        e=np.stack([np.linalg.norm(T[:,i]-T[:,(i+1)%3],axis=1) for i in range(3)],1);k=e.argmax(1);big=e.max(1)>mx
        if not big.any():break
        o=[T[~big]]
        for i in range(3):
            q=T[big&(k==i)]
            if len(q):a,b,c=q[:,i],q[:,(i+1)%3],q[:,(i+2)%3];m=(a+b)/2;o+=[np.stack([a,m,c],1),np.stack([m,b,c],1)]
        T=np.concatenate(o)
    def go(acc):
        t=acc[part][0];b=BVHTree.FromPolygons(t.reshape(-1,3).tolist(),np.arange(len(t)*3).reshape(-1,3).tolist());V=np.array([to3(u,v) for u,v in T.reshape(-1,2)],float);ok=np.ones(len(V),bool)
        for j,p in enumerate(V):
            h=b.ray_cast(Vector(p+side*.3),Vector(-side))
            if h[0] is None or h[1]@Vector(side)<.18:ok[j]=False
            else:V[j]=A(*h[0])+side*eps
        V=V.reshape(-1,3,3)[ok.reshape(-1,3).all(1)];n=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0])@side;V[n<0]=V[n<0][:,::-1];return V,np.full(len(V),lab)
    return go
def polyT(P):return [[P[i] for i in t] for t in tessellate_polygon([[Vector((x,y,0)) for x,y in P]])]
def ribT(P,W):       # tapered stroke
    P=np.array(P,float);d=np.gradient(P,axis=0);d/=np.linalg.norm(d,axis=1)[:,None];n=np.stack([-d[:,1],d[:,0]],1);a=P+n*np.array(W)[:,None];b=P-n*np.array(W)[:,None];o=[]
    for i in range(len(P)-1):o+=[[a[i],b[i],b[i+1]],[a[i],b[i+1],a[i+1]]]
    return o
def disT(c,r,n=10):return [[c,(c[0]+r*np.cos(i/n*6.2832),c[1]+r*np.sin(i/n*6.2832)),(c[0]+r*np.cos((i+1)/n*6.2832),c[1]+r*np.sin((i+1)/n*6.2832))] for i in range(n)]
def curl(p,a,s,L,k0,k1,w0,w1,n=22,dot=0):   # a tendril whose curvature tightens towards the tip
    P=[A(*p)];h=a
    for i in range(n):u=(i+.5)/n;h+=s*(k0+(k1-k0)*u**2.2)*L/n;P.append(P[-1]+A(np.cos(h),np.sin(h))*L/n)
    o=ribT(P,np.linspace(w0,w1,n+1))
    return o+(disT(P[-1],dot) if dot else [])
def leaf(p,a,L,w,bend=.25):    # two halves of a pointed leaf: (lit half, other half)
    t=np.linspace(0,1,7);c=np.cos(a);s=np.sin(a);prof=np.sin(np.pi*t**.72)*w;mid=bend*L*.5*np.sin(np.pi*t)
    f=lambda x,y:(p[0]+c*x-s*y,p[1]+s*x+c*y);M=[f(L*x,m) for x,m in zip(t,mid)];U=[f(L*x,m+q) for x,m,q in zip(t,mid,prof)];D=[f(L*x,m-q) for x,m,q in zip(t,mid,prof)];o=[[],[]]
    for i in range(6):
        for k,E in enumerate((U,D)):o[k]+=[[M[i],E[i],E[i+1]],[M[i],E[i+1],M[i+1]]]
    return o
