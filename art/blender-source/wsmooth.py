# smooth writer: real curved normals from the sculpt itself, colour edges cut crisp, light and shade carried as a soft per-vertex blend (no cut shading, no slivers to streak)
J={'q':25000,'s':1,'m':{}};tot=0
b64=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode()
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
SM=globals().get('SMOOTH',{})
for g_,PART in GRP.items():
    ALL=[(f,A(*lo)-.05,A(*hi)+.05) for _,f,_,lo,hi,_,_,_ in PART];PV=[];PN=[];PT=[];PL=[];PS=[];PH=[];off=0
    def world(p):
        d=np.full(len(p),.2)
        for f,lo,hi in ALL:
            m=((p>lo)&(p<hi)).all(1)
            if m.any():d[m]=np.minimum(d[m],f(p[m]))
        return d
    for n,f,mat,lo,hi,vx,tg,k in PART:
        vk,tk=SM.get(g_,(.85,1.5));V,T=mesh(f,lo,hi,vx*vk,int(tg*tk));lab=np.full(len(T),mat*3)
        for f_,nw,mx in k.get('fld',[]):
            V1,T1=split_near(V,T,f_,mx*(1.15 if mx<.0045 else 2.4),3 if mx<.0045 else 1);V1,T1,F1=iso(V1,T1,f_)
            b=BVHTree.FromPolygons(V.tolist(),T.tolist());l=lab[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]]
            lab=np.where(F1<0,nw(l),l);V,T=V1,T1
        # weld, drop empty triangles
        uq,iv=np.unique(np.round(V,5),axis=0,return_inverse=True);V=uq;T=iv.reshape(-1)[T];ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]);T=T[ok];lab=lab[ok]
        N=grad(f,V,.005 if g_=='body' else .0025);o=0
        for h,w in((.012,1),(.028,.8),(.055,.6)):o=o+w*np.clip((h-np.minimum(world(V+N*h),f(V+N*h)))/h,0,1)
        # settle the occlusion so it never speckles
        E=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]);E=np.concatenate([E,E[:,::-1]]);cn=np.maximum(np.bincount(E[:,0],minlength=len(V)),1)
        for _ in range(4):o=.5*o+.5*np.bincount(E[:,0],o[E[:,1]],len(V))/cn
        for _ in range(2):N=N+np.stack([np.bincount(E[:,0],N[E[:,1],i],len(V))/cn for i in range(3)],1)*.6;N/=np.linalg.norm(N,axis=1)[:,None]
        d=N@L;s=ss(-.30,.34,d*.55+.20-(o/2.4)*.95);hl=ss(.66,1.02,d)
        key=T.reshape(-1).astype(np.int64)*64+np.repeat(lab//3,3);u,i1,iv=np.unique(key,return_index=True,return_inverse=True);vi=T.reshape(-1)[i1]
        PV.append(V[vi]);PN.append(N[vi]);PL.append(np.repeat(lab//3,3)[i1]);PS.append(s[vi]*255);PH.append(np.where(np.repeat(lab%3,3)[i1]==2,255,hl[vi]*255));PT.append(iv.reshape(-1,3)+off);off+=len(vi);tot+=len(T);print(g_,n,len(T),len(vi),end='; ',flush=True)
    c=np.concatenate;J['m'][g_]=[b64(np.round(c(PV)*J['q']).reshape(-1),'<i2'),b64(np.round(c(PN)*127).reshape(-1),'i1'),b64(c(PL),'u1'),b64(c(PS),'u1'),b64(c(PH),'u1'),b64(c(PT).reshape(-1),'<u2')]
print('\ntotal',tot);json.dump(J,open('/home/claude/bl/'+NAME+'.json','w'))
