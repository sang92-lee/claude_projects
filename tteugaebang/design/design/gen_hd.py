# 긴뜨기·한길긴뜨기의 옆에서 본 칸. python3 gen_hd.py -> hd4,5,8..14.svg, dc13..17.svg
import sys
from lib import *
from gen_sl import bg,strands,topst,C,TOP,EYE,HY,VB,YOA
class LHook(Hook):          # 고리 여럿이 올라가게 바늘대를 50 늘린 바늘
    def svg(s):
        return Hook.svg(s).replace('M210-13','M260-13').replace('13H210Z','13H260Z').replace('H200"','H250"').replace('x="196"','x="246"')
BASE=(250,198)
def wrapyarn(h,yo_,wrap=True):
    """검지 실이 바늘을 한 번 감고 기둥 사슬로: (걸기 ->) 바늘 뒤로 내려와 -> 밑을 돌아 -> 앞으로 올라 -> 위를 넘어 -> 뒤로 내려가 코로"""
    if yo_:
        st='M40 18C44 60 '+P(h,[(-12,-74),(-2,-34)])+'C'+P(h,[(4,-12),(1,10),(9,16)])+'C'+P(h,[(15,20),(22,14),(28,2)])
        st+='C'+P(h,[(34,-12),(42,-46),(60,-50)])+'C'+P(h,[(86,-56),(118,-48),(118,-13)])
    else:
        st='M150 18C160 50 '+P(h,[(118,-60),(118,-13)])
    if not wrap:   # 감는 순간: 바늘코에 걸린 실이 바늘 위를 넘어 뒤로 내려가 코로
        st=st[:st.rindex('C')]+'C'+P(h,[(100,-56),(150,-50),(160,-13)])+'C'+P(h,[(166,20)])+' 236 178 %d %d'%BASE
        return Y(st),front(Y(st),P(h,[(17,-60),(53,-60),(53,48),(17,48)]))
    st+='C'+P(h,[(118,10),(118,22),(118,26)])+'C'+P(h,[(118,44),(140,44),(140,22)])
    st+='C'+P(h,[(140,-4),(140,-28),(155,-28)])+'C'+P(h,[(170,-28),(170,-4),(170,16)])+'C'+P(h,[(170,36)])+' 236 178 %d %d'%BASE
    fr=front(Y(st),P(h,[(130,-60),(157,-60),(157,60),(130,60)]))
    if yo_: fr+=front(Y(st),P(h,[(17,-60),(53,-60),(53,48),(17,48)]))
    return Y(st),fr
def orig(h):
    d,hole=loop(h,190,222,(253,193),(271,193));return over(Y(d),hole)
def pre(n,arrow=None,labels='',wrap=True):
    """실을 코 밖으로 꺼내기 전: n=0 감기만(4,5번), n=1 코의 두 가닥이 바늘 위에(8~10번)"""
    def f(yo_=False):
        h=LHook(50 if n else 96,HY)
        if not n:   # 바늘을 코에 넣기 전: 고리들이 코 위에 똑바로 서게 바늘이 오른쪽에
            h=LHook(50,HY)
        yarn,fr=wrapyarn(h,yo_,wrap)
        b=bg(open_at=104 if n else None)+yarn+h.svg()+fr+(strands(h,60) if n else '')+orig(h)+topst(262)
        if arrow: b+=ARROW('M%d %dH%d'%(arrow[0],HY-74,arrow[1]))
        if yo_ and not arrow: b+=YOA(h,14)
        return SVG(VB,b+labels,'긴뜨기')
    return f
def post(kind,yo_=False,arrow=None,labels='',mid=False):
    """실을 코 밖으로 꺼낸 뒤. kind 3: 새 고리+감은 실+원래 고리, 2: 고리 둘(한길긴뜨기 둘째 단계), 1: 완성"""
    h=LHook(50,HY)
    yarnpts='M88 198C92 172 70 100 30 18'
    if yo_:
        st='M30 18C34 60 '+P(h,[(-12,-74),(-2,-34)])+'C'+P(h,[(4,-12),(1,10),(9,16)])+'C'+P(h,[(15,20),(22,14),(28,2)])
        st+='C'+P(h,[(34,-12),(42,-30),(54,-30)])+'C'+P(h,[(66,-30),(68,-6),(72,24)])+'C'+P(h,[(74,40)])+' 96 184 88 198'
        yarn=Y(st);fr=front(Y(st),P(h,[(17,-60),(95,-60),(95,-15.5),(53,-15.5),(53,48),(17,48)]))
    else: yarn=Y(yarnpts);fr=''
    if mid:   # 걸린 실이 코의 두 가닥 밑을 막 빠져나온 순간: 새 고리는 아직 바늘코에
        h=LHook(110,HY)
        n,hn=loop(h,22,46,(98,193),(116,193),hw=8);s=over(Y(n),hn)
        w,hw_=loop(h,90,120,(124,200),(246,198));s+=over(Y(w),hw_)
        d,ho=loop(h,132,164,(256,193),(274,193));s+=over(Y(d),ho)
    else:
        n,hn=loop(h,96,126,(98,193),(116,193));s=over(Y(n),hn)
        if kind==3:
            w,hw_=loop(h,140,170,(124,200),(246,198));s+=over(Y(w),hw_)
        if kind>=2: s+=orig(h)
    if kind<3: s+=Y('M250 190C210 174 140 170 100 183C90 190 96 201 110 201C150 203 214 202 250 190',11)   # 빠져나온 고리들: 벗겨져 새 고리 밑동에 누웠다(앞 코와 이어짐)
    b=bg(tops=(262,))+C(TOP(104),11)+yarn+h.svg()+fr+s+topst(262)+(topst(104,True) if kind==1 else C([EYE(104)],11))
    if arrow: b+=ARROW('M%d %dH%d'%(arrow[0],HY-74,arrow[1]))
    if yo_ and not arrow: b+=YOA(h)
    return SVG(VB,b+labels,'긴뜨기')
L=lambda *a:''.join(T(*x) for x in a)
FG=(84,56,'검지 쪽')
out={
 'hd4':lambda:pre(0,labels=L((164,50,'검지 쪽'),(290,104,'원래 고리')),wrap=False)(True),
 'hd5':lambda:pre(0,labels=L((112,56,'검지 쪽'),(205,104,'1'),(256,104,'2'),(205,222,'감은 실')))(False),
 'hd8':lambda:pre(1,labels=L((112,56,'검지 쪽'),(206,104,'감은 실'),(290,104,'원래 고리')))(False),
 'hd9':lambda:pre(1,labels=L((164,50,'검지 쪽')))(True),
 'hd10':lambda:post(3,arrow=(190,270),mid=True,labels=L((84,56,'검지 쪽'),(150,104,'새 고리'))),
 'hd11':lambda:post(3,labels=L(FG,(161,104,'1'),(205,104,'2'),(256,104,'3'))),
 'hd12':lambda:post(3,True,labels=L((150,50,'검지 쪽'),(161,104,'1'),(205,104,'2'),(256,104,'3'))),
 'hd13':lambda:post(3,True,arrow=(96,300),labels=L((150,50,'검지 쪽'),(161,104,'1'),(205,104,'2'),(256,104,'3'))),
 'hd14':lambda:post(1,labels=L(FG,(180,226,'새 코'))),
 'dc13':lambda:post(3,True,arrow=(96,206),labels=L((150,50,'검지 쪽'),(161,104,'1'),(205,104,'2'),(256,104,'3'),(278,72,'3은 남겨요'))),
 'dc14':lambda:post(2,labels=L(FG,(161,104,'1'),(256,104,'2'))),
 'dc15':lambda:post(2,True,labels=L((150,50,'검지 쪽'),(161,104,'1'),(256,104,'2'))),
 'dc16':lambda:post(2,True,arrow=(96,300),labels=L((150,50,'검지 쪽'),(161,104,'1'),(256,104,'2'))),
 'dc17':lambda:post(1,labels=L(FG,(180,226,'새 코'))),
}
if __name__=='__main__':
    for k in (sys.argv[1:] or out): open(k+'.svg','w').write(out[k]())
