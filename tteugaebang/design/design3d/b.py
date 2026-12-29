# 매듭 짓고 바늘에 걸기(b): 바닥에 놓은 실로 매듭을 짓는 칸(1~8)과, 고리를 바늘에 거는 칸(9~13)
import sys,pickle,shutil,numpy as np
from PIL import Image
import l2
from l2ch import *
import hands as H
YELf=lambda s:np.tile(YEL,(len(s),1))
W=l2.W
FAR=lambda:ohook((5000,286.,4.0),(1,0,0),gl=318)
def flat(st,C=(610,365),R=188,t=0,tail=(290,905),bw=None):
    # 동그라미: 짧은 실이 X(동그라미 바로 아래)에서 밑으로 지나 올라가 한 바퀴 돌고, 실뭉치 쪽 실이 X에서 위로 겹친다
    C=np.array(C,float);p=lambda a,b,z=0,pin=0:W(C+R*np.array([a,b]),z*r,pin)
    ang=lambda d,z=0:p(np.cos(np.radians(d)),np.sin(np.radians(d)),z)
    if st==1:return [W((250,860),0,1),W((420,790),0),W((640,640),0),W((840,470),0),W((1010,330),0),W((1250,200),0),W((1500,90),0,1)]
    X=C+R*np.array([0,1.41]);tl=np.array(tail,float)
    P=[W(tl,0,1),W(tl*.5+X*.5+[-12,6],0),p(0,1.41,-.9)]+[ang(d) for d in (45,0,-45,-90,-135,180,135)]+[p(0,1.41,.9)]
    if st==2:return P+[p(.6,1.95),W((1000,760),0),W((1250,800),0),W((1500,830),0,1)]
    P+=[p(.55,1.95),p(1.05,2.0),p(1.32,1.6),p(1.1,1.15,-1),p(.64,.77,-2)]
    if t==0:P+=[p(.2,.2,-1),p(-.3,-.35,-1)]
    else:
        tip=C+np.array([t*R,-.06*R])
        bw=bw or .4*R;P+=[p(.45,.45,-.3),p(.55,.22,1.5),p(.98,.2,2.3),W(tip+[-1.5*bw,.95*bw],.8),W(tip+[-.45*bw,.85*bw],.7),W(tip,.6,1),W(tip+[-.45*bw,-.85*bw],.7),W(tip+[-1.5*bw,-.95*bw],.8),p(.94,-.34,2.3),p(.3,-.36,1.3),p(-.3,-.42,0)]
    P+=[p(-.77,-.64,-2),p(-1.3,-1.2,-.5),W((200,-60),0),W((20,-240),0,1)]
    return P
def runflat(name,**k):
    cam(1.1,-180,89.5);ctrl=flat(**k);P,pin=resample(ctrl,r/3);Q=relax(P,pin,r,None,it=420,smooth=.18)
    draw(Q,FAR(),YELf,name);shutil.copy(name+'_3d.png',name+'_raw.png');pickle.dump(dict(Q=Q,k=k),open(name+'_info.pkl','wb'));print(name,'끝')
def runloop(name,off,big,tight=False,hand=False):
    cam(1.1,-180,89.5);base_f=[W((640,520),-34),W((520,380),-42),W((380,230),-48),W((240,90),-50),W((110,-40),-50),W((-20,-170),-50)]
    Q,h,info=solve(0,base_f,off=off,big=big);draw(Q,h,YELf,name)
    if hand:
        g=np.array(V2(h.W((300,0,0))));g2=np.array(V2(h.W((200,0,0))));a=float(np.degrees(np.arctan2(g[1]-g2[1],g[0]-g2[0])));F2=dict(k=1.39,mir=0,ang=a,ax=float(g[0]),ay=float(g[1]))
        l2.comp(name,under=[H.layer('f2',**F2)],over=[H.layer('f2t',**F2)])
    else:shutil.copy(name+'_3d.png',name+'_raw.png')
    info.pop('P',None);pickle.dump(dict(info=info,Q=Q,tip=h.tip),open(name+'_info.pkl','wb'));print(name,'끝')
def grip():
    # 바늘 쥐는 법: 바늘과 쥔 손만. 실은 화면 밖으로 치운다
    cam(1.1,25,89.5);h=ohook((X1+.5*L+13-OFF,286.,4.0),(1,0,0),gl=318);Q=np.array([[9000+i*3.,0,0] for i in range(60)]);name='b_10';draw(Q,h,YELf,name)
    g=np.array(V2(h.W((300,0,0))));g2=np.array(V2(h.W((200,0,0))));a=float(np.degrees(np.arctan2(g[1]-g2[1],g[0]-g2[0])));F2=dict(k=1.39,mir=0,ang=a,ax=float(g[0]),ay=float(g[1]))
    l2.comp(name,under=[H.layer('f2',**F2)],over=[H.layer('f2t',**F2)]);pickle.dump(dict(tip=h.tip,F2=F2,g=g),open(name+'_info.pkl','wb'));print(name,'끝',V2(h.tip),g)
JOBS={'b_1':lambda:runflat('b_1',st=1),'b_2':lambda:runflat('b_2',st=2),'b_3':lambda:runflat('b_3',st=3),
 'b_5':lambda:runflat('b_5',st=3,t=1.95),'b_6':lambda:runflat('b_6',st=3,t=2.75),
 'b_8':lambda:runflat('b_8',st=3,t=352.8/40,C=(700,420),R=40,tail=(210,860),bw=52),
 'b_9':lambda:runloop('b_9',-3000,40.),'b_11':lambda:runloop('b_11',-75,40.),'b_12':lambda:runloop('b_12',95,40.),'b_10':grip,'b_13':lambda:runloop('b_13',None,None)}
if __name__=='__main__':
    for nm in sys.argv[1:]:JOBS[nm]()
