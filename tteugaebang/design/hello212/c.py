# 시안 C: 실 한 가닥 동그라미 — 주인공 바늘에서 나온 실이 마을을 한 바퀴 감싸고 실뭉치로
from lib import *
BG = '#FFF6EC'
PINK, DPINK, CREAM, BLUE, YEL, LIL, SAGE, GRN = '#EE93A6', '#B4506B', '#FFF1DC', '#9CC4E4', '#F5CB6B', '#C8A2DC', '#A9CF8B', '#8DB56A'
CX, CY, R = 540, 690, 462
o = ''
i = uid()
o += '<clipPath id="%s"><circle cx="%d" cy="%d" r="%d"/></clipPath><g clip-path="url(#%s)">' % (i, CX, CY, R, i)
o += '<rect x="0" y="0" width="1080" height="1300" fill="#DDF0EA"/>'
for x, y, r in ((250, 420, 46), (322, 440, 34), (800, 350, 44), (730, 368, 30)):
    o += '<path d="%s" fill="#FFFFFF" opacity=".9"/>' % scallop(x, y, r, 9, .2)
o += '<path d="M0 760Q260 600 560 720T1080 690V1300H0Z" fill="#B5D68E"/>'
o += tree(170, 730, .8, GRN) + tree(905, 715, .85, GRN) + tree(450, 655, .6, PINK) + tree(660, 668, .55, YEL)
o += hut(545, 720, 1.0, LIL)
o += '<path d="M0 860Q540 740 1080 860V1300H0Z" fill="#C9DFA6"/>'
o += hut(275, 880, 1.55, BLUE) + hut(815, 872, 1.45, PINK)
o += tree(118, 905, .95, SAGE) + tree(965, 900, .9, SAGE)
o += tufts([(430, 850), (640, 880), (520, 960), (180, 1000), (900, 1010), (700, 1000), (380, 1040)], '#B4D08D')
o += flower(470, 905, '#FFF6EC', .9) + flower(650, 930, PINK, .8) + flower(590, 850, '#FFF6EC', .7)
o += '</g>'
# 실 동그라미: 주인공 바늘에서 시작해 세 바퀴 가까이 감고 실뭉치로 간다
HX, HY, HS = 540, 1150, 1.4
a0, a1 = 109, 122 - 1080
pts = []
for k in range(0, 391):
    a = a0 + (a1 - a0) * k / 390
    r = R + 3 + 40 * k / 390 + 2.5 * math.sin(k * .17)
    pts.append((CX + r * math.cos(math.radians(a)), CY + r * math.sin(math.radians(a))))
bl = (322, 1272)
d = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in pts) + 'Q%s %s %s %s' % (f(pts[-1][0] + 50), f(pts[-1][1] + 34), f(bl[0] + 14), f(bl[1] - 50))
o += '<circle cx="%d" cy="%d" r="%d" fill="none" stroke="#fff" stroke-width="14"/>' % (CX, CY, R + 4)
o += strand(d, DPINK, 6.6 * HS)
# 곁에 앉은 친구들
g2b, g3b = (128, 1196), (0, 0)
o += gg(300, 1050, .98, 'egg', '#DCEBFA', 'beret', LIL, BLUE, ball_at=(g2b[0] + 4, g2b[1] - 40))
o += gg(782, 1045, .95, 'bean', '#FFE9B8', 'sprout', GRN, PINK, ball_at=(940, 1120), flip=True, mood=1)
o += ball(950, 1150, 36, PINK)
o += ball(g2b[0], g2b[1], 42, BLUE)
o += ball(bl[0], bl[1], 66, DPINK)
o += gg(HX, HY, HS, 'gourd', '#FFFFFF', 'bobble', PINK, DPINK, ball_at=(pts[0][0], pts[0][1], -50, -22))
o += ball(800, 1288, 48, YEL, coco=True)
open('c.svg', 'w').write(svg(o, BG))
