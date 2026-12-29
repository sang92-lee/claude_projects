# 움직임: 짧은뜨기 '코에 바늘 넣기'(sc1 -> sc2)와 '고리 두 개를 한 번에 빼기'(sc5 -> sc6). 카메라·사슬은 카드와 같은 자리
import sys,os,math,pickle,numpy as np
from PIL import Image
import sc as SC
from sc import *
S_=int(os.environ.get('S','6'))
PA=np.array([x6+10,286.,4.0]);UA=x6+10-214.;NRP=float(np.linalg.norm(RA-PTH))
def relax_(ctrl,h,ref=None,jfix=None,sh2=.5,noshrink=False):
    P,pin=resample(ctrl,r/3);N=len(P);i2=idx(P,(x6,yc-.34*w,-1.4*r));iF=idx(P,FING[2])
    ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r));sh=[(ik0,ik1,.6)]+([] if noshrink else [(i2,iF-30,sh2)])
    if ref is not None:P[:jfix]=ref[:jfix];pin[:jfix]=True;sh=sh[1:]
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=sh,free=(iF-30,N-1));dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    return P,Q,dQ,i2
def cf123(P,dQ,i2):
    c0=colfn(dQ[i2]);s0,s1_=dQ[idx(P,(xs[3],yc-.34*w,-1.4*r))],dQ[idx(P,(xs[4],yc-.34*w,-1.4*r))]
    def cf(s):
        c=c0(s);k=(np.clip((s-s0)/8+.5,0,1)*np.clip((s1_-s)/8+.5,0,1))[:,None];return c*(1-k)+DARK*k
    return cf
def out(name,Q,h,cf):
    im,d=SC.draw('2',Q,h,cf,S=S_);im=im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS);im.save(name+'_raw.png');pickle.dump(dict(Q=Q,tip=h.tip,ex=h.ex),open(name+'_info.pkl','wb'));print(name,'끝',flush=True)
# ---- 코에 바늘 넣기: 1 sc1과 같음 / 2 바늘을 숙여 코 앞으로 / 3 바늘 끝이 구멍 입구 / 4 머리가 구멍 속 / 5 sc2와 같음
INS={2:('mid',.55),3:('line',-18.),4:('line',42.),5:('line',float(TIPB))}
def hook_ins(k):
    if k==1:return HA(),None
    m,a=INS[k]
    if m=='mid':
        d=nrm((1-a)*np.array([1.,0,0])+a*DD);pv=(1-a)*PA+a*RA+np.array([0,-34.,0]);return ohook(pv-150*d,d,gl=330),150.
    return ohook(PTH-a*DD,DD,gl=330),a+NRP
def run_ins(ks):
    SCN.OX=88;ref=None;jf=None
    for k in ks:
        h,u=hook_ins(k)
        if k==1:rg=ring(h,x6+10-214,x6+4-214,x6+18-214)
        else:rg=ring(h,u,u-6,u+8,toward=(x6+8,yc-w,0),flip=FLIP)
        ctrl=base()+loop2_start()+rg+L2E+TOF+FING
        if ref is None:
            h1=HA();P1,ref,_,_=relax_(base()+loop2_start()+ring(h1,x6+10-214,x6+4-214,x6+18-214)+L2E+TOF+FING,h1);jf=idx(P1,(xs[2],yc-.34*w,-1.4*r))   # 바늘에서 먼 사슬·매듭은 1번에서 푼 모양으로 굳힌다
        P,Q,dQ,i2=relax_(ctrl,h,ref,jf);out('m_sc2_%d'%k,Q,h,cf123(P,dQ,i2))
# ---- 고리 두 개를 한 번에 빼기: 1 sc5와 같음 / 2 두 고리가 벌어지고 바늘코가 입구로 / 3 첫 고리 속 / 4 둘째 고리 속 / 5 둘 다 빠져나옴 / 6 sc6과 같음
C1=x4+.7*L;C2=x6+10;HY=294.;RRP=34.;VVP=np.array([-.94,0,.34])
TIPP={2:C1-87,3:C1-13,4:C2-13,5:C2+46}
def ringw(cx):
    C=np.array([cx,HY+6,4.0]);o=[]
    for t in [50,90,125,160,200,235,270,310]:
        sn=math.sin(math.radians(t));p=C+RRP*(math.cos(math.radians(t))*np.array([0,1.,0])+sn*VVP)+np.array([0,0,-5*max(0,-sn)]);o.append(tuple(p)+((1,) if t in(50,90,200,270,310) else ()))
    return o
def build_pull(k):
    tx=TIPP[k];h=ohook((tx,HY,4.0),(1,0,0),gl=318);W=lambda p:tuple(h.W(p));q=QT;U2=C2-tx;u1=C1-tx;R2=ringw(C2);R1=ringw(C1)
    P=base()+loop2_start()+R2+loop2_end()+hole_up()+R1+hole_down();hd=P[-1][:3]
    AP=[(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1)]      # 턱에 걸린 꼭대기
    if k==2:
        Y=yo3(h);Lg=[(x4+.8*L-10,yc-w-34,-5.6*r),(tx+56,HY+46,-3.6*r)]+Y+[(tx+26,HY-50,-6*r)]
    elif k==3:
        Lg=[W(p) for p in [(u1-40,60,-36),(u1-44,34,-30),(-19,26,-8),(-4,23,6),(8,19,15)]+AP+[(3,3,-21),(-10,-2,-21),(-19,-8,-19),(-40,-24,-27)]]
    elif k==4:
        Lg=[W(p) for p in [(u1-40,40,-36),(u1-32,22,-26),(u1,16,0),(-19,26,-6),(-4,23,6),(8,19,15)]+AP+[(3,3,-21),(-10,-2,-21),(-19,-8,-17),(u1,-4,0),(u1-30,-10,-12),(u1-44,-34,-30)]]
    else:
        Lg=[W(p) for p in [(u1-40,40,-36),(u1-32,22,-26),(u1,16,0),((u1+U2)/2,16,0),(U2,16,0),(-26,17,10),(-10,18,17),(4,19,19)]+AP+[(3,4,-21),(-12,0,-10),(-28,-4,2),(U2,-4,0),((u1+U2)/2,-4,0),(u1,-4,0),(u1-30,-10,-12),(u1-44,-34,-30)]]
    P+=Lg+FING[2:]
    return P,h,dict(r2=(R2[0][:3],R2[-1][:3]),r1=(R1[0][:3],R1[-1][:3]),hd=hd,l0=Lg[0][:3])
def cfp(P,dQ,i2,rr):
    c0=colfn(dQ[i2])
    def cf(s):
        c=c0(s)
        for a,b in rr:k=(np.clip((s-a+14)/8+.5,0,1)*np.clip((b-s+14)/8+.5,0,1))[:,None];c=c*(1-k)+ORG*k
        return c
    return cf
def run_pull(ks):
    SCN.OX=88;Q1,h1,cf1,info1=SC.solve('5');SCN.OX=88
    c5,h5,_=s5();P5,_=resample(c5,r/3);jf=idx(P5,(xs[3],yc-.34*w,-1.4*r))
    if 1 in ks:
        dQ=info1['dQ'];a=x6+10-214;b=x4+.7*L-214;rr=[(dQ[idx(Q1,h1.W((a,-21,0)))]-40,dQ[idx(Q1,h1.W((a,-21,0)))]+40),(dQ[idx(Q1,h1.W((b,-21,0)))]-40,dQ[idx(Q1,h1.W((b,-21,0)))]+40)]
        out('m_sc6_1',Q1,h1,cf1)
    ref2=None
    for k in [2]+[k for k in ks if k in(3,4,5)]:
        ctrl,h,ex=build_pull(k);P,pin=resample(ctrl,r/3);N=len(P);i2=idx(P,(x6,yc-.34*w,-1.4*r));iF=idx(P,FING[2]);ihd=idx(P,ex['hd'])
        P[:jf]=Q1[:jf];pin[:jf]=True
        if ref2 is not None:P[:ihd-8]=ref2[:ihd-8];pin[:ihd-8]=True
        Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=([(ihd,iF-30,.5)] if k==2 else []),free=(iF-30,N-1));dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
        if k==2:ref2=Q
        if k in ks:
            rr=[(dQ[idx(P,a)],dQ[idx(P,b)]) for a,b in (ex['r2'],ex['r1'])];out('m_sc6_%d'%k,Q,h,cfp(P,dQ,i2,rr))
    if 6 in ks:
        Q,h,cf,info=SC.solve('6');im,d=SC.draw('6',Q,h,cf,S=S_);im.save('m_sc6_6_raw.png');print('m_sc6_6 끝')
# ---- 고리 두 개 빼기(다시): 고리는 벌리지 않는다. 바늘이 오른쪽으로 빠지며 고리가 하나씩 벗겨지고, 벗겨진 두 고리가 코 머리로 내려앉는다
LOOPC=hexc('#D4792A')
HY2=286.;TIP2={2:C1-55.,3:C1+14.,4:C2+20.};TIPT=C2+26.
def loops2(h,on1=True,on2=True,hx=None):
    # sc5와 같은 두 고리(바늘대 축을 감싼 고리). 바늘이 빠진 뒤에도 같은 자리에 선다
    hA=HA();R2=ring(hA,x6+10-214,x6+4-214,x6+18-214);R1=ring(hA,x4+.7*L-214,x4+.52*L-214,x4+.9*L-214)
    return R2,R1
def legsA(xend):
    P=[(352,332,-44),(318,306,-30),(322,294,-8),(341,294,5)]
    if xend>390:P+=[(382,294,4),(420,294,4)]
    return P
def legsB(xend):
    P=[]
    if xend>390:P+=[(420,278,4),(382,278,4)]
    return P+[(341,278,3),(322,277,-8),(308,268,-30),(288,255,-60),(264,252,-9.5*r)]
def ctrl2(k):
    tx=TIP2[k];h=ohook((tx,HY2,4.0),(1,0,0),gl=318);W=lambda p:tuple(h.W(p));q=QT;R2,R1=loops2(h)
    P=base()+loop2_start()+R2+loop2_end()+hole_up()+R1+hole_down()
    if k==2:
        Y=yo3(h);P+=[(x4+.8*L-10,yc-w-34,-5.6*r),(tx+56,HY2+46,-3.6*r)]+Y+[(tx+26,HY2-50,-6*r)]
    else:
        P+=legsA(tx)+[W(p) for p in [(-8,12,16),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(-6,0,-18)]]+legsB(tx)
    return P+FING[2:],h
def ctrlT():
    # 사이 장면의 출발점: 새 고리가 턱에서 바늘대로 올라앉은 모습(점 개수와 순서를 sc6과 똑같이 맞춘다)
    tx=TIPT;q=13+r+.5;xl=tx+64;R2,R1=loops2(None)
    P=base()+loop2_start()+R2+[(x6+21,yc-w-1.6*r+20,-8.)]+loop2_end()+hole_up()+R1+hole_down()
    P+=legsA(999)+[(xl-34,HY2+9,4+q*.8),(xl-10,HY2+5,4+q),(xl,HY2-q*.72,4+q*.72),(xl+1,HY2-q,4.),(xl+2,HY2-q*.72,4-q*.72),(xl-10,HY2-5,4-q),(xl-34,HY2-9,4-q*.8)]+legsB(999)+FING[2:]
    return P,(tx,HY2,4.0,318.)
def ctrlB():
    P,h=sceneB();yt=315.0;xm=x4+.74*L;return P,(xm-64,yt-2.3*r-52,5.1*r,420.)
def colf2(dQ,i2,il):
    sa,sb=dQ[i2],dQ[il]
    def cf(s):
        t=np.clip((s-sa+SOFF)/6+.5,0,1)[:,None];c=CREAM*(1-t)+LOOPC*t;y=np.clip((s-sb)/8+.5,0,1)[:,None];return c*(1-y)+YEL*y
    return cf
def run_pull(ks):
    SCN.OX=88;Q1,h1,cf1,info1=SC.solve('5');SCN.OX=88
    c5,_,_=s5();P5,_=resample(c5,r/3);i25=idx(P5,(x6,yc-.34*w,-1.4*r));jf=i25-6;HDE=hole_down()[-1]
    def fin(name,P,Q,h,i2):
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];out(name,Q,h,colf2(dQ,i2,idx(P,HDE)))
    for k in ks:
        name='m_sc6_%d'%k
        if k==1:fin(name,P5,Q1,h1,i25);continue
        if k in(2,3,4):
            ctrl,h=ctrl2(k);P,pin=resample(ctrl,r/3);N=len(P);iF=idx(P,FING[2]);ihd=idx(P,HDE);jz=ihd-8;P[:jz]=Q1[:jz];pin[:jz]=True      # 두 고리도 sc5에서 푼 모양 그대로
            Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=([(ihd,iF-30,.5)] if k==2 else [(ihd,iF-30,.9)]),free=(iF-30,N-1))
        elif k in(5,6):
            f={5:.34,6:.68}[k];cT,hT=ctrlT();cB,hB=ctrlB();assert len(cT)==len(cB),(len(cT),len(cB))
            ctrl=[tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]))+tuple(a[3:]) for a,b in zip(cT,cB)];hp=[(1-f)*a+f*b for a,b in zip(hT,hB)]
            h=hook(hp[0],hp[1],hp[2],gl=hp[3]);P,pin=resample(ctrl,r/3);N=len(P);fp=tuple((1-f)*np.array(FING[2])+f*np.array((FING[2][0]-FSH,)+FING[2][1:]));iF=idx(P,fp);P[:jf]=Q1[:jf];pin[:jf]=True
            i2=idx(P,(x6,yc-.34*w,-1.4*r));Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=[(i2,idx(P,tuple((1-f)*np.array(a)+f*np.array(b) for a,b in zip(cT[-12-7-6-1][:3],cB[-12-7-6-1][:3]))),.7-.15*f)],free=(iF-30,N-1))
        else:
            P,pin,h,s0=build('b');N=len(P);i2=idx(P,(x6,yc-.34*w,-1.4*r));fp=(FING[2][0]-FSH,)+FING[2][1:];iF=idx(P,fp)
            iE=idx(P,(x4+.86*L,HOLE_Y,-4.8*r));iH=idx(P,(x4+.62*L,HOLE_Y,-1.6*r));iD=idx(P,(x4+1.06*L,HOLE_Y+2,-4.6*r));iX=idx(P,BM['exit'])
            P[:jf]=Q1[:jf];pin[:jf]=True;gw=np.ones(N);gw[i2:iX+8]=SQ
            Q=relax(P,pin,r,h,it=800,smooth=.12,shrink=[(i2,iE,.45,1.07),(iH,iD,.45,1.05),(iD,iF-30,.5)],free=(iF-30,N-1),gapw=gw)
        if not hasattr(h,'tip'):h.tip=None;h.ex=None
        fin(name,P,Q,h,idx(P,(x6,yc-.34*w,-1.4*r)))
# ---- 실 걸어 사슬 밖으로 꺼내기 (sc2 -> sc4): 1 sc2 / 2 실 걸림(sc3) / 3 걸린 실이 코 구멍 속 / 4 코 밖으로 나옴 / 5·6 바늘이 제자리로, 새 고리가 바늘대로 / 7 sc4
def cf_out(P,dQ,i2):
    c0=colfn(dQ[i2]);s0,s1_=dQ[idx(P,(xs[3],yc-.34*w,-1.4*r))],dQ[idx(P,(xs[4],yc-.34*w,-1.4*r))];sb=dQ[idx(P,loop2_end()[4])]
    def cf(s):
        c=c0(s);k=(np.clip((s-s0)/8+.5,0,1)*np.clip((s1_-s)/8+.5,0,1))[:,None];c=c*(1-k)+DARK*k
        m=(np.clip((s-dQ[i2]+SOFF)/6+.5,0,1)*np.clip((sb-s)/8+.5,0,1))[:,None];return c*(1-m)+LOOPC*m
    return cf
def genA(h,u2,u1,flip=False,thr=False):
    # sc4와 같은 순서: 고리 2(바늘대) -> 사슬 뒤 -> 코 구멍으로 올라와 -> 고리 1 -> 구멍으로 내려가 -> 검지
    q=QT;W=lambda p:tuple(h.W(p))
    R2=ring(h,u2,u2-6,u2+8,toward=(x6+8,yc-w,0),flip=flip)
    R1=[W(p) for p in [(-8,12,16),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(-6,0,-18)]] if thr else ring(h,u1,u1-9,u1+10,toward=(x4+.7*L,yc-w,6.),flip=flip)
    return base()+loop2_start()+R2+loop2_end()+hole_up()+R1+hole_down()+[(x4+.8*L,yc-w-30,-6.2*r)]+FING
def run_out(ks):
    SCN.OX=88;h1=HB();P1,ref,_,_=relax_(base()+loop2_start()+r2(h1)+L2E+TOF+FING,h1);jf=idx(P1,(xs[2],yc-.34*w,-1.4*r));q=QT
    TT=PTH+25*DD;TA=np.array([214.,286.,4.])
    for k in ks:
        if k==1:h=HB();ctrl=base()+loop2_start()+r2(h)+L2E+TOF+FING
        elif k==2:h=HB();ctrl,_,_=s3()
        elif k==3:
            h=ohook(PTH-34*DD,DD,gl=330);u=34+NRP
            ctrl=base()+loop2_start()+ring(h,u,u-6,u+8,toward=(x6+8,yc-w,0),flip=FLIP)+L2E+[(x5+20,yc+.25*w,-4.4*r)]+[tuple(h.W(p)) for p in [(-10,14,14),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(-8,0,-18)]]+[(x4+.45*L,yc-w-24,-6.0*r)]+FING
        elif k==4:h=ohook(TT,DD,gl=330);ctrl=genA(h,-25+NRP,0,flip=FLIP,thr=True)
        elif k in(5,6):
            f={5:.4,6:.75}[k];d=nrm((1-f)*DD+f*np.array([1.,0,0]));tip=(1-f)*TT+f*TA+np.array([0,-22*math.sin(math.pi*f),0]);h=ohook(tip,d,gl=(1-f)*330+f*318)
            pv=(1-f)*RA+f*PA;u2=float((pv-tip)@d);ctrl=genA(h,u2,(1-f)*46+f*(x4+.7*L-214))
        else:h=HA();ctrl=genA(h,x6+10-214,x4+.7*L-214)
        P,Q,dQ,i2=relax_(ctrl,h,ref,jf);out('m_sc3_%d'%k,Q,h,cf_out(P,dQ,i2))
if __name__=='__main__':
    what=sys.argv[1];ks=[int(a) for a in sys.argv[2:]]
    if what=='ins':run_ins(ks or [1,2,3,4,5])
    if what=='pull':run_pull(ks or [1,2,3,4,5,6,7])
    if what=='out':run_out(ks or [1,2,3,4,5,6,7])
