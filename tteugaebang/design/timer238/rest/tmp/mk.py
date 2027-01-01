import re,os
D=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(D)
s=open(R+'/rest.html',encoding='utf8').read()
css=open(D+'/rs.css',encoding='utf8').read()
s=re.sub(r'<style id="rs-css">.*?</style>',lambda m:'<style id="rs-css">\n'+css+'</style>',s,flags=re.S)
body=open(D+'/demo.js',encoding='utf8').read()
i=s.index('<script>\n/* 시안용');s=s[:i]+'<script>\n'+body+'</script>\n</body>\n</html>\n'
s=s.replace('쉬는 화면','어두운 화면').replace('.mini iframe,.mini img{','.mini iframe{')
open(R+'/rest.html','w',encoding='utf8').write(s)
