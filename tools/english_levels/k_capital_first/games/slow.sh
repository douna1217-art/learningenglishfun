cd /tmp/claude-0/s/080531626677/scratchpad/kgg; export NODE_PATH=/tmp/jsd/node_modules:$(npm root -g)
(for g in $1; do SIZE=phone OUT=o_s$g SLOW=1 G=$g node t.js; done; echo END) > sA.log 2>&1 &
(for g in $2; do SIZE=phone OUT=o_s$g SLOW=1 G=$g node t.js; done; echo END) > sB.log 2>&1 &
wait
