# 미리보기: room_art.js를 크롬에 올려 2×2, 3×3, 4×4 방과 가구 목록을 PNG로 뽑는다. 금지 요소·소수 표기도 검사
import sys,re,json
from playwright.sync_api import sync_playwright
ROOMS=[dict(n=2,f=[5,7,1,6],w=[1,3]),dict(n=3,f=[9,2,10,0,0,4,3,0,8],w=[1,2,4]),dict(n=4,f=[10,11,2,9,7,0,0,4,0,0,0,12,3,6,1,8],w=[5,1,3,2]),dict(n=3,f=[11,0,12,0,5,0,6,0,3],w=[4,5,1])]
WALL=['#F6D9D4','#F7E6C8','#D5E3EE','#3A3560']
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1360,height=1140),device_scale_factor=2);g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.goto('about:blank');g.add_script_tag(path='room_art.js')
    svgs=g.evaluate("(a)=>a[0].map((o,i)=>RA.sqRoom(o,a[1][i],i))",[ROOMS,WALL]);items=g.evaluate("[RA.SQF.slice(1).map(x=>[x[0],x[1]]),RA.SQW.slice(1).map(x=>[x[0],x[1]])]")
    allsvg=''.join(svgs)+''.join(x[1] for L in items for x in L)
    bad=set(re.findall(r'<(\w+)',allsvg))-{'svg','g','path','circle','ellipse'};print('금지 요소:',bad or '없음')
    attrs=set(re.findall(r' ([\w:-]+)=',allsvg))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r','xmlns','viewBox'};print('금지 속성:',attrs or '없음')
    print('0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',allsvg)),'NaN:',allsvg.count('NaN'),'undefined:',allsvg.count('undefined'),'글자 수:',len(allsvg))
    h='<body style="margin:0;background:#FBF3EA;font:14px sans-serif"><div style="display:flex;flex-wrap:wrap;gap:16px;padding:16px">'+''.join(f'<div style="width:320px;border-radius:18px;overflow:hidden">{s}</div>' for s in svgs)+'</div>'
    h+='<div style="display:flex;flex-wrap:wrap;gap:10px;padding:16px">'+''.join(f'<div style="text-align:center"><svg width="200" height="200" viewBox="-50 -92 100 100" style="background:#D9A572;border-radius:12px">{x[1]}</svg><br>{x[0]}</div>' for x in items[0])+''.join(f'<div style="text-align:center"><svg width="200" height="200" viewBox="-45 -45 90 90" style="background:#F6D9D4;border-radius:12px">{x[1]}</svg><br>{x[0]}</div>' for x in items[1])+'</div>'
    g.set_content(h);g.screenshot(path='preview_all.png',full_page=True)
    g.set_viewport_size(dict(width=1360,height=420));g.set_content('<body style="margin:0;background:#FBF3EA"><div style="display:flex;gap:16px;padding:16px;zoom:1">'+''.join(f'<div style="width:320px;border-radius:18px;overflow:hidden">{s}</div>' for s in svgs)+'</div>');g.screenshot(path='preview_rooms.png',full_page=True)
    g=b.new_page(viewport=dict(width=1340,height=760),device_scale_factor=2);g.goto('about:blank');g.add_script_tag(path='room_art.js');K=dict(n=3,f=[13,15,14,0,16,0,17,6,18],w=[6,8,7])
    rs=g.evaluate("(o)=>RA.sqRoom(o,'#F7E6C8',0)",K);nf=items[0][12:]+[items[0][5]];nw=items[1][5:]
    h='<body style="margin:0;background:#FBF3EA;font:14px sans-serif"><div style="display:flex;gap:16px;padding:16px;align-items:flex-start"><div style="width:420px;flex:none;border-radius:18px;overflow:hidden">'+rs+'</div><div style="display:flex;flex-wrap:wrap;gap:10px">'+''.join(f'<div style="text-align:center"><svg width="190" height="218" viewBox="-52 -108 104 119" style="background:#D9A572;border-radius:12px">{x[1]}</svg><br>{x[0]}</div>' for x in nf)+''.join(f'<div style="text-align:center"><svg width="190" height="190" viewBox="-45 -45 90 90" style="background:#F7E6C8;border-radius:12px">{x[1]}</svg><br>{x[0]}</div>' for x in nw)+'</div></div>'
    g.set_content(h);g.screenshot(path='preview_knit.png',full_page=True)
    b.close()
