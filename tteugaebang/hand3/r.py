import sys,base64,io,time
from PIL import Image
from playwright.sync_api import sync_playwright
def run(names,out,cols=3,W=1020,H=870,th=480):
    t=time.time()
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:900]));g.on('console',lambda m:print('>',m.text[:300]));g.goto('about:blank');g.add_script_tag(path='h3/hand3.js');g.add_script_tag(path='h3/sc.js');I=[]
        for n in names:
            u=g.evaluate(f"render(SC[{n!r}](),{W},{H},VW)");im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])));im.save(f'h3/{n}.png');I.append(im)
        b.close()
    h=th*H//W;S=Image.new('RGB',(cols*th,-(-len(I)//cols)*h),'#FFF6EA')
    for i,im in enumerate(I):
        k=im.resize((th,h),Image.LANCZOS);S.paste(k,(i%cols*th,i//cols*h),k)
    S.save(out);print(len(I),'장',round(time.time()-t,1),'초')

if __name__=='__main__':run(sys.argv[2].split(','),sys.argv[1])
