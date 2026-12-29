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
HA=lambda:ohook((214,286,4.0),(1,0,0),gl=318)
PTH=np.array([x4+.80*L,yc-.36*w,1.0*r]);DD=nrm((.60,.14,.70));TIPB=120;FLIP=True;U2D=96;L2F=.93
HB=lambda:ohook(PTH-TIPB*DD,DD,gl=430)
def u2of(h,dist=None):
    dist=dist or U2D
    # 고리 2가 걸릴 자리: 줄 끝에서 dist 만큼 떨어진 바늘대 위(고리 크기가 다른 칸과 이어지게)
    us=np.arange(TIPB+20,TIPB+200,1.0);dd=[np.linalg.norm(h.W((u,0,0))-np.array([x6+8,yc-w,0])) for u in us];k=[i for i in range(len(us)) if dd[i]>=dist]
    return us[k[0]] if k else us[int(np.argmax(dd))]
L2E=loop2_end()[:5]
TOF=[(x5+26,yc-.1*w,-5.0*r),(x4+.9*L,yc-w-10,-5.8*r),(x4+.8*L,yc-w-30,-6.2*r)]
def s1():
    h=HA();P=base()+loop2_start()+ring(h,x6+10-214,x6+4-214,x6+18-214)+L2E+TOF+FING;return P,h,{}
UPB=[(x6-14,yc-w-6,-4.5*r),(x6-34,yc-w-44,-6.0*r)]     # 줄 끝 바로 뒤에서 위로 올라가는 검지 쪽 실(사슬 위로 넘어가는 자리가 보인다)
def s2():
    h=HB();P=base()+loop2_start()[:2]+ring(h,u2of(h),u2of(h)-7,u2of(h)+7,toward=(x6+8,yc-w,0),flip=FLIP)+L2E[2:]+UPB+FING[1:];return P,h,dict(loop2only=1)
def s3():
    h=HB();Y=yo(h,36);t=np.array(Y[5]);F=[tuple(t+np.array([-6,-70,-26])),(t[0]-14,170,-80),(t[0]-22,50,-80),(t[0]-26,-80,-80)]
    # 줄 끝 뒤에서 사슬 위쪽 뒤를 따라 바늘코까지(사슬 위로 조금 보인다) -> 홈 -> 위를 넘어 검지로
    P=base()+loop2_start()[:2]+ring(h,u2of(h),u2of(h)-7,u2of(h)+7,toward=(x6+8,yc-w,0),flip=FLIP)+L2E[2:]+[(x6-16,yc-w-8,-4.6*r),(x5+8,yc-w-16,-5.6*r)]+Y+F;return P,h,dict(yo=(Y[1],Y[5]),fp=F[1],loop2only=1)
def s5():
    h=HA();Y=yo(h,36)
    P=base()+loop2_start()+ring(h,x6+10-214,x6+4-214,x6+18-214)+loop2_end()+hole_up()+ring(h,x4+.7*L-214,x4+.52*L-214,x4+.9*L-214)+hole_down()
    P+=[(x4+.8*L-10,yc-w-34,-5.6*r),(214+70,286+40,-4.2*r)]+Y+[(214+30,286-50,-6*r)]+FING[2:];return P,h,dict(yo=(Y[1],Y[5]))
DARK=hexc('#CFAE74');SOFF6=52;ORG=hexc('#ECA83C')
def solve(name):
    """-> Q(이완된 중심선), h(바늘), cf(색 함수), info"""
    if name in('4','6'):
        nm='a' if name=='4' else 'b';P,pin,h,s0=build(nm)
    else:
        ctrl,h,ex=dict(zip('1235',(s1,s2,s3,s5)))[name]();P,pin=resample(ctrl,r/3)
    N=len(P);i2=idx(P,(x6,yc-.34*w,-1.4*r));fp=(FING[2][0]-FSH,)+FING[2][1:] if name=='6' else FING[2]
    if name in '1235' and 'fp' in ex:fp=ex['fp']
    iF=idx(P,fp)
    ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
    sh=[(ik0,ik1,.6)];gw=None;hw=None;info=dict(i2=i2,iF=iF)
    if name=='6':
        iE=idx(P,(x4+.86*L,HOLE_Y,-4.8*r));iH=idx(P,(x4+.62*L,HOLE_Y,-1.6*r));iD=idx(P,(x4+1.06*L,HOLE_Y+2,-4.6*r));iX=idx(P,BM['exit'])
        sh+=[(i2,iE,.45,1.07),(iH,iD,.45,1.05),(iD,iF-30,.5)];gw=np.ones(N);gw[i2:iX+8]=SQ
    else:
        sh+=[(i2,idx(P,L2E[4]),L2F)] if ex.get('loop2only') else [(i2,iF-30,.5)]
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
