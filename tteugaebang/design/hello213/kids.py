# 아이 그림 → 가운데용(hello-h*.png: 이음 조각 붙임)과 작은 자리용(hello-k*.png: 편물 끝 마감, 먹선 굵게, 절반 크기)
# python3 kids.py   (원화는 ../art213m/여는-A~F.png 를 읽기만 한다. 얼굴·몸은 건드리지 않는다)
import json, math, random, os, subprocess
from PIL import Image, ImageFilter, ImageChops
CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
K = .78                       # 가운데 주인공: 그림 px → 배경 px
HX, HY = 520, 1400            # 배경에서 주인공 발 자리
rd = json.load(open('road.json'))
INK, PINK, PINKD = '#2A2222', '#EC8FA6', '#C0607C'
BI, BLW = rd['ink'], rd['lw'] / K
# 이름, 원화, 발 기준점(fx,fy), 편물 끝(왼쪽 선 끝, 오른쪽 선 끝, 흐르는 방향) 또는 None(몸 밑에서 길이 나옴)
KIDS = [('덜뜬이', '../art213m/여는-A.png', (260, 520), ((185, 516), (332, 516), (0, 1)), 1),
        ('모자집 도토리', '../art213m/여는-B.png', (260, 520), ((185, 518), (327, 518), (0, 1)), 1),
        ('소매', '../art213m/여는-C.png', (260, 520), ((189, 518), (331, 518), (0, 1)), 1),
        ('실나무', '../art213m/여는-D.png', (260, 520), ((186, 518), (333, 518), (0, 1)), 1),
        ('바늘도치', '../art213m/여는-E.png', (260, 520), ((33, 518), (133, 518), (0, 1)), 1.08),   # 키가 낮아 전체 배율만 조금 올림
        ('자투리', '../art213m/여는-F.png', (260, 520), ((188, 518), (333, 518), (0, 1)), 1)]
f = lambda v: '%.1f' % v
mixc = lambda a, b, u: '#' + ''.join('%02x' % round(int(a[i:i + 2], 16) * (1 - u) + int(b[i:i + 2], 16) * u) for i in (1, 3, 5))
p, t, nn, w = rd['row']


def shot(svg, out, W, H):
    subprocess.run([CH, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--default-background-color=00000000', '--window-size=%d,%d' % (W, H), '--screenshot=' + os.path.abspath(out), 'file://' + os.path.abspath(svg)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def bez(P0, d0, P3, d3, n=26):
    L = math.hypot(P3[0] - P0[0], P3[1] - P0[1]) * .42
    P1 = (P0[0] + d0[0] * L, P0[1] + d0[1] * L); P2 = (P3[0] - d3[0] * L, P3[1] - d3[1] * L)
    return [tuple((1 - u) ** 3 * P0[j] + 3 * (1 - u) ** 2 * u * P1[j] + 3 * (1 - u) * u * u * P2[j] + u ** 3 * P3[j] for j in (0, 1)) for u in [i / n for i in range(n + 1)]]


meta = []
for n, (name, src, (fx, fy), fab, mul) in enumerate(KIDS, 1):
    K = .78 * mul; BLW = rd['lw'] / K
    if not os.path.exists(src):          # 원화가 아직 없으면 임시 그림
        src = 'tmp-kid-%d.png' % n
    im = Image.open(src).convert('RGBA'); W, H = im.size
    fr = lambda q: ((q[0] - HX) / K + fx, (q[1] - HY) / K + fy)      # 배경 px → 이 그림의 px
    E1 = fr((p[0] - nn[0] * w / 2, p[1] - nn[1] * w / 2)); E2 = fr((p[0] + nn[0] * w / 2, p[1] + nn[1] * w / 2))
    R = random.Random(n)
    hidden = fab is None
    Lp, Rp, d = fab or ((fx - 72, fy - 4), (fx + 72, fy - 4), (0, 1))
    dd = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
    A, B = (E1, E2) if dd(Lp, E1) + dd(Rp, E2) < dd(Lp, E2) + dd(Rp, E1) else (E2, E1)
    ext = lambda q: (q[0] + t[0] * 3, q[1] + t[1] * 3)
    le, re_ = bez(Lp, d, ext(A), t), bez(Rp, d, ext(B), t)
    back = 60 if hidden else 22
    up = lambda q: (q[0] - d[0] * back, q[1] - d[1] * back)
    poly = [up(Lp)] + le + re_[::-1] + [up(Rp)]
    pd = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in poly) + 'Z'
    m_ = int(len(le) * .6)      # 그림자는 길 쪽 끝까지 가지 않게(배경 길 위에 얹히면 이음매가 어두워진다)
    sd = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in [up(Lp)] + le[:m_] + re_[:m_][::-1] + [up(Rp)]) + 'Z'
    g = '<path d="%s" fill="#4d5a3a" opacity=".16" transform="translate(8 12)"/>' % sd
    g += '<path d="%s" fill="%s"/><clipPath id="c"><path d="%s"/></clipPath><g clip-path="url(#c)">' % (pd, PINK, pd)
    xs = [q[0] for q in poly]; ys = [q[1] for q in poly]
    x = min(xs) - (max(ys) - min(ys)) * 1.7 - 10
    while x < max(xs) + 20:
        g += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="5.8" stroke-linecap="round" opacity=".5"/>' % (f(x + R.uniform(-3, 3)), f(max(ys) + 10), f(x + (max(ys) - min(ys) + 20) * 1.7), f(min(ys) - 10), mixc(PINK, '#ffffff', .4))
        x += 14 + R.uniform(0, 6)
    g += '</g>'
    for u in (.3, .72):
        i = round(u * (len(le) - 1)); a, b = le[i], re_[i]
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        cr = (b[0] - a[0]) * d[1] - (b[1] - a[1]) * d[0]
        for v in (.22, .5, .78):
            cx, cy = a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v
            g += '<path d="M-8 -6L0 7L9 -7" transform="translate(%s %s) rotate(%s)" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' % (f(cx), f(cy), f(ang + (180 if cr < 0 else 0)), PINKD)
    for e in (le, re_):      # 굵은 먹선 → 길의 선 굵기·색으로 서서히
        for i in range(len(e) - 1):
            u = i / (len(e) - 2); v = max(0, (u - .25) / .75)
            g += '<path d="M%s %sL%s %s" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (f(e[i][0]), f(e[i][1]), f(e[i + 1][0]), f(e[i + 1][1]), mixc(INK, BI, v), f(15 - (15 - BLW) * v))
    CW, CHh = int(max(W, max(xs) + 30)), int(max(H, max(ys) + 34))
    open('_j.svg', 'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s<image href="%s" x="0" y="0" width="%d" height="%d"/></svg>' % (CW, CHh, CW, CHh, g, os.path.abspath(src), W, H))
    shot('_j.svg', 'hello-h%d.png' % n, CW, CHh)
    Image.open('hello-h%d.png' % n).save('hello-h%d.png' % n, optimize=True)
    # 작은 자리용: 편물 끝을 둥글게 마감(바닥에 닿아 끝남) + 먹선만 굵게 + 절반 크기
    cap = ''
    if fab:
        cd = 'M%s %sC%s %s %s %s %s %s' % (f(Lp[0]), f(Lp[1] - 6), f(Lp[0] + d[0] * 30), f(Lp[1] + d[1] * 30), f(Rp[0] + d[0] * 30), f(Rp[1] + d[1] * 30), f(Rp[0]), f(Rp[1] - 6))
        cap = '<path d="%sZ" fill="%s"/><path d="%s" fill="none" stroke="%s" stroke-width="15" stroke-linecap="round"/>' % (cd, PINK, cd, INK)
    open('_j.svg', 'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s<image href="%s" x="0" y="0" width="%d" height="%d"/></svg>' % (W, H + 20, W, H + 20, cap, os.path.abspath(src), W, H))
    shot('_j.svg', '_k.png', W, H + 20)
    k = Image.open('_k.png').convert('RGBA')
    r, gg, b, a = k.split()
    ink = Image.eval(ImageChops.lighter(ImageChops.lighter(r, gg), b), lambda v: 255 if v < 80 else 0)
    ink = ImageChops.multiply(ink, a).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(.8))
    k.paste(Image.new('RGBA', k.size, INK), (0, 0), ink)
    k = k.resize((k.width // 2, k.height // 2), Image.LANCZOS)
    k.save('hello-k%d.png' % n, optimize=True)
    meta.append({'name': name, 'h': ['hello-h%d.png' % n, fx, fy, mul], 'k': ['hello-k%d.png' % n, fx / 2, fy / 2, 2 * mul], 'size': [os.path.getsize('hello-h%d.png' % n), os.path.getsize('hello-k%d.png' % n)], 'tmp': src.startswith('tmp-')})
    print(n, name, (CW, CHh), meta[-1]['size'], 'TMP' if meta[-1]['tmp'] else '')
json.dump(meta, open('kids.json', 'w'), ensure_ascii=False)
for x in ('_j.svg', '_k.png'):
    os.remove(x)
