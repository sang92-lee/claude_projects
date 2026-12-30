# 여는 화면 배경(사람 없는 풍경)을 다섯 아이와 같은 손맛으로: python3 scene2.py → bg2.svg, road.json
# 굵고 살짝 삐뚤한 낙서 선(아이들보다 조금 가늘고 연하게), 선에서 어긋난 색칠, 크레파스 결
import math, random, json
import lib, m2
from m2 import smooth, scrib, el, f
m2.M = 1.0
BI = '#4A3B40'            # 배경 먹색: 아이들(#2A2222)보다 연하게
LW = 7                    # 배경 선 굵기: 아이들(약 11.7)보다 가늘게
BG = '#C9DFA6'
PINK, CREAM, BLUE, YEL, LIL, SAGE, GRN = '#EC8FA6', '#FFF1DC', '#9CC4E4', '#F5CB6B', '#C8A2DC', '#A9CF8B', '#8DB56A'
mixc = lambda a, b, u: '#' + ''.join('%02x' % round(int(a[i:i + 2], 16) * (1 - u) + int(b[i:i + 2], 16) * u) for i in (1, 3, 5))
lt = lambda c, u=.45: mixc(c, '#ffffff', u)
dk = lambda c, u=.25: mixc(c, '#3a2030', u)
m2.R = random.Random(11)
J = m2.J
def ml(P, w=LW, col=BI, am=2.2, closed=False):
    if not closed:
        return m2.mline(P, w, col, am, False)
    q = [(x + J(am), y + J(am)) for x, y in P]
    n = len(q)
    q = q + [q[0], (q[1][0] + J(1.5), q[1][1] + J(1.5))] + ([q[2]] if m2.R.random() < .25 else [])
    mid = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    d = 'M%s %s' % (f(mid(q[0], q[1])[0]), f(mid(q[0], q[1])[1]))
    for i in range(1, len(q) - 1):
        m_ = mid(q[i], q[i + 1])
        d += 'Q%s %s %s %s' % (f(q[i][0]), f(q[i][1]), f(m_[0]), f(m_[1]))
    return '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (d, col, w)


OLD = [False]     # True 면 처음 판의 닫는 선(집에만 쓴다)


def sh(P, base, cray, ang=-35, w=LW, sp=13, cw=9, spill=.8):
    return '<path d="%s" fill="%s"/>' % (smooth(P, True), base) + (scrib(P, cray, ang, sp, cw, .9, spill) if cray else '') + (m2.mline(P, w, BI, 2.2, True) if OLD[0] else ml(P, w, closed=True))


def T(x, y, s, body):
    return '<g transform="translate(%s %s) scale(%s)">%s</g>' % (x, y, s, body)


def tree(x, y, s, c):
    C = el(0, -84, 44, 42, n=12)
    b = ml([(0, 0), (2, -46)], 15, BI, 1) + ml([(0, -2), (2, -44)], 7, '#C08A5A', 1)
    b += sh(C, lt(c), c, -30, LW / s ** .5, 11, 8)
    for k in (-18, 0, 18):          # 실뭉치 나무: 감긴 실 결
        b += ml([(-34, -84 + k + 8), (0, -92 + k), (34, -80 + k - 6)], 3.5, dk(c, .22), 1.5)
    return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="#4d5a3a" opacity=".16"/>' % (x + 3, y + 2, 34 * s, 7 * s) + T(x, y, s, b)


def hut(x, y, s, c):
    D = [(-50, 0), (-56, -38), (-40, -76), (0, -94), (40, -76), (56, -38), (50, 0)]
    w = LW / s ** .5
    b = sh(el(2, -106, 17, 16, n=9), CREAM, lt(c, .2), 20, w, 9, 6)
    b += sh(D, lt(c), c, -40, w, 11, 8)
    for vx, vy in ((-26, -52), (2, -62), (28, -50)):
        b += ml([(vx - 7, vy - 5), (vx, vy + 6), (vx + 8, vy - 6)], 4, dk(c, .2), .8)
    Bm = [(-58, -12), (-62, 2), (-56, 16), (0, 19), (56, 16), (62, 2), (58, -12), (0, -15)]
    b += sh(Bm, CREAM, None, w=w)
    for i in range(7):
        xx = -48 + i * 16
        if abs(xx) > 14:
            b += ml([(xx, -8), (xx + J(1.5), 12)], 3.2, dk(c, .1), .6)
    Dr = [(-13, 17), (-14, -12), (-8, -26), (0, -30), (9, -26), (14, -12), (13, 17)]
    b += '<path d="%s" fill="#B9774A"/>' % smooth(Dr, True) + ml(Dr, w * .85) + '<circle cx="7" cy="-4" r="2.6" fill="#F5CB6B"/>'
    Wd = el(-26, -34, 9, 9, n=8) if c != LIL else None
    if Wd:
        keep = m2.R; m2.mline(Wd, w * .7, BI, 2.2, True); m2.R = random.Random(5)      # 창문 테두리만 꼬리 없이 (난수 순서는 그대로)
        b += '<path d="%s" fill="#FFF3B8"/>' % smooth(Wd, True) + ml(Wd, w * .7, closed=True); m2.R = keep
        b += ml([(-26, -43), (-26, -25)], 2.4, BI, .4) + ml([(-35, -34), (-17, -34)], 2.4, BI, .4)
    return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="#4d5a3a" opacity=".16"/>' % (x + 4, y + 20 * s, 66 * s, 9 * s) + T(x, y, s, b)


def flower(x, y, c, s=1):
    b = ''
    for a in range(5):
        b += '<circle cx="%s" cy="%s" r="7.5" fill="%s" stroke="%s" stroke-width="2.6"/>' % (f(math.cos(a * 1.2566 + .3) * 9 + J(1)), f(math.sin(a * 1.2566 + .3) * 9 + J(1)), c, BI)
    return T(x, y, s, b + '<circle r="6" fill="#F5CB6B" stroke="%s" stroke-width="2.4"/>' % BI)


def yball(x, y, r, c):
    C = el(0, 0, r, r * .96, n=10)
    b = sh(C, lt(c, .3), c, -25, 5.5, 8, 6)
    b += ml([(-r * .7, -r * .2), (0, -r * .55), (r * .7, -r * .1)], 3, dk(c, .2), 1) + ml([(-r * .6, r * .35), (0, r * .05), (r * .65, r * .45)], 3, dk(c, .2), 1)
    return T(x, y, 1, b)


o = '<defs><filter id="bw" filterUnits="userSpaceOnUse" x="0" y="0" width="1080" height="2000"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'
# 풀: 연한 V 낙서
rr = random.Random(4); pts = []
while len(pts) < 50:
    p = (rr.uniform(40, 1040), rr.uniform(120, 1560))
    if all(math.hypot(p[0] - q[0], p[1] - q[1]) > 115 for q in pts):
        pts.append(p)
o += '<path d="%s" fill="none" stroke="#B2CE8B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>' % ''.join('M%s %sl%s %sl%s %s' % (f(x), f(y), f(8 + rr.uniform(-2, 2)), f(11 + rr.uniform(-2, 2)), f(9 + rr.uniform(-2, 2)), f(-12 + rr.uniform(-2, 2))) for x, y in pts)
g = ''
OLD[0] = True; m2.R = random.Random(11)
tree(118, 335, 1.15, GRN) + tree(935, 285, 1.0, SAGE) + tree(350, 200, .8, PINK) + tree(735, 165, .7, YEL)    # 버림: 집이 처음 판과 같은 난수를 받게
huts = hut(545, 372, 1.35, LIL) + hut(235, 612, 1.95, BLUE) + hut(865, 584, 1.8, PINK)
OLD[0] = False; m2.R = random.Random(21)
g += tree(118, 335, 1.15, GRN) + tree(935, 285, 1.0, SAGE) + tree(350, 200, .8, PINK) + tree(735, 165, .7, YEL)
g += huts
g += tree(62, 770, 1.0, SAGE) + tree(1022, 760, .9, GRN)
for x, y, c, s in ((1040, 1010, CREAM, .9), (700, 660, CREAM, .8), (70, 1040, CREAM, .9), (930, 1570, PINK, .9), (1040, 1200, CREAM, .8), (60, 1330, PINK, .8),
                   (120, 930, CREAM, .8), (640, 1100, PINK, .7), (1000, 640, PINK, .75), (380, 1250, CREAM, .75)):
    g += flower(x, y, c, s)
# 실뭉치 무더기 (왼쪽 아래 풀밭)
g += '<ellipse cx="128" cy="1532" rx="62" ry="9" fill="#4d5a3a" opacity=".16"/>' + yball(102, 1506, 27, PINK) + yball(154, 1510, 23, BLUE) + yball(128, 1474, 21, CREAM)
o += '<g filter="url(#bw)">' + g + '</g>'

# ── 목도리 길: 주인공 발치에서 보라 집까지. 첫 분홍 칸은 주인공 그림 쪽(이음 조각)이 그린다 ──
HX, HY = 520, 1400
road = [(HX, HY - 4), (HX + 2, HY + 34), (HX + 34, HY + 74), (HX + 110, HY + 92), (735, 1490), (840, 1470), (915, 1400), (935, 1290), (900, 1170), (800, 1040), (650, 960), (480, 925),
        (330, 880), (250, 800), (285, 715), (400, 665), (520, 615), (580, 540), (575, 470), (550, 420)]
L = lib.cr(road, 40)
acc = [0]
for i in range(1, len(L)):
    acc.append(acc[-1] + math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]))
tot = acc[-1]


def at(u):
    u = max(0, min(tot, u)); lo, hi = 0, len(acc) - 1
    while hi - lo > 1:
        m = (lo + hi) // 2
        if acc[m] <= u:
            lo = m
        else:
            hi = m
    t = (u - acc[lo]) / max(1e-6, acc[hi] - acc[lo])
    return (L[lo][0] + (L[hi][0] - L[lo][0]) * t, L[lo][1] + (L[hi][1] - L[lo][1]) * t)


rows, u = [], 0
while u < tot:
    w = 112 + (50 - 112) * (u / tot) ** .8
    a, b = at(u - 8), at(u + 8)
    tl = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
    t = ((b[0] - a[0]) / tl, (b[1] - a[1]) / tl)
    rows.append((at(u), t, (-t[1], t[0]), w, u))
    u += 8
STR = [PINK, CREAM, BLUE, YEL, LIL, CREAM]
blocks, i0, k = [], 0, 0
for i, r in enumerate(rows):
    if r[4] - rows[i0][4] >= rows[i0][3] * 1.0 or i == len(rows) - 1:
        blocks.append((i0, i, STR[k % 6])); i0 = i; k += 1
HAND = blocks[0][1]      # 이 줄에서 주인공 그림의 편물이 길로 넘어온다
json.dump({'row': [list(rows[HAND][0]), list(rows[HAND][1]), list(rows[HAND][2]), rows[HAND][3]], 'lw': LW, 'ink': BI}, open('road.json', 'w'))
R2 = random.Random(8)
jit = lambda i: 0 if i < HAND + 5 else R2.uniform(-1.6, 1.6)
lp = [(p[0] - n[0] * (w / 2 + jit(i)), p[1] - n[1] * (w / 2 + jit(i))) for i, (p, t, n, w, u) in enumerate(rows)]
rp = [(p[0] + n[0] * (w / 2 + jit(i)), p[1] + n[1] * (w / 2 + jit(i))) for i, (p, t, n, w, u) in enumerate(rows)]
s0 = HAND - 2            # 이음 조각 밑에 깔리는 분홍 두 줄
rd = ''
pl = lambda q: 'L'.join('%s %s' % (f(x), f(y)) for x, y in q)
rd += '<path d="M%sL%sZ" fill="#4d5a3a" opacity=".16" transform="translate(6 9)"/>' % (pl(lp[s0:]), pl(rp[s0:][::-1]))
cid = 0
for (a, b, c) in blocks:
    a2 = max(a, s0)
    if b <= a2:
        continue
    cid += 1
    d = 'M%sL%sZ' % (pl(lp[a2:b + 1]), pl(rp[a2:b + 1][::-1]))
    rd += '<path d="%s" fill="%s" stroke="%s" stroke-width="1"/>' % (d, c, c)
    xs = [q[0] for q in lp[a2:b + 1] + rp[a2:b + 1]]; ys = [q[1] for q in lp[a2:b + 1] + rp[a2:b + 1]]
    rd += '<clipPath id="rc%d"><path d="%s"/></clipPath><g clip-path="url(#rc%d)">' % (cid, d, cid)
    x = min(xs) - (max(ys) - min(ys)) * 1.7 - 10
    while x < max(xs) + 10:          # 크레파스 결
        rd += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="4.5" stroke-linecap="round" opacity=".5"/>' % (f(x + R2.uniform(-3, 3)), f(max(ys) + 8), f(x + (max(ys) - min(ys) + 16) * 1.7), f(min(ys) - 8), lt(c, .4) if c != CREAM else '#F3DDBE')
        x += 11 + R2.uniform(0, 5)
    rd += '</g>'
    if a >= s0:                      # 코 무늬 V: 크게 세 개씩
        for uu in ((.3, .72) if b - a > 9 else (.5,)):
            i = a + round((b - a) * uu); A, B = lp[i], rp[i]
            ang = math.degrees(math.atan2(B[1] - A[1], B[0] - A[0])); wv = rows[i][3]
            for v in (.22, .5, .78):
                cx, cy = A[0] + (B[0] - A[0]) * v, A[1] + (B[1] - A[1]) * v
                sz = wv / 112
                rd += '<path d="M%s %sL0 %sL%s %s" transform="translate(%s %s) rotate(%s)" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (f(-6 * sz), f(-5 * sz), f(5 * sz), f(7 * sz), f(-6 * sz), f(cx), f(cy), f(ang + 180), dk(c, .22) if c != CREAM else '#DDBE96', f(max(2.4, 3.8 * sz)))
        if a > s0:                   # 색이 바뀌는 단
            rd += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>' % (f(lp[a][0]), f(lp[a][1]), f(rp[a][0]), f(rp[a][1]), BI)
for e in (lp, rp):
    rd += '<path d="M%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (pl(e[s0:]), BI, LW)
# 시작코 쪽 끝: 술
p, t, n, w, u = rows[-1]
for k in range(5):
    q = [lp[-1][j] + (rp[-1][j] - lp[-1][j]) * ((k + .5) / 5) for j in (0, 1)]
    rd += '<path d="M%s %sl%s %s" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (f(q[0]), f(q[1]), f(t[0] * 18 + (k - 2) * 2), f(t[1] * 18), BI)
rd += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (f(lp[-1][0]), f(lp[-1][1]), f(rp[-1][0]), f(rp[-1][1]), BI, LW * .8)
o += rd
open('bg2.svg', 'w').write(lib.svg(o, BG))
print('HAND', HAND, rows[HAND][:4])
