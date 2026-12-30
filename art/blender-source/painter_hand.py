# the hand that holds the spray can: palm on the side of the can, three fingers wrapped round it, thumb closing the ring, first finger up on the nozzle
src=open('/home/claude/bl/painter.py').read();exec(src[:src.index('\nP=')])
C=A(-.055,-.165);R=.098+.030;at=lambda a,z,r=R:(C[0]+np.cos(np.radians(a))*r,C[1]+np.sin(np.radians(a))*r,z)
canS=lambda p:np.maximum(np.linalg.norm(p[:,:2]-C,axis=1)-.0965,p[:,2]-.062)
palm=U([cap((0,.04,0),(.045,-.03,0),.078,.080),ell((.095,-.105,-.005),(.060,.095,.108)),ell((.060,-.040,.010),(.075,.060,.090))],.05)
fing=[U(chain([at(-5,z,R+.012),at(-48,z*1.0,R+.014),at(-95,z,R+.004),at(-140,z,R-.002),at(-172,z,R-.006)],[.043,.044,.040,.036,.030]),.012) for z in(-.085,-.008,.069)]
index=U(chain([at(0,.072,R+.012),at(10,.112,R+.008),at(18,.158,R-.030),(C[0]+.046,C[1]+.014,.190),(C[0]-.014,C[1]-.004,.172)],[.046,.044,.040,.036,.031]),.012)
thumb=U(chain([at(48,.02,R+.020),at(85,.055,R+.012),at(125,.075,R+.003),at(158,.080,R-.004)],[.050,.045,.040,.033]),.016)
hand=lambda p:smax(smin(smin(smin(palm(p),np.minimum.reduce([g(p) for g in fing]),.022),index(p),.018),thumb(p),.02),-canS(p),.006)
t,l=solid(hand,(-.26,-.36,-.20),(.21,.16,.36),.0085,760,SKIN,None,aow=.4,mx=.022,ang=19)
J=json.load(open('/home/claude/bl/p.json'));Q=J['q'];J['m']['handcan']=[base64.b64encode(np.round(t.reshape(-1)*Q).astype('<i2').tobytes()).decode(),base64.b64encode(l.astype(np.uint8).tobytes()).decode()]
json.dump(J,open('/home/claude/bl/p2.json','w'));print(len(t))
