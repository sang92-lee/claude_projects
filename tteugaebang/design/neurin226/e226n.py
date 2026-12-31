# -*- coding: utf-8 -*-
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
h.r("['hello-h6.png','hello-k6.png',260,520,1]],","['hello-h6.png','hello-k6.png',260,520,1],\n        ['hello-h7.png','hello-k7.png',306,520,1]],")
h.r("[412,590,.22,1]]},","[412,590,.22,1],[150,1110,.33,0]]},")
h.w()

# ---- 3. 아이 표: 손그림 획(그림을 못 받았을 때, 그리고 '얘를 고치기'로 열 때 쓰인다) · 뜨개 자리 · 홈 눈높이와 손
d=F('src/js/doodle.js')
d.r("/* 처음부터 있는 애들: 여섯.","/* 처음부터 있는 애들: 일곱.")
d.r("','자투리']\n];","','자투리'],\n ['d:b95496e3u5j36542g4z1r55165j0r660n6u0r7j13851n8k258s1s9017940u9a189j209n389m4o9n649l6t9a748k777k726q6p65645t5f5p4r5y.f732g4z1r55165j0r660n6u0r7j13851n8k2c8r328m3q88457l4b6y47693u5j3654.p82135v1s632i6i38754080.p821m5e2b5l2z5z3n6k4b7d.p822i56325g3k5r3z654c6k.p821s6b1a6q107c17801v8c2o8d38803g7j.p822f6s1v6v1j7c1p7w2b832s7r2q782c72207b247n2f7l.p05496e4c6z457n3q88328m2c8s258t.p062f5c2a4p2f442u3t3d3s3n453i4k354m314c.p722f5c2a4p2f442u3t3d3s3n453i4k354m314c.p06505x4w5e4o4x.p92505x4w5e4o4x.f034w4o4u4v4o4y4g4x4c4r4c4k4g4f4o4d4u4h.f734t4o4r4t4m4v4h4t4f4o4h4j4m4h4r4j.p06655u6a5d6k4y.p92655u6a5d6k4y.f036y4p6w4w6p506i4y6e4t6e4m6i4g6p4f6w4i.f736v4p6t4u6o4w6j4u6h4p6j4k6o4i6t4k.p045c7d.p046c7b.p035l7n5p7t5u7p5z7t637n.f23567t537x4w7z4p7x4m7t4p7o4w7n537o.f23727q6z7u6s7w6l7u6i7q6l7m6s7k6z7m','느린이']\n];")
d.r("'h':[[-32.67,-16.77],[-26.73,-8.19]]}},\npkM=","'h':[[-32.67,-16.77],[-26.73,-8.19]]},'neurin':{'A':[16.5,-16.22,46.23,-22.39],'B':[50.72,-14.54,31.65,-24.91],'q':[23.23,42.87,21.55,45.11],'fl':-1.5,'lp':[26.04,33.33,40.62],'z':0.28,'u':0.33,'hc':'#FDEAC6','h':[[20.99,-17.48],[46.23,-17.62]]}},\npkM=")
d.r("PICF=new Map(['deol','doto','somae','namu','dochi','jatu'].map(","PICF=new Map(['deol','doto','somae','namu','dochi','jatu','neurin'].map(")
d.r("jatu:[-73,'#FFF7E8',.92]},","jatu:[-73,'#FFF7E8',.92],neurin:[-67,'#FDEAC6',.9]},")
d.w()

# ---- 4. 홈 이름표 높이
a=F('src/js/art.js')
a.r("dochi:152,jatu:118}[P.f.slice(2)]","dochi:152,jatu:118,neurin:133}[P.f.slice(2)]")
a.w()

# ---- 5. 미리 받아 두는 목록
s=F('src/js/sw.js')
s.r("'hello-h6.png?v=1',","'hello-h6.png?v=1','hello-h7.png?v=1',")
s.r("'hello-k6.png?v=1',","'hello-k6.png?v=1','hello-k7.png?v=1',")
s.r("...['deol','doto','somae','namu','dochi','jatu'].flatMap(","...['deol','doto','somae','namu','dochi','jatu','neurin'].flatMap(")
s.w()
print('e226n: 느린이 그림 %d장, hello.js doodle.js art.js sw.js 고침'%len(PICS))
