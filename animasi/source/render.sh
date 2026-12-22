#!/bin/bash
# bash render.sh <first frame> <end frame> <output.mp4> [work dir]   renders in parallel, then adds Audio Final.wav untouched
set -e
F0=$1; F1=$2; OUT=$3; T=${4:-potongan}; mkdir -p "$T"; N=${CHUNK:-60}; rm -f "$T"/p_*.mkv
export T; seq $F0 $N $((F1-1)) | xargs -P ${JOBS:-6} -I{} bash -c 'set -eo pipefail; a={}; b=$((a+'$N')); [ $b -gt '$F1' ] && b='$F1'; node render.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast "$T/p_$(printf %05d $a).mkv"'
for f in "$T"/p_*.mkv; do C=$((${C:-0}+$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f"))); done
[ "$C" = $((F1-F0)) ] || { echo "FRAME HILANG: $C"; exit 1; }
(cd "$T"; for f in p_*.mkv; do echo "file '$f'"; done > daftar.txt)
SS=$(python -c "print($F0/30)"); D=$(python -c "print(($F1-$F0)/30)")
ffmpeg -v error -y -f concat -safe 0 -i "$T/daftar.txt" -ss $SS -t $D -i "../../Audio Final.wav" -map 0:v -map 1:a -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -t $D -movflags +faststart "$OUT"
