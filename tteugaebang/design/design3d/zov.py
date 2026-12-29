import sys
from PIL import Image,ImageDraw
def M(u,v):return ((u-530)/2.92+725,(v-960)/2.92+495)
def ov(name,out):
    a=Image.open('before/knot_v2/img/a_3_raw.png').convert('RGB');b=Image.open(name).convert('RGB');c=Image.new('RGB',(3000,1000),'white')
    def z(im,red):
        im=im.copy()
        im=im.crop((580,400,1080,900)).resize((1000,1000),Image.LANCZOS)
        if red:
            d=ImageDraw.Draw(im);T=lambda p:((p[0]-580)*2,(p[1]-400)*2)
            for l in [((760,1400),(715,1630)),((850,1440),(815,1650))]:d.line([T(M(*l[0])),T(M(*l[1]))],fill=(255,40,40),width=7)
            x,y=T(M(915,1590));d.line([(x-22,y-28),(x+22,y+28)],fill=(255,40,40),width=7);d.line([(x+22,y-28),(x-22,y+28)],fill=(255,40,40),width=7)
        return im
    c.paste(z(a,1),(0,0));c.paste(z(b,0),(1000,0));c.paste(z(b,1),(2000,0));c.save(out)
ov(sys.argv[1],sys.argv[2])
