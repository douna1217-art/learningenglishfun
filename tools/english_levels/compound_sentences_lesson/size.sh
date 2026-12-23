# size.sh SIZE PORT0: two browsers
cd /tmp/claude-0/s/080531626677/scratchpad/tbl; S=$1; P=${2:-8961}; (bash runs.sh $S $P 0-0 1-1 2-2 4-4 > $S-a.txt 2>&1 & bash runs.sh $S $((P+1)) 3-3 5-5 6-6 7-7 > $S-b.txt 2>&1 & wait); cat $S-a.txt $S-b.txt | grep -v "LAMPS\|done"
