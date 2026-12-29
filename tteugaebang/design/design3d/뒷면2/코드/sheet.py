import sys,os
from PIL import Image
def sheet(names,out,cols=4,w=350,ext='_raw.png'):
    h=round(w*580/680);c=Image.new('RGB',(cols*(w+6),-(-len(names)//cols)*(h+6)),'white')
    for i,n in enumerate(names):c.paste(Image.open(n if n.endswith('.png') else n+ext).convert('RGB').crop((114,0,1296,1000)).resize((w,h),Image.LANCZOS),(i%cols*(w+6),i//cols*(h+6)))
    c.save(out)
if __name__=='__main__':sheet(sys.argv[4:],sys.argv[1],int(sys.argv[2]),int(sys.argv[3]))
