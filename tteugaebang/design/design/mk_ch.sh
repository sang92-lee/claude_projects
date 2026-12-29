#!/bin/sh
# 첫 사슬뜨기 수업 것만 만든다(다른 수업 그림은 건드리지 않는다)
cd /private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/design
python3 gen.py chcount || exit 1
python3 gen_ch.py 2>&1 | grep -v '물림\|가까움\|꺾임'
python3 strip.py test/seq_chain.png 360 4 "ch3.svg|<b>1</b> 수업 2처럼 고리 밑을 집고, 검지에 실을 걸쳐요" "ch2z.svg|<b>2</b> 크게 보면 이래요. 바늘에 첫 고리가 걸려 있고, 그 밑이 매듭이에요. 손은 그대로 있어요. 그림에서만 뺐어요" "ch4.svg|<b>3</b> 집은 곳은 계속 꼭 집고 있어요. 바늘 끝을 검지에서 내려온 실 밑으로 넣어서, 실을 바늘에 걸어요" "ch4z.svg|<b>4</b> 크게 보면 이래요. 바늘이 실 밑으로 지나가서, 실이 바늘 위로 넘어와 바늘코에 걸렸어요" "ch5.svg|<b>5</b> 바늘코가 아래를 보게 살짝 돌리면서 당겨요. 원래 고리만 쏙 빠지고, 걸린 실이 새 고리가 돼요" "ch10.svg|<b>6</b> 사슬 하나 완성! 이렇게 뜬 것 하나를 코라고 불러요. 고리 바로 밑을 다시 집고, 3번부터 되풀이해서 모두 10개를 떠요" "chcount.svg|<b>7</b> 사슬을 눕혀서 세어 봐요. V 모양 하나가 1개예요. 바늘은 꽂아 둔 채로, 걸린 고리와 끝의 매듭은 세지 않아요. 뜬 사슬은 연한 색으로 그렸어요"
for n in ch3 ch3_b ch2z ch4 ch4z ch5 ch10 chcount; do python3 render.py test/${n}_360.png 360 $n.svg; done
D=/Users/sanghyeok/claude-projects/tteugaebang/시안
python3 sheet.py "$D/디자인_첫사슬.png" 300 orig_g4,orig_chstep2,orig_g5,orig_chstep4,orig_chstep5,orig_chstep6,orig_chstep7 ch3,ch2z,ch4,ch4z,ch5,ch10,chcount
python3 sheet2.py "$D/디자인_3번_두안.png" 420 ch3 ch3_b
