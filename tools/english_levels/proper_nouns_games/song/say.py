import asyncio, certifi, os
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
W='girl any mia one special boy ben names begin with a capital letter m b hooray'.split()
V={'roger':'en-US-RogerNeural','chris':'en-US-ChristopherNeural','andrew':'en-US-AndrewNeural'}
S=asyncio.Semaphore(6)
async def one(n,v,w):
    f='%s_%s.mp3'%(n,w)
    async with S:
        for a in range(4):
            try: await edge_tts.Communicate({'a':'uh','mia':'Mia','ben':'Ben','m':'M','b':'B','hooray':'Hooray'}.get(w,w)+('!' if w=='hooray' else '.'),v,rate='-8%',proxy=os.environ.get('HTTPS_PROXY')).save(f); break
            except Exception as e: print('retry',f,e)
    os.system('ffmpeg -loglevel error -y -i "%s" -ar 24000 -ac 1 "%s"'%(f,f[:-3]+'wav'))
async def main(): await asyncio.gather(*[one(n,v,w) for n,v in V.items() for w in W])
asyncio.run(main())
