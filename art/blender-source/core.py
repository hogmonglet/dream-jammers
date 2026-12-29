# shared modelling kit: analytic shapes blended into one skin, meshed by OpenVDB, reduced by Blender,
# then the drawn shadow shapes are cut into the mesh so they stay crisp in any engine
import sys, numpy as np, bpy, bmesh
sys.path.append("/tmp/bv/lib/python3.13/site-packages/bpy/5.3/python/lib/python3.13/site-packages")
import openvdb
from mathutils import Vector
A=lambda *v:np.array(v,float)
def ell(c,r,rot=None):
    c,r=A(*c),A(*r)
    def f(p):
        q=p-c
        if rot is not None:q=q@rot
        k0=np.linalg.norm(q/r,axis=1);k1=np.linalg.norm(q/(r*r),axis=1);return np.where(k1<1e-9,-r.min(),k0*(k0-1)/np.maximum(k1,1e-9))
    return f
def cap(a,b,ra,rb,flat=None):   # tapered capsule, optional flattening scale per axis
    a,b=A(*a),A(*b);s=A(*(flat or(1,1,1)));a_,b_=a/s,b/s;m=s.min()
    def f(p):
        q=p/s-a_;d=b_-a_;h=np.clip(q@d/(d@d),0,1);return(np.linalg.norm(q-h[:,None]*d,axis=1)-(ra+(rb-ra)*h))*m
    return f
def chain(pts,rs,flat=None):return [cap(pts[i],pts[i+1],rs[i],rs[i+1],flat) for i in range(len(pts)-1)]
def smin(a,b,k):
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*h*k/6
def U(fs,k):
    def f(p):
        d=fs[0](p)
        for g in fs[1:]:d=smin(d,g(p),k)
        return d
    return f
def sub(f,g,k=.01):return lambda p:-smin(-f(p),g(p),k)
def inter(f,g,k=.004):return lambda p:-smin(-f(p),-g(p),k)
def mirx(f):return lambda p:f(p*A(-1,1,1))
def grad(f,p,e=.0015):
    g=np.stack([f(p+A(*(e*np.eye(3)[i])))-f(p-A(*(e*np.eye(3)[i]))) for i in range(3)],1);return g/np.maximum(np.linalg.norm(g,axis=1),1e-9)[:,None]
def ao(f,p,n,hs=(.02,.045,.08,.12)):
    o=0;w=1;t=0
    for h in hs:o=o+w*np.clip((h-f(p+n*h))/h,0,1);t+=w;w*=.75
    return 1-o/t
def seglines(p,lines):   # signed-ish distance to painted strokes: [(points, half width start, half width end)]
    d=np.full(len(p),9.)
    for pts,w0,w1 in lines:
        P=[A(*q) for q in pts];n=len(P)-1
        for i in range(n):
            a,b=P[i],P[i+1];ab=b-a;h=np.clip((p-a)@ab/(ab@ab),0,1);u=(i+h)/n;w=w0+(w1-w0)*u;w=w*np.minimum(1,np.minimum(u,1-u)*5+.25)
            d=np.minimum(d,np.linalg.norm(p-a-h[:,None]*ab,axis=1)-w)
    return d
def mesh(f,lo,hi,vx,target):
    lo,hi=A(*lo),A(*hi);n=np.ceil((hi-lo)/vx).astype(int)+1;ax=[lo[i]+vx*np.arange(n[i]) for i in range(3)]
    G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3);d=np.empty(len(G))
    for i in range(0,len(G),400000):d[i:i+400000]=f(G[i:i+400000])
    g=openvdb.FloatGrid(9.);g.copyFromArray(d.reshape(n).astype(np.float32));g.transform=openvdb.createLinearTransform(vx)
    v,t,q=g.convertToPolygons(isovalue=0.);v=v+lo
    T=np.concatenate([t.reshape(-1,3),q[:,[0,1,2]],q[:,[0,2,3]]]).astype(int)
    me=bpy.data.meshes.new('t');me.from_pydata(v.tolist(),[],T.tolist());o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o)
    m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,target/len(T))
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();V=np.array([x.co[:] for x in e.vertices]);e.calc_loop_triangles();T=np.array([x.vertices[:] for x in e.loop_triangles])
    bpy.data.objects.remove(o)
    for _ in range(2):V=V-grad(f,V)*f(V)[:,None]*.9     # settle vertices back on the true surface
    c=V[T];n=np.cross(c[:,1]-c[:,0],c[:,2]-c[:,0]);s=(n*grad(f,c.mean(1))).sum(1).sum()
    return V,(T if s>0 else T[:,::-1])
def split(V,T,pick):   # pick(a,b)-> t in (0,1) or nan per edge; retriangulate without cracks
    E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);u,inv=np.unique(E,axis=0,return_inverse=True);inv=inv.reshape(-1);t=pick(u[:,0],u[:,1]);ok=~np.isnan(t)
    idx=np.full(len(u),-1);idx[ok]=len(V)+np.arange(ok.sum());N=V[u[ok,0]]*(1-t[ok,None])+V[u[ok,1]]*t[ok,None];V=np.concatenate([V,N]);n=len(T);e=idx[inv].reshape(3,n).T;o=[]
    for (a,b,c),(ab,bc,ca) in zip(T.tolist(),e.tolist()):
        k=(ab>=0)+(bc>=0)+(ca>=0)
        if k==0:o.append((a,b,c));continue
        if k==3:o+=[(a,ab,ca),(ab,b,bc),(ca,bc,c),(ab,bc,ca)];continue
        while (k==1 and ab<0) or (k==2 and ca>=0):a,b,c,ab,bc,ca=b,c,a,bc,ca,ab
        if k==1:o+=[(a,ab,c),(ab,b,c)]
        else:o+=[(ab,b,bc),(a,ab,bc),(a,bc,c)]
    return V,np.array(o)
def refine(V,T,f,fld,mx,rounds=2):
    for _ in range(rounds):
        F=fld(V)
        def pick(a,b):
            L=np.linalg.norm(V[a]-V[b],axis=1);near=(np.minimum(np.abs(F[a]),np.abs(F[b]))<L*.9)|(F[a]*F[b]<0);return np.where((L>mx)&near,.5,np.nan)
        n=len(V);V,T=split(V,T,pick);N=V[n:]
        if len(N):V[n:]=N-grad(f,N)*f(N)[:,None]
    return V,T
def iso(V,T,fld):
    F=fld(V).copy()
    E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);E=np.unique(E,axis=0);a,b=E.T
    for _ in range(2):   # snap near-hits to avoid slivers
        with np.errstate(all='ignore'):t=F[a]/(F[a]-F[b])
        cr=F[a]*F[b]<0;F[a[cr&(t<.14)]]=0;F[b[cr&(t>.86)]]=0
    def pick(a,b):
        with np.errstate(all='ignore'):t=F[a]/(F[a]-F[b])
        return np.where(F[a]*F[b]<0,t,np.nan)
    n=len(V);V,T=split(V,T,pick);F=np.concatenate([F,np.zeros(len(V)-n)]);return V,T,F[T].sum(1)
def soup(V,T,lab):return V[T],np.asarray(lab,int)
def to_bm(tris,lab):
    bm=bmesh.new();L=bm.faces.layers.int.new('lab');V,ix=np.unique(np.round(tris.reshape(-1,3),6),axis=0,return_inverse=True);vs=[bm.verts.new(v) for v in V.tolist()]
    for t,l in zip(ix.reshape(-1,3).tolist(),lab.tolist()):
        if len(set(t))==3:
            try:bm.faces.new([vs[i] for i in t])[L]=l
            except ValueError:pass
    return bm,L
def cut(bm,L,co,no,capl):    # keep the side opposite to `no`, cap the hole
    r=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],dist=1e-5,plane_co=Vector(co),plane_no=Vector(no),clear_outer=True)
    ed=[e for e in r['geom_cut'] if isinstance(e,bmesh.types.BMEdge) and e.is_boundary]
    if ed:
        q=bmesh.ops.triangle_fill(bm,use_beauty=True,use_dissolve=False,edges=ed,normal=Vector(no))
        for g in q['geom']:
            if isinstance(g,bmesh.types.BMFace):g[L]=capl
def from_bm(bm,L):
    bmesh.ops.triangulate(bm,faces=bm.faces[:]);t=np.array([[v.co[:] for v in f.verts] for f in bm.faces]).reshape(-1,3,3);l=np.array([f[L] for f in bm.faces],int);return t,l
def simplify(t,l,ang,ratio=1.):
    """merge near-flat triangles, never across a painted shadow edge"""
    bm,Ly=to_bm(t,l);me=bpy.data.meshes.new('s')
    for i in range(1400):me.materials.append(None)
    for f in bm.faces:f.material_index=min(1399,f[Ly])
    bm.to_mesh(me);bm.free();o=bpy.data.objects.new('s',me);bpy.context.collection.objects.link(o)
    m=o.modifiers.new('p','DECIMATE');m.decimate_type='DISSOLVE';m.angle_limit=np.radians(ang);m.delimit={'MATERIAL'}
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();e.calc_loop_triangles();V=np.array([v.co[:] for v in e.vertices]);T=np.array([x.vertices[:] for x in e.loop_triangles]);lab=np.array([e.polygons[x.polygon_index].material_index for x in e.loop_triangles])
    bpy.data.objects.remove(o);return V[T],lab
# ================= ORGANIC BREAKUP =================
# pieces are shallow scoops with wandering torn edges, lifted off a layer of flesh that follows the body
def wob(p,f,s):
    o=0;a=1
    for k in range(3):
        q=p*f*(1.9**k);o=o+a*(np.sin(q[:,0]*1.0+q[:,1]*1.7+s*1.3+k)*np.cos(q[:,1]*1.1-q[:,2]*1.5+s*2.1)+np.sin(q[:,2]*1.3+q[:,0]*.8+s*.7+k*2));a*=.5
    return o/2.4
def warp(p,amp,fr,s=0):return p+amp*np.stack([wob(p,fr,s+1),wob(p,fr,s+5),wob(p,fr,s+9)],1)
def split_near(V,T,fld,mx,rounds=2):
    for _ in range(rounds):
        F=fld(V)
        def pick(a,b):
            L=np.linalg.norm(V[a]-V[b],axis=1);return np.where((L>mx)&((np.minimum(np.abs(F[a]),np.abs(F[b]))<L*.7)|(F[a]*F[b]<0)),.5,np.nan)
        V,T=split(V,T,pick)
    return V,T
def organic(layers,F,cent,box,D,amp,fr,vx,mx,cutlab,seed=0,static=(),ang=16,capt=110,flesh=650,lo=None,hi=None,fleshlab=None,lip=.007):
    """layers: [(tris,labels)] closed skins; F: the body they sit on; box: [(co,no)] limits, outside is static.
    returns pieces {i:(tris,labels)}, statics {k:(...)}, pivots, flesh"""
    C=np.array(cent,float);n=len(C)
    def dist(p):q=warp(p,amp,fr,seed);return np.stack([np.linalg.norm(q-c,axis=1) for c in C],1)
    def lim(p):q=warp(p,amp,fr,seed+3);return [((q-A(*co))@(A(*no)/np.linalg.norm(no))) for co,no in box]
    def G(i):
        def g(p):d=dist(p);o=np.delete(d,i,1).min(1);r=(d[:,i]-o)*.6
        def g(p):
            d=dist(p);r=(d[:,i]-np.delete(d,i,1).min(1))*.6
            for h in lim(p):r=np.maximum(r,h)
            return r
        return g
    out={i:[] for i in range(n)};st={k:[] for k in range(len(box))}
    for t,l in layers:
        V,ix=np.unique(np.round(t.reshape(-1,3),6),axis=0,return_inverse=True);T=ix.reshape(-1,3);keep=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]);T=T[keep];lab=l[keep]
        def carry(V0,T0,V1,T1,lab):   # labels follow triangles through a split: nearest old triangle by plane + inside test
            from mathutils.bvhtree import BVHTree
            b=BVHTree.FromPolygons(V0.tolist(),T0.tolist());c=V1[T1].mean(1);return lab[[b.find_nearest(Vector(x))[2] for x in c.tolist()]]
        flds=[(lambda p,k=k:lim(p)[k]) for k in range(len(box))]+[G(i) for i in range(n)]
        V1,T1=V,T
        for f in flds:
            V1,T1=split_near(V1,T1,f,mx,2);V1,T1,_=iso(V1,T1,f)
        lab1=carry(V,T,V1,T1,lab);c=V1[T1].mean(1);who=dist(c).argmin(1)
        for k,h in enumerate(lim(c)):who=np.where(h>0,n+k,who)
        # simplify once, with every torn edge held fixed, so neighbours still meet exactly
        t2,l2=simplify(V1[T1],lab1+who*32,ang)
        for i in range(n+len(box)):
            m=l2//32==i
            if m.any():(out if i<n else st)[i if i<n else i-n].append((t2[m],l2[m]%32))
    Df=lambda p:D*(1+.30*wob(p,fr*.8,seed+7))
    lo=A(*lo) if lo is not None else np.min([t.reshape(-1,3).min(0) for t,_ in layers],0)-.02;hi=A(*hi) if hi is not None else np.max([t.reshape(-1,3).max(0) for t,_ in layers],0)+.02
    piv=[];P={}
    for i in range(n):
        ts=[a for a,_ in out[i]];o=np.concatenate(ts).reshape(-1,3).mean(0) if ts else C[i];piv.append(tuple(o))
        if i in static:P[i]=out[i];continue
        g=G(i);S=lambda p:-smin(-(-smin(-(F(p)+lip*.8),-g(p),.012)),F(p)+Df(p),.022)
        pts=np.concatenate(ts).reshape(-1,3);a,b=pts.min(0)-D*1.4,pts.max(0)+D*1.4
        try:
            V,T=mesh(S,a,b,vx,capt*3);c=V[T].mean(1);m=F(c)<-lip*1.12
            if m.sum()>3:out[i].append((V[T[m]],np.full(m.sum(),cutlab)))
        except Exception as e:print('cap',i,e)
        P[i]=out[i]
    fl=None
    if flesh:
        f2=lambda p:F(p)+Df(p)+.006
        V,T=mesh(f2,lo,hi,vx*1.3,flesh);k=lambda p:wob(p,fr*2.2,seed+11)*.02+.004;V,T,Fk=iso(V,T,k);fl=(V[T],np.where(Fk<0,(fleshlab or(cutlab,cutlab))[1],(fleshlab or(cutlab,cutlab))[0]))
    J=lambda v:(np.concatenate([a for a,_ in v]),np.concatenate([b for _,b in v]).astype(int)) if v else (np.zeros((0,3,3)),np.zeros(0,int))
    return {i:J(P[i]) for i in P},{k:J(st[k]) for k in st},piv,fl
