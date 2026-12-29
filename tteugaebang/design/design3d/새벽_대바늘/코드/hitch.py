# 코 잡기: 겹친 곳에서 실뭉치 쪽 실이 매듭에서 나온 실의 밑(뒤)으로 지나가는 반매듭. 나머지는 l.py 그대로
import os,sys;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;D_=os.path.dirname(H0);sys.path[:0]=[os.path.dirname(D_)+'/대바늘/코드'];T=os.environ.pop('T',None);ARG=sys.argv[1:]
import dk;dk.OUT='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid/l' if T else D_
os.makedirs(dk.OUT,exist_ok=True)
import l as L,numpy as np
r=L.r;ZN=L.ZN;LOG={}
def ring(cx,cy,Rx,Ry,B,bx=1.36,zc=ZN):
    """매듭에서 나온 실이 X 앞 -> 왼쪽(바늘 뒤) -> 위 -> 오른쪽(바늘 앞) -> X 뒤 -> 실뭉치"""
    e=lambda d:np.array([cx+Rx*np.cos(np.radians(d)),cy+Ry*np.sin(np.radians(d)),zc+B*np.cos(np.radians(d))])
    f=1.15*r+.12*zc;q=lambda d,z:np.array([cx+Rx*np.cos(np.radians(d)),cy+Ry*np.sin(np.radians(d)),z])
    z0=zc+B
    return [np.array([cx+1,cy+bx*Ry,f])]+[e(d) for d in(135,180,-135,-90,-45)]+[q(-8,z0),q(22,z0*.62-.1*r),q(50,z0*.1-.62*r),np.array([cx-1,cy+bx*Ry-1,-1.1*r]),np.array([cx-Rx*.5-6,cy+bx*Ry+4,-1.15*r])]
L.ring=ring
def crossings(Q,ny):
    """화면에서 실이 저 자신과 만나는 곳: (x,y, 먼저 지나는 가닥 z, 나중 가닥 z)"""
    o=[];P=Q[::2];n=len(P)
    a=P[:-1];b=P[1:]
    for i in range(n-3):
        d1=b[i,:2]-a[i,:2];j=np.arange(i+3,n-1);d2=b[j,:2]-a[j,:2];w=a[j,:2]-a[i,:2];den=d1[0]*d2[:,1]-d1[1]*d2[:,0]+1e-12
        s=(w[:,0]*d2[:,1]-w[:,1]*d2[:,0])/den;t=(w[:,0]*d1[1]-w[:,1]*d1[0])/den
        for k in np.nonzero((s>=0)&(s<1)&(t>=0)&(t<1))[0]:
            J=j[k];o.append((a[i,0]+s[k]*d1[0],a[i,1]+s[k]*d1[1],a[i,2]+s[k]*(b[i,2]-a[i,2]),a[J,2]+t[k]*(b[J,2]-a[J,2]),i*2,J*2))
    return o
go0=L.go
SM=float(os.environ.get('SM','.26'))
def go(ctrl,name,n,**k):
    k.setdefault('smooth',.6 if name in('l8','l8b','l8c','l9','l9b','l10') else SM);Q=go0(ctrl,name,n,**k);np.save(dk.OUT+'/'+name+'.npy',Q) if T else None
    i0=len(np.load(L.HERE+'/first.npy'))
    kn=near=dk.near(Q,np.load(L.HERE+'/first.npy')[-1]+np.array([L.pos({'l9':3,'l9b':6,'l10':10}.get(name,2 if name in('l8','l8b','l8c') else 1))[0]-L.X1,0,0]))
    C=[c for c in crossings(Q,L.NY) if c[4]>kn-4]
    print(name,'매듭 뒤 겹친 곳',len(C));[print('   x%.0f y%.0f  매듭 쪽 z%.1f  실뭉치 쪽 z%.1f  %s'%(c[0],c[1],c[2],c[3],'매듭 쪽이 앞' if c[2]>c[3] else '실뭉치 쪽이 앞')) for c in C];return Q
L.go=go
if __name__=='__main__':
    for n in ARG:L.scene(n)
