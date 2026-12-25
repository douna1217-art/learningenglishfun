cd /tmp/claude-0/s/080531626677/scratchpad/hfl; export NODE_PATH=$(npm root -g)
bash mk.sh; node all.js laptop 0 1
for s in 0 1 2 3 4 5 6; do python3 sheet.py x$s.png 640 3 all/laptop-$s-*.png; done
