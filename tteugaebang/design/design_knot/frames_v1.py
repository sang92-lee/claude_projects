import json,sys
from yarn import *
from geo import *
T=[t for t,_ in json.load(open('steps.json'))]
A='M52 262C120 214 236 180 238 122C240 60 120 50 112 118C108 160 150 206 196 226'
def k1():
    s=Strand('M52 262C96 238 138 224 184 212C222 202 246 186 268 166L286 146')
    return svg(s.draw()+ball(286,146)+label(48,226,'짧은 실')+label(286,104,'실뭉치'),T[0])
def k2():
    s=Strand(A+'C222 238 252 232 282 208L300 190')
    b=s.draw()+W(s,[(160,201,'hi')],2)+ball(300,190)
    b+=label(48,226,'짧은 실')+label(288,240,'실뭉치')+'<circle cx="163" cy="199" r="25" stroke="#E4572E" stroke-width="5"/>'+label(82,176,'실뭉치 쪽이 위')
    return svg(b,T[1],['M262 118C262 24 96 14 84 112'])
LOOP=A+'C246 244 262 196 226 168C196 144 166 112 138 84C116 60 90 46 60 46L40 46'
LOG={}
def W(s,spec,n):
    LOG[n]=[];return weave(s,spec,LOG[n])
C3=[(158,203,'hi'),(218,161,'lo'),(135,81,'lo')]
def base3(s,n):return s.draw()+W(s,C3,n)
def k3():
    s=Strand(LOOP)
    b=base3(s,3)+ball(40,46)+label(48,226,'짧은 실')+label(40,92,'실뭉치')+label(258,150,'밑')+label(108,64,'밑')
    return svg(b,T[2],['M304 232C308 200 290 176 266 160','M124 44L84 24'])
def k4():
    s=Strand(LOOP)
    b=base3(s,4)+ball(40,46)+hand('f2',186,128,.95)+s.draw(718,748,'butt')+hand('f2t',186,128,.95)+label(48,226,'짧은 실')+label(92,24,'실뭉치')
    return svg(b,T[3])
PRE=A+'C246 244 262 196 226 168'
POST='C116 60 90 46 60 46L40 46'
def bight(n,mid,hx,hy,z,ar,top,cx,tail_hand=False):
    s=Strand(PRE+mid+POST)
    # 꺼낸 고리는 동그라미 오른쪽 가닥 위로 지나간다
    b_=s.draw()+W(s,C3+[(cx[0][0],cx[0][1],'hi'),(cx[1][0],cx[1][1],'hi')],n)
    # 손가락 위, 엄지 밑으로 지나가는 부분만 한 번 더
    a2=s.near(*top[0],lo=700,hi=800);b2=s.near(*top[1],lo=a2+30)
    b_+=ball(40,46)+hand('f2',hx,hy,z)+s.draw(a2,b2,'butt')+hand('f2t',hx,hy,z)
    if tail_hand:b_+=hand('f2',84,243,.9,1,-8)+s.draw(0,100,'butt')+hand('f2t',84,243,.9,1,-8)
    else:b_+=label(48,226,'짧은 실')
    return svg(b_+label(92,24,'실뭉치'),T[n-1],ar)
M5='C212 157 196 150 198 140C200 130 222 131 240 127C256 123 262 114 256 108C250 102 236 104 222 108C196 116 164 110 138 84'
M6='C212 157 196 148 199 138C202 126 228 128 252 120C276 112 290 98 280 86C272 76 252 82 232 88C200 98 166 112 138 84'
def k5():return bight(5,M5,240,116,.85,[],[(222,129),(222,108)],[(237,128),(235,105)])
def k6():return bight(6,M6,268,94,.95,['M196 40L262 24'],[(240,124),(238,86)],[(238,124),(225,90)])
def k7():return bight(7,M6,268,94,.95,[],[(240,124),(238,86)],[(238,124),(225,90)],True)
def frontleg(s,y0,y1):
    """고리 꼭대기를 지난 뒤(실뭉치 쪽 다리)에서 높이 y0~y1 구간: 바늘 앞으로 지나가는 다리"""
    top=min(s.tab,key=lambda e:e[4])[0]
    g=lambda y:min((e for e in s.tab if e[0]>top),key=lambda e:abs(e[4]-y))[0]
    return s.draw(g(y0),g(y1),'butt')
KW=['hi','hi','lo']   # 조인 매듭의 겹침 3곳: 짧은 실이 아래 다리 뒤 / 위 다리 뒤 / 감은 실이 위 다리 앞
def knot(n,d):
    s=Strand(d);cs=crossings(s);assert len(cs)==3,cs
    return s,s.draw()+W(s,[(c[2],c[3],t) for c,t in zip(cs,KW)],n)
def k8():
    s,y=knot(8,KN((175,106),0,'M40 270C90 240 150 204 172 174C182 160 187 148','C118 82 100 46 60 46L40 46'))
    a2=s.near(240,128,lo=330);b2=s.near(238,96,lo=a2+30)
    y+=ball(40,46)+hand('f2',270,96,.95)+s.draw(a2,b2,'butt')+hand('f2t',270,96,.95)
    y+=hand('f2',74,250,.9,1,-8)+s.draw(0,100,'butt')+hand('f2t',74,250,.9,1,-8)
    return svg(y+label(92,24,'실뭉치')+label(176,64,'매듭'),T[7],['M150 236L112 262'])
K9=(190,186)
D9=KN(K9,1,'M282 262C288 232 276 190 244 181C232 178 226 174','C172 224 150 222 124 216C100 210 84 204 66 202L44 200',LOOPUP)
def k9():
    s,y=knot(9,D9)
    return svg(y+ball(44,200)+label(204,44,'고리')+label(250,160,'매듭')+label(44,158,'실뭉치')+label(236,270,'짧은 실'),T[8])
HND=(182,214,.85,1,-30)
def k10(n=10,hx=296,ar=['M306 62H250']):
    s,y=knot(n,D9)
    y=(hook(hx,100) if n==10 else '')+hand('f2',*HND)+y
    if n==11:
        y+=hook(hx,100)+frontleg(s,76,124)
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+label(204,44,'고리')+label(250,160,'매듭')+label(44,158,'실뭉치')+label(236,270,'짧은 실'),T[n-1],ar)
def k11():return k10(11,112,[])
H12=(122,199,.8,1,-58)
def k12():
    s,y=knot(12,KN((196,150),1,'M282 262C290 220 280 158 250 146C238 142 232 138','C178 196 150 194 124 196C100 198 84 200 66 200L44 200',LOOPHK))
    y=hook(112,100)+hand('f2',*H12)+y+frontleg(s,77,123)+ball(44,200)+hand('f2t',*H12)
    return svg(y+label(254,138,'매듭')+label(44,158,'실뭉치')+label(240,270,'짧은 실'),T[11],['M150 168L100 172'])
if __name__=='__main__':
    import yarn
    for n in sys.argv[1:]:
        yarn.PFX[0]='k%s'%n
        open('kn%02d.svg'%int(n),'w').write(globals()['k'+n]())
    for k,v in LOG.items():print(k,*v,sep='\n  ')
