# check systems-1: space-environment, space-power, orbital-data-centers

Blind part: two variants of every new problem and all the stops, solved from the prompts alone. **66 answers, 66 agreed, 0 differed.** No key was wrong. After the changes below, `pick-the-altitude` and `same-bus-at-mars` were solved again from their prompts in twelve variants each, and all agreed. All three lessons: `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, spelling clean, `arith.ts` clean apart from unit steps.

## space-environment (22 agreed, 0 differed)

Fixed:
- `pick-the-altitude`: the debris column was 5 to 25 times too low for pieces over 1 cm (12 × 10⁻⁶ per m² a year at 800 km). NASA's and ESA's models give about 1.3 × 10⁻⁴ and 3 × 10⁻⁴ there. The column is now 10, 25, 50, 200, 80, 35 (× 10⁻⁶, before the ±40% scatter), which lies between the two models at each height, and the limit on the chance went from about 0.1% to 0.6–1.5% to match. The solution now says the chance is "very nearly" N.
- `pick-the-altitude`: the dose alone gave the right answer in 51% of variants. Now it's 27–30%. Leaving out only the oxygen still works in two thirds. "None will do" is right in a third.
- `wall-around-the-box`: the dose table is now plainly "the radiation analysis for this satellite".
- Objective 1 said "find how hot a box gets", which nothing asks. It now says what `passed-on-the-bench` asks.

## space-power (20 agreed, 0 differed)

Fixed:
- `same-bus-at-mars`: looking only at the array was right in 63% of variants. The battery's range is narrower now, and array and battery each set the limit about half the time.
- `minutes` was 105. The brief's rule gives 95, so it's 95.

## orbital-data-centers (24 agreed, 0 differed)

Fixed:
- `nobody-to-fix-it`, step 2: "fail at 11% a year" can be read as 11% lost after a year, which is a slightly different λ, and that answer was refused in half the variants. The prompt now gives λ itself.
- `how-often-to-save`, step 4: more computers bring more interruptions, and a reader who counted that was refused in 91% of variants. The prompt now says to leave it out.

## The figures written from memory

| Figure | Result |
|---|---|
| Debris over 1 cm by height | Wrong, corrected. Read off figures 1 and 8 of "Flux comparison of MASTER-8 and ORDEM 3.1", 8th European Conference on Space Debris, paper 11 |
| Debris law, F₁ = 3–6 × 10⁻³ and the cube | Consistent with the same paper (figure 4, the Space Station's orbit). The two models differ by a factor of ten or more at 1 mm. The prompt gives it as "the debris model for this orbit" |
| Plain wall 4.5 times the fragment | Confirmed. The Cour-Palais equations in NASA's memo SN3-91-25 (NTRS 19920010785), with t = 1.8 P, give 4.2 to 4.5 for soft aluminum alloy at 10 km/s |
| Bumper a quarter of the fragment | Confirmed: 0.25 d, same memo |
| Wall behind it as thick as the fragment | By my own sum from the standard rear-wall equation it's about twice what's needed with a 10 cm gap. On the safe side |
| Shield brackets, 3–6 kg/m² | No source found. The prompt gives it as this design's figure |
| Dose at geostationary orbit | No table found. ECSS-E-ST-10-04C says only "hundreds of kilorads" in some orbits. Now plainly the satellite's own analysis |
| Dose by height in low orbit | One point checked: a SPENVIS run for Solar-B gives 1.6 krad a year behind 3 mm, which fits the 600 and 800 km rows. The 1,000 and 1,200 km rows aren't confirmed. The prompt calls them estimates |
| Generator losing 4% a year | Confirmed. NASA's planning range for this generator is 3.8 to 4.8% |
| Array joint with electronics, 3–9 kg | Confirmed. Makers' data sheets give 1.4 to 7.9 kg for the joint, and 0.8 kg for a small one's electronics |

## Still in doubt

- `collision-probability` (an older problem, not changed) uses 1 to 10 × 10⁻⁶ per m² a year for pieces over 1 cm. By the same paper that fits only the lowest orbits, around 400 km.
- `what-it-can-really-run`: looking at only the array, or only the radiator, is right in about 59% of variants, because in a fifth of them the claim holds. Getting it under half would mean dropping that outcome.
- `one-weak-wing`: assuming the joint has slipped is right in about half, which is the best a two-way choice can do.
