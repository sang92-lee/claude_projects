# 확인판: forest.js 를 진짜 앱에 끼워 넣고 찍는다.  python3 preview.py [번호 …]   (안 적으면 전부, 1분쯤)
#  1 그림표   2 지도 전체   3 귤숲(풍경, 모임터에 앉음, 밤)   4 양떼 언덕(같은 순서)   5 공원 네 자리   6 숲 지도 창
import sys,os,re,threading,http.server,io;D=os.path.dirname(os.path.abspath(__file__));SP=os.path.dirname(D);SITE=SP+'/w231/devd'
SRC=open(D+'/forest.js',encoding='utf8').read().strip()
if re.search('[가-힣]',re.sub(r'//[^\n]*','',SRC)):sys.exit('forest.js 안에 한글이 있음(설명 줄 말고)')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a):super().__init__(*a,directory=SITE)
    def log_message(s,*a):pass
    def do_GET(s):
        q=s.path.split('?')[0].split('#')[0]
        if q=='/town.js':
            t=open(SITE+'/town.js',encoding='utf8').read();a='/* <새 숲 그림>';b='/* </새 숲 그림> */';i=t.index(a);j=t.index(b)
            o=(t[:i]+a+' */\n'+SRC+'\n'+t[j:]).encode();s.send_response(200);s.send_header('content-type','text/javascript; charset=utf-8');s.send_header('content-length',str(len(o)));s.end_headers();s.wfile.write(o)
        elif q in('/','/index.html'):
            o=open(SITE+'/index.html',encoding='utf8').read().replace('</body>',"<script>needOnb=()=>0;window.TPX=tpGo;tpGo=()=>{};{const o=needLg;needLg=()=>window.LGT?o():0}</script></body>").encode();s.send_response(200);s.send_header('content-type','text/html; charset=utf-8');s.send_header('content-length',str(len(o)));s.end_headers();s.wfile.write(o)
        else:super().do_GET()
v=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=v.serve_forever,daemon=True).start()
os.environ['NP']='1';os.environ['PORT']=str(v.server_address[1]);sys.path.insert(0,D+'/_h');sys.path.insert(1,SP+'/rm11');import h
a="blockConcurrencyWhile:f=>ready=f()})";h.INIT=h.INIT.replace(a,a[:-1]+",{FOLK:'1'})")
from PIL import Image
W=set(sys.argv[1:]) or set('123456')
SET="S.opt.t1={home:1,work:1,town:1,yarn:1,cal:1};S.opt.qt=1;S.opt.co=false;ttlTm=1;for(const k in TTL)ttlS().got[k]=1;save();napMin=()=>780;A.tab('town');0"
def shot(g,clip=None):return Image.open(io.BytesIO(g.screenshot(clip=clip) if clip else g.screenshot())).convert('RGB')
def row(ims,p,mx=2000):
    w=sum(i.width for i in ims)+12*(len(ims)-1);m=Image.new('RGB',(w,max(i.height for i in ims)),'white');x=0
    for i in ims:m.paste(i,(x,0));x+=i.width+12
    k=min(1,mx/w);m.resize((int(w*k),int(m.height*k)),Image.LANCZOS).save(D+'/'+p)
def at(g,x,y,z=1):
    g.evaluate("([x,y,z])=>{S.opt.zm=z;T.z=z;twSize();T.me={x,y,walk:0};T.path=[];T.joy=null;T.jv={x:0,y:0};T.fx=T.fy=0;T.cx=x-T.vw/2;T.cy=y-T.vh/2;T.follow=1;T.L=null}",[x,y,z]);g.wait_for_timeout(1300)
BAD=[]
if W&set('13456'):
  with h.page('ch',lang='ko',vp=(390,780),n=8) as g:
    ev=g.evaluate;w=g.wait_for_timeout;ev(SET);w(1800)
    if '1' in W:
        ev("""(async()=>{await document.fonts.ready;const o=document.createElement('div');o.id='HX';o.style.cssText='position:fixed;left:0;top:0;width:1500px;height:1330px;z-index:99999;background:#fff;font:700 15px sans-serif;color:#4A3B40';
        const cell=(svg,w,hh,bg,k)=>`<span style="display:inline-block;width:${w}px;height:${hh}px;background:${bg};margin:3px;border-radius:8px;vertical-align:top">${(k==null?svg:dood(svg,k,{x:1})).replace('<svg ',`<svg style="visibility:visible" width="${w}" height="${hh}" `)}</span>`;
        let s='';
        for(const i of[0,1]){const t=FOREST.th[i];s+=`<div style="padding:6px"><div>${i?'2. 양떼 언덕':'1. 귤숲'}: 나무 세 색 × 세 모양</div>`+t.t.flatMap((c,a)=>[0,1,2].map(v=>cell(FOREST.tree[i](c,v,0),102,159,t.g,'t'+i+a+v))).join('')+`</div><div style="padding:0 6px">작은 것 셋, 모임터 그림, 깔개 가운데 것, 벤치<br>`+[0,1,2].map(k=>cell(FOREST.tiny[i](k),108,108,t.g,'m'+i+k)).join('')+cell(`<svg viewBox="-86 -114 172 126">${FOREST.land[i]()}</svg>`,410,300,t.g,'bk'+i)+cell(`<svg viewBox="-86 -114 172 134">${FOREST.mid[i]()}</svg>`,300,234,FOREST.mat[i],'ce'+i)+cell(benchS(6+i),176,96,t.g,'bench'+i)+`</div>`}
        s+='<div style="padding:6px">옆 숲 나무들(견주어 보기): 새싹, 벚꽃, 바다, 눈, 단풍, 라벤더 / 버섯 / 단풍 모임터 처마<br>'+[0,1,2,3,4,5].map(k=>cell(treeA(k,THM[k].t[0],0,0),102,159,THM[k].g,'o'+k)).join('')+cell(mushS('#E8694F'),108,108,THM[0].g,'om')+cell(`<svg viewBox="-86 -114 172 126">${LAND[4]()}</svg>`,218,160,THM[4].g,'ob')+'</div>';
        o.innerHTML=s;document.body.append(o)})()""");g.set_viewport_size({'width':1500,'height':1330});ev("document.querySelectorAll('.ttln,#toast').forEach(e=>e.remove());0");w(700);shot(g).save(D+'/1_그림표.png');ev("HX.remove()");g.set_viewport_size({'width':390,'height':780});w(500)
    for n,k,nm in(('3',7,'귤숲'),('4',8,'양떼언덕')):
        if n not in W:continue
        c=ev(f"cell({k})");L=[]
        at(g,c['x']+300,c['y']+575);L.append(shot(g));at(g,c['x']+430,c['y']+760);L.append(shot(g))
        ev(f"campIn({k-1},landAt({k}));0");w(2600);L.append(shot(g));ev("campOut()");w(300)
        ev("napMin=()=>1380;document.documentElement.classList.add('night');0");at(g,c['x']+560,c['y']+520);w(500);L.append(shot(g));ev("napMin=()=>780;document.documentElement.classList.remove('night');0");row(L,f'{n}_{nm}.png')
    if '5' in W:
        L=[]
        for x,y in((1260,640),(1260,960),(1260,60),(900,560)):at(g,x,y);L.append(shot(g))
        row(L,'5_공원.png')
    if '6' in W:
        at(g,1260,700);L=[]
        ev("mapSheet();0");w(1800);L.append(shot(g));ev("document.querySelector('#sheet').scrollTop=9999");w(300);L.append(shot(g));row(L,'6_지도창.png');ev("close()")
    BAD+=g.er+ev('ERRS')
if '2' in W:
  with h.page('ch',lang='ko',vp=(900,1200),n=8) as g:
    ev=g.evaluate;w=g.wait_for_timeout;ev(SET);w(1500)
    ev("(()=>{for(const q of['.tw1','.mm','.twb','.twj','.twe','.gear','.twc','nav','.cob','#toast'])document.querySelectorAll(q).forEach(e=>e.style.visibility='hidden')})()")
    vw,vh=ev("(()=>{T.z=.42;S.opt.zm=.42;twSize();return[T.vw,T.vh]})()");ev("Object.defineProperty(T,'L',{configurable:true,get:()=>[-1e5,1e5,-1e5,1e5],set(){}});0");out=None
    import math;nx=math.ceil(2760/vw);ny=math.ceil(3560/vh)
    for j in range(ny):
        for i in range(nx):
            X=-120+i*vw;Y=-1220+j*vh;ev("([x,y])=>{T.follow=0;T.me={x:1260,y:700,walk:0};T.cx=x;T.cy=y;T.Lm=[T.me.x,T.me.y,T.vw,T.vh,x,y]}",[X,Y]);w(1300)
            im=Image.open(io.BytesIO(g.query_selector('.town canvas').screenshot())).convert('RGB')
            if out is None:out=Image.new('RGB',(im.width*nx,im.height*ny))
            out.paste(im,(i*im.width,j*im.height))
    k=out.width/nx/vw;out=out.crop((0,0,int(2760*k),int(3560*k)));out.resize((1500,int(1500*out.height/out.width)),Image.LANCZOS).save(D+'/2_지도.png');BAD+=g.er+ev('ERRS')
v.shutdown();print('오류',BAD if BAD else '없음')
