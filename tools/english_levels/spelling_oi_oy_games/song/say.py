import asyncio, certifi, os
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
W='toy and boy joy ahoy at the end o y coin point noise voice letters follow i little piglet in fog welcome home oink'.split()
V={'ana':'en-US-AnaNeural','maisie':'en-GB-MaisieNeural'}
S=asyncio.Semaphore(6)
async def one(n,v,w):
    f='%s_%s.mp3'%(n,w)
    async with S:
        for a in range(4):
            try: await edge_tts.Communicate({'the':'thuh','o':'oh','y':'why','i':'eye','at':'at','voice':'voice'}.get(w,w)+'.',v,rate='-8%',proxy=os.environ.get('HTTPS_PROXY')).save(f); break
            except Exception as e: print('retry',f,e)
    os.system('ffmpeg -loglevel error -y -i "%s" -ar 24000 -ac 1 "%s"'%(f,f[:-3]+'wav'))
async def main(): await asyncio.gather(*[one(n,v,w) for n,v in V.items() for w in W])
asyncio.run(main())
