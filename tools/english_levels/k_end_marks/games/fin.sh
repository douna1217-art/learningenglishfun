cd /tmp/claude-0/s/080531626677/scratchpad/khg
r(){ "$@" 2>&1 | grep -v "^G[1-4] round"; }
(for z in phone tablet laptop wide; do for g in 1,2 3,4; do SIZE=$z OUT=o_$z G=$g r node t.js; done; done; echo A) > fA.log 2>&1 &
(r node touch.js; r node replay.js; r node jump.js; r node es.js | head -1; r node pause.js; SIZE=phone OUT=o_s2 SLOW=1 G=2 r node t.js; SIZE=phone r node song.js; echo B) > fB.log 2>&1 &
(SIZE=phone OUT=o_s1 SLOW=1 G=1 r node t.js; SIZE=phone OUT=o_s4 SLOW=1 G=4 r node t.js; SIZE=phone OUT=o_s3 SLOW=1 G=3 r node t.js; echo C) > fC.log 2>&1 &
wait; echo DONE
