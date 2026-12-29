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
# 동그라미를 만든 뒤 실뭉치 쪽 실: 오른쪽 아래로 돌아 동그라미 오른쪽 가닥 밑으로 들어가(#2) 비스듬히 지나 왼쪽 위 가닥 밑으로(#3) 나간다
PRE=A+'C246 244 262 196 226 168'
POST='C116 60 90 46 60 46L40 46'
DIAG='C196 144 166 112 138 84'
C3=[(158,203,'hi'),(218,161,'lo'),(135,81,'lo')]
def k3():
    s=Strand(PRE+DIAG+POST)
    ar=arrow('M296 166C262 156 240 142 220 123C196 100 178 80 152 64C134 53 118 44 96 38')   # 화살표도 동그라미 밑으로 지나간다
    b=ghost(300,190)+ar+s.draw()+W(s,C3,3)+ball(40,46)+TL()+label(40,92,'실뭉치')+label(150,158,'동그라미')+label(268,138,'밑')+label(94,86,'밑')
    return svg(b,T[2])
H4=(183,138,.8,0,-95)
def k4():
    s=Strand(PRE+DIAG+POST)
    a=s.near(184,131,lo=640)
    b=s.draw()+W(s,C3,4)+ball(40,46)+hand('f2',*H4)+s.draw(a-30,a+2,'butt')+hand('f2t',*H4)+TL()+label(40,92,'실뭉치')+label(146,166,'동그라미')
    return svg(b,T[3])
# 5번: 집은 실을 동그라미 속에서 위(보는 사람 쪽)로 들어 올린 모습. 아직 동그라미 가닥을 넘지 않는다
L5='C214 158 207 146 206 130C206 112 198 104 190 110C180 117 172 118 160 106C152 98 145 91 138 84'
H5=(197,114,.8,0,-95)
def k5():
    s=Strand(PRE+L5+POST)
    a=s.near(198,106,lo=640)
    b=s.draw()+W(s,C3,5)+ball(40,46)+hand('f2',*H5)+s.draw(a-26,a+44,'butt')+hand('f2t',*H5)+TL()+label(40,92,'실뭉치')+label(146,166,'동그라미')
    return svg(b,T[4])
def bight(n,mid,H,ar,top,cx,tail_hand=False,extra=''):
    s=Strand(PRE+mid+POST)
    # 꺼낸 고리는 동그라미 오른쪽 가닥 위로 지나간다(#4,#5)
    b_=s.draw()+W(s,C3+[(cx[0][0],cx[0][1],'hi'),(cx[1][0],cx[1][1],'hi')],n)
    # 손가락 위, 엄지 밑으로 지나가는 부분만 한 번 더
    a2=s.near(*top[0],lo=680,hi=800);b2=s.near(*top[1],lo=a2+30)
    b_+=ball(40,46)+hand('f2',*H)+s.draw(a2,b2,'butt')+hand('f2t',*H)
    if tail_hand:b_+=hand('f2',*TH)+s.draw(TS,100,'butt')+hand('f2t',*TH)
    else:b_+=TL()
    return svg(b_+label(40,92,'실뭉치')+extra,T[n-1],ar)
TH=(84,243,.9,1,-8);TS=26
M5='C206 152 186 142 186 127C186 112 214 124 236 122C252 120 260 112 254 104C248 97 234 98 220 100C196 104 164 108 138 84'
M6='C206 152 186 142 186 127C186 111 220 124 250 118C276 112 292 98 281 85C272 74 250 78 232 84C204 92 166 110 138 84'
def k6():return bight(6,M6,(270,90,.95),['M270 204L322 192'],[(244,120),(240,82)],[(238,120),(226,86)],extra=label(146,166,'동그라미')+label(232,58,'고리'))
def k7():return bight(7,M6,(270,90,.95),[],[(244,120),(240,82)],[(238,120),(226,86)],True,extra=label(146,166,'동그라미')+label(232,58,'고리')+label(158,262,'짧은 실'))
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
    a2=s.near(240,128,lo=330);b2=s.near(238,96,lo=a2+30)
    y+=ball(40,46)+hand('f2',270,96,.95)+s.draw(a2,b2,'butt')+hand('f2t',270,96,.95)
    H=(66,255,.9,1,-8)
    y+=hand('f2',*H)+s.draw(30,110,'butt')+hand('f2t',*H)
    return svg(y+label(40,92,'실뭉치')+label(176,64,'매듭')+label(236,160,'고리')+label(206,250,'짧은 실'),T[7],['M150 236L108 264'])
K9=(190,186)
D9=KN(K9,1,'M282 262C288 232 276 190 244 181C232 178 226 174','C172 224 150 222 124 216C100 210 84 204 66 202L44 200',LOOPUP)
L9=lambda:label(204,44,'고리')+label(134,180,'매듭')+label(44,246,'실뭉치')+label(236,270,'짧은 실')
def k9():
    s,y=knot(9,D9)
    return svg(y+ball(44,200)+L9(),T[8],['M296 124C292 90 274 66 246 54'])
HND=(180,221,.85,1,-30)
HH=lambda x:(x,101,.9,0,6)   # 바늘 쥔 손
def k10():
    s,y=knot(10,D9);hx=238
    y=hand('f2',*HND)+y+hand('f2',*HH(326))+hook(hx,100)+hand('f2t',*HH(326))
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+L9(),T[9],['M300 56H240'])
def k11():
    s,y=knot(11,D9);hx=112
    y=hand('f2',*HND)+y+hand('f2',*HH(330))+hook(hx,100)+backshade(s,11,150,260)+frontleg(s,76,124)+hand('f2t',*HH(330))
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+L9(),T[10])
H12=(156,199,.85,1,-30)
def k12():
    s,y=knot(12,KN((196,150),1,'M282 262C290 220 280 158 250 146C238 142 232 138','C180 192 160 196 132 198C104 200 84 192 66 186L44 178',LOOPHK))
    y=hand('f2',*H12)+y+hand('f2',*HH(330))+hook(112,100)+backshade(s,12,150,260)+frontleg(s,77,123)+hand('f2t',*HH(330))+ball(44,178)+hand('f2t',*H12)
    return svg(y+label(206,52,'고리')+label(140,146,'매듭')+label(44,224,'실뭉치')+label(240,270,'짧은 실'),T[11],['M150 168L100 158'])
if __name__=='__main__':
    import yarn
    for n in sys.argv[1:]:
        yarn.PFX[0]='k%s'%n
        open('kn%02d.svg'%int(n),'w').write(globals()['k'+n]())
    for k,v in LOG.items():print(k,*v,sep='\n  ')
