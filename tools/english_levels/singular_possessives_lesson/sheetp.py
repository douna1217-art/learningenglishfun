import sys
from PIL import Image,ImageDraw
out=sys.argv[1]; w=int(sys.argv[2]); cols=int(sys.argv[3]); I=[]
for f in sys.argv[4:]:
    im=Image.open(f).convert('RGB'); im=im.resize((w,int(im.height*w/im.width))); d=ImageDraw.Draw(im); d.rectangle((0,0,110,12),fill='white'); d.text((2,0),f[:-4],fill='red'); I.append(im)
h=max(i.height for i in I); R=(len(I)+cols-1)//cols; S=Image.new('RGB',(w*cols,h*R),'white')
for n,i in enumerate(I): S.paste(i,((n%cols)*w,(n//cols)*h))
S.save(out)
