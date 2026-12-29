import sys,os,numpy as np
from PIL import Image
A,B=sys.argv[1:3];bad=[];mx=0
for f in sorted(os.listdir(B)):
    if not f.endswith('_raw.png'):continue
    a,b=[np.array(Image.open(d+'/'+f).convert('RGB')).astype(int) for d in(A,B)];assert a.shape==b.shape==(1000,1400,3)
    o=[]
    for nm,m in(('바늘',lambda c:(c[...,2]-c[...,1]>25)&(c[...,2]>180)),('주황',lambda c:(c[...,0]>170)&(c[...,1]<135)&(c[...,2]<70)),('자주',lambda c:(c[...,0]-c[...,1]>50)&(c[...,2]-c[...,1]>20)&(c[...,0]<170)),('노랑',lambda c:(c[...,0]>210)&(c[...,1]>150)&(c[...,2]<110))):
        p,q=[np.argwhere(m(c)) for c in(a,b)]
        if len(p)>300 and len(q)>300:
            d=np.abs(p.mean(0)-q.mean(0)).max();mx=max(mx,d)
            if d>8:o.append((nm,round(float(d))))
        elif (len(p)>300)!=(len(q)>300):o.append((nm,len(p),len(q)))
    if o:bad.append((f[:-8],o))
print('색 덩어리 중심 최대 차이',round(float(mx),1),'화소; 8화소 넘는 것',bad)
