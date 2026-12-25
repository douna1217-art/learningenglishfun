import subprocess,re,sys
from collections import Counter
exec(open('try.py').read().split('src=')[0])
ALL=((0,'i'),(4,'you'),(8,'he'),(12,'she'),(16,'it'),(20,'we'),(24,'they'),(28,'all')); src=open('sing3.py').read()
def go(v,n,N,K,save=0):
    s,c=re.subn(r"\('all_dance', '\w+', 28, \[\[.*?\]\]\)",lambda m:"('all_dance', '%s', 28, %s)"%(v,n),src); assert c==1
    open('sing.py','w').write(s); R={k:Counter() for _,k in K}
    for _ in range(N):
        for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
        for b,k in K:
            for t in ('V','mix'):
                f='c_%s_%02d_%s_dance.wav'%(t,b,k); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f,'-ar','16000','-ac','1','t16.wav'])
                R[k][t+': '+rec('t16.wav')[:30]]+=1; R[k][t+': '+rec(f)[:30]]+=1
    print(v,n,{k:dict(c) for k,c in R.items()},flush=True)
if __name__=='__main__':
    for v,n in (('brian',"[[.8, 'E5'], [.9, 'D5'], [1.7, 'C5']]"),('andrew',"[[.8, 'E5'], [.9, 'D5'], [1.7, 'C5']]"),('ava',"[[.8, 'E5'], [.9, 'D5'], [1.7, 'C5']]"),('emma',"[[.8, 'E5'], [.9, 'D5'], [1.7, 'C5']]"),('andrew',"[[.8, 'G4'], [.9, 'B4'], [1.7, 'C5']]")): go(v,n,3,((28,'all'),))
