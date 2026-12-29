# 뒤집은 뒤 실이 바늘 앞에 놓인 모습 te2y tf2y tg2y: 판·고리·바늘은 앞서 푼 그대로, 새 실만 바늘 앞으로
import os,sys,pickle,numpy as np
import te
from te import *
import hd as HD
CF={'te2y':('../te색','m_te2_1','e'),'tf2y':('../묶2','m_tfw_1','f'),'tg2y':('../묶3','m_tfw_1','f')}
def load(nm):
    d,f,kd=CF[nm];D=pickle.load(open(d+'/'+f+'_info.pkl','rb'));SCN.ZM,SCN.OX,SCN.OY=E.CAM[2] if kd=='e' else HD.CAMF
    g=G_();s=d+'/te_sx0_%s.npy'%kd;g.sx0=float(np.load(s)) if os.path.exists(s) else D['dQ'][D['info']['inx']];g.e=-24 if kd=='e' else 0;g.H=D['H'];return D,g,d+'/'+f+'_raw.png'

# 화면 자리(680x580)와 깊이. 뒤에서 나와 바늘 앞으로 -> 왼쪽 위로
WAY={'te2y':(14,[(437,208,22),(428,188,64,1),(419,152,80,1),(402,112,82),(368,64,81),(318,30,80),(266,-4,78,1),(214,-60,76)]),
     'tf2y':(12,[(452,182,30),(430,164,76,1),(394,128,90,1),(340,90,92),(278,52,90,1),(222,12,88),(176,-34,86,1),(140,-90,86)]),}
WAY['tg2y']=WAY['tf2y']
SM={}
def scr(p):return np.array([p[0]*1182/680+114,p[1]/.58])/2
def go(nm,D,g):
    i=D['info'];Q0=D['Q'];h=ohook(tuple(D['tip']),(1,0,0),gl=420 if nm=='te2y' else 318)
    e=[SCN.view(a[None])[0,:2] for a in np.eye(3)];o=SCN.view(np.zeros((1,3)))[0,:2];A=np.array([e[0]-o,e[1]-o]).T;zc=e[2]-o
    W=lambda p:tuple(np.linalg.solve(A,scr(p)-o-zc*p[2]))+(float(p[2]),)+tuple(p[3:])
    dc,way=WAY[nm];c0=i['inx']+dc;P1,p1=resample([tuple(Q0[c0])]+[W(p) for p in way],r/3);SM[nm]=1;P=np.vstack([Q0[:c0],P1]);pin=np.r_[np.ones(c0,bool),p1].astype(bool);pin[c0-3:c0+1]=True
    Q=relax(P,pin,r,h,it=500,smooth=.15,free=(c0,len(P)-1),gapw=np.r_[np.ones(c0)*SCN.SQ,np.ones(len(P1))])
    j=dict(i);j['dQ']=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];draw(Q,h,colf(j),j,nm,g)
    # 바늘 자리(화살표를 가릴 곳)
    from PIL import ImageDraw
    m=Image.new('L',(2800,2000),0);dr=ImageDraw.Draw(m)
    for q in SCN.viewhook(h).samples(1):dr.ellipse([(q[0]-q[3])*4,(q[1]-q[3])*4,(q[0]+q[3])*4,(q[1]+q[3])*4],fill=255)
    m.resize((1400,1000),1).save('hook_'+nm+'.png')
    v=SCN.view(Q[c0:]);hv=SCN.viewhook(h).samples(1);n=0;bad=0
    for q in v[::2]:
        d=np.hypot(hv[:,0]-q[0],hv[:,1]-q[1]);k=d.argmin()
        if d[k]<hv[k,3]:n+=1;bad+=q[2]<hv[k,2]+hv[k,3]*.9
    print(nm,'바늘과 겹치는 점',n,'그중 앞이 아닌 점',bad)
if __name__=='__main__':
    for nm in sys.argv[1:]:
        D,g,raw=load(nm);go(nm,D,g);a=np.asarray(Image.open(nm+'_raw.png').convert('RGB')).astype(int);b=np.asarray(Image.open(raw).convert('RGB')).astype(int)
        d=np.abs(a-b).max(2)>3;yy,xx=np.nonzero(d);print('차이',len(yy),(xx.min(),yy.min(),xx.max(),yy.max()));Image.fromarray((d*255).astype(np.uint8)).save('d_'+nm+'.png')
