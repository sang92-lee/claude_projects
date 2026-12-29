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
    LOG[2]=[];b=s.draw()+weave(s,[(160,201,'hi')],LOG[2],sh=.38)+ball(286,146)
    b+=TL()+label(286,104,'실뭉치')+label(175,128,'동그라미')+lead('M160 246L159 217')+label(162,264,'여기는 실뭉치 쪽이 위')
    return svg(b,T[1],['M250 80C240 24 92 18 84 110C83 126 86 140 92 152'])
# 동그라미를 만든 뒤 실뭉치 쪽 실: 오른쪽 아래로 돌아 동그라미 오른쪽 아래 가닥 밑으로 들어가(#2) 속을 지나 왼쪽 위 가닥 밑으로(#3) 나간다
PRE=A+'C218 236 242 238 246 218C249 200 222 192 206 170'
POST='C116 60 90 46 60 46L40 46'
DIAG='C192 150 164 112 138 84'
C3=[(158,203,'hi'),(207,169,'lo'),(135,81,'lo')]
LC=(152,164)
def k3():
    s=Strand(PRE+DIAG+POST)
    ar=''
    b=ghost(286,146)+ar+s.draw()+W(s,C3,3)+ball(40,46)+TL()+label(40,92,'실뭉치')+label(*LC,'동그라미')
    b+=lead('M262 192L217 181')+label(274,196,'밑')+lead('M92 98L121 78')+label(88,112,'밑')
    return svg(b,T[2],['M290 108C276 50 200 10 104 24'])
H4=(184,137,.8,0,-50)
def k4():
    s=Strand(PRE+DIAG+POST)
    a=s.near(184,131,lo=640)
    b=s.draw()+W(s,C3,4)+ball(40,46)+hand('f2',*H4)+s.draw(a-52,a-1,'butt')+hand('f2t',*H4)+TL()+label(40,92,'실뭉치')+label(*LC,'동그라미')
    return svg(b,T[3])
# 5번: 집은 실을 동그라미 속에서 위(보는 사람 쪽)로 들어 올린 모습. 아직 동그라미 가닥을 넘지 않는다. 바닥에 옅은 그림자
L5='C198 156 196 140 200 126C202 112 196 104 188 108C178 114 172 118 160 106C152 98 145 91 138 84'
H5=(196,113,.8,0,-95)
def k5():
    s=Strand(PRE+L5+POST)
    a=s.near(197,106,lo=640)
    sh=f'<path d="{s.d(a-44,a+52)}" transform="translate(5 8)" stroke="#7A4208" stroke-opacity=".24" stroke-width="15"/>'
    b=sh+s.draw()+W(s,C3,5)+ball(40,46)+hand('f2',*H5)+s.draw(a-30,a+44,'butt')+hand('f2t',*H5)+TL()+label(40,92,'실뭉치')+label(*LC,'동그라미')
    return svg(b+lead('M252 162L215 147')+label(290,172,'내 쪽으로 들어요'),T[4],[])
def bight(n,mid,H,ar,top,cx,tail_hand=False,extra=''):
    s=Strand(PRE+mid+POST)
    # 꺼낸 고리는 동그라미 오른쪽 가닥 위로 지나간다(#3,#4)
    b_=s.draw()+W(s,C3+[(cx[0][0],cx[0][1],'hi'),(cx[1][0],cx[1][1],'hi')],n)
    # 손가락 위, 엄지 밑으로 지나가는 부분만 한 번 더
    tp=max((e for e in s.tab if 700<e[0]<s.len-150),key=lambda e:e[3])[0];a2=tp-top;b2=tp+top
    b_+=ball(40,46)+hand('f2',*H)+s.draw(a2,b2,'butt')+hand('f2t',*H)
    if tail_hand:b_+=hand('f2',*TH)+s.draw(TS,TS+38,'butt')+hand('f2t',*TH)
    else:b_+=TL()
    return svg(b_+label(40,92,'실뭉치')+extra,T[n-1],ar)
TH=(100,231,.8,1,45);TS=58
M5='C198 158 192 140 200 128C206 118 226 120 240 116C250 113 254 104 249 97C244 92 236 93 228 96C208 104 172 112 138 84'
M6='C198 156 200 144 214 140C226 136 240 140 256 134C272 128 281 120 280 106C279 92 266 88 252 92C226 100 176 112 138 84'
def k6():return bight(6,M6,(281,113,.8,0,-95),['M286 164L320 155'],50,[(238,138),(232,98)],extra=label(*LC,'동그라미')+label(258,166,'고리'))
def k7():return bight(7,M6,(281,113,.8,0,-95),[],50,[(238,138),(232,98)],True,extra=label(*LC,'동그라미')+label(258,166,'고리')+label(158,262,'짧은 실'))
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
K8=(170,132)
OLD8=f'<path d="M158 203C120 180 108 150 112 118C120 50 240 60 238 122C236 160 200 185 158 203Z" stroke="{OUT}" stroke-width="2.5" stroke-dasharray="5 6" opacity=".5"/>'
def k8():
    # 매듭은 줄어들기 전 동그라미(점선) 한가운데에, 오른손은 7번 자리 그대로. 짧은 실만 왼쪽 아래로 당겨진다
    s,y=knot(8,KN(K8,7,'M34 272C80 246 140 228 164 214C178 205 186 192','C108 113 96 62 66 53L40 46'))
    tp=max(s.tab,key=lambda e:e[3]);a2=tp[0]-46;b2=tp[0]+46
    H=(tp[3]+1,tp[4]+7,.8,0,-95)
    y=OLD8+y+ball(40,46)+hand('f2',*H)+s.draw(a2,b2,'butt')+hand('f2t',*H)
    H=(86,239,.8,1,45)
    y+=hand('f2',*H)+s.draw(TS+4,TS+60,'butt')+hand('f2t',*H)
    return svg(y+label(40,92,'실뭉치')+label(252,162,'고리')+label(176,250,'짧은 실')+lead('M116 160L158 146')+label(84,168,'조여진 매듭'),T[7],['M158 190L122 206'])
K9=(170,186)
D9=KN(K9,1,'M262 262C268 232 256 190 224 181C212 178 206 174','C152 224 134 222 112 216C92 210 80 204 66 202L44 200',LOOPUP)
L9=lambda:label(184,44,'고리')+label(114,180,'매듭')+label(44,246,'실뭉치')+label(216,270,'짧은 실')
def k9():
    s,y=knot(9,D9)
    old=f'<path d="M198 170C228 148 270 128 286 136C298 144 296 158 284 164C264 174 230 180 204 184" stroke="{OUT}" stroke-width="2.5" stroke-dasharray="5 6" opacity=".5"/>'
    return svg(old+y+ball(44,200)+label(184,44,'고리')+label(114,180,'매듭')+label(44,246,'실뭉치')+label(298,252,'짧은 실'),T[8],['M300 140C296 104 272 76 228 58','M172 266C190 280 212 282 230 276'])
HND=(165,205,.85,1,-30)
HH=lambda x:(x,101,.9,0,6)   # 바늘 쥔 손
def k10():
    s,y=knot(10,D9);hx=210
    y=hand('f2',*HND)+y+hand('f2',*HH(296))+hook(hx,100)+frontleg(s,76,124)+hand('f2t',*HH(296))
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+L9(),T[9],['M316 56H256'])
def k11():
    s,y=knot(11,D9);hx=140
    y=hand('f2',*HND)+y+hand('f2',*HH(248))+hook(hx,100)+backshade(s,11,130,240)+frontleg(s,76,124)+hand('f2t',*HH(248))
    y+=ball(44,200)+hand('f2t',*HND)
    return svg(y+L9(),T[10],['M316 56H256'])
LOOP12=[(30,26,44,30,52,30),(62,30,66,22,66,13),(66,4,60,-4,52,-4),(44,-4,38,2,30,2)]
H12=(134,200,.85,1,-30)
def k12():
    s,y=knot(12,KN((176,140),1,'M258 226C266 196 258 150 232 138C220 133 214 130','C162 182 150 192 134 198C110 206 82 204 66 202L44 200',LOOP12))
    y=hand('f2',*H12)+y+hand('f2',*HH(248))+hook(140,100)+backshade(s,12,130,240)+frontleg(s,78,123)+hand('f2t',*HH(248))+ball(44,200)+hand('f2t',*H12)
    return svg(y+label(190,56,'고리')+lead('M193 198L185 163')+label(196,210,'매듭')+label(44,160,'실뭉치')+label(226,250,'짧은 실'),T[11],['M138 160L92 168'])
if __name__=='__main__':
    import yarn
    for n in sys.argv[1:]:
        yarn.PFX[0]='k%s'%n
        open('kn%02d.svg'%int(n),'w').write(globals()['k'+n]())
    for k,v in LOG.items():print(k,*v,sep='\n  ')
