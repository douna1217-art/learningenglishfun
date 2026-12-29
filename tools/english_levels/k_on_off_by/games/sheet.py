import glob,os,sys
from PIL import Image,ImageDraw
d,c,w,per=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
F=sorted({f for q in sys.argv[6:] for f in glob.glob(d+'/'+q)},key=os.path.getmtime); h=int(w*480/868)
I=[Image.open(f).convert('RGB').crop((22,120,890,600)).resize((w,h)) for f in F]
for p in range(0,len(I),per):
    J=I[p:p+per]; S=Image.new('RGB',(w*c,(h+13)*((len(J)+c-1)//c)),'white'); D=ImageDraw.Draw(S)
    for k,i in enumerate(J): S.paste(i,(k%c*w,k//c*(h+13)+13)); D.text((k%c*w+4,k//c*(h+13)+1),os.path.basename(F[p+k])[7:-4],fill='red')
    S.save(sys.argv[5]+'%d.png'%(p//per))
print(len(F))
