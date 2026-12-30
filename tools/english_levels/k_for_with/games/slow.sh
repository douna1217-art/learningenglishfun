cd /tmp/claude-0/s/080531626677/scratchpad/kdg; export NODE_PATH=$(npm root -g)
for g in 1 2; do SIZE=laptop OUT=o_s$g SLOW=1 G=$g timeout 560 node t.js > s$g.log 2>&1; done &
for g in 3 4; do SIZE=laptop OUT=o_s$g SLOW=1 G=$g timeout 560 node t.js > s$g.log 2>&1; done &
wait
