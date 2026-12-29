D="$(cd "$(dirname "$0")"; pwd)"; cd "$D/묶3"; export KIND=f KD=f BASE=../base3.pkl
S=2 python3 ../tf.py ins 7 & S=2 python3 ../tf.py out 8 & wait
until grep -q DONE2 ../b2.log; do sleep 3; done
export S=4 SRC=.
(python3 ../tfn.py w 1 2 3 4 5 6; python3 ../mqg.py 4 4 5) & (python3 ../tfn.py i 2 3 4 5 6 7 8 9; python3 ../mqg.py 4 6 7) & (python3 ../tfn.py o 1 2 3 4 5 6 7; python3 ../mqg.py 5 1 2 3) & (python3 ../tfn.py o 8 9 10; python3 ../mq.py 1 2 3; python3 ../mqg.py 5 4 5 6) & wait; echo DONE3
