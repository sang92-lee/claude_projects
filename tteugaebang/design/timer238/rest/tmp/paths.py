# 쉬는 화면에 넣을 정지 그림의 길을 만든다(한 번 만들어 HTML에 붙인다)
import math,random
f=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
def smooth(P,closed=True,t=.5):
    n=len(P);d='M%s %s'%(f(P[0][0]),f(P[0][1]))
    for i in range(n if closed else n-1):
        p0=P[(i-1)%n] if closed or i>0 else P[i];p1=P[i];p2=P[(i+1)%n];p3=P[(i+2)%n] if closed or i+2<n else p2
        c1=(p1[0]+(p2[0]-p0[0])*t/3,p1[1]+(p2[1]-p0[1])*t/3);c2=(p2[0]-(p3[0]-p1[0])*t/3,p2[1]-(p3[1]-p1[1])*t/3)
        d+='C%s %s %s %s %s %s'%(f(c1[0]),f(c1[1]),f(c2[0]),f(c2[1]),f(p2[0]),f(p2[1]))
    return d+('Z' if closed else '')
R=random.Random(7)
# 실뭉치 둘레: 조금 찌그러진 손그림 동그라미(반지름 20, 가운데 22,22)
C=[(22+math.cos(i/14*6.2832+.2)*20*(1+(R.random()-.5)*.055),22+math.sin(i/14*6.2832+.2)*20*.985*(1+(R.random()-.5)*.055)) for i in range(14)]
print('ball',smooth(C,True,1.0))
# 전구 줄: M0,22 Q176,84 376,28 위의 점들
P0,P1,P2=(-6,20),(172,86),(382,26)
def q(t):u=1-t;return(u*u*P0[0]+2*u*t*P1[0]+t*t*P2[0],u*u*P0[1]+2*u*t*P1[1]+t*t*P2[1])
print('wire M%s %sQ%s %s %s %s'%tuple(f(v) for v in(*P0,*P1,*P2)))
ts=[.075,.185,.295,.405,.515,.625,.735,.845,.95]
for i,t in enumerate(ts):
    x,y=q(t);print('bulb',i,f(x),f(y),f(y+9.5))
# 담요 끝선(물결 가장자리): 30칸마다 한 굽이, 높이 6
d='M-10 8'
for i in range(14):d+='Q%d 1.5 %d 8'%(5+i*30,20+i*30)
print('scallop',d)
