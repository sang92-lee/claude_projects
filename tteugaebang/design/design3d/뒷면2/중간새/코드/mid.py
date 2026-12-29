# 코바늘 사이 장면. 원래 장면 코드(design3d/*.py)는 읽기만 한다. T=1 이면 시험용 폴더에 저장
import os,sys,pickle,numpy as np
sys.dont_write_bytecode=True
HERE=os.path.dirname(os.path.abspath(__file__));D3=os.path.dirname(os.path.dirname(os.path.dirname(HERE)));sys.path.insert(0,D3)
TMP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid'
OUT=TMP if os.environ.get('T') else os.path.dirname(HERE);S=int(os.environ.get('S','4'));os.chdir(TMP)
from PIL import Image,ImageDraw
def size(im):return im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)
def put(im,n):size(im).convert('RGB').save('%s/%s_raw.png'%(OUT,n));print(n,'끝',flush=True)
def scissors(im,pos,ang,op):
    ns={'Image':Image,'ImageDraw':ImageDraw,'np':np};s=open(D3+'/대바늘/코드/n.py').read();a=s.index('def scissors');b=s.index('\ndef ',a+5);exec(s[a:b],ns);return ns['scissors'](im,pos,ang,op)
def icut(nm):
    import fin as FN;from fin import resample,relax,render,idx,yo3,pull_dn,fabric,mkhook,G,ZL,Y2,YT,X1,L,r,yc,w,CREAM,YEL,SCN
    SCN.ZM,SCN.OX,SCN.OY=FN.CAM[1];F,xm=fabric();xp=xm[-1];tx=xp-100;hy=Y2-52;h,h0=mkhook(tx,hy,ZL)
    f=TMP+'/ref_i.npy'
    def go(ctrl,h,ref=None):
        P,pin=resample(ctrl,r/3);N=len(P);iN=idx(P,F[-1]);ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r));sh=[(min(ik0,ik1),max(ik0,ik1),.6)]
        if ref is not None:P[:iN-6]=ref[:iN-6];pin[:iN-6]=True;sh=[]
        return relax(P,pin,r,h,it=700,smooth=.12,shrink=sh,gapw=np.ones(N)*SCN.SQ),iN
    if not os.path.exists(f):c0,h_,_=FN.state(1);np.save(f,go(c0,h_)[0])
    ref=np.load(f)
    if nm=='i1x':
        T=[(xp-18,YT,ZL-4*r),(tx+56,hy+46,ZL-3.6*r)]+yo3(h)+[(tx+30,hy-50,ZL-6*r),(tx+23,hy-72,ZL-8*r)]
    else:
        tx=xp-64;h,h0=mkhook(tx,hy,ZL);A=[(xp-18,YT,ZL-4*r),(xp-50,Y2-2,ZL-4*r),(xp-86,hy+16,ZL-3*r),(xp-96,hy-24,ZL-3*r),(xp-94,hy-58,ZL-3*r,1)]
        c=np.array([xp-93,hy-69,ZL-3*r]);T=A+([tuple(c),(xp-92,hy-110,ZL-4*r),(xp-96,hy-170,ZL-6*r),(xp-104,hy-300,ZL-9*r)] if nm=='icut1' else [])
    head=F+SCN.ring_hook(h0,xp,xp-G,xp+G)+pull_dn(xp)
    Q,iN=go(head+T,h,ref)
    dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];sN=dQ[iN];zm=SCN.ZM
    def cf(s):t=np.clip((s/zm-sN)/6+.5,0,1)[:,None];return CREAM*(1-t)+YEL*t
    st=[(SCN.view(Q),r*zm,cf)]
    if nm=='icut2':
        E_,_=resample([(xp-93,hy-82,ZL-3*r),(xp-92,hy-120,ZL-4*r),(xp-96,hy-170,ZL-6*r),(xp-104,hy-300,ZL-9*r)],r/3);st.append((SCN.view(E_),r*zm,lambda s:np.tile(YEL,(len(s),1))))
    im,d=render(700,500,S,st,SCN.viewhook(h),lw_in=1.15);im=size(im)
    if nm!='i1x':c=SCN.view(c[None])[0,:2];print('자르는 자리',c);im=scissors(im,(c[0]+70,c[1]+7),186,36 if nm=='icut1' else 6)
    put(im,nm)
def bpic(nm):
    """매듭: b_2(실뭉치 쪽이 오른쪽 아래) -> b_3(동그라미 밑을 지나 왼쪽 위) 사이. 동그라미와 짧은 실은 b_2 의 점 그대로"""
    import b as B;from b import flat,W,resample,relax,r,YEL,cam,L
    f=D3+'/뒷면2/코드/bx.py';ns={'__name__':'bx','__file__':f};cwd=os.getcwd();exec(compile(open(f).read(),f,'exec'),ns);os.chdir(cwd);ns['S_']=S
    C=np.array([610,365.]);R=188;p=lambda a,b,z=0:W(C+R*np.array([a,b]),z*r)
    base=flat(3)[:11]          # 짧은 실 - 동그라미 - X 에서 위로 겹침
    lobe=[p(.55,1.95),p(1.05,2.0),p(1.32,1.6)]
    if nm=='b23a':T=[p(.55,1.95),p(1.08,1.98),p(1.52,1.45),p(1.72,.55),p(1.74,-.4),p(1.62,-1.3),W((880,-60),0),W((850,-240),0)]
    else:T=lobe+[p(1.1,1.15,-1),p(.64,.77,-2),p(.25,.25,-.6),p(.02,-.35,1.0),p(-.12,-1.0,2.3),p(-.3,-1.6,1.4),W((520,-60),.6*r),W((480,-240),0)]
    cam(1.1,-180,89.5);P,pin=resample(base+T,r/3);Q=relax(P,pin,r,None,it=420,smooth=.18);d=ns['rend'](Q);im=size(Image.fromarray(np.clip(d['img'],0,255).astype(np.uint8)))
    if nm=='b23b':
        c,i,j=ns['cross'](Q,np.array((735,500.)));lay=ns['layer'](None,[(c,50)],small=[(ns['img_'](ns['emph'](Q,i,j,gap=1.6)),c,48)]);im=im.convert('RGBA');im.alpha_composite(lay);print('겹친 자리',c)
    put(im,nm)
def hpic(nm):
    """빼뜨기: h_1 -> h_2 사이. 사슬은 h_2 에서 푼 모양으로 굳히고 바늘만 제 축을 따라 물린다"""
    import slip as SL;from slip import state,chain,LS,LE,ring,ohook,nrm,E,PTH,BK,fingf,resample,relax,render,idx,r,yc,w,L,X1,B,CREAM,YEL,DARK,SCN
    SCN.ZM,SCN.OX,SCN.OY=SL.CAM;RA=np.array([E[0]+10,E[1]-67,57.]);DD=nrm(RA-PTH);NR=float(np.linalg.norm(RA-PTH))
    def go(ctrl,h,ref=None):
        P,pin=resample(ctrl,r/3);I=lambda q:idx(P,q);iN=I(LS[0]);k0=I(B((X1+.02*L-6,yc+2.25*r,.2*r)));k1=I(B((X1-.36*L,yc-2.0*r,-1.6*r)));sh=[(min(k0,k1),max(k0,k1),.6)]
        a=I(B((X1+2*L,yc-.34*w,-1.4*r)));b=I(B((X1+5*L,yc-.34*w,-1.4*r)));m=(I(B((X1+.16*L,yc-1.15*r,.6*r))),I(B((X1+L,yc-.34*w,-1.4*r))),iN)
        if ref is not None:P[a:b]=ref[a:b];pin[a:b]=True;q=min(k0,k1)-10;P[:q]=ref[:q];pin[:q]=True
        return relax(P,pin,r,h,it=700,smooth=.12,shrink=sh),m
    f=TMP+'/ref_h.npy'
    if not os.path.exists(f):c0,h_,_=state(2);np.save(f,go(c0,h_)[0])
    ref=np.load(f);tb,mix=dict(h12a=(float(os.environ.get('TA','-24')),.35),h12b=(float(os.environ.get('TB','40')),.75))[nm]
    h=ohook(PTH-tb*DD,DD,gl=330);u=tb+NR;R2=ring(h,u,u-6,u+8,toward=(E[0]+4,E[1],0),flip=True)
    g=lambda a,b:(1-mix)*a+mix*b;dx,dy=g(-60,2),g(-40,-55)
    P=chain()+LS+R2+LE+[BK,(PTH[0]+g(-30,8),PTH[1]+g(-20,-35),-5.8*r),(PTH[0]+dx,PTH[1]+dy,-6.2*r)]+fingf(PTH[0]+dx,PTH[1]+dy)
    Q,(iA,iB,iN)=go(P,h,ref);dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];zm=SCN.ZM
    def cf(s):
        s=s/zm;t=np.clip((s-dQ[iN])/6+.5,0,1)[:,None];c=CREAM*(1-t)+YEL*t;t=(np.clip((s-dQ[iA])/6+.5,0,1)*np.clip((dQ[iB]-s)/6+.5,0,1))[:,None];return c*(1-t)+DARK*t
    im,d=render(700,500,S,[(SCN.view(Q),r*zm,cf)],SCN.viewhook(h),lw_in=1.0);print('고리까지',u);put(im,nm)
if __name__=='__main__':
    for a in sys.argv[1:]:
        dict(i=icut,b=bpic,h=hpic)[a[0]](a)
