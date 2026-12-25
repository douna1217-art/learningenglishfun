import re,subprocess,itertools,glob,sys,io,contextlib
import soundfile as sf, numpy as np, sherpa_onnx
d=glob.glob('../asr/sherpa*en')[0]; R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'/base.en-encoder.int8.onnx',decoder=d+'/base.en-decoder.int8.onnx',tokens=d+'/base.en-tokens.txt',num_threads=2)
def rec(f):
    x,sr=sf.read(f,dtype='float32'); s=R.create_stream(); s.accept_waveform(sr,x); R.decode_stream(s); return re.sub('[^a-z ]','',s.result.text.lower()).strip()
src=open('sing1.py').read()
W=("ava","[[1.1, 'C5'], [1.5, 'E5']]")
C=[dict(we=W,they=t) for t in (("brian","[[1.1, 'D5'], [1.5, 'B4']]"),("andrew","[[1.1, 'D5'], [1.5, 'B4']]"),("emma","[[1.1, 'B4'], [1.5, 'D5']]"),("ana","[[1.1, 'B4'], [1.5, 'D5']]"),("andrew","[[1.1, 'B4'], [1.5, 'G4']]"),("ava","[[1.1, 'G4'], [1.5, 'B4']]"))]
for c in C:
    s=src
    for k,(v,n) in c.items(): s=re.sub(r"\('%s_dance', '\w+', (\d+), \[\[.*?\]\]\)"%k,lambda m:"('%s_dance', '%s', %s, %s)"%(k,v,m[1],n),s)
    open('sing.py','w').write(s)
    for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
    print(c); 
    for b,k in ((0,'i'),(4,'you'),(8,'he'),(12,'she'),(16,'it'),(20,'we'),(24,'they'),(28,'all')): print('  ',k,'|',rec('c_V_%02d_%s_dance.wav'%(b,k)),'|',rec('c_mix_%02d_%s_dance.wav'%(b,k)))
    print('   whole |',rec('song_plain.wav') if glob.glob('song_plain.wav') else '')
