cd "$(dirname "$0")/묶2"; export S=4 KIND=f KD=f BASE=../base2.pkl SRC=.
(python3 ../tfn.py w 1 2 3 4 5 6; python3 ../mq.py 6 7) & (python3 ../tfn.py i 2 3 4 5 6 7 8 9) & (python3 ../tfn.py o 1 2 3 4 5 6 7 8) & (python3 ../tfn.py o 9 10; python3 ../mq.py 1 2 3 4 5) & wait; echo DONE2
