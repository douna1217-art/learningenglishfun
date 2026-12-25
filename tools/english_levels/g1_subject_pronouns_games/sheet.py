import sys,glob
from PIL import Image
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); F=[f for a in sys.argv[4:] for f in sorted(glob.glob(a))]
from PIL import ImageDraw
I=[]
for f in F:
    im=Image.open(f).convert('RGB'); im=im.resize((w,int(im.height*w/im.width))); d=ImageDraw.Draw(im); d.rectangle((0,0,7*len(f.split('/')[-1]),12),fill='white'); d.text((1,0),f.split('/')[-1][:-4],fill='red'); I.append(im)
h=max(i.height for i in I); S=Image.new('RGB',(cols*w,h*((len(I)+cols-1)//cols)),'white')
for k,i in enumerate(I): S.paste(i,(k%cols*w,k//cols*h))
S.save(out,quality=88)
