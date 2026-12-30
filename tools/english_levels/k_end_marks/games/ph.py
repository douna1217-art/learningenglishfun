import glob,os,sys
from PIL import Image,ImageDraw
d,p,o,c=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]) if len(sys.argv)>4 else 5
F=sorted(sum([glob.glob(d+'/'+q) for q in p.split(',')],[])); w,h=390,215; S=Image.new('RGB',(c*(w+4),((len(F)+c-1)//c)*(h+14)),'white'); D=ImageDraw.Draw(S)
for k,f in enumerate(F):
    im=Image.open(f).convert('RGB'); s=im.width/390; im=im.crop((0,int(108*s),im.width,int(323*s))).resize((w,h)); S.paste(im,(k%c*(w+4),k//c*(h+14)+13)); D.text((k%c*(w+4),k//c*(h+14)),os.path.basename(f)[:-4],fill='red')
S.save(o); print(len(F))
