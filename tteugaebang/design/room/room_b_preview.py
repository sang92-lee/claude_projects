# 방 B 확인판. 앱(읽기만)의 bake·critter·workPart로 실제로 그린다. 쓰는 법: python3 room_b_preview.py <앱 폴더> [all full items check]
import sys,os,re,mimetypes
from playwright.sync_api import sync_playwright
APP=sys.argv[1];WHAT=sys.argv[2:] or['check','all','full','items']
JS=r"""()=>{
window.V=(b,s)=>`<svg viewBox="${b}">${s}</svg>`;
window.hero=(kind,o={})=>critter(kind,'#ffffff',{cloth:'#4F86A6',acc:'',knit:o.knit!==0,yarn:o.yarn||'#C24D6B',len:16,hook:false});
// 방 하나를 앱처럼 층층이 그린다. w = 화면 너비(px), o={wp,night,fl,wall,items,frames:[[w작품,slot]],heroes:[[kind,x,y,rot]]}
window.room=async(w,o)=>{const K=RMB.K,H=w*412/320,D=2,c=document.createElement('canvas');c.width=w*D;c.height=Math.round(H*D);c.style.width=w+'px';const x=c.getContext('2d'),S=w*D/320,k=o.k||K.ITEM_K[3],nt=o.night;
 const put=async(s,vb,X,Y,k,rot=0)=>{const W=Math.ceil(vb[2]*k*S),Q=Math.ceil(vb[3]*k*S),b=await bake(V(vb.join(' '),s),W,Q);x.save();x.translate(X*S,Y*S);x.rotate(rot*Math.PI/180);x.drawImage(b,vb[0]*k*S,vb[1]*k*S);x.restore()};
 const it=o.items||[];let back=RMB.shell({wp:o.wp||0,night:nt,fl:o.fl||0,wall:o.wall,win:o.win??1});for(const q of it)if(q[0]=='f'&&q[1]==4)back+=RMB.light(q[2],q[3],k,nt);
 x.drawImage(await bake(V('0 0 320 412',back),c.width,c.height),0,0);
 for(const q of it)if(q[0]=='w')await put(RMB.item.w[q[1]].s,[-52,-52,104,104],q[2],q[3],K.WALL_K);
 for(const[kind,work,cols,sl]of o.frames||[])await put(RMB.frame(kind,work,cols),[-88,-92,176,182],sl.x,sl.y,sl.k);
 const L=[];for(const q of it)if(q[0]=='f'){const m=RMB.item.f[q[1]];L.push([m.z=='rug'?0:q[3],()=>put(m.s,[-110,-125,220,150],q[2],q[3],k)])}
 for(const h of o.heroes||[])L.push([h[4]??h[2]+0.5,()=>put(hero(h[0]),[-70,-147,140,160],h[1],h[2],RMB.HK,h[3]||0)]);
 L.sort((a,b)=>a[0]-b[0]);for(const q of L)await q[1]();return c};
window.wk=(k,c,r,g,d)=>({k,c,r,g,d,m:[],n:''});
window.DF=()=>[['wip',workPart(wk('hat','#E8909F',30,60,0),1),'#E8909F',RMB.K.SLOT[0]],['lace',workPart(wk('scarf','#5C93B8',60,60,1),2),'#5C93B8',RMB.K.SLOT[1]]];
window.show=(html)=>{document.body.innerHTML='<div id="Z" style="background:#FFF9F6;color:#4B2E42;font:600 14px -apple-system,sans-serif;padding:16px;display:flex;flex-wrap:wrap;gap:14px;width:max-content;max-width:2300px">'+html+'</div>'};
window.add=(c,t)=>{const d=document.createElement('div');d.style.cssText='text-align:center';c.style.borderRadius='16px';c.style.display='block';d.append(c);if(t){const p=document.createElement('p');p.textContent=t;p.style.margin='6px 0 0';d.append(p)}Z.append(d)}}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');cx=b.new_context(viewport=dict(width=1200,height=900),device_scale_factor=2,service_workers='block');g=cx.new_page()
    def serve(r):
        u=r.request.url
        if u.startswith('http://t.local/'):
            f=os.path.join(APP,u.split('?')[0][15:] or'index.html')
            if os.path.isfile(f):return r.fulfill(body=open(f,'rb').read(),content_type=mimetypes.guess_type(f)[0] or'application/octet-stream')
            return r.fulfill(status=404,body='')
        return r.abort()
    g.route('**/*',serve);g.goto('http://t.local/index.html');g.wait_for_timeout(1200);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.add_script_tag(path=os.path.join(os.path.dirname(os.path.abspath(__file__)),'room_b.js'));g.evaluate(JS)
    if'check'in WHAT:
        sh=g.evaluate("()=>{const o=[];for(let wp=0;wp<6;wp++)for(const night of[0,1])for(const fl of[0,1,2,3])o.push(RMB.shell({wp,night,fl}));return o}")
        ot=g.evaluate("()=>[...RMB.item.f,...RMB.item.w].filter(Boolean).map(i=>[i.n,i.s]).concat(['wip','lace','done','empty'].map(k=>['액자 '+k,RMB.frame(k,'','#E8909F')]),[['불빛',RMB.light(100,250,1,1)]])")
        A=''.join(sh)+''.join(s for _,s in ot)
        print('금지 요소:',set(re.findall(r'<(\w+)',A))-{'g','path','circle','ellipse'} or'없음','| 금지 속성:',set(re.findall(r' ([\w:-]+)=',A))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r'} or'없음','| 0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',A)),'NaN 등:',len(re.findall('NaN|undefined|Infinity',A)),'matrix:',A.count('matrix'))
        print('방 틀 글자 최대:',max(map(len,sh)),{n:len(s) for n,s in ot})
        print(g.evaluate("""()=>{const m=s=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.innerHTML=s;document.body.append(e);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of e.querySelectorAll('path,circle,ellipse')){if((q.getAttribute('opacity')||1)<0.35||q.closest('clipPath'))continue;const b=q.getBBox(),M=e.getCTM?q.getCTM():0,c=e.getCTM().inverse().multiply(M);for(const[X,Y]of[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]]){const u=c.a*X+c.c*Y+c.e,v=c.b*X+c.d*Y+c.f;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}}e.remove();return[x0,y0,x1,y1].map(Math.round)};
          return RMB.item.f.concat(RMB.item.w).filter(Boolean).map(i=>i.n+' '+m(i.s)).join('\\n')+'\\n'+DOOS.map((d,i)=>{const S=dDec(d[0])||[],ey=S.filter(q=>q.t=='p'&&q.p.length==1),B=S.find(q=>q.t=='b').p;return i+' '+(d[1]||'')+' 몸 '+[Math.min(...B.map(p=>p[0])),Math.min(...B.map(p=>p[1])),Math.max(...B.map(p=>p[0])),Math.max(...B.map(p=>p[1]))].map(Math.round)+' 눈 '+ey.map(q=>q.p[0].map(Math.round)).join('/')}).join('\\n')}"""))
    if'all'in WHAT:
        for part in(0,1):
            g.evaluate("()=>show('')")
            g.evaluate("async nt=>{const N=['0 줄(거의 무지)','1 물방울','2 꽃무늬','3 코바늘 레이스','4 별밤','5 벽돌'];for(let wp=0;wp<6;wp++)add(await room(345,{wp,night:nt,items:[],frames:DF()}),N[wp]+(nt?' · 밤':' · 낮'))}",part);g.locator('#Z').screenshot(path=f'/tmp/_rb{part}.png' if 0 else os.path.join(os.environ.get('TMPDIR','.'),f'_rb{part}.png'))
        from PIL import Image
        I=[Image.open(os.path.join(os.environ.get('TMPDIR','.'),f'_rb{i}.png')) for i in(0,1)];o=Image.new('RGB',(I[0].width,I[0].height+I[1].height),'#FFF9F6');o.paste(I[0],(0,0));o.paste(I[1],(0,I[0].height));o.save('room_b_all.png')
    if'full'in WHAT:
        g.evaluate("()=>show('')")
        g.evaluate(r"""async()=>{const me=DOOS[0][0],K=RMB.K.ITEM_K[3],A=RMB.start,B=[['f',16,160,352],['f',10,60,238],['f',14,128,262],['f',4,176,234],['f',13,232,244],['f',3,48,304],['f',6,262,392],['f',5,264,312],['f',18,56,372],['w',2,206,24]].map(q=>q),mv=(L,id,x,y)=>L.map(q=>q[0]=='f'&&q[1]==id?['f',id,x,y]:q);
         for(const w of[360,390]){add(await room(w,{items:A,frames:DF(),heroes:[[me,170,336]]}),`가구 적음 · ${w}`);add(await room(w,{items:B,frames:DF(),wp:2,heroes:[[me,172,336]]}),`가구 많음 · ${w}`)}
         add(await room(360,{items:A,frames:DF(),night:1,heroes:[[me,170,336]]}),'가구 적음 · 밤');
         const c=[64,262],h=RMB.hideAt(14,...c,K),pk=RMB.peekAt(14,...c,K,...EY(0));
         add(await room(360,{items:A,frames:DF(),heroes:[[me,h.x,h.y,0,c[1]-1]]}),'의자 뒤에 숨음');add(await room(360,{items:A,frames:DF(),heroes:[[me,pk.x,pk.y,0,c[1]-1]]}),'의자 뒤에서 빼꼼');
         const R=[['f',10,64,250],['f',2,214,252],['f',9,250,330],['f',7,140,250],['f',16,120,372]];const pp=id=>{const q=R.find(r=>r[1]==id),z=RMB.peekAt(id,q[2],q[3],K,...EY(0));return[me,z.x,z.y,0,q[3]-1]};
         add(await room(360,{items:R,frames:DF(),wp:1,heroes:[pp(10),pp(2),pp(9),pp(7)]}),'다른 물건 뒤에서 빼꼼(한 장에 모음)')}""") if g.evaluate("()=>{window.EY=i=>{const S=dDec(DOOS[i][0]),e=S.filter(q=>q.t=='p'&&q.p.length==1),B=S.find(q=>q.t=='b').p;return[-3-(e.length?Math.max(...e.map(q=>q.p[0][1])):-80),24]};return 1}") else 0
        g.locator('#Z').screenshot(path='room_b_full.png')
    if'items'in WHAT:
        g.evaluate("()=>show('')")
        g.evaluate(r"""async()=>{const cell=async(s,vb,bg,t,w=150)=>{const v=vb.split(' ').map(Number),c=await bake(V(vb,s),w*2,w*2*v[3]/v[2]);c.style.width=w+'px';c.style.background=bg;add(c,t)};
         for(const i of RMB.item.f.filter(Boolean))await cell(i.s,i.z=='rug'?'-110 -100 220 220':'-56 -106 112 118','#EBC8AE',i.n);for(const i of RMB.item.w.filter(Boolean))await cell(i.s,'-48 -48 96 96','#F9E3D7',i.n);
         const T=[['wip','hat','#E8909F',30,60,0,'뜨는 중'],['wip','scarf','#5C93B8',30,60,0,'뜨는 중'],['lace','scarf','#5C93B8',60,60,1,'완성'],['lace','hat','#F2E3C4',60,60,1,'완성 · 크림 실'],['done','hat','#5E8F6A',60,60,1,'완성+사진 · 초록 실'],['done','sock','#C24D6B',60,60,1,'완성+사진'],['lace','mitten','#4B3A5E',60,60,1,'완성 · 어두운 실'],['wip','hat','#F0C98B',40,60,0,'뜨는 중 · 노랑']];
         for(const[f,k,c,r,g,d,n]of T)if(typeof SHAPE=='undefined'||SHAPE[k])await cell(RMB.frame(f,workPart(wk(k,c,r,g,d),f+k+c.slice(1)),c),'-88 -92 176 182','#F9E3D7',n,190);await cell(RMB.frame('empty'),'-88 -92 176 182','#F9E3D7','빈 자리',190)}""")
        g.locator('#Z').screenshot(path='room_b_items.png')
    b.close()
