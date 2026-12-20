# fig-orbits-gnc: proofreading report

Files read: 28 of 28. Text fixes: 15, in 7 files. Nothing outside reader-visible strings was changed.

Checks after editing:
- `bun run typecheck`: exit 0, no errors in any file.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail. All 18 orbit and guidance figures render.
- I also ran `tests/launch-window.test.ts` because it pins strings in `_launch-window-model.ts`: 6 pass. I did not touch those strings.

At their defaults, every readout was recomputed with `bun` scripts. Those scripts reuse the figures' own modules and sit in `docs/proofread/reports/fog-tmp/`. The results were compared with the lesson passage that shows each figure.

## Per file

### Helpers with little or no visible text: read, nothing wrong
- `src/widgets/orbits/_launch-window-geometry.ts`: no visible text.
- `src/widgets/orbits/_launch-window-model.ts`: the strings are "due east", "northbound", "southbound", "out of reach", "now", "never", "always", "1 h 00 min", "40 min", "under a minute" and "44.9° NE". All are correct. The azimuth is wrapped to 0–360°, so it never shows a hyphen.
- `src/widgets/orbits/_orbits1-plane.ts`: no visible text.
- `src/widgets/orbits/_orbits2-util.ts`: `fmtDuration` is fine. The constants match AUTHORING and the lessons (J2 1.08263e-3, Earth radius 6,378.137 km).
- `src/widgets/orbits/_orbits3-shared.ts`: no visible text.
- `src/widgets/orbits/_orbitsa-geom.ts`: `km()` and `fx()` already print a real minus, and `duration()` is fine.
- `src/widgets/orbits/_orbitsb-lambert.ts`: the date and month labels ("14 Nov 2026", "Jan ’27") are fine.
- `src/widgets/gnc/_gnc1-ascent.ts`: no visible text.
- `src/widgets/gnc/_gnc1-lander.ts`: the vehicle names "Falcon 9 booster" and "Test rocket" are right. The constant is named `HOPPER`, but that name is never shown.
- `src/widgets/gnc/_gnc2-landing.ts`: no visible text. "Hopper H-1" appears only in comments.
- `src/widgets/gnc/_gnc2-recovery.ts`: no visible text. "manoeuvre" appears only in a comment.

### `src/widgets/orbits/conic-explorer.tsx`: 1 change
- Svg aria-label, old: `` `A ${kind} orbit around the Earth with eccentricity ${e.toFixed(2)}` `` → new: `` `An orbit around the Earth with eccentricity ${e.toFixed(2)} (${kind})` ``. Why: the old text read "A ellipse orbit" at the default, and "A circle orbit" or "A hyperbola orbit" elsewhere.
- Verified at the defaults: p 12,000 km, a 16,000 km, apogee radius 24,000 km, ε −12.46 MJ/kg. In speed mode at ν = 60°: r 9,600 km, v 7.624, v_circ 6.444, v_esc 9.113 km/s. For the hyperbola at e = 1.5: v∞ 4.99 km/s = √(2ε). The captions match conic-orbits (line 135) and vis-viva (line 120).

### `src/widgets/orbits/constellation-viewer.tsx`: 1 change
- Canvas latitude labels, old: `` ctx.fillText(`${lat}°`, … ) `` → new: `` ctx.fillText(`${String(lat).replace("-", "−")}°`, … ) ``. Why: "-30°" and "-60°" were printed with a hyphen as the minus sign.
- Verified: the Starlink-like preset gives λ 8.45° (lesson 8.45°), a footprint of 941 km, 87.9% covered and 9.8 in view (lesson "about ten"). GPS gives λ 66.3°, 100% covered, 7.2 in view. GEO gives λ 71.4°, 91.2%, 1.1.

### `src/widgets/orbits/cw-relative-motion.tsx`: read, nothing wrong
- The presets match Clohessy–Wiltshire: drifting 3π km per lap from 1 km lower, and the 2:1 fly-around ellipse. The lesson rendezvous (line 299) says "Start 2 km behind the station", which matches.

### `src/widgets/orbits/equal-areas.tsx`: 1 change
- Caption, old: "Watch the readout h = r v⊥: speed and distance trade off so their product never changes." → new: "…: distance and horizontal speed trade off so their product never changes." Why: r·v is not constant on an ellipse; r·v⊥ is. The lesson two-body-problem calls v⊥ "the horizontal part of the velocity" (lines 178 and 257).
- Verified: the period is 11 h 58 min, each of the 8 slices is 89.8 min, and h is 82,318 km²/s at e = 0.6.

### `src/widgets/orbits/hohmann-transfer.tsx`: 5 changes
- Caption, old: "it must start ahead of you by the lead angle" → new: "by the phase angle". Why: the lesson orbital-maneuvers (lines 143 and 259) calls this angle the phase angle φ. In standard usage the lead angle is the angle the target turns during the coast, n₂·t = 79.6° for GEO, which is not the 100.4° the figure shows. "Lead angle" appears nowhere in `content/`.
- SVG label, old: `` `target lead at burn 1: …°` `` → new: `` `phase angle at burn 1: …°` ``. Why: the same name as the caption and the lesson.
- Caption, old: "push the outer orbit past about 15 times the inner radius" → new: "past about 15.6 times". Why: the maximum is at r₂/r₁ = 15.58, and the lesson (line 437) says ≈ 15.6. Between 15 and 15.58 the total is still rising.
- The arc label `toFixed(0)` and the bottom label `toFixed(1)` now pass through `.replace("-", "−")`. Why: on lowering transfers the angle is negative, for example −16.7° for 1,000 → 200 km and −23.6° for GEO → 200 km, and it printed with a hyphen.
- Verified LEO→GEO: Δv₁ 2.397, Δv₂ 1.456, total 3.854 km/s, 5.29 h, phase 100.4°. The lesson gives 2.397, 1.457, 3.85, 5.29 h and ≈ 100°. The last digit of Δv₂ is rounding. The GPS, Moon and GEO→LEO presets also check out.

### `src/widgets/orbits/kepler-anomalies.tsx`: read, no text fix (see editor item 2)

### `src/widgets/orbits/lagrange-points.tsx`: read, no text fix (see editor item 5)
- The point colours named in the text (orange, amber, green) match the code. The Routh limit 0.0385 matches the lesson.

### `src/widgets/orbits/launch-window-globe.tsx`: read, nothing wrong
- The caption's "pass under the hoop" is a fine variant of the lesson's "pass through the hoop". The spoken status strings are fine.

### `src/widgets/orbits/orbit-3d.tsx`: 3 changes
- Caption, old: "a and e set the size and shape. The other three are rotations:" → new: "Three more are rotations:". Why: the title is "Six numbers"; after a and e there are four more, the three rotations plus ν, which "press play" moves. "The other three" miscounts.
- Ground-track map, latitude tick labels: old `` `${lat}°` `` → new `` `${fx(lat, 0)}°` ``.
- Longitude tick labels: old `` `${lon}°` `` → new `` `${fx(lon, 0)}°` ``.
  Why for both: −60, −30, −180 and −90 printed with a hyphen. `fx` is already imported and gives a real minus.
- Verified at the defaults: period 5 h 36 min, 4,822 × 14,422 km, "84.2° west", "±50°".

### `src/widgets/orbits/porkchop-plot.tsx`: read, nothing wrong
- The best ideal cells are C3 8.68 km²/s² and v∞ 2.65 km/s, about 180°. The lesson gives 8.67 and 2.65. The window years "2026", "2028–29", "2031" and "2033" match the departures.

### `src/widgets/orbits/sun-sync-designer.tsx`: 3 changes
- Readout Ω̇: `….toFixed(3)` → `….toFixed(3).replace("-", "−")`.
- Readout "Node vs Sun after 90 days": `${drift90.toFixed(1)}` → `${drift90.toFixed(1).replace("-", "−")}`.
- Plot marker label: `….toFixed(2)}°/day` → `….toFixed(2).replace("-", "−")}°/day`.
- Why for all three: below 90° inclination the rate is negative, for example −4.449°/day at i = 50°, and it printed with a hyphen.
- Verified: SSO rate 0.98565°/day. The Sun-synchronous inclination at 700 km is 98.19° (lesson 98.2°).

### `src/widgets/gnc/bang-bang-landing.tsx`: read, nothing wrong
- Optimum 101.6 kg, switch at 6.73 s. Polynomial guidance at t_go 15 s costs +16.7% (lesson "about 17%"); at t_go 20 s, +47.5% (lesson "nearly 50%").

### `src/widgets/gnc/ins-drift-growth.tsx`: 1 change
- Caption, old: "keeps the error at a few meters whatever the grade" → new: "keeps the error within a few meters whatever the grade". Why: with GPS on, the navigation grade ends at 0.44 m rms, so "at a few meters" was wrong for it. Consumer ends at 3.2 m and tactical at 2.2 m.
- Verified: tactical gives 1.77 km + 1.71 km = 3.48 km at 10 min. Consumer gives 189 km and navigation 105 m. These are inside the lesson's table (≳ 100 km, 3–20 km, ≈ 100 m). The legend labels "1 mg", "10 mg", "50 µg", "1 °/h", "100 °/h" and "0.01 °/h" match the table.

### `src/widgets/gnc/polynomial-divert.tsx`: read, nothing wrong
- Default (t_go 15 s, divert 300 m): peak 93%, lowest 81%, tilt 19°, "lands, 0 m off".
- The lesson (landing-guidance, lines 286–292) checks out:
  - t_go 10 s: peak 209%, tilt 91°, so the thrust points down.
  - t_go 25 s: lowest 28%, and the plan dips 4.5 m below the pad.
  - Divert 300 → 0 m: peak 93 → 88%, tilt 19° → 0°.

### `src/widgets/gnc/recovery-timeline.tsx`: read, nothing wrong
- Droneship: 20.4 t, 1.5 km/s, 157 kPa, "664 km downrange".
- Return to launch site: boostback 29.2 t against 9.6 t for the entry and landing burns (lesson "29 t against 10 t"). Δv per burn: boostback 1.66, entry 0.25 and 1.00, landing 0.50 and 0.54 km/s, which matches the lesson's table.
- Droneship with the entry burn off: q ×2.9 and heating ×4.6 (lesson "about threefold", "four- to fivefold").
- The apogees are 124 and 140 km (lesson "100–140 km"). The dry mass of 25.6 t matches.

### `src/widgets/gnc/suicide-burn-lander.tsx`: read, no text fix (see editor item 1)
- At the defaults, the ideal ignition is 1.75 km and about 4.1 t is burned. The lesson (line 315) says "about 1,750 m" and "about 4 t". T/W at ignition is 2.69.
- The outcomes match the "three ways to get it wrong" paragraph. The test rocket is never called "Hopper".

### `src/widgets/gnc/upper-stage-guidance.tsx`: read, nothing wrong
- Default (20% loss at 100 s, closed loop): "200 km × 200 km", burn 432 s against a nominal 363 s, 2.4 t left. The lesson says "about a minute longer".
- Open loop: "suborbital (perigee −654 km)". The lesson says "perigee deep inside the Earth".
- 60% at 0 s runs out of propellant. The lesson says "large and early".

### Checked across all 28 files
- No visible "Hopper" anywhere.
- No exclamation marks.
- No em dash used as punctuation. The lone "—" for a missing value in porkchop, bang-bang and INS is allowed.
- No British spelling in visible text. "centre" and "manoeuvre" appear only in identifiers and comments.
- No figure mixes "you" and "we".
- Left as house style: "round" used as a preposition (the lessons use it throughout), and "100 %" with a space in the bang-bang and divert captions (several other figures write it the same way).

## For the editor

1. **suicide-burn-lander: the caption shows the wrong vehicle's number (a code bug).** Line 54 is `const twMinLand = (L.Fmax * L.minThrottle) / (L.mDry * G0);`, and `L` is the *selected* vehicle. The caption sentence is always about the Falcon 9: "The Falcon 9 stage cannot hover even at minimum throttle (F_min/W = … near empty)". With "Test rocket" selected it shows 1.02, the test rocket's own value; the Falcon 9 figure is 1.35. Fix: compute it from `FALCON`, which is already imported: `(FALCON.Fmax * FALCON.minThrottle) / (FALCON.mDry * G0)`.

2. **kepler-anomalies: the "Newton steps to 10⁻¹⁰" readout disagrees with the lesson.** The figure starts from E₀ = M (from π when e ≥ 0.8). It also counts the step whose correction first falls below 1e-10, which is one more than the step that reached the answer. The lesson keplers-equation (lines 180–186) teaches E₀ = M + e sin M and says "Three or four steps reach machine precision". At the default e = 0.6, over 720 values of M:
   - the figure shows 5 for 476 of them, 4 for 202, and 3 for 40;
   - starting from the lesson's guess gives 4 for 502 and 5 for 142.

   Either start from M + e sin M and count to convergence, or reword the lesson.

3. **sun-sync-designer: "−0.0" after "Make it Sun-synchronous".** The 90-day drift shows "−0.0" (before my change it was "-0.0") at 57 of the 131 altitude steps, for example 400 km. That is because the inclination is rounded to 0.01°. Fix (logic): format `Math.abs(drift90) < 0.05 ? 0 : drift90`, which gives "+0.0".

4. **inertial-navigation, line 353 (lesson):** "switch on GPS aiding: the error drops from kilometers to a few meters, whatever the grade of IMU". For the navigation grade the figure goes from 105 m to 0.44 m. Suggest: "the error drops to a few meters or less, whatever the grade of IMU".

5. **lagrange-points: the "Hill estimate" formula differs from the lesson.** The readout uses ∛(μ/3) with μ = m/(M+m). The lesson three-body (lines 110–131) uses (m/3M)^(1/3).
   - Earth–Moon: 0.159 against the lesson's 61,500/384,400 = 0.160.
   - Pluto–Charon: 0.331 against 0.344.

   Use m/M if it should match the lesson exactly. Separately, the readout "L1 to small body (Hill estimate)" has no unit; it is a fraction of the separation. Something like "(fraction of separation)" would help.

6. **hohmann-transfer naming (done, but worth knowing):** "lead angle" became "phase angle" to match the lesson. The code comments and the variable `lead` still say "lead". They are invisible, but someone may want them aligned.

7. **orbit-3d, minor (left):**
   - "its highest latitude is the inclination" holds only for i ≤ 90°. For a retrograde orbit it is 180° − i. The readout already handles this; the caption does not.
   - The slider suffix "(capped: perigee)" is terse. "(capped so the perigee clears the Earth)" would be clearer.

8. **kepler-anomalies, minor (left):** the caption calls E the angle to "the circle point directly above the real spacecraft". In the lower half of the orbit that point is below the spacecraft. The lesson's static figure says "straight above" too; "the circle point in line with the spacecraft, perpendicular to the major axis" would be exact.

9. **recovery-timeline (behaviour, just so it is known):** with the entry burn off, the droneship case ends "Hits the surface at 176 m/s". The stage is still at about 1,680 m/s at 11.9 km, the highest point where the model lets the one-engine landing burn light. The lesson (line 126) mentions only q and heating for this case. It could add that the landing fails too.

10. **upper-stage-guidance, minor:** when the stage does not reach orbit, the readout reads "Orbit achieved: fell back into the atmosphere" or "Orbit achieved: suborbital (…)". A neutral label such as "Result" would read better. Left, because the meaning is clear.
