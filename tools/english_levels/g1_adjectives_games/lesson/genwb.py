import asyncio, os, json, certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
V={'d':('en-US-AnaNeural','-14%','-14Hz'),'n':('en-US-BrianNeural','-42%','-6Hz'),'g':('en-US-AvaNeural','-15%','-22Hz'),'c':('en-US-AriaNeural','-8%','+0Hz'),'r':('en-US-RogerNeural','-10%','-6Hz'),'m':('en-US-AnaNeural','-6%','+22Hz'),'t':('en-US-JennyNeural','-16%','+0Hz'),'k':('en-US-EmmaNeural','-12%','+34Hz'),'q':('en-US-AvaNeural','-12%','+6Hz'),'s':('en-US-ChristopherNeural','-13%','-30Hz'),'p':('en-US-GuyNeural','-4%','+8Hz'),'b':('en-US-BrianNeural','-10%','+50Hz')}
WB=json.load(open('wb.json')) if os.path.exists('wb.json') else {}
async def one(k,s,t):
    v,r,p=V[s][:3]; vol=V[s][3] if len(V[s])>3 else '+0%'
    c=edge_tts.Communicate(t,v,rate=r,pitch=p,volume=vol,boundary='WordBoundary',proxy=os.environ.get('HTTPS_PROXY'))
    audio=b''; w=[]
    async for ch in c.stream():
        if ch['type']=='audio': audio+=ch['data']
        elif ch['type']=='WordBoundary': w.append([ch['text'], round(ch['offset']/10000)])
    open(k+'.mp3','wb').write(audio); WB[k]=w
async def main():
    for l in open('lines.txt'):
        l=l.strip()
        if not l: continue
        k,s,t=l.split('|',2)
        if k in WB and WB.get('_t_'+k)==t: continue
        for a in range(3):
            try: await one(k,s,t); WB['_t_'+k]=t; break
            except Exception as e: print('retry',k,e)
        json.dump(WB,open('wb.json','w'))
asyncio.run(main())
print(len([k for k in WB if not k.startswith('_')]))
