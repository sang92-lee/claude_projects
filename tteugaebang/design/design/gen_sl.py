# 빼뜨기 수업 5칸 (옆에서 본 그림, 바늘 가로). python3 gen_sl.py -> sl1..sl5.svg
import sys
from lib import *
HY=146;VB='0 30 340 260'
C=lambda d,w=13:Y(d,w,'#EBDCBC','#A98F63')
TOP=lambda x:['M%d 199L%d 207'%(x-7,x-8),'M%d 199L%d 207'%(x+7,x+8)]
EYE=lambda x:'M%d 192Q%d 179 %d 192Q%d 205 %d 192'%(x-15,x,x+15,x,x-15)
def bg(open_at=None,tops=(262,)):
    s=''
    for x in (-212,-54,104,262,420):
        s+=C('M%d 238L%d 272L%d 238'%(x-52,x,x+52))
        s+=C('M%d 216Q%d 249 %d 216'%(x-35,x,x+35))
        if x!=open_at: s+=C('M%d 216Q%d 183 %d 216'%(x-35,x,x+35))
    for x in tops: s+=C(TOP(x)+[EYE(x)],11)
    return '<g opacity=".6">'+s+'</g>'
def topst(x,yel=False):
    return Y([EYE(x)],11) if yel else C([EYE(x)],11)
def strands(h,l0):
    # 다음 코의 두 가닥이 바늘 위에 걸쳐진 모습(크림): 앞에서 올라와 위를 넘어 뒤로
    s=''
    for k,b in enumerate([(84,228),(122,228)]):
        d,hole=loop(h,l0+k*24,l0+k*24+18,b,hw=8)
        s+=over(C(d),hole)
    return s
YB='M244 198C236 186 226 166 222 146C214 110 170 60 150 18'   # 검지 실: 코에서 나와 고리 왼쪽에서 바늘 뒤로 올라간다
def YOA(h,dy=0):
    # 실 거는 방향: 바늘 뒤에서 위를 넘어 앞으로
    return ARROW('M'+P(h,[(60,-66-dy)])+'C'+P(h,[(56,-94-dy),(20,-96-dy),(16,-68-dy)]))
def midyarn(h,start,c1,base,c2):
    # 당기는 중: 검지 -> 머리 뒤 -> 바늘코 안 -> 턱 밑으로 나와 -> 실이 나온 코
    return 'M%d %dC%d %d '%(start+c1)+P(h,[(-12,-74),(-2,-34)])+'C'+P(h,[(4,-12),(2,8),(7,13)])+'C'+P(h,[(12,20)])+' %d %d %d %d'%(c2+base)
LEAF='M250 190C210 174 140 170 100 183C90 190 96 201 110 201C150 203 214 202 250 190'   # 원래 고리: 바늘에서 벗겨져 새 고리 밑동에 누웠다
def slmid():
    # 4번: 걸린 실이 코의 두 가닥과 원래 고리를 막 빠져나온 순간. 새 고리는 아직 바늘코에 있고, 원래 고리는 벗겨져 밑에 누웠다
    h=Hook(110,HY)
    n,hn=loop(h,22,46,(98,190),(114,190),hw=8)
    yarn=Y('M88 198C92 172 70 100 30 18')
    b=bg(tops=(262,))+C(TOP(104),11)+yarn+h.svg()+over(Y(n),hn)+Y(LEAF,11)+topst(262)+ARROW('M190 84H290')+T(84,56,'검지 쪽')+T(158,112,'새 고리')+T(190,226,'원래 고리')
    return SVG(VB,b,'빼뜨기')
def sl1(new=False):
    h=Hook(182,HY);d,hole=loop(h,68,100,(256,193),(274,193))
    yarn=Y(YB)
    b=bg(tops=(420,) if new else (262,))+yarn+h.svg()+over(Y(d),hole)+topst(262,new)
    if new: b+=T(306,196,'새 코')
    else: b+='<circle cx="104" cy="216" r="40" stroke="#E4572E" stroke-width="5"/>'+T(104,274,'다음 코')
    return SVG(VB,b+T(112,56,'검지 쪽'),'빼뜨기')
def sl2(yarnover=False):
    h=Hook(70,HY);d,hole=loop(h,156,188,(256,193),(274,193))
    if not yarnover:
        yarn=Y(YB);fr='';ar=ARROW('M150 92H80');lab=T(112,56,'검지 쪽')
    else:
        st='M40 18C44 60 '+P(h,[(-12,-74),(-2,-34)])+'C'+P(h,[(4,-12),(1,10),(9,16)])+'C'+P(h,[(15,20),(22,14),(28,2)])
        st+='C'+P(h,[(34,-12),(42,-34),(56,-36)])+'C'+P(h,[(90,-42),(126,-52)])+' 200 106C214 118 218 132 222 146C226 166 236 186 244 198'
        yarn=Y(st);fr=front(Y(st),P(h,[(17,-52),(53,-52),(53,48),(17,48)]));ar=YOA(h);lab=T(190,50,'검지 쪽')
    b=bg(open_at=104)+yarn+h.svg()+fr+strands(h,62)+over(Y(d),hole)+topst(262)+ar+lab
    return SVG(VB,b,'빼뜨기')
def sl4(done=False):
    # 당겨서 빠져나온 뒤: 방금 넣은 코(104) 위에 새 코가 눕고, 거기서 새 고리가 올라온다
    h=Hook(50,HY);d,hole=loop(h,62,94,(98,193),(116,193))
    yarn=Y('M88 198C92 172 70 100 30 18')
    leaf=Y(LEAF,11)   # 원래 고리: 바늘에서 벗겨져 새 고리 밑동에 누웠다
    b=bg(tops=(262,))+C(TOP(104),11)+yarn+h.svg()+over(Y(d),hole)+leaf+topst(262)+T(84,56,'검지 쪽')
    if done: b+=T(180,226,'새 코 (원래 고리)')
    else: b+=ARROW('M190 112H270')+T(176,112,'새 고리')+T(150,198,'새 코')
    return SVG(VB,b,'빼뜨기')
out={'sl1':sl1,'sl2':sl2,'sl3':lambda:sl2(True),'sl4':slmid,'sl5':lambda:sl4(True)}
if __name__=='__main__':
    for k in (sys.argv[1:] or out): open(k+'.svg','w').write(out[k]())
