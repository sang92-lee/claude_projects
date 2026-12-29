# 견본 두 칸: A 짧은뜨기 4번(바늘에 고리 2개), B 짧은뜨기 완성. 단위는 그림 좌표(700x500), y는 아래로, z는 보는 사람 쪽.
import sys,numpy as np
from r3d import *
r=8.0;yc=385.0;L=52.0;w=3.2*r;X1=150.0
xs=[X1+L*i for i in range(6)]   # 사슬 1~5의 밑동, xs[5]=사슬 5의 머리 자리(줄 끝)
def tail_knot():
    # 짧은 실(왼쪽 아래) -> 작은 매듭 덩어리(한 번 감긴 고리) -> 사슬 1 밑동
    x=X1
    return [(34,462,0,1),(70,440,0),(100,414,-r*.5),(118,394,-r),(112,374,r*.4),(128,366,r*1.6),(140,380,r*1.2),(128,394,r*1.4),(116,386,-r*2.2),(128,378,-r*2.6),(140,yc-.4*w,-2.2*r)]
def chain_loop(x0,bump=True):
    P=[(x0,yc-.34*w,-1.4*r),(x0+.14*L,yc-.38*w,2.1*r),(x0+.42*L,yc-.86*w,1.7*r),(x0+.72*L,yc-w,1.0*r,1),(x0+L+.04*L,yc-.82*w,.1*r),(x0+L+.30*L,yc,-.1*r,1),(x0+L+.04*L,yc+.82*w,.1*r),
       (x0+.72*L,yc+w,1.0*r,1),(x0+.42*L,yc+.86*w,1.7*r),(x0+.14*L,yc+.38*w,2.1*r),(x0,yc+.34*w,-1.4*r)]
    if bump:P+=[(x0-.10*L,yc+.36*w,-3.0*r),(x0+.30*L,yc+.34*w,-3.3*r),(x0+.78*L,yc+.1*w,-3.2*r)]
    return P
def hook(xt,yh,zh=4.0):
    R=13.0
    shaft=[(760,yh,zh,R),(xt+58,yh,zh,R),(xt+44,yh-3,zh,10),(xt+22,yh-4,zh,9),(xt+8,yh-2,zh,11),(xt,yh+1,zh,10.5)]
    lip=[(xt,yh+3,zh,9.5),(xt+6,yh+14,zh,7.5),(xt+18,yh+20,zh,6),(xt+30,yh+17,zh,5.2)]
    grip=[(760,yh,zh,17),(xt+330,yh,zh,17)]
    h=Hook([shaft,lip,grip]);h.handle=xt+322;h.yh=yh;h.zh=zh;h.R=R;return h
def ring_hook(h,x,a,b):
    # 바늘을 감싼 고리: 앞(z+)으로 올라가 위를 넘어 뒤(z-)로 내려온다. a,b = 앞/뒤 다리의 x
    q=h.R+r+.5;yh,zh=h.yh,h.zh
    return [(a,yh+q+14,zh+q*.9),(a+1,yh+2,zh+q),(x,yh-q*.72,zh+q*.72),(x+1,yh-q,zh),(x+2,yh-q*.72,zh-q*.72),(b-1,yh+2,zh-q),(b,yh+q+14,zh-q*.9)]
FING=[(300,300,-6.5*r),(262,230,-7*r),(226,130,-7*r),(200,30,-7*r),(190,-40,-7*r)]
x4,x5,x6=xs[3],xs[4],xs[5]
def base():
    P=tail_knot()
    for i in range(5):P+=chain_loop(xs[i])
    return P
HOLE_Y=yc-.46*w
def loop2_start():return [(x6,yc-.34*w,-1.4*r),(x6+3,yc-.38*w,2.1*r),(x6-3,yc-w-1.6*r,2.5*r)]
def loop2_end():return [(x6+23,yc-w-1.6*r,2.6*r),(x6+19,yc-.1*w,2.5*r),(x6+11,yc+.36*w,2.1*r),(x6+5,yc+.34*w,-1.4*r),(x6-8,yc+.2*w,-3.2*r),(x5+26,yc-.1*w,-5.0*r),(x4+.86*L,HOLE_Y,-4.8*r)]
def hole_up():return [(x4+.62*L,HOLE_Y,-1.6*r),(x4+.56*L,yc-.56*w,1.6*r),(x4+.52*L,yc-w-.4*r,3.3*r),(x4+.50*L,yc-w-2.4*r,3.2*r)]
def hole_down():return [(x4+.92*L,yc-w-2.4*r,3.2*r),(x4+.93*L,yc-w-.4*r,3.3*r),(x4+.95*L,yc-.56*w,1.6*r),(x4+1.0*L,HOLE_Y,-1.6*r),(x4+1.06*L,HOLE_Y+2,-4.6*r)]
def sceneA():
    h=hook(238,262)
    P=base()+loop2_start()+ring_hook(h,x6+10,x6+4,x6+18)+loop2_end()+hole_up()+ring_hook(h,x4+.7*L,x4+.52*L,x4+.9*L)+hole_down()
    P+=[(x4+.8*L,yc-w-30,-6.2*r)]+FING
    return P,h
def ring_x(x,yt,zc,rho,ya,yb,d=1):
    ry=2.15*r;rz=3.1*r
    return [(x-2*d,yt+ry*.75,zc+rz*.72),(x-1*d,yt,zc+rz),(x,yt-ry*.75,zc+rz*.72),(x,yt-ry,zc),(x,yt-ry*.75,zc-rz*.72),(x+1*d,yt,zc-rz),(x+2*d,yt+ry*.75,zc-rz*.72)]
    # 축이 x인 고리(다리 두 개를 감싼다): 앞으로 올라가 위를 넘어 뒤로
    return [(x-2*d,yt+rho*.75,zc+rho*.75),(x-1*d,yt,zc+rho),(x,yt-rho*.72,zc+rho*.72),(x,yt-rho,zc),(x,yt-rho*.72,zc-rho*.72),(x+1*d,yt,zc-rho),(x+2*d,yt+rho*.75,zc-rho*.75)]
def sceneB():
    yt=296.0;zc=5.0;rho=2.15*r;xa=x4+.72*L;xb=xa+2.15*r
    h=hook(xb-14,yt-rho-r-13-12.0)
    P=base()+loop2_start()
    P+=[(x6-14,yc-w-3.2*r,3.0*r)]+ring_x(xb,yt,zc,rho,0,0)+[(x6+6,yc-w-4.0*r,-1.0*r)]+loop2_end()
    P+=hole_up()+ring_x(xa,yt,zc,rho,0,0)+[(x4+.9*L,yc-w-4.6*r,.5*r)]+hole_down()
    # 당긴 실: 뒤에서 올라와 고리 1, 고리 2 속을 (왼쪽->오른쪽) 지나 바늘의 남은 고리가 되고, 다시 두 고리 속을 지나 검지로
    q=1.06*r;x9=xb+2.2*r+34
    P+=[(xa-10,yt+rho+26,-5.2*r),(xa-3.4*r-10,yt+12,-3.4*r),(xa-3.2*r,yt+2,zc+q*.3),(xa-1.6*r,yt,zc+q),(xa,yt,zc+q,1),(xb,yt,zc+q,1),(xb+2.0*r,yt-2,zc+q)]
    P+=ring_hook(h,x9,x9-8,x9+4)
    P+=[(xb+2.2*r,yt-3,zc-q*1.3),(xb,yt,zc-q,1),(xa,yt,zc-q,1),(xa-2.0*r,yt-3,zc-q*1.6),(xa-3.6*r,yt-22,-4.6*r),(262,230,-7*r),(226,130,-7*r),(200,30,-7*r),(190,-40,-7*r)]
    return P,h
CREAM=hexc('#EBDCBC');YEL=hexc('#F2B84B')
def build(name):
    ctrl,h=(sceneA if name=='a' else sceneB)()
    ds=r/3;P,pin=resample(ctrl,ds)
    # 색이 바뀌는 자리: 고리 2의 밑동(사슬 5의 머리 뒤)
    i0=np.argmin(((P-np.array([x6,yc-.34*w,-1.4*r]))**2).sum(1));d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];s0=d[i0]
    return P,pin,h,s0
def colfn(s0):
    def f(s):
        t=np.clip((s-s0)/26+.5,0,1)[:,None];return CREAM*(1-t)+YEL*t
    return f
ZM=1.55;OX,OY=88,150;YAW=np.radians(24);PIT=np.radians(16);CEN=np.array([330.,330.,0.])
def rot(X):
    X=X-CEN;c,s_=np.cos(YAW),np.sin(YAW);x=X[:,0]*c+X[:,2]*s_;z=-X[:,0]*s_+X[:,2]*c;y=X[:,1]
    c,s_=np.cos(PIT),np.sin(PIT);y2=y*c+z*s_;z2=-y*s_+z*c
    return np.c_[x,y2,z2]+CEN
def view(P):
    Q=rot(P);Q[:,0]=(Q[:,0]-OX)*ZM;Q[:,1]=(Q[:,1]-OY)*ZM;Q[:,2]*=ZM;return Q
def viewhook(h):
    g=Hook([np.c_[view(a[:,:3]),a[:,3]*ZM] for a in h.segs]);g.handle=view(np.array([[h.handle,h.yh,h.zh]]))[0,0];return g
if __name__=='__main__':
    for name in sys.argv[1:] or ['a','b']:
        P,pin,h,s0=build(name);print(name,'점',len(P))
        Q=relax(P,pin,r,h,it=260)
        np.save(name+'_pts.npy',Q)
        cf=colfn(s0);cz=lambda s:cf(s/ZM)
        render(700,500,4,[(view(Q),r*ZM,cz)],viewhook(h),out=name+'.png')
        render(700,500,2,[(view(P),r*ZM,cz)],viewhook(h),out=name+'_before.png')
