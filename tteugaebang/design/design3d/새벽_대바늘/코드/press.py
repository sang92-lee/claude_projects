from hand import *
TX,TY,AN,K=[float(x) for x in os.environ.get('P','900,160,-50,2.0').split(',')]
for n,src in (('tf2p','긴뜨기2줄/tf2'),('tg2p','한길2줄/tf2')):
    im=Image.open(D3+'/뒷면2/%s_raw.png'%src).convert('RGB');l=finger((TX,TY),AN,K);save(over(shadow(im,l),l),n)
