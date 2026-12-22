# crop of laptop pictures, per size: sheets.sh SIZE
F=$(ls -tr shots/$1-{ok,no,task,go}-*.png | grep -v "task-hq\|XX"); i=0; echo $F | xargs -n 24 echo > lst; while read l; do i=$((i+1)); python3 ../cjg/sheet.py sh-$1-$i.png 4 ${2:-560} $l; done < lst; ls sh-$1-*; cat lst | sed "s#shots/$1-##g;s/.png//g"
