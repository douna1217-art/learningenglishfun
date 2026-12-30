# the voice from the hill (line a3) is heard at the end of these lines
import os, subprocess as sp
dur = lambda f: float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
for k in ['d1','dq0no0','dq0no1']:
    f='voice/%s.mp3'%k; m='voice/%s.len'%k
    if os.path.exists(m) and abs(float(open(m).read())-dur(f))<0.02: continue
    sp.run(['ffmpeg','-v','error','-y','-i',f,'-i','voice/a3.mp3','-filter_complex','[0]apad=pad_dur=0.35[a];[a][1]concat=n=2:v=0:a=1','-ar','24000','-b:a','48k','voice/_m.mp3'],check=True)
    os.replace('voice/_m.mp3',f); open(m,'w').write(str(dur(f)))
