# Repairs the voice code of every page in site/english (run in the repo root after a page is rebuilt from old sources): python3 tools/english_levels/voice_fix_all.py
import re,glob,subprocess
def body(s,i):
    d=0; j=s.index('{',i)
    for k in range(j,len(s)):
        d+=(s[k]=='{')-(s[k]=='}')
        if d==0: return k+1
DOG='''    var at0 = -1, still = 0, dog = setInterval(function () { if (done || my !== run || me !== SAYN) return clearInterval(dog); if (player.ended) return fin(); if (player.paused) return; if (player.currentTime !== at0) { at0 = player.currentTime; still = 0; } else if (++still > 20) fin(); }, 500);\n'''
def fix(s):
    i=s.find('function say(key, cb)')
    if i<0: return None
    k=body(s,i); b=s[i:k]
    if 'SAYN' in b: # level 14: only a more patient watchdog for slow networks
        return s[:i]+b.replace('++still > 8)','++still > 20)')+s[k:]
    n=b
    def r(p,q,c=1):
        nonlocal n
        n,m=re.subn(p,q,n); assert m==c,(p,m,b)
    r(r'var my = run(?=[,;])','var my = run, me = ++SAYN')
    r(r'if \(done \|\| my !== run\) return;','if (done || my !== run || me !== SAYN) return;')
    if 'wait(cb,' in n or 'setTimeout(cb,' in n: r(r'(wait|setTimeout)\(cb, (\d+)\)',r'\1(function () { if (cb && my === run && me === SAYN) cb(); }, \2)')
    else: r(r'if \(my === run\) cb\(\);','if (my === run && me === SAYN) cb();')
    r(r'(    player\.onended = fin;\n)',lambda m:m.group(1)+DOG)
    ind=s[s.rfind('\n',0,i)+1:i]; assert ind.strip()=='',ind
    return s[:i]+'var SAYN = 0; // a tap that interrupts the voice: the old line must never take the sound back\n'+ind+n+s[k:]
if __name__=='__main__':
    for f in sorted(subprocess.check_output(['git','grep','-lF','function say(key, cb)'],text=True).split()):
        if not f.startswith('site/') or f.endswith('.md'): print('skip',f); continue
        s=open(f).read()
        try: t=fix(s)
        except AssertionError as e: print('CANNOT',f,str(e)[:300]); continue
        if t!=s: open(f,'w').write(t); print('ok',f)
