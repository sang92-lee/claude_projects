# 짧은뜨기 수업(사슬에 뜨는 첫 줄) 2~8칸. python3 gen_sc.py -> sc2..sc8.svg
import sys
from lib import *
from gen_sl import YOA
HY=134;VB='0 0 340 290'
BC,BO=mixhex('#EBDCBC','#FFF6E6',.6,.4),mixhex('#A98F63','#FFF6E6',.6,.4)
B=lambda d,w=13:Y(d,w,BC,BO)            # 배경 사슬(연하게)
C=lambda d,w=13:Y(d,w,'#EBDCBC','#A98F63')
UP=lambda x:'M%d 218Q%d 185 %d 218'%(x-35,x,x+35)
LO=lambda x:'M%d 218Q%d 251 %d 218'%(x-35,x,x+35)
XS=(-112,-40,32,104,176,248,320)
F1=((176,200),(194,200))      # 원래 고리의 두 발(기둥 사슬 위)
Y1=(156,206)                  # 검지 실이 기둥 사슬에서 나오는 자리(발과 떨어뜨린다)
F2=((100,201),(116,201))      # 새 고리의 두 발(방금 넣은 사슬)
Y2=(82,206)
def bg(skip_up=()):
    return ''.join(B(LO(x))+('' if x in skip_up else B(UP(x))) for x in XS)
def yov(h,start,c1,tail):
    """실 걸기: 검지 -> 머리 뒤 -> 바늘코 안 -> 목 앞 -> 위를 넘어 -> 바늘 뒤 -> 실이 나온 코"""
    st='M%d %d'%start+'C%d %d '%c1+P(h,[(-12,-74),(-2,-34)])+'C'+P(h,[(4,-12),(1,10),(9,16)])+'C'+P(h,[(15,20),(22,14),(28,2)])+tail
    return Y(st),front(Y(st),P(h,[(17,-60),(45,-60),(45,-15.5),(40,-15.5),(40,48),(17,48)]))
def sc2(yo_=False):
    h=Hook(44,HY)
    s1,h1=loop(h,64,84,(76,214),(132,214),hw=8)              # 사슬 한 가닥이 바늘 위에
    d,hole=loop(h,126,158,*F1)                                # 원래 고리(기둥 사슬에서)
    if yo_:
        yarn,fr=yov(h,(14,-12),(18,40),'C'+P(h,[(34,-12),(42,-34),(56,-36)])+'C116 86 140 94 146 134C150 170 152 194 %d %d'%Y1)
        fr=front(yarn,P(h,[(17,-60),(53,-60),(53,48),(17,48)]));ar=YOA(h);lab=T(62,40,'검지 쪽')
    else:
        yarn=Y('M%d %dC154 190 148 170 144 134C138 90 114 30 104 -12'%Y1);fr=''
        ar='<circle cx="104" cy="206" r="44" stroke="#E4572E" stroke-width="5"/>'+T(104,272,'다음 코');lab=T(160,40,'검지 쪽')
    b=bg(skip_up=(104,))+Y(LO(176))+yarn+h.svg()+fr+over(C(s1),h1)+over(Y(d),hole)+Y(UP(176))+ar+lab+T(206,262,'사슬 1개')
    return SVG(VB,b,'짧은뜨기')
def sc4():
    # 걸린 실이 사슬 가닥 밑을 막 빠져나온 순간: 새 고리는 아직 바늘코에, 원래 고리는 바늘대에
    h=Hook(110,HY)
    n,hn=loop(h,22,46,*F2,hw=8)
    d,hole=loop(h,90,122,*F1)
    yarn=Y('M%d %dC84 180 80 150 76 120C68 80 48 20 30 -12'%Y2)
    b=bg(skip_up=(104,))+Y(LO(176))+yarn+h.svg()+over(Y(n),hn)+over(Y(d),hole)+B(UP(104))+Y(UP(176))
    b+=ARROW('M200 70H280')+T(150,96,'새 고리')+T(232,96,'원래 고리')+T(86,40,'검지 쪽')
    return SVG(VB,b,'짧은뜨기')
def sc5(yo_=False):
    h=Hook(40,HY)
    n,hn=loop(h,96,128,*F2)
    d,hole=loop(h,142,174,*F1)
    if yo_:
        yarn,fr=yov(h,(24,-12),(28,40),'C'+P(h,[(34,-12),(42,-30),(54,-30)])+'C'+P(h,[(66,-30),(68,-6),(72,24)])+'C'+P(h,[(74,40)])+' 92 190 %d %d'%Y2)
        fr=front(yarn,P(h,[(17,-60),(95,-60),(95,-15.5),(53,-15.5),(53,48),(17,48)]))
        ex=T(74,40,'검지 쪽')+YOA(h)
    else:
        yarn=Y('M%d %dC84 180 88 150 84 120C76 80 50 20 30 -12'%Y2);fr='';ex=T(84,40,'검지 쪽')
    ex+=T(152,96,'1')+T(198,96,'2')
    b=bg(skip_up=(104,))+Y(LO(176))+yarn+h.svg()+fr+over(Y(n),hn)+over(Y(d),hole)+B(UP(104))+Y(UP(176))+ex
    return SVG(VB,b,'짧은뜨기')
RING='M102 206C80 196 84 168 102 168C120 168 124 196 102 206'
def sc7(done=False):
    """7번: 걸린 실이 고리 1을 막 빠져나온 순간(고리 1은 바늘에서 벗겨져 새 고리 밑동에 걸림). 8번: 고리 2까지 지나 완성"""
    h=Hook(126,HY) if not done else Hook(40,HY)
    if done: n,hn=loop(h,64,96,(96,178),(108,178))
    else: n,hn=loop(h,22,46,(96,178),(108,178),hw=8)
    yarn=Y('M96 196C92 176 80 150 74 120C66 80 48 20 30 -12')
    s=over(Y(n),hn)
    leaf=Y('M190 200C178 182 150 164 134 166C124 168 126 181 136 183C154 187 178 196 190 200',11)   # 고리 2: 벗겨져 새 코 꼭대기에 누웠다
    b=bg(skip_up=(104,))+Y(LO(176))+yarn+h.svg()+s+Y(RING,11)+leaf+B(UP(104))+Y(UP(176))+T(86,40,'검지 쪽')
    if done: b+=T(102,262,'새 코')
    else: b+=ARROW('M180 70H310')+T(48,190,'고리 1')+T(206,166,'고리 2')+T(170,100,'새 고리')
    return SVG(VB,b,'짧은뜨기')
out={'sc2':sc2,'sc3':lambda:sc2(True),'sc4':sc4,'sc5':sc5,'sc6':lambda:sc5(True),'sc7':sc7,'sc8':lambda:sc7(True)}
if __name__=='__main__':
    for k in (sys.argv[1:] or out): open(k+'.svg','w').write(out[k]())
