import sys,os,shutil
from PIL import Image
S,O,kind=sys.argv[1:4];T='/Users/sanghyeok/claude-projects/tteugaebang/design/design3d/뒷면2/';os.makedirs(O,exist_ok=True)
ref=T+('긴뜨기새' if kind=='f' else '한길긴뜨기새')
A=dict(tf1w1='m_tfw_1',tf1w2='m_tfw_3',tf2='m_tfw_6',f_2='m_tfw_6',m_tf2_1='m_tfw_6',tf2x='m_tf2_5',tf2a='m_tf2_9',tf2b='m_tf3_1',tf3='m_tf3_10',f_3='m_tf3_10',f_4='m_f4_2',f_5='m_f4_7') if kind=='f' else dict(g_2='m_tfw_6',g_3='m_tf3_10',g_4='m_g4_2',g_5='g_5',g_6='m_g5_6')
if kind=='g':A.update({'m_g4_%d'%k:'m_f4_%d'%k for k in(1,2,3)});A['g_4']='m_f4_2'
miss=[]
for f in sorted(os.listdir(ref)):
    if not f.endswith('.png') or f.startswith('확인'):continue
    if f.endswith('_raw.png'):
        n=f[:-8];s='%s/%s_raw.png'%(S,A.get(n,n))
        if not os.path.exists(s) and n in A:s='%s/%s_raw.png'%(S,n)
    else:s=S+'/'+f
    if f=='tf2a_arrow.png':s=ref+'/'+f
    if f=='tf2a_with_arrow.png':
        a=Image.open(O+'/tf2a_raw.png').convert('RGBA');a.alpha_composite(Image.open(ref+'/tf2a_arrow.png').convert('RGBA'));a.convert('RGB').save(O+'/'+f);continue
    if os.path.exists(s):shutil.copy(s,O+'/'+f)
    else:miss.append(f)
print('없음',miss,len(os.listdir(O)),len(os.listdir(ref)))
