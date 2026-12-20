# arith-a: printed arithmetic in problem solutions (preflight, mechanics 08–12, math, systems)

STOPPED EARLY on the coordinator's instruction (pause). Worked in course order; no lesson is half fixed.

## Summary

- Lessons in the batch: 26. FULLY DONE: 5 (how-this-works, anatomy-of-a-rocket, rotational-dynamics, oscillations, fluids). NOT DONE: 21 (a baseline scan exists for each, nothing in them was edited).
- Problems fixed: 13, in 4 files. Only placeholder formats and printed constants in `solution` text changed, plus one solution line in `resonant-amplification`. No id, heading, answer, params, cases, require, unit, level, tolerance or derived entry changed; no prose outside problem blocks changed.
- Variants printing a false line before → after: tw-liftoff 5/483 → 0 · burn-time 251/17,056 → 1 · gimbal-torque 16,396/19,980 → 64 · pitch-time 399/990 → 6 · deployment-energy 312 and 361 of 702 → 6 and 8 · spring-frequency 466/1,376 → 6 · slosh-cylinder 1/9 → 0 · decay-cycles 15/81 → 0 · resonant-amplification 27/180 → 0 · hydrostatic-head 1/152 → 0 · tank-head-at-g 6/1,260 → 0 · feedline-speed 39/912 → 2 · injector-sizing 1,153/1,680 → 15.
- What is left in the done lessons: only near-ties in the last printed digit (listed below), which no print format of six figures or fewer removes; and scanner false positives (explained below).
- `bun run check --part preflight` and `--part mechanics`: 0 errors, 0 warnings. `bun run content` was run after the last edit, so `public/content/lessons/*.json` is current.

## Lessons FULLY DONE (both scanners clean, or every remaining hit explained; every problem's template or sampled variants read)

1. `how-this-works` (6 problems): clean, no edit.
2. `anatomy-of-a-rocket` (6): 2 fixes. Left: burn-time 1/17,056, an exact tie (350,000/2140.67 = 163.5002 printed 163; the true value is exactly 163.5).
3. `rotational-dynamics` (8): 3 fixes. Left: pitch-time 6/990, deployment-energy 6/702 (K₁) and 8/702 (K₂), gimbal-torque's check line 64/19,980, all near-ties in the last digit (e.g. ½ × 200 × 2.09440² = 438.651 printed 438.6; true 438.649). arith2 still reports `spin-after-deploy` and `apogee-speed`: FALSE POSITIVES, it matches only the fraction inside "40 × 250/875 = 11.4" and "8.199 × 6621/8371 = 6.48"; the whole products are right in all 702 and 45 variants.
4. `oscillations` (8): 4 fixes. Both scanners clean. Left: spring-frequency's follow-on step 6/1,376 near-ties.
5. `fluids` (8): 4 fixes. arith2 clean. Left: feedline-speed 2/912 and injector-sizing 15/1,680 near-ties (e.g. the true Δp is 27.7501 bar, printed 27.8; the shown six-figure numbers give 27.74998).

Lesson prose of these five was scanned too: nothing false. (anatomy "7,607 kN / (549,000 kg × 9.81 m/s²) = 7,607/5,386 ≈ 1.41" and the fluids Pa → bar lines carry their units.)

## Lessons NOT DONE (baseline scanned only; nothing edited, nothing read by hand)

mechanics: `thermo-gases`, `thermo-processes`
math: `approximations`, `complex-numbers`, `linear-algebra`, `eigenvalues`, `first-order-odes`, `second-order-odes`, `forced-response`, `state-space`, `numerical-integration`, `lab-code-integrators`, `laplace-transform`, `fourier`, `nonlinear-linearization`, `probability-noise`, `optimization`
systems: `space-environment`, `space-power`, `orbital-data-centers`, `systems-engineering`

Baseline hits to start from (arith2 output saved in arith-a-tmp/scan0-a.txt, scan0-b.txt, scan0-c.txt; "partial" = arith2 matched part of a longer expression, so read before believing):
- thermo-gases: specific-r 1/5 ("8.314/(16.04×10⁻³) = 518.4", shown numbers give 518.3) · tank-gas-mass 389/14,400 · heat-rigid-tank: "(m)(c_v)(ΔT) = Q kJ" where the bare product is in J, all 7,040 variants (808 also off in the last digit) · enthalpy-of-exhaust: "(c_p)(T) = h MJ/kg", bare product in J/kg, all 189 (14 also off) · find-molar-mass prints "…×10⁻³ = … " with a unit change, to read.
- thermo-processes: my wider scanner is clean on all six; arith2's `carnot` hits are partial ("1 − 250/600 = 58.3 %"). Not read by hand, so not claimed done.
- approximations: gimbal-side-force 53/135 · small-burn-error 52/195 · period-change (partial).
- first-order-odes: cooling-part (partial). second-order-odes: zeta-from-mck 830/32,969 · slow-time-constant 68/152. forced-response: spec-to-omega 2/44.
- numerical-integration: step-for-accuracy 3/108 · euler-versus-rk4-cost 2/4 ("4 × 13.5 = 53.9") · euler-two-steps (partial). lab-code-integrators: order-from-two-runs (partial).
- fourier: lowpass-harmonic 36/729. probability-noise: gaussian-rules, propagate-q (partial).
- space-environment: upset-rate 9/45 ("1.3×10¹¹ × 1×10⁻⁹ = 128") · collision-probability (partial). space-power: eclipse-time 5/25 · array-with-recharge 3,852/4,050 ("1000 × 1.54 = 1536") and 315/4,050 ("93 − 32.6 = 60.5"). orbital-data-centers: radiator-for-compute 249/800. systems-engineering: mass-margin 173/704 ("1100 − 1018 = 82.50") · rss-reserve 5,683/9,826 ("2 × 10.6 = 21.3").
- arith2 clean, not read: complex-numbers, eigenvalues, state-space, laplace-transform, nonlinear-linearization, optimization, and linear-algebra for six of its eight problems.
- linear-algebra `product-entry` (43 million combinations) and `det3` (134 million): arith2 never finishes on this lesson. Give arith2 the other six problem ids; chain.ts samples 40,000 combinations of the big two.
- Lesson prose in these lessons, found by the prose scan (arith-a-tmp/body0.txt), NOT fixed:
  - nonlinear-linearization, "The slope at the equilibrium": "f′ = −2(0.0032)(55.4) = −0.354"; the shown numbers give −0.3546 (true −0.3544 with v* = 55.37).
  - forced-response, "Resonance and the role of damping": "U = F₀/k = 2000/(4×10⁷) = 0.05 mm"; the quotient is 5×10⁻⁵ (m), the power of ten is not shown.
  - numerical-integration, "Stability and the largest usable step": "τ = 1/(2π × 10) ≈ 16 ms"; the quotient is 0.0159 (s).
  - first-order-odes, "Reading the response": "441 s ≈ 7.3 min"; 441/60 = 7.35, and the unrounded 441.2 s is 7.4 min.

## Fixes, one line each

- anatomy-of-a-rocket `tw-liftoff` L149, L153: W printed to 4 figures and reused ("3250/2453 = 1.33", which is 1.32). Now `{{w:5}}`, exact for every mass ("250 × 9.81 = 2452.5", "3250/2452.5 = 1.33").
- anatomy-of-a-rocket `burn-time` L200, L204: ṁ printed to 4 figures and reused ("370 × 1000/1758 = 211", which is 210). Now `{{mdot:6}}` ("…/1757.53 = 211").
- rotational-dynamics `gimbal-torque` L102: check line gave δ to 3 figures and the product to 4 ("δ = 0.00873 … It gives 0.3491", the shown δ gives 0.3492). Now `{{drad:6}}`. Neither scanner sees this line (the product is spread over a sentence).
- rotational-dynamics `pitch-time` L283–L291: θ and α printed to 3 figures and reused ("√(2 × 0.0524/0.0698) = 1.22", which is 1.23). Now `{{tau:6}}`, `{{alpha:5}}`, `{{thrad:5}}` in all four lines.
- rotational-dynamics `deployment-energy` L491–L497: ω₁, ω₂ printed to 4 figures and squared ("½ × 200 × 2.094² = 438.6", which is 438.5). Now `{{w1:6}}`, `{{w2:6}}`.
- oscillations `spring-frequency` L75: ω_n printed to 4 figures, f_n = ω_n/2π to 4 (the shown ω_n gave a different fourth figure in a third of the variants). Now `{{w:6}}`.
- oscillations `slosh-cylinder` L163: printed 9.807, code uses g0 ("…(2)(9.807)/2.5 · tanh = 9.055", which is 9.056). Now 9.80665.
- oscillations `decay-cycles` L228, L232: per-cycle factor printed to 4 figures and raised to the Nth power ("(0.8281)⁶ = 32.3 %", which is 32.2 %). Now `{{per:6}}`.
- oscillations `resonant-amplification` L299: "X = 0.2 × 33.3 = 6.67" (6.66). Now "X = x_s Q = 0.2/(2 × 0.015) = 6.67 mm", exact; the sentence above it still gives Q.
- fluids `hydrostatic-head` L99: printed 9.807, code uses g0 ("(1141)(9.807)(29) = 3.24×10⁵", which is 3.25×10⁵). Now 9.80665.
- fluids `tank-head-at-g` L171: the same constant. Now 9.80665.
- fluids `feedline-speed` L231, L233: area printed to 4 figures and reused ("60/((1141)(0.02011)) = 2.62", which is 2.61). Now `{{A:5}}`.
- fluids `injector-sizing` L356, L360: ṁ_i and A printed to 3 figures, then squared ("…(0.500/((0.6)(1.26×10⁻⁵)))² = 19.3×10⁵", which is 19.2×10⁵). Now `{{mi:5}}`, `{{A:6}}`.

## Tools left for whoever resumes (in docs/proofread/arithmetic/a-preflight-mechanics-math-systems/)

- `chain.ts <lesson> [problem…] [--verbose] [--skipped] [--body] [--approx] [--limit N]`: a wider net than arith2. It evaluates every side of every printed chain "A = B = C" (fractions, roots, powers, trig in degrees, ln, e^x, brackets, units stripped) from the numbers as printed, over every combination (random 40,000 when there are more). It found pitch-time, deployment-energy, decay-cycles, feedline-speed, injector-sizing and tank-gas-mass, which arith2 reports clean. Its `scaled(1e…)` lines are unit changes: read the raw text printed under each; fine when both sides carry units. `--body` runs it on the lesson prose.
- `enum.ts`: `scopes(lesson, problem)`, `shown(x, spec)`, `agrees(value, x, spec)`, `count(…)` for counting how many variants a candidate print format leaves false before editing (examples: w1.ts … w8.ts).
- Neither scanner sees arithmetic spread over a sentence or a symbolic step fed by a printed intermediate (gimbal-torque L102, spring-frequency L75 were found by reading samples).
