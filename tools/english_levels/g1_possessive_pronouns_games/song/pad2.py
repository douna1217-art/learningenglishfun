import subprocess
exec(open('try.py').read().split('src=')[0])
for k in ('a2_king','q1_his','q4_its'):
  for d,a,r in ((100,.2,1),(300,.4,1),(1200,2,1),(300,.4,1.1),(300,.4,.9)):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','../ihg/%s.mp3'%k,'-af','atempo=%s,adelay=%d,apad=pad_dur=%s'%(r,d,a),'-ar','16000','-ac','1','pad.wav']); print(k,d,r,'|',rec('pad.wav')[:60])
