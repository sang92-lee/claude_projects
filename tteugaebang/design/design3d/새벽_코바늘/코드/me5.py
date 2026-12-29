# 움직임: 뒤집기 (e_1 -> e_2). 판이 세로축(바늘 쪽 가장자리)을 중심으로 책장처럼 반 바퀴 돈다. 바늘과 고리는 그대로
import sys,os,math,numpy as np
from PIL import Image
import e as E
from e import *
from r3d import hexc
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A');KC=hexc('#EBDDBE')
ANG={1:0,2:35,3:70,4:90,5:115,6:150,7:180}
def run(ks):
    F,xm=fabric();xp=xm[-1];T,xT0=tch(xp);FT=F+T;ref=None;nref=None
    def R(p,th):
        c,s=math.cos(th),math.sin(th);dx,dz=p[0]-xp,p[2]-ZL;return (xp+dx*c-dz*s,p[1],ZL+dx*s+dz*c)+tuple(p[3:])
    # 카메라: 판이 오른쪽에 있을 때와 왼쪽에 있을 때가 다 들어오게
    SCN.ZM=float(os.environ.get('ZM','.78'));SCN.OX=0;SCN.OY=0
    for k in [1]+[k for k in ks if k>1]:
        th=math.radians(ANG[k]);c=math.cos(th);xT=xp+(xT0-xp)*c;h,h0=mkhook(xT-64,YTc-52,ZL)
        Nin=[R((xT0+.5*r,Y2-.5*r,ZL-4.6*r),th),R((xT0,YTc+2.6*r,ZL-2.9*r),th),(xT-G,YTc+.8*r,ZL-.6*r*c),(xT-G,YTc-1.5*r,ZL)]
        Nout=[(xT+G,YTc-1.5*r,ZL),(xT+G,YTc+.8*r,ZL-.6*r),(xT+G+3,YTc+2.8*r,ZL-3.2*r),(xT+G,YTc+1*r,ZL-5.5*r)]
        fg=fingL(xT,YTc,ZL-11*r);ctrl=[R(p,th) for p in FT]+Nin+SCN.ring_hook(h0,xT,xT-G,xT+G)+Nout+fg
        P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p);iT1=I(R(T[-1],th));iT0=I(R((xp-G,Y2,ZL),th));iF=I(fg[2]);iN=I(Nin[2])
        ik0=I(R((X1+.02*L-6,yc+2.25*r,.2*r),th));ik1=I(R((X1-.36*L,yc-2.0*r,-1.6*r),th));gw=np.ones(N);gw[:iT1+8]=SCN.SQ
        sh=[(iF-60,iF-30,.5)]
        if ref is None:sh=[(min(ik0,ik1),max(ik0,ik1),.6)]+sh
        else:
            j=min(iT1-4,nref);A=ref[:j].copy();dx,dz=A[:,0]-xp,A[:,2]-ZL;s=math.sin(th);A[:,0]=xp+dx*c-dz*s;A[:,2]=ZL+dx*s+dz*c
            dl=A[j-1]-P[j-1];m=min(40,N-j-1);P[j:j+m]+=dl*np.linspace(1,0,m)[:,None];P[:j]=A;pin[:j]=True
        Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,free=(iF-30,N-1),gapw=gw)
        if ref is None:
            ref=Q;nref=iT1-4;A=Q[:nref];V=np.concatenate([SCN.rot(np.array([R(p,math.radians(t)) for p in A[::4]])) for t in ANG.values()]+[SCN.rot(np.array([[xT0-70,YTc-70,ZL]]))])
            wd=V[:,0].max()-V[:,0].min();ht=V[:,1].max()-V[:,1].min();SCN.ZM=min(.95,640/wd,440/ht);SCN.OX=(V[:,0].min()+V[:,0].max())/2-350/SCN.ZM;SCN.OY=(V[:,1].max()+24)-500/SCN.ZM;print('cam',SCN.ZM,SCN.OX,SCN.OY,wd,ht)
        if k not in ks:continue
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
        KS_=SCN._ks();sK=dQ[I(R(tuple(KS_['A'][-1]),th))]+4;sB0,sB1=dQ[I(R(tuple(KS_['B'][0]),th))]-4,dQ[I(R(tuple(KS_['B'][-1]),th))]+4;sT0,sT1,sN=dQ[iT0],dQ[iT1],dQ[iN]
        def cf(s):
            cc=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];cc=cc*(1-t)+YEL*t
            t=st(s,sT0,sN);cc=cc*(1-t)+E.ORG*t;t=np.maximum(np.clip((sK-s)/6+.5,0,1)[:,None],st(s,sB0,sB1));return cc*(1-t)+KC*t
        name='m_e1_%d'%k;RW.draw(Q,h,cf,name,S=S_);im=Image.open(name+'_3d.png');(im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)).save(name+'_raw.png');print(name,'끝',flush=True)
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5,6,7])
