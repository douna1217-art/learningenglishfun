# the real pitch of every sung word (voiced frames only, looked for near the note)
import numpy as np,soundfile as sf,parselmouth
s=open('sing.py').read(); exec(s.split('def band')[0]); v,_=sf.read('V.wav'); OCT=dict(ana=-12,ava=-12,brian=-24,andrew=-24,emma=-12)
for k,w,b,P in LN:
    o=0; r=[]
    for p in P:
        d=p[0]/(len(p)-1)
        for nt in p[1:]:
            t=hz(N[nt]+OCT[w]); a=tim(INTRO+b+o); q=v[int(a*SR):int((a+d*BEAT)*SR)]; f=parselmouth.Sound(q,SR).to_pitch(time_step=.005,pitch_floor=max(60,t*.45),pitch_ceiling=t*1.7).selected_array['frequency']; g=f[f>0]; o+=d
            r.append((nt,len(g),round(1200*np.log2(np.median(g)/t)) if len(g) else None))
    print(k,w,r)
