# 뒤집은 뒤 첫 코에 '넣기'와 '뒤에서 실 걸어 꺼내 들어 올리기' (KIND=e 짧은뜨기, f 긴뜨기·한길긴뜨기). 판은 e_2를 푼 모양으로 굳히고 바늘과 노란 실만 움직인다
# ins 1..7: 뒤집은 뒤 -> te2a / out 1..8: te2b -> te3
import os;os.environ['KB']='1'
import sys,math,pickle,numpy as np
from PIL import Image
from scipy import ndimage as ndi
import e as E
from e import *
import hd as HD
from sc import ring,nrm,QT
from r3d import hexc
from wr import yoN
S_=int(os.environ.get('S','6'));KIND=os.environ.get('KIND','e')
class G_:pass
def setup(kind):
    g=G_();F,xm=fabric();xp=xm[-1];g.xp=xp;f=lambda p:(2*xp-p[0],p[1],2*ZL-p[2])
    if kind=='e':
        T,xT=tch(xp);F2=flip(F+T,xp);xT=2*xp-xT;yT=YTc
        g.Nin=[(xT-.5*r,Y2-.5*r,ZL+4.6*r),(xT,YTc+2.6*r,ZL+2.9*r),(xT-G,YTc+.8*r,ZL+.6*r)]
    else:
        C,cx,cy=HD.chains(xp,2);F2=flip(F+C,xp);xT=2*xp-cx[-1];yT=cy[-1];g.Nin=HD.enter(xT,yT,yT+HD.DH-.5*r,s=1)[:3]
    g.F=F2;g.xT=xT;g.yT=yT;g.xn=xp-.25*L;g.H=np.array([g.xn-8,YS2+.62*w,ZL]);g.tv=[f((xm[-2]-G,Y2-1.4*r,ZL+.7*r)),f((xm[-2]+G,Y2-1.4*r,ZL-.7*r))];g.t0=f((xp-G,Y2,ZL));g.t1=F2[-1];g.kind=kind
    g.nF0=len(F2)
    if os.environ.get('BASE'):b=pickle.load(open(os.environ['BASE'],'rb'));g.F=b['F'];g.tv=b['tv'];g.t0=b['t0'];g.t1=g.F[-1]
    g.Nout=[(xT+G,yT+.8*r,ZL-.6*r),(xT+G+3,yT+2.2*r,ZL-3.2*r),(xT+G,yT+1*r,ZL-5.5*r)]
    return g
D0=nrm([.50,-.45,.74]);D1=nrm([.30,.18,.93])
#          들어간 깊이, 방향(0 위에서 1 뒤로 들려 나옴), 고리가 걸린 자리(구멍에서)
INS={3:(-58,0.,128),4:(12,.25,84),5:(52,.55,76),6:(90,.82,70),7:(130,1.,66)}
def pose(a,f,g):
    d=nrm((1-f)*D0+f*D1);return ohook(g.H-a*d,d,gl=330),d
def loopN(g,h,u,low):
    """바늘에 걸려 있는 고리. low: 바늘대가 사슬 앞 아래로 내려온 정도(고리 다리가 사슬 앞으로 넘어온다)"""
    xT,yT=g.xT,g.yT
    if low<=0:return [(xT-G,yT-1.5*r,ZL)]+ring(h,u,u-G,u+G)+[(xT+G,yT-1.5*r,ZL)]
    R=ring(h,u,u-6,u+8,toward=(xT,yT-1.2*r,ZL+2.2*r));z=ZL+low*2.6*r
    return [(xT-G,yT-1.6*r,ZL+.5*r+low*r),(xT-G+2,yT-1.9*r*1.1,z)]+R+[(xT+G+4,yT-1.9*r*1.1,z),(xT+G,yT-1.6*r,ZL+.5*r+low*r)]
def fgT(g):return [(g.xT-34,g.yT-16,ZL-10*r),(g.xT-70,g.yT-70,ZL-13*r),(g.xT-100,g.yT-150,ZL-13*r),(g.xT-120,g.yT-240,ZL-13*r),(g.xT-130,g.yT-330,ZL-13*r),(g.xT-134,g.yT-420,ZL-13*r)]
def ins(k,g):
    if k==1:
        P,h,mk=state(2);return P,h,dict(fp=mk['fp'],n0=mk['n0'],nx=g.Nout[0])
    if k==2:
        f=.6;t1=np.array([g.xT-64,g.yT-52,ZL]);h3,d3=pose(*INS[3][:2],g);d=nrm((1-f)*np.array([1.,0,0])+f*d3);t=(1-f)*t1+f*(g.H-INS[3][0]*d3)+np.array([-6,-10,26]);h=ohook(t,d,gl=(1-f)*420+f*330);u=(1-f)*64+f*76;low=.35
    else:
        a,f,uL=INS[k];h,d=pose(a,f,g);u=a+uL;low=.5+.5*f
    fg=fgT(g);return g.F+g.Nin+loopN(g,h,u,low)+g.Nout+fg,h,dict(fp=fg[2],n0=g.Nin[2],nx=g.Nout[0])
def rs(P,n):
    A=np.array([p[:3] for p in P],float);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(A,axis=0),axis=1))];return [tuple(np.array([np.interp(t,d,A[:,q]) for q in range(3)])) for t in np.linspace(0,d[-1],n)]
def tailA(g):
    h,d=pose(INS[7][0],INS[7][1],g);t=np.array(h.W((33,-7,0)));return [tuple(t+np.array(q)) for q in ([-22,-62,-22],[-40,-140,-26],[-50,-230,-26],[-54,-330,-26],[-56,-420,-26])]
#      들어간 깊이, 방향, 고리 자리
OUT={2:(78,.85,72),3:(36,.6,78),4:(-36,.3,104)}
def BGp(h):
    q=QT;return [tuple(h.W(p)) for p in [(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1)]]
def out(k,g):
    xT,yT=g.xT,g.yT;TA=tailA(g);xn=g.xn
    if k in(1,2):   # te2b: 판 뒤에서 홈에 실이 물렸다 / 물고 되돌아 나오기 시작
        a,f,uL=INS[7] if k==1 else OUT[2];h,d=pose(a,f,g);t=np.array(h.W((33,-7,0)));Y=yoN(h)
        P=g.F+g.Nin+loopN(g,h,a+uL,.5+.5*f)+g.Nout+[tuple(t+np.array([40,10,-24]))]+Y+[tuple(np.array(Y[-1])+np.array([-16,-14,-10]))]+(TA if k==1 else TA[1:]);return P,h,dict(fp=P[-4],n0=g.Nin[2],nx=g.Nout[0],yo=Y[3])
    lg=zm2(legs(xn,YS2));up,dn=lg[:4],lg[13:]
    hy=yT+(YS2-73.4-YTc);hz=ZL+2.1*r+4-r;xL_=xn-.04*L;tx=xL_-128;zb=ZL-2.1*r-7*r
    if g.kind!='e':hy=yT-50
    TB=[(xn+.06*L,YS2-30,zb+r),(tx+104,hy+32,zb-r),(tx+74,hy-24,zb-2*r),(tx+48,hy-64,zb),(tx+32,hy-146,zb),(tx+24,hy-236,zb),(tx+20,hy-316,zb)]
    v={3:.15,4:.35,5:.6,6:.85,7:1.,8:1.}[k];A7=rs([(xn-10,YS2-20,zb+r),(xn-40,YS2-60,zb)]+TA[1:],7);T7=[tuple((1-v)*np.array(p)+v*np.array(q)) for p,q in zip(A7,TB)]
    if k in(3,4):
        a,f,uL=OUT[k];h,d=pose(a,f,g);N=loopN(g,h,a+uL,.5+.5*f)
    elif k==5:
        d=nrm([.85,-.12,.40]);t0=np.array([xn-2,YS2-46,ZL+2.1*r+14.]);h=ohook(t0-34*d,d,gl=325);u=float((np.array([xT+12,0,0])-np.array([h.tip[0],0,0]))[0]/d[0]);N=loopN(g,h,u,.35)
    else:
        t0={6:xL_-34,7:xL_-84,8:tx}[k];h=ohook((t0,hy,hz),(1,0,0),gl=318);x=xT+14;N=[(xT-G,yT-1.5*r,ZL)]+ring(h,x-t0,x-t0-6,x-t0+8)+[(xT+G+4,yT-1.5*r,ZL)]
    if k>6:lp=ring(h,xL_-h.tip[0],xL_-.18*L-h.tip[0],xL_+.2*L-h.tip[0])
    else:lp=BGp(h)
    if k==4:lp=[tuple(h.W((-14,10,13))),tuple(h.W((2,17,20)))]+lp+[tuple(h.W((2,2,-21))),tuple(h.W((-14,3,-12)))]
    u2=up if k>4 else up[:1 if k==3 else 2];d2=dn if k>4 else dn[-1 if k==3 else -2:]
    P=g.F+g.Nin+N+g.Nout+[(xT-2,Y2+.6*r,ZL-5.6*r)]+u2+lp+d2+T7
    return P,h,dict(fp=T7[3],n0=g.Nin[2],nx=g.Nout[0])
def solve(ctrl,h,m,g,ref=None,warm=None,qf=None):
    P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p);iT0,iT1=I(g.t0),I(g.t1);iF=I(m['fp']);v0,v1=sorted((I(g.tv[0]),I(g.tv[1])));gw=np.ones(N);gw[:iT1+8]=SCN.SQ
    sh=[(I(m['yo']) if 'yo' in m else iF-60,iF-30,.5)]
    if ref is not None:
        # 판과 기둥 사슬은 e_2에서 푼 모양 그대로. 바늘이 지나는 두 가닥만 살짝 밀려 올라간다
        j=iT1-2;P[:j]=ref[:j];pin[:j]=True;pin[v0+3:v1-3]=False;pin[:j]&=np.linalg.norm(P[:j]-g.H,axis=1)>44      # 구멍 둘레의 실은 바늘에 밀려 비켜난다
    if warm is not None:P[:j]=np.where(pin[:j,None],P[:j],warm[:j])      # 구멍 둘레 실은 바로 앞(뒤) 장면의 모양에서 이어 푼다 -> 바늘 위아래가 뒤바뀌지 않는다
    if qf and os.environ.get('REUSE') and os.path.exists(qf):Q=np.load(qf);assert len(Q)==N,(qf,len(Q),N)
    else:Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    return Q,dict(P=P,dQ=dQ,iT0=iT0,iT1=iT1,v0=v0,v1=v1,in0=I(m['n0']),inx=I(m['nx']))
def colf(info,mark=None):
    dQ=info['dQ'];sT1=dQ[info['in0']];sv0,sv1=dQ[info['v0']],dQ[info['v1']];st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-sT1)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t;t=st(s,sT1,dQ[info.get('w0',info['inx'])]);c=c*(1-t)+LOOPC*t;t=st(s,sv0,sv1);c=c*(1-t)+DARK*t
        if mark is not None:t=st(s,mark-7,mark+7);c=c*(1-t)+hexc('#C2366B')*t
        return c
    return cf
GHOST=.34;LOOPC=hexc('#D4792A')
WARM={('ins',6):('ins',7),('ins',5):('ins',6),('ins',4):('ins',5),('out',1):('ins',7),('out',2):('out',1),('out',3):('out',2),('out',4):('out',3)}
def draw(Q,h,cf,info,name,g,m0=None):
    """본 그림 + 판 뒤로 가려진 바늘·노란 실을 흐리게 비쳐 보이게"""
    zm=SCN.ZM;sx=info['dQ'][info['inx']];ph=lambda s:np.where(s/zm>sx-1,(g.sx0-sx+g.e)*zm,0)      # 새 실의 꼬임 무늬는 실에 붙어 함께 움직인다
    im,d=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h),lw_in=1.15,phase=ph)
    dQ=info['dQ'];per=1.9*r;s0=math.ceil(dQ[info['inx']]/per)*per;i0=int(np.searchsorted(dQ,s0));A=Q[i0-1]+(Q[i0]-Q[i0-1])*((s0-dQ[i0-1])/(dQ[i0]-dQ[i0-1]));Qs=np.vstack([A,Q[i0:]])
    _,e=render(700,500,S_,[(SCN.view(Qs),r*zm,lambda s:cf(s/zm+s0))],SCN.viewhook(h),lw_in=1.15,phase=lambda s:ph(s+s0*zm))
    fab=(d['ID']>=10)&(d['SS']/zm<dQ[info['iT0']])            # 가리는 것이 판(크림 실)일 때만
    m=fab&(e['ID']>0)&(e['Z']<d['Z']-2*S_);a=ndi.gaussian_filter(m.astype(np.float32),S_*.3)[...,None]*GHOST
    img=d['img']*(1-a)+e['img']*a;im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS);im.save(name+'_raw.png')
    pickle.dump(dict(Q=Q,tip=h.tip,H=g.H,dQ=dQ,info={a:b for a,b in info.items() if a!='P'}),open(name+'_info.pkl','wb'));print(name,'끝',flush=True)
def refof(g):
    fn='te_ref_%s.npy'%g.kind
    if os.path.exists(fn):return np.load(fn)
    c,h,m=ins(1,g);Q,i=solve(c,h,m,g);np.save(fn,Q);return Q
def mat(Q,info,p):   # 새 실의 재료 좌표(기둥 사슬에서 나온 곳부터 잰 길이)
    return float(info['dQ'][int(np.argmin(((Q-np.array(p[:3]))**2).sum(1)))]-info['dQ'][info['inx']])
if __name__=='__main__':
    SCN.ZM,SCN.OX,SCN.OY=E.CAM[2] if KIND=='e' else HD.CAMF
    g=setup(KIND);ref=refof(g);what=sys.argv[1];g.sx0=float(np.load('te_sx0_%s.npy'%KIND)) if os.path.exists('te_sx0_%s.npy'%KIND) else None
    pre={'e':'m_te','f':'m_tf','g':'m_tg'}[KIND]
    for k in [int(a) for a in sys.argv[2:]]:
        c,h,m=(ins if what=='ins' else out)(k,g);wf=WARM.get((what,k));wm=np.load('te_q_%s_%s%d.npy'%((KIND,)+wf)) if wf else None;qf='te_q_%s_%s%d.npy'%(KIND,what,k);Q,info=solve(c,h,m,g,ref,wm,qf);np.save(qf,Q);g.e=-24 if (what=='ins' or k==1) else 0
        if g.sx0 is None:g.sx0=info['dQ'][info['inx']];np.save('te_sx0_%s.npy'%KIND,g.sx0)
        if what=='out' and k==8:np.save('te_dot_%s.npy'%KIND,mat(Q,info,np.array([g.xn-.2*L,h.tip[1]+34,h.tip[2]+20])))
        nm='%s%d_%d'%(pre,2 if what=='ins' else 3,k);draw(Q,h,colf(info),info,nm,g)
        if what=='out' and os.path.exists('te_dot_%s.npy'%KIND):draw(Q,h,colf(info,info['dQ'][info['inx']]+float(np.load('te_dot_%s.npy'%KIND))-g.e),info,nm+'d',g)
