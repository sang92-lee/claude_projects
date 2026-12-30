# 시안 A: 실길 마을 — 다 같이 뜨는 긴 목도리가 마을 길이 된다
from lib import *
BG = '#C9DFA6'
PINK, DPINK, CREAM, BLUE, YEL, LIL, SAGE = '#EE93A6', '#B4506B', '#FFF1DC', '#9CC4E4', '#F5CB6B', '#C8A2DC', '#8DB56A'
random.seed(4)
o = ''
# 풀
pts = []
while len(pts) < 46:
    p = (random.uniform(40, 1020), random.uniform(120, 1500))
    if all(math.hypot(p[0] - q[0], p[1] - q[1]) > 120 for q in pts):
        pts.append(p)
o += tufts(pts, '#B4D08D')
HX, HY, HS = 500, 1345, 1.36
STR = [PINK, CREAM, BLUE, YEL, LIL, CREAM]
road = [(HX, HY - 20), (HX, HY + 42), (HX + 26, HY + 92), (HX + 120, HY + 122), (HX + 250, HY + 100), (HX + 350, HY + 20), (880, 1240), (845, 1120), (770, 1000), (662, 862), (490, 780), (440, 680), (520, 580), (575, 490), (548, 425)]
# 먼 곳부터
o += tree(118, 335, 1.15, SAGE) + tree(935, 285, 1.0, '#9CC58A') + tree(350, 200, .8, PINK) + tree(735, 165, .7, YEL)
o += hut(545, 395, 1.35, LIL)
o += hut(235, 640, 1.95, BLUE) + hut(865, 610, 1.8, PINK)
o += tree(60, 760, 1.0, '#9CC58A') + tree(1010, 800, .95, SAGE)
o += flower(150, 880, '#FFF6EC') + flower(940, 940, '#FFF6EC', .9) + flower(450, 560, PINK, .8) + flower(770, 860, '#FFF6EC', .8) + flower(90, 1130, PINK, .9) + flower(985, 1320, YEL and '#FFF6EC', 1)
# 길 = 긴 목도리 (새 단은 주인공 바늘에 걸려 있다)
rib = ribbon(road, 118 * HS, 52, STR, per=10, n=9, start=5)
o += ball(270, 930, 44, YEL, coco=True)
g2b = (50, 1322)
o += gg(170, 1285, .9, 'egg', '#DCEBFA', 'beret', DPINK, LIL, ball_at=(g2b[0] + 4, g2b[1] - 34))
o += ball(g2b[0], g2b[1], 36, LIL)
g3b = (1030, 985)
o += gg(935, 950, .74, 'bean', '#FFE9B8', 'sprout', SAGE, BLUE, ball_at=(g3b[0] - 4, g3b[1] - 30), flip=True, mood=1)
o += ball(g3b[0], g3b[1], 32, BLUE)
o += gg(370, 655, .36, 'egg', '#FFE3EA', 'sprout', SAGE, knit=False, mood=1)
# 주인공: 몸 → 길(목도리) → 무릎 위 편물 → 바늘·코·손
hb = (282, 1440)
A = dict(shape='gourd', col='#FFFFFF', hk='bobble', hc=PINK, yc=PINK)
o += gg(HX, HY, HS, part='body', **A)
o += rib
mid = fabric('M-60-85L0-119L60-85L59 8H-59Z', -63, 63, -124, 12, 12.6, 11, lambda r: STR[0], lambda x, t: abs(x) * SL * (1 - min(1, t * 1.6)))
mid += '<path d="M-59 6V-85L0-119L60-85V6" fill="none" stroke="#8E3F58" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>'
o += gg(HX, HY, HS, part='front', ball_at=(hb[0] + 6, hb[1] - 52), mid=mid, **A)
o += ball(hb[0], hb[1], 56, PINK)
open('a.svg', 'w').write(svg(o, BG))
