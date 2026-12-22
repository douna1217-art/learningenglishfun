set -e
cd /tmp/claude-0/s/080531626677/scratchpad/cj; python3 mkpics.py >/dev/null
for L in ${1:-1 2}; do mkdir -p ../cj$L; [ -f ../cj$L/wb.json ] || cp wb.json *.mp3 ../cj$L/
python3 build.py $L scan >/dev/null; node scan.js $L; (cd ../cj$L; python3 ../cj/genwb.py; python3 ../cj/pause.py >/dev/null); python3 build.py $L
python3 - $L <<'P'
import subprocess,sys,json
D='../cj'+sys.argv[1]+'/'; s=open(D+'bridge.html').read();i=s.rindex('<script>')+8;open(D+'chk.js','w').write(s[i:s.rindex('</script>')])
W=json.load(open(D+'wb.json')); t=0; import re
for l in open(D+'lines.txt'):
    k,_,x=l.strip().split('|',2); n=len(re.findall(r"[A-Za-z']+",x))
    if n!=len(W[k]): print('words?',k,n,len(W[k]))
    if k.endswith('no') or k=='c1p': continue
    t+=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',D+k+'.mp3']))+.9
    if re.match(r'^[a-k]\w*\d$|.*m$|.z$',k): t+=1.6
print('min about',round(t/60,1))
P
node --check ../cj$L/chk.js; done
