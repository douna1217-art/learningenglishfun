import asyncio, certifi, os
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
V={'eric':'en-US-EricNeural','guy':'en-US-GuyNeural','roger':'en-US-RogerNeural','steffan':'en-US-SteffanNeural','chris':'en-US-ChristopherNeural','ryan':'en-GB-RyanNeural','maisie':'en-GB-MaisieNeural','thomas':'en-GB-ThomasNeural'}
J=[(n,'ben','Ben.') for n in V]+[(n,'boy','Boy.') for n in V]
S=asyncio.Semaphore(4)
async def one(n,w,t):
    f='%s_%s.mp3'%(n,w)
    async with S:
      for a in range(5):
        try: await edge_tts.Communicate(t,V[n],rate='-8%',proxy=os.environ.get('HTTPS_PROXY')).save(f); break
        except Exception as e: await asyncio.sleep(1)
    os.system('ffmpeg -loglevel error -y -i "%s" -ar 24000 -ac 1 "%s"'%(f,f[:-3]+'wav'))
async def main(): await asyncio.gather(*[one(*j) for j in J])
asyncio.run(main())
