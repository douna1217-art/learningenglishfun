#!/bin/bash
# build, check the syntax, play the four games one after the other. O = folder, NB=1 without building
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); if [ -z "$NB" ]; then python3 mkdata.py > mk.log || exit 1; python3 build.py || exit 1
python3 -c "
s=open('games.html').read(); i=s.rindex('<script>'); open('j.js','w').write(s[i+8:s.index('</script>',i)])"; node --check j.js || exit 1; fi
for g in ${GG:-1 2 3 4}; do (G=$g OUT=${O:-s}$g timeout 100 node t.js 2>&1 | tail -10 | sed "s/^/[$g] /") & done; wait
