"""원본(src)을 앱으로 만든다.
  python3 tools/build.py [만들 폴더]        안 적으면 dist
하는 일: ① src/files(그림·소리)와 src/page(화면·꾸밈)를 옮기고 ② src/js의 조각을 이름 차례로 이어 붙이고
③ 판 번호(src/VERSION)와 그림마다의 내용 번호를 넣고 ④ 방 그림(design/room)을 하나로 묶고 ⑤ 영어·일본어판을 만든다.
원본 안에서 @판@ 은 판 번호, '@그림번호@' '@움직임번호@' '@받을그림@' 은 그림 내용으로 만든 번호로 바뀐다. 그래서 안 바뀐 그림은 폰이 다시 받지 않는다.
옮기지 않은 글이 있으면 알려 주고 실패로 끝난다.
"""
import glob, hashlib, json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, DESIGN, I18N = HERE + '/src', HERE + '/design/room', HERE + '/i18n'
KO = re.compile('[가-힣]')


def read(p): return open(p, encoding='utf-8').read()


def write(p, s): open(p, 'w', encoding='utf-8').write(s)


def join(path):
    """폴더면 그 안의 조각을 이름 차례로 잇고, 파일이면 그대로 읽는다"""
    if os.path.isdir(path): return ''.join(read(f).rstrip('\n') + '\n' for f in sorted(glob.glob(path + '/*')))
    return read(path)


def js_obj(d): return '{' + ','.join(f"{k}:'{v}'" for k, v in d.items()) + '}'


def picture_numbers(files, learn):
    """그림 내용으로 만든 다섯 글자. 내용이 같으면 번호도 같다"""
    num = lambda *f: hashlib.md5(b''.join(open(f'{files}/{x}', 'rb').read() for x in f)).hexdigest()[:5]
    have = sorted(f[2:-5] for f in os.listdir(files) if re.fullmatch(r'h-\w+\.webp', f))
    idle = [n for n in have if not re.search(r'\b%s\b' % n, learn)]
    if idle: print('아무 장면도 안 쓰는 그림:', *idle)
    pics = {n: num(f'h-{n}.webp') for n in have}
    body = re.search(r'const MVF=\{(.*?)\n?\}[,;]', learn, re.S)[1]
    same = dict(re.findall(r'"?(\w+)"?:[\'"](\w+)[\'"]', (re.search(r'MVA=(\{[^}]*\})', learn) or ['', ''])[1]))
    moves = {}
    for name, times in re.findall(r'"?(\w+)"?:\[([\d,\s]*)\]', body):
        name = same.get(name, name)
        moves[name] = num(*[f'm-{name}-{i + 1}.webp' for i in range(times.count(',') + 1)])
    return pics, moves


def strip_notes(js):
    """설명 줄만 뺀다. 따옴표 안의 글은 그대로 둔다"""
    o, i, q = [], 0, ''
    while i < len(js):
        c = js[i]
        if q:
            o.append(c)
            if c == '\\': o.append(js[i + 1]); i += 1
            elif c == q: q = ''
        elif c in '\'"`': q = c; o.append(c)
        elif js.startswith('/*', i): i = js.index('*/', i) + 2; continue
        elif js.startswith('//', i):
            i = js.find('\n', i)
            if i < 0: break
            continue
        else: o.append(c)
        i += 1
    return '\n'.join(l.rstrip() for l in ''.join(o).split('\n') if l.strip())


def room_art():
    """방 그림: 디자인팀 파일들을 하나로. 이름은 room.js에 있으니 여기서는 뺀다"""
    s = strip_notes(''.join(read(f'{DESIGN}/{f}.js') + '\n' for f in ('room_b', 'items_floor', 'items_wall', 'items_month', 'steps', 'seat')))
    s = re.sub(r"'[^'\n]*[가-힣][^'\n]*'", "''", s.replace('const RMB=', 'var RMB=', 1))
    if KO.search(s): sys.exit('방 그림에 한글이 남음')
    return '// 내 방 그림(디자인팀). 원본은 design/room\n' + s


def translate(out):
    """글을 뽑아 영어·일본어판을 만든다. 안 옮긴 글을 돌려준다"""
    miss = []
    for lang in ('en', 'ja'):
        r = subprocess.run([sys.executable, I18N + '/i18n.py', 'build', out, lang], capture_output=True, text=True)
        if r.returncode: sys.exit(r.stderr[-800:])
        miss += [(lang, l.strip()) for l in r.stdout.split('\n')[1:] if l.strip()]
    for lang in ('en', 'ja'): os.remove(f'{out}/roomart.{lang}.js') if os.path.exists(f'{out}/roomart.{lang}.js') else 0
    return miss


def build(out):
    v = read(SRC + '/VERSION').strip()
    shutil.rmtree(out, ignore_errors=True); shutil.copytree(SRC + '/files', out)
    js = {n.split('.')[0]: join(f'{SRC}/js/{n}') for n in sorted(os.listdir(SRC + '/js')) if not n.startswith('.')}
    pics, moves = picture_numbers(SRC + '/files', js['learn'])
    js['learn'] = js['learn'].replace("'@그림번호@'", js_obj(pics)).replace("'@움직임번호@'", js_obj(moves))
    js['sw'] = js['sw'].replace('@그림목록@', ' '.join(f'{n}.{k}' for n, k in pics.items())).replace("'@움직임번호@'", js_obj(moves))
    js['roomart'] = room_art()
    sound = lambda m: hashlib.md5(open(f'{out}/{m[1]}.m4a', 'rb').read()).hexdigest()[:5]
    for name, s in js.items():
        s = re.sub(r'@소리:(\w+)@', sound, s.replace('@판@', v))
        if '@그림' in s or '@움직' in s: sys.exit(name + ': 안 바뀐 자리가 있음')
        write(f'{out}/{name}.js', s)
    for f in os.listdir(SRC + '/page'): write(f'{out}/{f}', join(f'{SRC}/page/{f}').replace('@판@', v))
    miss = translate(out)
    # 저장 일꾼(sw.js)에 이 판 코드 파일들의 내용 번호를 넣는다. 다른 파일이 다 만들어진 뒤여야 한다
    sums = {n: hashlib.sha256(open(f'{out}/{n}', 'rb').read()).hexdigest()[:10] for n in sorted(os.listdir(out)) if n.endswith(('.js', '.css')) and not n.startswith('sw')}
    for n in os.listdir(out):
        if n.startswith('sw') and n.endswith('.js'):
            s = read(f'{out}/{n}')
            if "'@내용번호@'" not in s: sys.exit(n + ': 내용 번호 자리가 없음')
            write(f'{out}/{n}', s.replace("'@내용번호@'", json.dumps(sums, separators=(',', ':'))))
    print(f'{v}판', len(os.listdir(out)), '파일, 옮기지 않은 글', len(miss)); [print('  ', *m) for m in miss]
    return not miss


if __name__ == '__main__': sys.exit(not build(os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else HERE + '/dist'))
