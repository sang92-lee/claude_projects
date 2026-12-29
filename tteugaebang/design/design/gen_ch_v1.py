# 첫 사슬뜨기 수업의 크게 본 칸. 매듭은 매듭 수업 마지막 칸(kn12)과 같은 모양(kgeo.KN), 실은 끊지 않은 곡선 하나 + 위 가닥만 덧그리기(kyarn)
import sys,math
from lib import Hook,P,front,T,ARROW,SVG
import kyarn
from kyarn import Strand,crossings,weave
from kgeo import KN
KW=['hi','hi','lo']
def LOOP(T_,wd=0):
    a=30+wd;b=-4-wd
    return [(30,26,T_-22,a,T_-14,a),(T_-4,a,T_,22+wd*.6,T_,13),(T_,4-wd*.6,T_-6,b,T_-14,b),(T_-22,b,38,2,30,2)]
def pre(K,dx=82,dy=86):
    x,y=K;return 'M%d %dC%d %d %d %d %d %dC%d %d %d %d'%(x+dx,y+dy,x+dx+8,y+dy-30,x+82,y+10,x+56,y-2,x+44,y-7,x+38,y-10)
def build(K,loop,post,rule,w=13,name='c'):
    kyarn.PFX[0]=name;kyarn._mid[0]=0
    base=Strand(KN(K,1,pre(K),'C%d %d %d %d %d %d'%(K[0]-9,K[1]+36,K[0]-10,K[1]+40,K[0]-11,K[1]+42),loop),w)
    s=Strand(KN(K,1,pre(K),post,loop),w);cs=crossings(s)
    spec=[];k=0
    for c in cs:
        if c[1]<base.len-4:
            spec.append((c[2],c[3],KW[k]));k+=1
        else: spec.append((c[2],c[3],rule(c)))
    assert k==3,(k,[(round(c[0]),round(c[1]),round(c[2]),round(c[3])) for c in cs])
    log=[];y=s.draw()+weave(s,spec,log)
    for l in log:
        if '!!' in l: print(name,l)
    return s,y
def rect(x0,y0,x1,y1):return '%s %s %s %s %s %s %s %s'%(x0,y0,x1,y0,x1,y1,x0,y1)
def zoom(kind):
    """ch2z: 걸기 전 / ch4z: 실이 바늘코에 걸림"""
    K=(240,186);HY=134;hx=186 if kind=='s0' else 132
    h=Hook(hx,HY)
    E=(K[0]-8,K[1]+30)
    J='C%d %d %d %d %d %d'%(E[0]-11,E[1]+8,E[0]-28,E[1]+10,E[0]-36,E[1]-4)   # 매듭을 나와 왼쪽으로 돈다
    if kind=='s0':
        post=J+'C%d %d 150 176 130 130C114 92 104 40 98 -12'%(E[0]-46,E[1]-22);fr=''
    else:
        post=J+'C%d %d '%(E[0]-44,E[1]-18)+P(h,[(76,60),(72,24)])+'C'+P(h,[(68,-6),(66,-30),(54,-30)])+'C'+P(h,[(42,-30),(34,-12),(28,2)])+'C'+P(h,[(22,14),(15,20),(9,16)])+'C'+P(h,[(1,10),(4,-12),(-2,-34)])+'C'+P(h,[(-12,-74)])+' 100 40 96 -12'
    s,y=build(K,LOOP(K[1]-HY+26),post,lambda c:'lo',name='z'+kind)
    full=s.draw()
    f1=front(full,rect(K[0]-12,HY-17,K[0]+12,HY+17))
    f2=front(full,P(h,[(17,-60),(95,-60),(95,-15.5),(53,-15.5),(53,48),(17,48)])) if kind=='s1' else ''
    lab=T(60,56,'검지 쪽')+T(K[0]+62,K[1]+8,'매듭')+T(K[0]+44,K[1]+78,'짧은 실')
    if kind=='s0': lab+=T(K[0]+16,HY-44,'고리')
    return SVG('0 0 340 290',y+h.svg()+f1+f2+lab,kind)
def pull(done):
    """ch5: 걸린 실이 원래 고리를 막 빠져나온 순간(원래 고리는 바늘에서 벗겨져 벌어져 있고, 새 고리가 그 구멍에서 올라온다) / ch10: 다 당겨 새 고리가 바늘대에 걸림"""
    if not done:
        K=(176,236);HY=84;hx=155;h=Hook(hx,HY)
        lp=[(30,26,56,48,80,48),(100,48,110,30,110,13),(110,-4,100,-30,80,-30),(56,-30,40,2,30,2)]
        post='C157 274 140 276 132 262C124 244 126 206 146 198C166 192 199 190 201 160C203 130 203 58 189 58C175 58 175 110 177 134C177 150 166 160 140 160C116 160 108 120 104 90C100 60 96 30 92 -12'
        top=136;lx=177
    else:
        K=(214,232);HY=112;hx=150;h=Hook(hx,HY)
        lp=[(30,26,50,44,68,44),(84,44,90,28,90,13),(90,-2,84,-28,68,-28),(50,-28,40,2,30,2)]
        post='C195 270 178 272 170 258C162 240 166 208 186 200C204 194 236 192 239 168C241 140 241 86 227 86C213 86 213 130 215 150C215 164 204 172 182 172C160 172 140 140 128 100C116 60 106 30 100 -12'
        top=152;lx=215
    s,y=build(K,lp,post,lambda c:'hi' if c[3]<top else 'lo',name='p%d'%done)
    full=s.draw()
    f1=front(full,rect(lx-12,HY-17,lx+12,HY+17))
    if done: lab=T(56,60,'검지 쪽')+T(K[0]+74,K[1]-44,'새 코')+T(K[0]+62,K[1]+8,'매듭')+T(lx+12,HY-40,'고리')
    else: lab=T(50,60,'검지 쪽')+T(K[0]+84,K[1]-50,'원래 고리')+T(K[0]+62,K[1]+8,'매듭')+T(lx+12,HY-40,'새 고리')+ARROW('M236 40H316')
    return SVG('0 0 340 290',y+h.svg()+f1+lab,'사슬뜨기')
out={'ch2z':lambda:zoom('s0'),'ch4z':lambda:zoom('s1'),'ch5':lambda:pull(0),'ch10':lambda:pull(1)}
if __name__=='__main__':
    for k in (sys.argv[1:] or out): open(k+'.svg','w').write(out[k]())
