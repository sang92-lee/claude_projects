import json,sys
from yarn import *
from geo import *
T=[t for t,_ in json.load(open('steps.json'))]
A='M52 262C120 214 236 180 238 122C240 60 120 50 112 118C108 160 150 206 196 226'
LOG={}
def W(s,spec,n):
    LOG[n]=[];return weave(s,spec,LOG[n])
TL=lambda:label(48,226,'짧은 실')
def k1():
    s=Strand('M52 262C96 238 138 224 184 212C222 202 246 186 268 166L286 146')
    return svg(s.draw()+ball(286,146)+TL()+label(286,192,'실뭉치'),T[0])
def lead(d):return f'<path d="{d}" stroke="#FFF6EA" stroke-width="6"/><path d="{d}" stroke="#5A3E1E" stroke-width="2"/>'
def k2():
    s=Strand(A+'C232 242 262 222 270 176L274 160')
    LOG[2]=[];b=s.draw()+weave(s,[(160,201,'hi')],LOG[2],sh=.3)+ball(286,146)
    b+=TL()+label(286,104,'실뭉치')+label(175,128,'동그라미')+lead('M160 246L159 224')+label(162,264,'여기는 실뭉치 쪽이 위')
    return svg(b,T[1],['M222 36C176 16 104 40 88 102'])
# 동그라미를 만든 뒤 실뭉치 쪽 실: 오른쪽 아래로 돌아 동그라미 오른쪽 아래 가닥 밑으로 들어가(#2) 속을 지나 왼쪽 위 가닥 밑으로(#3) 나간다
PRE=A+'C250 246 246 204 224 166'
POST='C116 60 90 46 60 46L40 46'
DIAG='C212 144 178 112 138 84'
C3=[(158,203,'hi'),(221,160,'lo'),(135,81,'lo')]
def k3():
    s=Strand(PRE+DIAG+POST)
    b=ghost(286,146)+s.draw()+W(s,C3,3)+ball(40,46)+TL()+label(40,92,'실뭉치')+label(150,158,'동그라미')
    b+=lead('M252 176L236 166')+label(268,188,'밑')+lead('M112 102L124 92')+label(100,118,'밑')
    return svg(b,T[2],['M290 108C276 50 200 10 104 24'])
H4=(189,134,.8,0,-95)
def k4():
    s=Strand(PRE+DIAG+POST)
    a=s.near(190,127,lo=640)
    b=s.draw()+W(s,C3,4)+ball(40,46)+hand('f2',*H4)+s.draw(a-30,a+2,'butt')+hand('f2t',*H4)+TL()+label(40,92,'실뭉치')+label(146,166,'동그라미')
    return svg(b,T[3])
def bight(n,mid,H,ar,top,cx,tail_hand=False,extra=''):
    s=Strand(PRE+mid+POST)
    # 꺼낸 고리는 동그라미 오른쪽 가닥 위로 지나간다(#3,#4)
    b_=s.draw()+W(s,C3+[(cx[0][0],cx[0][1],'hi'),(cx[1][0],cx[1][1],'hi')],n)
    # 손가락 위, 엄지 밑으로 지나가는 부분만 한 번 더
    a2=s.near(*top,lo=700)-42;b2=a2+84
    b_+=ball(40,46)+hand('f2',*H)+s.draw(a2,b2,'butt')+hand('f2t',*H)
    if tail_hand:b_+=hand('f2',*TH)+s.draw(TS,TS+74,'butt')+hand('f2t',*TH)
    else:b_+=TL()
    return svg(b_+label(40,92,'실뭉치')+extra,T[n-1],ar)
TH=(100,233,.9,1,-8);TS=46
M5='C212 146 198 132 212 120C222 112 238 114 250 110C262 106 268 98 262 90C257 83 244 83 234 87C210 96 172 112 138 84'
M6='C212 146 198 132 212 120C224 110 250 112 268 104C282 98 294 92 289 82C285 73 268 71 254 75C226 83 176 116 138 84'
def k5():return bight(5,M5,(262,103,.8,0,-95),['M286 132L322 122'],(264,96),[(238,113),(232,88)],extra=label(146,166,'동그라미')+label(288,156,'동그라미 위로'))
def k6():return bight(6,M6,(289,94,.8,0,-95),['M290 144L328 134'],(290,88),[(238,112),(230,82)],extra=label(146,166,'동그라미')+label(262,134,'고리'))
def k7():return bight(7,M6,(289,94,.8,0,-95),[],(290,88),[(238,112),(230,82)],True,extra=label(146,166,'동그라미')+label(262,134,'고리')+label(158,262,'짧은 실'))
def frontleg(s,y0,y1):
    """고리 꼭대기를 지난 뒤(실뭉치 쪽 다리)에서 높이 y0~y1 구간: 바늘 앞으로 지나가는 다리"""
    top=min(s.tab,key=lambda e:e[4])[0]
    g=lambda y:min((e for e in s.tab if e[0]>top),key=lambda e:abs(e[4]-y))[0]
    return s.draw(g(y0),g(y1),'butt')
def backshade(s,n,x0,x1):
    """바늘 뒤로 지나가는 다리(짧은 실 쪽 다리)에 바늘 그늘"""
    top=min(s.tab,key=lambda e:e[4])[0]
    g=lambda y:min((e for e in s.tab if e[0]<top and e[4]<170),key=lambda e:abs(e[4]-y))[0]
    d=s.d(g(128),g(72))
    return (f'<mask id="hk{n}" maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="290"><path d="{d}" stroke="#fff" stroke-width="13"/></mask>'
            f'<g mask="url(#hk{n})" stroke="#7A4208" stroke-opacity=".22" stroke-linecap="butt"><path d="M{x0} 81.500H{x1}" stroke-width="7"/><path d="M{x0} 118.500H{x1}" stroke-width="7"/></g>')
KW=['hi','hi','lo']   # 조인 매듭의 겹침 3곳: #1 짧은 실이 아래(오른쪽) 다리 뒤 / #2 위(왼쪽) 다리 뒤 / #3 감은 실이 실뭉치 쪽 다리 앞
def knot(n,d):
    s=Strand(d);cs=crossings(s);assert len(cs)==3,cs
    return s,s.draw()+W(s,[(c[2],c[3],t) for c,t in zip(cs,KW)],n)
def k8():
    s,y=knot(8,KN((175,106),0,'M30 276C84 242 150 204 172 174C181 160 186 148','C116 82 100 58 66 48L40 46'))
    tp=max(s.tab,key=lambda e:e[3]);a2=tp[0]-42;b2=tp[0]+42;print('tip8',tp)
    H=(289,101,.8,0,-95)
    y+=ball(40,46)+hand('f2',*H)+s.draw(a2,b2,'butt')+hand('f2t',*H)
    H=(66,255,.9,1,-8)
    y+=hand('f2',*H)+s.draw(30,110,'butt')+hand('f2t',*H)
    return svg(y+label(40,92,'실뭉치')+label(176,64,'매듭')+label(250,158,'고리')+label(150,240,'짧은 실'),T[7],['M112 190L70 220'])
K9=(170,186)
D9=KN(K9,1,'M262 262C268 232 256 190 224 181C212 178 206 174','C152 224 134 222 112 216C92 210 80 204 66 202L44 200',LOOPUP)
L9=lambda:label(184,44,'고리')+label(114,180,'매듭')+label(44,246,'실뭉치')+label(216,270,'짧은 실')
def k9():
    s,y=knot(9,D9)
    return svg(y+ball(44,200)+L9(),T[8],['M292 196C294 128 264 76 218 56'])
HND=(164,210,.85,1,-30)
HH=lambda x:(x,101,.9,0,6)   # 바늘 쥔 손
def k10():
    s,y=knot(10,D9);hx=218
    y=hand('f2',*HND)+y+hand('f2',*HH(322))+hook(hx,100)+hand('f2t',*HH(322))
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+L9(),T[9],['M300 56H240'])
def k11():
    s,y=knot(11,D9);hx=140
    y=hand('f2',*HND)+y+hand('f2',*HH(244))+hook(hx,100)+backshade(s,11,130,240)+frontleg(s,76,124)+hand('f2t',*HH(244))
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+L9(),T[10],['M318 56H258'])
LOOP12=[(30,26,44,30,52,30),(62,30,66,22,66,13),(66,4,60,-4,52,-4),(44,-4,38,2,30,2)]
H12=(136,206,.85,1,-30)
def k12():
    s,y=knot(12,KN((176,140),1,'M262 262C270 216 262 150 232 138C220 133 214 130','C160 184 140 198 112 204C92 208 80 204 66 202L44 200',LOOP12))
    y=hand('f2',*H12)+y+hand('f2',*HH(244))+hook(140,100)+backshade(s,12,130,240)+frontleg(s,78,123)+hand('f2t',*HH(244))+ball(44,200)+hand('f2t',*H12)
    return svg(y+label(190,56,'고리')+label(118,150,'매듭')+label(44,246,'실뭉치')+label(220,270,'짧은 실'),T[11],['M152 168L100 176'])
if __name__=='__main__':
    import yarn
    for n in sys.argv[1:]:
        yarn.PFX[0]='k%s'%n
        open('kn%02d.svg'%int(n),'w').write(globals()['k'+n]())
    for k,v in LOG.items():print(k,*v,sep='\n  ')
