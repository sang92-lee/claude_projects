# -*- coding: utf-8 -*-
import math, random, os, sys
OUT = os.path.dirname(os.path.abspath(__file__))
INK = '#2A2422'

def sm(pts, closed=False):
    n = len(pts)
    if closed:
        g = lambda i: pts[i % n]
        d = 'M%.1f,%.1f' % pts[0]
        for i in range(n):
            p0, p1, p2, p3 = g(i - 1), g(i), g(i + 1), g(i + 2)
            c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
            c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
            d += ' C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (c1 + c2 + p2)
        return d + 'Z'
    g = lambda i: pts[max(0, min(n - 1, i))]
    d = 'M%.1f,%.1f' % pts[0]
    for i in range(n - 1):
        p0, p1, p2, p3 = g(i - 1), g(i), g(i + 1), g(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += ' C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (c1 + c2 + p2)
    return d

def line(d, w=9, col=INK, extra=''):
    return '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" %s/>' % (d, col, w, extra)

def loose(pts, w=9, over=(7, 6), start=0):
    """outline that doesn't close neatly: overshoots its own start"""
    p = pts[start:] + pts[:start]
    p = p + [(p[0][0] + over[0], p[0][1] + over[1])]
    q = [(x + (3 if i % 2 else -2), y + (-3 if i % 3 else 2)) for i, (x, y) in enumerate(p[:max(3, len(p) // 2)])]
    return line(sm(p), w) + line(sm(q), w * .45)

_cid = [0]
def scrib(pfx, d, col, ang=-38, s=13, dx=8, dy=-5, base=.55, seed=1, w=None):
    """crayon colouring: zigzag strokes clipped to a shifted copy of the shape"""
    _cid[0] += 1
    cid = '%sc%d' % (pfx, _cid[0])
    r = random.Random(seed)
    pts = []
    y = -160; k = 0
    a = math.radians(ang)
    while y < 560:
        x = -160 + r.uniform(-12, 12) if k % 2 == 0 else 560 + r.uniform(-12, 12)
        yy = y + r.uniform(-3, 3)
        X = 200 + (x - 200) * math.cos(a) - (yy - 200) * math.sin(a)
        Y = 200 + (x - 200) * math.sin(a) + (yy - 200) * math.cos(a)
        pts.append('%.0f,%.0f' % (X, Y))
        y += s / 2.0; k += 1
    return ('<clipPath id="%s"><path d="%s" transform="translate(%s,%s)"/></clipPath>'
            '<g clip-path="url(#%s)"><path d="%s" fill="%s" opacity="%s" transform="translate(%s,%s)"/>'
            '<polyline points="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linejoin="round" opacity=".93"/></g>'
            % (cid, d, dx, dy, cid, d, col, base, dx, dy, ' '.join(pts), col, w or s * .62))

def dot(x, y, r=8, col=INK, sq=1.12):
    return '<ellipse cx="%s" cy="%s" rx="%s" ry="%.1f" fill="%s"/>' % (x, y, r, r * sq, col)

def blush(x, y, s=1.0, col='#FF8FA3'):
    d = 'M%.0f,%.0f l%.0f,%.0f l%.0f,%.0f l%.0f,%.0f l%.0f,%.0f l%.0f,%.0f' % (
        x - 13 * s, y + 5 * s, 7 * s, -11 * s, 2 * s, 12 * s, 7 * s, -12 * s, 2 * s, 12 * s, 7 * s, -10 * s)
    return line(d, 5.5 * s, col, 'opacity=".85"')

def hand(x, y, col, side=1, r=12):
    # the app's loop hand: a little ring with a tail
    return ('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s" stroke="%s" stroke-width="7"/>' % (x, y, r, r * .85, col, INK)
            + line('M%s,%s l%s,%s' % (x + side * r, y - 3, side * 11, -7), 7))

def face(cx, cy, gap, ex, s=1.0, tilt=0, mouth_dy=0, blush_dx=0, nob=False):
    L = (cx - gap, cy + tilt); R = (cx + gap, cy - tilt)
    my = cy + 24 * s + mouth_dy
    o = ''
    if ex == 'blank':      # 멍
        o += dot(L[0], L[1], 8.5 * s) + dot(R[0], R[1], 7.5 * s)
        o += '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="#7A3B3B" stroke="%s" stroke-width="5"/>' % (cx + 2, my + 2, 6 * s, 7.5 * s, INK)
    elif ex == 'sleepy':   # 졸림
        for p in (L, R):
            o += line('M%.0f,%.0f q%.0f,%.0f %.0f,%.0f' % (p[0] - 11 * s, p[1] - 2, 11 * s, 11 * s, 22 * s, 0), 7 * s)
        o += line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (cx - 5 * s, my, 5 * s, 5 * s, 11 * s), 6 * s)
    elif ex == 'flat':     # 무심
        o += line('M%.0f,%.0f l%.0f,%.0f' % (L[0] - 10 * s, L[1], 20 * s, 1), 8 * s)
        o += line('M%.0f,%.0f l%.0f,%.0f' % (R[0] - 10 * s, R[1] + 1, 20 * s, -2), 8 * s)
        o += line('M%.0f,%.0f l%.0f,%.0f' % (cx - 4 * s, my, 9 * s, 0), 6 * s)
    elif ex == 'pout':     # 뾰로통
        o += dot(L[0], L[1] + 3, 8 * s) + dot(R[0], R[1] + 3, 8 * s)
        o += line('M%.0f,%.0f l%.0f,%.0f' % (L[0] - 13 * s, L[1] - 16 * s, 22 * s, 8 * s), 7 * s)
        o += line('M%.0f,%.0f l%.0f,%.0f' % (R[0] + 13 * s, R[1] - 16 * s, -22 * s, 8 * s), 7 * s)
        o += line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (cx - 9 * s, my + 5 * s, 9 * s, -11 * s, 18 * s), 6.5 * s)
    elif ex == 'happy':    # 신남
        for p in (L, R):
            o += line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (p[0] - 11 * s, p[1] + 4, 11 * s, -14 * s, 22 * s), 7 * s)
        o += '<path d="M%.0f,%.0f q%.0f,%.0f %.0f,0 z" fill="#E4575F" stroke="%s" stroke-width="%.1f" stroke-linejoin="round"/>' % (cx - 12 * s, my - 4, 12 * s, 22 * s, 24 * s, INK, 6 * s)
    elif ex == 'dot':      # 그냥 봄
        o += dot(L[0], L[1], 7.5 * s) + dot(R[0], R[1], 8 * s)
        o += line('M%.0f,%.0f q%.0f,%.0f %.0f,%.0f q%.0f,%.0f %.0f,%.0f' % (cx - 10 * s, my - 2, 5 * s, 7 * s, 10 * s, 0, 5 * s, 7 * s, 10 * s, 0), 5.5 * s)
    elif ex == 'cry':      # 풀렸다…
        o += dot(L[0], L[1], 8 * s) + dot(R[0], R[1], 8 * s)
        o += line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (cx - 9 * s, my + 5 * s, 9 * s, -10 * s, 18 * s), 6 * s)
        o += '<path d="M%.0f,%.0f q-9,16 0,20 q9,-4 0,-20z" fill="#7CC4F2" stroke="%s" stroke-width="4"/>' % (R[0] + 4, R[1] + 12 * s, INK)
    if not nob:
        o += blush(L[0] - 22 * s + -blush_dx, L[1] + 20 * s, s) + blush(R[0] + 24 * s + blush_dx, R[1] + 19 * s, s)
    return o

def vst(x, y, col, s=1.0, w=6):
    return line('M%.0f,%.0f l%.0f,%.0f l%.0f,%.0f' % (x - 9 * s, y - 9 * s, 9 * s, 13 * s, 10 * s, -14 * s), w, col)

def needle(x1, y1, x2, y2, knob='#E4575F', kr=13, w=9):
    # (x1,y1) knob end, (x2,y2) point
    return (line('M%s,%s L%s,%s' % (x1, y1, x2, y2), w + 8) + line('M%s,%s L%s,%s' % (x1, y1, x2, y2), w, '#EDB45C')
            + '<circle cx="%s" cy="%s" r="%s" fill="%s" stroke="%s" stroke-width="7"/>' % (x1, y1, kr, knob, INK))

def loops_on(x1, y1, x2, y2, t0, t1, n, col, h=17, w=11):
    """stitches sitting on a needle: each loop wraps over the needle (drawn after the needle)."""
    o = ''
    L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L
    nx, ny = -uy, ux
    if ny < 0: nx, ny = -nx, -ny   # normal pointing down
    for i in range(n):
        t = t0 + (t1 - t0) * (i / max(1, n - 1))
        cx, cy = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
        hw = w * 1.0
        a = (cx - ux * hw + nx * h, cy - uy * hw + ny * h)
        b = (cx + ux * hw + nx * h, cy + uy * hw + ny * h)
        c1 = (cx - ux * hw * 1.3 - nx * h * 1.15, cy - uy * hw * 1.3 - ny * h * 1.15)
        c2 = (cx + ux * hw * 1.3 - nx * h * 1.15, cy + uy * hw * 1.3 - ny * h * 1.15)
        d = 'M%.1f,%.1f C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (a + c1 + c2 + b)
        o += line(d, w + 9) + line(d, w, col)
    return o

def yarn(d, col, w=6):
    return line(d, w + 7) + line(d, w, col)

# ---------------------------------------------------------------- characters
def A(ex='blank', p='A'):
    G, GD = '#9FD06E', '#5C9A45'
    body = [(118, 172), (104, 228), (96, 298), (118, 344), (200, 357), (282, 347), (306, 298), (298, 226), (286, 142)]
    d = sm(body, True)
    nx1, ny1, nx2, ny2 = 46, 186, 356, 124
    o = ''
    # working yarn to the ball (behind everything)
    o += yarn('M284,150 C330,110 392,190 352,300', G)
    o += scrib(p, 'M352,322 m-27,0 a27,25 0 1,0 54,0 a27,25 0 1,0 -54,0', G, ang=20, s=11, seed=9)
    o += line('M327,318 c4,-30 44,-34 52,-2 c4,30 -44,38 -52,2 M334,306 q20,8 40,-2 M332,330 q22,-18 44,-4', 6)
    o += scrib(p, d, G, seed=2)
    o += line(sm(body[0:9]), 10)
    o += line('M166,357 l-5,17 M236,356 l6,17', 9)
    for (x, y) in [(150, 208), (196, 200), (243, 192), (140, 330), (262, 330)]:
        o += vst(x, y, GD)
    o += needle(nx1, ny1, nx2, ny2)
    o += loops_on(nx1, ny1, nx2, ny2, .26, .76, 6, G)
    o += face(201, 262, 42, ex, 1.2, tilt=3)
    o += hand(100, 296, G, -1) + hand(304, 290, G, 1)
    return o

def B(ex='sleepy', p='B'):
    NUT, CAP, BR = '#DDA367', '#F08DA3', '#FFF0D6'
    nut = [(132, 236), (122, 290), (150, 338), (200, 362), (252, 336), (278, 290), (268, 236)]
    cap = [(98, 240), (92, 178), (118, 112), (188, 76), (262, 98), (302, 162), (308, 236)]
    brim = [(84, 226), (200, 214), (318, 216), (322, 258), (200, 262), (88, 270)]
    o = ''
    o += line('M180,356 l-4,20 M221,356 l5,20', 9)
    o += scrib(p, sm(nut, True), NUT, ang=-50, seed=4)
    o += line(sm(nut[1:6]), 10)
    o += face(200, 298, 33, ex, 1.1, mouth_dy=-5, blush_dx=0)
    o += hand(120, 312, NUT, -1, 11) + hand(281, 310, NUT, 1, 11)
    # hat = the village's hat-house, far too big
    o += scrib(p, sm(cap, True), CAP, ang=-28, seed=5)
    o += loose(cap, 10, over=(0, 0))
    # door + window so the hat is a house
    o += '<path d="M186,222 l1,-40 q18,-24 36,-2 l2,42z" fill="#A9683D" stroke="%s" stroke-width="7" stroke-linejoin="round"/>' % INK
    o += dot(214, 200, 4, '#FFD98A', 1)
    o += '<path d="M244,140 q14,-16 28,2 l1,20 l-28,2z" fill="#FFE9A8" stroke="%s" stroke-width="6" stroke-linejoin="round"/>' % INK
    o += line('M258,133 l1,30 M245,150 l27,-2', 4)
    o += scrib(p, sm(brim, True), BR, ang=80, s=12, seed=6, base=.9)
    o += loose(brim, 10, over=(6, -4))
    for x in range(108, 312, 26):
        o += line('M%s,%s l%s,34' % (x, 227 - (x - 108) * .03, 2 if x % 4 else -2), 5.5)
    # pompom
    o += scrib(p, 'M186,58 m-33,0 a33,31 0 1,0 66,0 a33,31 0 1,0 -66,0', '#FFF6E3', ang=10, s=11, seed=7, base=.95)
    o += line('M156,66 c-10,-30 30,-52 52,-30 c22,18 6,56 -22,54 c-14,0 -26,-10 -30,-24 M170,40 l8,12 M196,30 l-2,13 M212,56 l-12,4 M176,76 l8,-10', 7)
    # loose yarn end from the brim
    o += yarn('M318,250 c26,6 22,40 4,40 c-14,0 -12,-18 0,-16', CAP, 5)
    return o

def C(ex='flat', p='C'):
    WOOD, TOP, SW, CUFF = '#C9996A', '#F5DCAE', '#7DB9EA', '#FFF0D6'
    head = [(138, 92), (132, 150), (124, 206), (276, 206), (270, 150), (262, 90)]
    bell = [(142, 212), (122, 280), (112, 346), (200, 358), (290, 346), (280, 280), (260, 210)]
    o = ''
    o += '<ellipse cx="170" cy="360" rx="20" ry="11" fill="%s" stroke="%s" stroke-width="8"/><ellipse cx="232" cy="361" rx="20" ry="11" fill="%s" stroke="%s" stroke-width="8"/>' % (WOOD, INK, WOOD, INK)
    # twig + leaf
    o += line('M246,84 q6,-26 26,-40', 8)
    o += scrib(p, 'M270,46 q30,-34 54,-8 q-22,26 -54,8z', '#8FCB6B', ang=30, s=10, seed=3, dx=2, dy=-2)
    o += line('M270,46 q30,-34 54,-8 q-22,26 -52,10 M278,42 q20,-8 38,-6', 6.5)
    o += scrib(p, sm(head, True), WOOD, ang=88, s=13, seed=8)
    o += line(sm([(140, 96), (132, 150), (126, 204)]), 10) + line(sm([(260, 94), (270, 150), (275, 204)]), 10)
    o += '<ellipse cx="200" cy="90" rx="63" ry="22" fill="%s" stroke="%s" stroke-width="9" transform="rotate(-3 200 90)"/>' % (TOP, INK)
    o += line('M200,91 c10,-5 16,4 6,7 c-16,4 -30,-6 -14,-13 c18,-7 42,2 36,10', 5)
    o += face(201, 150, 36, ex, 1.15, tilt=1, mouth_dy=-7, blush_dx=-4)
    # sweater
    o += scrib(p, sm(bell, True), SW, ang=-40, seed=11)
    o += line(sm(bell[0:3] + [(200, 358)] + bell[4:7]), 10)
    o += line('M118,300 q80,14 168,-2', 15, CUFF) + line('M120,318 l14,-10 l14,10 l14,-10 l14,10 l14,-10 l14,10 l14,-10 l14,10 l14,-10 l14,10 l14,-10 l14,9', 5, '#F08DA3')
    for x in range(124, 290, 20):
        o += line('M%s,346 l1,12' % x, 5)
    # way-too-long sleeves dragging on the floor
    L = 'M150,236 C104,236 74,292 66,330 S44,372 14,356'
    R = 'M252,234 C300,232 322,290 334,326 S352,378 388,362'
    for d in (L, R):
        o += line(d, 46) + line(d, 30, SW)
    o += line('M36,345 l-12,26 M24,340 l-12,24', 5) + line('M364,350 l12,24 M376,345 l12,22', 5)
    # turtleneck
    o += line('M130,206 q70,14 142,-2', 34) + line('M130,206 q70,14 142,-2', 20, CUFF)
    for x in range(140, 270, 22):
        o += line('M%s,199 l1,16' % x, 4.5)
    return o

def D(ex='dot', p='D'):
    TR, GR, GD = '#C08A5E', '#79C46E', '#3F8F4C'
    crown = [(200, 38), (128, 62), (96, 130), (118, 204), (196, 236), (276, 210), (306, 134), (274, 62)]
    trunk = [(156, 222), (152, 296), (128, 352), (200, 346), (272, 352), (248, 296), (244, 222)]
    o = ''
    o += needle(104, 18, 176, 130, '#E4575F', 12, 8) + needle(304, 26, 228, 128, '#7DB9EA', 12, 8)
    o += scrib(p, sm(trunk, True), TR, ang=86, s=13, seed=12)
    o += line(sm(trunk[0:3]), 10) + line(sm(trunk[4:7]), 10) + line('M130,352 q34,-12 66,-4 q40,-10 76,4', 10)
    o += face(201, 286, 24, ex, .92, mouth_dy=-5, blush_dx=0)
    # crown = scribbled ball of yarn = tree
    o += scrib(p, sm(crown, True), GR, ang=-30, s=14, seed=13, base=1)
    o += loose(crown, 10, over=(10, 6), start=3)
    o += line('M112,104 q60,-70 150,-52 M104,140 q70,-86 190,-58 M106,176 q80,-96 196,-64 M128,208 q80,-80 172,-56', 5.5, GD)
    o += line('M236,226 q40,-60 56,-120 M262,214 q26,-40 36,-76', 5.5, GD)
    # loose yarn end hanging off the crown, held in its own hand
    o += yarn('M282,196 c30,10 26,50 -6,84', GR, 6)
    o += hand(140, 296, TR, -1, 12) + hand(266, 288, TR, 1, 12)
    return o

def E(ex='pout', p='E'):
    CR, LI, LD = '#FFEBCB', '#B592DC', '#7E5BB0'
    body = [(62, 292), (104, 262), (150, 214), (214, 190), (284, 204), (326, 252), (332, 308), (302, 344), (204, 354), (124, 346), (84, 322)]
    back = [(150, 214), (214, 190), (284, 204), (326, 252), (332, 308), (302, 344), (262, 350), (236, 300), (196, 262), (160, 246)]
    o = ''
    nd = [(196, 208, 150, 70, '#E4575F'), (242, 200, 236, 52, '#FFD35C'), (286, 212, 316, 74, '#7DB9EA'), (318, 246, 384, 138, '#8FCB6B')]
    for (bx, by, kx, ky, kc) in nd:
        o += needle(kx, ky, bx, by, kc, 12, 8)
    o += line('M182,372 l2,-22 M262,372 l-2,-22', 9)
    o += scrib(p, sm(body, True), CR, ang=-40, seed=14, base=.9)
    o += scrib(p, sm(back, True), LI, ang=-62, s=13, seed=15)
    # stitches still on one needle, yarn running back into the knitted coat
    bx, by, kx, ky, _ = nd[2]
    o += loops_on(kx, ky, bx, by, .45, .86, 3, LI, h=15, w=10)
    o += loose(body, 10, over=(4, 8), start=1)
    o += yarn('M300,150 c34,6 40,50 14,84', LI, 5)
    o += line('M150,216 l14,20 l8,-14 l12,26 l10,-14 l12,30 l12,-12 l8,32 l14,-8 l4,34', 8)
    for (x, y) in [(230, 232), (272, 244), (252, 286), (298, 290), (284, 328)]:
        o += vst(x, y, LD)
    o += '<ellipse cx="170" cy="222" rx="15" ry="13" fill="%s" stroke="%s" stroke-width="8"/>' % (LI, INK)
    o += '<ellipse cx="62" cy="290" rx="13" ry="11" fill="%s"/>' % INK
    o += face(138, 284, 27, ex, .95, tilt=-4, mouth_dy=4, nob=True)
    o += blush(178, 312, .95)
    return o

CH = [
    ('덜뜬이', A, 'blank', ['happy', 'cry'], '아직 덜 떠져서, 머리에 대바늘을 꽂은 채 돌아다니는 아이.'),
    ('모자집 도토리', B, 'sleepy', ['dot', 'pout'], '마을의 뜨개 모자 집을 통째로 쓰고 다니는, 늘 졸린 도토리.'),
    ('소매', C, 'flat', ['happy', 'sleepy'], '누가 너무 크게 떠 준 스웨터를 질질 끌고 다니는 무심한 그루터기.'),
    ('실나무', D, 'dot', ['blank', 'sleepy'], '머리가 초록 실뭉치인 꼬마 나무. 풀린 제 실 끝을 꼭 쥐고 있다.'),
    ('바늘도치', E, 'pout', ['dot', 'happy'], '가시 대신 대바늘이 난 뾰로통한 고슴도치. 등은 아직 뜨는 중.'),
]

def svg(fn, ex, pfx, size=None, sil=False, vb='0 0 400 400'):
    _cid[0] = 0
    inner = fn(ex, pfx)
    flt = ('<filter id="%sr" x="-10%%" y="-10%%" width="120%%" height="120%%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/>'
           '<feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter>'
           '<filter id="%ss"><feColorMatrix values="0 0 0 0 0.12  0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 30 0"/></filter>') % (pfx, pfx)
    g = '<g filter="url(#%sr)">%s</g>' % (pfx, inner)
    if sil:
        g = '<g filter="url(#%ss)">%s</g>' % (pfx, g)
    sz = ' width="%s" height="%s"' % (size, size) if size else ''
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s"%s><defs>%s</defs>%s</svg>' % (vb, sz, flt, g)

def main():
    cols = ''
    for i, (name, fn, ex, alts, desc) in enumerate(CH):
        k = 'ABCDE'[i]
        open(os.path.join(OUT, '%s-%s.svg' % (k, name.replace(' ', ''))), 'w').write(svg(fn, ex, k))
        cols += '<div class="col"><div class="big">%s</div>' % svg(fn, ex, k + '0', 380)
        cols += '<div class="row">%s%s</div>' % (svg(fn, alts[0], k + '1', 180), svg(fn, alts[1], k + '2', 180))
        cols += '<div class="row low"><div class="sil">%s</div><div class="chip">%s</div><div class="chip">%s</div></div>' % (
            svg(fn, ex, k + '3', 150, sil=True), svg(fn, ex, k + '4', 48), svg(fn, ex, k + '5', 24))
        cols += '<div class="cap"><b>%s. %s</b><br>%s</div></div>' % (k, name, desc)
    html = '''<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#FBF5EF;font-family:"Apple SD Gothic Neo",sans-serif;color:#3a302c}
.sheet{display:flex;width:2000px;padding:20px 0 26px}
.col{width:400px;display:flex;flex-direction:column;align-items:center}
.col+.col{border-left:2px dashed #eadfd6}
.row{display:flex;align-items:center;justify-content:center;gap:14px}
.low{margin-top:8px;gap:26px;height:160px}
.chip{background:#fff;border-radius:14px;padding:8px;display:flex;box-shadow:0 1px 0 #e6dbd2}
.cap{width:340px;font-size:19px;line-height:1.5;margin-top:10px;text-align:center}
.cap b{font-size:23px}
</style><div class="sheet">%s</div>''' % cols
    open(os.path.join(OUT, 'sheet.html'), 'w').write(html)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True)
        pg = b.new_page(viewport={'width': 2000, 'height': 900}, device_scale_factor=1.5)
        pg.goto('file://' + os.path.join(OUT, 'sheet.html'))
        pg.locator('.sheet').screenshot(path=os.path.join(OUT, '뜨숲이-B.png'))
        cs = pg.locator('.col')
        for i in range(5):
            cs.nth(i).screenshot(path=os.path.join(OUT, '_chk%s.png' % 'ABCDE'[i]))
        b.close()
main()
