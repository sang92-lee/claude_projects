# 사슬·편물 끝의 작은 매듭 = 큰 매듭(knot2.npz)을 화면에서 그대로 눕힌 것 -> knot_s.npz (A: 짧은 실~왼쪽 다리, B: 오른쪽 다리~뒤로 빠지는 실)
import os;os.environ['MKKNOT']='1'
import sys,numpy as np
import scene as SCN
from scene import *
import l2ch
from l2ch import KC,KA_,KB_,KN_,KMA,KMB
from r3d import relax,render,resample
z=np.load('knot2.npz');CS=np.array([X1+float(os.environ.get('CX','-14')),yc+float(os.environ.get('CY','0')),float(os.environ.get('CZ','0'))]);SE=float(os.environ.get('SE','12'))
o=SCN.rot(np.zeros((1,3)))[0];RV=np.array([SCN.rot(e[None])[0]-o for e in np.eye(3)]).T      # 카메라 돌림(보는 쪽 좌표)
va=RV@KA_;vx=RV@np.array([1.,0,0]);ang=np.arctan2(vx[1],vx[0])-np.arctan2(va[1],va[0])+np.radians(float(os.environ.get('DA','0')))
c,s=np.cos(ang),np.sin(ang);Rz=np.array([[c,-s,0],[s,c,0],[0,0,1]]);M=RV.T@Rz@RV
T=lambda P:(P-KC)@M.T+CS
def smax(P):return (P-KC)@KA_
A,B=z['A'],z['B'];sa=smax(A);sb=smax(B)
# 짧은 실: 매듭 뒤로 들어가는 자리(마지막으로 s<-22 인 앞쪽)부터 쓰고 그 앞은 왼쪽 아래로 늘어뜨린다
ib=int(np.argmin(((A-np.array(l2ch.KP(-5,0,-l2ch.KQZ-.2*r)))**2).sum(1)));i0=ib
while sa[i0]>float(os.environ.get('S0','-14')) and i0>0:i0-=1
iA=len(A)-1
while sa[iA]>SE:iA-=1
iB=0
while sb[iB]>SE:iB+=1
KA=T(A[i0:iA+1]);KB=T(B[iB:]);d=KA[0]-KA[6];d/=np.linalg.norm(d)
print('ang',np.degrees(ang),'tail start',KA[0],'dir',d,'legs',KA[-1],KB[0],'back end',KB[-1])
p=KA[0]+d*14;q=p+np.array([-20,14,2.])
Z=[(X1-122,yc+112,0,1),(X1-96,yc+66,-2),tuple(q),tuple(p)]
P1=chain_loop(X1);mid=P1[2:9]
C=Z+[tuple(v)+(1,) for v in KA[::3]]+mid+[tuple(v)+(1,) for v in KB[::3]]+P1[12:]
for i in range(1,4):C+=chain_loop(X1+L*i)
C+=[(X1+4*L,yc,0,1)]
P,pin=resample(C,r/3);f=lambda p:idx(P,p)
j0,jA,jB,jC=f(KA[0]),f(KA[-1]),f(KB[0]),f(KB[-1]);m=5
P[j0:jA+1]=l2ch._rs(KA,jA-j0+1);P[jB:jC+1]=l2ch._rs(KB,jC-jB+1);pin[j0:jC+1]=False;pin[j0+4:jA-m]=True;pin[jB+m:jC-6]=True
Q=relax(P,pin,r,None,it=520,smooth=.18)
print('n',j0,jA,jB,jC)
np.savez('knot_s.npz',A=np.r_[Q[:jA-m:2],Q[jA-m:jA-m+1]],B=np.r_[Q[jB+m:jC-4:2],Q[jC-4:jC-3]],KC=CS,KA=M@KA_,KB=M@KB_,KN=M@KN_)
if __name__=='__main__':
    SCN.ZM=2.6;S=3;cc=SCN.rot(np.array([[X1+10,yc,0.]]))[0];SCN.OX=cc[0]-350/SCN.ZM;SCN.OY=cc[1]-250/SCN.ZM
    render(700,500,S,[(SCN.view(Q),r*SCN.ZM,lambda s:np.tile(CREAM,(len(s),1)))],None,out='zs_knot.png')
