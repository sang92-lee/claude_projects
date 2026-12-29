# 움직임: 시작 매듭 짓기 (b_3 -> b_8). 동그라미 속으로 실을 꺼내 당기고, 짧은 실을 당겨 조인다
import sys,os,pickle,shutil,numpy as np
import b as B
from b import *
S_=int(os.environ.get('S','6'))
A=dict(C=(610,365),R=188,tail=(290,905),bw=75.2,tipx=610+2.75*188);Z=dict(C=(700,420),R=40,tail=(210,860),bw=52,tipx=700+4.9*72)
def mid(f):
    C=tuple((1-f)*np.array(A['C'])+f*np.array(Z['C']));R=(1-f)*A['R']+f*Z['R'];tx=(1-f)*A['tipx']+f*Z['tipx']
    return dict(st=3,C=C,R=R,tail=tuple((1-f)*np.array(A['tail'])+f*np.array(Z['tail'])),bw=(1-f)*A['bw']+f*Z['bw'],t=(tx-C[0])/R)
FR={1:dict(st=3),2:dict(st=3,t=1.52,bw=.29*188),3:dict(st=3,t=1.95),4:dict(st=3,t=2.75),5:mid(.4),6:mid(.75),7:dict(st=3,t=352.8/40,C=(700,420),R=40,tail=(210,860),bw=52)}
def run(ks):
    cam(1.1,-180,89.5)
    for k in ks:
        name='m_b6_%d'%k;ctrl=B.flat(**FR[k]);P,pin=resample(ctrl,r/3);Q=relax(P,pin,r,None,it=420,smooth=.18)
        draw(Q,B.FAR(),B.YELf,name,S=S_);shutil.copy(name+'_3d.png',name+'_raw.png');print(name,'끝',flush=True)
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or list(FR))
