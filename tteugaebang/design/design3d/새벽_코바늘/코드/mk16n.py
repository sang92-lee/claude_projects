# 짧은뜨기만 16줄(10코). 두 줄 판(ts)의 둘째 줄을 뒤집어 가며 쌓는다 -> sc16.pkl
import os,sys,pickle
import ts_n as ts
from ts_n import *
NR=int(os.environ.get('NR','16'))
T,_=tch(xp);T=T[:-3]+[(xp+G,Y2,ZL),(xp+4,Y2+1.0*r,ZL-1.7*r),(xp-G,Y2+.7*r,ZL-3.6*r)]
S2=[tuple(p[:3]) for p in R2[N0:]];dx=xl-xp;d=np.array([dx,Y22-Y2,ZL2-ZL]);P=[np.array(p[:3]) for p in R2];off=d.copy()
for k in range(3,NR+1):
    c=np.array([xp,0,ZL])+off;fv=lambda p:np.array([2*c[0]-p[0],p[1],2*c[2]-p[2]])
    P=[fv(p) for p in P+[np.array(q[:3])+off for q in T]]+[np.array(q)+off for q in S2];off=off+d
last=off-d;sh=np.array([-292.52,160.2-2.3*r,90.4])-np.array([xl,Y22,ZL2])-last;last=last+sh;P=[p+sh for p in P];W=lambda Q:[tuple(np.array(p[:3])+last) for p in Q]
bd=W(zm2(pull_dn(xl,YS2))[1:]);X_=xl+last[0];y=Y22+last[1];z=ZL2+last[2]
print('점',len(P),'xe',X_,'Y22',y,'z',z,'줄높이',d);print('bd',np.round(np.array(bd)-[X_,y,z],1).tolist(),'up',np.round(P[-1]-[X_,y,z],1),'r',r,'G',G)
pickle.dump(dict(P=[tuple(p) for p in P],xe=float(X_),yV=float(y+2.3*r),y2A=float(y+3.5*r),ZL2=float(z),gg=float(G),Bd=bd),open(os.path.join(os.path.dirname(os.path.abspath(__file__)),os.environ.get('OUT','sc16.pkl')),'wb'))
