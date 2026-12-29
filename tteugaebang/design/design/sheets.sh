#!/bin/sh
cd /private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/design
D=/Users/sanghyeok/claude-projects/tteugaebang/시안
python3 sheet.py "$D/디자인_바늘고리.png" 380 orig_d2,orig_e4,orig_in1,orig_in2,orig_in3 d2,e4,in1,in2,in3
python3 sheet.py "$D/디자인_첫사슬3_4.png" 420 orig_g4,orig_g5,orig_chstep2,orig_chstep4 ch3,ch4,ch2z,ch4z
python3 sheet.py "$D/디자인_고리뒤가닥.png" 420 orig_chstep5,orig_chstep6,orig_chstep7 ch5,ch10,chcount
python3 sheet.py "$D/디자인_빼뜨기.png" 340 others/L2_0_1,others/L2_0_2,others/L2_0_3,others/L2_0_4,others/L2_0_5 sl1,sl2,sl3,sl4,sl5
python3 sheet.py "$D/디자인_짧은뜨기.png" 300 others/L3_1_2,others/L3_1_3,others/L3_1_4,others/L3_1_5,others/L3_1_6,others/L3_1_7,others/L3_1_8 sc2,sc3,sc4,sc5,sc6,sc7,sc8
python3 sheet.py "$D/디자인_긴뜨기.png" 300 others/L4_0_4,others/L4_0_5,others/L4_0_8,others/L4_0_9,others/L4_0_10,others/L4_0_11,others/L4_0_12,others/L4_0_13,others/L4_0_14 hd4,hd5,hd8,hd9,hd10,hd11,hd12,hd13,hd14
python3 sheet.py "$D/디자인_한길긴뜨기.png" 340 others/L5_0_13,others/L5_0_14,others/L5_0_15,others/L5_0_16,others/L5_0_17 dc13,dc14,dc15,dc16,dc17
python3 sheet.py "$D/디자인_첫사슬.png" 300 orig_g4,orig_chstep2,orig_g5,orig_chstep4,orig_chstep5,orig_chstep6,orig_chstep7 ch3,ch2z,ch4,ch4z,ch5,ch10,chcount
python3 sheet2.py "$D/디자인_3번_두안.png" 420 ch3 ch3_b
