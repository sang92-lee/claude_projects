# 짧은뜨기 한 줄(사슬 n개 위에 m코)을 만드는 틀. 짧은뜨기 6번 칸(sceneB)의 코 모양을 줄 전체로 되풀이한다
import sys,pickle,numpy as np
import scene as SCN
from scene import *
from sc import ohook,ring,nrm
from r3d import relax,render,resample
YT0=315.0;G=1.1*r;ZF=3.0*r;ZL=5.1*r
def chain_base(n):
    P=tail_knot()+first_loop(X1)
    for i in range(1,n):P+=chain_loop(X1+L*i)
    return P
def rise(xe):return [(xe,yc-.34*w,-1.4*r),(xe+3,yc-.38*w,2.1*r),(xe-3,yc-w-1.6*r,2.5*r)]
def vhead(xm,y2):return [(xm+1.6*r,y2,ZL+2.1*r),(xm-1.4*r,y2-.2*r,ZL+2.1*r),(xm-3.2*r,y2-.2*r,ZL),(xm-1.4*r,y2-.2*r,ZL-2.1*r),(xm+1.6*r,y2,ZL-2.1*r)]
def legs(xm,YS=None,H=0):
    # 구멍으로 올라와(앞) 다리 둘이 서고 다시 구멍으로 내려간다. YS = 밑에 깔린 가닥(사슬 윗가닥)의 높이
    YS=yc-w if YS is None else YS;yt=YS-5.55*r-H;HY=YS+.54*w
    up=[(xm+.12*L,HY,-4.8*r),(xm-.12*L,HY,-1.6*r),(xm-.18*L,YS+.44*w,1.6*r),(xm-.22*L,YS-.4*r,3.3*r),(xm-.24*L,YS-2.4*r,3.2*r)]
    lp=[(xm-2.6*r,yt+2.4*r,ZF),(xm-3.1*r,yt+1.0*r,ZF),(xm-2.2*r,yt-.5*r,ZF-.4*r),(xm,yt-.9*r,ZF-.8*r),(xm+2.2*r,yt-.5*r,ZF-.4*r),(xm+3.1*r,yt+1.0*r,ZF),(xm+2.6*r,yt+2.4*r,ZF)]
    dn=[(xm+.18*L,YS-2.4*r,3.2*r),(xm+.19*L,YS-.4*r,3.3*r),(xm+.21*L,YS+.44*w,1.6*r),(xm+.26*L,HY,-1.6*r),(xm+.32*L,HY+2,-4.6*r)]
    return up+lp+dn
def pull_up(xm,YS=None,H=0,V=0):
    YS=yc-w if YS is None else YS;yt=YS-5.55*r-H;y2=yt-2.3*r-V;xL=xm-G
    return [(xm+.22*L,YS-1.0*r,-5.4*r),(xL+3,yt+2.9*r,-3.6*r),(xL,yt+1.7*r,-.6*r),(xL,yt+1.3*r,ZF),(xL,yt+.2*r,ZL+.2*r),(xL,y2,ZL)]
def pull_dn(xm,YS=None,H=0,V=0):
    YS=yc-w if YS is None else YS;yt=YS-5.55*r-H;y2=yt-2.3*r-V;xR=xm+G
    return [(xR,y2,ZL),(xR,yt+.2*r,ZL+.2*r),(xR,yt+1.3*r,ZF),(xR,yt+1.7*r,-.6*r),(xR-6,yt+1.0*r,-4.2*r)]
def row1(n,m=None,hookgl=420):
    """사슬 n개(줄 끝 xe=X1+L*n), 줄 끝에서 둘째 사슬부터 매듭 쪽으로 m코. 마지막 코 위 고리는 바늘에. -> 점, 바늘, 표시"""
    m=n-1 if m is None else m;xe=X1+L*n;YS=yc-w;yt=YS-5.55*r;y2=yt-2.3*r;xm=[X1+L*(n-2-k)+.74*L for k in range(m)];mk={}
    P=chain_base(n)+rise(xe)
    P+=[(xm[0]+3.1*r+10,y2+1.6*r,ZL+1.6*r)]+vhead(xm[0],y2)+[(xm[0]+3.1*r+14,y2+1.8*r,ZL-1.8*r),(xe+12,yc-w-2.6*r,2.2*r)]
    P+=[(xe+23,yc-w-1.6*r,2.6*r),(xe+19,yc-.1*w,2.5*r),(xe+11,yc+.36*w,2.1*r),(xe+5,yc+.34*w,-1.4*r),(xe-8,yc+.2*w,-3.2*r),(xe-L+26,yc-.1*w,-5.0*r)]
    for k in range(m):
        if k>0:
            a=xm[k-1]
            P+=[(a-G,y2-1.4*r,ZL+.7*r),(a-3.7*r,y2-1.2*r,ZL+1.8*r)]+vhead(xm[k],y2)+[(a-3.7*r,y2-1.2*r,ZL-1.8*r),(a+G,y2-1.4*r,ZL-.7*r)]+pull_dn(a)
        P+=legs(xm[k])+pull_up(xm[k])
    x=xm[-1];h=ohook((x-64,yt-2.3*r-52,ZL),(1,0,0),gl=hookgl);h.yh=yt-2.3*r-52;h.zh=ZL
    P+=SCN.ring_hook(SCN.hook(x-64,yt-2.3*r-52,zh=ZL,gl=hookgl),x,x-G,x+G)+pull_dn(x)
    mk.update(xm=xm,xe=xe,y2=y2,yt=yt,last=(x+G-6,yt+1.0*r,-4.2*r))
    return P,h,mk
def solve_row(n,m=None,fing=None):
    ctrl,h,mk=row1(n,m);x=mk['xm'][-1];yt=mk['yt']
    fing=fing or [(x-34,yt-16,-7*r),(x-70,yt-70,-9.5*r),(x-100,yt-150,-10*r),(x-120,yt-240,-10*r),(x-130,yt-330,-10*r),(x-134,yt-420,-10*r)]
    P,pin=resample(ctrl+fing,r/3);N=len(P);i2=idx(P,(mk['xe'],yc-.34*w,-1.4*r));iF=idx(P,fing[2])
    ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r));iX=idx(P,mk['last'])
    gw=np.ones(N);gw[i2:iX+8]=SCN.SQ
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(ik0,ik1,.6),(iX,iF-30,.5)],free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    return Q,h,dict(mk=mk,i2=i2,iX=iX,iF=iF,dQ=dQ,P=P)
def draw(Q,h,cf,name,S=6,lw_in=1.15):
    zm=SCN.ZM;cz=lambda s:cf(s/zm);im,d=render(700,500,S,[(SCN.view(Q),r*zm,cz)],SCN.viewhook(h),lw_in=lw_in);im.save(name+'_3d.png')
    np.savez_compressed(name+'_buf.npz',Z=d['Z'].astype(np.float32),img=d['img'].astype(np.uint8),ID=d['ID'].astype(np.int16),SS=(d['SS']/zm).astype(np.float32),Q=Q)
    return im,d
if __name__=='__main__':
    n=int(sys.argv[1]) if len(sys.argv)>1 else 6
    SCN.ZM=1.3;SCN.OX=40;SCN.OY=120
    Q,h,info=solve_row(n);s0=info['dQ'][info['i2']]
    cf=lambda s:(lambda t:CREAM*(1-t)+YEL*t)(np.clip((s-s0+30)/6+.5,0,1)[:,None])
    draw(Q,h,cf,'zrow',S=4)
