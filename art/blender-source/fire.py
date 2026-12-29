# ================= FIREWORK LAUNCHER (Colin's sketch, Dec 29): PVC pipe, red swirl, elbow grip, ring sight, rocket fins, fuse under the collar =================
exec(open('/home/claude/bl/whead.py').read())
PV,RD,WD,GD,CL=5,6,7,8,9
R0=.0560
grp('body')
sw=lambda p:np.abs(((p[:,2]/.150-np.arctan2(p[:,1],p[:,0])/(2*np.pi))%1)-.5)*.150-.0235
# hollow pipe, turned; swirl painted round it
hol=lambda P:(lambda p:poly2(P)(p[:,2],np.hypot(p[:,0],p[:,1])))
part('pipe',hol([(-.27,R0-.010),(-.27,R0),(.250,R0),(.250,R0-.010)]),PV,(-.07,-.07,-.29),(.07,.07,.27),.0075,900,ang=14,fld=[(sw,to(RD),.020)])
# front coupling: a fat PVC socket
part('collar',lambda p:hol([(-.375,R0+.006),(-.375,R0+.020),(-.367,R0+.0260),(-.262,R0+.0260),(-.254,R0+.020),(-.254,R0-.004)])(p)-.002,PV,(-.10,-.10,-.39),(.10,.10,-.24),.0042,1700,ang=9,fld=[(lambda p:np.abs(p[:,2]+.366)-.0125,to(RD),.008)])
part('well',lambda p:np.maximum(np.hypot(p[:,0],p[:,1])-(R0-.002),np.abs(p[:,2]+.300)-.006),IN,(-.07,-.07,-.32),(.07,.07,-.28),.0050,120)
# back end: two bands and an end plug
part('band',lambda p:np.minimum(hol([(.196,R0-.004),(.196,R0+.0085),(.232,R0+.0085),(.232,R0-.004)])(p),hol([(.244,R0-.006),(.244,R0+.0145),(.292,R0+.0145),(.292,R0-.012)])(p))-.002,PV,(-.09,-.09,.18),(.09,.09,.31),.0042,1500,ang=9)
part('nozzle',hol([(.262,-.02),(.262,R0-.004),(.276,R0-.006),(.262,.018),(.262,-.02)]),IN,(-.07,-.07,.24),(.07,.07,.29),.0045,200)
# four fins, set in an X so the shoulder sits between the lower two
def fin(a):
    c,s=np.cos(a),np.sin(a);q=poly2([(.205,.040),(.232,.110),(.300,.148),(.348,.142),(.452,.088),(.360,.066),(.292,.052),(.292,.040)])
    return lambda p:np.maximum(q(p[:,2],p[:,0]*c+p[:,1]*s),np.abs(-p[:,0]*s+p[:,1]*c)-.0085)-.0045
FN=[fin(np.pi/4+k*np.pi/2) for k in range(4)]
part('fins',lambda p:np.min([f(p) for f in FN],0),RD,(-.13,-.13,.18),(.13,.13,.47),.0046,1800,ang=8,fld=[(lambda p:np.abs(np.hypot(p[:,0],p[:,1])-.118-.55*np.clip(.30-p[:,2],0,1))-.0085+9*(p[:,2]>.40),to(GD),.008)])
# elbow grip: bends down and back out of the pipe and ends in a socket lip
part('grip',tube([(0,-.035,.075),(0,-.078,.082),(0,-.118,.100),(0,-.152,.132),(0,-.176,.172)],[.0300,.0275,.0270,.0270,.0270],30,.004),PV,(-.05,-.22,.02),(.05,-.03,.22),.0040,1200,ang=9)
part('lip',tube([(0,-.166,.152),(0,-.180,.180)],[.0345,.0345],8,.002),RD,(-.05,-.24,.10),(.05,-.12,.24),.0038,420,ang=9)
part('hub',lambda p:cyl(1,(0,-.056,.078),.0400,.0100,.004)(p),PV,(-.05,-.08,.02),(.05,-.04,.13),.0040,420,ang=9)
part('guard',tube([(0,-.052,-.030),(0,-.092,-.022),(0,-.104,.014),(0,-.092,.060)],[.0085]*3,24,.003,(1.5,1,1)),GD,(-.03,-.13,-.05),(.03,-.04,.10),.0034,420,ang=11)
part('trigger',tube([(0,-.050,.022),(0,-.074,.016),(0,-.086,.004)],[.0100,.0085,.0060],12,.003),RD,(-.02,-.11,-.02),(.02,-.03,.05),.0030,180)
# saddle clamp and ring sight
part('clamp',lambda p:np.maximum(hol([(-.150,R0-.003),(-.150,R0+.0095),(-.108,R0+.0095),(-.108,R0-.003)])(p),-9)-.0015,GD,(-.09,-.09,-.17),(.09,.09,-.09),.0040,800,ang=9)
part('post',tube([(0,.054,-.120),(0,.078,-.132),(0,.100,-.146)],[.0190,.0120,.0085],14,.006,(.7,1,1)),GD,(-.03,.04,-.17),(.03,.12,-.09),.0034,340,ang=10)
RY,RZ=.133,-.150
part('ring',lambda p:np.minimum(np.hypot(np.hypot(p[:,0],p[:,1]-RY)-.0360,p[:,2]-RZ)-.0062,np.maximum(np.minimum(np.abs(p[:,0]),np.abs(p[:,1]-RY))-.0021,np.maximum(np.hypot(p[:,0],p[:,1]-RY)-.036,np.abs(p[:,2]-RZ)-.0021))),GD,(-.05,.08,-.17),(.05,.18,-.13),.0026,900,ang=11)
# where the fuse comes out
part('boss',cyl(1,(0,-.088,-.312),.0150,.0120,.004),GD,(-.03,-.12,-.34),(.03,-.07,-.28),.0032,240,ang=9)
# bottle rocket: origin at the bottom of the paper tube, nose toward -z, stick trailing back
grp('rocket')
part('tube',lambda p:cyl(2,(0,0,-.080),.0240,.0800,.003)(p),CL,(-.03,-.03,-.17),(.03,.03,.01),.0042,400,ang=14,fld=[(lambda p:np.abs(((p[:,2]/.046-np.arctan2(p[:,1],p[:,0])/(2*np.pi))%1)-.5)*.046-.0066,to(WD),.011)])
part('nose',hol([(-.262,-.02),(-.262,.0010),(-.166,.0320),(-.156,.0310),(-.154,-.02)]),RD,(-.04,-.04,-.28),(.04,.04,-.14),.0030,420,ang=8)
part('neck',cyl(2,(0,0,.0080),.0165,.0120,.002),GD,(-.02,-.02,-.01),(.02,.02,.03),.0028,160)
part('stick',box((0,.0,.110),(.0050,.0050,.1000),.0015),WD,(-.02,-.02,.0),(.02,.02,.23),.0030,60)
NAME='fw';HIM=(PV,RD,WD,GD,CL);SMO={}
exec(open('/home/claude/bl/wtail.py').read())
