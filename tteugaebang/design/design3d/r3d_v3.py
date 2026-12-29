# 실을 3D 관으로: 중심선(스플라인) -> 이완(밀어내기+길이+부드럽게) -> 구를 깊이 버퍼에 찍어 그림
import numpy as np
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
from PIL import Image
def catmull(P,ds):
    P=np.asarray(P,float);n=len(P);out=[]
    for i in range(n-1):
        p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,n-1)]
        m=max(2,int(np.linalg.norm(p2-p1)/ds*3))
        t=np.linspace(0,1,m,endpoint=False)[:,None]
        out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    out.append(P[-1:]);Q=np.vstack(out)
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    s=np.arange(0,d[-1],ds);R=np.c_[[np.interp(s,d,Q[:,k]) for k in range(3)]].T
    return R,d,Q
def resample(ctrl,ds):
    """ctrl: [(x,y,z,pin)] -> pts(N,3), pin mask"""
    C=np.array([c[:3] for c in ctrl],float);R,d,Q=catmull(C,ds)
    pin=np.zeros(len(R),bool)
    for c in ctrl:
        if len(c)>3 and c[3]:pin[np.argmin(((R-np.array(c[:3]))**2).sum(1))]=True
    pin[0]=pin[-1]=True
    return R,pin
class Hook:
    """축 점들과 반지름: [(x,y,z,R)] 의 캡슐 묶음"""
    def __init__(s,segs):s.segs=[np.array(a,float) for a in segs]   # 각 seg: (n,4)
    def samples(s,step=1.5):
        out=[]
        for a in s.segs:
            if len(a)>2:
                Q=[]
                for i in range(len(a)-1):
                    p0=a[max(i-1,0)];p1=a[i];p2=a[i+1];p3=a[min(i+2,len(a)-1)];t=np.linspace(0,1,12,endpoint=False)[:,None]
                    Q.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
                a=np.vstack(Q+[a[-1:]])
            d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(a[:,:3],axis=0),axis=1))];t=np.arange(0,d[-1]+step,step)
            out.append(np.c_[[np.interp(t,d,a[:,k]) for k in range(4)]].T)
        return np.vstack(out)
def relax(P,pin,r,hook=None,it=200,gap=2.0,skip=None,smooth=.25,log=True,shrink=(),free=None):
    P=P.copy();N=len(P);l0=np.linalg.norm(np.diff(P,axis=0),axis=1);ds=l0.mean();skip=skip or int(3.2*r/ds)
    P0=P[pin].copy();hs=hook.samples(3) if hook is not None else None;ht=cKDTree(hs[:,:3]) if hs is not None else None
    tgt={};ini={}
    for k in range(it):
        # 조이기: 구간 안에서 실이 미끄러지게(점을 고르게 다시 놓고) 목표 길이를 조금씩 줄인다. 팽팽해지면(늘어남 3%) 멈춘다
        for j,(i0,i1,fmin) in enumerate(shrink):
            seg=P[i0:i1+1];dl=np.linalg.norm(np.diff(seg,axis=0),axis=1);cur=dl.sum()
            if k==0:tgt[j]=cur;ini[j]=cur
            dd=np.r_[0,np.cumsum(dl)];u=np.linspace(0,cur,len(seg));P[i0:i1+1]=np.c_[[np.interp(u,dd,seg[:,q]) for q in range(3)]].T
            if k<it*.8 and cur/tgt[j]<1.03 and tgt[j]>ini[j]*fmin:tgt[j]*=.996
            l0[i0:i1]=tgt[j]/(i1-i0)
        if free is not None:
            cur=np.linalg.norm(np.diff(P,axis=0),axis=1);l0[free[0]:free[1]]=cur[free[0]:free[1]].mean()
        # 부드럽게(굽힘)
        Q=P.copy();Q[1:-1]+=smooth*((P[:-2]+P[2:])/2-P[1:-1]);P=Q
        # 실끼리 밀어내기
        t=cKDTree(P);pr=t.query_pairs(gap*r,output_type='ndarray')
        if len(pr):
            pr=pr[np.abs(pr[:,0]-pr[:,1])>skip]
            if len(pr):
                d=P[pr[:,1]]-P[pr[:,0]];L=np.linalg.norm(d,axis=1)+1e-9;push=((gap*r-L)/2)[:,None]*d/L[:,None]*.6
                np.add.at(P,pr[:,1],push);np.add.at(P,pr[:,0],-push)
        # 바늘에서 밀어내기
        if ht is not None:
            dd,ii=ht.query(P);R=hs[ii,3]+r;m=dd<R
            if m.any():
                v=P[m]-hs[ii[m],:3];P[m]+=v/(dd[m,None]+1e-9)*(R[m]-dd[m])[:,None]*.8
        # 길이 지키기
        for _ in range(8):
            d=P[1:]-P[:-1];L=np.linalg.norm(d,axis=1)+1e-9;c=((L-l0)/L/2)[:,None]*d
            P[:-1]+=c;P[1:]-=c;P[pin]=P0
    if log:
        t=cKDTree(P);pr=t.query_pairs(2*r,output_type='ndarray');pr=pr[np.abs(pr[:,0]-pr[:,1])>skip] if len(pr) else pr
        deep=0;worst=2*r
        if len(pr):
            L=np.linalg.norm(P[pr[:,1]]-P[pr[:,0]],axis=1);worst=L.min();deep=int((L<1.5*r).sum())
        hk=0
        if ht is not None:
            dd,ii=ht.query(P);hk=int((dd<hs[ii,3]+r*.6).sum())
        L=np.linalg.norm(np.diff(P,axis=0),axis=1);print('조인 구간 길이:',' / '.join('%.0f -> %.0f'%(ini[j],tgt[j]) for j in tgt));print('늘어난 정도(목표 길이 대비) 최대 %.2f'%(L/l0).max());print('이완 뒤: 가장 가까운 두 중심선 %.1f (지름 %.1f), 반지름의 1.5배보다 가까운 쌍 %d, 바늘 속으로 든 점 %d'%(worst,2*r,deep,hk))
    return P
def hexc(h):return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)
def render(W,H,S,strands,hook,bg='#FFF6E6',tilt=0,out=None,labels=None):
    """strands: [(P(N,3), r, colfn(s)->rgb array)]"""
    w,h=W*S,H*S;Z=np.full((h,w),-1e9);ID=np.zeros((h,w),np.int16);NX=np.zeros((h,w));NY=np.zeros((h,w));NZ=np.ones((h,w));SS=np.zeros((h,w));UU=np.zeros((h,w));RR=np.ones((h,w))
    ct,st=np.cos(tilt),np.sin(tilt)
    def proj(P):
        y=P[:,1]*ct-P[:,2]*st;z=P[:,1]*st+P[:,2]*ct;return np.c_[P[:,0],y,z]
    def splat(c,R,idv,s,tx,ty):
        cx,cy,cz=c[0]*S,c[1]*S,c[2]*S;Rp=R*S;x0=int(max(0,np.floor(cx-Rp)));x1=int(min(w,np.ceil(cx+Rp)+1));y0=int(max(0,np.floor(cy-Rp)));y1=int(min(h,np.ceil(cy+Rp)+1))
        if x0>=x1 or y0>=y1:return
        yy,xx=np.mgrid[y0:y1,x0:x1];dx=xx-cx;dy=yy-cy;d2=dx*dx+dy*dy;m=d2<Rp*Rp
        zz=cz+np.sqrt(np.maximum(Rp*Rp-d2,0));m&=zz>Z[y0:y1,x0:x1]
        if not m.any():return
        Z[y0:y1,x0:x1][m]=zz[m];ID[y0:y1,x0:x1][m]=idv;NX[y0:y1,x0:x1][m]=(dx/Rp)[m];NY[y0:y1,x0:x1][m]=(dy/Rp)[m];NZ[y0:y1,x0:x1][m]=(np.sqrt(np.maximum(Rp*Rp-d2,0))/Rp)[m]
        SS[y0:y1,x0:x1][m]=(s+(dx*tx+dy*ty)/S)[m];UU[y0:y1,x0:x1][m]=((-dx*ty+dy*tx)/Rp)[m];RR[y0:y1,x0:x1][m]=R
    cols={}
    for k,(P,r,cf) in enumerate(strands):
        d0=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];sd=np.arange(0,d0[-1],r/9);P=np.c_[[np.interp(sd,d0,P[:,j]) for j in range(3)]].T
        Q=proj(P);d=sd;T=np.gradient(Q,axis=0);n2=np.linalg.norm(T[:,:2],axis=1)+1e-9
        for i in range(len(Q)):splat(Q[i],r,10+k,d[i],T[i,0]/n2[i],T[i,1]/n2[i])
        cols[10+k]=cf
    if hook is not None:
        hs=hook.samples(1.2);Q=proj(hs[:,:3])
        for i in range(len(Q)):splat(Q[i],hs[i,3],1,hs[i,0],1,0)
    img=np.zeros((h,w,3));img[:]=hexc(bg);fg=ID>0
    L=np.array([-.45,-.6,.66]);L/=np.linalg.norm(L);dif=NX*L[0]+NY*L[1]+NZ*L[2]
    sm=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
    for idv,cf in cols.items():
        m=ID==idv
        if not m.any():continue
        base=cf(SS[m]);r=RR[m];sh=.84+.16*sm(dif[m],-.1,.55);c=255*(base/255)**(1+(1-sh[:,None])*np.array([.9,1.6,3.2]))
        hl=sm(dif[m],.80,.93)*.35;c=c+(255-c)*hl[:,None]
        ph=(SS[m]/(.95*r)+UU[m]*.5)%1.0;tw=np.clip(1-np.abs(ph-.5)/.16,0,1)*(np.abs(UU[m])<.9);c=c*(1-.055*tw[:,None])   # 꼬임 줄
        img[m]=c
    m=ID==1
    if m.any():
        x=SS[m];tt=np.clip((x-hook.handle)/(3*S)+.5,0,1)[:,None];base=hexc('#CFC6EE')*(1-tt)+hexc('#A98BE0')*tt;sh=.82+.18*sm(dif[m],-.1,.5);c=base*sh[:,None];hl=sm(dif[m],.86,.95)*.6;img[m]=c+(255-c)*hl[:,None]
    # 접촉 그늘: 바로 옆에 더 앞에 있는 것이 있으면 조금 어둡게
    zf=np.where(fg,Z,np.nan);zb=np.where(fg,Z,Z[fg].min()-20*S if fg.any() else 0);g=ndi.gaussian_filter(zb,5*S/2);ao=np.clip((g-zb)/(14*S),0,1)*.42
    img[fg]=255*(img[fg]/255)**(1+ao[fg][:,None]*np.array([.8,1.3,2.4]))
    # 윤곽선: 깊이가 뚝 끊기는 곳(앞쪽 물체의 가장자리)에만
    t=int(1.1*S);Zs=np.where(fg,ndi.gaussian_filter(np.where(fg,Z,0),S*.6)/np.maximum(ndi.gaussian_filter(fg.astype(float),S*.6),1e-6),Z);zmin=ndi.minimum_filter(Zs,size=2*t+1);edge=fg&((Zs-zmin)>7.0*S)
    oc=np.zeros((h,w,3));oc[:]=hexc('#8A5A1E');oc[ID==1]=hexc('#5B4A86')
    for idv,cf in cols.items():
        m=(ID==idv)
        if m.any():oc[m]=cf(SS[m])*np.array([.50,.42,.30])
    lab,nl=ndi.label(~fg)
    if nl>1:
        ar=ndi.sum(~fg,lab,np.arange(1,nl+1));small=np.isin(lab,np.where(ar<70*S*S)[0]+1)
        if small.any():
            near=ndi.binary_dilation(small,iterations=t+2);edge&=~near;img[small]=hexc('#D9BE8E')
    ea=np.clip(ndi.gaussian_filter(edge.astype(float),S*.35)*1.6,0,1)*fg;img=img*(1-ea[...,None])+oc*ea[...,None]
    # 바탕 쪽 얇은 테두리(실루엣 바깥 1px 부드럽게)
    im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((w*2//S if S%2==0 else w//S*2,h*2//S if S%2==0 else h//S*2),Image.LANCZOS)
    if out:im.save(out)
    return im,dict(Z=Z,ID=ID)
