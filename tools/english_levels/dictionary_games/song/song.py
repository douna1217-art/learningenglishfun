import re
s=open('../newsing/sing2.py').read().split("\nM=dict(")[0]
s=re.sub(r"src=open.*\nexec\(src\)","exec(open('sing.py').read())",s); assert 'sing.py' in s; exec(s)
team=lambda b:['ana'] if b<8 or 24<=b<32 else ['brian'] if b<16 or b>=35 else ['ava'] if b<24 else ['ana']
v,chk=lead(team)
def achoo(n,f): # a sneeze that belongs to the tune: ah- climbs, -choo falls
    x,_=sf.read(n+'_achoo.wav'); e=np.convolve(np.abs(x),np.ones(240)/240,'same'); k=np.where(e>e.max()*.04)[0]; x=x[k[0]:k[-1]]; sn=parselmouth.Sound(x,SR); l=tim(1.35)
    m=call(sn,'To Manipulation',.005,75,600); pt=call('Create PitchTier','p',0,sn.xmax); [call(pt,'Add point',sn.xmax*q,f*z) for q,z in ((0,.85),(.4,1.2),(.55,1.35),(1,.8))]; dt=call('Create DurationTier','d',0,sn.xmax); call(dt,'Add point',0,l/sn.xmax); call([m,pt],'Replace pitch tier'); call([m,dt],'Replace duration tier'); y=call(m,'Get resynthesis (overlap-add)').values[0]; return y*.17/np.sqrt(np.mean(y**2))
for b,(n,f) in zip(ACH,(('ana',300),('brian',150),('ava',230),('ana',300),('brian',165))): y=achoo(n,f); p=int(tim(INTRO+b)*SR); v[p:p+len(y)]+=y
v=air(v); m=band(''); L=min(len(v),len(m),int(tim(INTRO+TOTAL)*SR)); v=v[:L]; m=m[:L]; e=np.convolve(np.abs(v),np.ones(2400)/2400,'same'); y=v*1.9+m*.34*(1-.3*np.clip(e/.08,0,1)); f=int(.5*SR); y[-f:]*=np.linspace(1,0,f); y*=.92/np.abs(y).max(); sf.write("V.wav",v*1.9,SR); sf.write("M.wav",m*.34,SR); sf.write("song_plain.wav",y,SR); subprocess.run(['ffmpeg','-loglevel','error','-y','-i','song_plain.wav','-b:a','112k','song_plain.mp3'],check=True)
bad=0
for vv,w,b,notes,nl in chk:
    x=INTRO+b
    for nt,d in notes:
        q=v[int(tim(x+d*.2)*SR):int(tim(x+d*.8)*SR)]; f0=parselmouth.Sound(np.pad(q,600),SR).to_pitch(pitch_floor=LIM[vv][0],pitch_ceiling=LIM[vv][1]).selected_array['frequency']; f0=f0[f0>0]; c=1200*np.log2(np.median(f0)/hz(N[nt]+OCT[vv])) if len(f0) else 9999
        if abs(c)>50: bad+=1; print('off',w,nt,round(c))
        x+=d
def db(z): return round(20*np.log10(np.sqrt(np.mean(z**2))),1)
print(round(L/SR,1),'s off',bad,'voice',db(v[v!=0]*1.9),'band',db(m*.34))
