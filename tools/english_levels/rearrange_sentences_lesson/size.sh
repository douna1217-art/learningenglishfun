# size.sh SIZE PORT0: three browsers
cd /tmp/claude-0/s/080531626677/scratchpad/mpl/map; S=$1; P=${2:-8941}; (bash runs.sh $S $P 0-1 2-2 > $S-a.txt 2>&1 & bash runs.sh $S $((P+1)) 3-3 4-4 > $S-b.txt 2>&1 & bash runs.sh $S $((P+2)) 5-6 7-7 > $S-c.txt 2>&1 & wait); cat $S-a.txt $S-b.txt $S-c.txt | grep -v "LAMPS\|done"
