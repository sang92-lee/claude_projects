"""뜨숲 번역기. 한국어 소스에서 글만 뽑아(units) 영어·일본어판 js를 만든다.
  python3 i18n.py units <소스폴더>          → units.json (번역할 글 목록, {0} {1}은 코드가 채우는 자리)
  python3 i18n.py build <소스폴더> <언어>    → <소스폴더>/<이름>.<언어>.js
번역문에서 {1}{0}처럼 순서를 바꿔도 되고, {0|02}는 두 자리로 채운다(5 → 05).
같은 글이 자리마다 다르게 옮겨져야 하면 <언어>.json에 "파일명::글"로 따로 적는다.
"""
import re,glob,os,json,sys
HERE=os.path.dirname(os.path.abspath(__file__));KO=re.compile('[가-힣]')
SKIP={'boot','hello','mini','sw'}   # 글이 없거나 따로 다루는 파일
INL=re.compile(r'</?(?:b|br|em|i|strong|wbr)>');TAG=re.compile(r'<[a-zA-Z/!][^<>]*>');ATT=re.compile(r'\b(placeholder|aria-label|title|alt|label|content|value)="([^"]*)"')
def scan(s,i=0,end=None):
    """i부터 읽어 (글자열/틀) 목록과 끝 자리를 준다. 틀 안의 ${}는 안쪽 목록을 따로 갖는다"""
    out=[];d=0;prev='';n=len(s)
    while i<n:
        c=s[i]
        if c in'"\'':
            j=i+1
            while s[j]!=c:j+=2 if s[j]=='\\' else 1
            out.append(('s',i,j+1));i=j+1;prev='x';continue
        if c=='`':
            j=i+1;b=j;parts=[]
            while s[j]!='`':
                if s[j]=='\\':j+=2;continue
                if s[j:j+2]=='${':
                    sub,k=scan(s,j+2,'}');parts+=[(b,j),(j+2,k,sub)];j=b=k+1;continue
                j+=1
            parts.append((b,j));out.append(('t',i,j+1,parts));i=j+1;prev='x';continue
        if s[i:i+2]=='//':
            i=s.find('\n',i);i=n if i<0 else i;continue
        if s[i:i+2]=='/*':i=s.index('*/',i)+2;continue
        if c=='/' and (prev=='' or prev in'(,=:[!&|?{};+-*%<>~^' or re.search(r'\b(return|typeof|case)\s*$',s[max(0,i-9):i])):
            j=i+1;cl=0
            while True:
                if s[j]=='\\':j+=2;continue
                if s[j]=='[':cl=1
                elif s[j]==']':cl=0
                elif s[j]=='/' and not cl:break
                j+=1
            out.append(('r',i,j+1));i=j+1
            while i<n and s[i].isalpha():i+=1
            prev='x';continue
        if end and c==end and d==0:return out,i
        if c in'({[':d+=1
        if c in')}]':d-=1
        if not c.isspace():prev=c
        i+=1
    return out,i
H=lambda i:chr(0xE000+i);HR=re.compile('[\ue000-\uf8ff]')
def runs(t):
    """꼬리표를 뺀 글 덩어리의 자리들"""
    cut=[];p=0
    def add(a,b):
        while a<b and t[a] in' \n\t⏎':a+=1
        while b>a and t[b-1] in' \n\t':b-=1
        if a<b and KO.search(t[a:b]):cut.append((a,b))
    for m in TAG.finditer(t):
        if INL.fullmatch(m.group()):continue
        add(p,m.start());p=m.end()
        for q in ATT.finditer(m.group()):add(m.start()+q.start(2),m.start()+q.end(2))
    add(p,len(t));return sorted(cut)
def show(u):
    k={};return HR.sub(lambda m:'{%d}'%k.setdefault(m.group(),len(k)),u),list(k)
class Tr:
    def __init__(s,src,name,fn):s.s,s.name,s.fn=src,name,fn
    def conv(s,t,q,ex):
        o='';p=0
        for a,b in runs(t):
            key,hs=show(t[a:b]);v=s.fn(key,s.name,[ex.get(h,'') for h in hs]);o+=t[p:a]
            if v is None:o+=t[a:b]
            else:
                v=v.replace(q,'\\'+q) if q!='`' else v.replace('`','\\`').replace('${','\\${')
                v=re.sub(r'\{(\d+)(\|02)?\}',lambda m:hs[int(m[1])]+('\ue7ff' if m[2] else ''),v);o+=v
            p=b
        return o+t[p:]
    def out(s,l,a,b):
        o='';p=a
        for k in l:
            o+=s.s[p:k[1]];p=k[2];r=s.s[k[1]:k[2]]
            if k[0]=='s':o+=r[0]+s.conv(r[1:-1],r[0],{})+r[0] if KO.search(r) else r
            elif k[0]=='r':o+=r
            else:
                t='';ex={};src={}
                for q in k[3]:
                    if len(q)==2:t+=s.s[q[0]:q[1]]
                    else:h=H(len(ex));t+=h;ex[h]=s.out(q[2],q[0],q[1]);src[h]=s.s[q[0]:q[1]]
                t=s.conv(t,'`',src);t=HR.sub(lambda m:m.group(),t)
                o+='`'+re.sub('([\ue000-\ue7fe])(\ue7ff?)',lambda m:'${'+(f"String({ex[m[1]]}).padStart(2,'0')" if m[2] else ex[m[1]])+'}',t)+'`'
        return o+s.s[p:b]
    def run(s):return s.out(scan(s.s)[0],0,len(s.s))
def files(d):return [f for f in sorted(glob.glob(d+'/*.js')) if re.fullmatch(r'[a-z]+',os.path.basename(f)[:-3]) and os.path.basename(f)[:-3] not in SKIP]
if __name__=='__main__':
    d=sys.argv[2]
    if sys.argv[1]=='units':
        U={}
        def fn(k,name,ex):
            u=U.setdefault(k,{'k':k,'f':[],'x':[]});name not in u['f'] and u['f'].append(name)
            if not u['x'] and ex:u['x']=[e[:48] for e in ex]
        for f in files(d):Tr(open(f).read(),os.path.basename(f)[:-3],fn).run()
        json.dump(list(U.values()),open(HERE+'/units.json','w'),ensure_ascii=False,indent=0);print(len(U),'개',sum(len(k) for k in U),'글자')
    else:
        L=sys.argv[3];D=json.load(open(f'{HERE}/{L}.json'));miss=set()
        def fn(k,name,ex):
            v=D.get(name+'::'+k,D.get(k))
            if v is None:miss.add(k)
            elif set(re.findall(r'\{(\d+)',v))-set(re.findall(r'\{(\d+)',k)):raise SystemExit(f'없는 자리: {k} → {v}')
            return v
        for f in files(d):open(f[:-3]+f'.{L}.js','w').write(Tr(open(f).read(),os.path.basename(f)[:-3],fn).run())
        print(L,'안 옮긴 글',len(miss));[print('  ',m) for m in list(miss)[:40]]
