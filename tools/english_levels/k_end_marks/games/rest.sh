for s in phone tablet laptop wide; do for g in 1 2 3 4; do SIZE=$s OUT=o_$s G=$g node t.js; done; done
node touch.js; node replay.js; node jump.js
echo PAUSE; for g in 1 2 3 4; do G=$g node pause.js; done
echo MASH; for g in 1 2 3 4; do G=$g node mash.js; done
echo WILD; for g in 1 2 3 4; do MODE=wild G=$g node mash.js; done
for s in phone laptop; do SIZE=$s node song.js; done
node es.js | head -1; echo END
