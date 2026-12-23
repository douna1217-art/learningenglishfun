# the sung words: every word is said by a voice first, then sing.py puts it on the notes
import asyncio, certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts, os
W = ['the lion','the clowns','the dogs','jumps','dance','sing','tada','two parts','make a','complete','sentence','hooray']
V = {'ana': 'en-US-AnaNeural', 'emma': 'en-US-EmmaNeural'}
async def one(n, v, w):
    f = '%s_%s.mp3' % (n, w.replace(' ', '_'))
    for a in range(3):
        try: await edge_tts.Communicate({'tada': 'Tah-dah!'}.get(w, w + '.'), v, rate='-15%', proxy=os.environ.get('HTTPS_PROXY')).save(f); return
        except Exception as e: print('retry', f, e)
async def main():
    for n, v in V.items(): await asyncio.gather(*[one(n, v, w) for w in W])
asyncio.run(main())
