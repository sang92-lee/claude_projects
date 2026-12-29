# <글자>_ov.json 을 raw 그림 위에 얹어 사용자용 한 장을 만든다. 앱에서도 같은 좌표(1400x1000)로 얹으면 된다
import sys,json,numpy as np
from PIL import Image,ImageDraw,ImageFont
FB='/System/Library/Fonts/AppleSDGothicNeo.ttc';INK=(74,52,28);RED=(228,87,46)
def font(sz):return ImageFont.truetype(FB,sz,index=6)
def arrow(dr,a,wd=11,head=30):
    x1,y1,x2,y2=a;v=np.array([x2-x1,y2-y1],float);L=np.linalg.norm(v);u=v/L;n=np.array([-u[1],u[0]]);b=np.array([x2,y2])-u*head
    for col,ex in (('#FFF6E6',5),(RED,0)):
        dr.line([(x1,y1),tuple(b)],fill=col,width=wd+2*ex);dr.polygon([tuple(np.array([x2,y2])+u*ex),tuple(b+n*(head*.55+ex)-u*ex),tuple(b-n*(head*.55+ex)-u*ex)],fill=col)
def panel(letter,p,text=True):
    im=Image.open('%s_%d_raw.png'%(letter,p['n'])).convert('RGB');dr=ImageDraw.Draw(im)
    for a in p.get('arrows',[]):arrow(dr,a)
    for x,y,t,*hl in p.get('nums',[]):
        rad=34;dr.ellipse((x-rad,y-rad,x+rad,y+rad),fill='#FFC98A' if hl and hl[0] else 'white',outline=INK,width=4);f=font(48);b=dr.textbbox((0,0),str(t),font=f);dr.text((x-(b[0]+b[2])/2,y-(b[1]+b[3])/2),str(t),font=f,fill=INK)
    if text:
        for x1,y1,x2,y2 in p.get('leaders',[]):
            dr.line((x1,y1,x2,y2),fill='#FFF6E6',width=9);dr.line((x1,y1,x2,y2),fill=INK,width=4);dr.ellipse((x2-7,y2-7,x2+7,y2+7),fill=INK)
        for x,y,t in p.get('labels',[]):
            f=font(46);b=dr.textbbox((0,0),t,font=f);dr.text((x-(b[0]+b[2])/2,y-(b[1]+b[3])/2),t,font=f,fill=INK,stroke_width=6,stroke_fill='#FFF6E6')
    return im
def sheet(letter,out,cols=None):
    J=json.load(open(letter+'_ov.json'));P=J['panels'];n=len(P);cols=cols or (n if n<=4 else (n+1)//2);rows=(n+cols-1)//cols
    W,Hh=1172,1000;f=font(34);cap=150;c=Image.new('RGB',(cols*(W+20)+20,rows*(Hh+cap+20)+20),'white');dr=ImageDraw.Draw(c)
    for i,p in enumerate(P):
        im=panel(letter,p).crop((114,0,1286,1000));x=20+(i%cols)*(W+20);y=20+(i//cols)*(Hh+cap+20);c.paste(im,(x,y))
        # 칸 글(앱에서는 그림 밑에 따로 나온다)
        words=('%d. '%p['n']+p['text']);line='';yy=y+Hh+8
        for ch in words:
            if dr.textlength(line+ch,font=f)>W-10:dr.text((x+4,yy),line,font=f,fill=INK);yy+=42;line=''
            line+=ch
        dr.text((x+4,yy),line,font=f,fill=INK)
    c.save(out);return c
if __name__=='__main__':sheet(sys.argv[1],sys.argv[2])
