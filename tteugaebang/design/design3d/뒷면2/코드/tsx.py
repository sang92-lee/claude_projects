# 고리에서 다 빠져나온 순간.  python3 tsx.py ts|th 1 2
import sys,os
import lx
if sys.argv[1]=='th':
    import th;from th import *;NMX={1:'th_빼냄1',2:'th_빼냄2'}
else:
    import ts;from ts import *;NMX={1:'ts3x',2:'ts4x'}
def scx(nc):
    P=list(ts.R2);mk=dict(up=P[-1]);r0=HD.ringc;xl_=ts.xl;ylast=Y2-HD.DH*nc
    HD.ringc=lambda xc,yr,front=True:lx.loose(xc,yr) if abs(yr-ylast)<1e-6 else r0(xc,yr,front)
    C,cx,cy=HD.chains(xl_,nc);HD.ringc=r0;P+=ts.tr(C);x=cx[-1];y=cy[-1]+ts.TR[1];z=ts.ZL2
    In=ts.tr(HD.enter(cx[-1],cy[-1],cy[-1]+HD.DH-.5*r));Out=ts.tr(HD.leave(cx[-1],cy[-1]))
    h=ohook((x-64,y-52-lx.UPH,z),(1,0,0),gl=420);P+=In+ring(h,64,64-G,64+G)+Out;mk['n0']=In[2];mk['ex']=Out[-1];fg=tailf(x,y,z-11*r);mk['fp']=fg[2]
    mk['o0']=mk['up'] if nc==1 else ts.tr(HD.enter(cx[0],cy[0],cy[0]+HD.DH-.5*r))[2]
    return P+fg,h,mk
ref=ts.ref2()
for a in sys.argv[2:]:
    nc=int(a);c,h,m=scx(nc);Q,i=ts.solve2(c,h,m,ref);P,_=resample(c,r/3);s0,s1=[i['dQ'][idx(P,m[k])] for k in('o0','n0')]
    st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-i['s2'])/6+.5,0,1)[:,None];c=c*(1-t)+ROW2*t
        t=st(s,s0,s1);c=c*(1-t)+LOOPC*t;t=np.clip((s-s1)/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
    camto(.85,(ts.xl,ts.Y22,ts.ZL2),(385,470));ghost(Q,h,cf,NMX[nc],i,m)
