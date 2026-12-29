# 마무리 ti1a~ti7b (네 줄 판). python3 ../ti1.py 이름들
from ti import *
from mqg import yoT
from mf import rs
from PIL import ImageDraw
ORG_=hexc('#D4792A');Y2=y2+2;Z=Z4;LN=365.
CAMT=lambda:camto(1.15,(xe,yV,Z),(412,455))
QF=np.load('q_ref.npy')
def top(p,g=17):
    d=np.hypot(QF[:,0]-p[0],QF[:,1]-p[1]);return (p[0],p[1],max(p[2],QF[d<15][:,2].max()+g if (d<15).any() else p[2]))
U=lambda u,y,z:(xe+u*L,y,z)
px=lambda p:(SCN.view(np.array([p[:3]],float))[0,:2]*2)
def ndl(tip,d,zf,side=None):
    """돗바늘: tip에서 d(실 구멍 쪽) 방향, 앞뒤(z)는 zf(x)로 살짝 휜다"""
    tip=np.array(tip,float);d=np.array(d,float);d/=np.linalg.norm(d);sd=np.array([-d[1],d[0],0.])
    def W(u,o=0):
        p=tip+u*d+o*sd;p[2]=zf(p[0]) if zf else p[2];return tuple(p)
    us=np.r_[0,10,30,np.arange(45,LN-46,8),LN-44];R=np.interp(us,[0,30,999],[3.4,7,7])
    segs=[[W(u)+(q,) for u,q in zip(us,R)]]
    for sg in(1,-1):segs.append([W(LN-46)+(5.6,),W(LN-36,sg*10.5)+(3.3,),W(LN-12,sg*10.5)+(3.3,),W(LN-3)+(4.6,)])
    h=Hook(segs);h.hp=W(LN+4000);h.tip=np.array(W(0));h.eye=np.array(W(LN-24));h.d=d;h.needle=True;return h
def scis(img,c,ang,op,k=1.):
    """가위(위에서 본 그림). c: 날이 만나는 자리(화소), ang: 손잡이 쪽 방향(도, 화면 시계 방향), op: 벌린 각"""
    s=3;W,H=img.size;ov=Image.new('RGBA',(W*s,H*s),(0,0,0,0));dr=ImageDraw.Draw(ov);ol=(91,74,138,255);pv=np.array(c,float)+k*82*np.array([np.cos(np.radians(ang)),np.sin(np.radians(ang))])
    def pt(a,x,y):
        a=np.radians(a);return tuple((pv+k*np.array([x*np.cos(a)-y*np.sin(a),x*np.sin(a)+y*np.cos(a)]))*s)
    for sg in(-1,1):
        a=ang+sg*op/2;G_=lambda P,f:(dr.polygon([pt(a,*p) for p in P],fill=f),dr.line([pt(a,*p) for p in P+P[:1]],fill=ol,width=int(4*s*k),joint='curve'))
        G_([(-158,-sg*1),(-136,sg*8),(0,sg*17),(14,sg*4),(0,-sg*6)],(222,217,242,255) if sg<0 else (205,198,232,255))
        G_([(-6,-sg*8),(-6,sg*9),(70,-sg*20+0),(74,-sg*38)],(138,99,210,255))
        cx,cy=pt(a,112,-sg*42);R=44*k*s
        dr.ellipse([cx-R,cy-R,cx+R,cy+R],fill=ol);q=R-4*s*k;dr.ellipse([cx-q,cy-q,cx+q,cy+q],fill=(150,112,220,255));q=R-17*s*k;dr.ellipse([cx-q,cy-q,cx+q,cy+q],fill=ol);q=R-21*s*k;dr.ellipse([cx-q,cy-q,cx+q,cy+q],fill=(0,0,0,0))
    x,y=pt(0,0,0);R=8*k*s;dr.ellipse([x-R,y-R,x+R,y+R],fill=(240,236,252,255),outline=ol,width=int(3*s*k));ov=ov.resize((W,H),Image.LANCZOS);im=img.convert('RGBA');im.alpha_composite(ov);return im.convert('RGB')
def draw2(strs,h,name,post=None,pts={}):
    zm=SCN.ZM;g=SCN.viewhook(h) if h is not None else None
    if getattr(h,'needle',False):g.col=hexc('#D3D7DE');g.ocol=hexc('#5A6170')
    im,d=render(700,500,S_,[(SCN.view(Q),r*zm,(lambda f:lambda s:f(s/zm))(cf)) for Q,cf in strs],g,lw_in=1.15);im=im.convert('RGB').resize((1400,1000),Image.LANCZOS)
    if post:im=post(im)
    im.save(name+'_raw.png');o={k:[int(round((px(p)[0]-114)/1182*340)),int(round(px(p)[1]/1000*290))] for k,p in pts.items()};pickle.dump(dict(Q=[a for a,_ in strs],px=o),open(name+'_info.pkl','wb'));print(name,o,flush=True)
# ---- 실 길
LP2=[(xe-10,Y2-.8*r,Z+1.0*r),(xe-27,Y2-3.0*r,Z+1.4*r),(xe-27,Y2-6.0*r,Z+1.2*r),(xe-12,Y2-8.2*r,Z+.5*r),(xe+12,Y2-8.2*r,Z-.5*r),(xe+27,Y2-6.0*r,Z-1.2*r),(xe+27,Y2-3.0*r,Z-1.4*r),(xe+10,Y2-.8*r,Z-1.0*r)]
U0=[(xe-gg,yV,Z)];D0=[(xe+gg,yV,Z)]+BD
ST2=[(xe-10,y2A+1*r,Z-5.8*r),(xe-54,Y2-1*r,Z-4*r),(xe-52,Y2-3.8*r,Z-3.4*r),(xe-30,Y2-4.6*r,Z-2.6*r),(xe,Y2-4.6*r,Z),(xe+30,Y2-4.6*r,Z+2.6*r)]
TL=[(xe+50,Y2-50,Z+4),(xe+80,Y2-120,Z),(xe+90,Y2-170,Z-6),(xe+92,Y2-215,Z-8)]
LP3=[(xe-6,Y2-1.0*r,Z+1.5*r),(xe,Y2-2.6*r,Z),(xe+6,Y2-1.0*r,Z-1.5*r)]
ST3=[(xe-10,y2A+1*r,Z-5.4*r),(xe-28,Y2-.2*r,Z-2*r),(xe-22,Y2-1.4*r,Z),(xe,Y2-1.3*r,Z),(xe+20,Y2-1.6*r,Z)]
KN=U0+LP3+D0+ST3;KK=(LP3[0],LP3[-1])
SC_='sc' in os.environ.get('PANEL','');DY=-75 if SC_ else 0;DA=-4.5 if SC_ else 0;DZ=28 if SC_ else 0;Y1,Y3_=262+DY,257+DY   # 가는 길, 돌아오는 길의 높이
AR=[(xe+24,Y2-1.0*r,Z-1.8*r),(xe+12,Y2-.2*r,Z-4.2*r),(xe-12,Y2+1.5*r,Z-6.4*r),(xe-24,y2A+(-.6 if SC_ else 3.2)*r,24),(xe-32,y2A+(1. if SC_ else 7.5)*r,30)]
if SC_:AR=[(xe+24,Y2-1.0*r,Z-1.8*r),(xe+8,Y2+.6*r,Z-6*r),(xe-14,y2A+.4*r,18),(xe-33,Y1-3,32)]
TUN=[U(u,Y1,46) for u in (-.45,.5,1.5,2.5,3.5,4.4)]
OUT=[U(4.82,256+DY,60),U(5.03,254+DY,80),U(5.12,252+DY,97)]
IN_=[U(4.6,251+DY,99),U(4.2,253+DY,97),U(3.98,254+DY,80),U(3.8,257+DY,58)]
BACK=[U(u,Y3_,38) for u in (3.4,2.5,1.6)]+[U(1.25,254+DY,56),U(1.02,253+DY,80),U(.9,254+DY,97)]
def zt5(x):   # 돗바늘 5: 왼쪽 가장자리에서 들어가 u=5 구멍으로 나온다
    return float(np.interp((x-xe)/L,[-9,-1.2,-.4,4.6,5.0,5.35,9],[62,56,46,46,74,99+DZ,103+DZ]))
def zt6(x):
    if SC_:return float(np.interp((x-xe)/L,[.3,.75,1.0,1.4,3.75,4.02,4.2,9],[111,107,86,48,44,92,110,126]))
    return float(np.interp((x-xe)/L,[-9,.55,1.0,1.4,3.6,4.0,4.4,9],[103+DZ,99+DZ*.3,76,44,42,74,99+DZ,104+DZ]))
fr=lambda *a:list(a)
def thread(E,d,inn,n=(0,0)):
    """실 구멍을 뒤에서 앞으로/앞에서 뒤로 지나는 실"""
    return [(E[0],E[1],E[2]+15),(E[0],E[1],E[2],1),(E[0],E[1],E[2]-15)]
def state(nm):
    m={}
    if nm in('ti1a','ti1b'):
        h=ohook((xe-64,hy,Z),(1,0,0),gl=420);T=[(xe-16,y2A+1*r,Z-7*r),(xe-46,y2-10,Z-9*r),(xe-72,y2-50,Z-9*r),(xe-86,y2-100,Z-9*r),(xe-90,y2-150,Z-9*r)];c=up_()+rgh(h,xe)+dn_();m.update(lp=(c[0],c[-1]),cut=T[3])
        if nm=='ti1a':return c+T+[(xe-90,y2-190,Z-9*r),(xe-88,y2-260,Z-9*r)],h,m
        m['ex']=[(xe-94,y2-119,Z-9*r),(xe-92,y2-150,Z-9*r),(xe-89,y2-200,Z-9*r),(xe-86,y2-290,Z-9*r)];return c+T[:3]+[(xe-85,y2-97,Z-9*r)],h,m
    if nm=='ti1':
        h0,Y,_=yoT(xe-86,hy,Z,Z-9*r);c=up_()+rgh(h0,xe)+dn_();m.update(lp=(c[0],c[-1]),yo=Y[4]);return c+[(xe-12,y2A+1*r,Z-6.5*r)]+Y[:-3],h0,m
    if nm.startswith('m'):
        k=int(nm[1:]);m['lp']=(LP2[0],LP2[-1])
        if k in(1,2):
            from wr import fl_
            if k==1:
                # 막 고리를 빠져나온 순간: 고리 속에 두 가닥(판에서 나온 실 + 되돌아가 왼쪽 위 자른 끝으로 가는 실)
                h=ohook((xe+78,Y2-2.6*r-62,Z),(1,0,0),gl=420);LP1=[(LP2[0])]+[(xe+(x-xe)*1.06,Y2+(y-Y2)*1.12,z) for x,y,z in LP2[1:-1]]+[LP2[-1]];m['lp']=(LP1[0],LP1[-1]);y1,y3=Y2-3.1*r,Y2-6.1*r
                A=[(xe-10,y2A+1*r,Z-5.8*r),(xe-54,Y2-.4*r,Z-4*r),(xe-54,Y2-2.4*r,Z-3.6*r),(xe-30,y1,Z-2.7*r),(xe,y1,Z),(xe+30,y1,Z+2.6*r),(xe+70,y1-1,Z+.4*r),(xe+100,y1-10,Z-2*r)]
                Bk=[(xe+92,Y2-6.4*r,Z+3.3*r),(xe+62,y3+4,Z+3.4*r),(xe+30,y3,Z+2.6*r),(xe,y3,Z),(xe-30,y3-1,Z-2.6*r),(xe-58,Y2-62,Z-3.4*r),(xe-80,Y2-84,Z-3.4*r),(xe-96,Y2-112,Z-3.4*r),(xe-107,Y2-140,Z-3.4*r)]
                m['end']=Bk[-1];return U0+LP1+D0+A+[tuple(p) for p in fl_(FN.hk3(h),h)]+Bk,h,m
            t=(xe+108,Y2-2.6*r-120);h=ohook((t[0],t[1],Z+4),(1,0,0),gl=420)
            dr=fl_(FN.hk3(h),h)+[h.W((37,44,FN.QT+3)),h.W((43,72,FN.QT+3)),h.W((46,92,FN.QT+2)),h.W((47,106,FN.QT))];return U0+LP2+D0+ST2+[(xe+62,Y2-70,Z-4)]+[tuple(p) for p in dr],h,m
        if k==6:m['lp']=KK;m['kn']=1;return KN+TL,None,m
        f={3:0.,4:.4,5:.75}[k];A=LP2+D0+ST2+TL;B=rs(LP3,8)+D0+[ST3[0]]+rs(ST3[:3],3)[1:]+ST3[2:]+TL;assert len(A)==len(B)
        M=[tuple((1-f)*np.array(a[:3])+f*np.array(b[:3])) for a,b in zip(A,B)];m['lp']=(M[0],M[7]);return U0+M,None,m
    m.update(lp=KK,kn=1)
    if nm=='ti4':
        E=np.array([xe-30,Y2-135,Z+10]);h=ndl((E[0]+LN-24,E[1],E[2]),(-1,0,0),None);m['eye']=E;E=h.eye
        return KN+[(xe+34,Y2-46,Z+8),(E[0]-6,E[1]+50,E[2]+14),(E[0],E[1]+10,E[2]+13),(*E,1),(E[0]+3,E[1]+12,E[2]-14),(E[0]+8,E[1]+45,E[2]-18),(E[0]+10,E[1]+72,E[2]-18)],h,m
    c=KN+AR
    if nm=='ti5a':
        h=ndl(U(-.52,Y1,56),(-1,.0,0),zt5);m['tip']=h.tip
        return c[:-2]+[(xe-50,y2A+(3.5+DA)*r,40),(xe-95,y2A+(3+DA)*r,50),(xe-190,y2A+(1+DA)*r,60),(xe-300,y2A+DA*r,60)],h,m
    if nm=='ti5':
        h=ndl(U(5.78,256+DY,0),(-1,(Y1-256-DY)/(6*L),0),zt5);E=h.eye;m.update(tip=h.tip,eye=E,out=OUT[1])
        return c[:-2]+[(E[0]+14,E[1]-34,E[2]+8),(E[0]+2,E[1]-12,E[2]+14),(*E,1),(E[0]-2,E[1]+12,E[2]-14),(E[0]-8,E[1]+40,E[2]-14),(E[0]-14,E[1]+66,E[2]-14)],h,m
    c=c+TUN+OUT
    if nm=='ti5b':
        E0=np.array(U(6.0,118,104+DZ));h=ndl(E0+(LN-24)*nrm(np.array([1,-.42,0])),(-1,.42,0),None);E=h.eye;m.update(eye=E,out=OUT[1])
        return c+[U(5.5,232+DY*.9,104+DZ),U(5.95,175+DY*.5,104+DZ),(E[0]-3,E[1]+14,E[2]+14),(*E,1),(E[0]+4,E[1]+10,E[2]-14),(E[0]+20,E[1]+40,E[2]-12),(E[0]+28,E[1]+66,E[2]-6)],h,m
    if nm in('ti6a','ti6'):
        tp=4.12 if nm=='ti6a' else .32;h=ndl(U(tp,253+DY,0),(1,0,0),(lambda x:float(np.interp((x-xe)/L,[0,4.1,4.45,9],[84+DZ*.8,84+DZ*.8,99+DZ,104+DZ]))) if nm=='ti6a' else zt6)
        if nm=='ti6a':
            m.update(tip=h.tip,out=OUT[1]);return c+[U(5.5,262+DY,112+DZ),U(6.0,290+DY,108+DZ),U(6.7,300+DY,106+DZ),U(8,285+DY,106+DZ),U(10,265+DY,106+DZ)],h,m
        E=h.eye;m.update(tip=h.tip,eye=E,out=OUT[1],into=IN_[2]);return c+[U(5.45,264+DY,112+DZ),U(5.9,288+DY,108+DZ),U(6.5,285+DY,108+DZ),(E[0]-14,E[1]+16,E[2]+15),(*E,1),(E[0]+2,E[1]-13,E[2]-14),(E[0]-3,E[1]-32,E[2]+2),top((E[0]-6,E[1]-56,E[2]+6)),top((E[0]-8,E[1]-74,E[2]+6))],h,m
    c=c+IN_+BACK
    # 늘어진 실 끝: 부드러운 S자, 판 위로 넉넉히 띄운다
    def DD(x,y,z):      # 화면 자리와 깊이 -> 공간 좌표
        V=lambda q:SCN.view(np.array([q],float))[0,:2]*2
        o=V((0,0,0));A=np.array([V((1,0,0))-o,V((0,1,0))-o]).T;e=V((0,0,1))-o;return tuple(np.linalg.solve(A,np.array([x,y-(165 if SC_ else 0)],float)-o-e*z))+(z,1)
    ts=np.linspace(.06,1,16);bz=lambda a,b,c_,d:a*(1-ts)**3+3*b*ts*(1-ts)**2+3*c_*ts**2*(1-ts)+d*ts**3
    dr=[DD(x,y,z) for x,y,z in zip(bz(514,532,556,528),bz(636,725,810,935),np.interp(ts,[0,.22,1],[106,158+DZ*.3,158+DZ*.3]))]
    if nm in('ti6b','ti7'):m.update(end=dr[-1],cut=DD(519,671,150),out=BACK[-2]);return c+dr,None,m
    if nm=='ti7b':m.update(out=BACK[-2]);return c[:-2]+[U(1.12,254+DY,64)],None,m
def nrm(v):return v/np.linalg.norm(v)
PULL=('ti5b','ti6a','ti6','ti6b','ti7','ti7b')
SIDE=[None]
def side(ref):
    # 다 당긴 뒤: 매듭은 그대로 두고 매듭에서 옆 틈까지만 팽팽하게. 여섯 장이 이 결과를 같이 쓴다
    if SIDE[0] is not None:return SIDE[0]
    if os.path.exists('side.npy') and not os.environ.get('RESIDE'):SIDE[0]=np.load('side.npy');return SIDE[0]
    c=KN+AR+TUN+OUT;P,pin=resample(F4+c,r/3);P=P[CUT:];pin=pin[CUT:];j=idx(P,F4[-1])-4;ib=idx(P,BD[-1]);P[:j]=ref[:j];pin[:j]=True;gw=np.ones(len(P));gw[:ib+8]=SCN.SQ
    Q=relax(P,pin,r,None,it=600,smooth=.12,gapw=gw,free=(j-1,len(P)-1));k0=idx(P,ST3[-1])+4;k1=idx(P,TUN[2])
    P=Q.copy();pin[:k0]=True;pin[k1:]=True
    Q=relax(P,pin,r,None,it=900,smooth=.2,gapw=gw,shrink=[(k0-1,k1+1,.4,1.05)]);SIDE[0]=Q[:k1];np.save('side.npy',Q[:k1]);return SIDE[0]
CUT=0
def cutix(Q):
    i=np.where(Q[:,1]>yV+400)[0];return int(i[-1])+1 if len(i) and SC_ else 0
TJ=dict(ti1a='tj1a',ti1b='tj1b',ti1='tj1c',m_ti2_1='tj1d',m_ti2_2='tj1e',m_ti2_3='m_tj1d_3',m_ti2_5='m_tj1d_5',m_ti2_4='tj1f',m_ti2_6='tj1g',ti4='tj1h',ti5a='tj1i',ti5='tj1j',ti5b='tj1k',ti6a='tj1l',ti6='tj1m',ti6b='tj1n',ti7='tj1o',ti7b='tj1p',ti9a='tj1q',ti9b='tj1r',ti9c='tj1s',ti9d='tj1t',ti9e='tj1u',ti9g='tj1r2')
def run(names):
    global CUT
    ref=np.load('q_ref.npy');CAMT();CUT=cutix(ref);ref=ref[CUT:]
    for nm in names:
        c,h,m=state(nm);P,pin=resample(F4+c,r/3);P=P[CUT:];pin=pin[CUT:];iN=idx(P,F4[-1]);j=iN-4
        ib=idx(P,BD[-1]);P[:j]=ref[:j];pin[:j]=True;sh=[]
        lo=j-1;gw=np.ones(len(P));gw[:ib+8]=SCN.SQ
        if m.get('kn'):sh.append((iN,idx(P,ST3[-1])+6,.62))
        if nm in PULL:
            sd=side(ref);ks=len(sd);P[:ks]=sd;pin[:ks]=True;lo=ks-1;sh=[]
        if SC_ and nm=='ti5':       # 매듭은 뒤 장면(다 당긴 뒤)과 똑같이
            sd=side(ref);ks=idx(P,AR[1])-3;P[:ks]=sd[:ks];pin[:ks]=True;lo=ks-1;sh=[]
        if SC_ and nm in PULL:      # 촘촘한 판: 코 속을 지나는 토막은 그린 길 그대로 둔다(밀려서 꼬불거리지 않게)
            pin[ks-2:idx(P,OUT[2])+1]=True
            if nm in('ti6b','ti7','ti7b'):pin[idx(P,IN_[1]):]=True
            lo=idx(P,OUT[2])
        i0,i1=idx(P,m['lp'][0]),idx(P,m['lp'][1])
        Q=relax(P,pin,r,h,it=600,smooth=.12,shrink=sh,gapw=gw,free=(min(lo,len(P)-3),len(P)-1));dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];a,b,sN=dQ[i0],dQ[i1],dQ[iN]
        def cf(s):
            c=np.tile(CREAM,(len(s),1));t=np.clip((s-sN)/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t;t=(np.clip((s-a+12)/6+.5,0,1)*np.clip((b-s+12)/6+.5,0,1))[:,None];return c*(1-t)+ORG_*t
        S=[(Q,cf)];post=None
        if 'ex' in m:S.append((resample(m['ex'],r/3)[0],lambda s:np.tile(YEL,(len(s),1))))
        if nm=='ti1a':post=lambda im:scis(im,px(m['cut']),-14,34,.92)
        if nm=='ti1b':post=lambda im:scis(im,px((xe-90,y2-108,Z-9*r)),-14,8,.92)
        if nm=='ti7':post=lambda im:scis(im,px(m['cut']),152,26)
        nn={'m1':'m_ti2_1','m2':'m_ti2_2','m3':'m_ti2_3','m4':'m_ti2_4','m5':'m_ti2_5','m6':'m_ti2_6'}.get(nm,nm)
        nn=TJ.get(nn,nn) if SC_ else nn;draw2(S,h,nn,post,dict(last=Q[-1],knot=(xe,Y2-10,Z),**{k:m[k] for k in('tip','eye','out','into','cut','yo','end') if k in m}))
if __name__=='__main__':run(sys.argv[1:])
