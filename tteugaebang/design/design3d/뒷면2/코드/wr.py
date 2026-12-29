# 먼저 감은 실 W의 길. 바늘에 착 감기고, 다음에 어디로 가는지(왼쪽 뒤, 새 고리 Y 뒤로) 틈에서 보인다
import os
from scene import r,L
from row import ZL
Q_=21.5
def wpath(hy,hz,xW,way=None):
    q=Q_
    if (way or os.environ.get('W','B'))=='A':   # f_2와 같은 방향: 뒤 아래 -> 앞 -> 위 -> 뒤
        return [(xW+19,hy+q+5,hz-q*.9),(xW+11,hy+q+2,hz-2),(xW+6,hy+.72*q,hz+.72*q),(xW+1,hy,hz+q),(xW-3,hy-.72*q,hz+.72*q),(xW-5,hy-q,hz),(xW-7,hy-.72*q,hz-.72*q),(xW-9,hy+2,hz-q),(xW-14,hy+q+4,hz-q-3)]
    return [(xW+14,hy+q+6,hz-q-4),(xW+9,hy+2,hz-q),(xW+7,hy-.72*q,hz-.72*q),(xW+5,hy-q,hz),(xW+3,hy-.72*q,hz+.72*q),(xW,hy,hz+q),(xW-5,hy+.72*q,hz+.72*q),(xW-8,hy+q+1,hz),(xW-13,hy+q+3,hz-1.25*q)]
def wtail(hy,hz,xW,xn,ys):
    return [(xW-16,hy+Q_+14,hz-2.6*Q_),(xW-9,hy+Q_+44,ZL-6.5*r),(xn+10,ys-46,ZL-6.5*r),(xn+.25*L,ys-20,ZL-6.2*r),(xn+.3*L,ys-.5*r,ZL-5.6*r)]
UT_=33;QT_=6+r+.5;YN_=-7
def yoN(h,u=UT_):
    """표준 실 걸기(뒤에서 앞으로): 뜬 쪽 실이 바늘 뒤로 올라가 -> 목 위를 넘어 -> 앞으로 내려와 홈에 물리고 -> 밑·뒤로 나가 검지 쪽으로"""
    q=QT_;return [tuple(h.W(p)) for p in [(u+10,8,-q-9),(u+6,YN_-q*.72,-q*.72),(u+4,YN_-q,0),(u+2,YN_-q*.72,q*.72),(u,0,q*.95),(u-1,7.5,q*.45),(u-2,8.5,-q*.5),(u-7,12,-q-9)]]
def BGN(h,full=False):
    """홈에 물려 끌려오는 고리 머리(새 방향: 뜬 쪽 다리가 뒤)"""
    q=QT_;a=[(18,15,-q*.95),(29,9.5,-q*.55),(34,7,0),(29,9,q*.55),(16,7,q*1.1)]
    return [tuple(h.W(p)) for p in ([(-8,12,-16)]+a+[(-6,0,18)] if full else a)]
def fl_(P,h):  # 바늘 축을 기준으로 앞뒤를 바꾼 고리
    z0=h.tip[2];return [(p[0],p[1],2*z0-p[2]) for p in P]
