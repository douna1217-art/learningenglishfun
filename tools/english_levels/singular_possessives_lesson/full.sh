cd /tmp/claude-0/s/080531626677/scratchpad/hfl; for z in $2 $3; do for r in 0 1 2 3 4 5 6; do bash seg.sh $z $r $r $1; done; done > full-$1.log 2>&1; echo END >> full-$1.log
