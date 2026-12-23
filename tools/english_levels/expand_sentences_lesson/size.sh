cd /tmp/claude-0/s/080531626677/scratchpad/wml; (bash runs.sh $1 8911 0-1 2-2 3-3 > $1-a.txt 2>&1 & bash runs.sh $1 8912 4-4 5-5 6-6 7-7 > $1-b.txt 2>&1 & wait); cat $1-a.txt $1-b.txt | grep -v LAMPS
