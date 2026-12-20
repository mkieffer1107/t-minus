# fig-propulsion-b: proofreading report

I read all 14 assigned files (14 of 14). For each one I read the lesson passage around its `::widget`, and I worked out the default readouts with `bun` scripts that import the widget's own model. 12 wording fixes went into 6 files (11 string literals). I changed no logic, numbers, constants, layout, styling, names, helpers (`_*.ts`), lessons or tests.

Checks after the last edit: `bun run typecheck` exits 0. `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx` gives 130 pass, 0 fail. No test quotes any of the changed text.

## Per file

### src/widgets/propulsion/cooling-wall-temperature.tsx (12-engine-cooling.md:180)
Read, nothing certainly wrong. At the defaults (copper, flow 1.00, 0.8 mm) the figure gives q = 39.8 MW/m², T_wg = 747 K, T_wc = 648 K and a gas-film share of 84%. That matches the lesson's example (750 K / 650 K, 84%). Nickel gives T_wg ≈ 1,600 K, and doubling the flow lowers T_wg by about 150 K. Both match the lesson. One unsure item is listed below.

### src/widgets/propulsion/engine-cycle-diagram.tsx (10-engine-cycles.md:173)
Changes:
1. Fuel-rich staged combustion note: "the turbine exhaust is still fuel, so it is injected and burned" → "the turbine exhaust is still fuel-rich, so it is injected and burned". Why: the preburner gas is steam with a lot of hydrogen in it, not fuel. The figure's own readout and the plumbing model call it fuel-rich.
2. Same note: "RS-25 has two preburners, one per turbopump." → "…, one per high-pressure turbopump." Why: the RS-25 has four turbopumps. The engine-plumbing caption ("two preburners and four turbopumps") and the plumbing model ("one for each high-pressure turbopump") both say so.
3. Electric pump, readout "Turbine driven by": "battery-powered electric motors" → "no turbine: battery-powered motors". Why: the next readout says "no turbine", so as written the pair contradicted itself. The new value follows the pressure-fed pattern ("no pumps: tank pressure").
4. Svg aria-label: `Schematic flow diagram of a ${label} engine cycle` → `… of the ${label} engine cycle`. Why: the old text gave "a expander engine cycle" and "a electric pump engine cycle".

### src/widgets/propulsion/engine-plumbing.tsx (10-engine-cycles.md:177)
Change:
1. Caption: "Step through to follow one propellant from tank to chamber; point at a part, or focus the drawing and use the arrow keys, to name it." → "Step through, or focus the drawing and use the arrow keys, to follow each propellant from tank to chamber; point at a part to name it." Why: the arrow keys step along the flow (`onKey` calls `next()`/`prev()`, and the aria-label says "Arrow keys step along the flow"). They do not name parts. The steps also follow both propellants, not one.

A behavior bug is reported below (hover shows "Pipe: .").

### src/widgets/propulsion/engine-workbook.tsx (16-design-an-engine.md:187)
Changes:
1. `separates (pₑ = … pₐ)` → `separated (pₑ = … pₐ)`. Why: it follows the readout label "At sea level, the flow is", and "the flow is separates" is ungrammatical.
2. `risk of separation (pₑ = … pₐ)` → `at risk of separating (pₑ = … pₐ)`. Same reason: "the flow is risk of separation".
3. I_sp SL/vac readout, missing sea-level value: "–" (en dash) → "—" (em dash). Why: AUTHORING §7.12 says an em dash stands for a missing value. The ṁ, D_t and D_e readouts in the same figure already use "—".
4. Nozzle sketch label "flow detaches at sea level" → "flow may detach at sea level". Why: the label is drawn in both the amber state (0.25 ≤ pₑ/pₐ < 0.4, where the readout says only "at risk") and the red state. That includes the default design (pₑ/pₐ = 0.274), so at the defaults the drawing said the flow detaches while the readout said it was only at risk. The lesson (line 63) puts Summerfield's onset at 0.25 to 0.4 pₐ.

I checked the numbers. At the defaults (1000 kN SL, 100 bar, O/F 3.6, ε 40) the figure gives T_c 3678 K, M 22.4, γ 1.128, c* ≈ 1842 m/s, C_F 1.564/1.970, I_sp 294/370 s, ṁ 347 kg/s, D_t 28.5 cm, D_e 1.80 m and pₑ 0.277 bar. The lesson's worked example (200 bar, ε 25) gives C_F 1.788/1.915, I_sp 336/360 s, D_t 18.9 cm, ṁ 304 kg/s and D_e 0.94 m, all matching. The best attached nozzle at 100 bar is ε ≈ 13.9 at 318.8 s (the lesson says about 14 and 319 s). c* peaks at O/F 2.97 and I_sp at 3.46. The design-review answer (250 bar, ε 29) gives 341/363 s, D_t 16.75 cm and D_e 0.90 m, all matching.

### src/widgets/propulsion/expansion-altitude.tsx (08-nozzle-performance.md:336)
No wording changed, because the one wrong label is tied to logic (reported below). At the defaults (ε 16, 0 km) the figure gives pₑ 66 kPa, pₐ 101 kPa, C_F 1.630 and I_sp 295 s. The ideal-expansion altitude is about 3.75 km (the lesson says 3 to 4 km). At ε 165 the flow is separated at the ground with C_F 0.26. These match the lesson.

### src/widgets/propulsion/gimbal-mount.tsx (15-throttling-gimbaling.md:176)
No wording changed. The caption numbers at 8° check out: side force 4,175 N (the caption says about 4,200), torque 12,525 N·m (12,500) and axial loss 292 N (about 1%). The rod rings every 20 mm, the target rings at 4° and 8°, and the plumb bob and protractor on the pitch axis all exist. The minus signs on the sliders are reported below.

### src/widgets/propulsion/mixture-ratio-explorer.tsx (09-combustion.md:154)
Change:
1. c* plot, vertical line label: `best ideal Isp ≈ ${best}` → `best Isp at O/F ≈ ${best}`. Why: it read as if I_sp ≈ 3.45, but the number is the O/F where I_sp peaks. I kept the label one character longer than before, because the plot flips a label that would overflow to the left of its line. At about 28 characters it would be clipped on a narrow screen for kerosene and methane.

I checked the numbers. Methane at O/F 3.6 gives T_c 3678 K, M 22.4, c* 1842 m/s and I_sp (vac, ε 40) 370 s. The best-I_sp O/F is 3.45 for methane, 2.80 for kerosene and 4.82 for hydrogen, matching the lesson table (about 3.5 / 2.8 / 4.8).

### src/widgets/propulsion/nozzle-bench.tsx (16-design-an-engine.md:343)
No wording changed. Three behavior or lesson items are reported below. At the defaults (D_t 0.20 m, ε 16, 80%) the figure gives D_e 0.80 m, a bell of 0.90 m against a 1.13 m cone, M_e 3.60, vacuum C_F 1.797 and λ 0.985. Doubling ε to 32 gives C_F +3.8% and a bell 55% longer.

### src/widgets/propulsion/nozzle-profile.tsx (07-nozzle-flow.md:360)
Change:
1. Caption: "…at the same ε the combustion gas leaves at a lower Mach number: it needs far more expansion to get as fast." → "…leaves at a lower Mach number. It needs far more expansion to get as fast." Why: the sentence had two colons, the first after "(hot combustion gas)".

I checked the numbers. At ε 16 and γ 1.2 the figure gives M_e 3.60 (the lesson agrees), p_e/p_c 0.00677, T_e/T_c 0.436 and p_e 65.7 kPa at 97 bar (the lesson says about 0.7 bar). The way p_e/p_c is displayed is reported below.

### src/widgets/propulsion/rocket-equation.tsx (02-rocket-equation.md:149)
Read, nothing wrong. At the defaults (I_sp 350 s, ratio 8) the figure gives v_e 3,432 m/s, Δv 7,137 m/s, 87.5% propellant, "12.5% left at burnout" and a ratio of 15.5 for 9.4 km/s. The line reads "to low Earth orbit ≈ 9.4 km/s".

### src/widgets/propulsion/solid-grain-burn.tsx (13-solid-hybrid.md:260)
Read, nothing wrong. At the defaults (tube, n 0.35, 40%) the figure gives A_b 442 cm², p_c 3.91 MPa, thrust 1278 N, peak 8.88 MPa (amber, because it is above 1.6 × 5 MPa), total impulse 5,103 N·s (L) and burn time 3.22 s.

The lesson's :::think checks out against the figure:
- The tube area goes from 283 to 754 cm² (ratio 2.67).
- The pressure ratios are 2.67^1.43 ≈ 4.1 and 2.67^3.33 ≈ 26.
- The burn time grows from 3.20 s at n 0.3 to 4.22 s at n 0.7.
- The total impulse is 5,103 N·s in both cases.

The end burner holds 5.00 MPa throughout. The "80 mm case", "30 mm core" and "side section drawn shorter than true scale" are all true: axially the side section uses 0.84 px/mm, radially 2.0 px/mm.

### src/widgets/propulsion/staging-payload.tsx (05-staging.md:235)
Read, nothing wrong. At ε 0.08 and I_sp 340 s:
- 1 stage shows "—" in red (cannot reach orbit).
- 2 stages: 3.2%.
- 3 stages: 3.9%.
- Single-stage maximum: 8.42 km/s.

These match the lesson's table and its :::think (8.4 km/s). At I_sp 340 a single stage reaches 9.4 km/s once ε ≤ 0.055, so "lower ε until it just makes it" works on the slider.

### src/widgets/propulsion/thrust-terms.tsx (01-thrust.md:260)
Change:
1. Caption: "Find the altitude where the pressure thrust is exactly zero." → "Find the altitude where the pressure thrust crosses zero." Why: the altitude slider moves in 0.5 km steps, and no stop shows 0.0. At 3.0 km the readout is −0.1 kN (red) and at 3.5 km it is +2.9 kN. The lesson says the term goes "from about −21 kN through zero to about +48 kN".

I checked the numbers. At 0 km the figure gives pₐ 101.3 kPa, pressure thrust −21.3 kN, F 845.1 kN and v_e 2,817 m/s. At 60 km it gives +47.7 kN and 914.1 kN. The momentum line reads 866 kN. All match the lesson's worked example. The colors (ambient pressure blue = w-2, exhaust orange = w-1) match the caption.

### src/widgets/propulsion/turbopump-cutaway.tsx (11-turbopumps-feed.md:235)
Read, nothing wrong in this file. At the defaults (30,000 rpm, inlet 4 bar) the figure gives an O₂ pressure rise of 300 bar, shaft power 18.2 MW and suction margin +8.8 m (NPSH_a 26.8 m against 18 m). The caption's live threshold reads "below 3.01 bar". The caption's design point (300 bar on 300 kg/s O₂, 330 bar on 120 kg/s kerosene, 18 m) matches `_turbopump-model.ts`. The parts order in the drawing's label matches PARTS. A lesson tweak and helper notes are below.

## For the editor

### Behaviors, formats and formulas (not changed: they need code)
1. **engine-plumbing: hovering one part shows "Pipe: ."** In the expander cycle, the turbine's riser port is an item with `part = "turbine"` and `pipe = "riser-turbine"` (`riser-turbine.port`, `_engine-plumbing-geometry.ts:811-814`). `onPointer` (engine-plumbing.tsx:207) maps any item that has a pipe, other than the two main valves, to `{ part: "pipe", pipe: part === "pipe" ? pipe : undefined }`. That gives `{ part: "pipe", pipe: undefined }`, so `aboutPart("pipe")` returns `{ name: "Pipe", about: "" }` (`_engine-plumbing-model.ts:430-431`). The line under the drawing then reads "**Pipe**: ." I listed every item with a pipe whose part is not "pipe": apart from the main valves, which the code excludes, this port is the only one. Suggested fix: use `pipe: pipe` (keep the item's pipe) whenever the target becomes "pipe", or treat `riser-turbine.port` as the turbine.
2. **nozzle-bench: "doubling ε" is capped at 120.** `twice = Math.min(RANGES.eps[1], eps * 2)` (line 37). Above ε 60 the caption says, for example, "doubling ε from 80 to 120". At ε 120 it says "doubling ε from 120 to 120 raises the vacuum C_F by only 0.0% but makes the bell 0% longer". Suggested fix: write "raising ε from X to Y" when `twice < eps * 2`, or cap the slider for this sentence.
3. **nozzle-bench: λ is never defined.** The C_F readout's unit shows "· λ 0.985" (line 60). Neither the lesson (16-design-an-engine) nor the figure's caption says that λ is the divergence factor. Suggested fix: add "λ is the divergence factor, the share of the momentum that points along the axis" to the caption, or drop the λ from the readout.
4. **nozzle-profile: hyphen in an exponent.** The p_e/p_c readout uses `exit.p.toExponential(2)` (line 41) and shows "6.77e-3" at the defaults. That is a hyphen used as a minus sign, in programmer's notation. `formatNumber(exit.p, "e2")` would give "6.77 × 10⁻³".
5. **gimbal-mount: hyphens as minus signs on the sliders.** The Pitch and Yaw sliders format with `(v) => v.toFixed(1)` (lines 293-294), so negative angles show "-8.0 °". Suggested fix: `.replace("-", "−")`, the same as expansion-altitude's C_F readout. The screen-reader sentence on line 56 (`pitch ${pitch.toFixed(1)}`) has the same hyphen. That matters less, because it is only heard.
6. **expansion-altitude: "Ideal I_sp, ideal".** The readout label is `Ideal I_sp, {state}`. When |ln(pₑ/pₐ)| < 0.1 the state literal is "ideal" (line 33), so the label reads "Ideal I_sp, ideal". The same literal is compared on line 75 (`state === "ideal"`). Suggested fix: rename the state to "ideally expanded" in both places. A smaller point: the drawing's note switches at pₑ/pₐ 0.9 and 1.1 (line 189), while the readout uses |ln ratio| < 0.1 (about 0.905 to 1.105). The two can disagree in a thin band.
7. **Helper `_prop3-grain.ts` (fig-propulsion-a's file):** `motorClass` returns an en dash "–" when there is no impulse (line 264). §7.12 calls for an em dash. It can't be reached at present, because every grain has positive impulse.

### Figure–lesson disagreements where the lesson should change
1. **10-engine-cycles.md:175** says the second figure "shows the same cycles as hardware". engine-plumbing has six cycles and no electric pump, which engine-cycle-diagram has. Suggest: "shows the same cycles, except the electric pump, as hardware".
2. **16-design-an-engine.md:347:** "A bell of about 80% … loses no more thrust to divergence than the cone does." The figure can't show that comparison, because its 100% setting is a bell (λ 0.992), not the 15° cone. The 80% bell's λ 0.985 then looks worse than "the cone". The cone's own λ is 0.983, but the figure never displays it. Suggest one sentence in the lesson ("a 15° cone has λ ≈ 0.983") or a cone readout. The lesson also says "Set the expansion ratio" while the slider is labeled "Area ratio ε = A_e/A_t". That is minor, but "expansion ratio (area ratio)" would join the two names.
3. **11-turbopumps-feed.md:233:** "watch the discharge pressure climb with its square". The figure's readout is the pressure *rise*, and only the rise goes as N². The discharge pressure is inlet + rise. Suggest "watch the pressure rise climb with its square".

### Text in helpers owned by fig-propulsion-a (I did not edit)
- `_engine-plumbing-model.ts:180`: the step text says "the main oxygen valve", but the part is named "Main oxidizer valve".
- `_engine-plumbing-model.ts:248` (ORSC caption): "the fuel only cools the wall" is misleading. The fuel also goes on to the injector and burns, and a small tap of it feeds the preburner (step 3 of the same cycle).
- `_engine-plumbing-model.ts:429`: the nozzle reads "its wall is cooled like the chamber's" in every cycle, including pressure-fed, whose step text does not mention cooling.
- `_turbopump-geometry.ts:428`: the Turbine description reads "…drives the bladed wheel: all the shaft power comes from here". Shown after "Turbine:", that puts two colons in one line. Suggest "…drives the bladed wheel; all the shaft power comes from here".
- `_turbopump-geometry.ts:433`: the Oxygen pump description says "slows it to pressure", which is unclear. Suggest "slows it, turning its speed into pressure".

### Unsure (left as is)
- **cooling-wall-temperature:** the readout "ΔT across gas film" shows "84%", which is a share, not a temperature difference. "Gas film's share of ΔT" would be clearer. I left it because the meaning can be worked out.
- **engine-cycle-diagram, expander note:** "waste heat from the chamber boils and warms the hydrogen". In the RL10 the hydrogen in the jacket is above its critical pressure, so it doesn't boil. The lesson says it "comes out of the jacket as a warm gas". A possible fix is "heats the hydrogen into a warm gas".
- **engine-cycle-diagram, legend:** the legend says "PB preburner" for full-flow staged combustion too, where the boxes are labeled "FPB" and "OPB". This is minor.
- **gimbal-mount:** two comments in `_gimbal-mount-art.ts` disagree with what I found drawn: "a ring every 5 mm, a stronger one every 20 mm" (line 472) against rings every 20 mm, and "ticks every degree" (line 610) against ticks every 2°. They are not visible to the reader.
