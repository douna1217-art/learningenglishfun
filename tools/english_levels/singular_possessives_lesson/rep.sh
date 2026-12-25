# rep.sh: all scenes at all sizes, two browsers at a time -> rep.log
cd /tmp/claude-0/s/080531626677/scratchpad/hfl; rm -f rep.log
(for g in 0 1 2 3 4 5 6; do bash seg.sh laptop $g $g 9901; bash seg.sh tablet $g $g 9960; done >> rep.log) &
(for g in 0 1 2 3 4 5 6; do bash seg.sh phone $g $g 9902; bash seg.sh wide $g $g 9902; done >> rep.log) &
wait; echo END >> rep.log
