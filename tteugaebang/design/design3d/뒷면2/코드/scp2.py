# 첫 줄 끝: 두 고리를 한 번에 빼기(새 방향). 1 실 걸기(sc5) 2 당겨 옴 3 첫 고리 지남 4 둘 다 지남(sc5b) 5 6 벗겨져 내려앉음 7 완성(sc6). 앞은 m_sc3_7에서 푼 모양 그대로
import sys,os
from scn2 import *
import scene as SC0
HZ=4.;q=21.5
_,c7=outs(7);HD0=hole_down()[-1];i7=next(i for i,p in enumerate(c7) if tuple(p[:3])==tuple(HD0));H7=base()+c7[:i7+1]
LA=[(352,332,-44),(318,306,-30),(322,294,-8),(341,294,5)];LB=[(341,278,3),(322,277,-8),(308,268,-30),(288,255,-60),(264,252,-9.5*r)]
def ctrlp(k):
    if k<3:
        tx={1:214.,2:C1-52.}[k];h=ohook((tx,HY2,HZ),(1,0,0),gl=318);Y=yoN(h)
        T=([(x4+.55*L,yc-w-6,-6*r),(tx+76,HY2+40,HZ-5*r),(tx+52,HY2+30,HZ-4*r)] if k==1 else [(x4+.62*L,yc-w-22,-6.4*r),(tx+48,HY2+20,HZ-4.4*r)])+Y+[(tx+10,HY2-26,-5*r),(tx+2,HY2-70,-9*r),(tx-2,HY2-150,-10*r),(tx-4,HY2-235,-10*r),(tx-6,HY2-330,-10*r)];return H7+T,h,T[-3]
    tx={3:C1+26.,4:C2+24.}[k];h=ohook((tx,HY2,HZ),(1,0,0),gl=318);m=[(382,294,4)] if tx>390 else [];m2=[(382,278,4)] if tx>390 else []
    F=[(238,200,-10*r),(222,120,-10*r),(212,40,-10*r),(206,-60,-10*r)];return H7+LA+m+BGN(h)+m2+LB+F,h,F[0]
def cT():
    tx=TIPT;xl=tx+64;sh=[(xl-34,HY2+9,HZ-q*.8),(xl-10,HY2+5,HZ-q),(xl,HY2-q*.72,HZ-q*.72),(xl+1,HY2-q,HZ),(xl+2,HY2-q*.72,HZ+q*.72),(xl-10,HY2-5,HZ+q),(xl-34,HY2-9,HZ+q*.8)]
    R2,R1=loops2(None);P=base()+loop2_start()+R2+[(x6+21,yc-w-1.6*r+20,-8.)]+loop2_end()+hole_up()+R1+hole_down()+LA+[(382,294,4),(420,294,4)]+sh+[(420,278,4),(382,278,4)]+LB+FING[2:];return P,(tx,HY2,HZ,318.)
def cB():
    P,h=sceneB();zl=5.1*r;xm=x4+.74*L;g=1.1*r;R=[tuple(p) for p in ring_hook(h,xm,xm-g,xm+g)];n=len(R);j=next(i for i in range(len(P)) if tuple(P[i][:3])==R[0][:3] and tuple(P[i+n-1][:3])==R[-1][:3])
    P=P[:j]+[(p[0],p[1],2*zl-p[2])+tuple(p[3:]) for p in P[j:j+n]]+P[j+n:];return P,(xm-64,315.-2.3*r-52,zl,420.),j,n
def main(ks):
    SCN.OX=88;ref=np.load('../묶Dv/q_m_sc3_7.npy');SB=(x6,yc-.34*w,-1.4*r)
    for k in ks:
        nm='m_sc6_%d'%k;gw=None
        if k<5:
            c,h,fp=ctrlp(k);P,pin=resample(c,r/3);N=len(P);i2=idx(P,SB);iE=idx(P,HD0);iF=idx(P,fp);a=iE-10;P[:a]=ref[:a];pin[:a]=True;P[a:a+20]+=(ref[a-1]-resample(c,r/3)[0][a-1])*np.linspace(1,0,20)[:,None]
            y=idx(P,yoN(h)[3]) if k<3 else 0;sh=[(iE+4,y,.8),(y,iF-10,.5)] if k<3 else [(iE,iF-10,.72)];it=600;sm=.16
        else:
            b,hB,j,n=cB();f={5:.34,6:.68,7:1.}[k];t,hT=cT();assert len(t)==len(b),(len(t),len(b));mx=lambda u,v:tuple((1-f)*np.array(u[:3])+f*np.array(v[:3]))
            c=[mx(u,v)+tuple(v[3:] if k==7 else u[3:]) for u,v in zip(t,b)];p=[(1-f)*u+f*v for u,v in zip(hT,hB)];h=ohook(p[:3],(1,0,0),gl=p[3]);P,pin=resample(c,r/3);N=len(P)
            ix=lambda q_:idx(P,mx(*[(u,v) for u,v in zip(t,b) if tuple(v[:3])==tuple(q_[:3])][0]));i2=ix(SB);iE=ix(HD0);iF=idx(P,mx(FING[2],(FING[2][0]-FSH,)+FING[2][1:]));jf=i2-6;P[:jf]=ref[:jf];pin[:jf]=True;iX=ix(BM['exit']);iH=ix(hole_up()[0]);i2e=ix(loop2_end()[4])
            sh=[(i2,i2e,.45 if k==7 else .6,1.07),(iH,iE,.45 if k==7 else .6,1.05),(iE,iF-30,.5 if k==7 else .6)];gw=np.ones(N);gw[i2:iX+8]=SQ if k==7 else .9;it=800;sm=.12
        qf='q_%s.npy'%nm
        if os.environ.get('REUSE') and os.path.exists(qf):Q=np.load(qf)
        else:Q=relax(P,pin,r,h,it=it,smooth=sm,shrink=sh,free=(iF-10,N-1),gapw=gw);np.save(qf,Q)
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];s0,s1=[dQ[idx(ref,(xs[a],yc-.34*w,-1.4*r))] for a in(3,4)];sa,sb=dQ[i2]-SOFF,dQ[iE]-(34 if k<5 else 0)
        def cf(s):
            st=lambda a,b_:(np.clip((s-a)/6+.5,0,1)*np.clip((b_-s)/6+.5,0,1))[:,None];c=np.tile(CREAM,(len(s),1))
            for a,b_,C in((s0,s1,DARK),(sa,sb,LOOPC),(sb,1e9,YEL)):t=st(a,b_);c=c*(1-t)+C*t
            return c
        out(nm,Q,h,cf)
if __name__=='__main__':main([int(a) for a in sys.argv[1:]])
