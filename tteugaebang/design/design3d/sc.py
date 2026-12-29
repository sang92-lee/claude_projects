# 짧은뜨기 첫 코 6칸. 사슬·매듭·카메라는 모두 같은 자리. 실은 칸마다 한 가닥.
import sys,pickle,numpy as np
import scene as SCN
from scene import *
from r3d import Hook,relax,render,resample
def nrm(v):v=np.array(v,float);return v/np.linalg.norm(v)
def ohook(tip,d,gl=282):
    """끝이 tip에 있고 손잡이 쪽이 d 방향인 바늘. 홈(입술)은 아래쪽."""
    h0=hook(0,0,0,gl=gl);ex=nrm(d);ey=nrm(np.array([0,1.,0])-ex[1]*ex);ez=np.cross(ex,ey);tip=np.array(tip,float)
    W=lambda p:tip+p[0]*ex+p[1]*ey+p[2]*ez
    h=Hook([np.c_[np.array([W(q[:3]) for q in a]),a[:,3]] for a in h0.segs]);h.W=W;h.R=13.0;h.hp=W((gl-2,0,0));h.ex=ex;h.tip=tip;return h
def ring(h,u,a,b,toward=None,flip=False):
    q=h.R+r+.5;pts=[(a,q+14,q*.9),(a+1,2,q),(u,-q*.72,q*.72),(u+1,-q,0),(u+2,-q*.72,-q*.72),(b-1,2,-q),(b,q+14,-q*.9)]
    if flip:pts=[(x,y,-z) for x,y,z in pts]
    if toward is not None:
        # 다리가 toward(고리 밑동) 쪽으로 가게 바늘 축 둘레로 돌린다
        o=h.W((u,0,0));ey=h.W((0,1,0))-h.W((0,0,0));ez=h.W((0,0,1))-h.W((0,0,0));v=np.array(toward,float)-o;ph=np.arctan2(v@ez,v@ey);c,s_=np.cos(ph),np.sin(ph)
        pts=[(x,y*c-z*s_,y*s_+z*c) for x,y,z in pts]
    return [tuple(h.W(p)) for p in pts]
def yo(h,u):
    # 실 걸기: (뜬 쪽에서) 바늘 뒤 아래 -> 홈 속을 지나 앞으로 -> 앞으로 올라가 위를 넘어 -> 뒤로(검지 쪽)
    q=8.6+r+.5
    return [tuple(h.W(p)) for p in [(u+4,13,-q-8),(u+1,10.5,-q*.45),(u,10,q*.45),(u-1,2,q*1.0),(u-2,-4.5-q*.72,q*.72),(u-2,-4.5-q,0),(u-3,-4.5-q*.72,-q*.72),(u-4,-8,-q-6)]]
def yo2(h,u,q=None):
    # 실 걸기(실제 동작): 바늘 머리가 실 뒤로 지나가 실 너머로 나온다 -> 뜬 쪽에서 온 실이 바늘대 앞을 올라가 위를 넘어 뒤(검지 쪽)로 간다
    q=q or (11.5+r+.5)
    return [tuple(h.W(p)) for p in [(u+5,q+26,q*.7),(u+2,8,q+1.5),(u+1,-q*.68,q*.74),(u,-q-1,0),(u-2,-q*.8,-q*.72),(u-14,-q-10,-q-12)]]
UT=33;QT=6+r+.5;YN=-7
def yo3(h,u=UT):
    # 실 걸기(갈고리에 낚인 실): 뜬 쪽에서 온 실이 바늘 뒤 아래에서 홈 속(목 아래, 턱 위)을 지나 앞으로 -> 앞을 올라가 목 위를 넘어 -> 뒤로(검지 쪽)
    q=QT;return [tuple(h.W(p)) for p in [(u+6,16,-q-10),(u+2,8.5,-q*.5),(u,7.5,q*.45),(u-1,0,q*.95),(u-2,YN-q*.72,q*.72),(u-2,YN-q,0),(u-3,YN-q*.72,-q*.72),(u-5,YN-4,-q-8)]]
def hk3(h,u=UT):
    # 갈고리 턱에 걸려 끌려오는 고리의 꼭대기: 앞다리 -> 홈 속(턱 위) -> 뒷다리
    q=QT;return [tuple(h.W(p)) for p in [(u+1,26,q),(u,13,q*.9),(u,7.5,q*.42),(u,7,0),(u,7.5,-q*.42),(u,13,-q*.9),(u+1,26,-q)]]
HA=lambda:ohook((214,286,4.0),(1,0,0),gl=318)
# 2·3번 바늘: 1번 칸의 바늘에서 끝만 왼쪽 아래로 숙여 꽂은 모습. 바늘대는 줄 끝 바로 위(고리 2 자리)를 지난다
PTH=np.array([x4+.76*L,yc-.2*w,1.0*r]);RA=np.array([x6+10,292.,57.]);DD=nrm(RA-PTH);TIPB=101
HB=lambda:ohook(PTH-TIPB*DD,DD,gl=330)
def u2of(h=None,dist=None):return TIPB+float(np.linalg.norm(RA-PTH))
L2E=loop2_end()[:5]
TOF=[(x5+26,yc-.1*w,-5.0*r),(x4+.9*L,yc-w-10,-5.8*r),(x4+.8*L,yc-w-30,-6.2*r)]
def s1():
    h=HA();P=base()+loop2_start()+ring(h,x6+10-214,x6+4-214,x6+18-214)+L2E+TOF+FING;return P,h,{}
FLIP=True
def r2(h):u=u2of();return ring(h,u,u-6,u+8,toward=(x6+8,yc-w,0),flip=FLIP)
def s2():
    h=HB();P=base()+loop2_start()+r2(h)+L2E+TOF+FING;return P,h,{}
def s3():
    h=HB();Y=yo3(h)
    # 줄 끝 뒤에서 사슬 뒤를 따라 짧게 가서, 사슬 뒤로 나온 바늘대 앞을 올라가 위를 넘어 검지 쪽으로. 바늘 머리는 실 너머로 나와 있다
    P=base()+loop2_start()+r2(h)+L2E+[(x5+20,yc+.25*w,-4.4*r)]+Y+[(x4+.45*L,yc-w-24,-6.0*r)]+FING;return P,h,dict(yo2=Y[3])
def s5():
    h=HA();Y=yo3(h)
    P=base()+loop2_start()+ring(h,x6+10-214,x6+4-214,x6+18-214)+loop2_end()+hole_up()+ring(h,x4+.7*L-214,x4+.52*L-214,x4+.9*L-214)+hole_down()
    P+=[(x4+.8*L-10,yc-w-34,-5.6*r),(214+56,286+46,-3.6*r)]+Y+[(214+26,286-50,-6*r)]+FING[2:];return P,h,dict(yo2=Y[3])
def s5b():
    # 5번과 6번 사이: 갈고리가 실을 문 채 고리 2개의 구멍을 지나 오른쪽으로 빠져나온 순간.
    # 고리 2개는 바늘에서 벗겨져 바늘 끝 왼쪽에 서 있다(왼쪽 테두리가 앞, 오른쪽 테두리가 뒤). 실의 두 다리는 두 구멍 가운데를 지난다
    import math
    c2=x6+10;c1=x4+.7*L;U2=-62;h=ohook((c2-U2,294.,4.0),(1,0,0),gl=318);RR=34.;vv=np.array([-.94,0,.34]);u1=U2-(c2-c1);q=QT
    def rg(u,dz):
        C=np.array(h.W((u,6,dz)));return [tuple(C+RR*(math.cos(math.radians(t))*np.array([0,1.,0])+math.sin(math.radians(t))*vv))+((1,) if k%2==0 else ()) for k,t in enumerate([20,55,90,125,160,200,235,270,305,340])]
    R2=rg(U2,0);R1=rg(u1,-20)
    A=[(u1-40,40,-42),(u1-32,22,-32),(u1,16,-20),((u1+U2)/2,16,-10),(U2,16,0),(-38,17,12),(-18,18,19),(0,19,19),(18,15,q*.95),(29,9.5,q*.55),(34,7,0)]
    Bq=[(29,9,-q*.55),(16,7,-q*1.1),(3,4,-21),(-14,0,-8),(-32,-5,6),(U2,-4,0),((u1+U2)/2,-4,-10),(u1,-4,-20),(u1-30,-10,-30),(u1-44,-34,-42)]
    P=base()+loop2_start()+R2+loop2_end()+hole_up()+R1+hole_down()
    P+=[tuple(h.W(p)) for p in A+Bq]+FING[2:]
    return P,h,dict(noshrink=True,r2=(R2[0][:3],R2[-1][:3]),r1=(R1[0][:3],R1[-1][:3]),thr=tuple(h.W((34,7,0))))
DARK=hexc('#CFAE74');SOFF6=52;ORG=hexc('#ECA83C')
def solve(name):
    """-> Q(이완된 중심선), h(바늘), cf(색 함수), info"""
    SCN_=sys.modules['scene'];SCN_.OX=88+(36 if name=='5b' else 0)
    if name in('4','6'):
        nm='a' if name=='4' else 'b';P,pin,h,s0=build(nm);ex={}
    else:
        ctrl,h,ex=(s5b() if name=='5b' else dict(zip('1235',(s1,s2,s3,s5)))[name]());P,pin=resample(ctrl,r/3)
    N=len(P);i2=idx(P,(x6,yc-.34*w,-1.4*r));fp=(FING[2][0]-FSH,)+FING[2][1:] if name=='6' else FING[2]
    if name in '1235' and 'fp' in ex:fp=ex['fp']
    iF=idx(P,fp)
    ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
    sh=[(ik0,ik1,.6)];gw=None;hw=None;info=dict(i2=i2,iF=iF)
    if name=='6':
        iE=idx(P,(x4+.86*L,HOLE_Y,-4.8*r));iH=idx(P,(x4+.62*L,HOLE_Y,-1.6*r));iD=idx(P,(x4+1.06*L,HOLE_Y+2,-4.6*r));iX=idx(P,BM['exit'])
        sh+=[(i2,iE,.45,1.07),(iH,iD,.45,1.05),(iD,iF-30,.5)];gw=np.ones(N);gw[i2:iX+8]=SQ
    else:
        sh+=[] if ex.get('noshrink') else [(i2,idx(P,L2E[4]),L2F)] if ex.get('loop2only') else [(i2,iF-30,.5)]
        if 'yo2' in ex:ia=idx(P,ex['yo2']);info['iy']=(ia,ia)
        if 'yo' in ex:
            ia,ib=[idx(P,p) for p in ex['yo']];hw=np.ones(N);hw[max(ia-10,0):ia+14]=.35;info['iy']=(ia,ib)
    Q=relax(P,pin,r,h,it=800 if name=='6' else 520,smooth=.12 if name=='6' else .18,shrink=sh,free=(iF-30,N-1),gapw=gw,hookw=hw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sa=dQ[i2];info['dQ']=dQ
    c0=colfn(sa)
    if name=='6':
        top=np.array(BM['up'])+np.array([1.1*r,-52-21,0]);itop=iD+int(np.argmin(((Q[iD:iF]-top)**2).sum(1)));near=lambda p,i0,i1:i0+int(np.argmin(((Q[i0:i1]-np.array(p))**2).sum(1)))
        sU=dQ[near(BM['up'],iD,itop)];sV=dQ[near(BM['down'],itop,iF)];sX=dQ[near(BM['exit'],itop,iF)];info['itop']=itop
        def cf(s):
            t=np.clip((s-sa+SOFF6)/6+.5,0,1)[:,None];c=CREAM*(1-t)+ORG*t
            yl=np.clip((s-sU)/8+.5,0,1)*np.clip((sV-s)/8+.5,0,1)+np.clip((s-sX)/8+.5,0,1);yl=np.clip(yl,0,1)[:,None]
            return c*(1-yl)+YEL*yl
    elif name in '123':
        # 바늘에서 둘째 사슬만 살짝 진하게
        j0=idx(P,(xs[3],yc-.34*w,-1.4*r));j1=idx(P,(xs[4],yc-.34*w,-1.4*r));s0,s1_=dQ[j0],dQ[j1]
        def cf(s):
            c=c0(s);k=(np.clip((s-s0)/8+.5,0,1)*np.clip((s1_-s)/8+.5,0,1))[:,None];return c*(1-k)+DARK*k
    elif name=='5b':
        # 바늘에서 벗겨진 고리 2개(곧 코가 될 고리)만 조금 진한 주황
        rr=[(dQ[idx(P,a)],dQ[idx(P,b)]) for a,b in (ex['r2'],ex['r1'])];info['thr']=idx(P,ex['thr'])
        def cf(s):
            c=c0(s)
            for a,b in rr:k=(np.clip((s-a+14)/8+.5,0,1)*np.clip((b-s+14)/8+.5,0,1))[:,None];c=c*(1-k)+ORG*k
            return c
    else:cf=c0
    return Q,h,cf,info
def draw(name,Q,h,cf,S=6):
    cz=lambda s:cf(s/ZM);im,d=render(700,500,S,[(view(Q),r*ZM,cz)],viewhook(h),lw_in=1.15 if name=='6' else .9);return im,d
if __name__=='__main__':
    for name in sys.argv[1:] or list('123456'):
        print('==',name);Q,h,cf,info=solve(name)
        im,d=draw(name,Q,h,cf);im.save('sc%s_raw.png'%name)
        np.savez_compressed('sc%s_buf.npz'%name,Z=d['Z'].astype(np.float32),img=d['img'].astype(np.uint8),Q=Q)
        pickle.dump(dict(info=info,hook=dict(tip=getattr(h,'tip',None),ex=getattr(h,'ex',None))),open('sc%s_info.pkl'%name,'wb'))
