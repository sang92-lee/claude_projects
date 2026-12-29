# 움직임: '두 손으로 잡기' 3번 — 세운 검지를 실뭉치 실 밑으로 넣어 들어 올린다 (a_2 상태 -> a_3 상태)
# 검지는 손 그림(h-f3)의 검지 조각을 뿌리 마디에서 돌려 움직인다. 매듭·바늘·첫 고리는 고정
import sys,os,shutil,numpy as np
from PIL import Image
import l2,l2ch,fing as FG
from l2ch import *
import c as CC
S_=int(os.environ.get('S','6'));W=l2.W
ANG={1:0,2:-33,3:-15,4:-5,5:0};PV=FG.BASE-FG.NV*60+FG.D*25
Y0=[W((640,520),-34),W((520,380),-42),W((380,230),-48),W((240,90),-50),W((110,-40),-50),W((-20,-170),-50)]   # 아직 검지에 안 걸린 실(검지 뒤쪽)
def fover(ang):
    C=FG.rot2(l2.C,ang,PV);a=np.radians(ang);R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]);d=R@np.array(l2.d);nv=R@np.array(l2.nv);S=C+nv*50
    return [W(C-nv*62+d*(-14),14),W(C-nv*30+d*(-4),30,1),W(C,34,1),W(C+nv*30+d*2,26,1),W(S+d*2,2,1),W(S+nv*40+d*4,-30),W((300,170),-45),W((170,60),-50),W((40,-50),-50),W((-90,-160),-50)]
import ma4
def run(ks):
    CC.hand();lay=l2.H.layer('f3',**l2.F3);t3=[l2.H.layer('f3t',**l2.F3)];fo0,_=l2.finger_over()
    for k in ks:
        name='m_a3_%d'%k
        if k==5:
            for e in('_raw.png','_3d.png'):shutil.copy('m_a4_1'+e,name+e)       # 마지막 장 = 4번 재생의 첫 장(같은 그림)
            print(name,'= m_a4_1');continue
        if k<=3:
            ctrl,h,ex=ma4.build(1,fo0);ctrl=ctrl[:ctrl.index(ex['back'])+1]+Y0;Q,info=ma4.solve_ctrl(ctrl,h,ex,Y0[1])
            dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sp=None if k==3 else dQ[info['ib']]+8
        else:
            fo=fover(ANG[k]);ctrl,h,ex=ma4.build(1,fo);Q,info=ma4.solve_ctrl(ctrl,h,ex,fo[1])
            dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sp=dQ[idx(Q,fo[4])]
        l2ch.draw(Q,h,ma4.YELf,name,S=S_);l2.comp(name,under=[FG.finger_layer(lay,ANG[k],pv=PV)],over=t3,split=sp);print(name,'끝',flush=True)
if __name__=='__main__':run([int(a) for a in sys.argv[1:]] or [1,2,3,4,5])
