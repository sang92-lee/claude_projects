# 키 견주기 tf5 tg6: 이미 푼 모양 그대로, 카메라만 뒤로 빼서 두 줄이 다 보이게
import sys,os,pickle,numpy as np
wh=sys.argv[1]
import mq,mqg,te
from mqg import *
src,k='../묶2/m_f4_7','묶3';D=pickle.load(open({'tf5':'../묶2/m_f4_7_info.pkl','tg6':'../묶3/m_g5_6_info.pkl'}[wh],'rb'))
g=setup('f');S0={'tf5':'../묶2','tg6':'../묶3'}[wh];g.sx0=float(np.load(S0+'/te_sx0_f.npy'));g.e=0
c,h,m=mq.frame(7,g) if wh=='tf5' else g5(6,g);i=dict(D['info']);Q=D['Q'];i.setdefault('dQ',D['dQ'])
zm,ax,ay=dict(tf5=(1.12,960,190),tg6=(1.0,960,190))[wh];SCN.ZM=zm;SCN.OX=SCN.OY=0;v=SCN.view(np.array([[g.xn,h.tip[1],h.tip[2]]],float))[0,:2];SCN.OX=v[0]/zm-ax/2/zm;SCN.OY=v[1]/zm-ay/2/zm
draw(Q,h,col4(i,7 if wh=='tf5' else 3),i,wh,g)
V=lambda p:[int((q-o)*s) for q,o,s in zip((SCN.view(np.array([p],float))[0,:2]*2),(114,0),(340/1182,.29))]
print(wh,'바늘고리',V((g.xn,h.tip[1],h.tip[2])),'아래줄 머리',V((g.xn,YS2,ZL)),'첫코',V((g.xT,g.yT,ZL)))
