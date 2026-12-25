# A song voice that keeps the real sound of the speaker (PSOLA instead of a vocoder): sung close to the speaker's own height, one singer at a time, voice in front of the band.
import numpy as np, soundfile as sf, parselmouth, subprocess, sys
from parselmouth.praat import call
src=open('../hhs/sing.py').read().split("\nfor k, verb in dict(plain")[0]
exec(src)
OCT=dict(ana=-12,maisie=-12,ava=-12,andrew=-24,brian=-24); LIM=dict(ana=(170,600),maisie=(110,500),ava=(110,500),andrew=(60,300),brian=(70,350))
WC={}
def word(v,w):
    if (v,w) in WC: return WC[v,w]
    x,_=sf.read('%s_%s.wav'%(v,w)); x=x.astype(float); e=np.convolve(np.abs(x),np.ones(240)/240,'same'); k=np.where(e>e.max()*.04)[0]; x=x[max(0,k[0]-240):k[-1]+480]
    x=np.pad(x,(240,480)); s=parselmouth.Sound(x,SR); p=s.to_pitch(time_step=.005,pitch_floor=LIM[v][0],pitch_ceiling=LIM[v][1]); f=p.selected_array['frequency']; t=p.xs(); on=t[f>0]
    WC[v,w]=(s,on[0]-.004,on[-1]+.004); return WC[v,w]
def note(v,w,notes):
    s,a,z=word(v,w); T=s.xmax; n=len(notes); c=np.linspace(a,z,n+1); m=call(s,'To Manipulation',.005,*LIM[v]); pt=call('Create PitchTier','p',0,T); dt=call('Create DurationTier','d',0,T); r=[]
    for i,(nt,d) in enumerate(notes):
        want=d*BEAT*(.9 if i==n-1 else 1); k=min(2.6,max(.45,want/(c[i+1]-c[i]))); r.append(k); call(dt,'Add point',c[i]+1e-4,k); call(dt,'Add point',c[i+1]-1e-4,k); g=hz(N[nt]+OCT[v]); o=0
        for tt in np.arange(c[i]+(0 if i==0 else .03/k),c[i+1],.006):
            o=(tt-c[i])*k; call(pt,'Add point',tt,g*(1+.007*np.sin(2*np.pi*5.2*o)*min(1,max(0,(o-.25)/.2))))
    call(dt,'Add point',max(0,a-1e-3),1); call(dt,'Add point',min(T,z+1e-3),1); call([m,pt],'Replace pitch tier'); call([m,dt],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0]; k=int(.008*SR); y[:k]*=np.linspace(0,1,k); y[-k:]*=np.linspace(1,0,k); q=y[int(a*SR):int((a+sum((c[i+1]-c[i])*r[i] for i in range(n)))*SR)]; return y*.16/(np.sqrt(np.mean(q**2))+1e-9),a
def lead(who):
    out=np.zeros(int(tim(INTRO+TOTAL)*SR)+SR); chk=[]
    for w,b,notes in tune():
        L=who(b)
        for v in L:
            y,a=note(v,w,notes); p=int((tim(INTRO+b)-a)*SR); out[p:p+len(y)]+=y*(1 if len(L)==1 else .62)
        chk.append((L[0],w,b,notes,len(L)))
    return out,chk
def air(y): # a little brightness so the words are clear, and a small room
    f=np.fft.rfft(y); h=np.fft.rfftfreq(len(y),1/SR); y=np.fft.irfft(f*(1/(1+(90/np.maximum(h,1))**4))*(1+.45*np.clip((h-1800)/2000,0,1)),len(y)); r=y.copy()
    for d,g in ((.031,.10),(.053,.08),(.079,.05)): k=int(d*SR); r[k:]+=y[:-k]*g
    return r
def make(name,who):
    v,chk=lead(who); v=air(v); m=band(''); L=min(len(v),len(m),int(tim(INTRO+TOTAL)*SR)); v=v[:L]; m=m[:L]; e=np.convolve(np.abs(v),np.ones(2400)/2400,'same'); duck=1-.3*np.clip(e/.08,0,1); y=v*1.9+m*.34*duck
    f=int(.5*SR); y[-f:]*=np.linspace(1,0,f); y*=.92/np.abs(y).max(); sf.write(name+'.wav',y,SR); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',name+'.wav','-b:a','96k',name+'.mp3'],check=True)
    bad=0
    for vv,w,b,notes,nl in chk:
        if nl>1: continue
        x=INTRO+b
        for nt,d in notes:
            q=v[int(tim(x+d*.2)*SR):int(tim(x+d*.8)*SR)]; f0=parselmouth.Sound(np.pad(q,600),SR).to_pitch(pitch_floor=LIM[vv][0],pitch_ceiling=LIM[vv][1]).selected_array['frequency']; f0=f0[f0>0]; c=1200*np.log2(np.median(f0)/hz(N[nt]+OCT[vv])) if len(f0) else 9999
            if abs(c)>50: bad+=1; print('  off',vv,w,nt,round(c))
            x+=d
    print(name,round(L/SR,1),'s, notes off:',bad)
M=dict(child=lambda b:['ana'],man=lambda b:['andrew'],woman=lambda b:['ava'],team=lambda b:['brian'] if b<8 or 16<=b<24 else ['ana'] if b<16 or b<32 else ['ava'] if b<33.5 else ['brian','ava','ana'] if b>=38 else ['ava'])
if __name__=='__main__': make(sys.argv[1],M[sys.argv[1]])
