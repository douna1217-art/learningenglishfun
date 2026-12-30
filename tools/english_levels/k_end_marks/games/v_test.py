import asyncio,certifi,os
certifi.where=lambda:"/root/.ccr/ca-bundle.crt"
import edge_tts
C={'roger':('en-US-RogerNeural','-14%','-16Hz'),'steffan':('en-US-SteffanNeural','-14%','-22Hz'),'brian':('en-US-BrianNeural','-12%','-22Hz'),'chris':('en-US-ChristopherNeural','-14%','-24Hz')}
T="Period! Question mark! Exclamation mark! Ho ho ho! Help! My wheels!"
async def m():
    for k,(v,r,p) in C.items():
        try: await edge_tts.Communicate(T,v,rate=r,pitch=p,proxy=os.environ.get('HTTPS_PROXY')).save('v_'+k+'.mp3'); print(k)
        except Exception as e: print(k,'ERR',str(e)[:100])
asyncio.run(m())
