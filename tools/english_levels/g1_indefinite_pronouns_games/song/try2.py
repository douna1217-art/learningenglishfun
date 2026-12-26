import subprocess,re
exec(open('try.py').read().split('src=')[0])
src=open('sing.py').read(); open('sing_keep.py','w').write(src)
def sub(s,k,v,n): return re.sub(r"\('%s', '\w+', (\d+), \[\[.*?\]\]\)"%k,lambda m:"('%s', '%s', %s, %s)"%(k,v,m[1],n),s)
L=["[[1.2, '%s'], [1.4, '%s']]","[[.9, '%s'], [1.3, '%s']]"]
Q=dict(his=[('B4','D5'),('G4','B4'),('D5','B4')],her=[('D5','A4'),('A4','Fs4'),('A4','D5')],its=[('B4','G4'),('G4','C5'),('C5','G4'),('G4','B4')])
seen={}
for v in ('ana','ava','emma','brian','andrew'):
  for j in range(4):
    for l in L:
      s=src
      for k in Q: s=sub(s,k,v,l%Q[k][j%len(Q[k])])
      open('sing.py','w').write(s)
      for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
      for b,k in ((8,'his'),(12,'her'),(16,'its')):
        a,c=rec('c_V_%02d_%s.wav'%(b,k)),rec('c_mix_%02d_%s.wav'%(b,k))
        if a==c==k+' shoe': print('GOOD',k,v,l%Q[k][j%len(Q[k])],flush=True)
        elif k in a+c: print('  ',k,v,l%Q[k][j%len(Q[k])],a,'|',c,flush=True)
open('sing.py','w').write(src)
