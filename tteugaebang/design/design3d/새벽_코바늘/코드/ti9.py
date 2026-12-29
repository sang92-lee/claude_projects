# 처음 짧은 실 숨기기 ti9a~ti9e, 전체 ti8.  WV=1: 드나들기, 0: 뒤로만
import ti1
from ti1 import *
ti1.LN=LN=400.
W_V=int(os.environ.get('WV','1'));REF60=np.array([282.6878,520.9329,88.8169]);SH9=np.zeros(3)
if ti1.SC_:SH9=REF60-QF[60];QF=(QF+SH9)[:21000]
QFE=len(QF) if ti1.SC_ else None
K0=74;X0=QF[60][0];XX=lambda u:X0-u*L
YB=559
CAM9=lambda:camto(1.15,(X0,QF[60][1],QF[60][2]),(1105,470))
KNZ=134
if W_V:NZ=([-3,1.1,1.55,1.85,2.25,2.55,2.85,3.25,3.55,3.85,4.25,4.55,4.85,5.25,5.55,5.85,6.25,6.55,6.95,12],[KNZ,KNZ,88,44,44,88,122,122,88,44,44,88,122,122,88,44,44,88,124,124])
else:NZ=([-3,1.1,1.55,1.95,6.15,6.55,6.95,12],[KNZ,KNZ,88,46,46,88,124,124])
nz=lambda x:float(np.interp((X0-x)/L,*NZ))
PT=lambda u,dy=0:(XX(u),YB+dy,nz(XX(u)))
YEL_=YEL
def tail(nm):
    k0=tuple(QF[K0]);m={}
    if nm=='ti9a':return None,None,m
    if nm=='ti9b':
        E=np.array([X0+4,668.,104.]);h=ndl((E[0]-(LN-24),E[1],E[2]),(1,0,0),None);E=h.eye;m.update(eye=E,tip=h.tip)
        return [(E[0]+16,E[1]+52,E[2]-18),(E[0]+10,E[1]+26,E[2]-16),(E[0]+3,E[1]+8,E[2]-13),(*E,1),(E[0]+10,E[1]-10,E[2]+12),(X0+40,632,96),(X0+37,592,90),(X0+26,556,87),(X0+6,532,87)],h,m
    lp=[(273,540,100),(273,566,112),(259,590,128),(XX(.85),587,133)]
    if nm=='ti9c':
        h=ndl((XX(7.6),YB,0),(1,0,0),nz);E=h.eye;m.update(eye=E,tip=h.tip,into=PT(1.55),out=PT(6.55))
        return [(E[0]-26,E[1]+66,E[2]+8),(E[0]-18,E[1]+38,E[2]+16),(E[0]-4,E[1]+11,E[2]+14),(*E,1),(E[0]+4,E[1]-12,E[2]-13),(X0+14,541,96)],h,m
    end=6.45 if nm=='ti9f' else 6.7
    if nm=='ti9g':
        # 바늘 끝을 매듭 왼쪽 첫 틈에 막 댄 순간: 바늘은 판 앞에 떠 있고 오른쪽 아래에서 비스듬히 들어온다
        tp=np.array([XX(1.5),YB+1,128.]);dv=nrm(np.array([1.,.32,0]));h=ndl(tp,dv,None);E=h.eye;m.update(tip=h.tip,eye=E,into=PT(1.55))
        return [(XX(.9)+250,690,140),(XX(.9)+190,672,138),(X0+90,632,120),(X0+46,585,104),(X0+20,541,94)],h,m
    path=[PT(u) for u in np.arange(1.2,end,.35)];m.update(into=PT(1.55),out=PT(6.55),cut=(XX(6.72),YB+22,120))
    if nm=='ti9f':return path[::-1]+lp[::-1],None,m
    # 늘어진 실 끝: 나온 자리에서 꺾이지 않는 한 줄 곡선
    V=lambda q:SCN.view(np.array([q],float))[0,:2]*2
    o=V((0,0,0));A=np.array([V((1,0,0))-o,V((0,1,0))-o]).T;e=V((0,0,1))-o
    DD=lambda p,z:tuple(np.linalg.solve(A,np.array(p,float)-o-e*z))+(z,1)
    a=V((XX(6.62),YB+12,124));B=[a,a+(26,44),np.array((446.,790.)),np.array((421.,900.))];print('a',a)
    dr=[DD(B[0]*(1-t)**3+3*B[1]*t*(1-t)**2+3*B[2]*t*t*(1-t)+B[3]*t**3,float(np.interp(t,[0,.6,1],[124,132,134]))) for t in np.linspace(1,.03,18)]
    return dr+path[::-1]+lp[::-1],None,m
def tidy(B):
    # 판 왼쪽 아래 옆선의 늘어진 고리를 팽팽하게(ti8만)
    pin=np.ones(len(B),bool);pin[1325:1650]=False;gw=np.ones(len(B));gw[:20160]=SCN.SQ
    return relax(B,pin,r,None,it=900,smooth=.2,gapw=gw,shrink=[(1324,1412,.4,1.05),(1412,1505,.4,1.05),(1505,1651,.4,1.05)])
def run9(names):
    for nm in names:
        CAM9();c,h,m=tail(nm)
        if c is None:Q=QF.copy();n=K0
        else:
            P1,p1=resample(c+[tuple(QF[K0])],r/3);P=np.vstack([P1[:-1],QF[K0:]]);n=len(P1)-1;pin=np.r_[p1[:-1],np.ones(len(QF)-K0,bool)].astype(bool);iu=idx(P,PT(1.9)) if nm in('ti9d','ti9e','ti9f') else None;Q=relax(P,pin,r,h,it=600,smooth=.12,free=(0,n) if iu is None else (0,iu),shrink=[] if iu is None else [(iu,n+1,.35,1.06)],gapw=np.r_[np.ones(n),np.ones(len(QF)-K0)*SCN.SQ])
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[n];iF=len(Q)-6 if ti1.SC_ else len(Q)-(len(QF)-idx(QF,F4[-1]))
        Q=Q[:iF+6]
        if nm=='ti9f' and ti1.SC_:np.save('tail9.npy',Q[:n]-SH9);continue
        if nm=='ti9f':
            B=pickle.load(open('ti7b_info.pkl','rb'))['Q'][0];B=tidy(B);Q=np.vstack([Q[:n],B[K0:]]);camto(.80,(0,380,80),(715,505));draw2([(Q,lambda s:np.tile(CREAM,(len(s),1)))],None,'ti8',None,{});continue
        def cf(s):
            c=np.tile(CREAM,(len(s),1));t=np.clip((sN-s)/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
        CAM9();post=(lambda im:scis(im,px(m['cut']),32,26)) if nm=='ti9e' else None
        draw2([(Q,cf)],h,(ti1.TJ.get(nm,nm) if ti1.SC_ else nm)+os.environ.get('SFX',''),post,dict(knot=QF[150],last=Q[0],**{k:m[k] for k in('tip','eye','out','into','cut') if k in m}))
if __name__=='__main__':run9(sys.argv[1:])
