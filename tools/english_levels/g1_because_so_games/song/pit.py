import parselmouth,numpy as np,soundfile as sf
exec(open('sing.py').read().split('def band')[0])
OCT=dict(ana=-9,ava=-9,brian=-21,andrew=-21,emma=-9); LIM=dict(ana=(170,600),ava=(110,500),brian=(70,350),andrew=(60,300),emma=(110,500))
v,_=sf.read('V.wav')
for k,s,b,P in LN:
    a=int(tim(INTRO+b-.3)*SR); e=int(tim(INTRO+b+8)*SR); p=parselmouth.Sound(v[a:e],SR).to_pitch(.005,*LIM[s]); T=p.xs()+a/SR; F=p.selected_array['frequency']; t=tim(INTRO+b); o=[]
    for w in P:
        d=w[0]*BEAT/len(w[1:])
        for n in w[1:]:
            q=(T>t+d*.2)&(T<t+d*.9)&(F>0); o.append('%s:%s'%(n,round(1200*np.log2(np.median(F[q])/hz(N[n]+OCT[s]))) if q.sum()>1 else 'unvoiced')); t+=d
    print(k,s,o)
