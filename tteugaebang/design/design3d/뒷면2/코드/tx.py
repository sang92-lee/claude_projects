# 바늘을 아래로 돌리면 원래 고리가 반 바퀴 꼬여 X가 되는 장면 (짧은뜨기). m_te2 1..9 (5 = te2x, 9 = te2a), 표시판, te2x 돋보기
import os,sys,shutil;os.environ['KIND']='e'
import te
from te import *
from PIL import ImageDraw
DX=nrm([.83,.13,.36]);UX=70;THX=119.;RX=88.
TH={2:36.,3:70.,4:97.,5:THX}
IN2={6:(8,.8,82),7:(50,.88,75),8:(90,.95,69)}
def loopT(g,h,u,low,sp):
    """뿌리에서 나온 두 가닥. 왼쪽 뿌리(a)는 바늘 뒤로, 오른쪽 뿌리(b)는 바늘 앞으로 간다. sp: 바늘 위에서 두 가닥이 벌어진 정도"""
    xT,yT=g.xT,g.yT;R=ring(h,u,u-6+sp*14,u+8-sp*16,toward=(xT,yT-1.2*r,ZL+low*2.2*r));z=ZL+low*2.6*r
    return [(xT-G,yT-1.6*r,ZL+.5*r+low*r),(xT-G+2,yT-2.1*r,z)]+R+[(xT+G+4,yT-2.1*r,z),(xT+G,yT-1.6*r,ZL+.5*r+low*r)]
def ctrl(k,g):
    if k==1:return te.ins(1,g)
    fg=fgT(g)
    if k<=5:
        th=TH[k];t=th/THX;R=52+(RX-52)*t;a=np.radians(th);Lp=np.array([g.xT-1*t,g.yT-R*np.cos(a),ZL+R*np.sin(a)]);d=nrm((1-t**1.2)*np.array([1.,0,0])+t**1.2*DX);u=64+(UX-64)*t;h=ohook(Lp-u*d,d,gl=(1-t)*420+t*330);N=loopT(g,h,u,t,t)
    else:
        a,f,uL=IN2[k];h,d=pose(a,f,g);N=loopT(g,h,a+uL,.5+.5*f,{6:.75,7:.45,8:.2}[k])
    return g.F+g.Nin+N+g.Nout+fg,h,dict(fp=fg[2],n0=g.Nin[2],nx=g.Nout[0])
def crossX(Q,info):
    """고리의 두 가닥이 화면에서 겹치는 곳 (화면 px 1400x1000, 앞 가닥 번호, 뒤 가닥 번호, 앞 가닥이 어느 뿌리에서 왔나)"""
    V=SCN.view(Q);i0,i1=info['in0'],info['inx'];A=V[i0:i1+1];n=len(A);best=[]
    c=lambda a,b:a[...,0]*b[...,1]-a[...,1]*b[...,0]
    for i in range(n-22):
        p,p2=A[i,:2],A[i+1,:2];q=A[i+20:-1,:2];q2=A[i+21:,:2];e=p2-p;f=q2-q;dn=c(e,f)+1e-12;s=c(q-p,f)/dn;t=c(q-p,e)/dn
        for j in np.where((s>=0)&(s<1)&(t>=0)&(t<1))[0]:
            jj=i+20+j;fr,bk=(i,jj) if A[i,2]>A[jj,2] else (jj,i);best.append(((p+e*s[j])*2,i0+fr,i0+bk,'왼쪽 뿌리' if fr==i else '오른쪽 뿌리'))
    return best
def lens(Q,h,cf,info,fr,bk,Z,R):
    """겹친 곳을 Z배로 다시 그린다. 앞 가닥은 제 색, 뒤 가닥은 어둡게 + 틈 + 그림자"""
    zm0,ox,oy=SCN.ZM,SCN.OX,SCN.OY;c=(SCN.view(Q[[fr,bk]])[:,:2].mean(0))/zm0+np.array([ox,oy]);SCN.ZM=zm0*Z;SCN.OX=c[0]-R/4/SCN.ZM;SCN.OY=c[1]-R/4/SCN.ZM;zm=SCN.ZM
    dQ=info['dQ'];sf,sb=dQ[fr],dQ[bk];SP=34.
    def cz(s):
        s=s/zm;t=np.clip((SP-np.abs(s-sb))/8,0,1)[:,None];return cf(s)*(1-.10*t)
    W_=R//2+2;im,d=render(W_,W_,S_,[(SCN.view(Q),r*zm,cz)],SCN.viewhook(h),lw_in=1.15);img=d['img'].astype(float);s=d['SS']/zm;y=d['ID']>=10
    ov=y&(np.abs(s-sf)<26);un=y&(np.abs(s-sb)<SP);dist=ndi.distance_transform_edt(~ov)/S_/zm;gp=1.3;g_=np.clip((gp-dist)/.4+.5,0,1)*un;sh=np.clip(1-(dist-gp)/6,0,1)*un*(1-g_)*.26
    img=img*(1-sh[...,None])+np.array([70,42,14])*sh[...,None];img=img*(1-g_[...,None])+np.array([255,245,227])*g_[...,None]
    SCN.ZM,SCN.OX,SCN.OY=zm0,ox,oy;q=R//2*S_;return Image.fromarray(np.clip(img,0,255).astype(np.uint8)).crop((0,0,q,q))
RED=(228,87,46)
def ringd(dr,c,R,K,w1,w2):
    for ww,col in((w1,(255,255,255,255)),(w2,RED+(255,))):
        q=(R+ww/2)*K;dr.ellipse([c[0]*K-q,c[1]*K-q,c[0]*K+q,c[1]*K+q],outline=col,width=int(ww*K))
def comp(base,lay,out):im=Image.open(base).convert('RGBA');im.alpha_composite(lay);im.convert('RGB').save(out)
def curve(dr,P,K,W=8):
    t=np.linspace(0,1,160)[:,None];p=[np.array(q,float) for q in P];c=(1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3];L_=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))];c0=c[L_<L_[-1]-38];e=c[-1];v=e-c0[-1];v/=np.linalg.norm(v);m=np.array([-v[1],v[0]])
    for ex,col in((5,(255,255,255,255)),(0,RED+(255,))):
        R=(W+ex)*K
        for x in c0:dr.ellipse([x[0]*K-R,x[1]*K-R,x[0]*K+R,x[1]*K+R],fill=col)
        a=e+v*ex*1.5;b=e-v*(44+ex);w_=26+ex*1.6;dr.polygon([tuple(a*K),tuple((b+m*w_)*K),tuple((b-m*w_)*K)],fill=col)
def small(base,c,out,R=46):
    K=3;lay=Image.new('RGBA',(1400*K,1000*K),(0,0,0,0));ringd(ImageDraw.Draw(lay),c,R,K,13,6);comp(base,lay.resize((1400,1000),Image.LANCZOS),out)
LC,LR,LZ=(1122,176),163,1.75
ARR=[(742,262),(585,300),(590,480),(790,520)]
def infoof(c,m,g,Q):
    P,pin=resample(c,r/3);I=lambda p:idx(P,p);v0,v1=sorted((I(g.tv[0]),I(g.tv[1])));return dict(P=P,dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))],iT0=I(g.t0),iT1=I(g.t1),v0=v0,v1=v1,in0=I(m['n0']),inx=I(m['nx']))
def markx(Q,h,info,X,h1,name='te2x'):
    pic=lens(Q,h,colf(info),info,X[1],X[2],LZ,LR*2);zm=SCN.ZM;far=np.array([[9e3+i*3,0,0] for i in range(9)],float)
    _,dg=render(700,500,S_,[(far,r*zm,colf(info))],SCN.viewhook(h1));_,dn=render(700,500,S_,[(SCN.view(Q),r*zm,lambda s:colf(info)(s/zm))],SCN.viewhook(h))
    fr=dn['ID']==0;ga=np.clip(ndi.gaussian_filter(((dg['ID']==1)&fr).astype(float),S_*.3),0,1)*fr*.42
    gh=Image.fromarray(np.dstack([np.clip(dg['img'],0,255),ga*255]).astype(np.uint8),'RGBA').resize((1400,1000),Image.LANCZOS)
    K=3;lay=Image.new('RGBA',(1400*K,1000*K),(0,0,0,0));dr=ImageDraw.Draw(lay);cc=np.array(X[0]);v=np.array(LC)-cc;v=v/np.linalg.norm(v);p1=cc+v*52;p2=np.array(LC)-v*(LR+4)
    for ww,col in((11,(255,255,255,255)),(5,RED+(255,))):dr.line([tuple(p1*K),tuple(p2*K)],fill=col,width=ww*K)
    m_=Image.new('L',lay.size,0);ImageDraw.Draw(m_).ellipse([(LC[0]-LR)*K,(LC[1]-LR)*K,(LC[0]+LR)*K,(LC[1]+LR)*K],fill=255);t=Image.new('RGBA',lay.size);t.paste(pic.resize((LR*2*K,LR*2*K),Image.LANCZOS).convert('RGBA'),((LC[0]-LR)*K,(LC[1]-LR)*K));lay.paste(t,(0,0),m_)
    dr=ImageDraw.Draw(lay);ringd(dr,LC,LR,K,17,9);ringd(dr,cc,48,K,13,6);curve(dr,ARR,K);gh.alpha_composite(lay.resize((1400,1000),Image.LANCZOS));gh.save(name+'_mark.png');comp(name+'_raw.png',gh,name+'_with_mark.png')
if __name__=='__main__':
    SCN.ZM,SCN.OX,SCN.OY=E.CAM[2];g=setup('e');SRC=os.environ.get('SRC','.');ref=np.load(SRC+'/te_ref_e.npy');g.sx0=float(np.load(SRC+'/te_sx0_e.npy'));g.e=-24
    for k in map(int,sys.argv[1:]):
        nm='m_te2_%d'%k
        if k in(1,9):
            c,h,m=te.ins(1 if k==1 else 7,g);Q=np.load(SRC+'/te_q_e_ins%d.npy'%(1 if k==1 else 7));info=infoof(c,m,g,Q);assert len(info['P'])==len(Q);shutil.copy(SRC+('/te2_raw.png' if k==1 else '/te2a_raw.png'),nm+'_raw.png')
        else:
            c,h,m=ctrl(k,g);wm=np.load(SRC+'/te_q_e_ins7.npy') if k==8 else np.load('tx_q%d.npy'%(k+1)) if k in(6,7) else None
            Q,info=solve(c,h,m,g,ref,wm,'tx_q%d.npy'%k);np.save('tx_q%d.npy'%k,Q);draw(Q,h,colf(info),info,nm,g)
        X=crossX(Q,info);print(k,'겹침',[(np.round(x[0]).tolist(),x[3]) for x in X],'고리 길이 %.0f'%(info['dQ'][info['inx']]-info['dQ'][info['in0']]),'끝',np.round(SCN.view(h.tip[None])[0,:2]*2),flush=True)
        if X:X=X[len(X)//2]
        if X and k>4:small(nm+'_raw.png',X[0],nm+'x_raw.png')
        else:shutil.copy(nm+'_raw.png',nm+'x_raw.png')
        if k==5:shutil.copy(nm+'_raw.png','te2x_raw.png');markx(Q,h,info,X,te.ins(1,g)[1])
