# the words of game 4 follow each other closely: no long silence before and after them
import subprocess,glob,os
for f in glob.glob('[lnzwp]_*.mp3'):
    a='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f,'-af',a+',areverse,'+a.replace('0.03','0.06')+',areverse','-b:a','64k','_t.mp3'],check=True); os.replace('_t.mp3',f)
