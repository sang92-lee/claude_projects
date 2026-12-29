# 긴뜨기(f)·한길긴뜨기(g): e.py의 첫 줄(짧은뜨기 한 줄) 위에, 기둥 사슬 여러 개와 실을 먼저 감는 코
import sys,pickle,shutil,numpy as np
import scene as SCN
from scene import *
import row as RW
from row import G,ZL,ZF,legs,pull_up,pull_dn,vhead
from sc import ohook,yo2,yo3
from r3d import relax,render,resample
from e import fabric,flip,zm2,fingL,mkhook,Y2,YS2,RHO,DARK,ORG
DH=4.2*r;A=.7*RHO
def ringc(xc,yr,front=True):
    # 다리 둘을 감싼 고리(위에서 보면 C 모양). front=True: 트인 쪽이 앞
    s=1 if front else -1
    return [(xc-A,yr+.6*r,ZL+s*A),(xc-RHO,yr,ZL),(xc-A,yr,ZL-s*A),(xc,yr,ZL-s*RHO),(xc+A,yr,ZL-s*A),(xc+RHO,yr,ZL),(xc+A,yr+.6*r,ZL+s*A)]
def enter(xc,yr,ybelow,s=-1):   # 아래(뒤 s=-1 / 앞 s=+1)에서 고리 속으로 들어와 위로
    return [(xc+.5*r,ybelow,ZL+s*4.6*r),(xc,yr+2.6*r,ZL+s*2.9*r),(xc-G,yr+.8*r,ZL+s*.6*r),(xc-G,yr-1.5*r,ZL)]
def leave(xc,yr):               # 위에서 고리 속으로 내려와 뒤로 나간다
    return [(xc+G,yr-1.5*r,ZL),(xc+G,yr+.8*r,ZL-.6*r),(xc+G+3,yr+2.8*r,ZL-3.2*r),(xc+G,yr+1*r,ZL-5.5*r)]
def chains(xp,nc):
    """마지막 코 위에 기둥 사슬 nc개(뒤집기 전). -> 점들(마지막 사슬 고리가 닫힐 때까지), 고리 중심 x들, 높이들"""
    xs_=[xp-2.2*r-.8*r*i for i in range(nc)];ys_=[Y2-DH*(i+1) for i in range(nc)]
    P=[(xp-G-.6*r,Y2-2*r,ZL+.9*r)]+ringc(xs_[0],ys_[0])+[(xp+G+.4*r,Y2-1.6*r,ZL+.9*r)]+__import__('e').base_dn(xp)
    for i in range(1,nc):
        P+=enter(xs_[i-1],ys_[i-1],ys_[i-1]+DH-.5*r)+ringc(xs_[i],ys_[i])+leave(xs_[i-1],ys_[i-1])
    return P,xs_,ys_
def wrapring(h0,x):return SCN.ring_hook(h0,x,x-6,x+8)
def state(kind,k):
    """kind 'h' 긴뜨기(사슬 2) / 'd' 한길긴뜨기(사슬 3). k: 1 줄 끝+사슬 / 2 뒤집고 실 감기 / 3 고리 3개 / 4 실 걸기 / 5 (d) 고리 2개+실 걸기 / 9 완성"""
    nc=2
    F,xm=fabric();xp=xm[-1];C,cx,cy=chains(xp,nc);xT,yT=cx[-1],cy[-1]
    mk=dict(xp=xp,tv0=(xm[-2]-G,Y2-1.4*r,ZL+.7*r),tv1=(xm[-2]+G,Y2-1.4*r,ZL-.7*r),t0=(xp-G,Y2,ZL),yT=yT)
    if k==1:
        h,h0=mkhook(xT-64,yT-52,ZL);Nin=enter(xT,yT,yT+DH-.5*r)
        fg=fingL(xT,yT,ZL-11*r);mk.update(fp=fg[2],xT=xT,n0=Nin[2]);return F+C+Nin+SCN.ring_hook(h0,xT,xT-G,xT+G)+leave(xT,yT)+fg,h,mk
    F=flip(F+C,xp);xT=2*xp-xT;f=lambda p:(2*xp-p[0],p[1],2*ZL-p[2])
    for a in('tv0','tv1','t0'):mk[a]=f(mk[a])
    xn=xp-.25*L;mk.update(xT=xT,xn=xn);Nin=enter(xT,yT,yT+DH-.5*r,s=1);mk['n0']=Nin[2];Nout=leave(xT,yT)
    hy=yT-50;hz=ZL+2.1*r+4-r;xLp=xn-.04*L;xW=xLp+34;xN=xW+34;tx=xLp-128;h,h0=mkhook(tx,hy,hz,gl=318);mk.update(tip=tx,hy=hy,xL=xLp,xW=xW,xN=xN)
    Nring=SCN.ring_hook(h0,xN,xN-6,xN+8);q=13+r+.5;zb=ZL-2.1*r-7*r
    fg=[(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)];mk['fp']=fg[0]
    H=3*r if kind=='h' else 8*r
    lg=zm2(legs(xn,YS2,H));up,lp,dn=lg[:5],lg[5:12],lg[12:]
    base=F+Nin+Nring+Nout
    Wr=[(xW+10,hy+46,hz-q-6)]+wrapring(h0,xW)        # 먼저 감은 실: 뒤에서 와서 앞으로 올라가 위를 넘어 뒤로
    if k==2:
        return base+Wr[:-1]+[(xW-2,hy-34,hz-q-12),(tx+70,hy-60,zb)]+fg[1:],h,dict(mk,fp=fg[1])
    if k in(3,4):
        P=base+Wr+[(xn+.3*L,YS2-.5*r,ZL-5.6*r)]+up+SCN.ring_hook(h0,xLp,xLp-.18*L,xLp+.2*L)+dn
        if k==3:P+=[(xn+.06*L,YS2-30,zb+r),(tx+104,hy+32,zb-r),(tx+74,hy-24,zb-2*r)]+fg
        else:
            Y=yo3(h);P+=[(tx+56,hy+46,hz-3.6*r)]+Y+[(tx+26,hy-50,hz-6*r)]+fg;mk['yo']=Y[3]
        return P,h,mk
    if kind=='d' and k in(5,9):
        H1=3*r;YS_=YS2;yt=YS_-5.55*r-H1;yW=yt-2.0*r;ZL2=ZL+2.1*r+ZL-r;a=.7*2.5*r;R_=2.5*r
        lg=zm2(legs(xn,YS2,H1))
        Wb=[(xn+3.4*r,yW+1.6*r,ZL2-R_-2*r),(xn+a,yW,ZL2-a),(xn+R_,yW,ZL2),(xn+a,yW,ZL2+a),(xn,yW,ZL2+R_),(xn-a,yW,ZL2+a),(xn-R_,yW,ZL2),(xn-a,yW,ZL2-a),(xn-1*r,yW+2*r,ZL2-R_-2.4*r)]
        dnp=[(xn+.3*L,YS2-.5*r,ZL-5.6*r)]
        if k==5:
            hy=hy-28;h,h0=mkhook(tx,hy,hz,gl=318);mk['hy']=hy;fg=[(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)];mk['fp']=fg[0]
            # 고리 2개: 처음 두 고리(끌어올린 실+감은 실)를 빠져나온 새 고리 A와 원래 고리 N
            VA=(yt-2.3*r)-(hy+8);pu=zm2(pull_up(xn,YS_,H1,VA))[:-1];pd=zm2(pull_dn(xn,YS_,H1,VA))[1:]
            Nr=SCN.ring_hook(h0,xW,xW-6,xW+8)
            Y=yo3(h);mk['yo']=Y[3]
            P=F+Nin+Nr+Nout+Wb+dnp+lg+pu+SCN.ring_hook(h0,xLp,xLp-.18*L,xLp+.2*L)+pd+[(tx+56,hy+46,hz-3.6*r)]+Y+[(tx+26,hy-50,hz-6*r)]+fg
            return P,h,mk
        VA=5*r;y2A=yt-2.3*r-VA;yV=y2A-1.2*r;y2=yV-2.3*r;g=.6*G
        h,h0=mkhook(xn-64,y2-52,ZL2)
        pu=zm2(pull_up(xn,YS_,H1,VA));pd=zm2(pull_dn(xn,YS_,H1,VA))
        At=[(xn-.6*G,y2A-1.3*r,ZL2-.6*r),(xn,y2A-1.8*r,ZL2-.9*r),(xn+.6*G,y2A-1.3*r,ZL2-.6*r)]
        Bu=[(xn+1.2*r,y2A+3.4*r,ZL2-4.6*r),(xn-g,y2A+1.6*r,ZL2-2.4*r),(xn-g,y2A,ZL2+.3*r),(xn-g,yV,ZL2),(xn-g,y2,ZL2)]
        Bd=[(xn+g,y2,ZL2),(xn+g,yV,ZL2),(xn+g,y2A,ZL2+.3*r),(xn+g,y2A+1.6*r,ZL2-2.4*r),(xn+g+4,y2A+1.2*r,ZL2-5*r)]
        V0=[(xT-G,yT-3*r,ZL+1*r),(xT-G+2,yV+1.6*r,ZL2+1.2*r)]+zm2(vhead(xn,yV))+[(xT+G+2,yV+1.8*r,ZL2-1.6*r),(xT+G,yT-3*r,ZL+.6*r)]
        fg=[(xn-34,y2A-16,zb+r)]+fingL(xn-20,y2A-40,zb-2*r)[1:]
        P=F+Nin+V0+Nout+Wb+dnp+lg+pu+At+pd+Bu+SCN.ring_hook(h0,xn,xn-g,xn+g)+Bd+fg
        mk.update(up=Bu[-1],down=Bd[0],exit=Bd[-1],fp=fg[2],top=y2);return P,h,mk
    if k==9:
        # 완성: 고리(N)가 누운 V가 되어 맨 위에서, 먼저 감은 실은 그 아래에서 가로 띠로, 당긴 실의 두 다리를 감싼다
        Vx=2.0*r;YS_=YS2;yt=YS_-5.55*r-H;yW=yt-2.0*r;y2=yt-2.3*r-Vx;ZL2=ZL+2.1*r+ZL-r
        h,h0=mkhook(xn-64,y2-52,ZL2)
        V0=[(xT-G,yT-3*r,ZL+1*r),(xT-G+2,y2+1.6*r,ZL2+1.2*r)]+zm2(vhead(xn,y2))+[(xT+G+2,y2+1.8*r,ZL2-1.6*r),(xT+G,yT-3*r,ZL+.6*r)]
        a=.7*2.5*r;R_=2.5*r
        Wb=[(xn+3.4*r,yW+1.6*r,ZL2-R_-2*r),(xn+a,yW,ZL2-a),(xn+R_,yW,ZL2),(xn+a,yW,ZL2+a),(xn,yW,ZL2+R_),(xn-a,yW,ZL2+a),(xn-R_,yW,ZL2),(xn-a,yW,ZL2-a),(xn-1*r,yW+2*r,ZL2-R_-2.4*r)]
        pu=zm2(pull_up(xn,YS_,H,Vx));pd=zm2(pull_dn(xn,YS_,H,Vx))
        fg=[(xn-34,yt-16,zb+r)]+fingL(xn-20,yt-40,zb-2*r)[1:]
        P=F+Nin+V0+Nout+Wb+[(xn+.3*L,YS2-.5*r,ZL-5.6*r)]+lg+pu+SCN.ring_hook(h0,xn,xn-G,xn+G)+pd+fg
        mk.update(up=pu[-1],down=pd[0],exit=pd[-1],fp=fg[2],top=y2);return P,h,mk
CAMF=(1.55,-74,152)
def run(kind,k,S=6,name=None,cam=None):
    letter={'h':'f','d':'g'}[kind];name=name or '%s_%d'%(letter,k)
    SCN.ZM,SCN.OX,SCN.OY=cam or (((1.55,49,150) if k==1 else CAMF) if kind=='h' else ((1.55,49,150) if k==1 else (1.55,-74,112) if k==9 else (1.55,-74,132) if k==5 else CAMF))
    ctrl,h,mk=state(kind,k);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p)
    kn=lambda p:p if k==1 else (2*mk['xp']-p[0],p[1],2*ZL-p[2])
    ik0=I(kn((X1+.02*L-6,yc+2.25*r,.2*r)));ik1=I(kn((X1-.36*L,yc-2.0*r,-1.6*r)));iT0,iN=I(mk['t0']),I(mk['n0']);iF=I(mk['fp'])
    gw=np.ones(N);gw[:iT0+8]=SCN.SQ
    if k==9:gw[:I(mk['exit'])+8]=SCN.SQ
    tail=(I(mk['exit']) if k==9 else I(mk['yo']) if 'yo' in mk else iF-60)
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(min(ik0,ik1),max(ik0,ik1),.6),(tail,iF-30,.5)],free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sT0,sN=dQ[iT0],dQ[iN];sv0,sv1=sorted((dQ[I(mk['tv0'])],dQ[I(mk['tv1'])]))
    st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
        if k==1:t=st(s,sT0,sN);c=c*(1-t)+ORG*t
        if 1<k<9:t=st(s,sv0,sv1);c=c*(1-t)+DARK*t
        if k==9:
            sU,sV,sX=dQ[I(mk['up'])],dQ[I(mk['down'])],dQ[I(mk['exit'])];t=st(s,sN,sU)+st(s,sV,sX);c=c*(1-t)+ORG*t
        return c
    RW.draw(Q,h,cf,name,S=S);shutil.copy(name+'_3d.png',name+'_raw.png')
    pickle.dump(dict(mk=mk,Q=Q,tip=h.tip,cam=(SCN.ZM,SCN.OX,SCN.OY)),open(name+'_info.pkl','wb'));print(name,'끝')
if __name__=='__main__':
    S=6;kind=sys.argv[1]
    for a in sys.argv[2:]:
        if a.startswith('S'):S=int(a[1:]);continue
        run(kind,int(a),S)
