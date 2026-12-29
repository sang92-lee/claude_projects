# te2y tf2y tg2y 화살표: 실에서 내려와 바늘 머리 밑을 지나 뒤로(바늘 뒤에 있는 부분은 흐리게)
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy.interpolate import CubicSpline
RED=(228,87,46);K=3;OUT=sys.argv[1]
AR={'te2y':[(318,38),(297,90),(302,160),(334,212),(374,204),(385,146)],'tf2y':[(232,24),(178,70),(160,130),(178,196),(220,204),(233,142)]}
AR['tg2y']=AR['tf2y']
def layer(pts,W=13):
    p=np.array([(x*1182/680+114,y/.58) for x,y in pts]);u=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1)**.5)];c=CubicSpline(u,p)(np.linspace(0,u[-1],400))
    lay=Image.new('RGBA',(1400*K,1000*K),(0,0,0,0));d=ImageDraw.Draw(lay);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))];body=c[L<L[-1]-32];e=c[-1];v=e-body[-1];v/=np.linalg.norm(v);n=np.array([-v[1],v[0]])
    for ex,col in((4,(255,255,255,255)),(0,RED+(255,))):
        R=(W/2+ex)*K
        for x in body:d.ellipse([x[0]*K-R,x[1]*K-R,x[0]*K+R,x[1]*K+R],fill=col)
        a=e+v*ex*1.5;b=e-v*(38+ex);w=20+ex*1.6;d.polygon([tuple(a*K),tuple((b+n*w)*K),tuple((b-n*w)*K)],fill=col)
    return lay.resize((1400,1000),1)
for nm in AR:
    A=np.array(layer(AR[nm])).astype(float);h=np.asarray(Image.open('hook_'+nm+'.png')).astype(float)/255
    A[...,3]*=1-.55*h;lay=Image.fromarray(A.astype(np.uint8),'RGBA');im=Image.open(nm+'_raw.png').convert('RGBA');im.alpha_composite(lay);im=im.convert('RGB');im.save(nm+'_with_arrow.png');lay.save(nm+'_arrow.png')
    im.crop((114,0,1296,1000)).resize((680,580),1).save(OUT+'/h-%s.webp'%nm,quality=84,method=6)
