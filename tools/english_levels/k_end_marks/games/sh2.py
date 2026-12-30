import glob,os,sys
from PIL import Image,ImageDraw
d,p,o=sys.argv[1:4];F=sorted(glob.glob(d+'/'+p));c=6;w=320;h=162;x0=0
I=[Image.open(f).convert('RGB').resize((w,h)) for f in F]
S=Image.new('RGB',(c*(w+4),((len(I)+c-1)//c)*(h+14)),'white');D=ImageDraw.Draw(S)
for k,i in enumerate(I):S.paste(i,(k%c*(w+4),k//c*(h+14)+13));D.text((k%c*(w+4),k//c*(h+14)),os.path.basename(F[k])[:-4],fill='red')
S.save(o);print(len(F))
