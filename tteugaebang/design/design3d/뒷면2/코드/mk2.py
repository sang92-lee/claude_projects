# 2줄 편물(짧은뜨기 2줄 + 사슬 2개, 뒤집은 뒤)을 te/tf의 좌표에 맞춰 저장
import pickle,e
b0=e.base_dn
import ts
from ts import *
e.base_dn=b0
F,xm=fabric();xpT=xm[-1]
C,cx,cy=HD.chains(xl,2);P=[tuple(np.array(p[:3])-TR) for p in R2]+[tuple(p[:3]) for p in C]
P=flip(P,xl);dx=xpT-xl;P=[(p[0]+dx,p[1],p[2]) for p in P]
xT=2*xl-cx[-1]+dx;xm2=XN[-2]+dx+xl*0
fv=lambda p:(2*xl-p[0]+dx,p[1],2*ZL-p[2])
pickle.dump(dict(F=P,tv=[fv((XN[-2]-G,Y2-1.4*r,ZL+.7*r)),fv((XN[-2]+G,Y2-1.4*r,ZL-.7*r))],t0=fv((xl-G,Y2,ZL)),xT=xT),open('base2.pkl','wb'))
g=te.setup('f');print(len(P),xT,g.xT,[np.round(a) for a in g.tv],[np.round(fv((XN[-2]-G,Y2-1.4*r,0)))],np.round(g.F[-1]),np.round(P[-1]))
