# 짧은뜨기 2줄 + 긴뜨기 1줄 + 사슬 2개(뒤집은 뒤)
import os;os.environ['KD']='f';os.environ['KIND']='f';os.environ['BASE']=os.path.abspath('base2.pkl')
import e;b0=e.base_dn
import mq
from mq import *
e.base_dn=b0;te.KIND='f'
g=setup('f');Pf,h,m=frame(7,g);H=3*r;V=2.*r;yt=YS2-5.55*r-H;y2=yt-2.3*r-V;ZL2=ZL+2.1*r+ZL-r;X=[g.xn-L*j for j in range(10)]
pe=zm2(pull_up(X[0],YS2,H,V))[-1];j=next(i for i,p in enumerate(Pf) if tuple(p[:3])==tuple(pe[:3]));P=[tuple(p[:3]) for p in Pf[:j+1]]
a_=.7*2.5*r;R_=2.5*r;yW=yt-2.*r
def W_(x):return rs([(x+3.4*r,yW+1.6*r,ZL2-R_-2*r),(x+a_,yW,ZL2-a_),(x+R_,yW,ZL2),(x+a_,yW,ZL2+a_),(x,yW,ZL2+R_),(x-a_,yW,ZL2+a_),(x-R_,yW,ZL2),(x-a_,yW,ZL2-a_),(x-1*r,yW+2*r,ZL2-R_-2.4*r)],11)
for a,x in zip(X,X[1:]):
    P+=zm2([(a-G,y2-1.4*r,ZL+.7*r),(a-3.7*r,y2-1.2*r,ZL+1.8*r)]+vhead(x,y2)+[(a-3.7*r,y2-1.2*r,ZL-1.8*r),(a+G,y2-1.4*r,ZL-.7*r)]+pull_dn(a,YS2,H,V))
    P+=W_(x)+[(x+4,YS2-30,ZL-6*r),(x+.2*L,YS2-16,ZL-6*r),(x+.3*L,YS2-.5*r,ZL-5.6*r)]+zm2(legs(x,YS2,H))+zm2(pull_up(x,YS2,H,V))
P=[tuple(p[:3]) for p in P];pickle.dump(dict(P=P,n0=len(g.F),y2=float(y2),ZL2=float(ZL2),xl=float(X[-1]),X=[float(x) for x in X],H=H,V=V),open('hdc.pkl','wb'));raise SystemExit
TR=np.array([0,y2-Y2,ZL2-ZL]);xl=X[-1];C,cx,cy=HD.chains(xl,2);P=[tuple(np.array(p)-TR) for p in P]+[tuple(p[:3]) for p in C]
xp=g.xn+.25*L;dx=xp-xl;fv=lambda p:(2*xl-p[0]+dx,p[1],2*ZL-p[2]);A=X[-2]
pickle.dump(dict(F=[fv(p) for p in P],tv=[fv((A-G,Y2-1.4*r,ZL+.7*r)),fv((A+G,Y2-1.4*r,ZL-.7*r))],t0=fv((xl-G,Y2,ZL)),xT=2*xl-cx[-1]+dx),open('base3.pkl','wb'))
print(len(P),2*xl-cx[-1]+dx,g.xT)
