# 컵받침(j): 사슬 16개(j_1), 완성된 네모(j_2: 15코 x 16줄)
import sys,time,pickle,numpy as np
import scene as SCN
from scene import *
from row import chain_base,rise,vhead,legs,pull_up,pull_dn,G,ZF,ZL
from sc import ohook
from r3d import relax,render,resample,hexc
from e import zm2
FAR=lambda:ohook((9000,286.,4.0),(1,0,0),gl=318)
def autocam(Q,margin=40,W=700,H=500):
    R=SCN.rot(Q);lo=R[:,:2].min(0)-margin;hi=R[:,:2].max(0)+margin;zm=min(W/(hi[0]-lo[0]),H/(hi[1]-lo[1]));c=(lo+hi)/2
    SCN.ZM=zm;SCN.OX=c[0]-W/2/zm;SCN.OY=c[1]-H/2/zm;return zm
def square(n=16,rows=16,HH=-1.5*r,flat=False):
    m=n-1;xe=X1+L*n;xm=[X1+L*(n-2-k)+.74*L for k in range(m)];cx=(xm[0]+xm[-1])/2
    YS=yc-w;P=chain_base(n)+rise(xe);sz=(lambda a:[(p[0],p[1],p[2]+ZL)+tuple(p[3:]) for p in a]) if flat else (lambda a:a)   # flat: 사슬 줄과 첫 줄도 윗줄들과 같은 깊이에 세운다
    P=sz(P)
    for j in range(rows):
        yt=YS-5.55*r-HH;y2=yt-2.3*r;mir=(j%2==1)
        z=(lambda a:a) if (j==0 and not flat) else zm2
        if j==0:
            R=[(xm[0]+3.1*r+10,y2+1.6*r,ZL+1.6*r)]+vhead(xm[0],y2)+[(xm[0]+3.1*r+14,y2+1.8*r,ZL-1.8*r)]+sz([(xe+12,yc-w-2.6*r,2.2*r)])
            R+=sz([(xe+23,yc-w-1.6*r,2.6*r),(xe+19,yc-.1*w,2.5*r),(xe+11,yc+.36*w,2.1*r),(xe+5,yc+.34*w,-1.4*r),(xe-8,yc+.2*w,-3.2*r),(xe-L+26,yc-.1*w,-5.0*r)])
        else:
            # 줄 끝의 기둥 사슬 하나(가장자리의 작은 고리)와 첫 코의 머리
            e0=xm[0]+3.4*r
            R=[(e0+1.2*r,YS+2*r,ZL+r),(e0+2.6*r,YS-1*r,ZL+1.5*r),(e0+2.2*r,YS-4*r,ZL+r),(e0+.6*r,y2+1.2*r,ZL+1.6*r)]+vhead(xm[0],y2)+[(xm[0]+3.1*r+8,y2+1.8*r,ZL-1.8*r),(e0+.8*r,YS-2*r,ZL-2.6*r),(xm[0]+.3*L,YS+.3*w,ZL-4.5*r)]
        for k in range(m):
            if k>0:
                a=xm[k-1];R+=[(a-G,y2-1.4*r,ZL+.7*r),(a-3.7*r,y2-1.2*r,ZL+1.8*r)]+vhead(xm[k],y2)+[(a-3.7*r,y2-1.2*r,ZL-1.8*r),(a+G,y2-1.4*r,ZL-.7*r)]+z(pull_dn(a,YS,HH))
            R+=z(legs(xm[k],YS,HH))+z(pull_up(xm[k],YS,HH))
        a=xm[-1]
        if j==rows-1:R+=[(a-G-2,y2-2.2*r,ZL),(a-.2*r,y2-3.0*r,ZL-.6*r),(a+G+2,y2-2.0*r,ZL-.4*r),(a+G+3,y2+.6*r,ZL-2.4*r),(a+G+2,yt+2*r,ZL-4.4*r),(a+G+6,yt+6*r,ZL-5.4*r)]   # 마지막 고리는 묶여 작은 매듭, 실 끝은 뒤로 숨는다
        else:R+=[(a-G,y2-1.6*r,ZL+.7*r),(a-.3*r,y2-2.6*r,ZL),(a+G,y2-1.6*r,ZL-.7*r)]+z(pull_dn(a,YS,HH))
        if mir:R=[(2*cx-p[0],)+tuple(p[1:]) for p in R]
        P+=R;YS=y2
    return P
def run_sq(n,rows,S,name,it):
    ctrl=square(n,rows);P,pin=resample(ctrl,r/3);N=len(P);print(name,'점',N);t=time.time()
    ik0=idx(P,(X1+.02*L-6,yc+2.25*r,.2*r));ik1=idx(P,(X1-.36*L,yc-2.0*r,-1.6*r))
    Q=relax(P,pin,r,None,it=it,smooth=.12,shrink=[(min(ik0,ik1),max(ik0,ik1),.6)],gapw=np.ones(N)*SCN.SQ) if it else P
    Q=Q[min(ik0,ik1)+6:]   # 시작 꼬리실은 숨긴 뒤라 그리지 않는다
    print('이완',round(time.time()-t),'초');zm=autocam(Q,margin=70);print('cam',SCN.ZM,SCN.OX,SCN.OY)
    CRE=hexc('#EBDCBC');im,d=render(700,500,S,[(SCN.view(Q),r*zm,lambda s:np.tile(CRE,(len(s),1)))],SCN.viewhook(FAR()),lw_in=1.0);im.save(name+'_raw.png')
    pickle.dump(dict(Q=Q,cam=(SCN.ZM,SCN.OX,SCN.OY)),open(name+'_info.pkl','wb'));print(name,'끝',round(time.time()-t),'초')
def run_ch(S,name='j_1',n=16):
    import l2ch
    from l2ch import solve,draw
    xe=X1+L*n;SCN.ZM,SCN.OX,SCN.OY=1.0,34.6,71.0
    Q,h,info=solve(n,[(xe-30,yc-70,-5*r),(xe-90,yc-170,-6*r),(xe-150,yc-300,-6*r),(xe-180,yc-420,-6*r),(xe-196,yc-560,-6*r),(xe-206,yc-720,-6*r),(xe-212,yc-900,-6*r)])
    # 화면: 매듭부터 바늘 머리와 고리까지 다 보이게(자루와 실뭉치 쪽 실은 화면 밖으로 나간다)
    box=np.array([[X1-70,yc+70,0],[xe+150,yc-200,0]]);R=SCN.rot(box);lo=R[:,:2].min(0);hi=R[:,:2].max(0);zm=min(586/(hi[0]-lo[0]),500/(hi[1]-lo[1]));c=(lo+hi)/2
    SCN.ZM=zm;SCN.OX=c[0]-350/zm;SCN.OY=c[1]-250/zm
    dQ=info['dQ'];s0=dQ[info['i2']];CRE=hexc('#EBDCBC');YEL_=hexc('#F2B84B')
    cf=lambda s:(lambda t:CRE*(1-t)+YEL_*t)(np.clip((s-s0+SCN.SOFF)/6+.5,0,1)[:,None])
    im,d=render(700,500,S,[(SCN.view(Q),r*zm,lambda s:cf(s/zm))],SCN.viewhook(h),lw_in=1.0);im.save(name+'_raw.png')
    V=lambda p:(SCN.view(np.array([p],float))[0,:2]*2).round().tolist()
    o=dict(cam=(SCN.ZM,SCN.OX,SCN.OY),nums=[V((X1+L*(i+.55),yc+2.6*r,0)) for i in range(n)],knot=V((X1-10,yc,0)),loop=V((xe+10,yc-70,0)),tip=V(h.tip))
    pickle.dump(o,open(name+'_info.pkl','wb'));print(name,o)
if __name__=='__main__':
    a=sys.argv[1:];S=int(a[1]) if len(a)>1 else 6
    if a[0]=='test':run_sq(6,4,S,'zj_t',int(a[2]) if len(a)>2 else 200)
    if a[0]=='sq':run_sq(16,16,S,'j_2',int(a[2]) if len(a)>2 else 200)
    if a[0]=='ch':run_ch(S)
