import sys,glob
from PIL import Image,ImageDraw
out,cols,w,ch=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]); L=sys.argv[5:]; I=[]
for f in L:
    im=Image.open(f).convert('RGB'); im=im.crop((0,int(im.height*.07),im.width,int(im.height*ch))); im=im.resize((w,int(im.height*w/im.width))); d=ImageDraw.Draw(im); d.rectangle((0,0,130,11),fill='white'); d.text((1,0),f.split('/')[-1][:-4],fill='red'); I.append(im)
h=max(i.height for i in I); S=Image.new('RGB',(w*cols,h*((len(I)+cols-1)//cols)),'white')
for n,i in enumerate(I): S.paste(i,(n%cols*w,n//cols*h))
S.save(out); print(len(I),S.size)
