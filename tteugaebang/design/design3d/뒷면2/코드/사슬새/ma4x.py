import ma4
from ma4 import *
from wr import yoN
CC.hand();fo,S=l2.finger_over();h3=[l2.H.layer('f3',**l2.F3)];t3=[l2.H.layer('f3t',**l2.F3)];tail=np.load('m_ref.npz')['tail']
h=ohook((XR-(50+(OFF-50)*1.45),YH,4.0),(1,0,0),gl=318);ctrl,ex=l2ch.work(0,h,YH,fo,fp=fo[1]);base=ctrl[:-len(fo)];Y=yoN(h);W3=lambda *p:tuple(h.W(p));b=np.array(fo[0][:3])
mid=[(h.tip[0]+58,YH+62,-4.4*r),Y[0],Y[1]+(1,),Y[2]+(1,),W3(30,-16,17)+(1,),W3(17,-10,20)+(1,),W3(2,-22,14)+(1,)]
mid+=[tuple(np.array(W3(2,-22,14))*(1-f)+b*f+np.array([0,0,4*f])) for f in(.35,.7)]
Q,info=solve_ctrl(base+mid+list(fo),h,ex,fo[1]);j=idx(Q,fo[2]);Q=np.r_[Q[:j],tail];dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
draw(Q,h,YELf,'m_a4_4x',S=S_);l2.comp('m_a4_4x',under=h3,over=t3,split=dQ[idx(Q,fo[4])])
