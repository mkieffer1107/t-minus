# check-math-3: numerical-integration, lab-code-integrators, laplace-transform, fourier

Blind, two variants of everything new: 83 answers, all 83 agreed with the key. No wrong key was found. The two written problems (`perfect-energy`, `cancel-the-pole`) were answered too, and their model answers hold: 926, 800 and 300 km of climb over three orbits (radius change +2.047e6 m) was rerun, and so were 0.034, 6.5 s, "eight times" and 4.4 s.

All four end with 0 errors, 0 warnings, nothing to fix in `try.ts`, 0 voice flags, and `arith.ts` clean on the new problems.

## numerical-integration (22 agreed, 0 differed)

- The altitude losses in `month-in-orbit` were recomputed with a separate RK4: 55.18, 1.719 and 0.226 m at 400 km, and the other two rows agree as well.
- Two sentences reworded for the voice flags. Nothing else changed.
- Shortcuts counted: `which-modes-stay` without the "half of the processor" never lands on the right row; `month-in-orbit` with a fourth power fails in 89% or more.

## lab-code-integrators (22 agreed, 0 differed)

- Nothing changed. The loss tables in `drag-or-integrator` follow the fifth power from the recomputed 1.72 m. The factor of about four between the orbit and the oscillator, which the author doubted, checks: the formula gives 1.707 m and the run gives 1.707 m.
- `pick-the-stepper`: Euler in 35% of variants, midpoint in 65%, RK4 never. Reading the table without scaling the errors always fails.

## laplace-transform (20 agreed, 0 differed)

- The fourth stop asks for a product that the opening of the lesson has already announced ("multiply the three fractions together"). The lines before it now say that this was claimed and not shown, and ask the reader to work it out from "the output of the first box is the input of the second".
- `valve-then-pump`: the last solution recommended where to spend the money, which nobody had asked. That sentence is gone. The comparison with a faster pump stays (it wins in every variant).
- `hard-over`: the solution now says where the inverse of 1/s² comes from, since the table has no row for it.
- Two glossary links for the voice flags.

## fourier (19 agreed, 0 differed)

- `moving-peak`: adding the sample rate to the peak was right in 90% of variants. The sample rates are now 5, 6 and 8 kHz and a single fold is allowed, so no guess is right in more than 40%. Solved again from the printed numbers for 800 variants, and only one multiple of the shaft speed fits each time. (A blind answers file from before this change will differ on it.)
- `one-filter-enough`: "the best cutoff you can choose" could be read two ways, and the solution itself ended by preferring a higher one. It now asks for the smallest hum you can get while the motion still comes through.
- `quiet-thruster`: the last solution said some force comes back if the arrays' frequency drifts. With the period fixed there's no force between the harmonics, so that was wrong. It now says that a valve closing late brings it back.
- `switching-near-a-mode`: the force was on the mast's foot, where a steady force wouldn't bend the tip. It's now on the mast.
- First stop: the general form 2A(1 − cos πk)/(πk), correct for whole k, was marked wrong with no comment. It now gets a reply.

## Left, or for somebody else

- `bun docs/practice/tools/prereqs.ts` still lists an earlier lesson to add for each of the four: gravitation (numerical-integration, lab-code-integrators), rotational-dynamics (laplace-transform), forced-response (fourier). I left `prereqs` alone.
- Nothing was looked at in the browser.
