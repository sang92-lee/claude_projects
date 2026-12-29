# 벽지 여섯 가지 확인판: 345px × (빈 방 / 액자 2 + 창문), 색 바꿔 보기, 금지 요소 검사
import re
from playwright.sync_api import sync_playwright
src=open('frame_preview.py').read();HAT=re.search(r"^HAT='(.*)'$",src,re.M)[1];SCARF=re.search(r"^SCARF='(.*)'$",src,re.M)[1]
W=['#F6D9D4','#F7E6C8','#D5E3EE','#3A3560'];NM=['연분홍','크림','하늘','남색']
JS=r"""([HAT,SCARF])=>{
const g=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
window.neu=(wall,full,o={})=>{const n=o.n||3,k=Math.min(320/n,112)/80,kw=Math.min(k,1.05),K=RB.K,fk=K.FRAME_K*kw,F=RA.SQF.map(q=>q[1]);F[1]=RB.F.cushion;F[2]=RB.F.pot;F[5]=RB.F.table;
 let s=RB.sqShell(n,wall,o.fk||0,o.wp)+(o.noTrim?'':RB.trim(n,RB.isNight(wall,o.wp)));
 if(full){s+=g(66,K.HANG_Y,K.WALL_ITEM_K*kw,RA.SQW[1][1]);for(const[x,t,a]of[[166,'wip',HAT],[254,'done',SCARF]])s+=RB.spot(x,K.HANG_Y,fk,'back')+g(x,K.HANG_Y,fk,FA.frameArt(t,a))+RB.spot(x,K.HANG_Y,fk);
  for(const[v,x,y]of(o.f||[[14,68,82],[2,262,88],[5,214,150],[1,92,176]]))s+=g(x,K.FLOOR_Y+y,k,F[v])}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 412">${s+RB.sqShellFront(wall,o.wp)}</svg>`};
window.old=(wall,full)=>{const k=106.67/80,kw=1.05;let s=RA.sqShell(3,wall,0);if(full){s+=g(66,45,kw,RA.SQW[1][1]);for(const[x,t,a]of[[166,'wip',HAT],[254,'done',SCARF]])s+=g(x,49,0.43*kw,FA.frameArt(t,a));for(const[v,x,y]of[[14,68,82],[2,262,88],[5,214,150],[1,92,176]])s+=g(x,96+y,k,RA.SQF[v][1])}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380">${s+RA.sqShellFront(wall)}</svg>`}}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=2210,height=1000),device_scale_factor=1);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    for f in('room_art.js','frame_art.js','room_shell3.js'):g.add_script_tag(path=f)
    g.evaluate(JS,[HAT,SCARF])
    PN=['0 줄무늬','1 물방울','2 꽃무늬','3 코바늘 레이스','4 별밤','5 벽돌'];C=['#F6D9D4','#F7E6C8','#F5E3DC','#D5E3EE','#34335C','#F3DCC6']
    parts={(n,c,k,w):g.evaluate('([n,c,k,w])=>RB.sqShell(n,c,k,w)',[n,c,k,w]) for n in(3,5) for c in W for k in range(4) for w in range(6)}
    ex=[g.evaluate('RB.trim(3,1)'),g.evaluate('RB.trim(3)')]+[g.evaluate("([c,w])=>RB.sqShellFront(c,w)",[c,w]) for c in W for w in range(6)]
    A=''.join(list(parts.values())+ex);print('금지 요소:',set(re.findall(r'<(\w+)',A))-{'g','path','circle','ellipse'} or '없음')
    print('금지 속성:',set(re.findall(r' ([\w:-]+)=',A))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r'} or '없음')
    print('0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',A)),'NaN/undefined/Infinity:',len(re.findall('NaN|undefined|Infinity',A)))
    print('무늬별 최대 글자:',[max(len(v) for k,v in parts.items() if k[3]==w) for w in range(6)],'trim 밤/낮',[len(x) for x in ex[:2]])
    same=g.evaluate("()=>RB.sqShell(3,'#F6D9D4',0)===RB.sqShell(3,'#F6D9D4',0,0)");print('wp 생략 = 0:',same)
    R=lambda c,w,f,o='':g.evaluate(f"([c,w,f])=>neu(c,f,{{wp:w,f:[]{o}}})",[c,w,f])
    card=lambda s,t,w=345:f'<div style="width:{w}px"><div style="border-radius:16px;overflow:hidden;line-height:0">{s}</div><p style="margin:6px 0 0;text-align:center">{t}</p></div>'
    row=lambda t,cs:f'<b style="display:block;margin:22px 0 8px">{t}</b><div style="display:flex;gap:14px;flex-wrap:wrap">{"".join(cs)}</div>'
    def shot(name,x):g.evaluate('h=>{document.body.outerHTML=h}','<body style="margin:0;background:#FBF3EA;font:15px -apple-system,sans-serif;color:#5A3650"><div style="padding:14px 28px 28px">'+x+'</div>');g.screenshot(path=name,full_page=True)
    shot('shell3_preview.png',row('벽지 여섯 가지 · 빈 방 (345px)',[card(R(C[w],w,0),PN[w]) for w in range(6)])+row('액자 2 + 창문',[card(R(C[w],w,1),PN[w]) for w in range(6)]))
    crop=lambda s,wd:s.replace('viewBox="0 0 320 412"','viewBox="0 0 320 150"')
    shot('shell3_preview_colors.png',''.join(row(NM[i],[card(crop(R(c,w,0),345),PN[w]) for w in range(6)]) for i,c in enumerate(W)))
    b.close()
