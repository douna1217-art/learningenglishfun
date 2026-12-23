S=$1; p=$2; i=0; for g in 0-0 1-1 2-2 3-3 4-4 5-5 6-6 7-7; do echo "$S ${g%-*} ${g#*-} $((p+i))"; i=$((i+1)); done | xargs -P 3 -L1 bash seg.sh
