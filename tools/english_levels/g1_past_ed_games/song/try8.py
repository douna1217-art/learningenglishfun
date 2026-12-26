import json,os,subprocess
exec(open('try.py').read().split('src=')[0]); exec(open('sing.py').read().split('def band')[0])
SS=[('stomp2',[[1,'C5'],[y,'B4'],[z,*n]]) for y,z,n in ((.6,1.0,['A4']),(.6,1.2,['G4']),(.6,.9,['G4']),(.7,1.0,['C5']),(.6,1.0,['B4','G4']),(.8,1.2,['C5']),(.5,1.1,['G4']))]+[('stomp',[[1,'C5'],[.6,'B4'],[1.1,'G4']])]
EE=[('brian','ed',a) for a in (['C5','G4']*2,['D5','C5']*2,['G4','G4','C5','C5'],['C5']*4)]+[('andrew','ed5',['C5']*4),('andrew','ed',['C5','G4']*2),('emma','ed5',['C5','G4']*2),('brian','ed2',['D5','C5']*2)]
for (sk,sp),(ev,ek,ea) in zip(SS,EE):
    L=[[k,v,b,P] for k,v,b,P in LN]; L[4]=[sk,'brian',16,sp]; L[6]=[ek,ev,24,[[.9,n] for n in ea]]; os.environ['LNX']=json.dumps(L)
    for f in ('song.py','clear_mix.py','chk.py'): r=subprocess.run(['python3',f],capture_output=True,text=True); assert r.returncode==0,r.stderr[-300:]
    for l in (L[4],L[6]): print(l,'|',rec('c_V_%02d_%s.wav'%(l[2],l[0])),'|',rec('c_mix_%02d_%s.wav'%(l[2],l[0])))
    print('   ',rec('song_plain.wav'),flush=True)
