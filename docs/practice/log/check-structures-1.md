# check-structures-1

Three lessons checked. All 58 answers worked blind (two variants of each new problem, and every stop) agreed with the key at the first try, so no key was wrong. What follows came from reading the lessons and from running my own solutions, and the likely wrong ones, over 2,000 variants. All three end at 0 errors and 0 warnings, nothing to fix in `try.ts`, 0 voice flags, and `arith.ts` clean apart from "scaled" lines, where the unit step is printed in the same line.

## stress-strain (19 agreed, 0 differed)

- `stretch-or-strength`: the stretch decided in about two thirds of the variants, so "no saving" was right that often in the last part. The longest rod is now 1.8 m, and it's 51%.
- `size-the-rod`: prints 440 and 772 MPa, not 440.0 and 772.0.
- The three stops aren't given away before they're asked. The figure ahead of the first one shows the leftover strain as a number and no formula.

## beams-bending (22 agreed, 0 differed)

- `stock-tube`: the widest tube was the answer in 85% and checking the deflection alone was right in 72% (the author's counts). The shelf now comes from ten rows picked so that A, B and C win 33, 30 and 37%, and stress alone or deflection alone is right in 48 and 52%. The lightest piece never does the job. Every row gives the same choice if the reader takes the tube's outer radius for the stress.
- `gauges-on-the-arm`: the trolley was "near the outer end" but could be 4.5 m out on an 8 m arm. Now "on the outer half", which is always true.
- `boom-out`: whether the 1,300 kg includes the boom isn't said. It never changes the answer (2,000 variants), so I left it.

## pressure-vessels (17 agreed, 0 differed)

- `bottom-of-the-tank` contradicted the fluids lesson. It had a first stage whose oxygen tank was loaded hardest late in the burn in 38% of variants. Fluids now has the reader show that this can't happen in a stage flying alone at steady thrust, because the depth falls faster than the g-load climbs. The tank is now in a core stage with solid boosters, and the second moment is just before they burn out. The solution says why that's different. Each moment is the worst in 50%.
- `pumps-or-pressure`: didn't say how big the tanks are, and `thinnest-wall-they-make`, earlier in the same practice, allows a tenth extra for gas. Somebody who did that here was marked wrong in 83%. The prompt now says the tanks are just big enough for the propellant.
- `split-around`: the water in an upright tank adds up to 0.6 bar, which could be 16% of the answer. The prompt now says to leave out its weight. In some 301 steel variants the hoop stress was past yield although "the sheet is undamaged". A `require` stops that.
- `thinnest-wall-they-make`: the shop's thinnest wall decided in 72%. Now 49% (80 to 600 kg of hydrazine, 20 to 28 bar).
- The hover on the hoop-stress link said "twice the axial stress", just before the stop that asks for the axial stress. The link has moved to the key box after it.
- Practice had six. Added the existing `pressure-fed-dv-loss` as the sixth of seven, so `exercises` gains rocket-equation and `minutes` goes from 90 to 100 (`minutes.ts`). It could put 1 t of engine and payload on 40 t of propellant, so a `require` now keeps that at a tenth or more.
- Titanium burning when struck in liquid oxygen: old NASA reports found in a web search confirm it. They also confirm the helium bottles in the oxygen tank of the Saturn V's first stage, which were aluminum. For Falcon 9 I know it but didn't look it up.

## Doubts left

- The thinnest half-sphere a shop can form (0.6 to 0.8 mm) and the pump masses (60 to 180 kg) have no source. Both are plainly the problem's own suppositions. The 1.1 kg of helium and bottle per bar per cubic meter agrees with `price-of-helium`.
- The heading "Tank mass depends on pressure times volume" hints at the third stop in pressure-vessels. Headings may not be changed, and the factor and the working are still the reader's.
- The drawing before the axial stop shows both forces and the ring's area. The reader still has to set them equal. Moving it would take it away from the hoop cut it also explains.
