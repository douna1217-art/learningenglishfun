# take the little scenes from the games and make them safe to use inside the lesson page
import re
A=open('/tmp/claude-0/s/080531626677/scratchpad/st/scenes.js').read()
i=A.index('  function K9('); j=A.index('  function pic9('); e=A.index('\n  }\n',j)+5
A=A[i:e]
A=A.replace('  var V9 = {\n','  var V9 = {\n    dogball9: ["park", function () { return dg(-24, 0.85) + thg("ball", 48, -16, 1.5, "hop7") + \'<path d="M4 -66 C-14 -84 -2 -98 4 -86 C10 -98 22 -84 4 -66Z" fill="#E5533D" stroke="#A32A18" stroke-width="2"/>\'; }],\n',1); assert 'dogball9' in A
G=open('/tmp/claude-0/s/080531626677/scratchpad/cg2/games.html').read(); LSN=open('/tmp/claude-0/s/080531626677/scratchpad/cja/bridge.html').read()
def grab(n,src):
    m=re.search(r'\n  (function '+n+r'\(|var '+n+r' = )',src)
    if not m: return None
    k=m.start()+1; line=src[k:src.index('\n',k)]
    if line.rstrip().endswith(('}',';')) and line.count('{')==line.count('}'): return line
    return src[k:re.compile(r'\n  \};?\n').search(src,k).end()-1]
have=set(re.findall(r'function (\w+)\(',A))|{'V9'}
extra=[];todo=[A];seen=set(have)
while todo:
    t=todo.pop()
    for n in set(re.findall(r'(?<![\w.$"\'-])([A-Za-z]\w*)(?=[(\[.])',re.sub(r'"[^"]*"|\'[^\']*\'','""',t))):
        if n in seen or n in ('function','if','for','return','Math','document','Array','parseInt','window'): continue
        seen.add(n)
        g=grab(n,G)
        if g: extra.append(g); todo.append(g)
js='\n'.join(extra)+'\n'+A
names=re.findall(r'\.([a-z]+[0-9]?)\{animation',G[:G.index('</style>')])
names=[n for n in dict.fromkeys(re.findall(r'\.([a-zA-Z]\w*)[^{},]*\{[^}]*animation:',G[:G.index('</style>')])) if re.search(r'(?<![\w-])'+n+r'(?![\w-])',js) and n not in('pop','blink','a','run','bob','jump','dnc','stars')]
css=G[:G.index('</style>')]; out=[]
for n in names:
    js=re.sub(r'(?<![\w-])'+n+r'(?=["\' ])(?!["\']?\])',n+'v',js) if n!='fl' else re.sub(r'class="fl"','class="flv"',js)
    for m in re.finditer(r'[^{}\n;]*\.'+n+r'(?![\w-])[^{}]*\{[^}]*\}',css): out.append(re.sub(r'\.'+n+r'(?![\w-])','.'+n+'v',m.group(0)))
rules='\n'.join(x for x in dict.fromkeys(out) if 'a-dance' not in x)
for a in set(re.findall(r'animation(?:-name)?:\s*(\w+)',rules)):
    m=re.search(r'@keyframes '+a+r'\{(?:[^{}]*\{[^}]*\})*[^{}]*\}',css)
    if m: rules=re.sub(r'(animation(?:-name)?:\s*)'+a+r'\b',r'\g<1>v_'+a,rules)+'\n'+m.group(0).replace('@keyframes '+a,'@keyframes v_'+a)
    else: print('no keyframes',a)
open('pics.js','w').write('  var pic9 = (function () {\n  var F = "font-family:Fredoka,sans-serif";\n'+js+'\n  return pic9;\n  })();\n'); open('pics.css','w').write(rules+'\n')
print(len(js)//1024,'KB',[re.search(r'(?:function|var) (\w+)',x).group(1) for x in extra],names)
