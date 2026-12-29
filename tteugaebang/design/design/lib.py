import re,math
STYLE='<style>.flx{font:700 14px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5px;paint-order:stroke;stroke-linejoin:round}</style>'
def mixhex(c,o,a,b):
    return '#'+''.join('%02x'%round(int(c[i:i+2],16)*a+int(o[i:i+2],16)*b) for i in (1,3,5))
def hi(c): return '#'+''.join('%02x'%((int(c[i:i+2],16)+255)>>1) for i in (1,3,5))
def Y(ds,w=13,c='#F2B84B',o='#8A5A1E',plain=()):
    """한 가닥(또는 이어진 한 덩어리)을 층별로 그린다: 테두리 전부 -> 속 전부 -> 결 -> 빛. 같은 묶음 안에서는 이음매 테두리가 생기지 않는다."""
    if isinstance(ds,str): ds=[ds]
    al=list(ds)+list(plain)
    s=''.join(f'<path d="{d}" stroke="{o}" stroke-width="{w+5}"/>' for d in al)
    s+=''.join(f'<path d="{d}" stroke="{c}" stroke-width="{w}"/>' for d in al)
    if w>10: s+=''.join(f'<path d="{d}" stroke="{mixhex(c,o,.72,.28)}" stroke-width="{w-1}" stroke-linecap="butt" stroke-dasharray="1.3 5.7"/>' for d in ds)
    s+=''.join(f'<path d="{d}" stroke="{hi(c)}" stroke-width="{round(w*.2,1)}" transform="translate(-1.5 -2)"/>' for d in ds)
    return s
def CR(ds,w=13): return Y(ds,w,'#EBDCBC','#A98F63')
HOOKP='<path d="M210-13H-8C-32-16-47-7-47 5C-47 21-28 28-8 26C8 25 18 18 16 11C14 5 4 11-6 9C-16 7-16-4-6-4H16C24-4 26 5 31 13H210Z" fill="#CFC6EE" stroke="#5B4A86" stroke-width="4"/><path d="M-22-7H200" stroke="#fff" stroke-width="3.5" opacity=".7"/><rect x="196" y="-17" width="300" height="34" rx="12" fill="#A98BE0" stroke="#5B4A86" stroke-width="4"/>'
class Hook:
    def __init__(s,x,y,a=0,sc=1,extra=''):
        s.x,s.y,s.a,s.sc,s.extra=x,y,a,sc,extra
        q=math.radians(a);s.c,s.s=math.cos(q),math.sin(q)
    def g(s,lx,ly):  # local -> global
        lx*=s.sc;ly*=s.sc
        return (s.x+lx*s.c-ly*s.s, s.y+lx*s.s+ly*s.c)
    def l(s,gx,gy):
        dx,dy=gx-s.x,gy-s.y
        return ((dx*s.c+dy*s.s)/s.sc,(-dx*s.s+dy*s.c)/s.sc)
    def svg(s):
        return f'<g transform="translate({s.x:.1f} {s.y:.1f}) rotate({s.a}) scale({s.sc})">{HOOKP}{s.extra}</g>'
def P(h,pts):
    return ' '.join('%.1f %.1f'%h.g(*p) for p in pts)
_n=[0]
def front(content,poly):
    _n[0]+=1;i='fr%d'%_n[0]
    return f'<clipPath id="{i}"><path d="M{poly}Z"/></clipPath><g clip-path="url(#{i})">{content}</g>'
def loop(h,lf,lb,B,B2=None,pk=None,side=1,bulge=.3,sp=.45,hw=9):
    """바늘 h 위 고리 한 가닥. lf: 앞 가닥이 바늘대를 건너는 자리(바늘 좌표 x), lb: 뒤 가닥 자리.
    B: 앞 가닥이 코에서 나오는 점, B2: 뒤 가닥이 코로 들어가는 점(없으면 B 한 점에서 만나는 물방울).
    돌려주는 값: (path d, 뒤 가닥이 바늘 뒤로 숨는 네모)"""
    r=13;sg=side
    if pk is None: pk=hw+2
    e=r+3;m=(lf+lb)/2;top=-(r+pk)
    def q(x,y): return (x,y*sg)
    fx,fy=h.l(*B);fy*=side
    if B2 is None:
        bx,by=fx,fy
        pts1=[q(fx+(lf-fx)*sp,fy-(fy-e)*bulge),q(lf,e+(fy-e)*.45),q(lf,e)]
        pts4=[q(lb,e+(by-e)*.45),q(bx+(lb-bx)*sp,by-(by-e)*bulge),q(bx,by)]
    else:
        bx,by=h.l(*B2);by*=side
        pts1=[q(fx+(lf-fx)*.15,fy-(fy-e)*.5),q(lf,e+(fy-e)*.4),q(lf,e)]
        pts4=[q(lb,e+(by-e)*.4),q(bx+(lb-bx)*.15,by-(by-e)*.5),q(bx,by)]
    pts2=[q(lf,-4),q(lf,top),q(m,top)]
    pts3=[q(lb,top),q(lb,-4),q(lb,e)]
    d='M%.1f %.1f'%B+''.join('C'+P(h,p) for p in (pts1,pts2,pts3,pts4))
    x0,x1=(m,lb+hw+8) if lf<lb else (lb-hw-8,m)
    hole=P(h,[q(x0,-r-2.2),q(x1,-r-2.2),q(x1,r+2.2),q(x0,r+2.2)])
    return d,hole
def over(content,hole):
    """content 를 바늘 위에 그리되 hole(뒤 가닥이 숨는 네모)만 비운다. 같은 path 를 통째로 그리므로 이음매가 없다."""
    _n[0]+=1;i='ov%d'%_n[0]
    return f'<clipPath id="{i}"><path clip-rule="evenodd" d="M-500-500H900V900H-500ZM{hole}Z"/></clipPath><g clip-path="url(#{i})">{content}</g>'
def T(x,y,t): return f'<text transform="translate({x} {y})" text-anchor="middle" class="flx">{t}</text>'
def ARROW(d): return f'<path d="{d}" stroke="#fff" stroke-width="15"/><path d="{d}" stroke="#E4572E" stroke-width="7" marker-end="url(#fa)"/>'
def SVG(vb,body,label=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" class="flt" viewBox="{vb}" role="img" aria-label="{label}" fill="none" stroke-linecap="round" stroke-linejoin="round">{STYLE}<defs><marker id="fa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M1 0L10 5L1 10Z" fill="#E4572E"/></marker></defs><g>{body}</g></svg>'
def rm_paths(s,ds):
    for d in ds:
        s=re.sub(r'<path d="%s"[^>]*/>'%re.escape(d),'',s)
    return s
def cut_g(s,start):
    i=s.index(start);j=i;dep=0
    for m in re.finditer(r'<g\b|</g>',s[i:]):
        dep+=1 if m.group()!='</g>' else -1
        if dep==0: j=i+m.end();break
    return s[:i],s[j:]
def cut_el(s,start,end):
    i=s.index(start);j=s.index(end,i)+len(end);return s[:i]+s[j:]
def inner(s):
    s=s[s.index('</defs>')+7:]
    return s[s.index('<g>')+3:s.rindex('</g></svg>')]

def hook_fit(tip,cap,cap_local):
    lx,ly=cap_local[0]+47,cap_local[1]-5
    a=math.degrees(math.atan2(cap[1]-tip[1],cap[0]-tip[0])-math.atan2(ly,lx))
    h=Hook(0,0,a);gx,gy=h.g(*cap_local)
    return Hook(cap[0]-gx,cap[1]-gy,round(a,2))
