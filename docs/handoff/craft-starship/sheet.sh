#!/bin/zsh
# Looks at reference pictures from ringwatchers.com without saving them: writes a small page that shows
# them one under another and takes a screenshot of that page with headless Chrome.
#
#   sheet.sh <out-dir> <name> <width px> <id.ext> [<id.ext> ...]     ->  <out-dir>/<name>.png
#
# <id.ext> is an image id as images.py prints it (for example 34fd9d73-c31f-4fec-8a61-c0201f55487a.jpg).
# Two or three pictures to a sheet at 900 to 1100 px keeps them large enough to measure from.
# <out-dir> must be in your scratch folder, never in the repository: the pictures are other people's photographs.
out=$1; name=$2; width=$3; shift 3
mkdir -p "$out"
{
  echo '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#222}img{display:block;width:'$width'px;margin:0 0 6px 0}</style><div id="sheet" style="width:'$width'px">'
  for id in "$@"; do
    echo '<img src="https://api.ringwatchers.com/images/'${id%.*}'-large.'${id##*.}'">'
  done
  echo '</div>'
} > "$out/$name.html"
node ~/.claude/skills/anatomy/scripts/capture.mjs "$out/$name.html" --width $width --height 900 --scale 1 --wait 7000 --select "#sheet" --out "$out/$name.png" 2>&1 | tail -3
