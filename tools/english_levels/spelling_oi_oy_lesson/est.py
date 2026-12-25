import subprocess,re,sys
t=0;v=0;S={}
for l in open('voice/lines.txt'):
    k,s,x=l.strip().split('|',2)
    if re.search('no[0-9]?$|^x',k): continue
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','voice/'+k+'.mp3']))
    e=d+.9+(3 if 'q' in k and not k.endswith('ok') else 0)+(2.8 if k.endswith('ok') else 0); t+=e; v+=d; S[k[0]]=S.get(k[0],0)+e
    if len(sys.argv)>1: print(k,round(d,1),x)
print(round(t/60,1),round(v/60,1),{k:round(x) for k,x in S.items()})
