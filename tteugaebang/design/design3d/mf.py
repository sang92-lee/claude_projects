# 움직임: 긴뜨기 '고리 3개를 한 번에 빠져나오기' (f_3 -> f_5)
import sys,os,math,pickle,numpy as np
from PIL import Image
import hd as HD
from hd import *
from sc import QT
from r3d import hexc
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A');WC=hexc('#9C4A6E')
BG=lambda q:[(-8,12,16),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(-6,0,-18)]
def rs(P,n):
    A=np.array([p[:3] for p in P],float);t=np.linspace(0,len(A)-1,n);return [tuple(A[int(min(np.floor(x),len(A)-2))]*(1-(x-min(np.floor(x),len(A)-2)))+A[int(min(np.floor(x),len(A)-2))+1]*(x-min(np.floor(x),len(A)-2))) for x in t]
def parts():
    nc=2;F,xm=fabric();xp=xm[-1];C,cx,cy=chains(xp,nc);xT,yT=cx[-1],cy[-1]
    F=flip(F+C,xp);xT=2*xp-xT;xn=xp-.25*L;Nin=enter(xT,yT,yT+DH-.5*r,s=1);Nout=leave(xT,yT)
    hy=yT-50;hz=ZL+2.1*r+4-r;xLp=xn-.04*L;xW=xLp+34;xN=xW+34;tx=xLp-128;h,h0=mkhook(tx,hy,hz,gl=318)
    Nring=SCN.ring_hook(h0,xN,xN-6,xN+8);q=13+r+.5;zb=ZL-2.1*r-7*r
    fg=[(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)]
    lg=zm2(legs(xn,YS2,3*r));up,dn=lg[:5],lg[12:]
    Wr=[(xW+10,hy+46,hz-q-6)]+wrapring(h0,xW);Lp=SCN.ring_hook(h0,xLp,xLp-.18*L,xLp+.2*L);mid=[(xn+.3*L,YS2-.5*r,ZL-5.6*r)]
    return dict(F=F,Nin=Nin,Nring=Nring,Nout=Nout,Wr=Wr,mid=mid,up=up,Lp=Lp,dn=dn,fg=fg,hy=hy,hz=hz,xLp=xLp,xW=xW,xN=xN,tx=tx,zb=zb,xn=xn,xp=xp)
def legsT(D,shaft,pad):
    hy,hz,xLp,xW,xN,zb,tx,xn=[D[a] for a in('hy','hz','xLp','xW','xN','zb','tx','xn')];tt=xN+18;h,h0=mkhook(tt,hy,hz,gl=318);q=21.5;xl=tt+64
    lp=[(xl-34,hy+9,hz+.8*q),(xl-10,hy+5,hz+q),(xl,hy-.72*q,hz+.72*q),(xl+1,hy-q,hz),(xl+2,hy-.72*q,hz-.72*q),(xl-10,hy-5,hz-q),(xl-34,hy-9,hz-.8*q)] if shaft else [tuple(h.W(p)) for p in BG(QT)]
    PU=[(xn+.2*L,YS2-20,hz-60),(xLp-46,hy+40,hz-26),(xLp-30,hy+13,hz-8),(xLp,hy+7,hz),(xW,hy+7,hz),(xN,hy+7,hz)]
    PD=[(xN,hy-7,hz),(xW,hy-7,hz),(xLp,hy-7,hz),(xLp-28,hy-10,hz-10),(xLp-44,hy-24,hz-28)]
    fgT=[(xLp-60,hy-36,zb+r),(tx+60,hy-50,zb)]+D['fg']
    N=rs(D['Nring'],9) if pad else D['Nring'];Wq=rs(D['Wr'],9) if pad else D['Wr']
    P=D['F']+D['Nin']+N+D['Nout']+Wq+D['mid']+D['up']+D['Lp']+D['dn']+PU+lp+PD+fgT
    return P,h,(tt,hy,hz,318.),dict(n=(N[0],N[-1]),w=(Wq[0],Wq[-1]),l=(D['up'][0],D['dn'][-1]),fp=fgT[2])
def frame(k,D):
    if k in(1,2):
        P,h,mk=state('h',3 if k==1 else 4);g=dict(n=(D['Nring'][0],D['Nring'][-1]),w=(D['Wr'][0],D['Wr'][-1]),l=(D['up'][0],D['dn'][-1]),fp=mk['fp']);return P,h,g,mk
    if k==3:
        tx=D['xLp']-58;hy,hz=D['hy'],D['hz'];h,h0=mkhook(tx,hy,hz,gl=318);Y=yo3(h)
        P=D['F']+D['Nin']+D['Nring']+D['Nout']+D['Wr']+D['mid']+D['up']+D['Lp']+D['dn']+[(tx+56,hy+46,hz-3.6*r)]+Y+[(tx+26,hy-50,hz-6*r)]+D['fg']
        return P,h,dict(n=(D['Nring'][0],D['Nring'][-1]),w=(D['Wr'][0],D['Wr'][-1]),l=(D['up'][0],D['dn'][-1]),fp=D['fg'][0]),{}
    if k==4:P,h,hp,g=legsT(D,False,False);return P,h,g,{}
    if k==7:
        P,h,mk=state('h',9);F=D['F'];n0=len(F)+4;g=dict(n=(P[n0],P[n0+8]),w=(P[n0+13],P[n0+21]),l=(P[n0+23],P[n0+39]),fp=mk['fp']);return P,h,g,mk
    f={5:.35,6:.7}[k];cT,hT_,hT,gT=legsT(D,True,True);cB,hB_,gB,mk=frame(7,D);hB=tuple(hB_.tip)+(420.,);assert len(cT)==len(cB),(len(cT),len(cB))
    mix=lambda a,b:tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]))
    P=[mix(a,b)+tuple(a[3:]) for a,b in zip(cT,cB)];hp=[(1-f)*a+f*b for a,b in zip(hT,hB)];h,h0=mkhook(hp[0],hp[1],hp[2],gl=hp[3])
    g={a:(mix(gT[a][0],gB[a][0]),mix(gT[a][1],gB[a][1])) for a in 'nwl'};g['fp']=mix(gT['fp'],gB['fp']);return P,h,g,{}
def run(ks,pre='m_f4'):
    SCN.ZM,SCN.OX,SCN.OY=HD.CAMF;D=parts();ref1=None;ref2=None;nF=None
    for k in [1,2]+[k for k in ks if k>2]:
        ctrl,h,g,mk=frame(k,D);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p)
        iF=I(g['fp']);iN=I(D['Nin'][2]);ig={a:(I(g[a][0]),I(g[a][1])) for a in 'nwl'};iT0=I((2*D['xp']-(D['xp']-G),Y2,2*ZL-ZL));nF=iT0+8;iD=ig['l'][1]
        gw=np.ones(N);gw[:iT0+8]=SCN.SQ;sh=[]
        if k==7:gw[:I(mk['exit'])+8]=SCN.SQ;sh=[(I(mk['exit']),iF-30,.5)]
        elif k==2:sh=[(I(mk['yo']),iF-30,.5)]
        elif k==1:sh=[(iF-60,iF-30,.5)]
        else:sh=[(iD+4,iF-30,.9)]
        if ref1 is not None:
            j=(iD-8) if k in(2,3,4) else nF      # 편물은 1번에서 푼 모양 그대로. 2~4번은 고리 3개까지 그대로
            dl=ref1[j-1]-P[j-1];m=min(60,N-j-1);P[j:j+m]+=dl*np.linspace(1,0,m)[:,None];P[:j]=ref1[:j];pin[:j]=True
        Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,free=(iF-30,N-1),gapw=gw)
        if k==1:ref1=Q
        if k==2:ref2=Q
        if k not in ks:continue
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
        sN=dQ[iN];rng={a:(dQ[ig[a][0]],dQ[ig[a][1]]) for a in 'nwl'}
        def cf(s):
            c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
            for a,col in (('n',LOOPC),('l',LOOPC),('w',WC)):t=st(s,rng[a][0]-(10 if a=='n' else 0),rng[a][1]);c=c*(1-t)+col*t
            return c
        name='%s_%d'%(pre,k);RW.draw(Q,h,cf,name,S=S_);im=Image.open(name+'_3d.png');(im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)).save(name+'_raw.png');print(name,'끝',flush=True)
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5,6,7])
