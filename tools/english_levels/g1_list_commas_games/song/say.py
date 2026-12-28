# whole short lines are spoken in one breath, so the sounds between the words stay natural (dog's bone); word times go to lines.json
import asyncio, certifi, os, json, sys
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
V={'ana':'en-US-AnaNeural','brian':'en-US-BrianNeural','ava':'en-US-AvaNeural','andrew':'en-US-AndrewNeural','emma':'en-US-EmmaNeural'}
T=dict(l1a='Jelly,',l1b='fish,',l1c='and bread!',l2='Clap your hands above your head!',l3a='Comma,',l3b='comma,',l3c='then the and!',l4='Come and dance here in the sand!',l5a='Only two?',l5b='No comma, no!',l6a='Milk and cookies!',l6b='Off we go!',l7a='Jelly,',l7b='fish,',l7c='and bread!',l8="Dance until it's time for bed!")
if len(sys.argv)>1: T=json.loads(sys.argv[1])
J0=json.load(open('lines.json')) if len(sys.argv)>1 else {}
J={}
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
    await asyncio.gather(*[g(n,k) for n in ('ava','emma','brian','andrew') for k in T])
    J.update({k:v for k,v in J0.items() if k not in J}); json.dump(J,open('lines.json','w'))
asyncio.run(main()); print(len(J))
