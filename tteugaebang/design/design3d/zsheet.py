from PIL import Image
def sh(names,out,crop=None,cols=4,sz=(700,500)):
    rows=(len(names)+cols-1)//cols;c=Image.new('RGB',(cols*sz[0],rows*sz[1]),'white')
    for i,n in enumerate(names):
        im=Image.open(n+'_raw.png').convert('RGB')
        if crop:im=im.crop(crop)
        c.paste(im.resize(sz),((i%cols)*sz[0],(i//cols)*sz[1]))
    c.save(out)
import sys
if __name__=='__main__':
    sh(['m_c4_%d'%k for k in range(1,8)],'zs_c.png',crop=(300,150,1150,1000),sz=(700,700))
    sh(['m_a5_%d'%k for k in range(1,8)],'zs_a5.png',crop=(450,250,1150,950),sz=(700,700))
    sh(['a_1','a_2','a_3','a_4','b_9','b_11','b_12','b_13','c_2'],'zs_ab.png')
