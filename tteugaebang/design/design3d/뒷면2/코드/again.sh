cd "$(dirname "$0")/뒷면2"; unset S; rm -f *_raw.png
bash ../te_all.sh > ../te_full.log 2>&1
bash ../back_all.sh
python3 ../te_fin.py e
