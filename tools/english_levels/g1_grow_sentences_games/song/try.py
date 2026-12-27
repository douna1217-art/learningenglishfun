import re,subprocess,itertools,glob,sys,io,contextlib
import soundfile as sf, numpy as np, sherpa_onnx
d=glob.glob('../asr/sherpa*en')[0]; R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'/base.en-encoder.int8.onnx',decoder=d+'/base.en-decoder.int8.onnx',tokens=d+'/base.en-tokens.txt',num_threads=2)
def rec(f):
    x,sr=sf.read(f,dtype='float32'); s=R.create_stream(); s.accept_waveform(sr,x); R.decode_stream(s); return re.sub('[^a-z0-9 ]','',s.result.text.lower()).strip()
src=open('sing0.py').read()
C=[dict(i=("ana","[[.8, 'C5'], [1.8, 'G4']]"),you=("ana","[[.8, 'C5'], [1.8, 'A4']]"),we=("ana","[[1.1, 'C5'], [1.5, 'E5']]")),
   dict(i=("ava","[[1.1, 'G4'], [1.5, 'C5']]"),you=("ava","[[1.1, 'A4'], [1.5, 'C5']]"),we=("ava","[[1.1, 'C5'], [1.5, 'E5']]")),
   dict(i=("emma","[[.8, 'C5'], [1.8, 'G4']]"),you=("emma","[[.8, 'C5'], [1.8, 'A4']]"),we=("emma","[[1.1, 'C5'], [1.5, 'E5']]")),
   dict(i=("ava","[[.8, 'C5'], [1.8, 'G4']]"),you=("ava","[[.8, 'C5'], [1.8, 'A4']]"),we=("ana","[[.8, 'E5'], [1.8, 'C5']]")),
   dict(i=("ana","[[.7, 'E4'], [2, 'G4']]"),you=("ana","[[.7, 'F4'], [2, 'A4']]"),we=("ana","[[.8, 'C5'], [1.8, 'G4']]")),
   dict(i=("andrew","[[1.1, 'G4'], [1.5, 'C5']]"),you=("andrew","[[1.1, 'A4'], [1.5, 'C5']]"),we=("emma","[[.8, 'E5'], [1.8, 'C5']]"))]
for c in C:
    s=src
    for k,(v,n) in c.items(): s=re.sub(r"\('%s_dance', '\w+', (\d+), \[\[.*?\]\]\)"%k,lambda m:"('%s_dance', '%s', %s, %s)"%(k,v,m[1],n),s)
    open('sing.py','w').write(s)
    for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
    print(c); 
    for b,k in ((0,'i'),(4,'you'),(8,'he'),(12,'she'),(16,'it'),(20,'we'),(24,'they'),(28,'all')): print('  ',k,'|',rec('c_V_%02d_%s_dance.wav'%(b,k)),'|',rec('c_mix_%02d_%s_dance.wav'%(b,k)))
