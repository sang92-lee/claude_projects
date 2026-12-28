# f2: 엄지+검지로 집은 손, f3: 엄지+가운뎃손가락으로 집고 검지를 세운 손. f2t, f3t: 맨 앞에 얹는 엄지만
from pinch2 import *
from PIL import ImageFilter,ImageChops
C=[[-1,68,42,20],[2,78,74,40],[3,84,86,46],[5,86,90,48]];T=(26,65,60,30,-20)
U=[[-4,14,20,14],[0,66,45,22],[3,84,86,46],[5,86,90,48]]
H={'f2':q([-.75,.45,-.45],[-.6,-.1,.75],f=C,th=T,t=125),'f3':q([-.55,.65,-.5],[-.7,-.1,.65],f=U,fi=1,th=T)}
src=open('h3/hand3.js').read();a='O=vec4(col*al,al);}`;';assert src.count(a)==1
S2=src.replace(a,'O=(id>14.5&&id<15.5)?vec4(1.):vec4(0.);}`;')
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);R={}
    for lay,js in(('all',src),('th',S2)):
        g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.goto('about:blank');g.add_script_tag(content=js);g.add_script_tag(path='h3/sc.js')
        for n,x in H.items():
            print(n,g.evaluate(JS,x));R[n,lay]=Image.open(io.BytesIO(base64.b64decode(g.evaluate("render({hands:[hand(PO)],tubes:[]},1768,1508,25,4)").split(',')[1]))).convert('RGBA')
        g.close()
    b.close()
for n in H:
    im=R[n,'all'];m=R[n,'th'].getchannel('A').filter(ImageFilter.MaxFilter(9));t=im.copy();t.putalpha(ImageChops.multiply(im.getchannel('A'),m))
    for k,v in((n,im),(n+'t',t)):v.resize((884,754),Image.LANCZOS).save(f't88/h-{k}.webp','WEBP',quality=80,alpha_quality=92,method=6)
o=Image.new('RGB',(1768,1508),'white')
for i,k in enumerate(('f2','f2t','f3','f3t')):
    m=Image.open(f't88/h-{k}.webp').convert('RGBA');o.paste(m,(884*(i%2),754*(i//2)),m)
o.resize((1000,853)).save('q4.png')
