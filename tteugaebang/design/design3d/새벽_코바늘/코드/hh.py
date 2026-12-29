# 뒤집은 다음 왼손이 다시 자리 잡은 모습 te2h tf2h tg2h: 앞서 푼 장면의 실 뒷부분만 검지로 넘긴다
import os,sys,pickle,math,numpy as np
from PIL import Image
from scipy import ndimage as ndi
import scene as SCN
from scene import *
from sc import ohook
from r3d import relax,render,resample,hexc
import hands as H
S_=int(os.environ.get('S','2'));OR=hexc('#D4792A');DK=hexc('#CFAE74')
SRC={'te2h':'../te색/m_te2_1_info.pkl','tf2h':'../묶2/m_tfw_1_info.pkl','tg2h':'../묶3/m_tfw_1_info.pkl'}
def go(nm,zm=.84,lp=(880,330),k=1.42,ang=-26,dp=(-1.9,14)):
    D=pickle.load(open(SRC[nm],'rb'));Q0=D['Q'];i=D['info'];tip=np.array(D['tip'],float);h=ohook(tuple(tip),(1,0,0),gl=420);n0,nx,v0,v1=i['in0'],i['inx'],i['v0'],i['v1']
    top=Q0[n0:nx];top=top[top[:,1].argmin()];SCN.ZM=zm;SCN.OX=SCN.OY=0;v=SCN.view(top[None])[0,:2];SCN.OX=v[0]/zm-lp[0]/2/zm;SCN.OY=v[1]/zm-lp[1]/2/zm
    V=lambda p:SCN.view(np.array([p[:3]],float))[0,:2]*2
    e=[V(a) for a in np.eye(3)];o=V((0,0,0));A=np.array([e[0]-o,e[1]-o]).T;zc=e[2]-o
    W=lambda p,z,pin=0:tuple(np.linalg.solve(A,np.array(p,float)-o-zc*z))+(z,)+((1,) if pin else ())
    pc=V(Q0[(v0+v1)//2])+np.array([dp[0]*L*zm*2,dp[1]*zm*2]);F=dict(k=k,mir=1,ang=ang,ax=pc[0],ay=pc[1]);f=H.T(**F);TIP=np.array(f(292,24));BASE=np.array(f(500,190));d=(TIP-BASE)/np.linalg.norm(TIP-BASE);nv=np.array([d[1],-d[0]]);nv=nv if nv[0]<0 else -nv;q=k/1.724;C=TIP-d*150*q;S=C+nv*50*q
    zh=tip[2];c0=nx+6;st=Q0[c0];ps=V(st);end=C-nv*62*q-d*14*q
    mid=[W(ps+(end-ps)*t+np.array([0,10*math.sin(math.pi*t)]),zh-34+t*20) for t in(.3,.6,.85)]
    fg=[tuple(st)]+mid+[W(end,zh+6),W(C-nv*30*q-d*4*q,zh+26,1),W(C,zh+30,1),W(C+nv*30*q+d*2,zh+22,1),W(S+d*2,zh-2,1),W(S+nv*40*q+d*4,zh-34),W((250,90),zh-46),W((120,-60),zh-46),W((0,-200),zh-46)]
    P1,p1=resample(fg,r/3);P=np.vstack([Q0[:c0],P1]);pin=np.r_[np.ones(c0,bool),p1].astype(bool);pin[c0-4:c0+2]=True
    Q=relax(P,pin,r,h,it=500,smooth=.15,free=(c0,len(P)-1),gapw=np.r_[np.ones(c0)*SCN.SQ,np.ones(len(P1))])
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sS=dQ[c0+int(np.argmin(((Q[c0:]-np.array(fg[8][:3]))**2).sum(1)))]
    st_=lambda s,a,b:(np.clip((s-a)/6+.5,0,1)*np.clip((b-s)/6+.5,0,1))[:,None]
    def cf(s):
        c=np.tile(CREAM,(len(s),1));t=np.clip((s-dQ[n0])/6+.5,0,1)[:,None];c=c*(1-t)+YEL*t;t=st_(s,dQ[n0],dQ[nx]);return c*(1-t)+OR*t
    im,b=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h),lw_in=1.1);img=b['img'].astype(np.float32);ID=b['ID'];SS=b['SS']/zm;fgm=ndi.binary_dilation(ID>0,iterations=2)
    dn=lambda a:np.asarray(Image.fromarray((a*255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32)/255
    rgb=np.asarray(Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32);out=np.zeros((1000,1400,3),np.float32);out[:]=hexc('#FFF6E6')
    back=fgm&(ndi.grey_dilation(np.where(ID>=10,SS,0),size=5)>sS)&(ndi.maximum_filter(ID,size=5)>=10)&~((ID>0)&(ID<10))
    def put(m):
        a=dn(m.astype(np.float32))[...,None];out[:]=out*(1-a)+rgb*a
    def hand(l):
        l=np.asarray(l).astype(np.float32);a=l[...,3:]/255;out[:]=out*(1-a)+l[...,:3]*a
    put(back);hand(H.layer('f3',**F));put(fgm&~back);hand(H.layer('f3t',**F));Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(nm+'_raw.png')
    g=lambda p:[int((p[0]-114)/1182*340),int(p[1]*.29)];print(nm,'집은 곳',g(pc),'실 넘는 곳',g(C),'고리',g(V(top)),'바늘끝',g(V(tip)),flush=True)
if __name__=='__main__':
    KW=dict(te2h={},tf2h=dict(zm=.68,k=1.7,ang=-34,lp=(900,340)),tg2h=dict(zm=.60,k=1.82,ang=-38,lp=(910,340),dp=(-2.1,12)))
    for a in sys.argv[1:]:go(a,**KW[a])
