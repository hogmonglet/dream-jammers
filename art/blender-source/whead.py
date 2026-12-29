exec(open('/home/claude/bl/kit.py').read())
from mathutils.bvhtree import BVHTree
exec(open('/home/claude/bl/inlay.py').read())
GRP={}
def grp(n):
    global cur;cur=n;GRP[n]=[]
def part(n,f,mat,lo,hi,vx=.004,tg=900,**k):GRP[cur].append((n,f,mat,lo,hi,vx,tg,k))
def crv(P,n=30):
    P=[A(*p) for p in P];o=[]
    for i in range(len(P)-1):
        p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for u in np.linspace(0,1,max(3,n//(len(P)-1)+1))[:-1]:o.append(.5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u**3))
    return o+[P[-1]]
def tube(P,R,n=30,k=.006,flat=None):
    C=crv(P,n);r=np.interp(np.linspace(0,1,len(C)),np.linspace(0,1,len(R)),R);return U(chain([tuple(c) for c in C],list(r),flat),k)
to=lambda m:(lambda l:l%3+m*3)
