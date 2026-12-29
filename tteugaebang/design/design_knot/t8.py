from yarn import *
d=('M40 270C90 240 150 204 172 174C184 160 191 148 191 132L191 106C191 90 186 81 175 81C164 81 159 90 159 106C159 122 166 132 182 132'
   'C205 132 250 130 272 118C290 108 292 88 278 80C262 72 236 100 205 108C186 113 150 108 138 98C118 82 100 46 60 46L40 46')
s=Strand(d);cs=crossings(s);lg=[];print([(round(c[2]),round(c[3])) for c in cs],touch(s))
w=weave(s,[(c[2],c[3],t) for c,t in zip(cs,['hi','hi','lo'])],lg);print(*lg,sep='\n')
open('t8.svg','w').write(svg(s.draw()+w,'t'))
