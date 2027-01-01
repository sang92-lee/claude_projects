from PIL import Image
S='../shots/'
a=[Image.open(S+n+'.png').convert('RGB') for n in['now_360x740_l_off','new_360x740_l_off','now_360x740_l_on','new_360x740_l_on']]
b=[Image.open(S+n+'.png').convert('RGB') for n in['new_360x740_n_off','new_360x740_n_on','new_360x560_l_on','new_360x560_l_h10off']]
W=Image.new('RGB',(4*730,1480*2),'#888')
for i,x in enumerate(a):W.paste(x,(i*730,0))
for i,x in enumerate(b):W.paste(x,(i*730,1490))
W.resize((1460,1480)).save('m1.png')
c=['new_320_en_on','new_320_en_off','new_320_ja_on','new_320_ja_off']
W=Image.new('RGB',(1300,2*386),'#888')
for i,n in enumerate(c):W.paste(Image.open(S+n+'.png').convert('RGB'),((i%2)*650,(i//2)*386))
W.save('m2.png')
