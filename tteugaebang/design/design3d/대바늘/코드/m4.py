# m4 두 손에 바늘 하나씩: 앱의 손 그림(h-k3)에서 손만 살리고 코와 실은 같은 입체 실로 바꾼다
from dk import *
import m as M
from scipy import ndimage as ndi
A=M.A;H=Image.open(os.path.dirname(OUT if not os.environ.get('T') else '/Users/sanghyeok/claude-projects/tteugaebang/design/design3d/대바늘')+'/../../dist/h-k3.webp').convert('RGBA')
h=np.array(H).astype(np.float32)
G=np.zeros(h.shape[:2],bool);yy,xx=np.mgrid[:754,:884]
line=lambda x:418-(x-100)*.2568      # 왼쪽 바늘의 가운데 선
G|=(xx>229)&(xx<440)&(yy<490)|(xx>212)&(xx<440)&(yy>345)&(yy<440)
G|=(xx>370)&(xx<640)&(yy>370)&(yy<640)&(yy>330+.55*(xx-370))&~((xx>606)&(yy>598))&(yy>.95*(xx-370)+300)   # 실뭉치로 가던 실
h[G]=0
fx=lambda x,y,z=0:A([57+.6686*x,.663*y,z])     # 손 그림 화소 -> 단위
bg=Image.new('RGBA',(1400,1000),BG);hi=Image.fromarray(h.astype(np.uint8)).resize((1182,1000),Image.LANCZOS);bg.alpha_composite(hi,(114,0))
r=6.2;k=r/M.r;Rn=8.6;tip=fx(431,333);ang=np.degrees(np.arctan(.2568*.663/.6686));a=np.radians(-ang)
def R(p):
    x,y,z=(p[0]-M.X0-74)*k,(p[1]-M.NY)*k,p[2]*k*1.0;return A([tip[0]+x*np.cos(a)-y*np.sin(a),tip[1]+x*np.sin(a)+y*np.cos(a),z])
D=29/k;P=[R(A([M.X0-5.0*D-40,M.NY+4,-40])),R(A([M.X0-5.0*D-24,M.NY+14,-40]))]
M.Q_=Rn/k+M.r
for i in(5,4,3,2,1,0):P+=[R(p) for p in M.ring(M.X0-D*i,yb=M.NY+88)]
b=len(P);a0=b-11
P+=[R(A([M.X0+20,M.NY+96,-1.7*M.r])),fx(402,420,-8),fx(440,470),fx(500,515),fx(560,565),fx(612,608),fx(660,650)]
S_,pin=resample([tuple(p)+((1,) if i in(0,b-1) or i>b else ()) for i,p in enumerate(P)],r/3)
nd=needle(tip,A([-np.cos(a),-np.sin(a),0]),Rn,L=190);Q=relax(S_,pin,r,nd,it=160,smooth=.15,log=False)
S=S0;cf=bands(Q,[near(Q,P[a0])-3,near(Q,P[b-1])],[CREAM,ORG,YEL],4);im,d=render(700,500,S,[(Q,r,cf)],nd,bg=BG)
w=np.array(Image.fromarray((d['ID']>0).astype(np.uint8)*255).resize((1400,1000),Image.LANCZOS)).astype(np.float32)/255
xs=(np.arange(1400)-114)/1.337;ys=np.arange(1000)/1.326;X,Y=np.meshgrid(xs,ys);w*=(X>150)
ball=(X>606)&(Y>598);al=np.array(bg)[...,:3];sk=ball&(np.abs(al-np.array([255,246,230])).sum(-1)>30);sk=ndi.binary_fill_holes(sk);w*=~sk
o=np.array(bg)[...,:3]*(1-w[...,None])+np.array(im).astype(np.float32)[...,:3]*w[...,None]
Image.fromarray(o.astype(np.uint8)).save(OUT+'/m4_raw.png')
