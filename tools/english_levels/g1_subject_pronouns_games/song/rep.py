import subprocess,sys
exec(open('try.py').read().split('src=')[0])
K=((0,'i'),(4,'you'),(8,'he'),(12,'she'),(16,'it'),(20,'we'),(24,'they'),(28,'all'))
for n in range(int(sys.argv[1])):
    for f in ('song.py','clear_mix.py','chk.py'): subprocess.run(['python3',f],check=True,capture_output=True)
    print(n,[rec('c_mix_%02d_%s_dance.wav'%x)[:24] for x in K])
