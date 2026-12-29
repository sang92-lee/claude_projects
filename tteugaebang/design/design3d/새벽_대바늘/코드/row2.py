# tm16, tm17a, tm17b, tm17: 헌 코 모두 베이지 / tm18: 10줄(가로줄 5개)
import os,sys;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;D_=os.path.dirname(H0);sys.path[:0]=[os.path.dirname(D_)+'/대바늘/코드'];T=os.environ.pop('T',None);ARG=sys.argv[1:]
import dk;dk.OUT='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid' if T else D_
import mw as MW;from dk import *;A=np.array
if 'B' in ARG:
    MW.ORG=CREAM;q=MW.row1()
    for nm,d in(('tm16',0),('tm17a',60),('tm17b',120),('tm17',180)):MW.show(nm,*q,d)
if 'C' in ARG:
    import fab;R=10;n=10;r=8.8;z=.70;F=fab.Fab(r,w=48/r,H=3.9,d=1.05,x0=0,yb=0,Rn=MW.Rn);F.yb=F.H*(R+1.05)+4;sg=lambda j:1 if (R-j)%2 else -1
    C=[A([F.x(0)-46,F.yb+62,0]),A([F.x(0)-30,F.yb+12,0])]
    for i in range(n):C+=F.cast(i,1,sg(1))
    for j in range(1,R+1):
        dr=-1 if j%2 else 1
        for i in (range(n) if dr>0 else range(n-1,-1,-1)):C+=F.loop(i,j,dr,sg(j),sg(j+1)) if j<R else F.onneedle(i,j,dr,sg(j),0)
    m0=len(C);C+=[C[-1]+A([22,10,-10]),C[-1]+A([70,80,-14]),C[-1]+A([330,190,-14])]
    f=lambda p:A([(p[0]-F.x(n-1)/2)*z+362,p[1]*z+95,p[2]*z]);P=[f(p) for p in C]
    S_,_=resample([tuple(p) for p in P],r*z/3);cf=bands(S_,[near(S_,P[m0-1],len(S_)//2)],[CREAM,YEL]);h=needle(f(A([F.x(n-1)+50,0,0])),(-1,0,0),MW.Rn*z);draw('tm18',[(S_,r*z,cf)],[h],ghostN=[h])
