#!/bin/bash
# usage: stills.sh sec1 sec2 ...  -> out/still_<sec>.png
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
mkdir -p out
for s in "$@"; do fr=$(python3 -c "print(int(round($s*12)))"); npx remotion still src/index.ts Ep06 out/still_$s.png --frame=$fr --browser-executable=$B --log=error --scale=0.5; done
