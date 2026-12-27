import subprocess
exec(open('try.py').read().split('src=')[0])
exec(open('sing.py').read().split('def band')[0])
import sys,os,json
LN=json.loads(os.environ["LNX"]) if "LNX" in os.environ else LN
for n in range(int(sys.argv[1]) if len(sys.argv)>1 else 1):
    for f in ('song.py','clear_mix.py','chk.py'): r=subprocess.run(['python3',f],capture_output=True,text=True); assert r.returncode==0,r.stderr[-800:]; f=='song.py' and print(r.stdout[-300:])
    for k,v,b,P in LN: print('%-10s %-7s| %-28s| %s'%(k,v,rec('c_V_%03d_%s.wav'%(int(b*10),k)),rec('c_mix_%03d_%s.wav'%(int(b*10),k))))
