# 그림 여러 장을 한 줄로 이어 붙인다:  python3 sheet.py 결과.png 배율 그림1 그림2 ...
import sys
from PIL import Image
out,sc=sys.argv[1],float(sys.argv[2]);im=[Image.open(f).convert('RGB') for f in sys.argv[3:]]
im=[i.resize((max(1,round(i.width*sc)),max(1,round(i.height*sc))),Image.LANCZOS) for i in im]
g=10;W=sum(i.width for i in im)+g*(len(im)+1);H=max(i.height for i in im)+g*2
o=Image.new('RGB',(W,H),(70,60,66));x=g
for i in im:o.paste(i,(x,g));x+=i.width+g
o.save(out);print(out,o.size)
