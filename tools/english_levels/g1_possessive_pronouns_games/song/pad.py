import subprocess,sys
exec(open('try.py').read().split('src=')[0])
for k in sys.argv[1:]:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','../ihg/%s.mp3'%k,'-af','adelay=700,apad=pad_dur=0.9','-ar','16000','-ac','1','pad.wav']); print(k,'|',rec('pad.wav'))
