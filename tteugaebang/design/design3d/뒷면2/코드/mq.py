# 두 고리(짧은뜨기 e) / 세 고리(긴뜨기 f)를 실 하나로 한 번에 빠져나오기. 실 거는 방향은 표준(뒤에서 앞으로)
# KIND=e: 1 te4 / 2 끌려오는 중 / 3 첫 고리 속 / 4 te4b(다 지나는 중) / 5 / 6 te4c / 7 te5
# KIND=f: 1 f_3 / 2 f_4 / 3 / 4 다 지나는 중 / 5 / 6 / 7 f_5
import os,sys
import tf,te
from te import *
from wr import *
from tf import WC,SHL
KIND=os.environ.get('KD','e');te.KIND=KIND
def lay(g):
    D=G_();xn=g.xn;D.hz=ZL+2.1*r+4-r;D.H=0 if KIND=='e' else 3*r;D.tx=xn-.04*L-128
    if KIND=='e':D.hy=YS2-73.4;D.xL=xn-.04*L;D.xN=g.xT+14;D.xW=None
    else:D.hy=g.yT-50;D.xL=xn-.04*L-SHL;D.xW=D.xL+40;D.xN=D.xW+34
    lg=zm2(legs(xn,YS2,D.H));D.up,D.dn=lg[:5],lg[12:];D.lg=lg;D.zb=ZL-2.1*r-7*r;return D
def rg(x,hy,hz,a=6,b=8):q=21.5;return [(x-a,hy+q+14,hz+q*.9),(x-a+1,hy+2,hz+q),(x,hy-q*.72,hz+q*.72),(x+1,hy-q,hz),(x+2,hy-q*.72,hz-q*.72),(x+b-1,hy+2,hz-q),(x+b,hy+q+14,hz-q*.9)]
def frame(k,g):
    D=lay(g);xT,yT,xn,hy,hz,xL,xN,xW,tx,zb=g.xT,g.yT,g.xn,D.hy,D.hz,D.xL,D.xN,D.xW,D.tx,D.zb
    N=[(xT-G,yT-1.5*r,ZL)]+rg(xN,hy,hz)+[(xT+G+4,yT-1.5*r,ZL)]
    if KIND=='e':W=[];mid=[(xT-2,Y2+.6*r,ZL-5.6*r)]
    else:W=wpath(hy,hz,xW)+wtail(hy,hz,xW,xn,YS2)[:2];mid=wtail(hy,hz,xW,xn,YS2)[2:]
    Lp=rg(xL,hy,hz,.18*L,.2*L);fgr=[(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)]
    m=dict(n0=g.Nin[2],nx=g.Nout[0],l0=D.up[0],l1=D.dn[-1])
    if W:m.update(w0=g.Nout[-1],w1=W[-1])
    hd=g.F+g.Nin+N+g.Nout+W+mid+D.up+Lp+D.dn;KY=1 if KIND=='e' else 2
    if k<KY:
        h=ohook((tx,hy,hz),(1,0,0),gl=318);T=[(xn+.06*L,YS2-30,zb+r),(tx+104,hy+32,zb-r),(tx+74,hy-24,zb-2*r)]+fgr;m['fp']=T[3];return hd+T,h,m
    if k==KY or (KIND=='e' and k==2) or (KIND=='f' and k==3):
        t0=tx if k==KY else xL-60;h=ohook((t0,hy,hz),(1,0,0),gl=318);Y=yoN(h)
        T=[(t0+62,hy+48,hz-3.8*r)]+Y+[(t0+4,hy-34,hz-6*r),(t0-10,hy-84,zb),(t0-18,hy-160,zb),(t0-22,hy-240,zb),(t0-24,hy-330,zb)];m.update(fp=T[-4],yo=Y[3]);return hd+T,h,m
    if k==7:
        yt=YS2-5.55*r-D.H;ZL2=ZL+2.1*r+ZL-r;V=0 if KIND=='e' else 2.0*r;y2=yt-2.3*r-V;h=ohook((xn-64,y2-52,ZL2),(1,0,0),gl=420)
        V0=[(xT-G,yT-3*r,ZL+1*r),(xT-G+2,y2+1.6*r,ZL2+1.2*r)]+zm2(vhead(xn,y2))+[(xT+G+2,y2+1.8*r,ZL2-1.6*r),(xT+G,yT-3*r,ZL+.6*r)]
        if KIND=='e':W7=[]
        else:
            a=.7*2.5*r;R_=2.5*r;yW=yt-2.0*r
            W7=[(xn+3.4*r,yW+1.6*r,ZL2-R_-2*r),(xn+a,yW,ZL2-a),(xn+R_,yW,ZL2),(xn+a,yW,ZL2+a),(xn,yW,ZL2+R_),(xn-a,yW,ZL2+a),(xn-R_,yW,ZL2),(xn-a,yW,ZL2-a),(xn-1*r,yW+2*r,ZL2-R_-2.4*r)]
            W7=rs(W7,11);mid=[(xn+4,YS2-30,ZL-6*r),(xn+.2*L,YS2-16,ZL-6*r),mid[-1]]
        pu=zm2(pull_up(xn,YS2,D.H,V));pd=zm2(pull_dn(xn,YS2,D.H,V));Rn=[(p[0],p[1],2*ZL2-p[2]) for p in rg(xn,y2-52,ZL2,G,G)]
        fg=[(xn-34,yt-16,zb+r)]+fingL(xn-20,yt-40,zb-2*r)[1:];m.update(fp=fg[2],ex=pd[-1],l0=D.lg[0],l1=D.lg[-1])
        if W7:m.update(w0=g.Nout[-1],w1=W7[-1])
        return g.F+g.Nin+V0+g.Nout+W7+mid+D.lg+pu+Rn+pd+fg,h,m
    if k in(3,4,5,6):
        thr=k==3 or k==4;tt=xL-(6 if KIND=='e' else 12) if k==3 else xN+18;h=ohook((tt,hy,hz),(1,0,0),gl=318);xl=tt+64
        if thr:lp=BGN(h,True)
        else:q=21.5;lp=[(xl-34,hy+9,hz-.8*q),(xl-10,hy+5,hz-q),(xl,hy-.72*q,hz-.72*q),(xl+1,hy-q,hz),(xl+2,hy-.72*q,hz+.72*q),(xl-10,hy-5,hz+q),(xl-34,hy-9,hz+.8*q)]
        xm_=xW if xW else (xL+xN)/2;X=[xL,xm_,xN] if k>3 else [xL-16,xL-6,xL]
        PU=[(xn+.2*L,YS2-20,hz-60),(xL-46,hy+40,hz-26),(xL-30,hy+13,hz-8)]+[(x,hy+7,hz) for x in X]
        PD=[(X[2],hy-7,hz),(X[1],hy-7,hz),(X[0],hy-7,hz),(xL-28,hy-10,hz-10),(xL-44,hy-24,hz-28)]
        if k==3:PU=PU[:3]+PU[5:];PD=PD[2:]
        fgT=[(xL-66,hy-44,zb+r),(xL-92,hy-78,zb),(xL-116,hy-140,zb),(xL-134,hy-220,zb),(xL-148,hy-310,zb),(xL-160,hy-400,zb)]
        Np=rs(N,9) if not thr else N;m['fp']=fgT[2];P=g.F+g.Nin+Np+g.Nout+W+mid+D.up+Lp+D.dn+PU+lp+PD+fgT;m['l_end']=D.dn[-1]
        if thr:return P,h,m
        cB,hB,mB=frame(7,g);assert len(P)==len(cB),(len(P),len(cB));f={5:.35,6:.7}[k];mix=lambda a,b:tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]))
        i=lambda a:next(j for j,p in enumerate(P) if p[:3]==a[:3]);R={a:i(m[a]) for a in('fp','w0','w1','l0','l1') if a in m}
        Pm=[mix(a,b)+tuple(a[3:]) for a,b in zip(P,cB)];h=ohook(tuple((1-f)*h.tip+f*hB.tip),(1,0,0),gl=(1-f)*318+f*420)
        for a,j in R.items():m[a]=Pm[j]
        m['l_end']=m['l1'];return Pm,h,m
def solve4(k,c,h,m,g,ref):
    P,pin=resample(c,r/3);N=len(P);I=lambda p:idx(P,p);iT0,iT1=I(g.t0),I(g.t1);iF=I(m['fp']);v0,v1=sorted((I(g.tv[0]),I(g.tv[1])));gw=np.ones(N);gw[:iT1+8]=SCN.SQ
    j=iT1-2;P[:j]=ref[:j];pin[:j]=True;pin[v0+3:v1-3]=False;pin[:j]&=np.linalg.norm(P[:j]-g.H,axis=1)>44;P[:j]=np.where(pin[:j,None],P[:j],WARM_[:j]);l0,l1=I(m['l0']),I(m['l1'])
    if 'ex' in m:gw[:I(m['ex'])+8]=SCN.SQ;sh=[(I(m['ex']),iF-30,.5)]
    elif 'yo' in m:sh=[(I(m['yo']),iF-30,.5)]
    elif 'l_end' in m:sh=[(I(m.get('l_sh',m['l1']))+4,iF-30,.9)]
    else:sh=[(iF-60,iF-30,.5)]
    pre={'e':'m_te4','f':'m_f4'}[KIND];qf=globals().get('QN') or 'q_%s_%d.npy'%(pre,k)
    if os.environ.get('REUSE') and os.path.exists(qf):Q=np.load(qf);assert len(Q)==N
    else:Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,free=(iF-30,N-1),gapw=gw);np.save(qf,Q)
    i=dict(P=P,dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))],iT0=iT0,iT1=iT1,v0=v0,v1=v1,in0=I(m['n0']),inx=I(m['nx']),l0=l0,l1=l1)
    for a in('w0','w1'):
        if a in m:i[a]=I(m[a])
    return Q,i
def col4(i,k):
    b=tf.colw(i);dQ=i['dQ'];a0,a1=dQ[i['l0']],dQ[i['l1']]
    def cf(s):t=(np.clip((s-a0)/8+.5,0,1)*np.clip((a1-s)/8+.5,0,1))[:,None];return b(s)*(1-t)+te.LOOPC*t
    return b if (KIND=='f' and k==1) else cf
if __name__=='__main__':
    SCN.ZM,SCN.OX,SCN.OY=E.CAM[2] if KIND=='e' else HD.CAMF;g=setup(KIND);SRC=os.environ.get('SRC','../뒷면2');ref=np.load(SRC+'/te_ref_%s.npy'%KIND);g.sx0=float(np.load(SRC+'/te_sx0_%s.npy'%KIND));g.e=0;WARM_=np.load(SRC+'/te_q_%s_out8.npy'%KIND)
    for k in map(int,sys.argv[1:]):
        c,h,m=frame(k,g);Q,i=solve4(k,c,h,m,g,ref);print(k,flush=True);draw(Q,h,col4(i,k),i,'%s_%d'%({'e':'m_te4','f':'m_f4'}[KIND],k),g)
