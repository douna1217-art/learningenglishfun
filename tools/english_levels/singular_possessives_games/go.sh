#!/bin/bash
# build, check the syntax, play the four games (two at a time)
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); python3 mkdata.py > mk.log || exit 1; python3 build.py || exit 1
python3 -c "
s=open('games.html').read(); i=s.rindex('<script>'); open('j.js','w').write(s[i+8:s.index('</script>',i)])"; node --check j.js || exit 1
for pair in "1 2" "3 4"; do for g in $pair; do (G=$g OUT=${O:-s}$g timeout 100 node t.js 2>&1 | tail -10 | sed "s/^/[$g] /") & done; wait; done
