# MONSTER PIES: squares up the board Colin drew on and keeps his letters as a mask
import cv2,numpy as np,json,base64
im=cv2.imread('/home/claude/dream-jammers/docs/pizzeria/monster-pies-sketch-2027-01-02.png',0);S=im.shape[1]/2296;k=.5
P=lambda x,y:[(1060+x*k)*S,(670+y*k)*S]
src=np.float32([P(60,172),P(1351,176),P(1349,436),P(62,463)]);W,Ht=1116,198   # the board's flat ends: 6.2 x 1.1 m
pad=110;dst=np.float32([[0,pad],[W,pad],[W,pad+Ht],[0,pad+Ht]]);A=cv2.getPerspectiveTransform(src,dst);o=cv2.warpPerspective(im,A,(W,Ht+pad),flags=cv2.INTER_CUBIC,borderValue=255)
m=(o<150).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(m);K=np.zeros_like(m)
for i in range(1,n):
    x,y,w,h,a=st[i]
    if a>700 and 20<x and x+w<1085 and w<260 and h>50:K|=(l==i).astype(np.uint8);print(st[i])
K=cv2.morphologyEx(K,cv2.MORPH_CLOSE,np.ones((5,5)));g=cv2.GaussianBlur(cv2.resize(K*255,None,fx=.917,fy=.917,interpolation=cv2.INTER_AREA),(0,0),1.1);cv2.imwrite('/tmp/piesign.png',255-g);print(g.shape)
ok,j=cv2.imencode('.webp',cv2.merge([g,g,g]),[cv2.IMWRITE_WEBP_QUALITY,88]);json.dump({'t':base64.b64encode(j).decode(),'h':(Ht+pad)/Ht*1.1},open('piesign.json','w'));print(len(j))
