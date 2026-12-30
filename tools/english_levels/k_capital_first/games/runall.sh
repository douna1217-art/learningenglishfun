cd /tmp/claude-0/s/080531626677/scratchpad/kgg; export NODE_PATH=/tmp/jsd/node_modules:$(npm root -g)
(node es.js 2>&1 | grep ES2017; for s in phone tablet laptop wide; do SIZE=$s OUT=o_$s node t.js; done; node touch.js; node replay.js; node jump.js; node pause.js; node mash.js; SIZE=phone node song.js; SIZE=laptop node song.js; echo END) > chainA.log 2>&1 &
(for g in 1 2 3 4; do SIZE=phone OUT=o_s$g SLOW=1 G=$g node t.js; done; echo WILD; MODE=wild node mash.js; echo END) > chainB.log 2>&1 &
wait
