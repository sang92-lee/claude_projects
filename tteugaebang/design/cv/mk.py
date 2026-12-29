"""뜨숲 코바늘 그림을 클로드 디자인 판 파일로 뽑는다 (처음 보는 사람용 설명 포함)."""
import re, json, pathlib, html, datetime, sys
from playwright.sync_api import sync_playwright
import why
BLOB = json.load(open(pathlib.Path(__file__).parent / 'blob.json'))

D = pathlib.Path('/Users/sanghyeok/claude-projects/tteugaebang/dist')
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else D / 'learn.js'
OUT = pathlib.Path(__file__).parent / 'canvas' / 'project'
OUT.mkdir(parents=True, exist_ok=True)
src = SRC.read_text()
a = src.index('/* ---------- 코바늘 배우기'); b = src.index('/* ---------- 코코 정보원')
js = "const LANG='ko',A={},S={opt:{}};const $=()=>null,esc=x=>x,toast=()=>{},sheet=()=>{},close=()=>{},save=()=>{},smk=()=>{},hap=()=>{},spkOff=()=>{};\n" + src[a:b] + "\nwindow.__edu=()=>EDU.slice(0,10).map(e=>{CR.x=e.x||'';if(e.k!=null)CR.k=e.k;return {t:e.t,s:e.s,p:e.p||[],L:xSteps().map(x=>[x[0],x[1]])}});"
# (파일, k, f, 제목, 언제 쓰나, 한 줄 순서)
SER = '''()=>{const X=new XMLSerializer(),d=document.createElement('div'),tx=h=>{const t=document.createElement('div');t.innerHTML=h;return t.textContent};
return __edu().map(e=>({t:e.t,s:e.s,p:e.p.map(tx),L:e.L.map(x=>{d.innerHTML=x[1];const v=d.firstElementChild;return [tx(x[0]), v?X.serializeToString(v):'']})}))}'''
W = 1520
INK, SUB, ACC, BG, CARD, LINE = '#3B2A36', '#6B5560', '#A93555', '#FBF5EE', '#FFF7E8', '#EADBC8'
CSS = '''body{margin:0;font-family:"Noto Sans KR",system-ui,-apple-system,"Apple SD Gothic Neo",sans-serif}
.flt{display:block;width:100%}
.flx{font:700 14px "Noto Sans KR",system-ui,sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5;paint-order:stroke}'''
FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;800&amp;display=swap">'


def sw(kind):
    """그림 읽는 법에 쓰는 작은 표시"""
    if kind == 'yarn':
        return '<svg width="44" height="20" viewBox="0 0 44 20" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M5 10H39" stroke="#8A5A1E" stroke-width="14"/><path d="M5 10H39" stroke="#F2B84B" stroke-width="10"/></svg>'
    if kind == 'old':
        return '<svg width="44" height="20" viewBox="0 0 44 20" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M5 10H39" stroke="#A98F63" stroke-width="14"/><path d="M5 10H39" stroke="#EBDCBC" stroke-width="10"/></svg>'
    if kind == 'hook':
        return '<svg width="44" height="20" viewBox="0 0 44 20" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M5 10H39" stroke="#5B4A86" stroke-width="14"/><path d="M5 10H39" stroke="#CFC6EE" stroke-width="10"/></svg>'
    if kind == 'arrow':
        return '<svg width="44" height="20" viewBox="0 0 44 20" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M5 10H30" stroke="#E4572E" stroke-width="5"/><path d="M28 3L40 10L28 17Z" fill="#E4572E"/></svg>'
    return '<svg width="44" height="20" viewBox="0 0 44 20" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M5 10H39" stroke="#8A5A1E" stroke-width="14"/><path d="M5 10H39" stroke="#F2B84B" stroke-width="10"/><path d="M5 10H22" stroke="#6B4212" stroke-width="10" opacity=".45"/></svg>'


LEG = [('yarn', '노란 실', '지금 뜨고 있는 실이에요'), ('old', '크림색 실', '이미 떠 놓은 코예요'), ('hook', '보라색 막대', '코바늘이에요. 갈고리가 끝이에요'),
       ('arrow', '주황 화살표', '손이나 바늘이 움직이는 쪽이에요'), ('shade', '그늘진 실', '바늘 뒤로 넘어간 쪽이에요')]
WORDS = [('코', '뜨개의 한 칸이에요. 위에서 보면 눈 모양 두 가닥이에요'), ('고리', '바늘에 걸려 있는 실 동그라미예요. 그림 위 숫자 1, 2, 3이 고리예요'),
         ('사슬', '고리를 줄줄이 이어 만든 첫 줄이에요'), ('실을 건다', '바늘 끝 갈고리에 실을 걸치는 거예요')]


def box(title, rows):
    return (f'<div style="flex: 1 1 0; min-width: 0; background: #FFFFFF; border: 1px solid {LINE}; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 14px">\n'
            f'<h2 style="margin: 0; font-size: 19px; font-weight: 800; color: {INK}">{title}</h2>\n' + '\n'.join(rows) + '\n</div>')


def board(title, when, seq, steps, tag, n=0):
    leg = [f'<div style="display: flex; align-items: center; gap: 14px">{sw(k)}<p style="margin: 0; font-size: 16px; line-height: 1.5; color: {SUB}"><b style="color: {INK}">{n}</b> · {t}</p></div>' for k, n, t in LEG]
    wd = [f'<p style="margin: 0; font-size: 16px; line-height: 1.5; color: {SUB}"><b style="color: {ACC}">{n}</b> · {t}</p>' for n, t in WORDS]
    chips = ''
    if seq:
        li = '\n'.join(f'<li style="font-size: 17px; line-height: 1.6; color: {INK}">{html.escape(t)}</li>' for t in seq)
        chips = (f'<div style="background: #FFFFFF; border: 1px solid {LINE}; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 10px">\n'
                 f'<h2 style="margin: 0; font-size: 19px; font-weight: 800; color: {ACC}">이번 수업에서 하는 일</h2>\n<ol style="margin: 0; padding-left: 24px; display: flex; flex-direction: column; gap: 4px">\n{li}\n</ol>\n</div>\n')
    cells = []
    for i, (cap, svg) in enumerate(steps):
        svg = svg.replace(' xmlns="http://www.w3.org/2000/svg"', '').replace(' xmlns:xlink="http://www.w3.org/1999/xlink"', '')
        svg = re.sub(r'id="([^"]+)"', lambda m: f'id="s{i}{m.group(1)}"', svg)
        svg = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#s{i}{m.group(1)})', svg)
        svg = re.sub(r'href="h-(\w+)\.webp(?:\?v=\d+)?"', lambda m: 'href="/_blob/' + BLOB[m.group(1)] + '"', svg)   # 손 그림은 판에 올린 것을 가리킨다
        assert '{{' not in svg and '{{' not in cap and 'webp' not in svg
        cells.append(f'<div style="background: {CARD}; border: 1px solid {LINE}; border-radius: 20px; padding: 18px; display: flex; flex-direction: column; gap: 12px">\n'
                     f'<div style="display: flex; align-items: flex-start; gap: 12px; min-height: 84px">\n'
                     f'<span style="flex: none; width: 36px; height: 36px; border-radius: 999px; background: {ACC}; color: #FFFFFF; font-size: 18px; font-weight: 800; display: flex; align-items: center; justify-content: center">{i+1}</span>\n'
                     f'<p style="margin: 0; padding-top: 4px; font-size: 17px; font-weight: 600; line-height: 1.55; color: {INK}">{html.escape(cap)}</p>\n</div>\n{svg}\n</div>')
    body = (f'<div style="width: {W}px; box-sizing: border-box; padding: 48px; background: {BG}; display: flex; flex-direction: column; gap: 28px">\n'
            f'<div style="display: flex; flex-direction: column; gap: 10px">\n'
            f'<p style="margin: 0; font-size: 15px; font-weight: 800; color: {ACC}">뜨숲 · 코코 교실 · {html.escape(tag)}</p>\n'
            f'<h1 style="margin: 0; font-size: 44px; font-weight: 800; line-height: 1.25; color: {INK}">{html.escape(title)}</h1>\n'
            f'<p style="margin: 0; font-size: 19px; line-height: 1.5; color: {SUB}">{html.escape(when)}. 위에서부터 한 칸씩 따라 해요. 화살표대로 움직이면 다음 칸이 돼요.</p>\n</div>\n'
            + why.card(n, INK, SUB, ACC, LINE) + chips +
            f'<div style="display: flex; gap: 20px; align-items: stretch">\n' + box('그림 읽는 법', leg) + '\n' + box('낱말 풀이', wd) + '\n</div>\n'
            f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px">\n' + '\n'.join(cells) + '\n</div>\n'
            f'<p style="margin: 0; font-size: 16px; line-height: 1.5; color: {SUB}">막히면 바늘에 걸린 고리 개수부터 세어 보세요. 그림과 개수가 같으면 잘 가고 있는 거예요.</p>\n'
            f'</div>')
    return body


def page(title, body, h):
    return (f'<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<title>{html.escape(title)}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n{FONT}\n<style>\n{CSS}\n</style>\n</helmet>\n'
            + body + '\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":%d,"height":%d}}\'>\nclass Component extends DCLogic {\nrenderVals() {\nreturn {};\n}\n}\n</script>\n</body>\n</html>\n' % (W, h))


boards, order = {}, []
y = 0
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': W, 'height': 900}); pg.set_content('<div></div>'); pg.add_script_tag(content=js)
    ms = br.new_page(viewport={'width': W, 'height': 900})
    E = pg.evaluate(SER)
    KN = sorted((pathlib.Path(__file__).parent.parent / 'design_knot').glob('kn[0-9][0-9].svg'))   # 디자인 담당이 다시 그린 매듭 수업
    KD = {html.unescape(re.search(r'aria-label="([^"]*)"', k.read_text()).group(1)): re.sub(r'<style>.*?</style>', '', k.read_text(), flags=re.S) for k in KN}
    hit = sum(c[0] in KD for c in E[0]['L']); assert hit == len(KN), hit
    E[0]['L'] = [[c[0], KD.get(c[0], c[1])] for c in E[0]['L']]   # 바늘 쥐는 손 칸은 원래 그림 그대로
    x = 0; rowh = 0
    for n, e in enumerate(E):
        name = 'Main' if n == 0 else 'L%02d' % (n + 1)
        title = e['t']
        body = board(title, e['s'], e['p'], e['L'], '수업 %d/%d' % (n + 1, len(E)), n)
        ms.set_content(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{body}</body>')
        h = int(ms.evaluate('document.body.firstElementChild.getBoundingClientRect().height')) + 40
        ms.screenshot(path=str(OUT.parent / f'prev_{name}.png'), full_page=True)
        fn = name + '.dc.html'
        (OUT / fn).write_text(page(title, body, h))
        if n == 5:
            x = 0; y += rowh + 160; rowh = 0
        boards[fn] = {'x': x, 'y': y, 'w': W, 'h': h, 'title': '%d. %s' % (n + 1, title)}
        order.append(fn); x += W + 80; rowh = max(rowh, h)
        print(name, title, len(e['L']), h, (OUT / fn).stat().st_size)
    br.close()
idx = {'v': 3, 'createdOnFiles': {'v': 1, 'at': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')}, 'title': '뜨숲 코바늘 그림 작업판',
       'launch': {'view': 'canvas'}, 'pages': [], 'boards': boards, 'order': order, 'notes': {}, 'designSystems': []}
(OUT / 'canvas.json').write_text(json.dumps(idx, ensure_ascii=False))
