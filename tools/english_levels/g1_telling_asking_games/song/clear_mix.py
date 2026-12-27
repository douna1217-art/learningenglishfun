# The last step of the song: python3 song.py writes V.wav (voice) and M.wav (band); this mixes them so that every word is clear:
# the voice gets a little more brightness, the band steps back and leaves the middle notes free while somebody sings, and the whole song is louder for phones.
import numpy as np, soundfile as sf, subprocess
SR = 24000
def pres(v): f=np.fft.rfft(v); h=np.fft.rfftfreq(len(v),1/SR); return np.fft.irfft(f*(1+.9*np.exp(-(np.log2(np.maximum(h,1)/3200)/1.0)**2)),len(v))
def cut(m,g): f=np.fft.rfft(m); h=np.fft.rfftfreq(len(m),1/SR); return np.fft.irfft(f*(1-g*np.exp(-(np.log2(np.maximum(h,1)/900)/1.5)**4)),len(m))
v, _ = sf.read('V.wav'); m, _ = sf.read('M.wav'); w = pres(v); w *= np.sqrt((v ** 2).mean() / (w ** 2).mean())
e = np.convolve(np.abs(v), np.ones(4800) / 4800, 'same'); a = np.clip(e / .06, 0, 1); y = w * 1.15 + m * (1 - a) * 2.1 + cut(m, .8) * a * 1.05
f = int(.5 * SR); y[-f:] *= np.linspace(1, 0, f); y /= np.abs(y).max(); y = np.tanh(1.7 * y) / np.tanh(1.7) * .93
sf.write('song_plain.wav', y, SR); subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'song_plain.wav', '-b:a', '112k', 'song_plain.mp3'], check=True)
