# m 수업의 전체 모습: m1 m2 m2b m3 / m16 m17a m17 / m18
from dk import *
import m as M, k as K
from m import A
r=8.8;k=r/M.r;Rn=M.Rn*k;WW=48.;XR=540.;NYW=190.;CX=352.;n=10
def T(p):p=np.array(p,float);return np.r_[(p[:2]-[M.X0,M.NY])*k+[XR,NYW],p[2]*k]
YBW=T([0,M.YB,0])[1];D=WW/k
def knot(dropped=False):
    """맨 왼쪽 = 매듭 고리로 만든 첫 코 (뒤집어 본 모습). 짧은 실 끝부터"""
    x=XR-WW*(n-1);K.LX=0;cy=YBW-8;L=K.tight(cy,22,14,2.1,ball=(0,0,0),tail=(30,cy+128,0),tail2=(18,cy+70,0),ny=NYW,gap=12)[:-2]
    L=[A([-(p[0]-4)+x,p[1],-(p[2]-K.ZN)]) if 15<=i<20 else A([-(p[0]-4)+x,p[1],-p[2]+4]) for i,p in enumerate(L)]
    if dropped:
        h=cy-50;y=[cy-20,cy-36,h,cy-36,cy-20];z=[2,-4,-11,-4,2];xx=[-19,-19,0,19,19]
        for j in range(5):L[15+j]=A([x+xx[j],y[j],z[j]])
    return L
def rot(P,deg):
    a=np.radians(deg);P=np.array(P,float);x=P[...,0]-CX;z=P[...,2].copy();P[...,0]=CX+x*np.cos(a)+z*np.sin(a);P[...,2]=-x*np.sin(a)+z*np.cos(a);return P
def spin(h,deg):
    g=Hook([]);g.segs=[np.c_[rot(s[:,:3],deg),s[:,3]] for s in h.segs];g.handle=1e9;return g
BALLW=[A([XR+60,YBW+34,-18]),A([XR+190,YBW+66,-22]),A([XR+1100,YBW+120,-22])]
def solve(P,a,b,h,npin=1,it=260):
    c=[tuple(q)+((1,) if i in(0,len(P)-1) else ()) for i,q in enumerate(P)]
    S_,pin=resample(c,r/3);Q=relax(S_,pin,r,h,it=it,smooth=.17,log=False);ia=near(Q,P[a]);ib=near(Q,P[b-1],ia);return Q,bands(Q,[ia-3,ib],[CREAM,ORG,YEL],5)
def row0():
    P=knot()
    for i in range(n-2,-1,-1):P+=[T(p) for p in M.ring(M.X0-D*i)]
    b=len(P);a=b-11;h=needle((XR+74*k,NYW,0),(-1,0,0),Rn);P+=[T([M.X0+26,M.YB+6,-1.7*M.r])]+BALLW;Q,cf=solve(P,a,b,h);return Q,cf,h
def row1():
    P=knot(True)
    for i in range(n-2,-1,-1):P+=[T(p) for p in M.dropped(M.X0-D*i)]
    b=len(P);a=b-11;t=A([M.X0-D*(n-1)-60,M.NY,2.]);u=M.tilt(0,0)
    P+=[T([M.X0+24,M.YB+4,-1.9*M.r]),T([M.X0+27,M.YB-22,-2.3*M.r])]
    for i in range(n):
        x=M.X0-D*i;P+=[T(p) for p in M.loop1(x,x+8,t,u)]
        if i<n-1:P+=[T([x-26,M.YB-30,-2.8*M.r]),T([x-D+42,M.YB-30,-2.8*M.r])]
    x=XR-WW*(n-1);P+=[A([x-24,YBW-26,-2.4*r]),A([x-70,YBW+20,-2*r]),A([x-180,YBW+70,-2*r]),A([x-1100,YBW+130,-2*r])]
    h=needle(T(t),(1,0,0),Rn);Q,cf=solve(P,a,b,h);return Q,cf,h
def show(name,Q,cf,h,deg):
    q=rot(Q,deg);g=spin(h,deg);draw(name,[(q,r,cf)],[g],ghostN=[g])
def garter(name,R=9):
    import fab;F=fab.Fab(r,w=WW/r,H=3.9,d=1.05,x0=XR-WW*(n-1),yb=0,Rn=Rn);F.yb=NYW+F.H*(R+1.05)+4
    sg=lambda j:1 if (R-j)%2 else -1;C=[A([F.x(0)-46,F.yb+44,0]),A([F.x(0)-30,F.yb+8,0])]
    for i in range(n):C+=F.cast(i,1,sg(1))
    for j in range(1,R+1):
        dr=-1 if j%2 else 1
        for i in (range(n) if dr>0 else range(n-1,-1,-1)):C+=F.loop(i,j,dr,sg(j),sg(j+1)) if j<R else F.onneedle(i,j,dr,sg(j),NYW)
    m0=len(C);C+=[C[-1]+A([22,10,-10]),C[-1]+A([60,60,-14]),C[-1]+A([190,120,-14])] if R%2==0 else [C[-1]+A([-22,10,-10]),C[-1]+A([-60,60,-14]),C[-1]+A([-190,120,-14])]
    S_,_=resample([tuple(q) for q in C],r/3);cf=bands(S_,[near(S_,C[m0-1],len(S_)//2)],[CREAM,YEL]);h=needle((XR+74*k,NYW,0),(-1,0,0),Rn);draw(name,[(S_,r,cf)],[h],ghostN=[h])
if __name__=='__main__':
    for w in sys.argv[1:]:
        if w=='A':
            q=row0()
            for nm,d in(('m1',180),('m2',125),('m2b',55),('m3',0)):show(nm,*q,d)
        if w=='B':
            q=row1()
            for nm,d in(('m16',0),('m17a',60),('m17b',120),('m17',180)):show(nm,*q,d)
        if w=='C':garter('m18',6)
