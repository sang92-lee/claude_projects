# -*- coding: utf-8 -*-
# 바늘도치 = 1차 원화 그대로(E-바늘도치.svg) + 앞발·뜨개만 얹기.  자투리 = 받은 큰그림 그대로 + 뜨개만 얹기.
import os, re, math, glob
OUT = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(OUT, 'gen.py')).read().rsplit('\nmain()', 1)[0])
OUT = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(OUT)
BG = os.path.join(ROOT, 'art212h', 'hello-bg.jpg')
CR, LILA, LILAD, PINK, PINKD = '#FFEBCB', '#B592DC', '#7E5BB0', '#EC8FA6', '#C9547A'

def inner_of(path):
    s = open(path).read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    return vb, s[s.index('>') + 1:s.rindex('</svg>')]

EVB, EIN = inner_of(os.path.join(OUT, 'E-바늘도치.svg'))
FVB, FIN = inner_of([x for x in glob.glob(os.path.join(ROOT, 'art213r', '*.svg')) if '자투리' in x and '큰그림' in x][0])
FLT = ('<filter id="%s" x="-10%%" y="-10%%" width="120%%" height="120%%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="n"/>'
       '<feDisplacementMap in="SourceGraphic" in2="n" scale="7"/></filter>')

def stitch(x, y, ux, uy, col, hw=6.5, leg=16, cw=7):
    nx, ny = -uy, ux
    a = (x - ux * hw + nx * leg, y - uy * hw + ny * leg); b = (x + ux * hw + nx * leg, y + uy * hw + ny * leg)
    c1 = (x - ux * hw * 1.35 - nx * (leg + 1), y - uy * hw * 1.35 - ny * (leg + 1)); c2 = (x + ux * hw * 1.35 - nx * (leg + 1), y + uy * hw * 1.35 - ny * (leg + 1))
    d = 'M%.1f,%.1f C%.1f,%.1f %.1f,%.1f %.1f,%.1f' % (a + c1 + c2 + b)
    return line(d, cw + 8) + line(d, cw, col)

def paw(x, y, r=9):
    return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s" stroke="%s" stroke-width="6.5"/>' % (x, y, r, r * .85, CR, INK)

def hog_kit(frame=0, knit=True, pfx='k'):
    """only what is laid on top of the original drawing: two paws, two short needles, 3 stitches, a bit of fabric."""
    if not knit:
        return ''
    A = (20, 350, 100, 328)
    B = [(128, 366, 70, 318), (130, 361, 66, 323), (125, 370, 75, 314)][frame]
    yA = lambda x: A[1] + (x - A[0]) * (A[3] - A[1]) / (A[2] - A[0])
    L = math.hypot(A[2] - A[0], A[3] - A[1]); ux, uy = (A[2] - A[0]) / L, (A[3] - A[1]) / L
    o = ''
    poly = 'M30,345 L94,337 L102,377 L22,377Z'
    o += '<path d="%s" fill="%s"/>' % (poly, LILA)
    o += '<path d="M25,362 Q62,366 99,360 L102,377 L22,377Z" fill="%s"/>' % PINK
    o += line('M30,345 L22,377', 8) + line('M94,337 L102,377', 8) + line('M26,362 Q62,366 98,360', 4, PINKD)
    o += vst(48, 356, LILAD, .6, 4) + vst(76, 353, LILAD, .6, 4)
    o += line('M%s,%s L%s,%s' % B, 13) + line('M%s,%s L%s,%s' % B, 6, '#EDB45C') + '<circle cx="%s" cy="%s" r="8" fill="#FFD35C" stroke="%s" stroke-width="6"/>' % (B[0], B[1], INK)
    o += line('M%s,%s L%s,%s' % A, 13) + line('M%s,%s L%s,%s' % A, 6, '#EDB45C') + '<circle cx="%s" cy="%s" r="8" fill="#E4575F" stroke="%s" stroke-width="6"/>' % (A[0], A[1], INK)
    for x in (40, 62, 84):
        o += stitch(x, yA(x), ux, uy, LILA)
    dy = [0, -3, 3][frame]
    o += paw(101, 331) + paw(119, 357 + dy)
    return '<defs>%s</defs><g filter="url(#%s)">%s</g>' % (FLT % (pfx + 'r'), pfx + 'r', o)

def hog(S, x0, y0, W, H, frame=0, knit=True, extra_under='', extra_over='', vb=None, pfx='h'):
    inner = EIN.replace('"Er"', '"%sEr"' % pfx).replace('#Er)', '#%sEr)' % pfx).replace('"Es"', '"%sEs"' % pfx)
    inner = re.sub(r'Ec(\d+)', lambda m: '%sEc%s' % (pfx, m.group(1)), inner)
    body = '<svg x="%s" y="%s" width="%s" height="%s" viewBox="%s">%s%s%s%s</svg>' % (x0, y0, 400 * S, 400 * S, EVB, extra_under, inner, hog_kit(frame, knit, pfx + 'k'), extra_over)
    return '<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="%s">%s</svg>' % (W, H, vb or '0 0 %s %s' % (W, H), body)

# ------------------------------------------------------------------ 자투리: 원본 + 뜨개
def jat_kit(pfx='j'):
    BL, BLD = '#7DB9EA', '#4C86BD'
    A = (112, 250, 246, 226); B = (292, 252, 196, 214)
    yA = lambda x: A[1] + (x - A[0]) * (A[3] - A[1]) / (A[2] - A[0])
    L = math.hypot(A[2] - A[0], A[3] - A[1]); ux, uy = (A[2] - A[0]) / L, (A[3] - A[1]) / L
    o = line('M352,198 C330,176 300,214 240,230', 12) + line('M352,198 C330,176 300,214 240,230', 5.5, BL)   # yarn from the blue scrap
    o += '<path d="M162,246 L242,232 L252,361 L148,361Z" fill="%s"/>' % BL
    o += line('M158,276 Q202,282 246,270', 13, '#FFD35C') + line('M156,302 Q202,308 248,298', 13, '#FFF7E8')
    o += '<path d="M152,326 Q200,332 250,324 L252,361 L148,361Z" fill="%s"/>' % PINK
    o += line('M162,246 L148,361', 9) + line('M242,232 L252,361', 9) + line('M153,326 Q200,332 249,324', 4.5, PINKD)
    for x in (172, 200, 228):
        o += vst(x, 346, PINKD, .8, 4.5) + vst(x, 262 - (x - 172) * .12, BLD, .8, 4.5)
    o += line('M%s,%s L%s,%s' % B, 16) + line('M%s,%s L%s,%s' % B, 8, '#EDB45C') + '<circle cx="%s" cy="%s" r="11" fill="#8FCB6B" stroke="%s" stroke-width="7"/>' % (B[0], B[1], INK)
    o += line('M%s,%s L%s,%s' % A, 16) + line('M%s,%s L%s,%s' % A, 8, '#EDB45C') + '<circle cx="%s" cy="%s" r="11" fill="#F58CA6" stroke="%s" stroke-width="7"/>' % (A[0], A[1], INK)
    for x in (176, 202, 228):
        o += stitch(x, yA(x), ux, uy, BL, hw=8, leg=18, cw=8)
    # its own hands again, same place and shape, so they sit over the needles
    o += '<ellipse cx="148" cy="240" rx="12" ry="10.2" fill="#FFF7E8" stroke="%s" stroke-width="7"/><ellipse cx="256" cy="238" rx="12" ry="10.2" fill="#FFF7E8" stroke="%s" stroke-width="7"/>' % (INK, INK)
    return '<defs>%s</defs><g filter="url(#%s)">%s</g>' % (FLT % (pfx + 'r'), pfx + 'r', o)

def jat(pfx='f', kit=True):
    S = 1.41
    inner = FIN.replace('"Fr"', '"%sFr"' % pfx).replace('#Fr)', '#%sFr)' % pfx).replace('"Fs"', '"%sFs"' % pfx)
    inner = re.sub(r'Fc(\d+)', lambda m: '%sFc%s' % (pfx, m.group(1)), inner)
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="520" height="560" viewBox="0 0 520 560"><svg x="%.1f" y="%.1f" width="%s" height="%s" viewBox="%s">%s%s</svg></svg>'
            % (260 - 200 * S, 520 - 371 * S, 400 * S, 400 * S, FVB, inner, jat_kit(pfx + 'k') if kit else ''))

SE = 1.275; EX0 = 5; EY0 = round(520 - 377 * SE, 1)
VS = 0.44
CUSH = ('<ellipse cx="200" cy="376" rx="150" ry="22" fill="#F7A6AE" stroke="%s" stroke-width="9"/>' % INK
        + line('M96,372 q104,14 208,0', 5, '#fff'))

def shots(pg, name, svgstr, w, h, omit=True):
    pg.set_viewport_size({'width': w, 'height': h})
    pg.set_content('<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block}</style>' + svgstr)
    pg.screenshot(path=os.path.join(OUT, name), omit_background=omit)

def main4():
    W = lambda n, s: open(os.path.join(OUT, n), 'w').write(s)
    items = {
        '여는-E': (hog(SE, EX0, EY0, 520, 560), 520, 560),
        '_원화-여는크기': (hog(SE, EX0, EY0, 520, 560, knit=False), 520, 560),
        '마을도치-서기': (hog(VS, 0, 0, 176, 176, knit=False), 176, 176),
        '마을도치-뜨기1': (hog(VS, 0, 0, 176, 176, 0), 176, 176),
        '마을도치-뜨기2': (hog(VS, 0, 0, 176, 176, 1), 176, 176),
        '마을도치-뜨기3': (hog(VS, 0, 0, 176, 176, 2), 176, 176),
        '마을도치-방': (hog(VS, 0, 0, 176, 176, knit=False, extra_over=CUSH), 176, 176),
        '마을도치-도장': (hog(.9, -36, -135, 240, 240, knit=False), 240, 240),
        '여는-F': (jat(), 520, 560),
    }
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(headless=True); pg = b.new_page()
        for n, (s, w, h) in items.items():
            if not n.startswith('_'):
                W(n + '.svg', s)
            shots(pg, n + '.png', s, w, h)
        # the untouched first-round drawing at the village size, for the pixel check
        shots(pg, '_원화-마을크기.png', '<svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 400 400">%s</svg>' % EIN, 176, 176)
        shots(pg, '_원화400.png', '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">%s</svg>' % EIN, 400, 400)
        from PIL import Image, ImageChops
        def diff(a, b, mask_box=None):
            A = Image.open(os.path.join(OUT, a)).convert('RGBA'); B_ = Image.open(os.path.join(OUT, b)).convert('RGBA')
            d = ImageChops.difference(A, B_).convert('L').point(lambda v: 255 if v > 12 else 0)
            if mask_box:
                d.paste(0, mask_box)
            n = sum(1 for v in d.getdata() if v)
            return n, sum(1 for p in A.getdata() if p[3] > 20)
        kb = (0, int(EY0 + 300 * SE), int(EX0 + 142 * SE), 560)          # where paws+knitting sit
        r1 = diff('_원화-여는크기.png', '여는-E.png', kb)
        r2 = diff('_원화-마을크기.png', '마을도치-서기.png')
        r3 = diff('_원화-마을크기.png', '마을도치-뜨기1.png', (0, int(300 * VS), int(142 * VS), 176))
        txt = ['여는-E 대 원화(뜨개 자리 빼고): 다른 픽셀 %d / 그림 픽셀 %d' % r1, '마을 서기 대 원화: %d / %d' % r2, '마을 뜨기1 대 원화(뜨개 자리 빼고): %d / %d' % r3]
        print('\n'.join(txt))
        img = lambda n, w=None: '<img src="file://%s"%s>' % (os.path.join(OUT, n), ' width="%s"' % w if w else '')
        html = '''<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#FBF5EF;font-family:"Apple SD Gothic Neo",sans-serif;color:#3a302c}
.r{display:flex;align-items:flex-end;gap:26px;padding:14px 20px;border-bottom:2px dashed #eadfd6}.c{display:flex;flex-direction:column;align-items:center;font-size:17px;gap:6px}
img{background:#C9DFA6;border-radius:8px}</style>
<div class="r"><div class="c">%s<span>1차 원화 (400)</span></div><div class="c">%s<span>여는-E 520×560 (발 y=520)</span></div><div class="c">%s<span>뜨개 3배 확대</span></div></div>
<div class="r">%s<div class="c">%s<span>마을에서 보이는 크기(1/3)</span></div></div>
<div class="r"><div class="c" style="font-size:19px;align-items:flex-start">%s</div></div>''' % (
            img('_원화400.png'), img('여는-E.png'),
            hog(SE * 3, EX0 * 3, (EY0 - 280) * 3 , 600, 840, vb='0 0 600 840', pfx='z').replace('<svg xmlns', '<svg style="background:#C9DFA6;border-radius:8px" xmlns', 1),
            ''.join('<div class="c">%s<span>%s</span></div>' % (img('마을도치-%s.png' % n), n) for n in ('서기', '뜨기1', '뜨기2', '뜨기3', '방', '도장')),
            ''.join(img('마을도치-%s.png' % n, 59) for n in ('서기', '뜨기1', '뜨기2', '뜨기3', '방')),
            '<br>'.join(txt))
        pg.set_viewport_size({'width': 1800, 'height': 900})
        W('_c.html', html); pg.goto('file://' + os.path.join(OUT, '_c.html')); pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(OUT, '도치-확인.png'), full_page=True)
        # six side by side on the opening background
        cells = ''.join('<div class="ph"><img src="file://%s"><img class="hero" src="file://%s"></div>' % (BG, os.path.join(OUT, '여는-%s.png' % k)) for k in 'ABCDEF')
        pg.set_viewport_size({'width': 3240, 'height': 560})
        W('_s.html', '''<!doctype html><style>body{margin:0;background:#C9DFA6}.w{display:flex;width:3240px}
.ph{width:540px;height:560px;overflow:hidden;position:relative;border-right:3px solid #fff;box-sizing:border-box}
.ph img{position:absolute;left:0;top:-380px;width:540px}.ph img.hero{left:158.5px;top:117px;width:203px;height:218.5px}</style><div class="w">%s</div>''' % cells)
        pg.goto('file://' + os.path.join(OUT, '_s.html')); pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(OUT, '여는-여섯.png'))
        b.close()
    from PIL import Image
    for k in 'EF':
        print(k, Image.open(os.path.join(OUT, '여는-%s.png' % k)).getbbox())
main4()
