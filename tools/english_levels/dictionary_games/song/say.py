import asyncio, certifi, os
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
W='a b c words in order letter one then two not so sure look it up write right cha achoo'.split()
V={'ana':'en-US-AnaNeural','brian':'en-US-BrianNeural','ava':'en-US-AvaNeural'}
S=asyncio.Semaphore(6)
async def one(n,v,w):
    f='%s_%s.mp3'%(n,w)
    async with S:
        for a in range(4):
            try: await edge_tts.Communicate({'a':'A','b':'B','c':'C','two':'two','achoo':'Ah-choo','right':'right','write':'write'}.get(w,w)+'.',v,rate='-8%',proxy=os.environ.get('HTTPS_PROXY')).save(f); break
            except Exception as e: print('retry',f,e)
    os.system('ffmpeg -loglevel error -y -i "%s" -ar 24000 -ac 1 "%s"'%(f,f[:-3]+'wav'))
async def main(): await asyncio.gather(*[one(n,v,w) for n,v in V.items() for w in W])
asyncio.run(main())
