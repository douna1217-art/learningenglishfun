import json,os,subprocess
exec(open('try.py').read().split('src=')[0]); exec(open('sing.py').read().split('def band')[0])
B={k:P for k,v,b,P in LN}; S5=['ava','brian','ana','emma','andrew']
SH=[('stomp',[[.9,'G4'],[.8,'A4'],[1.6,'C5']]),('stomp',[[.8,'C5'],[.8,'C5'],[1.0,'G4']]),('stomp2',[[1,'C5'],[.8,'B4'],[1.2,'C5']])]
ED=[('ed2',[[.9,'G4'],[.9,'C5'],[.9,'G4'],[1.1,'C5']]),('ed3',[[.8,'A4'],[1,'C5'],[.8,'A4'],[1,'C5']]),('ed',[[.6,'G4'],[1,'G4'],[.6,'C5'],[1,'C5']])]
for i in range(15):
    v=S5[i%5]; q=i//5; L=[]
    for k,_,b,P in LN:
        if k=='stomp': kk,PP=SH[q]
        elif k=='ed': kk,PP=ED[q]
        elif q==0: kk,PP=k,P
        elif k in('painted','played','helped'): kk,PP=k,[[1.5,'G4','A4','G4'],[.9,'C5','A4']]+([[1.0,'C5']] if k!='helped' else [[.8,'B4'],[.6,'C5']]) if q==1 else [[1.3,'C5','A4','G4'],[.8,'A4','G4']]+([[1.2,'G4','C5']] if k!='helped' else [[.8,'A4'],[.7,'G4']])
        else: kk,PP=k,[[p[0]*(.85 if q==1 else .7)]+p[1:] for p in P]
        n=len(J[v+'_'+kk]) if 0 else None
        L.append([kk,v,b,PP])
    os.environ['LNX']=json.dumps(L)
    for f in ('song.py','clear_mix.py','chk.py'):
        r=subprocess.run(['python3',f],capture_output=True,text=True)
        if r.returncode: print('ERR',v,q,r.stderr[-200:]); break
    else:
        for k,v,b,P in L: print(v,q,'%-8s| %-26s| %s'%(k,rec('c_V_%02d_%s.wav'%(b,k)),rec('c_mix_%02d_%s.wav'%(b,k))),flush=True)
