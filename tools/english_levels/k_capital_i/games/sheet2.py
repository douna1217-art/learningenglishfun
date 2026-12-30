import sys,glob,os
from PIL import Image,ImageDraw
# sheet2.py DIR PREFIX OUT W H COLS SKIP
D,Pf,O,W,H,C=sys.argv[1],sys.argv[2],sys.argv[3],*map(int,sys.argv[4:7]); st=int(sys.argv[7]) if len(sys.argv)>7 else 1
F=sorted(glob.glob(f'{D}/{Pf}*.png'),key=os.path.getmtime)[::st]; R=(len(F)+C-1)//C; print(len(F))
box=(0,.1,.68,.93) if 'laptop' in Pf or 'wide' in Pf else (0,0.04,1,.62)
S=Image.new('RGB',(C*W,R*(H+12)),'white'); d=ImageDraw.Draw(S)
for i,f in enumerate(F):
    im=Image.open(f).convert('RGB'); w,h=im.size; im=im.crop((int(box[0]*w),int(box[1]*h),int(box[2]*w),int(box[3]*h))); im.thumbnail((W-3,H)); S.paste(im,((i%C)*W,(i//C)*(H+12)+12)); d.text(((i%C)*W+2,(i//C)*(H+12)),os.path.basename(f)[len(Pf):-4],fill='black')
S.save(O)
