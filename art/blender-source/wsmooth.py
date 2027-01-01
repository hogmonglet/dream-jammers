# smooth writer: real curved normals from the sculpt itself, colour edges cut crisp, light and shade carried as a soft per-vertex blend (no cut shading, no slivers to streak)
J={'q':25000,'s':1,'m':{}};tot=0
b64=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode()
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
SM=globals().get('SMOOTH',{});FINE=globals().get('FINE',1.15);ROUNDS=globals().get('ROUNDS',3);CREASE=globals().get('CREASE',0)
def thin(f,V,T,lab,tgt):
    # merge triangles on plain surface only: every vertex that touches a colour edge stays exactly where it is
    lo=np.full(len(V),10**6);hi=np.full(len(V),-1);fl=T.reshape(-1);ll=np.repeat(lab,3);np.minimum.at(lo,fl,ll);np.maximum.at(hi,fl,ll);B=lo!=hi
    free=(~B[T]).all(1).sum()
    if free<800:return V,T,lab
    me=bpy.data.meshes.new('t');me.from_pydata((V*10).tolist(),[],T.tolist());ul=np.unique(lab)
    for _ in ul:me.materials.append(bpy.data.materials.new('m'))
    me.polygons.foreach_set('material_index',np.searchsorted(ul,lab).astype('i4'));o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o)
    g=o.vertex_groups.new(name='w');g.add(np.where(~B)[0].tolist(),1.,'REPLACE');g.add(np.where(B)[0].tolist(),0.,'REPLACE')
    m=o.modifiers.new('d','DECIMATE');m.vertex_group='w';m.vertex_group_factor=1000;m.ratio=min(1,(len(T)-free+min(free,tgt*1.15))/len(T))
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();V1=np.array([x.co[:] for x in e.vertices])/10;e.calc_loop_triangles();T1=np.array([x.vertices[:] for x in e.loop_triangles]);l1=ul[np.array([x.material_index for x in e.loop_triangles])];bpy.data.objects.remove(o)
    from scipy.spatial import cKDTree
    lost=(cKDTree(V1).query(V[B])[0]>1e-4).sum() if B.any() else 0;print('<thin',len(T),'->',len(T1),'edge points moved',lost,'of',B.sum(),'>',end=' ')
    return V1,T1,l1
KEEPOFF=.8
for g_,PART in GRP.items():
    ALL=[(f,A(*lo)-.05,A(*hi)+.05) for _,f,_,lo,hi,_,_,_ in PART];PV=[];PN=[];PT=[];PL=[];PS=[];PH=[];off=0
    def world(p):
        d=np.full(len(p),.2)
        for f,lo,hi in ALL:
            m=((p>lo)&(p<hi)).all(1)
            if m.any():d[m]=np.minimum(d[m],f(p[m]))
        return d
    for n,f,mat,lo,hi,vx,tg,k in PART:
        vk,tk=SM.get(g_,SM.get('*',(.85,1.5)));V,T=mesh(f,lo,hi,vx*vk,int(tg*tk));lab=np.full(len(T),mat*3)
        for f_,nw,mx in k.get('fld',[]):
            V1,T1=split_near(V,T,f_,mx*(globals().get('FINEG',{}).get(g_,FINE) if mx<.0045 else 2.4),ROUNDS if mx<.0045 else 1);V1,T1,F1=iso(V1,T1,f_)
            b=BVHTree.FromPolygons(V.tolist(),T.tolist());l=lab[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]]
            lab=np.where(F1<0,nw(l) if callable(nw) else nw,l);V,T=V1,T1
        # weld, drop empty triangles
        uq,iv=np.unique(np.round(V,5),axis=0,return_inverse=True);V=uq;T=iv.reshape(-1)[T];ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]);T=T[ok];lab=lab[ok]
        # leave out what is buried inside a neighbouring part
        if len(PART)>1:
            c_=V[T].mean(1);bur=np.zeros(len(T),bool);q_=V[T]
            for (n2,f2,*r_),(_,l2,h2) in zip(PART,ALL):
                if n2==n:continue
                m=((c_>l2)&(c_<h2)).all(1)
                if m.any():bur[np.where(m)[0]]|=(f2(c_[m])<-.004)&(f2(q_[m][:,0])<-.002)&(f2(q_[m][:,1])<-.002)&(f2(q_[m][:,2])<-.002)
            if bur.any():T=T[~bur];lab=lab[~bur];us,iv=np.unique(T,return_inverse=True);V=V[us];T=iv.reshape(-1,3)
            if not len(T):continue
        if k.get('fld') and len(T)>2200 and g_!='body':V,T,lab=thin(f,V,T,lab,tg*tk)
        N=grad(f,V,.005 if g_=='body' else .0025);o=0
        for h,w in((.012,1),(.028,.8),(.055,.6)):o=o+w*np.clip((h-np.minimum(world(V+N*h),f(V+N*h)))/h,0,1)
        # settle the occlusion so it never speckles
        E=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]);E=np.concatenate([E,E[:,::-1]]);cn=np.maximum(np.bincount(E[:,0],minlength=len(V)),1)
        for _ in range(4):o=.5*o+.5*np.bincount(E[:,0],o[E[:,1]],len(V))/cn
        for _ in range(2):N=N+np.stack([np.bincount(E[:,0],N[E[:,1],i],len(V))/cn for i in range(3)],1)*.6;N/=np.linalg.norm(N,axis=1)[:,None]
        sp=np.zeros(T.size,int);CN=N[T].reshape(-1,3)
        if CREASE:
            # hard edges stay hard: a corner whose own side faces well away from the blended normal gets the normal of its side
            q=V[T];cc=q.mean(1,keepdims=True);ci=(q*.72+cc*.28).reshape(-1,3);own=grad(f,ci,.0016);vi_=T.reshape(-1);bad=(own*N[vi_]).sum(1)<CREASE;hot=np.unique(vi_[bad]);hs=np.zeros(len(V),bool);hs[hot]=True
            by={}
            for c_ in np.where(hs[vi_])[0]:by.setdefault(vi_[c_],[]).append(c_)
            for v_,cs in by.items():
                G_=[]
                for c_ in cs:
                    for g in G_:
                        if own[c_]@g[0]>CREASE:g[1].append(c_);break
                    else:G_.append([own[c_],[c_]])
                for k_,g in enumerate(G_):
                    m_=own[g[1]].sum(0);m_/=np.linalg.norm(m_)+1e-9
                    for c_ in g[1]:CN[c_]=m_;sp[c_]=k_+1
        vi_=T.reshape(-1);lc=np.repeat(lab,3);d=CN@L;s=ss(-.30,.34,d*.55+.20-(o[vi_]/2.4)*.95);hl=ss(.66,1.02,d);s=np.where(lc%3==1,0,s);hl=np.where(lc%3==2,1,np.where(lc%3==1,0,hl))
        key=(vi_.astype(np.int64)*256+lc)*32+np.minimum(sp,31);u,i1,iv=np.unique(key,return_index=True,return_inverse=True)
        PV.append(V[vi_[i1]]);PN.append(CN[i1]);PL.append(lc[i1]//3);PS.append(s[i1]*255);PH.append(hl[i1]*255);PT.append(iv.reshape(-1,3)+off);off+=len(i1);tot+=len(T);print(g_,n,len(T),len(i1),end='; ',flush=True)
    assert off<65536,(g_,off)
    c=np.concatenate;J['m'][g_]=[b64(np.round(c(PV)*J['q']).reshape(-1),'<i2'),b64(np.round(c(PN)*127).reshape(-1),'i1'),b64(c(PL),'u1'),b64(c(PS),'u1'),b64(c(PH),'u1'),b64(c(PT).reshape(-1),'<u2')]
print('\ntotal',tot);json.dump(J,open('/home/claude/bl/'+NAME+'.json','w'))
