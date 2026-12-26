import json,os,subprocess
exec(open('try.py').read().split('src=')[0]); exec(open('sing.py').read().split('def band')[0])
J=json.load(open('lines.json'))
NN=[['C5','G4','C5','G4'],['D5','C5','D5','C5'],['G4','G4','C5','C5'],['C5','C5','C5','C5'],['A4','G4','B4','C5']]
C=[(v,k,n,d) for v in ('ava','brian','emma','andrew','ana') for k in ('ed','ed2','ed4','ed5') if len(J[v+'_'+k])==4 for n in range(5) for d in ((.9,.9,.9,.9),(.7,1.1,.7,1.1))]
print(len(C))
# eight tries in one run: they stand on the eight lines of the song
for i in range(0,len(C),8):
    G=C[i:i+8]; L=[[k,v,4*j,[[d[q],NN[n][q]] for q in range(4)]] for j,(v,k,n,d) in enumerate(G)]
    os.environ['LNX']=json.dumps(L)
    for f in ('song.py','clear_mix.py','chk.py'):
        r=subprocess.run(['python3',f],capture_output=True,text=True)
        if r.returncode: print('ERR',r.stderr[-200:]); break
    else:
        for (v,k,n,d),l in zip(G,L): print(v,k,n,d[0],'|',rec('c_V_%02d_%s.wav'%(l[2],k)),'|',rec('c_mix_%02d_%s.wav'%(l[2],k)),flush=True)
