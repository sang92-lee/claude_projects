# 대바늘 판의 실 숨기기: n14(묶은 자리)에서 이어지는 6장. 판·매듭은 n14 와 같은 실 길
import os,sys;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;D=os.path.dirname(H0);sys.path[:0]=[os.path.dirname(D)+'/대바늘/코드'];T=os.environ.pop('T',None);sys.argv0=sys.argv[1:]
import dk;TMP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid';dk.OUT=TMP if T else D
import n as N
from n import *
E=lambda k,v:float(os.environ.get(k,v))
K=.66;XE=205.;YE=207.;f=lambda p:A([(p[0]-X9)*K+XE,(p[1]-YR)*K+YE,p[2]*K]);rs=r*K;Ws=W*K
ALL=False;M_=10
def fabric():
    c=TMP+('/hide_fab4_%d.npz'%M_ if ALL else '/hide_fab2.npz')
    if os.path.exists(c):z=np.load(c);return z['Q'],int(z['i0'])
    x=X9;global XS9;m_=M_ if ALL else 11;xs=[X9+W*i for i in range(m_)];B=base(xs,range(m_),edge_left=True);ch=[A([xs[-1]+44,YR,-1.6*r]),A([xs[-1]+38,YR-20,-2.6*r])] if ALL else [A([xs[-1]+60,YR-28,-2.9*r])]
    if ALL:B=B[2:]
    for X in xs[:0:-1]:ch+=bound(X)+[SK(X)]
    B=B+ch;lp=loopfree(x,YR-72,14,2);t=[A([x-36,YR-28,-2.9*r]),A([x-38,YR-42,-1.2*r]),A([x-34,YR-60,-.3*r]),A([x-14,YR-66,0]),A([x+10,YR-72,0]),A([x+36,YR-96,0]),A([x+110,NY-40,0]),A([x+225,NY-110,0])]
    dr=N.draw;N.draw=lambda *a,**k:None;_,Q=finish('x',B,[lp,t],[],[ORG,YEL],it=200);N.draw=dr
    i0=near(Q,t[0],len(Q)-300);i1=near(Q,t[4],i0);Q=A([f(q) for q in Q[:i1+1]]);np.savez(c,Q=Q,i0=i0);return Q,i0
LG=292.
def tn(tip,d):
    """돗바늘 (마무리하기 수업과 같은 모양·색). d: 끝에서 구멍 쪽"""
    tip=A(tip,float);d=A(d,float);d/=np.linalg.norm(d);sd=A([-d[1],d[0],0]);w=lambda u,o=0:tuple(tip+u*d+o*sd);g=[[w(0)+(2.8,),w(28)+(5.6,)],[w(28)+(5.6,),w(LG-40)+(5.6,)]]
    for s in(1,-1):g.append([w(LG-42)+(4.6,),w(LG-33,s*10)+(2.9,),w(LG-11,s*10)+(2.9,),w(LG-3)+(4.,)])
    h=Hook(g);h.handle=1e9;h.tip=tip;h.eye=tip+d*(LG-22);h.col=hexc('#D3D7DE');h.ocol=hexc('#5A6170');return h
YL=E('YL',48);ZI=E('ZI',-2.);yl=YE+YL      # 숨기는 줄 높이와 깊이
XO=XE+Ws*4.35+E('XO',0)      # 앞으로 나오는 자리
def show(nm,tail,nd=None,gy=True,cut=None,post=None,col=YEL,pre=None,pcol=YEL):
    Q,i0=fabric();npre=0
    if pre is not None:
        q0=Q[0];S_,pin=resample([tuple(q0)+(1,)]+[tuple(p) for p in pre(q0)],rs/3)
        if nd is not None:S_=relax(S_,pin,rs,nd,it=60,smooth=.1,log=False)
        npre=len(S_)-1;Q=np.r_[S_[:0:-1],Q];i0+=npre
    P=[tuple(Q[-1])+(1,)]+[tuple(p) for p in tail]
    if len(P)>1:
        S_,pin=resample(P,rs/3)
        if nd is not None:
            hs=nd;S_=relax(S_,pin,rs,hs,it=60,smooth=.1,log=False)
        n0=len(Q);Q=np.r_[Q,S_[1:]]
    else:n0=len(Q)
    S=S0;st=[(Q,rs,bands(Q,[npre,i0],[pcol,CREAM,col],6) if npre else bands(Q,[i0],[CREAM,col],6))];im,d=render(700,500,S,st,nd,bg=BG);img=d['img'].astype(np.float32)
    from scipy import ndimage as ndi
    def blend(g,o,cond):
        a=np.where(cond,o,0.);a=np.where(g['E']&cond,min(1,o*1.5),a);a=ndi.gaussian_filter(a.astype(np.float32),S*.25)[...,None];img[:]=img*(1-a)+g['img']*a
    if len(P)>1 and gy:_,g=render(700,500,S,[(Q[n0:],rs,const(YEL))],None,bg=BG);blend(g,.30,(g['ID']>0)&(d['Z']>g['Z']+2*S))
    if npre and gy:_,g=render(700,500,S,[(Q[:npre],rs,const(YEL))],None,bg=BG);blend(g,.30,(g['ID']>0)&(d['Z']>g['Z']+2*S))
    if nd is not None:_,g=render(700,500,S,[],nd,bg=BG);blend(g,.34,(g['ID']>0)&(d['ID']>0)&(d['Z']>g['Z']+2*S))
    im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)
    if post:im=post(im)
    im.save('%s/%s_raw.png'%(dk.OUT,nm));print(nm,flush=True)
EDG=[(XE-30,YE-58,8),(XE-52,YE-20,8)]      # 매듭에서 왼쪽 가장자리로 도는 길
IN=[(XE-26,yl,2)]+[(XE+Ws*j,yl,ZI) for j in(0,1,2,3,4)]
yR=YE+51
def XR_():return XE+Ws*(M_-1)
def corner(q):x=XR_();return [(x+21,q[1]-3,-5),(x+28,q[1]-20,1),(x+21,yR,3)]     # 아래 모서리에서 바로 옆 틈으로
def inr(n):return [(XR_()-Ws*j,yR,ZI-1) for j in range(n)]
def first(k):
    global ALL,XE,M_
    ALL=True;M_=12;XE=499.-Ws*11;x=XR_();XL=x-Ws*4.35;out=[(XL-6,yR-4,10.)]
    if k==1:
        d=A([.5,.84,.65]);h=tn(A([x+12,yR-1,-4.]),d);e=h.eye
        show('tn22a',[],h,pre=lambda q:[(x+22,q[1]+6,4),(x+20,q[1]+44,26),(x+48,q[1]+112,80),(e[0]-30,e[1]-6,e[2]-4),(e[0]-3,e[1]-3,e[2]+13),tuple(e)+(1,),(e[0]+6,e[1]+6,e[2]-13),(e[0]+10,e[1]+18,e[2]-13),(e[0]+12,e[1]+32,e[2]-10)])
    if k==2:
        h=tn(A([XL-20,yR-13,19.]),A([1,.03,-.13]));e=h.eye
        show('tn22b',[],h,pre=lambda q:[(x+22,q[1]+4,0),(x+38,q[1]+2,6),(e[0]+2,e[1]+10,e[2]+13),tuple(e)+(1,),(e[0]+1,e[1]-11,e[2]-13),(e[0]+8,e[1]-34,e[2]-12),(e[0]+13,e[1]-58,e[2]-10)])
    if k==3:
        e=A([XL-74,yR-187,26]);d=A([.80,.60,0]);h=tn(e-d*(LG-22),d)
        show('tn22c',[],h,pre=lambda q:corner(q)+inr(5)+out+[(XL-30,yR-60,26),(e[0]+4,e[1]+12,36),tuple(e)+(1,),(e[0]-8,e[1]-2,e[2]-12),(e[0]-30,e[1]+18,e[2]-14),(e[0]-42,e[1]+44,e[2]-12)])
    if k==4:
        pt=(XL-22,yR-20);show('tn22d',[],None,pre=lambda q:corner(q)+inr(5)+out+[(XL-26,yR-26,22),(XL-48,yR-60,24),(XL-66,yR-96,22)],post=lambda im:scissors(im,(pt[0]-66,pt[1]+14),-10,34))
def scene(k):
    global ALL,XE
    if k>10:return first(k-10)
    if k==1:
        e=A([332.,58,10]);d=A([-1,.06,0]);d/=np.linalg.norm(d);h=tn(e-d*(LG-22),d)
        show('tn16',[(XE+34,YE-66,4),(XE+70,YE-92,8),(e[0]-26,e[1]+38,20),tuple(e+A([1,8,13])),tuple(e)+(1,),tuple(e+A([-3,10,-13])),(e[0]+14,e[1]+40,-12),(e[0]+20,e[1]+70,-10)],h)
    if k in(2,3):
        if k==2:tip=A([XE-10,yl-1,-4.]);d=A([-.5,.84,.65])
        else:tip=A([XO+20,yl-13,19.]);d=A([-1,.03,-.13])
        h=tn(tip,d);e=h.eye;o=[(XE-24,YE-62,8),(e[0]+(34 if k==2 else 1),e[1]-(74 if k==2 else 62),(e[2]*.75+12) if k==2 else 16),(e[0]+1,e[1]-10,e[2]+12),tuple(e)+(1,),(e[0]-3,e[1]+10,e[2]-12),(e[0]-9,e[1]+34,e[2]-12),(e[0]-14,e[1]+58,e[2]-10)]
        show('tn%d'%(15+k),[(XE+4,YE-60,10)]+o,h)
    OUTP=[(XO+6,yl-4,10.)]
    if k==4:
        e=A([XO+74,yl-172,26]);d=A([-.80,.60,0]);h=tn(e-d/np.linalg.norm(d)*(LG-22),d);show('tn19',[(XE-20,YE-50,9),(XE-38,YE-6,6)]+IN+OUTP+[(XO+30,yl-60,26),(e[0]-4,e[1]+12,36),tuple(e)+(1,),(e[0]+8,e[1]-2,e[2]-12),(e[0]+30,e[1]+18,e[2]-14),(e[0]+42,e[1]+44,e[2]-12)],h)
    if k in(5,6):
        pt=(XO+22,yl-20);show('tn20' if k==5 else 'tn20b',[(XE-20,YE-50,9),(XE-38,YE-6,6)]+IN+OUTP+([(XO+26,yl-26,22),(XO+48,yl-60,24),(XO+66,yl-96,22)] if k==5 else [(XO+14,yl-9,14.)]),post=(lambda im:scissors(im,(pt[0]+66,pt[1]+14),190,34)) if k==5 else None)
    if k==7:   # 다 된 판 전체: tn15 와 같은 크기, 실 끝 둘 다 숨긴 뒤
        ALL=True;XE=112.;show('tn21',[(XE-20,YE-50,9),(XE-38,YE-6,6),(XE-26,yl,2)]+[(XE+Ws*j,yl,ZI-3) for j in(0,1,2,3)],gy=False,col=CREAM,pcol=CREAM,pre=lambda q:corner(q)+[(a,b,c-5) for a,b,c in inr(3)])
for a in sys.argv0:scene(int(a))
