# 실 끝 검사: 실(굵은 선)의 양 끝이 (1) 그림 가장자리 밖으로 나가거나 (2) 다른 실에 닿거나 (3) 위에 그려진 것에 가려지지 않으면 '끊긴 끝'으로 센다
import sys, pathlib, json
from playwright.sync_api import sync_playwright
src = pathlib.Path(sys.argv[1]).read_text()
a = src.index('/* ---------- 코바늘 배우기'); b = src.index('/* ---------- 코코 정보원')
ks = sys.argv[2].split(','); out = sys.argv[3] if len(sys.argv) > 3 else 'lint'
html = '''<!doctype html><meta charset=utf-8><style>body{margin:0;background:#FBF5EE;font:600 13px sans-serif}
.g{display:grid;grid-template-columns:repeat(4,340px);gap:8px;padding:8px}.c{background:#FFF7E8;border-radius:14px;padding:6px}
.flt{display:block;width:100%}.flx{font:700 14px sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5;paint-order:stroke}p{margin:2px 4px;height:34px;overflow:hidden}</style><div class=g id=g></div>'''
js = "const LANG='ko',A={},S={opt:{}};const $=()=>null,esc=x=>x,toast=()=>{},sheet=()=>{},close=()=>{},save=()=>{};\n" + src[a:b] + "\nwindow.__steps=(k,f)=>crSteps(k,f).map(x=>[x[0],x[1]]);"
CHK = r'''([k,f])=>{const s=__steps(k,f),g=document.getElementById('g');g.innerHTML='';const res=[];
s.forEach((x,i)=>{const d=document.createElement('div');d.className='c';d.innerHTML='<p>'+(i+1)+'. '+x[0]+'</p>'+x[1];g.append(d)});
[...g.querySelectorAll('svg.flt')].forEach((sv,i)=>{const vb=sv.viewBox.baseVal,body=[...sv.querySelectorAll('path')].filter(p=>{const w=+p.getAttribute('stroke-width'),c=(p.getAttribute('stroke')||'').toUpperCase();return w>=9&&w<=14&&['#F2B84B','#DC9A38'].includes(c)&&!p.getAttribute('stroke-dasharray')});
 const all=[...sv.querySelectorAll('*')],ix=new Map(all.map((e,j)=>[e,j])),inv=sv.getScreenCTM().inverse();let bad=[];
 const toSvg=(p,pt)=>{const m=p.getCTM(),q=sv.createSVGPoint();q.x=pt.x;q.y=pt.y;return q.matrixTransform(m)};
 body.forEach(p=>{const L=p.getTotalLength();if(L<4)return;
  // 한 path 안의 여러 조각(M)도 끝마다 본다
  const dd=p.getAttribute('d'),subs=dd.split(/(?=M)/).filter(Boolean);
  subs.forEach(sd=>{const t=document.createElementNS('http://www.w3.org/2000/svg','path');t.setAttribute('d',sd);p.parentNode.insertBefore(t,p);const l=t.getTotalLength();
   const closed=/Z\s*$/i.test(sd)||(()=>{const a=t.getPointAtLength(0),b=t.getPointAtLength(l);return Math.hypot(a.x-b.x,a.y-b.y)<2})();
   const ends=closed?[]:[t.getPointAtLength(0),t.getPointAtLength(l)].map((e,n)=>{const o=t.getPointAtLength(n?Math.max(0,l-10):Math.min(l,10));return{e,o}});
   ends.forEach(({e,o})=>{const P=toSvg(t,e);
    if(P.x<vb.x+6||P.x>vb.x+vb.width-6||P.y<vb.y+6||P.y>vb.y+vb.height-6)return;   // 가장자리로 나감
    // 끝에서 바깥쪽으로 9만큼 더 간 자리에 다른 실이 있으면 이어진 것
    const dx=e.x-o.x,dy=e.y-o.y,n=Math.hypot(dx,dy)||1;let joined=false;
    for(const q of body){if(q===p&&subs.length==1)continue;for(const r of[0,5,9]){const pt=sv.createSVGPoint();const G=toSvg(t,{x:e.x+dx/n*r,y:e.y+dy/n*r});const m=q.getCTM().inverse();const lp=sv.createSVGPoint();lp.x=G.x;lp.y=G.y;const w=lp.matrixTransform(m);if(q.isPointInStroke(w)){
       // 자기 자신이면 끝점 근처가 아닌 다른 곳에 닿아야 한다
       if(q===p){const far=(()=>{for(let u=0;u<=L;u+=3){const z=p.getPointAtLength(u);if(Math.hypot(z.x-e.x,z.y-e.y)<7&&Math.abs(u-(e===ends[0]?.e?0:l))>24)return true}return false})();if(!far)continue}
       joined=true;break}}if(joined)break}
    if(joined)return;
    // 위에 그려진 것에 가려졌나
    const sc=sv.createSVGPoint();sc.x=P.x;sc.y=P.y;const S2=sc.matrixTransform(sv.getScreenCTM());const top=document.elementFromPoint(S2.x,S2.y);
    if(top&&ix.has(top)&&ix.get(top)>ix.get(p)+2&&top!==t&&!(top.getAttribute('stroke')||'').match(/#fff/i))return;
    bad.push([Math.round(P.x),Math.round(P.y)])});t.remove()})});
 // 같은 자리 중복 제거
 const U=[];bad.forEach(b=>{if(!U.some(u=>Math.hypot(u[0]-b[0],u[1]-b[1])<8))U.push(b)});
 U.forEach(([x,y])=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',13);c.setAttribute('fill','none');c.setAttribute('stroke','#f00');c.setAttribute('stroke-width',3);(sv.querySelector('g')||sv).append(c)});
 res.push([i+1,U])});return res}'''
tot = 0
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1410, 'height': 900}, device_scale_factor=1.5)
    pg.set_content(html); pg.add_script_tag(content=js)
    for k in ks:
        kk, f = (k.split(':') + ['0'])[:2]
        r = pg.evaluate(CHK, [int(kk), int(f)])
        n = sum(len(x[1]) for x in r); tot += n
        print(f'수업 {k}: 끊긴 끝 {n}곳', [(x[0], x[1]) for x in r if x[1]])
        pg.screenshot(path=f'{out}_{kk}_{f}.png', full_page=True)
    br.close()
print('모두', tot)
