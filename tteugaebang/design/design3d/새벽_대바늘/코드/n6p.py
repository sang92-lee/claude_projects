from hand import *
TX,TY,AN,K=[float(x) for x in os.environ.get('P','838,300,-84,1.75').split(',')]
im=Image.open(D3+'/대바늘/n5_raw.png').convert('RGB');l=finger((TX,TY),AN,K);save(over(shadow(im,l),l),'tn6p')
