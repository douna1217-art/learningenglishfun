# pk.sh SIZE COLS W keys...: pictures and a sheet
cd /tmp/claude-0/s/080531626677/scratchpad/hfl; export NODE_PATH=$(npm root -g); S=$1; C=$2; W=$3; shift 3; node pick.js $S "$@"; python3 sheet.py sP-$S.png $W $C $(for k in "$@"; do echo all/$S-p-$k.png; done); echo done
