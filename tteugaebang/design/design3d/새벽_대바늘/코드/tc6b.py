# 사슬 하나 뜬 뒤, 집는 곳을 새 고리 바로 밑으로 옮긴 손. 손은 화면에서 c1 과 같은 자리, 뜬 것이 그만큼 내려간다
from hand import *
sys.path[:0]=[D3+'/뒷면2/코드/사슬새',D3,D3+'/뒷면2/코드'];os.chdir(SP+'/mid')
import r3d,scene
import l2ch;l2ch.KNF=D3+'/knot2.npz'
import l2,m as MM
from l2ch import *
import hands as H
YELf=lambda s:np.tile(YEL,(len(s),1))
cam(1.1,-180,89.5);k0=np.array(V2((X1,yc,0)));PY=float(os.environ.get('PY','352'));PX=float(os.environ.get('PX','%g'%(MM.CX-11)))
p=np.array(V2((PX,PY,0)));cam(1.1,-180+(p[0]-k0[0])/2.2,89.5+(p[1]-k0[1])/2.2)
fo,S_=l2.finger_over();Q,h,info=MM.solve_m(7,fo)
dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];draw(Q,h,YELf,'tc6b',S=int(os.environ.get('S','4')))
l2.comp('tc6b',under=[H.layer('f3',**l2.F3)],over=[H.layer('f3t',**l2.F3)],split=dQ[idx(Q,fo[4])])
import shutil;shutil.copy('tc6b_raw.png',(SP+'/mid/tc6b_t.png') if os.environ.get('T') else OUT+'/tc6b_raw.png')
