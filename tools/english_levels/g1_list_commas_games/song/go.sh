(python3 song.py && python3 clear_mix.py && rm -f c_V_0*.wav && python3 chk.py) 2>&1 | grep -v beats; F=$(python3 -c "
exec(open('sing.py').read().split('def band')[0])
for n in('V','mix'):
  for k,v,b,P in LN: print('../jels/c_%s_%03d_%s.wav'%(n,int(b*10),k))"); cd ../asr; python3 a.py $F ../jels/song_plain.wav | cut -c 18-
