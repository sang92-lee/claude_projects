# 마무리(네 줄 판): 공통 도구
import os,sys,pickle
import ts
from ts import *
import fin as FN
from fin import needle
B4=pickle.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),os.environ.get('PANEL','dc4.pkl')),'rb'));F4=B4['P'];xe,yV,Z4,gg=B4['xe'],B4['yV'],B4['ZL2'],B4['gg'];BD=[tuple(p) for p in B4['Bd']];y2=yV-2.3*r;y2A=B4['y2A']
hy=y2-46;MZ=hexc('#D3D7DE')
def up_():return [(xe-gg,yV,Z4),(xe-gg,y2+4,Z4)]
def dn_():return [(xe+gg,y2+4,Z4),(xe+gg,yV,Z4)]+BD
def rgh(h,x):q=21.5;return ring(h,x-h.tip[0],x-h.tip[0]-gg,x-h.tip[0]+gg)
def solve_(ctrl,h,ref=None,j=None,free=None,sh=(),it=700,hole=None,gap=None):
    P,pin=resample(ctrl,r/3);N=len(P)
    if ref is not None:
        P[:j]=ref[:j];pin[:j]=True
        if hole is not None:pin[:j]&=~hole(P[:j])
    gw=np.ones(N);gw[:gap or N]=SCN.SQ
    Q=relax(P,pin,r,h,it=it,smooth=.12,shrink=list(sh),gapw=gw,**(dict(free=free) if free else {}));return P,Q,np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
if 'sc' in os.environ.get('PANEL','') and not os.environ.get('RAWBD'):BD=[BD[0],BD[1],(xe+gg+2,y2+30,Z4-5*r)]
