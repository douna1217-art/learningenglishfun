import asyncio, os, json, certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
V={'W':('en-US-SteffanNeural','-14%','-26Hz'),'r0':('en-US-EmmaNeural','-14%','+26Hz'),'r1':('en-US-GuyNeural','-12%','+16Hz'),'r2':('en-US-AnaNeural','-20%','+0Hz'),'h':('en-US-ChristopherNeural','-26%','-6Hz','-45%'),'ts':('en-US-JennyNeural','-24%','-4Hz','-45%'),'tl':('en-US-JennyNeural','-14%','+9Hz','+45%'),'bear':('en-US-ChristopherNeural','-18%','-34Hz'),'mons':('en-US-GuyNeural','-18%','-8Hz'),'s':('en-US-ChristopherNeural','-13%','-30Hz'),'p':('en-US-GuyNeural','-4%','+8Hz'),'m':('en-US-AnaNeural','-6%','+22Hz'),'t':('en-US-JennyNeural','-16%','+0Hz'),'g':('en-US-MichelleNeural','-14%','+0Hz'),'v':('en-US-GuyNeural','-6%','+12Hz'),'d':('en-US-GuyNeural','-6%','+30Hz'),'b':('en-US-BrianNeural','-6%','+62Hz'),'w':('en-US-AndrewNeural','-16%','-14Hz'),'k':('en-US-EricNeural','+4%','+45Hz'),'k2':('en-US-AvaNeural','-8%','+24Hz'),'c':('en-US-EmmaNeural','-6%','+6Hz'),'a':('en-US-EmmaNeural','-12%','+10Hz'),'o':('en-US-EmmaNeural','-20%','+30Hz')}
WB=json.load(open('wb.json')) if os.path.exists('wb.json') else {}
async def one(k,s,t):
    v,r,p,vo=(V[s]+('+0%',))[:4]
    c=edge_tts.Communicate(t,v,rate=r,pitch=p,volume=vo,boundary='WordBoundary',proxy=os.environ.get('HTTPS_PROXY'))
    audio=b''; w=[]
    async for ch in c.stream():
        if ch['type']=='audio': audio+=ch['data']
        elif ch['type']=='WordBoundary': w.append([ch['text'], round(ch['offset']/10000)])
    open(k+'.mp3','wb').write(audio); WB[k]=w
async def main():
    Q=asyncio.Semaphore(6)
    async def do(k,s,t):
        async with Q:
            for a in range(4):
                try: await one(k,s,t); WB['_t_'+k]=t; return
                except Exception as e: print('retry',k,e)
    J=[l.strip().split('|',2) for l in open('lines.txt') if l.strip()]
    await asyncio.gather(*[do(*j) for j in J if not (j[0] in WB and WB.get('_t_'+j[0])==j[2])])
    json.dump(WB,open('wb.json','w'))
asyncio.run(main())
print(len([k for k in WB if not k.startswith('_')]))

import glob, subprocess  # the pieces of the free part: no silence at the end of the first and at the start of the second piece
for f in glob.glob('m_*_*.mp3'):
    if os.path.exists('raw_' + f) and os.path.getmtime('raw_' + f) >= os.path.getmtime(f) - 1: continue
    os.replace(f, 'raw_' + f); a = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.03'; subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'raw_' + f, '-af', a if f.startswith('m_to') else 'areverse,' + a + ',areverse', '-ar', '24000', '-b:a', '48k', f], check=True); os.utime('raw_' + f)
