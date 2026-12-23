# runs.sh SIZE PORT seg...   (seg = FROM-TO)
S=$1; P=$2; shift 2; for x in "$@"; do bash /tmp/claude-0/s/080531626677/scratchpad/mpl/map/seg.sh $S ${x%-*} ${x#*-} $P; done
