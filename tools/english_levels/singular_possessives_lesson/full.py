import sys
from PIL import Image,ImageDraw
out,h,cols,*F=sys.argv[1:]; h=int(h); cols=int(cols); I=[]
for f in F:
    im=Image.open(f).convert('RGB'); im=im.resize((int(im.width*h/im.height),h)); d=ImageDraw.Draw(im); d.rectangle((0,0,110,11),fill='white'); d.text((2,0),f.split('/')[-1][:-4],fill='red'); I.append(im)
w=max(i.width for i in I); R=(len(I)+cols-1)//cols; S=Image.new('RGB',((w+4)*cols,(h+4)*R),'black')
for n,i in enumerate(I): S.paste(i,((n%cols)*(w+4),(n//cols)*(h+4)))
S.save(out); print(S.size)
