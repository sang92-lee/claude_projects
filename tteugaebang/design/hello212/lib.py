# 뜨숲 여는 화면 시안: 그림 조각들 (전부 직접 그린 SVG)
import math, random

OUT = '#3A2230'          # 먹선 (자두빛 검정)
W, H = 1080, 2000
_n = [0]


def uid():
    _n[0] += 1
    return 'c%d' % _n[0]


def _h(c):
    return [int(c[i:i + 2], 16) for i in (1, 3, 5)]


def mix(a, b, t):
    x, y = _h(a), _h(b)
    return '#' + ''.join('%02x' % round(x[i] + (y[i] - x[i]) * t) for i in range(3))


def dk(c, t=.3):
    return mix(c, '#3a1a28', t)


def lt(c, t=.35):
    return mix(c, '#ffffff', t)


def f(v):
    return ('%.1f' % v).rstrip('0').rstrip('.')


# ---------- 실 한 가닥: 테두리 + 색 + 꼬임 무늬 ----------
def strand(d, c, w=6, tick=True):
    o = '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (d, dk(c, .42), f(w + max(3, w * .5)))
    o += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (d, c, f(w))
    if tick:
        o += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-dasharray="%s %s" stroke-linecap="round" opacity=".85"/>' % (d, lt(c, .4), f(w * .42), f(w * .35), f(w * 1.5))
    return o


def shadow(rx, ry=None, y=2, o=.2):
    return '<ellipse cx="0" cy="%s" rx="%s" ry="%s" fill="#4d5a3a" opacity="%s"/>' % (f(y), f(rx), f(ry or rx * .2), o)


# ---------- 실뭉치 ----------
def ball(cx, cy, r, c, coco=False, rot=0, sh=True):
    i = uid()
    k = r / 22
    o = '<g transform="translate(%s %s)">' % (f(cx), f(cy))
    if sh:
        o += shadow(r * .95, r * .2, r * .97)
    if coco:  # 코코의 실 꼬리
        o += '<g transform="scale(%s) translate(0 21)"><path d="M2-42Q-8-56 4-58Q14-57 8-49Q3-44 0-49" fill="none" stroke="#C98F2E" stroke-width="3.4" stroke-linecap="round"/></g>' % f(k)
    o += '<clipPath id="%s"><circle r="%s"/></clipPath><circle r="%s" fill="%s"/>' % (i, f(r), f(r), c)
    o += '<g clip-path="url(#%s)" fill="none" stroke-linecap="round"><g transform="rotate(%s)">' % (i, rot)
    for a, col, n in ((-28, dk(c, .2), 4), (38, lt(c, .32), 4), (84, dk(c, .12), 3)):
        for j in range(n):
            off = (j - (n - 1) / 2) * r * .44
            o += '<path transform="rotate(%s)" d="M%s %sQ0 %s %s %s" stroke="%s" stroke-width="%s"/>' % (a, f(-r * 1.1), f(off), f(off - r * .5), f(r * 1.1), f(off), col, f(r * .09))
    o += '</g></g>'
    if coco:
        o += '<ellipse cy="%s" rx="%s" ry="%s" fill="#F9DB92"/>' % (f(2 * k), f(16 * k), f(11.5 * k))
        for sx in (-1, 1):
            o += '<circle cx="%s" r="%s" fill="#5A3650"/><circle cx="%s" cy="%s" r="%s" fill="#fff"/>' % (f(7 * sx * k), f(3.2 * k), f((7 * sx + 1) * k), f(-1.2 * k), f(1.1 * k))
        for sx in (-1, 1):
            o += '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="#F09A9F"/>' % (f(12 * sx * k), f(5 * k), f(3.2 * k), f(2.2 * k))
        o += '<path d="M%s %sq%s %s %s 0" fill="none" stroke="#5A3650" stroke-width="%s" stroke-linecap="round"/>' % (f(-3 * k), f(5 * k), f(3 * k), f(3.5 * k), f(6 * k), f(2.2 * k))
    o += '<circle r="%s" fill="none" stroke="%s" stroke-width="%s"/>' % (f(r), dk(c, .4), f(max(3, r * .09)))
    if not coco:
        o += '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="#fff" opacity=".28" transform="rotate(-30 %s %s)"/>' % (f(-r * .38), f(-r * .45), f(r * .26), f(r * .13), f(-r * .38), f(-r * .45))
    return o + '</g>'


def scallop(cx, cy, r, n=11, amp=.22):
    d = ''
    for i in range(n + 1):
        a = i / n * 2 * math.pi
        x, y = cx + math.cos(a) * r, cy + math.sin(a) * r
        if i == 0:
            d = 'M%s %s' % (f(x), f(y))
            continue
        m = (i - .5) / n * 2 * math.pi
        R = r * (1 + amp)
        d += 'Q%s %s %s %s' % (f(cx + math.cos(m) * R), f(cy + math.sin(m) * R), f(x), f(y))
    return d + 'Z'


# ---------- 실뭉치 나무 ----------
def tree(x, y, s, c):
    return ('<g transform="translate(%s %s) scale(%s)">' % (f(x), f(y), s) + shadow(42, 11)
            + '<path d="M0 0V-58" stroke="#8A5A3C" stroke-width="22" stroke-linecap="round"/><path d="M0 0V-58" stroke="#B37F57" stroke-width="15" stroke-linecap="round"/>'
            + ball(0, -104, 56, c, sh=False) + '</g>')


# ---------- 털모자 집 (앱 마을의 집 모양 그대로) ----------
def hut(x, y, s, c, lit=True, rot=0):
    d, l = dk(c, .3), lt(c, .5)
    o = '<g transform="translate(%s %s) rotate(%s) scale(%s)">' % (f(x), f(y), rot, s) + shadow(62, 11)
    o += '<path d="M-50-24C-58-96-30-124 0-124S58-96 50-24Z" fill="%s" stroke="%s" stroke-width="3.4"/>' % (c, d)
    o += '<path d="M-34-34C-40-84-22-112-10-118M-12-32C-14-80-8-108-3-120M12-32C14-80 8-108 3-120M34-34C40-84 22-112 10-118" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round" opacity=".75"/>' % l
    o += '<path d="M-46-34H46Q60-34 60-18T46-2H-46Q-60-2-60-18T-46-34Z" fill="%s" stroke="%s" stroke-width="3.4"/>' % (l, d)
    o += '<path d="%s" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round" opacity=".45"/>' % (''.join('M%d-26v16' % q for q in (-46, -36, -27, 27, 36, 46)), d)
    o += '<path d="%s" fill="%s" stroke="%s" stroke-width="3.2"/>' % (scallop(0, -131, 15, 10, .26), l, d)
    o += '<path d="M-17 0V-26Q-17-46 0-46T17-26V0Z" fill="#A8714B" stroke="#7A4A36" stroke-width="3.2"/><circle cx="8" cy="-19" r="2.8" fill="#FFE9B0"/>'
    o += '<circle cx="0" cy="-76" r="14" fill="%s" stroke="%s" stroke-width="3.2"/><path d="M0-89v26M-13-76h26" fill="none" stroke="%s" stroke-width="2.6"/>' % ('#FFE08A' if lit else '#BFD6E4', d, d)
    return o + '</g>'


# ---------- 메리야스 편물: 코 하나하나를 V로 ----------
def fabric(clipd, x0, x1, y0, y1, sw, sh, rowcol, yoff=None, edge=None, ew=5, r0=0):
    i = uid()
    yoff = yoff or (lambda x, t: 0)
    rows = int((y1 - y0) / sh) + 2
    cols = int((x1 - x0) / sw) + 2
    band, vs = {}, {}
    for r in range(-1, rows):
        c = rowcol(r + r0)
        t = max(0, min(1, r / max(1, rows - 2)))
        y = y0 + r * sh
        bd = ''
        for q in range(cols + 1):
            x = x0 + q * sw
            bd += ('M' if q == 0 else 'L') + '%s %s' % (f(x), f(y + sh * .5 + yoff(x, t)))
        band.setdefault(dk(c, .2), []).append(bd)
        vd = ''
        for q in range(cols):
            x = x0 + q * sw
            a, b, e = x + sw * .14, x + sw * .5, x + sw * .86
            vd += 'M%s %sL%s %sL%s %s' % (f(a), f(y + yoff(a, t)), f(b), f(y + sh * 1.02 + yoff(b, t)), f(e), f(y + yoff(e, t)))
        vs.setdefault(c, []).append(vd)
    o = '<clipPath id="%s"><path d="%s"/></clipPath><g clip-path="url(#%s)" fill="none" stroke-linejoin="round">' % (i, clipd, i)
    for c, l in band.items():
        o += '<path d="%s" stroke="%s" stroke-width="%s"/>' % (''.join(l), c, f(sh * 1.25))
    for c, l in vs.items():
        o += '<path d="%s" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (''.join(l), c, f(sw * .34))
    o += '</g>'
    if edge:
        o += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (clipd, edge, f(ew))
    return o


# ---------- 꼬물이 ----------
SHAPES = {
    'gourd': dict(d='M-52-182C-90-200-96-300 0-304C96-300 90-200 52-182C44-176 50-168 60-162C130-120 130 0 0 0C-130 0-130-120-60-162C-50-168-44-176-52-182Z', top=-304, fy=-236, hw=62),
    'egg': dict(d='M0-284C72-284 114-192 114-112C114-30 70 0 0 0C-70 0-114-30-114-112C-114-192-72-284 0-284Z', top=-284, fy=-196, hw=72),
    'bean': dict(d='M-6-296C70-300 104-236 96-170C92-140 122-110 118-70C112-14 60 0 0 0C-62 0-116-16-118-76C-120-116-92-140-94-178C-98-240-66-294-6-296Z', top=-296, fy=-222, hw=66),
}
NA = (-58, -95, 0, -128)   # 바늘: 손 자리 → 두 바늘이 엇갈리는 자리
SL = 33 / 58


def hat(kind, T, hw, c, fy):
    d, l = dk(c, .32), lt(c, .45)
    if kind == 'bobble':
        o = '<path d="M%s %sC%s %s %s %s %s %sZ" fill="%s" stroke="%s" stroke-width="7" stroke-linejoin="round"/>' % (f(-hw - 6), T + 36, f(-hw - 10), T - 44, f(hw + 10), T - 44, f(hw + 6), T + 36, c, OUT)
        o += '<path d="M%s %sQ%s %s %s %sM0 %sV%sM%s %sQ%s %s %s %s" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" opacity=".8"/>' % (f(-hw * .5), T + 22, f(-hw * .5), T - 6, f(-hw * .22), T - 18, T + 22, T - 20, f(hw * .5), T + 22, f(hw * .5), T - 6, f(hw * .22), T - 18, l)
        o += '<rect x="%s" y="%s" width="%s" height="26" rx="13" fill="%s" stroke="%s" stroke-width="7"/>' % (f(-hw - 13), T + 22, f(2 * hw + 26), l, OUT)
        o += '<path d="%s" fill="none" stroke="%s" stroke-width="3.5" stroke-linecap="round" opacity=".5"/>' % (''.join('M%s %sv10' % (f(q * hw / 3), T + 30) for q in range(-3, 4)), d)
        o += '<path d="%s" fill="%s" stroke="%s" stroke-width="6.5"/>' % (scallop(0, T - 36, 19, 9, .3), l, OUT)
        return o
    if kind == 'beret':
        o = '<path d="M-4 %sq-4-18 8-24" fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (T - 6, OUT)
        o += '<ellipse cx="6" cy="%s" rx="%s" ry="27" transform="rotate(-9 0 %s)" fill="%s" stroke="%s" stroke-width="7"/>' % (T + 16, f(hw + 12), T + 16, c, OUT)
        o += '<path d="M%s %sQ0 %s %s %s" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" opacity=".7"/>' % (f(-hw * .5), T + 8, T - 6, f(hw * .6), T + 2, l)
        return o
    if kind == 'sprout':
        o = '<path d="M0 %sV%s" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (T + 2, T - 16, OUT)
        for sx in (-1, 1):
            o += '<path d="M0 %sC%s %s %s %s %s %sC%s %s %s %s 0 %sZ" fill="%s" stroke="%s" stroke-width="6.5" stroke-linejoin="round"/>' % (
                T - 14, -12 * sx, T - 48, -46 * sx, T - 56, -56 * sx, T - 46, -46 * sx, T - 20, -18 * sx, T - 12, T - 14, c if sx < 0 else lt(c, .2), OUT)
        return o
    if kind == 'muff':
        o = '<path d="M%s %sC%s %s %s %s %s %s" fill="none" stroke="%s" stroke-width="16" stroke-linecap="round"/>' % (f(-hw - 6), fy - 6, f(-hw - 6), T - 30, f(hw + 6), T - 30, f(hw + 6), fy - 6, OUT)
        o += '<path d="M%s %sC%s %s %s %s %s %s" fill="none" stroke="%s" stroke-width="8" stroke-linecap="round"/>' % (f(-hw - 6), fy - 6, f(-hw - 6), T - 30, f(hw + 6), T - 30, f(hw + 6), fy - 6, d)
        for sx in (-1, 1):
            o += '<path d="%s" fill="%s" stroke="%s" stroke-width="6.5"/>' % (scallop(sx * (hw + 8), fy - 2, 21, 9, .26), c, OUT)
        return o
    return ''


def gg_body(shape='gourd', col='#FFFFFF', hk=None, hc='#EE93A6', sh=True, mood=0):
    S = SHAPES[shape]
    i = uid()
    fy = S['fy']
    o = shadow(108, 20, 2) if sh else ''
    o += '<clipPath id="%s"><path d="%s"/></clipPath>' % (i, S['d'])
    o += '<path d="%s" fill="%s"/><g clip-path="url(#%s)"><path d="%s" fill="%s" transform="translate(-13 -11)"/>' % (S['d'], mix(col, '#B99AB8', .42), i, S['d'], col)
    o += '<ellipse cx="-34" cy="%s" rx="20" ry="11" fill="#fff" opacity=".7" transform="rotate(-28 -34 %s)"/></g>' % (S['top'] + 34, S['top'] + 34)
    o += '<path d="%s" fill="none" stroke="%s" stroke-width="8" stroke-linejoin="round"/>' % (S['d'], OUT)
    for sx in (-1, 1):
        o += '<ellipse cx="%s" cy="%s" rx="14" ry="9" fill="#F58FA0" opacity=".75"/>' % (48 * sx, fy + 17)
        if mood == 1:   # 웃는 눈
            o += '<path d="M%s %sq8-10 16 0" fill="none" stroke="%s" stroke-width="5.5" stroke-linecap="round"/>' % (26 * sx - 8, fy + 3, OUT)
        else:
            o += '<ellipse cx="%s" cy="%s" rx="7.5" ry="8.5" fill="%s"/><circle cx="%s" cy="%s" r="2.4" fill="#fff"/>' % (26 * sx, fy, OUT, 26 * sx + 2.5, fy - 3)
    o += '<path d="M-11 %sq11 11 22 0" fill="none" stroke="%s" stroke-width="5.5" stroke-linecap="round"/>' % (fy + 19, OUT)
    o += hat(hk, S['top'], S['hw'], hc, fy)
    return o


def piece_clip(bottom=-34):
    return 'M-60-85L0-119L60-85L58 %sQ58 %s 48 %sH-48Q-58 %s-58 %sZ' % (bottom - 10, bottom, bottom, bottom, bottom - 10)


def gg_piece(yc, bottom=-34, stripe=None):
    rc = (lambda r: yc) if not stripe else (lambda r: stripe[(r // 3) % len(stripe)])
    return fabric(piece_clip(bottom), -63, 63, -124, bottom, 12.6, 11, rc, lambda x, t: abs(x) * SL * (1 - min(1, t * 1.3)) , dk(yc, .45), 5)


def gg_hands(col, yc, to=None, hands=True):
    """바늘 둘, 바늘에 걸린 코, 마지막 코에서 나와 실뭉치로 가는 실, 손.
    to=(x,y): 실이 닿을 곳(꼬물이 기준 좌표)"""
    o = ''
    wood, wd = '#F1D7A4', '#9C6A3A'
    ang = math.degrees(math.atan(SL))
    for sx in (-1, 1):   # 바늘
        x0, y0, x1, y1 = -126 * sx, -56.3, 50 * sx, -156.5
        o += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="15" stroke-linecap="round"/><path d="M%s %sL%s %s" stroke="%s" stroke-width="8.5" stroke-linecap="round"/>' % (f(x0), y0, f(x1), y1, wd, f(x0), y0, f(x1), y1, wood)
        o += '<circle cx="%s" cy="%s" r="10.5" fill="#D98B5F" stroke="%s" stroke-width="4"/>' % (f(x0), y0, wd)
    # 코: 바늘을 감아 넘어가는 실 (편물 윗단에서 올라와 바늘 위를 넘는다)
    loops = []
    for sx in (-1, 1):
        for x in (12, 25, 38, 51):
            cx = x * sx
            cy = -128 + x * SL
            nx, ny = -sx * 0.49, -0.87
            loops.append((cx, cy, nx, ny, sx))
    last = None
    for cx, cy, nx, ny, sx in loops:
        d = 'M%s %sQ%s %s %s %s' % (f(cx - nx * 11), f(cy - ny * 11), f(cx + sx * 3.5), f(cy), f(cx + nx * 10), f(cy + ny * 10))
        if sx < 0 and abs(cx) == 12 and to:
            last = (cx, cy, nx, ny)
            continue
        o += strand(d, yc, 6.6, False)
    if to:
        cx, cy, nx, ny = last
        tx, ty = to[:2]
        d = 'M%s %sQ%s %s %s %s' % (f(cx - nx * 11), f(cy - ny * 11), f(cx - 3.5), f(cy), f(cx + nx * 10), f(cy + ny * 10))
        vx, vy = to[2:] if len(to) > 2 else ((-138 - tx) * .2, -max(40, abs(ty + 28) * .55))
        d += 'Q-34-184-90-118C-122-84-136-56 %s %s' % (f(-138), f(-28)) if 0 else 'Q-34-184-90-118C-126-78 %s %s %s %s' % (f(tx + vx), f(ty + vy), f(tx), f(ty))
        o += strand(d, yc, 6.6)
    if hands:
        for sx in (-1, 1):
            o += '<circle cx="%s" cy="-84" r="21" fill="%s" stroke="%s" stroke-width="7"/>' % (76 * sx, col, OUT)
            o += '<path d="M%s-90q%s 4 %s 12M%s-79q%s 3 %s 9" fill="none" stroke="%s" stroke-width="3.6" stroke-linecap="round" opacity=".55"/>' % (68 * sx, 7 * sx, 9 * sx, 67 * sx, 6 * sx, 7 * sx, OUT)
    return o


def gg(x, y, s, shape='gourd', col='#FFFFFF', hk=None, hc='#EE93A6', yc='#B4506B', ball_at=None, flip=False, mid=None, mood=0, bottom=-34, stripe=None, part='all', knit=True, sh=True):
    """꼬물이 하나. ball_at=(x,y) 화면 좌표: 실이 거기로 간다. mid: 몸과 손 사이에 끼울 그림(기본은 작은 편물)
    part: all / body(몸만) / front(편물·바늘·손만) — 사이에 다른 그림을 끼울 때"""
    to = None
    if ball_at:
        to = ((ball_at[0] - x) / s * (-1 if flip else 1), (ball_at[1] - y) / s)
        if len(ball_at) > 2:   # 실이 들어가는 방향(화면 기준)
            to += (ball_at[2] / s * (-1 if flip else 1), ball_at[3] / s)
    o = '<g transform="translate(%s %s) scale(%s %s)">' % (f(x), f(y), f(-s if flip else s), f(s))
    if part != 'front':
        o += gg_body(shape, col, hk, hc, mood=mood, sh=sh)
    if part != 'body':
        if knit:
            o += mid if mid is not None else gg_piece(yc, bottom, stripe)
            o += gg_hands(col, yc, to)
        else:   # 뜨지 않는 아이: 한 손 흔들기
            o += '<circle cx="-70" cy="-80" r="20" fill="%s" stroke="%s" stroke-width="7"/><circle cx="92" cy="-150" r="20" fill="%s" stroke="%s" stroke-width="7"/>' % (col, OUT, col, OUT)
    return o + '</g>'


# ---------- 땅 위 작은 것들 ----------
def tufts(pts, c):
    return '<path d="%s" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' % (''.join('M%s %sl9 11l9-11' % (f(x), f(y)) for x, y in pts), c)


def flower(x, y, c, s=1):
    o = '<g transform="translate(%s %s) scale(%s)">' % (f(x), f(y), s)
    for a in range(5):
        o += '<circle cx="%s" cy="%s" r="7" fill="%s"/>' % (f(math.cos(a * 1.2566) * 9), f(math.sin(a * 1.2566) * 9), c)
    return o + '<circle r="5.5" fill="#F5CB6B"/></g>'


def cr(pts, n=24):
    """점들을 부드럽게 잇는 곡선 위의 촘촘한 점들"""
    P = [pts[0]] + list(pts) + [pts[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for j in range(n):
            t = j / n
            out.append(tuple(.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t ** 3) for k in (0, 1)))
    out.append(tuple(pts[-1]))
    return out


def ribbon(pts, w0, w1, cols, per=8, n=7, edge='#8E3F58', start=0):
    """길처럼 놓인 긴 편물. pts[0]이 바늘 쪽(새 단), 끝이 시작코 쪽"""
    L = cr(pts, 40)
    acc = [0]
    for i in range(1, len(L)):
        acc.append(acc[-1] + math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]))
    tot = acc[-1]

    def at(u):
        u = max(0, min(tot, u))
        lo, hi = 0, len(acc) - 1
        while hi - lo > 1:
            m = (lo + hi) // 2
            if acc[m] <= u:
                lo = m
            else:
                hi = m
        t = (u - acc[lo]) / max(1e-6, acc[hi] - acc[lo])
        return (L[lo][0] + (L[hi][0] - L[lo][0]) * t, L[lo][1] + (L[hi][1] - L[lo][1]) * t)

    rows = []
    u = 0
    while u < tot:
        w = w0 + (w1 - w0) * (u / tot) ** .8
        a, b = at(u - 6), at(u + 6)
        tl = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
        tx, ty = (b[0] - a[0]) / tl, (b[1] - a[1]) / tl
        p = at(u)
        rows.append((p, (tx, ty), (-ty, tx), w))
        u += w * .095
    o = ''
    lp = [(p[0] - nn[0] * w / 2, p[1] - nn[1] * w / 2) for p, t, nn, w in rows]
    rp = [(p[0] + nn[0] * w / 2, p[1] + nn[1] * w / 2) for p, t, nn, w in rows]
    poly = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in lp + rp[::-1]) + 'Z'
    o += '<path d="%s" fill="#4d5a3a" opacity=".2" transform="translate(7 10)"/>' % poly
    band, vs = {}, {}
    for i in range(len(rows) - 1):
        c = cols[((i + start) // per) % len(cols)]
        band.setdefault(dk(c, .2), []).append('M%s %sL%s %sL%s %sL%s %sZ' % (f(lp[i][0]), f(lp[i][1]), f(rp[i][0]), f(rp[i][1]), f(rp[i + 1][0]), f(rp[i + 1][1]), f(lp[i + 1][0]), f(lp[i + 1][1])))
        p, t, nn, w = rows[i]
        st = w * .095
        d = ''
        for k in range(n):
            A = [lp[i][j] + (rp[i][j] - lp[i][j]) * ((k + .16) / n) for j in (0, 1)]
            B = [lp[i][j] + (rp[i][j] - lp[i][j]) * ((k + .5) / n) + t[j] * st * 1.02 for j in (0, 1)]
            C = [lp[i][j] + (rp[i][j] - lp[i][j]) * ((k + .84) / n) for j in (0, 1)]
            d += 'M%s %sL%s %sL%s %s' % (f(A[0]), f(A[1]), f(B[0]), f(B[1]), f(C[0]), f(C[1]))
        vs.setdefault((c, round(w / n * .34, 1)), []).append(d)
    i = uid()
    o += '<clipPath id="%s"><path d="%s"/></clipPath><g clip-path="url(#%s)">' % (i, poly, i)
    for c, l in band.items():
        o += '<path d="%s" fill="%s" stroke="%s" stroke-width="1.5"/>' % (''.join(l), c, c)
    for (c, sw), l in vs.items():
        o += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (''.join(l), c, sw)
    o += '</g>'
    for e in (lp, rp):
        o += '<path d="M%s" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' % ('L'.join('%s %s' % (f(x), f(y)) for x, y in e), edge)
    # 시작코 쪽 끝: 술
    p, t, nn, w = rows[-1]
    fr = ''
    for k in range(5):
        q = [lp[-1][j] + (rp[-1][j] - lp[-1][j]) * ((k + .5) / 5) for j in (0, 1)]
        fr += 'M%s %sl%s %s' % (f(q[0]), f(q[1]), f(t[0] * w * .42 + (k - 2) * 2), f(t[1] * w * .42))
    o += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (f(lp[-1][0]), f(lp[-1][1]), f(rp[-1][0]), f(rp[-1][1]), edge)
    o += '<path d="%s" fill="none" stroke="%s" stroke-width="8" stroke-linecap="round"/><path d="%s" fill="none" stroke="%s" stroke-width="4.5" stroke-linecap="round"/>' % (fr, edge, fr, cols[((len(rows) + start) // per) % len(cols)])
    return o


def svg(body, bg):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="%d" height="%d" fill="%s"/>%s</svg>' % (W, H, W, H, W, H, bg, body)
