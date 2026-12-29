# 왼손 그림(h-f3)의 검지만 뿌리 마디를 축으로 돌린다(그림 조각을 돌려 붙임). ang: 화면에서 시계 방향 도
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
import l2
BASE=np.array(l2.BASE,float);TIP=np.array(l2.TIP,float);D=np.array(l2.d,float);NV=np.array(l2.nv,float)
def rot2(p,ang,o=BASE):
    a=np.radians(ang);c,s=np.cos(a),np.sin(a);v=np.array(p,float)-o;return o+np.array([v[0]*c-v[1]*s,v[0]*s+v[1]*c])
def finger_layer(lay,ang,pv=None,w=78,a0=-10,a1=25):
    """lay: 1400x1000 RGBA 손 그림. 검지 부분을 떼어 ang만큼 돌려 다시 얹는다"""
    if abs(ang)<1e-6:return lay
    pv=BASE if pv is None else pv;A=np.asarray(lay).astype(np.float32);H,W=A.shape[:2];yy,xx=np.mgrid[0:H,0:W];px=np.stack([xx,yy],-1).astype(np.float32)
    t=(px-BASE)@D;u=(px-BASE)@NV;inside=(u>-w)&(u<w+45)
    wgt=np.clip((t-a0)/(a1-a0),0,1)*inside            # 뿌리에서 0 -> 손가락 쪽 1
    fin=A.copy();fin[...,3]*=wgt;rest=A.copy();rest[...,3]*=(1-np.clip((t-a0)/(a1-a0),0,1)*inside)
    F=Image.fromarray(fin.astype(np.uint8),'RGBA').rotate(-ang,resample=Image.BICUBIC,center=(float(pv[0]),float(pv[1])))
    out=Image.fromarray(rest.astype(np.uint8),'RGBA');out.alpha_composite(F);return out
if __name__=='__main__':
    lay=l2.H.layer('f3',**l2.F3);print('BASE',BASE,'TIP',TIP,'d',D,'nv',NV)
    c=Image.new('RGB',(2800,1000),'#FFF6E6')
    for i,a in enumerate([0,-14,-28,-40]):
        im=finger_layer(lay,a).resize((700,500));c.paste(im,(i*700,0),im)
    c=c.crop((0,0,2800,520));c.save('zm_a.png')
