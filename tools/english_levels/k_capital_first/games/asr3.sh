# asr3.sh DIR [keys...]: hears the lines (own temp file), prints what differs
D=$1; shift; mkdir -p $D/pad; K=${@:-$(cut -d'|' -f1 $D/lines.txt)}; F=""; for k in $K; do ffmpeg -loglevel error -y -i $D/$k.mp3 -ar 16000 -af "adelay=600,apad=pad_dur=1.4" $D/pad/$k.wav </dev/null; F="$F $D/pad/$k.wav"; done
cd $D/../asr; TW=$D/pad/_t.wav python3 b88.py $F 2>/dev/null | grep -v sherpa > $D/asr.txt; python3 - $D <<'P'
import re,sys
P=sys.argv[1]+'/'; T={l.split('|')[0]:l.strip().split('|')[2] for l in open(P+'lines.txt')}
n=lambda t:re.sub(r'[^a-z0-9 ]','',t.lower()).split(); c=0
for l in open(P+'asr.txt'):
    m=re.search(r"(\w+)\.wav.*?-> (.*)",l)
    if m:
        c+=1
        if n(T[m[1]])!=n(m[2]): print(m[1],'|',T[m[1]],'|',m[2])
print(c,'of',len(T))
P
