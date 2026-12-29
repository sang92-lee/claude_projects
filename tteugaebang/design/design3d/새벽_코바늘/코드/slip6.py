# 빼뜨기(h): 사슬 6개를 동그랗게 말아 첫 사슬에 빼뜨기로 잇기
import sys,pickle,numpy as np
import scene as SCN
from scene import *
from row import chain_base
from sc import ohook,yo3,hk3,ring,nrm
from wr import yoN,BGN,fl_
hk3n=lambda h:fl_(hk3(h),h)
from r3d import relax,render,resample,hexc
from e import RHO
ORG=hexc('#D4792A');DARK=hexc('#CFAE74')
import os;TURN=float(os.environ.get('TURN','7.0'))
NC=6;KS=1.18;KV=.8;CIR=TURN*L*KS;RC=CIR/(2*np.pi);CX,CY=330.,372.;T0=np.radians(80);XE=X1+NC*L;HOLE_Y=yc-.46*w
def B(p):
    """곧은 사슬 좌표 -> 동그랗게 만 좌표. 사슬이 진행하면 위에서 왼쪽으로 돈다(위쪽 가닥이 바깥)"""
    th=T0+(p[0]-X1)*KS/RC;R=RC+(yc-p[1])*KV;return (CX+R*np.cos(th),CY-R*np.sin(th),p[2])+tuple(p[3:])
BL=lambda P:[B(p) for p in P]
Xm=lambda d:X1+TURN*L+1.44*L-d          # 첫 사슬의 구멍 자리(한 바퀴 돌아온 좌표, 좌우를 뒤집어 놓는다)
KZ=float(os.environ.get('KZ','-10'));KSH=float(os.environ.get('KSH','0'))      # 매듭을 고리 뒤쪽으로 / 사슬 반대쪽으로 옮긴 만큼
_kc=np.array([X1-14.,yc,0.]);_kb=np.array(B((_kc[0]-KSH,yc,0))[:3]);_e=1e-2;_th=T0+(_kc[0]-KSH-X1)*KS/RC;_ut=np.array([-np.sin(_th),-np.cos(_th),0]);_uo=np.array([np.cos(_th),-np.sin(_th),0])
def BK_(p):
    # 매듭은 휘거나 눌리지 않게 통째로 옮긴다(다른 그림과 같은 모양)
    d=np.array(p[:3])-_kc;q=_kb+d[0]*_ut-d[1]*_uo+np.array([0,0,d[2]+KZ]);return tuple(q)+tuple(p[3:])
def chain():
    A=tail_knot();F=first_loop(X1);nb=len(F)-9;R=[p for p in A if p[0]>X1-62]
    P=chain_base(NC)[len(A)+len(F):];k0=np.array(BK_(R[0])[:3]);dd=k0-np.array(BK_(R[2])[:3]);dd/=np.linalg.norm(dd)
    t1=k0+dd*16;TL=[tuple(t1+np.array([112,58,2*r]))+(1,),tuple(t1+np.array([62,26,0])),tuple(t1)]
    return TL+[BK_(p) for p in R]+BL(F[:7])+[BK_(p) for p in F[7:7+nb]]+BL(F[7+nb:])+BL(P)
LS=BL([(XE,yc-.34*w,-1.4*r),(XE-3,yc-.38*w,2.1*r),(XE+3,yc-w-1.6*r,2.5*r)])
LE=BL([(XE-23,yc-w-1.6*r,2.6*r),(XE-19,yc-.1*w,2.5*r),(XE-11,yc+.36*w,2.1*r),(XE-5,yc+.34*w,-1.4*r),(XE+8,yc+.2*w,-3.2*r)])
HU=BL([(Xm(.62*L),HOLE_Y,-1.6*r),(Xm(.56*L),yc-.56*w,1.6*r),(Xm(.52*L),yc-w-.4*r,3.3*r),(Xm(.50*L),yc-w-2.4*r,3.2*r)])
HD=BL([(Xm(.92*L),yc-w-2.4*r,3.2*r),(Xm(.93*L),yc-w-.4*r,3.3*r),(Xm(.95*L),yc-.56*w,1.6*r),(Xm(1.0*L),HOLE_Y,-1.6*r),(Xm(1.06*L),HOLE_Y+2,-4.6*r)])
BK=B((X1+(TURN+.05)*L,yc-.1*w,-5.0*r));ENT=B((Xm(.86*L),HOLE_Y,-4.8*r))
E=np.array(B((XE,yc-w,0)));PTH=np.array(B((Xm(.76*L),yc-.2*w,1.0*r)))
def fingf(ax,ay):return [(ax-30,ay-11,-7.5*r),(ax-60,ay-67,-9.5*r),(ax-86,ay-149,-10*r),(ax-102,ay-239,-10*r),(ax-110,ay-329,-10*r),(ax-114,ay-409,-10*r)]
def state(k):
    C=chain();mk=dict(n0=LS[0])
    if k==1:
        xr=E[0]+6;h=ohook((xr-148,E[1]-84,4.0),(1,0,0),gl=318)
        P=C+LS+ring(h,148,142,156)+LE+[BK,(PTH[0]-30,PTH[1]-20,-5.8*r),(PTH[0]-60,PTH[1]-40,-6.2*r)]+fingf(PTH[0]-60,PTH[1]-40);return P,h,mk
    if k in(2,3):
        RA=np.array([E[0]+10,E[1]-67,57.]);DD=nrm(RA-PTH);TIPB=101;h=ohook(PTH-TIPB*DD,DD,gl=330);u=TIPB+float(np.linalg.norm(RA-PTH))
        R2=ring(h,u,u-6,u+8,toward=(E[0]+4,E[1],0),flip=True)
        if k==2:P=C+LS+R2+LE+[BK,(PTH[0]+8,PTH[1]-35,-5.8*r),(PTH[0]+2,PTH[1]-55,-6.2*r)]+fingf(PTH[0]+2,PTH[1]-55)
        else:
            Y=yoN(h);mk['yo']=Y[3];P=C+LS+R2+LE+[B((X1+(TURN+.1)*L,yc+.25*w,-4.4*r))]+Y+[(h.tip[0]+8,h.tip[1]-30,-7.5*r),(h.tip[0]+2,h.tip[1]-84,-9*r)]+fingf(PTH[0]-6,PTH[1]-60)[2:]
        mk['pth']=tuple(PTH);return P,h,mk
    xh=(HU[-1][0]+HD[0][0])/2;yt=min(HU[-1][1],HD[0][1])
    if k==4:
        # 갈고리가 실을 문 채 첫 사슬 밖으로 나온 모습(이제 오른쪽 고리 속으로 끌고 간다)
        xw=E[0]+10;h=ohook((xh-33,yt-46,4.0),(1,0,0),gl=318)
        P=C+LS+ring(h,xw-xh+33,xw-xh+27,xw-xh+41)+LE+[BK,ENT]+HU+hk3n(h)+HD+[(xh+4,yt-30,-6.2*r)]+fingf(xh+4,yt-30)
        mk.update(xh=xh,yt=yt,xw=xw,hy=yt-46);return P,h,mk
    # 완성: 원래 고리가 새 고리의 두 다리를 감싼 고리가 되어 끝과 처음을 잇는다
    Z=3.2*r;yr=yt+.4*r;A=.7*RHO;h=ohook((xh-64,yr-56,Z),(1,0,0),gl=420)
    W=[(xh+A+14,yr+4,Z+RHO*.9),(xh+A,yr,Z+A),(xh,yr,Z+RHO),(xh-A,yr,Z+A),(xh-RHO,yr,Z),(xh-A,yr,Z-A),(xh,yr,Z-RHO),(xh+A,yr,Z-A),(xh+A+14,yr+4,Z-RHO*.9)]
    def D(x,y,z,p=1):
        # 화면 자리(완성 그림의 화소)와 깊이 -> 공간 좌표
        V=lambda q:SCN.view(np.array([q],float))[0,:2]*2
        o=V((0,0,0));A=np.array([V((1,0,0))-o,V((0,1,0))-o]).T;c=V((0,0,1))-o
        return tuple(np.linalg.solve(A,np.array([x,y],float)-o-c*z))+(z,)+((1,) if p else ())
    # 고리의 두 다리: 여섯째 사슬 구멍으로 들어가 앞쪽 실 밑으로 숨는다(끝이 보이지 않게)
    ls=[D(846,688,-27,0),D(912,700,-31),D(954,664,-29),D(957,618,-17),D(936,580,6,0),D(888,545,23,0)]
    le=[D(800,540,23,0),D(850,582,21,0),D(893,622,10,0),D(917,668,-6,0),D(921,706,-15),D(893,714,-44),D(846,650,-46)]
    mk['n0']=ls[1];mk['end']=le[-2];mk['ls']=ls;mk['le']=le
    P=C+ls+W+le+[BK,ENT]+HU+[(HU[-1][0],yr-2*r,Z)]+ring(h,64,58,70,flip=True)+[(HD[0][0],yr-2*r,Z)]+HD+[(xh+4,yt-30,-6.2*r)]+fingf(xh+4,yt-30)
    mk.update(xh=xh,yt=yt,w0=W[0],w1=W[-1],hy=yr-56);return P,h,mk
CAM=(1.55,100,150)
DN=float(os.environ.get('DN','1.5'));FP=int(os.environ.get('FP','1'));FD=int(os.environ.get('FD','1'));PA_=int(os.environ.get('PA','8'));LOCK=int(os.environ.get('LOCK','1'))
def under(P,pin,h,Q2=None):
    # 둘째 사슬의 연한 다리 둘은 바늘 아래(뒤)로: 바늘을 앞에서 덮는 점을 바늘 아래쪽으로 내려 놓고 굳힌다
    C=chain();P=P.copy();pin=pin.copy();a=np.array(h.W((0,0,0)));d=nrm(np.array(h.W((200,0,0)))-a)
    f=np.array([0,0,1.]);f=nrm(f-(f@d)*d);n=np.cross(f,d);n=n if n[1]>0 else -n
    hs=h.samples(3);i0=idx(P,C[73]);i1=idx(P,C[89]);ia=idx(P,B((X1+L,yc-.34*w,-1.4*r)));ib=idx(P,B((X1+5*L,yc-.34*w,-1.4*r)))
    if Q2 is not None:P[ia+PA_:ib]=Q2[ia+PA_:ib]
    D=np.zeros((len(P),3));hit=np.zeros(len(P),bool)
    for i in range(i0,i1+1):
        q=P[i]-a;t=q@d;b=q@f;c=q@n
        if t<-8:continue
        R=hs[np.argmin(np.abs((hs[:,:3]-a)@d-t)),3]+r+DN
        if b>-R and c<R:D[i]=(R-c)*n;hit[i]=True
    G=D.copy()
    for _ in range(12):G[1:-1]=(G[:-2]+2*G[1:-1]+G[2:])/4;G[hit]=D[hit]
    P+=G
    if Q2 is not None:pin[(i1 if FP else ia+PA_):ib]=True
    elif LOCK:pin|=hit
    print('내린 점',hit.sum(),'최대 %.0f'%np.linalg.norm(D,axis=1).max());return P,pin
def fre(P):
    return (idx(P,B((X1+.16*L,yc-1.15*r,.6*r))),idx(P,B((X1+L,yc-.34*w,-1.4*r)))) if FD else None
def run(k,S=6):
    name='h_%d'%k;SCN.ZM,SCN.OX,SCN.OY=CAM
    ctrl,h,mk=state(k);P,pin=resample(ctrl,r/3);P_=P;I=lambda p:idx(P_,p)
    if k in(2,3):P,pin=under(P,pin,h,np.load('다리.npy'))
    ik0=I(B((X1+.02*L-6,yc+2.25*r,.2*r)));ik1=I(B((X1-.36*L,yc-2.0*r,-1.6*r)));iN=I(mk['n0'])
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(min(ik0,ik1),max(ik0,ik1),.6)],free=fre(P_) if k in(2,3) else None)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[iN];sA=dQ[I(B((X1+.16*L,yc-1.15*r,.6*r)))];sB=dQ[I(B((X1+L,yc-.34*w,-1.4*r)))]
    st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
        if k>2 or os.environ.get('ALLO'):t=st(s,sN,dQ[I(mk.get('end',LE[-1]))]);c=c*(1-t)+ORG*t
        t=st(s,sA,sB);c=c*(1-t)+DARK*t   # 첫 사슬만 살짝 진하게(어느 사슬 속을 지나는지 보이게)
        return c
    zm=SCN.ZM;im,d=render(700,500,S,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h),lw_in=1.0);im.save(name+'_raw.png')
    V=lambda p:(SCN.view(np.array([p[:3]],float))[0,:2]*2).round().tolist()
    o=dict(tip=V(h.tip),E=V(E),PTH=V(PTH),C=V((CX,CY,0)),knot=V(B((X1,yc,0))))
    for j in range(NC):o['c%d'%(j+1)]=V(B((X1+L*(j+.6),yc,0)))
    for a in('yo','w0'):
        if a in mk:o[a]=V(mk[a])
    if 'xh' in mk:o['xh']=V((mk['xh'],mk['hy'],4))
    if 'xw' in mk:o['xw']=V((mk['xw'],mk['hy'],4))
    pickle.dump(dict(mk=mk,Q=Q,px=o),open(name+'_info.pkl','wb'));print(name,o)
if __name__=='__main__':
    S=6
    for a in sys.argv[1:]:
        if a.startswith('S'):S=int(a[1:]);continue
        run(int(a),S)
