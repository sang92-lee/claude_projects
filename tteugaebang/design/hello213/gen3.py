# -*- coding: utf-8 -*-
# 여는 화면 자리용 다섯 아이: 520x560, 발 y=520, 가운데 x=260. 아이마다 제 방식으로 뜨는 중.
import os, re, math
OUT = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(OUT, 'gen2.py')).read().rsplit("\nif __name__ == '__main__':", 1)[0])
OUT = os.path.dirname(os.path.abspath(__file__))
BG = os.path.join(os.path.dirname(OUT), 'art212h', 'hello-bg.jpg')
PINK, PINKD = '#EC8FA6', '#C9547A'
TARGET = 15.0      # ink width in canvas px
HALF = 72          # half width of the scarf start, canvas px

def fab(p, tl, tr, fcx, foot, hw, col, cold, pf=.3, seed=6, stripe=None):
    """knitted piece hanging from the needle down to the floor; the last rows turn pink and the
    bottom edge is left open so it runs on into the scarf road."""
    h = foot - (tl[1] + tr[1]) / 2.0
    ml = ((tl[0] + fcx - hw) / 2 - 3, (tl[1] + foot) / 2); mr = ((tr[0] + fcx + hw) / 2 + 3, (tr[1] + foot) / 2)
    poly = [tl, tr, mr, (fcx + hw, foot), (fcx - hw, foot), ml]
    o = scrib(p, sm(poly, True), col, ang=-30, s=12, seed=seed, dx=4, dy=-3, base=1)
    yp = foot - h * pf
    f = lambda y, side: (tl[0] if side < 0 else tr[0]) + ((fcx + side * hw) - (tl[0] if side < 0 else tr[0])) * (y - (tl[1] if side < 0 else tr[1])) / (foot - (tl[1] if side < 0 else tr[1]))
    if stripe:
        ys = yp - h * .22
        o += line('M%.0f,%.0f q%.0f,6 %.0f,-2' % (f(ys, -1) + 6, ys, (f(ys, 1) - f(ys, -1)) / 2, f(ys, 1) - f(ys, -1) - 12), h * .13, stripe)
    o += scrib(p, 'M%.0f,%.0f L%.0f,%.0f L%.0f,%.0f L%.0f,%.0fZ' % (f(yp, -1) - 2, yp, f(yp, 1) + 2, yp - 2, fcx + hw, foot, fcx - hw, foot), PINK, ang=-30, s=12, seed=seed + 1, dx=2, dy=0, base=1)
    o += line(sm([tl, ml, (fcx - hw, foot)]), 9) + line(sm([tr, mr, (fcx + hw, foot)]), 9)
    o += line('M%.0f,%.0f q%.0f,6 %.0f,-2' % (f(yp, -1) + 3, yp, (f(yp, 1) - f(yp, -1)) / 2, f(yp, 1) - f(yp, -1) - 6), 4.5, PINKD)
    y = foot - 13
    while y > max(tl[1], tr[1]) + 26:
        for u in (-.55, 0, .55):
            c = (f(y, -1) + f(y, 1)) / 2; w2 = (f(y, 1) - f(y, -1)) / 2
            o += vst(c + u * w2, y, PINKD if y > yp + 6 else cold, .8, 4.5)
        y -= 22
    return o

def knit(p, cx, cy, k, col, cold, fcx, foot, hw, knobs=('#E4575F', '#7DB9EA'), handcol=None, yarn_d=None, pf=.3, stripe=None, tilt=0):
    """two needles lying flat below the face: A holds three big stitches, B's tip is in the first one."""
    A = (cx - 108 * k, cy + 22 * k + tilt, cx + 76 * k, cy - 12 * k)
    B = (cx + 110 * k, cy + 28 * k - tilt, cx + 2 * k, cy - 27 * k)
    yA = lambda x: A[1] + (x - A[0]) * (A[3] - A[1]) / (A[2] - A[0])
    o = ''
    if yarn_d:
        o += yarn(yarn_d, col, 5.5)
    o += fab(p, (cx - 56 * k, yA(cx - 56 * k) + 6), (cx + 54 * k, yA(cx + 54 * k) + 6), fcx, foot, hw, col, cold, pf, stripe=stripe)
    o += needle(B[0], B[1], B[2], B[3], knobs[1], 12 * k, 9 * k)
    o += needle(A[0], A[1], A[2], A[3], knobs[0], 12 * k, 9 * k)
    ux, uy = A[2] - A[0], A[3] - A[1]; L = math.hypot(ux, uy); ux /= L; uy /= L; nx, ny = -uy, ux
    for xo in (-39, 0, 39):
        x = cx + xo * k; y = yA(x)
        hw2 = 8.5 * k
        a = (x - ux * hw2 + nx * 20 * k, y - uy * hw2 + ny * 20 * k); b = (x + ux * hw2 + nx * 20 * k, y + uy * hw2 + ny * 20 * k)
        c1 = (x - ux * hw2 * 1.35 - nx * 21 * k, y - uy * hw2 * 1.35 - ny * 21 * k); c2 = (x + ux * hw2 * 1.35 - nx * 21 * k, y + uy * hw2 * 1.35 - ny * 21 * k)
        d = 'M%.1f,%.1f C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (a + c1 + c2 + b)
        o += line(d, 8 * k + 8.5) + line(d, 8 * k, col)
    if handcol:
        o += hand(cx - 84 * k, yA(cx - 84 * k) - 1, handcol, -1, 12 * k) + hand(cx + 90 * k, cy + 18 * k, handcol, 1, 12 * k)
    return o

def yball(p, x, y, col, r=22):
    return (scrib(p, 'M%s,%s m-%s,0 a%s,%s 0 1,0 %s,0 a%s,%s 0 1,0 -%s,0' % (x, y, r, r, r - 1, 2 * r, r, r - 1, 2 * r), col, ang=20, s=11, seed=5, dx=3, dy=-2, base=1)
            + line('M%s,%s c2,-27 42,-29 45,2 c2,27 -42,31 -45,-2 M%s,%s q19,8 36,-2 M%s,%s q21,-16 40,-2' % (x - r, y - 3, x - r + 5, y - 12, x - r + 3, y + 9), 5.5))

# ------------------------------------------------------------------ A 덜뜬이: 제 머리의 코를 제 손으로 뜬다
def A_o(p='A'):
    G, GD = '#9FD06E', '#5C9A45'
    body = [(118, 150), (104, 220), (98, 300), (102, 372), (308, 372), (312, 300), (304, 220), (292, 128)]
    o = yball(p, 328, 351, G)
    o += yarn('M290,116 C332,108 358,180 336,238 S350,300 334,330', G)
    o += scrib(p, sm(body, True), G, seed=2)
    hem = 'M99,322 Q200,334 312,318 L309,372 L102,372Z'
    o += scrib(p, hem, PINK, ang=-30, s=12, seed=3, dx=2, dy=0, base=1)
    o += line('M101,322 Q200,334 310,318', 5, PINKD)
    for x in (128, 168, 208, 248, 286):
        o += vst(x, 352, PINKD, .85, 5)
    o += line(sm(body[0:4]), 10) + line(sm(body[4:8]), 10)
    o += line('M102,373 L158,375 M254,375 L308,373', 10)
    for (x, y) in [(132, 296), (282, 292), (150, 178), (250, 168)]:
        o += vst(x, y, GD)
    o += needle(336, 262, 272, 100, '#7DB9EA', 13, 9)          # working needle in its raised hand
    o += needle(72, 152, 338, 106)                              # the needle it is still hanging on
    o += loops_on(72, 152, 338, 106, .24, .78, 5, G, h=21, w=14)
    o += face(205, 232, 46, 'blank', 1.3, tilt=3)
    o += hand(100, 296, G, -1, 13) + hand(322, 218, G, 1, 13)
    return o

# ------------------------------------------------------------------ B 모자집 도토리: 모자 실을 풀어 졸면서 뜬다
def B_o(p='B'):
    NUT, CAP, BR = '#F6DE9E', '#F08DA3', '#FFF0D6'
    nut = [(132, 236), (116, 300), (118, 390), (150, 452), (200, 476), (250, 452), (282, 390), (284, 300), (268, 236)]
    cap = [(98, 240), (92, 178), (118, 112), (188, 76), (262, 98), (302, 162), (308, 236)]
    brim = [(84, 222), (200, 210), (318, 212), (322, 250), (200, 254), (88, 262)]
    o = scrib(p, sm(nut, True), NUT, ang=-50, seed=4)
    o += line(sm(nut[1:8]), 10)
    o += face(200, 292, 36, 'sleepy', 1.15, mouth_dy=-8, blush_dx=2)
    o += scrib(p, sm(cap, True), CAP, ang=-28, seed=5)
    o += loose(cap, 10, over=(0, 0))
    o += '<path d="M176,214 l1,-46 q22,-28 44,-2 l2,48z" fill="#A9683D" stroke="%s" stroke-width="7" stroke-linejoin="round"/>' % INK
    o += dot(210, 190, 4.5, '#FFD98A', 1)
    o += '<path d="M240,140 q16,-18 32,2 l1,24 l-32,2z" fill="#FFE9A8" stroke="%s" stroke-width="6" stroke-linejoin="round"/>' % INK
    o += line('M256,132 l1,34 M241,152 l31,-2', 4)
    o += scrib(p, sm(brim, True), BR, ang=80, s=12, seed=6, base=.9)
    o += loose(brim, 10, over=(6, -4))
    for x in range(108, 312, 26):
        o += line('M%s,%s l%s,30' % (x, 223 - (x - 108) * .03, 2 if x % 4 else -2), 5.5)
    o += scrib(p, 'M186,58 m-33,0 a33,31 0 1,0 66,0 a33,31 0 1,0 -66,0', '#FFF6E3', ang=10, s=11, seed=7, base=.95)
    o += line('M156,66 c-10,-30 30,-52 52,-30 c22,18 6,56 -22,54 c-14,0 -26,-10 -30,-24 M170,40 l8,12 M196,30 l-2,13 M212,56 l-12,4 M176,76 l8,-10', 7)
    # hat yarn comes undone at the brim and runs down to the needles
    o += knit(p, 200, 374, 1.22, PINK, PINKD, 200, 478, 54, knobs=('#FFD35C', '#7DB9EA'), handcol=NUT,
              yarn_d='M318,240 C366,262 332,340 250,357', pf=.3, stripe='#FFF0D6', tilt=5)
    return o

# ------------------------------------------------------------------ C 소매: 질질 끌리는 소매 끝 실을 풀어 뜬다
def C_o(p='C'):
    WOOD, TOP, SW, SWD, CUFF = '#DDB583', '#FBE8C2', '#7DB9EA', '#4C86BD', '#FFF0D6'
    head = [(138, 92), (132, 150), (124, 206), (276, 206), (270, 150), (262, 90)]
    bell = [(142, 212), (122, 280), (112, 346), (200, 358), (290, 346), (280, 280), (260, 210)]
    o = line('M246,84 q6,-26 26,-40', 8)
    o += scrib(p, 'M270,46 q30,-34 54,-8 q-22,26 -54,8z', '#8FCB6B', ang=30, s=10, seed=3, dx=2, dy=-2)
    o += line('M270,46 q30,-34 54,-8 q-22,26 -52,10 M278,42 q20,-8 38,-6', 6.5)
    o += scrib(p, sm(head, True), WOOD, ang=88, s=13, seed=8)
    o += line(sm([(140, 96), (132, 150), (126, 204)]), 10) + line(sm([(260, 94), (270, 150), (275, 204)]), 10)
    o += '<ellipse cx="200" cy="90" rx="63" ry="22" fill="%s" stroke="%s" stroke-width="9" transform="rotate(-3 200 90)"/>' % (TOP, INK)
    o += line('M200,91 c10,-5 16,4 6,7 c-16,4 -30,-6 -14,-13 c18,-7 42,2 36,10', 5)
    o += face(201, 148, 37, 'flat', 1.2, tilt=1, mouth_dy=-7, blush_dx=-4)
    o += scrib(p, sm(bell, True), SW, ang=-40, seed=11)
    o += line(sm(bell[0:3] + [(200, 358)] + bell[4:7]), 10)
    # sleeves: down to the hidden hands, then on and on along the floor
    Ls = 'M150,236 C102,238 96,262 122,280 C106,304 100,338 78,348 S52,352 46,338'
    Rs = 'M252,234 C300,230 308,254 282,274 C296,300 300,338 322,348 S348,352 354,338'
    for d in (Ls, Rs):
        o += line(d, 46) + line(d, 30, SW)
    o += line('M56,326 l-14,22 M68,332 l-12,20', 5) + line('M344,326 l14,22 M332,332 l12,20', 5)
    o += line('M130,206 q70,14 142,-2', 34) + line('M130,206 q70,14 142,-2', 20, CUFF)
    for x in range(140, 270, 22):
        o += line('M%s,199 l1,16' % x, 4.5)
    o += knit(p, 202, 280, 1.05, SW, SWD, 200, 372, 52, knobs=('#E4575F', '#FFD35C'), handcol=None,
              yarn_d='M356,332 C376,290 320,252 250,266', stripe=CUFF)
    return o

# ------------------------------------------------------------------ D 실나무: 머리 실뭉치에서 풀린 실로 뜬다
def D_o(p='D'):
    TR, GR, GD = '#A9744E', '#79C46E', '#3F8F4C'
    crown = [(200, 38), (128, 62), (96, 130), (118, 204), (196, 236), (276, 210), (306, 134), (274, 62)]
    trunk = [(144, 222), (138, 330), (114, 442), (200, 434), (286, 442), (262, 330), (256, 222)]
    c = needle(116, 28, 176, 130, '#E4575F', 13, 9) + needle(292, 34, 228, 128, '#7DB9EA', 13, 9)
    c2 = scrib(p, sm(crown, True), GR, ang=-30, s=14, seed=13, base=1)
    c2 += loose(crown, 10, over=(10, 6), start=3)
    c2 += line('M112,104 q60,-70 150,-52 M104,140 q70,-86 190,-58 M106,176 q80,-96 196,-64 M128,208 q80,-80 172,-56', 5.5, GD)
    c2 += line('M236,226 q40,-60 56,-120 M262,214 q26,-40 36,-76', 5.5, GD)
    G = lambda x: '<g transform="translate(200,240) scale(.8) translate(-200,-236)">%s</g>' % widen(x, 1.25)
    o = G(c)
    o += scrib(p, sm(trunk, True), TR, ang=86, s=13, seed=12)
    o += line(sm(trunk[0:3]), 10) + line(sm(trunk[4:7]), 10) + line('M116,442 q24,-8 40,-6 M246,436 q22,-4 40,6', 10)
    o += face(201, 284, 38, 'dot', 1.4, mouth_dy=-9, blush_dx=-10)
    o += G(c2)
    o += knit(p, 200, 362, 1.16, GR, GD, 200, 446, 52, knobs=('#FFD35C', '#E4575F'), handcol=TR,
              yarn_d='M266,206 C322,238 318,322 254,345', pf=.3)
    return o

# ------------------------------------------------------------------ E 바늘도치: 1차의 통통한 옆모습 그대로, 엉덩이로 앉아 앞발로 뜬다
def E_o(p='E'):
    body = [(170, 298), (204, 266), (240, 222), (296, 196), (354, 204), (394, 246), (402, 306), (378, 346), (294, 356), (218, 348), (184, 326)]
    back = [(240, 222), (296, 196), (354, 204), (394, 246), (402, 306), (378, 346), (340, 352), (318, 304), (282, 268), (252, 250)]
    PX, PY, ANG = 380, 350, 8
    def R(x, y):
        a = math.radians(ANG); dx, dy = x - PX, y - PY
        return (PX + dx * math.cos(a) - dy * math.sin(a), PY + dx * math.sin(a) + dy * math.cos(a))
    o = ''
    nd = [((290, 198), (306, 120), '#E4575F'), ((330, 198), (348, 106), '#FFD35C'), ((366, 214), (390, 122), '#7DB9EA'), ((392, 246), (416, 172), '#8FCB6B')]
    for (b, t, kc) in nd:
        bb = R(*b)
        o += needle(t[0], t[1], bb[0], bb[1], kc, 11, 8)
    o += line('M358,350 l-3,30', 22) + '<ellipse cx="342" cy="385" rx="25" ry="11" fill="%s" stroke="%s" stroke-width="9"/>' % (CR, INK)
    g = sc(p, sm(body, True), CR, ang=-40, seed=14, base=.92)
    g += sc(p, sm(back, True), LILA, ang=-62, s=13, seed=15)
    g += loose(body, 10, over=(6, 10), start=1)
    g += line('M240,224 l14,20 l8,-14 l12,26 l10,-14 l12,30 l12,-12 l8,32 l14,-8 l4,30', 8)
    for (x, y) in [(322, 234), (362, 246), (344, 290), (384, 296), (366, 330)]:
        g += vst(x, y, LILAD)
    g += '<ellipse cx="260" cy="228" rx="15" ry="13" fill="%s" stroke="%s" stroke-width="8"/>' % (LILA, INK)
    g += '<ellipse cx="170" cy="297" rx="14" ry="12" fill="%s"/>' % INK
    g += hface('pout', 248, 290, .95)
    o += '<g transform="rotate(%s %s %s)">%s</g>' % (ANG, PX, PY, g)
    bb = R(366, 214)
    o += loops_on(390, 122, bb[0], bb[1], .30, .74, 2, LILA, h=16, w=10)
    # knitting, tucked under the chin: short needles, both paws on the chest
    o += yball(p, 150, 378, LILA, 16)
    o += yarn('M156,364 C168,340 204,350 228,322', LILA, 5)
    A = (132, 343, 246, 321); B = (270, 354, 188, 306)
    yA = lambda x: A[1] + (x - A[0]) * (A[3] - A[1]) / (A[2] - A[0])
    o += fab(p, (146, yA(146) + 6), (236, yA(236) + 6), 273, 394, 62, LILA, LILAD, pf=.3)
    o += needle(B[0], B[1], B[2], B[3], '#FFD35C', 10, 8)
    o += needle(A[0], A[1], A[2], A[3], '#E4575F', 10, 8)
    ux, uy = A[2] - A[0], A[3] - A[1]; L = math.hypot(ux, uy); ux /= L; uy /= L; nx, ny = -uy, ux
    for x in (162, 191, 220):
        y = yA(x); hw2 = 7
        a = (x - ux * hw2 + nx * 17, y - uy * hw2 + ny * 17); b = (x + ux * hw2 + nx * 17, y + uy * hw2 + ny * 17)
        c1 = (x - ux * hw2 * 1.35 - nx * 18, y - uy * hw2 * 1.35 - ny * 18); c2 = (x + ux * hw2 * 1.35 - nx * 18, y + uy * hw2 * 1.35 - ny * 18)
        d = 'M%.1f,%.1f C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (a + c1 + c2 + b)
        o += line(d, 15) + line(d, 7, LILA)
    o += hand(240, 325, CR, 1, 10) + hand(262, 350, CR, 1, 10)
    return o

#   key name            fn   cxb  foot top  wx    face(box)   hands(box)
KIDS = [
    ('A', '덜뜬이', A_o, 207, 376, 80, 1.0, (205, 240), (290, 150)),
    ('B', '모자집 도토리', B_o, 203, 480, 26, 1.2, (200, 296), (200, 410)),
    ('C', '소매', C_o, 200, 374, 12, 1.0, (200, 150), (200, 310)),
    ('D', '실나무', D_o, 200, 446, 58, 1.1, (200, 290), (200, 390)),
    ('E', '바늘도치', E_o, 274, 396, 80, 1.0, (250, 292), (200, 345)),
]

def widen(s, m):
    return re.sub(r'stroke-width="([\d.]+)"', lambda g: 'stroke-width="%.1f"' % (float(g.group(1)) * m), s)

def geo(k):
    key, name, fn, cxb, foot, top, wx, fc, hc = k
    s = 500.0 / (foot - top)
    return s, (lambda x, y: (260 + (x - cxb) * s * wx, 520 - (foot - y) * s))

def kid_svg(k, vb='0 0 520 560', wh=(520, 560), pfx=''):
    key, name, fn, cxb, foot, top, wx, fc, hc = k
    s, _ = geo(k)
    _cid[0] = 0
    body = widen(fn(pfx + key), TARGET / (10 * s))
    f = pfx + key + 'f'
    flt = ('<filter id="%s" x="-5%%" y="-5%%" width="110%%" height="110%%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="n"/>'
           '<feDisplacementMap in="SourceGraphic" in2="n" scale="11"/></filter>') % f
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" width="%s" height="%s"><defs>%s</defs><g filter="url(#%s)">'
            '<g transform="translate(%.1f,%.1f) scale(%.3f,%.3f)">%s</g></g></svg>'
            % (vb, wh[0], wh[1], flt, f, 260 - cxb * s * wx, 520 - foot * s, s * wx, s, body))

def main3():
    W = lambda n, s: open(os.path.join(OUT, n), 'w').write(s)
    five = ''; phones = ''; faces = ''; hands = ''
    for k in KIDS:
        W('여는-%s.svg' % k[0], kid_svg(k))
        W('_o%s.html' % k[0], '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}</style>' + kid_svg(k))
        s, T = geo(k)
        fx, fy = T(*k[7]); hx, hy = T(*k[8])
        five += '<div class="ph"><img src="file://%s"><div class="hero">%s</div></div>' % (BG, kid_svg(k, pfx='c'))
        phones += '<div class="p"><img src="file://%s"><div class="h">%s</div></div>' % (BG, kid_svg(k, pfx='m'))
        faces += '<div class="c">%s</div>' % kid_svg(k, pfx='x', vb='%.0f %.0f 260 190' % (fx - 130, fy - 95), wh=(600, 438))
        hands += '<div class="c">%s</div>' % kid_svg(k, pfx='y', vb='%.0f %.0f 300 200' % (hx - 150, hy - 100), wh=(600, 400))
    W('_five.html', '''<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#C9DFA6}
.w{display:flex;width:2700px}.ph{width:540px;height:560px;overflow:hidden;position:relative;border-right:3px solid #fff;box-sizing:border-box}
.ph img{position:absolute;left:0;top:-380px;width:540px}
.hero{position:absolute;left:158.5px;top:117px;width:203px;height:218.5px}.hero svg{width:203px;height:218.5px}
</style><div class="w">%s</div>''' % five)
    W('_zoom.html', '''<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#C9DFA6}
.r{display:flex;width:3100px;justify-content:space-around;padding:10px 0;border-bottom:3px solid #fff}
.p{width:360px;height:667px;position:relative;overflow:hidden;outline:2px solid #fff}.p img{width:360px;position:absolute;left:0;top:0}
.h{position:absolute;left:105.7px;top:331.3px}.h svg{width:135.3px;height:145.7px}
.c{background:#d6e8b8}
</style><div class="r">%s</div><div class="r">%s</div><div class="r">%s</div><div class="r" style="background:#FBF5EF">%s%s</div>''' % (phones, faces, hands, svg(E, 'pout', 'q', 520), kid_svg(KIDS[4], pfx='w')))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True)
        pg = b.new_page(viewport={'width': 520, 'height': 560})
        for k in KIDS:
            pg.goto('file://' + os.path.join(OUT, '_o%s.html' % k[0]))
            pg.screenshot(path=os.path.join(OUT, '여는-%s.png' % k[0]), omit_background=True)
        pg.set_viewport_size({'width': 2700, 'height': 560})
        pg.goto('file://' + os.path.join(OUT, '_five.html'))
        pg.screenshot(path=os.path.join(OUT, '여는-다섯.png'))
        pg.set_viewport_size({'width': 3100, 'height': 900})
        pg.goto('file://' + os.path.join(OUT, '_zoom.html'))
        pg.screenshot(path=os.path.join(OUT, '여는-확인.png'), full_page=True)
        b.close()
    for k in KIDS:
        os.remove(os.path.join(OUT, '_o%s.html' % k[0]))
main3()
