# 두 손 수업(ta)의 손 그림을 그대로 써서 얹는다. 원본은 읽기만
import os,sys,numpy as np
sys.dont_write_bytecode=True
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as ndi
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.dirname(HERE);D3=os.path.dirname(OUT)
SP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad';HD=HERE+'/손/h-%s.webp'
def aff(im,f,size=(1400,1000),ss=2):
    """f(u,v)->화소 인 아핀 변환으로 옮긴다"""
    p0=np.array(f(0,0));A=np.array([np.array(f(1,0))-p0,np.array(f(0,1))-p0]).T*ss;M=np.linalg.inv(A);o=-M@(p0*ss)
    a=np.asarray(im.convert('RGBA')).astype(np.float32);a[...,:3]*=a[...,3:]/255   # 가장자리 검은 테 방지
    ch=[Image.fromarray(a[...,i]).transform((size[0]*ss,size[1]*ss),Image.AFFINE,(M[0,0],M[0,1],o[0],M[1,0],M[1,1],o[1]),resample=Image.BICUBIC).resize(size,Image.LANCZOS) for i in range(4)]
    b=np.stack([np.asarray(c) for c in ch],-1);al=np.clip(b[...,3:],0,255);rgb=np.where(al>1,b[...,:3]/np.maximum(al,1)*255,0);return Image.fromarray(np.dstack([np.clip(rgb,0,255),al]).astype(np.uint8),'RGBA')
TIPr=np.array([292.,24.]);BASEr=np.array([500.,190.])
def finger(tip,ang,k=2.1,flip=True,cut=0.):
    """h-f3 의 검지만 떼어, 끝이 tip 에 오고 손가락이 뻗은 쪽(끝->뿌리)이 ang 도(화면, 시계 방향)인 층"""
    im=Image.open(HD%'f3').convert('RGBA');A=np.array(im).astype(np.float32);h,w=A.shape[:2];yy,xx=np.mgrid[0:h,0:w]
    d=(BASEr-TIPr)/np.linalg.norm(BASEr-TIPr);n=np.array([-d[1],d[0]]);t=(xx-TIPr[0])*d[0]+(yy-TIPr[1])*d[1];u=(xx-TIPr[0])*n[0]+(yy-TIPr[1])*n[1]
    L=np.linalg.norm(BASEr-TIPr)+cut;A[...,3]*=np.clip((L-t)/3,0,1)*(np.abs(u)<62);im=Image.fromarray(A.astype(np.uint8),'RGBA')
    a=np.radians(ang);D=np.array([np.cos(a),np.sin(a)]);N=np.array([-D[1],D[0]])*(-1 if flip else 1)
    def f(x,y):p=np.array([x,y])-TIPr;return np.array(tip)+k*((p@d)*D+(p@n)*N)
    return aff(im,f)
def shadow(img,lay,dx=6,dy=10,sig=9,op=.28):
    """손가락 밑 그늘: 바탕이 아닌 것(실, 바늘) 위에만"""
    a=np.asarray(lay)[...,3].astype(float)/255;s=ndi.gaussian_filter(np.roll(a,(dy,dx),(0,1)),sig);I=np.asarray(img.convert('RGB')).astype(float)
    on=np.clip(np.abs(I-np.array([255,246,230])).sum(-1)/60,0,1);s=(s*on*op)[...,None];return Image.fromarray((I*(1-s)+np.array([70,40,50])*s).astype(np.uint8))
def over(img,lay):b=img.convert('RGBA');b.alpha_composite(lay);return b.convert('RGB')
def save(im,n):im.save('%s/%s_raw.png'%(OUT,n));print(n,'끝',flush=True)
