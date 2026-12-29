import sys,numpy as np
from l2ch import KC,KA_,KB_,KQT,KQZ,r
def chk(nm):
    Q=np.load(nm+'_buf.npz')['Q'];d=Q[:,:2]-KC;s=d@KA_;t=d@KB_;z=Q[:,2]
    # 감은 줄 구간(s -12..16) 안에서, 다리(축에서 가까운 줄)의 수와 바깥으로 도는 줄
    m=(s>-6)&(s<10);inside=m&((t/KQT)**2+((z-.2*r)/KQZ)**2<.55);ring=m&~inside
    # 다리 두 개가 구멍 속을 지나면 inside 점들이 t<0, t>0 두 무리로 있어야 한다
    a=int((inside&(t<0)).sum());b=int((inside&(t>0)).sum());out=int((m&(np.abs(t)>KQT+6)).sum())
    print(nm,'구멍 속 왼다리 점',a,'오른다리 점',b,'감은 줄 바깥 점',out,'=> 통과' if a>3 and b>3 and out==0 else '=> 불합격')
if __name__=='__main__':
    for n in sys.argv[1:]:chk(n)
