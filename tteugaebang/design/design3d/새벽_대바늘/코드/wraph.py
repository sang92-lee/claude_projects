# 겉뜨기에서 실 감는 손: tm8h(왼손이 X자 겹친 곳을 집고 오른손은 실을 잡음), tm9h(실을 쥔 채 오른 바늘을 다시 잡음)
import os,sys;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;D=os.path.dirname(H0);sys.path[:0]=[H0,os.path.dirname(D)+'/대바늘/코드'];T=os.environ.pop('T',None);ARG=sys.argv[1:]
import hand
from m import *
from PIL import ImageFilter
from scipy import ndimage as ndi
DST=hand.SP+'/mid' if T else D
E=lambda k,v:float(os.environ.get(k,v))
ks=.70;XC=E('XC',345);YC=E('YC',185);f=lambda p:A([(p[0]-X0)*ks+XC,(p[1]-NY)*ks+YC,p[2]*ks]);KH=E('KH',1.5)
HP=A([297.,303.])      # f2 가 집는 점
def hl(n,at,ang,mir,k=None):
    """at: 집는 점(단위), ang: 화면에서 시계 방향 회전"""
    k=k or KH;a=np.radians(ang);c,s=np.cos(a),np.sin(a)
    def g(u,v):
        x=(u-HP[0])*k*(-1 if mir else 1);y=(v-HP[1])*k;return A([at[0]*2+x*c-y*s,at[1]*2+x*s+y*c])
    return hand.aff(Image.open(hand.HD%n),g)
def needle2(t,u):n=needle(f(t),u,Rn*ks);return n
def comp(name,Q,cf,nds,split,left,right,gsplit=None):
    S=S0;im,d=render(700,500,S,[(Q,r*ks,cf)],join(*nds),bg=BG);img=d['img'].astype(np.float32);ID=d['ID'];SS=d['SS']
    def ghost(st,h,o):   # 가려진 바늘은 흐리게 비친다
        _,g=render(700,500,S,st,h,bg=BG);m=(g['ID']>0)&(ID>0)&(d['Z']>g['Z']+3*S);a=np.where(m,o,0.);a=np.where(g['E']&m,o*1.5,a);a=ndi.gaussian_filter(a.astype(np.float32),S*.25)[...,None];img[:]=img*(1-a)+g['img']*a
    for n in nds:ghost([],n,.2)
    down=lambda a:np.array(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32)[...,None]/255
    rgb=np.array(Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32);fg=ndi.binary_dilation(ID>0,iterations=2)
    far=fg&(ndi.grey_dilation(np.where(ID>=10,SS/1.,0),size=5)>split)&(ndi.maximum_filter(ID,size=5)>=10)&~(ID==1)
    out=np.zeros((1000,1400,3),np.float32);out[:]=hexc(BG)
    def put(m):a=down(m.astype(np.float32));out[:]=out*(1-a)+rgb*a
    def lay(l):h=np.asarray(l).astype(np.float32);a=h[...,3:]/255;out[:]=out*(1-a)+h[...,:3]*a
    put(far);lay(hl('f2',*left));lay(hl('f2',*right));put(fg&~far);lay(hl('f2t',*left));lay(hl('f2t',*right))
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save('%s/%s_raw.png'%(DST,name));print(name,flush=True)
def solve(P,a,b,nds,it=200):
    n=len(P);c=[tuple(q)+((1,) if (i<a-1 or i==n-1) else ()) for i,q in enumerate(P)];S_,pin=resample(c,r/3);ia=near(S_,P[a]);ib=near(S_,P[b-1],ia);pin[:near(S_,P[a-1])]=True
    Q=relax(S_,pin,r,join(*nds),it=it,smooth=.16,log=False);return Q,ia,ib
inv=lambda x,y,z:A([(x-XC)/ks+X0,(y-YC)/ks+NY,z/ks])
def run(n):
    if n=='tm8h':
        t,u=rnA(NY-104);yp=A([E('RX',505),E('RY',262)]);nds=[LN(),needle(t,u,Rn)]
        w=[A([X0+34,YB+6,-1.9*r]),inv(430,266,-20),inv(yp[0]-20,yp[1]-2,-4),inv(yp[0],yp[1],0),inv(yp[0]+50,yp[1]+40,-20),inv(600,390,-26),inv(700,480,-26)]
        left=(tuple(f(A([X0+4,NY+12,0]))[:2]+A([E('LX',2),E('LY',4)])),E('LA',-38),True);right=(tuple(yp),E('RA',0),False)
    else:
        w0,t,u=wrap('m9');w0=w0[:-len(BALL)-3];nds=[LN(),needle(t,u,Rn)];s=E('GS',325);g=t+u*s;yp=f(g)[:2]
        w=w0+[A([448,NY+4,-88.]),A([492,NY+24,-66]),A([532,NY+48,-40]),A([536,NY+78,0]),A([508,NY+103,42]),A([g[0]+18,g[1]-6,g[2]+4]),A([g[0]+30,g[1]+30,g[2]-30]),A([g[0]+120,g[1]+90,-40]),A([900,g[1]+200,-40])]
        left=(tuple(f(A([X0-W*E('LW',1.5),NY+14,0]))[:2]),E('LA',-38),True);right=(tuple(yp),E('RA',20),False)
    P,a,b=build(ring(X0,**OPEN),w);Q,ia,ib=solve(P,a,b,nds);i=near(Q,inv(yp[0],yp[1],0) if n=='tm8h' else w[-4],ib)
    q=A([f(p) for p in Q]);cf=bands(q,[ia-4,ib],[CREAM,ORG,YEL],soft=5);comp(n,q,cf,[needle2(X.tip,X.d) for X in nds],arclen(q)[i]+(2 if n=='tm8h' else 15),left,right)
for n in ARG:run(n)
