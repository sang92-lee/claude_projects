rm -f te_ref_f.npy te_sx0_f.npy te_dot_f.npy te_q_f_*
python3 ../tf.py ins 1 7 && python3 ../tf.py out 8
(python3 ../tf.py ins 6 5 4 & python3 ../tf.py ins 2 3 & python3 ../tf.py out 1 2 3 4 & python3 ../tf.py out 5 6 7 & wait)
