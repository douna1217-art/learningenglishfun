import re
s=open('../newsing/sing2.py').read().split("\nM=dict(")[0]
s=re.sub(r"src=open.*\nexec\(src\)","exec(open('sing.py').read())",s); assert 'sing.py' in s; exec(s)
team=lambda b:['ana']
_n=note
def note(v,w,notes): # the first consonant of a word is as strong as its vowel needs
    y,a=_n(v,w,notes); k=int(a*SR); q=int(.012*SR); g=np.ones(len(y)); z=1.3 if w=='cow' else 2.4; g[:max(0,k-q)]=z; g[max(0,k-q):k+q]=np.linspace(z,1,k+q-max(0,k-q)); return y*g,a
v,chk=lead(team)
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
