python3 mklines.py && python3 genwb.py && python3 pause.py && python3 build.py && python3 - <<'P'
import subprocess
s=open('bridge.html').read();i=s.rindex('<script>')+8;open('chk.js','w').write(s[i:s.rindex('</script>')])
t=0
for l in open('lines.txt'):
    k=l.split('|')[0]
    if k.endswith('no') or k=='c1p': continue
    t+=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',k+'.mp3']))+.9
print('min',t/60)
P
node --check chk.js
