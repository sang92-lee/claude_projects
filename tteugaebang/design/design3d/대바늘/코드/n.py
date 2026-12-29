# n 코막음. 크기·굵기는 m 가까이 본 그림과 같다
from dk import *
import fab, m as M
A=np.array;r=13.;Rn=13.5;q=Rn+r;W=74.;NY=170.;R=3;YR=NY+104   # YR: 맨 윗줄(바늘에 걸린 줄) 밑동 높이
F=fab.Fab(r,w=W/r,H=3.3,d=1.22,Rn=Rn);F.yb=YR+F.H*R;d=F.d
ROW=R+1
def old(x,dr,sj):
    """이미 떠서 바늘에서 빠진 코: 구멍이 벌어져 새 코 두 다리가 속을 지난다"""
    b=33;H=[(-.5*W,YR,-sj*d),(-.31*W,YR-.08*F.H,-.7*sj*d),(-.24*W,YR-.40*F.H,sj*d*.8),(-b,YR-36,.75*r),(-b+3,YR-52,0),(-14,YR-70,-.9*r),(0,YR-74,-1.2*r),(14,YR-70,-.9*r),(b-3,YR-52,0),(b,YR-36,.75*r),(.24*W,YR-.40*F.H,sj*d*.8),(.31*W,YR-.08*F.H,-.7*sj*d)]
    return [A([x+dr*a,y,z]) for a,y,z in H]
def base(xs,worked,ln=None,edge_left=False,dirR=1):
    """아래 줄들 + 맨 윗줄. xs: 칸 x들(왼쪽부터), worked: 이미 겉뜨기한 칸 번호. ln: 왼쪽 바늘 선 (x->(y,z))"""
    n=len(xs);F.x=lambda i:xs[0]+W*i;sg=lambda j:1 if (ROW-j)%2==0 else -1;C=[]
    d0=1 if (R%2==0) else -1   # 맨 윗줄은 왼쪽->오른쪽
    if d0>0:C+=[A([F.x(0)-(34 if edge_left else 60),F.yb+4,0])]
    else:C+=[A([F.x(n-1)+34,F.yb+40,0]),A([F.x(n-1)+26,F.yb+8,0])]
    for i in (range(n) if d0>0 else range(n-1,-1,-1)):C+=F.cast(i,d0,sg(1))
    for j in range(1,R+1):
        dr=d0*(1 if j%2==0 else -1)
        for i in (range(n) if dr>0 else range(n-1,-1,-1)):
            if j==R and i in worked:C+=old(F.x(i),dr,sg(j))
            elif j<R:C+=F.loop(i,j,dr,sg(j),sg(j+1))
            else:
                y,z=ln(F.x(i)) if ln else (NY,0);C+=F.onneedle(i,j,dr,sg(j),y,zn=z)
    return C
low=lambda x,sg,v,z:A([x+sg*W,F.y(ROW,v),z*d])
def foot(x,s):return [A([x+s*31,YR-27,-2.7*r]),A([x+s*13,YR-52,-.4*r])]
def onRN(x,xt=None,ny=NY,zn=0,g=12,h=None):
    """오른쪽 바늘에 걸린 새 코(오른쪽 다리부터)"""
    t=x if xt is None else xt
    return foot(x,1)+[A([t+g+1,ny+24,zn+q*.85]),A([t+g,ny,zn+q]),A([t+.35*g,ny-q*.8,zn+q*.6]),A([t,ny-q,zn]),A([t-.35*g,ny-q*.8,zn-q*.6]),A([t-g,ny,zn-q]),A([t-g-1,ny+24,zn-q*.85])]+foot(x,-1)[::-1]
SK=lambda x:A([x-.5*W,YR-28,-2.9*r])
def bound(x,xn=None):
    """덮어씌운 코: 옆 코(xn, 왼쪽)의 두 다리를 감싸고 눕는다"""
    xn=x-W if xn is None else xn;f=low
    return foot(x,1)+[f(x,.12,.78,.4),f(x,.04,1.10,1.3),f(x,-.28,1.12,2.2),f(xn,.24,.95,2.4),f(xn,-.08,.82,2.1),f(xn,-.31,.80,0),f(xn,-.08,.82,-2.1),f(xn,.3,.93,-2.4),f(x,-.28,1.05,-2.0),f(x,-.05,.95,-1.0),f(x,-.13,.72,-.1)]+foot(x,-1)[::-1]
XR=478.;N1=8;XS=[XR-W*(N1-1-i) for i in range(N1)];c1=XR;c2=XR-W;c3=XR-2*W
def line(p,t):   # 왼쪽 바늘: 멀리 있는 점 p 에서 끝 t 까지
    p=A(p,float);t=A(t,float);u=p-t;return (lambda x:tuple((t+u*(x-t[0])/u[0])[1:])),needle(t,u,Rn)
RNT=lambda x=c2-60:needle((x,NY,0),(1,0,0),Rn)
def finish(name,B,parts,nds,cols,it=220,smooth=.15,gN=None,extra=()):
    """B: 고정된 판, parts: 움직이는 제어점 묶음들(색은 cols), 마지막은 화면 밖"""
    P=list(B);cut=[]
    for p in parts:cut.append(len(P));P+=list(p)
    n=len(P);nb=len(B);c=[tuple(p)+((1,) if i<nb-1 or i==n-1 else ()) for i,p in enumerate(P)]
    S_,pin=resample(c,r/3);ib=near(S_,P[nb-1]);pin[:ib]=True;h=join(*nds)
    Q=relax(S_,pin,r,h,it=it,smooth=smooth,log=False);ci=[];a=ib
    for k in cut:a=near(S_,P[k],a);ci.append(a)
    return draw(name,[(Q,r,bands(Q,ci,[CREAM]+cols,6))]+list(extra),nds,ghostN=nds if gN is None else gN),Q
BALL=[A([c2+10,YR-20,-4.4*r]),A([c1+20,YR-8,-4.4*r]),A([c1+70,YR+10,-3*r]),A([780,YR+50,-3*r])]
EDGE=[A([c1+.60*W,YR+2,-1.6*r]),A([c1+.56*W,YR-14,-2.6*r])]
def lift(t,ny,zn,front=60,c1=c1):
    """왼쪽 바늘에 들려 올라간 1번 고리: 앞다리는 2번 코 앞, 뒷다리는 뒤"""
    return foot(c1,1)+[A([(c1+t)/2+14,(YR+ny)/2-20,front]),A([t+10,ny+6,zn+q]),A([t+4,ny-q*.8,zn+q*.6]),A([t,ny-q,zn]),A([t-4,ny-q*.8,zn-q*.6]),A([t-8,ny+6,zn-q-6]),A([(c1+t)/2-12,(YR+ny)/2-16,-46])]+foot(c1,-1)[::-1]
def again(nm):
    """둘째 되풀이: 2번이던 코를 새 코 위로 넘기기"""
    ls,l=line((60,NY,0),(c3-W+22,NY,0));r2=bound(c2,c3)
    if nm=='n8a':ls,l=line((60,NY-10,0),(c3+44,NY-52,18));r2=lift(c3+4,NY-50,18,60,c2)
    B=base(XS,(N1-1,N1-2,N1-3),ls);ball=[A([c3+10,YR-20,-4.4*r]),A([c2+10,YR-14,-4.4*r])]+BALL[1:]
    finish(nm,B,[EDGE+bound(c1),[SK(c1)]+r2+[SK(c2)]+onRN(c3)+ball],[l,RNT(c3-60)],[ORG,YEL])
def scene(nm):
    if nm in('n8a','n8b'):return again(nm)
    st2=[SK(c1)]+onRN(c2)
    if nm in('n1','n2','n3','n4','n5','n6a','n6','n7a','n7','n8'):
        ls,l=line((60,NY,0),(c3+22,NY,0));ring1=onRN(c1);cols=[ORG,YEL];w=(N1-1,N1-2);rn=RNT()
        if nm=='n2':ls,l=line((60,NY,0),(c1-20,NY+34,46))
        if nm=='n3':ls,l=line((60,NY,0),(c1+16,NY+36,42));ring1=onRN(c1);ring1[2]=A([c1+22,NY+36,42+q]);ring1[3]=A([c1+17,NY+4,q+16])
        if nm=='n4':ls,l=line((60,NY,0),(c1+56,NY+36,40));ring1=onRN(c1);ring1[2]=A([c1+24,NY+36,40+q]);ring1[3]=A([c1+18,NY+4,q+16])
        if nm=='n5':ls,l=line((60,NY-4,0),(c1+40,NY-46,14));ring1=lift(c1-4,NY-45,14)
        if nm=='n6a':ls,l=line((60,NY-10,0),(c2+44,NY-52,18));ring1=lift(c2+4,NY-50,18)
        if nm=='n6':ls,l=line((60,NY-14,0),(c2-48+42,NY-42,18));ring1=lift(c2-56,NY-34,18)
        if nm in('n7a','n7','n8'):ring1=bound(c1,c2)
        if nm=='n7a':
            ls,l=line((60,NY-4,0),(c2-66,NY-8,30));ring1=lift(c2-44,F.y(ROW,1.15)+q,0,52)
        if nm=='n8':
            w=(N1-1,N1-2,N1-3);ls,l=line((60,NY,0),(c3-W+30,NY,0));rn=RNT(c3-60);st2=st2+[SK(c2)]+onRN(c3);ball=[p-A([W,0,0]) for p in BALL[:1]]+[A([c2+10,YR-14,-3.7*r])]+BALL[1:]
        else:ball=BALL
        if nm=='n8':pass
        B=base(XS,w,ls);finish(nm,B,[EDGE+ring1,st2+ball],[l,rn],cols)
#---- 줄 끝: 마지막 고리 하나
X9=280.;XS9=[X9+W*i for i in range(8)]
def loopfree(x,ny,g,w=0):
    """바늘 없이 선 고리. w: 오른쪽으로 기운 정도"""
    return foot(x,1)+[A([x+g+4+w*.4,(YR-52+ny)/2+6,q*.75]),A([x+g+w,ny+4,q*.8]),A([x+.5*g+w,ny-15,q*.4]),A([x+w,ny-20,0]),A([x-.5*g+w,ny-15,-q*.4]),A([x-g+w,ny+4,-q*.8]),A([x-g-4+w*.4,(YR-52+ny)/2+6,-q*.75])]+foot(x,-1)[::-1]
def scissors(im,pos,ang,op):
    """pos: 두 날이 만나는 곳(단위), ang: 날 끝 방향(도), op: 벌린 각"""
    K=3;s=2*K;L=im.resize((1400*K,1000*K),Image.LANCZOS).convert('RGB');dr=ImageDraw.Draw(L);OL=(91,74,134)
    def pt(a,b,th):t=np.radians(th);return ((pos[0]+a*np.cos(t)-b*np.sin(t))*s,(pos[1]+a*np.sin(t)+b*np.cos(t))*s)
    for sg in(1,-1):
        th=ang+sg*op/2
        bl=[pt(92,0,th),pt(70,-7*sg,th),pt(0,-9*sg,th),pt(-8,0,th),pt(0,5*sg,th),pt(60,2*sg,th)];dr.polygon(bl,fill=(222,218,240));dr.line(bl+bl[:2],fill=OL,width=int(2.2*s/2),joint='curve')
        a,b=pt(-4,0,th),pt(-46,5*sg,th);dr.line([a,b],fill=OL,width=int(12*s));dr.line([a,b],fill=(150,122,214),width=int(9*s))
        c=pt(-64,12*sg,th)
        for R_,col in((22,OL),(20.4,(150,122,214)),(12.6,OL),(11,(255,246,230))):dr.ellipse([c[0]-R_*s,c[1]-R_*s,c[0]+R_*s,c[1]+R_*s],fill=col)
    c=pt(0,0,0);dr.ellipse([c[0]-5*s,c[1]-5*s,c[0]+5*s,c[1]+5*s],fill=OL);dr.ellipse([c[0]-3*s,c[1]-3*s,c[0]+3*s,c[1]+3*s],fill=(236,232,250))
    return L.resize((1400,1000),Image.LANCZOS)
def end(nm):
    x=X9;B=base(XS9,range(8),edge_left=True);ch=[A([XS9[-1]+60,YR-28,-2.9*r])]
    for X in XS9[:0:-1]:ch+=bound(X)+[SK(X)]
    B=B+ch;nds=[];rn=lambda a=x-62,y=NY:needle((a,y,0),(1,0,0),Rn);lp=onRN(x);out=[A([x-36,YR-28,-2.9*r])]
    long=[A([x-80,YR-12,-1.5*r]),A([190,YR+34,0]),A([140,YR+100,0]),A([112,YR+175,0]),A([90,560,0])]
    cut=long[:3]+[A([121,YR+128,0])]
    hi=NY-44
    if nm in('n9','n10'):nds=[rn()];t=long
    if nm=='n10b':nds=[rn()];t=cut
    if nm=='n11a':nds=[rn(x-62,hi)];lp=onRN(x,ny=hi,g=16);t=cut
    if nm=='n11':nds=[rn(x+70,hi)];lp=loopfree(x,hi+6,24);t=cut
    T_=[A([x-64,YR-34,-1.5*r]),A([x-96,YR-70,-.4*r])]
    if nm=='n12a':lp=loopfree(x,hi+6,24);t=T_+[A([x-116,YR-120,0]),A([x-112,hi+14,0]),A([x-70,hi+8,2]),A([x-46,hi+16,2])]
    if nm=='n12':lp=loopfree(x,hi+6,24);t=T_+[A([x-104,YR-112,0]),A([x-84,hi+20,0]),A([x-40,hi+18,0]),A([x+10,hi+26,0]),A([x+62,hi+26,-2])]
    if nm=='n12b':lp=loopfree(x,hi+6,24);t=[A([x-56,YR-40,-1.5*r]),A([x-72,YR-74,-.4*r]),A([x-60,hi+44,0]),A([x-28,hi+28,0]),A([x+20,hi+26,0]),A([x+90,hi+14,-2]),A([x+190,hi-10,0])]
    if nm=='n13':lp=loopfree(x,NY-4,19,4);t=[A([x-46,YR-42,-1.4*r]),A([x-46,YR-66,-.4*r]),A([x-26,NY+16,0]),A([x+6,NY+10,0]),A([x+44,NY-6,0]),A([x+120,NY-40,0]),A([x+230,NY-86,0])]
    if nm=='n14':lp=loopfree(x,YR-72,14,2);t=[A([x-38,YR-42,-1.2*r]),A([x-34,YR-60,-.3*r]),A([x-14,YR-66,0]),A([x+10,YR-72,0]),A([x+36,YR-96,0]),A([x+110,NY-40,0]),A([x+225,NY-110,0])]
    ex=[]
    if nm=='n10b':e_,_=resample([(108,YR+158,0),(100,YR+200,0),(90,560,0)],r/3);ex=[(e_,r,const(YEL))]
    im,Q=finish(nm,B,[lp,out+t],nds,[ORG,YEL],it=200,extra=ex)
    im=im[0]
    if nm=='n10':im=scissors(im,(198,424),190,38)
    if nm=='n10b':im=scissors(im,(198,424),190,6)
    if nm[:3]=='n10':im.save('%s/%s_raw.png'%(OUT,nm))
def whole():
    """완성: m 전체 그림과 같은 크기"""
    global R,ROW;k=8.8/13;xs=[W*i for i in range(10)];x=0.;B=base(xs,range(10),edge_left=True)
    P=list(B)+[A([W*9+44,YR+0,-1.6*r]),A([W*9+38,YR-20,-2.6*r])]
    for X in xs[:0:-1]:P+=bound(X)+[SK(X)]
    P+=loopfree(x,YR-72,14,2)+[A([x-36,YR-28,-2.9*r]),A([x-40,YR-46,-1.2*r]),A([x-34,YR-62,-.3*r]),A([x-14,YR-67,0]),A([x+8,YR-74,0]),A([x+20,YR-104,0]),A([x-6,YR-160,0]),A([x-40,YR-200,0])]
    f=lambda p:A([(p[0]-W*4.5)*k+352,(p[1]-YR)*k+240,p[2]*k]);P=[f(p) for p in P];nb=len(B);S_,pin=resample([tuple(p)+((1,) if i<nb-1 or i==len(P)-1 else ()) for i,p in enumerate(P)],r*k/3)
    pin[:near(S_,P[nb-1])]=True;Q=relax(S_,pin,r*k,None,it=200,smooth=.15,log=False);draw('n15',[(Q,r*k,bands(Q,[near(Q,P[-19],len(Q)-500),near(Q,P[-8],len(Q)-400)],[CREAM,ORG,YEL],6))],[])
if __name__=='__main__':
    if sys.argv[1]=='n15':whole();sys.exit()
    if sys.argv[1] in ('n9','n10','n10b','n11a','n11','n12a','n12','n12b','n13','n14'):end(sys.argv[1]);sys.exit()
    for x in sys.argv[1:]:scene(x)
