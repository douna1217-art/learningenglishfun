# seg.sh LEVEL SIZE FROM TO PORT
DIR=$PWD/../cj$1 OUT=../cj$1/shots SIZE=$2 FROM=$3 TO=$4 PORT=$5 RATE=3 timeout 400 node play.js > ../cj$1/log-$2-$3.txt 2>&1; echo "$1 $2 $3-$4: $(tail -n 3 ../cj$1/log-$2-$3.txt | tr '\n' ' ')"
