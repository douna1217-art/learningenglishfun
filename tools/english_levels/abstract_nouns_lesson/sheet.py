from PIL import Image
import sys
out_name=sys.argv[1]; fs=sys.argv[2:]; ims=[Image.open(f).convert('RGB') for f in fs]
w=683; ims=[i.resize((w,int(i.height*w/i.width))) for i in ims]
h=max(i.height for i in ims); cols=2; rows=(len(ims)+1)//2
out=Image.new('RGB',(w*cols,h*rows),'white')
for n,i in enumerate(ims): out.paste(i,((n%cols)*w,(n//cols)*h))
out.save(out_name)
