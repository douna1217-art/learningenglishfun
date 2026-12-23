import sys,glob
from PIL import Image,ImageDraw
out=sys.argv[1]; w=int(sys.argv[2]); cols=int(sys.argv[3]); L=sys.argv[4:]
I=[]
for f in L:
    im=Image.open(f).convert('RGB'); 
    if im.width==1366: im=im.crop((20,80,910,580))
    elif im.width==1920: im=im.crop((20,60,1400,900))
    if im.height>im.width*1.25: im=im.crop((0,0,im.width,int(im.width*1.62)))
    im=im.resize((w,int(im.height*w/im.width))); d=ImageDraw.Draw(im); d.rectangle((0,0,150,12),fill='white'); d.text((2,0),f.split('/')[-1][:-4],fill='red'); I.append(im)
h=max(i.height for i in I); R=(len(I)+cols-1)//cols; S=Image.new('RGB',(w*cols,h*R),'white')
for n,i in enumerate(I): S.paste(i,((n%cols)*w,(n//cols)*h))
S.save(out)
