# seg.sh SIZE FROM TO PORT
cd /tmp/claude-0/s/080531626677/scratchpad/mpl/map; export NODE_PATH=$(npm root -g); DIR=$PWD OUT=${OUT:-shots3} SIZE=$1 FROM=$2 TO=$3 PORT=$4 RATE=3 timeout 400 node play.js > log-$1-$2.txt 2>&1; echo "$1 $2-$3: $(tail -n 9 log-$1-$2.txt | cut -c1-1500)"
