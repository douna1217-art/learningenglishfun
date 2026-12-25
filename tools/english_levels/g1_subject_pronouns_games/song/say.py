# whole short lines are spoken in one breath, so the sounds between the words stay natural (dog's bone); word times go to lines.json
import asyncio, certifi, os, json, sys
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
V={'ana':'en-US-AnaNeural','brian':'en-US-BrianNeural','ava':'en-US-AvaNeural','andrew':'en-US-AndrewNeural','emma':'en-US-EmmaNeural'}
T={}
for q,n in (('I','i'),('You','you'),('He','he'),('She','she'),('It','it'),('We','we'),('They','they')):
    for v in ('twist','jump','dance'): T[n+'_'+v]=q+' '+v+('s' if n in ('he','she','it') else '')+'!'
for v in ('twist','jump','dance'): T['all_'+v]='We all '+v+'!'
J=json.load(open('lines.json')) if os.path.exists('lines.json') else {}
async def one(n,k):
    f='%s_%s'%(n,k)
    for a in range(6):
        try:
            c=edge_tts.Communicate(T[k],V[n],rate='-12%',boundary='WordBoundary',proxy=os.environ.get('HTTPS_PROXY')); au=b''; w=[]
            async for ch in c.stream():
                if ch['type']=='audio': au+=ch['data']
                elif ch['type']=='WordBoundary': w.append([ch['text'],ch['offset']/1e7,ch['duration']/1e7])
            open(f+'.mp3','wb').write(au); J[f]=w; break
        except Exception as e: await asyncio.sleep(1.5)
    os.system('ffmpeg -loglevel error -y -i %s.mp3 -ar 24000 -ac 1 %s.wav'%(f,f))
async def main():
    S=asyncio.Semaphore(4)
    async def g(n,k):
        async with S: await one(n,k)
    await asyncio.gather(*[g(n,k) for n in ('emma','andrew') for k in T if k.endswith('dance')])
    json.dump(J,open('lines.json','w'))
asyncio.run(main()); print(len(J)); [print(k,[x[0] for x in v]) for k,v in J.items() if k.startswith('ana')]
