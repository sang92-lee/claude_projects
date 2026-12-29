# 움직임: 사슬뜨기 3번 '검지에서 내려온 실 밑으로 바늘을 넣어 실 걸기' (a_3 상태 -> a_4 상태). 왼손은 모든 장에 그대로
import sys,os,math,pickle,numpy as np
from PIL import Image
import l2,l2ch;KNF=l2ch.KNF
from l2ch import *
import sc as _sc
import c as CC
S_=int(os.environ.get('S','6'));XR=X1+.5*L+13;YH=286.
FR={1:(0,0),2:(.55,0),3:(1.1,0),4:(1.45,0),5:(1.3,1),6:(1,1)}       # 5: 실이 홈으로 떨어진 순간(바늘은 아직 깊이), 6: 바늘을 당겨 a_4 모습       # (바늘이 온 정도, 실이 걸린 정도)
def even(pts,n):
    A=np.array([p[:3] for p in pts],float);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(A,axis=0),axis=1))];t=np.linspace(0,s[-1],n+2)[1:-1]
    return [tuple(np.array([np.interp(v,s,A[:,k]) for k in range(3)])) for v in t]
def build(k,fo):
    fh,fy=FR[k];off=50+(OFF-50)*fh;h=ohook((XR-off,YH,4.0),(1,0,0),gl=318);hB=ohook((XR-OFF,YH,4.0),(1,0,0),gl=318)
    ctrl,ex=l2ch.work(0,h,YH,fo,fp=fo[1]);base=ctrl[:-len(fo)]
    midB=[(hB.tip[0]+60,YH+70,-3.6*r-6)]+_sc.yo3(hB)+[(hB.tip[0]+24,YH-52,-6*r)]
    midA=even([base[-1],l2.W((690,570),-30),l2.W((640,470),-26),fo[0]],len(midB))
    mid=[tuple((1-fy)*np.array(a[:3])+fy*np.array(b[:3])) for a,b in zip(midA,midB)]
    return base+[l2.W((690,570),-30),l2.W((640,470),-26)]+list(fo),h,ex
def solve_ctrl(ctrl,h,ex,fp):
    P,pin=resample(ctrl,r/3);N=len(P);i2=idx(P,ex['i2p']);iF=idx(P,fp[:3]);ib=idx(P,ex['back']);ik1=idx(P,l2ch.KM1)
    i2,i3,ib=l2ch.freeze(P,pin,ex['back'])
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=[(i2,i3,.5),(ib,iF-30,.5)],free=(iF-30,N-1));return Q,dict(i2=i2,iF=iF,ib=ib)
def run(ks):
    CC.hand();fo,S=l2.finger_over();h3=[l2.H.layer('f3',**l2.F3)];t3=[l2.H.layer('f3t',**l2.F3)];tail=np.load('m_ref.npz')['tail']
    for k in ks:
        name='m_a4_%d'%k
        if k>=5:Q,h,info=l2ch.solve(0,fo,over=True,fp=fo[1],new=True,off=(None if k==6 else 50+(OFF-50)*FR[k][0]))
        else:
            ctrl,h,ex=build(k,fo);Q,info=solve_ctrl(ctrl,h,ex,fo[1])
        j=idx(Q,fo[2]);Q=np.r_[Q[:j],tail];dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];info['dQ']=dQ
        draw(Q,h,YELf,name,S=S_);jj=idx(Q,fo[4]);l2.comp(name,under=h3,over=t3,split=dQ[jj]);print(name,'끝',flush=True)
YELf=lambda s:np.tile(YEL,(len(s),1))
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5,6])
