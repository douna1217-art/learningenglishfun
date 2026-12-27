# The reading voice spells sound words letter by letter (Sh! = "S, H"). This puts the real sound into the finished mp3, on the same spot and without changing any time.
# python3 fixono.py FOLDER ...   (a folder with lines.txt, wb.json, genwb.py and the mp3 files, or its folder voice/). Run it after genwb / pause / trim, before build. A line is repaired once (wb.json: _o_KEY).
import re,sys,os,json,asyncio,subprocess,hashlib
import numpy as np
from scipy.signal import lfilter
SR=24000; HERE=os.path.dirname(os.path.abspath(__file__)); BANK=os.environ.get('BANK') or '/tmp/onobank'; os.makedirs(BANK,exist_ok=True)
PAT=re.compile(r"(?<![\w'-])(s+h+|br+|z{2,}|f{2,}|p+s+s*t+|s{3,}|r{3,}|a+t?-?choo|a+-a+-?choo|hm)(?![\w'-])",re.I)
def kind(w):
    w=w.lower()
    if 'choo' in w: return 'achoo2' if re.match(r'a+-a',w) else 'achoo'
    if w=='hm': return 'hm'
    return {'s':'sh' if 'h' in w else 'ss','b':'br','z':'zz','f':'ff','p':'pst','r':'rr'}[w[0]]
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ar',str(SR),'-ac','1','-f','s16le','-']),dtype='<i2').astype(float)/32768
def save(x,f):
    y=(np.clip(x,-1,1)*32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','48k',f+'.o.mp3'],input=y,check=True); os.replace(f+'.o.mp3',f)
def tts(v,text):
    f=BANK+'/'+hashlib.md5((repr(v)+text).encode()).hexdigest()+'.mp3'
    if not os.path.exists(f):
        import certifi; certifi.where=lambda:"/root/.ccr/ca-bundle.crt"
        import edge_tts
        for a in range(4):
            try: asyncio.run(edge_tts.Communicate(text,v[0],rate=v[1],pitch=v[2],proxy=os.environ.get('HTTPS_PROXY')).save(f)); break
            except Exception as e: print('retry',text,e)
    return load(f)
def rms(x,n=240): k=len(x)//n; return np.sqrt((x[:k*n].reshape(k,n)**2).mean(1)+1e-12) # one value for every 10 ms
def segs(x,thr=0.012,gap=9): # voiced pieces [a, b) in samples
    r=rms(x)>thr; S=[]; 
    for i in np.flatnonzero(r):
        if S and i-S[-1][1]<=gap: S[-1][1]=i+1
        else: S.append([i,i+1])
    return [(a*240,b*240) for a,b in S if b-a>=3]
def lpc(x,p=22):
    x=x*np.hanning(len(x)); r=np.array([np.dot(x[:len(x)-i],x[i:]) for i in range(p+1)]); r[0]*=1.0005; a=np.zeros(p+1); a[0]=1; e=r[0]
    for i in range(1,p+1):
        k=-(r[i]+np.dot(a[1:i],r[i-1:0:-1]))/e; b=a.copy(); b[1:i]=a[1:i]+k*a[i-1:0:-1]; b[i]=k; a=b; e*=1-k*k
    return a
rng=np.random.RandomState(7)
def fric(v,word,ms,vibr=0): # the noise of the first consonant of a word, in this voice, held for ms
    x=tts(v,word+'!'); a,_=segs(x)[0]; best=None
    a=max(0,a-int(.12*SR)) if word=='fee' else a; y=x[a:a+int(.28*SR if word=='fee' else .16*SR)]; n=720
    for i in range(0,len(y)-n,120):
        z=y[i:i+n]; zc=np.mean(np.abs(np.diff(np.sign(z))))/2; q=zc*np.sqrt((z**2).mean())
        if zc>(.5 if word=='fee' else .25) and (z**2).mean()>1e-6: q+=1 # only the breath of the consonant: the f is so weak that the vowel after it would win
        if best is None or q>best[0]: best=(q,z)
    N=int(ms/1000*SR); e=lfilter([1],lpc(best[1]),rng.randn(N+400))[400:]; e/=np.sqrt((e**2).mean())
    if vibr: t=np.arange(N)/SR; e=e*.45+.9*lfilter([.08],[1,-.92],np.sign(np.sin(2*np.pi*vibr*t))); e/=np.sqrt((e**2).mean())
    u=np.linspace(0,1,N); return e*np.minimum(1,u/.12)*np.minimum(1,(1-u)/.3)**.8
def clip(v,k,room):
    ms=min(room,800)
    if k=='sh': return .5*fric(v,'shoe',ms)
    if k=='ss': return .5*fric(v,'see',min(room,950))
    if k=='ff': return .42*fric(v,'fee',min(room,1000))
    if k=='zz': return .5*fric(v,'see',ms,170 if 'Ana' in v[0] or 'Jenny' in v[0] else 120)
    if k=='pst':
        q=tts(v,'pea!'); a,_=segs(q)[0]; t=tts(v,'tea!'); b,_=segs(t)[0]; p=q[a:a+int(.05*SR)]; t=t[b:b+int(.05*SR)]; s=.5*fric(v,'see',min(380,room-120)); nz=lambda z:z/np.sqrt((z**2).mean()+1e-9)*.6*np.linspace(1,.2,len(z)); return np.concatenate([nz(p),s,np.zeros(int(.02*SR)),nz(t)])
    w={'br':'Burr!','rr':'Err!','achoo':'Ah-choo!','achoo2':'Ah, ah-choo!','hm':'Hmm!'}[k]; x=tts(v,w); S=segs(x); x=x[S[0][0]:S[-1][1]]
    if k in('br','rr'): # lips that shake: longer, and trembling 24 times a second
        m=len(x)//2; g=int(.05*SR); core=x[m-2*g:m+2*g]; mid=np.zeros(int(.3*SR)+len(core)); h=np.hanning(len(core)); W=np.zeros(len(mid)); i=0
        while i+len(core)<=len(mid): mid[i:i+len(core)]+=core*h; W[i:i+len(core)]+=h; i+=g+rng.randint(-60,60)
        mid=mid/np.maximum(W,.2); f=int(.03*SR); u=np.linspace(0,1,f); y=np.concatenate([x[:m-f],x[m-f:m]*(1-u)+mid[f:2*f]*u,mid[2*f:-2*f],mid[-2*f:-f]*(1-u)+x[m:m+f]*u,x[m+f:]]); t=np.arange(len(y))/SR; y=y*np.where(t<.07,1,.5+.5*np.sin(2*np.pi*24*t)**2*1.0); x=y
    if k=='hm' and len(x)<.45*SR: # Jenny's hmm is too short to be noticed: longer, the same pitch
        y=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={max(.5,len(x)/(.55*SR)):.3f}','-f','f32le','-'],input=x.astype('<f4').tobytes(),stdout=subprocess.PIPE).stdout; x=np.frombuffer(y,dtype='<f4').astype(float)
    x=x/np.sqrt((x**2).mean()+1e-9)
    n=int(room/1000*SR)
    if len(x)>n: # a little faster, the same pitch
        r=min(1.6,len(x)/n); y=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={r:.3f}','-f','f32le','-'],input=x.astype('<f4').tobytes(),stdout=subprocess.PIPE).stdout; x=np.frombuffer(y,dtype='<f4').astype(float)[:n+600]
    return x
def voices(d): # the voice table of genwb.py: in the folder, one folder up, or the two voices of the oldest levels
    g=next((x for x in (d+'/genwb.py',os.path.dirname(d)+'/genwb.py') if os.path.exists(x)),None)
    if not g: return {'m':('en-US-AnaNeural','-6%','+22Hz'),'t':('en-US-JennyNeural','-16%','+0Hz')}
    return {a:(b,c,e) for a,b,c,e in re.findall(r"'(\w+)':\s*\('([\w-]+)',\s*'([^']+)',\s*'([^']+)'",open(g).read())}
def fresh(v,t):
    import certifi; certifi.where=lambda:"/root/.ccr/ca-bundle.crt"
    import edge_tts
    async def go():
        w=[]
        async for ch in edge_tts.Communicate(t,v[0],rate=v[1],pitch=v[2],boundary='WordBoundary',proxy=os.environ.get('HTTPS_PROXY')).stream():
            if ch['type']=='WordBoundary': w.append([ch['text'],round(ch['offset']/10000)])
        return w
    return asyncio.run(go())
def folder(d):
    d=d.rstrip('/'); d=d+'/voice' if os.path.exists(d+'/voice/lines.txt') else d
    V=voices(d); W=json.load(open(d+'/wb.json')) if os.path.exists(d+'/wb.json') else {}; out=[]
    for l in open(d+'/lines.txt'):
        p=l.rstrip('\n').split('|',2)
        if len(p)<3: continue
        k,vv,t=p; J=[m for m in PAT.finditer(t)]
        if 'ends with sh' in t or not J or not os.path.exists(f'{d}/{k}.mp3'): continue
        v=V[vv]
        f=f'{d}/{k}.mp3'; md=hashlib.md5(open(f,'rb').read()).hexdigest()
        if W.get('_o_'+k)==md: continue
        wb=W.get(k) or fresh(v,t); x=load(f); sp=np.sqrt((x[np.abs(x)>.02]**2).mean()); low=[re.sub(r"[^a-z']","",w[0].lower()) for w in wb]; S=segs(x); used=-1; ok=1
        for m in J:
            w=re.sub(r"[^a-z']","",m[0].lower()); c=[i for i in range(len(wb)) if i>used and (low[i]==w or (len(low[i])>1 and w.startswith(low[i]) and 'choo' in w))]
            if not c: print('NOT FOUND',f,m[0],wb[:6]); ok=0; continue
            i=c[0]; used=i; T=wb[i][1]/1000*SR; nx=next((wb[j][1]/1000*SR for j in range(i+1,len(wb)) if wb[j][1]-wb[i][1]>60 and (w.find(low[j])<0 or j>i+3 or len(low[j])>4)),len(x)+.5*SR)
            sg=[s for s in S if s[1]>T-.03*SR and s[0]<nx-.05*SR]
            if not sg: print('NO SOUND',f,m[0]); ok=0; continue
            a=int(max(sg[0][0],T-.12*SR)); b=int(min(sg[-1][1],nx)); room=int((nx-a)/SR*1000)-90
            c=clip(v,kind(m[0]),max(300,room))*sp*.9
            if a+len(c)>len(x): x=np.concatenate([x,np.zeros(a+len(c)-len(x)+int(.15*SR))])
            fd=int(.008*SR); y=x.copy(); y[a:b]=0; y[max(0,a-fd):a]*=np.linspace(1,0,fd)[-(a-max(0,a-fd)):]if a else 1
            q=np.linspace(0,1,fd); c[:fd]*=q; c[-fd:]*=q[::-1]; y[a:a+len(c)]+=c; x=np.clip(y,-.98,.98)
            out.append((f,m[0],round(a/SR,2),round(b/SR,2),round(len(c)/SR,2),room))
        if ok: save(x,f); W['_o_'+k]=hashlib.md5(open(f,'rb').read()).hexdigest()
    if out: json.dump(W,open(d+'/wb.json','w')) if os.path.exists(d+'/wb.json') else json.dump({k:v for k,v in W.items()},open(d+'/ono.json','w'))
    return out
OK={'tv','dj','mr','mrs','dr','pj','pjs','zip','nth','cd','pc'} # letters and short forms, no sounds
KNOWN=re.compile(r"(h+m+|m{2,}|a+h+|o+h+|w+h+e+|e+k+|y+a+y+|u+g+h+)$")
def feel(x): # the parts of the sound that are low (a voice) and high (a breath)
    f=np.fft.rfftfreq(720,1/SR); A=[]
    for i in range(0,len(x)-720,240): q=np.abs(np.fft.rfft(x[i:i+720]*np.hanning(720)))**2; A.append((q[(f>80)&(f<1000)].sum(),q[f>2000].sum(),q.sum()+1e-12))
    A=np.array(A); on=A[:,2]>A[:,2].max()*.01; return ((A[:,0]/A[:,2]>.6)&on).sum()/on.sum(),((A[:,1]/A[:,2]>.6)&on).sum()/on.sum()
def check(d): # cut every sound word out and listen to it alone; also find words that nobody knows how to say
    d=d.rstrip('/'); d=d+'/voice' if os.path.exists(d+'/voice/lines.txt') else d; bad=[]; n=0
    W=json.load(open(d+'/wb.json')) if os.path.exists(d+'/wb.json') else {}
    for l in open(d+'/lines.txt'):
        p=l.rstrip('\n').split('|',2)
        if len(p)<3 or re.search(r"ends? (with|in) \w+",p[2]) and not PAT.search(re.sub(r"ends? (with|in) \w+",'',p[2])): continue
        mp=f'{d}/{p[0]}.mp3'; used=set()
        for w in re.findall(r"(?<![\w'-])[A-Za-z]{2,}(?![\w'-])",p[2]):
            lw=w.lower(); snd=PAT.fullmatch(lw) or re.fullmatch(r"h+m+|m{2,}",lw)
            if not snd:
                if (not re.search('[aeiouy]',lw) or re.search(r'(.)\1\1',lw)) and lw not in OK and not w.isupper() and not KNOWN.match(lw): bad.append((mp,w,'unknown sound word: teach fixono.py how it sounds'))
                continue
            if not os.path.exists(mp): continue
            wb=W.get(p[0]) or []; t=[i for i in range(len(wb)) if i not in used and wb[i][0].lower().strip(".,!?'\"")==lw]
            if not t: bad.append((mp,w,'no time for this word')); continue
            i=t[0]; used.add(i); x=load(mp); a=wb[i][1]/1000; b=next((q[1]/1000 for q in wb[i+1:] if q[1]>wb[i][1]+60),len(x)/SR); y=x[int(max(0,a-.03)*SR):int(min(b-.04,a+1.6)*SR)]
            if len(y)<2400 or np.abs(y).max()<.01: bad.append((mp,w,'nothing is heard')); continue
            n+=1; lo,hi=feel(y); k='hum' if re.fullmatch(r"h+m+|m{2,}",lw) else kind(lw)
            if k in('sh','ss','ff','pst') and (hi<.6 or lo>.25): bad.append((mp,w,f'should be a breath, sounds like a voice (low {lo:.2f}, high {hi:.2f})'))
            if k=='hum' and (lo<.9 or hi>.05): bad.append((mp,w,f'should be a hum, sounds like letters (low {lo:.2f}, high {hi:.2f})'))
    return n,bad
if __name__=='__main__':
    for d in sys.argv[1:]:
        for o in folder(d): print(*o)
    B=[]
    for d in sys.argv[1:]: n,b=check(d); B+=b; print('sound words heard alone:',d,n,'right' if not b else 'NOT RIGHT')
    for b in B: print('  WRONG',*b)
    if B: sys.exit(1)
