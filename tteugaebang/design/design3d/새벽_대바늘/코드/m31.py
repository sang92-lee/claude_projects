# 둘째 줄 시작: 코 10개 걸린 바늘은 왼손, 빈 바늘은 오른손. 첫 코(오른쪽 끝)만 노랗게
import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True
sys.path[:0]=[os.path.dirname(os.path.dirname(HERE))+'/대바늘/코드'];T=os.environ.pop('T',None);NM=sys.argv[1] if len(sys.argv)>1 else 'tm17n'
from dk import *
import fab;HERE=os.path.dirname(os.path.abspath(__file__))
from scipy import ndimage as ndi
A=np.array
N2=eval(os.environ.get('N2','None')) or [(424,362,3),(434,374,-6),(430,390,-20),(416,398,-28),(432,440,-28),(480,496,-16),(560,565),(612,608),(660,650)]
h=np.array(Image.open(HERE+'/손/h-k3.webp').convert('RGBA')).astype(np.float32);lab,_=ndi.label(h[...,3]>40);R2=ndi.binary_dilation(lab==2,iterations=3)&(lab!=1)
yy,xx=np.mgrid[:754,:884];right=h.copy();right[~R2]=0;h[R2]=0
G=(xx>229)&(xx<440)&(yy<490)|(xx>212)&(xx<440)&(yy>345)&(yy<440)|(xx>370)&(xx<640)&(yy>370)&(yy<640)&(yy>330+.55*(xx-370))&~((xx>606)&(yy>598))&(yy>.95*(xx-370)+300);h[G]=0
def lay(a,dx=0,dy=0):
    L=Image.new('RGBA',(1400,1000),(0,0,0,0));p=a.copy();p[...,:3]*=(p[...,3:]>0);L.paste(Image.fromarray(p.astype(np.uint8)).resize((1182,1000),Image.LANCZOS),(114+dx,dy));return L
fx=lambda x,y,z=0:A([57+.6686*x,.663*y,z])
W=22.;r=4.5;Rn=8.3;n=10;tip=fx(436,332);a=-np.arctan(.2568*.663/.6686);ca,sa=np.cos(a),np.sin(a)
def Rr(p):return A([tip[0]+p[0]*ca-p[1]*sa,tip[1]+p[0]*sa+p[1]*ca,p[2]])
F=fab.Fab(r,w=W/r,H=3.6,d=1.1,Rn=Rn,x0=-24-W*(n-1));F.yb=F.H*1.05+Rn+r+7
C=[A([F.x(n-1)+22,F.yb+48,0]),A([F.x(n-1)+15,F.yb+8,0])]
for i in range(n-1,-1,-1):C+=F.cast(i,-1,-1)
m0=[]
for i in range(n):m0.append(len(C));C+=F.onneedle(i,1,1,-1,0)
m0.append(len(C));C=[Rr(p) for p in C]
e=C[-1]
if NM=='tm17n2':C+=[fx(*p) for p in N2]
else:C+=[e+A([10,6,-4]),fx(452,470),fx(500,515),fx(560,565),fx(612,608),fx(660,650)]
S_,_=resample([tuple(p) for p in C],r/3);b0=near(S_,C[m0[-2]+1],len(S_)//2) if NM not in('tm17y','tm17n2') else near(S_,C[m0[0]],len(S_)//3)
cols=bands(S_,[b0],[CREAM,YEL],3)
if NM=='tm4':
    # 앞 장면 tm3 와 같은 코(매듭 고리 1 + 감아 코 9). 바늘 굵기만 손 그림에 맞춘다
    import m as M_,k as K_,mw as MW
    q=r/MW.r;MW.WW=W/q;MW.D=MW.WW/MW.k;MW.Rn=Rn/q;M_.Rn=MW.Rn/MW.k;M_.Q_=M_.Rn+M_.r;K_.Rn=MW.Rn;K_.ZN=K_.r+K_.Rn
    TX_=MW.XR+74*MW.k;fw=lambda p:Rr(A([(p[0]-TX_)*q,(p[1]-MW.NYW)*q,p[2]*q]))
    def iv(p):x,y=p[0]-tip[0],p[1]-tip[1];return A([(x*ca+y*sa)/q+TX_,(-x*sa+y*ca)/q+MW.NYW,p[2]/q])
    MW.BALLW=[iv(p) for p in [fx(446,455,-8),fx(500,515),fx(560,565),fx(612,608),fx(660,650)]]
    Q,cols0,_=MW.row0();cf0=cols0;S_=A([fw(p) for p in Q]);cols=lambda s:cf0(s/q)
nd=needle(tip,A([-ca,-sa,0]),Rn,L=330);S=S0
im,d=render(700,500,S,[(S_,r,cols)],nd,bg=BG)
w=np.array(Image.fromarray((d['ID']>0).astype(np.uint8)*255).resize((1400,1000),Image.LANCZOS)).astype(np.float32)/255
X=(np.arange(1400)[None,:]-114)/1.337+np.zeros((1000,1));Y=(np.arange(1000)[:,None])/1.326+np.zeros((1,1400))
bg=Image.new('RGBA',(1400,1000),BG);bg.alpha_composite(lay(h))
# 헌 그림의 코를 지우며 잘린 왼손 집게손가락 가장자리를 이어 그린다
u=lambda p:(114+p[0]*1.337,p[1]*1.3263);edge=[(223,338),(222.4,352),(220,374),(213,394),(204,408)]
skin=tuple(int(v) for v in np.array(bg)[int(338*1.3263),int(114+208*1.337)][:3]);pt=Image.new('RGBA',(1400,1000),skin+(0,));dr=ImageDraw.Draw(pt);dr.polygon([u(p) for p in edge+[(185,408),(185,341)]],fill=skin+(255,))
dr.line([u(p) for p in edge],fill='#6B3A2E',width=5,joint='curve')
bg=Image.new('RGBA',(1400,1000),BG);bg.alpha_composite(pt);bg.alpha_composite(lay(h));dr=ImageDraw.Draw(bg)
sk2=tuple(int(v) for v in np.array(bg)[int(366*1.3263),int(114+160*1.337)][:3]);x0,y0=u((158,384));dr.ellipse([x0-16,y0-15,x0+18,y0+16],fill=sk2);x0,y0=u((192,376));dr.ellipse([x0-10,y0-7,x0+9,y0+12],fill=skin)
al=np.array(bg)[...,:3]
ball=(X>606)&(Y>598);sk=ndi.binary_fill_holes(ball&(np.abs(al-np.array([255,246,230])).sum(-1)>30));w*=~sk;w*=X>30
o=al*(1-w[...,None])+np.array(im).astype(np.float32)[...,:3]*w[...,None]
im=Image.fromarray(np.clip(o,0,255).astype(np.uint8)).convert('RGBA')
t=np.array(lay(h));t[~((X<101)&(Y>345)&(Y<452))]=0;im.alpha_composite(Image.fromarray(t))      # 엄지는 코와 바늘 앞
k=1.085;TX,TY=448*1.337+114,368*1.3263;p=right.copy();L=Image.fromarray(p.astype(np.uint8)).resize((round(1182*k),round(1000*k)),Image.LANCZOS)
c=Image.new('RGBA',(1400,1000),(0,0,0,0));c.paste(L,(round(TX-46-448*1.337*k),round(TY-14-368*1.3263*k)));im.alpha_composite(c)
from PIL import ImageFilter
for bx in ((393,449,408,500),(358,488,378,503)):im.paste(im.crop(bx).filter(ImageFilter.GaussianBlur(3)),bx[:2])
im.convert('RGB').save(('/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid' if T else os.path.dirname(HERE))+'/%s_raw.png'%NM)
