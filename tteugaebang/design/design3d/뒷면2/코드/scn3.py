# 짧은뜨기 첫 줄(새 자세): 바늘을 앞으로 눕히며 고리가 X자로 꼬인 뒤 코에 넣기.  i 1..7 -> m_sc2 / o 1..7 -> m_sc3
import os,sys
import msc
from msc import *
from wr import yoN,BGN
DE=nrm((.74,.42,.46));RT=np.array([x6+10,yc-w-1.6*r,2.6*r]);SL=float(os.environ.get('SL','102'));LP0=np.array([x6+10,286.,4.]);LP1=PTH+SL*DE
def lpos(t):
    a,b=LP0-RT,LP1-RT;ra,rb=np.hypot(*a[1:]),np.hypot(*b[1:]);ta=np.arctan2(a[2],-a[1]);tb=np.arctan2(b[2],-b[1]);th=ta+(tb-ta)*t;R=ra+(rb-ra)*t+16*math.sin(math.pi*t)
    return RT+np.array([a[0]+(b[0]-a[0])*t,-R*math.cos(th),R*math.sin(th)])
def rot(t,u):
    d=nrm((1-t)*np.array([1.,0,0])+t*DE);return ohook(lpos(t)-u*d,d,gl=(1-t)*318+t*330)
def lp2(h,u,t):return ring(h,u,u-6+t*SP,u+8-t*SP,toward=tuple(RT+np.array([0,0,t*6])),flip=FL)
def N2(h,u,t):S0=loop2_start();return S0+lp2(h,u,t)+L2E
SHk=lambda wh,k:.5+.42*({1:0,2:.33,3:.68}.get(k,1.) if wh=='i' else {5:.62,6:.3,7:0.}.get(k,1.))
SP=float(os.environ.get('SP','27'));FL=bool(int(os.environ.get('FL','0')));A_={4:-26,5:14,6:52,7:96}
def ins(k):
    if k<4:t=(0,.33,.68)[k-1];u=196.+t*(SL-26-196);h=rot(t,x6+10-214) if k==1 else rot(t,u);u=x6+10-214 if k==1 else u;return h,N2(h,u,t)+TOF+FING
    a=A_[k];h=ohook(PTH-a*DE,DE,gl=330);return h,N2(h,a+SL,1.)+TOF+FING
def outs(k):
    if k==1:return ins(7)
    if k==2:
        h=ohook(PTH-96*DE,DE,gl=330);t=np.array(h.W((33,-7,0)));Y=yoN(h);return h,N2(h,96+SL,1.)+[(x5+14,yc,-5.4*r),tuple(t+np.array([44,14,-26]))]+Y+[tuple(np.array(Y[-1])+np.array([-14,-22,-10]))]+[(262,150,-10*r)]+FING[3:]
    q=QT
    if k==3:
        dp=float(os.environ.get('DP','40'));h=ohook(PTH-dp*DE,DE,gl=330);Y=yoN(h);t=np.array(h.W((33,-7,0)))
        return h,N2(h,dp+SL,1.)+[(x5+20,yc+.1*w,-5*r)]+Y+[tuple(np.array(Y[-1])+np.array([-16,-12,-14]))]+[(x4+.45*L,yc-w-20,-7.0*r)]+FING
    if k==4:h=ohook(PTH+26*DE,DE,gl=330);u=SL-26.;t=1.;u1=None
    else:
        t={5:.62,6:.3,7:0.}[k];u=x6+10-214 if k==7 else {5:104.,6:150.}[k];h=rot(t,u);u1={5:52.,6:84.,7:x4+.7*L-214}[k]
    R1=[tuple(h.W(p)) for p in [(-8,12,-16),(18,15,-q*.95),(29,9.5,-q*.55),(34,7,0),(29,9,q*.55),(16,7,q*1.1),(-6,0,18)]] if u1 is None else ring(h,u1,u1-9,u1+10,toward=(x4+.7*L,yc-w,6.),flip=True)
    return h,loop2_start()+lp2(h,u,t)+loop2_end()+hole_up()+R1+hole_down()+[(x4+.8*L,yc-w-30,-6.2*r)]+FING
if __name__=='__main__':
    SCN.OX=88;P1,_=resample(base()+loop2_start()+ring(HA(),x6+10-214,x6+4-214,x6+18-214)+L2E+TOF+FING,r/3);ref=np.load('ref.npy');jf=idx(P1,(xs[2],yc-.34*w,-1.4*r));wh=sys.argv[1]
    for k in map(int,sys.argv[2:]):
        h,c=(ins if wh=='i' else outs)(k);ctrl=base()+c;P,pin=resample(ctrl,r/3);N=len(P);i2=idx(P,(x6,yc-.34*w,-1.4*r));e2=idx(P,L2E[4]);iF=idx(P,FING[3]);P[:jf]=ref[:jf];pin[:jf]=True
        nm='m_sc%d_%d'%(2 if wh=='i' else 3,k);qf='q_'+nm+'.npy'
        if os.environ.get('REUSE') and os.path.exists(qf):Q=np.load(qf);assert len(Q)==N
        else:Q=relax(P,pin,r,h,it=600,smooth=.16,shrink=[(i2,e2,SHk(wh,k)),(e2+4,iF-30,.6 if wh=='i' or k<3 else .8)],free=(iF-30,N-1));np.save(qf,Q)
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];out(nm,Q,h,cf_out(P,dQ,i2))
