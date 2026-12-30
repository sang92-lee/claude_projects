# -*- coding: utf-8 -*-
# 바늘도치 2차
import os, sys, math
OUT = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(OUT, 'gen.py')).read().rsplit('\nmain()', 1)[0]
exec(src)
OUT = os.path.dirname(os.path.abspath(__file__))

CR = '#FFEBCB'
MOSS, MOSSD = '#93C461', '#4F8A3C'
LILA, LILAD = '#B592DC', '#7E5BB0'
LEAF, LEAFD = '#EE9C4A', '#B9622A'
BEST = int(os.environ.get('BEST', '4'))

def sc(p, d, col, **k):
    k.setdefault('dx', 10); k.setdefault('dy', -7)
    return scrib(p, d, col, **k)

def knob(kind, x, y, kc):
    if kind == 'acorn':
        return ('<ellipse cx="%s" cy="%s" rx="11" ry="14" fill="#E0A768" stroke="%s" stroke-width="6.5"/>' % (x, y + 3, INK)
                + '<path d="M%s,%s q13,-22 27,0 q-13,7 -27,0z" fill="#8A5A34" stroke="%s" stroke-width="6.5" stroke-linejoin="round"/>' % (x - 13.5, y - 2, INK)
                + line('M%s,%s l3,-9' % (x, y - 13), 5.5))
    if kind == 'berry':
        return ('<circle cx="%s" cy="%s" r="12.5" fill="%s" stroke="%s" stroke-width="7"/>' % (x, y, kc, INK)
                + line('M%s,%s l5,-4' % (x - 4, y - 3), 4, '#fff'))
    if kind == 'bud':
        return ('<path d="M%s,%s q-22,-20 -6,-34 q16,10 6,34z" fill="#8FCB6B" stroke="%s" stroke-width="6" stroke-linejoin="round"/>' % (x, y + 2, INK)
                + '<path d="M%s,%s q24,-12 30,-30 q-22,-2 -30,30z" fill="#6FB95C" stroke="%s" stroke-width="6" stroke-linejoin="round"/>' % (x, y + 2, INK))
    return '<circle cx="%s" cy="%s" r="12.5" fill="%s" stroke="%s" stroke-width="7"/>' % (x, y, kc, INK)

def ndl(bx, by, kx, ky, kind, kc, w=8):
    col = '#A9744A' if kind == 'bud' else '#EDB45C'
    d = 'M%s,%s L%s,%s' % (kx, ky, bx, by)
    if kind == 'bud':   # crooked twig
        mx, my = (kx + bx) / 2 + 7, (ky + by) / 2 - 3
        d = 'M%s,%s Q%s,%s %s,%s' % (kx, ky, mx, my, bx, by)
    return line(d, w + 8) + line(d, w, col) + knob(kind, kx, ky, kc)

VAR = {
    # 처음 웃음이 나온 그 아이: 보라 등 + 색색 구슬 바늘 넷, 숲은 꿰인 낙엽 하나로
    4: dict(back=LILA, backd=LILAD, kind='bead',
            nd=[(196, 208, 150, 70, '#E4575F'), (244, 200, 250, 50, '#FFD35C'), (286, 212, 316, 74, '#7DB9EA'), (318, 246, 384, 138, '#8FCB6B')], li=2, extra='leaf'),
    # 이끼 등 + 열매 구슬 + 꿰인 낙엽
    1: dict(back=MOSS, backd=MOSSD, kind='berry',
            nd=[(196, 208, 150, 84, '#E4575F'), (240, 200, 252, 46, '#E4575F'), (288, 224, 356, 104, '#E4575F')], li=2, extra='leaf'),
    # 보라 등 + 도토리 구슬, 바늘 둘을 길게
    2: dict(back=LILA, backd=LILAD, kind='acorn',
            nd=[(204, 200, 160, 44, None), (276, 214, 356, 70, None)], li=1, extra=None),
    # 낙엽색 등 + 새순 돋은 나뭇가지 바늘 넷
    3: dict(back=LEAF, backd=LEAFD, kind='bud',
            nd=[(190, 208, 150, 110, None), (228, 198, 222, 66, None), (266, 206, 304, 80, None), (298, 234, 368, 156, None)], li=2, extra='shroom'),
}

def stitches(P, n, t0=.40, t1=.82, h=19, w=11):
    bx, by, kx, ky, _ = n
    return loops_on(kx, ky, bx, by, t0, t1, 2, P['back'], h=h, w=w)

def hface(ex, cx, cy, s=1.0, p=''):
    L = (cx - 27 * s, cy - 4); R = (cx + 27 * s, cy + 4)
    my = cy + 30 * s
    o = ''
    def brows(a=8, w=7):
        return (line('M%.0f,%.0f l%.0f,%.0f' % (L[0] - 13 * s, L[1] - 17 * s, 22 * s, a * s), w * s)
                + line('M%.0f,%.0f l%.0f,%.0f' % (R[0] + 13 * s, R[1] - 17 * s, -22 * s, a * s), w * s))
    pout = lambda dy=0: line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (cx - 9 * s, my + 5 * s + dy, 9 * s, -11 * s, 18 * s), 6.5 * s)
    bl = lambda k=1.0: blush(R[0] + 20 * s, R[1] + 26 * s, .95 * s * k)
    if ex == 'pout':        # 기본: 뾰로통
        o += dot(L[0], L[1] + 3, 8 * s) + dot(R[0], R[1] + 3, 8 * s) + brows() + pout() + bl()
    elif ex == 'tsun':      # 기쁨: 얼굴은 뾰로통, 볼만 새빨개짐
        o += dot(L[0] + 5, L[1], 7.5 * s) + dot(R[0] + 5, R[1], 7.5 * s) + brows(6) + pout(-1)
        o += bl(1.55) + blush(R[0] + 14 * s, R[1] + 40 * s, 1.1 * s, '#FF6F8B') + blush(L[0] - 4 * s, L[1] + 30 * s, 1.0 * s)
        o += line('M%.0f,%.0f l0,-18 M%.0f,%.0f l18,0 M%.0f,%.0f l8,-8 M%.0f,%.0f l8,8' % (R[0] + 52, R[1] - 34, R[0] + 43, R[1] - 43, R[0] + 46, R[1] - 39, R[0] + 46, R[1] - 47), 4.5, '#FFB52E')
    elif ex == 'sleepy':    # 졸림
        for q in (L, R):
            o += line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (q[0] - 11 * s, q[1] + 2, 11 * s, 11 * s, 22 * s), 7 * s)
        o += brows(3, 6)
        o += '<ellipse cx="%.0f" cy="%.0f" rx="%.0f" ry="%.0f" fill="#7A3B3B" stroke="%s" stroke-width="5"/>' % (cx, my + 2, 6 * s, 8 * s, INK)
        o += '<circle cx="%.0f" cy="%.0f" r="11" fill="#CFEBFA" stroke="%s" stroke-width="5"/><circle cx="%.0f" cy="%.0f" r="6" fill="#CFEBFA" stroke="%s" stroke-width="4.5"/>' % (L[0] - 46, L[1] - 26, INK, L[0] - 30, L[1] - 8, INK)
        o += bl()
    elif ex == 'cheer':     # 응원: 인상 쓰고 소리침
        o += dot(L[0], L[1] + 3, 8 * s) + dot(R[0], R[1] + 3, 8 * s) + brows(10, 8)
        o += '<path d="M%.0f,%.0f q%.0f,%.0f %.0f,0 q%.0f,%.0f %.0f,0z" fill="#E4575F" stroke="%s" stroke-width="%.1f" stroke-linejoin="round"/>' % (cx - 13 * s, my, 13 * s, -12 * s, 26 * s, -13 * s, 26 * s, -26 * s, INK, 6 * s)
        o += bl()
        o += line('M%.0f,%.0f l-20,-10 M%.0f,%.0f l-24,2 M%.0f,%.0f l-18,14' % (L[0] - 58, my - 34, L[0] - 62, my - 8, L[0] - 56, my + 16), 6)
    elif ex == 'panic':     # 당황
        for q in (L, R):
            o += '<circle cx="%.0f" cy="%.0f" r="%.0f" fill="#fff" stroke="%s" stroke-width="6"/>' % (q[0], q[1] + 1, 11 * s, INK) + dot(q[0] - 2, q[1] + 1, 3.5 * s, INK, 1)
        o += line('M%.0f,%.0f l%.0f,%.0f' % (L[0] - 12 * s, L[1] - 16 * s, 20 * s, -8 * s), 6 * s) + line('M%.0f,%.0f l%.0f,%.0f' % (R[0] + 12 * s, R[1] - 17 * s, -20 * s, -7 * s), 6 * s)
        o += line('M%.0f,%.0f q5,-9 10,0 q5,9 10,0 q5,-9 10,0' % (cx - 15, my + 2), 5.5 * s)
        for (dx, dy) in ((58, -34), (74, -8)):
            o += '<path d="M%.0f,%.0f q-10,17 0,22 q10,-5 0,-22z" fill="#7CC4F2" stroke="%s" stroke-width="4.5"/>' % (R[0] + dx, R[1] + dy, INK)
        o += bl()
    elif ex == 'proud':     # 뿌듯: 콧대 세우고 흥
        for q in (L, R):
            o += line('M%.0f,%.0f q%.0f,%.0f %.0f,0' % (q[0] - 11 * s, q[1] + 6, 11 * s, -13 * s, 22 * s), 7 * s)
        o += brows(7, 6.5)
        o += line('M%.0f,%.0f q%.0f,%.0f %.0f,%.0f q%.0f,%.0f %.0f,%.0f' % (cx - 13 * s, my - 3, 6 * s, 9 * s, 13 * s, 0, 6 * s, 9 * s, 13 * s, -2), 6 * s)
        o += bl(1.2)
        o += line('M%.0f,%.0f c-20,-4 -24,14 -8,14 c-14,4 -8,20 6,12' % (L[0] - 62, my - 22), 5.5)
        o += line('M%.0f,%.0f l0,-20 M%.0f,%.0f l20,0' % (R[0] + 56, R[1] - 40, R[0] + 46, R[1] - 50), 5, '#FFB52E')
    return o

def stand(ex='pout', p='H', v=None, walk=False, flag=False):
    P = VAR[v or BEST]
    body = [(80, 298), (114, 266), (150, 222), (206, 196), (264, 204), (304, 246), (312, 306), (288, 346), (204, 356), (128, 348), (94, 326)]
    back = [(150, 222), (206, 196), (264, 204), (304, 246), (312, 306), (288, 346), (250, 352), (228, 304), (192, 268), (162, 250)]
    o = ''
    for n in P['nd']:
        o += ndl(n[0], n[1], n[2], n[3], P['kind'], n[4])
    if P['extra'] == 'leaf':   # 낙엽이 바늘에 꿰여 있음
        o += '<path d="M236,128 q-6,-44 62,-62 q10,50 -62,62z" fill="#EE9C4A" stroke="%s" stroke-width="6.5" stroke-linejoin="round"/>' % INK + line('M240,124 q26,-30 54,-52 M262,102 l2,-16 M266,100 l16,2', 4.5)
        o += line('M248,104 L247,122', 16) + line('M248,104 L247,122', 8, '#EDB45C')
    if walk:
        o += line('M178,352 l-22,22 M258,350 l24,18', 9) + line('M340,300 l26,-4 M344,326 l30,4 M350,270 l18,-8', 6)
    else:
        o += line('M180,374 l2,-22 M258,374 l-2,-22', 9)
    o += sc(p, sm(body, True), CR, ang=-40, seed=14, base=.92)
    o += sc(p, sm(back, True), P['back'], ang=-62, s=13, seed=15)
    ln = P['nd'][P['li']]
    o += stitches(P, ln)
    o += loose(body, 10, over=(6, 10), start=1)
    # working yarn: off the lowest stitch, back into the knitted coat
    bx, by, kx, ky, _ = ln
    t = .86; sx, sy = kx + (bx - kx) * t, ky + (by - ky) * t
    o += yarn('M%.0f,%.0f c34,-2 46,30 22,70' % (sx + 14, sy + 6), P['back'], 5)
    o += line('M150,224 l14,20 l8,-14 l12,26 l10,-14 l12,30 l12,-12 l8,32 l14,-8 l4,30', 8)
    for (x, y) in [(232, 234), (272, 246), (254, 290), (294, 296)]:
        o += vst(x, y, P['backd'])
    if P['extra'] == 'shroom':
        o += line('M236,212 l1,-16', 8) + '<path d="M218,196 q18,-36 40,-2z" fill="#E4575F" stroke="%s" stroke-width="6" stroke-linejoin="round"/>' % INK + dot(232, 184, 2.5, '#fff', 1) + dot(244, 187, 2.5, '#fff', 1)
    o += '<ellipse cx="170" cy="228" rx="15" ry="13" fill="%s" stroke="%s" stroke-width="8"/>' % (P['back'], INK)
    o += '<ellipse cx="80" cy="297" rx="13" ry="11" fill="%s"/>' % INK
    o += hface(ex, 142, 292, .95)
    if flag:   # 응원: 잎사귀 하나 번쩍
        o += line('M92,250 L70,170', 8) + '<path d="M70,172 q-52,-26 -40,-74 q52,10 40,74z" fill="#8FCB6B" stroke="%s" stroke-width="7" stroke-linejoin="round"/>' % INK + line('M68,166 q-18,-30 -30,-56', 4.5)
        o += hand(96, 256, CR, -1, 11)
    else:
        o += hand(238, 350, CR, -1, 10)
    return o

def sit(ex='pout', p='S'):
    P = VAR[BEST]; K = P['kind']
    body = [(128, 252), (160, 222), (186, 170), (236, 146), (292, 160), (326, 214), (332, 290), (310, 344), (230, 356), (170, 348), (150, 300)]
    back = [(236, 146), (292, 160), (326, 214), (332, 290), (310, 344), (272, 350), (262, 290), (250, 230), (232, 180)]
    o = ''
    o += ndl(292, 168, 344, 52, K, '#E4575F')
    o += yarn('M100,304 C52,330 60,384 150,386 S306,384 318,340', P['back'], 5)
    o += sc(p, sm(body, True), CR, ang=-40, seed=21, base=.92)
    o += sc(p, sm(back, True), P['back'], ang=-62, s=13, seed=22)
    o += loose(body, 10, over=(6, 8), start=1)
    o += line('M236,150 l-6,26 l14,-6 l-6,30 l14,-6 l-2,32 l14,-8 l-2,34 l14,-6 l0,34 l10,-4 l2,30', 8)
    for (x, y) in [(284, 200), (296, 250), (300, 304)]:
        o += vst(x, y, P['backd'])
    o += '<ellipse cx="226" cy="158" rx="14" ry="12" fill="%s" stroke="%s" stroke-width="8"/>' % (P['back'], INK)
    o += '<ellipse cx="128" cy="251" rx="13" ry="11" fill="%s"/>' % INK
    o += hface(ex, 190, 234, .9)
    o += line('M214,356 l-20,16 M252,358 l-18,16', 9)
    # swatch hanging from the stitches
    sw = [(100, 302), (168, 312), (174, 366), (96, 360)]
    o += sc(p, sm(sw, True), P['back'], ang=-30, s=12, seed=23, dx=5, dy=-4)
    o += line('M100,306 L96,360 L174,366 L168,314', 9)
    o += vst(120, 338, P['backd'], .9) + vst(150, 342, P['backd'], .9)
    # needle B (working) then needle A (holding stitches); the stitches sit over A
    o += ndl(94, 276, 236, 374, K, '#7DB9EA')
    o += ndl(76, 296, 240, 322, K, '#FFD35C')
    o += loops_on(240, 322, 76, 296, .50, .80, 4, P['back'], h=17, w=11)
    o += hand(206, 318, CR, 1, 11) + hand(200, 350, CR, 1, 11)
    return o

def ball(ex='pout', p='R'):
    P = VAR[BEST]; K = P['kind']
    c = [(200, 108), (122, 136), (90, 216), (118, 296), (198, 332), (280, 300), (310, 220), (282, 138)]
    o = ''
    for n in [(140, 150, 70, 62, '#E4575F'), (216, 118, 238, 22, '#FFD35C'), (286, 166, 366, 96, '#7DB9EA'), (284, 286, 360, 344, '#E4575F')]:
        o += ndl(n[0], n[1], n[2], n[3], K, n[4])
    o += sc(p, sm(c, True), P['back'], ang=-62, s=13, seed=31)
    o += loops_on(366, 96, 286, 166, .40, .82, 2, P['back'], h=19, w=11)
    o += loose(c, 10, over=(8, 8), start=2)
    for (x, y) in [(190, 160), (250, 190), (262, 250), (210, 290), (236, 228)]:
        o += vst(x, y, P['backd'])
    f = [(112, 250), (140, 226), (182, 240), (190, 276), (160, 298), (122, 286)]
    o += sc(p, sm(f, True), CR, ang=-40, s=11, seed=32, base=1, dx=3, dy=-2)
    o += line('M112,250 l14,-18 l10,12 l14,-14 l10,14 l16,-8 l4,18 l12,6 l-10,14 l6,14 l-16,2 l-8,14', 7.5)
    o += dot(138, 262, 6.5) + dot(166, 266, 6.5) + line('M126,244 l18,7 M180,250 l-18,6', 6)
    o += '<ellipse cx="116" cy="278" rx="10" ry="9" fill="%s"/>' % INK
    o += line('M70,330 q30,40 90,40 M48,300 q4,20 14,34', 6)
    return o

def sulk(ex='pout', p='K'):
    P = VAR[BEST]; K = P['kind']
    b = [(108, 262), (128, 196), (200, 164), (272, 196), (294, 262), (288, 322), (240, 354), (160, 354), (112, 322)]
    o = ''
    for n in [(160, 186, 116, 62, '#E4575F'), (204, 170, 214, 30, '#FFD35C'), (248, 186, 310, 76, '#7DB9EA')]:
        o += ndl(n[0], n[1], n[2], n[3], K, n[4])
    # one puffed cheek peeking out
    o += '<ellipse cx="100" cy="296" rx="26" ry="24" fill="%s" stroke="%s" stroke-width="9"/>' % (CR, INK) + blush(88, 300, .9)
    o += '<ellipse cx="78" cy="284" rx="9" ry="8" fill="%s"/>' % INK
    o += line('M150,356 l-4,18 M250,356 l4,18', 9)
    o += sc(p, sm(b, True), P['back'], ang=-62, s=13, seed=41)
    o += loops_on(310, 76, 248, 186, .40, .82, 2, P['back'], h=19, w=11)
    o += loose(b, 10, over=(8, 6), start=3)
    o += '<ellipse cx="136" cy="196" rx="15" ry="13" fill="%s" stroke="%s" stroke-width="8"/><ellipse cx="266" cy="196" rx="15" ry="13" fill="%s" stroke="%s" stroke-width="8"/>' % (P['back'], INK, P['back'], INK)
    for (x, y) in [(160, 240), (206, 228), (250, 244), (180, 290), (232, 294), (206, 330)]:
        o += vst(x, y, P['backd'])
    o += '<ellipse cx="204" cy="352" rx="13" ry="10" fill="%s" stroke="%s" stroke-width="7"/>' % (CR, INK)
    o += line('M40,222 c-18,-6 -24,12 -8,14 c-14,4 -8,22 8,12', 6)
    o += line('M330,150 q10,10 0,20 M352,150 q-10,10 0,20 M331,146 q10,-10 21,0 M331,174 q10,10 21,0', 6, '#E4575F')
    return o

def wrap(inner, pfx, size=None, sil=False, vb='0 0 400 400', rough=11, wh=None):
    flt = ('<filter id="%sr" x="-10%%" y="-10%%" width="120%%" height="120%%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="n"/>'
           '<feDisplacementMap in="SourceGraphic" in2="n" scale="%s"/></filter>'
           '<filter id="%ss"><feColorMatrix values="0 0 0 0 0.12  0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 30 0"/></filter>') % (pfx, rough, pfx)
    g = '<g filter="url(#%sr)">%s</g>' % (pfx, inner)
    if sil: g = '<g filter="url(#%ss)">%s</g>' % (pfx, g)
    sz = ' width="%s" height="%s"' % (wh or (size, size)) if (size or wh) else ''
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s"%s><defs>%s</defs>%s</svg>' % (vb, sz, flt, g)

def mk(fn, pfx, size=None, sil=False, **kw):
    _cid[0] = 0
    return wrap(fn(p=pfx, **kw), pfx, size, sil)

def family():
    # the app's clean bold-line kids (my own quick stand-ins) beside the hog, same height
    _cid[0] = 0
    e = lambda x, y: dot(x, y, 6.5)
    pot = ('<path d="M100,150 C100,80 190,70 196,150 C200,225 100,232 100,150z" fill="#F2C55A" stroke="%s" stroke-width="8"/>' % INK
           + e(128, 140) + e(166, 140) + line('M140,158 q7,6 14,0', 5)
           + '<ellipse cx="114" cy="158" rx="9" ry="6" fill="#FF8FA3" opacity=".8"/><ellipse cx="180" cy="158" rx="9" ry="6" fill="#FF8FA3" opacity=".8"/>'
           + dot(150, 104, 3, '#B98A2E', 1) + dot(170, 116, 3, '#B98A2E', 1) + hand(118, 190, '#F2C55A', -1, 10) + hand(176, 190, '#F2C55A', 1, 10))
    br = ('<path d="M560,110 q-22,-30 14,-36 l76,0 q36,6 14,36 l0,92 q0,16 -16,16 l-72,0 q-16,0 -16,-16z" fill="#FFF3DC" stroke="%s" stroke-width="8" stroke-linejoin="round"/>' % INK
          + line('M572,98 q40,-22 80,0', 7, '#D9A15C') + e(592, 140) + e(632, 140) + line('M604,156 q8,8 16,0', 5)
          + '<ellipse cx="578" cy="158" rx="9" ry="6" fill="#FF8FA3" opacity=".8"/><ellipse cx="646" cy="158" rx="9" ry="6" fill="#FF8FA3" opacity=".8"/>'
          + hand(586, 196, '#FFF3DC', -1, 10) + hand(640, 196, '#FFF3DC', 1, 10))
    hog = '<g transform="translate(232,-34) scale(.68)" filter="url(#Fr)">%s</g>' % stand(p='F')
    flt = '<filter id="Fr" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11"/></filter>'
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 0 640 250" width="560" height="219"><defs>%s</defs>'
            '<path d="M70,226 L690,226" stroke="#e3d6cb" stroke-width="4"/>%s%s%s</svg>' % (flt, pot, hog, br))

def main2():
    W = lambda name, s: open(os.path.join(OUT, name), 'w').write(s)
    vn = {4: '보라 등 + 색색 구슬 + 꿰인 낙엽 (원래 아이)', 1: '이끼 등 + 열매 구슬 + 꿰인 낙엽', 2: '보라 등 + 도토리 구슬, 바늘 둘', 3: '낙엽 등 + 새순 돋은 나뭇가지 바늘'}
    r1 = ''
    for v in (4, 1, 2, 3):
        W('바늘도치-변주%d.svg' % v, mk(stand, 'V%d' % v, v=v))
        r1 += ('<div class="cell"><div>%s</div><div class="row">%s<div class="chip">%s</div><div class="chip">%s</div></div><div class="cap">%s%d. %s</div></div>'
               % (mk(stand, 'a%d' % v, 360, v=v), mk(stand, 'b%d' % v, 130, sil=True, v=v), mk(stand, 'c%d' % v, 48, v=v), mk(stand, 'd%d' % v, 24, v=v),
                  '★ ' if v == BEST else '', (0 if v == 4 else v), vn[v]))
    exs = [('pout', '기본 뾰로통'), ('tsun', '기쁨(볼만 빨개짐)'), ('sleepy', '졸림'), ('cheer', '응원'), ('panic', '당황'), ('proud', '뿌듯')]
    r2 = ''
    for i, (e, lab) in enumerate(exs):
        s = mk(stand, 'e%d' % i, 300, ex=e, flag=(e == 'cheer'))
        W('바늘도치-표정-%s.svg' % lab.split('(')[0].replace(' ', ''), mk(stand, 'E%d' % i, ex=e, flag=(e == 'cheer')))
        r2 += '<div class="cell s"><div>%s</div><div class="cap">%s</div></div>' % (s, lab)
    r3 = ''
    for i, (fn, kw, lab) in enumerate([(sit, {}, '앉아서 뜨기 (제 등 바늘을 뽑아서)'), (stand, {'walk': True}, '걷기'), (ball, {}, '공처럼 말기'), (sulk, {}, '뒤돌아 삐짐')]):
        W('바늘도치-몸짓-%s.svg' % lab.split(' (')[0].replace(' ', ''), mk(fn, 'P%d' % i, **kw))
        r3 += '<div class="cell s"><div>%s</div><div class="cap">%s</div></div>' % (mk(fn, 'p%d' % i, 330, **kw), lab)
    r3 += '<div class="cell s"><div style="margin-top:70px">%s</div><div class="cap">앱 아이들 옆에 같은 키로</div></div>' % family()
    html = '''<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#FBF5EF;font-family:"Apple SD Gothic Neo",sans-serif;color:#3a302c}
.sheet{width:1960px;padding:16px 20px 26px}
.r{display:flex;justify-content:space-around;align-items:flex-start;border-bottom:2px dashed #eadfd6;padding:10px 0 16px}
.r:last-child{border:0}
.cell{display:flex;flex-direction:column;align-items:center}
.row{display:flex;align-items:center;gap:22px;margin-top:-6px}
.chip{background:#fff;border-radius:14px;padding:8px;display:flex;box-shadow:0 1px 0 #e6dbd2}
.cap{font-size:21px;margin-top:8px;font-weight:600}
.s .cap{font-weight:500;font-size:19px}
</style><div class="sheet"><div class="r">%s</div><div class="r">%s</div><div class="r">%s</div></div>''' % (r1, r2, r3)
    W('sheet2.html', html)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True)
        pg = b.new_page(viewport={'width': 2000, 'height': 900}, device_scale_factor=1.5)
        pg.goto('file://' + os.path.join(OUT, 'sheet2.html'))
        pg.locator('.sheet').screenshot(path=os.path.join(OUT, '바늘도치-2차.png'))
        rs = pg.locator('.r')
        for i in range(3):
            rs.nth(i).screenshot(path=os.path.join(OUT, '_r%d.png' % i))
        b.close()
if __name__ == '__main__':
    main2()
