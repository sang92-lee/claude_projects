"""코드를 사람이 읽기 좋게 줄을 나눈다. 글자는 하나도 안 바꾸고 빈칸과 줄바꿈만 바꾼다.
  python3 tidy.py <파일.js> [<새 파일.js>]     새 파일을 안 적으면 그 파일을 고친다
  python3 tidy.py check <옛 파일> <새 파일>    두 파일이 빈칸과 줄바꿈 말고는 같은지 본다
줄은 ; { } , 바로 뒤나 } 바로 앞에서만 나누고, 원래 있던 줄바꿈은 남긴다. 그래서 하는 일이 달라지지 않는다.
"""
import re, sys

WIDE = 140  # 이보다 짧은 묶음은 한 줄에 둔다


def tokens(s):
    """글을 (종류, 글자) 목록으로. 종류: lit 글자·틀·규칙, com 설명, ws 빈칸, w 낱말, p 기호"""
    out, i, n, prev = [], 0, len(s), ''

    def tpl(j):
        while s[j] != '`':
            if s[j] == '\\': j += 2; continue
            if s[j:j + 2] == '${':
                j += 2; d = 0
                while True:
                    c = s[j]
                    if c in '"\'':
                        k = j + 1
                        while s[k] != c: k += 2 if s[k] == '\\' else 1
                        j = k + 1; continue
                    if c == '`': j = tpl(j + 1) + 1; continue
                    if c == '/' and s[j + 1] not in '/*' and re.search(r'[(,=:\[!&|?{};+]\s*$', s[max(0, j - 4):j]):
                        j = rex(j); continue
                    if c in '{([': d += 1
                    if c in ')]}':
                        if c == '}' and d == 0: break
                        d -= 1
                    j += 1
            j += 1
        return j

    def rex(j):
        j += 1; cl = 0
        while True:
            if s[j] == '\\': j += 2; continue
            if s[j] == '[': cl = 1
            elif s[j] == ']': cl = 0
            elif s[j] == '/' and not cl: break
            j += 1
        j += 1
        while j < n and s[j].isalpha(): j += 1
        return j

    while i < n:
        c = s[i]
        if c.isspace():
            j = i
            while j < n and s[j].isspace(): j += 1
            out.append(('ws', s[i:j])); i = j; continue
        if s[i:i + 2] == '//':
            j = s.find('\n', i); j = n if j < 0 else j
            out.append(('com', s[i:j])); i = j; continue
        if s[i:i + 2] == '/*':
            j = s.index('*/', i) + 2
            out.append(('com', s[i:j])); i = j; continue
        if c in '"\'':
            j = i + 1
            while s[j] != c: j += 2 if s[j] == '\\' else 1
            j += 1; kind = 'lit'
        elif c == '`': j = tpl(i + 1) + 1; kind = 'lit'
        elif c == '/' and (prev == '' or prev[-1] in '(,=:[!&|?{};+-*%<>~^' or prev in ('return', 'typeof', 'case')): j = rex(i); kind = 'lit'
        elif re.match(r'[\w$]', c) or ord(c) > 127:
            j = i
            while j < n and (re.match(r'[\w$]', s[j]) or ord(s[j]) > 127 and not s[j].isspace()): j += 1
            kind = 'w'
        else: j = i + 2 if s[i:i + 2] == '=>' else i + 1; kind = 'p'
        out.append((kind, s[i:j])); prev = s[i:j] if kind != 'lit' else 'x'; i = j
    return out


def tree(T):
    """괄호마다 묶는다. 묶음 = ['여는 괄호', [속], '닫는 괄호', 덩어리인가]"""
    root, st, prev = [], [], ''
    cur = root
    for k, t in T:
        if k == 'p' and t in '([{':
            block = t == '{' and (prev in (')', '=>', ';', '', '{', '}', 'else', 'try', 'finally', 'do') or prev == 'catch')
            g = [t, [], '', block]; cur.append(g); st.append(cur); cur = g[1]; prev = t
        elif k == 'p' and t in ')]}':
            cur = st.pop(); cur[-1][2] = t; prev = t
        else:
            cur.append((k, t))
            if k not in ('ws', 'com'): prev = t
    assert not st, '괄호가 안 맞음'
    return root


def flat(L):
    o = ''
    for x in L: o += x[0] + flat(x[1]) + x[2] if isinstance(x, list) else x[1]
    return o


def show(L, dep, mode):
    """묶음 속을 적는다. mode: block 문장들, list 쉼표로 나눌 것, keep 그대로"""
    pad = '\n' + ' ' * dep; out = []; i = 0; text = lambda: ''.join(out)
    stmt = 0   # 이 문장이 시작한 자리

    def nextsig(i):
        while i < len(L) and not isinstance(L[i], list) and L[i][0] == 'ws': i += 1
        return L[i] if i < len(L) else None

    def decl(i):   # const a=…,b=… 처럼 긴 선언인가
        t = 0; first = None
        for x in L[i:]:
            if isinstance(x, list): t += len(flat([x])); continue
            if x[0] == 'ws' and first is None: continue
            if first is None: first = x[1]
            if x[0] == 'p' and x[1] == ';' or x[0] == 'ws' and '\n' in x[1]: break
            t += len(x[1])
        return first in ('const', 'let', 'var') and t > WIDE

    long = mode == 'block' and decl(0); brk = False
    for i, x in enumerate(L):
        if isinstance(x, list):
            f = flat([x])
            if brk: out.append(pad); brk = False
            if len(f) <= WIDE and '\n' not in f: out.append(f)
            else:
                m = 'block' if x[3] else 'list' if x[0] in '{[' else 'keep'
                inner = x[1]
                if m == 'list':
                    # 짧은 것만 모인 목록은 나누지 않는다
                    parts, c = [], 0
                    for y in inner:
                        if not isinstance(y, list) and y[1] == ',': parts.append(c); c = 0
                        else: c += len(flat([y]))
                    parts.append(c)
                    if max(parts) < 40 and x[0] == '[': m = 'keep'
                if m == 'keep': out.append(x[0] + show(inner, dep, 'keep') + x[2])
                else:
                    b = show(inner, dep + 1, m)
                    first = '' if b[:1] == '\n' else '\n' + ' ' * (dep + 1)
                    last = '' if re.search(r'\n *$', b) and not b.rstrip(' ').endswith('//') else pad
                    b = re.sub(r'\n *$', pad, b) if not last else b
                    out.append(x[0] + first + b + last + x[2])
            if x[3] and mode == 'block':
                y = nextsig(i + 1)
                if y is not None and (isinstance(y, list) and y[0] == '{' or not isinstance(y, list) and (y[0] in ('w', 'com') and y[1] not in ('else', 'catch', 'finally', 'while', 'in', 'of', 'instanceof')) and y[0] != 'com'):
                    if x[3] and len(f) > 30: brk = True
            continue
        k, t = x
        if k == 'ws':
            if '\n' in t:
                blank = '\n' if t.count('\n') > 1 and mode == 'block' else ''
                out.append(blank + pad); brk = False
                if mode == 'block': long = decl(i + 1)
            elif not brk: out.append(t)
            continue
        if brk: out.append(pad); brk = False
        out.append(t)
        if k == 'p' and t == ';' and mode == 'block':
            y = nextsig(i + 1)
            if y is not None and not (not isinstance(y, list) and y[0] == 'com'): brk = True; long = decl(i + 1)
        elif k == 'p' and t == ',' and (mode == 'list' or long): brk = True
    return text()


def tidy(s):
    s0 = s.replace('\r\n', '\n')
    r = show(tree(tokens(s0)), 0, 'block')
    # 설명 줄 앞의 빈칸만 남은 줄 정리는 글자 묶음 밖에서만
    T = tokens(r); o = []
    for n, (k, t) in enumerate(T):
        if k == 'ws' and '\n' in t:
            c = min(2, t.count('\n')); t = '\n' * c + t.rsplit('\n', 1)[1]
        o.append(t)
    return ''.join(o)


def gaps(s):
    """빈칸을 뺀 낱말들과, 낱말 사이마다 줄바꿈이나 빈칸이 있었는지"""
    W, G, g = [], [], ''
    for k, t in tokens(s.replace('\r\n', '\n')):
        if k == 'ws': g += t
        else: W.append(t); G.append(g); g = ''
    return W, G + [g]


def check(a, b):
    A, ga = gaps(a); B, gb = gaps(b)
    if A != B:
        i = next((i for i, (x, y) in enumerate(zip(A, B)) if x != y), min(len(A), len(B)))
        return f'낱말이 다름 {i}: {A[i:i+3]} / {B[i:i+3]}'
    for i, (x, y) in enumerate(zip(ga, gb)):
        if ('\n' in x) and ('\n' not in y) and i not in (0, len(ga) - 1): return f'있던 줄바꿈이 없어짐 {i}: {A[max(0,i-3):i+3]}'
        if ('\n' in y) and ('\n' not in x) and i and i < len(A) and not (A[i - 1] in ';{},[' or A[i] in '}]'):
            return f'나누면 안 되는 자리 {i}: {A[max(0,i-3):i+3]}'
        if bool(x) != bool(y) and '\n' not in y and i < len(A): return f'빈칸이 달라짐 {i}: {A[max(0,i-3):i+3]}'
    return ''


if __name__ == '__main__':
    if sys.argv[1] == 'check':
        r = check(open(sys.argv[2]).read(), open(sys.argv[3]).read()); print(r or '빈칸과 줄바꿈 말고는 같음'); sys.exit(bool(r))
    s = open(sys.argv[1]).read(); t = tidy(s); r = check(s, t)
    if r: print('안 고침', sys.argv[1], r); sys.exit(1)
    open(sys.argv[2] if len(sys.argv) > 2 else sys.argv[1], 'w').write(t)
    L = [len(l) for l in t.split('\n')]; print(sys.argv[1].split('/')[-1], '줄', s.count('\n') + 1, '→', len(L), '가장 긴 줄', max(L))
