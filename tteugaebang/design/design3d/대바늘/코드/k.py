# k 매듭 고리
import sys
from dk import *
r=8.8;Rn=9.5;C0=np.array([305.,182.]);R0=94.;NY=182.;ZN=r+Rn;LX=305.
END=(-60,0)
def p(a,b,z=0):return np.array([C0[0]+R0*a,C0[1]+R0*b,z*r])
def ang(d,z=0):t=np.radians(d);return p(np.cos(t),np.sin(t),z)
U=lambda x,y,z=0:np.array([x/2.,y/2.,z*r])
TAIL=(290,905)
def go(ctrl,name,nd=None,it=420,pins=(),smooth=.18,**k):
    c=[tuple(q)+((1,) if i in(0,len(ctrl)-1) or i in pins else ()) for i,q in enumerate(ctrl)]
    P,pin=resample(c,r/3);Q=relax(P,pin,r,nd,it=it,smooth=smooth,log=False)
    draw(name,[(Q,r,const(YEL))],[nd],ghostN=[nd] if nd else [],**k);return Q
CIR=lambda:[U(*TAIL),U(438,774),p(0,1.41,-.9)]+[ang(d) for d in(45,0,-45,-90,-135,180,135)]+[p(0,1.41,.9)]
ENDK3=[p(.6,1.95),U(1000,760),U(1250,800),U(1500,830)]
UND=[p(.55,1.95),p(1.05,2.0),p(1.32,1.6),p(1.1,1.15,-1.6),p(.64,.77,-1.6)]
FLATEND=[p(-.77,-.62,-2),p(-1.3,-.95,-.8),U(150,150),U(-60,90)]
def flat7(over):   # 바늘 앞을 지나는 자리
    return [p(.2,.33,0),p(.08,.1,2.4 if over else 0),p(-.02,-.02,4.2 if over else 0),p(-.12,-.14,2.6 if over else 0),p(-.42,-.38,-.8)]
def tight(cy,Rx,Ry,A,ball,tail,tail2,gap=13.,ny=NY,top=NY-ZN+2):
    """매달린 매듭. cy: 매듭 가운데 높이. 감은 줄 앞=아래, 뒤=위"""
    c=np.array([LX+4,cy]);q=lambda a,b,z:np.array([c[0]+Rx*a,c[1]+Ry*b,z*r])
    e=lambda d:q(np.cos(np.radians(d)),np.sin(np.radians(d)),A*np.sin(np.radians(d)))
    L=[np.array(tail),np.array(tail2),q(-.05,1.25,A-.9)]+[e(d) for d in(38,0,-45,-90,-135,180,140)]+[q(-.05,1.05,A+1.05)]
    L+=[q(.7,1.75,A+.6),q(1.3,1.9,A-.6),q(1.45,1.25,-A*.4),q(1.0,.8,-A*.75),q(.62,.45,-A*.35)]
    x=LX;zf=ZN+Rn+r;zc=ZN
    L+=[np.array([x+gap+1,(cy+ny)/2+6,zc+3]),np.array([x+gap-3,ny+4,zf-1]),np.array([x+1,ny-ZN-.5,zc]),np.array([x-gap+3,ny+4,zc-Rn-r]),np.array([x-gap-1,(cy+ny)/2+6,-2])]
    L+=[q(-.62,.45,-A*.35),q(-1.3,.95,-A*.9),np.array([c[0]-Rx-70,cy+18,-A*r*.5]),np.array(ball)]
    return L
FL=lambda over=True:CIR()+UND+flat7(over)+FLATEND
def nd(tipx):return needle((tipx,NY,ZN),(1,0,0),Rn)
TIP=172.
def T(kind):
    big=dict(cy=282,Rx=22,Ry=15,A=2.1);sm=dict(cy=236,Rx=22,Ry=15,A=2.1)
    if kind=='big':return tight(ball=(-60,330,0),tail=(150,470,0),tail2=(225,395,0),**big)
    if kind=='small':return tight(ball=(-60,330,0),tail=(150,470,0),tail2=(230,365,0),**sm)
def down7():
    """실뭉치 쪽만 바늘 뒤로 내린 모습: 동그라미는 아직 크다"""
    P=FL()[:-9];x=LX
    return P+[np.array([x+15,NY+22,18.]),np.array([x+7,NY+2,ZN+Rn+r]),np.array([x-1,NY-ZN-.5,ZN]),np.array([x-14,NY+4,ZN-Rn-r]),np.array([x-34,NY+30,-6]),np.array([x-62,NY+46,-1.4*r]),np.array([x-96,NY+58,-1.8*r]),np.array([x-150,NY+68,-.8*r]),np.array([-60.,300,0])]
def mix(u):
    A=down7();B=T('big');return [lerp(a,b,u) for a,b in zip(A,B)]
def scene(n):
    line=[U(250,860),U(420,790),U(640,640),U(840,470),U(1010,330),U(1250,200),U(1500,90)]
    if n in('k1','k2'):go(line,n)
    if n=='k2b':go([U(272,884),U(430,782),U(600,672),U(752,508),U(806,378),U(760,240),U(610,176),U(440,190),U(300,270),U(170,400),U(20,470),U(-120,500)],n)
    if n=='k3b':go(CIR()+[p(.55,1.95),p(1.15,2.0),p(1.6,1.45),p(1.72,.6),p(1.75,-.5),p(1.95,-1.7),p(2.1,-2.6)],n)
    if n=='k3':go(CIR()+ENDK3,n)
    if n=='k4':go(FL(False),n)
    if n=='k5':go(FL(False),n,nd(332))
    if n=='k6':go(FL(),n,nd(272))
    if n=='k7':go(FL(),n,nd(TIP))
    if n=='k7b':go(down7(),n,nd(TIP))
    if n=='k8a':go(mix(.45),n,nd(TIP))
    if n=='k8':go(mix(.76),n,nd(TIP))
    if n[:4]=='m_k7':
        import shutil;src=['k5','k6','k7','k7b','k8a','k8'][int(n[5])-1];shutil.copy('%s/%s_raw.png'%(OUT,src),'%s/%s_raw.png'%(OUT,n))
    if n=='k9b':go([lerp(a,b,.5) for a,b in zip(T('big'),T('small'))],n,nd(TIP))
    if n=='k9':go(T('big'),n,nd(TIP))
    if n=='k10':go(T('small'),n,nd(TIP))
if __name__=='__main__':
    for n in sys.argv[1:]:scene(n)
