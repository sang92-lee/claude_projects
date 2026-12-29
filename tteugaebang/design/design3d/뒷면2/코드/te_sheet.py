import sys
from PIL import Image
o=Image.new('RGB',(2000,483*((len(sys.argv)-1)//3)),'white')
for i,n in enumerate(sys.argv[2:]):o.paste(Image.open(n+'_raw.png').convert('RGB').crop((250,0,1300,760)).resize((660,478)),(i%3*667,i//3*483))
o.save(sys.argv[1])
