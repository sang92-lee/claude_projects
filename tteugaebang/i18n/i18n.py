"""뜨숲 번역기. 한국어 소스에서 글만 뽑아(units) 영어·일본어판 js를 만든다.
  python3 i18n.py units <소스폴더>          → units.json (번역할 글 목록, {0} {1}은 코드가 채우는 자리)
  python3 i18n.py build <소스폴더> <언어>    → <소스폴더>/<이름>.<언어>.js
  python3 i18n.py prune <소스폴더> en ja    → 앱에서 사라진 글의 번역을 지운다
번역문에서 {1}{0}처럼 순서를 바꿔도 되고, {0|02}는 두 자리로 채운다(5 → 05).
같은 글이 자리마다 다르게 옮겨져야 하면 <언어>.json에 "파일명::글"로 따로 적는다.
"""
import re,glob,os,json,sys
HERE=os.path.dirname(os.path.abspath(__file__));KO=re.compile('[가-힣]')
SKIP={'boot','hello','sw','load'}   # 글이 없거나 따로 다루는 파일
DAY={'밤','새벽','아침','낮','노을','땅거미'}
KEEP={'nap':DAY,'dex':DAY,'coco':DAY,'art':{'살구','크림','세이지','저녁 파랑','자두','겨자','이끼','하늘'},'app':{'살구','자두'}}   # 저장되는 값이라 바꾸면 안 되는 말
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
# 일본어 줄바꿈: 아이폰은 문절에서 끊을 줄 모른다. 끊어도 되는 자리에 폭 없는 칸(U+200B)을 넣고, 나머지는 CSS가 안 끊는다
ZW='\u200b';HI='[ぁ-ん]';PA='をはがにでとへもてただるのうくなよねずばらかえやいん'
NOB='方出物目側先系屋上下' # 使い方, 思い出, 仕立て屋처럼 앞말에 붙는 글자
WD='(?:この|その|どの|ここ|そこ|どこ|もう|まだ|また|いつ|すぐ|いっしょ|ひとつ|わたし|あみもり|もぞっこ|ください|あります|ありません|できます|なります)'
def phrase(v):
    if len(HR.sub('',v))<8 or '\n' in v and len(v)<12:return v
    o='';n=len(v)
    for i,c in enumerate(v):
        p=v[i-1] if i else '';q=v[i-2] if i>1 else ''
        big=re.match('[一-龠々ァ-ヴA-Za-z0-9「（\ue000-\uf8ff{]',c);hon=c in'おご' and i+1<n and re.match('[一-龠]',v[i+1])
        cut=p=='を' and c not in'、。」）！？'
        if p and re.match(HI,p) and not cut:
            ok=p in PA and not(p in'おご') and not(p in'いてえ' and c in NOB) and not(p=='け' and q not in'だわ') and not(p=='え' and q not in'まさ') and not(p=='ら' and q not in'かなたく')
            cut=ok and (big or hon) or (p in'をはがにでともへの' and ok and re.match(WD,v[i:]) and not(q=='き' and p=='の') and v[i-2:i+2] not in('となり',))
            if p=='と' and q=='ひ' and c in'口息目':cut=False
            if c in'「（':cut=True
        if p and p in'、。！？' and c not in' 　、。！？」）<':cut=True
        if cut and p!='>' and (i<n-1 or p in'、。！？'):o+=ZW
        o+=c
    return o
class Tr:
    def __init__(s,src,name,fn,en=0,ja=0):s.s,s.name,s.fn,s.en,s.ja=src,name,fn,en,ja and name not in('nat','share','alarm')
    def conv(s,t,q,ex):
        o='';p=0;tg=[m.span() for m in TAG.finditer(t) if not INL.fullmatch(m.group())] if s.ja else []
        for a,b in runs(t):
            key,hs=show(t[a:b]);v=s.fn(key,s.name,[ex.get(h,'') for h in hs]);o+=t[p:a]
            if v is None:o+=t[a:b]
            else:
                if s.ja and not any(x<=a<y for x,y in tg):v=phrase(v)
                v=v.replace(q,'\\'+q) if q!='`' else v.replace('`','\\`').replace('${','\\${')
                v=re.sub(r'\{(\d+)(\|02)?\}',lambda m:hs[int(m[1])]+('\ue7ff' if m[2] else ''),v);o+=v
            p=b
        return o+t[p:]
    def out(s,l,a,b):
        o='';p=a
        for k in l:
            o+=s.s[p:k[1]];p=k[2];r=s.s[k[1]:k[2]]
            if k[0]=='s' and r[1:-1] in KEEP.get(s.name,()):o+=r
            elif k[0]=='s':o+=r[0]+s.conv(r[1:-1],r[0],{})+r[0] if KO.search(r) else r
            elif k[0]=='r':   # 말을 알아듣는 규칙: 원래 규칙에 그 나라 말을 덧붙인다 (코코와 꼬물이의 대답)
                v=s.fn(r,s.name,['규칙']) if KO.search(r) and s.name in('coco','app') and not r.startswith('/^') else None
                o+=r if not v else '/(?:'+r[1:r.rindex('/')]+')|'+v.strip('/')+'/i'
            else:
                t='';ex={};src={}
                for q in k[3]:
                    if len(q)==2:t+=s.s[q[0]:q[1]]
                    else:h=H(len(ex));t+=h;ex[h]=s.out(q[2],q[0],q[1]);src[h]=s.s[q[0]:q[1]]
                t=s.conv(t,'`',src)
                if s.en:   # 1 rows → 1 row. 값을 바꾸는 식(=, ++, await)은 건드리지 않는다
                    ok=lambda h:h in ex and not re.search(r'[^=!<>]=[^=>]|\+\+|--|await|\(\)',src[h]) 
                    def one(m):
                        if not ok(m[1]):return m[0]
                        h=H(len(ex));ex[h]=f"({ex[m[1]]})==1?'':'s'";return m[1]+m[2]+h
                    t=re.sub('([\ue000-\ue7fe])((?:</b>)? (?:row|ball|day|project|yarn|member|note|photo|home|request))s\\b',one,t)
                    def unit(m):
                        if not ok(m[1]) or not re.fullmatch(r'(U|unT)\([^()]*\)',src.get(m[2],'')):return m[0]
                        h=H(len(ex));ex[h]=f"({ex[m[1]]})==1&&{ex[m[2]]}!='cm'?' row':{ex[m[2]]}";return m[1]+h
                    t=re.sub('([\ue000-\ue7fe])([\ue000-\ue7fe])',unit,t)
                t=HR.sub(lambda m:m.group(),t)
                o+='`'+re.sub('([\ue000-\ue7fe])(\ue7ff?)',lambda m:'${'+(f"String({ex[m[1]]}).padStart(2,'0')" if m[2] else ex[m[1]])+'}',t)+'`'
        return o+s.s[p:b]
    def run(s):return s.out(scan(s.s)[0],0,len(s.s))
def files(d):return [f for f in sorted(glob.glob(d+'/*.js')) if re.fullmatch(r'[a-z]+',os.path.basename(f)[:-3]) and os.path.basename(f)[:-3] not in SKIP]
def lines(d):
    U={}
    def fn(k,name,ex):
        u=U.setdefault(k,[k,[],[]]);name not in u[1] and u[1].append(name)
        if not u[2] and ex:u[2]=[e[:44].replace('\n',' ') for e in ex]
    for f in files(d):Tr(open(f).read(),os.path.basename(f)[:-3],fn).run()
    return list(U.values())
if __name__=='__main__':
    d=sys.argv[2];U=lines(d)
    if sys.argv[1]=='units':   # 아직 안 옮긴 글만 번호를 매겨 적는다
        L=sys.argv[3] if len(sys.argv)>3 else '';p=f'{HERE}/{L}.json';D=json.load(open(p)) if L and os.path.exists(p) else {};V=[u for u in U if u[0] not in D]
        open(f'{HERE}/todo{L and "."+L}.txt','w').write(''.join(f"{i}|{','.join(f)}|{k.replace(chr(10),'⏎')}{'   «'+' ; '.join(x)+'»' if x else ''}\n" for i,(k,f,x) in enumerate(V)));json.dump([u[0] for u in V],open(f'{HERE}/todo{L and "."+L}.json','w'),ensure_ascii=False);print(len(V),'개',sum(len(u[0]) for u in V),'글자')
    elif sys.argv[1]=='prune':   # 앱에서 사라진 글의 번역을 지운다
        for L in sys.argv[3:]:
            p=f'{HERE}/{L}.json';D=json.load(open(p));ok=set()
            def fn(k,name,ex):ok.update((name+'::'+k,k));return D.get(name+'::'+k,D.get(k))
            for f in files(d):Tr(open(f).read(),os.path.basename(f)[:-3],fn,L=='en').run()
            E={k:v for k,v in D.items() if k in ok};json.dump(E,open(p,'w'),ensure_ascii=False,indent=0);print(L,len(D),'→',len(E))
    elif sys.argv[1]=='merge':   # 번호|옮긴 글 → <언어>.json
        L=sys.argv[3];K=json.load(open(sys.argv[5] if len(sys.argv)>5 else f'{HERE}/todo.json'));p=f'{HERE}/{L}.json';D=json.load(open(p)) if os.path.exists(p) else {};bad=0;seen=set()
        for n,l in enumerate(open(sys.argv[4],encoding='utf-8')):
            l=l.rstrip('\n')
            if not l.strip():continue
            m=re.match(r'(\d+)(?:@([a-z]+))?\|(.*)$',l)
            if not m or int(m[1])>=len(K):print('줄이 이상함',n+1,l[:60]);bad+=1;continue
            k=K[int(m[1])];v=m[3].replace('⏎','\n');a=set(re.findall(r'\{(\d+)',k));b=set(re.findall(r'\{(\d+)',v));seen.add(int(m[1]))
            if b-a:print('없는 자리를 씀',m[1],k[:50],'→',v[:50]);bad+=1
            elif a-b and not k.startswith('/'):print('자리가 빠짐(일부러면 괜찮음)',m[1],k[:50],'→',v[:50])
            if KO.search(v):print('한글이 남음',m[1],v[:60]);bad+=1
            if len(INL.findall(k))!=len(INL.findall(v)):print('꼬리표 수가 다름',m[1],k[:50],'→',v[:50]);bad+=1
            D[(m[2]+'::' if m[2] else '')+k]=v
        json.dump(D,open(p,'w'),ensure_ascii=False,indent=0);mi=[i for i in range(len(K)) if i not in seen];print(L,len(D),'개, 고칠 것',bad,', 빠진 번호',len(mi),mi[:60])
    else:
        L=sys.argv[3];D=json.load(open(f'{HERE}/{L}.json'));miss=set()
        def fn(k,name,ex):
            v=D.get(name+'::'+k,D.get(k));v is None and miss.add(k);return v
        for f in files(d):open(f[:-3]+f'.{L}.js','w').write(Tr(open(f).read(),os.path.basename(f)[:-3],fn,L=='en',L=='ja').run())
        print(L,'안 옮긴 글',len(miss));[print('  ',m) for m in sorted(miss)]
