#!/bin/bash
# build, check the syntax, play the four games side by side
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); python3 mkdata.py > mk.log || exit 1; python3 build.py || exit 1
python3 -c "
s=open('games.html').read(); i=s.rindex('<script>'); open('j.js','w').write(s[i+8:s.index('</script>',i)])"; node --check j.js || exit 1
for g in ${GS:-1 2 3 4}; do (G=$g OUT=${O:-s}$g timeout 170 node t.js 2>&1 | tail -14 | sed "s/^/[$g] /") & done; wait
