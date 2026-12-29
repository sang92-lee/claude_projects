# 실을 3D 관으로: 중심선(스플라인) -> 이완(밀어내기+길이+부드럽게) -> 구를 깊이 버퍼에 찍어 그림
import numpy as np
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
from PIL import Image
import numba as nb
@nb.njit(cache=True)
def _splat(Q,RA,ID0,sd,base,S,Z,ID,CI,NX,NY,NZ,SS,RR):
    h,w=Z.shape
    for i in range(len(Q)):
        cx=Q[i,0]*S;cy=Q[i,1]*S;cz=Q[i,2]*S;R=RA[i];Rp=R*S
        x0=int(max(0,np.floor(cx-Rp)));x1=int(min(w,np.ceil(cx+Rp)+1));y0=int(max(0,np.floor(cy-Rp)));y1=int(min(h,np.ceil(cy+Rp)+1))
        for y in range(y0,y1):
            dy=y-cy
            for x in range(x0,x1):
                dx=x-cx;d2=dx*dx+dy*dy
                if d2<Rp*Rp:
                    q=np.sqrt(Rp*Rp-d2);z=cz+q
                    if z>Z[y,x]:
                        Z[y,x]=z;ID[y,x]=ID0;CI[y,x]=base+i;RR[y,x]=R
                        if ID0==1:NX[y,x]=dx/Rp;NY[y,x]=dy/Rp;NZ[y,x]=q/Rp;SS[y,x]=sd[i]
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
def relax(P,pin,r,hook=None,it=200,gap=2.0,skip=None,smooth=.25,log=True,shrink=(),free=None,gapw=None,strain=1.03,hookw=None):
    P=P.copy();N=len(P);l0=np.linalg.norm(np.diff(P,axis=0),axis=1);ds=l0.mean();skip=skip or int(3.2*r/ds)
    P0=P[pin].copy();hs=hook.samples(3) if hook is not None else None;ht=cKDTree(hs[:,:3]) if hs is not None else None
    tgt={};ini={}
    for k in range(it):
        # 조이기: 구간 안에서 실이 미끄러지게(점을 고르게 다시 놓고) 목표 길이를 조금씩 줄인다. 팽팽해지면(늘어남 3%) 멈춘다
        if k==0:shrink=[c for c in shrink if c[1]-c[0]>4 and pin[c[0]:c[1]+1].mean()<.25]   # 이미 굳혀 둔(촘촘히 고정된) 매듭 구간은 다시 조이지 않는다
        for j,sec in enumerate(shrink):
            i0,i1,fmin=sec[:3];stn=sec[3] if len(sec)>3 else strain
            seg=P[i0:i1+1];dl=np.linalg.norm(np.diff(seg,axis=0),axis=1);cur=dl.sum()
            if k==0:tgt[j]=cur;ini[j]=cur
            dd=np.r_[0,np.cumsum(dl)];u=np.linspace(0,cur,len(seg));P[i0:i1+1]=np.c_[[np.interp(u,dd,seg[:,q]) for q in range(3)]].T
            if k<it*.8 and cur/tgt[j]<stn and tgt[j]>ini[j]*fmin:tgt[j]*=.996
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
                d=P[pr[:,1]]-P[pr[:,0]];L=np.linalg.norm(d,axis=1)+1e-9;G=gap*r*(1 if gapw is None else np.minimum(gapw[pr[:,0]],gapw[pr[:,1]]));push=(np.maximum(G-L,0)/2)[:,None]*d/L[:,None]*.6
                np.add.at(P,pr[:,1],push);np.add.at(P,pr[:,0],-push)
        # 바늘에서 밀어내기
        if ht is not None:
            dd,ii=ht.query(P);R=hs[ii,3]+r*(1 if hookw is None else hookw);m=dd<R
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
def render(W,H,S,strands,hook,bg='#FFF6E6',tilt=0,out=None,labels=None,lw_out=1.0,lw_in=.9):
    """strands: [(P(N,3), r, colfn(s)->rgb array)]. 명암·꼬임 줄·접촉 그늘은 1차(r3d_v1) 그대로.
    선: 바깥 윤곽(바탕과 만나는 곳)과 겹침 경계(다른 물체이거나 실을 따라간 거리가 2.2r 넘게 다른 이웃)에 고른 굵기로."""
    w,h=W*S,H*S;Z=np.full((h,w),-1e9);ID=np.zeros((h,w),np.int16);NX=np.zeros((h,w));NY=np.zeros((h,w));NZ=np.ones((h,w));SS=np.zeros((h,w));UU=np.zeros((h,w));RR=np.ones((h,w));CI=np.zeros((h,w),np.int32)
    def splat(c,R,idv,s,tx,ty,ci=0):
        cx,cy,cz=c[0]*S,c[1]*S,c[2]*S;Rp=R*S;x0=int(max(0,np.floor(cx-Rp)));x1=int(min(w,np.ceil(cx+Rp)+1));y0=int(max(0,np.floor(cy-Rp)));y1=int(min(h,np.ceil(cy+Rp)+1))
        if x0>=x1 or y0>=y1:return
        yy,xx=np.mgrid[y0:y1,x0:x1];dx=xx-cx;dy=yy-cy;d2=dx*dx+dy*dy;m=d2<Rp*Rp
        zz=cz+np.sqrt(np.maximum(Rp*Rp-d2,0));m&=zz>Z[y0:y1,x0:x1]
        if not m.any():return
        Z[y0:y1,x0:x1][m]=zz[m];ID[y0:y1,x0:x1][m]=idv;CI[y0:y1,x0:x1][m]=ci
        if idv==1:
            NX[y0:y1,x0:x1][m]=(dx/Rp)[m];NY[y0:y1,x0:x1][m]=(dy/Rp)[m];NZ[y0:y1,x0:x1][m]=(np.sqrt(np.maximum(Rp*Rp-d2,0))/Rp)[m];SS[y0:y1,x0:x1][m]=s
        RR[y0:y1,x0:x1][m]=R
    cols={};CC=[];TT=[];SD=[]
    for k,(P,r,cf) in enumerate(strands):
        d0=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];sd=np.arange(0,d0[-1],r/10);Q=np.c_[[np.interp(sd,d0,P[:,j]) for j in range(3)]].T
        T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]+1e-9;base=sum(len(c) for c in CC)
        _splat(Q,np.full(len(Q),float(r)),10+k,sd,base,S,Z,ID,CI,NX,NY,NZ,SS,RR)
        CC.append(Q);TT.append(T);SD.append(sd);cols[10+k]=cf
    if hook is not None:
        hs=hook.samples(.4);Q=hs[:,:3]
        _splat(Q.copy(),hs[:,3].copy(),1,hs[:,0].copy(),0,S,Z,ID,CI,NX,NY,NZ,SS,RR)
    if hook is not None and (ID==1).any():   # 바늘 법선도 축에서 잰다(기울어도 윤기가 같게)
        cum=0;TH=[]
        for a_ in hook.segs:
            one=Hook([a_]);m_=len(one.samples(.4));t_=a_[-1,:3]-a_[0,:3];TH.append(np.tile(t_/(np.linalg.norm(t_)+1e-9),(m_,1)))
        TH=np.vstack(TH);yy,xx=np.nonzero(ID==1);ci=CI[yy,xx];v=np.c_[xx,yy,Z[yy,xx]]-Q[ci]*S;v-=(v*TH[ci]).sum(1)[:,None]*TH[ci];v/=np.linalg.norm(v,axis=1)[:,None]+1e-9
        NX[yy,xx]=v[:,0];NY[yy,xx]=v[:,1];NZ[yy,xx]=v[:,2]
    fg=ID>0;yarn=ID>=10
    if yarn.any():
        # 법선을 구가 아니라 중심선에서 잰다(부챗살 줄무늬 없애기)
        CC=np.vstack(CC);TT=np.vstack(TT);SD=np.concatenate(SD);yy,xx=np.nonzero(yarn);ci=CI[yy,xx]
        pos=np.c_[xx,yy,Z[yy,xx]];step=float(np.median(np.diff(SD)[np.diff(SD)>0]))
        for _ in range(4):   # 화소에서 가장 가까운 중심선 점으로 옮겨 간다(실 방향 어긋남 a가 0이 되게)
            v=pos-CC[ci]*S;a=(v*TT[ci]).sum(1);cj=np.clip(ci+np.round(a/S/step).astype(int),0,len(CC)-1)
            ok=(np.abs(SD[cj]-SD[ci])<3*RR[yy,xx])&(np.linalg.norm(pos-CC[cj]*S,axis=1)<=np.linalg.norm(v,axis=1)+1e-6);ci=np.where(ok,cj,ci)
        v=pos-CC[ci]*S;T=TT[ci];a=(v*T).sum(1);n=v-a[:,None]*T;n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
        NX[yy,xx]=n[:,0];NY[yy,xx]=n[:,1];NZ[yy,xx]=n[:,2];SS[yy,xx]=SD[ci]+a/S
        t2=T[:,:2]/(np.linalg.norm(T[:,:2],axis=1)[:,None]+1e-9);UU[yy,xx]=-n[:,0]*t2[:,1]+n[:,1]*t2[:,0];FL=np.zeros((h,w));FL[yy,xx]=np.linalg.norm(T[:,:2],axis=1)
    # 작은 틈(바탕 조각)은 그늘색으로 메우고 선을 그리지 않는다
    lab,nl=ndi.label(~fg);small=np.zeros((h,w),bool)
    if nl>1:
        ar=ndi.sum(~fg,lab,np.arange(1,nl+1));small=np.isin(lab,np.where(ar<60*S*S)[0]+1)
    img=np.zeros((h,w,3));img[:]=hexc(bg)
    L=np.array([-.45,-.6,.66]);L/=np.linalg.norm(L);dif=NX*L[0]+NY*L[1]+NZ*L[2]
    # 굽은 곳의 빗살 없애기: 명암과 꼬임 줄 위상을 실 안에서만 살짝 고르게 한다
    ym=yarn.astype(float);den=np.maximum(ndi.gaussian_filter(ym,S*1.1),1e-6);mb=lambda f,sg=1.1:ndi.gaussian_filter(np.where(yarn,f,0),S*sg)/np.maximum(ndi.gaussian_filter(ym,S*sg),1e-6)
    dif=np.where(yarn,mb(dif,.8),dif);PH=2*np.pi*(SS/(1.9*RR)+UU*.55);PC=mb(np.cos(PH));PS=mb(np.sin(PH))
    sm=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
    oc=np.zeros((h,w,3));oc[:]=hexc('#8A5A1E')
    for idv,cf in cols.items():
        m=ID==idv
        if not m.any():continue
        base=cf(SS[m]);r=RR[m];sh=.80+.20*sm(dif[m],-.1,.55);c=base*sh[:,None]
        hl=sm(dif[m],.80,.93)*.35;c=c+(255-c)*hl[:,None]
        tw=(-PC[m]>np.cos(2*np.pi*.07)*np.maximum(np.hypot(PC[m],PS[m]),.75))&(np.abs(UU[m])<.86)&(FL[m]>.5);c[tw]*=.86   # 꼬임 줄(1차 그대로)
        img[m]=c;oc[m]=base*.52
    m=ID==1
    if m.any():
        x=SS[m];tt=np.clip((x-hook.handle)/(3*S)+.5,0,1)[:,None];base=hexc('#CFC6EE')*(1-tt)+hexc('#A98BE0')*tt;base=base if getattr(hook,'col',None) is None else np.tile(hook.col,(len(x),1));sh=.82+.18*sm(dif[m],-.1,.5);c=base*sh[:,None];hl=sm(dif[m],.86,.95)*.6;img[m]=c+(255-c)*hl[:,None];oc[m]=hexc('#5B4A86') if getattr(hook,'ocol',None) is None else hook.ocol
    # 접촉 그늘(1차 그대로)
    zb=np.where(fg,Z,Z[fg].min()-20*S if fg.any() else 0);g=ndi.gaussian_filter(zb,5*S/2);ao=np.clip((g-zb)/(14*S),0,1)*.38
    img[fg]*=(1-ao[fg])[:,None]
    if small.any():
        near=ndi.binary_dilation(small,iterations=3);ys,xs_=np.nonzero(small);_,(iy,ix)=ndi.distance_transform_edt(~fg,return_indices=True)[0],ndi.distance_transform_edt(~fg,return_distances=False,return_indices=True)
        img[small]=img[iy[small],ix[small]]*.62
    fgx=fg|small
    # 경계 찾기: 이웃 화소와 견줘 앞쪽 화소에 표시
    Bo=np.zeros((h,w),bool);Bi=np.zeros((h,w),bool);Zx=np.where(fgx,Z,-1e9)
    def pair(sl_a,sl_b):
        a_fg=fgx[sl_a];b_fg=fgx[sl_b]
        Bo[sl_a]|=a_fg&~b_fg;Bo[sl_b]|=b_fg&~a_fg
        ia=ID[sl_a];ib=ID[sl_b];both=fg[sl_a]&fg[sl_b]
        oth=(ia!=ib)|((ia>=10)&(np.abs(SS[sl_a]-SS[sl_b])>2.2*RR[sl_a]))|((ia==1)&(np.abs(Z[sl_a]-Z[sl_b])>3.0*S))
        e=both&oth;af=Z[sl_a]>=Z[sl_b]
        Bi[sl_a]|=e&af;Bi[sl_b]|=e&~af
    pair((slice(None),slice(0,-1)),(slice(None),slice(1,None)));pair((slice(0,-1),slice(None)),(slice(1,None),slice(None)))
    def disc(rad):
        k=int(np.ceil(rad));yy,xx=np.mgrid[-k:k+1,-k:k+1];return (xx*xx+yy*yy)<=rad*rad
    # 바깥 윤곽: 안쪽으로 lw_out. 겹침 선: 경계를 가운데 두고 lw_in (앞 가닥과 같은 깊이 쪽에만)
    Eo=ndi.binary_dilation(Bo,structure=disc(lw_out*S))&fg
    ZB=np.where(Bi,Z,-1e9);k=int(np.ceil(lw_in*S));Zf=ndi.maximum_filter(ZB,footprint=disc(lw_in*S))
    Ei=ndi.binary_dilation(Bi,structure=disc(lw_in*S))&fg&(Z>Zf-1.0*S*RR*.45)
    # 고립된 조각(짧은 토막, 점) 지우기
    E=Eo|Ei;lab,nl=ndi.label(E)
    if nl:
        ar=ndi.sum(E,lab,np.arange(1,nl+1));E&=~np.isin(lab,np.where(ar<28*S*S)[0]+1)
    ea=np.clip(ndi.gaussian_filter(E.astype(float),S*.22)*1.15,0,1);img=img*(1-ea[...,None])+oc*ea[...,None]
    # 바깥 가장자리 계단 없애기: 실루엣을 살짝 부드럽게 해서 바탕과 섞는다
    al=np.clip(ndi.gaussian_filter(fgx.astype(float),S*.3)*2-.0,0,1);al=np.where(fgx,1,np.clip(ndi.gaussian_filter(fgx.astype(float),S*.3)*2,0,1))
    _,(iy,ix)=None,ndi.distance_transform_edt(~fgx,return_distances=False,return_indices=True)
    nb=~fgx&(al>0);img[nb]=hexc(bg)*(1-al[nb,None])+oc[iy[nb],ix[nb]]*al[nb,None]
    im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((W*2,H*2),Image.LANCZOS)
    if out:im.save(out)
    return im,dict(Z=Z,ID=ID,E=E,img=img,SS=SS)
