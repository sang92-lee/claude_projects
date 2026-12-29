import sys;from PIL import Image
o,w=sys.argv[1],int(sys.argv[2]);ims=[Image.open(f).convert('RGB').crop((114,0,1286,1000)).resize((w,w*1000//1172),Image.LANCZOS) for f in sys.argv[3:]]
n=4;h=ims[0].size[1];W=Image.new('RGB',(n*(w+8),((len(ims)-1)//n+1)*(h+8)),'#888')
for i,m in enumerate(ims):W.paste(m,(i%n*(w+8),i//n*(h+8)))
W.save(o)
