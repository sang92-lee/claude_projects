# ta4y: ta4x(실이 바늘 앞) 와 ta4(홈에 걸림) 사이. 실이 바늘 머리 밑을 지나 뒤로 돌아갔고 아직 느슨하다. 뒷면2/코드/사슬새 와 design3d 의 코드를 한 폴더에 모아 돌린다
import ma4
from ma4 import *
from wr import yoN
CC.hand();fo,S=l2.finger_over();h3=[l2.H.layer('f3',**l2.F3)];t3=[l2.H.layer('f3t',**l2.F3)];tail=np.load('m_ref.npz')['tail']
h=ohook((XR-(50+(OFF-50)*1.45),YH,4.0),(1,0,0),gl=318);ctrl,ex=l2ch.work(0,h,YH,fo,fp=fo[1]);base=ctrl[:-len(fo)];W3=lambda u,v,z,*p:tuple(h.W((u,v,z)))+p
print('r',r,'머리 u v z r');[print(np.round(np.linalg.solve(np.array([h.W((1,0,0))-h.W((0,0,0)),h.W((0,1,0))-h.W((0,0,0)),h.W((0,0,1))-h.W((0,0,0))]).T,s[:3]-h.W((0,0,0))),0),round(s[3],1),end=' ') for s in h.samples(6) if (s[0]-h.tip[0])<75];print()
import os
WAY=eval(os.environ.get('WAY','None')) or [(62,44,-34),(57,8,-25),(52,-18,-20,1),(49,-30,0,1),(48,-18,20,1),(48,2,22,1),(48,18,15,1),(43,31,2,1),(30,36,-12,1),(10,33,-22,1),(-9,20,-27),(-22,0,-30)]   # 뒤로 올라감, 목 위, 앞으로 내려옴, 갈고리 끝 오른쪽, 머리 밑, 머리 뒤 왼쪽
b=np.array(fo[0][:3]);e=np.array(W3(*WAY[-1][:3]));mid=[W3(*w) for w in WAY]+[tuple(e*(1-f)+b*f) for f in(.4,.75)]
R_=np.load('refQ.npy')   # ta4x 를 푼 실(ma4x.py). 검지에 걸친 곳부터는 그 실을 그대로 쓴다
kf=idx(R_,fo[1][:3]);P,pin=resample(base+mid+[tuple(R_[kf])],r/3);i2,i3,ib=l2ch.freeze(P,pin,ex['back']);n0=len(P)
P=np.vstack([P[:-1],R_[kf:]]);pin=np.r_[pin[:-1],np.ones(len(R_)-kf,bool)].astype(bool);print('이음',n0,'고정',int(pin.sum()))
Q=relax(P,pin,r,h,it=420,smooth=.24,shrink=[(i2,i3,.5)]);dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
draw(Q,h,YELf,'ta4y',S=S_);l2.comp('ta4y',under=h3,over=t3,split=dQ[idx(Q,fo[4])]);np.save('ta4y_Q.npy',Q)
# 바늘 자리(화살표 끝을 흐리게 할 곳)
from PIL import ImageDraw
m=Image.new('L',(2800,2000),0);dr=ImageDraw.Draw(m)
for q in SCN.viewhook(h).samples(1):dr.ellipse([(q[0]-q[3])*4,(q[1]-q[3])*4,(q[0]+q[3])*4,(q[1]+q[3])*4],fill=255)
m.resize((1400,1000),1).save('hook_ta4y.png')
