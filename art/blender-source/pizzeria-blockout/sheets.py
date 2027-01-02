import json,math
P=json.load(open('/tmp/pz/pts.json'));W,H=2388,1668;INK='#3a3a42';TE='#0f8f86';CO='#e2574c';BL='#3d7fd6'
def page(title,sub,body):
    return f'''<svg class=s xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox="0 0 {W} {H}"><rect width={W} height={H} fill="#fff"/><text x=60 y=92 class=t>{title}</text><text x=62 y=134 class=n>{sub}</text>{body}</svg>'''
def T(x,y,s,c='n',a='start',f=INK,r=0): return ''.join(f'<text x="{x}" y="{y+i*34}" class="{c}" text-anchor="{a}" fill="{f}"'+(f' transform="rotate({r} {x} {y})"' if r else '')+f'>{l}</text>' for i,l in enumerate(s.split('|')))
def lead(x1,y1,x2,y2,c=TE): return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{c}" stroke-width=3 fill=none /><circle cx={x2} cy={y2} r=6 fill="{c}"/>'
class Plan:
    def __init__(s,cx,cz,k): s.cx,s.cz,s.k=cx,cz,k;s.o=[]
    def X(s,x): return round(s.cx+x*s.k,1)
    def Z(s,z): return round(s.cz+z*s.k,1)
    def r(s,x0,z0,x1,z1,fill='#fff',st=INK,w=4,rx=0,d=''): s.o.append(f'<rect x={s.X(x0)} y={s.Z(z0)} width={round((x1-x0)*s.k,1)} height={round((z1-z0)*s.k,1)} fill="{fill}" stroke="{st}" stroke-width={w} rx={rx} {"stroke-dasharray=\"12 10\"" if d else ""}/>')
    def c(s,x,z,r,fill='#fff',st=INK,w=4,d=''): s.o.append(f'<circle cx={s.X(x)} cy={s.Z(z)} r={r*s.k} fill="{fill}" stroke="{st}" stroke-width={w} {"stroke-dasharray=\"12 10\"" if d else ""}/>')
    def p(s,pts,st=INK,w=4,fill='none',d='',z=0,e=''): s.o.append(f'<path d="M'+'L'.join(f'{s.X(a)} {s.Z(b)}' for a,b in pts)+('Z' if z else '')+f'" fill="{fill}" stroke="{st}" stroke-width={w} stroke-linejoin=round stroke-linecap=round {"stroke-dasharray=\"4 16\"" if d else ""} {e}/>')
    def raw(s,d,st=INK,w=4,fill='none',e=''): s.o.append(f'<path d="{d}" fill="{fill}" stroke="{st}" stroke-width={w} {e}/>')
    def t(s,x,z,l,c='n',a='middle',f=INK,r=0): s.o.append(T(s.X(x),s.Z(z),l,c,a,f,r))
    def wall(s,x0,z0,x1,z1): s.r(x0,z0,x1,z1,'#8d8f99',INK,3)
    def dim(s,x0,z0,x1,z1,l,off=(0,0)):
        s.p([(x0,z0),(x1,z1)],TE,2.5);v=abs(x1-x0)<.01
        for x,z in((x0,z0),(x1,z1)): s.p([(x-(.14 if v else 0),z-(0 if v else .14)),(x+(.14 if v else 0),z+(0 if v else .14))],TE,2.5)
        mx,mz=(x0+x1)/2+off[0],(z0+z1)/2+off[1];s.t(mx,mz-(0 if v else .14),l,'d','middle' if not v else ('end' if off[0]<0 else 'start'),TE)
    def common(s):
        # street furniture that is already there
        s.r(-9.45,1.55,-6.95,6.45,'#f4f4f6','#a5a6b0',3,14);s.t(-8.2,4.1,'PARKED|CAR','d',f='#85868f')
        s.r(-9.0,-3.05,-5.95,-.95,'#f4f4f6','#a5a6b0',3);s.t(-7.45,-1.9,'DUMPSTER','d',f='#85868f')
        s.c(-6.6,8.6,.30,'#ffe9b8','#d99a2b',4);s.t(-6.15,8.72,'RESTORE LAMP','d','start','#b57d1c')
        s.c(0,7.35,.9,'none',CO,4,1);s.t(1.15,8.1,'ENEMIES COME|IN HERE','d','start',CO)
        s.c(4.4,6.15,.42,'none',CO,4,1);s.t(5.0,6.3,'AND DROP OFF|THE ROOF HERE','d','start',CO)
        s.t(0,9.35,'S T R E E T','n','middle','#a5a6b0')
# ---------------- 1 current
p=Plan(900,790,86);p.r(-7,5.5,7,8.9,'#fafafa','none',0);p.r(-5.5,-5.5,5.5,5.5,'#fff','none',0)
p.wall(-5.5,5.2,-1.3,5.5);p.wall(1.3,5.2,5.5,5.5);p.wall(-5.5,-5.5,-4.7,-5.2);p.wall(-2.1,-5.5,5.5,-5.2);p.wall(-5.5,-5.5,-5.2,5.5);p.wall(5.2,-5.5,5.5,5.5)
for k in(-1,1):p.r(k*3.4-1.3,5.22,k*3.4+1.3,5.48,'#fff',INK,3);p.r(k*3.4-.7,2.0,k*3.4+.7,3.4);p.t(k*3.4,2.8,'TABLE','d')
p.r(-1.3,-1.35,5.1,-.65);p.t(1.9,-.9,'COUNTER  1.1 M HIGH','d');p.r(1.7,-4.85,4.1,-3.35);p.t(2.9,-4.0,'OVEN','d');p.c(-1.2,-3.4,.6,'#ffe9b8','#d99a2b');p.t(-1.2,-3.35,'CREEP|DISH','d')
p.t(0,1.6,'DINING ROOM');p.t(.6,-2.2,'KITCHEN');p.t(0,5.05,'DOOR','d');p.t(-3.4,-4.9,'BACK DOOR','d');p.common()
p.dim(-5.5,-6.15,5.5,-6.15,'11 M');p.dim(6.1,-5.5,6.1,5.5,'11 M',(.2,0));p.dim(-1.3,4.35,1.3,4.35,'2.6 M');p.dim(-4.7,-6.15+.0,-2.1,-6.15,'') if 0 else None;p.dim(-5.2,-.0,-1.3,-.0,'3.9 M')
b=''.join(p.o)+f'<image href="cur1.jpg" x=1640 y=190 width=690 height=388 /><image href="cur2.jpg" x=1640 y=600 width=690 height=388 />'
b+=T(1640,1060,'WHAT HAS TO STAY','h')+T(1640,1112,'• 11 x 11 m, same spot, facing the gate|• Front and back doors, at least 2.6 m wide|• Creep Dish waiting in the kitchen|• Furniture low enough to vault|• Walls above 1.1 m hide while you are inside,|   so the camera can see in')+T(1640,1370,'WHAT IS NOT WORKING','h')+T(1640,1422,'• Counter touches the right wall, so the|   kitchen corner is a dead end|• Oven is tucked off to one side|• From the street, only the sign says pizza')
s1=page('PIZZERIA: HOW IT IS NOW','Measured from the game. Street side is at the bottom.',b)
# ---------------- 2 remodel plan
p=Plan(900,790,86);p.r(-7,5.5,7,8.9,'#fafafa','none',0);p.r(-5.5,-5.5,5.5,5.5,'#fff','none',0)
for i in range(11):
    for j in range(7):
        if (i+j)%2==0:p.r(-5.2+i*.945,-.9+j*.945+.0-.0,-5.2+(i+1)*.945,min(5.2,-.9+(j+1)*.945),'#f5f5f7','none',0)
p.wall(-5.5,5.2,-1.5,5.5);p.wall(1.5,5.2,5.5,5.5);p.wall(-5.5,-5.5,-4.7,-5.2);p.wall(-2.1,-5.5,5.5,-5.2);p.wall(-5.5,-5.5,-5.2,5.5);p.wall(5.2,-5.5,5.5,.2);p.wall(5.2,2.8,5.5,5.5)
for k in(-1,1):p.r(k*3.95-.95,5.22,k*3.95+.95,5.48,'#fff',INK,3);p.r(min(k*1.5,k*2.5),5.5,max(k*1.5,k*2.5),6.6,'#cfd0d6',INK,4)
p.raw(f'M{p.X(-2.5)} {p.Z(6.6)}A{2.5*86} {1.05*86} 0 0 0 {p.X(2.5)} {p.Z(6.6)}',INK,3)
p.r(5.22,.2,5.95,2.8,'#fff',INK,3)
# booths
for z in(4.4,2.72,1.4):p.r(-5.2,z,-3.75,z+(.5 if z!=2.72 else .66),'#fff',INK,4,12)
for z in(3.5,2.0):p.r(-5.2,z,-3.9,z+.62,'#fff',INK,4,8)
p.t(-4.5,3.93,'BOOTH','d');p.t(-4.5,2.42,'BOOTH','d')
p.c(3.3,3.75,.62);p.t(3.3,3.83,'TABLE','d')
for a in(0.6,2.2,3.8,5.3):p.c(3.3+math.cos(a)*.95,3.75+math.sin(a)*.95,.20)
# curved bar with stools
p.raw(f'M{p.X(-1.4)} {p.Z(-.75)}Q{p.X(.7)} {p.Z(.65)} {p.X(2.8)} {p.Z(-.75)}L{p.X(2.8)} {p.Z(-1.4)}Q{p.X(.7)} {p.Z(-.15)} {p.X(-1.4)} {p.Z(-1.4)}Z',INK,4,'#fff')
p.t(.7,-.28,'COUNTER','d')
for x in(-.7,.25,1.2,2.1):p.c(x,.62-.18*(x-.7)**2*.9,.2)
# oven
p.c(.6,-3.75,1.45,'#fff3e0');p.c(.6,-3.75,1.05,'none',INK,2.5);p.raw(f'M{p.X(-.05)} {p.Z(-2.48)}L{p.X(-.05)} {p.Z(-2.2)}L{p.X(1.25)} {p.Z(-2.2)}L{p.X(1.25)} {p.Z(-2.48)}',INK,4,'#fff3e0');p.t(.6,-3.85,'BIG ROUND|OVEN');p.c(.6,-2.3,.34,'#ffe9b8','#d99a2b')
p.r(3.6,-5.1,5.1,-3.7);p.t(4.35,-4.35,'PREP|TABLE','d');p.r(4.1,-3.3,5.15,-2.4);p.t(4.62,-2.76,'FRIDGE','d');p.r(-2.05,-5.1,-1.0,-4.45,'#fff',INK,3);p.t(-1.52,-4.68,'BOXES','d')
p.common()
# the loop
lp=[(0,6.9),(0,4.2),(-1.2,2.3),(-2.6,.4),(-2.5,-1.4),(-1.2,-1.95),(1.0,-1.72),(3.2,-1.95),(4.0,-.6),(4.0,1.0),(4.6,1.5),(6.8,1.5)]
def sm(q):
    d=f'M{p.X(q[0][0])} {p.Z(q[0][1])}'
    for i in range(len(q)-1):
        a,b0,c,e=q[max(0,i-1)],q[i],q[i+1],q[min(len(q)-1,i+2)];d+=f'C{p.X(b0[0]+(c[0]-a[0])/6)} {p.Z(b0[1]+(c[1]-a[1])/6)} {p.X(c[0]-(e[0]-b0[0])/6)} {p.Z(c[1]-(e[1]-b0[1])/6)} {p.X(c[0])} {p.Z(c[1])}'
    return d
M='<defs><marker id=a viewBox="0 0 10 10" refX=7 refY=5 markerWidth=5 markerHeight=5 orient=auto-start-reverse><path d="M0 0L10 5L0 10Z" fill="%s"/></marker></defs>'%BL
p.raw(sm(lp),BL,6,'none','stroke-dasharray="3 17" stroke-linecap=round marker-end="url(#a)" marker-start="url(#a)"');p.raw(sm([(-2.5,-1.4),(-3.3,-3.0),(-3.4,-6.3)]),BL,6,'none','stroke-dasharray="3 17" stroke-linecap=round marker-end="url(#a)"')
p.raw(sm([(4.0,1.0),(2.8,2.1),(.9,2.1),(-1.2,2.3)]),BL,6,'none','stroke-dasharray="3 17" stroke-linecap=round ');p.t(-3.75,-5.75,'BACK DOOR','d','end');p.dim(-5.5,-6.75,5.5,-6.75,'11 M');p.dim(-1.5,4.9,1.5,4.9,'3 M',(.75,0));p.dim(2.85,.15,5.15,.15,'2.3 M',(-.6,0))
b=M+''.join(p.o)+lead(1640,310,p.X(.95),p.Z(-2.35))+lead(1640,560,p.X(4.9),p.Z(-.75))+lead(1640,735,p.X(5.95),p.Z(.7))+lead(1640,935,p.X(2.35),p.Z(5.9))
b+=T(1660,250,'GUN IN THE OVEN','h')+T(1660,300,'The Creep Dish sits in the mouth of a big oven,|straight ahead as you walk in. You can see the|glow from the street.')
b+=T(1660,500,'NO MORE DEAD END','h')+T(1660,550,'Counter pulled off the wall, so you can run|laps around it (blue line).')
b+=T(1660,700,'TAKE-OUT WINDOW: NEW','h')+T(1660,750,'Low sill, so you can dive out through it.|A third way out.')
b+=T(1660,890,'OVEN-MOUTH DOOR','h')+T(1660,940,'Wider than now: 3 m instead of 2.6.')
b+=T(1660,1080,'OPEN QUESTIONS','h')+T(1660,1130,'• Booths, or only small tables?|• Is there a memory in here, like the houses|   have? The back of the left wall is free.|• Is anyone behind the counter?')
b+=T(1660,1330,'Same size, same spot, same scale as sheet 1.|My proposal, nothing here is settled. Draw over|anything.','n',f='#85868f')
s2=page('PIZZERIA REMODEL: FLOOR PLAN','Street side is at the bottom. Low furniture can all be vaulted.',b)
# ---------------- 3 elevations
def elev(k,x,y,w):
    sc=w/2600;q=P[k];return f'<image href="{k}.png" x={x} y={y} width={w} height={2000*sc} style="mix-blend-mode:multiply"/>',lambda a,b0:(x+(q[0][0]+(q[1][0]-q[0][0])*a)*sc,y+(q[0][1]+(q[2][1]-q[0][1])*b0/3.8)*sc)
def man(x,y,m): # 1.8 m figure for scale
    return f'<g transform="translate({x} {y}) scale({m})" fill="none" stroke="{BL}" stroke-width={3/m}><circle cx=0 cy=-1.62 r=.17 /><path d="M-.24 -.78V-1.28Q-.24 -1.42 0 -1.42Q.24 -1.42 .24 -1.28V-.78M-.14 0V-.8H.14V0"/></g>'
K=76;w=2600*K/(2600/17.94);cf=688;cs=1890;yy=250
i1,f=elev('front',cf-w/2,yy,w);i2,g=elev('side',cs-w/2,yy,w);m=K;b='<g>'+i1+i2+'</g>';gy=f(0,0)[1]
b+=f'<path d="M40 {gy}H2340" stroke="#a5a6b0" stroke-width=3 />'
def vd(F,a,y0,y1,l,top=1):
    (x,ya),(_,yb)=F(a,y0),F(a,y1);return f'<path d="M{x} {ya}V{yb}M{x-10} {ya}h20M{x-10} {yb}h20" stroke="{TE}" stroke-width=2.5 />'+(T(x,yb-14,l,'d','middle',TE) if top else T(x+14,(ya+yb)/2,l,'d','start',TE))
b+=vd(f,-.2,0,3.0,'3 M',0)+vd(f,6.95,0,3.8,'3.8 M')+vd(f,7.75,0,8.9,'8.9 M')+man(f(1.0,0)[0],gy,m)
x,y=f(0,5.28);b+=T(x,y,'YOUR LETTERING HERE','h','middle','#b9bac2')
b+=T(688,1480,'FRONT','h','middle')+T(1890,1480,'RIGHT SIDE','h','middle')+T(1890,1525,'street is to the left','n','middle','#85868f')
ax,ay=f(-4.1,4.35);b+=T(200,560,'PUFFY CRUST|ALONG THE ROOF','d')+lead(300,605,ax,ay)
ax,ay=f(4.2,3.35);b+=T(930,745,'MELTED CHEESE','d')+lead(1010,758,ax,ay)
ax,ay=f(-.95,2.35);b+=T(330,1400,'CRUST FANGS, LIKE THE CREEP DISH','d')+lead(520,1372,ax,ay)
ax,ay=g(-1.0,5.8);b+=T(1500,560,'OVEN DOME|AND CROOKED CHIMNEY,|SMOKING ONCE RESTORED','d')+lead(1660,640,ax,ay)
ax,ay=g(1.5,1.7);b+=T(1560,1400,'TAKE-OUT WINDOW: VAULT THROUGH','d')+lead(1760,1372,ax,ay)
b+=man(g(-1.2,0)[0],gy,m)
s3=page('PIZZERIA REMODEL: FRONT AND SIDE','Blue figure is 1.8 m tall, for scale.',b)
# ---------------- 4 view
q=P['view'];sc=.655;ox,oy=-120,100
b=f'<image href="view.png" x={ox} y={oy} width={3600*sc} height={2500*sc} opacity=.82 style="mix-blend-mode:multiply"/>'
hx,hy=q[2][0]*sc+ox,q[2][1]*sc+oy;hm=(q[2][1]-q[3][1])*sc/1.8;b+=man(hx+60,hy+10,hm)
s4=page('PIZZERIA REMODEL: STREET VIEW','For sketching over.',b)
css='''@font-face{font-family:J;src:url(jamhand.ttf)}body{margin:0}svg{display:block}.t{font:64px J;fill:#3a3a42}.h{font:38px J}.d{font:25px J}.n{font:27px "DejaVu Sans",Arial,sans-serif}'''
open('/tmp/pz/sheets.html','w').write(f'<meta charset=utf8><style>{css}</style>'+s1+s2+s3+s4)
