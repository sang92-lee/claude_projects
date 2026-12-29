# 세어 보기 퀴즈 그림 6장: 사슬 줄 2장, 짧은뜨기 판 4장. 실제 개수대로 만들고 짚을 자리(marks)를 같은 좌표에서 계산한다
import sys,json,pickle,numpy as np
import scene as SCN
from scene import *
from row import chain_base,rise,G,ZL
from r3d import relax,render,resample,hexc
import j as J
CRE=hexc('#EBDCBC');PITQ=float(__import__('os').environ.get('PITQ','45'))
def V(p):return [int(round(v)) for v in SCN.view(np.array([p],float))[0,:2]*2]
def cam_for(Q,margin,extra=()):
    R=SCN.rot(np.vstack([Q]+[np.array([e],float) for e in extra]));lo=R[:,:2].min(0)-margin;hi=R[:,:2].max(0)+margin
    zm=min(586/(hi[0]-lo[0]),500/(hi[1]-lo[1]));c=(lo+hi)/2;SCN.ZM=zm;SCN.OX=c[0]-350/zm;SCN.OY=c[1]-250/zm;return zm
def draw(Q,name,S):
    zm=SCN.ZM;im,d=render(700,500,S,[(SCN.view(Q),r*zm,lambda s:np.tile(CRE,(len(s),1)))],SCN.viewhook(J.FAR()),lw_in=1.0);im.save(name+'_raw.png')
def chain(name,n,S):
    xe=X1+L*n
    # 사슬 n개, 끝은 마지막 고리로 실 끝을 빼서 짧게 남긴 모양(바늘 없음)
    ctrl=chain_base(n)+rise(xe)+[(xe+14,yc-w-3.2*r,1.5*r),(xe+34,yc-w-5*r,0),(xe+60,yc-w-9*r,-r),(xe+80,yc-w-14*r,-r)]
    P,pin=resample(ctrl,r/3);ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
    Q=relax(P,pin,r,None,it=400,smooth=.18,shrink=[(min(ik0,ik1),max(ik0,ik1),.6)])
    cam_for(Q,30);draw(Q,name,S)
    return [V((X1+L*(i+.55),yc,0))+[i+1] for i in range(n)]
def board(name,m,rows,S,what):
    n=m+1;HH=0.;ctrl=J.square(n,rows,HH,flat=True);P,pin=resample(ctrl,r/3);N=len(P)
    ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r+ZL));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r+ZL))
    Q=relax(P,pin,r,None,it=200,smooth=.12,shrink=[(min(ik0,ik1),max(ik0,ik1),.6)],gapw=np.ones(N)*SCN.SQ)
    Q=Q[min(ik0,ik1)+6:];SCN.PIT=np.radians(PITQ);SCN.YAW=np.radians(15)
    xe=X1+L*n;xm=[X1+L*(n-2-k)+.74*L for k in range(m)];ys=[];YS=yc-w
    for jj in range(rows):
        y2=YS-5.55*r-HH-2.3*r;ys.append((YS,y2));YS=y2
    xr=xm[0]+3.4*r+5.2*r+30;ytop=ys[-1][1]-6.5*r
    ext=[(xr+20,ys[0][0],ZL),(xr+20,ys[-1][1],ZL)] if what=='row' else [(xm[0],ytop-14,ZL),(xm[-1],ytop-14,ZL)]
    cam_for(Q,24,ext)
    if not __import__('os').environ.get('NODRAW'):draw(Q,name,S)
    # 줄마다 다리 고리(물방울 칸)의 한가운데 높이·깊이에 맞춘다
    if what=='row':return [[V((xr,a-4.4*r,ZL+4.1*r))[0],int(round(V((xr,a-4.4*r,ZL+4.1*r))[1]+67*SCN.ZM)),i+1] for i,(a,b) in enumerate(ys)]   # +67*배율: 그림에서 물방울 칸 한가운데에 오도록 맞춘 값
    xs=sorted([x-1.0*r for x in xm]) if rows%2==1 else sorted([2*((xm[0]+xm[-1])/2)-(x-1.0*r) for x in xm])
    return [V((x,ytop,ZL))+[i+1] for i,x in enumerate(xs)]
JOBS=dict(q1=lambda S:chain('q_1',8,S),q2=lambda S:chain('q_2',13,S),q3=lambda S:board('q_3',10,5,S,'row'),q4=lambda S:board('q_4',10,8,S,'row'),
          q5=lambda S:board('q_5',12,11,S,'row'),q6=lambda S:board('q_6',14,6,S,'st'))
if __name__=='__main__':
    a=sys.argv[1:];S=6
    if a and a[0].startswith('S'):S=int(a[0][1:]);a=a[1:]
    M=pickle.load(open('q_marks.pkl','rb')) if __import__('os').path.exists('q_marks.pkl') else {}
    for k in a or list(JOBS):M[k]=JOBS[k](S);print(k,len(M[k]),SCN.ZM);pickle.dump(M,open('q_marks.pkl','wb'))
