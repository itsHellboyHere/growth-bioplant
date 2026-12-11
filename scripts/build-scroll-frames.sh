#!/usr/bin/env bash
# "हाथ से बाग़ तक" scroll-scrub ke frames — Grok ki 10s video se
# Input:  media-src/scroll-raw/scroll-16x9.mp4 (1280x704, 24fps, 241 frames)
# Output: public/scroll/d/001.webp…  (desktop 16:9, 1120x630 — crop ka asli size, upscale nahi)
#         public/scroll/m/001.webp…  (phone 4:5 beech se, 512x640)
# - Neeche ka hissa crop: Grok watermark (neeche-right kone mein) hat jaata hai
# - Har 4th frame = 60 frames; canvas beech ke frames crossfade karta hai → smooth
# Chalao: bash scripts/build-scroll-frames.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=media-src/scroll-raw/scroll-16x9.mp4
OUT=public/scroll
mkdir -p "$OUT/d" "$OUT/m"
rm -f "$OUT"/d/*.webp "$OUT"/m/*.webp

PICK="select='not(mod(n\,4))',setpts=N/TB,hqdn3d=2:2:5:5"
# Desktop: 1120x630 (16:9) upar se — watermark wali neeche ki patti bahar
ffmpeg -v error -y -i "$SRC" -vf "$PICK,crop=1120:630:80:0" -vsync vfr -frames:v 60 -c:v libwebp -quality 40 -compression_level 6 "$OUT/d/%03d.webp"
# Phone: 504x630 (4:5) beech se
ffmpeg -v error -y -i "$SRC" -vf "$PICK,crop=504:630:388:0,scale=512:640" -vsync vfr -frames:v 60 -c:v libwebp -quality 44 -compression_level 6 "$OUT/m/%03d.webp"

echo "desktop: $(ls $OUT/d | wc -l) frames, $(du -sh $OUT/d | cut -f1)"
echo "phone:   $(ls $OUT/m | wc -l) frames, $(du -sh $OUT/m | cut -f1)"
