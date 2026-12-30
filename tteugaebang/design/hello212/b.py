# 시안 B: 편물 언덕 — 언덕 자체가 뜨다 만 편물, 꼭대기에서 주인공이 뜨고 코코가 실뭉치
from lib import *
SKY, GR = '#DFF0EA', '#C9DFA6'
PINK, DPINK, CREAM, BLUE, YEL, LIL, SAGE, GRN = '#EE93A6', '#B4506B', '#FFF6EC', '#9CC4E4', '#F5CB6B', '#C8A2DC', '#A9CF8B', '#8DB56A'
o = ''
# 양털 구름
for x, y, r in ((150, 700, 54), (235, 722, 40), (930, 620, 50), (850, 640, 36), (60, 1010, 40), (1030, 960, 44)):
    o += '<path d="%s" fill="#FFFFFF" opacity=".85"/>' % scallop(x, y, r, 9, .2)
# 땅
o += '<path d="M0 1730Q540 1680 1080 1730V2000H0Z" fill="%s"/>' % GR
o += tufts([(60, 1790), (330, 1960), (520, 1900), (700, 1955), (1010, 1800), (90, 1950), (985, 1965)], '#B4D08D')
# 언덕 = 편물
HILL = 'M64 1806C64 1380 300 1046 540 1046C780 1046 1016 1380 1016 1806Q540 1862 64 1806Z'
o += '<path d="%s" fill="#4d5a3a" opacity=".18" transform="translate(0 16)"/>' % HILL
ST = [YEL, YEL, CREAM, SAGE, GRN, SAGE, PINK, CREAM, SAGE, GRN, SAGE, BLUE, CREAM, SAGE, GRN]
o += fabric(HILL, 50, 1030, 1040, 1870, 31, 27, lambda r: ST[min(len(ST) - 1, max(0, r) // 2)], lambda x, t: .00072 * (x - 540) ** 2, '#5E7F45', 7)
# 언덕에 앉은 친구들
g2b, g3b = (120, 1700), (962, 1712)
o += gg(285, 1560, .8, 'egg', '#DCEBFA', 'beret', DPINK, LIL, ball_at=(g2b[0] + 4, g2b[1] - 34))
o += ball(g2b[0], g2b[1], 36, LIL)
o += gg(800, 1575, .78, 'bean', '#FFE3EA', 'sprout', GRN, BLUE, ball_at=(g3b[0] - 4, g3b[1] - 30), flip=True, mood=1)
o += ball(g3b[0], g3b[1], 34, BLUE)
# 아래 마을
o += tree(60, 1880, .9, GRN) + hut(215, 1930, 1.45, BLUE) + tree(400, 1925, .7, PINK)
o += hut(880, 1935, 1.4, PINK) + tree(1030, 1900, .85, GRN) + tree(690, 1930, .7, YEL)
o += gg(545, 1950, .4, 'egg', '#FFE9B8', 'muff', LIL, knit=False, mood=1)
# 주인공: 바늘에 걸린 편물이 아래로 퍼져 언덕이 된다
HX, HY, HS = 540, 1088, 1.3
A = dict(shape='gourd', col='#FFFFFF', hk='bobble', hc=PINK, yc=YEL)
co = (262, 1196)
mid = fabric('M-60-85L0-119L60-85L168 40H-168Z', -170, 170, -124, 44, 12.6 * 31 / (12.6 * HS) * 1.0, 27 / HS, lambda r: YEL, lambda x, t: abs(x) * SL * (1 - min(1, t * 1.5)) * (1 if abs(x) < 62 else 62 / abs(x)))
mid += '<path d="M-166 38L-60-85L0-119L60-85L166 38" fill="none" stroke="#9C7426" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>'
o += gg(HX, HY, HS, ball_at=(co[0] + 6, co[1] - 96), mid=mid, sh=False, **A)
o += ball(co[0], co[1], 60, YEL, coco=True)
open('b.svg', 'w').write(svg(o, SKY))
