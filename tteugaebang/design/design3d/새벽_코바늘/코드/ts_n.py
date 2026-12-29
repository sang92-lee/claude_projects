# 짧은뜨기 둘째 줄 끝내기: ts1 마지막 코에 넣기 / ts2 둘째 줄 10코 완성 / ts3 사슬 1개 / ts4 사슬 2개, m_ts 1..7, f1_2줄
# 판은 ts2를 한 번 풀어 굳힌 것(ts_ref.npy)을 모든 장이 같이 쓴다
import os;os.environ['KB']='1'
import te
from te import *
from wr import yoN,BGN
LOOPC=hexc('#D4792A')
E.base_dn=pull_dn      # 여기서는 사슬을 앞에서 보므로 원래 밑동을 쓴다
NC=int(os.environ.get('NC','11'));M=NC-1;ROW2=hexc('#F1D592');ZL2=ZL+2.1*r+ZL-r;TR=np.array([0,Y22-Y2,ZL2-ZL])
F1,xm1=fabric(NC);xp=xm1[-1];F1=flip(F1,xp);XN=[xp-.25*L-L*j for j in range(M)];xl=XN[-1]
fl=lambda p:(2*xp-p[0],p[1],2*ZL-p[2])
def row2():
    """기둥 사슬 1개 + 둘째 줄 M코. -> 점들(마지막 코의 당겨 올린 다리까지), 코마다 끝난 자리"""
    os.environ['KB']='1';T,xT=tch(xp);T=T[:-3]+[(xp+G,Y2,ZL),(xp+4,Y2+1.0*r,ZL-1.7*r),(xp-G,Y2+.7*r,ZL-3.6*r)];T=flip(T,xp);xT=2*xp-xT;x=XN[0]
    P=list(F1)+T;n0=len(P)
    P+=[(xT-.5*r,Y2-.5*r,ZL+4.6*r),(xT,YTc+2.6*r,ZL+2.9*r),(xT-G,YTc+.8*r,ZL+.6*r),(xT-G,YTc-1.5*r,ZL)]
    P+=[(xT-G,YTc-3*r,ZL+1*r),(xT-G+2,Y22+1.6*r,ZL2+1.2*r)]+zm2(vhead(x,Y22))+[(xT+G+2,Y22+1.8*r,ZL2-1.6*r),(xT+G,YTc-3*r,ZL+.6*r)]
    P+=[(xT+G,YTc-1.5*r,ZL),(xT+G,YTc+.8*r,ZL-.6*r),(xT+G+3,YTc+2.2*r,ZL-3.2*r),(xT+G,YTc+1*r,ZL-5.5*r),(xT-2,Y2+.6*r,ZL-5.6*r)]+zm2(legs(x,YS2))+zm2(pull_up(x,YS2))
    ends=[len(P)]
    for k in range(1,M):
        a=XN[k-1];x=XN[k]
        P+=zm2([(a-G,Y22-1.4*r,ZL+.7*r),(a-3.7*r,Y22-1.2*r,ZL+1.8*r)]+vhead(x,Y22)+[(a-3.7*r,Y22-1.2*r,ZL-1.8*r),(a+G,Y22-1.4*r,ZL-.7*r)]+pull_dn(a,YS2)+legs(x,YS2)+pull_up(x,YS2));ends.append(len(P))
    return P,ends,n0
R2,ENDS,N0=row2()
def tr(P):return [tuple(np.array(p[:3])+TR) for p in P]
def tailf(x,y,z):return fingL(x,y,z)
def yarn(h,x):
    t0,hy,hz=h.tip;zb=hz-10*r;Y=yoN(h)
    return [(t0+60,hy+50,hz-4.6*r)]+Y+[(t0+4,hy-34,hz-6*r),(t0-10,hy-84,zb),(t0-18,hy-160,zb),(t0-22,hy-240,zb),(t0-24,hy-330,zb)],Y
def scene_(k):
    """k: 1 ts2 / 2 실 걸기 / 3 빼냄 / 4 ts3 / 5 실 걸기 / 6 빼냄 / 7 ts4"""
    nc={1:0,2:0,3:0,4:1,5:1,6:1,7:2}[k];mk={}
    P=list(R2);mk['up']=P[-1]
    if nc==0:x,y,z=xl,Y22,ZL2;In=[];Out=zm2(pull_dn(xl,YS2))[1:]
    else:
        C,cx,cy=HD.chains(xl,nc);P+=tr(C);x=cx[-1];y=cy[-1]+TR[1];z=ZL2;In=tr(HD.enter(cx[-1],cy[-1],cy[-1]+HD.DH-.5*r));Out=tr(HD.leave(cx[-1],cy[-1]))
    mk['n0']=In[2] if In else P[-3]
    if k in(3,6):      # 새 고리가 바늘 홈에 걸린 채 앞 고리 속에서 막 빠져나왔다
        h=ohook((x+20,y-52,z),(1,0,0),gl=420);hy=y-52;zb=z-10*r
        P+=In+[(x-G,hy+35,z+19)]+[(x-G+1,hy+2,z+21.5),(x,hy-15.5,z+15.5),(x+1,hy-21.5,z),(x+2,hy-15.5,z-15.5),(x+G-1,hy+2,z-21.5),(x+G,hy+35,z-19)]+Out
        PU=[(x-34,y-6,z-42),(x-46,hy+40,z-30),(x-30,hy+13,z-8),(x,hy+7,z)];PD=[(x,hy-7,z),(x-28,hy-10,z-10),(x-44,hy-24,z-28)]
        fg=[(x-66,hy-44,zb+r),(x-90,hy-78,zb),(x-112,hy-140,zb),(x-128,hy-220,zb),(x-140,hy-310,zb),(x-150,hy-400,zb)]
        mk['ex']=Out[-1];mk['fp']=fg[2];mk['drag']=1;return P+PU+BGN(h,True)+PD+fg,h,mk
    else:
        off={2:112,5:112}.get(k,64);h=ohook((x-off,y-52,z),(1,0,0),gl=420);P+=In+ring(h,off,off-G,off+G)+Out
    mk['ex']=Out[-1]
    if k in(2,5):fg,Y=yarn(h,x);mk['yo']=Y[3];mk['fp']=fg[-4]
    else:fg=tailf(x,y,z-11*r);mk['fp']=fg[2]
    return P+fg,h,mk
def scene1():
    """둘째 줄 M-1코까지 뜨고, 마지막 코의 두 가닥 밑으로 바늘이 들어가 뒤로 나온 모습"""
    P=list(R2[:ENDS[M-2]]);x=XN[M-2];H=np.array([xl-8,YS2+.62*w,ZL]);d=D1;a=122;h=ohook(H-a*d,d,gl=330);u=a+82
    top=P[-1];z=ZL2;Rg=ring(h,u,u-6,u+8,toward=(x,Y22-1.2*r,z+2.2*r))
    N=[(x-G,Y22-1.6*r,z+1.4*r),(x-G+1,Y22-2.0*r,z+2.8*r)]+Rg+[(x+G+4,Y22-2.0*r,z+2.8*r),(x+G,Y22-1.6*r,z+1.4*r)]
    fg=tailf(x,Y22,z-11*r);Out=zm2(pull_dn(x,YS2))[1:]
    return P+N+Out+fg,h,dict(up=top,n0=P[-3],ex=Out[-1],fp=fg[2],H=H)
def ref2():
    if os.path.exists('ts_ref.npy'):return np.load('ts_ref.npy')
    c,h,m=scene_(1);Q,_=solve2(c,h,m,None);np.save('ts_ref.npy',Q);return Q
def solve2(ctrl,h,m,ref,upto=None):
    P,pin=resample(ctrl,r/3);N=len(P);I=lambda p:idx(P,p);iF=I(m['fp']);iX=I(m['ex']);iU=I(m['up'])
    gw=np.ones(N);gw[:iX+8]=SCN.SQ;a=I(m['yo']) if 'yo' in m else iX
    if ref is not None:
        j=iU-10;P[:j]=ref[:j];pin[:j]=True
        if 'H' in m:pin[:j]&=np.linalg.norm(P[:j]-m['H'],axis=1)>46
        P[j:j+30]+=(ref[j-1]-resample(ctrl,r/3)[0][j-1])*np.linspace(1,0,30)[:,None]
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(a+4,iF-30,.9 if 'drag' in m else .5)],free=(iF-30,N-1),gapw=gw)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    f=[fl((xm1[0]+3.1*r+10,Y2+1.6*r,ZL+1.6*r)),fl((xm1[0]+3.1*r+14,Y2+1.8*r,ZL-1.8*r))];v=sorted(I(p) for p in f)
    return Q,dict(dQ=dQ,s2=dQ[I(R2[N0])],sX=dQ[iX],sU=dQ[iU],sN=dQ[I(m['n0'])],v=(dQ[v[0]],dQ[v[1]]),in0=I(m['n0']))
def col(i,kind):
    st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1))
        if kind!='f1':t=np.clip((s-i['s2'])/6+.5,0,1)[:,None];c=c*(1-t)+ROW2*t
        t=st(s,max(i['sN'],i['sU']),1e9);c=c*(1-t)+LOOPC*t
        t=np.clip((s-i['sX'])/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t
        if kind=='ts1':t=st(s,*i['v']);c=c*(1-t)+DARK*t
        return c
    return cf
def camto(z,X,px):     # 세계의 점 X가 1400x1000 그림의 px에 오게
    c=SCN.rot(np.array([X],float))[0];SCN.ZM=z;SCN.OX=c[0]-px[0]/2/z;SCN.OY=c[1]-px[1]/2/z
def ghost(Q,h,cf,name,i,m):
    zm=SCN.ZM;im,d=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h) if h is not None else None,lw_in=1.15)
    img=d['img'].astype(float)
    if 'H' in m:
        _,e=render(700,500,S_,[(SCN.view(Q[-40:]),r*zm,lambda s:cf(s/zm+i['dQ'][-40]))],SCN.viewhook(h) if h is not None else None,lw_in=1.15)
        fab=(d['ID']>=10)&(d['SS']/zm<i['sU']);mm=fab&(e['ID']>0)&(e['ID']<10)&(e['Z']<d['Z']-2*S_);a=ndi.gaussian_filter(mm.astype(np.float32),S_*.3)[...,None]*GHOST;img=img*(1-a)+e['img']*a
    Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS).save(name+'_raw.png');pickle.dump(dict(Q=Q,info=dict(in0=i['in0'])),open(name+'_info.pkl','wb'));print(name,'끝',flush=True)
WIDE=lambda:camto(.85,(xl,Y22,ZL2),(385,470))
if __name__=='__main__':
    ref=ref2()
    for a in sys.argv[1:]:
        if a=='ts1':c,h,m=scene1();Q,i=solve2(c,h,m,ref);camto(1.55,(xl,Y22,ZL2),(560,400));ghost(Q,h,col(i,'ts1'),'ts1',i,m)
        elif a=='f1':c,h,m=scene_(7);Q,i=solve2(c,h,m,ref);camto(1.55,(xl,Y22,ZL2),(545,500));ghost(Q,h,col(i,'f1'),'f1_2줄',i,m)
        else:c,h,m=scene_(int(a));Q,i=solve2(c,h,m,ref);WIDE();ghost(Q,h,col(i,'w'),'m_ts_'+a,i,m)
