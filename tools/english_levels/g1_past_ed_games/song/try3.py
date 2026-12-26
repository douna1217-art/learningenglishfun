import subprocess,re
exec(open('try.py').read().split('src=')[0])
src=open('sing.py').read()
def sub(s,k,v,n): return re.sub(r"\('%s', '\w+', (\d+), .*\]\]\)"%k,lambda m:"('%s', '%s', %s, %s)"%(k,v,m[1],n),s)
src=sub(src,'every','ana',"[[1.8, 'G4', 'B4', 'D5'], [1.5, 'A4', 'C5', 'E5']]")
H=["[[0.8, 'G4'], [0.8, 'B4'], [0.9, 'D5']]","[[1, 'D5'], [1, 'B4'], [1, 'G4']]","[[0.7, 'D5'], [0.7, 'D5'], [0.8, 'G4']]","[[1, 'A4'], [1, 'B4'], [1, 'G4']]"]
best=None
for v in ('ana','ava','emma','brian','andrew'):
  for h in H:
    s=sub(src,'hop',v,h); open('sing.py','w').write(s)
    for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
    a,c,e=rec('c_V_28_hop.wav'),rec('c_mix_28_hop.wav'),rec('c_mix_24_every.wav'); print(v,h,a,'|',c,'|',e,flush=True)
    if a==c=='hop hop hop' and not best: best=s
open('sing.py','w').write(best or src); print('BEST',bool(best))
