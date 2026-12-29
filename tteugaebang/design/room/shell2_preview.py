# 새 방 확인판: 벽지 네 색 × (빈 방 / 꾸민 방), 옛 방 비교, 2배, 가구 비교, 금지 요소 검사
import re
from playwright.sync_api import sync_playwright
src=open('frame_preview.py').read();HAT=re.search(r"^HAT='(.*)'$",src,re.M)[1];SCARF=re.search(r"^SCARF='(.*)'$",src,re.M)[1]
W=['#F6D9D4','#F7E6C8','#D5E3EE','#3A3560'];NM=['연분홍','크림','하늘','남색']
JS=r"""([HAT,SCARF])=>{
const g=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
window.neu=(wall,full,o={})=>{const n=o.n||3,k=Math.min(320/n,112)/80,kw=Math.min(k,1.05),K=RB.K,fk=K.FRAME_K*kw,F=RA.SQF.map(q=>q[1]);F[1]=RB.F.cushion;F[2]=RB.F.pot;F[5]=RB.F.table;
 let s=RB.sqShell(n,wall,o.fk||0)+(o.noTrim?'':RB.trim(n));
 if(full){s+=g(66,K.HANG_Y,K.WALL_ITEM_K*kw,RA.SQW[1][1]);for(const[x,t,a]of[[166,'wip',HAT],[254,'done',SCARF]])s+=RB.spot(x,K.HANG_Y,fk,'back')+g(x,K.HANG_Y,fk,FA.frameArt(t,a))+RB.spot(x,K.HANG_Y,fk);
  for(const[v,x,y]of(o.f||[[14,68,82],[2,262,88],[5,214,150],[1,92,176]]))s+=g(x,K.FLOOR_Y+y,k,F[v])}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 412">${s+RB.sqShellFront(wall)}</svg>`};
window.old=(wall,full)=>{const k=106.67/80,kw=1.05;let s=RA.sqShell(3,wall,0);if(full){s+=g(66,45,kw,RA.SQW[1][1]);for(const[x,t,a]of[[166,'wip',HAT],[254,'done',SCARF]])s+=g(x,49,0.43*kw,FA.frameArt(t,a));for(const[v,x,y]of[[14,68,82],[2,262,88],[5,214,150],[1,92,176]])s+=g(x,96+y,k,RA.SQF[v][1])}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380">${s+RA.sqShellFront(wall)}</svg>`}}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1480,height=1000),device_scale_factor=1);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    for f in('room_art.js','frame_art.js','room_shell2.js'):g.add_script_tag(path=f)
    g.evaluate(JS,[HAT,SCARF])
    parts={f'shell{n} {c} {k}':g.evaluate('([n,c,k])=>RB.sqShell(n,c,k)',[n,c,k]) for n in(3,5) for c in W for k in range(4)}
    for n in(3,4,5):parts[f'trim{n}']=g.evaluate('n=>RB.trim(n)',n)
    parts['front']=g.evaluate("RB.sqShellFront('#F6D9D4')");parts['spot']=g.evaluate('RB.spot(100,68,0.567)')
    for f in('cushion','table','pot'):parts[f]=g.evaluate('f=>RB.F[f]',f)
    A=''.join(parts.values());print('금지 요소:',set(re.findall(r'<(\w+)',A))-{'g','path','circle','ellipse'} or '없음')
    print('금지 속성:',set(re.findall(r' ([\w:-]+)=',A))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r'} or '없음')
    print('0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',A)),'NaN/undefined/Infinity:',len(re.findall('NaN|undefined|Infinity',A)))
    print('sqShell 최대:',max(len(v) for k,v in parts.items() if k.startswith('shell')),{k:len(v) for k,v in parts.items() if not k.startswith('shell')})
    N=lambda c,f,o='{}':g.evaluate(f'([c,f])=>neu(c,f,{o})',[c,f]);O=lambda c,f:g.evaluate('([c,f])=>old(c,f)',[c,f])
    card=lambda s,t,w=345:f'<div style="width:{w}px"><div style="border-radius:16px;overflow:hidden;line-height:0">{s}</div><p style="margin:6px 0 0;text-align:center">{t}</p></div>'
    row=lambda t,cs:f'<b style="display:block;margin:22px 0 8px">{t}</b><div style="display:flex;gap:14px;flex-wrap:wrap">{"".join(cs)}</div>'
    H=lambda x:'<body style="margin:0;background:#FBF3EA;font:15px -apple-system,sans-serif;color:#5A3650"><div style="padding:14px 28px 28px">'+x+'</div>'
    def shot(name,x):g.evaluate('h=>{document.body.outerHTML=h}',H(x));g.screenshot(path=name,full_page=True)
    shot('shell2_preview.png',row('새 방 · 비어 있을 때 (앱 크기 345px)',[card(N(c,0),NM[i]) for i,c in enumerate(W)])+row('새 방 · 액자 2 + 창문 + 가구 4',[card(N(c,1),NM[i]) for i,c in enumerate(W)])
      +row('지금 방과 새 방',[card(O(W[0],0),'지금'),card(N(W[0],0),'새 방'),card(O(W[0],1),'지금'),card(N(W[0],1),'새 방')]))
    shot('shell2_preview_2x.png',row('2배 (690px)',[card(N(c,f),NM[i]+(' · 꾸밈' if f else ' · 빈 방'),690) for i,c in enumerate(W) for f in(0,1)]))
    FN=[('cushion',1,'방석'),('table',5,'탁자'),('pot',2,'화분')]
    fv=lambda s,w:f'<svg width="{w}" height="{w}" viewBox="-50 -94 100 104" style="background:#DBA876;border-radius:12px">{s}</svg>'
    cells=[f'<div>{fv(g.evaluate("i=>RA.SQF[i][1]",i),215)} {fv(g.evaluate("f=>RB.F[f]",f),215)}<br>{fv(g.evaluate("i=>RA.SQF[i][1]",i),100)} {fv(g.evaluate("f=>RB.F[f]",f),100)}<p style="margin:4px 0">{t} (왼쪽 지금, 오른쪽 새것)</p></div>' for f,i,t in FN]
    shot('shell2_preview_items.png',row('가구',cells)+row('바닥 색 · 칸 수 · 장식 끄기',[card(N(W[1],1,'{fk:1,n:4}'),'밝은 나무 · 4칸'),card(N(W[2],1,'{fk:2,n:5}'),'회청 · 5칸'),card(N(W[0],0,'{fk:3}'),'풀빛'),card(N(W[1],0,'{noTrim:1}'),'장식 끔')]))
    try: src=open('/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/dev176/app.js').read()
    except OSError: src=''
    if src:  # 앱의 캔버스 그리기로도 같은 그림이 나오는지
        a=src.index('async function bake(');e=src.index('\n',src.index('return c}',a)) if 'return c}' in src[a:] else None
        g.add_script_tag(content='const '+re.search(r'INH=[^;]*?\][^;,]*',src)[0]+';'+src[a:e])
        g.evaluate('h=>{document.body.outerHTML=h}',H('<div id="z" style="display:flex;gap:14px"></div>'))
        g.evaluate("async()=>{for(const c of['#F6D9D4','#3A3560']){const s=neu(c,1);const v=await bake(s.replace(' xmlns=\"http://www.w3.org/2000/svg\"',''),690,888);v.style.width='345px';z.append(v);const d=document.createElement('div');d.style.width='345px';d.innerHTML=s;z.append(d)}}")
        g.screenshot(path='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/bake_cmp.png')
    b.close()
