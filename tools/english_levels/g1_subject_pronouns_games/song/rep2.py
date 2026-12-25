import subprocess,hashlib
from collections import Counter
exec(open('try.py').read().split('src=')[0])
K=((0,'i'),(4,'you'),(8,'he'),(12,'she'),(16,'it'),(20,'we'),(24,'they'),(28,'all'))
base=open('clear_mix.py').read()
for g in ('1.05','.75','.55'):
    open('clear_mix.py','w').write(base.replace('a * 1.05','a * '+g))
    for n in range(2):
        for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
        print(g,hashlib.md5(open('V.wav','rb').read()).hexdigest()[:6],hashlib.md5(open('song_plain.wav','rb').read()).hexdigest()[:6],{k:dict(Counter(rec('c_mix_%02d_%s_dance.wav'%(b,k))[:22] for _ in range(4))) for b,k in K},flush=True)
open('clear_mix.py','w').write(base)
