# ta4y 화살표: 앞에 있던 실 자리에서 머리 앞을 내려가 밑을 돌아 뒤로. 뒤에 있는 끝부분만 바늘에 가려 흐리게
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy.interpolate import CubicSpline
K=4;W=10;HL=27;HW=15;PTS=eval(sys.argv[1]) if len(sys.argv)>1 else [(646,432),(632,480),(629,530),(616,578),(588,590),(569,562),(577,524),(612,503)];BACK=.66
p=np.array(PTS,float);u=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1)**.5)];c=CubicSpline(u,p)(np.linspace(0,u[-1],500));L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]
e=c[-1];body=c[L<L[-1]-HL*.8];v=e-body[-1];v/=np.linalg.norm(v);n=np.array([-v[1],v[0]])
def lay(sel,head):
    l=Image.new('RGBA',(1400*K,1000*K),(0,0,0,0));d=ImageDraw.Draw(l)
    for ex,col in((3.5,(255,255,255,255)),(0,(228,87,46,255))):
        R=(W/2+ex)*K
        for x in body[sel]:d.ellipse([x[0]*K-R,x[1]*K-R,x[0]*K+R,x[1]*K+R],fill=col)
        if head:a=e+v*ex*1.5;b=e-v*(HL+ex);w=HW+ex*1.6;d.polygon([tuple(a*K),tuple((b+n*w)*K),tuple((b-n*w)*K)],fill=col)
    return l.resize((1400,1000),1)
A=np.array(lay(slice(None),True)).astype(float);m=Image.new('L',(1400,1000),0);d=ImageDraw.Draw(m);bk=[tuple(q) for q,l in zip(c,L) if l>=BACK*L[-1]];d.line(bk,fill=255,width=36,joint='curve')
h=np.asarray(Image.open('hook_ta4y.png')).astype(float)/255*(np.asarray(m)>0);A[...,3]*=1-.6*h
im=Image.open('ta4y_raw.png').convert('RGBA');im.alpha_composite(Image.fromarray(A.astype(np.uint8),'RGBA'));im.convert('RGB').save('ta4y_with_arrow.png')
