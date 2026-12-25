# contact sheet of the stage only: cs.py folder out cols [size] [filter]
import sys,glob,os; from PIL import Image
d,o,c=sys.argv[1],sys.argv[2],int(sys.argv[3]); z=sys.argv[4] if len(sys.argv)>4 else 'laptop'; f=sys.argv[5] if len(sys.argv)>5 else ''
B={'laptop':(28,80,1366,640),'phone':(0,0,390,780),'tablet':(0,0,820,1000),'wide':(0,0,1920,1000)}[z]
F=[x for x in sorted(glob.glob(d+'/%s-*.png'%z),key=os.path.getmtime) if f in x]; I=[Image.open(x).convert('RGB').crop(B) for x in F]; w=1960//c; I=[i.resize((w,int(i.height*w/i.width))) for i in I]; h=I[0].height
S=Image.new('RGB',(c*w,-(-len(I)//c)*h),'white')
for k,i in enumerate(I): S.paste(i,(k%c*w,k//c*h))
S.save(o); print(len(F))
