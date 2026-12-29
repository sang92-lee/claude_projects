# 사슬 2개째 뜨기: m_tf0 1 사슬 1개 / 2 실 걸기 / 3 고리 속으로 빼는 중(tf0b) / 4 사슬 2개(f_1과 같은 자리)
import os,sys,pickle
import e as E,hd as HD
from hd import *
from wr import *
from PIL import Image
from r3d import hexc
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A')
d1=pickle.load(open('../e_1_info.pkl','rb'));Q1=d1['Q'];F,xm=fabric();xp=xm[-1]
def rg(x,hy,hz):q=21.5;return [(x-G,hy+35,hz+q*.9),(x-G+1,hy+2,hz+q),(x,hy-q*.72,hz+q*.72),(x+1,hy-q,hz),(x+2,hy-q*.72,hz-q*.72),(x+G-1,hy+2,hz-q),(x+G,hy+35,hz-q*.9)]
def sc_(k):
    nc=2 if k==4 else 1;C,cx,cy=chains(xp,nc);x,y=cx[-1],cy[-1];hy=y-52;hz=ZL;zb=ZL-10*r;In=enter(x,y,y+DH-.5*r);Out=leave(x,y);B=F+C+In+rg(x,hy,hz)+Out;m=dict(n0=In[2],ex=Out[-1])
    if k==4:m['old']=enter(cx[0],cy[0],cy[0]+DH-.5*r)[2]
    if k in(1,4):h=ohook((x-64,hy,hz),(1,0,0),gl=420);fg=fingL(x,y,ZL-11*r);m['fp']=fg[2];return B+fg,h,m
    if k==2:
        t0=x-112;h=ohook((t0,hy,hz),(1,0,0),gl=420);Y=yoN(h);T=[(t0+60,hy+50,hz-4.6*r)]+Y+[(t0+4,hy-34,hz-6*r),(t0-10,hy-84,zb),(t0-18,hy-160,zb),(t0-22,hy-240,zb),(t0-24,hy-330,zb)];m.update(fp=T[-4],yo=Y[3]);return B+T,h,m
    h=ohook((x+20,hy,hz),(1,0,0),gl=420);PU=[(x-34,y-6,hz-42),(x-46,hy+40,hz-30),(x-30,hy+13,hz-8),(x,hy+7,hz)];PD=[(x,hy-7,hz),(x-28,hy-10,hz-10),(x-44,hy-24,hz-28)]
    fg=[(x-66,hy-44,zb+r),(x-90,hy-78,zb),(x-112,hy-140,zb),(x-128,hy-220,zb),(x-140,hy-310,zb),(x-150,hy-400,zb)];m['fp']=fg[2];m['dr']=1;return B+PU+BGN(h,True)+PD+fg,h,m
SCN.ZM,SCN.OX,SCN.OY=HD.CAM1 if hasattr(HD,'CAM1') else eval(os.environ['CAM'])
for k in map(int,sys.argv[1:]):
    c,h,m=sc_(k);P,pin=resample(c,r/3);N=len(P);I=lambda p:idx(P,p);j=I(F[-5]);P[:j]=Q1[:j];pin[:j]=True;iF=I(m['fp']);a=I(m['yo']) if 'yo' in m else I(m['ex'])+4
    gw=np.ones(N);gw[:I(m['ex'])]=SCN.SQ;Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(a,iF-30,.9 if 'dr' in m else .5)],free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];s0,s1=dQ[I(m['n0'])],dQ[I(m['ex'])]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-(s0 if k<4 else dQ[I(m['old'])]))/6+.5,0,1)[:,None];c=c*(1-t)+LOOPC*t;t=np.clip((s-(s1 if k<4 else s0))/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
    n='m_tf0_%d'%k;RW.draw(Q,h,cf,n,S=S_);Image.open(n+'_3d.png').resize((1400,1000),Image.LANCZOS).save(n+'_raw.png');print(n,'끝')
