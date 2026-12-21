# orbits-2: finishing pass

Batch: the last eight lessons of `content/10-orbits` (rendezvous to lab-orbit-sandbox), their drawings, `glossary-orbits-2.yaml` and `glossary-orbits-3.yaml`.
"Before" and "after" counts are variants with a printed line that is false by more than the rounding of the figures shown, over the whole parameter grid. Beside `arith.ts` I recomputed every printed step of each numeric problem from the numbers printed just before it, which also covers steps the scanner cannot read (formulas in symbols, arithmetic spread over a sentence).

## rendezvous
Finished.
- **Consistency.** N21: `$\boldsymbol\omega = n\hat z$` in the derivation is now `n\hat{\mathbf z}`. "round" → "around" for motion, 9 places.
- **Last pass's edits, repaired: 1.** The two-lap example printed 43 m/s a burn and "the pair costs 86 m/s"; the true figure is 86.65. The chain is now carried in seconds (T = 5553.5 s, T_ph = 5460.9 s, a = 6702.5 km, v_a = 7.6253 km/s, 0.0433 km/s a burn), every line holds, and it ends on 87 m/s, which is what the `phasing-dv` problem gives for the same numbers (86.7). The other edits (Mars μ, "spacecraft climbs", "Dr. Rendezvous", the parentheses in `prograde-push`, `gemini-explained` moved to "Pushing off from the target") read right in place and are kept.
- **Printed arithmetic, 4 problems.**
  - `catch-up-time`: "5° × π/180 / 2.555 × 10⁻⁶ = 34,150 s" (959 of 2,816 false). The rate is printed to five figures and the line ends in ≈: 0 false. The rate itself could not be got by subtracting the two printed mean motions, so the text now says "The two are nearly equal, so subtract before you round."
  - `phasing-dv`: "5553.5(1 − 4/1440) = 5538.0" (32 of 80 false; the semi-major axis and the speed after it 17 and 13 of 80). ≈ in the three lines: 0 false. The total could not be got from the two printed speeds (up to 0.9% off); the solution now says to keep all the digits until they are subtracted.
  - `lower-orbit-drift` (quick): "3π × 100 m × 1 = 0.942 km" (195 of 195, a missing factor of 1000). The offset is now printed in km.
  - `radial-loop`: Δv/n printed to four figures, so that four times it is the printed length.
  - In the ISS example the divisor 1.131 × 10⁻³ s⁻¹ is in parentheses.
- **Wrong drawing.** `rendezvous-lvlh-frame.svg` drew z "out of the page". With x up and the flight to the right, x × y (and the orbit normal, and the ω = nẑ of the text) points into the page. The symbol is now a circled cross, the label, the title and the lesson's alt text say "into the page".
- **Broken drawing data.** The path of the 2:1 ellipse in `rendezvous-free-drift.svg` ended in stray words ("half 358.0,120.0 rad top …") left from a script; removed. The lower-orbit arrow is now 3πΔx long at the drawing's scale (it was 4% too long).
- **Also.** The second prompt of `phasing-dv` said the target is "ahead in the same orbit" without saying ahead of whom: "ahead of the chaser".

## perturbations
Finished.
- **Consistency.** Mars's 3,396 km is called the equatorial radius in all four prompts that show it. "round" → "around" (or dropped, where "turns the orbit round" could be read as "reverses"), 19 places, with the caption, alt text, title and label of the bulge drawing. The density table was already right (constants, D1).
- **Last pass's edits.** All read in place and kept (cos i = −0.1424; "about a meter per second at a time"; the reboost sentence; the second prompt of `rank-perturbations`).
- **Printed arithmetic, 4 problems.**
  - `sso-inclination`: "2π/(365.2 × 86,400) = 1.9911 × 10⁻⁷" (16 of 32 false): the year is printed as 365.24 (Mars 686.98), in the prompts too. The cos i line (12 of 32) ends in ≈, because J₂ is shown to four figures.
  - `nodal-rate` (quick): the rate was printed to four figures, which the prompt's four-figure J₂ cannot give (1,098 of 2,318 differ, by up to 4.6 in the last figure). Printed to three figures; the step to degrees per day says "before rounding".
  - `apsidal-molniya`: the bracket and the daily drift are printed to four figures, so that the yearly drift follows from them (17 of 42 did not).
  - `reboost-budget`: "7669²" → "7668.6²", and the line ends in ≈ (160 of 630 false before, 0 after).
  - Prose: "360°/365.24 days = 0.9856° per day" (0.98565) ends in ≈.
- **Fact.** Molniya satellites were said to fly at "exactly 63.4°". The first ones flew at about 65° (launch tables for 1965–69), so: "at close to 63.4°".

## orbit-zoo
Finished.
- **Consistency.** Molniya 500 → 39,900 km in the table, the alt text, the drawing's title and label, and glossary-orbits-3; the ellipse in `orbit-zoo-to-scale.svg` is redrawn for it (it was drawn for 600 to 39,800: now 501 to 39,867 km at the drawing's 221.9 km a pixel) and its leader line follows. Walker $T$: "(here $T$ is a count, not the period of the sections before)", the same in the recap and in the hint of `walker-phasing`. Starlink: "(During 2026 SpaceX has been lowering these satellites to about 480 km.)" after the one mention of the first shell; the plan (4,400 satellites, 550 to 480 km, over 2026) checked on the web. `sync-orbit-altitude`: "equatorial radius" in the second prompt. "round" → "around", 14 places.
- **Last pass's edits.** `leo-vs-geo` in "Covering the Earth" is right, and no prose points to its old place. The four-figure λ it introduced in `footprint-radius` made the subtraction before it false (below).
- **Printed arithmetic, 3 problems.**
  - `footprint-radius`: "90° − 30° − 52.14° = 7.865°" (46 of 147 false, by up to 5 in the last figure) and the ground distance after it (37 of 147). η and λ now have the same three decimals, and the distance is a whole number of kilometers with ≈: 0 false.
  - `constellation-lower-bound`: N did not follow from the printed fraction (33 of 66, up to 4 in the last figure: 1/0.0111 against 89.7). λ to five figures, the fraction to four, ≈: 0 false.
  - `pass-duration`: 8 near-ties of 102; ≈.
  - The other scanner hits here are false alarms: an arccosine in degrees set equal to radians, seconds to minutes, seconds to milliseconds, meters to kilometers.
- **Finished / fixed besides.**
  - Rule box: "Below about 600 km, drag brings a dead satellite down within a few years" → "Below about 500 km". The perturbations lesson's own decay law and density table give 30 to 40 years at 600 km for an ordinary satellite and about 7 at 500 km.
  - `leo-vs-geo`: the rubric and the solution gave the LEO delay as "10–30 ms", beside a GEO figure that is light travel alone; the lesson works out 7.3 ms overhead and 15 ms at the edge. Now "about 7–15 ms (light travel alone, in both cases)".
  - "Two degrees of a 42,164 km circle" → "of a circle of radius 42,164 km".

## interplanetary
Finished.
- **Consistency.** The phase angle is `\varphi` (one place; the drawing has no symbol for it). "round" → "around", 5 places. Mars's 3,390 km is the mean radius here, as ruled; Saturn 9.537 AU and Mars μ were right.
- **Last pass's edits.** The sandbox sentence and the five-figure speeds of `oberth-saving` are kept; the five figures were not enough for its two sums (below).
- **Printed arithmetic, 5 problems.**
  - `hohmann-vinf`: "|27.29 − 29.78| = 2.50" (3 of 4 false). Speeds to five figures, v∞ to four: 0 false.
  - `departure-burn` (quick): "11.29 − 7.669 = 3.62" (71 of 225 off by one in the last figure). Speed after the burn to five figures, ≈: 0 false.
  - `oberth-saving`: plan A 22 and plan B 40 of 147 off by one; ≈.
  - `phase-angle`: "½ × 365.26 × 3.101^{3/2} = 997.5" (997.3), "365.26 × 1.524^{3/2} = 687.0" (687.2), "360° × 146.1/224.7 = 234.0°" (234.1); all 3 variants had one. The orbits are printed as the code has them (1.5237, 5.2029, 0.7233 AU), the semi-major axis as the fraction, the times to five figures: 0 false.
  - `mars-capture`: 13 near-ties of 189; the subtraction is now written out, with ≈.
  - Prose: "gaining 210°, at 0.46° a day. That's about 454 days" (210/0.46 is 457). 454 is right and the Mars capstone uses it, so the unrounded figures are given: "or, before rounding, 209.7° at 0.4616° a day".
- Every other number in the lesson and its worked examples recomputed: right.

## lamberts-porkchop
Finished.
- **Consistency.** Nothing in the constants touches it. "round" → "around" and "half-way" → "halfway" (the course's spelling), 6 places.
- **Last pass's edits.** `transfer-angle` at the end of "Faster than Hohmann" is right (its sum is worked in that section's example, which also names Type I); no prose points to its old place. The sandbox and porkchop-figure sentences read right and are kept.
- **Printed arithmetic, 1 problem and the worked example.**
  - `c3-to-burn`: "11.27 − 7.669 = 3.61" (3 of 17 off by one). Speed to five figures, ≈: 0 false.
  - The worked cell: "√(0.044/2.480) ≈ 0.133, which gives β = 0.266" (0.133 gives 0.267, and 2.480 − 2.437 is 0.043). The chord, semi-perimeter and semi-major axis are printed to five figures (2.4368, 2.4804, 1.2402 AU), the root is √(0.0436/2.4804) ≈ 0.1326, and β follows.
- I solved the worked cell with my own Lambert solver: a = 1.292 AU, e = 0.226, C₃ = 10.2, v∞ at Mars 3.94 km/s, t_m = 252 days, t_p = 107 days, all as printed.

## gravity-assist
Finished.
- **Consistency.** The radii shown in prompts are called equatorial (they all are): `turning-angle-calc` twice, `required-periapsis`, `flyby-dv`. "round" → "around", 3 places and one drawing title.
- **Last pass's edits.** `rp < 1e7`, the Jupiter example (13.057, 7.414, 5.643) and `why-venus-to-the-sun` in "The velocity triangle in numbers" are right and kept. The five-figure periapsis it gave `required-periapsis` made that line worse (below).
- **Printed arithmetic, 4 problems.**
  - `required-periapsis`: "(1.743 − 1)/8.5² × 1.267 × 10⁸ = 1,302,300" (231 of 256 false, by up to 26 in the last figure, because e − 1 keeps few figures). The step is now shown from the numbers in the prompt, (1/sin(δ/2) − 1) × μ/v∞²: 0 false. The altitude after it ends in ≈.
  - `speed-after-flyby`: δ from the printed e (139 of 221 false, up to 0.3°), 180° − δ (133 of 221), and "1 + 285,968 × 8.5²/1.267 × 10⁸", which reads as a division by 1.267 only (all 221). Now a proper fraction, e to five figures, both angles to one decimal with the subtraction shown, the speed to three figures: 0 false.
  - `turning-angle-calc`: 8 of 95 off by one; e to five figures, ≈.
  - `flyby-dv`: the same division by 1.267 (15 of 45) and 4 off by one; a proper fraction, e to five figures: 0 false.
- **Finished / fixed besides.** The hyperbola drawing's title and alt text had a raw "r_p". The aphelion of the worked flyby (19.3 AU), the 18.5 km/s to escape and the table of largest velocity changes recomputed: right.

## three-body
Finished, with the whole editor's read (it had had none).
- **Consistency.** The Moon's mass 7.342 → 7.346 × 10²² kg in `l4-stability` (its Routh quantity goes from 0.3239 to 0.3241; the verdict is the same). 6,371 km in `l2-eclipse` is an angular size and stays. "round" → "around", 13 places and one drawing title.
- **Open items settled.**
  - Lucy "is visiting some of them" → "NASA's Lucy spacecraft is on its way to some of them, with its first flyby due in August 2027" (NASA blog, 28 Oct 2026: Eurybates on 11 Aug 2027).
  - `why-halo` rubric: "a periodic halo orbit makes that cheap" → "a spacecraft needs station-keeping there either way, but a halo orbit is a natural path around the point and takes only a few m/s a year to hold" (JWST budget 24.88 m/s for 10.5 years, about 2.4 a year). The bonus line credited the offset with keeping the Earth, the Moon and the Sun on one side of the sunshield; that is true of any place near L2, so it now says they "all still stay on one side".
  - The recap's "cheap arrival and upkeep" is what the lesson says, with numbers, so it stays.
- **Facts out of date or wrong.** The Gateway aside: "NASA's planned lunar Gateway uses…" → "NASA planned to fly its lunar Gateway station, on hold since March 2026, in…" (NASA paused it on 24 March 2026). Its closest pass was "roughly 3,000 km over the Moon's north pole"; that is the distance from the Moon's center. NASA's reference orbit passes at 1,460 to 1,820 km altitude, mean 1,630: "roughly 1,600 km". SOHO is still observing (its site shows data of December 2026), so that sentence stays.
- **Placement.** hill-radius (quick) and hill-expression in "The distance to L1 and L2", l4-stability and efolding-drift in "Stable and unstable points", l2-eclipse and why-halo in "Halo orbits…": all right. No prose points at a problem; no raw subscripts outside math; both prompts of hill-radius and why-halo fit their solutions; no negative values.
- **Last pass's edit** (the pointer to "one of the problems below" removed) reads right.
- **Printed arithmetic.** `l4-stability` had 1 false variant of 4 (27 × 0.01214 × …); the new mass removes it. `efolding-drift` has 6 near-ties in 1,400, left.
- **Checked by computing:** L1 and L2 for both pairs in the table (1.4915 and 1.5015 million km; 58,018 and 64,514 km), the 23-day e-folding time (22.95 and 23.40 days), μ = 0.03852 and M/m = 24.96, the table of mass ratios, the points drawn in `three-body-potential.svg`. In `three-body-balance.svg` the "difference" arrow was 44 long where the two pulls differ by 42; fixed.

## lab-orbit-sandbox
Finished, with the whole editor's read (it had had none). Every number the lab quotes from its simulators was compared with the model itself (`_orbit-core.ts`, `_orbit-sim.ts`, `_orbit-helio.ts`, run with `bun`).
- **Consistency.** The mean radius: "(The sandbox measures altitude from the Earth's mean radius, 6,371 km, as the first orbit lessons did, so this orbit's radius is 6,771 km, not the 6,778 km of the last few lessons.)" after the 92 minutes. The year 365.25 → 365.26 days in the synodic sum and in `mars-phase` (no printed result changes; Jupiter's "2.731 yr = 998 days" now holds, it was 997). "a 1000 km" and "a 5000 km" → "a 1,000 km", "a 5,000 km" in the names of `hohmann-first-burn`'s cases; no separator is a space any more. "round" → "around", 11 places.
- **Last pass's edits.** The strip sentence ("the same loops and drifts that the Clohessy–Wiltshire equations gave") is right: the strip draws the exact relative motion in the target's frame, and its loops have the shapes that lesson derived. The shortcut paragraph (0.6 m/s for 10 km: 0.601) and "the shortcut just after this step" are right. Kept.
- **Placement.** The six problems sit in the sections that teach them. Only `apo-after-prograde` is quick; the one sentence that points at a problem points at it. It said 765 km is "a number you'll work out for yourself" there, but the check draws its own burn: "the kind of number".
- **Said of the simulator what it does not show.**
  - "The panel shows three numbers": h and the energy drift are in the bottom right corner of the drawing. Now said so.
  - "the first 100 m/s … lifts the top by roughly 370 km" beside "about 765 km" (from 400): the model gives 365, 390, 418, 449 km for the first four steps of 100 m/s. "about 365 km".
  - "3,857 m/s, made of 2,399 m/s … and 1,457 m/s" adds up to 3,856. "2,399.4 … 1,457.2" (3,856.6, which the panel shows as 3,857).
  - RK4's drift "too small to see here": the drawing prints it. "far too small to see in the orbit itself".
- **Wrong or misleading.**
  - After a second Hohmann burn 20 minutes early "you'd need a burn with a radial component". Two tangential burns at the new apsides also do it, and for less (GEO: 365 to 370 m/s in one burn, about 180 in two), and the step just above tells the reader to correct "at an apsis". Rewritten with both; "the whole reason the Hohmann burns sit at the apsides", contradicted by the next sentence, is "why".
  - "For mission tools that have to run for a long time, engineers use either an analytic Kepler step like this one or a symplectic integrator" disagrees with the numerical-integration lesson, and an exact Kepler step cannot carry the bulge or drag. Now: mission tools integrate, with high-order methods that adjust their step; very long runs use a symplectic integrator.
  - "Thrusting toward something raises your orbit" → "something ahead of you" (toward something behind, it lowers it).
  - Recap: "A Hohmann transfer is two prograde burns" → "A Hohmann transfer to a higher orbit".
  - `phasing-burn`: a periapsis of 274 to 350 km is "safely above the dense atmosphere", not "above the atmosphere" (the perturbations lesson finds drag at 400 km); the same words as in rendezvous.
- **Printed arithmetic, 5 problems** (the scanner saw only the last two; the others print formulas in symbols).
  - `phasing-burn`: "7.673 − 7.644 → 28.74 m/s" (29; all 4 variants false). Period, axis and speeds to five figures, the burn to three: 0 false.
  - `hohmann-first-burn`: "8.590 − 7.673 → 917.8 m/s" (917; all 4 false, two of them by more than one unit). Speeds to five figures: 0 false.
  - `apo-after-prograde` (quick): a did not follow from the printed speed (10 of 15), nor r_a and z_a from a (9 of 15). Speeds and a to five figures, ≈, altitudes in whole kilometers: 0 false.
  - `mars-phase`: "180° − 360° × 0.7089/1.881 = 44.4°" (44.3), while the lesson, the planner and the interplanetary lesson say 44.3° or 44°. It ends in "≈ 44°" (79°, 97°). Its last sentence, "For Mars these are the course's figures…", followed Ceres's and Jupiter's numbers too: now "(For Mars, the interplanetary lesson found 259 days and about 44°.)"
  - `trim-drift`: 2 near-ties of 19; three figures, ≈.
  - Prose: "360/0.46 ≈ 780" (782.6) → "0.462" (779).
- **Checked against the model and right:** 7.67 km/s and 92.4 min; 100 m/s → 764.9 km; radial burns move both apsides (313 and 489 km); Euler +18.6% in energy on the first lap (1,500 km of semi-major axis), RK4 1.0 × 10⁻⁹; 5 h 17 min; the 1% and 5% limits; a 3° phasing lap with 21.5 m/s ends 131 m from the target, at rest; the chaser first falls back 8.6 km, gains from 0.11 of a lap on, and is 46 km below and faster than the target after a quarter; Mars: 2.94 km/s, 258.9 days, 44.3°, sphere of influence 577,227 km, 2.08 million km a day, dips 780 days apart; window on day 300 at 2.94, 306 at 4 and 311 at 5 km/s, narrower (7.5 days within 2 million km, then 1.5 to 2), with a second dip (451 and 591 days in flight).

## glossary-orbits-2
Finished, every entry read, every number recomputed.
- Latitude `\varphi` → `\phi` in `launch-azimuth` (5 places). "manoeuvres" → "maneuvers" in the file's comment. The last pass's two edits (≈ in the Hohmann sum; "never more than about 8%", the limit is 8.0%, near a radius ratio of 57) are right.

## glossary-orbits-3
Finished, every entry read, every number recomputed.
- `molniya-orbit`: 500 km and 39,900 km (a = 26,562 km gives 39,868); "the northern hemisphere, where the satellite spends about eight hours of each orbit" (it is north of the equator for about eleven) → "The satellite spends about eight of the twelve hours near it", the apogee.
- `low-earth-orbit`: the upper edge is not set by the inner Van Allen belt, which begins around 1,000 km; reworded as the constants file says.
- `walker-constellation`: Starlink's first shell "at 550 km" → "deployed at 550 km".
- `halo-orbit`: "Lissajous orbit" is no longer an alias. The page printed "also: Lissajous orbit" above a text that calls it a different, quasi-periodic family, and no lesson uses the word. The Gateway station is "on hold since March 2026".

## Left as they are
- `efolding-drift`: 6 near-ties of one unit in 1,400 variants (below what the ruling asks to fix).
- `lab-orbit-sandbox`: "nearly 20% in energy … more than a thousand kilometers of height" (18.6%, about 1,500 km): true, and the text is a rough statement.
- `hohmann` in the lab gives 3,857 m/s and orbital-maneuvers 3,854: the two radii, which the new sentence explains.

## Lessons not finished
None.

## Changes wanted in files that are not mine
None needed. `launch-windows` and `oberth-plane-changes` (orbits-1) still wrote latitude as `\varphi` when I changed the glossary; the ruling covers them. The one fault I found in a figure (the sandbox grayed out "At apoapsis" after a burn under 0.39 m/s, which the lab asks for) was fixed by its owner while I was working (`_orbit-core.ts`, e < 10⁻⁵); I checked that every burn the lab asks for can now be planned.

## Sources for facts changed
NASA Lucy blog, 28 Oct 2026 (first Trojan flyby 11 Aug 2027); space.com, foxweather.com and spaceflightnow.com, March and August 2026 (Gateway paused); a 2020 NASA study of the Gateway's near-rectilinear halo orbit on NTRS (lowest altitude 1,458 to 1,820 km, mean 1,629; period 6.56 days on average); the planned JWST station-keeping of 24.88 m/s for 10.5 years (Dichmann et al., as quoted in a paper on arXiv; I read these last two in search results, not in the papers themselves); space.com and ispreview.co.uk, 2026 (Starlink shell lowered from 550 to 480 km); fplib.org and Wikipedia launch tables (early Molniya inclinations, 64 to 65.3°).
