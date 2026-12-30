#!/bin/sh
# 시안 세 장을 다시 만든다: SVG → PNG(크롬) → JPG, 폰 화면 모습, 확인.png
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for v in a b c; do python3 $v.py && "$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=1080,2000 --screenshot="$PWD/_$v.png" "file://$PWD/$v.svg" >/dev/null 2>&1; done
python3 -c "
from PIL import Image
import os
for v in 'abc':
    Image.open(f'_{v}.png').convert('RGB').save(f'hello-{v}.jpg',quality=84,optimize=True,progressive=True,subsampling=0); print(v,os.path.getsize(f'hello-{v}.jpg'))"
sh1(){ "$CH" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=${7:-3} --window-size=$(( $2>500?$2:500 )),$(( $3+40 )) --virtual-time-budget=4000 --screenshot="$PWD/$5" $6 "file://$PWD/frame.html?v=$1&w=$2&h=$3&lang=$4" >/dev/null 2>&1; }
for v in a b c; do
 sh1 $v 360 740 ko _p_$v.png
 sh1 $v 320 568 ko _s_$v.png
 sh1 $v 360 740 ko _d_$v.png "--enable-features=WebContentsForceDark"
 sh1 $v 430 932 en _l_$v.png
 sh1 $v 1280 800 ja _t_$v.png "" 1
done
python3 sheet.py
