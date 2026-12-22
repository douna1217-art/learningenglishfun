(for a in "phone 0 1" "phone 2 2" "phone 4 4" "phone 6 6" "tablet 0 1" "tablet 2 2" "tablet 4 4" "tablet 6 6" "wide 0 1" "wide 2 2" "wide 4 4" "wide 6 6"; do bash seg.sh $a 8931; done)&
(for a in "phone 3 3" "phone 5 5" "phone 7 7" "tablet 3 3" "tablet 5 5" "tablet 7 7" "wide 3 3" "wide 5 5" "wide 7 7"; do bash seg.sh $a 8941; done)& wait
