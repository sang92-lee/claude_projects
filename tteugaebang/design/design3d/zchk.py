import sys
from PIL import Image,ImageDraw,ImageFont
ft=ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc',24)
def sheet(items,out,cols=6,Z=330):
    rows=(len(items)+cols-1)//cols;c=Image.new('RGB',(cols*Z,rows*(Z+30)),'white');d=ImageDraw.Draw(c)
    for i,(n,b) in enumerate(items):
        x,y,h=b;im=Image.open(n+'_raw.png').convert('RGB').crop((x-h,y-h,x+h,y+h)).resize((Z-4,Z-4),Image.LANCZOS);X=i%cols*Z;Y=i//cols*(Z+30);c.paste(im,(X,Y+30));d.text((X+6,Y+1),n,fill=(60,40,30),font=ft)
    c.save(out)
