import subprocess,re
from collections import Counter
exec(open('try.py').read().split('src=')[0])
src=open('sing2.py').read()
def go(v,n,N,K):
    s,c=re.subn(r"\('it_dance', '\w+', 16, \[\[.*?\]\]\)",lambda m:"('it_dance', '%s', 16, %s)"%(v,n),src); assert c==1
    open('sing.py','w').write(s); R={k:Counter() for _,k in K}
    for _ in range(N):
        for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
        for b,k in K:
            R[k][rec('c_V_%02d_%s_dance.wav'%(b,k))[:22]]+=1; R[k][rec('c_mix_%02d_%s_dance.wav'%(b,k))[:22]]+=1
    print(v,n,{k:dict(c) for k,c in R.items()},flush=True)
if __name__=='__main__':
    for v,n in (('andrew',"[[1, 'G4'], [1.7, 'Bb4', 'G4']]"),('emma',"[[1, 'G4'], [1.7, 'Bb4', 'G4']]"),('andrew',"[[1, 'Bb4'], [1.7, 'G4']]"),('brian',"[[1, 'Bb4'], [1.7, 'G4']]")): go(v,n,5,((16,'it'),))
