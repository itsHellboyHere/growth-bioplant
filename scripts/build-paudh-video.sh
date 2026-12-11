#!/usr/bin/env bash
# =========================================================
# "पौध" reveal ka drone video → public/paudh/
#   drone-d.mp4 (desktop 16:9, 1120x630) · drone-m.mp4 (phone 4:5, 504x630) · posters
# - Grok watermark neeche-right kone mein → crop se bahar
# - Seamless loop: aakhri 1s pehle 1s mein ghul jaata hai (end = start, jhatka nahi)
# - ffmpeg mein libx264 chahiye (brew install ffmpeg)
# Chalao: bash scripts/build-paudh-video.sh [input.mp4]
# =========================================================
set -euo pipefail
cd "$(dirname "$0")/.."

SRC="${1:-media-src/paudh-raw/drone-16x9.mp4}"
OUT=public/paudh
mkdir -p "$OUT"

DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$SRC")
OFFSET=$(python3 -c "print(round($DUR - 2, 3))")
LOOP="[0:v]trim=start=1:end=${DUR},setpts=PTS-STARTPTS[a];[0:v]trim=start=0:end=1.04,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=1:offset=${OFFSET}"
ENC="-an -c:v libx264 -preset veryfast -crf 24 -profile:v high -movflags +faststart"

ffmpeg -v error -y -i "$SRC" -filter_complex "$LOOP,crop=1120:630:80:0,hqdn3d=1.5:1.5:4:4,format=yuv420p[v]" -map "[v]" $ENC "$OUT/drone-d.mp4"
ffmpeg -v error -y -i "$SRC" -filter_complex "$LOOP,crop=504:630:388:0,hqdn3d=1.5:1.5:4:4,format=yuv420p[v]" -map "[v]" $ENC "$OUT/drone-m.mp4"

for s in d m; do
  ffmpeg -v error -y -i "$OUT/drone-$s.mp4" -frames:v 1 -c:v libwebp -quality 70 "$OUT/poster-$s.webp"
done

ls -lh "$OUT"
