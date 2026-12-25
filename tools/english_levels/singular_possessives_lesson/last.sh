cd /tmp/claude-0/s/080531626677/scratchpad/hfl; export NODE_PATH=$(npm root -g); rm -f last-*.log
(for i in 0 1 2 3 4 5; do timeout 900 node haste.js $i 6; done > last-a.log 2>&1) &
(node rest.js; node back.js; node time.js 0 2; node time.js 3 4; node time.js 5 7) > last-b.log 2>&1 &
wait; echo END >> last-b.log
