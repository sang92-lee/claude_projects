# l 코 잡기(감아 코)
from dk import *
import k as K
from k import r,Rn,NY,ZN
TIP=262.;X1=395.;PIT=30.;YB=NY+40
def nd(tip=TIP):return needle((tip,NY,ZN),(1,0,0),Rn)
def first(x,tail=None):
    f=HERE+'/first.npy'
    if os.path.exists(f) and FZ:
        F=np.load(f)+np.array([x-X1,0,0]);return [np.array(q) if i else np.array(q) for i,q in enumerate(F)]
    K.LX=x;L=K.tight(236,22,15,2.1,ball=(0,0,0),tail=(x-60 if x<470 else x-10,452,0),tail2=(x-32 if x<470 else x-4,365,0));return L[:-2]
def ring(cx,cy,Rx,Ry,B,bx=1.36,zc=ZN):
    """실뭉치 쪽 실로 만든 동그라미: X 밑 -> 왼쪽 -> 위 -> 오른쪽 -> X 위. B: 왼쪽은 바늘 뒤, 오른쪽은 바늘 앞"""
    e=lambda d:np.array([cx+Rx*np.cos(np.radians(d)),cy+Ry*np.sin(np.radians(d)),zc+B*np.cos(np.radians(d))])
    return [np.array([cx,cy+bx*Ry,-.9*r])]+[e(d) for d in(135,180,-135,-90,-45,0,45)]+[np.array([cx-1,cy+bx*Ry-1,1.1*r])]
def done(x):return ring(x,NY-ZN+24,9,24,Rn+r,1.42)
BIG=dict(cx=163,cy=178,Rx=56,Ry=56,B=0,zc=0)
FZ=True
def go(ctrl,name,n,it=380,smooth=.18):
    nf=len(np.load(HERE+'/first.npy')) if FZ else 0
    c=[tuple(q)+((1,) if i in(0,len(ctrl)-1) or i<nf-5 else ()) for i,q in enumerate(ctrl)]
    P,pin=resample(c,r/3);Q=relax(P,pin,r,n,it=it,smooth=smooth,log=False);draw(name,[(Q,r,const(YEL))],[n],ghostN=[n]);return Q
END=np.array([-60.,340,0])
def pos(n):x1=max(X1,TIP+45+PIT*(n-1));return [x1-PIT*i for i in range(n)]
def onneedle(n):
    xs=pos(n);P=first(xs[0])
    for x in xs[1:]:P+=done(x)
    return P,xs[-1]
def mixr(a,b,t):return {k:a[k]*(1-t)+b[k]*t for k in a}
def stage(n,name,rg=None,end=END,mid=None):
    P,xl=onneedle(n)
    if rg is not None:
        R=ring(**rg);p=P[-1];q=R[0];P+=[(p+q)/2+np.array([0,14 if abs(p[0]-q[0])>60 else 4,-4])]+R
    P+=[P[-1]*.6+np.array(end)*.4+np.array([0,8,0]),np.array(end)];return P
D3=dict(BIG);D4=dict(BIG,cx=205,B=5,zc=6);D5=dict(BIG,cx=258,Rx=50,B=Rn+r,zc=ZN);D6=dict(cx=322,cy=NY-ZN+44,Rx=32,Ry=44,B=Rn+r,zc=ZN);D8=dict(cx=X1-PIT,cy=NY-ZN+24,Rx=9,Ry=24,B=Rn+r,zc=ZN)
def scene(n):
    N=nd()
    if n=='l1':go(stage(1,n),n,N)
    if n=='l2':
        P,_=onneedle(1);p=P[-1];cx=BIG['cx'];P+=[np.array([290,268.,0]),np.array([215,276.,0]),np.array([150,254,0])]+ring(**BIG)[2:4]+[np.array([140,126,0]),np.array([178,92,0]),np.array([205,40,0]),np.array([215,-60,0])];go(P,n,N)
    if n=='l3':go(stage(1,n,D3),n,N)
    if n=='l4':go(stage(1,n,D4),n,N)
    if n=='l5':go(stage(1,n,D5),n,N)
    if n=='l6':go(stage(1,n,D6),n,N)
    if n=='l7':go(stage(1,n,mixr(D6,D8,.55)),n,N)
    if n=='l8':go(stage(2,n),n,N)
    if n=='l8b':go(stage(2,n,D3),n,N)
    if n=='l8c':go(stage(2,n,dict(D6,cx=312)),n,N)
    if n=='l9':go(stage(3,n),n,N)
    if n=='l9b':go(stage(6,n),n,N)
    if n=='l10':go(stage(10,n),n,N)
    if n[:4]=='m_l6':
        import shutil;shutil.copy('%s/%s_raw.png'%(OUT,['l3','l4','l5','l6','l7','l8'][int(n[5])-1]),'%s/%s_raw.png'%(OUT,n))
def freeze():
    global FZ;FZ=False;P=stage(1,'');Q=go(P,'zf',nd());i=near(Q,(X1-42,240,-20));Q=Q[:i+1]
    j=near(Q,(X1-20,300,0),0,len(Q)//2);t=Q[:j];np.save(HERE+'/first.npy',np.vstack([t[::18],Q[j::3]]));FZ=True
if __name__=='__main__':
    if sys.argv[1]=='freeze':freeze();sys.exit()
    for n in sys.argv[1:]:scene(n)
