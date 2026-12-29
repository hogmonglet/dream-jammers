import sys;sys.path.insert(0,'/home/claude/bl')
from core import *
import json,base64,pickle
# forward = -z, right = +x (the sketch shows the gun's right side)
L=A(.42,.80,-.30);L/=np.linalg.norm(L)
def poly2(P):
    P=np.array(P,float);Q=np.roll(P,-1,0)
    def f(u,v):
        d=np.full(len(u),9.);s=np.ones(len(u))
        for a,b in zip(P,Q):
            e=b-a;wx=u-a[0];wy=v-a[1];h=np.clip((wx*e[0]+wy*e[1])/max(e@e,1e-12),0,1);d=np.minimum(d,np.hypot(wx-e[0]*h,wy-e[1]*h))
            c1=v>=a[1];c2=v<b[1];c3=e[0]*wy>e[1]*wx;s=np.where((c1&c2&c3)|(~c1&~c2&~c3),-s,s)
        return d*s
    return f
def rev(ax,prof,rd=.004,c=(0,0,0)):    # prof: [(axis position, radius)...] closed down to the axis, edges rounded by rd
    p2=poly2([(prof[0][0],-.02)]+list(prof)+[(prof[-1][0],-.02)]);c=A(*c);o=[i for i in range(3) if i!=ax]
    pp=[];return lambda p:p2(p[:,ax]-c[ax],np.hypot(p[:,o[0]]-c[o[0]],p[:,o[1]]-c[o[1]]))-0
def cyl(ax,c,r,h,rd=.006):
    o=[i for i in range(3) if i!=ax];c=A(*c)
    def f(p):
        q=p-c;x=np.hypot(q[:,o[0]],q[:,o[1]])-r+rd;y=np.abs(q[:,ax])-h+rd;return np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-rd
    return f
def ring(ax,c,R,wr,h,rd=.004):         # flat ring: mid radius, half width, half height
    o=[i for i in range(3) if i!=ax];c=A(*c)
    def f(p):
        q=p-c;x=np.abs(np.hypot(q[:,o[0]],q[:,o[1]])-R)-wr+rd;y=np.abs(q[:,ax])-h+rd;return np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-rd
    return f
def R3(ax,a):
    c,s=np.cos(a),np.sin(a);return {0:A([1,0,0],[0,c,-s],[0,s,c]),1:A([c,0,s],[0,1,0],[-s,0,c]),2:A([c,-s,0],[s,c,0],[0,0,1])}[ax]
def box(c,h,rd=.01,rot=None):
    c,h=A(*c),A(*h)
    def f(p):
        q=p-c
        if rot is not None:q=q@rot
        q=np.abs(q)-h+rd;return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)-rd
    return f
def spin(f,ax,a,c=(0,0,0)):
    M=R3(ax,a);c=A(*c);return lambda p:f((p-c)@M+c)
mn=lambda *fs:(lambda p:np.min([f(p) for f in fs],0))
def turn(ax,P,n=40,close=False,ph=0):   # exact lathe of an open (or closed) profile [(axis position, radius)]
    P=[A(*q) for q in P];m=len(P);o=[i for i in range(3) if i!=ax];a=ph+2*np.pi*np.arange(n)/n;V=np.zeros((m*n,3))
    for i,(z,q) in enumerate(P):V[i*n:(i+1)*n,ax]=z;V[i*n:(i+1)*n,o[0]]=q*np.cos(a);V[i*n:(i+1)*n,o[1]]=q*np.sin(a)
    T=[]
    for i in range(m if close else m-1):
        j=(i+1)%m
        for k in range(n):
            l=(k+1)%n;x,y,z,w=i*n+k,i*n+l,j*n+k,j*n+l
            if P[i][1]>1e-6:T.append((x,y,z))
            if P[j][1]>1e-6:T.append((y,w,z))
    return V,np.array(T)
def bev(P,b=.006):                       # clip the inner corners of a profile
    P=[A(*q) for q in P];o=[P[0]]
    for i in range(1,len(P)-1):
        u,v=P[i-1]-P[i],P[i+1]-P[i];lu,lv=np.linalg.norm(u),np.linalg.norm(v);c=min(b,lu*.45,lv*.45)
        if abs(u@v/(lu*lv))>.97:o.append(P[i])
        else:o+=[P[i]+u/lu*c,P[i]+v/lv*c]
    return o+[P[-1]]
LT,MD,DS,DK,IN=0,1,2,3,4      # light, body grey, disc grey, dark, near-black
PART=[]                       # name, sdf, material, box, voxel, triangles, extra
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):PART.append((n,f,mat,lo,hi,vx,tg,k))
