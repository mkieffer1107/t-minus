# fig-labs-a: proofreading report

My files are the fourteen `_`-helpers of the lab figures in `src/widgets/labs/`. They hold the models and a few
strings, and the figures that show them (`ascent-lab`, `gps-*`, `hopper-lab`, `landing-*`, `orbit-*`) belong to
fig-labs-b. In each helper I listed every string and template literal outside comments and traced each one to the
place where a figure shows it. I then ran the models and checked them against every claim the five lab lessons make
about what the figures show: content/04-flight/07-lab-ascent-sim.md, content/12-comms/13-lab-gps-solver.md,
content/09-control/13-lab-tvc-hopper.md, content/11-gnc/07-lab-landing.md and content/10-orbits/16-lab-orbit-sandbox.md.
The scripts are in <scratch, not kept>/fla/.

**Text fixes: none.** I found no reader-visible wording in these files that is wrong.

## Per file

| File | Result |
|---|---|
| `_ascent-model.ts` | Read, nothing wrong. Its only visible strings are the event labels on the time-history reference lines: "MECO", "SECO", "Max-Q", "Impact" and "S2 burnout". "Stage 2" (ignition) is suppressed in the histories, and "Burnout" appears only in the first-stage-only mode that the tests use. "Max-Q" matches the glossary term. See note 5 about "S2". |
| `_ascent-jax.ts` | Read, nothing wrong. No visible text. The sweep grid has 19 kicks from 0.5 to 5° and 21 upper-stage pitches from −10 to 50°, which is 399 cells, as the lesson says. |
| `_gps-model.ts` | Read, nothing wrong. No visible text: its only strings are the engine names "analytic" and "jax". |
| `_gps-jax.ts` | Read, nothing wrong. Its only strings are `console.error` messages, which the reader never sees. |
| `_hopper-sim.ts` | Read, nothing wrong. No visible text. "Hopper H-1" appears only in a code comment. |
| `_hopper-jax.ts` | Read, nothing wrong. No visible text. `MC_SPREAD` is printed by `hopper-lab.tsx` (see note 2). |
| `_landing-model.ts` | Read, nothing wrong. The preset labels "Gentle", "Divert" and "Late divert" match the lesson's bold names. "H-1" appears only in comments. |
| `_landing-opt.ts` | Read, nothing wrong. No visible text. |
| `_landing-disp.ts` | Read, nothing wrong. No visible text. |
| `_landing-ui.tsx` | Read, nothing wrong. Its only visible literal is "—" for a missing readout value, which is allowed. |
| `_orbit-core.ts` | Read, no wording errors. `fmtDuration` and `fmtInt` produce outputs like "45 s", "59 min", "1 h 32 min", "3 d 0 h", "∞", "−1,234" (with a real minus sign) and "0" (never "−0"). See note 1 for a rounding edge. |
| `_orbit-ui.ts` | Read, nothing wrong. `fmtKm` gives "−250 m", "1.40 km" and "35,786 km" with a real minus sign, and "—" for a missing value. `fmtDv` gives "2,399" and "0.34". |
| `_orbit-sim.ts` | Read, nothing wrong. No visible text: the status codes become sentences in `orbit-sandbox.tsx`. |
| `_orbit-helio.ts` | Read, nothing wrong. No visible text. |

## Lesson numbers checked against the models (all agree)

- **Ascent:**
  - Default flight: 351.9 × 448.1 km, ideal Δv 9,790 m/s, losses 2,062 m/s, drag plus back-pressure 81 m/s. MECO at 89.0 km, 2.678 km/s and 35.3°.
  - Kick 0: apogee 640 km and the stage falls back. Stage-1 gravity loss 1,482 m/s, total gravity loss 3,432 m/s, stage-2 steering loss 715 m/s.
  - Kick 4: MECO at 42.8 km, drag 4,261 m/s, and it crashes.
  - The low-loss goal is reachable: kick 3, level-off 400 s, θ₂ 28° gives a 157 km perigee and a 1,500 m/s loss.
  - Throttle-down lowers max-q by 1.9 to 4.5 kPa ("2 to 5 kPa").
  - The optimizer gives a 1,478 m/s loss, 9,437 m/s ideal, 151 × 649 km.
  - The jax sweep matches the TS model cell for cell. Orbit cells: 81 at 5 t, 65 at 15 t, 5 at 20 t and 0 at 22 t ("only a handful … at 20 t, and by 22 t none do").
- **GPS:**
  - Six satellites: GDOP 3.24, HDOP 1.51, VDOP 2.30. Eight satellites: GDOP 2.32.
  - Iterates from the Earth's center: 6,371 km, then 1,299 km, 42.8 km, 56 m and 7.7 m.
  - Monte-Carlo horizontal RMS 4.30 m against 4.53 m predicted. c·b = 64.2 km, which is 214.15 µs.
  - The fix without the clock lands 89 km away, 84 km of it downward (see note 4).
- **Hopper:**
  - LQR K at 2,000 kg = [0.026, 0.092, 1.344, 0.795]. The cascade as a K row is [0.038, 0.122, 1.5, 1.0].
  - μc = 6.54 at liftoff, 5.23 at 1,600 kg and 10.0 at full thrust. ζ_min = 0.051 and 0.409 for the two K_dθ cases.
  - Hovering with no mass model and no integral: z = 11.73 m at 50 s (m = 1,638 kg) and 12.04 m at 60 s ("about 2 m above").
  - In a 5 m/s wind the offset is 1.54 × a_w/K_px (lesson: ≈ 1.56). The wind force is 470 N at 10 m/s.
  - Monte-Carlo (256 flights, seed 7): reference gains 88.7% (~89%). K_px 0.4 gives 98.8% and LQR with x_max 0.7 gives 98.0% (~98%). The failures land 1.5 to 2.2 m downwind.
  - Delay: stiff gains land up to 120 ms and fail at 140 ms. The default gains land up to 200 ms.
- **Landing:**
  - Formula ignition altitude 1,580.8 m. With constant mass: soft landing, 4,010 kg of propellant, 13.1 s burn.
  - With depletion: lighting at the formula's altitude stops 99.6 m up and hits at 44 m/s. The corrected altitude is 1,513.7 m (67 m lower) and uses 3,678 kg.
  - T/W at 40% throttle is 1.15. Guidance with t_go 15 asks for 491% throttle and 59° of tilt. The best T is 17 s, which uses 151.7 kg.
  - Optimizer, Divert: 146.4 kg in 15.45 s. With the time fixed at 17 s: 152.7 kg. w = 0: 146.7 kg. w = 1,000: 143.0 kg, but it misses by 0.79 m.
  - Optimizer, Gentle: 40% throttle, then a ramp to 100%.
  - Dispersions, three seeds: closed loop 1σ 0.55–0.59 × 0.46–0.53 m, with 9–14% too fast ("one in eight"). Open loop 66–70 × 53–62 m, centered 69–73 m short.
- **Orbits:**
  - 400 km orbit: 7,672.6 m/s, period 92.4 min (shown as "1 h 32 min").
  - Hohmann to GEO: 2,399.4 + 1,457.2 = 3,856.6 m/s with a 5 h 17 min coast.
  - Over one period at 20 s steps, Euler gains 18.6% in energy (a grows by 1,548 km). RK4 drifts by 1.04 × 10⁻⁹.
  - Earth–Mars: v∞ 2.945 km/s, 258.9 days, phase 44.3°. Mars's SOI is 577,227 km, the synodic period 779.9 days, and Mars moves 2.08 million km a day.
  - Window strip: 8 days wide at the Hohmann v∞, around day 300. At 4 km/s it is 2 days wide around day 306, and at 5 km/s 3 days wide around day 311, each with a second, slower dip (452 and 591 days of flight). Windows recur after 780 days. All as the lesson says.

## For the editor

1. **`fmtDuration` (`_orbit-core.ts`) shows "60 min" for 3,570–3,599 s.** This is a rounding bug in the logic, not the wording. The minutes branch rounds without carrying into hours, while the hours and days branches do carry ("1 h 0 min", "3 d 0 h"). You can see it in the orbit sandbox's countdown, "planned: … in 1 h 0 min", which then shows "in 60 min" and then "in 59 min". Just below that range, 89.5–89.9 s shows "90 s" and 90 s shows "2 min". The fix is `if (s < 3570) return …min` (or carry when the rounded value is 60). It is cosmetic, and I did not change it because it is logic.
2. **`hopper-lab.tsx` (fig-labs-b's file)** prints the Monte-Carlo mass range from `MC_SPREAD` as "mass (1600–2000 kg)", with no thousands separators. The lesson's table writes "1,600 to 2,000 kg". Formatting it with `toLocaleString("en-US")` would fix this, but that is a code change in their file.
3. **Landing lesson, line 381:** "The optimizer shows max–min–max this time". For Late divert the model's throttle goes about 92% → 61% → 100%. That is high–low–max: the first phase is not quite at full throttle, and the low phase sits well above 40%. Line 363 already explains why the tilt limit raises the low phase, so this is loose rather than wrong. One option: "something close to max–min–max".
4. **GPS lesson, line 402:** "Leaving the clock out puts the fix nearly 100 km away". The model gives 82–94 km depending on the satellites in use (89 km with the default six). The main text ("more than 64 km") is right. "About 90 km" would be tighter. Low priority.
5. **"S2 burnout"** (an `_ascent-model.ts` event label, shown in the ascent figure's time histories when stage 2 runs dry). The figure otherwise says "Stage 2" (table header), and the course never defines "S2". I left it because the label sits on a crowded time axis and is understandable, but "Stage 2 burnout" would be clearer if the space allows. This needs a decision.
6. **Not visible to the reader, for the record:** `VEHICLE.s1.ispSl = 282` in `_ascent-model.ts` is never used. The model takes the mass flow from the vacuum Isp (311 s) and the sea-level thrust from F_vac − p₀A_e, so the sea-level Isp it implies is 287.6 s. The public Falcon 9 thrust and Isp figures are not consistent with each other at the 2% level. Nothing the reader sees quotes 282 s in this lab.

## Checks

- `bun run typecheck`: clean.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail.
- Also ran the lab model tests (`tests/ascent-lab.test.ts`, `orbit-lab`, `landing-lab`, `gps-lab`, `control-labs`, `qa-labs`): 61 pass, 0 fail.
- No file outside the scratchpad was changed.
