# sentences with a pause where a word is missing (the voice never says "blank")
import asyncio, json, os, subprocess, certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
G = json.load(open('gaps.json')); F = '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ar', '24000', '-ac', '1'
async def main():
    for k, P in G.items():
        L = []
        for i, t in enumerate(P):
            if t: f = 'tmp_%d.mp3' % i; await edge_tts.Communicate(t, 'en-US-JennyNeural', rate='-16%', proxy=os.environ.get('HTTPS_PROXY')).save(f); subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f, *F, f[:-3] + 'wav'], check=True); L.append(f[:-3] + 'wav')
        inp = sum((['-i', x] for x in L), []); n = len(L)
        # a sentence that starts with the gap: one second of silence first
        fl = ('[0]apad=pad_dur=1[a];[a][1]concat=n=2:v=0:a=1' if n == 2 else '[0]adelay=1000' if not P[0] else '[0]apad=pad_dur=0.5') + ',apad=pad_dur=0.2'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *inp, '-filter_complex', fl, '-b:a', '48k', k + '.mp3'], check=True)
        [os.remove(x) for i in range(2) for x in ('tmp_%d.mp3' % i, 'tmp_%d.wav' % i) if os.path.exists(x)]
asyncio.run(main())
