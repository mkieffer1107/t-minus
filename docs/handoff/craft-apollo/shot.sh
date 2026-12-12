#!/bin/bash
# Builds a trial drawing and captures it, still, in place over the Earth at 1440 x 900.
#   OUT=/some/scratch/dir docs/handoff/craft-apollo/shot.sh <name> [apollo.ts flags...]
# Writes <name>.svg, <name>.html and <name>-still.png into $OUT (default /tmp/craft-apollo), which must already hold
# earth-1440.png from earthplate.mjs. HARNESS="--x .62 --y .58 --pw .6 --ph .7" tries another placement.
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
D="${OUT:-/tmp/craft-apollo}"
CAP="$HOME/.claude/skills/anatomy/scripts/capture.mjs"
mkdir -p "$D"
name=$1; shift
(cd "$ROOT" && bun scripts/craft/apollo.ts --out "$D/$name.svg" "$@" | sed -n 2p)
bun "$HERE/harness.ts" "$D/$name.svg" "$D/$name.html" $HARNESS >/dev/null && node "$CAP" "file://$D/$name.html" --width 1440 --height 900 --scale 1 --wait 600 --reduced --select '#stage' --out "$D/$name-still.png" 2>&1 | grep -v "^clip\|console: clean\|^saved"
exit 0
