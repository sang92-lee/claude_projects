import sys,io,base64
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
SP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad'
O='/Users/sanghyeok/claude-projects/tteugaebang/design/five/'
exec(open(SP+'/fv178.py').read().split('SEED="""')[0].split('E=sys')[0]); SEED=open(SP+'/fv178.py').read().split('SEED="""')[1].split('"""')[0]
JS=open(O+(sys.argv[1] if len(sys.argv)>1 else 'five.js')).read()
PREP="""async()=>{const mk=async(id,src,w,h)=>{const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=w;c.height=h;const X=c.getContext('2d');X.fillStyle='#D9BE9C';X.fillRect(0,0,w,h);const k=1.02*Math.max(w/i.naturalWidth,h/i.naturalHeight);X.drawImage(i,(w-i.naturalWidth*k)/2,(h-i.naturalHeight*k)/2,i.naturalWidth*k,i.naturalHeight*k);urls[id]=c.toDataURL('image/jpeg',.9)};
await mk('tall','/h-k13.webp',900,1200);await mk('wide','/h-k1.webp',1200,800);await mk('sq','/h-k6.webp',900,900);await mk('slim','/h-k13.webp',600,1400);S.town={...(S.town||{}),n:'메롱'}}"""
C=[("세로 사진, 정보 6, 고친 점","{photos:['tall']}"),("가로 사진, 정보 6","{photos:['wide'],fx:'',color:'#8FB3CC',yarn:'',needle:'코바늘 5mm',name:'줄무늬 담요',kind:'blanket'}"),("정사각, 정보 3, 고친 점 짧게","{photos:['sq'],fx:'소매를 3cm 줄였어요',size:'',gs:'',gr:'',sec:0,color:'#F0C878',yarn:'',kind:'sock',name:'겨자 양말',yarnx:1}"),("그림, 정보 6, 고친 점","{}"),
("그림, 정보 1","{size:'',gs:'',gr:'',sec:0,yarn:'',needle:'',fx:'',color:'#93B08C',kind:'coaster',name:'컵받침',rows:8,done:Date.now(),created:Date.now()}"),("이름 아주 김, 섞은 실","{name:'할머니 생신에 드리려고 겨울 내내 조금씩 뜬 꽈배기 무늬 담요',yarn:'',color:'#C24D6B',mix:['#F0C878','#8FB3CC'],kind:'blanket',fx:'가장자리를 여덟 단에서 열두 단으로 늘리고 모서리마다 코를 두 개씩 더 넣어서 덜 말리게 했어요. 다음엔 바늘을 바꿀래요',photos:['wide']}"),("아주 긴 사진, 정보 2, 흰 실","{photos:['slim'],yarn:'',color:'#FFF3DF',size:'',gs:'',gr:'',sec:0,fx:'',name:'흰 모자',kind:'hat'}"),("그림, 정보 5, 진한 실","{yarn:'',color:'#4B3B44',size:'가슴둘레 96cm, 총장 58cm',fx:'목둘레를 넓혔어요',kind:'sweater',name:'밤색 스웨터'}")]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--mute-audio']); c=b.new_context(viewport={'width':390,'height':844},service_workers='block')
    L=sys.argv[2] if len(sys.argv)>2 else 'ko'
    c.add_init_script("try{localStorage.setItem('tteu-lang','%s')}catch(e){}"%L)
    g=c.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.goto('http://localhost:8929/'); g.wait_for_timeout(2500); g.evaluate(SEED); g.evaluate(PREP)
    ims=[]
    for t,o in C:
        r=g.evaluate("""async([js,o])=>{const f=new Function('p',js.split('/*UI*/')[0]+';return fcDraw(p)');const q=eval('('+o+')');const c=await f({...P('a5'),...q});return c.toDataURL('image/jpeg',.92)}""",[JS,o])
        im=Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))); ims.append((t,im)); print(t,im.size)
    b.close()
w=540; hs=[int(i.height*w/1080) for _,i in ims]; rh=[max(hs[:4]),max(hs[4:])]
W=Image.new('RGB',(4*(w+30)+30,sum(rh)+120),'#6b5a66')
from PIL import ImageFont
ft=ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc',24); d=ImageDraw.Draw(W)
for i,(t,im) in enumerate(ims):
    x=30+(i%4)*(w+30); y=20+(i//4)*(rh[0]+50); d.text((x,y),t,font=ft,fill='white'); W.paste(im.resize((w,hs[i]),Image.LANCZOS),(x,y+36))
W.save(O+'card_all.jpg' if L=='ko' else SP+'/fv_card_%s.jpg'%L,quality=88)
ims[0][1].save(SP+'/fv_c0.jpg'); ims[3][1].save(SP+'/fv_c3.jpg')
