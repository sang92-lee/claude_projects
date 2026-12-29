# 한길긴뜨기 뒷부분(새 방향·새 색). 4 k: m_g4 (1,2는 긴뜨기 m_f4_1,2와 같은 그림) 3 끌려옴 4 앞의 두 고리(새 고리 L, 감은 실 W)만 지남 5 벗겨짐 6 고리 2개 7 다시 실 걸기
# 5 k: m_g5 1 =(4-7) 2 끌려옴 3 두 고리 지남 4 5 벗겨짐 6 완성
import os,sys;os.environ['KD']='f'
import mq
from mq import *
q=21.5;CAM5=(1.55,-74,112)
def ffar(x,hy,zb):return [(x-66,hy-44,zb+r),(x-92,hy-78,zb),(x-116,hy-140,zb),(x-134,hy-220,zb),(x-148,hy-310,zb),(x-160,hy-400,zb)]
def shaft(xl,hy,hz):return [(xl-34,hy+9,hz-.8*q),(xl-10,hy+5,hz-q),(xl,hy-.72*q,hz-.72*q),(xl+1,hy-q,hz),(xl+2,hy-.72*q,hz+.72*q),(xl-10,hy-5,hz+q),(xl-34,hy-9,hz+.8*q)]
def flipr(R,z):return [(p[0],p[1],2*z-p[2]) for p in R]
def B5(g):
    D=lay(g);xn=g.xn;D.hy5=D.hy-28;H1=3*r;yt=YS2-5.55*r-H1;yW=yt-2*r;ZL2=ZL+2.1*r+ZL-r;a=.7*2.5*r;R_=2.5*r;VA=(yt-2.3*r)-(D.hy5+8)
    D.xA=xn-.04*L-8;D.xN5=D.xA+38;D.yt=yt;D.ZL2=ZL2;D.H1=H1
    D.Wb=rs([(xn+3.4*r,yW+1.6*r,ZL2-R_-2*r),(xn+a,yW,ZL2-a),(xn+R_,yW,ZL2),(xn+a,yW,ZL2+a),(xn,yW,ZL2+R_),(xn-a,yW,ZL2+a),(xn-R_,yW,ZL2),(xn-a,yW,ZL2-a),(xn-1*r,yW+2*r,ZL2-R_-2.4*r)],11)
    D.mid5=[(xn+4,YS2-30,ZL-6*r),(xn+.2*L,YS2-16,ZL-6*r),(xn+.3*L,YS2-.5*r,ZL-5.6*r)];D.lg5=zm2(legs(xn,YS2,H1))
    D.A=zm2(pull_up(xn,YS2,H1,VA))[:-1]+flipr(rg(D.xA,D.hy5,D.hz,.18*L,.2*L),D.hz)+zm2(pull_dn(xn,YS2,H1,VA))[1:]
    xT,yT=g.xT,g.yT;D.N5=[(xT-G,yT-1.5*r,ZL)]+rg(D.xN5,D.hy5,D.hz)+[(xT+G+4,yT-1.5*r,ZL)]
    D.pre5=lambda N,A:g.F+g.Nin+N+g.Nout+D.Wb+D.mid5+D.lg5+A;return D
def yoT(t0,hy,hz,zb):
    h=ohook((t0,hy,hz),(1,0,0),gl=318);Y=yoN(h);return h,[(t0+62,hy+48,hz-3.8*r)]+Y+[(t0+4,hy-34,hz-6*r),(t0-10,hy-84,zb),(t0-18,hy-160,zb),(t0-22,hy-240,zb),(t0-24,hy-330,zb)],Y
def mixp(T,B,f):
    mix=lambda a,b:tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]));P,h,m=T;c,hB,mB=B;assert len(P)==len(c),(len(P),len(c))
    i=lambda a:next(j for j,p in enumerate(P) if tuple(p[:3])==tuple(a[:3]));keys=[a for a in m if a not in('n0','nx','w0')];R={a:i(m[a]) for a in keys};Pm=[mix(a,b)+tuple(a[3:]) for a,b in zip(P,c)];m=dict(m,**{a:Pm[j] for a,j in R.items()})
    g0,g1=318,(420 if B[2].get('ex') else 318);return Pm,ohook(tuple((1-f)*h.tip+f*hB.tip),(1,0,0),gl=(1-f)*g0+f*g1),m
def g4(k,g):
    D=B5(g);hy,hz,zb,xL,xW,xN,xn=D.hy,D.hz,D.zb,D.xL,D.xW,D.xN,g.xn;hy5=D.hy5;m=dict(n0=g.Nin[2],nx=g.Nout[0],w0=g.Nout[-1])
    if k==3:c,h,m=mq.frame(3,g);return c,h,m
    if k in(4,5):
        tt=xW+14;h=ohook((tt,hy,hz),(1,0,0),gl=318);xT,yT=g.xT,g.yT;N=[(xT-G,yT-1.5*r,ZL)]+rg(xN+44,hy,hz)+[(xT+G+4,yT-1.5*r,ZL)];W=wpath(hy,hz,xW)+wtail(hy,hz,xW,xn,YS2)
        lp=BGN(h,True) if k==4 else shaft(tt+44,hy,hz)
        PU=[(xn+.2*L,YS2-20,hz-60),(xL-46,hy+40,hz-26),(xL-30,hy+13,hz-8),(xL,hy+7,hz),(xW,hy+7,hz)];PD=[(xW,hy-7,hz),(xL,hy-7,hz),(xL-28,hy-10,hz-10),(xL-44,hy-24,hz-28)]
        T=ffar(xL,hy,zb);Lp=rg(xL,hy,hz,.18*L,.2*L);P=g.F+g.Nin+N+g.Nout+W+D.up+Lp+D.dn+PU+lp+PD+T;m.update(fp=T[2],w1=W[10],l0=D.up[0],l1=D.dn[-1],e=PD[-1])
        if k==4:return P,h,m
        return mixp((P,h,m),g4(6,g),.55)
    tx=D.tx;P=D.pre5(D.N5,D.A);m.update(w1=D.Wb[-1],l0=D.lg5[0],l1=D.lg5[-1],e=D.A[-1])
    if k==6:h=ohook((tx,hy5,hz),(1,0,0),gl=318);T=[(tx+74,hy5+16,zb+r),(tx+58,hy5-44,zb),(tx+42,hy5-110,zb),(tx+30,hy5-180,zb),(tx+22,hy5-260,zb),(tx+18,hy5-340,zb)];m['fp']=T[2];return P+T,h,m
    h,T,Y=yoT(tx,hy5,hz,zb);m.update(fp=T[-4],yo=Y[3],l1=D.A[-1]);return P+T,h,m
def g5(k,g):
    D=B5(g);hy,hz,zb,xn=D.hy5,D.hz,D.zb,g.xn;xA,xN=D.xA,D.xN5;m=dict(n0=g.Nin[2],nx=g.Nout[0],w0=g.Nout[-1],w1=D.Wb[-1],l0=D.lg5[0],l1=D.A[-1],e=D.A[-1])
    if k in(1,2):
        h,T,Y=yoT(D.tx if k==1 else xA-60,hy,hz,zb);m.update(fp=T[-4],yo=Y[3]);return D.pre5(D.N5,D.A)+T,h,m
    if k==6:
        yt,ZL2,H1=D.yt,D.ZL2,D.H1;VA=5*r;y2A=yt-2.3*r-VA;yV=y2A-1.2*r;y2=yV-2.3*r;gg=.6*G;xT,yT=g.xT,g.yT;h=ohook((xn-64,y2-52,ZL2),(1,0,0),gl=420)
        A=zm2(pull_up(xn,YS2,H1,VA))+[(xn-.6*G,y2A-1.3*r,ZL2-.6*r),(xn,y2A-1.8*r,ZL2-.9*r),(xn+.6*G,y2A-1.3*r,ZL2-.6*r)]+zm2(pull_dn(xn,YS2,H1,VA));A=rs(A,16) if m.get('r') else A
        Bu=[(xn+1.2*r,y2A+3.4*r,ZL2-4.6*r),(xn-gg,y2A+1.6*r,ZL2-2.4*r),(xn-gg,y2A,ZL2+.3*r),(xn-gg,yV,ZL2),(xn-gg,y2,ZL2)];Bd=[(xn+gg,y2,ZL2),(xn+gg,yV,ZL2),(xn+gg,y2A,ZL2+.3*r),(xn+gg,y2A+1.6*r,ZL2-2.4*r),(xn+gg+4,y2A+1.2*r,ZL2-5*r)]
        V0=[(xT-G,yT-3*r,ZL+1*r),(xT-G+2,yV+1.6*r,ZL2+1.2*r)]+zm2(vhead(xn,yV))+[(xT+G+2,yV+1.8*r,ZL2-1.6*r),(xT+G,yT-3*r,ZL+.6*r)]
        fg=[(xn-34,y2A-16,zb+r)]+fingL(xn-20,y2A-40,zb-2*r)[1:];m.update(fp=fg[2],ex=Bd[-1],l1=A[-1],e=A[-1]);return g.F+g.Nin+V0+g.Nout+D.Wb+D.mid5+D.lg5+A+Bu+flipr(rg(xn,y2-52,ZL2,gg,gg),ZL2)+Bd+fg,h,m
    tt=xN+18;h=ohook((tt,hy,hz),(1,0,0),gl=318);lp=BGN(h,True) if k==3 else shaft(tt+64,hy,hz)
    BU=[(xA-44,hy+36,hz-26),(xA-28,hy+12,hz-8),(xA,hy+7,hz),(xN,hy+7,hz),(xN+12,hy+7,hz-3)];BD=[(xN+12,hy-7,hz+3),(xN,hy-7,hz),(xA,hy-7,hz),(xA-28,hy-10,hz-10),(xA-44,hy-24,hz-28)]
    A=D.A if k==3 else rs(D.A,14);m.update(l1=A[-1],e=A[-1]);T=ffar(xA,hy,zb);m['fp']=T[2];P=g.F+g.Nin+D.N5+g.Nout+D.Wb+D.mid5+D.lg5+A+BU+lp+BD+T
    return (P,h,m) if k==3 else mixp((P,h,m),g5(6,g),{4:.35,5:.7}[k])
if __name__=='__main__':
    g=setup('f');SRC=os.environ.get('SRC','../뒷면2');ref=np.load(SRC+'/te_ref_f.npy');g.sx0=float(np.load(SRC+'/te_sx0_f.npy'));g.e=0;mq.WARM_=np.load(SRC+'/te_q_f_out8.npy');wh=sys.argv[1]
    for k in map(int,sys.argv[2:]):
        SCN.ZM,SCN.OX,SCN.OY=HD.CAMF if wh=='4' else CAM5;c,h,m=(g4 if wh=='4' else g5)(k,g);m.setdefault('l_end',m.get('e',m['l1']));nm='m_g%s_%d'%(wh,k);mq.QN='q_%s.npy'%nm
        if 'e' in m and 'ex' not in m and 'yo' not in m and k!=6:m['l_sh']=m['e']
        Q,i=solve4(k,c,h,m,g,ref);draw(Q,h,col4(i,3),i,nm,g)
        if wh=='4' and k==7:SCN.ZM,SCN.OX,SCN.OY=(1.55,-74,132);draw(Q,h,col4(i,3),i,'g_5',g)
