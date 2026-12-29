cd /tmp/claude-0/s/080531626677/scratchpad/kkl; export NODE_PATH=$(npm root -g)
python3 build.py scan && node scan.js && (cd voice; timeout 500 python3 genwb.py; python3 ../pause.py; python3 ../pause2.py; python3 ../trim.py); (cd ..; BANK=ono/bank python3 ono/fixono.py kkl) && python3 build.py && python3 est.py && node err.js lesson.html | grep -v Failed
