# 겉뜨기 둘째 코: 첫 새 코는 오른쪽 바늘에 걸린 채로 같은 일을 한 번 더. m.py 의 첫 코 자리를 한 칸(W) 왼쪽으로
import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True
sys.path[:0]=[os.path.dirname(os.path.dirname(HERE))+'/대바늘/코드'];T=os.environ.pop('T',None)
import dk;dk.OUT=(dk.SP if hasattr(dk,'SP') else '/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad')+'/mid' if T else os.path.dirname(HERE)
from m import *
import m as M_
def go(name,P,a,b,nds,it=200,smooth=.16,gy=None,**k):
    """색: 둘째 헌 코(지금 뜨는 코)가 주황, 첫 헌 코는 크림, 실은 노랑"""
    n=len(P);a2=a-11;c=[tuple(q)+((1,) if (i<a2-1 or i==n-1) else ()) for i,q in enumerate(P)]
    S_,pin=resample(c,r/3);i2=near(S_,P[a2]);ia=near(S_,P[a],i2);ib=near(S_,P[b-1],ia);pin[:near(S_,P[a2-1])]=True
    Q=relax(S_,pin,r,join(*nds),it=it,smooth=smooth,log=False)
    return draw(name,[(Q,r,bands(Q,[i2-4,ia-4,ib],[CREAM,ORG,CREAM,YEL],soft=7))],nds,ghostN=nds,ghostY=[] if gy is None else [(Q[ib:],r,const(YEL))]),Q
M_.go=go
O=A([-W,0,0]);x2=X0-W
def first(t,u,s,ph1=(-20,-70,-120,-180,-240,-290,-335),low=True):
    """첫 새 코: X0 의 헌 코 속을 지나 바늘 s 자리에 걸려 있다. 뜬 뒤 둘째 코 뒤로 간다"""
    q=t+u*s;hi=q[1]<YB-70      # 고리가 높이 걸려 있으면 다리가 위로 선다
    if hi:return [A([X0+24,YB+4,-1.9*r]),A([X0+27,YB-22,-2.3*r]),A([X0+14,YB-46,-.9*r])]+turn(t,u,s,ph(-200,-520),-10)+[A([X0-12,YB-50,-.8*r]),A([X0-24,YB-30,-3*r])]
    return [A([X0+24,YB+4,-1.9*r]),A([X0+27,YB-22,-2.3*r]),A([X0+13,YB-46,-.7*r]),A([X0+2,YB-44,1.6*r])]+turn(t,u,s,list(ph1),-14)+[A([X0-16,YB-40,1.0*r]),A([X0-14,YB-46,-.9*r]),A([X0-22,YB-32,-3.*r])]
BK=[A([x2+62,YB-12,-3.4*r]),A([X0+20,YB-2,-3.8*r]),A([X0+80,YB+6,-3*r])]+BALL
SX={ # 이름: 끝, 방향, 새 고리 자리, 각도, 첫 새 코 자리, 왼 바늘 끝, 헌 코
 'm15e':((X0-4,NY+16,22),tilt(68,.12),46,-105,-430,None,X0+4,('on',0)),
 'm15f':((X0-50,NY-88,58),tilt(67,.0),100,-115,-435,None,X0+4,('on',0)),
 'm15g':((X0-14,NY-66,58),tilt(56,.0),92,-125,-445,None,X0+4,('on',50)),
 'm15h':((X0-22,NY-36,36),tilt(32,.0),70,-160,-480,None,X0-52,('off',86)),
}
def newl2(t,u,s,a,b,ds=-10):
    return [A([x2+24,YB+4,-1.9*r]),A([x2+27,YB-22,-2.3*r]),A([x2+14,YB-46,-.9*r])][1:]+turn(t,u,s,ph(a,b),ds)+[A([x2-12,YB-50,-.8*r]),A([x2+2,YB-34,-3.0*r])]+BK
def sc(n):
    P=left(6)[:-11]
    if n in('m15d',):
        t,u=rnA(NY-18);t=t+O;s1=(YB+4-t[1])/u[1];P=P+ring(x2,**OPEN);a=len(P);P=P+dropped(X0);b=len(P)
        P+=first(t,u,s1)+[A([x2+52,YB-24,-3.6*r]),A([x2+36,YB-60,-4.6*r])]+turn(t,u,54,ph(-80,-385),4)+[A([x2+40,NY+34,-70]),A([x2+66,NY+58,-66]),A([X0+40,NY+84,-62.])]+BALL
        return go(n,P,a,b,[LN(X0+4),needle(t,u,Rn)],gy=1)
    t,u,s,p,q,_,lt,(k,v)=SX[n];t=A(t,float)+O;S1=float(os.environ.get('S1',dict(m15e=112,m15f=190,m15g=176,m15h=140)[n]))
    P+=ring(x2,xt=x2+v,**OPEN) if k=='on' else dropped(x2,h=v);a=len(P);P=P+dropped(X0);b=len(P)
    f=first(t,u,S1)
    P+=f+newl2(t,u,s,p,q);go(n,P,a,b,[LN(lt),needle(t,u,Rn)],gy=1)
for n in sys.argv[1:]:
    if n in('m15a','m15b','m15c'):second(n)
    elif n=='m15':m15()
    else:sc(n)
