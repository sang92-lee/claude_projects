# 뜬 판: 한 가닥으로 이어진 대바늘 편물. 크기는 r 에 맞춰 커진다
from dk import *
class Fab:
    def __init__(s,r,w=4.1,H=2.75,Rn=None,d=.95,x0=0,yb=0,hl=0):
        """x0: 0번 칸 가운데 x, yb: 0번 줄 밑 y. 칸 번호는 왼쪽부터"""
        s.r=r;s.w=w*r;s.H=H*r;s.d=d*r;s.x0=x0;s.yb=yb;s.Rn=Rn or 1.08*r
    def x(s,i):return s.x0+s.w*i
    def y(s,j,v):return s.yb-s.H*(j+v)
    def loop(s,i,j,dr,sj,sn,low=True):
        """i칸 j줄 코 하나. dr: 뜨는 방향, sj/sn: 이 줄/다음 줄이 겉(+1) 안(-1)로 보이는지"""
        X=s.x(i);w=s.w;d=s.d;P=[(-.5,0,-sj),(-.31,.08,-.7*sj),(-.19,.40,sj),(-.25,.85,sn),(-.27,1.15,.5*sn),(-.14,1.42,-.6*sn),(.14,1.42,-.6*sn),(.27,1.15,.5*sn),(.25,.85,sn),(.19,.40,sj),(.31,.08,-.7*sj)]
        return [np.array([X+dr*a*w,s.y(j,v),z*d]) for a,v,z in P]
    def onneedle(s,i,j,dr,sj,ny,zn=0,xt=None,R=None,x=None):
        """맨 윗줄: 바늘에 걸린 고리. 오른 다리가 앞, 왼 다리가 뒤"""
        X=s.x(i);w=s.w;d=s.d;q=(R or s.Rn)+s.r;xt=X if xt is None else xt;yl=s.y(j,.40);g=.17*w
        lo=lambda sg:[np.array([X+sg*.31*w,s.y(j,.08),-.7*sj*d]),np.array([X+sg*.19*w,yl,sj*d])]
        rg=[np.array([xt+g+1,ny+q*.9,zn+q*.85]),np.array([xt+g,ny,zn+q]),np.array([xt+g*.35,ny-q*.8,zn+q*.6]),np.array([xt,ny-q,zn]),np.array([xt-g*.35,ny-q*.8,zn-q*.6]),np.array([xt-g,ny,zn-q]),np.array([xt-g-1,ny+q*.9,zn-q*.85])]
        if dr>0:rg=rg[::-1]
        a,b=(lo(-1),lo(1)[::-1]) if dr>0 else (lo(1),lo(-1)[::-1])
        return [np.array([X-dr*.5*w,s.y(j,0),-sj*d])]+a+rg+b
    def cast(s,i,dr,sn,last=None):
        """0번 줄(감아 코): 밑에서 한 번 꼬인 고리"""
        X=s.x(i);w=s.w;d=s.d;P=[(-.30,.10,-.9),(.05,.02,-.8),(.27,.40,.2),(.27,.85,sn),(.24,1.15,.5*sn),(.12,1.42,-.6*sn),(-.12,1.42,-.6*sn),(-.24,1.15,.5*sn),(-.27,.85,sn),(-.27,.40,.4),(-.05,.02,1.0),(.30,.10,.6)]
        return [np.array([X+dr*a*w,s.y(0,v),z*d]) for a,v,z in P]
def relaxed(ctrl,r,nd=None,it=300,pins=(),smooth=.18,free=False,**k):
    n=len(ctrl);c=[tuple(q)+((1,) if i in(0,n-1) or i in pins else ()) for i,q in enumerate(ctrl)]
    P,pin=resample(c,r/3)
    if free:k['free']=(0,len(P)-1)
    return relax(P,pin,r,nd,it=it,smooth=smooth,log=False)
def test(R,name,w,H,d,it,sm,free):
    r=7.5;n=8
    F=Fab(r,w=w,H=H,d=d,x0=130,yb=440);C=[np.array([F.x(0)-60,F.yb+40,0]),np.array([F.x(0)-34,F.yb+6,0])]
    sg=lambda j:1 if (R-j)%2 else -1
    for i in range(n):C+=F.cast(i,1,sg(1))
    top=F.y(R,1.0);ny=top-8
    for j in range(1,R+1):
        dr=-1 if j%2 else 1;o=range(n) if dr>0 else range(n-1,-1,-1)
        for i in o:C+=F.loop(i,j,dr,sg(j),sg(j+1)) if j<R else F.onneedle(i,j,dr,sg(j),ny)
    e=C[-1];C+=[e+np.array([dr*30,10,-10]),e+np.array([dr*60,90,-10])]
    N=needle((F.x(n-1)+70,ny,0),(-1,0,0),F.Rn)
    Q=relaxed(C,r,N,it=it,smooth=sm,free=free);draw(name,[(Q,r,const(CREAM))],[N],ghostN=[N])


if __name__=='__main__':
    test(5,'fa',6,4,1.1,0,.1,True)
    test(5,'fb',6,4,1.1,60,.1,True)
    test(5,'fc',6,3.4,1.1,0,.1,False)
    test(5,'fd',6,3.4,1.2,60,.05,False)
    sheet(['fa','fb','fc','fd'],OUT+'/s.png',2,900)
