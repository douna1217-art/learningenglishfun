cd /tmp/claude-0/s/080531626677/scratchpad/hfl; export NODE_PATH=$(npm root -g)
python3 build.py scan && node scan.js && python3 build.py && node err.js lesson.html | grep -v Failed; rm -f time.log
node time.js 0 2 > time.log 2>&1; node time.js 3 6 >> time.log 2>&1; echo END >> time.log
