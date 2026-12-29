# 견본 두 칸: A 짧은뜨기 4번(바늘에 고리 2개), B 짧은뜨기 완성. 단위는 그림 좌표(700x500), y는 아래로, z는 보는 사람 쪽.
import sys,numpy as np
from r3d import *
r=8.0;yc=385.0;L=52.0;w=3.2*r;X1=150.0
xs=[X1+L*i for i in range(6)]   # 사슬 1~5의 밑동, xs[5]=사슬 5의 머리 자리(줄 끝)
# 사슬·편물 그림의 매듭: 첫 고리 수업(l2ch)과 같은 풀매듭을 사슬 방향(오른쪽)으로 눕힌 것. 감은 줄 한 줄이 첫 사슬의 두 다리를 앞에서 가로질러 덮는다
KCX=X1-.08*L;K_L=1.9*r;K_QT=K_L+2.05*r;K_QZ=2.3*r
def KPc(s,t,z,pin=0):return (KCX+s,yc+t,z)+((1,) if pin else ())
def tail_knot0():
    qt,qz,kl=K_QT,K_QZ,K_L
    return [(30,470,0,1),(64,446,0),(KCX-48,yc+12,-1.0*r),KPc(-36,-qt-8,-1.2*r),KPc(-16,-qt+2,-qz*.9),KPc(-5,0,-qz-.2*r),KPc(1,qt,-.1*r),KPc(6,0,qz+.3*r),KPc(11,-.92*qt,.3*qz),
            KPc(7,-qt-.6*r,-qz-.8*r),KPc(-12,-3.4*r,-4.4*r),KPc(-26,-2.9*r,-3.0*r),KPc(-31,-2.0*r,-1.2*r),KPc(-24,-kl,.1*r),KPc(-10,-kl,.3*r,1),KPc(4,-kl,.3*r,1)]
def first_loop0(x0):
    kl=K_L;P=chain_loop(x0);P[0]=KPc(14,-kl,.4*r);P[1]=(x0+.34*L,yc-.62*w,1.6*r)
    P[9]=(x0+.34*L,yc+.62*w,1.6*r);P[10]=KPc(14,kl,.4*r)
    return P[:11]+[KPc(4,kl,.3*r,1),KPc(-10,kl,.2*r,1),KPc(-21,kl,-.4*r),KPc(-29,1.3*r,-2.4*r),KPc(-22,.5*r,-5.0*r)]+P[12:]
# 한 번 풀어 굳힌 작은 매듭(mkknot_s.py가 만든다). 모든 사슬·편물 그림이 같은 점을 쓴다. 매듭 부분은 촘촘히 고정
_KS=None
def _ks():
    global _KS
    if _KS is None:
        import os;f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'knot_sb.npz' if os.environ.get('KB') else 'knot_s.npz');_KS=dict(np.load(f)) if os.path.exists(f) and not os.environ.get('MKKNOT') else {}
    return _KS
def tail_knot():
    k=_ks()
    return [tuple(p)+(1,) for p in k['A'].tolist()] if k else tail_knot0()
def first_loop(x0):
    k=_ks();P=first_loop0(x0)
    if not k:return P
    return P[2:9]+[tuple(p)+(1,) for p in k['B'].tolist()]+P[17 if __import__('os').environ.get('KB') else 16:]
def chain_loop(x0,bump=True):
    P=[(x0,yc-.34*w,-1.4*r),(x0+.14*L,yc-.38*w,2.1*r),(x0+.42*L,yc-.86*w,1.7*r),(x0+.72*L,yc-w,1.0*r),(x0+L+.04*L,yc-.82*w,.1*r),(x0+L+.30*L,yc,-.1*r,1),(x0+L+.04*L,yc+.82*w,.1*r),
       (x0+.72*L,yc+w,1.0*r),(x0+.42*L,yc+.86*w,1.7*r),(x0+.14*L,yc+.38*w,2.1*r),(x0,yc+.34*w,-1.4*r)]
    if bump:P+=[(x0-.10*L,yc+.36*w,-3.0*r),(x0+.30*L,yc+.34*w,-3.3*r),(x0+.78*L,yc+.1*w,-3.2*r)]
    return P
def hook(xt,yh,zh=4.0,gl=282):
    R=13.0
    # 머리는 둥글고, 목 아래쪽이 비스듬히 파여 홈이 된다. 입술은 머리 아래에서 뒤(오른쪽)로 뻗는다
    # 홈을 깊게: 목은 가늘고 위로, 입술(턱)은 아래로 더 내려와 실 한 가닥(지름 16)이 홈 안에 물린다
    shaft=[(xt+gl+540,yh,zh,R),(xt+150,yh,zh,R),(xt+82,yh,zh,R),(xt+66,yh-2,zh,11),(xt+50,yh-6,zh,7),(xt+30,yh-7,zh,6),(xt+18,yh-4,zh,9),(xt+9,yh+1,zh,12.5),(xt+3,yh+4,zh,12)]
    lip=[(xt+4,yh+7,zh,11),(xt+11,yh+14,zh,8.5),(xt+20,yh+18.5,zh,6),(xt+30,yh+19.5,zh,4.6),(xt+37,yh+19,zh,3.8)]
    grip=[(xt+gl+540,yh,zh,17.5),(xt+gl+10,yh,zh,17.5),(xt+gl,yh,zh,14)]
    h=Hook([shaft,lip,grip]);h.handle=xt+gl-2;h.yh=yh;h.zh=zh;h.R=R;return h
def ring_hook(h,x,a,b):
    # 바늘을 감싼 고리: 앞(z+)으로 올라가 위를 넘어 뒤(z-)로 내려온다. a,b = 앞/뒤 다리의 x
    q=h.R+r+.5;yh,zh=h.yh,h.zh
    return [(a,yh+q+14,zh+q*.9),(a+1,yh+2,zh+q),(x,yh-q*.72,zh+q*.72),(x+1,yh-q,zh),(x+2,yh-q*.72,zh-q*.72),(b-1,yh+2,zh-q),(b,yh+q+14,zh-q*.9)]
FING=[(318,318,-7.5*r),(288,262,-9.5*r),(262,180,-10*r),(246,90,-10*r),(238,0,-10*r),(234,-80,-10*r)]
x4,x5,x6=xs[3],xs[4],xs[5]
def base():
    P=tail_knot()
    P+=first_loop(xs[0])
    for i in range(1,5):P+=chain_loop(xs[i])
    return P
HOLE_Y=yc-.46*w
def loop2_start():return [(x6,yc-.34*w,-1.4*r),(x6+3,yc-.38*w,2.1*r),(x6-3,yc-w-1.6*r,2.5*r)]
def loop2_end():return [(x6+23,yc-w-1.6*r,2.6*r),(x6+19,yc-.1*w,2.5*r),(x6+11,yc+.36*w,2.1*r),(x6+5,yc+.34*w,-1.4*r),(x6-8,yc+.2*w,-3.2*r),(x5+26,yc-.1*w,-5.0*r),(x4+.86*L,HOLE_Y,-4.8*r)]
def hole_up():return [(x4+.62*L,HOLE_Y,-1.6*r),(x4+.56*L,yc-.56*w,1.6*r),(x4+.52*L,yc-w-.4*r,3.3*r),(x4+.50*L,yc-w-2.4*r,3.2*r)]
def hole_down():return [(x4+.92*L,yc-w-2.4*r,3.2*r),(x4+.93*L,yc-w-.4*r,3.3*r),(x4+.95*L,yc-.56*w,1.6*r),(x4+1.0*L,HOLE_Y,-1.6*r),(x4+1.06*L,HOLE_Y+2,-4.6*r)]
def sceneA():
    h=hook(214,286,gl=318)
    P=base()+loop2_start()+ring_hook(h,x6+10,x6+4,x6+18)+loop2_end()+hole_up()+ring_hook(h,x4+.7*L,x4+.52*L,x4+.9*L)+hole_down()
    P+=[(x4+.8*L,yc-w-30,-6.2*r)]+FING
    return P,h
def ring_x(x,yt,zc,rho,ya,yb,d=1):
    ry=2.15*r;rz=3.1*r
    return [(x-2*d,yt+ry*.75,zc+rz*.72),(x-1*d,yt,zc+rz),(x,yt-ry*.75,zc+rz*.72),(x,yt-ry,zc),(x,yt-ry*.75,zc-rz*.72),(x+1*d,yt,zc-rz),(x+2*d,yt+ry*.75,zc-rz*.72)]
    # 축이 x인 고리(다리 두 개를 감싼다): 앞으로 올라가 위를 넘어 뒤로
    return [(x-2*d,yt+rho*.75,zc+rho*.75),(x-1*d,yt,zc+rho),(x,yt-rho*.72,zc+rho*.72),(x,yt-rho,zc),(x,yt-rho*.72,zc-rho*.72),(x+1*d,yt,zc-rho),(x+2*d,yt+rho*.75,zc-rho*.75)]
def sceneB():
    # 완성 코: 고리 1 = 사슬 2에서 올라온 짧은 다리 둘(위가 벌어진 눈물 모양), 고리 2 = 줄 끝에서 왼쪽으로 누운 V,
    # 당긴 실(고리 3) = 코 뒤에서 올라와 고리 1의 구멍을 뒤->앞으로 지나고, 누운 고리 2의 머리 속을 아래->위로 지나 바늘로
    yt=315.0;xm=x4+.74*L;g=1.1*r;xL,xR=xm-g,xm+g;zf=3.0*r;zl=5.1*r
    h=hook(xm-64,yt-2.3*r-52,zh=zl,gl=420)
    P=base()+loop2_start()
    # 고리 2: 줄 끝에서 곧장 왼쪽 위로 누워, 머리가 당긴 실의 두 다리를 감싼다(앞 -> 왼쪽 끝 -> 뒤)
    y2=yt-2.3*r
    P+=[(xm+3.1*r+10,y2+1.6*r,zl+1.6*r),(xm+1.6*r,y2,zl+2.1*r),(xm-1.4*r,y2-.2*r,zl+2.1*r),(xm-3.2*r,y2-.2*r,zl),(xm-1.4*r,y2-.2*r,zl-2.1*r),(xm+1.6*r,y2,zl-2.1*r),(xm+3.1*r+14,y2+1.8*r,zl-1.8*r),(x6+12,yc-w-2.6*r,2.2*r)]
    P+=loop2_end()+hole_up()
    # 고리 1: 다리 둘이 위로 벌어지고 머리는 당긴 실 뒤로 지나간다
    P+=[(xm-2.6*r,yt+2.4*r,zf),(xm-3.1*r,yt+1.0*r,zf),(xm-2.2*r,yt-.5*r,zf-.4*r),(xm,yt-.9*r,zf-.8*r),(xm+2.2*r,yt-.5*r,zf-.4*r),(xm+3.1*r,yt+1.0*r,zf),(xm+2.6*r,yt+2.4*r,zf)]
    P+=hole_down()
    # 당긴 실
    P+=[(x4+.96*L,yc-w-1.0*r,-5.4*r),(xL+3,yt+2.9*r,-3.6*r),(xL,yt+1.7*r,-.6*r),(xL,yt+1.3*r,zf),(xL,yt+.2*r,zl+.2*r),(xL,y2,zl)]
    P+=ring_hook(h,xm,xL,xR)
    P+=[(xR,y2,zl),(xR,yt+.2*r,zl+.2*r),(xR,yt+1.3*r,zf),(xR,yt+1.7*r,-.6*r),(xR-6,yt+1.0*r,-4.2*r),(xm-34,yt-16,-7*r),(264,252,-9.5*r)]+[(x-FSH,y,z) for x,y,z in FING[2:]]
    BM.update(up=(xL,y2,zl),down=(xR,y2,zl),exit=(xR-6,yt+1.0*r,-4.2*r))
    return P,h
FSH=50;BM={};SQ=.75;SOFF=30
CREAM=hexc('#EBDCBC');YEL=hexc('#F2B84B')
def build(name):
    ctrl,h=(sceneA if name=='a' else sceneB)()
    ds=r/3;P,pin=resample(ctrl,ds)
    # 색이 바뀌는 자리: 고리 2의 밑동(사슬 5의 머리 뒤)
    i0=np.argmin(((P-np.array([x6,yc-.34*w,-1.4*r]))**2).sum(1));d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];s0=d[i0]
    return P,pin,h,s0
def colfn(s0):
    def f(s):
        t=np.clip((s-s0+SOFF)/6+.5,0,1)[:,None];return CREAM*(1-t)+YEL*t
    return f
ZM=1.55;OX,OY=88,150;YAW=np.radians(24);PIT=np.radians(16);CEN=np.array([330.,330.,0.])
def rot(X):
    X=X-CEN;c,s_=np.cos(YAW),np.sin(YAW);x=X[:,0]*c+X[:,2]*s_;z=-X[:,0]*s_+X[:,2]*c;y=X[:,1]
    c,s_=np.cos(PIT),np.sin(PIT);y2=y*c+z*s_;z2=-y*s_+z*c
    return np.c_[x,y2,z2]+CEN
def view(P):
    Q=rot(P);Q[:,0]=(Q[:,0]-OX)*ZM;Q[:,1]=(Q[:,1]-OY)*ZM;Q[:,2]*=ZM;return Q
def viewhook(h):
    g=Hook([np.c_[view(a[:,:3]),a[:,3]*ZM] for a in h.segs]);g.handle=view(np.array([h.hp if hasattr(h,'hp') else [h.handle,h.yh,h.zh]]))[0,0];return g
def idx(P,p):return int(np.argmin(((P-np.array(p[:3]))**2).sum(1)))
ORG=hexc('#E79A2E')
if __name__=='__main__':
    import r3d
    for name in sys.argv[1:] or ['a','b']:
        P,pin,h,s0=build(name);print(name,'점',len(P))
        i2=idx(P,(x6,yc-.34*w,-1.4*r));iF=idx(P,FING[2] if name=='a' else (FING[2][0]-FSH,)+FING[2][1:]);N=len(P)
        ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
        sh=[(ik0,ik1,.6)];gw=None;marks=None
        if name=='a':sh+=[(i2,iF-30,.5)]
        else:
            iE=idx(P,(x4+.86*L,HOLE_Y,-4.8*r));iH=idx(P,(x4+.62*L,HOLE_Y,-1.6*r));iD=idx(P,(x4+1.06*L,HOLE_Y+2,-4.6*r))
            iU=idx(P,BM['up']);iV=idx(P,BM['down']);iX=idx(P,BM['exit'])
            sh+=[(i2,iE,.45,1.07),(iH,iD,.45,1.05),(iD,iF-30,.5)]      # 고리 2(V) / 고리 1(다리) / 당긴 실 따로 조인다
            gw=np.ones(N);gw[i2:iX+8]=SQ                      # 완성 코 구간만 실끼리 눌린다
            marks=(iU,iV,iX)
        Q=relax(P,pin,r,h,it=520 if name=='a' else 800,smooth=.12 if name=='b' else .18,shrink=sh,free=(iF-30,N-1),gapw=gw)
        np.save(name+'4_pts.npy',Q)
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sa=dQ[i2]
        if marks:
            itop=iD+int(np.argmin(Q[iD:iF,1]));near=lambda p,i0,i1:i0+int(np.argmin(((Q[i0:i1]-np.array(p))**2).sum(1)))
            sU=dQ[near(BM['up'],iD,itop)];sV=dQ[near(BM['down'],itop,iF)];sX=dQ[near(BM['exit'],itop,iF)]
            def cf(s):
                t=np.clip((s-sa+SOFF)/6+.5,0,1)[:,None];c=CREAM*(1-t)+ORG*t
                # 방금 뜬 코는 조금 진한 주황, 바늘에 남은 고리와 검지 쪽 실은 노랑
                yl=np.clip((s-sU)/8+.5,0,1)*np.clip((sV-s)/8+.5,0,1)+np.clip((s-sX)/8+.5,0,1);yl=np.clip(yl,0,1)[:,None]
                return c*(1-yl)+YEL*yl
        else:cf=colfn(sa)
        cz=lambda s:cf(s/ZM)
        print('실 길이 %.0f -> %.0f'%(np.linalg.norm(np.diff(P,axis=0),axis=1).sum(),np.linalg.norm(np.diff(Q,axis=0),axis=1).sum()))
        render(700,500,6,[(view(Q),r*ZM,cz)],viewhook(h),out=name+'4.png')
        if name=='b':
            g=globals();g['PIT']=np.radians(38);g['OY']=120
            render(700,500,6,[(view(Q),r*ZM,cz)],viewhook(h),out='b4_top.png');g['PIT']=np.radians(16);g['OY']=150
    from PIL import Image
    a=Image.open('a4.png');b=Image.open('b4.png');s_=Image.new('RGB',(a.width+b.width+30,a.height),'#FFF6E6');s_.paste(a,(0,0));s_.paste(b,(a.width+30,0));s_.save('ab4.png')
