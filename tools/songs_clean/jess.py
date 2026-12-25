import re
t=open('sing2.py').read().split("\nM=dict(")[0].replace("exec(src)","exec(src.replace('SR = 24000','SR = 44100'))"); exec(t)
x,_=sf.read('j1.wav')
WT=[('short',.16,.40),('vowel',.48,.96),('d',1.12,1.36),('g',1.44,1.68),('e',1.76,2.2),('badge',2.4,2.72),('and',2.8,2.96),('bridge',3.04,3.36),('fudge',3.68,4),('for',4.08,4.24),('me',4.32,4.84),('long',5.12,5.28),('cage',7.12,7.44),('page',7.84,8),('stage',8.32,8.76),('thats',8.8,9.12),('three',9.32,9.92),('stop',10,10.24),('the',10.32,10.4),('magic',10.48,11.04),('silent',11.12,11.52)]
def cut(a,b):
    y=x[int(a*SR):int(b*SR)].copy(); k=int(.006*SR); y[:k]*=np.linspace(0,1,k); y[-k*3:]*=np.linspace(1,0,k*3); return y
def out(name,v,sw):
    n=int(tim(INTRO+TOTAL)*SR); m=band('')[:n]; v=v[:n]; e=np.convolve(np.abs(v),np.ones(4410)/4410,'same'); y=v*sw+m*.3*(1-.4*np.clip(e/.05,0,1)); f=int(.5*SR); y[-f:]*=np.linspace(1,0,f); y*=.92/np.abs(y).max(); sf.write(name+'.wav',y,SR); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',name+'.wav','-b:a','128k',name+'.mp3'],check=True)
# E: the recording itself, whole phrases, no pitch or time change
v=np.zeros(int(tim(INTRO+TOTAL)*SR)+SR); g=.16/np.sqrt(np.mean(x[np.abs(x)>.02]**2))
for b,a,z in [(0,.13,1.06),(4,1.09,1.42),(5,1.42,1.74),(6,1.74,2.34),(8,2.37,5.06),(16,5.09,6.02),(20,6.05,6.36),(21,6.37,7.06),(24,7.09,9.98),(32,9.98,11.10),(34+5/3,11.10,11.57),(38,11.57,12.16)]:
    y=cut(a,z); e=np.abs(y); on=np.where(np.convolve(e,np.ones(400)/400,'same')>.02)[0]; p=int(tim(INTRO+b)*SR)-(on[0] if len(on) else 0); v[p:p+len(y)]+=y*g
    print(b,round(b+(z-a)/BEAT,1),end=' ')
out('E',v,1.9)
# F: the same voice on the notes, close to its own height
import collections
for w,a,z in WT: sf.write('jess_%s.wav'%w,cut(max(0,a-.035),z+.06),SR)
OCT['jess']=-12; LIM['jess']=(120,700); l,chk=lead(lambda b:['jess']); l=air(l); bad=[]
for vv,w,b,notes,nl in chk:
    s=INTRO+b
    for nt,d in notes:
        q=l[int(tim(s+d*.2)*SR):int(tim(s+d*.75)*SR)]; f0=parselmouth.Sound(np.pad(q,1200),SR).to_pitch(pitch_floor=120,pitch_ceiling=700).selected_array['frequency']; f0=f0[f0>0]; c=1200*np.log2(np.median(f0)/hz(N[nt]-12)) if len(f0) else 9999
        if abs(c)>50: bad.append((w,nt,round(c)))
        s+=d
print('\nF off',bad); out('F',l,1.9)
