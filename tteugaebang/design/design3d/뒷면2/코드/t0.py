# 줄 끝에서 사슬 1개 뜨기: te0 고리 1개 / te0a 실 걸기 / te0b 고리 속으로 빼는 중 (다음 = e_1). 판은 e_1에서 푼 모양
import os,sys,pickle,shutil
import e as E
from e import *
from wr import *
from PIL import Image
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A')
SCN.ZM,SCN.OX,SCN.OY=E.CAM[1]
c1,h1,mk1=E.state(1);P1,_=resample(c1,r/3)
FI=os.environ.get('E1','/Users/sanghyeok/claude-projects/tteugaebang/design/design3d/e_1_info.pkl');d1=pickle.load(open(FI,'rb'));Q1=d1['Q'];print(len(P1),len(Q1));assert len(P1)==len(Q1)
F,xm=fabric();x=xm[-1];yt=YS-5.55*r;hy=Y2-52;hz=ZL;pd=pull_dn(x)
def rg(x,a,b):q=21.5;return [(x-a,hy+q+14,hz+q*.9),(x-a+1,hy+2,hz+q),(x,hy-q*.72,hz+q*.72),(x+1,hy-q,hz),(x+2,hy-q*.72,hz-q*.72),(x+b-1,hy+2,hz-q),(x+b,hy+q+14,hz-q*.9)]
def scene_(n):
    N=rg(x,G,G);zb=ZL-10*r;m=dict(n0=F[-2],n1=pd[-2])
    if n=='te0':h=ohook((x-64,hy,hz),(1,0,0),gl=420);fg=fingL(x,yt,-7*r);fg=[(x-34,yt-16,-7*r),(x-70,yt-70,-9.5*r),(x-100,yt-150,-10*r),(x-120,yt-240,-10*r),(x-130,yt-330,-10*r),(x-134,yt-420,-10*r)];m['fp']=fg[2];return F+N+pd+fg,h,m
    if n=='te0a':
        t0=x-112;h=ohook((t0,hy,hz),(1,0,0),gl=420);Y=yoN(h);T=[(t0+60,hy+50,hz-4.6*r)]+Y+[(t0+4,hy-34,hz-6*r),(t0-10,hy-84,zb),(t0-18,hy-160,zb),(t0-22,hy-240,zb),(t0-24,hy-330,zb)];m.update(fp=T[-4],yo=Y[3]);return F+N+pd+T,h,m
    h=ohook((x+20,hy,hz),(1,0,0),gl=420)
    PU=[(x-34,Y2-6,hz-42),(x-46,hy+40,hz-30),(x-30,hy+13,hz-8),(x,hy+7,hz)];PD=[(x,hy-7,hz),(x-28,hy-10,hz-10),(x-44,hy-24,hz-28)]
    fg=[(x-66,hy-44,zb+r),(x-90,hy-78,zb),(x-112,hy-140,zb),(x-128,hy-220,zb),(x-140,hy-310,zb),(x-150,hy-400,zb)];m['fp']=fg[2];return F+N+pd+PU+BGN(h,True)+PD+fg,h,m
for n in sys.argv[1:]:
    c,h,m=scene_(n);P,pin=resample(c,r/3);N=len(P);I=lambda p:idx(P,p);j=I(F[-5]);P[:j]=Q1[:j];pin[:j]=True;iF=I(m['fp']);a=I(m['yo']) if 'yo' in m else I(pd[-1])+4
    gw=np.ones(N);gw[:I(pd[-1])]=SCN.SQ;Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(a,iF-30,.9 if n=='te0b' else .5)],free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];s0,s1=dQ[I(m['n0'])],dQ[I(m['n1'])]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-s0)/6+.5,0,1)[:,None];c=c*(1-t)+LOOPC*t;t=np.clip((s-s1)/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
    RW.draw(Q,h,cf,n,S=S_);Image.open(n+'_3d.png').resize((1400,1000),Image.LANCZOS).save(n+'_raw.png');print(n,'끝')
