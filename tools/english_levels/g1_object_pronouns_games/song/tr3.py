import subprocess,re
exec(open('try.py').read().split('src=')[0]); src=open('sing1.py').read()
A=[('emma',"[[1.1, 'D5'], [1.6, 'Bb4']]",'brian',"[[1.1, 'C5'], [1.5, 'A4']]"),('ava',"[[1.1, 'D5'], [1.6, 'Bb4']]",'andrew',"[[1.1, 'C5'], [1.6, 'A4']]"),('emma',"[[1.1, 'Bb4'], [1.6, 'D5']]",'brian',"[[1.1, 'A4'], [1.6, 'C5']]")]
for a in A:
    s=src
    for k,v,n in (('help_him',)+a[:2],('help_her',)+a[2:]): s=re.sub(r"\('%s', '\w+', (\d+), \[\[.*?\]\]\)"%k,lambda m:"('%s', '%s', %s, %s)"%(k,v,m[1],n),s)
    open('sing.py','w').write(s); print(a)
    for _ in range(3):
        for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
        print([rec('c_%s_%s.wav'%(q,k))[:24] for k in ('08_help_him','12_help_her') for q in ('V','mix')],flush=True)
    print(subprocess.run(['python3','pit.py'],capture_output=True,text=True).stdout.split('\n')[2:4])
