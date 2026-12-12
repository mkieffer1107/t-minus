#!/bin/bash
# A close-up of a harness page made by shot.sh.
#   OUT=/some/scratch/dir docs/handoff/craft-apollo/zoom.sh <name> <x,y,w,h in page px> <suffix> [zoom-scale] [query, e.g. t=12.4]
# With a query the animation is frozen at that second; without one the page is captured with motion off (the still).
D="${OUT:-/tmp/craft-apollo}"
CAP="$HOME/.claude/skills/anatomy/scripts/capture.mjs"
q=""; [ -n "$5" ] && q="?$5"
red="--reduced"; [ -n "$5" ] && red=""
node "$CAP" "file://$D/$1.html$q" --width 1440 --height 900 --scale 1 --wait 700 $red --select '#stage' --zoom $2 --zoom-scale ${4:-3} --out "$D/$1-$3.png" 2>&1 | grep -v "^clip\|console: clean\|^saved"
exit 0
