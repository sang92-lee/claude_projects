# 앱의 입체 손 그림(h-f2, h-f3, 가림용 t)을 1400x1000 그림 위에 놓는다. 앱의 FHX와 같은 변환: 기준점(119,118)/340x290
import numpy as np
from PIL import Image
D='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/dev116/'
AX,AY=119/340*884,118/290*754
def T(k,mir,ang,ax,ay):
    """손 그림 화소 (u,v) -> 그림 화소. k=배율, mir=좌우 뒤집기, ang=도(시계 방향, SVG rotate와 같음)"""
    a=np.radians(-ang if mir else ang);c,s=np.cos(a),np.sin(a)
    def f(u,v):
        x=(u-AX)*k;y=(v-AY)*k;x2=x*c-y*s;y2=x*s+y*c
        if mir:x2=-x2
        return ax+x2,ay+y2
    return f
def layer(name,k,mir,ang,ax,ay,size=(1400,1000)):
    im=Image.open(D+'h-%s.webp'%name).convert('RGBA');f=T(k,mir,ang,ax,ay)
    # 역변환 행렬(affine): 출력 (X,Y) -> 입력 (u,v)
    p0=np.array(f(0,0));pu=np.array(f(1,0))-p0;pv=np.array(f(0,1))-p0;M=np.linalg.inv(np.array([pu,pv]).T);o=-M@p0
    return im.transform(size,Image.AFFINE,(M[0,0],M[0,1],o[0],M[1,0],M[1,1],o[1]),resample=Image.BICUBIC)
if __name__=='__main__':
    for n in ['f2','f3','f2t','f3t']:
        a=np.array(Image.open(D+'h-%s.webp'%n).convert('RGBA'))[...,3]>128;ys,xs=np.nonzero(a);print(n,'bbox',xs.min(),ys.min(),xs.max(),ys.max(),'top px',xs[ys.argmin()],ys.min(),'left px',xs.min(),ys[xs.argmin()])
    print('anchor',AX,AY)
