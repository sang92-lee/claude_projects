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
    K=(240,186);HY=134;hx=198 if kind=='s0' else 132
    h=Hook(hx,HY)
    E=(K[0]-8,K[1]+30)
    J='C%d %d %d %d %d %d'%(E[0]-11,E[1]+8,E[0]-28,E[1]+10,E[0]-36,E[1]-4)   # 매듭을 나와 왼쪽으로 돈다
    if kind=='s0':
        post=J+'C%d %d 150 176 130 130C114 92 104 40 98 -12'%(E[0]-46,E[1]-22);fr=''
    else:
        post=J+'C%d %d '%(E[0]-44,E[1]-18)+P(h,[(66,60),(62,24)])+'C'+P(h,[(61,-4),(60,-19),(52,-19)])+'C'+P(h,[(42,-19),(35,-10),(28,2)])+'C'+P(h,[(22,14),(15,20),(9,16)])+'C'+P(h,[(1,10),(4,-12),(-2,-34)])+'C'+P(h,[(-12,-74)])+' 100 40 96 -12'
    s,y=build(K,LOOP(K[1]-HY+26),post,lambda c:'lo',name='z'+kind)
    full=s.draw()
    f1=front(full,rect(K[0]-12,HY-17,K[0]+12,HY+17))
    f2=(front(full,P(h,[(17,-60),(95,-60),(95,-15.5),(53,-15.5),(53,48),(17,48)]))+front(full,P(h,[(-26,-46),(13,-46),(13,10),(-26,10)]))) if kind=='s1' else ''
    lab=T(60,56,'검지 쪽')+T(K[0]+62,K[1]+8,'매듭')+T(K[0]+44,K[1]+78,'짧은 실')
    lab+=T(K[0]+16,HY-44,'고리')
    if kind=='s1': lab+=T(hx+44,HY-40,'걸린 실')
    return SVG('0 0 340 290',y+h.svg()+f1+f2+lab,kind)
def pull(done):
    """ch5: 걸린 실이 원래 고리를 막 빠져나온 순간(원래 고리는 바늘에서 벗겨져 벌어져 있고, 새 고리가 그 구멍에서 올라온다) / ch10: 다 당겨 새 고리가 바늘대에 걸림"""
    K=(190,250);HY=96
    if not done:
        hx=180;h=Hook(hx,HY)
        lp=[(30,26,40,62,80,62),(108,62,124,40,124,13),(124,-14,108,-40,80,-40),(50,-40,40,-6,30,2)]
        post='C171 288 154 288 148 274C142 258 142 232 156 220C172 208 208 208 210 168C211 140 212 78 201 76C190 76 191 120 192 146C193 170 170 176 150 172C120 166 108 120 104 90C100 60 96 30 92 -12'
        top=137;lx=192
    else:
        hx=130;h=Hook(hx,HY)
        lp=[(30,26,50,46,64,46),(78,46,84,30,84,13),(84,-4,78,-24,64,-24),(50,-24,42,-4,30,2)]
        post='C171 288 154 288 148 274C142 258 146 232 162 222C182 212 214 212 216 188C217 150 218 72 204 72C190 72 191 150 192 176C192 188 180 190 164 184C136 172 112 110 104 70C100 50 96 20 92 -12'
        top=177;lx=192
    s,y=build(K,lp,post,lambda c:'hi' if c[3]<top else 'lo',name='p%d'%done)
    full=s.draw()
    f1=front(full,rect(lx-12,HY-17,lx+(12 if done else 9),HY+17))
    if done: lab=T(56,60,'검지 쪽')+T(K[0]+84,K[1]-50,'새 코')+T(K[0]+62,K[1]+8,'매듭')+T(lx+12,HY-40,'고리')
    else: lab=T(50,60,'검지 쪽')+T(K[0]+100,K[1]-70,'원래 고리')+T(K[0]+62,K[1]+8,'매듭')+T(lx+10,HY-40,'새 고리')+ARROW('M246 46H322')
    return SVG('0 0 340 310',y+h.svg()+f1+lab,'사슬뜨기')
import re,base64
from lib import inner,cut_g
def hand(variant):
    """손이 보이는 칸. s0: 검지에 실을 걸친 모습(바늘은 실 옆) / s1: 실이 바늘코에 걸림 / b: 3번의 다른 안(바늘이 실 뒤로 들어가, 실이 바늘 앞을 지남)"""
    s=inner(open('orig_g4.svg').read())
    for f_ in ['h-f3.webp','h-f3t.webp']:
        s=s.replace(f_+'?v=114','data:image/webp;base64,'+base64.b64encode(open('../dev114/'+f_,'rb').read()).decode())
    s=re.sub(r'<path d="[^"]*" stroke="(#8A5A1E|#F2B84B|#f8dba5)" stroke-width="(15|10|2)"[^>]*/>','',s)
    s=re.sub(r'<path d="M286 76V34"[^>]*/>','',s).replace('<g stroke-linecap="butt"></g>','')
    a,b=cut_g(s,'<g transform="translate(112 136)');s=a+'@@H@@'+b
    K=(226,216) if variant=='s1' else (200,200);HY=166 if variant=='s1' else 144;hx={'s0':170,'s1':164,'b':100}[variant]
    h=Hook(hx,HY,0,.75,'<path d="M128 0H182" stroke="#8D7CC4" stroke-width="13"/><path d="M128 0H182" stroke="#E9E3FB" stroke-width="8"/>')
    E=(K[0]-8,K[1]+30)
    J='C%d %d %d %d %d %d'%(E[0]-11,E[1]+8,E[0]-28,E[1]+10,E[0]-36,E[1]-4)
    ball='C104 70 86 42 60 40'
    if variant=='s1':
        post=J+'C%d %d '%(E[0]-42,E[1]-16)+P(h,[(66,60),(62,24)])+'C'+P(h,[(61,-4),(60,-19),(52,-19)])+'C'+P(h,[(42,-19),(35,-10),(28,2)])+'C'+P(h,[(22,14),(15,20),(9,16)])+'C'+P(h,[(1,10),(4,-12),(-2,-34)])+'C'+P(h,[(-2,-58)])+' 127 92 122 86'+ball
    else:
        post=J+'C%d %d 132 180 127 146C126 124 127 98 122 86'%(E[0]-44,E[1]-20)+ball
    s_,y=build(K,LOOP(K[1]-HY+22),post,lambda c:'lo',w=11,name='h'+variant)
    full=s_.draw()
    fr=front(full,rect(K[0]-11,HY-13,K[0]+12,HY+13))
    if variant=='s1': fr+=front(full,P(h,[(17,-60),(95,-60),(95,-15.5),(53,-15.5),(53,48),(17,48)]))+front(full,P(h,[(-26,-46),(13,-46),(13,10),(-26,10)]))
    if variant=='b': fr+=front(full,rect(112,HY-13,142,HY+13))
    s=s.replace('@@H@@',y+h.svg()+fr)
    s=s.replace('translate(262 214)','translate(%d %d)'%(K[0]+64,K[1]+8))
    if variant=='s1': arrow=ARROW('M%d %dC%d %d %d %d %d %d'%(hx+34,HY+40,hx-6,HY+54,hx-50,HY+40,hx-54,HY+2))
    else:
        arrow=ARROW('M150 84V42');s=s.replace('translate(178 70)','translate(196 62)')
    return SVG('0 0 340 290',s+arrow,variant)
out={'ch3':lambda:hand('s0'),'ch4':lambda:hand('s1'),'ch3_b':lambda:hand('b'),'ch2z':lambda:zoom('s0'),'ch4z':lambda:zoom('s1'),'ch5':lambda:pull(0),'ch10':lambda:pull(1)}
if __name__=='__main__':
    for k in (sys.argv[1:] or out): open(k+'.svg','w').write(out[k]())
