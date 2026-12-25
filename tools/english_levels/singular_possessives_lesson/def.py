import re,sys
L=[l for l in open('lesson.html').read().split('\n') if len(l)<200000]
def brace(i):
    o=[];d=0
    for l in L[i:i+90]:
        o.append(l);t=re.sub(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'','',l);d+=t.count('{')-t.count('}')
        if d<=0:break
    return '\n'.join(o)
for n in sys.argv[1:]:
    I=[i for i,l in enumerate(L) if re.match(r'\s*(var\s+(.*, )?|function\s+)?(SFX\.)?'+re.escape(n)+r'(\s*=\s*|\()',l) and ('function '+n in l or 'SFX.'+n in l or re.search(r'\b'+re.escape(n)+' = ',l))]
    I=[i for i in I if 'function '+n+'(' in L[i]] or I
    print('##',n,len(I)); 
    if I: print(brace(I[-1])[:3000])
