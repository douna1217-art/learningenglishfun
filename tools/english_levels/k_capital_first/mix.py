# d1: three friends read at the same time from three places; mixed behind the narration (only when the line is fresh)
import asyncio, certifi, os, subprocess as sp
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
dur = lambda f: float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
async def go():
    for n, v, r, p, t in [('x1','en-US-RogerNeural','-22%','-20Hz','The dog runs. The dog runs.'),('x2','en-US-BrianNeural','-10%','+50Hz','Dog runs the. Dog runs the.'),('x3','en-US-AnaNeural','-14%','+20Hz','Runs the dog. Runs the dog.')]:
        if not os.path.exists('voice/'+n+'.mp3'): await edge_tts.Communicate(t, v, rate=r, pitch=p, proxy=os.environ.get('HTTPS_PROXY')).save('voice/'+n+'.mp3')
asyncio.run(go()); d = dur('voice/d1.mp3')
if not os.path.exists('voice/d1.len') or abs(float(open('voice/d1.len').read()) - d) > 0.02:
    ms = int(d * 1000) + 50
    sp.run(['ffmpeg','-v','error','-y','-i','voice/d1.mp3','-i','voice/x1.mp3','-i','voice/x2.mp3','-i','voice/x3.mp3','-filter_complex',f'[1]volume=.5,atrim=0:4.6,adelay={ms}[a];[2]volume=.5,atrim=0:4.4,adelay={ms+250}[b];[3]volume=.5,atrim=0:4.2,adelay={ms+500}[c];[0][a][b][c]amix=4:normalize=0,alimiter=limit=0.9','-ar','24000','-b:a','48k','voice/d1m.mp3'],check=True)
    os.replace('voice/d1m.mp3','voice/d1.mp3'); open('voice/d1.len','w').write(str(dur('voice/d1.mp3'))); open('voice/d1.at','w').write(str(ms))
print('mess from', open('voice/d1.at').read(), 'to', dur('voice/d1.mp3'))
