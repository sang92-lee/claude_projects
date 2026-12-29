# 움직임 묶음 공통: 모아 보기, 고정 확인
import sys,glob,numpy as np
from PIL import Image,ImageDraw,ImageFont
FP=[f for f in ['/System/Library/Fonts/AppleSDGothicNeo.ttc','/System/Library/Fonts/Supplemental/AppleGothic.ttf'] if glob.glob(f)][0]
def msheet(prefix,n,caps,out,crop=None):
    W,H=700,500;c=Image.new('RGB',(W*n+30*(n+1),H+100),'#FFFFFF');d=ImageDraw.Draw(c);F=ImageFont.truetype(FP,26)
    for i in range(n):
        x=30+i*(W+30);im=Image.open('%s_%d_raw.png'%(prefix,i+1))
        if crop:im=im.crop(crop)
        c.paste(im.resize((W,H),Image.LANCZOS),(x,24));d.text((x+6,H+40),'%d %s'%(i+1,caps[i]),fill='#5A4632',font=F)
    c.save(out);print(out,c.size)
def mdiff(prefix,n,out=None):
    A=[np.array(Image.open('%s_%d_raw.png'%(prefix,k))).astype(int) for k in range(1,n+1)];D=np.zeros(A[0].shape[:2],bool)
    for k in range(1,n):
        d=np.abs(A[k]-A[k-1]).max(2)>6;D|=d;ys,xs=np.nonzero(d);print(k,'->',k+1,'달라진 화소',int(d.sum()),'x',xs.min(),xs.max(),'y',ys.min(),ys.max())
    im=A[0].astype(np.uint8).copy();im[D]=(im[D]*.4+np.array([255,0,0])*.6).astype(np.uint8);Image.fromarray(im).resize((700,500)).save(out or 'zm_diff.png')
