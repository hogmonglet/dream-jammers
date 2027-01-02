# cuts Colin's hand-drawn "KNOCK DOWN!!" out of his sketch, squares it up, and traces its outline so it can be a solid board
import cv2,numpy as np,json,base64
im=cv2.imread('/home/claude/dream-jammers/docs/knock-down-booth-sketch-2027-01-01.png');S=im.shape[1]/2296
x0,y0,x1,y1=[int(v*S) for v in(405,255,900,670)];c=im[y0:y1,x0:x1].astype(int);b,g,r=c[...,0],c[...,1],c[...,2]
white=(b>215)&(g>215)&(r>215);red=(r>150)&(g<70)&(b<70);_n,_l=cv2.connectedComponents(red.astype(np.uint8),connectivity=8);_k=np.bincount(_l.ravel());_k[0]=0;red=_k[_l]>50
# the white border is the one white piece that touches all the red letters
n,l=cv2.connectedComponents((white|red).astype(np.uint8),connectivity=4);k=np.bincount(l.ravel());k[0]=0;
n2,l2=cv2.connectedComponents(white.astype(np.uint8),connectivity=4);near=cv2.dilate(red.astype(np.uint8),np.ones((11,11)))>0;cnt=np.bincount(l2[near&white]);cnt[0]=0;keep=np.zeros_like(white)
for i in np.where(cnt>150)[0]:keep|=l2==i
m=(keep|red).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(13,13)))
cs,_=cv2.findContours(m,0,1);cs=max(cs,key=cv2.contourArea);M=np.zeros_like(m);cv2.drawContours(M,[cs],-1,1,-1);D=cv2.distanceTransform((~red).astype(np.uint8),cv2.DIST_L2,5);M&=(D<21).astype(np.uint8);M=cv2.morphologyEx(M,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(25,25)));cs,_=cv2.findContours(M,0,1);cs=max(cs,key=cv2.contourArea);M[:]=0;cv2.drawContours(M,[cs],-1,1,-1);M=cv2.dilate(M,cv2.getStructuringElement(2,(3,3)))
rgb=c.astype(np.uint8).copy();
# clean the board: anything that is neither red nor black ink becomes white
ink=((r+g+b)<230)&(D<7);nn,ll=cv2.connectedComponents(((ink|red)).astype(np.uint8),connectivity=8);rc=np.bincount(ll[red],minlength=nn);ink&=rc[ll]>40;rs=cv2.dilate(red.astype(np.uint8),np.ones((3,3)))>0;cl=np.where(red[...,None],(18,20,232),np.where((ink&M.astype(bool))[...,None],(31,18,20),(255,255,255))).astype(np.uint8);rgb=cv2.addWeighted(cl,1,cl,0,0);rgb=cv2.GaussianBlur(cv2.resize(rgb,None,fx=2,fy=2,interpolation=3),(0,0),1.3);M2=cv2.resize(M*255,None,fx=2,fy=2,interpolation=3)
h,w=M2.shape;sh=.155;A=np.float32([[1,0,0],[sh,1,0]]);H2=int(h+sh*w);rgb=cv2.warpAffine(rgb,A,(w,H2),borderValue=(255,255,255));M2=cv2.warpAffine(M2,A,(w,H2))
M2=(cv2.GaussianBlur(M2,(0,0),2.5)>127).astype(np.uint8);ys,xs=np.where(M2);a,b_,e,f=xs.min(),ys.min(),xs.max()+1,ys.max()+1;rgb=rgb[b_:f,a:e];M2=M2[b_:f,a:e];cs,_=cv2.findContours(M2,0,1);cs=max(cs,key=cv2.contourArea);p=cv2.approxPolyDP(cs,1.3,True)[:,0]
W,Hh=M2.shape[1],M2.shape[0];print(W,Hh,len(p));o=rgb.copy();o[M2==0]=(128,47,45);cv2.imwrite('/tmp/sg/sign.png',o);ok,j=cv2.imencode('.webp',cv2.resize(rgb,(900,int(900*Hh/W)),interpolation=3),[cv2.IMWRITE_WEBP_QUALITY,90])
json.dump({'a':W/Hh,'p':[[round(float(x/W-.5),4),round(float(.5-y/Hh),4)] for x,y in p],'t':base64.b64encode(j).decode()},open('/home/claude/bl/knocksign.json','w'));print(len(j))
