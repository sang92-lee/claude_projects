# 움직임: 빼뜨기 '사슬 밖으로 나와 그대로 고리 속으로' (h_3 -> h_5)
import sys,os,math,pickle,numpy as np
from PIL import Image
import slip6 as SL
from slip6 import *
from sc import QT
S_=int(os.environ.get('S','6'));LOOPC=hexc('#D4792A')
xh=(HU[-1][0]+HD[0][0])/2;yt=min(HU[-1][1],HD[0][1]);xw=E[0]+10;hy=yt-46
RAh=np.array([E[0]+10,E[1]-67,57.]);DDh=nrm(RAh-PTH);NR=float(np.linalg.norm(RAh-PTH))
BG=lambda q:[(x,y,-z) for x,y,z in BG0(q)]
BG0=lambda q:[(-8,12,16),(18,15,q*.95),(29,9.5,q*.55),(34,7,0),(29,9,-q*.55),(16,7,-q*1.1),(-6,0,-18)]
def oldring():
    h4=ohook((xh-33,hy,4.0),(1,0,0),gl=318);return ring(h4,xw-xh+33,xw-xh+27,xw-xh+41)
def ctrlT(shaft):
    tx=xw+18;h=ohook((tx,hy,4.0),(1,0,0),gl=318);q=21.5;xl=tx+64
    lp=[(xl-34,hy+9,4+.8*q),(xl-10,hy+5,4+q),(xl,hy-.72*q,4+.72*q),(xl+1,hy-q,4.),(xl+2,hy-.72*q,4-.72*q),(xl-10,hy-5,4-q),(xl-34,hy-9,4-.8*q)] if shaft else [tuple(h.W(p)) for p in BG(QT)]
    if shaft:lp=[(x,y,8-z) for x,y,z in lp]
    if shaft:     # 두 다리 밑동은 완성 그림처럼 여섯째 사슬 속으로 숨는다
        _,_,mk=state(5);ls,le=mk['ls'],mk['le'];R=oldring();md=lambda a,b,f:tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]))
        OL=ls[:4]+[md(ls[3],R[0],.25),md(ls[3],R[0],.5)]+[md(ls[3],R[0],.75)]+R+[md(R[-1],le[2],.25)]+[md(R[-1],le[2],.5),md(R[-1],le[2],.75)]+le[2:]
    else:OL=LS[:2]+[LS[2]]+oldring()+[LE[0]]+LE[2:]
    P=chain()+OL+[BK,ENT]+HU+[(xw,hy+8,4.)]+lp+[(xw,hy-8,4.)]+HD+[(xh+4,yt-30,-6.2*r)]+fingf(xh+4,yt-30)
    return P,(tx,hy,4.0,318.)
def frame(k):
    if k==1:P,h,mk=state(3);return P,h
    if k==2:
        T2=float(os.environ.get('T2','16'));h=ohook(PTH+T2*DDh,DDh,gl=330);u=NR-T2;R2=ring(h,u,u-6,u+8,toward=(E[0]+4,E[1],0),flip=True)
        # 바늘 머리가 사슬 밖으로 막 나온 모습: 걸린 실의 두 가닥이 사슬 구멍 속으로 이어진다
        bk=PTH-30*DDh
        P=chain()+LS+R2+LE+[B((X1+(TURN+.1)*L,yc+.25*w,-4.4*r))]+[(bk[0],bk[1]+7,bk[2]-4)]+[tuple(h.W(p)) for p in BG(QT)[1:6]]+[(bk[0],bk[1]-7,bk[2]+4)]+[(PTH[0]-12,PTH[1]-48,-6.0*r)]+fingf(PTH[0]-6,PTH[1]-60);return P,h
    if k==3:P,h,mk=state(4);return P,h
    if k==4:P,hp=ctrlT(False);return P,ohook(hp[:3],(1,0,0),gl=318)
    if k==7:P,h,mk=state(5);return P,h
    f={5:.4,6:.75}[k];cT,hT=ctrlT(True);cB,hB_,mk=state(5);hB=tuple(hB_.tip)+(420.,);assert len(cT)==len(cB),(len(cT),len(cB))
    P=[tuple((1-f)*np.array(a[:3])+f*np.array(b[:3]))+tuple(a[3:]) for a,b in zip(cT,cB)];hp=[(1-f)*a+f*b for a,b in zip(hT,hB)];return P,ohook(hp[:3],(1,0,0),gl=hp[3])
def run(ks):
    SCN.ZM,SCN.OX,SCN.OY=SL.CAM;ref=None
    # 0: 사슬 모양의 기준(옛 1번) -> 2: 연한 다리 자리의 기준 -> 1: 그 자리에 다리를 두고 다시 푼다
    leg=None
    for k0 in [0,2]+[k for k in ks if k!=2]:
        k=k0 or 1
        ctrl,h=frame(k);P,pin=resample(ctrl,r/3);P_=P.copy();I=lambda p:idx(P_,p);iN=I(state(5)[2]['ls'][1] if k>4 else LS[0]);iK=I(state(5)[2]['end'] if k>4 else BK if k>2 else LE[-1])
        ik0=I(B((X1+.02*L-6,yc+2.25*r,.2*r)));ik1=I(B((X1-.36*L,yc-2.0*r,-1.6*r)));sh=[(min(ik0,ik1),max(ik0,ik1),.6)]
        iA=I(B((X1+.16*L,yc-1.15*r,.6*r)));iB=I(B((X1+L,yc-.34*w,-1.4*r)));p0=I(B((X1+2*L,yc-.34*w,-1.4*r)));p1=I(B((X1+5*L,yc-.34*w,-1.4*r)));pk=min(ik0,ik1)-10
        if ref is not None:
            # 바늘이 지나는 첫 사슬과 끝 사슬만 풀어 두고, 나머지 사슬과 짧은 실은 1번에서 푼 모양으로 굳힌다
            P[p0:p1]=ref[p0:p1];pin[p0:p1]=True;P[:pk]=ref[:pk];pin[:pk]=True
        if k0==1:P,pin=under(P,pin,h,leg)
        Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,free=fre(P_) if k0==1 else None)
        if ref is None:ref=Q
        if k0==2:leg=Q;np.save('다리.npy',Q)
        if k0==0 or k not in ks:continue
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[iN];sK=dQ[iK];sA=dQ[iA];sB=dQ[iB]
        st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
        def cf(s):
            c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t;t=st(s,sN,sK);c=c*(1-t)+LOOPC*t;t=st(s,sA,sB);return c*(1-t)+DARK*t
        zm=SCN.ZM;im,d=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h),lw_in=1.0);name='n_h4_%d'%k
        (im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)).save(name+'_raw.png');print(name,'끝',flush=True)
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5,6,7])
