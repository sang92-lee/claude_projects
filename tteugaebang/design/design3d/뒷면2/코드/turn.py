# 판이 돌아가는 중(사슬 2개까지 뜬 뒤).  python3 turn.py ts|th 각도
import sys,os,math
if sys.argv[1]=='th':
    import th;from th import *;nm='th_돌리는중'
else:
    import ts;from ts import *;nm='f1m'
A=math.radians(float(sys.argv[2]));c_,s_=math.cos(A),math.sin(A);ref=ts.ref2()
c7,h,m=ts.scene_(7);C,cx,cy=HD.chains(ts.xl,2);xa=cx[-1];za=ts.ZL2;n=len(ts.R2)+len(C)
def R(p):dx,dz=p[0]-xa,p[2]-za;return (xa+dx*c_-dz*s_,p[1],za+dx*s_+dz*c_)
qf='q7.npy'
Q7=np.load(qf) if os.path.exists(qf) else ts.solve2(c7,h,m,ref)[0];np.save(qf,Q7)
c=[R(p) for p in c7[:n+2]]+[tuple(p[:3]) for p in c7[n+2:]]
P0,_=resample(c7,r/3);j=idx(P0,c7[n-1])-4
P,pin=resample(c,r/3);N=len(P);B=np.array([R(q) for q in Q7[:j]]);dl=B[-1]-P[j-1];P[j:j+30]+=dl*np.linspace(1,0,30)[:,None];P[:j]=B;pin[:j]=True
I=lambda p:idx(P,p);iF=I(m['fp']);iX=I(m['ex']);gw=np.ones(N);gw[:iX+8]=SCN.SQ
Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(iX+4,iF-30,.5)],free=(iF-30,N-1),gapw=gw)
dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];s0,s1=dQ[I(m['n0'])],dQ[iX]
def cf(s):
    c=np.tile(CREAM,(len(s),1));t=np.clip((s-s0)/6+.5,0,1)[:,None];c=c*(1-t)+LOOPC*t;t=np.clip((s-s1)/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
ZZ=float(os.environ.get('TZ','.72'));camto(ZZ,(xa,cy[-1]+ts.TR[1],za),(500,300));ghost(Q,h,cf,nm+os.environ.get('SFX',''),dict(in0=0),{})
