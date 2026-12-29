# 쓰는 법: KIND=e bash ../te_all.sh  (S=2 초안)
K=${KIND:-e}; rm -f te_ref_$K.npy te_sx0_$K.npy te_dot_$K.npy te_q_${K}_*
python3 ../te.py ins 1 7; python3 ../te.py out 8
(python3 ../te.py ins 6 5 4 & python3 ../te.py ins 2 3 & python3 ../te.py out 1 2 3 4 & python3 ../te.py out 5 6 7 & wait)
