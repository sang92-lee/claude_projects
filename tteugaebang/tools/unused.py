"""아무 데서도 안 부르는 맨 바깥 이름을 찾는다. 이름만 보고 세므로, 지우기 전에 꼭 시험을 돌린다.
  python3 tools/unused.py          찾기만
  python3 tools/unused.py --cut    더 안 나올 때까지 지운다
"""
import glob, os, re, sys
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tidy

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/src'
WORD = re.compile(r'(?<![\w$])[A-Za-z_$][\w$]*')


def names(unit):
    """a=…,b=… 에서 이름들. 풀어 담기({a,b}=…)면 None"""
    out, first = [], True
    for x in tidy.tree(tidy.tokens(unit)):
        if isinstance(x, list):
            if first: return None
            continue
        k, t = x
        if k in ('ws', 'com'): continue
        if first:
            if k != 'w': return None
            out.append(t); first = False
        elif t == ',': first = True
    return out


def units(text):
    """맨 바깥 덩어리: (시작 줄, 끝 줄, 종류, 이름들). const 목록은 줄 첫머리에 있는 이름마다 나눈다"""
    L = text.split('\n'); top = [i for i, l in enumerate(L) if l and l[0] not in ' })]']; out = []; kw = ''
    for i, j in zip(top, top[1:] + [len(L)]):
        body = '\n'.join(L[i:j]).rstrip()
        m = re.match(r'(?:async )?function\s*\*?\s*([\w$]+)', body)
        if m: out.append((i, j, 'fn', [m[1]])); kw = ''; continue
        if body.startswith(('//', '/*')): out.append((i, j, 'note', None)); continue
        m = re.match(r'(const|let|var)\s+', body)
        if m: kw = m[1]; decl = body[m.end():]
        elif kw and re.match(r'[\w$]+\s*(=[^=>]|,|;)', body): decl = body
        else: out.append((i, j, 'run', None)); kw = ''; continue
        end = re.sub(r'\s*//[^\n]*$', '', decl).rstrip()[-1:]
        out.append((i, j, kw, names(decl.rstrip(',; \n')) if end in ',;' else None)); kw = kw if end == ',' else ''
    return L, out


def scan(cut):
    F = sorted(glob.glob(SRC + '/js/**/*.js', recursive=True)); T = {f: open(f).read() for f in F}
    rest = ''.join(open(f).read() for f in glob.glob(SRC + '/page/*.html')) + ''.join(open(f).read() for f in glob.glob(os.path.dirname(SRC) + '/design/room/*.js'))
    C = Counter(WORD.findall('\n'.join(T.values()) + rest)); total = 0
    for f in F:
        if f.endswith(('sw.js', 'boot.js', 'hello.js', 'load.js')): continue
        L, U = units(T[f]); dead = []
        for n, (i, j, kind, N) in enumerate(U):
            if not N: continue
            body = '\n'.join(L[i:j]); own = Counter(WORD.findall(body))
            if all(C[x] - own[x] <= 0 for x in N): dead.append(n); total += len(body); print(f[len(SRC) + 4:], N, len(body))
        if not cut or not dead: continue
        for n in reversed(dead):
            i, j, kind, _ = U[n]; body = '\n'.join(L[i:j]).rstrip()
            if kind != 'fn':
                last = re.sub(r'\s*//[^\n]*$', '', body).rstrip().endswith(';'); head = re.match(r'(const|let|var)\s', body)
                nx = next((q for q in range(n + 1, len(U)) if U[q][2] != 'note'), None); pv = next((q for q in range(n - 1, -1, -1) if U[q][2] != 'note'), None)
                if head and not last: L[U[nx][0]] = head[1] + ' ' + L[U[nx][0]]; U[nx] = (*U[nx][:2], head[1], U[nx][3])
                elif last and not head:
                    e = U[pv][1] - 1
                    while not L[e].strip(): e -= 1
                    assert L[e].rstrip().endswith(','), (f, L[e][-60:]); L[e] = L[e].rstrip()[:-1] + ';'
            for q in range(i, j): L[q] = None
            if n and U[n - 1][2] == 'note' and '-----' not in L[U[n - 1][0]] and (n + 1 >= len(U) or U[n + 1][2] != 'run' or True):   # 바로 위에 붙은 설명도 같이
                for q in range(U[n - 1][0], U[n - 1][1]): L[q] = None
                U[n - 1] = (*U[n - 1][:2], 'gone', None)
        open(f, 'w').write('\n'.join(l for l in L if l is not None))
    return total


if __name__ == '__main__':
    cut = '--cut' in sys.argv; sum_ = 0
    while True:
        t = scan(cut); sum_ += t
        if not t or not cut: break
    print('모두', sum_)
