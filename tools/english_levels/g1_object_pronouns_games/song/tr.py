import subprocess,re,sys
exec(open('try.py').read().split('src=')[0]); src=open('sing0.py').read()
C=[dict(see_you=('emma',"[[.8, 'C5'], [.8, 'D5'], [1.4, 'C5']]"),help_her=('andrew',"[[1.1, 'C5'], [1.5, 'F4']]"),catch_it=('ava',"[[1.1, 'Bb4'], [1.2, 'D5']]"),help_us=('ava',"[[1.1, 'A4'], [1.6, 'C5']]"),all_clap=('ana',"[[.8, 'C5'], [.8, 'E5'], [1.6, 'F5']]")),
 dict(see_you=('ana',"[[.8, 'C5'], [.8, 'D5'], [1.4, 'C5']]"),help_her=('brian',"[[1.1, 'C5'], [1.5, 'A4']]"),catch_it=('ana',"[[1.1, 'D5'], [1.2, 'F5']]"),help_us=('ana',"[[1.1, 'C5'], [1.6, 'A4']]"),all_clap=('emma',"[[.8, 'C5'], [.8, 'D5'], [1.6, 'F5']]")),
 dict(see_you=('ava',"[[.8, 'C5'], [.8, 'D5'], [1.4, 'A4']]"),help_her=('brian',"[[1.1, 'A4'], [1.5, 'C5']]"),catch_it=('emma',"[[1.1, 'D5'], [1.2, 'F5']]"),help_us=('emma',"[[1.1, 'C5'], [1.6, 'D5']]"),all_clap=('ava',"[[.8, 'C5'], [.9, 'D5'], [1.6, 'F5']]"))]
for c in C:
    s=src
    for k,(v,n) in c.items(): s,z=re.subn(r"\('%s', '\w+', (\d+), \[\[.*?\]\]\)"%k,lambda m:"('%s', '%s', %s, %s)"%(k,v,m[1],n),s); assert z==1
    open('sing.py','w').write(s)
    for f in ('song.py','clear_mix.py','chk.py'):
        r=subprocess.run(['python3',f],check=True,capture_output=True,text=True)
        if f=='song.py': print([l for l in r.stdout.split('\n') if 'off' in l])
    exec(s.split('def band')[0]); print('\n'.join('%-10s %-7s| %-16s| %s'%(k,v,rec('c_V_%02d_%s.wav'%(b,k)),rec('c_mix_%02d_%s.wav'%(b,k))) for k,v,b,P in LN if k in c),flush=True)
