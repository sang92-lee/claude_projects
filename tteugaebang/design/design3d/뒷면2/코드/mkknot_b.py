# 뒤집은 그림용 작은 매듭: 가닥 순서와 위아래는 knot_s와 같고, 뒷면에서 접힌 고리의 두 가닥만 벌리고 짧게 -> knot_sb.npz
import sys,os,numpy as np
import scene as SCN
from scene import *
from r3d import relax,render,resample
z=dict(np.load('knot_s.npz'));A,B=z['A'],z['B'];K=lambda s,t,q,p=0:tuple(z['KC']+s*z['KA']+t*r*z['KB']+q*r*z['KN'])+((1,) if p else ())
sb=(B-z['KC'])@z['KA'];tb=(B-z['KC'])@z['KB']/r;zb=(B-z['KC'])@z['KN']/r
if __name__=='__main__':
    print(np.round(np.c_[sb,tb,zb],1).tolist())
    i=int(np.argmax(sb<float(os.environ.get('CUT','-8'))));V=int(os.environ.get('V','1'))
    TB=[[K(-15,2.2,-.7),K(-19.5,2.9,-2.3),K(-15,3.3,-4.1),K(-4,3.0,-5.0),K(8,2.4,-5.0)],
        [K(-15,2.0,-.7),K(-20,1.0,-2.6),K(-17,-.6,-4.6),K(-7,-1.7,-5.3),K(6,-1.2,-5.0)],
        [K(-16,2.4,-.6),K(-22,3.5,-2.2),K(-17,4.4,-4.0),K(-5,4.1,-4.9),K(9,3.0,-5.0)]][V]
    P1=chain_loop(X1)
    C=[tuple(v)+(1,) for v in A]+P1[2:9]+[tuple(v)+(1,) for v in B[:i]]+TB+P1[12:]
    for k in range(1,4):C+=chain_loop(X1+L*k)
    C+=[(X1+4*L,yc,0,1)]
    P,pin=resample(C,r/3);Q=relax(P,pin,r,None,it=520,smooth=.18);jA=idx(P,A[-1]);j0=idx(P,B[0]);j1=idx(P,TB[-2])
    np.savez('knot_sb.npz',A=A,B=np.r_[Q[j0:j1:2],Q[j1:j1+1]],KC=z['KC'],KA=z['KA'],KB=z['KB'],KN=z['KN'])
    fl=lambda Q:np.c_[2*(X1+60)-Q[:,0],Q[:,1],-Q[:,2]]
    QF=fl(Q);SCN.ZM=3.0;c=SCN.rot(np.array([[X1+60+60,yc,0.]]))[0];SCN.OX=c[0]-350/SCN.ZM;SCN.OY=c[1]-250/SCN.ZM
    render(700,500,3,[(SCN.view(QF),r*SCN.ZM,lambda s:np.tile(CREAM,(len(s),1)))],None,out='zkb%d.png'%V)
