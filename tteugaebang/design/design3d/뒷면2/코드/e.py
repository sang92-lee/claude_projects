# 뒤집어서 다음 줄(e): 첫 줄(짧은뜨기 한 줄) 끝에서 사슬 1개 -> 뒤집기 -> 첫 코의 두 가닥 밑에 둘째 줄 첫 코
import sys,pickle,shutil,numpy as np
import scene as SCN
from scene import *
import row as RW
from row import G,ZL,ZF,legs,pull_up,pull_dn,vhead,chain_base,rise
from sc import ohook,yo2,yo3
from r3d import relax,render,resample,hexc
NCH=9
YS=yc-w;YT=YS-5.55*r;Y2=YT-2.3*r           # 첫 줄: 다리 높이, 누운 V 높이
YTc=Y2-4.2*r;RHO=2.7*r                      # 기둥 사슬(고리)의 높이, 반지름
YS2=Y2;YT2=YS2-5.55*r;Y22=YT2-2.3*r          # 둘째 줄
DARK=hexc('#CFAE74');ORG=hexc('#ECA83C')
def zm2(P):   # 둘째 줄 코: 사슬 한 가닥 대신 코의 두 가닥(z=ZL±2.1r)을 감싼다
    return [(p[0],p[1],(p[2]-r+ZL+2.1*r) if p[2]>=0 else (p[2]-r+ZL-2.1*r))+tuple(p[3:]) for p in P]
def fabric(n=NCH):
    m=n-1;xe=X1+L*n;xm=[X1+L*(n-2-k)+.74*L for k in range(m)]
    P=chain_base(n)+rise(xe)
    P+=[(xm[0]+3.1*r+10,Y2+1.6*r,ZL+1.6*r)]+vhead(xm[0],Y2)+[(xm[0]+3.1*r+14,Y2+1.8*r,ZL-1.8*r),(xe+12,yc-w-2.6*r,2.2*r)]
    P+=[(xe+23,yc-w-1.6*r,2.6*r),(xe+19,yc-.1*w,2.5*r),(xe+11,yc+.36*w,2.1*r),(xe+5,yc+.34*w,-1.4*r),(xe-8,yc+.2*w,-3.2*r),(xe-L+26,yc-.1*w,-5.0*r)]
    for k in range(m):
        if k>0:
            a=xm[k-1];P+=[(a-G,Y2-1.4*r,ZL+.7*r),(a-3.7*r,Y2-1.2*r,ZL+1.8*r)]+vhead(xm[k],Y2)+[(a-3.7*r,Y2-1.2*r,ZL-1.8*r),(a+G,Y2-1.4*r,ZL-.7*r)]+pull_dn(a)
        P+=legs(xm[k])+pull_up(xm[k])
    return P,xm
def base_dn(xp):
    # 기둥 사슬의 밑동. 뒤집은 그림에서는 이 실이 앞으로 와서 첫 코를 가리므로 짧고 바싹 붙인다
    import os
    if not os.environ.get('KB'):return pull_dn(xp)
    return [(xp+G,Y2,ZL),(xp+4,Y2+1.0*r,ZL-1.7*r),(xp-G,Y2+.7*r,ZL-3.6*r)]
def tch(xp):
    # 기둥 사슬: 마지막 코 위 고리가 새 고리의 두 다리를 감싼 고리가 된다(줄 바깥쪽으로 살짝 기운다)
    xT=xp-2.2*r;a=.7*RHO
    P=[(xp-G-.6*r,Y2-2*r,ZL+.9*r),(xT-a,YTc+.6*r,ZL+a),(xT-RHO,YTc,ZL),(xT-a,YTc,ZL-a),(xT,YTc,ZL-RHO),(xT+a,YTc,ZL-a),(xT+RHO,YTc,ZL),(xT+a,YTc+.6*r,ZL+a),(xp+G+.4*r,Y2-1.6*r,ZL+.9*r)]+base_dn(xp)
    return P,xT
def flip(P,xp):return [(2*xp-p[0],p[1],2*ZL-p[2])+tuple(p[3:]) for p in P]
def fingL(x,y,zb):return [(x-34,y-16,zb+2*r),(x-70,y-70,zb),(x-100,y-150,zb),(x-120,y-240,zb),(x-130,y-330,zb),(x-134,y-420,zb)]
def mkhook(x,y,z,gl=420):
    h=ohook((x,y,z),(1,0,0),gl=gl);return h,SCN.hook(x,y,zh=z,gl=gl)
def state(k):
    """k: 1 줄 끝+사슬 1개(뒤집기 전) / 2 뒤집은 뒤 / 3 고리 2개 / 4 실 걸기 / 5 완성"""
    F,xm=fabric();xp=xm[-1];T,xT=tch(xp);mk=dict(xp=xp,tv0=(xm[-2]-G,Y2-1.4*r,ZL+.7*r),tv1=(xm[-2]+G,Y2-1.4*r,ZL-.7*r),t0=(xp-G,Y2,ZL),t1=T[-1])
    if k==1:
        h,h0=mkhook(xT-64,YTc-52,ZL)
        N=[(xT+.5*r,Y2-.5*r,ZL-4.6*r),(xT,YTc+2.6*r,ZL-2.9*r),(xT-G,YTc+.8*r,ZL-.6*r),(xT-G,YTc-1.5*r,ZL)]+SCN.ring_hook(h0,xT,xT-G,xT+G)+[(xT+G,YTc-1.5*r,ZL),(xT+G,YTc+.8*r,ZL-.6*r),(xT+G+3,YTc+2.8*r,ZL-3.2*r),(xT+G,YTc+1*r,ZL-5.5*r)]
        fg=fingL(xT,YTc,ZL-11*r);mk['fp']=fg[2];mk['xT']=xT;mk['n0']=N[2];return F+T+N+fg,h,mk
    F=flip(F+T,xp);xT=2*xp-xT;f=lambda p:(2*xp-p[0],p[1],2*ZL-p[2])
    for a in('tv0','tv1','t0','t1'):mk[a]=f(mk[a])
    mk['xT']=xT;xn=xp-.25*L;mk['xn']=xn
    Nin=[(xT-.5*r,Y2-.5*r,ZL+4.6*r),(xT,YTc+2.6*r,ZL+2.9*r),(xT-G,YTc+.8*r,ZL+.6*r),(xT-G,YTc-1.5*r,ZL)]
    mk['n0']=Nin[2]
    Nout=[(xT+G,YTc-1.5*r,ZL),(xT+G,YTc+.8*r,ZL-.6*r),(xT+G+3,YTc+2.2*r,ZL-3.2*r),(xT+G,YTc+1*r,ZL-5.5*r)]
    if k==2:
        h,h0=mkhook(xT-64,YTc-52,ZL);fg=fingL(xT,YTc,ZL-11*r);mk['fp']=fg[2]
        return F+Nin+SCN.ring_hook(h0,xT,xT-G,xT+G)+Nout+fg,h,mk
    lg=zm2(legs(xn,YS2));up,lp,dn=lg[:5],lg[5:12],lg[12:]
    if k in(3,4):
        hy=YS2-73.4;hz=ZL+2.1*r+4-r;tx=xn-.04*L-128;h,h0=mkhook(tx,hy,hz,gl=318)
        P=F+Nin+SCN.ring_hook(h0,xT+14,xT+8,xT+22)+[(xT+G+4,YTc-1.5*r,ZL)]+Nout[1:]+[(xT-2,Y2+.6*r,ZL-5.6*r)]+up+SCN.ring_hook(h0,xn-.04*L,xn-.22*L,xn+.16*L)+dn
        zb=ZL-2.1*r-7*r;fg=[(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)]
        if k==3:P+=[(xn+.06*L,YS2-30,zb+r),(tx+104,hy+32,zb-r),(tx+74,hy-24,zb-2*r)]+fg;mk['fp']=fg[0]
        else:
            Y=yo3(h);P+=[(tx+56,hy+46,hz-3.6*r)]+Y+[(tx+26,hy-50,hz-6*r)]+fg;mk['fp']=fg[0];mk['yo']=Y[3]
        mk['tip']=tx;mk['hy']=hy;return P,h,mk
    ZL2=ZL+2.1*r+ZL-r;h,h0=mkhook(xn-64,Y22-52,ZL2)
    V0=[(xT-G,YTc-3*r,ZL+1*r),(xT-G+2,Y22+1.6*r,ZL2+1.2*r)]+zm2(vhead(xn,Y22))+[(xT+G+2,Y22+1.8*r,ZL2-1.6*r),(xT+G,YTc-3*r,ZL+.6*r)]
    pu=zm2(pull_up(xn,YS2));pd=zm2(pull_dn(xn,YS2));zb=ZL-2.1*r-8*r
    fg=[(xn-34,YT2-16,zb+r)]+fingL(xn-20,YT2-40,zb-2*r)[1:]
    P=F+Nin+V0+Nout+[(xT-2,Y2+.6*r,ZL-5.6*r)]+lg+pu+SCN.ring_hook(h0,xn,xn-G,xn+G)+pd+fg
    mk.update(up=pu[-1],down=pd[0],exit=pd[-1],fp=fg[2]);return P,h,mk
CAM={1:(1.55,49,165),2:(1.55,-74,168),3:(1.55,-74,168),4:(1.55,-74,168),5:(1.55,-74,168)}
def run(k,S=6,name=None):
    name=name or 'e_%d'%k;SCN.ZM,SCN.OX,SCN.OY=CAM[k]
    ctrl,h,mk=state(k);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p)
    ik0=I((X1+.02*L-6,yc+2.25*r,.2*r) if k==1 else (2*mk['xp']-(X1+.02*L-6),yc+2.25*r,2*ZL-.2*r));ik1=I((X1-.36*L,yc-2.0*r,-1.6*r) if k==1 else (2*mk['xp']-(X1-.36*L),yc-2.0*r,2*ZL+1.6*r))
    iT0,iT1=I(mk['t0']),I(mk['t1']);iF=I(mk['fp']);gw=np.ones(N);gw[:iT1+8]=SCN.SQ
    if k==5:gw[:I(mk['exit'])+8]=SCN.SQ
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(min(ik0,ik1),max(ik0,ik1),.6),((I(mk['exit']) if k==5 else I(mk['yo']) if k==4 else iF-60),iF-30,.5)],free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sT0,sT1=dQ[iT0],dQ[I(mk['n0'])];sv0,sv1=sorted((dQ[I(mk['tv0'])],dQ[I(mk['tv1'])]))
    st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-sT1)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
        if k==1:t=st(s,sT0,sT1);c=c*(1-t)+ORG*t
        if k in(2,3,4):t=st(s,sv0,sv1);c=c*(1-t)+DARK*t
        if k in(3,4):t=st(s,sT1,dQ[I((mk['xT']+G,YTc+.8*r,ZL-.6*r))]);c=c*(1-t)+hexc('#D4792A')*t
        if k==5:
            sU,sV,sX=dQ[I(mk['up'])],dQ[I(mk['down'])],dQ[I(mk['exit'])];t=st(s,sT1,sU)+st(s,sV,sX);c=c*(1-t)+ORG*t
        return c
    RW.draw(Q,h,cf,name,S=S);shutil.copy(name+'_3d.png',name+'_raw.png')
    mk2={a:b for a,b in mk.items()};pickle.dump(dict(mk=mk2,Q=Q,tip=h.tip,cam=CAM[k]),open(name+'_info.pkl','wb'));print(name,'끝')
if __name__=='__main__':
    S=6
    for a in sys.argv[1:]:
        if a.startswith('S'):S=int(a[1:]);continue
        run(int(a),S)
