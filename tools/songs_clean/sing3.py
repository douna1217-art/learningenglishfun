# lead in the middle, real harmony (other chord notes, other singers) softly left and right, only on the answer lines and the last word
exec(open('sing2.py').read().split("\nM=dict(")[0])
CP=dict(C=(0,4,7),A=(9,0,4),D=(2,5,9),G=(7,11,2),F=(5,9,0)); BARS='C A D G C A D G F G'.split()
def harm(b,nt,k): # the k-th chord note under the tune, at least a third below
    ch=CP[BARS[min(9,int(b//4))]]; m=N[nt]-3; o=[]
    while len(o)<k:
        if m%12 in ch: o.append(m)
        m-=1
    return o[k-1]
def pre(n): N['h%d'%n]=n; return 'h%d'%n
OFF=[]
def put3(o,v,w,b,notes,g,l,r,chk=1):
    y,a=note(v,w,notes); p=int((tim(INTRO+b)-a)*SR); o[p:p+len(y),0]+=y*g*l; o[p:p+len(y),1]+=y*g*r
    if chk:
        x=0
        for nt,d in notes:
            q=y[int((a+tim(x+d*.2))*SR):int((a+tim(x+d*.75))*SR)]; f=parselmouth.Sound(np.pad(q,600),SR).to_pitch(pitch_floor=LIM[v][0],pitch_ceiling=LIM[v][1]).selected_array['frequency']; f=f[f>0]; c=1200*np.log2(np.median(f)/hz(N[nt]+OCT[v])) if len(f) else 9999
            if abs(c)>50: OFF.append((v,w,nt,round(c)))
            x+=d
def make3(name,lead,ab):
    n=int(tim(INTRO+TOTAL)*SR); ld=np.zeros((n+SR,2)); hm=np.zeros((n+SR,2))
    for w,b,notes in tune():
        L=lead(b); put3(ld,L,w,b,notes,1,1,1)
        if 8<=b<16 or 24<=b<32 or b>=32+5/3:
            for k,v in enumerate(ab(L)): hn=[(pre(harm(b,nt,k+1)),d) for nt,d in notes]; put3(hm,v,w,b,hn,.5,(.95,.3)[k],(.3,.95)[k])
    m=band('')[:n]; ld=np.stack([air(ld[:n,i]) for i in (0,1)],1); hm=np.stack([air(hm[:n,i]) for i in (0,1)],1); e=np.convolve(np.abs(ld[:,0]),np.ones(2400)/2400,'same'); y=(ld+hm)*1.9+(m*.34*(1-.3*np.clip(e/.08,0,1)))[:,None]
    f=int(.5*SR); y[-f:]*=np.linspace(1,0,f)[:,None]; y*=.92/np.abs(y).max(); sf.write(name+'.wav',y,SR); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',name+'.wav','-b:a','112k',name+'.mp3'],check=True); print(name,round(n/SR,1),'s, notes off:',len(OFF),OFF)
team=lambda b:'brian' if b<8 or 16<=b<24 else 'ana' if b<32 else 'ava'
AB=dict(ana=['ava','brian'],brian=['ava','ana'],ava=['ana','brian'])
if __name__=='__main__':
    if sys.argv[1]=='A2': make3('A2',lambda b:'ana',lambda L:['ava','maisie'])
    else: make3('D2',team,lambda L:AB[L])
