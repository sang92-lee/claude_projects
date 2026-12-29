# 마무리하기(i): 줄 끝에서 실을 자르고 묶기 -> 돗바늘로 실 끝 숨기기
import sys,pickle,shutil,numpy as np
import scene as SCN
from scene import *
from row import G,ZL,ZF,pull_dn
from sc import ohook,yo2,yo3,hk3,QT
from r3d import relax,render,resample,Hook,hexc
from e import fabric,mkhook,Y2,YT
LG=360.
def needle(tip,d,side=(0,1,0)):
    """돗바늘: 끝이 뭉툭한 막대 + 실 구멍(가는 살 둘). 구멍 가운데는 끝에서 LG-24"""
    tip=np.array(tip,float);d=np.array(d,float);d/=np.linalg.norm(d);sd=np.array(side,float)
    W=lambda u,o=0:tuple(tip+u*d+o*sd)
    segs=[[W(0)+(3.4,),W(30)+(7.,)],[W(30)+(7.,),W(LG-44)+(7.,)]]
    for sg in(1,-1):segs.append([W(LG-46)+(5.6,),W(LG-36,sg*10.5)+(3.3,),W(LG-12,sg*10.5)+(3.3,),W(LG-3)+(4.6,)])
    h=Hook(segs);h.hp=W(LG+4000);h.tip=tip;h.eye=np.array(W(LG-24));h.needle=True;return h
def state(k):
    F,xm=fabric();xp=xm[-1];PD=pull_dn(xp);q=13+r+.5;mk=dict(xp=xp,n0=F[-1])
    if k==1:
        tx=xp-100;hy=Y2-52;h,h0=mkhook(tx,hy,ZL);Y=yo3(h)
        P=F+SCN.ring_hook(h0,xp,xp-G,xp+G)+PD+[(xp-18,YT,ZL-4*r),(tx+56,hy+46,ZL-3.6*r)]+Y+[(tx+30,hy-50,ZL-6*r),(tx+16,hy-100,ZL-8*r),(tx+6,hy-170,ZL-9*r),(tx,hy-300,ZL-9*r)]
        mk.update(tip=tx,hy=hy,yo=Y[3]);return P,h,mk
    if k==2:
        h,h0=mkhook(xp+74,Y2-2.6*r-52,ZL)
        # 고리를 보는 쪽으로 벌린다: 왼쪽 테두리는 앞, 오른쪽 테두리는 뒤. 실은 그 가운데를 왼쪽 뒤 -> 오른쪽 앞으로 지난다
        lp=[(xp-10,Y2-.8*r,ZL+1.0*r),(xp-27,Y2-3.0*r,ZL+1.4*r),(xp-27,Y2-6.0*r,ZL+1.2*r),(xp-12,Y2-8.2*r,ZL+.5*r),(xp+12,Y2-8.2*r,ZL-.5*r),(xp+27,Y2-6.0*r,ZL-1.2*r),(xp+27,Y2-3.0*r,ZL-1.4*r),(xp+10,Y2-.8*r,ZL-1.0*r)];mk['l0']=lp[0];mk['l1']=lp[-1]
        dr=hk3(h)+[h.W((38,44,-QT-3)),h.W((46,74,-QT-5))]   # 갈고리 턱에 물려 끌려온 실, 끝은 짧게 늘어진다
        P=F+lp+PD+[(xp-10,YT,ZL-4.5*r),(xp-54,Y2-1*r,ZL-4*r),(xp-52,Y2-3.8*r,ZL-3.4*r),(xp-30,Y2-4.6*r,ZL-2.6*r),(xp,Y2-4.6*r,ZL),(xp+30,Y2-4.6*r,ZL+2.6*r)]+[tuple(p) for p in dr]
        mk.update(tip=xp+74,hy=Y2-2.6*r-52);return P,h,mk
    lp=[(xp-2,Y2-1.6*r,ZL+1.5*r),(xp,Y2-3*r,ZL),(xp+2,Y2-1.6*r,ZL-1.5*r)]
    K=F+lp+PD+[(xp-10,YT,ZL-4.5*r),(xp-28,Y2-.6*r,ZL-2*r),(xp-22,Y2-1.6*r,ZL),(xp,Y2-1.5*r,ZL),(xp+20,Y2-1.8*r,ZL)]
    mk['kn']=(xp,Y2-3*r,ZL)
    if k==3:return K+[(xp+50,Y2-50,ZL+4),(xp+80,Y2-130,ZL),(xp+96,Y2-230,ZL-6),(xp+100,Y2-330,ZL-8)],None,mk
    if k==4:
        E=np.array([xp-40,Y2-150,ZL+10]);h=needle((E[0]+LG-24,E[1],E[2]),(-1,0,0));mk['eye']=E
        return K+[(xp+30,Y2-50,ZL+8),(E[0]-6,E[1]+50,E[2]+14),(E[0],E[1]+10,E[2]+13),(E[0],E[1],E[2],1),(E[0]+3,E[1]+12,E[2]-14),(E[0]+8,E[1]+60,E[2]-18),(E[0]+10,E[1]+100,E[2]-18)],h,mk
    # 실제 동작: 매듭에서 나온 실 -> 돗바늘 구멍에 꿰임(긴 쪽은 매듭으로, 짧은 쪽은 접혀 늘어짐)
    #  5 돗바늘이 왼쪽 가장자리에서 코 다리 뒤로 들어가 비스듬히 올라가 판 위쪽으로 끝이 나온다(구멍과 실은 아직 왼쪽 밖)
    #  6 다 당겨 빼면 실이 그 길을 따라 속에 눕는다. 나온 자리에서 방향을 바꿔 다시 넣어, 끝이 왼쪽 가장자리로 나온다(구멍과 실은 위쪽 밖)
    #  7 다 빼면 실 끝만 왼쪽으로 짧게 나온다 -> 자른다 / 8 깨끗한 판
    za=.3*r;zb=-1.5*r;u=lambda a,b:(np.array(b,float)-np.array(a,float))/np.linalg.norm(np.array(b,float)-np.array(a,float))
    E1=np.array([xp-62,YT+2.4*r,za]);d1=u(E1,(xp+5.2*L,Y2-2.9*r,za));ln1=lambda x:tuple(E1+d1*((x-E1[0])/d1[0]))
    xe=E1[0]+d1[0]*((Y2-1.9*r-E1[1])/d1[1]);X=(xe,Y2-1.9*r,za)            # 판 위로 나오는 자리
    T2=np.array([xp-62,YT+4.6*r,zb]);d2=u((xe+30,Y2-3.0*r,zb),T2);E2=T2-d2*(LG-24);ln2=lambda x:tuple(T2+d2*((x-T2[0])/d2[0]))
    AR=[(xp+20,Y2-1.8*r,ZL),(xp+27,Y2-1.3*r,ZL-1.6*r),(xp+16,Y2-.4*r,ZL-3.8*r),(xp-10,Y2+1*r,ZL-4.6*r),(xp-40,YT+1*r,-1*r)]
    wz=lambda p,f:(p[0],p[1],5.2*r if f else p[2])
    sd=lambda d:(-d[1],d[0],0)
    if k==5:
        h=needle(tuple(E1+d1*(LG-24)),-d1,sd(d1));mk.update(eye=E1,exit=X)
        return K[:-1]+AR+[(E1[0]-2,E1[1]-28,za+14),(E1[0],E1[1]-9,za+12),(E1[0],E1[1],E1[2],1),(E1[0]+2,E1[1]+10,za-13),(E1[0]-6,E1[1]+32,za-14)],h,mk
    P=K[:-1]+AR+[ln1(xp-28)]+[wz(ln1(xp+L*j+dx),j%2) for j in(0,1,2,3) for dx in(-.3*L,.3*L)]+[ln1(xe-24)]
    mk.update(exit=X,ent=ln1(xp-28))
    if k==6:
        h=needle(tuple(T2),-d2,sd(d2));mk.update(eye=E2)
        return P+[X,(E2[0]-8,E2[1]-2,E2[2]+13),(E2[0],E2[1],E2[2],1),(E2[0]+6,E2[1]-8,E2[2]-13),(E2[0]+14,E2[1]-30,E2[2]-14),(E2[0]+18,E2[1]-52,E2[2]-12)],h,mk
    if k==7:
        P+=[(xe-8,Y2+.4*r,(za+zb)/2),ln2(xe-30)]+[wz(ln2(xp+L*j+dx),j==2) for j in(3,2,1,0) for dx in(.3*L,-.3*L)]+[ln2(xp-30),ln2(xp-56)];mk['end']=P[-1]
        return P,None,mk
    return K[:-1]+AR+[ln1(xp-20)],None,mk
CAM={1:(1.55,49,165),2:(1.55,49,165),3:(1.55,49,150),4:(1.55,85,125),5:(1.55,85,160),6:(1.55,85,160),7:(1.55,85,160),8:(1.55,85,160)}
def run(k,S=6):
    name='i_%d'%k;SCN.ZM,SCN.OX,SCN.OY=CAM[k]
    ctrl,h,mk=state(k);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p)
    ik0=I((X1+.02*L-6,yc+2.25*r,.2*r));ik1=I((X1-.36*L,yc-2.0*r,-1.6*r));iN=I(mk['n0'])
    gw=np.ones(N)*SCN.SQ;sh=[(min(ik0,ik1),max(ik0,ik1),.6)]
    if 'kn' in mk:sh.append((iN,I(mk['kn'])+40,.5))
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[iN]
    def cf(s):
        c=np.tile(CREAM,(len(s),1))
        if k<8:t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
        if 'l0' in mk:t=(np.clip((s-dQ[I(mk['l0'])])/6+.5,0,1)*np.clip((dQ[I(mk['l1'])]-s)/6+.5,0,1))[:,None];c=c*(1-t)+hexc('#ECA83C')*t
        return c
    zm=SCN.ZM;g=None
    if h is not None:
        g=SCN.viewhook(h)
        if getattr(h,'needle',False):g.col=hexc('#D3D7DE');g.ocol=hexc('#5A6170')
    im,d=render(700,500,S,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],g,lw_in=1.15);im.save(name+'_raw.png')
    V=lambda p:(SCN.view(np.array([p[:3]],float))[0,:2]*2).round().tolist()
    o={a:V(v) for a,v in mk.items() if a in('n0','kn','eye','exit','ent','end','yo')};o['xp']=V((mk['xp'],Y2,ZL))
    if h is not None:o['tip']=V(h.tip)
    o['last']=V(Q[-1]);pickle.dump(dict(mk=mk,Q=Q,px=o),open(name+'_info.pkl','wb'));print(name,o)
if __name__=='__main__':
    S=6
    for a in sys.argv[1:]:
        if a.startswith('S'):S=int(a[1:]);continue
        run(int(a),S)
