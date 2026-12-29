# 실 그리기 도구: 한 가닥 = 한 path. 겹침은 같은 곡선의 일부를 butt 끝으로 다시 얹는다(옆 테두리만 남음).
import re,math
OUT,FILL,TICK,HI='#8A5A1E','#F2B84B','#d59e3e','#f8dba5'
def f(v):
    s=('%.1f'%v).rstrip('0').rstrip('.');return '0' if s=='-0' else s
def f3(v):
    s=('%.3f'%v).rstrip('0').rstrip('.');return '0' if s=='-0' else s
def parse(d):
    """M/C/S/L/Q path -> list of cubic segments [(p0,p1,p2,p3)]"""
    tok=re.findall(r'[MCSLQ]|-?\d*\.?\d+',d);i=0;segs=[];cur=None;cmd=None;last=None
    def num():
        nonlocal i;v=float(tok[i]);i+=1;return v
    while i<len(tok):
        if tok[i] in 'MCSLQ':cmd=tok[i];i+=1
        if cmd=='M':cur=(num(),num());cmd='L';last=None
        elif cmd=='L':
            p=(num(),num());segs.append((cur,tuple(cur[k]+(p[k]-cur[k])/3 for k in(0,1)),tuple(cur[k]+(p[k]-cur[k])*2/3 for k in(0,1)),p));cur=p;last=None
        elif cmd=='C':
            a=(num(),num());b=(num(),num());p=(num(),num());segs.append((cur,a,b,p));cur=p;last=b
        elif cmd=='S':
            b=(num(),num());p=(num(),num());a=(2*cur[0]-last[0],2*cur[1]-last[1]) if last else cur;segs.append((cur,a,b,p));cur=p;last=b
        elif cmd=='Q':
            q=(num(),num());p=(num(),num());a=tuple(cur[k]+2/3*(q[k]-cur[k]) for k in(0,1));b=tuple(p[k]+2/3*(q[k]-p[k]) for k in(0,1));segs.append((cur,a,b,p));cur=p;last=None
    return segs
def pt(s,t):
    u=1-t;return tuple(u*u*u*s[0][k]+3*u*u*t*s[1][k]+3*u*t*t*s[2][k]+t*t*t*s[3][k] for k in(0,1))
def split(s,t):
    l=lambda a,b:tuple(a[k]+(b[k]-a[k])*t for k in(0,1))
    a=l(s[0],s[1]);b=l(s[1],s[2]);c=l(s[2],s[3]);d=l(a,b);e=l(b,c);m=l(d,e)
    return (s[0],a,d,m),(m,e,c,s[3])
def sub(s,t0,t1):
    if t0>0:s=split(s,t0)[1];t1=(t1-t0)/(1-t0)
    if t1<1:s=split(s,t1)[0]
    return s
N=60
class Strand:
    def __init__(s,d,w=13):
        s.segs=[list(g) for g in parse(d)];s.w=w;s.tab=[];L=0;prev=None  # (len,seg,t,x,y)
        # 이음매에서 방향이 조금 어긋나면 맞춘다(어긋난 채로 조각을 얹으면 쐐기 모양 금이 생긴다)
        for i in range(len(s.segs)-1):
            g,h=s.segs[i],s.segs[i+1];p=g[3]
            a=(p[0]-g[2][0],p[1]-g[2][1]);b=(h[1][0]-p[0],h[1][1]-p[1]);la,lb=math.hypot(*a),math.hypot(*b)
            if la<1e-6 or lb<1e-6:continue
            ua=(a[0]/la,a[1]/la);ub=(b[0]/lb,b[1]/lb);dot=ua[0]*ub[0]+ua[1]*ub[1]
            if dot>.94 and dot<.99999:
                m=(ua[0]+ub[0],ua[1]+ub[1]);lm=math.hypot(*m);m=(m[0]/lm,m[1]/lm)
                g[2]=(p[0]-m[0]*la,p[1]-m[1]*la);h[1]=(p[0]+m[0]*lb,p[1]+m[1]*lb)
            elif dot<=.94:print('꺾임',[round(v) for v in p],round(math.degrees(math.acos(max(-1,min(1,dot))))))
        s.segs=[tuple(g) for g in s.segs]
        for i,g in enumerate(s.segs):
            for j in range(N+1):
                if j==0 and i>0:continue
                p=pt(g,j/N)
                if prev:L+=math.dist(p,prev)
                s.tab.append((L,i,j/N,p[0],p[1]));prev=p
        s.len=L
    def at(s,L):
        L=max(0,min(s.len,L))
        for k in range(1,len(s.tab)):
            if s.tab[k][0]>=L:
                a,b=s.tab[k-1],s.tab[k];r=0 if b[0]==a[0] else (L-a[0])/(b[0]-a[0])
                if a[1]==b[1]:return b[1],a[2]+(b[2]-a[2])*r
                return b[1],b[2]*r
        return len(s.segs)-1,1
    def xy(s,L):
        i,t=s.at(L);return pt(s.segs[i],t)
    def near(s,x,y,lo=0,hi=None):
        hi=s.len if hi is None else hi
        return min((e for e in s.tab if lo<=e[0]<=hi),key=lambda e:(e[3]-x)**2+(e[4]-y)**2)[0]
    def d(s,a=0,b=None):
        b=s.len if b is None else b
        (i,t),(j,u)=s.at(a),s.at(b);out=[]
        for k in range(i,j+1):
            g=sub(s.segs[k],t if k==i else 0,u if k==j else 1)
            if not out:out.append('M%s %s'%(f3(g[0][0]),f3(g[0][1])))
            out.append('C'+' '.join(f3(v) for q in g[1:] for v in q))
        return ''.join(out)
    def draw(s,a=0,b=None,caps='round'):
        """가닥의 a~b 구간. caps: round(진짜 실 끝) / butt(이어지는 곳)"""
        b=s.len if b is None else b
        d=s.d(a,b);w=s.w;off=f(a%7)
        ca=' stroke-linecap="butt"' if caps=='butt' else ''
        do=s.d(a+.7,b-.7) if caps=='butt' else d
        return (f'<path d="{do}" stroke="{OUT}" stroke-width="{w+5}"{ca}/><path d="{d}" stroke="{FILL}" stroke-width="{w}"{ca}/>'
                f'<path d="{d}" stroke="{TICK}" stroke-width="{w-1}" stroke-linecap="butt" stroke-dasharray="1.3 5.7" stroke-dashoffset="{off}"/>'
                f'<path d="{s.d(a-2,b+2) if caps=="butt" else d}" stroke="{HI}" stroke-width="{f(w*.2)}" transform="translate(-1.5 -2)"{ca}/>')
_mid=[0];PFX=['k']
def over(top,a,b,under_ds,sh=.2):
    """top 가닥의 a~b 구간을 위에 얹는다. under_ds: 그 밑에 깔린 실의 path d 목록(그늘이 그 위에만 지게)"""
    d=top.d(a,b);_mid[0]+=1;m='%sm%d'%(PFX[0],_mid[0])
    mk=''.join(f'<path d="{u}" stroke="#fff" stroke-width="{top.w}"/>' for u in under_ds)
    # 아래 실: 위 실 가까이에서는 밝은 가운데 선과 결을 지우고 그늘을 얹는다
    shd=(f'<mask id="{m}" maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="290">{mk}</mask>'
         f'<g mask="url(#{m})" stroke-linecap="butt"><path d="{d}" stroke="{FILL}" stroke-width="{top.w+13}"/>'
         f'<g stroke="#7A4208"><path d="{d}" stroke-opacity="{sh}" stroke-width="{top.w+17}"/><path d="{d}" stroke-opacity="{sh*1.4}" stroke-width="{top.w+11}"/></g></g>') if sh else ''
    return shd+top.draw(a,b,'butt')
def ghost(x,y,r=27):return f'<circle cx="{x}" cy="{y}" r="{r}" stroke="{OUT}" stroke-width="2.5" stroke-dasharray="5 6" opacity=".55"/>'
def ball(x,y,r=27):
    k=r/27
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{FILL}" stroke="{OUT}" stroke-width="4"/>'
            f'<path d="M{f(x-22*k)} {f(y-6*k)}Q{x} {f(y-22*k)} {f(x+22*k)} {f(y-6*k)}M{f(x-24*k)} {f(y+6*k)}Q{x} {f(y-8*k)} {f(x+24*k)} {f(y+6*k)}M{f(x-17*k)} {f(y+18*k)}Q{x} {f(y+6*k)} {f(x+17*k)} {f(y+18*k)}" stroke="{OUT}" stroke-width="3"/>')
def label(x,y,t):return f'<text transform="translate({x} {y})" text-anchor="middle" class="flx">{t}</text>'
def arrow(d):return f'<path d="{d}" stroke="#fff" stroke-width="15"/><path d="{d}" stroke="#E4572E" stroke-width="7" marker-end="url(#fa)"/>'
def hand(id,x,y,z,m=0,a=0,X=119,Y=118):
    return f'<g transform="translate({x} {y}){" scale(-1 1)" if m else ""} rotate({-a if m else a})"><image href="h-{id}.webp" width="{f(340*z)}" height="{f(290*z)}" x="{f(-X*z)}" y="{f(-Y*z)}"/></g>'
FHK='<path d="M210-13H-8C-32-16-47-7-47 5C-47 21-28 28-8 26C8 25 18 18 16 11C14 5 4 11-6 9C-16 7-16-4-6-4H16C24-4 26 5 31 13H210Z" fill="#CFC6EE" stroke="#5B4A86" stroke-width="4"/><path d="M-22-7H200" stroke="#fff" stroke-width="3.5" opacity=".7"/><rect x="196" y="-17" width="300" height="34" rx="12" fill="#A98BE0" stroke="#5B4A86" stroke-width="4"/>'
def hook(x,y,a=0):return f'<g transform="translate({x} {y}) rotate({a})">{FHK}</g>'
def svg(body,say,arrows=()):
    _mid[0]=0
    return (f'<svg xmlns="http://www.w3.org/2000/svg" class="flt" viewBox="0 0 340 290" role="img" aria-label="{say}" fill="none" stroke-linecap="round" stroke-linejoin="round">'
            '<style>.flx{font:700 14px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5;paint-order:stroke}</style>'
            '<defs><marker id="fa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M1 0L10 5L1 10Z" fill="#E4572E"/></marker><clipPath id="fc"><path d="M-60-30H-13V3H21V36H-60Z"/></clipPath></defs>'
            f'<g>{body}{"".join(arrow(a) for a in arrows)}</g></svg>')
def _isect(a,b,c,d):
    den=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0])
    if abs(den)<1e-9:return None
    t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/den;u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/den
    return (t,u) if 0<=t<=1 and 0<=u<=1 else None
def crossings(s,step=3):
    """자기 교차점 [(s_lo,s_hi,x,y)] s_lo 순"""
    n=int(s.len/step);P=[(k*s.len/n,)+s.xy(k*s.len/n) for k in range(n+1)];out=[]
    for i in range(n):
        for j in range(i+8,n):
            r=_isect(P[i][1:],P[i+1][1:],P[j][1:],P[j+1][1:])
            if r:
                lo=P[i][0]+r[0]*(P[i+1][0]-P[i][0]);hi=P[j][0]+r[1]*(P[j+1][0]-P[j][0]);x,y=s.xy(lo)
                if not any(abs(o[0]-lo)<6 and abs(o[1]-hi)<6 for o in out):out.append((lo,hi,x,y))
    return sorted(out)
def _dir(s,L):
    p,q=s.xy(L-1),s.xy(L+1);return math.atan2(q[1]-p[1],q[0]-p[0])
def weave(s,spec,log=None,rmax=24,sh=.2):
    """spec: [(x,y,'hi'|'lo')] 교차점마다 어느 쪽(실 길이로 뒤쪽=hi, 앞쪽=lo)이 위인지.
    위 조각의 끝은 이웃 교차점의 자리를 침범하지 않게 양쪽을 따로 줄인다(끝이 다른 조각 위에 얹히면 가로선이 생긴다)"""
    cs=crossings(s);used=set();out='';pat=[]
    foot={}  # 실 위 위치 -> 그 교차가 이 실을 따라 차지하는 반폭
    for c in cs:
        th=abs(math.sin(_dir(s,c[0])-_dir(s,c[1])));h=(s.w+5)/2/max(th,.35)+2.5
        foot[c[0]]=h;foot[c[1]]=h
    for (x,y,top) in spec:
        k=min(range(len(cs)),key=lambda i:(cs[i][2]-x)**2+(cs[i][3]-y)**2);c=cs[k]
        assert k not in used and math.hypot(c[2]-x,c[3]-y)<14,('교차점 못 찾음',x,y,[(round(v[2]),round(v[3])) for v in cs])
        used.add(k);t,u=(c[1],c[0]) if top=='hi' else (c[0],c[1])
        # 위 실이 아래 실과 겹쳐 있는 구간 전체를 덮는다
        U=[s.xy(u+k) for k in range(-26,27,2) if 0<=u+k<=s.len]
        def ext(sg):
            e=0
            while e<60 and 0<=t+sg*e<=s.len and min(math.dist(s.xy(t+sg*e),p) for p in U)<s.w+5.2:e+=1
            return e+1.5
        lim=[ext(-1),ext(1)];warn=''
        for v,h in foot.items():
            if v!=t and t-lim[0]-h+3<v<t+lim[1]+h-3:warn=' !!이웃 교차(s=%d)와 너무 가까움'%v
        pat.append((t-max(lim[0],6),t+max(lim[1],6),u))
        if log is not None:log.append('(%d,%d) 위=%s쪽(s=%d) 아래 s=%d 조각 -%d/+%d%s'%(c[2],c[3],'실뭉치' if top=='hi' else '짧은 실',t,u,lim[0],lim[1],warn))
    # 조각 A의 끝이 조각 B 자리에 닿으면 B를 나중에(위에) 그린다
    def touches(A,B):
        pts=[s.xy(B[0]+(B[1]-B[0])*i/20) for i in range(21)]
        return any(min(math.dist(s.xy(e),p) for p in pts)<s.w+4.5 for e in (A[0],A[1]))
    order=[];rest=list(range(len(pat)))
    while rest:
        free=[i for i in rest if not any(j!=i and touches(pat[j],pat[i]) for j in rest)]
        if not free:
            if log is not None:log.append('!!조각 끝이 서로 물림: %s'%rest)
            free=rest[:1]
        order.append(free[0]);rest.remove(free[0])
    if log is not None:
        ev=[]
        for (x,y,top) in spec:
            k=min(range(len(cs)),key=lambda i:(cs[i][2]-x)**2+(cs[i][3]-y)**2);c=cs[k]
            ev+=[(c[1],'위' if top=='hi' else '밑',k+1),(c[0],'밑' if top=='hi' else '위',k+1)]
        log.append('실뭉치→짧은 실 따라가기: '+' → '.join('%s(#%d)'%(e[1],e[2]) for e in sorted(ev,reverse=True)))
    for i in order:out+=over(s,pat[i][0],pat[i][1],[s.d(pat[i][2]-34,pat[i][2]+34)],sh)
    assert len(used)==len(cs),('지정 안 된 교차점',[(round(v[2]),round(v[3])) for i,v in enumerate(cs) if i not in used])
    return out
def touch(s,gap=None):
    """교차가 아닌데 실끼리 붙어 버린 곳(테두리가 서로 먹힘) 찾기. [(x,y,거리)]"""
    gap=gap or s.w+5.5;cs=crossings(s);n=int(s.len/3);P=[(k*s.len/n,)+s.xy(k*s.len/n) for k in range(n+1)];bad=[]
    for i in range(n+1):
        for j in range(i+14,n+1):
            d=math.dist(P[i][1:],P[j][1:])
            if d<gap and not any(math.hypot(c[2]-(P[i][1]+P[j][1])/2,c[3]-(P[i][2]+P[j][2])/2)<s.w+12 for c in cs):
                if not any(math.hypot(b[0]-P[i][1],b[1]-P[i][2])<10 for b in bad):bad.append((round(P[i][1]),round(P[i][2]),round(d,1)))
    return bad
