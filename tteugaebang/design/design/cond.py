import re,sys
for n in sys.argv[1:]:
    s=open('orig_%s.svg'%n).read()
    s=re.sub(r'base64,[A-Za-z0-9+/=]{100,}','base64,...',s)
    s=re.sub(r'(<(?!/))',r'\n\1',s)
    out=[]
    for l in s.split('\n'):
        if 'stroke="#f' in l and 'translate(-1.5' in l: continue   # highlight
        if 'stroke-dasharray' in l: continue
        m=re.search(r'stroke="(#[0-9A-Fa-f]{6})" stroke-width="([\d.]+)"',l)
        if m and m.group(1).upper() in('#F2B84B','#EBDCBC') and '<path' in l: continue
        out.append(l)
    print('=====',n);print('\n'.join(out))
