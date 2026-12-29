# 뒷면 매듭으로 e,f,g 다시 뽑기. 뒷면2 폴더에서 실행
export KB=1
(python3 ../e.py 2 3 4 5; python3 ../me.py 5 6 7) >../bk1.log 2>&1 &
(python3 ../hd.py h 2 3 4 9; python3 ../hd.py d 5 9) >../bk2.log 2>&1 &
(python3 ../mf.py) >../bk3.log 2>&1 &
(python3 ../mg.py g4; python3 ../mg.py g5) >../bk4.log 2>&1 &
wait
[ -f f_9_raw.png ] && cp f_9_raw.png f_5_raw.png
[ -f g_9_raw.png ] && cp g_9_raw.png g_6_raw.png
for k in 2 3 4;do cp f_${k}_raw.png g_${k}_raw.png;done
echo DONE
