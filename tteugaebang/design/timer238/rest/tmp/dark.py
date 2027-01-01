# 쉬는 화면 그림에서 어두운 넓이를 센다: 밝기(가장 밝은 색 채널) 10% 아래인 점의 비율, 그리고 상대 휘도 0.02 아래 비율
import sys
from PIL import Image
import numpy as np
for f in sys.argv[1:]:
    a=np.asarray(Image.open(f).convert('RGB')).astype(float)/255
    mx=a.max(axis=2)
    lin=np.where(a<=.03928,a/12.92,((a+.055)/1.055)**2.4);L=lin[...,0]*.2126+lin[...,1]*.7152+lin[...,2]*.0722
    print('%-18s 밝기10%%아래 %.1f%%  휘도0.02아래 %.1f%%  평균휘도 %.4f  (바탕만이면 0.0045)'%(f,(mx<.10).mean()*100,(L<.02).mean()*100,L.mean()))
