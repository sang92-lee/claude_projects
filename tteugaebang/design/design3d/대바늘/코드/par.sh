#!/bin/zsh
# par.sh 스크립트 장면... : 4개까지 동시에
s=$1;shift;print -l $@ | xargs -P ${NP:-2} -n 1 /opt/anaconda3/bin/python3 $s
