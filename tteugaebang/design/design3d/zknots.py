# 매듭 확대 판: 그림마다 한 칸. 매듭 화면 자리는 실 좌표(Q)에서 KC에 가장 가까운 화소를 쓴다
import sys,os,numpy as np
from PIL import Image,ImageDraw,ImageFont
names=sys.argv[2:];out=sys.argv[1];Z=int(os.environ.get('Z','500'));H=int(os.environ.get('H','230'))
ft=ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc',26)
cols=min(len(names),6);rows=(len(names)+cols-1)//cols;c=Image.new('RGB',(cols*Z,rows*(Z+34)),'white');d=ImageDraw.Draw(c)
def center(im):
    a=np.array(im.convert('RGB')).astype(int);m=(abs(a[...,0]-236)<28)&(abs(a[...,1]-176)<34)&(abs(a[...,2]-70)<50)
    return m
for i,n in enumerate(names):
    im=Image.open(n+'_raw.png').convert('RGB');cx,cy=[int(v) for v in os.environ.get('C_'+n,os.environ.get('C','780,690')).split(',')]
    cr=im.crop((cx-H,cy-H,cx+H,cy+H)).resize((Z,Z),Image.LANCZOS);x=(i%cols)*Z;y=(i//cols)*(Z+34);c.paste(cr,(x,y+34));d.text((x+8,y+2),n,fill=(60,40,30),font=ft)
c.save(out)
