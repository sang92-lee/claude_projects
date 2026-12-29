# 왼손 엄지·검지가 판 오른쪽 끝을 집는 그림: 손 -> 판 -> 엄지 차례로 겹침
import sys,numpy as np
from PIL import Image
import hands as H
BG=np.array([255,246,230],float)
def go(src,out,ax,ay,ang,k):
    I=np.asarray(Image.open(src).convert('RGB')).astype(float);d=np.abs(I-BG).max(-1);a=np.clip((d-3)/45,0,1)[...,None];C=np.clip((I-(1-a)*BG)/np.maximum(a,.05),0,255)
    fab=Image.fromarray(np.dstack([C,a[...,0]*255]).astype(np.uint8),'RGBA');im=Image.new('RGBA',(1400,1000),(255,246,230,255));F=dict(k=k,mir=1,ang=ang,ax=ax,ay=ay)
    im.alpha_composite(H.layer('f2',**F));im.alpha_composite(fab);im.alpha_composite(H.layer('f2t',**F));im.convert('RGB').save(out+'_raw.png')
go(sys.argv[1],sys.argv[2],*map(float,sys.argv[3:7]))
