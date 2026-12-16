#!/bin/bash
# Renders the full episode in parts (video only), then joins them and lays the original MP3 under it.
set -e
cd "$(dirname "$0")"
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
TOTAL=$(python3 -c "print(round(2120.11*12))")
PART=3200
mkdir -p parts
npx remotion bundle src/index.ts --out-dir=build --log=error >/dev/null 2>&1 || true
i=0; s=0
while [ $s -lt $TOTAL ]; do
  e=$((s+PART-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1))
  f=parts/p$(printf %02d $i).mp4
  if [ ! -f $f ]; then
    echo "$(date +%T) part $i frames $s-$e"
    npx remotion render src/index.ts Ep06 $f.tmp.mp4 --frames=$s-$e --muted --browser-executable=$B --concurrency=4 --crf=20 --scale=0.6667 --log=error
    mv $f.tmp.mp4 $f
  fi
  i=$((i+1)); s=$((e+1))
done
ls parts/p*.mp4 | sed "s/^/file '/; s/$/'/" | sed "s#file 'parts/#file '#" > parts/list.txt
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i parts/list.txt -i public/vo.mp3 -map 0:v -map 1:a -c:v libx264 -crf 27 -preset medium -tune animation -r 24 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/Why_People_Stay_in_Situations_They_Hate_720p.mp4
echo "$(date +%T) DONE"
