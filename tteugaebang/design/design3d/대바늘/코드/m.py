# m 겉뜨기 (가까이 본 그림). 왼쪽 바늘 끝이 오른쪽을 본다. 실뭉치 실은 첫 코 밑동 뒤에서 오른쪽으로 나간다
from dk import *
r=13.;Rn=13.5;W=74.;NY=185.;YB=285.;Q_=Rn+r;X0=420.;A=np.array
#---- 코
def ring(x,xt=None,ny=NY,g=12,bR=23,bL=20,zn=0,yb=YB):
    """바늘에 걸린 감아 코. X 앞 -> 오른 다리(앞) -> 바늘 위 -> 왼 다리(뒤) -> X 뒤"""
    t=x if xt is None else xt;q=Q_
    return [A([x+1,yb,.8*r]),A([x+bR,yb-32,.9*r]),A([t+g+(bR-g)*.35+(x-t)*.25,ny+26,zn+q*.85]),A([t+g,ny,zn+q]),A([t+.3*g,ny-q*.8,zn+.6*q]),A([t,ny-q,zn]),A([t-.3*g,ny-q*.8,zn-.6*q]),A([t-g,ny,zn-q]),A([t-g-(bL-g)*.35+(x-t)*.25,ny+26,zn-q*.85]),A([x-bL,yb-32,-.8*r]),A([x-2,yb+2,-1.0*r])]
def dropped(x,yb=YB,h=70,b=33):
    """바늘에서 빠진 헌 코: 새 실 두 다리를 감싼다. 아래는 앞, 위는 뒤"""
    return [A([x+1,yb,.8*r]),A([x+b-3,yb-20,1.0*r]),A([x+b,yb-34,.7*r]),A([x+b-4,yb-50,-.1*r]),A([x+13,yb-h+4,-.9*r]),A([x,yb-h,-1.2*r]),A([x-13,yb-h+4,-.9*r]),A([x-b+4,yb-50,-.1*r]),A([x-b,yb-34,.6*r]),A([x-b+5,yb-18,-.2*r]),A([x-2,yb+2,-1.0*r])]
#---- 오른쪽 바늘: 끝 y, 직선
SL=.37;SZ=.98;U1=A([SL,1,SZ]);U1=U1/np.linalg.norm(U1)
def rnA(tipy):   # 코 속으로 드나드는 직선
    return A([418+SL*(tipy-NY-13),tipy,-46+SZ*(tipy-NY)]),U1
U2=A([.42,1,.12]);U2=U2/np.linalg.norm(U2)
def frame(u):
    e1=A([u[1],-u[0],0]);e1/=np.linalg.norm(e1);e2=A([0,0,1.])-u[2]*u;e2/=np.linalg.norm(e2);return e1,e2
def turn(tip,u,s,phi,ds=0,rho=None):
    """바늘 끝에서 s 만큼 간 자리를 도는 실"""
    e1,e2=frame(u);o=[];n=len(phi)
    for k,p in enumerate(phi):
        sk=s+ds*(k/(n-1)-.5);R=Rn*np.interp(sk/Rn,[0,2.86,5.2,6.5],[.2,.68,.97,1]);q=(rho or (R+r));a=np.radians(p);o.append(tip+u*sk+q*(np.cos(a)*e1+np.sin(a)*e2))
    return o
BALL=[A([600,YB+26,-34.]),A([780,YB+56,-34.])]
def left(n0=6):    # 왼쪽에 남은 코들 (화면 밖부터)
    P=[A([X0-W*n0-60,YB+4,0])]
    for i in range(n0,0,-1):P+=ring(X0-W*i)
    return P
def build(ringpts,new,color_ring=True,n0=6):
    P=left(n0);a=len(P);P=P+ringpts;b=len(P);P=P+new;return P,a,b
def go(name,P,a,b,nds,it=200,smooth=.16,pinx=(),free=False,ghost=True,gy=None,nring=11):
    """a: 헌 코 시작, b: 노란 실 시작 (제어점 번호)"""
    n=len(P);c=[tuple(q)+((1,) if (i<a-1 or i==n-1 or i in pinx) else ()) for i,q in enumerate(P)]
    S_,pin=resample(c,r/3);ia=near(S_,P[a]);ib=near(S_,P[b-1],ia);pin[:near(S_,P[a-1])]=True
    h=join(*nds);k=dict(free=(ia,len(S_)-1)) if free else {}
    Q=relax(S_,pin,r,h,it=it,smooth=smooth,log=False,**k)
    cf=bands(Q,[ia-4,ib],[CREAM,ORG,YEL],soft=7)
    gs=[] if gy is None else [(Q[ib:],r,const(YEL))]
    return draw(name,[(Q,r,cf)],nds,ghostN=nds if ghost else [],ghostY=gs),Q
LN=lambda tip=X0+74:needle((tip,NY,0),(-1,0,0),Rn)
def rest(y0=262):return [A([X0+26,YB+6,-1.7*r])]+BALL
OPEN=dict(bR=43,bL=26,g=14)
def tilt(deg,z=.1):   # 손잡이 방향: 0 = 오른쪽, 90 = 아래
    a=np.radians(deg);u=A([np.cos(a),np.sin(a),z]);return u/np.linalg.norm(u)
ph=lambda a,b:list(np.linspace(a,b,7))
def newl(t,u,s,a,b,ds=-10,dx=0):
    """헌 코 속을 뒤에서 앞으로 지나 오른쪽 바늘에 걸린 새 고리"""
    return [A([X0+24,YB+4,-1.9*r]),A([X0+27,YB-22,-2.3*r]),A([X0+14+dx,YB-46,-.9*r])]+turn(t,u,s,ph(a,b),ds)+[A([X0-12+dx,YB-50,-.8*r]),A([X0+2,YB-34,-3.0*r]),A([X0+62,YB-12,-3*r])]+BALL
def wrap(n):
    t,u=rnA(NY-104);st=[A([X0+34,YB+4,-1.9*r]),A([X0+66,YB-38,-3.2*r]),A([X0+52,YB-100,-6.2*r])]
    if n=='m7b':w=[A([X0+60,NY-70,-90]),A([X0+90,-60,-90.])]
    if n=='m8':w=turn(t,u,92,[-70,-105])+[A([342,60,-120.]),A([300,-60,-110.])]
    if n=='m8a':w=turn(t,u,84,[-70,-120,-170,-200],ds=-4)+[A([300,120,-70.]),A([200,40,-50.]),A([90,-60,-40.])]
    if n=='m8b':w=turn(t,u,82,[-70,-120,-180,-230,-280,-325],ds=-6)+[A([452,95,-60.]),A([520,-60,-40.])]
    if n=='m9':w=turn(t,u,82,[-70,-120,-180,-230,-280,-325,-365],ds=10)+[A([448,NY+4,-88.]),A([478,NY+34,-70]),A([530,NY+66,-60.])]+BALL
    return st+w,t,u
def LNEX():return LN()
ST={ # 이름: (끝, 방향, 고리 자리 s, 각도들, 왼쪽 바늘 끝, 헌 코)
 'm11':((X0-4,NY+16,22),tilt(68,.12),46,-105,-430,X0+74,('on',0)),
 'm11b':((X0-15,NY-8,40),tilt(68,.08),62,-108,-430,X0+74,('on',0)),
 'm12a':((X0-26,NY-32,50),tilt(68,.05),76,-110,-430,X0+74,('on',0)),
 'm12':((X0-50,NY-88,58),tilt(67,.0),100,-115,-435,X0+74,('on',0)),
 'm13a':((X0-34,NY-78,58),tilt(62,.0),96,-120,-440,X0+74,('on',26)),
 'm13':((X0-14,NY-66,58),tilt(56,.0),92,-125,-445,X0+74,('on',52)),
 'm13b':((X0-22,NY-36,36),tilt(32,.0),78,-160,-480,X0+22,('off',86)),
 'm14':((X0-32,NY,6),tilt(0,.0),58,-200,-520,X0-38,('off',70)),
}
def scene(n):
    if n in('m5','m6','m7'):
        t,u=rnA({'m5':YB+20,'m6':NY+30,'m7':NY-104}[n]);P,a,b=build(ring(X0,**({} if n=='m5' else OPEN)),rest());go(n,P,a,b,[LN(),needle(t,u,Rn)])
    if n in('m7b','m8','m8a','m8b','m9'):
        w,t,u=wrap(n);P,a,b=build(ring(X0,**OPEN),w);go(n,P,a,b,[LN(),needle(t,u,Rn)],gy=1)
    if n in('m10a','m10'):
        ty,s,k=dict(m10a=(NY-56,74,.4),m10=(NY-18,54,1.))[n];t,u=rnA(ty)
        w=[A([X0+28,YB+4,-1.9*r]),A([X0+44,YB-30,-3.0*r]),A([X0+34,YB-60,-4.4*r])]+turn(t,u,s,ph(-80,-385),4)+[A([X0+40,NY+34,-70]),A([X0+66,NY+58,-62]),A([X0+100,NY+80,-55.])]+BALL
        P,a,b=build(ring(X0,**OPEN),w);go(n,P,a,b,[LN(),needle(t,u,Rn)],gy=1)
    if n in ST:
        t,u,s,p,q,lt,(k,v)=ST[n];t=A(t,float);w=newl(t,u,s,p,q)
        R=ring(X0,xt=X0+v,**OPEN) if k=='on' else dropped(X0,h=v)
        P,a,b=build(R,w);go(n,P,a,b,[LN(lt),needle(t,u,Rn)],gy=1)
def loop1(x,xn,t,u,ny=NY,yb=YB,tail=None):
    """코 x 의 헌 고리를 지나 바늘 위 xn 에 걸린 새 고리 (편 바늘)"""
    return [A([x+14,yb-46,-.9*r])]+turn(t,u,xn-t[0],ph(-200,-520),-10)+[A([x-12,yb-50,-.8*r])]
def m15():
    t=A([X0-W-32.,NY,6]);u=tilt(0,0);P=left(6)[:-11]+dropped(X0-W);a=len(P);P=P+dropped(X0);b=len(P)
    P+=[A([X0+24,YB+4,-1.9*r]),A([X0+27,YB-22,-2.3*r])]+loop1(X0,X0+20,t,u)+[A([X0-24,YB-30,-3*r]),A([X0-W+40,YB-28,-3*r])]+loop1(X0-W,X0-W+26,t,u)+[A([X0-W+2,YB-32,-3.2*r]),A([X0-W+60,YB-12,-3.4*r]),A([X0+20,YB-2,-3.6*r]),A([X0+80,YB+6,-3*r])]+BALL
    go('m15',P,a,b,[LN(X0-W-38),needle(t,u,Rn)])
def second(n):
    """둘째 코: 첫 새 코는 오른쪽 바늘에 걸린 채로 같은 일을 한 번 더"""
    O=A([-W,0,0]);x2=X0-W;P=left(6)[:-11]
    P=P+ring(x2,**OPEN);a=len(P);P=P+dropped(X0);b=len(P)
    t,u=rnA({'m15a':NY+34,'m15b':NY-104,'m15c':NY-104}[n]);t=t+O;s1=(YB+4-t[1])/u[1]
    e1,e2=frame(u)
    P+=[A([X0+24,YB+4,-1.9*r]),A([X0+27,YB-22,-2.3*r]),A([X0+13,YB-46,-.7*r]),A([X0+2,YB-44,1.6*r])]+turn(t,u,s1,[-20,-70,-120,-180,-240,-290,-335],-14)+[A([X0-16,YB-40,1.0*r]),A([X0-14,YB-46,-.9*r]),A([X0-22,YB-32,-3.*r])]
    if n=='m15c':P+=[A([x2+46,YB-40,-3.6*r]),A([x2+44,YB-100,-6.2*r])]+turn(t,u,82,[-70,-120,-180,-230,-280,-325,-365],ds=10)+[A([x2+62,NY+2,-88.]),A([x2+110,NY+24,-76]),A([X0+80,NY+60,-60.])]+BALL
    else:P+=[A([X0+30,YB-10,-3.6*r]),A([X0+80,YB+4,-3*r])]+BALL
    go(n,P,a,b,[LN(X0+4),needle(t,u,Rn)],gy=1 if n=='m15c' else None)
if __name__=='__main__':
    for q in ('m15a','m15b','m15c'):
        if q in sys.argv:second(q);sys.argv.remove(q)
    if 'm15' in sys.argv:m15();sys.argv.remove('m15')
    for n in sys.argv[1:]:scene(n)
