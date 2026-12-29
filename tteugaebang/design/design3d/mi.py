# 움직임: 마무리하기 '실 끝이 고리 속을 다 빠져나와 조여짐' (i_2 -> i_3)
import sys,os,pickle,numpy as np
from PIL import Image
import fin as FN
from fin import *
from mf import rs
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A')
def frame(k):
    F,xm=fabric();xp=xm[-1];PD=pull_dn(xp)
    lp2=[(xp-10,Y2-.8*r,ZL+1.0*r),(xp-27,Y2-3.0*r,ZL+1.4*r),(xp-27,Y2-6.0*r,ZL+1.2*r),(xp-12,Y2-8.2*r,ZL+.5*r),(xp+12,Y2-8.2*r,ZL-.5*r),(xp+27,Y2-6.0*r,ZL-1.2*r),(xp+27,Y2-3.0*r,ZL-1.4*r),(xp+10,Y2-.8*r,ZL-1.0*r)]
    st2=[(xp-10,YT,ZL-4.5*r),(xp-54,Y2-1*r,ZL-4*r),(xp-52,Y2-3.8*r,ZL-3.4*r),(xp-30,Y2-4.6*r,ZL-2.6*r),(xp,Y2-4.6*r,ZL),(xp+30,Y2-4.6*r,ZL+2.6*r)]
    tl=[(xp+50,Y2-50,ZL+4),(xp+80,Y2-130,ZL),(xp+96,Y2-230,ZL-6),(xp+100,Y2-330,ZL-8)]
    if k==1:P,h,mk=state(2);return P,h,(lp2[0],lp2[-1]),None,F
    if k==2:
        h,h0=mkhook(xp+74+34,Y2-2.6*r-52-74,ZL+4);dr=hk3(h)+[h.W((38,44,-QT-3)),h.W((46,74,-QT-5))]
        return F+lp2+PD+st2+[(xp+62,Y2-70,ZL+6)]+[tuple(p) for p in dr],h,(lp2[0],lp2[-1]),None,F
    lp3=[(xp-2,Y2-1.6*r,ZL+1.5*r),(xp,Y2-3*r,ZL),(xp+2,Y2-1.6*r,ZL-1.5*r)];st3=[(xp-10,YT,ZL-4.5*r),(xp-28,Y2-.6*r,ZL-2*r),(xp-22,Y2-1.6*r,ZL),(xp,Y2-1.5*r,ZL),(xp+20,Y2-1.8*r,ZL)]
    if k==6:return F+lp3+PD+st3+tl,None,(lp3[0],lp3[-1]),(xp,Y2-3*r,ZL),F
    f={3:0.,4:.4,5:.75}[k];A=lp2+PD+st2+tl;B=rs(lp3,8)+PD+[st3[0]]+rs(st3[:3],3)[1:]+st3[2:]+tl;assert len(A)==len(B),(len(A),len(B))
    M=[tuple((1-f)*np.array(a[:3])+f*np.array(b[:3])) for a,b in zip(A,B)];return F+M,None,(M[0],M[7]),None,F
def run(ks):
    SCN.ZM,SCN.OX,SCN.OY=FN.CAM[2];ref=None
    for k in [1]+[k for k in ks if k>1]:
        ctrl,h,lr,kn,F=frame(k);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p);iN=I(F[-1]);i0,i1=I(lr[0]),I(lr[1])
        ik0=I((X1+.02*L-6,yc+2.25*r,.2*r));ik1=I((X1-.36*L,yc-2.0*r,-1.6*r));gw=np.ones(N)*SCN.SQ;sh=[(min(ik0,ik1),max(ik0,ik1),.6)]
        if kn is not None:sh.append((iN,I(kn)+40,.5))
        if ref is not None:j=iN-6;P[:j]=ref[:j];pin[:j]=True;sh=sh[1:]
        Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,gapw=gw)
        if ref is None:ref=Q
        if k not in ks:continue
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[iN];a,b=dQ[i0],dQ[i1]
        def cf(s):
            c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t;t=(np.clip((s-a+12)/6+.5,0,1)*np.clip((b-s+12)/6+.5,0,1))[:,None];return c*(1-t)+LOOPC*t
        zm=SCN.ZM;g=SCN.viewhook(h) if h is not None else None
        im,d=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],g,lw_in=1.15);name='m_i2_%d'%k;(im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)).save(name+'_raw.png');print(name,'끝',flush=True)
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5,6])
