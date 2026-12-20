# gnc-1 proofread report

Line numbers (l.) are as each file stood when I read it, before the problem moves listed, so they may now be a few lines off.

## gnc-architecture
Read: all (frontmatter, prose, both figures' captions and alt text against the SVG labels, all 7 problems sampled; linked claims checked in feedback, frequency-domain, digital-control, tvc-control and ascent-guidance)
Fixed:
- Moved problem `margin-after-nesting` (unchanged) from after the recap (section "Following a disturbance around the loop") to the end of "How much faster the inner loop must be", after `control-loop-rate`. It tests the phase an inner lag and a delay cost the outer loop, which only that section teaches.
Left for the editor:
- `lag-from-inner-loop` solution prints the lag to 3 figures and then to 2 in the next sentence ("= 26.6°" then "costs 27°"). Harmless; left.
- `trace-an-engine-out` solution says the ascent-guidance figure lets you "watch this happen"; that widget shows an upper-stage thrust loss and re-solve, not a first-stage engine out at 80 s. Close enough for the guidance part; left.

## inertial-navigation
Read: all (prose, both figures' captions/alt text against the SVG labels, the ins-drift-growth widget source, all 8 problems sampled; every in-prose number recomputed: 1.8 km, 84 min Schuler period, 1,770 m / 1,710 m / 619 s / 3.5 km example, 13.2 °/h, 7.6e-4 rad = 0.04°, 5e-5 rad = 0.003°, fan widths 80 m / 1 km / 3.5 km)
Fixed:
- l.172 (IMU grade table), tactical row "Error at 10 min": "a few km" → "≈ 3–20 km". With 1 mg and the table's 1–10 °/h, ½bt² + ⅙gεt³ at 600 s is 1.77 + 1.71 = 3.5 km at 1 °/h but 1.77 + 17.1 = 18.9 km at 10 °/h, so "a few km" was wrong for most of the stated range.
- l.193 "so at $4g$ of acceleration a tilt does four times the damage" → "at $4g$ of specific force". A tilt mis-resolves the specific force, not the acceleration (the lesson's own point: a vehicle accelerating vertically at 4g feels 5g).
- l.335 "its error an hour from now will be about the size it is today" → "…the size it is now" (mismatched time words).
- `why-fuse` (two prompts, one solution): the solution opened "carries on straight through the outage", an outage only the first prompt mentions. Now "through a GPS outage", which reads right under both prompts.
- `why-fuse` rubric line 4: "½·b_residual·t²" printed its underscore; now `$\tfrac12\,b_{\text{residual}}\,t^2$`.
- Moved problem `gyro-drift-expression` (unchanged) from "Sensor grades, and where the growth laws stop" to the end of "How the errors grow", whose think block derives exactly ⅙gεt³; the later section only uses it.
Left for the editor:
- `accel-bias-drift`, `gyro-bias-drift` and `crossover-time` also sit in "Sensor grades…", though their growth laws are derived in "How the errors grow". Left, because the °/h and mg conversions they need, and the worked example that does exactly these sums, are in "Sensor grades…".
- l.353: "switch on GPS aiding: the error drops from kilometers to a few meters, whatever the grade of IMU". True for the default (tactical) and consumer grades; navigation grade starts from ≈ 100 m, not kilometers. Minor.
- `grade-for-requirement` asks "Which grade of IMU does that call for?" but the solution only lists the grade levels; many draws (e.g. 0.24 °/h) fall between tactical and navigation, and the solution never says which to pick.
- "get round", "turn … round", "goes round" (ll. 55, 86, 98) are British idiom for "around". Not spelling, so left.

## ascent-guidance
Read: all (prose, derivation box, both figures against their SVG labels, all 7 problems sampled; the worked example recomputed; the upper-stage-guidance widget's own simulation run outside the app to check the paragraph under it: default 20% loss at 100 s, open loop ends suborbital with perigee −654 km, closed loop burns 432 s against a nominal 363 s, i.e. about a minute longer, into 200 × 200 km; 40% loss early runs out of propellant)
Fixed:
- `pitch-midway` solution: "it drops from $\tan 50^\circ$ to $\tan {{th1}}^\circ$" printed "tan -2°" for the negative end pitches the range allows (th1 from −8°); now `\tan({{th1}}^\circ)`.
- `time-to-go` solution: `{{F}}{,}000` printed "1000,000" when F = 1000 kN (integers under 10,000 print without a separator); now `{{F:int}}{,}000`, which prints "1,000,000". Same in `engine-out-tgo`: `{{F1}}{,}000` printed "1030,000" for every F1 ≥ 1000 (6 of the 11 values); now `{{F1:int}}{,}000`.
- Moved problem `insertion-burn-time` (unchanged) from after the recap (section "Errors in direction", which is about flight-path-angle errors) to the end of "What closed-loop guidance computes every cycle", after `time-to-go`. What it asks for is the time to go from a velocity to go, which that section teaches; its vis-viva step comes from the prerequisite vis-viva lesson. (The other possible home would be "Hitting the orbit", which mentions the vis-viva target speed.)
Left for the editor:
- Falcon 9 example: "τ = 70,000/287.4 = 243.5 s" and "70,000/229.9 = 304.4 s". Typed into a calculator these give 243.56 and 304.48, because the text carried unrounded flows. The final 142 s and 178 s are right. Rounding up to 243.6 would make the next line, 243.6 × 0.585 = 142.5, look like 143, so I left it.
- "goes round" (l. 385) is British idiom; left.

## powered-descent
Read: all (prose, derivation box, the strip figure's labels and alt text (every frame recomputed: 1,534/876/401/109 m at 250/189/128/67 m/s, 12.27 s), all 9 problems sampled, the suicide-burn-lander widget's own simulation run outside the app: Falcon preset lights at 32 t, burns 4.1 t, ideal 1,752 m, which matches "about 1,750 m"; the mass-depletion formula checked against a numerical integration, 1196.25 m both ways)
Fixed:
- l.236 (worked example, 40% thrust): "$F/m = 338/28 = 12.1$ … $a_{net} = 12.1 - 9.81 = 2.26$" → "12.07" in both places. As printed, 12.1 − 9.81 = 2.29; 338/28 = 12.071, and 12.07 − 9.81 = 2.26 matches the 13.8 km and 110 s that follow.
- l.245 "The second problem below asks how late." Neither problem below is `quick`, so the reader never sees it there. Now "One of this lesson's practice problems asks how late."
- `hoverslam-judgement` (two prompts, one solution): the solution and rubric said "the LM's descent engine", an abbreviation only the first prompt ("The Apollo lunar module…") explains. Now "The Apollo lunar module's descent engine" at first mention, then "The lunar module bought its margin…", and "the lunar module's descent engine" in the rubric.
- Moved problem `hoverslam-judgement` (unchanged otherwise) from after the recap (section "Mass loss, drag and the end of the burn") to the end of "Paying for the landing". That section's last two paragraphs give exactly this verdict (hard and late is cheapest; margin comes from planning below full throttle), and its rubric is three-quarters about it.
Left for the editor:
- Worked example: "$t_b = 250/2.26 = 110$ s" is 110.6 s on a calculator. Two-figure rounding, and the 1,330 m/s, 1,080 m/s and 17 t that follow are consistent with it, so I left it.

## landing-guidance
Read: all (prose, every derivation step re-done, both figures against their SVG labels, all 9 problems sampled, the polynomial-divert widget's own simulation run outside the app: at t_go = 12 s it asks 131% at the end, at 8–10 s the thrust points down at the start, at 22.5 s the end sags to 32%, at 25 s and longer the plan dips below the pad; the 300 m divert changes peak throttle only 88% → 93% and costs 19° of tilt, all as the text says)
Fixed:
- Rule "The constraints a landing must respect": "$\rho_{min} \le \lVert\mathbf{F}\rVert \le \rho_{max}$" → "$F_{min} \le \lVert\mathbf{F}\rVert \le F_{max}$". The rest of the lesson calls the same bound $F_{max}$ (throttle $= F/F_{max}$, "$F_{max} = 30$ kN"), powered-descent calls the lower one $F_{min}$, and §9 reserves ρ for density. The next lesson (convex-landing) brings in its own ρ₁, ρ₂ from scratch, so nothing there depends on this.
- `constraint-list` rubric line 4: "Too long a t_go … too short a t_go" printed the underscore; now `$t_{go}$` twice.
- Moved problem `constant-decel-tgo` (unchanged) from "Reading the law as feedback that tightens", which says nothing about jerk or constant deceleration, to "Choosing time-to-go, and the constraints", which names exactly this choice ("zero jerk, which gives the constant-deceleration value 2h/|v|"). It now sits after that section's prose, before `shortest-tgo`.
Left for the editor:
- `divert-thrust`: about 1 draw in 10 commands under the test rocket's 40% minimum (e.g. "That's 23.7% throttle"), and the solution doesn't say the engine can't do that. The worked example in the same section makes a point of checking the 40% floor. A sentence for that case, or `require: thr > 40`, would need an editor's decision.
- l. 200: "a stored [open-loop](lesson:gnc-architecture) profile". open-loop-guidance is taught in ascent-guidance ("Open loop in the air, closed loop above it"); gnc-architecture only mentions it in passing. Not wrong, so not changed.
- "swing the whole vehicle round" (l. 236) is British idiom; left.

## glossary-gnc-1.yaml and glossary-gnc-2.yaml
Read: all (every short and long; each number recomputed: arctan 1/5, 1/10, 1 = 11°, 6°, 45°; 4rδv/v = 3.4–3.5 km per m/s; e = |sin δγ|; 338/275 = 1.23; (2/3)³ = 0.30; ds = −v dv/D; all against the lessons that teach them, including gnc-2's convex-landing, booster-recovery and entry-guidance). Aliases such as `t_go` and `v_go` are left alone: `aliasTex` in src/app/content/Tex.tsx typesets them, and they stay plain so search finds them. No `short` has a bare `_` or `^`.
Fixed:
- gnc-1 `time-scale-separation` long: dangling modifier "Modeling the closed inner loop as a first-order lag …, it costs the outer loop" → "Modeled as a first-order lag …, the closed inner loop costs the outer loop" (language).
- gnc-1 `navigation-drift` short: "an accelerometer bias grows as $t^2$, a gyro bias as $t^3$" (the biases don't grow) → "an accelerometer bias makes it grow as $t^2$, a gyro bias as $t^3$" (language).
- gnc-2 `boostback-burn` long: "add a comparable return velocity, of order 1.5–2 km/s of Δv in all" → "add a return velocity of a few hundred meters per second, of order 1.5–2 km/s …". Over 1 km/s plus a comparable one can't total 1.5–2 km/s, and booster-recovery itself works it out as 1.26 km/s plus ≈ 330 m/s (consistency).
- gnc-2 `recovery-propellant-reserve` long: the reason given, "because only part of the lost stage-1 Δv must be made up by the upper stage", contradicts booster-recovery. There both missions need the same total Δv, and in `payload-for-reserve` stage 2 makes up all of the loss. The reason is now the lesson's own: the reserve "rides only as far as staging, where it adds to a burnout mass that already includes the whole loaded upper stage, so stage 1 loses only a little Δv for the upper stage to make up" (correctness).
- gnc-2 `convex-optimization` long: "Linear programs, quadratic programs and second-order cone programs are convex" → "…, convex quadratic programs …". A QP with an indefinite matrix is not convex, and the `second-order-cone-program` entry already says "convex quadratic programs" (correctness).
Left for the editor:
- `imu-grade` table, strategic gyro: the glossary has "≈ 0.0001–0.001 °/h", the inertial-navigation table "≈ 0.0001 °/h". Both are plausible; pick one.
- `cross-range` short: "a few tens of kilometers for a capsule". The usual small-L/D estimate, ≈ (π²/48) R (L/D)², gives about 120 km at L/D = 0.3. entry-guidance gives no figure to check against. Not changed: I'm not sure of it.
