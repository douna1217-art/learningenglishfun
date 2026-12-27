# Every line is one breath of the speaker; each word is stretched to its beats and gets its note (PSOLA). One singer at a time.
import numpy as np, soundfile as sf, parselmouth, json, os
from parselmouth.praat import call
exec(open('sing.py').read())
J=json.load(open('lines.json')); LN=json.loads(os.environ['LNX']) if 'LNX' in os.environ else LN; OCT=dict(ana=-10,ava=-10,brian=-22,andrew=-22,emma=-10); LIM=dict(ana=(170,600),ava=(110,500),brian=(70,350),andrew=(60,300),emma=(110,500))
MD=float(os.environ.get('MD','.1')); ML=float(os.environ.get('ML','1'))
def hp(y,c): f=np.fft.rfft(y); h=np.fft.rfftfreq(len(y),1/SR); return np.fft.irfft(f/(1+(c/np.maximum(h,1))**6),len(y))
def rms(y,k): return np.sqrt(np.convolve(y**2,np.ones(k)/k,'same'))
def line(k,v,P):
    f=v+'_'+k; x,_=sf.read(f+'.wav'); x=np.pad(x.astype(float),(480,1200)); W=[[w[0],w[1]+.18,w[2]] for w in J[f]]; assert len(W)==len(P),(f,W)
    # level: voiced parts equally loud, s and other hissing sounds lifted
    e=rms(x,960); x=x/np.maximum(e,e.max()*.16)*.16; h=hp(x,3200); eh=rms(h,480); x=x+h*np.clip((eh/(rms(x,480)+1e-6)-.35)/.3,0,1)*1.1
    if k[:2]=='mo' and ML<1: # the hum of the m must not be as loud as the o
        q=int((W[0][1]-.03)*SR); d=int(MD*SR); x[:q]=0; x[q:q+d]*=np.linspace(ML,1,d)**1.5
    s=parselmouth.Sound(x,SR); T=s.xmax; st=[w[1]+.02 for w in W]+[W[-1][1]+W[-1][2]+.02]; m=call(s,'To Manipulation',.005,*LIM[v]); pt=call('Create PitchTier','p',0,T); dt=call('Create DurationTier','d',0,T); o=0; N2=[]; r0=None
    for i,p in enumerate(P):
        a,b=st[i],st[i+1]; r=min(2.1,max(.6,p[0]*BEAT/(b-a))); r0=r0 or r; call(dt,'Add point',a+1e-4,r); call(dt,'Add point',b-1e-4,r); n=p[1:]; c=np.linspace(a,b,len(n)+1)
        for q,nt in enumerate(n):
            g=hz(N[nt]+OCT[v]); 
            for tt in np.arange(c[q]+.02,c[q+1],.008): call(pt,'Add point',tt,g*(1+.006*np.sin(2*np.pi*5.2*(tt-c[q])*r)*min(1,max(0,(tt-c[q])*r-.2)/.2)))
            N2.append((o+(c[q]-a)*r,(c[q+1]-c[q])*r,nt))
        o+=(b-a)*r
    call(dt,'Add point',st[0]-1e-3,1); call(dt,'Add point',st[-1]+1e-3,1); call([m,pt],'Replace pitch tier'); call([m,dt],'Replace duration tier'); y=call(m,'Get resynthesis (overlap-add)').values[0]; q=int(.01*SR); y[:q]*=np.linspace(0,1,q); y[-q:]*=np.linspace(1,0,q); return y,st[0],N2,o
def air(y):
    f=np.fft.rfft(y); h=np.fft.rfftfreq(len(y),1/SR); y=np.fft.irfft(f*(1/(1+(90/np.maximum(h,1))**4))*(1+.45*np.clip((h-1800)/2000,0,1)),len(y)); r=y.copy()
    for d,g in ((.031,.08),(.053,.06)): k=int(d*SR); r[k:]+=y[:-k]*g
    return r
out=np.zeros(int(tim(INTRO+TOTAL)*SR)+3*SR); chk=[]
for k,v,b,P in LN:
    y,a,n2,o=line(k,v,P); p=int((tim(INTRO+b)-a)*SR); out[p:p+len(y)]+=y*GN.get(k,1); chk+=[(v,k,tim(INTRO+b)+t,d,nt) for t,d,nt in n2]; print(k,v,round(o/BEAT,2),'beats')
import subprocess
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','../ono/t_Shhh.mp3','-ar',str(SR),'-ac','1','sh.wav'],check=True); z,_=sf.read('sh.wav'); q=np.where(np.abs(z)>.02*np.abs(z).max())[0]; z=z[q[0]:q[-1]]; k=int(.68*SR); a=len(z)//2-k//2; z=z[a:a+k]*np.minimum(1,np.minimum(np.arange(k)/SR/.05,np.arange(k)[::-1]/SR/.14)); print('Sh',round(len(z)/SR,2)); z=z/np.sqrt((z**2).mean())*.05; p=int(tim(INTRO+24)*SR); out[p:p+len(z)]+=z
v=air(out); m=1.5*band(''); L=int(tim(INTRO+TOTAL)*SR); v=v[:L]; m=m[:L]; sf.write('V.wav',v*1.9,SR); sf.write('M.wav',m*.46,SR); bad=0
for vv,k,t,d,nt in chk:
    q=v[int((t+d*.25)*SR):int((t+d*.75)*SR)]; f0=parselmouth.Sound(np.pad(q,900),SR).to_pitch(pitch_floor=LIM[vv][0],pitch_ceiling=LIM[vv][1]).selected_array['frequency']; f0=f0[f0>0]; c=1200*np.log2(np.median(f0)/hz(N[nt]+OCT[vv])) if len(f0) else 9999
    if abs(c)>60: bad+=1; print('off',vv,k,nt,round(c))
db=lambda z:round(20*np.log10(np.sqrt(np.mean(z**2))),1); print(round(L/SR,1),'s off',bad,'voice',db(v[np.abs(v)>1e-3]*1.9),'band',db(m*.46))
