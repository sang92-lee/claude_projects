# X자로 겹치기: m_b2_1..7(b_1->b_2), 화살표 b1_arrow, 돋보기 b_2x / b2_x, b_3x. 결과는 지금 폴더에
import os,sys,shutil,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as ndi
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);HERE=os.getcwd();os.chdir(D)
import b as B
from b import *
os.chdir(HERE);S_=int(os.environ.get('S','6'));RED=(228,87,46);INK=(74,52,28)
def shade(Q,lift,d,z,op=.42):
    """바닥에서 뜬 실의 그림자: 뜬 만큼 오른쪽 아래로 밀린 부드러운 그늘. 그 실보다 아래에 있는 것(바탕, 밑의 실)에만 진다"""
    V=SCN.view(Q);lf=lift*z;h,wd=d['Z'].shape;img=d['img'].astype(float);m=lf>.6
    if not m.any():return img
    base=Image.new('L',(wd,h),0);dr=ImageDraw.Draw(base);R=r*z*S_
    for i in np.where(m)[0]:
        x=(V[i,0]+.62*lf[i])*S_;y=(V[i,1]+.16*lf[i])*S_;dr.ellipse([x-R,y-R,x+R,y+R],fill=int(255*min(1,lf[i]/(r*z*.8))))
    a=ndi.gaussian_filter(np.asarray(base,float)/255,S_*2.0*z)
    own=np.zeros((h,wd),bool);dd=np.r_[0,np.cumsum(np.linalg.norm(np.diff(V,axis=0),axis=1))];lm=np.interp(d['SS'],dd,lf);yarn=d['ID']>=10;own=yarn&(lm>.6)
    dist=ndi.distance_transform_edt(~(yarn&(lm>8)))/S_;gp=np.clip((2.6-dist)/.5+.5,0,1)*(yarn&~own);img=img*(1-gp[...,None])+np.array([255,245,227])*gp[...,None]      # 뜬 실 둘레의 틈
    a=np.where(own,0,a)*op*np.where(yarn,1.35,1);return img*(1-a[...,None])+np.array([120,84,40])*a[...,None]*.55+img*a[...,None]*.45
def save(img,name):Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS).save(name)
def rend(Q,cf=None,phase=None):
    zm=SCN.ZM;return render(700,500,S_,[(SCN.view(Q),r*zm,cf or (lambda s:np.tile(YEL,(len(s),1))))],None)[1]
#---- 움직임: 화면 좌표 (x,y,뜬 높이 r단위)
T1=[(250,860,0),(420,790,0),(640,640,0)];X_=(610,630)
C0=np.array([610,365.]);R0=188
def ang(d):t=np.radians(d);return (C0[0]+R0*np.cos(t),C0[1]+R0*np.sin(t),0)
def tl(f):   # 짧은 실: 끝이 조금씩 b_2 자리로
    a=np.array(T1[:1]+[(420,790-0,0)]+[(600,672,0)],float);b=np.array([(290,905,0),(438,774,0),(610,630,0)],float);return [tuple((1-f)*p+f*q) for p,q in zip(a,b)]
FR={2:tl(.35)+[(762,520,0),(868,400,.6),(925,262,1.8),(962,120,2.6),(985,-40,3),(1000,-200,3)],
    3:tl(.7)+[(752,508,0),(812,378,0),(790,236,.8),(700,128,1.8),(560,72,2.6),(390,20,3),(200,-60,3),(40,-150,3)],
    4:tl(1)+[ang(45),ang(0),ang(-45),(604,170,.5),(462,196,1.4),(338,284,2.4),(208,390,3),(40,480,3),(-140,540,3)],
    5:tl(1)+[ang(45),ang(0),ang(-45),ang(-90),(474,236,.4),(414,352,1.2),(392,488,2.2),(330,640,3),(214,790,3),(80,930,3),(-60,1080,3)],
    6:tl(1)+[ang(45),ang(0),ang(-45),ang(-90),ang(-135),(423,372,.4),(462,484,1.6),(545,585,3.2),(640,690,3.7),(720,800,3.4),(790,930,3),(850,1100,3)]}
def frame(k):
    cam(1.1,-180,89.5);F=FR[k];ct=[W((x,y),z*r,1 if i in(0,len(F)-1) else 0) for i,(x,y,z) in enumerate(F)]
    P,pin=resample(ct,r/3);Q=relax(P,pin,r,None,it=60,smooth=.18,log=False);zz=np.interp(np.linspace(0,1,len(Q)),np.linspace(0,1,len(P)),P[:,2]);Q[:,2]=np.maximum(Q[:,2],zz)
    d=rend(Q);save(shade(Q,np.maximum(zz,0),d,SCN.ZM),'m_b2_%d_raw.png'%k);print('m_b2',k,flush=True)
def motion(ks):
    shutil.copy(D+'/b_1_raw.png','m_b2_1_raw.png');shutil.copy(D+'/b_2_raw.png','m_b2_7_raw.png')
    for k in ks:frame(k)
#---- 화살표: M C 길
ARW=[((1022,322),),((1010,110),(790,45),(600,50)),((400,62),(300,220),(330,380)),((365,560),(560,610),(700,760)),((770,835),(880,850),(1010,850))]
def path():return 'M%d %d '%ARW[0][0]+' '.join('C'+' '.join('%d %d'%p for p in s) for s in ARW[1:])
def pts():
    o=[];p0=ARW[0][0]
    for s in ARW[1:]:
        t=np.linspace(0,1,120)[:,None];a,b,c,e=[np.array(q,float) for q in (p0,)+s];o.append((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*e);p0=s[-1]
    return np.vstack(o)
def arrow():
    K=3;c=pts();lay=Image.new('RGBA',(1400*K,1000*K),(0,0,0,0));dr=ImageDraw.Draw(lay);e=c[-1];v=c[-1]-c[-12];v/=np.linalg.norm(v);n=np.array([-v[1],v[0]])
    for ex,col in((6,(255,255,255,255)),(0,RED+(255,))):
        R=(8+ex)*K
        for p in c[:-14]:dr.ellipse([p[0]*K-R,p[1]*K-R,p[0]*K+R,p[1]*K+R],fill=col)
        q=e+v*ex*1.5;b=e-v*(48+ex);w_=28+ex*1.6;dr.polygon([tuple(q*K),tuple((b+n*w_)*K),tuple((b-n*w_)*K)],fill=col)
    lay=lay.resize((1400,1000),Image.LANCZOS);lay.save('b1_arrow.png');im=Image.open(D+'/b_1_raw.png').convert('RGBA');im.alpha_composite(lay);im.convert('RGB').save('b_1_with_arrow.png');print(path())
#---- 겹친 자리 표시
def cross(Q,near):
    V=SCN.view(Q)[:,:2]*2;best=(1e9,)
    for i in range(0,len(V)):
        L=np.linalg.norm(V-V[i],axis=1);L[max(0,i-25):i+26]=1e9;j=int(L.argmin())
        s=L[j]+.02*np.linalg.norm(V[i]-near)
        if s<best[0]:best=(s,i,j)
    i,j=best[1:];return (V[i]+V[j])/2,i,j
def emph(Q,i,j,span=1e9,gap=0):
    """i, j 가운데 위에 있는 실은 그대로, 밑의 실은 어둡게. 위 실 둘레에 틈과 그림자"""
    zm=SCN.ZM;V=SCN.view(Q);top,bot=(i,j) if V[i,2]>V[j,2] else (j,i);dd=np.r_[0,np.cumsum(np.linalg.norm(np.diff(V,axis=0),axis=1))];n=26
    def cf(s):t=np.clip((n*(dd[1]-dd[0])*3-np.abs(s-dd[bot]))/6,0,1)[:,None];return np.tile(YEL,(len(s),1))*(1-t)+np.array(YEL)*.90*t
    d=rend(Q,cf);img=d['img'].astype(float);un=(d['ID']>=10)&(np.abs(d['SS']-dd[bot])<n*3*(dd[1]-dd[0]));ov=(d['ID']>=10)&(np.abs(d['SS']-dd[top])<n*(dd[1]-dd[0]))
    dist=ndi.distance_transform_edt(~ov)/S_/zm;g=np.clip((gap-dist)/.5+.5,0,1)*un;sh=np.clip(1-(dist-gap)/9,0,1)*un*(1-g)*.28
    ot=np.roll(ndi.gaussian_filter(ov.astype(float),S_*zm*2),(int(4*S_*zm),int(3*S_*zm)),(0,1))*(~ov)*.16*(d['ID']<10)
    img=img*(1-sh[...,None])+np.array([70,42,14])*sh[...,None];img=img*(1-g[...,None])+np.array([255,245,227])*g[...,None];img=img*(1-ot[...,None])+np.array([110,78,40])*ot[...,None];return img
def ringd(dr,c,R,K,w1=13,w2=6):
    for ww,col in((w1,(255,255,255,255)),(w2,RED+(255,))):
        q=(R+ww/2)*K;dr.ellipse([c[0]*K-q,c[1]*K-q,c[0]*K+q,c[1]*K+q],outline=col,width=int(ww*K))
def layer(pic,rings,lens=None,small=()):
    """pic: 확대 그림(돋보기 안). 투명 층을 돌려준다"""
    K=3;lay=Image.new('RGBA',(1400*K,1000*K),(0,0,0,0))
    for im,c,R in small:      # 겹친 곳만 강조해서 다시 그린 조각
        m=Image.new('L',lay.size,0);ImageDraw.Draw(m).ellipse([(c[0]-R)*K,(c[1]-R)*K,(c[0]+R)*K,(c[1]+R)*K],fill=255);lay.paste(im.resize(lay.size,Image.LANCZOS).convert('RGBA'),(0,0),m)
    dr=ImageDraw.Draw(lay)
    if lens:
        c,R,src=lens;v=np.array(c,float)-src[0];v/=np.linalg.norm(v);a=src[0]+np.array([src[1]+4,-2.]);b=np.array(c)+(R+4)*np.array([-.76,.65])
        for ww,col in((11,(255,255,255,255)),(5,RED+(255,))):dr.line([tuple(a*K),tuple(b*K)],fill=col,width=ww*K)
        m=Image.new('L',lay.size,0);ImageDraw.Draw(m).ellipse([(c[0]-R)*K,(c[1]-R)*K,(c[0]+R)*K,(c[1]+R)*K],fill=255);t=Image.new('RGBA',lay.size);s=pic.size[0]*K;t.paste(pic.resize((int(s),int(s)),Image.LANCZOS).convert('RGBA'),(int((c[0]-R)*K),int((c[1]-R)*K)));lay.paste(t,(0,0),m);dr=ImageDraw.Draw(lay);ringd(dr,c,R,K,17,9)
    for c,R in rings:ringd(dr,c,R,K)
    return lay.resize((1400,1000),Image.LANCZOS)
LC,LR=(1105,225),165
def img_(a):return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
def mark2():
    Q=pickle.load(open(D+'/b_2_info.pkl','rb'))['Q'];cam(1.1,-180,89.5);c,i,j=cross(Q,np.array([610,630.]));print('b_2 X',c,i,j)
    SCN.ZM=2.75;SCN.OX=SCN.OY=0;q=SCN.view((Q[i:i+1]+Q[j:j+1])/2)[0]/2.75;SCN.OX=q[0]-LR/2/2.75;SCN.OY=q[1]-LR/2/2.75   # 돋보기 왼쪽 위가 (0,0)
    big=img_(emph(Q,i,j,gap=2.2)).resize((1400*2,1000*2),Image.LANCZOS).crop((0,0,LR*4,LR*4)).resize((LR*2,LR*2),Image.LANCZOS)
    # 선이 실과 겹치지 않게 겹친 자리의 오른쪽에서 나간다
    lay=layer(big,[(c,50)],(LC,LR,(c,50)));lay.save('b2_x.png');im=Image.open(D+'/b_2_raw.png').convert('RGBA');im.alpha_composite(lay);im.convert('RGB').save('b_2x_raw.png')
def mark3():
    Q=pickle.load(open(D+'/b_3_info.pkl','rb'))['Q'];cam(1.1,-180,89.5);sm=[];rg=[]
    for near in((466,240),(735,500)):
        c,i,j=cross(Q,np.array(near,float));print('b_3',c,i,j);sm.append((img_(emph(Q,i,j,gap=1.6)),c,48));rg.append((c,50))
    lay=layer(None,rg,small=sm);lay.save('b3_x.png');im=Image.open(D+'/b_3_raw.png').convert('RGBA');im.alpha_composite(lay);im.convert('RGB').save('b_3x_raw.png')
if __name__=='__main__':
    for a in sys.argv[1:] or ['m','a','2','3']:
        if a=='m':motion([2,3,4,5,6])
        elif a=='a':arrow()
        elif a=='2':mark2()
        elif a=='3':mark3()
        else:motion([int(a[1:])])
