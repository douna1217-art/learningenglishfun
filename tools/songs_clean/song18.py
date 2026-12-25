t=open('../sing3.py').read().split("\nteam=")[0].replace("open('sing2.py')","open('../sing2.py')"); t2=open('../sing2.py').read().replace("../hhs/sing.py","../../hfs/sing.py")
open('sing2.py','w').write(t2); t=t.replace("open('../sing2.py')","open('sing2.py')").replace("BARS='C A D G C A D G F G'","BARS='C C F C F F C C C'").replace("BARS[min(9,","BARS[min(8,").replace("if 8<=b<16 or 24<=b<32 or b>=32+5/3:","if b%8>=3.4 or b>=32:")
exec(t); make3('solo18',lambda b:'ana',lambda L:[])
