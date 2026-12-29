# mt.sh out.png cols files...: contact sheet of the stage part
o=$1; c=$2; shift 2; montage -label '%t' "$@" -crop 960x600+0+60 +repage -geometry 460x -tile ${c}x "$o"
