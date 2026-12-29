"""수업마다 '왜 배워요' 글과 결과 모양 작은 그림"""
import math
Y, YO, C, CO = '#F2B84B', '#8A5A1E', '#EBDCBC', '#A98F63'
INK = '#5A3E1E'
WHY = [
    ('코바늘은 늘 이 고리 하나에서 시작해요. 이 고리가 바늘에 걸려 있어야 첫 사슬을 뜰 수 있어요.', ['모든 작품의 시작'], None),
    ('실을 검지에 걸쳐 팽팽하게 잡아야 코 크기가 고르게 나와요. 잡는 법이 편하면 오래 떠도 손이 덜 아파요.', ['고른 코 크기', '편한 손'], None),
    ('사슬은 작품의 바닥 줄이에요. 이 줄 위에 다른 뜨기를 쌓아요. 줄을 바꿀 때 높이를 올리는 데도 써요.', ['첫 줄', '줄 바꿀 때', '끈과 고리'], 'ch'),
    ('키가 가장 낮고 촘촘한 뜨기예요. 구멍이 거의 없어서 단단한 판이 돼요.', ['인형', '컵받침', '가방 바닥'], 0),
    ('한 줄만 뜨면 끈이에요. 뒤집어서 줄을 쌓아야 네모난 판이 돼요.', ['컵받침', '목도리', '네모난 판'], 0),
    ('짧은뜨기보다 키가 조금 커요. 촘촘하면서도 더 빨리 자라고 부드러워요.', ['모자', '목도리'], 1),
    ('키가 짧은뜨기의 두 배쯤이에요. 줄이 쑥쑥 올라가고 천이 부드럽게 늘어져요.', ['숄', '담요', '옷', '가방'], 2),
    ('그냥 두면 실이 풀려요. 묶고 실 끝을 숨겨야 오래 써도 안 풀려요.', ['모든 작품의 끝'], None),
    ('키가 거의 없는 뜨기예요. 높이를 올리지 않고 끝과 끝을 잇거나 옆으로 옮겨 갈 때 써요.', ['동그랗게 잇기', '테두리 정리'], 'sl'),
    ('지금까지 배운 사슬뜨기와 짧은뜨기만으로, 쓸 수 있는 물건 하나를 끝까지 완성해요.', ['첫 완성 작품'], 0),
]


def pill(x, y, w, h, on):
    f, s = (Y, YO) if on else (C, CO)
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{w/2:.1f}" fill="{f}" stroke="{s}" stroke-width="2.5"/>'


def oval(cx, cy, on, rot=0):
    f, s = (Y, YO) if on else (C, CO)
    return f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="13" ry="7" fill="none" stroke="{s}" stroke-width="9" transform="rotate({rot:.0f} {cx:.1f} {cy:.1f})"/><ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="13" ry="7" fill="none" stroke="{f}" stroke-width="5" transform="rotate({rot:.0f} {cx:.1f} {cy:.1f})"/>'


def txt(x, y, t, bold=False):
    return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="14" font-weight="{700 if bold else 500}" fill="{INK}">{t}</text>'


def art(kind):
    if kind is None:
        return ''
    b = ''
    if kind == 'ch':
        for i in range(10):
            b += oval(48 + i * 36, 70, True)
        b += txt(210, 120, '사슬 10개. 이 줄 위에 다음 줄을 쌓아요', True)
        lab = '사슬 열 개가 한 줄로 이어진 모양'
    elif kind == 'sl':
        for i in range(12):
            a = i / 12 * math.tau
            b += oval(210 + 56 * math.cos(a), 72 + 44 * math.sin(a), i == 0, math.degrees(a) + 90)
        b += txt(210, 150, '노란 코가 빼뜨기. 끝과 끝이 이어졌어요', True)
        lab = '사슬이 동그랗게 이어지고 한 코가 빼뜨기인 모양'
    else:
        names = ['짧은뜨기', '긴뜨기', '한길긴뜨기']; hs = [18, 30, 46]
        for k in range(3):
            x0 = 34 + k * 132; on = k == kind
            for r in range(2):
                for c in range(5):
                    b += pill(x0 + c * 20, 112 - (r + 1) * (hs[k] + 3), 17, hs[k], on)
            b += f'<path d="M{x0-4} 114H{x0+101}" stroke="{CO}" stroke-width="3" stroke-linecap="round"/>'
            b += txt(x0 + 48, 138, names[k], on) + txt(x0 + 48, 157, ['키 1', '키 1.5쯤', '키 2쯤'][k])
        lab = '똑같이 두 줄을 떴을 때 짧은뜨기, 긴뜨기, 한길긴뜨기의 높이 비교'
    return f'<svg viewBox="0 0 420 168" width="420" height="168" role="img" aria-label="{lab}" style="flex: none">{b}</svg>'


def card(n, INK2, SUB, ACC, LINE):
    why, uses, kind = WHY[n]
    chips = '\n'.join(f'<span style="font-size: 15px; font-weight: 600; color: {INK2}; background: #FFF7E8; border: 1px solid {LINE}; border-radius: 999px; padding: 6px 14px">{u}</span>' for u in uses)
    return (f'<div style="background: #FFFFFF; border: 1px solid {LINE}; border-radius: 20px; padding: 24px; display: flex; align-items: center; gap: 32px">\n'
            f'<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 12px">\n'
            f'<h2 style="margin: 0; font-size: 19px; font-weight: 800; color: {ACC}">왜 배워요?</h2>\n'
            f'<p style="margin: 0; font-size: 18px; line-height: 1.6; color: {INK2}">{why}</p>\n'
            f'<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">\n<span style="font-size: 15px; font-weight: 800; color: {SUB}">이럴 때 써요</span>\n{chips}\n</div>\n</div>\n'
            + art(kind) + '\n</div>\n')
