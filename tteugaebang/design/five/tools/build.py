# dev178 사본에 five.js/five.css를 끼워 시험 폴더를 만든다 (원본은 읽기만)
import shutil,os,re,json,subprocess,glob
SP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad';O='/Users/sanghyeok/claude-projects/tteugaebang/design/five/';D=SP+'/fvdev'
os.makedirs(D,exist_ok=True)
for f in glob.glob(SP+'/dev178/*.js')+[SP+'/dev178/style.css']:shutil.copy(f,D)
m=open(D+'/more.js').read();a=m.index('/* ---------- 작품 찾기, 뜰 예정');x=m[a:].split('\n');out=[];skip=0
for l in x:
    if re.match(r'(function (wkList|planS|ttSheet|ttSmall)\(|const duRow=)',l):continue
    if l.startswith('async function fcDraw'):skip=1
    if skip:
        if l.rstrip().endswith('return c}'):skip=0
        continue
    out.append(l)
j=open(O+'five.js').read()
open(D+'/more.js','w').write(m[:a]+'\n'.join(out)+'\n'+j)
p=open(D+'/app.js').read();q=re.compile(r'`<button class="mark go ttb".*?</button>`');assert len(q.findall(p))==1
open(D+'/app.js','w').write(q.sub('fvTtb(p)',p))
open(D+'/style.css','a').write('\n'+open(O+'five.css').read())
