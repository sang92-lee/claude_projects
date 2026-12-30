# 작품 방 시안: python3 room_gallery.py <앱 폴더> <낼 폴더>  → gallery.png, arch.png (가로 640)
import sys,os,mimetypes
from playwright.sync_api import sync_playwright
APP,O=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    try:
        g=b.new_context(viewport=dict(width=700,height=900),device_scale_factor=2,service_workers='block').new_page()
        def serve(r):
            u=r.request.url
            if u.startswith('http://t.local/'):
                f=os.path.join(APP,u.split('?')[0][15:] or'index.html')
                if os.path.isfile(f):return r.fulfill(body=open(f,'rb').read(),content_type=mimetypes.guess_type(f)[0] or'application/octet-stream')
                return r.fulfill(status=404,body='')
            return r.abort()
        g.route('**/*',serve);g.goto('http://t.local/index.html');g.wait_for_timeout(1500)
        for f in('room_b.js','items_floor.js','items_wall.js','room_gallery.js'):g.add_script_tag(path=f)
        g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
        print(g.evaluate(r"""()=>{const wk=(k,c,i)=>workPart({k,c,r:60,g:60,d:1,m:[],n:''},i),K=RMB.K,hero=(x,y)=>RMB.h.G(x,y,RMB.HK,critter(DOOS[0][0],'#ffffff',{cloth:'#4F86A6',acc:'',knit:false,yarn:'#C24D6B',len:16,hook:false}));
         const w=[wk('hat','#C24D6B',901),wk('sweater','#F0C98B',902),wk('mitten','#7BA1AE',903),wk('sock','#5E8F6A',904),wk('scarf','#C24D6B',905),wk('bag','#D98795',906)];
         const F=(id,x,y,c)=>RMB.h.G(x,y,1.12,typeof RMB.item.f[id].s=='function'?RMB.item.f[id].s(c?RMB.tint(c):0):RMB.item.f[id].s),fr=(k,a,c,s)=>RMB.h.G(s.x,s.y,s.k,RMB.frame(k,a,c));
         const G1=RMG.room(w)+hero(222,352);
         const G2=RMB.shell({})+fr('done',wk('hat','#E8909F',907),'#E8909F',K.SLOT[0])+fr('lace',wk('scarf','#5C93B8',908),'#5C93B8',K.SLOT[1])+RMG.arch(wk('sweater','#F0C98B',909))+F(4,112,226)+F(14,162,250)+F(2,222,222)+F(16,190,354)+F(3,276,328)+hero(84,314);
         document.head.insertAdjacentHTML('beforeend','<style>body>*{display:none!important}body>.zz{display:block!important}</style>');
         for(const[i,s]of[G1,G2].entries())document.body.insertAdjacentHTML('beforeend',`<svg class="zz" id="zz${i}" width="320" height="412" viewBox="0 0 320 412" style="position:fixed;left:${i*330}px;top:0;z-index:99999;overflow:hidden">${s}</svg>`);return[G1.length,G2.length,RMG.arch('').length,/NaN|undefined/.test(G1+G2)]}"""))
        for i,n in enumerate(('gallery','arch')):g.locator('#zz%d'%i).screenshot(path=f'{O}/{n}.png')
    finally:b.close()
