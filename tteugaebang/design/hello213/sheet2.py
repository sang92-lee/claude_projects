from PIL import Image, ImageDraw, ImageFont
import json, os
F=lambda s: ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc', s, index=6)
NM=[k['name'] for k in json.load(open('kids.json'))]
S=(540,1110); CW=580
c=Image.new('RGB',(40+6*CW,70+1110+70+620+80+1110+60),'#F4EEF0'); d=ImageDraw.Draw(c)
oy=(2220-2000)//2
for n in range(6):
    a=Image.open(f'_r{n}.png').convert('RGB').crop((0,0,1080,2220))
    d.text((40+n*CW,22),'가운데: '+NM[n]+' · 360×740',font=F(28),fill='#3B2A36'); c.paste(a.resize(S,Image.LANCZOS),(40+n*CW,70))
    j=a.crop((385,1300+oy,700,1570+oy)).resize((540,463),Image.NEAREST)      # 360 폰 화면 4배쯤(3배 캡처를 더 키움)
    d.text((40+n*CW,70+1110+22),'이음매 확대: '+NM[n],font=F(28),fill='#3B2A36'); c.paste(j,(40+n*CW,70+1110+70))
y=70+1110+70+620+80
for j,(n,t,sz,cr) in enumerate((('s1','320×568 · 가운데 바늘도치',(480,852),(0,0,960,1704)),('s2','320×568 · 가운데 덜뜬이',(480,852),(0,0,960,1704)),
                             ('m','그림 둘을 못 읽을 때(가운데 소매)',S,(0,0,1080,2220)),('en','영어 · 가운데 자투리',S,(0,0,1080,2220)),('ink','글자 색 제안(바꾸지 않음): 먹자주 #3B2A36',S,(0,0,1080,2220)))):
    a=Image.open(f'_r{n}.png').convert('RGB').crop(cr).resize(sz,Image.LANCZOS)
    d.text((40+j*CW,y-46),t,font=F(26),fill='#3B2A36'); c.paste(a,(40+j*CW,y))
z=Image.open('_r1.png').convert('RGB').crop((0,520+oy,1080,1000+oy)).resize((540,240),Image.LANCZOS)
d.text((40+5*CW,y-46),'맨 뒤 아이들: 360 폰 실제 크기 1.5배',font=F(26),fill='#3B2A36'); c.paste(Image.open('_r1.png').convert('RGB').crop((0,440+oy,1080,1100+oy)).resize((540,330),Image.LANCZOS),(40+5*CW,y))
if os.path.exists('_picks.txt'):
    d.text((40+5*CW,y+360),'새로 열기 기록(같은 저장소):',font=F(24),fill='#3B2A36'); d.text((40+5*CW,y+394),open('_picks.txt').read().strip(),font=F(24),fill='#3B2A36')
c.save('확인-rot.png',optimize=True); c.resize((c.width*2//5,c.height*2//5),Image.LANCZOS).save('_v3.png')
