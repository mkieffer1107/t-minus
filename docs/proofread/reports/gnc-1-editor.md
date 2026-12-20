# gnc-1 editor's report

Files: content/11-gnc/01-gnc-architecture.md, 02-inertial-navigation.md, 03-ascent-guidance.md, 04-powered-descent.md, 05-landing-guidance.md, glossary-gnc-1.yaml, glossary-gnc-2.yaml. Line numbers are as the files stand at hand-back.

State at hand-back (paused on request): every open item in gnc-1 is settled, by a change or by a reasoned decision to leave it. No problem needed moving: all 38 sit in the section that teaches them, including the first reader's five moves. Every lesson check and `bun run check --part gnc` gives 0 errors, 0 warnings. Line numbers below are current.

### SETTLED (changed; file and line)
1. content/11-gnc/01-gnc-architecture.md l.212: `lag-from-inner-loop` prints the lag with 3 figures both times (`{{lag:3}}`); before, it printed 26.6° and then 27°.
2. 01-gnc-architecture.md l.352: in `trace-an-engine-out`, the sentence that pointed at the ascent-guidance figure now says what that figure shows: an upper stage losing thrust and solving again.
3. 02-inertial-navigation.md l.187: the grade table's strategic gyro bias is "≈ 0.0001–0.001 °/h", which matches the glossary `imu-grade` and the sources.
4. 02-inertial-navigation.md l.353: now "whatever the grade of IMU, the error drops to a few meters or less." Item (c) of the brief, in the figure editor's wording.
5. 02-inertial-navigation.md l.328: the `grade-for-requirement` solution now says which grade to choose for any answer.
6. 03-ascent-guidance.md ll.306, 308, 316: the Falcon 9 example shows its flows as 287.43 and 229.94 kg/s, so every printed division checks on a calculator.
7. 04-powered-descent.md l.234: Δv = 371 (it was 370; the exact value is 370.66). l.236: t_b ≈ 110 s, marked as rounded.
8. 05-landing-guidance.md l.288: `divert-thrust` has `require: thr > 40`. l.310: the units are written into the product. l.312: the last line says the command lies inside the 40–100% range.
9. 05-landing-guidance.md l.256: the worked example writes its units, "1,500 kg × 9.85 m/s² = 14.8 kN".
10. 05-landing-guidance.md l.361: the rule box adds that the next lesson writes the thrust as T and the bounds as ρ₁, ρ₂. This was requested by the booster-recovery editor.
11. content/11-gnc/glossary-gnc-2.yaml l.146: `landing-burn` now says "on one engine (on some flights three, cut back to one before touchdown)", the same as booster-recovery. Item (b).
12. glossary-gnc-2.yaml l.203: `cross-range` now says "from a few tens of kilometers to over a hundred for a capsule returning from orbit, and about 2,000 km for the Space Shuttle".

Left on purpose, with the reasons given below: the placement of three problems in inertial-navigation; the "round" idiom; the open-loop link at landing-guidance l.200; the glossary `imu-grade`, kept because the lesson now agrees with it; the glossary alias item (a), which the coordinator said to ignore.

### NOT DONE (every one is outside gnc-1, so not touched; for the coordinator to route)
- content/10-orbits/05-keplers-equation.md l.481 (orbits-1): the optional change in fig-orbits-gnc-editor.md, item 8, from "straight above the spacecraft" to "straight above or below the spacecraft". I checked it and it is **right**: for the half of the orbit below the major axis, the point on the circle lies straight below. Not applied, because the file belongs to orbits-1 and its editor is working now.
- content/11-gnc/08-booster-recovery.md l.126 (gnc-2): the optional sentence from item 9, "Without it, the simulated stage doesn't even land: it's still doing about 1.7 km/s when the landing burn lights, and it hits the deck at about 180 m/s." **Right**: I ran `recover("asds", false)` from src/widgets/gnc/_gnc2-recovery.ts, and the landing burn lights at 11,907 m at 1,678 m/s and touches down at 176 m/s. The same run confirms the lesson's own ratios, peak q ×2.87 and heating ×4.58. One condition: in the RTLS case the stage still lands without the entry burn (2.6 m/s), so the sentence has to stay right after "In the simulated ship landing". Not applied, because gnc-2 owns the file.
- content/11-gnc/09-entry-guidance.md l.160 (gnc-2): "A capsule can steer a few tens of kilometers." It no longer conflicts with the glossary, which now gives a few tens of kilometers as the low end. Still, it understates a capsule with L/D ≈ 0.3 (≈ 120–150 km from orbit; see the glossary section). Optional: "A capsule returning from orbit can steer a few tens of kilometers, or a little over a hundred with an L/D of 0.3." The gnc-2 editor left the sentence as hedged.

## gnc-architecture
Open items settled:
- `lag-from-inner-loop` printed the lag as 26.6° and then 27° in the next sentence. Decided to print it the same way twice: the read-back now uses `{{lag:3}}` (sampled: "arctan(2^{-1}) = 26.6°" then "costs 26.6°").
- `trace-an-engine-out` (l.352): "The ascent-guidance lesson has a figure where you can watch this happen" followed the state-machine sentence, so "this" pointed at an engine-out mode switch, which the figure does not show. The upper-stage-guidance widget (src/widgets/gnc/upper-stage-guidance.tsx, title "Closed-loop guidance absorbs a thrust loss") shows an upper stage losing thrust and re-solving every 2 s. Now: "The figure in the [ascent-guidance lesson](lesson:ascent-guidance) shows the same solving again, for an upper stage that loses thrust." (reference)
Problem placement: all 7 checked; all in the section that teaches them (the first reader's move of `margin-after-nesting` stands). No moves.
Other checks: no prose points at a non-quick problem; no subscript/power outside math; both prompt pairs read right under one solution; no signed placeholders.
`bun run check --lesson gnc-architecture`: 0 errors, 0 warnings.

## inertial-navigation
Open items settled:
- Strategic gyro bias, lesson table l.187 "≈ 0.0001 °/h" against glossary `imu-grade` "≈ 0.0001–0.001 °/h". Standard sources put the strategic class at or below about 0.001 °/h: Battelier et al. 2016 (arXiv:1605.02454, Table 1, adapted from Lefèvre, *The Fiber-Optic Gyroscope*, 2nd ed., Artech House 2014) give strategic < 0.001 °/h, navigation < 0.01 °/h, tactical 1–10 °/h, consumer > 100 °/h; Advanced Navigation's grade glossary gives strategic 0.0001–0.01 °/h; VectorNav's primer says the best mechanical gyros reach < 0.0001 °/h. The glossary's range fits all of these, so the lesson table now reads "≈ 0.0001–0.001 °/h" and the two agree. The table's "meters" at 10 min still holds at both ends (with 1 µg: ½bt² = 1.77 m; ⅙gεt³ = 0.17 m at 0.0001 °/h, 1.71 m at 0.001 °/h). (consistency/correctness)
- (c) l.353 "the error drops from kilometers to a few meters, whatever the grade of IMU". I ran the widget's own `simulate()` (src/widgets/gnc/ins-drift-growth.tsx) for its three grades: unaided error at 10 min 189 km (consumer), 3.48 km (tactical), 105 m (navigation); GPS-aided rms at 10 min 3.2 m, 2.2 m, 0.44 m, and at most 6.3 m, 5.0 m, 2.6 m over the run. "From kilometers" was false for navigation grade, and "to a few meters" undersold it (0.44 m). Now, in the wording the navigation figures' editor confirmed against the same model (fig-orbits-gnc-editor.md, item 4) and the coordinator passed on: "switch on GPS aiding: whatever the grade of IMU, the error drops to a few meters or less." True for all three. (The widget caption, in src/, says "keeps the error within a few meters whatever the grade", which is true; the recap's "holds the drift to a few meters" is true.) (correctness)
- `grade-for-requirement`: the solution listed grade levels but never answered "Which grade of IMU does that call for?". Over every draw (D ∈ {10…1000} m, 5–15 min) the answer runs from 0.0017 to 4.7 °/h. Placeholders cannot print text chosen by value, so the solution now gives the rule that is true for each draw: above about 1 °/h a good tactical unit (1–10 °/h); between about 0.01 and 1 °/h navigation grade, since no tactical unit is good enough; below about 0.01 °/h one of the best navigation units or a strategic one. (correctness)
- `accel-bias-drift`, `gyro-bias-drift`, `crossover-time` in "Sensor grades…": left where they are. The growth laws are derived in "How the errors grow", but the °/h and mg conversions and the worked example that does exactly these three sums are in "Sensor grades…"; the right section is not clear, so per the brief they stay.
- "get round", "turn … round", "goes round": left. It is the course's usual idiom (dozens of uses across mechanics, math and other parts), not a spelling.
Problem placement: all 8 checked; no moves beyond the first reader's (`gyro-drift-expression`).
Other checks: `why-fuse` reads right under both prompts; no subscript/power outside math; no signed placeholders.
`bun run check --lesson inertial-navigation`: 0 errors, 0 warnings.

## ascent-guidance
Open items settled:
- Falcon 9 example (ll.306–316): "70,000/287.4 = 243.5" and "70,000/229.9 = 304.4" do not reproduce on a calculator (243.56, 304.48) because the text carried the unrounded flows. Smallest fix that makes every printed line check: show the two flows to one more figure, ṁ = 981,000/3,413 = 287.43 kg/s (twice) and 229.94 kg/s (twice). Now 70,000/287.43 = 243.54 → 243.5; 243.5 × (1 − 0.415) = 142.4 → 142; 0.8 × 287.43 = 229.94; 70,000/229.94 = 304.43 → 304.4; 304.4 × 0.585 = 178.07 → 178; difference 36 s. No result changed. (consistency)
- "goes round" (l.422): left, house idiom (see inertial-navigation).
Problem placement: all 7 checked. The first reader's move of `insertion-burn-time` stands. `pitch-midway` (quick) sits at the end of "Reading the steering law". Its skill (tan θ, not θ, is linear in t) is derived in "Which way to point" and derived again in the Hamiltonian box that ends "Reading the steering law", so both sections teach it; it stays. `gamma-error` after the recap is in "Errors in direction", which teaches it.
Other checks: the first reader's fixes to `pitch-midway` (tan(−2°)) and `{{F:int}}{,}000` print right in samples; `time-to-go` and `speed-error-far-side` read right under both prompts; no subscript/power outside math (the plain "Isp" in the `why-two-modes` rubric, l.68, is the abbreviation AUTHORING itself uses as link text, so left).
`bun run check --lesson ascent-guidance`: 0 errors, 0 warnings.

## powered-descent
Open items settled:
- Worked example, 40% case (l.236): "t_b = 250/2.26 = 110 s" is 110.6 s on a calculator. Everything after it (Δv = 250 + 9.81 × 110 = 1,329 → 1,330; 1,080 m/s = 81% "about 80%"; m_p = 17.3 → 17 t; 13.8 km) is computed from 110, so the one-character fix is to say it is rounded: now "t_b = 250/2.26 ≈ 110 s". (consistency)
- Same example, full-thrust case (l.234), same kind of slip that the first reader did not list: "Δv = 250 + 9.81 × 12.3 = 370" is 370.66 → now 371, and "e^{370/2766}" → "e^{371/2766}"; m_p stays 4.0 t (4.02). (consistency)
Problem placement: all 8 checked; the first reader's move of `hoverslam-judgement` stands; `exact-ignition-altitude` after the recap is in "Mass loss, drag and the end of the burn", which derives its formula. No moves.
Other checks: l.245 now points at "one of this lesson's practice problems" (first reader); l.339 ("the stage has reportedly lit three engines for part of some high-energy landing burns") agrees with the landing-burn wording below; `ignition-altitude` and `hoverslam-judgement` read right under both prompts; no subscript/power outside math; no signed placeholders.
`bun run check --lesson powered-descent`: 0 errors, 0 warnings.

## landing-guidance
Open items settled:
- `divert-thrust` (l.288, 310, 312). Over the parameter grid, 46,287 of the 231,000 valid combinations (20%) commanded less than the test rocket's 40% minimum. The lowest was 13.2%, at m = 1,300 kg, Δx = 20 m, h = 375 m, v_d = 12 m/s and t_go = 15 s. In a sample of 200 draws, 43 gave under 12 kN. The solution then said "That's 13.2% throttle" without saying that the engine can't fly it, while the worked example in the same section makes a point of checking the 40% floor. The author's `require` already had `thr < 100`, so the intent was a flyable command, and I added `thr > 40`. Across 300 draws afterwards: none under 12 kN, none over 30 kN. The last line now holds for every draw: "That's {{thr:3}}% of the test rocket's 30 kN, inside its 40–100% throttle range, so the engine can fly it." It also supplies the 30 kN that prompt 2 never states. Units added: "{{m}} kg × {{amag:3}} m/s² = {{F:3}} kN", where before a bare product was printed as kN. (correctness)
- Worked example (l.256), same units fix: "F = 1,500 kg × 9.85 m/s² = 14.8 kN".
- Thrust symbols (note from the booster-recovery editor, via the coordinator). In the rule box (l.361) I added "(the next lesson writes the thrust as $\mathbf{T}$ and these bounds as $\rho_1$ and $\rho_2$)". I checked this against 06-convex-landing l.45 and l.51, "ρ₁ ≤ ‖T‖ ≤ ρ₂". It is not a link, because l.356 links that lesson just above.
- Lab ellipse "65 × 55 m": it appears nowhere in the five lessons or the two glossaries, so there was nothing to change.
- l.200, "a stored [open-loop](lesson:gnc-architecture) profile": left. gnc-architecture does contrast the open-loop program with closed-loop steering (l.319, recap l.333). Pointing the link at ascent-guidance instead would be a matter of taste.
- "swing the whole vehicle round" (l.235): left, as the house idiom.
Problem placement: all 8 checked. The first reader's move of `constant-decel-tgo` stands. No moves.
Other checks: `one-d-command`, `divert-thrust` and `constraint-list` each read correctly under both of their prompts. Nothing has a subscript or power outside math, and no signed placeholder appears unbracketed.
`bun run check --lesson landing-guidance`: 0 errors, 0 warnings.

## glossaries (part gnc)
- `landing-burn` (glossary-gnc-2 l.146), item (b). Old: "flown on one engine (sometimes starting on three)". New sentence: "On Falcon 9 it is flown on one engine (on some flights three, cut back to one before touchdown) and timed to reach zero speed exactly at the ground, since the stage cannot hover." This matches the booster-recovery editor's settled wording, as the coordinator asked. Evidence for the three-engine burns: Wikipedia, "Falcon 9 first-stage landing tests", flight 24 (JCSAT-14, 6 May 2016), "a shorter landing burn with three engines instead of the single-engine burns seen in earlier attempts"; Spaceflight Now, 6 May 2016; Musk's comment at the time, "three engine landing burn"; Teslarati, GovSat-1 (Jan 2018). For "cut back to one before touchdown" I found only secondary descriptions of a 1-3-1 sequence (Space Explored, Dec 2020), plus physics: three Merlins at their 40% minimum, about 1,014 kN on 28 t, give F/W ≈ 3.7, too much to touch down on. I found no primary source. powered-descent l.339 ("reportedly lit three engines for part of some high-energy landing burns") agrees.
- `imu-grade`, strategic gyro: kept "≈ 0.0001–0.001 °/h". The lesson table was changed to agree (see inertial-navigation).
- `cross-range` (glossary-gnc-2 l.203). Old: "from a few tens of kilometers for a capsule to about 2,000 km for the Space Shuttle". New: "It grows with the lift-to-drag ratio: from a few tens of kilometers to over a hundred for a capsule returning from orbit, and about 2,000 km for the Space Shuttle." Evidence:
  - Small-L/D maximum cross-range from circular speed, best at 45° bank: (π²/48) R (L/D)². This gives 47, 63, 82, 118 and 160 km at L/D = 0.19, 0.22, 0.25, 0.3 and 0.35.
  - A 3-DOF point-mass simulation (scratchpad gnc1ed/xrange.py; constant bank, exponential atmosphere, entry at 122 km and 7.8 km/s) gives 69, 113, 151 and 195 km at L/D = 0.18, 0.25, 0.3 and 0.35.
  - Gemini's design L/D was ≈ 0.22, and it was lower in flight (McDonnell and NASA flight analyses on NTRS), which puts it in the "few tens" class.
  - Apollo, Orion and the CEV are at L/D 0.3–0.35. Rea & Putnam (2007, NTRS 20070023643) give 216 nmi (≈ 400 km) for an Apollo-like direct lunar-return entry. That is more than from orbit, as expected at the higher speed.
  - So "a few tens" held only for the lowest-L/D capsules. The new wording keeps it as the low end and adds the Apollo-class value, so it does not contradict entry-guidance l.160 (see NOT DONE).
  - The Shuttle's 2,000 km is its 1,100 nmi design requirement; I kept it.
`bun run check --part gnc`: 0 errors, 0 warnings.

## The coordinator's messages
- The inertial-navigation l.353 wording comes from the figure editor (fig-orbits-gnc-editor.md, item 4). It is used as given.
- The suicide-burn-lander caption now quotes the Falcon 9's 1.35 for both vehicles. powered-descent needs no change. Its 1.23 at the 28 t landing mass (l.143) and its "the ratio only goes up" are consistent with the figure's 1.35 at its 25.6 t dry mass. At the figure's 32 t ignition mass the ratio is 1.08, still above 1, so "can't hover at any point" holds.
- The Kepler figure's Newton start concerns orbits-1, so nothing to do here.
- The two optional lesson changes in fig-orbits-gnc-editor.md are both outside gnc-1. I checked them, found both right, and did not apply them; see NOT DONE.
