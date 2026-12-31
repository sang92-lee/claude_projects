# -*- coding: utf-8 -*-
# mk_e.py : 지금 값(획 글자, 뜨개 자리, 여는 화면 자리)으로 e226n.py 를 다시 쓴다.  값만 여기서 고친다
import os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import doos7
DOO = doos7.enc(doos7.strokes())
# ---- 뜨개 자리(PKIT): 원화 칸(400)에서 잡은 자리를 앱 단위로. gen5.py 의 vkit 과 같은 생김새
CXB, FOOTN, SV = 205, 383.5, .44
kx, ky, kk = 306, 327, .85
ax = lambda X: round((X - CXB) * SV * .75, 2); ay = lambda Y: round(-1.5 + (Y - FOOTN) * SV * .75, 2)
A = (kx - 60 * kk, ky + 14 * kk, kx + 46 * kk, ky - 8 * kk); B = (kx + 62 * kk, ky + 20 * kk, kx - 6 * kk, ky - 17 * kk)
yA = lambda x: A[1] + (x - A[0]) * (A[3] - A[1]) / (A[2] - A[0])
PK = {'A': [ax(A[0]), ay(A[1]), ax(A[2]), ay(A[3])], 'B': [ax(B[0]), ay(B[1]), ax(B[2]), ay(B[3])],
      'q': [ax(kx - 36 * kk), ax(kx + 34 * kk), ax(kx - 42 * kk), ax(kx + 42 * kk)], 'fl': -1.5,
      'lp': [ax(kx - 26 * kk), ax(kx), ax(kx + 26 * kk)], 'z': round(kk * SV * .75, 3), 'u': round(SV * .75, 3), 'hc': '#FDEAC6',
      'h': [[ax(kx - 44 * kk), ay(yA(kx - 44 * kk) - 1)], [ax(kx + 46 * kk), ay(ky + 9 * kk)]]}
def js(o):
    if isinstance(o, dict): return '{' + ','.join("'%s':%s" % (k, js(v)) for k, v in o.items()) + '}'
    if isinstance(o, list): return '[' + ','.join(js(v) for v in o) + ']'
    if isinstance(o, str): return "'%s'" % o
    return ('%g' % o)
PKS = js(PK)
info = json.load(open(os.path.join(HERE, 'w', 'info.json')))
EYE = int(round(info['eye'])); TGH = int(round(info['tgH']))
SPOT = os.environ.get('SPOT', '[150,1110,.33,0]')
HK = "['hello-h7.png','hello-k7.png',306,520,1]"
T = r'''# -*- coding: utf-8 -*-
# 226판(느린이): 일곱째 아이 '느린이'(달팽이, 파일 열쇠 neurin)를 처음부터 있는 아이로 넣는다. 그림과 자리 값만.
# 쓰는 법: python3 e226n.py <프로젝트 폴더>   바꿀 글이 정확히 한 번 있어야 하고, 새 그림은 없어야 한다
# 손대는 곳: src/files 의 새 그림 열 장, src/js/hello.js(아이·자리), src/js/doodle.js(DOOS·PKIT·PICF 이름 목록·PICM),
#            src/js/art.js 의 tgH 한 줄, src/js/sw.js 의 미리 받아 두는 목록.  (같이 있기 자리 수·옛 종류·번역·주민·서버·시험은 안 건드린다)
import sys,os,shutil
R=sys.argv[1].rstrip('/')
HERE=os.path.dirname(os.path.abspath(__file__))
class F:
    def __init__(f,p):f.p=R+'/'+p;f.s=open(f.p,encoding='utf-8').read()
    def r(f,a,b,n=1):
        assert f.s.count(a)==n,(f.p,f.s.count(a),a[:80]);f.s=f.s.replace(a,b)
    def w(f):open(f.p,'w',encoding='utf-8').write(f.s)

# ---- 1. 그림: 원화 여덟 장(f-neurin-*) + 여는 화면 두 장
PICS=['f-neurin-%s.png'%q for q in ('s','kb','b','r','st','l','h','hb')]+['hello-h7.png','hello-k7.png']
for n in PICS:
    assert os.path.exists(HERE+'/'+n),n
    assert not os.path.exists(R+'/src/files/'+n),n
for n in PICS:shutil.copyfile(HERE+'/'+n,R+'/src/files/'+n)

# ---- 2. 여는 화면: 아이 일곱, 작은 자리 여섯
h=F('src/js/hello.js')
h.r("아이 여섯(켤 때마다 한 명이 가운데 크게, 나머지 다섯은 길 따라 작게)","아이 일곱(켤 때마다 한 명이 가운데 크게, 나머지 여섯은 길 따라 작게)")
h.r("['hello-h6.png','hello-k6.png',260,520,1]],","['hello-h6.png','hello-k6.png',260,520,1],\n        @HK@],")
h.r("[412,590,.22,1]]},","[412,590,.22,1],@SPOT@]},")
h.w()

# ---- 3. 아이 표: 손그림 획(그림을 못 받았을 때, 그리고 '얘를 고치기'로 열 때 쓰인다) · 뜨개 자리 · 홈 눈높이와 손
d=F('src/js/doodle.js')
d.r("/* 처음부터 있는 애들: 여섯.","/* 처음부터 있는 애들: 일곱.")
d.r("','자투리']\n];","','자투리'],\n ['@DOO@','느린이']\n];")
d.r("'h':[[-32.67,-16.77],[-26.73,-8.19]]}},\npkM=","'h':[[-32.67,-16.77],[-26.73,-8.19]]},'neurin':@PK@},\npkM=")
d.r("PICF=new Map(['deol','doto','somae','namu','dochi','jatu'].map(","PICF=new Map(['deol','doto','somae','namu','dochi','jatu','neurin'].map(")
d.r("jatu:[-73,'#FFF7E8',.92]},","jatu:[-73,'#FFF7E8',.92],neurin:[@EYE@,'#FDEAC6',.9]},")
d.w()

# ---- 4. 홈 이름표 높이
a=F('src/js/art.js')
a.r("dochi:152,jatu:118}[P.f.slice(2)]","dochi:152,jatu:118,neurin:@TGH@}[P.f.slice(2)]")
a.w()

# ---- 5. 미리 받아 두는 목록
s=F('src/js/sw.js')
s.r("'hello-h6.png?v=1',","'hello-h6.png?v=1','hello-h7.png?v=1',")
s.r("'hello-k6.png?v=1',","'hello-k6.png?v=1','hello-k7.png?v=1',")
s.r("...['deol','doto','somae','namu','dochi','jatu'].flatMap(","...['deol','doto','somae','namu','dochi','jatu','neurin'].flatMap(")
s.w()
print('e226n: 느린이 그림 %d장, hello.js doodle.js art.js sw.js 고침'%len(PICS))
'''
T = T.replace('@DOO@', DOO).replace('@PK@', PKS).replace('@EYE@', str(EYE)).replace('@TGH@', str(TGH)).replace('@SPOT@', SPOT).replace('@HK@', HK)
open(os.path.join(HERE, 'e226n.py'), 'w', encoding='utf-8').write(T)
print(PKS); print(EYE, TGH, SPOT, len(DOO))
