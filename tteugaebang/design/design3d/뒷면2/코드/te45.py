# m_te3 새 5번(옛 4와 5 사이): X가 풀려 가는 장
import os;os.environ['KIND']='e'
import te,tx
from te import *
from tx import loopT
if __name__=='__main__':
    SCN.ZM,SCN.OX,SCN.OY=E.CAM[2];g=setup('e');SRC=os.environ.get('SRC','../뒷면2');ref=np.load(SRC+'/te_ref_e.npy');g.sx0=float(np.load(SRC+'/te_sx0_e.npy'));g.e=0
    c5,h5,m5=te.out(5,g);d=nrm([.80,-.10,.60]);h=ohook(np.array([g.xn-20,YS2-34,ZL+2.1*r+18.])-14*d,d,gl=327);s=lambda x:float((x-h.tip[0])/d[0]);N=loopT(g,h,s(g.xT+12),.45,.45)
    a=len(g.F+g.Nin);b=next(i for i,p in enumerate(c5) if p==g.Nout[0]);old=BGp(h5);j=next(i for i,p in enumerate(c5) if p==old[0]);P=c5[:a]+N+c5[b:j]+BGp(h)+c5[j+5:]
    Q,info=solve(P,h,m5,g,ref,np.load(SRC+'/te_q_e_out4.npy'),'q45.npy');np.save('q45.npy',Q);draw(Q,h,colf(info),info,'m_te3_45',g);print(tx.crossX(Q,info))
