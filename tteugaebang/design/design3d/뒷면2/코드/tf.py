# 긴뜨기(=한길긴뜨기 앞부분) 들어간 모습. te.py의 틀을 쓰되 바늘에 원래 고리 N, 먼저 감은 실 W가 늘 걸려 있다.
# ins 1..7: f_2 -> tf2a / out 1..8: tf2b -> tf3
import os;os.environ.setdefault('KIND','f')
import te
from te import *
import r3d
from wr import *
#     깊이, 방향, N 자리, W 자리(구멍에서)
IN={3:(-34,0.,134,100),4:(10,.25,122,88),5:(50,.55,108,74),6:(90,.82,98,62),7:(130,1.,90,52)}
OU={2:(80,.85,92,56),3:(38,.6,106,70),4:(-34,.3,130,96)}
SHL=34.
def wrap(h,u,A):
    """바늘 뒤로 올라가 위를 넘어 앞으로 내려오고 바늘 밑에서 뒤로 돈다. A는 옛 틀과의 자리만 맞춘 값(쓰지 않음)"""
    q=h.R+r+.5;return [tuple(h.W(p)) for p in [(u+13,q*.72,-q*.95),(u+9,2,-q),(u+7,-q*.72,-q*.72),(u+5,-q,0),(u+3,-q*.72,q*.72),(u,0,q),(u-5,q*.72,q*.72),(u-8,q+1,0),(u-11,q*.9,-q*.9)]]
def AP(g):return (g.xT-RHO-17,g.yT+24,ZL+20)
def slant(g,k,T,what):
    a,f,uN,uW=T;h,d=pose(a,f,g);A=AP(g)
    w=wrap(h,a+uW,A);top=np.array(w[-1])
    return h,d,loopN(g,h,a+uN,.5+.5*f)+g.Nout+w,top
def over(g,top):return [tuple(top+np.array([-10,-16,-20])),(g.xn-16,min(top[1]-26,Y2-38),ZL-6)]
def ins_(k,g):
    if k==1:
        P,h,mk=HD.state('h',2);P=g.F+P[g.nF0:];return P,h,dict(fp=mk['fp'],n0=mk['n0'],nx=g.Nout[0])
    fg=[(g.xT-84,g.yT-20,ZL-9*r),(g.xT-104,g.yT-86,ZL-12*r),(g.xT-118,g.yT-160,ZL-13*r),(g.xT-128,g.yT-250,ZL-13*r),(g.xT-134,g.yT-340,ZL-13*r),(g.xT-138,g.yT-420,ZL-13*r)]
    if k==2:
        f=.5;h3,d3=pose(*IN[3][:2],g);d=nrm((1-f)*np.array([1.,0,0])+f*d3);c=np.array([g.xT+10,g.yT-14,ZL+62]);uN=150;h=ohook(c-uN*d,d,gl=324);uW=uN-34;q=h.R+r+.5
        w=wrap(h,uW,(g.xT-RHO-10,g.yT+16,ZL+14));top=np.array(w[-1])
        P=g.F+g.Nin+loopN(g,h,uN,.6)+g.Nout+w+[tuple(top+np.array([-20,-16,-24]))]+[tuple(np.array(p)+np.array([0,-46,0])) for p in fg]
        return P,h,dict(fp=P[-4],n0=g.Nin[2],nx=g.Nout[0])
    h,d,M,top=slant(g,k,IN[k],'ins');P=g.F+g.Nin+M+over(g,top)[:1]+fg
    return P,h,dict(fp=fg[2],n0=g.Nin[2],nx=g.Nout[0])
def out_(k,g):
    xT,yT,xn=g.xT,g.yT,g.xn;TA=tailA(g);nx=g.Nout[0];n0=g.Nin[2]
    if k in(1,2):
        h,d,M,top=slant(g,k,IN[7] if k==1 else OU[2],'out');t=np.array(h.W((33,-7,0)));Y=yo3(h)
        P=g.F+g.Nin+M+over(g,top)+[tuple(t+np.array([44,16,-26]))]+Y+(TA if k==1 else [tuple(t+np.array([-12,-34,-24]))]+TA[1:]);return P,h,dict(fp=P[-4],n0=n0,nx=nx,yo=Y[3])
    H=3*r;lg=zm2(legs(xn,YS2,H));up,dn=lg[:5],lg[12:];hy=yT-50;hz=ZL+2.1*r+4-r;tx=xn-.04*L-128;xL_=xn-.04*L-SHL;xW=xL_+40;xN=xW+34;zb=ZL-2.1*r-7*r;q=13+r+.5
    TB=[(xn+.06*L,YS2-30,zb+r),(tx+104,hy+32,zb-r),(tx+74,hy-24,zb-2*r),(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)]
    v={3:.15,4:.35,5:.55,6:.8,7:1.,8:1.}[k];A7=rs([(xn-10,YS2-20,zb+r),(xn-40,YS2-60,zb)]+TA[1:],7);T7=[tuple((1-v)*np.array(p)+v*np.array(q_)) for p,q_ in zip(A7,TB)]
    dip=[(xn+.3*L,YS2-.5*r,ZL-5.6*r)]
    if k in(3,4,5):
        if k==5:
            d=nrm([.80,-.12,.50]);h=ohook(np.array([xn-2,YS2-46,ZL+2.1*r+24.])-34*d,d,gl=325);s=lambda x:float((x-h.tip[0])/d[0]);uN,uW=s(xT+27),s(xT-6);w=wrap(h,uW,AP(g));top=np.array(w[-1]);M=loopN(g,h,uN,.6)+g.Nout+w
        else:h,d,M,top=slant(g,k,OU[k],'out')
        B=g.F+g.Nin+M+(over(g,top) if k<5 else [tuple(top+np.array([-15,1,-12])),(xT-RHO-24,top[1]+12,ZL+4)])+[(xn+4,YS2-8,ZL-5.6*r)]
    else:
        t0={6:xL_-34,7:xL_-84,8:tx}[k];h=ohook((t0,hy+(8 if k==6 else 0),hz),(1,0,0),gl=318);uN,uW=xN-t0,xW-t0
        N=[(xT-G,yT-1.5*r,ZL)]+ring(h,uN,uN-6,uN+8)+[(xT+G+4,yT-1.5*r,ZL)] if k>5 else loopN(g,h,uN,.35)
        B=g.F+g.Nin+N+g.Nout+wpath(h.tip[1],hz,xW)+wtail(h.tip[1],hz,xW,xn,YS2)
    if k>6:lp=ring(h,xL_-h.tip[0],xL_-.18*L-h.tip[0],xL_+.2*L-h.tip[0])
    else:lp=BGp(h)
    if k==4:lp=[tuple(h.W((-14,10,13))),tuple(h.W((2,17,20)))]+lp+[tuple(h.W((2,2,-21))),tuple(h.W((-14,3,-12)))]
    if k==5:u2,d2=up[:4],dn[1:]
    elif k>5:u2,d2=up,dn
    else:u2=up[:1 if k==3 else 2];d2=dn[-1 if k==3 else -2:]
    P=B+u2+lp+d2+T7;return P,h,dict(fp=T7[3],n0=n0,nx=nx,**(dict(w0=g.Nout[-1],w1=wtail(h.tip[1],hz,xW,xn,YS2)[1]) if k>5 else {}))
def dotpos(Q,info,h):   # 새 고리의 오른쪽(실타래 쪽) 다리 위 한 점
    m=np.where((np.arange(len(Q))>info['inx'])&(np.abs(Q[:,1]-(YS2-42))<4)&(Q[:,2]>ZL)&(np.abs(Q[:,0]-YSX(Q))<60))[0];return float(info['dQ'][m[-1]]-info['dQ'][info['inx']])
def YSX(Q):return 180.
te.ins=ins_;te.out=out_
WC=hexc('#9C4A6E')
def colw(info,mark=None):
    # 먼저 감은 실 W만 자주색(m_f4와 같은 색). 한 줄의 실이므로 꼬임 무늬·굵기는 그대로 이어지고 색만 부드럽게 바뀐다
    b=colf(info,mark)
    if 'w0' not in info:return b
    a0,a1=info['dQ'][info['w0']],info['dQ'][info['w1']]
    def cf(s):
        t=(np.clip((s-a0)/8+.5,0,1)*np.clip((a1-s)/8+.5,0,1))[:,None]
        if mark is not None:t=t*(np.abs(s-mark)>7)[:,None]
        return b(s)*(1-t)+WC*t
    return cf
if __name__=='__main__':
    SCN.ZM,SCN.OX,SCN.OY=HD.CAMF;g=setup('f');ref=refof(g);what=sys.argv[1]
    for k in map(int,sys.argv[2:]):
        c,h,m=(ins_ if what=='ins' else out_)(k,g);wf=WARM.get((what,k));wm=np.load('te_q_f_%s%d.npy'%wf) if wf else None
        Q,info=solve(c,h,m,g,ref,wm,'te_q_f_%s%d.npy'%(what,k));info.update({a:idx(info['P'],m[a]) for a in('w0','w1') if a in m});np.save('te_q_f_%s%d.npy'%(what,k),Q);g.e={1:45,2:78,3:45,6:16}.get(k,0) if what=='out' else 45 if k==7 else 0;sx=info['dQ'][info['inx']];g.sx0=sx if not os.path.exists('te_sx0_f.npy') else float(np.load('te_sx0_f.npy'))
        if k==1 and what=='ins':np.save('te_sx0_f.npy',sx)
        if what=='out' and k==8:np.save('te_dot_f.npy',dotpos(Q,info,h))
        D=float(np.load('te_dot_f.npy')) if os.path.exists('te_dot_f.npy') else 0
        nm='m_tf%d_%d'%(2 if what=='ins' else 3,k)
        if what=='ins' or k in(1,8):draw(Q,h,colw(info),info,nm,g)
        if what=='out':draw(Q,h,colw(info,sx+float(np.load('te_dot_f.npy'))-g.e),info,nm+'d',g)
