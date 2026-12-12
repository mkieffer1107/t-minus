#!/bin/zsh
# usage: review.sh <lesson-id> [extra voice-check flags]   — checks + the lesson's prose without problem blocks, tables and alt text
cd "$(dirname "$0")/../../.."
R=docs/rewrite
L=$1; shift
F=$(grep -E "^(DONE )?$L " $R/ORDER.txt | awk '{print $NF}')
echo "== $L ($F)"
bun run check --lesson $L 2>&1 | tail -1
bun scripts/voice-check.ts "$@" $R/baseline/content $L 2>&1 | grep -v 'em dashes' | head -8 | cut -c1-260
bun scripts/voice-lint.ts $L | sed -n '2,16p' | cut -c1-200
echo "-- sample (o opening, N has a number the old lesson lacked, s every 4th other paragraph); pass FULL=1 for everything"
if [ -n "$FULL" ]; then
awk 'BEGIN{skip=0;fm=0} /^---$/&&fm<2{fm++; next} fm<2{next} /^```problem/{skip=1; getline; print "   [problem " $0 "]"; next} /^```code-step/{skip=1; print "   [code-step]"; next} skip&&/^```$/{skip=0; next} skip{next} /^\|/{next} /^::figure/{print NR": " substr($0,1,150) "…"; next} NF{print NR": "$0}' $F
else
bun $R/tools/sample.ts $R/baseline/$F $F
fi
