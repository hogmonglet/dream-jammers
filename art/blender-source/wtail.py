OUT=[];J={'q':25000,'m':{}};tot=0
def world(p):
    d=np.full(len(p),.2)
    for f,lo,hi in ALL:
        m=((p>lo)&(p<hi)).all(1)
        if m.any():d[m]=np.minimum(d[m],f(p[m]))
    return d
enc=lambda t,l:[base64.b64encode(np.round(t.reshape(-1)*J['q']).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
def carry(V0,T0,V1,T1,l):b=BVHTree.FromPolygons(V0.tolist(),T0.tolist());return l[[b.find_nearest(Vector(x))[2] for x in V1[T1].mean(1).tolist()]]
for g_,PART in GRP.items():
    ALL=[(f,A(*lo)-.05,A(*hi)+.05) for _,f,_,lo,hi,_,_,_ in PART];acc=[]
    for n,f,mat,lo,hi,vx,tg,k in PART:
        
        if 'tn' in k:
            V,T=k['tn'];q=V[T];nn=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]);T=T if (nn*grad(f,q.mean(1),.003)).sum()>0 else T[:,::-1]
            if 'inward' in k:cc=q.mean(1);w=(nn*np.stack([-cc[:,0],-cc[:,1],np.full(len(cc),.02)],1)).sum();T=k['tn'][1] if w>0 else k['tn'][1][:,::-1]
        else:V,T=mesh(f,lo,hi,vx,tg)
        c=V[T].mean(1);bur=np.zeros(len(T),bool)
        for (n2,f2,*r),(_,l2,h2) in zip(PART,ALL):
            if n2==n:continue
            m=((c>l2)&(c<h2)).all(1)
            if m.any():q=V[T[m]];bur[np.where(m)[0]]|=(f2(c[m])<-.004)&(f2(q[:,0])<-.002)&(f2(q[:,1])<-.002)&(f2(q[:,2])<-.002)
        T=T if 'keep' in k else T[~bur];d3=.0022 if vx<.003 else .003
        def sh(p):
            g=grad(f,p,d3);o=0
            for h,w in((.012,1),(.028,.8),(.055,.6)):o=o+w*np.clip((h-(f(p+g*h) if 'keep' in k else np.minimum(world(p+g*h),f(p+g*h))))/h,0,1)
            if 'sf' in k:g=grad(k['sf'],p,d3);o=0
            return ((g@L)*.55+.20-(o/2.4)*.95)*.02
        V,T=(split_near(V,T,sh,.022,2) if 'tn' in k else refine(V,T,f,sh,max(.019,vx*4),2));V,T,F=iso(V,T,sh);lab=(F<0).astype(int)
        if mat in HIM and len(T)>150 and 'sf' not in k:
            hf=lambda p:(.875-grad(f,p,d3)@L)*.02
            V1,T1=(split_near(V,T,hf,.024,2) if 'tn' in k else refine(V,T,f,hf,max(.016,vx*3.5),1));V1,T1,F1=iso(V1,T1,hf);l1=carry(V,T,V1,T1,lab);lab=np.where((F1<0)&(l1==0),2,l1);V,T=V1,T1
        lab=lab+mat*3
        def paint(fld,new,mx,rounds=3,only=None):
            global V,T,lab
            V1,T1=split_near(V,T,fld,mx,rounds);V1,T1,F1=iso(V1,T1,fld);l=carry(V,T,V1,T1,lab);m=F1<0
            if only is not None:m&=only(V1[T1].mean(1))
            lab=np.where(m,new,l) if not callable(new) else np.where(m,new(l),l);V,T=V1,T1
        if 'chips' in k:paint(lambda p:np.min([np.linalg.norm((p-A(*c0))*A(*sq),axis=1)-r0+.003*wob(p,90,3) for c0,r0,sq in k['chips']],0),DS*3+2,.009,3)
        for ln,m_,mx in k.get('lines',[]):paint((lambda p,ln=ln:seglines(p,ln)),m_,mx,4)
        for f_,nw,mx in k.get('fld',[]):paint(f_,nw,mx,3)
        if 'lab' in k:lab=k['lab'](V[T].mean(1),lab)
        if 'dense' in k:
            t,l=simplify(V[T],lab,13);q=t.reshape(-1,3);uq,iv=np.unique(np.round(q,6),axis=0,return_inverse=True);V,T=uq,iv.reshape(-1,3);lab=l
            for _ in range(5):
                V1,T1=split(V,T,lambda a,b:np.where(np.linalg.norm(V[a]-V[b],axis=1)>k['dense'],.5,np.nan))
                if len(T1)==len(T):break
                lab=carry(V,T,V1,T1,lab);V,T=V1,T1
            t,l=V[T],lab
        else:t,l=simplify(V[T],lab,k['ang'] if 'ang' in k else 4 if 'tn' in k else 26 if vx<.0033 else SMO.get(g_,17))
        acc.append((t,l));OUT.append((g_,n,t,l));tot+=len(t);print(g_,n,len(t),end='; ',flush=True)
    byn={p[0]:q for p,q in zip(PART,acc)}
    for n,go in EXTRA.get(g_,[]):
        t,l=go(byn);acc.append((t,l));OUT.append((g_,n,t,l));tot+=len(t);print(g_,n,len(t),end='; ')
    J['m'][g_]=enc(np.concatenate([a for a,_ in acc]),np.concatenate([b for _,b in acc]))
print('\ntotal',tot);json.dump(J,open('/home/claude/bl/'+NAME+'.json','w'));pickle.dump(OUT,open('/home/claude/bl/'+NAME+'.pkl','wb'))
