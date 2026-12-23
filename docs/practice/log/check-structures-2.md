# check-structures-2

Three lessons checked: buckling, materials, vehicle-loads. All 55 answers worked blind (two variants of each new problem, and every formula stop) agreed with the key at the first try, so no key was wrong. What follows came from reading the lessons, from counting shortcuts over 600 variants of each problem, and from looking up the numbers the author wrote from memory. All three end at 0 errors and 0 warnings, nothing to fix in `try.ts`, 0 voice flags, and `arith.ts` clean on the new problems. (It still lists the correct "×10³ N/m = kN/m" line in the older `loads-margin`.)

## buckling (22 agreed, 0 differed)

Nothing changed. Derivations, catches and solutions were read line by line.

- `finish-the-strut`: buckling sets the wall in 48% of the variants.
- `vented-in-the-wind`: forgetting the rocket's weight is never accepted. `what-the-test-says`: neither forgetting the gas nor using the drawing's wall is accepted.
- `stringers-or-skin`: the stringers win in 27%, above the brief's fifth.

## materials (16 agreed, 0 differed)

- `rim-speed`: the hot case had aluminum–lithium pulled at 550 °C, which is about where 2195 starts to melt (a materials database gives 550 °C), and the lesson itself says it begins to melt not far above 500. The case is now 500 °C, with titanium at 420 to 460 MPa, which fits the lesson's "about half its strength at 500 °C". Titanium still wins at 300 °C and Inconel at 500 °C. Solved again over 400 variants: all agree, and the second-best metal is never accepted.
- `the-better-alloy`: taking the supplier's word (comparing ρ/σ_y only) was right in 61%. One more case limited by wrinkling (4 bar, 300 kN/m) brings that to 51%. Solved again over 400 variants: all agree.
- `finish-the-heat-shield`, solution: "mostly a few centimeters thick" was from memory. Two secondary sources give Shuttle tiles as 1 to 5 inches. It now says 2.5 to 13 cm, and that the steel ship is still heavier *if* the average tile is thinner than the reader's figure. That was stated flatly before, and the break-even can be as low as 71 mm.
- `proof-test-in-the-shop`, solution: that early Starship tanks were tested with liquid nitrogen is confirmed. The reason it gave ("that's why") is not, so it now only says that they were tested that way.
- `buckling` added to `prereqs`. The lesson and its problems use it throughout, and `prereqs.ts` asked for it.
- Confirmed: tile density 144 kg/m³. Inconel 718 yields at about 950 MPa at 538 °C in one data set (three heats, 869 to 1,048), against 960 to 990 at 500 °C here. Titanium loses 54% of its yield strength by 500 °C in one study.

## vehicle-loads (17 agreed, 0 differed)

Nothing changed.

- `loads-margin` wasn't in the blind marking, because its id is old. I worked it separately and the method agrees with its solution.
- `launch-day-winds`: picking the row with the most wind is right in 46%, and the launch is held in 52%.
- `heavier-satellite`: looking only at the late burn is right in 55%, only at max-qα in 45%. Neither is far from half, so I left it.
- `ten-percent-everywhere`: with the lesson's Falcon 9 masses and typical exhaust speeds, a kilogram on the first stage costs about a twelfth of a kilogram of payload. The answer's "about a tenth" is stated as an assumption and is fair.

## Doubts left

- `rim-speed`: I found no table for titanium's or aluminum–lithium's yield strength at 300 °C. The figures (600 to 640 and 130 MPa) are plausible and are presented as this problem's own test samples.
- The author's log says `catch` doesn't accept `pi`. It does now, and the lessons already use it.
