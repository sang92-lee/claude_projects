# tb11(매듭 옆을 잡고 바늘 넣기) · tb13(실뭉치 쪽 실 당기기) 에 손을 넣는다. 실·바늘은 b.py 와 같은 계산
from hand import *
sys.path[:0]=[D3];os.chdir(SP+'/mid')
import l2ch;l2ch.KNF=D3+'/knot2.npz'
import l2,b
from l2ch import *
import hands as H
YELf=lambda s:np.tile(YEL,(len(s),1));W=l2.W;T_=os.environ.get('T');dst=(lambda n:SP+'/mid/%s_raw.png'%n if T_ else OUT+'/%s_raw.png'%n)
base_f=[W((640,520),-34),W((520,380),-42),W((380,230),-48),W((240,90),-50),W((110,-40),-50),W((-20,-170),-50)]
def sc(n,off,big):
    c='bh_%s.pkl'%n;import pickle
    if not (os.path.exists(c) and os.environ.get('C')):
        cam(1.1,-180,89.5);Q,h,info=solve(0,base_f,off=off,big=big);draw(Q,h,YELf,'bh_'+n,S=int(os.environ.get('S','5')));info.pop('P',None);pickle.dump((Q,info),open(c,'wb'))
    return pickle.load(open(c,'rb'))
if 'tb11' in sys.argv:
    Q,info=sc('tb11',-75,40.);l2.comp('bh_tb11',under=[H.layer('f3',**l2.F3)],over=[H.layer('f3t',**l2.F3)],split=info['dQ'][info['ib']]+8,out_name='tb11h');Image.open('tb11h_raw.png').save(dst('tb11h'))
if 'tb13' in sys.argv:
    Q,info=sc('tb13',None,None);px=np.array([V2(q) for q in Q]);y=float(os.environ.get('Y','400'));i0=info['ib'];j=i0+int(np.argmin(np.abs(px[i0:,1]-y)));M_=px[j]
    for a in os.environ.get('AN','-24').split(','):
        F=dict(k=l2.K3,mir=int(os.environ.get('MIR','1')),ang=float(a),ax=float(M_[0])+8,ay=float(M_[1])+4)
        l2.comp('bh_tb13',under=[H.layer('f3',**F)],over=[H.layer('f3t',**F)],split=info['dQ'][j]+14,out_name='tb13h');Image.open('tb13h_raw.png').save(dst('tb13h' if not T_ else 'tb13h_%s'%a))
