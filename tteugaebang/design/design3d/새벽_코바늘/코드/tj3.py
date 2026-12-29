# 컵받침 15코 x 16줄: tj2a(마무리 전), tj2(마무리 뒤)
from ti import *
Q0='q15.npy'
h=ohook((xe-64,hy,Z4),(1,0,0),gl=420);fg=tailf(xe,y2A,Z4-11*r);c=F4+up_()+rgh(h,xe)+dn_()+fg
P,_=resample(c,r/3);iF=idx(P,fg[2]);iX=idx(P,BD[-1]);i0=idx(P,F4[-1])
if os.path.exists(Q0):Q=np.load(Q0)
else:P,Q,_d=solve_(c,h,it=350,free=(iF-30,len(P)-1),sh=[(iX+4,iF-30,.5)],gap=iX+8);np.save(Q0,Q)
dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];OR=hexc('#D4792A')
def cf(s):
    c=np.tile(CREAM,(len(s),1));t=np.clip((s-dQ[i0])/6+.5,0,1)[:,None];c=c*(1-t)+OR*t;t=np.clip((s-dQ[iX])/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
yb=Q[:20000][:,1].max();xr=Q[:iX,0].max();print('y',yV,yb,'x',xe,xr,len(Q))
# 코 너비를 넓히고 줄 높이를 조금 줄여 거의 네모로. 매듭·짧은 실·바늘 고리는 늘리지 않고 자리만 옮긴다
SX,SY=1.27,.93;XA=xe-20;XB=float(np.percentile(Q[idx(P,F4[0]):iX,0],99.0));YA=yV+10
def warp(q):
    q=np.array(q,float);x,y=q[...,0].copy(),q[...,1].copy()
    q[...,0]=np.where(x<XA,x,np.where(x<XB,XA+(x-XA)*SX,x+(XB-XA)*(SX-1)));q[...,1]=np.where(y<YA,y,YA+(y-YA)*SY);return q
def cam():camto(.40,((xe+370),(yV+500)/1.,Z4),(700,560))
print('폭',XA,XB);Qw=warp(Q);dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Qw,axis=0),axis=1))];cam();ghost(Qw,h,cf,'tj2a',dict(in0=0),{});V=lambda p:(lambda q:[int((q[0]*2-114)/1182*340),int(q[1]*2/1000*290)])(SCN.view(np.array([p[:3]],float))[0]);print('고리',V((xe,y2-40,Z4)),'매듭',V(Qw[150]),'짧은 실',V(Qw[0]))

if os.path.exists('tj1p_info.pkl') and os.path.exists('tail9.npy'):
    B=pickle.load(open('tj1p_info.pkl','rb'))['Q'][0];i=np.where(Q[:,1]>yV+400)[0];CUT=int(i[-1])+1;A=np.load('tail9.npy');M=Q.copy()
    R=np.load('../묶I/q_ref.npy')[1324:1652];R=R-R.mean(0);best=min(range(1200,3200),key=lambda o:np.abs(M[o:o+328]-M[o:o+328].mean(0)-R).mean());print('옆선 고리',best,np.abs(M[best:best+328]-M[best:best+328].mean(0)-R).mean())
    k=6000;sub=M[:k].copy();pin=np.ones(k,bool);pin[best+1:best+326]=False;sub=relax(sub,pin,r,None,it=900,smooth=.2,gapw=np.ones(k)*SCN.SQ,shrink=[(best,best+88,.4,1.05),(best+88,best+181,.4,1.05),(best+181,best+327,.4,1.05)]);M[:k]=sub
    F=np.vstack([A,M[74:CUT],B]);print('이음 간격',np.linalg.norm(np.diff(F,axis=0),axis=1).max());F=warp(F);cam()
    ghost(F,None,lambda s:np.tile(CREAM,(len(s),1)),'tj2',dict(in0=0),{});print('첫 코 매듭',V(F[len(A)+60]),'마지막 코',V((xe,yV,Z4)))
