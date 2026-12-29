# 수업 2(두 손으로 잡기)와 사슬뜨기: 짧은뜨기 6칸과 같은 입체 실. 매듭 왼쪽, 고리는 바늘에, 일하는 실은 고리 밑동 뒤에서 올라간다
import sys,pickle,numpy as np
import scene as SCN
from scene import *
import sc as SC
from sc import ohook,ring,yo,nrm
from r3d import relax,render,resample
KNF='knot2.npz';OFF=95.0           # 바늘 끝에서 고리까지
def L2S(xe):return [(xe,yc-.34*w,-1.4*r),(xe+3,yc-.38*w,2.1*r),(xe-3,yc-w-1.6*r,2.5*r)]
def L2Eh(xe):return [(xe+23,yc-w-1.6*r,2.6*r),(xe+19,yc-.1*w,2.5*r),(xe+11,yc+.36*w,2.1*r),(xe+5,yc+.34*w,-1.4*r),(xe-8,yc+.2*w,-3.2*r)]
# 풀매듭(첫 고리용): 고리의 두 다리가 매듭 위쪽으로 나란히 나오고, 짧은 실이 두 다리를 한 바퀴 남짓 감싼다. 축 a=고리 쪽, b=옆
KC=np.array([X1+23.,yc,0.]);KA_=np.array([.2,-.93,.12]);KA_/=np.linalg.norm(KA_);KV_=np.array([-.12,1.06,.28]);KB_=np.cross(KA_,KV_);KB_/=np.linalg.norm(KB_);KB_*=(1 if KB_[0]>0 else -1);KN_=np.cross(KA_,KB_);KN_*=(1 if KN_[2]>0 else -1);KL=1.9*r;KQT=KL+2.05*r;KQZ=2.3*r;RSH=.9;SHADE=True;LEGPIN=False;KTOP=32.
# 매듭 틀: a=고리 두 다리가 지나는 축(위·오른쪽·보는 쪽), b=옆, n=감은 줄 앞뒤. 축이 보는 쪽으로 기울어 감은 줄의 구멍(위쪽 입구)이 보인다
def KP(s,t,z,pin=0):
    p=KC+s*KA_+t*KB_+z*KN_;return (float(p[0]),float(p[1]),float(p[2]))+((1,) if pin else ())
def knotA():
    # 짧은 실은 엄지 밑에서 매듭 뒤로 올라와 -> 뒤 -> 오른쪽 끝 -> 앞(두 다리를 가로질러 덮는 한 줄) -> 왼쪽 끝 -> 뒤·아래로 돌아 왼쪽 다리가 된다
    qt,qz=KQT,KQZ;g=1 if LEGPIN else 0
    return [(30,470,0,1),(64,446,0),KP(-34,-qt-10,-1.2*r),KP(-16,-qt+2,-qz*.9),KP(-5,0,-qz-.2*r),KP(1,qt,-.1*r),KP(6,0,qz+.3*r),KP(11,-.92*qt,.3*qz),
            KP(7,-qt-.6*r,-qz-.8*r),KP(-12,-3.4*r,-4.4*r),KP(-26,-2.9*r,-3.0*r),KP(-31,-2.0*r,-1.2*r),KP(-24,-KL,.1*r),KP(-10,-KL,.3*r,g),KP(4,-KL,.3*r,g),KP(KTOP,-KL,.3*r,g)]
def knotB():
    g=1 if LEGPIN else 0
    return [KP(KTOP,KL,.3*r,g),KP(4,KL,.3*r,g),KP(-10,KL,.2*r,g),KP(-21,KL,-.4*r),KP(-29,1.3*r,-2.4*r),KP(-24,.4*r,-4.8*r)]
KM0=KP(-5,0,-KQZ-.2*r);KMT=KP(-24,-KL,.1*r);KMA=KP(KTOP,-KL,.3*r);KMB=KP(KTOP,KL,.3*r);KM1=KM2=KMA;KM3=KMB
def _rs(K,n):
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(K,axis=0),axis=1))];u=np.linspace(0,s[-1],n);return np.c_[[np.interp(u,s,K[:,q]) for q in range(3)]].T
def freeze(P,pin,back,soft=0):
    """매듭(짧은 실~감은 줄~왼쪽 다리 입구, 오른쪽 다리 입구~뒤로 빠지는 실)을 정해 둔 모양으로 굳힌다. 모든 그림·모든 장에서 같은 매듭"""
    z=np.load(KNF);iA=idx(P,KMA);iB=idx(P,KMB);ib=idx(P,back)
    m=int(soft/(r/3));P[:iA+1]=_rs(z['A'],iA+1);pin[:iA+1-m]=True;pin[iA+1-m:iA+1]=False;P[iB:ib+1]=_rs(z['B'],ib-iB+1);pin[iB+m:ib+1]=True;pin[iB:iB+m]=False      # soft: 다리 끝 몇 점은 풀어 두어 고리로 넘어가는 자리가 꺾이지 않게
    return iA,iB,ib
def yo2(h,u,q=None):
    # 실 걸기(실제 동작): 바늘 머리가 실의 뒤로 지나가 실 너머로 나온다 -> 뜬 쪽에서 올라온 실이 바늘대 '앞'을 지나 위를 넘어 뒤(검지 쪽)로 간다
    q=q or (11.5+r+.5)
    return [tuple(h.W(p)) for k,p in enumerate([(u+5,q+26,q*.7),(u+2,8,q+1.5),(u+1,-q*.68,q*.74),(u,-q-1,0),(u-2,-q*.8,-q*.72),(u-14,-q-10,-q-12)])]
def work(n,h,yh,fing,over=False,fp=None,pre=None,pull=False,big=None,new=False):
    """매듭+사슬 n개+바늘에 걸린 고리 -> 일하는 실. fing: 검지 쪽 점들. over: 바늘 홈에 실을 건다"""
    x0=X1;xe=X1+L*n;P=tail_knot();ex={}
    if n==0:
        xr=x0+.5*L+13
        if pull:   # 빠져나오는 순간: 원래 고리는 바늘에서 벗겨져 바늘 머리 바로 왼쪽에서 실 두 가닥을 감싼다
            R0=h.R;h.R=(21.0 if new else 30.0);rg=ring(h,-30,-34,-24);h.R=R0
            if new:
                # 원래 고리를 보는 쪽으로 벌려 구멍이 보이게: 왼쪽 테두리는 앞, 오른쪽 테두리는 뒤
                import math;C=np.array(h.W((-84,6,0)));RR=46.;vv=np.array([-.94,0,.34])
                rg=[tuple(C+RR*(math.cos(math.radians(t))*np.array([0,1.,0])+math.sin(math.radians(t))*vv))+((1,) if k%2==0 else ()) for k,t in enumerate([20,55,90,125,160,200,235,270,305,340])]   # 벗겨진 고리가 보는 쪽으로 열려 보이게
        elif big:   # 바늘에 맞게 줄이기 전의 큰 고리
            R0=h.R;h.R=big;rg=ring(h,xr-h.tip[0],xr-6-h.tip[0],xr+8-h.tip[0]);h.R=R0;rg=[(p[0]-1.0*(p[2]-4.0),p[1],p[2]) for p in rg];rg=[p+(1,) if i in(1,3,5) else p for i,p in enumerate(rg)][1:-1]   # 고리가 보는 쪽으로 조금 돌아 열려 보이게
        else:rg=ring(h,xr-h.tip[0],xr-6-h.tip[0],xr+8-h.tip[0]);rg=[(p[0]-RSH*(p[2]-4.0),)+tuple(p[1:]) for p in rg]
        NP=pull and new
        P=knotA()+rg
        P+=knotB()
        ex['i2p']=KMA;ex['back']=P[-1]
    else:
        P+=first_loop(x0)
        for i in range(1,n):P+=chain_loop(X1+L*i)
        xr=xe+10;P+=L2S(xe)+ring(h,xr-h.tip[0],xr-6-h.tip[0],xr+8-h.tip[0],flip=True)+L2Eh(xe)
        ex['i2p']=(xe,yc-.34*w,-1.4*r);ex['back']=P[-1]
    if over:
        if new and not pull:
            import sc as _sc;from wr import yoN;Y=yoN(h);P+=[(h.tip[0]+58,yh+62,-4.4*r)]+Y+([(h.tip[0]+8,yh-30,-6*r),(h.tip[0]-6,yh-70,-6*r)] if SCN.ZM>1.3 else [(h.tip[0]-14,yh+2,-5*r)]);ex['yo2']=Y[3][:3]
        elif new:
            # 빼는 순간: 앞 다리(뜬 쪽)와 뒷 다리(검지 쪽)가 모두 원래 고리 속을 지나 바늘코에 걸려 있다
            import sc as _sc;q=_sc.QT;Y=[tuple(h.W(p)) for p in [(-55,17,4),(-25,18,-12),(0,17,-19),(18,15,-q*.95),(29,9.5,-q*.55),(34,7,0),(29,9,q*.55),(16,7,q*1.1),(3,2,21),(-16,-2,17),(-42,-5,10)]];P+=[tuple(h.W((-122,78,-36))),tuple(h.W((-132,44,-30))),tuple(h.W((-112,20,-15))),tuple(h.W((-84,16,0)))]+Y+[tuple(h.W((-84,-4,0))),tuple(h.W((-112,-8,-15))),tuple(h.W((-132,-22,-28)))];ex['yo']=(Y[4][:3],Y[8][:3])
        else:
            Y=yo(h,36);P+=(pre if pre is not None else [(xr-40,yh+60,-4.4*r)])
            if pull:P+=[tuple(h.W((-16,15,-9)))]+Y+[tuple(h.W((-16,-17,-11)))]
            else:P+=Y
            ex['yo']=(Y[1],Y[5])
    P+=list(fing);ex['fp']=fp if fp is not None else (fing[-3] if len(fing)>3 else fing[0]);ex['xr']=xr
    return P,ex
def solve(n,fing,over=False,yh=286.,fp=None,pre=None,pull=False,off=None,big=None,new=False):
    global SHADE;SHADE=(n==0)
    xe=X1+L*n;xr=(X1+.5*L+13) if n==0 else xe+10;h=ohook((xr-(OFF if off is None else off),yh,4.0),(1,0,0),gl=318)
    ctrl,ex=work(n,h,yh,fing,over,fp,pre,pull,big,new);P,pin=resample(ctrl,r/3);N=len(P)
    i2=idx(P,ex['i2p']);iF=idx(P,ex['fp'][:3]);ik0=idx(P,KM0 if n==0 else (X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,KM1 if n==0 else (X1-.36*L,yc-2.0*r,-1.6*r))
    sh=[(ik0,ik1,.6),((idx(P,ex['back']) if pull else i2),iF-30,(.92 if (pull and new) else .5))]+([(i2,idx(P,ex['back'])-4,.72)] if pull and not new else []);hw=None;sh=sh[:1] if big else sh;info=dict(i2=i2,iF=iF,ib=idx(P,ex['back']),xr=xr)
    if over and 'yo' in ex:
        ia,ib=[idx(P,p) for p in ex['yo']];hw=np.ones(N);hw[max(ia-10,0):ia+14]=.35;info['iy']=(ia,ib)
    import os
    if n==0 and os.path.exists(KNF):
        iA,iB,ib=freeze(P,pin,ex['back'],soft=(16 if big else 6));info.update(i2=iA,i3=iB,ib=ib);f2=(.92 if (pull and new) else .5)
        sh=[(ib,iF-30,f2)]+([] if (big or (pull and new)) else [(iA,iB,(.72 if pull else .5))])
    elif n==0:sh=[(ik0,idx(P,KMT),.6)]
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=sh,free=(iF-30,N-1),hookw=hw)
    info['ik1']=ik1
    info['dQ']=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];info['P']=P
    return Q,h,info
def cam(zm,ox,oy):
    for m in (SCN,):m.ZM=zm;m.OX=ox;m.OY=oy
def V2(p):q=SCN.view(np.array([p],float))[0];return q[:2]*2
def unview(px,py,z):
    # 화면 화소(1400x1000) -> 주어진 z의 실제 자리 (x,y)
    o=V2((0,0,z));ax=V2((1,0,z))-o;ay=V2((0,1,z))-o;M=np.array([ax,ay]).T;s=np.linalg.solve(M,np.array([px,py])-o);return float(s[0]),float(s[1])
def draw(Q,h,cf,name,S=None):
    import os;S=S or int(os.environ.get("S","6"))
    zm=SCN.ZM;sQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];dn=(Q-KC)@KN_;near=np.linalg.norm(Q-KC,axis=1)<70
    dt=np.abs((Q-KC)@KB_);ds_=(Q-KC)@KA_;near=np.clip((62-np.linalg.norm(Q-KC,axis=1))/24,0,1);fk=1-.17*np.clip((-dn-3)/16,0,1)*near;fk*=1-.24*np.clip((dt-(KL+.5*r))/(1.8*r),0,1)*near*(np.abs(ds_)<14)
    fk=fk if SHADE else np.ones(len(Q))
    cz=lambda s:cf(s/zm)*np.interp(s/zm,sQ,fk)[:,None];im,d=render(700,500,S,[(SCN.view(Q),r*zm,cz)],SCN.viewhook(h));im.save(name+'_3d.png')
    np.savez_compressed(name+'_buf.npz',Z=d['Z'].astype(np.float32),img=d['img'].astype(np.uint8),ID=d['ID'].astype(np.int16),SS=(d['SS']/zm).astype(np.float32),Q=Q)
    return im,d
