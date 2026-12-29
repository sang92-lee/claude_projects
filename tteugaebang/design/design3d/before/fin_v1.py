# 마무리하기(i): 줄 끝에서 실을 자르고 묶기 -> 돗바늘로 실 끝 숨기기
import sys,pickle,shutil,numpy as np
import scene as SCN
from scene import *
from row import G,ZL,ZF,pull_dn
from sc import ohook,yo2
from r3d import relax,render,resample,Hook,hexc
from e import fabric,mkhook,Y2,YT
LG=230.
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
        tx=xp-100;hy=Y2-52;h,h0=mkhook(tx,hy,ZL);Y=yo2(h,42)
        P=F+SCN.ring_hook(h0,xp,xp-G,xp+G)+PD+[(xp-18,YT,ZL-4*r),(tx+78,hy+50,ZL-1.5*r)]+Y[1:]+[(tx+30,hy-50,ZL-6*r),(tx+22,hy-84,ZL-7*r)]
        mk.update(tip=tx,hy=hy,yo=Y[3]);return P,h,mk
    if k==2:
        h,h0=mkhook(xp+74,Y2-2.6*r-52,ZL)
        lp=[(xp-3,Y2-2.6*r,ZL+2.4*r),(xp,Y2-5*r,ZL),(xp+3,Y2-2.6*r,ZL-2.4*r)]
        dr=[h.W(p) for p in[(39,q+20,q*.7),(37,6,q+1),(36,-q*.7,q*.7),(36,-q-1,0),(36,-q*.7,-q*.7),(37,8,-q-1),(40,q+18,-q-3)]]
        P=F+lp+PD+[(xp-10,YT,ZL-4.5*r),(xp-30,Y2-1*r,ZL-2*r),(xp-26,Y2-2.6*r,ZL),(xp-8,Y2-2.6*r,ZL),(xp+16,Y2-2.6*r,ZL)]+[tuple(p) for p in dr]
        mk.update(tip=xp+74,hy=Y2-2.6*r-52);return P,h,mk
    lp=[(xp-2,Y2-1.6*r,ZL+1.5*r),(xp,Y2-3*r,ZL),(xp+2,Y2-1.6*r,ZL-1.5*r)]
    K=F+lp+PD+[(xp-10,YT,ZL-4.5*r),(xp-28,Y2-.6*r,ZL-2*r),(xp-22,Y2-1.6*r,ZL),(xp,Y2-1.5*r,ZL),(xp+20,Y2-1.8*r,ZL)]
    mk['kn']=(xp,Y2-3*r,ZL)
    if k==3:return K+[(xp+50,Y2-50,ZL+4),(xp+80,Y2-130,ZL),(xp+96,Y2-230,ZL-6),(xp+100,Y2-330,ZL-8)],None,mk
    if k==4:
        E=np.array([xp+50,Y2-150,ZL+10]);h=needle((E[0]+LG-24,E[1],E[2]),(-1,0,0));mk['eye']=E
        return K+[(xp+48,Y2-50,ZL+8),(E[0]-6,E[1]+50,E[2]+14),(E[0],E[1]+10,E[2]+13),(E[0],E[1],E[2],1),(E[0]+3,E[1]+12,E[2]-14),(E[0]+8,E[1]+60,E[2]-18),(E[0]+10,E[1]+100,E[2]-18)],h,mk
    y1=YT+1.0*r;y2=YT+3.2*r;zb=1.0*r;zf=5.2*r;xu=xp+2.5*L;sl=.6
    CU=[(xp+30,Y2-3*r,ZL+r),(xp+22,Y2-4.6*r,ZL+2.5*r),(xp-10,Y2-4.6*r,ZL+3*r),(xp-38,Y2-2*r,ZL+2*r)]
    if k==5:
        # 돗바늘: 왼쪽 뒤에서 들어가 코 둘의 다리 뒤를 지나 셋째 코 앞으로 끝이 나온다
        h=needle((xp+2.6*L,y1,3*r+sl*1.4*L),(-1,0,-sl));E=h.eye;mk['eye']=E
        return K+CU+[(xp-50,Y2+1*r,ZL),(E[0]-8,E[1]-30,E[2]+20),(E[0],E[1]-10,E[2]+13),(E[0],E[1],E[2],1),(E[0]+2,E[1]+10,E[2]-13),(E[0]-2,E[1]+34,E[2]-14)],h,mk
    P=K+CU+[(xp-46,Y2+1*r,3*r),(xp-40,y1-.4*r,zb+.6*r),(xp-26,y1,zb),(xp,y1,zb),(xp+.9*L,y1,zb),(xp+1.3*L,y1,3*r),(xp+1.75*L,y1,zf),(xu-6,y1,zf),(xu+8,(y1+y2)/2,zf)]
    mk['in']=(xp-26,y1,zb);mk['turn']=(xu+8,(y1+y2)/2,zf);mk['out']=(xp+1.75*L,y1,zf)
    if k==6:
        h=needle((xp-1.7*L,y2,3*r-sl*2.9*L),(1,0,sl));E=h.eye;mk['eye']=E
        return P+[(xu-4,y2,zf+2),(E[0]+16,E[1],E[2]+8),(E[0],E[1],E[2],1),(E[0]-6,E[1]+4,E[2]-10)],h,mk
    P+=[(xu-6,y2,zf),(xp+1.75*L,y2,zf),(xp+1.3*L,y2,3*r),(xp+.9*L,y2,zb),(xp,y2,zb)]
    if k==7:P+=[(xp-30,y2,zb-.5*r),(xp-54,y2-.4*r,zb)];mk['end']=P[-1]
    else:P+=[(xp-8,y2,zb)]
    return P,None,mk
CAM={1:(1.55,49,165),2:(1.55,49,165),3:(1.55,49,150),4:(1.55,49,125),5:(1.55,49,150),6:(1.55,49,165),7:(1.55,49,165),8:(1.55,49,165)}
def run(k,S=6):
    name='i_%d'%k;SCN.ZM,SCN.OX,SCN.OY=CAM[k]
    ctrl,h,mk=state(k);P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p)
    ik0=I((X1+.02*L-6,yc+2.25*r,.2*r));ik1=I((X1-.36*L,yc-2.0*r,-1.6*r));iN=I(mk['n0'])
    gw=np.ones(N)*SCN.SQ;sh=[(min(ik0,ik1),max(ik0,ik1),.6)]
    if 'kn' in mk:sh.append((iN,I(mk['kn'])+40,.5))
    Q=relax(P,pin,r,None if k in(5,6) else h,it=700,smooth=.12,shrink=sh,gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[iN]
    def cf(s):
        c=np.tile(CREAM,(len(s),1))
        if k<8:t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
        return c
    zm=SCN.ZM;g=None
    if h is not None:
        g=SCN.viewhook(h)
        if getattr(h,'needle',False):g.col=hexc('#D3D7DE');g.ocol=hexc('#5A6170')
    im,d=render(700,500,S,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],g,lw_in=1.15);im.save(name+'_raw.png')
    V=lambda p:(SCN.view(np.array([p[:3]],float))[0,:2]*2).round().tolist()
    o={a:V(v) for a,v in mk.items() if a in('n0','kn','eye','in','turn','end','yo','out')};o['xp']=V((mk['xp'],Y2,ZL))
    if h is not None:o['tip']=V(h.tip)
    o['last']=V(Q[-1]);pickle.dump(dict(mk=mk,Q=Q,px=o),open(name+'_info.pkl','wb'));print(name,o)
if __name__=='__main__':
    S=6
    for a in sys.argv[1:]:
        if a.startswith('S'):S=int(a[1:]);continue
        run(int(a),S)
