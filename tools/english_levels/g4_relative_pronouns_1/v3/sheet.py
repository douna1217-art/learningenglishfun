import glob,sys
from PIL import Image
F=sorted(glob.glob('sheet/'+sys.argv[1]+'-*.png')); c=int(sys.argv[2]); per=int(sys.argv[3]); w=int(sys.argv[4])
for n in range(0,len(F),per):
    I=[Image.open(f).convert('RGB') for f in F[n:n+per]]; h=int(I[0].height*w/I[0].width); r=(len(I)+c-1)//c; S=Image.new('RGB',(c*w,r*h))
    for i,m in enumerate(I): S.paste(m.resize((w,h)),(i%c*w,i//c*h))
    S.save(f'sheet_{sys.argv[1]}_{n//per}.png'); print(n//per,[f.split('-')[-1][:-4] for f in F[n:n+per]])
