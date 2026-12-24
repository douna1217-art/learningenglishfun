# Ana does not say "kind." alone: say it with another mark, keep the first clear one
import asyncio, certifi, os
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts, soundfile as sf, pyworld as pw, numpy as np
for t in ('Kind!', 'kind?', 'kinde', 'Kynd.'):
    asyncio.run(edge_tts.Communicate(t, 'en-US-AnaNeural', rate='-15%', proxy=os.environ.get('HTTPS_PROXY')).save('ana_kind.mp3')); os.system('ffmpeg -loglevel error -y -i ana_kind.mp3 -ar 24000 -ac 1 ana_kind.wav')
    x, sr = sf.read('ana_kind.wav'); f, _ = pw.harvest(x.astype(float), sr, frame_period=5.0); n = int((f > 150).sum()); print(t, n)
    if n > 45: break
