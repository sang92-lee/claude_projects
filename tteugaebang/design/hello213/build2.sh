#!/bin/sh
# 여는 화면 전부 다시 만들기: sh build2.sh  (배경 → 아이 그림 → 확인판)
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
python3 scene2.py >/dev/null && sh shot.sh bg2.svg _bg.png 1080 2000 && python3 -c "
from PIL import Image
i=Image.open('_bg.png').convert('RGB'); i.save('art-bg.png',optimize=True); i.save('hello-bg.jpg',quality=86,optimize=True,progressive=True,subsampling=0)"
python3 kids.py
shot(){ "$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=3 --window-size=500,760 --virtual-time-budget=4000 --screenshot="$PWD/_r$1.png" "file://$PWD/frame-rot.html?$2" >/dev/null 2>&1; }
for n in 0 1 2 3 4 5; do shot $n "w=360&h=740&hero=$n"; done
shot s1 "w=320&h=568&hero=4"; shot s2 "w=320&h=568&hero=0"; shot m "w=360&h=740&hero=2&miss=1"; shot ink "w=360&h=740&hero=1&ink=3B2A36"; shot en "w=360&h=740&hero=5&lang=en"
python3 sheet2.py
rm -f _r*.png _bg.png
