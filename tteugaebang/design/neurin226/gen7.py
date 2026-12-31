# -*- coding: utf-8 -*-
# 느린이(달팽이) 원화: 여섯 아이와 같은 그리기 도구(art213m/gen.py 의 굵은 먹선·어긋난 크레파스 칠·떨림 필터)로 그린다.
# 돌리기: /opt/anaconda3/bin/python3 gen7.py [m|all]
import os, re, math, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
SP = os.path.dirname(HERE)
M = os.path.join(SP, 'art213m')
exec(open(os.path.join(M, 'gen.py')).read().rsplit('\nmain()', 1)[0])     # sm line loose scrib dot blush face vst needle loops_on yarn …
OUT = HERE
W_ = os.path.join(HERE, 'w')

OR, OD = '#F5925C', '#D4652B'        # 실뭉치 주황, 감긴 가닥(조금 진한 같은 빛깔)
CR = '#FDEAC6'                        # 몸 크림
FOOT = 377; CXB = 205; SV = .44      # 바닥선, 가운데 x, 마을 배율(176 칸)

# ------------------------------------------------------------------ 느린이
BALL = [(124, 131), (62, 153), (27, 224), (45, 298), (118, 334), (198, 309), (233, 237), (208, 159)]     # 정원이 아니라 살짝 눌린 뭉치
# 몸: 머리(오른쪽 위) → 볼살 → 배 → 바닥 → 살짝 들린 꼬리 끝 → 꼬리 윗선(실뭉치 밑으로)
HEAD = [(248, 186), (288, 168), (334, 172), (370, 200), (387, 254), (384, 310), (372, 356)]
FLOOR = [(330, 378), (244, 380), (160, 378), (100, 380), (62, 374), (40, 361), (58, 352), (96, 347)]
BODY = [(190, 262), (206, 208)] + HEAD + FLOOR + [(150, 326), (184, 312)]
RIM = [(228, 208)] + HEAD + FLOOR + [(130, 341)]
EYE = (313, 256)

def strands_ring():
    # (옛 판, 견줌용) 한 방향으로 도는 동심 가닥. 달팽이 집으로는 읽히지만 나이테·과녁으로도 보였다
    Q = lambda d: line(d, 5.5, OD)
    o = Q('M108,150 q-80,46 -44,130 q32,56 118,28')
    o += Q('M128,166 q-66,32 -40,98 q24,42 82,26')
    o += Q('M116,200 q-22,30 2,60 q16,16 40,12')
    o += Q('M172,148 q52,26 50,100')
    o += Q('M164,176 q30,22 28,62')
    o += Q('M172,238 q-4,-28 -30,-24 q-22,8 -12,30 q10,14 26,4')
    return o

def strands0():
    # 감긴 실: 왼쪽 아래는 안으로 감겨 들어가는 소용돌이(달팽이 집), 그 위로 오른쪽 위를 비스듬히 가로질러 감긴 세 가닥(실뭉치).
    # 두 다발은 서로 건너지 않는다(그물로 보이지 않게): 소용돌이 바깥 바퀴의 두 끝이 가닥 밑으로 들어간다. 가닥은 간격·휨·길이가 조금씩 다르다
    Q = lambda d: line(d, 5.5, OD)
    o = Q('M54,176 Q128,186 213,292')                          # 걸쳐 감긴 가닥 1(안쪽): 왼쪽 위 테두리에서 오른쪽 아래 테두리로
    o += Q('M82,149 Q158,160 229,258')                         # 가닥 2
    o += Q('M131,137 Q196,164 231,214')                        # 가닥 3(짧게): 실 끝이 올라가는 데서 시작
    o += Q(sm([(92, 200), (64, 222), (50, 256), (60, 292), (96, 311), (140, 312), (170, 292), (182, 267)]))     # 소용돌이 바깥 바퀴: 두 끝이 가닥 1 밑으로
    o += Q(sm([(126, 226), (96, 230), (78, 256), (88, 286), (120, 296), (146, 278), (144, 250), (122, 240), (104, 254), (110, 272), (126, 270)]))   # 안쪽은 한 붓으로 한 바퀴 반
    return o

def N(ex='proud', p='N', curl=True, strands=strands0, face_on=True, yw=6, aw=(16, 7.5)):
    # yw: 실 끝의 주황 굵기, aw: 더듬이 줄기의 (먹, 크림) 굵기. 여는 화면 작은 자리처럼 먹선을 굵히는 데서만 키운다(빛깔이 먹에 묻히지 않게)
    o = ''
    dB = sm(BALL, True); dD = sm(BODY, True)
    # 더듬이(몸보다 먼저: 뿌리가 머리 뒤로 들어간다): 크림 줄기 + 주황 구슬
    for (d, bx, by, r) in (('M270,196 C266,166 258,142 250,122', 246, 110, 12.5), ('M330,190 C334,158 342,138 352,124', 358, 112, 11.5)):
        o += line(d, aw[0]) + line(d, aw[1], CR)
        o += '<circle cx="%s" cy="%s" r="%s" fill="%s" stroke="%s" stroke-width="7"/>' % (bx, by, r, OR, INK)
    # 실뭉치 칠, 몸 칠은 실뭉치 바깥에서만
    o += scrib(p, dB, OR, ang=-30, s=14, seed=13, base=.62, dx=6, dy=-5)
    o += '<clipPath id="%sxb"><path d="M-200,-200 H600 V600 H-200Z %s" clip-rule="evenodd"/></clipPath>' % (p, dB)
    o += '<g clip-path="url(#%sxb)">%s</g>' % (p, scrib(p, dD, CR, ang=-40, seed=14, base=.9))
    o += line(sm(RIM), 10)
    o += line(sm([(x + (2 if i % 2 else -2), y + (-3 if i % 3 else 2)) for i, (x, y) in enumerate(RIM[1:7])]), 4.5)
    # 감긴 실: 한 방향으로 감겨 들어가는 가닥
    if strands:
        o += '<clipPath id="%sib"><path d="%s"/></clipPath><g clip-path="url(#%sib)">%s</g>' % (p, dB, p, strands())
    o += loose(BALL, 10, over=(8, 5), start=0)
    # 위로 말려 올라간 실 끝
    if curl:
        o += yarn('M127,146 C116,116 118,76 150,64 C182,54 204,82 188,102 C176,116 156,108 160,92', OR, yw)
    if face_on:
        o += nface(ex)
    return o

def nface(ex, cx=None, cy=None, s=1.0):
    cx = cx or EYE[0]; cy = cy or EYE[1]
    gap = 27 * s; tilt = 2
    L = (cx - gap, cy + tilt); R = (cx + gap, cy - tilt)
    my = cy + 19 * s
    o = ''
    if ex == 'shut':
        for q in (L, R):
            o += line('M%.0f,%.0f q%.0f,%.0f %.0f,%.0f' % (q[0] - 10 * s, q[1] - 1, 10 * s, 10 * s, 20 * s, 0), 6.5 * s)
    else:
        o += dot(L[0], L[1], 7.6 * s) + dot(R[0], R[1], 7.9 * s)
    o += line('M%.0f,%.0f q%.1f,%.1f %.1f,%.1f q%.1f,%.1f %.1f,%.1f' % (cx - 12 * s, my - 2, 6 * s, 8.5 * s, 12 * s, 0, 6 * s, 8.5 * s, 12 * s, -1), 5.5 * s)
    o += blush(L[0] - 23 * s, L[1] + 21 * s, s) + blush(R[0] + 24 * s, R[1] + 20 * s, s)
    return o

# ------------------------------------------------------------------ 틀
FLT9 = ('<filter id="%sr" x="-10%%" y="-10%%" width="120%%" height="120%%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/>'
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter>')

def inner(pfx='N', **k):
    _cid[0] = 0
    return '<defs>%s</defs><g filter="url(#%sr)">%s</g>' % (FLT9 % pfx, pfx, N(p=pfx, **k))

def nest(inn, s=SV, cxb=CXB, foot=FOOT + 6.5, W=176, H=176, vb='0 0 400 400', x0=None, y0=None):
    x0 = 88 - cxb * s if x0 is None else x0; y0 = 166 - foot * s if y0 is None else y0
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="0 0 %s %s"><svg overflow="visible" x="%.2f" y="%.2f" width="%.2f" height="%.2f" viewBox="%s">%s</svg></svg>'
            % (W, H, W, H, x0, y0, 400 * s, 400 * s, vb, inn))

class Shot:
    def __enter__(s):
        from playwright.sync_api import sync_playwright
        s.pw = sync_playwright().start(); s.b = s.pw.chromium.launch(headless=True)
        s.c = s.b.new_context(viewport={'width': 176, 'height': 176}, device_scale_factor=2); s.pg = s.c.new_page(); return s
    def __exit__(s, *a):
        s.b.close(); s.pw.stop()
    def png1(s, svgstr, path, w, h):
        if not hasattr(s, 'p1'):
            s.c1 = s.b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1); s.p1 = s.c1.new_page()
        s.p1.set_viewport_size({'width': w, 'height': h})
        s.p1.set_content('<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block}</style>' + svgstr)
        s.p1.screenshot(path=path, omit_background=True)
    def png(s, svgstr, path, w, h):
        s.pg.set_viewport_size({'width': w, 'height': h})
        s.pg.set_content('<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block}</style>' + svgstr)
        s.pg.screenshot(path=path, omit_background=True)

FLT = ('<filter id="%s" x="-10%%" y="-10%%" width="120%%" height="120%%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="n"/>'
       '<feDisplacementMap in="SourceGraphic" in2="n" scale="7"/></filter>')

def over(o, pfx):
    return '<defs>%s</defs><g filter="url(#%s)">%s</g>' % (FLT % (pfx + 'r'), pfx + 'r', o)

def cush(cx, y, rx):
    return ('<ellipse cx="%s" cy="%s" rx="%s" ry="22" fill="#F7A6AE" stroke="%s" stroke-width="9"/>' % (cx, y, rx, INK) + line('M%s,%s q%s,14 %s,0' % (cx - rx * .7, y - 4, rx * .7, rx * 1.4), 5, '#fff'))

def crop(inn, c, out):
    cx, cy, size = c
    s = out / float(size)
    return nest(inn, s, W=out, H=out, x0=-(cx - size / 2.0) * s, y0=-(cy - size / 2.0) * s)

# ---- 홈(뜨기 탭)·집중 화면: 뜨개 방석에 앉힌 그림 330x485 (art214h/gen6.py 와 같은 식)
U = 2.5; FY = 168 * U; CXP = 165
PF, PFD, PFL = '#F3DFBC', '#D6B584', '#FFF6E2'
FOOTN = FOOT + 6.5; FB = 286; HCX = 215; PW = 138       # 바닥(먹선 아래 끝), 얼굴 아래 끝, 홈 그림에서 가운데로 삼는 x, 방석 반폭

def pouf(t, b, w):
    x = CXP; m = (t + b) / 2.0; h = b - t; bul = min(12, h * .22)
    pts = [(x - w + 16, t), (x, t - 3), (x + w - 16, t), (x + w + bul, m), (x + w - 14, b), (x, b + 2), (x - w + 14, b), (x - w - bul, m)]
    d = sm(pts, True)
    o = '<path d="%s" fill="%s"/>' % (d, PF)
    if h > 30:
        for i in range(-3, 4):
            xx = x + i * w / 3.6
            o += '<path d="M%.0f,%.0f Q%.0f,%.0f %.0f,%.0f" fill="none" stroke="%s" stroke-width="6" stroke-linecap="round"/>' % (xx, t + 12, xx + i * bul * .45, m, xx, b - 9, PFD)
        o += '<path d="M%.0f,%.0f Q%.0f,%.0f %.0f,%.0f" fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (x - w + 30, t + 9, x, t + 4, x + w - 30, t + 9, PFL)
    else:
        o += '<path d="M%.0f,%.0f Q%.0f,%.0f %.0f,%.0f" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (x - w + 26, m, x, m - 4, x + w - 26, m, PFL)
    o += line(d, 9)
    return over(o, 'pf')

def home(shut_eyes):
    s = SV; lift = max(3.0, 57 - (FOOTN - FB) * s * .75)
    S = s * 1.875
    x0 = CXP - HCX * S; fy = FY - lift * U; y0 = fy - FOOTN * S
    top = fy - (16 if lift > 12 else 8)
    body = '<svg overflow="visible" x="%.2f" y="%.2f" width="%.2f" height="%.2f" viewBox="0 0 400 400">%s</svg>' % (x0, y0, 400 * S, 400 * S, inner('h', ex='shut' if shut_eyes else 'proud'))
    sv = '<svg xmlns="http://www.w3.org/2000/svg" width="330" height="485" viewBox="0 0 330 485">%s%s</svg>' % (pouf(top, FY - 2, PW), body)
    return sv, dict(lift=round(lift, 1), eye=round(-(lift + (FOOTN - EYE[1]) * s * .75), 1), face_bottom=round(-(lift + (FOOTN - FB) * s * .75), 1),
                    face_x=round((EYE[0] - HCX) * s * .75, 1))

STAMP = (301, 250, 200); LST = (208, 222, 392); RX = 150

def build():
    out = {}
    base = inner('N')
    out['s'] = (nest(base), 176, 2, 160)
    out['kb'] = (nest(base), 176, 2, 160)
    out['b'] = (nest(inner('N', ex='shut')), 176, 2, 160)
    out['r'] = (nest(base + over(cush(CXB + 2, FOOTN - 1, RX), 'cu')), 176, 2, 160)
    out['st'] = (crop(base, STAMP, 240), 240, 1, 64)
    out['l'] = (crop(base, LST, 176), 176, 2, 160)
    h, info = home(False); out['h'] = (h, (330, 485), 1, 96)
    out['hb'] = (home(True)[0], (330, 485), 1, 96)
    return out, info

def main():
    from PIL import Image, ImageDraw
    out, info = build()
    with Shot() as S:
        for q, (sv, wh, dpr, ncol) in out.items():
            w, h = wh if isinstance(wh, tuple) else (wh, wh)
            open(os.path.join(W_, 'f-neurin-%s.svg' % q), 'w').write(sv)
            p = os.path.join(OUT, 'f-neurin-%s.png' % q)
            if dpr == 2:
                S.png(sv, p, w, h)
            else:
                S.png1(sv, p, w, h)
            im = Image.open(p).convert('RGBA')
            if q == 'st':                      # 도장: 동그라미로 오려 낸다(여섯과 같은 반지름)
                m = Image.new('L', (960, 960), 0); ImageDraw.Draw(m).ellipse([478 - 474, 478 - 474, 478 + 474, 478 + 474], fill=255)
                m = m.resize((240, 240), Image.LANCZOS)
                a = im.split()[3]; from PIL import ImageChops
                im.putalpha(ImageChops.multiply(a, m))
            im.quantize(colors=ncol, method=2).save(p, optimize=True)
            im2 = Image.open(p); info[q] = dict(size=im2.size, bbox=im2.convert('RGBA').getbbox(), kb=round(os.path.getsize(p) / 1024.0, 1), mode=im2.mode)
    info['tgH'] = round((FY - info['h']['bbox'][1]) / U, 1)
    print(json.dumps(info, ensure_ascii=False))
    json.dump(info, open(os.path.join(W_, 'info.json'), 'w'), ensure_ascii=False)

def master():

    with Shot() as S:
        sv = nest(inner('N'))
        open(os.path.join(W_, 'n_s.svg'), 'w').write(sv)
        S.png(sv, os.path.join(W_, 'n_s.png'), 176, 176)
    from PIL import Image
    im = Image.open(os.path.join(W_, 'n_s.png')); print('s', im.size, im.getbbox())

if __name__ == '__main__':
    (main if 'all' in sys.argv else master)()
