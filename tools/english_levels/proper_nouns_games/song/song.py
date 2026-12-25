import re
s=open('../newsing/sing2.py').read().split("\nM=dict(")[0]
s=re.sub(r"src=open.*\nexec\(src\)","exec(open('sing.py').read())",s); assert 'sing.py' in s; exec(s)
# the girl, then the boy, then the woman; at the end the girl and the boy answer each other; always one voice
import os; BZ=float(os.environ.get('BZ','5')); BOY=os.environ.get('BOY','brian')
OCT.update(roger=-24,chris=-24); LIM.update(roger=(60,320),chris=(60,320))
team=lambda b:['ana'] if b<16 else [BOY] if b<32 else ['ava'] if b<40 else ['ana'] if b<41.5 else [BOY] if b<43 else ['ana']
# the soft h of hooray must not be cut away
def _hoo(v):
    x,_=sf.read('%s_hooray.wav'%v); x=x.astype(float); e=np.convolve(np.abs(x),np.ones(240)/240,'same'); k=np.where(e>e.max()*.006)[0]; x=np.pad(x[max(0,k[0]-240):k[-1]+480],(240,480)); s=parselmouth.Sound(x,SR); p=s.to_pitch(time_step=.005,pitch_floor=LIM[v][0],pitch_ceiling=LIM[v][1]); on=p.xs()[p.selected_array['frequency']>0]; WC[v,'hooray']=(s,on[0]-.004,on[-1]+.004); print('h',round(on[0]-.004,3),'s')
_hoo('ana')
_n=note
def note(v,w,notes): # the first consonant of a word is as strong as its vowel needs
    y,a=_n(v,w,notes); k=int(a*SR); q=int(.012*SR); g=np.ones(len(y)); z=BZ if w=='ben' else 5 if w=='hooray' else 1.3 if w in('any','one','a','m') else 2; g[:max(0,k-q)]=z; g[max(0,k-q):k+q]=np.linspace(z,1,k+q-max(0,k-q)); return y*g,a
v,chk=lead(team)
v=air(v); m=1.7*band(''); L=min(len(v),len(m),int(tim(INTRO+TOTAL)*SR)); v=v[:L]; m=m[:L]; e=np.convolve(np.abs(v),np.ones(2400)/2400,'same'); y=v*1.9+m*.34*(1-.3*np.clip(e/.08,0,1)); f=int(.5*SR); y[-f:]*=np.linspace(1,0,f); y*=.92/np.abs(y).max(); sf.write("V.wav",v*1.9,SR); sf.write("M.wav",m*.34,SR); sf.write("song_plain.wav",y,SR); subprocess.run(['ffmpeg','-loglevel','error','-y','-i','song_plain.wav','-b:a','112k','song_plain.mp3'],check=True)
bad=0
for vv,w,b,notes,nl in chk:
    x=INTRO+b
    for nt,d in notes:
        q=v[int(tim(x+d*.2)*SR):int(tim(x+d*.8)*SR)]; f0=parselmouth.Sound(np.pad(q,600),SR).to_pitch(pitch_floor=LIM[vv][0],pitch_ceiling=LIM[vv][1]).selected_array['frequency']; f0=f0[f0>0]; c=1200*np.log2(np.median(f0)/hz(N[nt]+OCT[vv])) if len(f0) else 9999
        if abs(c)>50: bad+=1; print('off',w,nt,round(c))
        x+=d
def db(z): return round(20*np.log10(np.sqrt(np.mean(z**2))),1)
print(round(L/SR,1),'s off',bad,'voice',db(v[v!=0]*1.9),'band',db(m*.34))
