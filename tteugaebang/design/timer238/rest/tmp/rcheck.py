# 어두운 화면: 잘림·겹침을 재고 확인 그림을 찍는다
import os,sys
D=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(D);U='file://'+R+'/rest.html'
from playwright.sync_api import sync_playwright
J="""()=>{const o=[],V=[innerWidth,innerHeight],E=['.rs-st','.rs-t','.rs-nm','.rs-r','.rs-l','.rs-mk','.rs-add','.rs-h'].map(s=>[s,document.querySelector(s)]).filter(e=>e[1].offsetHeight);
const B=E.map(([s,e])=>{const g=document.createRange();g.selectNodeContents(e);const r=s=='.rs-add'||s=='.rs-nm'||s=='.rs-mk'?e.getBoundingClientRect():g.getBoundingClientRect();return[s,r]});
for(const[s,r]of B)if(r.left<8||r.right>V[0]-8||r.top<4||r.bottom>V[1]-4)o.push(s+' 밖 '+[r.left,r.top,r.right,r.bottom].map(Math.round));
for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i][1],b=B[j][1],y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top),x=Math.min(a.right,b.right)-Math.max(a.left,b.left);if(x>1&&y>3)o.push(B[i][0]+B[j][0]+' 겹침'+Math.round(y))}
const r=document.querySelector('.rs-add').getBoundingClientRect(),t=document.querySelector('.rs-t'),g=document.createRange();g.selectNodeContents(t);return[o,'단추 '+Math.round(r.width)+'x'+Math.round(r.height)+' 시간 '+getComputedStyle(t).fontSize+' 폭'+Math.round(g.getBoundingClientRect().width)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--mute-audio'])
    try:
        g=b.new_page(viewport={'width':1640,'height':900},device_scale_factor=1.5)
        for w,h in[(360,740),(360,560),(320,568),(320,480),(412,915),(740,360),(768,1024)]:
            g.set_viewport_size({'width':w,'height':h})
            for s in'base h1 nogoal long now h10 cm done en ja'.split():
                g.goto(U+'?s='+s);g.evaluate("document.fonts.ready.then(()=>1)");g.wait_for_timeout(60);r=g.evaluate(J)
                if r[0] or s in('h1','h10'):print(w,h,s,r)
        g.set_viewport_size({'width':1640,'height':900});g.goto(U);g.wait_for_timeout(2500)
        H=g.evaluate("document.documentElement.scrollHeight");g.set_viewport_size({'width':1640,'height':H});g.wait_for_timeout(1500)
        g.screenshot(path=R+'/확인_어두운화면.png')
    finally:b.close()
