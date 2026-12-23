cd /tmp/claude-0/s/080531626677/scratchpad/tsl; export NODE_PATH=$(npm root -g)
python3 build.py scan && node scan.js && (cd voice; python3 ../genwb.py; python3 ../pause.py) && python3 build.py
python3 - <<'P'
import subprocess,json,re
s=open('lesson.html').read();i=s.rindex('<script>')+8;open('chk.js','w').write(s[i:s.rindex('</script>')])
W=json.load(open('wbm.json')); t=0
for l in open('voice/lines.txt'):
    k,_,x=l.strip().split('|',2); x=re.sub(r'\b((zero|one|two|three|four|five|six|seven|eight|nine)\b ?){5}','zip ',x); n=len(re.findall(r"[A-Za-z0-9']+",x))
    if n!=len(W[k]): print('words?',k,n,len(W[k]),x)
    if re.search('no[0-9]?$',k) or re.match('n[A-Z]|x[a-zA-Z]+$',k): continue
    t+=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','voice/'+k+'.mp3']))+.9
    if 'q' in k and not k.endswith('ok'): t+=3
    if re.search(r'ok$',k): t+=2.8
print('min about',round(t/60,1))
P
node --check chk.js
