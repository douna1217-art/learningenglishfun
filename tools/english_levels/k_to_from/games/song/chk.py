import soundfile as sf,numpy as np
exec(open('sing.py').read().split('def band')[0])
import os,json
LN=json.loads(os.environ['LNX']) if 'LNX' in os.environ else LN
for n,f in(('V','V.wav'),('mix','song_plain.wav')):
    x,_=sf.read(f)
    for k,v,b,P in LN:
        a=int((tim(INTRO+b)-.12)*SR); y=x[a:a+int((sum(p[0] for p in P)+.35)*BEAT*SR)+3000]; sf.write(f'c_{n}_{int(b*10):03d}_{k}.wav',np.concatenate([np.zeros(12000),y,np.zeros(16000)]),SR)
