# 컵받침 4~10번 견본: 사슬 줄의 '끝'에서 뜨는 첫 짧은뜨기.
# 부품은 매듭 담당의 design_sc/gen.py, yarn.py를 그대로 불러 쓴다(읽기만). 달라지는 것은 두 가지:
#  - 사슬 줄: 고리 오른쪽에는 사슬이 없다(줄 끝). 고리 밑이 첫째 사슬(건너뜀), 그 왼쪽이 둘째 사슬(바늘 넣는 곳)
#  - 검지 쪽 실: 고리가 나온 코 바로 뒤에서 곧장 위로 올라간다(옆 코 구멍을 지나지 않는다)
import sys;sys.dont_write_bytecode=True
sys.path.insert(0,'../design_sc')
import gen as G, yarn
from gen import *
def chain(lift=None,botB=0,xs=(212,150,88,26,-36)):
    lo=[];hi=[]
    for x in xs:
        dim=x not in (212,150)
        top=Strand(f'M{x-31} 256C{x-14} 226 {x+14} 226 {x+31} 256');bot=Strand(f'M{x-31} 256C{x-14} 286 {x+14} 286 {x+31} 256')
        g=lambda t:t.replace('#A98F63','#D3C3A2').replace('#EBDCBC','#F5ECD8').replace('#dccba6','#eee2c8') if dim else t
        lo.append((9 if botB and x==150 else 0.5,g(cream(bot.draw()))))
        if not(lift and x==150):hi.append((9,g(cream(top.draw()))))
    return lo+hi
G.chain=chain
UP_A=[(176,236,1),(160,200,1),(132,150,1),(96,90,1),(58,34,1),(40,-6,1)]      # 첫째 사슬(212) 왼쪽 끝 뒤에서 곧장 위로 (화면 좌표)
UP_B=[(126,236,1),(112,204,1),(86,150,1),(58,90,1),(36,36,1),(26,-6,1)]       # 둘째 사슬(150) 구멍 뒤에서 곧장 위로
num=''
kn=lambda x=40,y=214:label(x,y,'← 매듭 쪽')
skip=lead('M240 270L262 276')+label(298,284,'건너뛴 사슬')
end=lead('M256 250L282 240')+label(308,240,'줄 끝')
def L0r():return rawp(G.L0)
def k4():
    hx=94;y=Y(L0r()+[(181,258,1),(186,236,1),(188,200,1),(188,150,1),(184,96,1),(168,52,1),(140,14,1),(124,-6,1)],raw=1)
    return compose([chain(1),arch(hx),y],hx,label(88,22,'검지 쪽')+lead('M150 78L158 92')+label(120,70,'사슬 한 가닥')+label(250,58,'원래 고리')+skip+end+kn(),[],'사슬 한 가닥이 바늘 위에 걸쳐졌어요')
def k5():
    hx=94;y=Y(L0r()+[(181,258,1),(172,236,1),(150,ym(200),1)]+rawp(yo(hx))+[(76,68,1),(58,30,1),(44,-6,1)],raw=1)
    return compose([chain(1),arch(hx),y],hx,label(26,52,'검지 쪽')+lead('M88 140L98 114')+label(84,156,'걸린 실')+skip+end+kn(),['M150 50C140 28 108 26 98 56'],'뒤로 나온 바늘 끝에 실을 걸어요')
def k6():
    hx=146
    y=Y(L0r()+[(181,258,1)]+rawp([(174,238,2),(180,205,2)]+yo(hx,up=0)+[(hx-18,134,2),(hx-16,160,2),(138,205,2),(137,238,2)])+UP_B,raw=1)
    return compose([chain(),y],hx,label(48,22,'검지 쪽')+label(292,52,'코 밖으로')+skip+end+kn(),['M196 48H246'],'걸린 실만 당겨서 코 밖으로 꺼내요')
def k7():
    hx=94;y=Y(L0r()+[(181,258,1)]+rawp(loop(176,148)[1:])+UP_B,raw=1)
    return compose([chain(),y],hx,label(48,22,'검지 쪽')+label(162,58,'1')+label(215,58,'2')+end+kn(),[],'이제 바늘에 고리가 2개예요')
def k8():
    hx=94;y=Y(L0r()+[(181,258,1)]+rawp(loop(176,148)[1:])+[(134,ym(236),1),(131,ym(205),1)]+rawp(yo(hx))+[(76,68,1),(58,30,1),(44,-6,1)],raw=1)
    return compose([chain(),y],hx,label(26,52,'검지 쪽')+lead('M88 140L98 114')+label(84,156,'걸린 실')+label(162,58,'1')+label(215,58,'2')+end+kn(),['M138 50C128 28 100 26 92 54'],'바늘 끝에 실을 걸어요')
ins=lambda t,x:t.replace('</g></svg>',x+'</g></svg>')
k9=lambda:ins(G.s7(),end+kn(40,232))
k9b=lambda:ins(G.s8(),end+kn(40,232))
k10=lambda:ins(G.s9(),label(300,236,'줄 끝')+label(60,262,'← 매듭 쪽'))
if __name__=='__main__':
    for n in ('k4','k5','k6','k7','k8','k9','k9b','k10'):
        yarn.PFX[0]=n;open('cs_%s.svg'%n[1:],'w').write(globals()[n]())
