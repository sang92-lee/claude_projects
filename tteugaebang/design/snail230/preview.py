# 확인판: snail.js 를 진짜 앱에 끼워 넣고 찍는다 → map.png(지도 낮·밤·작게), houses.png(집 일곱 나란히), room.png(방 낮·밤)
import sys,os,threading,http.server;D=os.path.dirname(os.path.abspath(__file__));SP=os.path.dirname(D);SITE=SP+'/w230/old/229'
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a):super().__init__(*a,directory=SITE)
    def log_message(s,*a):pass
    def do_GET(s):
        if s.path.split('?')[0].split('#')[0] in('/','/index.html'):
            b=open(SITE+'/index.html').read().replace('</body>',"<script>needOnb=()=>0;window.TPX=tpGo;tpGo=()=>{};{const o=needLg;needLg=()=>window.LGT?o():0}</script></body>").encode();s.send_response(200);s.send_header('Content-Type','text/html; charset=utf-8');s.send_header('Content-Length',str(len(b)));s.end_headers();s.wfile.write(b)
        else:super().do_GET()
v=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=v.serve_forever,daemon=True).start()
os.environ['NP']='1';os.environ['PORT']=str(v.server_address[1]);sys.path.insert(0,SP+'/w230/rm');sys.path.insert(0,SP+'/rm11');import h
from PIL import Image
src=open(D+'/snail.js').read()
with h.page('ch',lang='ko',vp=(390,780),n=5) as g:
    ev=g.evaluate;w=g.wait_for_timeout
    ev(src+";HD[6]=SNAIL.house;RM_FOLK[6]=SNAIL.room;0")
    id=ev("(()=>{S.opt.t1={home:1,work:1,town:1,yarn:1,cal:1};S.opt.qt=1;S.opt.co=false;ttlTm=1;for(const k in TTL)ttlS().got[k]=1;save();const q=[...SV.o.H.values()].find(h=>h.id!=S.town.id);Object.assign(q,{bot:7,ho:6,k:DOOS[6][0],n:'느린이',o:SNAIL.o,c:SNAIL.c,cl:SNAIL.cl,ac:'',w:[{i:'fk0x0',n:'아주 긴 목도리',k:'scarf',c:'#9CC4E4',m:[],fz:0,r:120,g:365,u:'단',t:0,d:0,y:'',nd:'대바늘 6mm',ph:0}]});T.woods.clear();T.ask={};A.tab('town');return q.id})()");w(2500)
    def at():ev("(()=>{const q=SV.o.H.get('%s'),d=stand(q.f,q.s);T.me={x:d.x+60,y:d.y+40,walk:0};T.path=[];T.follow=1;0})()"%id)
    at();w(1500);g.screenshot(path=D+'/_a.png');ev("napMin=()=>1380;tArt.clear();document.documentElement.classList.add('night');0");w(1800);g.screenshot(path=D+'/_b.png');ev("napMin=()=>760;document.documentElement.classList.remove('night');tArt.clear();0");w(400)
    # 집 일곱 나란히: 크게, 그리고 지도 크기로
    ev("(async()=>{const o=document.createElement('div');o.id='HX';o.style.cssText='position:fixed;inset:0;z-index:99999;background:#C9DFA6;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;align-content:start;padding:8px';document.body.append(o);for(const[i,q]of[[0,'#F09A9F'],[1,'#9BC48A'],[2,'#8FBAD6'],[3,'#B99BD0'],[4,'#F09A9F'],[5,'#F2C25B'],[6,SNAIL.o],[6,'#F09A9F'],[6,'#8FBAD6'],[6,'#9BC48A']]){const c=await bake(hutS(q,1,i),396,504);c.style.cssText='width:100%';o.append(c)}for(const i of[0,1,2,3,4,5,6,6]){const c=await bake(hutS(i==6?SNAIL.o:'#F09A9F',i==6?0:1,i),264,336);c.style.cssText='width:66px';o.append(c)}})()");w(700);g.screenshot(path=D+'/houses.png');ev("document.querySelector('#HX').remove();0")
    ev("house('%s')"%id);w(2200);g.screenshot(path=D+'/_c.png');ev("close();0");w(500);ev("napMin=()=>1380;document.documentElement.classList.add('night');house('%s');0"%id);w(2200);g.screenshot(path=D+'/_d.png')
    print('오류',g.er,ev('ERRS'))
for a,b,o in(('_a','_b','map'),('_c','_d','room')):
    A,B=[Image.open(f'{D}/{q}.png').convert('RGB') for q in(a,b)];m=Image.new('RGB',(A.width*2+20,A.height),'#fff');m.paste(A,(0,0));m.paste(B,(A.width+20,0));m.save(f'{D}/{o}.png');os.remove(f'{D}/{a}.png');os.remove(f'{D}/{b}.png')
v.shutdown()
