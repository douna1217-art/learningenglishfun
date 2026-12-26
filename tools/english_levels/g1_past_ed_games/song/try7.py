import json,os,subprocess
exec(open('try.py').read().split('src=')[0]); exec(open('sing.py').read().split('def band')[0])
J=json.load(open('lines.json'))
import sys
W=sys.argv[1]
if W=='played': K=['played']; VV=['andrew','brian','emma']; PP=[[[1.4,'E4','G4','G4'],[1,'A4','B4'],[z,*n]] for n in (['D5'],['C5'],['D5','C5'],['C5','D5']) for z in (.8,1.0,1.3)]+[[[1.3,'C5','A4','G4'],[.8,'A4','G4'],[z,*n]] for n in (['C5'],['G4','C5']) for z in (.9,1.2)]
if W=='stomp': K=['stomp','stomp2']; VV=['brian','andrew','emma','ava']; PP=[[[1,'C5'],[y,'B4'],[z,*n]] for y in (.6,.8) for n in (['C5'],['G4']) for z in (.8,1.0,1.2)]
if W=='hip': K=['hip']; VV=['ava','brian','emma']; PP=[[[z,a],[z,a],[z,a],[1.4,*n]] for z in (.55,.7,.85) for a in ('G4','A4') for n in (['B4','D5'],['G4','C5'])]
C=[(v,k,p) for v in VV for k in K for p in PP]
for i in range(0,len(C),8):
    G=C[i:i+8]; L=[[k,v,4*j,p] for j,(v,k,p) in enumerate(G)]
    os.environ['LNX']=json.dumps(L)
    for f in ('song.py','clear_mix.py','chk.py'):
        r=subprocess.run(['python3',f],capture_output=True,text=True)
        if r.returncode: print('ERR',r.stderr[-200:]); break
    else:
        for (v,k,p),l in zip(G,L): print(v,k,json.dumps(p),'|',rec('c_V_%02d_%s.wav'%(l[2],k)),'|',rec('c_mix_%02d_%s.wav'%(l[2],k)),flush=True)
