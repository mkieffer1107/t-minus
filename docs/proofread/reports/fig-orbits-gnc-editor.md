# fig-orbits-gnc: editor's report

All ten "For the editor" items are settled: eight fixed in the figures, one lesson sentence to change (item 4), and one left with a reason (item 9). Every negative number in these 28 files now goes through the toolkit's formatting (`formatNumber`, or `km`/`fx` from `_orbitsa-geom.ts`, which already print a real minus). No hand-patched `.replace("-", "−")` is left.

Files I changed:
- `src/widgets/gnc/suicide-burn-lander.tsx`
- `src/widgets/gnc/bang-bang-landing.tsx`
- `src/widgets/gnc/upper-stage-guidance.tsx`
- `src/widgets/orbits/kepler-anomalies.tsx`
- `src/widgets/orbits/sun-sync-designer.tsx`
- `src/widgets/orbits/lagrange-points.tsx`
- `src/widgets/orbits/hohmann-transfer.tsx`
- `src/widgets/orbits/constellation-viewer.tsx`
- `src/widgets/orbits/orbit-3d.tsx`
- new: `tests/qa-fig-orbits-gnc.test.tsx`

## The items

### 1. suicide-burn-lander: the caption showed the wrong vehicle's number (fixed)

**Found.** Confirmed. With "Test rocket" selected, the caption's Falcon 9 sentence showed 1.02. That is the test rocket's own value: 12 kN against 1,200 kg.

**Changed** (line 54):
- old: `const twMinLand = (L.Fmax * L.minThrottle) / (L.mDry * G0);`
- new: `const twMinLand = (FALCON.Fmax * FALCON.minThrottle) / (FALCON.mDry * G0);` with a one-line comment above it.

The caption now reads 1.35 whichever vehicle is selected.

**Also changed** (same caption, last clause):
- old: "can hover, so stopping high only wastes propellant."
- new: "can hover, so stopping high wastes propellant, and stopping too high runs its tanks dry before it gets down."
- Why: the figure itself produces "Too early: hovers until empty, falls at …". For example, the test rocket at 60% throttle with ignition at 400 m. So "only" was false. The new clause is the lesson's own third way to get it wrong (11-gnc/04-powered-descent line 154).

**Lesson check.** No lesson change needed.
- The figure's 1.35 is at the model's 25.6 t dry mass.
- The lesson's "338/275 = 1.23" (line 143) is at its 28 t landing mass. The lesson then says the ratio "only goes up" as the stage lightens.
- The figure's default ideal burn lands at 27.9 t (32 t minus 4.1 t), so the two numbers are consistent.
- The lesson's 1.02 (line 145) is about the test rocket, and it is still right.

**Left.** The model's hover branch lets the test rocket hover down to 1,200 kg. The lesson says it loses the ability to hover below 12,000/9.81 ≈ 1,224 kg. The difference is about 24 kg, roughly 5 s of hovering, and it cannot be seen at the figure's scale.

### 2. kepler-anomalies: the "Newton steps to 10⁻¹⁰" readout (fixed)

**Found.** Confirmed: at e = 0.6, over 720 values of M, the old readout showed 5 for 476, 4 for 202, 3 for 40 and 1 for 2. There were two causes:
- It started from E₀ = M (from π when e ≥ 0.8).
- It counted the step whose correction first fell below 1e-10, which is one step after E had already arrived.

**Changed.** `newtonSteps` now starts from the lesson's E₀ = M + e sin M. It counts Newton steps until |E − E_root| < 1e-10, where E_root is `keplerE`'s answer, which is good to about 1e-13. It returns 0 when the start is already there (a circle, or either apse). It is exported so the new test can use it. The call is now `newtonSteps(Mrad, e, E)`.

**Now:**

| Case | Steps shown |
|---|---|
| e = 0.6, 720 values of M | 3 for 502, 4 for 142, 2 for 74, 0 for 2 |
| Every slider e (0 to 0.9 in 0.01), 20,000 values of M each | at most 4 up to e = 0.76, 5 up to 0.89, 6 at 0.9 |
| The lesson's worked example (e = 0.7286, M = 1.1932) | 3 |

**Lesson.** "Three or four steps reach machine precision on any ordinary orbit." (10-orbits/05-keplers-equation line 186) now agrees. To machine precision from the lesson's start, e = 0.6 takes 2 to 4 steps. No change needed.

The lesson's next sentence advises starting from π for e ≳ 0.9. The figure keeps M + e sin M up to its maximum e = 0.9, where it needs at most 6 steps (from π it would need 8). That is not a contradiction, so I left it.

### 3. sun-sync-designer: "−0.0" after "Make it Sun-synchronous" (fixed)

**Found.** Confirmed: 57 of the 131 altitudes (200 to 1,500 km in 10 km steps) showed "−0.0". The cause is that the button rounds the inclination to 0.01°.

**Changed.**
- New helper: `const signed = (x, decimals) => `${Number(x.toFixed(decimals)) > 0 ? "+" : ""}${formatNumber(x, `.${decimals}f`)}`;`
- Drift readout, old: `` `${drift90 >= 0 ? "+" : ""}${drift90.toFixed(1)}` `` (plus the proofreader's `.replace`); new: `signed(drift90, 1)`.

After the button, 127 altitudes show "0.0", 2 show "+0.1" and 2 show "−0.1". The ±0.1 values are true: rounding to 0.01° leaves up to about ±0.07° of drift in 90 days (the largest is at 220 km), and the tone stays "good". I chose "0.0" over the proofreader's "+0.0".

**Also changed.** Both now print a real minus through the toolkit, without a text patch:
- Ω̇ readout, old: `(Math.abs(rateDeg) < 0.0005 ? 0 : rateDeg).toFixed(3)`; new: `formatNumber(rateDeg, ".3f")`.
- Plot marker label: now `formatNumber(rateDeg, ".2f")`.

At i = 50° these show "−4.449" and "−4.45°/day".

### 4. inertial-navigation, line 353: lesson sentence (figure right, lesson to change)

**Found.** Confirmed with the figure's own `simulate`, 10 minutes, unaided and then with GPS aiding:

| Grade | Unaided | GPS-aided |
|---|---|---|
| Consumer | 189 km | 3.2 m |
| Tactical | 3.48 km | 2.2 m |
| Navigation | 105 m | 0.44 m |

For the navigation grade both ends of the sentence are wrong. Content, so not edited. Replacement for `content/11-gnc/02-inertial-navigation.md` line 353:
- old: "Go back to the drift figure on the previous page and switch on GPS aiding: the error drops from kilometers to a few meters, whatever the grade of IMU."
- new: "Go back to the drift figure on the previous page and switch on GPS aiding: whatever the grade of IMU, the error drops to a few meters or less."

"Previous page" is right: the figure (line 194) sits in the section before. I kept the proofreader's change to the figure's own caption ("within a few meters whatever the grade"), which is true for all three grades.

### 5. lagrange-points: the Hill estimate (fixed)

**Found.** Confirmed.

**Changed.**
- old: `const hill = Math.cbrt(mu / 3);`
- new: `const hill = Math.cbrt(mu / (3 * (1 - mu)));`, with a comment that m/M = μ/(1 − μ).
- Readout label, old: "L1 to small body (Hill estimate)"; new: "L1 to small body, *r/a* (Hill estimate)", with r/a set as math. These are the lesson's symbols, defined just before the figure. This also settles the proofreader's "no unit" point.

**Now:**
- Earth–Moon reads "0.151 (0.160)". The lesson's table gives 61,500/384,400 = 0.160, and its exact L1 is 58,000 km = 0.151.
- Pluto–Charon reads "0.298 (0.344)". The lesson problem's data (m/M = 1.586e21/1.303e22) gives 0.344.

### 6. hohmann-transfer naming (aligned)

**Kept** the proofreader's changes:
- "phase angle", which matches 10-orbits/06-orbital-maneuvers lines 143 and 259
- "15.6 times": the maximum is at r₂/r₁ = 15.58, and the lesson (line 437) says ≈ 15.6.

**Changed.**
- The comments now say "phase angle": the docstring, the mean-motion comment and `{/* phase angle arc */}`. I left the variable name `lead`, which the reader never sees.
- The proofreader's `.replace("-", "−")` patches are replaced by `formatNumber(…, ".0f")` and `formatNumber(…, ".1f")`. Lowering from GEO to 200 km reads "−24°" and "phase angle at burn 1: −23.6°".

### 7. orbit-3d (one fixed, one left)

**Changed** (caption):
- old: "its highest latitude is the inclination"
- new: "its highest latitude is the inclination (180° − i for a retrograde orbit)"
- This matches 10-orbits/04-orbital-elements line 179.

**Left: the slider suffix "(capped: perigee)".** This is taste. The perigee readout already turns to a warning when the cap bites.

**Left: "each lap lands further west".** When the shift is over 180° the readout says "X° east", which is the same thing modulo 360°. The caption describes the default, 84.2° west.

**Kept** the proofreader's "Three more are rotations" and the `fx` tick labels.

### 8. kepler-anomalies caption, "directly above" (fixed)

- old: "the circle point directly above the real spacecraft"
- new: "the circle point directly above or below the real spacecraft"

This is the smallest exact fix, and it is the glossary's own wording (glossary-orbits-1.yaml line 412).

Optional lesson change: the lesson's summary states the definition generally (05-keplers-equation line 481):
- old: "$E$ is the angle at the center to the point on the circle straight above the spacecraft."
- new: "$E$ is the angle at the center to the point on the circle straight above or below the spacecraft."

The static figure's caption at line 47 ("lies straight above") describes its own drawing, so it can stay.

### 9. recovery-timeline, entry burn off (left)

The figure and the lesson agree on what the lesson claims: q ×2.9 and heating ×4.6, against "about threefold" and "four- to fivefold" (08-booster-recovery line 126).

The failed landing is the model behaving honestly. The landing burn lights at 11.9 km while the stage is doing 1,678 m/s. Stopping in that height needs about 118 m/s², about 12 g, and one Merlin cannot give that. The lesson's think that follows (line 135, "by the time the landing burn could start, the harm is done") covers the point.

Optional addition at the end of line 126: "Without it, the simulated stage doesn't even land: it's still doing about 1.7 km/s when the landing burn lights, and it hits the deck at about 180 m/s."

### 10. upper-stage-guidance label (fixed)

**Changed.**
- Readout label, old: "Orbit achieved"; new: "Outcome", the label the suicide-burn lander and the labs use. "Orbit achieved: suborbital (perigee −654 km)" said the opposite of what happened.
- `km()`, old: `` `${Math.round(m / 1000)} km` `` (plus a `.replace` for the minus); new: `` `${formatNumber(m / 1000, "int")} km` ``. This gives a real minus and thousands commas.

**Left.** In one edge case (open loop, 95% thrust loss at 80 s) the perigee is −212 m, which reads "suborbital (perigee 0 km)". It read the same before; it is rounding.

## Minus signs across the batch

**Through `formatNumber` now:**
- sun-sync-designer: Ω̇, the 90-day drift, the marker label
- hohmann-transfer: the arc label and the bottom label
- constellation-viewer: the canvas latitude labels (this replaces the proofreader's `String(lat).replace`)
- upper-stage-guidance: `km()`
- bang-bang-landing:
  - throttle range: `pctText`, old `` `${Math.round(f * 100)}`.replace("-", "−") ``, new `formatNumber(f * 100, "int")`
  - "Polynomial extra", old `` `${extra >= 0 ? "+" : "−"}${Math.abs(Math.round(extra))}` ``, new `` `${Math.round(extra) > 0 ? "+" : ""}${formatNumber(extra, "int")}` ``
  - The old "Polynomial extra" showed "−0" at (v0 20, tgo 14), (42, 11) and (48, 10.5), and "+0" at nine other states. Now those read "0". The default still reads "+47", and the infeasible case (v0 50, tgo 8) reads "−14".

**Already right:**
- `km`/`fx` in `_orbitsa-geom.ts`, used by conic-explorer, orbit-3d and others
- every `Readout` given a number value

**Plot axis ticks and tooltips.** These are handled by an uncommitted change in `src/widgets/lib/Plot.tsx` that is not mine: `tickLabel` swaps "-" for U+2212. Because of it, the negative ticks print "−" in these figures:
- sun-sync-designer: y axis
- bang-bang-landing: y axis
- polynomial-divert: x and y axes
- upper-stage-guidance: pitch

If that lib change were dropped, those ticks would print hyphens again. I added no per-figure axis formats.

**Scan.** I rendered about 50 figure states: the defaults plus every state named in the report. In the visible text I looked for a hyphen before a digit, "−0", "+0", NaN, undefined and Infinity, and found none. A parabola's a reads "∞ km", which is right.

## The proofreader's wording changes (`git diff`)

All of them were correct, and I kept them:
- conic-explorer: the aria-label, which fixes "A ellipse orbit"
- equal-areas: "distance and horizontal speed trade off", which is right because h = r v⊥ is constant while r v is not
- hohmann-transfer: "phase angle" and "15.6 times"
- ins-drift-growth: "within a few meters"
- orbit-3d: "Three more are rotations" and the `fx` ticks

Their `.replace("-", "−")` patches in constellation-viewer, hohmann-transfer and sun-sync-designer now go through `formatNumber` instead.

## Lesson sentences that need changing

1. **Required (item 4).** `content/11-gnc/02-inertial-navigation.md` line 353:
   - old: "Go back to the drift figure on the previous page and switch on GPS aiding: the error drops from kilometers to a few meters, whatever the grade of IMU."
   - new: "Go back to the drift figure on the previous page and switch on GPS aiding: whatever the grade of IMU, the error drops to a few meters or less."
2. **Optional (item 8).** `content/10-orbits/05-keplers-equation.md` line 481: "straight above the spacecraft" becomes "straight above or below the spacecraft".
3. **Optional (item 9).** `content/11-gnc/08-booster-recovery.md` line 126: append the sentence given under item 9.

No lesson sentence quotes a number my fixes changed:
- Lagrange: 61,500 km now matches the figure's 0.160.
- Kepler: the lesson's "three or four" now agrees.
- Lander: the lesson's 1.23 and 1.02 are at another mass and about the other vehicle, as explained under item 1.

## Tests

- `bun run typecheck`: clean, exit 0, on the final run. One earlier run in my session failed on `src/widgets/propulsion/expansion-altitude.tsx(30,43): Cannot find name 'expansionOf'`. That file belongs to another batch, and the error was gone by the final run.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/launch-window.test.ts tests/qa-fig-orbits-gnc.test.tsx`: 142 pass, 0 fail. Before my edits the first four files gave 136 pass, 0 fail. `launch-window.test.ts` passes, and `_launch-window-model.ts` is untouched.
- The new `tests/qa-fig-orbits-gnc.test.tsx` has 6 tests:
  - the lander caption reads 1.35 for both vehicles
  - `newtonSteps` starts from M + e sin M, its count means exactly "within 1e-10 after k steps and not after k − 1", and it is at most 4 for e ≤ 0.6
  - lagrange-points reads 0.160 and 0.344
  - sun-sync-designer shows no "−0.0" after the button at 400, 700 and 1,000 km, and reads "−4.449" at i = 50°
  - bang-bang-landing reads "0" (not "−0") at (20, 14) and "+47" at the default
  - hohmann-transfer reads "−23.6°", and upper-stage-guidance reads "Outcome … −654 km"
- Not run: `bun run check`, because no content was changed.
- No browser check: the brief forbids browser tools and servers. A hook suggested one, and I declined for that reason. The figures were checked by server-side rendering (`renderToString`) instead.
- `kepler-anomalies.tsx` now has a named export (`newtonSteps`) next to its default export. `ins-drift-growth.tsx` already does the same with `simulate`. The registry uses only the default export, so nothing changes for the app.
