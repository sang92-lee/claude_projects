# 긴뜨기 새 판. 감는 방향은 끝까지 바늘 뒤->위->앞->밑
# w 1..6 : m_tfw (1 tf1w1, 3 tf1w2, 6 = tf2) / i 1..9 : m_tf2 (1 tf2, 5 tf2x, 9 tf2a) / o 1..9 : m_tf3 (1 tf2b, 9 tf3)
import os,sys;os.environ['KIND']='f';os.environ['KB']='1'
import tf,te,tx
from tf import *
from wr import *
from tx import loopT,crossX,markx,small
Q=21.5
def geo(g):
    G2=G_();xn=g.xn;G2.hy=g.yT-50;G2.hz=ZL+2.1*r+4-r;G2.tx=xn-.04*L-128;G2.xL=xn-.04*L-SHL;G2.xW=G2.xL+40;G2.xN=G2.xW+34;G2.zb=ZL-2.1*r-7*r;return G2
def rgN(g,D,hy=None):
    h=D.hy if hy is None else hy;x=D.xN;hz=D.hz;xT,yT=g.xT,g.yT
    return [(xT-G,yT-1.5*r,ZL),(x-6,h+Q+14,hz+Q*.9),(x-5,h+2,hz+Q),(x,h-Q*.72,hz+Q*.72),(x+1,h-Q,hz),(x+2,h-Q*.72,hz-Q*.72),(x+7,h+2,hz-Q),(x+8,h+Q+14,hz-Q*.9),(xT+G+4,yT-1.5*r,ZL)]
def wr3(h,u):
    """감은 실 + 그 뒤로 실타래로 가는 실: 오른쪽(뒤)으로 올라가 위 -> 앞(왼쪽) -> 밑 -> 뒤 -> 바늘 너머 왼쪽 위로"""
    q=h.R+r+.5;return [tuple(h.W(p)) for p in [(u+13,q*.72,-q*.95),(u+9,2,-q),(u+7,-q*.72,-q*.72),(u+5,-q,0),(u+3,-q*.72,q*.72),(u,0,q),(u-5,q*.72,q*.72),(u-9,q+1,0),(u-13,q*.75,-q*.85),(u-17,-q*.1,-q*1.1),(u-21,-q*.98,-q*.55)]]
FAR=lambda D:[(D.xW-62,D.hy-66,D.zb),(D.xW-84,D.hy-120,D.zb),(D.xW-100,D.hy-190,D.zb),(D.xW-112,D.hy-270,D.zb),(D.xW-120,D.hy-350,D.zb)]
def fw(k,g):
    D=geo(g);hy,hz,x=D.hy,D.hz,D.xW;h=ohook((D.tx,hy,hz),(1,0,0),gl=318);hd=g.F+g.Nin+rgN(g,D)+g.Nout;zb=D.zb;q=Q
    A=[(x+14,hy+q+6,hz-q-4),(x+9,hy+2,hz-q)]
    if k==1:T=[(g.xT+4,g.yT-6,zb+14),(x-14,hy+4,zb+4)]+FAR(D)
    elif k==2:T=A+[(x+4,hy-38,hz-q-2),(x-4,hy-84,hz-q-2),(x-14,hy-140,hz-20),(x-24,hy-200,hz-20),(x-34,hy-270,hz-20),(x-42,hy-350,hz-20)]
    elif k==3:T=A+[(x+7,hy-.72*q,hz-.72*q),(x+5,hy-q,hz),(x+1,hy-.72*q,hz+.8*q),(x-6,hy-5,hz+q+4),(x-28,hy+8,hz+q+16),(x-64,hy+4,hz+46),(x-108,hy-18,hz+56),(x-156,hy-62,hz+60),(x-204,hy-124,hz+60),(x-250,hy-200,hz+60),(x-290,hy-290,hz+60)]
    elif k==4:T=wpath(hy,hz,x)[:6]+[(x-10,hy+q*.9,hz+q*1.0),(x-32,hy+q+16,hz+q+6),(x-70,hy+q+24,hz+36),(x-116,hy+q+18,hz+40),(x-170,hy+q-6,hz+40),(x-226,hy+q-50,hz+40),(x-280,hy+q-110,hz+40),(x-330,hy+q-180,hz+40)]
    elif k==5:T=wpath(hy,hz,x)[:8]+[(x-20,hy+q+7,hz-14),(x-52,hy+q+12,hz-30),(x-96,hy+q+8,zb+20),(x-140,hy+q-14,zb+10),(x-180,hy+q-60,zb),(x-210,hy+q-130,zb),(x-232,hy+q-210,zb),(x-250,hy+q-300,zb)]
    else:T=[tuple(p) for p in wr3(h,x-D.tx)]+FAR(D)
    return hd+T,h,dict(fp=T[-4 if k==1 else -4],n0=g.Nin[2],nx=g.Nout[0],w0=g.Nout[-1],yo=(T[1] if k==1 else T[0]))
TH={2:34.,3:66.,4:95.,5:119.}
#       깊이, 방향, N 자리, W 자리(구멍에서)
IN3={6:(8,.8,112,76),7:(50,.88,105,69),8:(90,.95,99,63),9:(130,1.,97,61)}
def SD(g,t):
    x,y=g.xT,g.yT;return [(x+34,y+20,ZL+6),(x+36,y+44,ZL+30)][:2 if t>.9 else 1 if t>.5 else 0]
def LV(g,t):   # 실타래 쪽: 기둥 앞을 왼쪽으로 지나 판 위로 넘어간다
    x,y=g.xT,g.yT;return [(x-46,y+44,ZL+50),(x-64,y+22,ZL+20),(x-82,y+0,ZL-12)] if t>.9 else []
def slN(g,a,f,uN,uW,sp):
    h,d=pose(a,f,g);w=wr3(h,a+uW);return h,loopT(g,h,a+uN,.5+.5*f,sp)+g.Nout+SD(g,1)+w,np.array(w[-1])
def FG(g,top):
    x,y=g.xT,g.yT;a=[(x-92,y-16,ZL-8*r),(x-116,y-74,ZL-12*r),(x-132,y-150,ZL-13*r),(x-144,y-240,ZL-13*r),(x-152,y-330,ZL-13*r),(x-158,y-420,ZL-13*r)];return a
def fi(k,g):
    if k==1:return fw(6,g)
    if k<=5:
        D=geo(g);th=TH[k];t=th/119.;c0=np.array([D.xN+1,g.yT,ZL]);R0=50.;R=R0+46*t;a=np.radians(th);z0=D.hz-ZL
        Lp=np.array([(1-t)*D.xN+t*(g.xT+8),g.yT-R*np.cos(a),ZL+(1-t)*z0+R*np.sin(a)]);d=nrm((1-t**1.2)*np.array([1.,0,0])+t**1.2*np.array([.80,.13,.42]));u=(1-t)*(D.xN-D.tx)+t*106;h=ohook(Lp-u*d,d,gl=(1-t)*318+t*330)
        N=loopT(g,h,u,t,t);w=wr3(h,u-34-3*t);T=[tuple((1-t)*np.array(p)+t*np.array(q)) for p,q in zip(FAR(D)+[(D.xW-126,D.hy-430,D.zb)],FG(g,None))]
        P=g.F+g.Nin+N+g.Nout+SD(g,t)+w+LV(g,t)+T;return P,h,dict(fp=T[2],n0=g.Nin[2],nx=g.Nout[0],w0=g.Nout[-1],yo=w[-1])
    a,f,uN,uW=IN3[k];h,M,top=slN(g,a,f,uN,uW,{6:.8,7:.5,8:.25,9:0.}[k]);T=LV(g,1)+FG(g,top);return g.F+g.Nin+M+T,h,dict(fp=T[5],n0=g.Nin[2],nx=g.Nout[0],w0=g.Nout[-1],yo=M[-1])
OU3={2:(84,.9,100,64),3:(40,.65,108,73),4:(-30,.35,126,91)}
def fo(k,g):
    xT,yT,xn=g.xT,g.yT,g.xn;D=geo(g);TA=tailA(g);H=3*r;lg=zm2(legs(xn,YS2,H));up,dn=lg[:5],lg[12:];m=dict(n0=g.Nin[2],nx=g.Nout[0],w0=g.Nout[-1])
    ov=lambda top:LV(g,1)[:2]+[(xT-62,Y2-34,ZL-22)]
    if k in(1,2):
        a,f,uN,uW=IN3[9] if k==1 else OU3[2];h,M,top=slN(g,a,f,uN,uW,0.);t=np.array(h.W((33,-7,0)));Y=yoN(h)
        P=g.F+g.Nin+M+ov(top)+[tuple(t+np.array([40,10,-24]))]+Y+[tuple(np.array(Y[-1])+np.array([-16,-14,-10]))]+(TA if k==1 else TA[1:]);m.update(fp=P[-4],yo=Y[3],w1=M[-1]);return P,h,m
    TB=[(xn+.06*L,YS2-30,D.zb+r),(D.tx+104,D.hy+32,D.zb-r),(D.tx+74,D.hy-24,D.zb-2*r),(D.tx+48,D.hy-64,D.zb),(D.tx+32,D.hy-146,D.zb),(D.tx+24,D.hy-236,D.zb),(D.tx+20,D.hy-316,D.zb)]
    v={3:.15,4:.3,5:.42,6:.55,7:.7,8:.88,9:1.,10:1.}[k];A7=rs([(xn-10,YS2-20,D.zb+r),(xn-40,YS2-60,D.zb)]+TA[1:],7);T7=[tuple((1-v)*np.array(p)+v*np.array(q_)) for p,q_ in zip(A7,TB)];m['fp']=T7[3]
    if k in(3,4):
        a,f,uN,uW=OU3[k];h,M,top=slN(g,a,f,uN,uW,{3:.2,4:.5}[k]);B=g.F+g.Nin+M+ov(top)+[(xn+4,YS2-8,ZL-5.6*r)];m['w1']=M[-1]
    elif k in(5,6,7):
        t={5:.8,6:.38,7:0.}[k]
        if t:
            d=nrm([1.,-.10*t,.95*t]);x0=D.xL-(24 if k==5 else 28);hy=D.hy+66*t;hz=D.hz+20*t;h=ohook((x0,hy,hz),d,gl=322);s=lambda x:float((x-x0)/d[0])
            N=loopT(g,h,s(D.xN+4*t),.45,.4*t+.1);w=wr3(h,s(D.xW+4*t));B=g.F+g.Nin+N+g.Nout+w[:-2]+([(xn+16,YS2-34,ZL-6.5*r)]+wtail(0,D.hz,D.xW,xn,YS2)[3:] if k==5 else [(D.xW-10,hy+36,ZL-14)]+wtail(D.hy,D.hz,D.xW,xn,YS2)[2:])
        else:hy=D.hy+4;h=ohook((D.xL-34,hy,D.hz),(1,0,0),gl=318);B=g.F+g.Nin+rgN(g,D,hy)+g.Nout+wpath(hy,D.hz,D.xW)+wtail(hy,D.hz,D.xW,xn,YS2)
        m['w1']=w[-3] if t else wtail(hy,D.hz,D.xW,xn,YS2)[1]
    else:
        t0={8:D.xL-52,9:D.xL-92,10:D.tx}[k];h=ohook((t0,D.hy,D.hz),(1,0,0),gl=318);B=g.F+g.Nin+rgN(g,D)+g.Nout+wpath(D.hy,D.hz,D.xW)+wtail(D.hy,D.hz,D.xW,xn,YS2);m['w1']=wtail(D.hy,D.hz,D.xW,xn,YS2)[1]
    if k>8:lp=ring(h,D.xL-h.tip[0],D.xL-.18*L-h.tip[0],D.xL+.2*L-h.tip[0])
    elif k==8:lp=[tuple(h.W(p)) for p in [(40,30,20),(39,9,20),(37,-7,18),(36,-13,0),(38,-7,-18),(42,9,-20),(44,30,-20)]]
    else:lp=BGp(h)
    if k==4:lp=[tuple(h.W((-14,10,13))),tuple(h.W((2,17,20)))]+lp+[tuple(h.W((2,2,-21))),tuple(h.W((-14,3,-12)))]
    if k==5:u2,d2=up[:3],dn[2:]
    elif k==6:u2,d2=up[:4],dn[1:]
    elif k>5:u2,d2=up,dn
    else:u2=up[:1 if k==3 else 2];d2=dn[-1 if k==3 else -2:]
    return B+u2+lp+d2+T7,h,m
PRE={'w':'m_tfw','i':'m_tf2','o':'m_tf3'}
if __name__=='__main__':
    SCN.ZM,SCN.OX,SCN.OY=HD.CAMF;g=setup('f');SRC=os.environ.get('SRC','../뒷면2');ref=np.load(SRC+'/te_ref_f.npy');g.sx0=float(np.load(SRC+'/te_sx0_f.npy'));g.e=0;what=sys.argv[1]
    for k in map(int,sys.argv[2:]):
        nm='%s_%d'%(PRE[what],k);qf='q_%s.npy'%nm;c,h,m=dict(w=fw,i=fi,o=fo)[what](k,g)
        wm=np.load(SRC+'/te_q_f_%s.npy'%('ins7' if (what=='i' and k>5) or (what=='o' and k<3) else 'out8' if what=='o' else 'ins1'));
        Q_s,info=solve(c,h,m,g,ref,wm if (what!='w' and not(what=='i' and k<6)) else None,qf);np.save(qf,Q_s);dQ=info['dQ'];info['w0']=idx(info['P'],m['w0'])
        if 'w1' in m:info['w1']=idx(info['P'],m['w1'])
        else:
            LW=175. if what=='w' else None
            info['w1']=int(np.searchsorted(dQ,dQ[info['w0']]+LW)) if LW and k<6 else idx(info['P'],m['yo'] if what=='i' and k>1 else wr3(h,geo(g).xW-geo(g).tx)[-1])
        if what=='w' and k<3:del info['w0'],info['w1']
        cf=colw(info);draw(Q_s,h,cf,info,nm,g);print(nm,'N %.0f W %.0f'%(dQ[info['inx']]-dQ[info['in0']],dQ[info['w1']]-dQ[info['w0']] if 'w0' in info else 0),flush=True)
        if what=='i' and k>1:
            X=crossX(Q_s,info);print(k,'겹침',[(np.round(x[0]).tolist(),x[3]) for x in X]);X=[x for x in X if x[3][0]=='오']
            if X:
                X=X[-1];pickle.dump(X,open(nm+'_x.pkl','wb'))
                if k>4:small(nm+'_raw.png',X[0],nm+'x_raw.png')
                if k==5:
                    tx.shutil.copy(nm+'_raw.png','tf2x_raw.png');tx.colf=lambda i:cf;tx.LC,tx.LR,tx.LZ=(1152,142),134,1.5;tx.ARR=[(478,292),(470,400),(580,480),(712,494)];markx(Q_s,h,info,X,fw(6,g)[1],'tf2x')
