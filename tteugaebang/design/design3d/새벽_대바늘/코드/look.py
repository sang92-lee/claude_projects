import sys;from PIL import Image
o=sys.argv[1];w=int(sys.argv[2]);n=int(sys.argv[3]);L=sys.argv[4:]
ims=[Image.open(f).convert('RGB') for f in L];ims=[(i.crop((114,0,1286,1000)) if i.size==(1400,1000) else i).resize((w,int(w*.853)),Image.LANCZOS) for i in ims]
h=int(w*.853);W=Image.new('RGB',(n*(w+6),((len(ims)-1)//n+1)*(h+6)),'#888')
for i,m in enumerate(ims):W.paste(m,(i%n*(w+6),i//n*(h+6)))
W.save(o)
