import sys,json;sys.path.insert(0,'t93')
from tw import INIT
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');c=b.new_context(viewport={'width':1300,'height':900},service_workers='block');c.add_init_script(INIT);g=c.new_page();g.goto('http://localhost:8864/');g.wait_for_timeout(2300)
    o=g.evaluate("""(()=>{const k=CRS.findIndex(c=>c[0]=='kn');return [CRS.map(c=>c[0]+':'+c[1]),crSteps(k)]})()""")
    print(o[0]);json.dump(o[1],open('design_knot/steps.json','w'),ensure_ascii=False,indent=0)
    for i,(t,v) in enumerate(o[1]):
        print(i+1,len(v),t)
        open('design_knot/orig%02d.svg'%(i+1),'w').write(v)
    b.close()
