import json,re,subprocess,os
W=json.load(open('wb.json')); n=0
for l in open('lines.txt'):
    k,_,t=l.strip().split('|',2)
    if W.get('_c_'+k)==t: continue
    e=subprocess.run(['ffmpeg','-i',k+'.mp3','-af','silencedetect=n=-45dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',k+'.mp3']))
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',e)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
    W['_c_'+k]=t
    if not st or (len(en)==len(st) and en[-1]<d-.12): continue
    c=st[-1]+.2
    if c<d-.15 and c>W[k][-1][1]/1000: subprocess.run(['ffmpeg','-v','error','-y','-i',k+'.mp3','-t',str(c),'-ar','24000','-ac','1','-b:a','48k',k+'.p.mp3'],check=True); os.replace(k+'.p.mp3',k+'.mp3'); n+=1
json.dump(W,open('wb.json','w')); print('trimmed',n)
