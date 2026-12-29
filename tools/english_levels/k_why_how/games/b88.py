import sherpa_onnx,glob,sys,soundfile as sf,subprocess
d=glob.glob('sherpa*en')[0]; r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'/base.en-encoder.int8.onnx',decoder=d+'/base.en-decoder.int8.onnx',tokens=d+'/base.en-tokens.txt',num_threads=4)
for f in sys.argv[1:]:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f,'-ar','16000','-ac','1',__import__('os').environ['TW']]); x,sr=sf.read(__import__('os').environ['TW'],dtype='float32'); s=r.create_stream(); s.accept_waveform(sr,x); r.decode_stream(s); print(f.split('/')[-3:], '->', s.result.text)
