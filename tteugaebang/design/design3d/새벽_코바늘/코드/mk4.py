# 짧은뜨기 2 + 긴뜨기 1 + 한길긴뜨기 1 (10코). 마지막 코의 고리(바늘에 걸릴 자리) 바로 앞까지 -> dc4.pkl
import os;os.environ['KD']='f';os.environ['KIND']='f';os.environ['BASE']=os.path.abspath('base3.pkl')
import mqg
from mqg import *
g=setup('f');D=B5(g);H1=D.H1;yt=D.yt;ZL2=D.ZL2;VA=5*r;y2A=yt-2.3*r-VA;yV=y2A-1.2*r;gg=.6*G;yW=yt-2*r;a_=.7*2.5*r;R_=2.5*r;X=[g.xn-L*j for j in range(10)]
def W_(x):return rs([(x+3.4*r,yW+1.6*r,ZL2-R_-2*r),(x+a_,yW,ZL2-a_),(x+R_,yW,ZL2),(x+a_,yW,ZL2+a_),(x,yW,ZL2+R_),(x-a_,yW,ZL2+a_),(x-R_,yW,ZL2),(x-a_,yW,ZL2-a_),(x-1*r,yW+2*r,ZL2-R_-2.4*r)],11)
def body(x):return W_(x)+[(x+4,YS2-30,ZL-6*r),(x+.2*L,YS2-16,ZL-6*r),(x+.3*L,YS2-.5*r,ZL-5.6*r)]+zm2(legs(x,YS2,H1))+zm2(pull_up(x,YS2,H1,VA))+[(x-.6*G,y2A-1.3*r,ZL2-.6*r),(x,y2A-1.8*r,ZL2-.9*r),(x+.6*G,y2A-1.3*r,ZL2-.6*r)]+zm2(pull_dn(x,YS2,H1,VA))+[(x+1.2*r,y2A+3.4*r,ZL2-4.6*r),(x-gg,y2A+1.6*r,ZL2-2.4*r),(x-gg,y2A,ZL2+.3*r)]
Bd=lambda x:[(x+gg,y2A,ZL2+.3*r),(x+gg,y2A+1.6*r,ZL2-2.4*r),(x+gg+4,y2A+1.2*r,ZL2-5*r)]
xT,yT=g.xT,g.yT;x=X[0]
P=g.F+g.Nin+[(xT-G,yT-3*r,ZL+1*r),(xT-G+2,yV+1.6*r,ZL2+1.2*r)]+zm2(vhead(x,yV))+[(xT+G+2,yV+1.8*r,ZL2-1.6*r),(xT+G,yT-3*r,ZL+.6*r)]+g.Nout+body(x)
for a,x in zip(X,X[1:]):P+=zm2([(a-G,yV-1.4*r,ZL+.7*r),(a-3.7*r,yV-1.2*r,ZL+1.8*r)]+vhead(x,yV)+[(a-3.7*r,yV-1.2*r,ZL-1.8*r),(a+G,yV-1.4*r,ZL-.7*r)])+Bd(a)+body(x)
P=[tuple(p[:3]) for p in P];pickle.dump(dict(P=P,n0=len(g.F),xe=float(X[-1]),X=[float(v) for v in X],yV=float(yV),y2A=float(y2A),ZL2=float(ZL2),gg=float(gg),Bd=Bd(X[-1])),open('dc4.pkl','wb'));print(len(P),X[-1],yV,ZL2,YS2,yt)
