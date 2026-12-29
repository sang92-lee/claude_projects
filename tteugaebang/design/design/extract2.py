import sys;sys.path.insert(0,'t93')
from tw import INIT
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');c=b.new_context(viewport={'width':1500,'height':1000},device_scale_factor=1,service_workers='block');c.add_init_script(INIT);g=c.new_page();g.goto('http://localhost:8864/');g.wait_for_timeout(2300)
    r=g.evaluate("""(()=>{const k=CRS.findIndex(c=>c[0]=='ch');const o=crSteps(k);return {crs:CRS.map(c=>c[0]).join(),k,o}})()""")
    print(r['crs'],r['k'])
    for i,(t,v) in enumerate(r['o']):
        print(i+1,len(v),t[:90]);open(f'design/orig_chstep{i+1}.svg','w').write(v)
    g.evaluate("""(()=>{const k=CRS.findIndex(c=>c[0]=='ch'),o=crSteps(k);document.body.innerHTML='<div style="display:grid;grid-template-columns:repeat(5,290px);gap:6px;background:#FFF6E6;padding:6px">'+o.map(([t,v],i)=>'<div style="font:11px sans-serif"><b>'+(i+1)+'</b> '+t.slice(0,60)+'<div>'+v+'</div></div>').join('')+'</div>';document.body.style.overflow='auto'})()""")
    g.wait_for_timeout(1500);g.locator('body>div').screenshot(path='design/o_ch.png');b.close()
