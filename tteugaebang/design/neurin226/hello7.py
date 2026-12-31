# -*- coding: utf-8 -*-
# hello7.py : 여는 화면용 느린이. (1) 뜨는 모습 520x560 (art213m/gen3.py 의 knit·fab·kid_svg 그대로) → w/여는-N.png
#             (2) 가운데용 hello-h7.png(길로 이어지는 이음 조각) · 작은 자리용 hello-k7.png (art212h/kids.py 와 같은 식)
import os, re, math, sys, json, random
HERE = os.path.dirname(os.path.abspath(__file__)); SP = os.path.dirname(HERE)
__file__ = os.path.join(SP, 'art213m', 'gen3.py')
exec(open(__file__).read().rsplit('\nmain3()', 1)[0])
__file__ = os.path.join(HERE, 'gen7.py')
exec(open(__file__).read().rsplit("\nif __name__ == '__main__':", 1)[0])
OUT = HERE; W_ = os.path.join(HERE, 'w')
S7 = 1.36                      # 원화 칸 → 그림 px (여섯은 키를 500px 에 맞췄지만 느린이는 옆으로 길어 폭에 맞춘다)
W7, FX7 = 570, 306             # 그림 폭과 발 기준점 x (몸이 길어 그림이 여섯보다 50px 넓다. 앱은 발 기준점으로 놓으므로 폭이 달라도 된다)
KX, KY, KN = 282, 333, .95     # 바늘 가운데, 바늘 길이 배율
SP7, LW7, NW7, KR7, HR7 = 37, 10, 11, 12, 12     # 코 간격, 코 실 굵기, 바늘 굵기, 구슬·손 크기: 다른 아이들(배율 1.2 안팎)만큼 굵게
FCX, HW = 264, 54              # 가운데용: 편물 아래 끝 가운데 x, 반폭(길 시작점보다 왼쪽에 오도록 왼쪽으로 흘린다)
FCK, HWK, DK = 268, 50, 31     # 작은 자리용: 편물이 발밑 풀밭으로 DK 만큼 더 내려와 깔린다(짧으면 뜨개로 안 읽힌다)
CX7 = FCX - (566 - 520) / .78 / S7   # 편물 아래 끝이 배경 x 566 쯤(길 시작 574 의 바로 왼쪽)에 오게 하는 발 기준 x. 더 왼쪽이면 실뭉치가 왼쪽 작은 아이와 붙는다
YARN = 'M214,270 C236,286 246,312 234,332 C226,344 214,350 203,348'
HK7 = 560, 610                 # 그림 높이: 가운데용 밑그림, 작은 자리용 밑그림

def knit7(p, cx, cy, kn, col, cold, fcx, foot, hw, knobs, handcol, yarn_d, pf):
    """느린이 뜨개: gen3.py 의 knit 과 같은 생김새. 몸이 낮아 바늘은 짧게(kn) 두되, 코·바늘·구슬 굵기는 줄이지 않는다
    (줄이면 작은 자리에서 코 빛깔이 먹선에 묻힌다)."""
    A = (cx - 108 * kn, cy + 22 * kn, cx + 76 * kn, cy - 12 * kn)
    B = (cx + 110 * kn, cy + 28 * kn, cx + 2 * kn, cy - 27 * kn)
    yA = lambda x: A[1] + (x - A[0]) * (A[3] - A[1]) / (A[2] - A[0])
    o = yarn(yarn_d, col, 5.5) if yarn_d else ''
    o += fab(p, (cx - 56 * kn, yA(cx - 56 * kn) + 6), (cx + 54 * kn, yA(cx + 54 * kn) + 6), fcx, foot, hw, col, cold, pf)
    o += needle(B[0], B[1], B[2], B[3], knobs[1], KR7, NW7)
    o += needle(A[0], A[1], A[2], A[3], knobs[0], KR7, NW7)
    ux, uy = A[2] - A[0], A[3] - A[1]; L = math.hypot(ux, uy); ux /= L; uy /= L; nx, ny = -uy, ux
    for xo in (-SP7, 0, SP7):
        x = cx + xo; y = yA(x); hw2 = 8.5
        a = (x - ux * hw2 + nx * 20, y - uy * hw2 + ny * 20); b = (x + ux * hw2 + nx * 20, y + uy * hw2 + ny * 20)
        c1 = (x - ux * hw2 * 1.35 - nx * 21, y - uy * hw2 * 1.35 - ny * 21); c2 = (x + ux * hw2 * 1.35 - nx * 21, y + uy * hw2 * 1.35 - ny * 21)
        d = 'M%.1f,%.1f C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (a + c1 + c2 + b)
        o += line(d, LW7 + 8.5) + line(d, LW7, col)
    o += hand(cx - 84 * kn, yA(cx - 84 * kn) - 1, handcol, -1, HR7) + hand(cx + 90 * kn, cy + 18 * kn, handcol, 1, HR7)
    return o

def N_o(p='N', small=False):
    # 몸은 원화 그대로. 작은 자리용은 먹선을 굵히는 손질(MaxFilter)에 실 끝의 주황·더듬이의 크림이 묻히지 않게 그 둘의 빛깔 굵기만 키운다
    o = N(p=p, yw=10, aw=(18.5, 10)) if small else N(p=p)
    o += knit7(p, KX, KY, KN, OR, OD, FCK if small else FCX, FOOTN + (DK if small else 0), HWK if small else HW,
               ('#E4575F', '#7DB9EA'), CR, YARN, .3 if small else .2)
    return o
T7 = lambda x, y: (FX7 + (x - CX7) * S7, 520 - (FOOTN - y) * S7)

def kid7_svg(small=False):
    _cid[0] = 0
    H = HK7[1 if small else 0]
    body = widen(N_o('N', small), TARGET / (10 * S7))
    flt = ('<filter id="Nf" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="n"/>'
           '<feDisplacementMap in="SourceGraphic" in2="n" scale="11"/></filter>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><defs>%s</defs><g filter="url(#Nf)">'
            '<g transform="translate(%.1f,%.1f) scale(%.3f,%.3f)">%s</g></g></svg>' % (W7, H, W7, H, flt, FX7 - CX7 * S7, 520 - FOOTN * S7, S7, S7, body))

def hello_src():
    with Shot() as S:
        for small in (False, True):
            sv = kid7_svg(small)
            n = '여는-Nk' if small else '여는-N'
            open(os.path.join(W_, n + '.svg'), 'w').write(sv)
            S.png1(sv, os.path.join(W_, n + '.png'), W7, HK7[1 if small else 0])
    print('CX7 %.1f  편물 끝 그림 x %.0f..%.0f  배경 x %.0f' % (CX7, T7(FCX - HW, 0)[0], T7(FCX + HW, 0)[0], 520 + (T7(FCX, 0)[0] - FX7) * .78))

# ---- 이음 조각과 작은 그림 (kids.py)
from PIL import Image, ImageFilter, ImageChops
rd = json.load(open(os.path.join(SP, 'art212h', 'road.json')))
INK_, PINK_, PINKD_ = '#2A2222', '#EC8FA6', '#C0607C'
HXY = (520, 1400)
def joint(n=7, mul=1.0, fxy=(FX7, 520)):
    src = os.path.join(W_, '여는-N.png')
    fx, fy = fxy
    Lq = T7(FCX - HW, FOOTN); Rq = T7(FCX + HW, FOOTN)
    fab_ = ((round(Lq[0]), 518), (round(Rq[0]), 518), (0, 1))
    K = .78 * mul; BLW = rd['lw'] / K; BI = rd['ink']
    p, t, nn, w = rd['row']
    f = lambda v: '%.1f' % v
    mixc = lambda a, b, u: '#' + ''.join('%02x' % round(int(a[i:i + 2], 16) * (1 - u) + int(b[i:i + 2], 16) * u) for i in (1, 3, 5))
    def bez(P0, d0, P3, d3, n=26):
        L = math.hypot(P3[0] - P0[0], P3[1] - P0[1]) * .42
        P1 = (P0[0] + d0[0] * L, P0[1] + d0[1] * L); P2 = (P3[0] - d3[0] * L, P3[1] - d3[1] * L)
        return [tuple((1 - u) ** 3 * P0[j] + 3 * (1 - u) ** 2 * u * P1[j] + 3 * (1 - u) * u * u * P2[j] + u ** 3 * P3[j] for j in (0, 1)) for u in [i / n for i in range(n + 1)]]
    im = Image.open(src).convert('RGBA'); W, H = im.size
    fr = lambda q: ((q[0] - HXY[0]) / K + fx, (q[1] - HXY[1]) / K + fy)
    E1 = fr((p[0] - nn[0] * w / 2, p[1] - nn[1] * w / 2)); E2 = fr((p[0] + nn[0] * w / 2, p[1] + nn[1] * w / 2))
    R = random.Random(n)
    Lp, Rp, d = fab_
    dd = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
    A, B = (E1, E2) if dd(Lp, E1) + dd(Rp, E2) < dd(Lp, E2) + dd(Rp, E1) else (E2, E1)
    ext = lambda q: (q[0] + t[0] * 3, q[1] + t[1] * 3)
    le, re_ = bez(Lp, d, ext(A), t), bez(Rp, d, ext(B), t)
    back = 22
    up = lambda q: (q[0] - d[0] * back, q[1] - d[1] * back)
    poly = [up(Lp)] + le + re_[::-1] + [up(Rp)]
    pd = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in poly) + 'Z'
    m_ = int(len(le) * .6)
    sd = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in [up(Lp)] + le[:m_] + re_[:m_][::-1] + [up(Rp)]) + 'Z'
    g = '<path d="%s" fill="#4d5a3a" opacity=".16" transform="translate(8 12)"/>' % sd
    g += '<path d="%s" fill="%s"/><clipPath id="c"><path d="%s"/></clipPath><g clip-path="url(#c)">' % (pd, PINK_, pd)
    xs = [q[0] for q in poly]; ys = [q[1] for q in poly]
    x = min(xs) - (max(ys) - min(ys)) * 1.7 - 10
    while x < max(xs) + 20:
        g += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="5.8" stroke-linecap="round" opacity=".5"/>' % (f(x + R.uniform(-3, 3)), f(max(ys) + 10), f(x + (max(ys) - min(ys) + 20) * 1.7), f(min(ys) - 10), mixc(PINK_, '#ffffff', .4))
        x += 14 + R.uniform(0, 6)
    g += '</g>'
    for u in (.3, .72):
        i = round(u * (len(le) - 1)); a, b = le[i], re_[i]
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        cr = (b[0] - a[0]) * d[1] - (b[1] - a[1]) * d[0]
        for v in (.22, .5, .78):
            cx, cy = a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v
            g += '<path d="M-8 -6L0 7L9 -7" transform="translate(%s %s) rotate(%s)" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' % (f(cx), f(cy), f(ang + (180 if cr < 0 else 0)), PINKD_)
    for e in (le, re_):
        for i in range(len(e) - 1):
            u = i / (len(e) - 2); v = max(0, (u - .25) / .75)
            g += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (f(e[i][0]), f(e[i][1]), f(e[i + 1][0]), f(e[i + 1][1]), mixc(INK_, BI, v), f(15 - (15 - BLW) * v))
    CW, CHh = int(max(W, max(xs) + 30)), int(max(H, max(ys) + 34))
    import base64
    b64 = 'data:image/png;base64,' + base64.b64encode(open(src, 'rb').read()).decode()
    hp = os.path.join(OUT, 'hello-h%d.png' % n); kp = os.path.join(OUT, 'hello-k%d.png' % n)
    with Shot() as S:
        S.png1('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s<image href="%s" x="0" y="0" width="%d" height="%d"/></svg>' % (CW, CHh, CW, CHh, g, b64, W, H), hp, CW, CHh)
        # 작은 자리용: 편물이 더 긴 밑그림에 아랫단을 둥글게 막는다
        srck = os.path.join(W_, '여는-Nk.png'); Hk = HK7[1]
        Lk = (T7(FCK - HWK, 0)[0], 518 + DK * S7); Rk = (T7(FCK + HWK, 0)[0], 518 + DK * S7)
        cd = 'M%s %sC%s %s %s %s %s %s' % (f(Lk[0]), f(Lk[1] - 6), f(Lk[0]), f(Lk[1] + 26), f(Rk[0]), f(Rk[1] + 26), f(Rk[0]), f(Rk[1] - 6))
        cap = '<path d="%sZ" fill="%s"/><path d="%s" fill="none" stroke="%s" stroke-width="15" stroke-linecap="round"/>' % (cd, PINK_, cd, INK_)
        b64k = 'data:image/png;base64,' + base64.b64encode(open(srck, 'rb').read()).decode()
        S.png1('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s<image href="%s" x="0" y="0" width="%d" height="%d"/></svg>' % (W, Hk, W, Hk, cap, b64k, W, Hk), os.path.join(W_, '_k.png'), W, Hk)
    Image.open(hp).convert('RGBA').quantize(colors=255, method=2).save(hp, optimize=True)
    k = Image.open(os.path.join(W_, '_k.png')).convert('RGBA')
    r, gg, b, a = k.split()
    ink = Image.eval(ImageChops.lighter(ImageChops.lighter(r, gg), b), lambda v: 255 if v < 80 else 0)
    ink = ImageChops.multiply(ink, a).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(.8))
    k.paste(Image.new('RGBA', k.size, INK_), (0, 0), ink)
    k = k.resize((k.width // 2, k.height // 2), Image.LANCZOS)
    k.quantize(colors=255, method=2).save(kp, optimize=True)
    out = {}
    for q in (hp, kp):
        im = Image.open(q); out[os.path.basename(q)] = dict(size=im.size, mode=im.mode, kb=round(os.path.getsize(q) / 1024.0, 1), bbox=im.convert('RGBA').getbbox())
    out['fab'] = fab_; out['canvas'] = (CW, CHh)
    print(json.dumps(out, ensure_ascii=False))

if __name__ == '__main__':
    hello_src(); joint()
