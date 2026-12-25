import asyncio, certifi, os
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
V={'brian':'en-US-BrianNeural','andrew':'en-US-AndrewNeural','ana':'en-US-AnaNeural','ava':'en-US-AvaNeural','maisie':'en-GB-MaisieNeural'}
J=[('ana','hip','Hip!'),('ana','hooray','Hooray!')]+[('andrew',w,w.capitalize()+'.') for w in 'boy any ben one special'.split()]+[('brian','ben2','Ben!'),('andrew','ben2','Ben!'),('ana','ben','Ben!'),('ana','ben2','Benn.')]
async def one(n,w,t):
    f='%s_%s.mp3'%(n,w)
    for a in range(4):
        try: await edge_tts.Communicate(t,V[n],rate='-8%',proxy=os.environ.get('HTTPS_PROXY')).save(f); break
        except Exception as e: print(e)
    os.system('ffmpeg -loglevel error -y -i "%s" -ar 24000 -ac 1 "%s"'%(f,f[:-3]+'wav'))
async def main(): await asyncio.gather(*[one(*j) for j in J])
asyncio.run(main())
