# 움직임 시험: 사슬뜨기 '실 걸고 당겨 빼기' 5장 (a_4 -> a_5 -> a_6 사이). 같은 시점·손·매듭, 바늘과 걸린 실만 움직인다
import sys,os,math,pickle,numpy as np
from PIL import Image
import l2
from l2ch import *
import sc as _sc
import c as CC
S_=int(os.environ.get('S','6'))
XR=X1+.5*L+13;CX=XR+4;YH=286.;RR=46.;VV=np.array([-.94,0,.34])
TIPS={1:CX-126,2:CX-96,3:CX-10,4:CX+84}
def ringpts():
    C=np.array([CX,YH+6,4.0])
    out=[]
    for t in [50,90,125,160,200,235,270,310]:
        sn=math.sin(math.radians(t));p=C+RR*(math.cos(math.radians(t))*np.array([0,1.,0])+sn*VV)+np.array([0,0,-5*max(0,-sn)])   # 오른쪽 테두리는 바늘대 뒤로 확실히
        out.append(tuple(p)+((1,) if t in(50,90,200,270,310) else ()))
    return out
def build(k,fo):
    x0=X1;h=ohook((TIPS[k],YH,4.0),(1,0,0),gl=318);W=lambda p:tuple(h.W(p));q=_sc.QT;P=tail_knot();ex={}
    P+=[(x0+.16*L,yc-1.15*r,.6*r),(x0+.34*L,yc-.6*w,1.6*r)]+ringpts()
    P+=[(x0+.5*L+15,yc-.1*w,2.3*r),(x0+.3*L,yc+.5*w,1.6*r),(x0+.16*L,yc+1.15*r,.6*r),(x0-.2*L,yc+1.1*r,.1*r),(x0-.46*L,yc+1.6*r,-1.2*r),(x0-.2*L,yc+.42*w,-3.3*r)]
    ex['i2p']=(x0+.16*L,yc-1.15*r,.6*r);ex['back']=P[-1]
    if k in(1,2):
        # 실 걸기: 실이 홈 속을 지나 목 위를 넘는다. 바늘 머리는 아직 고리 왼쪽 바깥
        Y=_sc.yo3(h);P+=[(h.tip[0]+60,YH+70,-3.6*r-6)]+Y+[(h.tip[0]+24,YH-52,-6*r)]
    elif k==3:
        # 바늘코가 고리 구멍 한가운데: 두 다리는 왼쪽 테두리 뒤로 들어와 턱에 걸려 있다
        P+=[W(p) for p in [(-28,78,-36),(-38,44,-30),(-30,24,-8),(-12,22,6),(4,19,15),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(3,3,-21),(-14,-2,-21),(-34,-8,-19),(-56,-22,-27)]]
    else:
        # a_5와 같은 꼴: 두 다리가 고리 속을 지나 오른쪽으로 빠져나왔다
        Y=[W(p) for p in [(-55,17,16),(-25,18,20),(0,19,19),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(3,4,-21),(-16,0,-8),(-42,-6,7)]]
        P+=[W((-122,78,-36)),W((-132,44,-30)),W((-112,20,-15)),W((-84,16,0))]+Y+[W((-84,-4,0)),W((-112,-8,-15)),W((-132,-22,-28))]
    P+=list(fo);ex['fp']=fo[1]
    return P,h,ex
def solve_m(k,fo,ref=None):
    ctrl,h,ex=build(k,fo);P,pin=resample(ctrl,r/3);N=len(P)
    i2=idx(P,ex['i2p']);iF=idx(P,ex['fp'][:3]);ib=idx(P,ex['back']);ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
    K=np.load('knot0.npy');J=min(len(K),ik1+1);P[:J]=K[:J];pin[:J]=True
    if ref is not None:
        # 원래 고리는 2번 장에서 푼 모양 그대로(장마다 떨리지 않게)
        P[:ib-8]=ref[:ib-8];pin[:ib-8]=True
    sh=[(ib,iF-30,(.5 if k in(1,2) else .92))]
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=sh,free=(iF-30,N-1))
    return Q,h,dict(i2=i2,iF=iF,ib=ib)
def solve5(fo):
    # a_6과 같은 꼴(사슬 1 + 바늘에 새 고리), 매듭만 다른 장과 똑같이 굳힌다
    import l2ch
    n=1;xe=X1+L;xr=xe+10;h=ohook((xr-OFF,YH,4.0),(1,0,0),gl=318);fing=[l2.W((720,560),-30),l2.W((660,470),-26)]+fo
    ctrl,ex=l2ch.work(n,h,YH,fing,fp=fo[1]);P,pin=resample(ctrl,r/3);N=len(P)
    i2=idx(P,ex['i2p']);iF=idx(P,ex['fp'][:3]);ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
    K=np.load('knot0.npy');J=min(len(K),ik1+1);P[:J]=K[:J];pin[:J]=True
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=[(i2,iF-30,.5)],free=(iF-30,N-1))
    return Q,h,dict(i2=i2,iF=iF,P0=P)
def run(ks):
    CC.hand();fo,S=l2.finger_over();h3=[l2.H.layer('f3',**l2.F3)];t3=[l2.H.layer('f3t',**l2.F3)]
    if os.path.exists('m_ref.npz'):z=np.load('m_ref.npz');ref=z['ref'];tail=z['tail']
    else:
        Q2,h,info=solve_m(2,fo);ref=Q2;j=idx(Q2,fo[2]);tail=Q2[j:];np.savez('m_ref.npz',ref=ref,tail=tail)
    for k in ks:
        name='m_a5_%d'%k
        if k<5:Q,h,info=solve_m(k,fo,ref)
        else:Q,h,info=solve5(fo)
        j=idx(Q,fo[2]);Q=np.r_[Q[:j],tail]      # 검지를 넘어 실뭉치로 가는 실은 모든 장에서 같은 자리
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];info['dQ']=dQ
        cf=CC.tint5(info) if k<5 else CC.tint(info,1)
        draw(Q,h,cf,name,S=S_);jj=idx(Q,fo[4]);l2.comp(name,under=h3,over=t3,split=dQ[jj])
        pickle.dump(dict(Q=Q,tip=h.tip,info={a:b for a,b in info.items() if a!='P0'}),open(name+'_info.pkl','wb'));print(name,'끝',flush=True)
def sheet():
    c=Image.new('RGB',(7000,1000),'white')
    for i in range(5):c.paste(Image.open('m_a5_%d_raw.png'%(i+1)),(i*1400,0))
    c.resize((3500,500),Image.LANCZOS).save('zm_all.png')
if __name__=='__main__':
    run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5]);sheet()
