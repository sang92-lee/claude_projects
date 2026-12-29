# 움직임: 한길긴뜨기 '2개만 빼고(g4), 남은 2개 마저 빼기(g5)'
import sys,os,math,pickle,numpy as np
from PIL import Image
import hd as HD
from hd import *
from sc import QT
from r3d import hexc
from mf import rs,BG
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A');WC=hexc('#9C4A6E')
def parts():
    nc=2;F,xm=fabric();xp=xm[-1];C,cx,cy=chains(xp,nc);xT,yT=cx[-1],cy[-1]
    F=flip(F+C,xp);xT=2*xp-xT;xn=xp-.25*L;Nin=enter(xT,yT,yT+DH-.5*r,s=1);Nout=leave(xT,yT)
    hy=yT-50;hz=ZL+2.1*r+4-r;xLp=xn-.04*L;xW=xLp+34;xN=xW+34;tx=xLp-128;h,h0=mkhook(tx,hy,hz,gl=318);q=13+r+.5;zb=ZL-2.1*r-7*r
    D=dict(F=F,Nin=Nin,Nout=Nout,hy=hy,hz=hz,xLp=xLp,xW=xW,xN=xN,tx=tx,zb=zb,xn=xn,xp=xp,xT=xT,yT=yT,q=q)
    D['fg']=lambda hy_:[(tx+48,hy_-64,zb),(tx+32,hy_-146,zb),(tx+24,hy_-236,zb),(tx+20,hy_-316,zb)]
    D['Nring']=lambda x,hy_=hy:SCN.ring_hook(SCN.hook(0,hy_,zh=hz),x,x-6,x+8)
    lg=zm2(legs(xn,YS2,8*r));D.update(up=lg[:5],dn=lg[12:],Wr=[(xW+10,hy+46,hz-q-6)]+wrapring(h0,xW),Lp=SCN.ring_hook(h0,xLp,xLp-.18*L,xLp+.2*L),mid=[(xn+.3*L,YS2-.5*r,ZL-5.6*r)])
    # 고리 2개 상태(g_5)의 조각
    H1=3*r;yt=YS2-5.55*r-H1;yW=yt-2.0*r;ZL2=ZL+2.1*r+ZL-r;a=.7*2.5*r;R_=2.5*r;hy5=hy-28;VA=(yt-2.3*r)-(hy5+8)
    D.update(hy5=hy5,lg5=zm2(legs(xn,YS2,H1)),pu5=zm2(pull_up(xn,YS2,H1,VA))[:-1],pd5=zm2(pull_dn(xn,YS2,H1,VA))[1:],
      Wb=[(xn+3.4*r,yW+1.6*r,ZL2-R_-2*r),(xn+a,yW,ZL2-a),(xn+R_,yW,ZL2),(xn+a,yW,ZL2+a),(xn,yW,ZL2+R_),(xn-a,yW,ZL2+a),(xn-R_,yW,ZL2),(xn-a,yW,ZL2-a),(xn-1*r,yW+2*r,ZL2-R_-2.4*r)],
      A5=SCN.ring_hook(SCN.hook(0,hy5,zh=hz),xLp,xLp-.18*L,xLp+.2*L))
    return D
def shaftloop(xl,hy,hz,q=21.5):return [(xl-34,hy+9,hz+.8*q),(xl-10,hy+5,hz+q),(xl,hy-.72*q,hz+.72*q),(xl+1,hy-q,hz),(xl+2,hy-.72*q,hz-.72*q),(xl-10,hy-5,hz-q),(xl-34,hy-9,hz-.8*q)]
def G(**k):return k
# ---------- g4: 고리 3개 -> 실 걸기 -> 앞의 2개만 빠져나옴 -> 고리 2개
def f4(k,D):
    hy,hz,xLp,xW,xN,tx,zb,xn,hy5=[D[a] for a in('hy','hz','xLp','xW','xN','tx','zb','xn','hy5')]
    pre=lambda N,Wq:D['F']+D['Nin']+N+D['Nout']+Wq+D['mid']+D['up']+D['Lp']+D['dn']
    grp=lambda N,Wq:G(n=(N[0],N[-1]),w=(Wq[0],Wq[-1]),l=(D['up'][0],D['dn'][-1]))
    if k in(1,2):P,h,mk=state('d',3 if k==1 else 4);N=D['Nring'](xN);return P,h,dict(grp(N,D['Wr']),fp=mk['fp']),mk,None
    if k==3:
        t=xLp-58;h,h0=mkhook(t,hy,hz,gl=318);N=D['Nring'](xN);fg=D['fg'](hy)
        return pre(N,D['Wr'])+[(t+56,hy+46,hz-3.6*r)]+yo3(h)+[(t+26,hy-50,hz-6*r)]+fg,h,dict(grp(N,D['Wr']),fp=fg[0]),{},None
    tt=xW+18
    def T(shaft,pad):
        h,h0=mkhook(tt,hy,hz,gl=318);N=D['Nring'](xN+56);Wq=rs(D['Wr'],9) if pad else D['Wr']
        lp=shaftloop(tt+50,hy,hz) if shaft else [tuple(h.W(p)) for p in BG(QT)]
        PU=[(xn+.2*L,YS2-20,hz-60),(xLp-46,hy+40,hz-26),(xLp-30,hy+13,hz-8),(xLp,hy+7,hz),(xW,hy+7,hz)];PD=[(xW,hy-7,hz),(xLp,hy-7,hz),(xLp-28,hy-10,hz-10),(xLp-44,hy-24,hz-28)]
        tail=rs([(xLp-60,hy-36,zb+r),(tx+60,hy-50,zb)]+D['fg'](hy),14)
        return pre(N,Wq)+PU+lp+PD+tail,h,dict(grp(N,Wq),fp=tail[-9]),(tt,hy,hz,318.)
    def Bq(yo):
        P,h,mk=state('d',5);n0=len(D['F'])+4
        if not yo:P=P[:-14]+rs([(tx+74,hy5+16,zb+r),(tx+58,hy5-44,zb)]+D['fg'](hy5),14)
        return P,h,dict(n=(P[n0],P[n0+6]),w=(P[n0+11],P[n0+19]),l=(P[n0+21],P[n0+37]),fp=(mk['fp'] if yo else P[-9])),mk
    if k==4:P,h,g,hp=T(False,False);return P,h,g,{},'lw'
    if k==6:P,h,g,mk=Bq(False);return P,h,g,{},None
    if k==7:P,h,g,mk=Bq(True);return P,h,g,mk,None
    f=.5;cT,hT_,gT,hT=T(True,True);cB,hB_,gB,_=Bq(False);hB=tuple(hB_.tip)+(318.,);assert len(cT)==len(cB),(len(cT),len(cB))
    mix=lambda a,b:tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]));P=[mix(a,b) for a,b in zip(cT,cB)];hp=[(1-f)*a+f*b for a,b in zip(hT,hB)];h,h0=mkhook(hp[0],hp[1],hp[2],gl=hp[3])
    g={a:(mix(gT[a][0],gB[a][0]),mix(gT[a][1],gB[a][1])) for a in 'nwl'};g['fp']=mix(gT['fp'],gB['fp']);return P,h,g,{},None
# ---------- g5: 고리 2개+실 걸림 -> 둘 다 빠져나옴 -> 완성
def f5(k,D):
    hz,xLp,xW,tx,zb,xn,hy5=[D[a] for a in('hz','xLp','xW','tx','zb','xn','hy5')];Nr=D['Nring'](xW,hy5);fg=D['fg'](hy5);n0=len(D['F'])+4
    pre=D['F']+D['Nin']+Nr+D['Nout']+D['Wb']+D['mid']+D['lg5']
    A=D['pu5']+D['A5']+D['pd5'];grp=lambda N,Aq:G(n=(N[0],N[-1]),w=(D['Wb'][0],D['Wb'][-1]),l=(D['lg5'][0],D['lg5'][-1]),a=(Aq[0],Aq[-1]))
    if k==1:P,h,mk=state('d',5);return P,h,dict(grp(Nr,A),fp=mk['fp']),mk,None
    if k==2:
        t=xLp-58;h,h0=mkhook(t,hy5,hz,gl=318);return pre+A+[(t+56,hy5+46,hz-3.6*r)]+yo3(h)+[(t+26,hy5-50,hz-6*r)]+fg,h,dict(grp(Nr,A),fp=fg[0]),{},None
    tt=xW+18
    def T(shaft,pad):
        h,h0=mkhook(tt,hy5,hz,gl=318);N=rs(Nr,9) if pad else Nr;Aq=rs(A,14) if pad else A
        lp=shaftloop(tt+64,hy5,hz) if shaft else [tuple(h.W(p)) for p in BG(QT)]
        BU=[(xLp-44,hy5+36,hz-26),(xLp-28,hy5+12,hz-8),(xLp,hy5+7,hz),(xW,hy5+7,hz),(xW+16,hy5+8,hz+5)];BD=[(xW+14,hy5-7,hz-5),(xW,hy5-7,hz),(xLp,hy5-7,hz),(xLp-28,hy5-10,hz-10),(xLp-44,hy5-24,hz-28)]
        fgT=[(xLp-60,hy5-36,zb+r),(tx+60,hy5-50,zb)]+fg
        return D['F']+D['Nin']+N+D['Nout']+D['Wb']+D['mid']+D['lg5']+Aq+BU+lp+BD+fgT,h,dict(grp(N,Aq),fp=fgT[2]),(tt,hy5,hz,318.)
    def Bf():
        P,h,mk=state('d',9);return P,h,dict(n=(P[n0],P[n0+8]),w=(P[n0+13],P[n0+21]),l=(P[n0+23],P[n0+39]),a=(P[n0+40],P[n0+53]),fp=mk['fp']),mk
    if k==3:P,h,g,hp=T(False,False);return P,h,g,{},'a'
    if k==6:P,h,g,mk=Bf();return P,h,g,mk,None
    f={4:.35,5:.7}[k];cT,hT_,gT,hT=T(True,True);cB,hB_,gB,_=Bf();hB=tuple(hB_.tip)+(420.,);assert len(cT)==len(cB),(len(cT),len(cB))
    mix=lambda a,b:tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]));P=[mix(a,b) for a,b in zip(cT,cB)];hp=[(1-f)*a+f*b for a,b in zip(hT,hB)];h,h0=mkhook(hp[0],hp[1],hp[2],gl=hp[3])
    g={a:(mix(gT[a][0],gB[a][0]),mix(gT[a][1],gB[a][1])) for a in 'nwla'};g['fp']=mix(gT['fp'],gB['fp']);return P,h,g,{},None
def run(which,ks):
    fr,cam,nfr,frz=(f4,HD.CAMF,7,(2,3)) if which=='g4' else (f5,(1.55,-74,112),6,(2,))
    SCN.ZM,SCN.OX,SCN.OY=cam;D=parts();ref1=None
    for k in ([1,2] if which=="g4" else [1])+[k for k in (ks or range(2,nfr+1)) if k>(2 if which=="g4" else 1)]:
        ctrl,h,g,mk,frzk=fr(k,D);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p)
        iF=I(g['fp']);iN=I(D['Nin'][2]);ig={a:(I(g[a][0]),I(g[a][1])) for a in g if a!='fp'};iT0=I((D['xp']+HD.G,Y2,ZL));nF=iT0+8
        gw=np.ones(N);gw[:iT0+8]=SCN.SQ
        if 'exit' in mk:gw[:I(mk['exit'])+8]=SCN.SQ;sh=[(I(mk['exit']),iF-30,.5)]
        elif 'yo' in mk:sh=[(I(mk['yo']),iF-30,.5)]
        else:sh=[(iF-60,iF-30,.5)]
        if ref1 is not None:
            last=ig['a'][1] if 'a' in ig else ig['l'][1]
            j=(last-8) if (k in frz or frzk=='a') else nF
            dl=ref1[j-1]-P[j-1];m=min(60,N-j-1);P[j:j+m]+=dl*np.linspace(1,0,m)[:,None];P[:j]=ref1[:j];pin[:j]=True
            if frzk=='lw':
                # 고리 N만 바늘대 위에서 오른쪽으로 밀려나고, 감은 실과 끌어올린 고리는 그대로
                a0,b0=ig['w'][0]-4,ig['l'][1]-8;o=REFI['w0']-ig['w'][0];P[a0:b0]=ref1[a0+o:b0+o];pin[a0:b0]=True
        Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,free=(iF-30,N-1),gapw=gw)
        if os.environ.get('DBG'):
            from scipy.spatial import cKDTree
            pr=np.array(sorted(cKDTree(Q).query_pairs(9.0)));pr=pr[(np.abs(pr[:,0]-pr[:,1])>12)&(pr[:,1]>iT0+8)] if len(pr) else pr
            print('DBG',k,'N',N,'nF',nF,'iT0',iT0,'groups',ig,'pairs',len(pr),[(int(a),int(b),np.round(Q[b],0).tolist()) for a,b in pr[::max(1,len(pr)//5)]][:6])
        if k==1:ref1=Q
        if k==2 and which=='g4':
            ref1=Q;globals()['REFI']=dict(w0=ig['w'][0])
        if ks and k not in ks:continue
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
        sN=dQ[iN];rng={a:(dQ[ig[a][0]],dQ[ig[a][1]]) for a in ig}
        def cf(s):
            c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
            for a in rng:t=st(s,rng[a][0]-(10 if a=='n' else 0),rng[a][1]);c=c*(1-t)+(WC if a=='w' else LOOPC)*t
            return c
        name='m_%s_%d'%(which,k);RW.draw(Q,h,cf,name,S=S_);im=Image.open(name+'_3d.png');(im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)).save(name+'_raw.png');print(name,'끝',flush=True)
if __name__=='__main__':run(sys.argv[1],[int(a) for a in sys.argv[2:]])
