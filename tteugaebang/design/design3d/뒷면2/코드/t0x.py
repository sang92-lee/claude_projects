# te0b 다음: 끌려온 실이 고리 밖으로 다 나온 순간
import os,sys,pickle;sys.argv=sys.argv[:1]
import t0;from t0 import *
import lx
T,xT=E.tch(x);T=[T[0]]+lx.loose(xT,YTc)+T[8:]
h=ohook((xT-64,YTc-52-lx.UPH,ZL),(1,0,0),gl=420)
N=[(xT+.5*r,Y2-.5*r,ZL-4.6*r),(xT,YTc+2.6*r,ZL-2.9*r),(xT-G,YTc+.8*r,ZL-.6*r),(xT-G,YTc-1.5*r,ZL)]+[(p[0]-x+xT,p[1]-hy+YTc-52-lx.UPH,p[2]) for p in rg(x,G,G)]+[(xT+G,YTc-1.5*r,ZL),(xT+G,YTc+.8*r,ZL-.6*r),(xT+G+3,YTc+2.8*r,ZL-3.2*r),(xT+G,YTc+1*r,ZL-5.5*r)]
fg=fingL(xT,YTc,ZL-11*r);P,pin=resample(F+T+N+fg,r/3);n=len(P);I=lambda p:idx(P,p);j=I(F[-5]);P[:j]=Q1[:j];pin[:j]=True;iF=I(fg[2]);ex=I(N[-1])
gw=np.ones(n);gw[:ex]=SCN.SQ;Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(ex+4,iF-30,.5)],free=(iF-30,n-1),gapw=gw)
dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];s0,s1=dQ[I(F[-2])],dQ[I(N[2])]
def cf(s):
    c=np.tile(CREAM,(len(s),1));t=np.clip((s-s0)/6+.5,0,1)[:,None];c=c*(1-t)+LOOPC*t;t=np.clip((s-s1)/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
RW.draw(Q,h,cf,'te0x',S=S_);Image.open('te0x_3d.png').resize((1400,1000),Image.LANCZOS).save('te0x_raw.png');print('te0x 끝')
