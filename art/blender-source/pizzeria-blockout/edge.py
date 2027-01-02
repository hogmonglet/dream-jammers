import cv2,numpy as np
for k in('front','side','view','view2'):
    I=cv2.imread(f'/tmp/pz/{k}_id.png').astype(int);N=cv2.imread(f'/tmp/pz/{k}_nor.png').astype(int);D=cv2.imread(f'/tmp/pz/{k}_det.png',0)
    def ed(A,t):
        e=np.zeros(A.shape[:2],bool);d=np.abs(A[1:]-A[:-1]).max(2)>t;e[1:]|=d;d=np.abs(A[:,1:]-A[:,:-1]).max(2)>t;e[:,1:]|=d;return e
    bg=(I.sum(2)==0).astype(np.uint8);bge=cv2.morphologyEx(bg,cv2.MORPH_GRADIENT,np.ones((3,3)))>0
    e=cv2.dilate((ed(I,2)).astype(np.uint8),cv2.getStructuringElement(2,(3,3)));c=cv2.dilate(ed(N,38).astype(np.uint8),np.ones((2,2)));o=cv2.dilate(bge.astype(np.uint8),cv2.getStructuringElement(2,(7,7)))
    L=np.full(D.shape,255,np.uint8);L=np.minimum(L,255-((255-D)*.34).astype(np.uint8));L[c>0]=110;L[e>0]=80;L[o>0]=50
    L=cv2.GaussianBlur(L,(0,0),.8);cv2.imwrite(f'/tmp/pz/{k}.png',L)
from PIL import Image
o=Image.new('L',(2000,1500),255)
for i,k in enumerate(('front','side','view','view2')):
    x=Image.open(f'/tmp/pz/{k}.png').convert('L');x.thumbnail((1000,750));o.paste(x,(1000*(i%2),750*(i//2)))
o.save('/tmp/pz/s.png')
