# 빼뜨기 시작: th0a 곧은 사슬 6개, th0b 마는 중, th0c 비틀린 사슬
import sys,os;import slip as SL
from slip import *
S_=int(os.environ.get('S','2'))
def setB(f,thm,M,tw=None,kz=-10):
    k=max(f,.015)/RC;s0=NC*L/2+0.;R0=1/k;t=np.radians(thm);C0=np.array(M)-R0*np.array([np.cos(t),-np.sin(t)])
    def B(p):
        s=p[0]-X1-s0;th=t+s*KS*k;o=(yc-p[1])*KV;z=p[2]
        if tw:
            a=2*np.pi*float(np.clip((s/L-tw[0])/(tw[1]-tw[0]),0,1));a=a-np.sin(2*a)*0;oc=-.45*w*0;o,z=(o-.3*w)*np.cos(a)-z*np.sin(a)+.3*w,(o-.3*w)*np.sin(a)+z*np.cos(a)
        R=R0+o;return (C0[0]+R*np.cos(th),C0[1]-R*np.sin(th),z)+tuple(p[3:])
    SL.B=B;kc=np.array([X1-14.,yc,0.]);kb=np.array(B(tuple(kc))[:3]);th=t+(kc[0]-X1-s0)*KS*k;SL._kb=kb;SL._ut=np.array([-np.sin(th),-np.cos(th),0]);SL._uo=np.array([np.cos(th),-np.sin(th),0]);SL.KZ=kz
    SL.LS=BL_(B,[(XE,yc-.34*w,-1.4*r),(XE-3,yc-.38*w,2.1*r),(XE+3,yc-w-1.6*r,2.5*r)]);SL.LE=BL_(B,[(XE-23,yc-w-1.6*r,2.6*r),(XE-19,yc-.1*w,2.5*r),(XE-11,yc+.36*w,2.1*r),(XE-5,yc+.34*w,-1.4*r),(XE+8,yc+.2*w,-3.2*r)]);return B
BL_=lambda B,P:[B(p) for p in P]
CF={'th0a':(0,270,(330,372),None),'th0b':(.55,250,(322,420),None),'th0c':(1,234,None,(-1.9,1.3))}
def go(nm):
    f,thm,M,tw=CF[nm]
    if M is None:t=np.radians(thm);M=(CX+RC*np.cos(t),CY-RC*np.sin(t))
    B=setB(f,thm,M,tw);C=SL.chain();E=np.array(B((XE,yc-w,0))[:3])
    # 짧은 실: 매듭에서 바깥쪽으로
    A=tail_knot();R=[p for p in A if p[0]>X1-62];k0=np.array(SL.BK_(R[0])[:3]);dd=k0-np.array(SL.BK_(R[2])[:3]);dd/=np.linalg.norm(dd);t1=k0+dd*16
    if nm!='th0c':v=np.array([0,84,0]) if nm=='th0a' else np.array([-70,26,0]);C[:3]=[tuple(t1+dd*62+v)+(1,),tuple(t1+dd*42+v*.36),tuple(t1)]
    xr=E[0]+6;hy=E[1]-84 if nm!='th0a' else E[1]-104;h=ohook((xr-100,hy,4.0),(1,0,0),gl=318)
    if nm=='th0c':h=ohook((xr-148,hy,4.0),(1,0,0),gl=318);a=148
    else:a=100
    PT=(E[0]-46,E[1]-40)
    P=C+SL.LS+ring(h,a,a-6,a+8)+SL.LE+[(E[0]-22,E[1]+4,-5.6*r),(PT[0]-14,PT[1]-14,-6.2*r)]+fingf(PT[0]-20,PT[1]-24)
    SCN.ZM,SCN.OX,SCN.OY=CAMS[nm];P,pin=resample(P,r/3);I=lambda p:idx(P,p)
    ik0=I(B((X1+.02*L-6,yc+2.25*r,.2*r)));ik1=I(B((X1-.36*L,yc-2.0*r,-1.6*r)));iN=I(SL.LS[0]);sA=I(B((X1+.16*L,yc-1.15*r,.6*r)));sB=I(B((X1+L,yc-.34*w,-1.4*r)))
    Q=relax(P,pin,r,h,it=700,smooth=.12,shrink=[(min(ik0,ik1),max(ik0,ik1),.6)]);dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    st=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-dQ[iN])/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t;t=st(s,dQ[sA],dQ[sB]);return c*(1-t)+DARK*t
    zm=SCN.ZM;im,d=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h),lw_in=1.0)
    from PIL import Image;im.convert('RGB').resize((1400,1000),Image.LANCZOS).save(nm+'_raw.png')
    V=lambda p:(lambda q:[int((q[0]*2-114)/1182*340),int(q[1]*2/1000*290)])(SCN.view(np.array([p[:3]],float))[0]);print(nm,dict(last=V(Q[0]),knot=V(SL._kb),E=V(E),first=V(B((X1+.6*L,yc,0))),tip=V(h.tip)),flush=True)
CAMS={'th0a':(1.12,20,150),'th0b':(1.12,20,150),'th0c':SL.CAM}
for a in sys.argv[1:]:go(a)
