# the sung words: every word is said by a voice first, then sing.py puts it on the notes
import asyncio, certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts, os
W = ['short','vowel','d','g','e','badge','and','bridge','fudge','for','me','long','cage','page','stage','thats','three','stop','the','magic','silent']
V = {'ana': 'en-US-AnaNeural', 'emma': 'en-US-EmmaNeural'}
async def one(n, v, w):
    f = '%s_%s.mp3' % (n, w.replace(' ', '_').replace("'", 'z'))
    for a in range(3):
        try: await edge_tts.Communicate({'the': 'thuh', 'thats': "that's", 'd': 'dee', 'g': 'G', 'e': 'E'}.get(w, w) + '.', v, rate='-8%', proxy=os.environ.get('HTTPS_PROXY')).save(f); break
        except Exception as e: print('retry', f, e)
    os.system('ffmpeg -loglevel error -y -i %s -ar 24000 -ac 1 %s' % (f, f[:-3] + 'wav'))
async def main():
    for n, v in V.items(): await asyncio.gather(*[one(n, v, w) for w in W[:11]]); await asyncio.gather(*[one(n, v, w) for w in W[11:]])
asyncio.run(main())
